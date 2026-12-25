#!/usr/bin/env python3
"""AFIA Kids — release QA suite (read-only on the app).

Usage:  python3 qa/run_qa.py [--quick] [--port 8765]
Writes qa/report-<YYYYMMDD-HHMM>.md and qa/shots/*.png. Exit code 1 if any Blocker/High finding.

How it tests:
* Serves the repo root with python's http.server (same files as GitHub Pages).
* PWA/offline/demo checks run on the real, unmodified build with the service worker ON.
* Functional checks run in a context with the service worker blocked and index.html served with ONE extra
  line (window.__QAe = s => eval(s)) appended inside the app's script block, so the suite can read/set app
  state (ACT, S, SES, go…) deterministically. Nothing on disk is changed.
* External Quran text/audio (api.alquran.cloud, cdn.islamic.network) are mocked locally, or aborted to test
  the offline message. No other network is used.
"""
import argparse, datetime as dt, hashlib, http.server, json, os, re, socketserver, subprocess, sys, threading, time, traceback
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
QA = ROOT / 'qa'
SHOTS = QA / 'shots'
STAMP = dt.datetime.now().strftime('%Y%m%d-%H%M')
T0 = time.time()

# ---------------------------------------------------------------- results
CHECKS = []      # (area, name, ok, detail)
FINDINGS = []    # dicts
SEV_ORDER = {'Blocker': 0, 'High': 1, 'Medium': 2, 'Low': 3}
ERRORS = []      # (where, text)
BAD_HTTP = {}    # url -> status
LONG = []        # (where, ms)
HANDS = {}       # hand emoji -> activities (manual review)
NOTES = []


def check(area, name, ok, detail=''):
    CHECKS.append((area, name, bool(ok), str(detail)[:300]))
    print(('PASS ' if ok else 'FAIL ') + f'[{area}] {name} {"" if ok else "— " + str(detail)[:200]}', flush=True)
    return ok


def finding(sev, area, title, steps, expected, actual, shot='', file=''):
    FINDINGS.append(dict(sev=sev, area=area, title=title, steps=steps, expected=expected, actual=str(actual)[:600], shot=shot, file=file))
    print(f'  -> FINDING {sev}: {title}', flush=True)


def shot(page, name, full=False):
    p = SHOTS / f'{name}.png'
    try:
        page.screenshot(path=str(p), full_page=full)
    except Exception:
        return ''
    return f'qa/shots/{p.name}'


# ---------------------------------------------------------------- server
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def start_server(port):
    handler = lambda *a, **k: Quiet(*a, directory=str(ROOT), **k)
    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', port), handler)
    srv.daemon_threads = True
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


# ---------------------------------------------------------------- harness
INIT = r"""
window.__qa={lt:[],speak:0,play:0};
try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__qa.lt.push([Math.round(e.startTime),Math.round(e.duration)])}).observe({type:'longtask',buffered:true})}catch(e){}
try{const s=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=u=>{window.__qa.speak++;try{s(u)}catch(e){}}}catch(e){}
window.__said=new Map();window.__rec=(l,t,hit)=>{const k=l+'\u0001'+t;const o=window.__said.get(k);if(o)o.n++;else window.__said.set(k,{l,t,hit,n:1})};
try{const pl=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){window.__qa.play++;return pl.apply(this,arguments)}}catch(e){}
"""
HOOK = ';window.__QAe=function(s){return eval(s)};' + Path(__file__).with_name('screentime_ack.js').read_text()
SAY_SIG = "async function say(text,lang='en',btn=null){"
# voice coverage: record every say() line and whether a recorded clip exists for it (else device TTS)
SAY_REC = "try{const __t=String(text).trim();if(__t&&window.__rec)window.__rec(lang||'en',__t,typeof AUD!=='undefined'&&AUD.has(clipId(lang||'en',text)))}catch(e){}"
BASM = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'


def instrumented_html():
    h = (ROOT / 'index.html').read_text(encoding='utf-8')
    sw = h.find("<script>window.APPV")
    i = h.rfind('}</script>', 0, sw if sw > 0 else len(h))
    h = h[:i] + HOOK + h[i:]
    return h.replace(SAY_SIG, SAY_SIG + SAY_REC, 1)


def mock_surah(n):
    ays = 4 if n not in (1, 9) else (7 if n == 1 else 3)
    ar = []
    for i in range(ays):
        t = 'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ' if n == 1 else 'قُلْ هُوَ ٱللَّهُ أَحَدٌ'
        if i == 0 and n == 1:
            t = BASM
        elif i == 0 and n != 9:
            t = '\ufeff' + BASM + ' ' + t
        ar.append({'number': 6000 + n * 10 + i, 'numberInSurah': i + 1, 'text': t})
    tr = [{'number': a['number'], 'numberInSurah': a['numberInSurah'], 'text': f'Translation {a["numberInSurah"]}'} for a in ar]
    return {'code': 200, 'status': 'OK', 'data': [{'number': n, 'ayahs': ar}, {'number': n, 'ayahs': tr}]}


class App:
    """One browser context + page with error / HTTP tracking."""

    def __init__(self, browser, base, name, instrument=True, sw=False, vp=(390, 844), quran='mock', test_full=False):
        self.name, self.base = name, base
        self.ctx = browser.new_context(viewport={'width': vp[0], 'height': vp[1]}, service_workers='allow' if sw else 'block')
        self.ctx.add_init_script(INIT)
        self.ctx.add_init_script("try{localStorage.setItem('llcTestNoLearn','1')}catch(e){}")  # learn-first cards and first-play how-to are tested in qa/test_learn.py
        if test_full:
            self.ctx.add_init_script("try{localStorage.setItem('llcTestFull','1')}catch(e){}")
        self.errs = []
        self.expect_net_errors = False
        if instrument:
            html = instrumented_html()
            self.ctx.route(re.compile(r'^http://127\.0\.0\.1:\d+/(index\.html)?(\?.*)?(#.*)?$'),
                           lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=html))
        self.set_quran(quran)
        self.page = self.ctx.new_page()
        pg = self.page
        pg.on('pageerror', lambda e: self._err('pageerror', str(e)))
        pg.on('console', lambda m: m.type == 'error' and self._err('console', m.text))
        pg.on('response', self._resp)
        pg.on('requestfailed', lambda r: (r.url.startswith(base) and not self.expect_net_errors) and BAD_HTTP.setdefault(r.url, 'failed: ' + str(r.failure)))

    def set_quran(self, mode):
        self.ctx.unroute('**/api.alquran.cloud/**') if hasattr(self, '_qr') else None
        self.ctx.unroute('**/cdn.islamic.network/**') if hasattr(self, '_qr') else None
        self._qr = mode
        audio = max((ROOT / 'audio').glob('*.mp3'), key=lambda f: f.stat().st_size).read_bytes()
        if mode == 'mock':
            def api(r):
                m = re.search(r'/surah/(\d+)/', r.request.url)
                r.fulfill(status=200, content_type='application/json', body=json.dumps(mock_surah(int(m.group(1)) if m else 1)))
            self.ctx.route('**/api.alquran.cloud/**', api)
            self.ctx.route('**/cdn.islamic.network/**', lambda r: r.fulfill(status=200, content_type='audio/mpeg', body=audio))
        else:
            self.ctx.route('**/api.alquran.cloud/**', lambda r: r.abort('internetdisconnected'))
            self.ctx.route('**/cdn.islamic.network/**', lambda r: r.abort('internetdisconnected'))

    def _err(self, kind, text):
        if self.expect_net_errors and ('Failed to load resource' in text or 'net::' in text or 'ERR_' in text):
            return
        if 'Failed to load resource' in text and ('alquran' in text or 'islamic.network' in text):
            return
        self.errs.append((kind, text))
        ERRORS.append((self.name, f'{kind}: {text[:300]}'))

    def _resp(self, r):
        if r.url.startswith(self.base) and r.status >= 400:
            BAD_HTTP[r.url] = r.status

    def goto(self, path='/', wait=600):
        self.page.goto(self.base + path)
        self.page.wait_for_timeout(wait)

    def ev(self, js, arg=None):
        return self.page.evaluate(js, arg) if arg is not None else self.page.evaluate(js)

    def q(self, expr):  # evaluate inside the app's scope
        return self.page.evaluate('s=>window.__QAe(s)', expr)

    def nerr(self):
        return len(self.errs)

    def close(self):
        try:
            self.ctx.close()
        except Exception:
            pass


def section(name, fn, *a):
    t = time.time()
    print(f'\n=== {name}', flush=True)
    try:
        fn(*a)
    except Exception as e:
        tb = traceback.format_exc()
        print(tb, flush=True)
        finding('Medium', name, f'QA harness error in "{name}"', 'Run qa/run_qa.py', 'Section completes',
                f'{type(e).__name__}: {e}', '', 'qa/run_qa.py (or app change broke a selector)')
    NOTES.append(f'{name}: {time.time() - t:.0f}s')


# ---------------------------------------------------------------- helpers in-page
VISIBLE = "e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'}"
EMOJI_DENY = re.compile('[' + ''.join([
    '\U0001F400-\U0001F43F',  # animals
    '\U0001F980-\U0001F9AE',  # more animals
    '\U0001FAB0-\U0001FABF', '\U0001F54A', '\U0001F577', '\U0001F578',
    '\U0001F600-\U0001F64E',  # faces / gestures with people
    '\U0001F466-\U0001F487', '\U0001F574\U0001F575\U0001F57A', '\U0001F3C3-\U0001F3CC', '\U0001F6B4-\U0001F6B6',
    '\U0001F926-\U0001F931', '\U0001F933-\U0001F93E', '\U0001F9B8\U0001F9B9', '\U0001F9CD-\U0001F9DF', '\U0001F931\U0001F930',
    '\U0001F31A-\U0001F31E',  # sun/moon with faces
    '\u263A\u2639', '\U0001F916\U0001F47B\U0001F47D\U0001F47E\U0001F4A9\U0001F383\U0001F921\U0001F920',
]) + ']')
REVIEW_E = re.compile('[\U0001F932\U0001F64F\u270B\U0001F44B-\U0001F450\U0001F590\U0001F91A-\U0001F91F]')  # hands: list for manual review, not a failure
PIG = re.compile(r'piggy|\bpigs?\b|\U0001F437|\U0001F416|\U0001F43D', re.I)
CRESCENT = re.compile('[\U0001F319\u262A\U0001F31B\U0001F31C\U0001F312\U0001F318\u263E\u263D]')
SACRED_Q = re.compile('[\uFDFA\u0600-\u06FF]|[\U0001F300-\U0001FAFF]')

PICK_JS = r"""(root)=>{root=root||document.querySelector('#stage');if(!root)return [];
 const vis=e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>2&&r.height>2&&s.visibility!=='hidden'&&s.display!=='none'&&r.bottom>0&&r.top<innerHeight*3};
 const all=[...root.querySelectorAll('button:not([disabled]),[role=button],.opt,[data-i],[data-k],[data-c],[data-n],canvas,svg [data-id],path[data-id],input[type=text],input:not([type]),.card[data-i],[draggable=true]')].filter(vis);
 const skip=e=>/read it|read the|listen|hear|speak|say|🔊|tinglash|eshit|exit|back|hint|help|settings|levels|map/i.test((e.textContent||'')+' '+(e.getAttribute('aria-label')||''))||e.closest('.qtools')||e.classList.contains('say');
 const pri=all.filter(e=>!skip(e));const order=[...pri.filter(e=>e.matches('.btn.pri,#tgo,.go')),...pri.filter(e=>e.matches('.opt,[data-i],[data-k],[data-c]')),...pri];
 const seen=new Set();const out=[];for(const e of order){if(seen.has(e))continue;seen.add(e);e.setAttribute('data-qa-c',String(out.length));out.push(e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+' '+(e.textContent||'').trim().slice(0,20))}return out.slice(0,6)}"""
