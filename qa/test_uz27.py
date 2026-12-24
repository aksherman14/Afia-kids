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
    k = next(x for x in kids if x['age'] == 9)
    q(f"byId('{k['id']}').lang='uz';delete byId('{k['id']}').uzOld;save()")
    def kid(view='play', params='{}'):
        q(f"lockParent();SES.pid='{k['id']}';SES.parent=false;byId('{k['id']}').howto=Object.fromEntries(Object.keys(ACT).map(i=>[i,1]));go('{view}',{params},false,true)"); pg.wait_for_timeout(600)
    OLD = r"O[ʻ‘']|o[ʻ‘']|G[ʻ‘']|g[ʻ‘']|Sh|sh|Ch|ch"
    def visible_old():
        return q("""(()=>{const w=document.createTreeWalker(document.querySelector('#app'),NodeFilter.SHOW_TEXT);const out=[];while(w.nextNode()){const n=w.currentNode,e=n.parentElement;if(!e||e.closest('[data-uzkeep],script,style')||e.closest('[lang]')?.getAttribute('lang')!=='uz')continue;if(/O[ʻ‘']|o[ʻ‘']|G[ʻ‘']|g[ʻ‘']|Sh|sh|Ch|ch/.test(n.nodeValue)&&getComputedStyle(e).display!=='none')out.push(n.nodeValue.trim().slice(0,40))}return out.slice(0,8)})()""")
    kid(); pg.wait_for_timeout(300)
    check('play home: Uzbek shows the 2027 letters, no old digraphs', not visible_old(), visible_old())
    pg.screenshot(path='/tmp/uz27-play.png')
    kid('act', "{id:'letters'}")
    t = pg.inner_text('#app')
    check('letters grid: Ş with old Sh beside it', 'Ş' in t and pg.query_selector('.lg .uzalt') is not None, t[:200])
    check('letters: 2027 note card shown', pg.query_selector('.uznote') is not None)
    pg.screenshot(path='/tmp/uz27-letters.png')
    i = q("ALPHA.uz.items.findIndex(x=>x.ch==='Sh')")
    pg.click(f'.lg[data-i="{i}"]'); pg.wait_for_timeout(500)
    check('letter page: big Ş, old form beside it', 'Ş' in pg.inner_text('.lbig') and 'Sh' in pg.inner_text('.uzbig'), pg.inner_text('.lbig'))
    pg.screenshot(path='/tmp/uz27-letter.png')
    q("window.__said=[]"); pg.click('.lhead .say >> nth=2'); pg.wait_for_timeout(300)
    said = q("window.__said||[]")
    check('audio still uses the 1995 spelling (clips)', said and all(not any(c in x[1] for c in 'ŞşÇçÖöĞğ') for x in said), said)
    # parent switch to old spelling
    q(f"byId('{k['id']}').uzOld=true;save()"); kid()
    check('parent setting 1995: old digraphs shown', 'Ş' not in pg.inner_text('#app'))
    q(f"delete byId('{k['id']}').uzOld;save()")
    # sweep: every visible activity opens without errors in Uzbek
    ids = q("visibleFor(P()).map(([id])=>id)"); n0 = len(errs); bad=[]
    for a in ids:
        try:
            kid('act', "{id:'%s'}" % a); pg.wait_for_timeout(250)
            if len(errs) > n0: bad.append((a, errs[-1][:80])); n0 = len(errs)
        except Exception as e: bad.append((a, str(e)[:80]))
    check(f'all {len(ids)} activities open in Uzbek without errors', not bad, bad)
    b.close()
print(f"{sum(o for _,o in RES)}/{len(RES)} passed")
