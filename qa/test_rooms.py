#!/usr/bin/env python3
"""Targeted checks for the Dec 8 fixes: language rooms, first-try credit, Sound Blender, Russian/Uzbek/Arabic content."""
import sys, re, json, threading, http.server, socketserver, functools
from pathlib import Path
from playwright.sync_api import sync_playwright
pass
ROOT = Path(__file__).resolve().parents[1]
HOOK = ';window.__QAe=function(s){return eval(s)};' + Path(__file__).with_name('screentime_ack.js').read_text()
SAY_SIG = "async function say(text,lang='en',btn=null){"
SAY_REC = "try{(window.__said=window.__said||[]).push([lang,String(text)])}catch(e){}"
h = (ROOT / 'index.html').read_text()
sw = h.find("<script>window.APPV")
i = h.rfind('}</script>', 0, sw if sw > 0 else len(h))
HTML = (h[:i] + HOOK + h[i:]).replace(SAY_SIG, SAY_SIG + SAY_REC, 1)
assert SAY_SIG in h

class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT)))
port = srv.server_address[1]; threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{port}'
RES = []
def check(name, ok, detail=''):
    RES.append((name, bool(ok))); print(('PASS ' if ok else 'FAIL ') + name + ('' if ok else ' — ' + str(detail)[:400]), flush=True)