SIG_JS = "()=>{const s=document.querySelector('#stage');const t=document.querySelector('.tz,.ufs');const h=(s?s.innerHTML:'')+(t?t.innerHTML:'')+(document.querySelector('.win')?'W':'');let x=0;for(let i=0;i<h.length;i++)x=(x*31+h.charCodeAt(i))|0;return x+':'+h.length}"


# ================================================================ 1. BOOT & PWA (real build, SW on)
def t_pwa(browser, base):
    a = App(browser, base, 'pwa', instrument=False, sw=True)
    pg = a.page
    navs = []
    pg.on('framenavigated', lambda f: f == pg.main_frame and navs.append(time.time()))
    t = time.time()
    pg.goto(base + '/')
    perf = pg.evaluate("()=>{const n=performance.getEntriesByType('navigation')[0];return n?{dcl:Math.round(n.domContentLoadedEventEnd),load:Math.round(n.loadEventEnd),size:n.transferSize||n.encodedBodySize}:null}")
    pg.wait_for_timeout(9000)
    reloads = len(navs) - 1
    check('Boot & PWA', 'App boots to setup screen with 0 errors', 'Welcome' in pg.inner_text('#app') and not a.errs, a.errs[:3])
    ctl = pg.evaluate('!!navigator.serviceWorker.controller')
    check('Boot & PWA', 'Service worker registered and controlling', ctl)
    LONG.append(('first load DCL ms', perf and perf['dcl']))
    LONG.append(('first load load-event ms', perf and perf['load']))
    if reloads > 0:
        # does a reload lose typed setup input?
        b = App(browser, base, 'pwa-reload', instrument=False, sw=True)
        b.page.goto(base + '/')
        b.page.wait_for_timeout(800)
        try:
            b.page.fill('#pn', 'Typed Name')
        except Exception:
            pass
        b.page.wait_for_timeout(9000)
        kept = b.page.evaluate("()=>{const e=document.querySelector('#pn');return e?e.value:null}")
        b.close()
        ok = check('Boot & PWA', 'First visit: no self-reload that wipes setup input', kept == 'Typed Name', f'page reloaded {reloads}x ~{navs[1]-navs[0]:.1f}s after load; #pn value after = {kept!r}')
        if not ok:
            finding('Medium', 'Boot & PWA', 'First visit reloads the page a few seconds after load and wipes the setup form',
                    'Fresh browser → open the app → start typing your name in setup within ~5 s → wait',
                    'Form keeps what was typed (or reload happens before the form is shown)',
                    f'Page reloaded {reloads}x ({navs[1]-navs[0]:.1f}s after first paint); typed name lost (value now {kept!r}).',
                    '', 'build_pwa.py sw_reg: controllerchange → location.reload() also fires on first install (clients.claim). Only reload when there was a previous controller.')
    # wait for media cache fill
    cnt = 0
    for _ in range(45):
        cnt = pg.evaluate("caches.open('llc-media').then(c=>c.keys()).then(k=>k.length)")
        if cnt >= 1200:
            break
        pg.wait_for_timeout(1000)
    total_media = len(list((ROOT / 'audio').glob('*'))) + len(list((ROOT / 'art').glob('*')))
    check('Boot & PWA', f'Media cache filled ({cnt}/{total_media})', cnt >= total_media * 0.95, cnt)
    # manifest + icons
    man = pg.evaluate("fetch('manifest.webmanifest').then(r=>r.json())")
    icons_ok = all(pg.evaluate(f"fetch('{i['src']}').then(r=>r.ok)") for i in man.get('icons', []))
    check('Boot & PWA', 'Manifest + icons present', man.get('start_url') and icons_ok and pg.evaluate("!!document.querySelector('link[rel=manifest]')"))
    # version consistency
    swv = re.search(r"const V='llc-([\d-]+)'", (ROOT / 'sw.js').read_text()).group(1)
    head = (ROOT / 'sw.js').read_text().splitlines()[0]
    shown = pg.evaluate("document.body.innerText.match(/v(ersion)?\\s*\\d{8}/i)")
    check('Boot & PWA', f'Service worker version {swv} consistent (header vs cache name)', swv in head)
    if not shown:
        finding('Low', 'Boot & PWA', 'No app version is shown anywhere in the UI',
                'Open Settings → Backup & settings (and Parent Guides)', 'A version/build stamp (e.g. 20261206-222340) so parents and QA can confirm the update',
                f'Only sw.js carries the version ({swv}); index.html/UI show none.', '', 'pviews.js p-settings / build_pwa.py')
    # offline: reload shell, art, audio
    a.ctx.set_offline(True)
    a.expect_net_errors = True
    pg.reload()
    pg.wait_for_timeout(1500)
    shell = 'Welcome' in pg.inner_text('#app') or 'learning' in pg.inner_text('#app')
    art = pg.evaluate("fetch('art/cat-math.webp').then(r=>r.ok&&r.headers.get('content-type')).catch(e=>'ERR '+e)")
    aud = pg.evaluate("fetch('audio/'+%s).then(r=>r.ok).catch(e=>'ERR '+e)" % json.dumps(sorted(os.listdir(ROOT / 'audio'))[5]))
    fonts = pg.evaluate("fetch('fonts.css').then(r=>r.ok).catch(()=>false)")
    ok = check('Boot & PWA', 'Offline reload: app shell + art + recorded audio + fonts', shell and art and aud is True and fonts, f'shell={shell} art={art} audio={aud} fonts={fonts}')
    s = shot(pg, 'pwa-offline')
    if not ok:
        finding('High', 'Boot & PWA', 'Offline reload incomplete', 'Load once online, go offline, reload', 'Shell, art and audio served from cache', f'shell={shell} art={art} audio={aud}', s, 'sw.js')
    # offline: demo + images render
    try:
        pg.click('#demo')
        pg.wait_for_timeout(600)
        pg.click('text=Yusuf (sample)')
        pg.wait_for_timeout(800)
        broken = pg.evaluate("[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src)")
        check('Boot & PWA', 'Offline: play-home images render', not broken, broken[:3])
    except Exception as e:
        check('Boot & PWA', 'Offline: demo play-home', False, e)
    a.ctx.set_offline(False)
    a.close()


# ================================================================ 2. ONBOARDING & DEMO
def t_onboarding(browser, base):
    a = App(browser, base, 'setup')
    a.goto('/', 1200)
    pg = a.page
    n0 = a.nerr()
    langs = pg.eval_on_selector_all('[data-lg]', 'e=>e.map(x=>x.dataset.lg)')
    check('Onboarding', 'Setup offers en/uz/ru/ar', set(langs) >= {'en', 'uz', 'ru', 'ar'}, langs)
    texts = {}
    for lg in ['uz', 'ru', 'ar', 'en']:
        pg.click(f'[data-lg={lg}]')
        pg.wait_for_timeout(150)
        texts[lg] = pg.inner_text('#app h1')
        if lg == 'ar':
            rtl = pg.evaluate("!!document.querySelector('#app [dir=rtl][lang=ar]')")
            check('Onboarding', 'Arabic setup is RTL', rtl)
            shot(pg, 'setup-ar')
    check('Onboarding', 'Setup title translated in 4 languages', len(set(texts.values())) == 4, texts)
    # age validation
    pg.fill('#pn', 'Test Parent')
    pg.fill('#p1', '246810')
    pg.fill('#p2', '246810')
    pg.fill('#kn0', 'TooYoung')
    pg.fill('#ka0', '1')
    pg.click('#sf button.pri')
    pg.wait_for_timeout(200)
    e1 = pg.inner_text('#sm')
    pg.fill('#ka0', '19')
    pg.click('#sf button.pri')
    pg.wait_for_timeout(200)
    e2 = pg.inner_text('#sm')
    still = a.q("CUR.v") == 'setup' and a.q('S') is None
    check('Onboarding', 'Ages 1 and 19 rejected (form not submitted)', still, (e1, e2, a.q('CUR.v')))
    kids = [('Toddler', 2), ('Amina', 4), ('Bilal', 9), ('Hamza', 15), ('Elder', 18)]
    pg.fill('#kn0', kids[0][0])
    pg.fill('#ka0', str(kids[0][1]))
    for i, (nm, ag) in enumerate(kids[1:], 1):
        pg.click('#ak')
        pg.wait_for_timeout(80)
        pg.fill(f'#kn{i}', nm)
        pg.fill(f'#ka{i}', str(ag))
    s = shot(pg, 'setup-filled', True)
    pg.click('#sf button.pri')
    pg.wait_for_timeout(800)
    who = pg.inner_text('#app')
    ok = check('Onboarding', 'Family with ages 2–18 created → Who’s learning', all(k in who for k, _ in kids), who[:200])
    st = a.q('S.profiles.map(p=>[p.name,p.age,p.grade,p.role,p.cap,p.quranOK])')
    check('Onboarding', 'Under-6 get 60-min default cap, under-5 Quran off', all((p[4] == 60) == (p[3] == 'child' and p[1] < 6) for p in st) and all((not p[5]) == (p[3] == 'child' and p[1] < 5) for p in st if p[3] == 'child'), st)
    check('Onboarding', 'No JS errors in setup', a.nerr() == n0, a.errs[n0:][:3])
    state = a.q('JSON.stringify(S)')
    a.close()
    (QA / '.family.json').write_text(state)
    return state


def t_demo(browser, base):
    """Real demo mode WITHOUT llcTestFull (preview limits)."""
    a = App(browser, base, 'demo')
    a.goto('/', 1000)
    pg = a.page
    pg.click('#demo')
    pg.wait_for_timeout(500)
    check('Demo', '"Just look around" opens sample family', 'Yusuf (sample)' in pg.inner_text('#app'))
    check('Demo', 'Who screen mentions PIN 111111', '111111' in pg.inner_text('#app'))
    pg.click('[data-parent]')
    pg.wait_for_timeout(300)
    banner = pg.evaluate("(document.querySelector('.demob')||{}).textContent||''")
    check('Demo', 'PIN screen shows banner "parent PIN is 111111"', '111111' in banner and 'Demo' in banner, banner)
    shot(pg, 'demo-pin')
    a.q("go('who',{},false,true)")
    pg.wait_for_timeout(200)
    pg.click('text=Yusuf (sample)')
    pg.wait_for_timeout(500)
    note = pg.evaluate("!!document.querySelector('.demon')")
    tags = pg.eval_on_selector_all('.catt .tag', 'e=>e.map(x=>x.textContent)')
    check('Demo', 'Play home shows preview note', note)
    ok = check('Demo', 'Preview: exactly 1 item per category', tags and all(t.startswith('1 ') for t in tags), tags)
    cats = pg.eval_on_selector_all('.catt[data-cat]', 'e=>e.map(x=>x.dataset.cat)')
    counts = []
    for c in cats:
        a.q(f"go('cat',{{s:{json.dumps(c)}}})")
        pg.wait_for_timeout(120)
        counts.append(pg.evaluate("document.querySelectorAll('#app .act .go').length"))
    check('Demo', 'Each category page lists 1 activity', all(x == 1 for x in counts), dict(zip(cats, counts)))
    # locked activity
    hidden = a.q("Object.keys(ACT).find(id=>ACT[id].subj==='Math'&&!visibleFor(viewer()).some(([x])=>x===id))")
    a.q(f"go('act',{{id:'{hidden}'}})")
    pg.wait_for_timeout(300)
    check('Demo', 'Non-preview activity shows "sign up" note, not the game', pg.evaluate("!!document.querySelector('.demon')&&!!document.querySelector('#dsu')"), hidden)
    # Quran fully available
    a.q("go('quran',{},false,true)")
    pg.wait_for_timeout(400)
    qtxt = pg.inner_text('#app')
    qacts = a.q("Object.keys(ACT).filter(id=>ACT[id].subj==='Quran'&&!ACT[id].hidden&&fitsAge(P(),ACT[id])&&allowed(P(),id)).length")
    a.q("go('reader',{},false,true)")
    pg.wait_for_timeout(400)
    nrows = pg.evaluate("document.querySelectorAll('#rl .qrow').length")
    check('Demo', 'Quran tab + reader available in demo (not preview-limited)', 'Quran' in qtxt and nrows >= 11 and not pg.evaluate("!!document.querySelector('.demon')"), f'quran acts={qacts} reader rows={nrows}')
    shot(pg, 'demo-reader')
    a.q("go('stories',{},false,true)")
    pg.wait_for_timeout(400)
    ns = pg.evaluate("document.querySelectorAll('#sl [data-s]').length")
    check('Demo', 'Stories preview-limited with note', pg.evaluate("!!document.querySelector('.demon')"), f'{ns} stories listed')
    check('Demo', 'No JS errors in demo', not a.errs, a.errs[:3])
    a.close()


