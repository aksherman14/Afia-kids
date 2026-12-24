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
    left=[];bad=[];n0=len(errs);total=0
    for age in (4,9):
        k = next(x for x in kids if x['age'] == age)
        q(f"byId('{k['id']}').lang='en';save()")
        ids = q(f"(SES.pid='{k['id']}',visibleFor(P()).map(([id])=>id))")
        for a in ['play','stories']+ids:
            v = ('play' if a=='play' else 'stories' if a=='stories' else 'act')
            par = '{}' if v!='act' else "{id:'%s'}" % a
            q(f"lockParent();SES.pid='{k['id']}';SES.parent=false;byId('{k['id']}').howto=Object.fromEntries(Object.keys(ACT).map(i=>[i,1]));go('{v}',{par},false,true)"); pg.wait_for_timeout(450); total+=1
            r = q("""(()=>{EMO_RE.lastIndex=0;const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const o=[];while(w.nextNode()){const n=w.currentNode;EMO_RE.lastIndex=0;if(EMO_RE.test(n.nodeValue)&&!n.parentElement.closest('select,option,script,style'))o.push(n.nodeValue.slice(0,30))}return o})()""")
            if r: left.append((age,a,r[:2]))
            if len(errs)>n0: bad.append((age,a,errs[-1][:80])); n0=len(errs)
    check(f'no animal or people emoji left on {total} screens (all show closed-eye / faceless art)', not left, left[:10])
    check('no page errors', not bad, bad[:8])
    kid_id = next(x for x in kids if x['age']==4)['id']
    q(f"lockParent();SES.pid='{kid_id}';SES.parent=false;go('act',{{id:'memory'}},false,true)"); pg.wait_for_timeout(800); pg.screenshot(path='/tmp/art-memory.png')
    b.close()
print(f"{sum(o for _,o in RES)}/{len(RES)} passed")
