#!/usr/bin/env python3
"""Round 4: every one of the 14 research games can be played through to its win screen (a scripted child solves it)."""
import re, threading, http.server, socketserver, functools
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
# one step of a scripted child for each game; returns nothing, the loop checks for the win box
STEP = r"""
const $q=s=>document.querySelector('#stage '+s),$a=s=>[...document.querySelectorAll('#stage '+s)].filter(b=>b.offsetParent&&!b.disabled);
const tap=b=>b&&b.dispatchEvent(new MouseEvent('click',{bubbles:true}));
window.__tries=window.__tries||{};const tryEach=(sel,key)=>{const L=$a(sel);if(!L.length)return false;const k=(window.__tries[key]=(window.__tries[key]||0)+1);tap(L[(k-1)%L.length]);return true};
if($a('.whyq [data-w]').length){tap($a('.whyq [data-w]')[0]);return}
const wn=[...document.querySelectorAll('#stage .card .btn.pri')].filter(b=>b.offsetParent&&b.closest('.card')&&b.closest('.card').querySelector('.whyq'));if(wn.length){tap(wn[0]);return}
switch(GID){
case 'soundgarden':{const k=$q('#sgs')&&$q('#sgs').innerText.trim();const L=$a('#sgch button');const b=L.find(x=>sgSound(x.getAttribute('aria-label'),'en').k===k);tap(b||L[0]);break}
case 'peekcount':{const L=$a('#pkch button');if(L.length){const n=document.querySelectorAll('#stage .peek .o').length;tap(L.find(x=>+x.dataset.v===n)||L[0])}break}
case 'guidedtoybox':{
 const sl=[...document.querySelectorAll('#stage .slot')];if(sl.length){for(const s of sl){const pts=s.querySelector('polygon').getAttribute('points');if(s.querySelector('polygon').getAttribute('stroke-dasharray')==='')continue;const pc=$a('.tray button').find(b=>b.querySelector('polygon').getAttribute('points')===pts);if(pc){tap(pc);tap(s);return}}return}
 if($a('#gtch button').length){tryEach('#gtch button','bead');return}
 if($q('#gta')){const r=$a('#gtr button');tap(r[0]);tap(r[2]);tap($q('#gta'));return}
 const hi=$q('#gtr [data-k="high"]');if(hi&&!hi.disabled)tap(hi);break}
case 'huntogether':{if($q('#htn')){tap($q('#htn'));return}if($q('#htck')){tryEach('#htch button','w2');tap($q('#htck'));return}if($a('#htch button').length){tryEach('#htch button','w1');return}tryEach('#htc button','c');break}
case 'teachfriend':{if($a('.pets button').length){tap($a('.pets button')[0]);return}if($a('.ent button').length){tap($a('.ent button')[0]);return}
 if($q('#tfn')){tap($q('#tfn'));return}if($a('.tok').length){tap($a('.tok')[0]);return}
 if($a('#tfp button').length){window.__said=null;tap($q('#tfh'));const w=window.__said;const e=SB_EN.find(x=>x[0]===w);const tiles=e?e[2].split(' '):[...w];const k=document.querySelectorAll('#stage .tiles .tile.on').length;const L=$a('#tfp button');tap(L.find(b=>b.textContent===tiles[k])||L[0]);return}
 if($q('[data-g="1"]')){tap($q('[data-g="1"]'));return}if($a('#tfr button').length){$a('#tfr button').forEach(tap);return}break}
case 'beadsnakes':{if($q('#bsn')){tap($q('#bsn'));return}const e=$q('.eq');if(!e||!$q('#bsck'))return;const m=e.textContent.match(/(\d+)\s*([+−])\s*\?\s*=\s*(\d+)/);if(!m)return;const b=m[2]==='+'?m[3]-m[1]:m[1]-m[3];const v=$a('#bsch button').find(x=>+x.dataset.v===b);if(v){tap(v);tap($q('#bsck'))}break}
case 'pathbuilder':{if(!document.querySelector('#stage #pbp .tl')){tap($a('#pbpal .tl')[0]);return}const h=$q('#pbh');if(h&&(window.__tries.pbh||0)<3){window.__tries.pbh=(window.__tries.pbh||0)+1;tap(h);return}if($q('#pbr')){tap($q('#pbr'))}break}
case 'talkletters':{const sl=[...document.querySelectorAll('#stage .slots span')];const k=sl.findIndex(s=>s.classList.contains('g')||!s.textContent.trim());if(k<0)return;
 let ch=sl[k].textContent.trim();if(!ch){window.__said=null;tap($q('#tlh'));const w=window.__said||'';ch=tlTiles(w,'en')[k]}const L=$a('#tlt button');tap(L.find(b=>b.textContent===ch)||L[0]);break}
case 'rollmazes':{if(window.__pending!=null){const d=window.__pending;window.__pending=null;tap($q(`[data-d="${d}"]`));tap($q(`[data-d="${d}"]`));return}
 tap($q('#rmh'));const t=($q('.hintb')||{}).textContent||'';const D={up:0,right:1,down:2,left:3};for(const k in D)if(t.includes(' '+k+' ')){window.__pending=D[k]}break}
case 'littlelab':{if($a('.k14bar .btn.pri').length&&!$q('#llr')){tap($a('.k14bar .btn.pri')[0]);return}if($q('#llr')){const L=$a('#llo button');tap(L[0]);tap(L[1]);tap($q('#llr'));return}
 const R=['sun','clip','yb','near','heat','wl'];const L=$a('#llo button');const r=L.find(b=>R.includes(b.dataset.k));tap(r||L[0]);break}
case 'factstudio':{if($q('#fsgo')){tap($q('#fsgo'));return}if($q('[data-cf="1"]')){tap($q('[data-cf="1"]'));return}const m=($q('.q')||{}).textContent.match(/(\d+)\s*([×÷])\s*(\d+)/);if(!m)return;const v=m[2]==='×'?m[1]*m[3]:m[1]/m[3];for(const c of String(v))tap($q(`[data-n="${c}"]`));tap($q('[data-ok]'));break}
case 'balancepuzzles':{if($q('#bpa')){tap($q('#bpa'));return}if($q('#bp1')){tap($q('#bp1'));return}if($a('.steps [data-i]').length){tryEach('.steps [data-i]','mist');return}
 if($a('#bpq [data-v]').length){tryEach('#bpq [data-v]','x');return}const e=$q('.eqn');if(!e)return;const m=e.textContent.replace(/\s/g,'').match(/^(\d*)[x▢](?:\+(\d+))?=(\d+)$/);if(!m)return;const M=+(m[1]||1),K=+(m[2]||0);
 if(K){const n=$q(`[data-n="${K}"]`);if(n){tap(n);return}}if(M>1){tap($q(`[data-g="${M}"]`))}break}
case 'readexped':{if($q('#rxd')){tap($q('#rxd'));return}if($q('[data-g="1"]')){tap($q('[data-g="1"]'));return}if($q('#rxc')){tryEach('.opts button','q'+document.querySelector('#stage .prompt').textContent);tap($q('#rxc'))}break}
case 'makerstudio':{const C=$a('.cards button');if(C.length){const n=C.map(b=>+b.dataset.i).sort((a,b)=>a-b)[0];tap(C.find(b=>+b.dataset.i===n));return}if($a('.pick [data-h]').length&&!$q('#msf')){tap($a('.pick [data-h]')[0]);return}if($q('#msf'))tap($q('#msf'));break}
}"""
GAMES = [('soundgarden',5,1),('peekcount',4,1),('peekcount',5,30),('guidedtoybox',4,10),('huntogether',4,1),('teachfriend',6,1),('beadsnakes',6,1),('beadsnakes',8,30),
 ('pathbuilder',6,1),('pathbuilder',8,15),('pathbuilder',8,25),('talkletters',6,1),('talkletters',8,30),('rollmazes',7,1),('rollmazes',8,30),('littlelab',7,1),('littlelab',9,30),
 ('factstudio',10,1),('factstudio',12,30),('balancepuzzles',9,1),('balancepuzzles',10,10),('balancepuzzles',11,18),('balancepuzzles',12,30),('readexped',10,1),('makerstudio',10,1)]