# ================================================================ 3. PINS
def boxes(pg):
    return pg.query_selector_all('.pd')


def type_pin(pg, v, delay=30):
    bx = boxes(pg)
    bx[0].click()
    for ch in v:
        pg.keyboard.type(ch, delay=delay)


def t_pins(browser, base, family):
    a = App(browser, base, 'pins')
    a.goto('/', 300)
    pg = a.page
    a.q(f"S={family};save();go('who',{{}},false,true)")
    pg.wait_for_timeout(300)
    pg.click('[data-parent]')
    pg.wait_for_timeout(300)
    bx = boxes(pg)
    check('PINs', 'Parent PIN has 6 boxes', len(bx) == 6, len(bx))
    bx[0].click()
    pg.keyboard.type('2')
    act = pg.evaluate("[...document.querySelectorAll('.pd')].indexOf(document.activeElement)")
    check('PINs', 'Auto-advance after a digit', act == 1, act)
    pg.keyboard.press('Backspace')  # box 2 empty → clears box 1 and focuses it
    act2 = pg.evaluate("[...document.querySelectorAll('.pd')].indexOf(document.activeElement)")
    v = pg.evaluate("[...document.querySelectorAll('.pd')].map(x=>x.value).join('')")
    check('PINs', 'Backspace on empty box goes back and clears', act2 == 0 and v == '', (act2, v))
    # paste (real clipboard paste into the first box)
    a.ctx.grant_permissions(['clipboard-read', 'clipboard-write'])
    pg.evaluate("navigator.clipboard.writeText('246810')")
    bx[0].focus()
    pg.keyboard.press('Control+V')
    pg.wait_for_timeout(500)
    got = pg.evaluate("[...document.querySelectorAll('.pd')].map(x=>x.value).join('')")
    ok = check('PINs', 'Paste of 6 digits fills all boxes and unlocks', a.q('SES.parent') and a.q('CUR.v') == 'hub', f'boxes after paste = {got!r}, view = {a.q("CUR.v")}')
    if not ok:
        s = shot(pg, 'pin-paste')
        finding('Medium', 'PINs', 'Pasting a PIN into the 6-box (and 4-box) PIN only enters the first digit',
                'Parent → PIN screen → copy "246810" → paste into the first box', 'All boxes fill and the PIN is checked (spec: "paste fills")',
                f'Only {got!r} is entered: each box has maxlength="1", so the browser truncates the paste before oninput can spread it.', s,
                'core.js pinBoxes()/bindPin(): drop maxlength=1 (keep the oninput spreading) or handle the paste event')
        bx = boxes(pg)
        for b_ in bx:
            b_.evaluate("e=>e.value=''")
        type_pin(pg, '246810', 5)
        pg.wait_for_timeout(500)
    # Lock button
    pg.click('#whoBtn')
    pg.wait_for_timeout(300)
    check('PINs', 'Lock button leaves Parent Tools', not a.q('SES.parent'), a.q('CUR.v'))
    # wrong PIN lockout growth
    a.q("go('pin',{to:'hub'},false,true)")
    pg.wait_for_timeout(200)
    msgs = []
    for i in range(5):
        type_pin(pg, '000000', 5)
        pg.wait_for_timeout(120)
    msgs.append(pg.inner_text('#pmsg'))
    w1 = a.q('pinWait()')
    dis = pg.evaluate("document.querySelector('.pd').disabled")
    a.q('S.lockUntil=0;save()')
    a.q("go('pin',{to:'hub'},false,true)")
    pg.wait_for_timeout(200)
    for i in range(5):
        type_pin(pg, '000000', 5)
        pg.wait_for_timeout(120)
    w2 = a.q('pinWait()')
    msgs.append(pg.inner_text('#pmsg'))
    s = shot(pg, 'pin-lockout')
    ok = check('PINs', 'Wrong-PIN lockout grows (30 s → 2 min) and disables boxes', 25 <= w1 <= 30 and 100 <= w2 <= 120 and dis, f'w1={w1}s w2={w2}s disabled={dis} msgs={msgs}')
    if not ok:
        finding('High', 'PINs', 'Lockout does not escalate as designed', '5 wrong PINs, wait, 5 more', '30 s then 2 min', f'{w1}s / {w2}s', s, 'core.js pinFail')
    # correct PIN while locked must fail (boxes disabled; also try the check directly)
    r = a.q("checkPin('246810')")
    check('PINs', 'Correct PIN refused while locked out', not r['ok'] and dis, r)
    a.q('S.lockUntil=0;S.lockN=0;S.fails=0;save()')
    # reset flow (name + product, 60 s wait, new 6-digit PIN)
    a.q("go('pin',{to:'hub'},false,true)")
    pg.wait_for_timeout(200)
    pg.click('#fgt')
    pg.wait_for_timeout(200)
    lab = pg.inner_text('label[for=ra]')
    x, y = map(int, re.findall(r'(\d+) × (\d+)', lab)[0])
    pg.fill('#rn', 'wrong name')
    pg.fill('#ra', str(x * y))
    pg.click('#rf button')
    pg.wait_for_timeout(200)
    bad = pg.inner_text('#rm')
    fails = a.q('S.fails')
    lab = pg.inner_text('label[for=ra]')
    x, y = map(int, re.findall(r'(\d+) × (\d+)', lab)[0])
    pg.fill('#rn', '  test   parent ')
    pg.fill('#ra', str(x * y))
    pg.click('#rf button')
    pg.wait_for_timeout(300)
    waiting = pg.evaluate("!!document.querySelector('#rw')")
    no_new = not pg.evaluate("!!document.querySelector('#n1')")
    check('PINs', 'Reset: wrong name rejected (counts toward lockout); right name+product → 24-hour wait, no new-PIN boxes yet', bad and fails == 1 and waiting and no_new, (bad, fails, waiting, no_new))
    a.q("go('pin',{to:'hub'},false,true)")
    pg.wait_for_timeout(200)
    check('PINs', 'Reset waiting: Who screen would warn the parent', a.q('!!S.pinReset'))
    a.q("S.pinReset.at-=24*3600*1000+1000;go('pinreset',{to:'hub'},false,true)")
    pg.wait_for_timeout(300)
    pg.fill('#n1', '135790')
    pg.fill('#n2', '135790')
    pg.click('#rf button')
    pg.wait_for_timeout(400)
    check('PINs', 'Reset: new 6-digit PIN saved and Parent Tools unlocked', a.q('S.pin') == '135790' and a.q('SES.parent'))
    # child PINs: set, reset, per child
    kid = a.q("S.profiles.find(p=>p.name==='Bilal').id")
    little = a.q("S.profiles.find(p=>p.name==='Amina').id")
    a.q(f"go('pman',{{pid:'{kid}'}})")
    pg.wait_for_timeout(300)
    pg.click('#kpinr')
    pg.wait_for_timeout(300)
    kb = pg.query_selector_all('.sheet .pd')
    check('PINs', 'Child PIN sheet has 4 boxes', len(kb) == 4, len(kb))
    kb[0].click()
    pg.keyboard.type('4321', delay=20)
    pg.wait_for_timeout(400)
    check('PINs', 'Parent sets child PIN', a.q(f"byId('{kid}').kpin") == '4321')
    pg.click('#kpinr')
    pg.wait_for_timeout(300)
    pg.query_selector_all('.sheet .pd')[0].click()
    pg.keyboard.type('8765', delay=20)
    pg.wait_for_timeout(400)
    check('PINs', 'Parent resets child PIN', a.q(f"byId('{kid}').kpin") == '8765')
    a.q(f"go('pman',{{pid:'{little}'}})")
    pg.wait_for_timeout(300)
    pg.click('#kpinr')
    pg.wait_for_timeout(300)
    nopin = pg.evaluate("[...document.querySelectorAll('.sheet button')].some(b=>/No PIN/.test(b.textContent))")
    check('PINs', 'Age ≤4 child offers "No PIN"', nopin)
    a.q("$$('.sheet').forEach(x=>x.remove())")
    pg.click('#whoBtn')
    pg.wait_for_timeout(300)
    pg.click(f'[data-k="{kid}"]')
    pg.wait_for_timeout(300)
    check('PINs', 'Child with PIN gets 4-box kid PIN screen', a.q('CUR.v') == 'kpin' and len(boxes(pg)) == 4)
    type_pin(pg, '1111', 5)
    pg.wait_for_timeout(200)
    wrong = pg.inner_text('#kmsg')
    other = a.q("S.profiles.find(p=>p.name==='Hamza').id")
    type_pin(pg, '8765', 5)
    pg.wait_for_timeout(400)
    check('PINs', 'Wrong kid PIN rejected, right PIN opens that child', bool(wrong) and a.q('SES.pid') == kid and a.q('CUR.v') == 'play', (wrong, a.q('CUR.v')))
    shot(pg, 'kid-play-bilal')
    # kid lockout
    a.q(f"go('kpin',{{id:'{kid}'}},false,true)")
    pg.wait_for_timeout(200)
    for i in range(5):
        type_pin(pg, '0000', 5)
        pg.wait_for_timeout(80)
    check('PINs', 'Kid PIN: 5 wrong → 30 s wait', 'Wait' in pg.inner_text('#kmsg'), pg.inner_text('#kmsg'))
    # auto-lock after idle
    a.q("unlockParent('hub')")
    pg.wait_for_timeout(200)
    a.q('lastInput=Date.now()-301000')
    pg.wait_for_timeout(5600)
    ok = check('PINs', 'Parent Tools auto-lock after 5 min idle', not a.q('SES.parent'), a.q('CUR.v'))
    # migration from a 4-digit parent PIN
    a.q("S.pin='1234';S.demo=false;save();go('pin',{to:'hub'},false,true)")
    pg.wait_for_timeout(300)
    n = len(boxes(pg))
    type_pin(pg, '1234', 5)
    pg.wait_for_timeout(400)
    v1 = a.q('CUR.v')
    type_pin(pg, '112233', 5)
    pg.wait_for_timeout(300)
    type_pin(pg, '112233', 5)
    pg.wait_for_timeout(400)
    check('PINs', 'Old 4-digit PIN: 4 boxes → forced new 6-digit PIN → hub', n == 4 and v1 == 'pinnew' and a.q('S.pin') == '112233' and a.q('CUR.v') == 'hub', (n, v1, a.q('S.pin'), a.q('CUR.v')))
    check('PINs', 'No JS errors in PIN flows', not a.errs, a.errs[:3])
    a.close()


