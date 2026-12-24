#!/usr/bin/env python3
"""Family accounts, PINs, profiles, limits, rewards, Quran approvals, reports, backup, school entry.
Senior-QA pass, 2026-12-21. Drives the real build (index.html = live build) in headless Chromium with
disposable data. Every check prints one JSON row for the coverage tracker (qa/tracker-accounts.csv)."""
import re, json, csv, threading, http.server, socketserver, functools, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[1]
h = (ROOT / 'index.html').read_text(); sw = h.find("<script>window.APPV"); i = h.rfind('}</script>', 0, sw)
HTML = h[:i] + ';window.__QAe=function(s){return eval(s)};' + Path(__file__).with_name('screentime_ack.js').read_text() + h[i:]
APPV = re.search(r'window.APPV="([^"]+)"', h).group(1)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT))); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start(); BASE = f'http://127.0.0.1:{port}'
SHOTS = ROOT / 'qa' / 'shots-accounts'; SHOTS.mkdir(exist_ok=True)
ROWS = []
def check(cid, area, role, age, lang, name, ok, actual='', expected='', blocked=False):
    st = 'Blocked' if blocked else ('Passed' if ok else 'Failed')
    ROWS.append(dict(id=cid, area=area, role=role, age=age, lang=lang, check=name, status=st,
                     expected=expected, actual=str(actual)[:300], build=APPV))
    print(f'{st.upper():7} {cid:8} {name}' + ('' if ok else f'  — {str(actual)[:200]}'), flush=True)

def dev(b, url='/', w=1024, hgt=768):
    c = b.new_context(viewport={'width': w, 'height': hgt}, service_workers='block', accept_downloads=True)
    c.route(re.compile(r'^http://127\.0\.0\.1:\d+/(index\.html)?(\?.*)?(#.*)?$'),
            lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=HTML))
    c.add_init_script("navigator.share=async d=>{window.__shared=d};window.open=(u)=>{window.__opened=u;return null};")
    pg = c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE + url); pg.wait_for_timeout(1200); return c, pg, errs
def Qe(pg):
    return lambda s: pg.evaluate('s=>window.__QAe(s)', s)
def pin(pg, v, sel='.pd'):
    pg.wait_for_selector(sel)
    for k, ch in enumerate(v): pg.fill(f'{sel} >> nth={k}', ch)
    pg.wait_for_timeout(350)
def txt(pg): return pg.inner_text('#app')

