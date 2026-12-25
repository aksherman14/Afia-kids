#!/usr/bin/env python3
"""Round 4: the 14 research games. Each opens at levels 1/15/30 in en/uz/ru/ar with no page errors, taps through
without getting stuck, has How to play in 4 languages, needs parent approval, and shows no raw animal/person emoji."""
import re, threading, http.server, socketserver, functools, random
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[1]
h = (ROOT / 'index.html').read_text(); sw = h.find("<script>window.APPV"); i = h.rfind('}</script>', 0, sw)
HTML = h[:i] + ';window.__QAe=function(s){return eval(s)};' + Path(__file__).with_name('screentime_ack.js').read_text() + h[i:]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT))); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
RES = []
def check(n, ok, d=''):
    RES.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + ('' if ok else ' — ' + str(d)[:400]), flush=True)
IDS = ['soundgarden','peekcount','guidedtoybox','huntogether','teachfriend','beadsnakes','pathbuilder','talkletters','rollmazes','littlelab','factstudio','balancepuzzles','readexped','makerstudio']
RAW = re.compile('[\U0001F400-\U0001F43F\U0001F98A-\U0001F9AE\U0001F466-\U0001F469\U0001F474-\U0001F476]')
with sync_playwright() as pw:
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block')
    c.route(re.compile(r'^http://127\.0\.0\.1:\d+/(index\.html)?(\?.*)?(#.*)?$'), lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=HTML))
    pg = c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('dialog', lambda d: d.dismiss())
    pg.goto(f'http://127.0.0.1:{port}/?testfamily=1'); pg.wait_for_timeout(1500)
    q = lambda s: pg.evaluate('s=>window.__QAe(s)', s)
    check('all 14 games are registered', q(f"{IDS}.every(i=>!!ACT[i])".replace("'", '"')), q(f"{IDS}.filter(i=>!ACT[i])".replace("'", '"')))
    check('all 14 have How to play in 4 languages', q(f"{IDS}.every(i=>GAME_HOW[i]&&['en','uz','ru','ar'].every(l=>GAME_HOW[i][l]))".replace("'", '"')))
    check('all 14 have titles and descriptions in 4 languages', q(f"{IDS}.every(i=>['en','uz','ru','ar'].every(l=>ACT[i].t4[l]&&ACT[i].d4[l]))".replace("'", '"')))
    kid = q("S.profiles.find(p=>p.role==='child').id")
    # parent approval: a child whose approvals are set up does not see a new game until a parent turns it on
    q(f"(()=>{{const p=byId('{kid}');p.apInit=true;p.ap=p.ap||{{}};delete p.ap.soundgarden;save()}})()")
    check('new games need parent approval', q(f"!allowed(byId('{kid}'),'soundgarden')"))
    q(f"lockParent();SES.pid='{kid}';SES.parent=false;byId('{kid}').apInit=false;localStorage.setItem('llcTestNoLearn','1');save()")
    rnd = random.Random(7)
    for gid in IDS:
        a1, a2 = q(f"ACT['{gid}'].ages")
        stuck = []; raw = []
        for lang in ['en', 'uz', 'ru', 'ar']:
            for age in sorted({a1, (a1 + a2) // 2, a2}):
                for lv in (1, 15, 30):
                    e0 = len(errs)
                    q(f"(()=>{{const p=P();p.lang='{lang}';p.age={age};p.grade={age-6};p.prog=p.prog||{{}};p.prog['{gid}']={{lvl:{lv},n:0}};p.k14={{}};save();Object.keys(RUNS).forEach(k=>delete RUNS[k]);go('act',{{id:'{gid}'}},false,true)}})()")
                    pg.wait_for_timeout(250)
                    # tap around: buttons in the stage, a few rounds
                    for k in range(14):
                        btns = q("[...document.querySelectorAll('#stage button:not([disabled]), #stage .slot, #stage [data-i]')].filter(b=>b.offsetParent&&!b.closest('.win')).length")
                        if not btns:
                            w = q("!!document.querySelector('#stage .win [data-n]')")
                            if w: q("document.querySelector('#stage .win [data-n]').click()")
                            else: break
                        else:
                            n = rnd.randrange(btns)
                            q(f"(()=>{{const L=[...document.querySelectorAll('#stage button:not([disabled]), #stage .slot, #stage [data-i]')].filter(b=>b.offsetParent&&!b.closest('.win'));const b=L[{n}];if(b.id==='sglet'||b.id==='mssh')return;b.dispatchEvent(new MouseEvent('click',{{bubbles:true}}))}})()")
                        pg.wait_for_timeout(60)
                    txt = q("document.querySelector('#stage').innerText")
                    if not txt.strip() and not q("document.querySelector('#stage img,#stage svg,#stage canvas')"): stuck.append((lang, age, lv))
                    if RAW.search(txt): raw.append((lang, age, lv, RAW.findall(txt)[:3]))
                    if len(errs) > e0: stuck.append((lang, age, lv, errs[-1][:160]))
        check(f'{gid}: opens and plays in 4 languages, all ages and levels, no errors', not stuck, stuck[:4])
        check(f'{gid}: no raw animal or person emoji', not raw, raw[:3])
    check('no page errors overall', not errs, errs[:5])
    b.close()
print(f'{sum(RES)}/{len(RES)} passed')