# ================================================================ 4. PARENT SCREENS
def t_parent(browser, base, family):
    a = App(browser, base, 'parent')
    a.goto('/', 300)
    pg = a.page
    a.q(f"S={family};save();unlockParent('hub')")
    pg.wait_for_timeout(400)
    shot(pg, 'parent-hub')
    tabs = pg.eval_on_selector_all('#navP button', 'e=>e.map(b=>b.dataset.tab)')
    check('Parent', 'Parent tab bar: Shop / Learn / Quran / Reports / Settings', tabs == ['shop', 'learn', 'reader', 'reports', 'settings'], tabs)
    # Hub widgets
    check('Parent', 'Hub: child picker, Kids Mode, turn off all, Quran Read/Listen', pg.evaluate("['#hk','#kmode','#offall','#hrd','#hls'].every(s=>document.querySelector(s))"))
    hub_imgs = pg.evaluate("[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.getAttribute('src'))")
    check('Parent', 'Hub: story covers / art load', not hub_imgs, hub_imgs[:5])
    # Learn rows
    pg.click('#navP [data-tab=learn]')
    pg.wait_for_timeout(300)
    rows = pg.eval_on_selector_all('#app .lrow[data-go]', 'e=>e.map(b=>[b.textContent.trim(),b.dataset.go,b.dataset.prm||""])')
    res = {}
    for i, (t, g, prm) in enumerate(rows):
        a.q("go('learn',{},false,true)")
        pg.wait_for_timeout(150)
        pg.click(f'#app .lrow[data-go] >> nth={i}')
        pg.wait_for_timeout(250)
        cur = a.q('CUR.v')
        res[t] = cur
        if g == 'learnsub':
            subs = pg.eval_on_selector_all('#app .lrow[data-go]', 'e=>e.length')
            for j in range(subs):
                a.q(f"go('learnsub',{prm},false,true)")
                pg.wait_for_timeout(120)
                el = pg.query_selector_all('#app .lrow[data-go]')[j]
                want = el.get_attribute('data-go')
                el.click()
                pg.wait_for_timeout(250)
                res[t + ' › ' + el.inner_text().split('\n')[0] if False else f'{t} › #{j}'] = a.q('CUR.v') + ('' if a.q('CUR.v') == want else f' (wanted {want})')
    bad = {k: v for k, v in res.items() if 'wanted' in v or v in ('pin', 'who')}
    check('Parent', f'Learn: all {len(res)} rows route to their screen', not bad and len(rows) >= 6, res)
    # Shop: parent gated + opens afiaon.com
    a.q("go('shop',{},false,true)")
    pg.wait_for_timeout(200)
    with a.ctx.expect_page(timeout=5000) as pi:
        pg.click('#shopgo')
    newp = pi.value
    url = newp.url
    newp.close()
    check('Parent', 'Shop button opens afiaon.com in a new tab', 'afiaon.com' in url, url)
    kid = a.q("S.profiles.find(p=>p.name==='Bilal').id")
    a.q(f"lockParent();SES.pid='{kid}';go('shop',{{}},false,true)")
    pg.wait_for_timeout(300)
    check('Parent', 'Shop is parent-gated (child → PIN screen)', a.q('CUR.v') == 'pin' and not pg.query_selector('#shopgo'), a.q('CUR.v'))
    a.q("unlockParent('reports')")
    pg.wait_for_timeout(300)
    # Reports
    crows = pg.query_selector_all('#app .crow')
    crows[2].click()
    pg.wait_for_timeout(300)
    v = a.q('CUR.v')
    pg.select_option('#rpm', 'day')
    pg.wait_for_timeout(200)
    t1 = pg.inner_text('#app')
    pg.select_option('#rpm', 'week')
    pg.wait_for_timeout(200)
    check('Parent', 'Reports: choose child → report; Today/This week switch', v == 'rep' and 'report' in t1, v)
    shot(pg, 'parent-report')
    pg.click('#app .lrow:has-text("Full report")')
    pg.wait_for_timeout(400)
    check('Parent', 'Reports: Full report opens', a.q('CUR.v') == 'p-reports')
    # Settings → Manage profile
    a.q("go('settings',{},false,true)")
    pg.wait_for_timeout(300)
    shot(pg, 'parent-settings')
    pg.click('#app .crow >> nth=2')
    pg.wait_for_timeout(300)
    pid = a.q('CUR.params.pid')
    shot(pg, 'parent-pman')
    rows = pg.eval_on_selector_all('#app .lrow[data-go]', 'e=>e.map(b=>[b.querySelector("b").textContent,b.dataset.go])')
    res = {}
    for i, (t, g) in enumerate(rows):
        a.q(f"go('pman',{{pid:'{pid}'}},false,true)")
        pg.wait_for_timeout(150)
        pg.click(f'#app .lrow[data-go] >> nth={i}')
        pg.wait_for_timeout(350)
        res[t] = a.q('CUR.v') + ('' if a.q('CUR.v') == g else f' (wanted {g})')
        if t == 'Learning level':
            res[t] += ' focus=' + str(pg.evaluate("document.activeElement&&document.activeElement.id"))
    check('Parent', 'Manage profile: every row routes (edit, level, mission, screen time, surahs, approvals, salah, goals, report)', all('wanted' not in v for v in res.values()), res)
    check('Parent', 'Learning level row focuses the grade field', 'focus=gr' in res.get('Learning level', ''), res.get('Learning level'))
    a.q(f"go('pman',{{pid:'{pid}'}},false,true)")
    pg.wait_for_timeout(200)
    m0 = a.q(f"byId('{pid}').muted")
    pg.click('label.lrow:has(#gv)')
    pg.wait_for_timeout(150)
    check('Parent', 'Game voice toggle flips profile.muted', a.q(f"byId('{pid}').muted") != m0)
    pg.click('label.lrow:has(#gv)')
    # turn off screen now → child sees lock overlay
    pg.click('#toff')
    pg.wait_for_timeout(200)
    ended = a.q(f"rec(byId('{pid}')).ended")
    a.q(f"lockParent();SES.pid='{pid}';go('play',{{}},false,true)")
    pg.wait_for_timeout(1600)
    ov = pg.evaluate("!!document.querySelector('.timesup:not(.pinask)')")
    s = shot(pg, 'kid-screen-off')
    check('Parent', 'Turn off screen now → child sees rest overlay', ended and ov, (ended, ov))
    # parent unlock from overlay with PIN
    pg.click('.timesup summary')
    pg.fill('#tpin', '246810')
    pg.click('.timesup [data-add="15"]')
    pg.wait_for_timeout(1500)
    check('Parent', 'Overlay: parent PIN + "+15 min" lifts the lock', not pg.evaluate("!!document.querySelector('.timesup:not(.pinask)')") and not a.q(f"rec(byId('{pid}')).ended"))
    # turn off all kids
    a.q("unlockParent('hub')")
    pg.wait_for_timeout(300)
    pg.click('#offall')
    pg.wait_for_timeout(200)
    on = a.q('S.pauseAll&&S.pauseAll.on')
    other = a.q("S.profiles.find(p=>p.name==='Hamza').id")
    a.q(f"lockParent();SES.pid='{other}';go('play',{{}},false,true)")
    pg.wait_for_timeout(1600)
    ov2 = pg.evaluate("!!document.querySelector('.timesup:not(.pinask)')")
    check('Parent', 'Turn off all kids’ screens → every child locked', on and ov2, (on, ov2))
    a.q("$$('.timesup').forEach(x=>x.remove());S.pauseAll={on:false};save();unlockParent('hub')")
    pg.wait_for_timeout(300)
    # Quran surahs approval
    a.q(f"go('psurahs',{{pid:'{pid}'}})")
    pg.wait_for_timeout(300)
    n0 = len(a.q(f"Object.keys(byId('{pid}').quran)"))
    pg.click('[data-qs="2"]')
    pg.wait_for_timeout(150)
    n1 = len(a.q(f"Object.keys(byId('{pid}').quran)"))
    pg.click('[data-qs="2"]')
    pg.wait_for_timeout(150)
    check('Parent', 'Quran surahs: approve / un-approve updates the list', n1 == n0 + 1 and len(a.q(f"Object.keys(byId('{pid}').quran)")) == n0, (n0, n1))
    shot(pg, 'parent-surahs')
    # Other parent pages render
    pages = ['parent', 'p-profiles', 'p-limits', 'p-mission', 'p-quran', 'p-goals', 'p-reports', 'p-flags', 'p-settings', 'p-salah', 'guides', 'liked', 'feedback']
    bad = {}
    for v in pages:
        e0 = a.nerr()
        a.q(f"SES.ui.pk='{pid}';go('{v}',{{pid:'{pid}'}},false,true)")
        pg.wait_for_timeout(350)
        txt = pg.inner_text('#app')
        if a.nerr() > e0 or len(txt) < 30 or a.q('CUR.v') != v:
            bad[v] = (a.q('CUR.v'), txt[:60], a.errs[e0:][:1])
        shot(pg, f'parent-{v}')
    check('Parent', f'All {len(pages)} parent pages render without errors', not bad, bad)
    # approvals tab
    a.q(f"SES.ui.pk='{pid}';(SES.ui.ap=SES.ui.ap||{{tab:'ap',f:'fit',open:{{}}}}).tab='ap';go('p-profiles',{{}},false,true)")
    pg.wait_for_timeout(400)
    nchk = pg.evaluate("document.querySelectorAll('#app input[type=checkbox]').length")
    check('Parent', 'Approvals list shows toggles', nchk > 10, nchk)
    shot(pg, 'parent-approvals')
    # backup / restore / erase safeguards
    a.q("go('p-settings',{},false,true)")
    pg.wait_for_timeout(400)
    code = a.q('backupCode()')
    check('Parent', 'Backup code never contains the parent PIN', '246810' not in a.q("JSON.stringify(parseBackup(backupCode()))") and 'pin' not in a.q("parseBackup(backupCode())"), '')
    pg.click('#rsd summary, #sb details summary')
    pg.fill('#rc', 'LLC1:not-a-backup')
    pg.click('#rs1')
    pg.wait_for_timeout(300)
    check('Parent', 'Restore rejects a bad code without touching data', bool(pg.inner_text('#rm').strip()) and a.q('S.profiles.length') == 6, pg.inner_text('#rm'))
    pg.fill('#rc', code)
    pg.click('#rs1')
    pg.wait_for_timeout(400)
    asks = pg.evaluate("!!document.querySelector('.pinask,.sheet')")
    s = shot(pg, 'parent-restore-confirm')
    check('Parent', 'Restore asks for confirmation/PIN before replacing', asks, '')
    a.q("$$('.pinask,.sheet').forEach(x=>x.remove())")
    pg.click('#rs')
    pg.wait_for_timeout(300)
    asks = pg.evaluate("!!document.querySelector('.pinask')")
    pg.click('.pinask [data-x]')
    pg.wait_for_timeout(200)
    check('Parent', 'Erase asks for PIN; Cancel keeps the family', asks and a.q('!!S&&S.profiles.length===6'))
    # change PIN form
    pg.fill('#n0', '246810')
    pg.fill('#n1', '1234')
    pg.fill('#n2', '1234')
    pg.click('#ss button.pri')
    pg.wait_for_timeout(200)
    lab = pg.inner_text('label[for=n1]')
    rejected = a.q('S.pin') == '246810'
    check('Parent', 'Change PIN: 4-digit PIN rejected (6 required)', rejected, pg.inner_text('#fb'))
    if '4–12' in lab:
        finding('Low', 'Parent', 'Change-PIN label says "4–12 digits" but only exactly 6 digits are accepted',
                'Settings → Backup & settings → Security', 'Label "New PIN (6 digits)", maxlength 6', f'Label "{lab}", maxlength 12; entering 4 digits shows "Use exactly 6 digits."',
                '', 'pviews.js p-settings (#n1/#n2)')
    check('Parent', 'No JS errors on parent screens', not a.errs, a.errs[:3])
    a.close()


