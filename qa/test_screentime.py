#!/usr/bin/env python3
"""Recommended screen time notice: every age 2-18, acknowledgement, when it asks again, four languages, setup.
Run after a build: python3 qa/test_screentime.py"""
import re, threading, http.server, socketserver, functools, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[1]
h = (ROOT / 'index.html').read_text(); sw = h.find("<script>window.APPV"); i = h.rfind('}</script>', 0, sw)
HTML = h[:i] + ';window.__QAe=function(s){return eval(s)};' + h[i:]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT)))
threading.Thread(target=srv.serve_forever, daemon=True).start(); BASE = f'http://127.0.0.1:{srv.server_address[1]}'
SHOTS = ROOT / 'qa' / 'shots'; SHOTS.mkdir(exist_ok=True)
fails = 0
def check(name, ok, actual=''):
    global fails; fails += not ok
    print(('PASS ' if ok else 'FAIL ') + name + ('' if ok else f'  - {str(actual)[:300]}'), flush=True)
U6, O6 = 'Less than 1 hour a day', 'Up to 2 hours a day'
with sync_playwright() as pw:
    b = pw.chromium.launch()
    def dev(url, w=390, hgt=844):
        c = b.new_context(viewport={'width': w, 'height': hgt}, service_workers='block')
        c.route(re.compile(r'^http://127\.0\.0\.1:\d+/(index\.html|parents\.html)?(\?.*)?(#.*)?$'),
                lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=HTML))
        pg = c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(BASE + url); pg.wait_for_timeout(1200); return pg, errs, (lambda s: pg.evaluate('s=>window.__QAe(s)', s))
    def pin(pg, v):
        pg.wait_for_selector('.pd')
        for k, ch in enumerate(v): pg.fill(f'.pd >> nth={k}', ch)
        pg.wait_for_timeout(350)
        for _ in range(30):  # a busy test computer can take longer than 350 ms to leave the PIN screen; the checks after this are unchanged
            if pg.evaluate("()=>window.__QAe('CUR.v')") != 'pin': break
            pg.wait_for_timeout(100)
    def ack(pg): pg.check('#stok'); pg.click('#stgo'); pg.wait_for_timeout(250)

    # every age, through the real PIN
    pg, errs, q = dev('/?testfamily=1')
    q("go('pin',{to:'hub'})"); pin(pg, '111111')
    check('PIN opens the notice, not the hub', q('CUR.v') == 'screentime', q('CUR.v'))
    for a in range(2, 19):
        kid = q(f"kids().find(k=>k.age==={a}).id")
        sec = pg.locator('.stg', has=pg.locator(f'[data-kid="{kid}"]')); t = sec.inner_text() if sec.count() == 1 else ''
        check(f'Age {a}: {U6 if a < 6 else O6}', (U6 if a < 6 else O6) in t and (O6 if a < 6 else U6) not in t, t)
    check('Source and warning shown', all(x in pg.inner_text('#app') for x in ('Surgeon General', 'HHS', '2026', 'Warning')))
    pg.screenshot(path=str(SHOTS / 'screentime-all-ages.png'), full_page=True)
    check('No sideways scroll on a phone', pg.evaluate('document.documentElement.scrollWidth<=innerWidth'))
    pg.click('#stgo')
    check('Continue without the tick is refused', q('CUR.v') == 'screentime' and pg.inner_text('#stm') != '' and q('stPending().length') == 17)
    guarded = ['hub', 'learn', 'reports', 'settings', 'guides', 'shop', 'parent', 'p-limits', 'p-profiles', 'p-mission', 'p-goals', 'p-settings', 'p-reports', 'p-school', 'p-rooms']
    miss = [v for v in guarded if q(f"(go('{v}',{{}},false,true),CUR.v)") != 'screentime']
    check('No parent screen opens before the acknowledgement', not miss, miss)
    q("back()"); check('Back does not skip it', q('CUR.v') == 'screentime', q('CUR.v'))
    k9 = q("kids().find(k=>k.age===9).id"); q(f"go('pman',{{pid:'{k9}'}},false,true)"); ack(pg)
    check('After acknowledging, the asked-for screen opens', q('CUR.v') == 'pman' and 'Age 9' in pg.inner_text('#app'), q('CUR.v'))
    pg.reload(); pg.wait_for_timeout(1000); q("go('pin',{to:'hub'})"); pin(pg, '111111')
    check('Saved: not asked again after a reload', q('CUR.v') == 'hub', q('CUR.v'))
    for a, r in ((4, 'less than 1 hour'), (15, 'up to 2 hours')):
        q(f"SES.ui.pk=kids().find(k=>k.age==={a}).id;go('p-limits',{{}},false,true)"); t = pg.inner_text('#strec')
        check(f'Screen time page shows the recommendation and date, age {a}', r in t and f'age {a}' in t and 'You acknowledged this on' in t, t)
    pg.screenshot(path=str(SHOTS / 'screentime-page.png'))
    # asks again only when it should
    q("kids().find(k=>k.age===7).age=8;go('hub',{},false,true)"); check('Birthday inside a group: not asked', q('CUR.v') == 'hub')
    q("kids().find(k=>k.age===5).age=6;go('hub',{},false,true)")
    check('Turning 6: asked again for that child only', q('CUR.v') == 'screentime' and pg.locator('[data-kid]').count() == 1 and O6 in pg.inner_text('#app')); ack(pg)
    q("go('settings',{},false,true)"); pg.click('#addk'); pg.fill('#acn', 'Newkid'); pg.fill('#aca', '3'); pg.click('.sheet .btn.pri'); pg.wait_for_timeout(300)
    check('Adding a child asks for that child', q('CUR.v') == 'screentime' and 'Newkid' in pg.inner_text('#app') and pg.locator('[data-kid]').count() == 1, q('CUR.v')); ack(pg)
    check('...then returns to Settings', q('CUR.v') == 'settings', q('CUR.v'))
    # data replaced (other app / sync) while the notice is open
    q("kids()[0].stAck=null;go('hub',{},false,true);S=JSON.parse(JSON.stringify(S))"); ack(pg)
    check('Acknowledgement survives a data refresh', q('CUR.v') == 'hub' and q('stPending().length') == 0, q('CUR.v'))
    # children are not shown it
    q("kids().forEach(k=>k.stAck=null);SES.parent=false;SES.pid=kids()[3].id;go('play',{},false,true)")
    check('A child never sees the notice', q('CUR.v') == 'play')
    # languages
    for lg, w in (('uz', 'Kuniga 1 soatdan kam'), ('ru', 'Меньше 1 часа в день'), ('ar', 'أقل من ساعة واحدة يوميًا')):
        q(f"S.profiles[0].lang='{lg}';SES.pid=null;unlockParent('hub')"); t = pg.inner_text('#app')
        check(f'Notice in {lg}', w in t and (lg != 'ar' or pg.evaluate("getComputedStyle(document.querySelector('.stg')).direction") == 'rtl'), t[:200])
        check(f'No sideways scroll in {lg}', pg.evaluate('document.documentElement.scrollWidth<=innerWidth'))
        pg.screenshot(path=str(SHOTS / f'screentime-{lg}.png'), full_page=True)
    check('No script errors', not errs, errs)
    # new family
    pg, errs, q = dev('/')
    for s, v in (('#pn', 'QA'), ('#p1', '246810'), ('#p2', '246810'), ('#kn0', 'Toddler'), ('#ka0', '2')): pg.fill(s, v)
    pg.click('#ak'); pg.fill('#kn1', 'Teen'); pg.fill('#ka1', '18'); pg.click('#sf button.pri'); pg.wait_for_timeout(400)
    t = pg.inner_text('#app'); check('Setup ends on the notice for both children', q('CUR.v') == 'screentime' and U6 in t and O6 in t, t[:200])
    pg.screenshot(path=str(SHOTS / 'screentime-setup.png'), full_page=True); ack(pg)
    check('...then Who’s learning, with the parent area locked', q('CUR.v') == 'who' and q('SES.parent') is False, q('CUR.v'))
    check('No script errors in setup', not errs, errs)
    # tablet, dark
    pg, errs, q = dev('/?testfamily=1', 1024, 768); pg.emulate_media(color_scheme='dark'); q("unlockParent('hub')"); pg.screenshot(path=str(SHOTS / 'screentime-dark.png'))
    b.close()
print(f'{fails} failed' if fails else 'all passed'); sys.exit(1 if fails else 0)