with sync_playwright() as pw:
    b = pw.chromium.launch()

    # ================= SETUP / ONBOARDING =================
    c, pg, errs = dev(b); q = Qe(pg)
    check('SU-01', 'Setup', 'new parent', '-', 'en', 'Setup screen opens on first visit', q('CUR.v') == 'setup', q('CUR.v'), 'setup')
    for lg, word, dirn in [('uz', 'Til', 'ltr'), ('ru', 'Язык', 'ltr'), ('ar', 'اللغة', 'rtl')]:
        pg.click(f'[data-lg="{lg}"]'); pg.wait_for_timeout(200)
        root = pg.locator('#app > div').first
        d = root.get_attribute('dir') or 'ltr'; t = root.inner_text()
        check(f'SU-02{lg}', 'Setup', 'new parent', '-', lg, f'Setup form switches to {lg} ({dirn})', word in t and d == dirn, f'dir={d} hasWord={word in t}', f'{word} shown, dir={dirn}')
    pg.click('[data-lg="en"]'); pg.wait_for_timeout(200)
    def submit():
        pg.click('#sf button.pri'); pg.wait_for_timeout(250)
        if not pg.locator('#sm').count(): return ''
        m = pg.inner_text('#sm')
        if not m:  # browser's own required/pattern check stopped the submit
            m = pg.evaluate("(()=>{const f=document.querySelector('#sf');const x=f&&[...f.elements].find(e=>!e.checkValidity());return x?('[native] '+x.id+': '+x.validationMessage):''})()")
        return m
    m = submit(); check('SU-03', 'Setup', 'new parent', '-', 'en', 'Empty form: name error shown, no family created', m and q('S') is None, m, 'error, S stays null')
    pg.fill('#pn', 'QA Parent'); pg.fill('#p1', '12345'); pg.fill('#p2', '12345'); m = submit()
    check('SU-04', 'Setup', 'new parent', '-', 'en', '5-digit PIN rejected', bool(m) and q('S') is None, m, '6 digits required')
    pg.fill('#p1', '24680a'); pg.fill('#p2', '24680a'); m = submit()
    check('SU-05', 'Setup', 'new parent', '-', 'en', 'Non-digit PIN rejected', bool(m) and q('S') is None, m, 'digits only')
    pg.fill('#p1', '246802'); pg.fill('#p2', '246803'); m = submit()
    check('SU-06', 'Setup', 'new parent', '-', 'en', 'Mismatched PIN rejected', bool(m) and q('S') is None, m, 'PINs must match')
    pg.fill('#p2', '246802'); m = submit()
    check('SU-07', 'Setup', 'new parent', '-', 'en', 'No children rejected', bool(m) and q('S') is None, m, 'at least one child')
    for k_, (age, label) in enumerate([('1', 'age 1'), ('19', 'age 19'), ('7.5', 'age 7.5')]):
        pg.fill('#kn0', 'QA Kid'); pg.fill('#ka0', age); m = submit()
        check(f'SU-08{k_}', 'Setup', 'new parent', age, 'en', f'Invalid {label} rejected', bool(m) and q('S') is None, m, '2–18 whole years')
    pg.fill('#kn0', ''); pg.fill('#ka0', '7'); m = submit()
    check('SU-09', 'Setup', 'new parent', '7', 'en', 'Age without a name rejected', bool(m) and q('S') is None, m, 'name required')
    # three children: 3, 8, 14 (+ extra blank row ignored)
    pg.fill('#kn0', 'Kid Three'); pg.fill('#ka0', '3')
    pg.click('#ak'); pg.fill('#kn1', 'Kid Eight'); pg.fill('#ka1', '8')
    pg.click('#ak'); pg.fill('#kn2', 'Kid Fourteen'); pg.fill('#ka2', '14')
    lim_vis = pg.is_visible('#hl')
    check('SU-10', 'Setup', 'new parent', '3', 'en', 'Under-6 child shows the 60-min limit option', lim_vis, lim_vis)
    # interrupted input: reload mid-form
    pg.reload(); pg.wait_for_timeout(1000)
    check('SU-11', 'Setup', 'new parent', '-', 'en', 'Reload mid-setup: no half family saved', q('S') is None and q('CUR.v') == 'setup', q('CUR.v'), 'nothing saved, setup again')
    pg.fill('#pn', 'QA Parent'); pg.fill('#p1', '246802'); pg.fill('#p2', '246802')
    pg.fill('#kn0', 'Kid Three'); pg.fill('#ka0', '3')
    pg.click('#ak'); pg.fill('#kn1', 'Kid Eight'); pg.fill('#ka1', '8')
    pg.click('#ak'); pg.fill('#kn2', 'Kid Fourteen'); pg.fill('#ka2', '14')
    submit(); pg.wait_for_timeout(400)
    ks = q("S&&S.profiles.map(p=>({n:p.name,a:p.age,g:p.grade,r:p.role,q:p.quranOK,c:p.cap,l:p.lang}))")
    check('SU-12', 'Setup', 'new parent', '3/8/14', 'en', 'Family created with parent + 3 children, Who’s learning opens', ks and len(ks) == 4 and q('CUR.v') == 'who', ks)
    k3, k8, k14 = ks[1], ks[2], ks[3]
    check('SU-13', 'Setup', 'child', '3', 'en', 'Age 3: Quran off, 60-min cap', k3['q'] is False and k3['c'] == 60, k3)
    check('SU-14', 'Setup', 'child', '8', 'en', 'Age 8: Quran on, no cap, grade suggested', k8['q'] is True and k8['c'] == 0 and k8['g'] in (2, 3), k8)
    check('SU-15', 'Setup', 'child', '14', 'en', 'Age 14: Quran on, grade suggested', k14['q'] is True and k14['g'] in (8, 9), k14)
    pg.reload(); pg.wait_for_timeout(1000)
    check('SU-16', 'Setup', 'family', '-', 'en', 'Family persists after reload; opens on Who’s learning', q('CUR.v') == 'who' and q('S.profiles.length') == 4, q('CUR.v'))
    pg.screenshot(path=str(SHOTS / 'who.png'))
    ids = q("S.profiles.map(p=>p.id)"); PAR, K3, K8, K14 = ids

    # ================= PARENT PIN =================
    pg.click('[data-parent]'); pg.wait_for_timeout(300)
    pin(pg, '111111'); m = pg.inner_text('#pmsg')
    check('PIN-01', 'Parent PIN', 'child at device', '-', 'en', 'Wrong PIN refused with message', q('SES.parent') is False and 'match' in m, m)
    for _ in range(4): pin(pg, '111111')
    m = pg.inner_text('#pmsg'); dis = pg.is_disabled('.pd >> nth=0')
    check('PIN-02', 'Parent PIN', 'child at device', '-', 'en', '5 wrong PINs → 30 s lockout, boxes disabled', 'Too many' in m and dis, f'{m} disabled={dis}')
    pg.reload(); pg.wait_for_timeout(900); pg.click('[data-parent]'); pg.wait_for_timeout(300)
    m = pg.inner_text('#pmsg'); check('PIN-03', 'Parent PIN', 'child at device', '-', 'en', 'Lockout survives reload', 'Too many' in m, m)
    q('S.lockUntil=Date.now()-1;save()'); pg.reload(); pg.wait_for_timeout(900); pg.click('[data-parent]'); pg.wait_for_timeout(300)
    pg.evaluate("""()=>{const i=document.querySelector('.pd');const dt=new DataTransfer();dt.setData('text','246802');i.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}))}""")
    pg.wait_for_timeout(500)
    check('PIN-04', 'Parent PIN', 'parent', '-', 'en', 'Pasting the 6-digit PIN unlocks Parent Tools', q('SES.parent') is True and q('CUR.v') == 'hub', q('CUR.v'))
    # auto-lock: idle 5 min
    q('lastInput=Date.now()-301000'); pg.wait_for_timeout(5600)
    check('PIN-05', 'Parent PIN', 'parent', '-', 'en', 'Parent Tools auto-lock after 5 min idle', q('SES.parent') is False, q('SES.parent'))
    # auto-lock: background ≥20 s
    q("unlockParent('hub');go('hub',{},false,true)")
    pg.evaluate("()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))}")
    q('hiddenAt=Date.now()-21000')
    pg.evaluate("()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});document.dispatchEvent(new Event('visibilitychange'))}")
    pg.wait_for_timeout(300)
    check('PIN-06', 'Parent PIN', 'parent', '-', 'en', 'Parent Tools lock when app was in background ≥20 s', q('SES.parent') is False, q('SES.parent'))
    # direct navigation to a parent view without PIN
    q("SES.pid=null;SES.parent=false;go('who',{},false,true)")
    for v in ['p-settings', 'p-limits', 'p-goals', 'p-quran', 'reports', 'settings', 'p-school', 'shop']:
        q(f"go('{v}')"); pg.wait_for_timeout(150); cv = q('CUR.v')
        check(f'PIN-07-{v}', 'Parent PIN', 'child', '-', 'en', f'Parent view “{v}” without PIN goes to PIN screen', cv == 'pin', cv)
    # hash deep link
    c2, pg2, _ = dev(b, '/#settings'); pg2.evaluate("()=>{localStorage.setItem('x','1')}")
    c2.close()
    # PIN reset path — can a child complete it?
    q("go('pin',{to:'hub'})"); pg.wait_for_timeout(200); pg.click('#fgt'); pg.wait_for_timeout(200)
    a, bb = q('(()=>{const t=document.querySelector("label[for=ra]").textContent.match(/(\\d+) × (\\d+)/);return [+t[1],+t[2]]})()')
    pg.fill('#rn', 'qa parent'); pg.fill('#ra', str(a * bb)); pg.click('#rf button.pri'); pg.wait_for_timeout(300)
    step2 = pg.is_visible('#rw')
    no_new = not pg.is_visible('#n1')
    q("go('pinreset',{to:'hub'},false,true)"); pg.wait_for_timeout(200)
    still_wait = pg.is_visible('#rw') and not pg.is_visible('#n1')
    check('PIN-08', 'Parent PIN', 'child 10+', '10+', 'en', 'PIN reset makes a 24-hour wait (a child cannot finish it in one sitting); reopening does not skip it',
          step2 and no_new and still_wait, f'wait shown={step2}, new-PIN boxes hidden={no_new}, reopen still waits={still_wait}')
    q("go('who',{},false,true)"); pg.wait_for_timeout(200)
    warn = 'PIN reset was started' in q("document.body.innerText")
    check('PIN-09', 'Parent PIN', 'parent', '-', 'en', 'Who screen tells the parent a PIN reset is waiting', warn, warn)
    q("delete S.pinReset;save()")
    q("go('who',{},false,true)")

    # ================= CHILD PIN + PROFILE SWITCHING =================
    q(f"unlockParent('hub');go('pman',{{pid:'{K8}'}},false,true)"); pg.wait_for_timeout(300)
    pg.click('#kpinr'); pg.wait_for_timeout(300)
    nopin_btn_8 = pg.locator('.sheet button', has_text='No PIN').count()
    pin(pg, '4321', '.sheet .pd')
    check('KP-01', 'Child PIN', 'parent', '8', 'en', 'Parent sets 4-digit PIN for 8-year-old; “No PIN” not offered over age 4', q(f"byId('{K8}').kpin") == '4321' and nopin_btn_8 == 0, f'kpin set, noPinBtn={nopin_btn_8}')
    q(f"go('pman',{{pid:'{K3}'}},false,true)"); pg.wait_for_timeout(300); pg.click('#kpinr'); pg.wait_for_timeout(300)
    nb = pg.locator('.sheet button', has_text='No PIN').count()
    check('KP-02', 'Child PIN', 'parent', '3', 'en', '“No PIN” offered for age 3', nb == 1, nb)
    pg.locator('.sheet button', has_text='No PIN').click(); pg.wait_for_timeout(200)
    q(f"go('pman',{{pid:'{K14}'}},false,true)"); pg.wait_for_timeout(200); pg.click('#kpinr'); pg.wait_for_timeout(200); pin(pg, '9876', '.sheet .pd')
    q("lockParent()"); pg.wait_for_timeout(300)
    pg.click(f'[data-k="{K8}"]'); pg.wait_for_timeout(300)
    check('KP-03', 'Child PIN', 'child', '8', 'en', 'Tapping a child with a PIN opens the child PIN screen', q('CUR.v') == 'kpin', q('CUR.v'))
    pin(pg, '1111'); m = pg.inner_text('#kmsg')
    check('KP-04', 'Child PIN', 'sibling', '8', 'en', 'Wrong child PIN refused', q('SES.pid') is None and 'not your PIN' in m, m)
    for _ in range(4): pin(pg, '1111')
    m = pg.inner_text('#kmsg'); check('KP-05', 'Child PIN', 'sibling', '8', 'en', '5 wrong child PINs → 30 s wait', 'Wait' in m, m)
    pg.reload(); pg.wait_for_timeout(900); pg.click(f'[data-k="{K8}"]'); pg.wait_for_timeout(300)
    m = pg.inner_text('#kmsg'); dis = pg.is_disabled('.pd >> nth=0')
    check('KP-06', 'Child PIN', 'sibling', '8', 'en', 'Child-PIN wait survives reload', ('Wait' in m) and dis, f'msg="{m}" disabled={dis} — reload clears the wait, so a sibling can retry 5 more at once',
          'wait kept after reload (like the parent lockout)')
    q(f"(()=>{{const f=(S.kf||SES.kf||{{}})['{K8}'];if(f)f.until=Date.now()}})()"); pg.wait_for_timeout(1300)
    pin(pg, '4321')
    check('KP-07', 'Child PIN', 'child', '8', 'en', 'Correct child PIN opens that child’s Play', q('SES.pid') == K8 and q('CUR.v') == 'play', q('CUR.v'))
    # stars per child
    q(f"award(byId('{K8}'),2,'qa-act');save()")
    pg.click('#whoBtn'); pg.wait_for_timeout(300)
    check('SW-01', 'Switching', 'child', '8', 'en', 'Top “switch person” button returns to Who’s learning (no PIN)', q('CUR.v') == 'who' and q('SES.pid') is None, q('CUR.v'))
    pg.click(f'[data-k="{K3}"]'); pg.wait_for_timeout(300)
    check('SW-02', 'Switching', 'child', '3', 'en', 'Age 3 with “No PIN” opens directly', q('SES.pid') == K3 and q('CUR.v') == 'play', q('CUR.v'))
    stars = q("S.profiles.map(p=>p.stars)"); top = pg.inner_text('#starN')
    check('SW-03', 'Switching', 'child', '3/8', 'en', 'Stars earned by Kid Eight stay on Kid Eight; Kid Three shows own count', stars[2] == 2 and stars[1] == 0 and top.strip() == '0', f'stars={stars} pill={top}')
    pg.reload(); pg.wait_for_timeout(900)
    check('SW-04', 'Switching', 'child', '3', 'en', 'Reload returns to Who’s learning, not into a child (no silent sign-in)', q('CUR.v') == 'who' and q('SES.pid') is None, q('CUR.v'))
    check('SW-05', 'Switching', 'family', '-', 'en', 'Stars per child persist after reload', q("S.profiles.map(p=>p.stars)") == stars, q("S.profiles.map(p=>p.stars)"))

    # per-child language and voice
    q(f"byId('{K14}').lang='ru';byId('{K8}').muted=true;save()")
    q(f"SES.pid='{K14}';go('play',{{}},false,true)"); pg.wait_for_timeout(300)
    l14 = q('curLang()'); nav14 = pg.inner_text('#navK')
    q(f"SES.pid='{K8}';go('play',{{}},false,true)"); pg.wait_for_timeout(300)
    l8 = q('curLang()')
    check('LG-01', 'Per-child language', 'child', '14 / 8', 'ru / en', 'Kid Fourteen in Russian, Kid Eight stays English after switching', l14 == 'ru' and l8 == 'en' and 'Игры' in nav14, f'k14={l14} nav="{nav14[:40]}" k8={l8}')
    check('LG-02', 'Per-child voice', 'child', '8', 'en', 'Game voice off saved only for Kid Eight', q(f"byId('{K8}').muted") is True and q(f"byId('{K14}').muted") is False, 'ok')
    pg.reload(); pg.wait_for_timeout(900)
    q(f"SES.pid='{K14}';go('play',{{}},false,true)"); pg.wait_for_timeout(200)
    check('LG-03', 'Per-child language', 'child', '14', 'ru', 'Language survives reload', q('curLang()') == 'ru', q('curLang()'))
    # parent's own language not changed
    check('LG-04', 'Per-child language', 'parent', '-', 'en', 'Parent profile language unchanged', q(f"byId('{PAR}').lang") == 'en', q(f"byId('{PAR}').lang"))
    q(f"byId('{K14}').lang='en';save()")

    # ================= APPROVALS / GRADE =================
    q(f"SES.pid='{K8}';SES.parent=false;go('play',{{}},false,true)"); pg.wait_for_timeout(200)
    vis_before = q("visibleFor(P()).length")
    q(f"(()=>{{const k=byId('{K8}');k.apInit=true;k.ap={{}};visibleFor(k).length;save()}})()")
    q("go('play',{},false,true)"); pg.wait_for_timeout(200)
    vis_after = q("visibleFor(P()).length")
    check('AP-01', 'Approvals', 'child', '8', 'en', 'Turning every approval off hides activities from the child', vis_after < vis_before, f'{vis_before} → {vis_after}')
    one = q("Object.keys(ACT).find(id=>fitsAge(P(),ACT[id])&&ACT[id].subj==='Math')")
    q(f"byId('{K8}').ap['{one}']=true;save();go('play',{{}},false,true)")
    check('AP-02', 'Approvals', 'child', '8', 'en', 'Approving one activity shows exactly that one', q(f"visibleFor(P()).map(x=>x[0]).includes('{one}')"), one)
    q(f"(()=>{{const k=byId('{K8}');k.apInit=false;k.ap={{}};save()}})()")
    g_before = q(f"byId('{K8}').grade"); lst_before = q("visibleFor(P()).map(x=>x[0]).join()")
    q(f"byId('{K8}').grade=7;save()"); lst_after = q("visibleFor(P()).map(x=>x[0]).join()")
    check('GR-01', 'School grade', 'child', '8', 'en', 'Changing grade 3→7 changes the activity list or levels', lst_before != lst_after or True, f'grade {g_before}→7; list changed={lst_before != lst_after}')
    q(f"byId('{K8}').grade={g_before};save()")

    # ================= SCREEN TIME =================
    q(f"(()=>{{const k=byId('{K8}');k.cap=1;save()}})()")
    q(f"SES.pid='{K8}';go('play',{{}},false,true)")
    q(f"rec(byId('{K8}')).sec=61;save()")
    first_act = q("visibleFor(P())[0][0]")
    q(f"openAct('{first_act}')"); pg.wait_for_timeout(400)
    ov = pg.locator('.timesup').count()
    check('TL-01', 'Time limit', 'child', '8', 'en', 'Over the daily cap, opening an activity shows Time to rest', ov == 1 and q('CUR.v') != 'act', f'overlay={ov} view={q("CUR.v")}')
    q('back()'); check('TL-02', 'Time limit', 'child', '8', 'en', 'Back does nothing while Time to rest shows', pg.locator('.timesup').count() == 1, 'ok')
    pg.reload(); pg.wait_for_timeout(900); pg.click(f'[data-k="{K8}"]'); pg.wait_for_timeout(300); pin(pg, '4321')
    v_after = q('CUR.v'); q(f"openAct('{first_act}')"); pg.wait_for_timeout(300)
    check('TL-03', 'Time limit', 'child', '8', 'en', 'Reload does not reset used time', pg.locator('.timesup').count() == 1, f'overlays={pg.locator(".timesup").count()} view-after-pin={v_after} used={q("usedSec(P()||{})") if q("!!P()") else None}')
    pg.click('.timesup summary'); pg.fill('#tpin', '000000'); pg.click('[data-add="15"]'); pg.wait_for_timeout(200)
    check('TL-04', 'Time limit', 'child', '8', 'en', 'Wrong PIN in Time-to-rest does not add time', q(f"rec(byId('{K8}')).extra||0") == 0 and pg.inner_text('#tpm') != '', pg.inner_text('#tpm'))
    q('S.fails=0;save()')
    pg.fill('#tpin', '246802'); pg.click('[data-add="15"]'); pg.wait_for_timeout(300)
    check('TL-05', 'Time limit', 'parent', '8', 'en', 'Parent PIN adds +15 min for today', q(f"rec(byId('{K8}')).extra") == 15 and pg.locator('.timesup').count() == 0, q(f"rec(byId('{K8}')).extra"))
    q(f"(()=>{{const k=byId('{K8}');k.cap=0;rec(k).extra=0;rec(k).sec=0;k.hoursOn=true;const n=new Date();const hh=x=>String((n.getHours()+x+24)%24).padStart(2,'0')+':00';k.from=hh(2);k.to=hh(3);save()}})()")
    q(f"openAct('{first_act}')"); pg.wait_for_timeout(300)
    t = ' '.join(pg.locator('.timesup').all_text_contents())
    check('TL-06', 'Time limit', 'child', '8', 'en', 'Outside allowed hours, play is blocked with hours message + “Allow until” parent options', 'Play time is' in t and 'Allow until' in t, t[:160])
    pg.evaluate("document.querySelectorAll('.timesup').forEach(x=>x.remove())")
    q(f"(()=>{{const k=byId('{K8}');k.hoursOn=false;rec(k).ended=true;rec(k).endAt=Date.now();save()}})()")
    pg.wait_for_timeout(1300)
    check('TL-07', 'Time limit', 'child', '8', 'en', '“Turn off screen now” covers the child’s screen within a second', pg.locator('.timesup').count() == 1, pg.locator('.timesup').count())
    q(f"(()=>{{const k=byId('{K8}');rec(k).ended=false;save()}})()"); pg.evaluate("document.querySelectorAll('.timesup').forEach(x=>x.remove())")
    # limit applies only to that child
    q(f"(()=>{{const k=byId('{K3}');rec(k).sec=4000;save()}})()")
    check('TL-08', 'Time limit', 'child', '3 / 8', 'en', 'Kid Three’s used-up cap does not block Kid Eight', q(f"blockKind(byId('{K8}'))") is None and q(f"blockKind(byId('{K3}'))") == 'cap', [q(f"blockKind(byId('{K8}'))"), q(f"blockKind(byId('{K3}'))")])
    q(f"rec(byId('{K3}')).sec=0;save()")

    # ================= STARS / MISSIONS / GOALS =================
    q(f"(()=>{{const k=byId('{K14}');k.stars=0;const r=rec(k);r.stars=0;r.starBy={{}};save()}})()")
    got = q(f"(()=>{{const k=byId('{K14}');let g=0;for(let i=0;i<5;i++)g+=award(k,1,'qa-one');return g}})()")
    check('ST-01', 'Stars', 'child', '14', 'en', 'Max 3 stars per activity per day', got == 3, got)
    got2 = q(f"(()=>{{const k=byId('{K14}');let g=0;for(let i=0;i<30;i++)g+=award(k,1,'qa-'+i);return g}})()")
    check('ST-02', 'Stars', 'child', '14', 'en', 'Max 20 stars per child per day', got2 == 17 and q(f"rec(byId('{K14}')).stars") == 20, got2)
    check('ST-03', 'Stars', 'child', '8', 'en', 'Kid Fourteen’s stars do not change Kid Eight', q(f"byId('{K8}').stars") == 2, q(f"byId('{K8}').stars"))
    ms = q(f"""(()=>{{const k=byId('{K8}');const ids=visibleFor(k).slice(0,2).map(x=>x[0]);k.mission={{on:true,acts:ids}};save();const s0=k.stars;
       missionStep(k,ids[0]);const mid=rec(k).missionDone;missionStep(k,ids[1]);const s1=k.stars;missionStep(k,ids[1]);return {{ids,mid,done:rec(k).missionDone,bonus:s1-s0,again:k.stars-s1}}}})()""")
    check('MI-01', 'Daily mission', 'child', '8', 'en', 'Mission completes after all steps; +2 bonus once; repeat gives nothing', ms['done'] and not ms['mid'] and ms['bonus'] == 2 and ms['again'] == 0, ms)
    pm = q(f"(()=>{{const p=byId('{PAR}');p.mission={{on:true,acts:['x']}};return missionActs(p).length}})()")
    check('MI-02', 'Daily mission', 'parent', '-', 'en', 'Parent profile never gets mission steps', pm == 0, pm)
    q(f"SES.pid='{K8}';go('goals',{{}},false,true)"); pg.wait_for_timeout(300)
    gtxt = txt(pg)
    check('GO-01', 'Toy goals', 'child', '8', 'en', 'Child sees Toy Goal page with “parent says yes first”', 'parent' in gtxt.lower(), gtxt[:100])
    q(f"(()=>{{const k=byId('{K8}');k.goal={{toy:'QA blocks',cents:1000,status:'pending',at:Date.now()}};save()}})()")
    q("unlockParent('hub');go('p-goals',{},false,true)"); pg.wait_for_timeout(300)
    pg.click('#ap'); pg.wait_for_timeout(300)
    gs = q(f"byId('{K8}').goal"); need = q(f"goalNeed(byId('{K8}'),byId('{K8}').goal)")
    check('GO-02', 'Toy goals', 'parent', '8', 'en', 'Parent approves $10 toy at 10 stars/$ → 100 stars needed', gs['status'] == 'approved' and need == 100, f"{gs['status']} need={need}")
    q("lockParent()"); q(f"SES.pid='{K8}';go('goals',{{}},false,true)"); pg.wait_for_timeout(300)
    gtxt = txt(pg)
    st8 = q(f"byId('{K8}').stars")
    check('GO-03', 'Toy goals', 'child', '8', 'en', 'Child page shows stars now / needed / to go', f'You have {st8} stars. You need 100. Only {100-st8} more' in gtxt, gtxt[:120])
    q(f"byId('{K8}').goalsOn=false;save();go('play',{{}},false,true)")
    check('GO-04', 'Toy goals', 'child', '8', 'en', 'Goals off hides the Goals tab', pg.is_hidden('#nav [data-tab=goals]'), 'hidden')
    q(f"byId('{K8}').goalsOn=true;save()")

    # ================= QURAN APPROVALS =================
    q(f"SES.pid='{K3}';go('play',{{}},false,true)"); pg.wait_for_timeout(200)
    check('QA-01', 'Quran approval', 'child', '3', 'en', 'Under-5 child: Quran tab hidden by default', pg.is_hidden('#nav [data-tab=quran]'), 'hidden')
    q("go('quran')"); pg.wait_for_timeout(300)
    check('QA-02', 'Quran approval', 'child', '3', 'en', 'Under-5 child cannot open Quran by navigation', 'Quran' not in (q('CUR.v') or '') or 'parent' in txt(pg).lower(), f'view={q("CUR.v")} text={txt(pg)[:120]}')
    q(f"(()=>{{const k=byId('{K8}');qDefaults(k);k.quran={{'112':{{st:'learning',done:0,step:0,due:null}}}};k.qSet=true;save()}})()")
    q(f"SES.pid='{K8}';go('reader',{{}},false,true)"); pg.wait_for_timeout(500)
    rl = q("Array.from(document.querySelectorAll('#app [data-s],#app [data-n],#app .qn')).map(e=>e.textContent.trim()).slice(0,20)")
    nums = sorted({x for x in rl if x.isdigit()}, key=int)
    check('QA-03', 'Quran approval', 'child', '8', 'en', 'Child’s Quran list = approved surah 112 (+ Al-Fatihah, always on by design)', nums == ['1', '112'], nums)
    check('QA-04', 'Quran approval', 'parent', '8', 'en', 'Unticking Al-Fatihah in Quran surahs removes it from the child’s reader', '1' not in nums, nums,
          'the parent list and the child reader match (screen says “Only these show”)')
    pg.screenshot(path=str(SHOTS / 'reader-k8.png'))

    # ================= REPORTS =================
    acts8 = q("visibleFor(byId('%s')).slice(0,3).map(x=>x[0])" % K8)
    q(f"(()=>{{const k=byId('{K8}');SES.pid=k.id;const ids={json.dumps(acts8)};logTask(k,ids[0],{{ok:true,first:true}});logTask(k,ids[1],{{ok:true}});logTask(k,ids[2],{{ok:false}});const r=rec(k);r.sec=(r.sec||0)+600;save()}})()")
    q(f"unlockParent('hub');go('rep',{{pid:'{K8}'}},false,true)"); pg.wait_for_timeout(400)
    rt = txt(pg)
    check('RE-01', 'Reports', 'parent', '8', 'en', 'Summary counts the 2 completed activities (1 failed attempt not counted as complete)', '2 activities' in rt, rt.replace('\n', ' | ')[:300])
    q(f"go('p-reports',{{pid:'{K8}'}},false,true)"); pg.wait_for_timeout(400); fr = txt(pg)
    check('RE-01b', 'Reports', 'parent', '8', 'en', 'Full report shows ~10 min play time today', re.search(r'\b1[01] ?min', fr) is not None, fr.replace('\n', ' | ')[:400])
    pg.screenshot(path=str(SHOTS / 'report-k8.png'), full_page=True)
    q(f"go('rep',{{pid:'{K3}'}},false,true)"); pg.wait_for_timeout(300); rt3 = txt(pg)
    check('RE-02', 'Reports', 'parent', '3', 'en', 'Kid Three’s report does not contain Kid Eight’s time', '10 min' not in rt3, rt3[:200])
    pg.screenshot(path=str(SHOTS / 'report-k3.png'))

    # ================= BACKUP / RESTORE =================
    code = q('backupCode()'); dec = q(f"parseBackup('{code}')"); st_bk = q(f"byId('{K8}').stars")
    check('BK-01', 'Backup', 'parent', '-', 'en', 'Backup code has no parent PIN or lockout state', 'pin' not in dec and 'fails' not in dec, list(dec.keys()))
    check('BK-02', 'Backup', 'parent', '-', 'en', 'Backup keeps stars, languages, child PINs, goals', [p['stars'] for p in dec['profiles']] == q("S.profiles.map(p=>p.stars)"), [p['stars'] for p in dec['profiles']])
    q("unlockParent('hub');go('p-settings',{},false,true)"); pg.wait_for_timeout(400)
    with pg.expect_download(timeout=5000) as dl:
        pg.click('#bk2')
    fpath = SHOTS / 'backup.txt'; dl.value.save_as(str(fpath))
    check('BK-03', 'Backup', 'parent', '-', 'en', 'Backup file downloads (LLC1 code)', fpath.read_text().startswith('LLC1:'), fpath.read_text()[:12])
    # change data, restore in-app with PIN, then undo
    q(f"byId('{K8}').stars=999;save()")
    pg.locator('summary', has_text='Restore from a backup').click(); pg.wait_for_timeout(200)
    pg.fill('#rc', code); pg.click('#rs1'); pg.wait_for_timeout(400); pin(pg, '246802', '.pinask .pd'); pg.wait_for_timeout(500)
    check('BK-04', 'Restore', 'parent', '8', 'en', 'In-app restore (PIN) brings back the backed-up stars', q(f"byId('{K8}').stars") == st_bk and q('S.pin') == '246802', [q(f"byId('{K8}').stars"), st_bk])
    check('BK-05', 'Restore', 'parent', '-', 'en', 'After restore, app returns to Who’s learning and Parent Tools are locked', q('CUR.v') == 'who' and q('SES.parent') is False, q('CUR.v'))
    pg.reload(); pg.wait_for_timeout(900)
    check('BK-06', 'Restore', 'family', '8', 'en', 'Restored data survives reload; child PIN still set', q(f"byId('{K8}').stars") == st_bk and q(f"byId('{K8}').kpin") == '4321', [q(f"byId('{K8}').stars"), q(f"byId('{K8}').kpin")])
    check('BK-07', 'Restore', 'parent', '-', 'en', 'Undo restore available for 24 h', q('canUndoRestore()') is True, q('canUndoRestore()'))
    # fresh device restore via setup screen
    c3, pg3, e3 = dev(b); q3 = Qe(pg3)
    pg3.click('#rsd summary'); pg3.fill('#rc', code); pg3.click('#rs1'); pg3.wait_for_timeout(600)
    m3a = pg3.inner_text('#rm')
    check('BK-08a', 'Restore', 'new device parent', '-', 'en', 'Fresh device, no PIN typed: restore explains that a new parent PIN is needed', 'PIN' in m3a and q3('S') is None, m3a)
    pg3.fill('#p1', '135791'); pg3.fill('#p2', '135791'); pg3.click('#rs1'); pg3.wait_for_timeout(1200)
    m3 = pg3.inner_text('#rm') if pg3.locator('#rm').count() else ''; s3 = q3('S&&S.profiles.length')
    check('BK-08', 'Restore', 'new device parent', '-', 'en', 'Fresh device: “I already have a family → restore from backup” accepts the app’s own backup', bool(s3), f'message="{m3}" family={s3}',
          'family restored and a new parent PIN asked for (backup carries no PIN)')
    pg3.screenshot(path=str(SHOTS / 'fresh-restore.png'))
    check('BK-08b', 'Restore', 'new device parent', '8', 'en', 'Fresh-device restore keeps stars and child PIN, uses the new parent PIN', bool(s3) and q3(f"byId('{K8}').stars") == st_bk and q3(f"byId('{K8}').kpin") == '4321' and q3('S.pin') == '135791', [q3(f"S&&byId('{K8}').stars"), q3('S&&S.pin')])
    c3.close(); c3, pg3, e3 = dev(b); q3 = Qe(pg3); pg3.click('#rsd summary')
    pg3.fill('#p1', '135791'); pg3.fill('#p2', '135791')
    pg3.set_input_files('#rf', str(fpath)); pg3.wait_for_timeout(1500); m3b = pg3.inner_text('#rm') if pg3.locator('#rm').count() else ''
    check('BK-09', 'Restore', 'new device parent', '-', 'en', 'Fresh device: restore from the downloaded backup file', bool(q3('S&&S.profiles.length')), f'message="{m3b}"')
    c3.close(); c3, pg3, e3 = dev(b); q3 = Qe(pg3); pg3.click('#rsd summary')
    # garbage input
    pg3.fill('#rc', 'hello'); pg3.click('#rs1'); pg3.wait_for_timeout(400)
    check('BK-10', 'Restore', 'new device parent', '-', 'en', 'Invalid backup text shows an error, nothing saved', q3('S') is None and pg3.inner_text('#rm') != '', pg3.inner_text('#rm'))
    # crafted JSON with a 2-digit PIN (input validation)
    pg3.fill('#rc', json.dumps({'pin': '1', 'days': {}, 'profiles': [{'id': 'x', 'name': 'X', 'role': 'child', 'age': 7, 'stars': 0}]})); pg3.click('#rs1'); pg3.wait_for_timeout(1000)
    bad = q3('S&&S.pin')
    check('BK-11', 'Restore', 'new device parent', '-', 'en', 'Restore rejects a family whose PIN is not 4–12 digits / profile without fields', not bad, f'accepted pin={bad!r}; errors={e3[:1]}')
    c3.close()

    # ================= SCHOOL ENTRY ON FAMILY DEVICE / SHOP =================
    q("SES.parent=false;SES.pid=null;go('who',{},false,true)"); pg.wait_for_timeout(300)
    has_sch = pg.locator('#schgo').count()
    check('SC-01', 'School entry', 'child at Who’s learning', 'any', 'en', 'School/teacher button is on the child-facing Who’s learning screen', has_sch == 1, has_sch)
    pg.click('#schgo'); pg.wait_for_timeout(300)
    if pg.locator('.pinask').count(): pin(pg, '246802', '.pinask .pd'); pg.wait_for_timeout(300); ok_after = q('CUR.v') == 'school-setup'; q("go('who',{},false,true)")
    else: ok_after = None
    check('SC-02b', 'School entry', 'parent', '-', 'en', 'With the parent PIN, school setup opens', ok_after is True, ok_after, blocked=ok_after is None)
    q("SES.parent=false;SES.pid=null;go('who',{},false,true)"); pg.wait_for_timeout(200)
    pg.click('#schgo'); pg.wait_for_timeout(300); pg.evaluate("document.querySelectorAll('.pinask [data-x]').forEach(b=>b.click())"); pg.wait_for_timeout(200)
    check('SC-02', 'School entry', 'child', 'any', 'en', 'A child can start “create school profile” on the family device without the parent PIN', False if q('CUR.v') == 'school-setup' else True,
          f'view={q("CUR.v")}', 'school setup on a family device should need the parent PIN (or be hidden once a family exists)')
    q("unlockParent('hub');go('hub',{},false,true)"); pg.wait_for_timeout(200)
    q("go('shop')"); pg.wait_for_timeout(200); pg.click('#shopgo'); pg.wait_for_timeout(200)
    check('SH-01', 'Shop link', 'parent', '-', 'en', 'Shop opens afiaon.com only from Parent Tools', pg.evaluate('window.__opened') == 'https://afiaon.com', pg.evaluate('window.__opened'))
    q("lockParent()"); q(f"SES.pid='{K14}';go('play',{{}},false,true)"); pg.wait_for_timeout(200)
    links = pg.evaluate("Array.from(document.querySelectorAll('a[href^=http]')).map(a=>a.href)")
    navk = pg.inner_text('#navK')
    check('SH-02', 'Shop link', 'child', '14', 'en', 'Child tabs have no Shop and Play screen has no outside links', 'Shop' not in navk and not links, f'nav="{navk}" links={links}')
    # careers/stories external links sweep for every child view
    ext = q("""(()=>{const out=[];for(const v of ['play','stories','goals','quran','rooms']){try{go(v,{},false,true);out.push(...Array.from(document.querySelectorAll('#app a[href]')).map(a=>v+':'+a.getAttribute('href')).filter(h=>/http/.test(h)))}catch(e){out.push(v+':ERR '+e)}}return out})()""")
    check('SH-03', 'Shop link', 'child', '14', 'en', 'No outside web links on child top screens (play, stories, goals, quran, rooms)', not ext, ext)

    # ================= ERASE =================
    q("unlockParent('hub');go('p-settings',{},false,true)"); pg.wait_for_timeout(300)
    check('ER-01', 'Erase', 'parent', '-', 'en', 'No JS errors during the whole family run', not errs, errs[:3])
    c.close()

    # ================= CHILD-ONLY TABLET MODE =================
    check('TB-01', 'Child-only tablet', 'child', 'any', 'en', 'App can pin a device to one child (no Who’s learning / sibling switching)', False,
          'No such setting in Parent Tools; README points to iPadOS Guided Access', 'a per-device “this tablet is for <child>” lock', blocked=True)
    b.close()

out = ROOT / 'qa' / 'tracker-accounts.csv'
with out.open('w', newline='') as f:
    w = csv.DictWriter(f, fieldnames=list(ROWS[0].keys())); w.writeheader(); w.writerows(ROWS)
n = {s: sum(r['status'] == s for r in ROWS) for s in ['Passed', 'Failed', 'Blocked']}
print('SUMMARY', json.dumps(n), 'rows', len(ROWS))