# ================================================================ 5. KIDS: every activity × 3 ages
def t_activities(browser, base, family, quick=False):
    a = App(browser, base, 'acts')
    a.goto('/', 300)
    pg = a.page
    a.q(f"S={family};S.profiles.forEach(p=>{{p.cap=0;p.hoursOn=false}});save()")
    ids = a.q("Object.keys(ACT)")
    meta = a.q("Object.fromEntries(Object.entries(ACT).map(([k,v])=>[k,[v.subj,v.kind,v.ages||[3,99],!!v.hidden,v.title]]))")
    NOTES.append(f'ACT registry: {len(ids)} activities ({sum(1 for k in ids if meta[k][3])} hidden: {[k for k in ids if meta[k][3]]})')
    kids = {n: a.q(f"S.profiles.find(p=>p.name==='{n}').id") for n in ['Amina', 'Bilal', 'Hamza']}
    # visible-through-UI counts per kid (normal approvals)
    for n, kid in kids.items():
        a.q(f"SES.pid='{kid}';SES.parent=false;go('play',{{}},false,true)")
        pg.wait_for_timeout(250)
        cats = pg.eval_on_selector_all('.catt', 'e=>e.map(x=>x.dataset.cat)')
        tot = a.q("visibleFor(viewer()).length")
        NOTES.append(f'{n}: {len(cats)} categories, {tot} activities visible')
        shot(pg, f'kid-play-{n}')
        for c in cats:
            a.q(f"go('cat',{{s:{json.dumps(c)}}})")
            pg.wait_for_timeout(100)
            broken = pg.evaluate("[...document.images].filter(i=>i.complete&&i.naturalWidth===0).length")
            if broken:
                check('Kids', f'{n}: category {c} images', False, broken)
    run = [(n, kid, i) for n, kid in kids.items() for i in ids]
    if quick:
        run = run[::3]
    fails, noexit, nostep, deny, quizbad, longt = [], [], [], {}, [], []
    t0 = time.time()
    for n, kid, i in run:
        e0 = a.nerr()
        a.q(f"$$('.timesup,.sheet,.tz').forEach(x=>x.remove());SES.pid='{kid}';SES.parent=false;HIST.length=0;go('play',{{}},false,true)")
        a.q(f"go('act',{{id:'{i}'}})")
        pg.wait_for_timeout(450)
        tl0 = pg.evaluate('performance.now()')
        st = pg.evaluate("()=>({stage:!!document.querySelector('#stage'),err:/Something went wrong/.test(document.body.innerText),exit:(()=>{const b=document.querySelector('#backBtn');return !!b&&!b.hidden&&b.offsetParent!==null})(),v:''})")
        txt = pg.evaluate("document.body.innerText")
        bad_e = sorted(set(EMOJI_DENY.findall(txt)))
        if bad_e:
            deny.setdefault(i, set()).update(bad_e)
        for ch in set(REVIEW_E.findall(txt)):
            HANDS.setdefault(ch, set()).add(i)
        if PIG.search(txt):
            deny.setdefault(i, set()).add('pig-word')
        stepped = False
        # quiz rule
        if pg.query_selector('#stage .qopts .opt'):
            q = pg.evaluate("""()=>{const pr=document.querySelector('#stage .prompt');const t=pr?pr.textContent:'';return {t,read:!!document.querySelector('#stage .qtools button,#stage button.say')}}""")
            if SACRED_Q.search(q['t'] or '') and not q['read']:
                quizbad.append((n, i, 'no Read-it-to-me on ﷺ/Arabic/emoji question', q['t'][:60]))
            sp0 = pg.evaluate('window.__qa.speak+window.__qa.play')
            try:
                pg.click('#stage .qopts .opt:not([disabled]) >> nth=0', timeout=2000)
                pg.wait_for_timeout(250)
                st2 = pg.evaluate("()=>({sel:!!document.querySelector('#stage .opt.sel,#stage .opt[aria-pressed=true]'),graded:!!document.querySelector('#stage .opt.ok,#stage .opt.bad,#stage .fb.ok,#stage .fb.bad,#stage .win'),sub:(()=>{const b=document.querySelector('#qsub,#stage [id$=sub]');return b?(b.disabled?'disabled':'on'):'none'})()})")
                sp1 = pg.evaluate('window.__qa.speak+window.__qa.play')
                if st2['graded']:
                    quizbad.append((n, i, 'graded on tap (no Submit step)', st2))
                elif st2['sub'] == 'none':
                    quizbad.append((n, i, 'no Submit button', st2))
                elif st2['sub'] == 'on':
                    sig0 = pg.evaluate(SIG_JS)
                    pg.click('#qsub,#stage [id$=sub] >> nth=0', timeout=2000)
                    pg.wait_for_timeout(300)
                    if pg.evaluate(SIG_JS) == sig0:
                        quizbad.append((n, i, 'Submit did not grade', st2))
                if sp1 != sp0:  # owner rule (Dec 22 2026): selecting an answer never speaks; voice only on Read me
                    quizbad.append((n, i, 'tap on an option spoke without Read me', ''))
                stepped = True
            except Exception as ex:
                quizbad.append((n, i, 'click failed', str(ex)[:80]))
        if not stepped:
            cands = pg.evaluate(PICK_JS)
            for k in range(min(3, len(cands))):
                sig0 = pg.evaluate(SIG_JS)
                try:
                    el = pg.query_selector(f'[data-qa-c="{k}"]')
                    if not el:
                        continue
                    tag = el.evaluate('e=>e.tagName')
                    if tag == 'CANVAS':
                        el.click(timeout=1500)
                        pg.keyboard.press('ArrowRight')
                        pg.keyboard.press('Space')
                    elif tag == 'INPUT':
                        el.fill('3')
                        pg.keyboard.press('Enter')
                    else:
                        el.click(timeout=1500)
                    pg.wait_for_timeout(350)
                except Exception:
                    continue
                if pg.evaluate(SIG_JS) != sig0:
                    stepped = True
                    break
            if not stepped:
                nostep.append((n, i, cands[:3]))
        lts = pg.evaluate(f"window.__qa.lt.filter(x=>x[0]>={tl0 - 500}&&x[1]>500)")
        if lts:
            longt.append((n, i, max(x[1] for x in lts)))
        if not st['stage'] or st['err'] or a.nerr() > e0:
            fails.append((n, i, st, [e[1][:160] for e in a.errs[e0:]][:2]))
            shot(pg, f'act-fail-{n}-{i}')
        if not st['exit'] and i != 'tiny':
            noexit.append((n, i))
        # Exit works
        if pg.query_selector('.tz'):
            a.q("go('play',{},false,true)")
        else:
            try:
                b = pg.query_selector('#backBtn')
                if b and b.is_visible():
                    b.click(timeout=1500)
                    pg.wait_for_timeout(150)
                    if a.q('CUR.v') == 'act':
                        noexit.append((n, i, 'Exit click did not leave'))
            except Exception:
                pass
    dur = time.time() - t0
    NOTES.append(f'Activity sweep: {len(run)} opens in {dur:.0f}s')
    check('Kids', f'All {len(run)} activity opens render with no JS error', not fails, fails[:6])
    for n, i, st, er in fails[:15]:
        finding('High', 'Kids', f'Activity "{i}" fails to open cleanly for {n}', f'Child {n} → Play → {meta[i][0]} → {meta[i][4]}',
                'Activity renders with no JS error', f'{st} errors={er}', f'qa/shots/act-fail-{n}-{i}.png', f'src/g/{i}.js or src/*.js (ACT.{i})')
    check('Kids', 'Every activity has a visible Exit (Little Ones uses its hold-✕ gate)', not noexit, noexit[:8])
    if noexit:
        finding('Medium', 'Kids', f'{len(noexit)} activity opens without a working Exit', 'Open the listed activities', 'Exit button visible and returns to the category', str(noexit[:10]), '', 'core.js render / the activity')
    check('Kids', 'Every activity playable ≥1 step (state changed after a tap)', not nostep, nostep[:10])
    if nostep:
        finding('Low', 'Kids', f'{len(nostep)} activity opens showed no state change after the first tap (manual check)', 'Open each listed activity and tap the first control',
                'Visible response to the first tap', '; '.join(f'{n}/{i}' for n, i, _ in nostep[:25]), '', 'per activity (may be a harness limit: drag-only or timed games)')
    check('Kids', 'Quiz flow: tap selects silently, Submit grades, Read me present', not quizbad, quizbad[:5])
    if quizbad:
        finding('Medium', 'Kids', f'Quiz flow rule broken in {len(set(x[1] for x in quizbad))} quiz(zes)', 'Open the quiz, tap an option, then Submit',
                'Tap = select silently (no grading); Submit grades; Read me on every question', str(quizbad[:6]), '', 'lessons.js quizRun/bindQ or the activity')
    check('Compliance', 'No raw animal/person/face emoji or pig words inside activities', not deny, {k: ''.join(sorted(v)) for k, v in deny.items()})
    if deny:
        finding('High', 'Compliance', f'Raw animal/person emoji rendered in {len(deny)} activit{"y" if len(deny) == 1 else "ies"}', 'Open the listed activities and look at the content',
                'Animals only as closed-eye pic() stickers; no people/face emoji (BUILD Hard rules; Compliance C.3)',
                '; '.join(f'{k}: {" ".join(sorted(v))}' for k, v in list(deny.items())[:15]), '', 'the listed activity files (use pic()/ART)')
    for n, i, ms in longt:
        LONG.append((f'long task opening {i} ({n})', ms))
    if longt:
        worst = sorted(longt, key=lambda x: -x[2])[:8]
        finding('Low' if max(x[2] for x in longt) < 1500 else 'Medium', 'Performance', f'{len(longt)} activity opens had a main-thread task >500 ms',
                'Open the listed activity (local server, desktop CPU)', 'No task >500 ms', '; '.join(f'{i}/{n}: {ms} ms' for n, i, ms in worst), '', 'listed activity init')
    if HANDS:
        NOTES.append('Hand emoji shown in activities (manual review, not people/faces): ' + '; '.join(f'{k} in {sorted(v)}' for k, v in HANDS.items()))
    check('Kids', 'No JS errors in activity sweep', not a.errs, a.errs[:3])
    voice_coverage(a, 'activity sweep')
    a.close()
    return meta


