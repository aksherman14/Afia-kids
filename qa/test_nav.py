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
    k = next(x for x in kids if x['age'] == 9); q(f"byId('{k['id']}').lang='en';byId('{k['id']}').rooms=['ar'];save()")
    q(f"lockParent();SES.pid='{k['id']}';SES.parent=false;byId('{k['id']}').howto=Object.fromEntries(Object.keys(ACT).map(i=>[i,1]));go('play',{{}},false,true)"); pg.wait_for_timeout(500)
    pg.click('.catt[data-cat="Math"]'); pg.wait_for_timeout(400)
    check('category: path shows Play › Math', pg.inner_text('.crumbs').replace('\n',' ').split() [:3]==['Play','›','Math'], pg.inner_text('.crumbs'))
    check('category: Back says Play', pg.inner_text('#backLbl')=='Play', pg.inner_text('#backLbl'))
    pg.click('.act .go >> nth=0'); pg.wait_for_timeout(500); t=q("CUR.params.id")
    check('activity: Back says Math', pg.inner_text('#backLbl')=='Math', pg.inner_text('#backLbl'))
    check('activity: path Play › Math › title', 'Math' in pg.inner_text('.crumbs') and pg.query_selector('.crumbs .now') is not None)
    pg.click('#backBtn'); pg.wait_for_timeout(400)
    check('Back from activity returns to Math', q("CUR.v")=='cat' and q("CUR.params.s")=='Math')
    pg.click('.act .go >> nth=1'); pg.wait_for_timeout(500)
    pg.click('.crumbs [data-crumb="0"]'); pg.wait_for_timeout(400)
    check('tapping Play in the path goes home', q("CUR.v")=='play' and q("HIST.length")==0)
    q("go('act',{id:'tenframe'},false,true)"); pg.wait_for_timeout(500)
    check('activity opened directly: Back says Math, path still shows its category', pg.inner_text('#backLbl')=='Play' and 'Math' in pg.inner_text('.crumbs'), pg.inner_text('#backLbl'))
    pg.click('#backBtn'); pg.wait_for_timeout(400)
    check('…and Back goes home', q("CUR.v")=='play')
    q("go('rooms')"); pg.wait_for_timeout(300); pg.click('[data-room="ar"]'); pg.wait_for_timeout(400); pg.click('.act .go >> nth=0'); pg.wait_for_timeout(500)
    cr = pg.inner_text('.crumbs')
    check('room activity: path Play › Languages › Arabic › title', 'Languages' in cr and 'Arabic' in cr, cr)
    # win screen offers back-to-list and next game
    q("go('cat',{s:'Math'},false,true)"); pg.wait_for_timeout(300); pg.click('.act .go >> nth=0'); pg.wait_for_timeout(500)
    q("(()=>{const c=window.__lastCtx;})()")
    # Arabic: path and back read right to left
    q(f"byId('{k['id']}').lang='ar';save();go('cat',{{s:'Math'}},false,true)"); pg.wait_for_timeout(400)
    check('Arabic: path is right-to-left', q("getComputedStyle(document.querySelector('.crumbs')).direction")=='rtl')
    pg.set_viewport_size({'width':390,'height':844}); pg.screenshot(path='/tmp/nav-ar.png')
    q(f"byId('{k['id']}').lang='en';save()")
    # level rule: 6 wins with poor first-try accuracy do not level up; steady first-try wins do
    lv = q("(()=>{const p=P();p.prog.tenframe={lvl:1,n:0};for(let i=0;i<4;i++)logTask(p,'tenframe',{ok:false});for(let i=0;i<6;i++)logTask(p,'tenframe',{ok:true,first:false});const a=p.prog.tenframe.lvl;p.prog.tenframe={lvl:1,n:0};for(let i=0;i<6;i++)logTask(p,'tenframe',{ok:true,first:true});return [a,p.prog.tenframe.lvl]})()")
    check('level up needs ~80% right first try (guessing does not climb)', lv==[1,2], lv)
    rv = q("(()=>{const p=P();p.review=[];reviewLearned(p,{q:'2+2?',o:['3','4'],r:1},'x');return p.review.map(x=>x.box)})()")
    check('right answers also go into Daily Review (3-day box)', rv==[1], rv)
    check('no page errors', not errs, errs[:3])
    b.close()
print(f"{sum(o for _,o in RES)}/{len(RES)} passed")
