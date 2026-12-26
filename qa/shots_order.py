#!/usr/bin/env python3
"""Pictures of the learning order and the activities added with it, in a real browser. Run: python3 qa/shots_order.py <folder>
Also fails on a script error, on sideways scrolling, and on buttons smaller than 40 px."""
import sys, re, threading, http.server, socketserver, functools
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[1]
OUT = Path(sys.argv[1] if len(sys.argv) > 1 else '/tmp/shots'); OUT.mkdir(parents=True, exist_ok=True)
HOOK = ';window.__QAe=function(s){return eval(s)};' + Path(__file__).with_name('screentime_ack.js').read_text()
h = (ROOT / 'index.html').read_text(); sw = h.find("<script>window.APPV"); i = h.rfind('}</script>', 0, sw if sw > 0 else len(h)); HTML = h[:i] + HOOK + h[i:]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT)))
threading.Thread(target=srv.serve_forever, daemon=True).start(); BASE = f'http://127.0.0.1:{srv.server_address[1]}'
bad = 0
def check(name, ok, detail=''):
    global bad; bad += not ok; print(('PASS ' if ok else 'FAIL ') + name + ('' if ok else ' — ' + str(detail)[:300]), flush=True)
with sync_playwright() as pw:
    b = pw.chromium.launch()
    for vw, vh, tag in ((390, 844, 'phone'), (1024, 768, 'tablet')):
        ctx = b.new_context(viewport={'width': vw, 'height': vh}, service_workers='block')
        ctx.route(re.compile(r'^http://127\.0\.0\.1:\d+/(index\.html)?(\?.*)?(#.*)?$'), lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=HTML))
        ctx.route('**/api.alquran.cloud/**', lambda r: r.abort())
        pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(BASE + '/?testfamily=1'); pg.wait_for_timeout(1500); q = lambda s: pg.evaluate('s=>window.__QAe(s)', s); q('window.__llcTest=window.__llcTest||{}')
        ids = {k['age']: k['id'] for k in q("S.profiles.filter(p=>p.role==='child').map(p=>({id:p.id,age:p.age}))")}; print(sorted(ids))
        near = lambda a: ids[min(ids, key=lambda x: abs(x - a))]
        def show(name, age, lang, view, prm, js=None, full=False):
            k = near(age)
            q(f"lockParent();SES.pid='{k}';SES.parent=false;(p=>{{p.lang='{lang}';p.rooms=['ar','en','uz','ru','more'];p.howto=Object.fromEntries(Object.keys(ACT).map(i=>[i,1]));['readladder','flashcards','arabicpath'].forEach(i=>p.ap[i]=true)}})(byId('{k}'));go('{view}',{prm},false,true)")
            pg.wait_for_timeout(500)
            if js: q(js); pg.wait_for_timeout(350)
            pg.screenshot(path=str(OUT / f'{name}-{tag}.jpg'), type='jpeg', quality=70, full_page=full)
            w = pg.evaluate('document.documentElement.scrollWidth-innerWidth'); check(f'{tag} {name}: no sideways scroll', w <= 1, w)
            small = pg.eval_on_selector_all('#stage button', 'e=>e.filter(x=>x.offsetParent&&x.getBoundingClientRect().height<40).map(x=>x.textContent.slice(0,20)+x.className)'); check(f'{tag} {name}: buttons are big enough', not small, small)
        act = lambda i, r=None: f"openAct('{i}',{{room:'{r}'}})" if r else f"openAct('{i}')"
        show('room-arabic', 12, 'en', 'room', "{r:'ar'}", full=True)
        show('room-arabic-ru', 7, 'ru', 'room', "{r:'ar'}", full=True)
        show('cat-language', 7, 'en', 'cat', "{s:'Language'}", full=True)
        show('cat-math', 9, 'uz', 'cat', "{s:'Math'}", full=True)
        show('path-home', 12, 'en', 'room', "{r:'ar'}", act('arabicpath', 'ar'), full=True)
        for lang in ('en', 'uz', 'ru', 'ar'):
            show(f'path-card-{lang}', 12, lang, 'room', "{r:'ar'}", act('arabicpath', 'ar') + ";__llcTest.arabicpath.open(AP_L.find(l=>l.id==='idafa'))")
            show(f'path-quiz-{lang}', 12, lang, 'room', "{r:'ar'}", act('arabicpath', 'ar') + ";__llcTest.arabicpath.quiz(AP_L.find(l=>l.id==='endings'))")
        show('path-miss', 12, 'en', 'room', "{r:'ar'}", act('arabicpath', 'ar') + ";__llcTest.arabicpath.quiz(AP_L.find(l=>l.id==='jarr'));document.querySelector('.pth-o button:not([data-k=\"0\"])').click()")
        show('ladder-home', 7, 'en', 'cat', "{s:'Language'}", act('readladder'), full=True)
        for r in ('en', 'uz', 'ru', 'ar'):
            show(f'ladder-card-{r}', 7, 'en', 'room', f"{{r:'{r}'}}", act('readladder', r) + ";__llcTest.readladder.open(__llcTest.readladder.lessons[1])")
        show('ladder-two-ar', 7, 'en', 'room', "{r:'ar'}", act('readladder', 'ar') + ";__llcTest.readladder.open(__llcTest.readladder.lessons[0])")
        show('ladder-sent-ar', 9, 'en', 'room', "{r:'ar'}", act('readladder', 'ar') + ";(L=>__llcTest.readladder.open(L[L.length-2]))(__llcTest.readladder.lessons)")
        show('ladder-quiz', 7, 'en', 'room', "{r:'ar'}", act('readladder', 'ar') + ";__llcTest.readladder.open(__llcTest.readladder.lessons[1]);document.querySelector('#pthn').click();document.querySelector('#pthn').click()")
        show('cards-home', 9, 'en', 'room', "{r:'ar'}", "['cat','book','house'].forEach(w=>missWord(P(),'ar',w));" + act('flashcards', 'ar'))
        show('cards-front', 9, 'en', 'room', "{r:'ar'}", act('flashcards', 'ar') + ";document.querySelector('#fcgo').click()")
        show('cards-back', 9, 'en', 'room', "{r:'ar'}", act('flashcards', 'ar') + ";document.querySelector('#fcgo').click();(document.querySelector('#fct')||document.querySelector('#fcok')).click()")
        check(f'{tag}: no script errors', not errs, errs[:3]); ctx.close()
    b.close()
sys.exit(1 if bad else 0)