def voice_coverage(a, where):
    """Share of spoken lines (unique lang+text passed to say()) that have no recorded clip and fall back to device TTS."""
    try:
        said = a.page.evaluate('[...window.__said.values()]')
    except Exception as ex:
        NOTES.append(f'Voice coverage ({where}): not measured ({ex})')
        return
    if not said:
        NOTES.append(f'Voice coverage ({where}): no spoken lines')
        return
    names = re.compile(r'Amina|Bilal|Hamza|Parent|Age \d+')       # user-typed names are never pre-recorded
    lines = [x for x in said if not names.search(x['t'])]
    miss = [x for x in lines if not x['hit']]
    pct = 100 * len(miss) / max(1, len(lines))
    NOTES.append(f'Voice coverage ({where}): {len(lines)} unique spoken lines, {len(miss)} on device voice ({pct:.1f}%)')
    ok = check('Voice', f'Recorded voice covers spoken lines ({where}): {pct:.1f}% device-TTS fallback', pct <= 5,
               '; '.join(f"{x['l']}:{x['t'][:40]}" for x in miss[:8]))
    if not ok:
        finding('Medium', 'Voice', f'{pct:.0f}% of spoken lines use the device voice instead of recorded clips ({where})',
                'Open activities as a pre-reader (age ≤5) and listen to prompts/praise', '≤5% of say() lines fall back to device TTS',
                '; '.join(f"{x['l']}: {x['t'][:50]}" for x in miss[:12]), '',
                'record them: /home/claude/voice capture.py → static.py → merge.py --apply → gen.py; regenerate aud.js')


# ================================================================ 5b. stars, levels, limits, back
def t_kid_rules(browser, base, family):
    a = App(browser, base, 'kidrules')
    a.goto('/', 300)
    pg = a.page
    a.q(f"S={family};S.profiles.forEach(p=>{{p.cap=0;p.hoursOn=false}});save()")
    kid = a.q("S.profiles.find(p=>p.name==='Bilal').id")
    a.q(f"SES.pid='{kid}';go('play',{{}},false,true)")
    # stars daily cap
    got = a.q("(()=>{const p=P();const s0=p.stars;const ids=Object.keys(ACT).filter(i=>ACT[i].subj!=='Quran');for(let k=0;k<6;k++)logTask(p,ids[0],{ok:true,first:true});const one=p.stars-s0;for(const i of ids.slice(1,15))for(let k=0;k<3;k++)logTask(p,i,{ok:true,first:true});return [one,p.stars-s0]})()")
    check('Kids', 'Stars: max 3 per activity per day, 20 per child per day', got[0] == 3 and got[1] == 20, got)
    # levels change difficulty
    cand = ['sudoku', 'hanoi', 'memory', 'mathpractice', 'tables', 'spelling', 'patterns', 'balance', 'wordhunt', 'cagesums']
    ids = [i for i in cand if a.q(f"!!ACT['{i}']")][:5]
    res = {}
    for i in ids:
        sig = []
        for lv in (1, 30):
            a.q(f"P().prog['{i}']={{lvl:{lv},n:0}};save();go('act',{{id:'{i}'}},false,true)")
            pg.wait_for_timeout(500)
            sig.append(pg.evaluate("()=>{const s=document.querySelector('#stage');return [s.querySelectorAll('*').length,(s.innerText.match(/\\d+/g)||[]).map(Number).reduce((m,x)=>Math.max(m,x),0),(document.querySelector('.lvl')||{}).textContent||'']}"))
            shot(pg, f'level-{i}-{lv}')
        res[i] = sig
    diff = {i: s for i, s in res.items() if s[0][:2] != s[1][:2]}
    check('Kids', f'Levels 1 vs 30 change the activity ({len(diff)}/{len(res)} differ in size or numbers)', len(diff) == len(res), res)
    if len(diff) < len(res):
        finding('Low', 'Kids', 'Level 1 and level 30 look the same in a spot-check (manual review)', 'Set level 1, open; set level 30, open',
                'Visibly harder content at level 30', {k: v for k, v in res.items() if k not in diff}, '', 'g/<game>.js tier() use')
    # child languages: uz / ru / ar (RTL)
    lg = {}
    for L in ['uz', 'ru', 'ar']:
        a.q(f"P().lang='{L}';save();go('play',{{}},false,true)")
        pg.wait_for_timeout(250)
        lg[L] = pg.evaluate("(()=>{const h=document.querySelector('#app h1');return [h.textContent,h.getAttribute('dir')]})()")
    a.q("P().lang='en';save()")
    check('Kids', 'Child UI in uz / ru / ar, Arabic is RTL', lg['uz'][0].startswith('Salom') and lg['ru'][0].startswith('Салам') and lg['ar'][1] == 'rtl', lg)
    # back/popstate
    a.q(f"go('play',{{}},false,true)")
    pg.wait_for_timeout(200)
    a.q("go('cat',{s:'Math'})")
    pg.wait_for_timeout(150)
    a.q("go('act',{id:Object.keys(ACT).find(i=>ACT[i].subj==='Math')})")
    pg.wait_for_timeout(300)
    pg.go_back()
    pg.wait_for_timeout(400)
    v1, u1 = a.q('CUR.v'), pg.url
    pg.go_back()
    pg.wait_for_timeout(400)
    v2, u2 = a.q('CUR.v'), pg.url
    pg.go_back()
    pg.wait_for_timeout(400)
    v3, u3 = a.q('CUR.v'), pg.url
    check('Kids', 'Browser Back walks act → cat → play and stays inside the app', v1 == 'cat' and v2 == 'play' and u3.startswith(base) and v3 == 'play', [(v1, u1), (v2, u2), (v3, u3)])
    # time limit over Little Ones (full screen)
    little = a.q("S.profiles.find(p=>p.name==='Amina').id")
    a.q(f"SES.pid='{little}';go('act',{{id:'tiny'}},false,true)")
    pg.wait_for_timeout(400)
    pg.click('#tgo')
    pg.wait_for_timeout(500)
    tz = pg.evaluate("!!document.querySelector('.tz')")
    a.q("P().cap=1;rec(P()).sec=61;lastInput=Date.now();save()")
    pg.wait_for_timeout(2200)
    top = pg.evaluate("(()=>{const e=document.elementFromPoint(innerWidth/2,innerHeight/2);return !!(e&&e.closest('.timesup'))})()")
    gone = not pg.evaluate("!!document.querySelector('.tz')")
    s = shot(pg, 'limit-over-littleones')
    ok = check('Kids', 'Time limit overlay appears above Little Ones full screen and ends it', tz and top and gone, (tz, top, gone))
    if not ok:
        finding('High', 'Kids', 'Time-limit overlay not on top of Little Ones', 'Amina (4) → Little Ones → Start; reach the daily cap', 'Rest overlay on top; game closes', f'tz={tz} top={top} tz removed={gone}', s, 'core.js timesUp / tiny.js')
    a.q("$$('.timesup').forEach(x=>x.remove());P().cap=0;rec(P()).sec=0;save()")
    # Turn-off over Ibrahim full screen
    a.q(f"SES.pid='{kid}';go('act',{{id:'umar'}},false,true)")
    pg.wait_for_timeout(500)
    pg.click('.ulv:not([disabled]) >> nth=0')
    pg.wait_for_timeout(700)
    try:
        pg.click('#uf', timeout=2000)
    except Exception:
        pass
    pg.wait_for_timeout(600)
    fs = pg.evaluate("!!document.querySelector('.uwrap.ufs')")
    shot(pg, 'ibrahim-fullscreen')
    a.q("rec(P()).ended=true;save()")
    pg.wait_for_timeout(1800)
    top = pg.evaluate("(()=>{const e=document.elementFromPoint(innerWidth/2,innerHeight/2);return !!(e&&e.closest('.timesup'))})()")
    gone = not pg.evaluate("!!document.querySelector('.uwrap.ufs')")
    s = shot(pg, 'turnoff-over-ibrahim')
    ok = check('Kids', 'Turn-off lock overlay appears above Ibrahim full screen and stops it', fs and top and gone, (fs, top, gone))
    if not ok:
        finding('High', 'Kids', 'Lock overlay not on top of Ibrahim’s Journey full screen', 'Bilal → Ibrahim’s Journey → level → Full screen; parent turns screen off', 'Overlay on top, game stopped', f'fs={fs} top={top} game removed={gone}', s, 'core.js timesUp / umar.js')
    a.q("$$('.timesup').forEach(x=>x.remove());rec(P()).ended=false;save()")
    check('Kids', 'No JS errors in kid rules', not a.errs, a.errs[:3])
    a.close()


# ================================================================ 6. STORIES
def t_stories(browser, base, family):
    a = App(browser, base, 'stories')
    a.goto('/', 300)
    pg = a.page
    a.q(f"S={family};S.profiles.forEach(p=>{{p.cap=0;p.storyOff=[]}});save()")
    kid = a.q("S.profiles.find(p=>p.name==='Bilal').id")
    a.q(f"SES.pid='{kid}';go('stories',{{}},false,true)")
    pg.wait_for_timeout(400)
    counts = {}
    for st in ['muslims', 'prophets']:
        pg.click(f'[data-set={st}]')
        pg.wait_for_timeout(1200)
        pg.evaluate("window.scrollTo(0,document.body.scrollHeight)")
        pg.wait_for_timeout(800)
        ids = pg.eval_on_selector_all('#sl [data-s]', 'e=>e.map(x=>x.dataset.s)')
        counts[st] = len(ids)
        broken = pg.evaluate("Promise.all([...document.images].map(i=>i.decode().then(()=>null).catch(()=>i.getAttribute('src'))))")
        broken = [b for b in broken if b]
        check('Stories', f'{st}: covers load (no broken images)', not broken, broken[:5])
        shot(pg, f'stories-{st}')
        e0 = a.nerr()
        bad = []
        for sid in ids:
            a.q(f"go('story',{{id:'{sid}'}})")
            pg.wait_for_timeout(120)
            if not pg.query_selector('.stpage') or a.nerr() > e0:
                bad.append(sid)
        check('Stories', f'{st}: all {len(ids)} stories open', not bad, bad[:5])
        a.q("go('stories',{},false,true)")
        pg.wait_for_timeout(200)
    check('Stories', '25 Prophets listed', counts.get('prophets') == 25, counts)
    # finished-reading rules, like, story check
    sid = a.q("PROPHETS[1].id")
    a.q(f"go('story',{{id:'{sid}'}})")
    pg.wait_for_timeout(300)
    s0 = a.q('P().stars')
    pg.evaluate("document.querySelector('#fin').scrollIntoView()") if False else None
    dis = pg.get_attribute('#fin', 'aria-disabled')
    pg.evaluate("document.querySelector('#fin').click()")
    pg.wait_for_timeout(300)
    early = a.q('P().stars') - s0
    pg.evaluate("document.querySelector('#endm').scrollIntoView()")
    pg.wait_for_timeout(500)
    pg.evaluate("document.querySelector('#fin').click()")
    pg.wait_for_timeout(300)
    fast = a.q('P().stars') - s0
    check('Stories', '"I finished reading": disabled until the end is reached; no star for instant tap', dis == 'true' and early == 0, (dis, early, fast))
    # pretend enough time passed: redraw and wait min time (≤20 s)
    a.q(f"go('story',{{id:'{sid}'}},false,true)")
    pg.wait_for_timeout(200)
    pg.evaluate("document.querySelector('#endm').scrollIntoView()")
    pg.wait_for_timeout(20500)
    pg.evaluate("document.querySelector('#fin').click()")
    pg.wait_for_timeout(300)
    got = a.q('P().stars') - s0
    pg.evaluate("document.querySelector('#fin').click()")
    pg.wait_for_timeout(300)
    again = a.q('P().stars') - s0
    check('Stories', 'Star after reading to the end with enough time; no second star for same level', got == 1 and again == 1, (got, again))
    lk = pg.query_selector('#lk')
    if lk:
        lk.click()
        pg.wait_for_timeout(150)
    liked = a.q(f"(P().liked||[]).includes('{sid}')")
    check('Stories', 'Like heart saves the story to Liked', liked)
    readaloud = pg.evaluate("!!document.querySelector('.stpage .qtools, .stpage [data-say], .stpage .say')")
    check('Stories', 'No read-aloud button on story text (kids read themselves)', not readaloud)
    chk = pg.query_selector('#chk')
    if chk:
        chk.click()
        pg.wait_for_timeout(500)
        ok = a.q('CUR.v') == 'act' and pg.query_selector('#stage') is not None
        check('Stories', 'Story Check opens a quiz for the story', ok, a.q('CUR.v'))
        shot(pg, 'story-check')
    else:
        check('Stories', 'Story Check button present on a story page', False, 'no #chk')
    a.q("unlockParent('liked')")
    pg.wait_for_timeout(300)
    a.q(f"SES.ui.pk='{kid}';go('liked',{{}},false,true)")
    pg.wait_for_timeout(300)
    check('Stories', 'Parent sees the liked story under Learn → Liked Stories', pg.evaluate("document.querySelectorAll('#app .lrow').length") >= 1)
    check('Stories', 'No JS errors in stories', not a.errs, a.errs[:3])
    a.close()