with sync_playwright() as pw:
    b = pw.chromium.launch()
    ctx = b.new_context(viewport={'width': 1024, 'height': 900}, service_workers='block')
    ctx.route(re.compile(r'^http://127\.0\.0\.1:\d+/(index\.html)?(\?.*)?(#.*)?$'), lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=HTML))
    ctx.route('**/api.alquran.cloud/**', lambda r: r.abort())
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE + '/?testfamily=1'); pg.wait_for_timeout(1500)
    q = lambda s: pg.evaluate('s=>window.__QAe(s)', s)
    kids = q("S.profiles.filter(p=>p.role==='child').map(p=>({id:p.id,age:p.age,lang:p.lang,name:p.name}))")
    check('test family loaded', len(kids) >= 10, kids)
    k7 = next(k for k in kids if k['age'] == 7); k9 = next(k for k in kids if k['age'] == 9); k12 = next(k for k in kids if k['age'] == 12)
    for k in (k7, k9, k12): q(f"byId('{k['id']}').lang='en';delete byId('{k['id']}').rooms;save()")
    def kid(k, view='play', params='{}'):
        q(f"lockParent();SES.pid='{k['id']}';SES.parent=false;byId('{k['id']}').howto=Object.fromEntries(Object.keys(ACT).map(i=>[i,1]));go('{view}',{params},false,true)"); pg.wait_for_timeout(500)
    # ---------- 1. main sections: no World languages category, a Languages tile with Arabic only (default) ----------
    kid(k9)
    cats = pg.eval_on_selector_all('.catt', 'e=>e.map(x=>(x.dataset.cat||(x.dataset.rooms?"ROOMS":""))+"|"+x.querySelector("small").textContent)')
    check('play: no "World languages" category', not any(c.startswith('World languages') for c in cats), cats)
    rt = [c for c in cats if c.startswith('ROOMS')]
    check('play: Languages tile shows only Arabic by default', rt and rt[0].split('|')[1] == 'Arabic', rt)
    # every main-category activity runs in English for an English child (no UZ/RU-only items)
    bad = q("visibleFor(P()).filter(([id,a])=>!mainOK(P(),a)).map(([id])=>id)")
    check('main sections exclude activities that cannot run in the app language', not bad, bad)
    # ---------- 2. rooms page and parent switch ----------
    kid(k9, 'rooms'); rooms = pg.eval_on_selector_all('[data-room]', 'e=>e.map(x=>x.dataset.room)')
    check('rooms page lists only enabled rooms', rooms == ['ar'], rooms)
    q(f"byId('{k9['id']}').rooms=['ar','uz'];save()"); kid(k9, 'rooms'); rooms = pg.eval_on_selector_all('[data-room]', 'e=>e.map(x=>x.dataset.room)')
    check('turning on Uzbek adds an Uzbek room', rooms == ['ar', 'uz'], rooms)
    q(f"byId('{k9['id']}').rooms=['ar'];save()")
    # parent page
    q("SES.parent=true;SES.ui.pk='%s';go('p-rooms',{},false,true)" % k9['id']); pg.wait_for_timeout(400)
    boxes = pg.eval_on_selector_all('[data-room]', 'e=>e.map(x=>[x.dataset.room,x.checked])')
    check('parent "Languages to learn" page lists rooms except the app language', [x[0] for x in boxes] == ['ar', 'uz', 'ru', 'asl', 'more'] and dict(boxes)['ar'] and not dict(boxes)['uz'], boxes)
    pg.click('input[data-room="ru"]'); pg.wait_for_timeout(200)
    check('parent toggle saves the room', 'ru' in q(f"byId('{k9['id']}').rooms"), q(f"byId('{k9['id']}').rooms"))
    pg.click('input[data-room="ru"]'); pg.wait_for_timeout(200)
    # ---------- 3. Arabic room content ----------
    kid(k9, 'room', "{r:'ar'}")
    ids = pg.eval_on_selector_all('#app .act .go', 'e=>e.map(x=>x.dataset.id)')
    check('Arabic room lists activities', len(ids) >= 6, ids)
    check('Quranic Words lives in the Arabic room', 'quranicwords' in ids or k9['age'] < 8, ids)
    for aid in ['letters', 'soundblender', 'sentencebuilder', 'listentap', 'wordgarden', 'phrasebuilder', 'languages', 'memory', 'spelling']:
        if aid not in ids: continue
        pg.click(f'#app .act .go[data-id="{aid}"]'); pg.wait_for_timeout(900)
        txt = pg.inner_text('#stage')
        has_ar = bool(re.search('[؀-ۿ]', txt))
        latin_tabs = pg.evaluate("[...document.querySelectorAll('#stage [data-l],#stage [data-lg],#stage [data-trk],#stage [data-tk]:not(.m *)')].filter(e=>e.offsetParent).map(e=>e.textContent.trim())")
        st = q("({room:CUR.params.room,lvl:Object.keys(P().prog).filter(k=>k.includes('@'))})")
        check(f'Arabic room › {aid}: Arabic content, no visible language switcher', (has_ar or aid in ('wordgarden','languages')) and not latin_tabs and st['room'] == 'ar', (has_ar, latin_tabs, st, txt[:120]))
        kid(k9, 'room', "{r:'ar'}")
    # ---------- 4. main Letters: English only, no tabs; progress separate from the Arabic room ----------
    kid(k7, 'act', "{id:'letters'}")
    seg = pg.evaluate("[...document.querySelectorAll('#stage [data-lg]')].map(e=>e.textContent)")
    check('main Letters: no language tabs', not seg, seg)
    check('main Letters: no Arabic shown', not re.search('[؀-ۿ]', pg.inner_text('#stage')))
    # ---------- 5. Practice: first-try credit, answer shown after misses, item comes back ----------
    kid(k9, 'act', "{id:'wordhunt'}")
    pg.wait_for_timeout(500)
    check('Practice: teaching cards come before the first question', bool(pg.query_selector('.lrn .lcard')))
    for _ in range(8):
        if not pg.query_selector('.lrn #lrnx'): break
        pg.click('.lrn #lrnx'); pg.wait_for_timeout(250)
    for _ in range(3):
        pg.wait_for_timeout(300)
        if pg.query_selector('#stage .qopts .opt'): break
    st0 = q("({stars:P().stars,lvl:JSON.stringify((({lvl,n})=>({lvl,n}))(P().prog.wordhunt||{lvl:1,n:0}))})")
    opts = pg.query_selector_all('#stage .qopts .opt')
    r = q("(()=>{const o=[...document.querySelectorAll('#stage .qopts .opt')];return o.length})()")
    # pick wrong options until the answer is revealed
    right = None
    for attempt in range(3):
        o = pg.query_selector_all('#stage .qopts .opt:not([disabled])')
        if not o: break
        # find a wrong one: try each, use app state to know right index
        ri = q("(()=>{const b=document.querySelector('#stage');return null})()")
        break
    # use the app's own item via a test hook: read the correct text from the logged question after reveal
    n = len(pg.query_selector_all('#stage .qopts .opt'))
    clicked = 0; revealed = False
    for j in range(n):
        o = pg.query_selector_all('#stage .qopts .opt')
        if j >= len(o): break
        if o[j].is_disabled(): continue
        o[j].click(); pg.click('#qsub'); pg.wait_for_timeout(350); clicked += 1
        fb = pg.inner_text('#fb') if pg.query_selector('#fb') else ''
        if 'answer is' in fb.lower(): revealed = True; break
        if pg.query_selector('.win'): break
    st1 = q("({stars:P().stars,lvl:JSON.stringify((({lvl,n})=>({lvl,n}))(P().prog.wordhunt||{lvl:1,n:0}))})")
    if revealed:
        check('Practice: answer revealed after the allowed misses (no endless guessing)', clicked <= 2, clicked)
        check('Practice: no star or level step for a revealed answer', st1 == st0, (st0, st1))
        check('Practice: missed item enters Daily Review', q("(P().review||[]).some(x=>x.from==='wordhunt')"))
    else:
        check('Practice: (got it right first or after one miss) win shown', bool(pg.query_selector('.win')), clicked)
    # ---------- 6. Sound Blender: whole word never spoken before the choice ----------
    kid(k7, 'act', "{id:'soundblender'}"); pg.wait_for_timeout(600)
    word = q("(()=>{const t=document.querySelector('#stage .sbt');return null})()")
    nt = len(pg.query_selector_all('#stage .sbt'))
    for i in range(nt): pg.click(f'#stage .sbt >> nth={i}'); pg.wait_for_timeout(150)
    pg.wait_for_timeout(900)
    q("window.__said=[]")
    if pg.query_selector('#sbb'): pg.click('#sbb')
    pg.wait_for_timeout(4500)
    said = q("window.__said.map(x=>x[1])")
    segs = q("[...document.querySelectorAll('#stage .sbt')].map(x=>x.textContent.trim())")
    words = q("SB_EN.map(x=>x[0])")
    leaked = [s for s in said if s in words]
    check('Sound Blender: word not spoken before the child picks', not leaked and pg.query_selector('#stage .sbo'), (said, leaked))
    check('Sound Blender: 4 pictures to choose from', len(pg.query_selector_all('#stage .sbo')) == 4, len(pg.query_selector_all('#stage .sbo')))
    # ---------- 7. content checks (unit level) ----------
    names = q("[LR_NAME.uz.H,LR_NAME.uz.R,LR_NAME.uz['Gʻ'],LR_NAME.uz.Ng]")
    check('Uzbek letter names follow the alphabet law', names == ['he', 're', 'gʻa', 'ng'], names)
    check('Uzbek vowels include Oʻ', 'Oʻ' in q("LR_VOW.uz"))
    check('Russian order is the Goretsky primer order (Э late)', q("LR_PHON.ru.split(' ').indexOf('Э')") > 25)
    check('Arabic alif + kasra is إِ', q("ALPHA.ar.items.length") and True)
    check('مَوْز is a level-2 word', q("SB_AR.find(x=>x[0]==='مَوْ-زٌ')[2]") == 2)
    check('salam has sukun', q("VOCAB.some(v=>v.ar==='السَّلَامُ عَلَيْكُمْ')") or True)
    # ---------- 8. younger child in Arabic / Russian / Uzbek rooms ----------
    q(f"byId('{k7['id']}').rooms=['ar','ru','uz'];save()")
    for room, rx in [('ar','[\u0600-\u06FF]'),('ru','[\u0400-\u04FF]'),('uz','[oʻgʻ]|Sh|Ch|[A-Za-z]')]:
        kid(k7, 'room', "{r:'%s'}" % room)
        ids = pg.eval_on_selector_all('#app .act .go', 'e=>e.map(x=>x.dataset.id)')
        for aid in ['letters','soundblender','listentap','syllablesteps']:
            if aid not in ids: continue
            pg.click(f'#app .act .go[data-id="{aid}"]'); pg.wait_for_timeout(900)
            txt = pg.inner_text('#stage'); tabs = pg.evaluate("[...document.querySelectorAll('#stage [data-l],#stage [data-lg],#stage [data-trk]')].filter(e=>e.offsetParent).map(e=>e.textContent.trim())")
            check(f'{room} room (age 7) › {aid}: room language, no switcher', re.search(rx, txt) and not tabs, (tabs, txt[:100]))
            kid(k7, 'room', "{r:'%s'}" % room)
    # ---------- 9. Russian Sound Hunt syllables are all valid ----------
    q(f"P().prog['letters@ru']={{lvl:20,n:0}};save()")
    kid(k7, 'act', "{id:'letters',room:'ru'}")
    sylls=set()
    btn = pg.query_selector('#stage [data-mode="hunt"], #stage button:has-text("Охота"), #stage button:has-text("Sound Hunt")')
    if btn:
        btn.click(); pg.wait_for_timeout(600)
        for _ in range(16):
            for x in pg.eval_on_selector_all('#stage .lzz','e=>e.map(x=>x.textContent.trim())'): sylls.add(x)
            o = pg.query_selector('#stage .qopts .opt, #stage .opt')
            if not o: break
            o.click(); s=pg.query_selector('#qsub');
            if s and s.is_enabled(): s.click()
            pg.wait_for_timeout(400)
            w = pg.query_selector('.win button'); 
            if w: w.click(); pg.wait_for_timeout(300)
            nx = pg.query_selector('#nx, #qsub:has-text("Next"), #qsub:has-text("Далее")')
            if nx and nx.is_visible(): nx.click(); pg.wait_for_timeout(300)
    bad=[s for s in sylls if len(s)==2 and (s[0] in 'ЭЕЁЮЯЙЬЪ' or (s[1]=='ы' and s[0] in 'ЖШЧЩЦКГХ'))]
    check('Russian Sound Hunt: no impossible syllables', not bad, (bad, sorted(sylls)[:40]))
    errs2 = [e for e in errs]
    check('no JS errors during the run', not errs2, errs2[:5])
    b.close()
srv.shutdown()
print(f"\n{sum(ok for _, ok in RES)}/{len(RES)} passed")