import sys
if len(sys.argv)>1: GAMES=[g for g in GAMES if g[0] in sys.argv[1:]]
with sync_playwright() as pw:
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block')
    c.route(re.compile(r'^http://127\.0\.0\.1:\d+/(index\.html)?(\?.*)?(#.*)?$'), lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=HTML))
    pg = c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(f'http://127.0.0.1:{port}/?testfamily=1'); pg.wait_for_timeout(1500)
    q = lambda s: pg.evaluate('s=>window.__QAe(s)', s)
    kid = q("S.profiles.find(p=>p.role==='child').id")
    q(f"lockParent();SES.pid='{kid}';SES.parent=false;byId('{kid}').apInit=false;localStorage.setItem('llcTestNoLearn','1');save();say=(t)=>{{window.__said=t}};autoSay=()=>{{}}")
    for gid, age, lv in GAMES:
        for phase in (['fresh', 'practised'] if gid in ('beadsnakes','pathbuilder','balancepuzzles') else ['fresh']):
            e0 = len(errs)
            ph = "{}" if phase == 'fresh' else "{ph:new Proxy({},{get:()=>5})}"
            q(f"(()=>{{const p=P();p.lang='en';p.age={age};p.grade={age-6};p.prog=p.prog||{{}};p.prog['{gid}']={{lvl:{lv},n:0}};p.k14={ph};save();window.__tries={{}};window.__pending=null;Object.keys(RUNS).forEach(k=>delete RUNS[k]);go('act',{{id:'{gid}'}},false,true)}})()")
            if phase == 'practised': q("P().k14={ph:{}};const PH=P().k14.ph;['bs-add-date','bs-sub-date','bs-add-bar','bs-sub-bar','bs-add-num','bs-sub-num','pb-seq','pb-loop','pb-cond','bp-0','bp-1','bp-2','bp-3'].forEach(k=>PH[k]=5);save();go('act',{id:'"+gid+"'},false,true)")
            pg.wait_for_timeout(300)
            won = False
            for k in range(160):
                if q("!!document.querySelector('#stage .win [data-n]')"): won = True; break
                try: q("(()=>{const GID='%s';%s})()" % (gid, STEP))
                except Exception as ex: errs.append(str(ex)); break
                pg.wait_for_timeout(1700 if gid in ('pathbuilder','rollmazes') else 380)
            check(f'{gid} (age {age}, level {lv}, {phase}): reaches the win screen', won and len(errs) == e0, (q("document.querySelector('#stage').innerText.slice(0,300)"), errs[e0:][:2]))
    b.close()
print(f'{sum(RES)}/{len(RES)} passed')