# ================================================================ 7. QURAN READER
def t_quran(browser, base, family):
    a = App(browser, base, 'quran', quran='mock')
    a.goto('/', 300)
    pg = a.page
    a.q(f"S={family};S.profiles.forEach(p=>{{p.cap=0}});save()")
    kid = a.q("S.profiles.find(p=>p.name==='Bilal').id")
    a.q(f"SES.pid='{kid}';const k=P();k.quran={{}};[1,112,114].forEach(n=>k.quran[n]={{st:'learning',done:0,step:0,due:null}});k.qSet=true;save();go('reader',{{}},false,true)")
    pg.wait_for_timeout(400)
    rows = pg.eval_on_selector_all('#rl .qrow', 'e=>e.map(x=>+x.dataset.n)')
    check('Quran', 'Kid surah list = approved surahs only', rows == [1, 112, 114], rows)
    shot(pg, 'quran-list-kid')
    a.q("go('reader',{n:2},false,true)")
    pg.wait_for_timeout(300)
    check('Quran', 'Non-approved surah blocked for kid', pg.query_selector('#rbk') is not None)
    # basmala handling
    res = {}
    for n in (1, 9, 112):
        if n == 9:
            a.q("P().quran[9]={st:'learning',done:0,step:0,due:null};save()")
        a.q(f"go('reader',{{n:{n}}},false,true)")
        pg.wait_for_timeout(900)
        res[n] = pg.evaluate("()=>({bs:document.querySelectorAll('.rd-bs').length,first:((document.querySelector('.rd-ay .rd-main')||{}).textContent||'').slice(0,8)})")
    ok = res[1]['bs'] == 0 and res[9]['bs'] == 0 and res[112]['bs'] == 1 and not res[112]['first'].startswith('بِسْمِ')
    check('Quran', 'Basmala: separate line for 112, none for 1 (ayah 1) and 9', ok, res)
    shot(pg, 'quran-112-read')
    # Read / Listen UI
    pg.click('[data-md=listen]')
    pg.wait_for_timeout(300)
    lis = pg.evaluate("!!document.querySelector('.rq-listen')")
    pg.click('[data-md=read]')
    pg.wait_for_timeout(300)
    check('Quran', 'Read / Listen toggle switches the view', lis and not pg.evaluate("!!document.querySelector('.rq-listen')"))
    # play + time-up stops after current ayah
    NOTES.append('Quran reader: tapping the Listen tab starts recitation immediately; switching back to Read keeps it playing (by design?)' if a.q("[...MEDIA].some(m=>!m.paused)") else 'Quran reader: Listen tab does not auto-play')
    if not a.q("[...MEDIA].some(m=>!m.paused)"):
        pg.click('#pp')
    playing = False
    for _ in range(30):
        pg.wait_for_timeout(200)
        playing = a.q("[...MEDIA].some(m=>!m.paused&&m.currentTime>0)")
        if playing:
            break
    dur = a.q("(()=>{const m=[...MEDIA].find(m=>!m.paused);return m?m.duration:0})()")
    a.q("rec(P()).ended=true;save()")
    pg.wait_for_timeout(400)
    ov = pg.evaluate("!!document.querySelector('.timesup:not(.pinask)')")
    still = a.q("[...MEDIA].some(m=>!m.paused&&!m.ended)")
    pg.wait_for_timeout(int(max(2, (dur or 3)) * 1000) + 1500)
    after = a.q("[...MEDIA].some(m=>!m.paused&&!m.ended)")
    s = shot(pg, 'quran-timeup')
    ok = check('Quran', 'Time-up during recitation: overlay shows, current ayah keeps playing, then audio stops', playing and ov and still and not after,
               f'playing={playing} dur={dur} overlay={ov} still-playing-at-overlay={still} playing-after-ayah={after}')
    if not ok and playing and ov:
        finding('High', 'Quran', 'Recitation not handled correctly at time-up', 'Kid → Quran → surah → Play; parent turns screen off',
                'Current ayah finishes, then stops', f'still={still} after={after}', s, 'core.js timesUp / reader.js')
    a.q("$$('.timesup').forEach(x=>x.remove());rec(P()).ended=false;save();go('reader',{},false,true)")
    pg.wait_for_timeout(300)
    check('Quran', 'Resume: "Continue" button on the list after playing', pg.query_selector('#rcont') is not None)
    # offline graceful
    a.set_quran('abort')
    a.expect_net_errors = True
    e0 = a.nerr()
    a.q("P().quran[113]={st:'learning',done:0,step:0,due:null};save();go('reader',{n:113},false,true)")
    pg.wait_for_timeout(1500)
    txt = pg.inner_text('#app')
    s = shot(pg, 'quran-offline')
    ok = check('Quran', 'Offline (no cached text): friendly message, no JS error', ('internet' in txt.lower() or 'connect' in txt.lower()) and a.nerr() == e0, txt[-200:])
    if not ok:
        finding('Medium', 'Quran', 'Reader offline message missing', 'Block network → open an uncached surah', 'Friendly "connect once" message', txt[-200:], s, 'reader.js')
    a.q("go('reader',{n:112},false,true)")
    pg.wait_for_timeout(1000)
    check('Quran', 'Offline: previously opened surah loads from local cache', pg.evaluate("document.querySelectorAll('.rd-ay').length") > 0)
    a.expect_net_errors = False
    # parent sees all surahs
    a.q("unlockParent('hub');go('reader',{},false,true)")
    pg.wait_for_timeout(400)
    check('Quran', 'Parent reader lists all 114 surahs', pg.evaluate("document.querySelectorAll('#rl .qrow').length") == 114)
    check('Quran', 'No JS errors in reader', not a.errs, a.errs[:3])
    a.close()


def t_quran_reader():
    """Quran control bar + Quran Settings (qa/test_quran_reader.py, run on this build)."""
    r = subprocess.run([sys.executable, str(QA / 'test_quran_reader.py'), str(ROOT / 'index.html')], capture_output=True, text=True, timeout=400)
    n = 0
    for line in r.stdout.splitlines():
        if line.startswith(('PASS ', 'FAIL ')):
            n += 1
            check('Quran reader', line[5:].split('  — ')[0], line.startswith('PASS'), line)
    check('Quran reader', 'test_quran_reader.py ran', n > 0 and r.returncode in (0, 1), (r.stderr or r.stdout)[-300:])


# ================================================================ 8. STATIC COMPLIANCE
def t_static():
    h = (ROOT / 'index.html').read_text(encoding='utf-8')
    osc = len(re.findall(r'createOscillator|OscillatorNode', h))
    check('Compliance', 'No oscillators (pitched audio) in shipped JS', osc == 0, osc)
    tone = re.search(r"tone\(f=440[^}]*\}", h)
    check('Compliance', 'SFX.tone() maps to unpitched noise only', tone and 'this.noise(' in tone.group(0) and 'frequency.value=f' not in tone.group(0), tone.group(0)[:120] if tone else 'missing')
    pigs = [m.group(0) for m in PIG.finditer(h)]
    ctxs = [h[max(0, m.start() - 60):m.end() + 20].replace('\n', ' ') for m in PIG.finditer(h)]
    def in_comment(pos):
        ln = h.rfind('\n', 0, pos)
        seg = h[ln + 1:pos]
        c = seg.rfind('//')
        return c >= 0 and '`' not in seg[c:] and "'" not in seg[c:].replace("'", '', 0)[:0] + ''
    real = [h[max(0, m.start() - 60):m.end() + 20].replace('\n', ' ') for m in PIG.finditer(h) if not in_comment(m.start()) and not re.search(r'no (music, magic, )?pigs', h[max(0, m.start() - 40):m.end()], re.I)]
    check('Compliance', 'No "piggy"/pig words or pig emoji shipped (except the rule comment)', not real, real[:3])
    cres = [(m.group(0), h[max(0, m.start() - 80):m.end() + 40].replace('\n', ' ')) for m in CRESCENT.finditer(h)]
    NOTES.append('Crescent glyphs for manual review: ' + ('; '.join(f'{c} … {x}' for c, x in cres) or 'none'))
    instr = re.findall(r'.{30}(?:piano|drums?\b|xylophone|jingle|chime|melod|\bduff?\b|guitar|violin|trumpet).{30}', h, re.I)
    NOTES.append(f'Instrument words in shipped text ({len(instr)}) for manual review: ' + ' | '.join(i.replace('\n', ' ') for i in instr[:8]))
    art_tiny = sorted(p.name for p in (ROOT / 'art').glob('tiny-*'))
    used = [n for n in art_tiny if n.split('.')[0] in h]
    NOTES.append(f'Little Ones art present: {art_tiny}; referenced by index.html: {used}')
    if any('piano' in n or 'drums' in n for n in art_tiny) and not any('piano' in n or 'drums' in n for n in used):
        finding('Low', 'Compliance', 'Unused instrument art still shipped (art/tiny-piano.webp, art/tiny-drums.webp)', 'ls art/', 'Removed instrument art not deployed',
                'Files are deployed but not referenced (also precached by the service worker → downloaded to every device)', '', 'build_pwa.py media copy / art/out')
    # crescent sticker exists but 🌙 not in ART
    if (ROOT / 'art/stk-crescent.webp').exists() and "'🌙':'crescent'" not in h:
        finding('Low', 'Compliance', 'Crescent word in First Letter is silently skipped: 🌙 is not mapped to art/stk-crescent.webp',
                'grep "🌙" src/tiny.js; check ART map in core.js', 'Crescent shown via the horns-up sticker (stk-crescent) or removed', '🌙 entry is dead content; sticker shipped but unused. Review sticker orientation (horns up) before mapping.', '', 'core.js ART / tiny.js IWORDS')


# ================================================================ 9. RESPONSIVE
SCREENS = [
    ('setup', None, "S=null;go('setup',{},false,true)", False),
    ('who', None, "go('who',{},false,true)", False),
    ('pin', None, "go('pin',{to:'hub'},false,true)", False),
    ('play', 'Bilal', "go('play',{},false,true)", True),
    ('cat-math', 'Bilal', "go('cat',{s:'Math'})", True),
    ('quiz', 'Bilal', "go('act',{id:Object.keys(ACT).find(i=>ACT[i].kind==='quiz')})", True),
    ('stories', 'Bilal', "go('stories',{},false,true)", True),
    ('story', 'Bilal', "go('story',{id:PROPHETS[0].id})", True),
    ('quran-kid', 'Bilal', "go('quran',{},false,true)", True),
    ('hub', 'P', "unlockParent('hub')", False),
    ('pman', 'P', "unlockParent('settings');go('pman',{pid:S.profiles.find(p=>p.name==='Bilal').id})", False),
    ('report', 'P', "unlockParent('reports');go('rep',{pid:S.profiles.find(p=>p.name==='Bilal').id})", False),
]
TAP_JS = r"""(min)=>{const out=[];const els=[...document.querySelectorAll('#app button,#app a[href],#app [role=button],#app select,#app input:not([type=hidden]):not([type=checkbox]):not([type=radio]),#nav button:not([hidden] *),label.lrow')];
 for(const e of els){const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;const s=getComputedStyle(e);if(s.visibility==='hidden'||s.display==='none'||e.closest('[hidden]'))continue;
  const h=Math.min(r.width,r.height);if(h<min-0.5)out.push([Math.round(r.width)+'x'+Math.round(r.height),(e.id?'#'+e.id+' ':'')+(e.className||e.tagName)+' '+(e.textContent||e.getAttribute('aria-label')||'').trim().slice(0,24)])}
 const ow=document.documentElement.scrollWidth>innerWidth+1;
 const clip=[...document.querySelectorAll('#app h1,#app h2,#app b,#app .btn,#app .tag')].filter(e=>{const s=getComputedStyle(e);return e.scrollWidth>e.clientWidth+2&&(s.overflow==='hidden'||s.textOverflow==='ellipsis'||s.whiteSpace==='nowrap')}).map(e=>(e.textContent||'').trim().slice(0,24)).slice(0,5);
 const offR=[...document.querySelectorAll('#app *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+2&&!e.closest('.car,.cont,.mchips,.jump,.cjump,.seg,.rd-bar,.pinbx,.qrow')}).map(e=>e.tagName+'.'+(e.className||'')).slice(0,3);
 return {small:out.slice(0,12),n:out.length,overflowX:ow,clip,offR}}"""


def t_responsive(browser, base, family):
    vps = [(390, 844), (820, 1180), (1180, 820)]
    issues = []
    for w, h in vps:
        a = App(browser, base, f'resp-{w}', vp=(w, h))
        a.goto('/', 300)
        pg = a.page
        for name, who, js, kid in SCREENS:
            a.q(f"S={family};S.profiles.forEach(p=>{{p.cap=0}});save();SES.parent=false;HIST.length=0")
            if who == 'Bilal':
                a.q("SES.pid=S.profiles.find(p=>p.name==='Bilal').id")
            a.q(js)
            pg.wait_for_timeout(500)
            s = shot(pg, f'resp-{name}-{w}x{h}')
            r = pg.evaluate(TAP_JS, 56 if kid else 44)
            if w == 390:
                bad_e = sorted(set(EMOJI_DENY.findall(pg.evaluate('document.body.innerText'))))
                if bad_e:
                    check('Compliance', f'No animal/person emoji on screen "{name}"', False, ' '.join(bad_e))
            if r['n'] or r['overflowX'] or r['clip'] or r['offR']:
                issues.append((name, f'{w}x{h}', r, s))
        a.close()
    small_kid = [(n, v, r['small'][:4]) for n, v, r, s in issues if r['n'] and n in ('play', 'cat-math', 'quiz', 'stories', 'story', 'quran-kid')]
    small_par = [(n, v, r['small'][:4]) for n, v, r, s in issues if r['n'] and n not in ('play', 'cat-math', 'quiz', 'stories', 'story', 'quran-kid')]
    ovf = [(n, v, r['offR'] or 'page scrolls sideways') for n, v, r, s in issues if r['overflowX'] or r['offR']]
    clip = [(n, v, r['clip']) for n, v, r, s in issues if r['clip']]
    check('Responsive', 'No horizontal overflow on 12 key screens × 3 sizes', not ovf, ovf[:6])
    check('Responsive', 'Kid screens: tap targets ≥56 px', not small_kid, small_kid[:6])
    check('Responsive', 'Parent screens: tap targets ≥44 px', not small_par, small_par[:6])
    check('Responsive', 'No clipped/ellipsised headings or buttons', not clip, clip[:6])
    if ovf:
        finding('Medium', 'Responsive', 'Content wider than the screen', 'Open the listed screen at the listed size', 'No sideways scroll / nothing cut off at the right edge',
                '; '.join(f'{n}@{v}: {o}' for n, v, o in ovf[:8]), f'qa/shots/resp-{ovf[0][0]}-{ovf[0][1]}.png', 'head.html / afia.js CSS')
    if small_kid:
        finding('Medium', 'Responsive', 'Kid tap targets smaller than 56 px', 'Open the listed kid screen', 'All kid targets ≥56 px (BUILD/spec-ui)',
                '; '.join(f'{n}@{v}: {x}' for n, v, x in small_kid[:6]), f'qa/shots/resp-{small_kid[0][0]}-{small_kid[0][1]}.png', 'head.html / core.js / views.js / lessons.js CSS')
    if small_par:
        finding('Low', 'Responsive', 'Parent tap targets smaller than 44 px', 'Open the listed parent screen', 'All targets ≥44 px',
                '; '.join(f'{n}@{v}: {x}' for n, v, x in small_par[:6]), f'qa/shots/resp-{small_par[0][0]}-{small_par[0][1]}.png', 'afia.js / core.js CSS')
    if clip:
        finding('Low', 'Responsive', 'Clipped text (ellipsis/hidden overflow)', 'Open the listed screen', 'Full text visible', '; '.join(f'{n}@{v}: {c}' for n, v, c in clip[:6]), '', 'CSS')


# ================================================================ report
def write_report(path_list):
    passed = [c for c in CHECKS if c[2]]
    failed = [c for c in CHECKS if not c[2]]
    F = sorted(FINDINGS, key=lambda f: SEV_ORDER[f['sev']])
    for n, f in enumerate(F, 1):
        f['id'] = f'QA-{n:02d}'
    cnt = {s: sum(1 for f in F if f['sev'] == s) for s in SEV_ORDER}
    L = [f'# AFIA Kids — QA report {dt.date.today().isoformat()}', '',
         f'**Summary:** {len(passed)} checks PASS · {len(failed)} checks FAIL · findings: Blocker {cnt["Blocker"]}, High {cnt["High"]}, Medium {cnt["Medium"]}, Low {cnt["Low"]} · '
         f'build `{re.search(chr(39) + "llc-([0-9-]+)" + chr(39), (ROOT / "sw.js").read_text()).group(1)}` · git `{git_head()}` · run time {time.time() - T0:.0f} s', '',
         '## Findings (by severity)', '',
         '| ID | Sev | Area | Issue | Steps to reproduce | Expected | Actual | Screenshot | Suspected file |', '|---|---|---|---|---|---|---|---|---|']
    esc = lambda s: str(s).replace('|', '\\|').replace('\n', ' ')
    for f in F:
        L.append(f"| {f['id']} | {f['sev']} | {f['area']} | {esc(f['title'])} | {esc(f['steps'])} | {esc(f['expected'])} | {esc(f['actual'])} | {esc(f['shot'])} | {esc(f['file'])} |")
    if not F:
        L.append('| – | – | – | No findings | | | | | |')
    L += ['', '## Failed checks', ''] + ([f'- [{a}] {n} — {d}' for a, n, ok, d in failed] or ['- none'])
    L += ['', '## Passed checks', ''] + [f'- [{a}] {n}' for a, n, ok, d in passed]
    L += ['', '## Console / page errors', ''] + ([f'- {w}: {e}' for w, e in ERRORS[:40]] or ['- none'])
    L += ['', '## Asset requests ≥400 (same origin)', ''] + ([f'- {s} {u}' for u, s in list(BAD_HTTP.items())[:40]] or ['- none'])
    L += ['', '## Performance', '', f'- index.html: {(ROOT / "index.html").stat().st_size / 1024 / 1024:.2f} MB (single file; all JS/CSS inline)',
          f'- media downloaded to every device after install: art {sum(f.stat().st_size for f in (ROOT / "art").glob("*")) / 1e6:.1f} MB + audio {sum(f.stat().st_size for f in (ROOT / "audio").glob("*")) / 1e6:.1f} MB',
          f'- sw.js precache list: {len(re.findall(chr(34) + "(?:audio|art)/", (ROOT / "sw.js").read_text()))} media files'] + [f'- {k}: {v}' for k, v in LONG]
    L += ['', '## Notes', ''] + [f'- {n}' for n in NOTES]
    L += ['', '## Not testable here', '',
          '- Cross-device family sync (Claude private storage) and conflict handling.',
          '- Real iPad/iPhone Safari: audio unlock, speech voices (Uzbek), Guided Access, orientation lock, add-to-home-screen, storage eviction.',
          '- Real Quran API/CDN content and the offline surah download (mocked locally: text + one recorded clip).',
          '- App-in-background auto-lock (visibilitychange ≥20 s) — needs a real tab switch.',
          '- Salah reminder timing at real prayer times; multi-day star/mission roll-over.',
          '- Visual judgement of art (closed eyes, crescent orientation, modesty) — screenshots provided for manual review.']
    txt = '\n'.join(L) + '\n'
    for p in path_list:
        Path(p).parent.mkdir(parents=True, exist_ok=True)
        Path(p).write_text(txt, encoding='utf-8')
    return cnt


def git_head():
    try:
        return subprocess.check_output(['git', '-C', str(ROOT), 'rev-parse', '--short', 'HEAD'], text=True).strip()
    except Exception:
        return '?'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--port', type=int, default=8765)
    ap.add_argument('--quick', action='store_true', help='open every 3rd activity only')
    ap.add_argument('--out', action='append', default=[], help='extra report path (repeatable)')
    args = ap.parse_args()
    SHOTS.mkdir(parents=True, exist_ok=True)
    srv = start_server(args.port)
    base = f'http://127.0.0.1:{args.port}'
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
        section('Boot & PWA', t_pwa, browser, base)
        fam = {}
        section('Onboarding', lambda: fam.setdefault('s', t_onboarding(browser, base)))
        family = fam.get('s') or (QA / '.family.json').read_text()
        section('Demo', t_demo, browser, base)
        section('PINs', t_pins, browser, base, family)
        section('Parent', t_parent, browser, base, family)
        section('Kids: activities', t_activities, browser, base, family, args.quick)
        section('Kids: rules', t_kid_rules, browser, base, family)
        section('Stories', t_stories, browser, base, family)
        section('Quran', t_quran, browser, base, family)
        section('Quran reader', t_quran_reader)
        section('Compliance (static)', t_static)
        section('Responsive', t_responsive, browser, base, family)
        browser.close()
    srv.shutdown()
    if BAD_HTTP:
        finding('Medium', 'Assets', f'{len(BAD_HTTP)} same-origin requests failed (404/other)', 'Run the suite; see "Asset requests" list', 'No missing art/audio',
                '; '.join(f'{s} {u.split("/")[-1]}' for u, s in list(BAD_HTTP.items())[:10]), '', 'art/ audio/ or the referencing file')
    try:
        (QA / '.family.json').unlink()
    except Exception:
        pass
    out = [QA / f'report-{STAMP}.md'] + args.out
    cnt = write_report(out)
    print(f'\nReport: {out}\nFindings: {cnt}  time {time.time() - T0:.0f}s')
    sys.exit(1 if cnt['Blocker'] or cnt['High'] else 0)


if __name__ == '__main__':
    main()
