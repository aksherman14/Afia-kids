#!/usr/bin/env python3
"""Board and brain games (chess, checkers, four lanterns, Silk Road, reversi, mancala, dots and boxes, copy the lights).
Opens every game and mode in en/uz/ru/ar at its youngest and oldest age, plays real moves, and checks hint, take back,
saved games, a finished game and phone-width layout. Rules are checked in qa/test_board_engines.js.
Usage: python3 qa/test_boards.py [shots-folder]"""
import re, sys, threading, http.server, socketserver, functools
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[1]; SHOTS = Path(sys.argv[1]) if len(sys.argv) > 1 else None
h = (ROOT / 'index.html').read_text(); sw = h.find("<script>window.APPV"); i = h.rfind('}</script>', 0, sw)
HTML = h[:i] + ';window.__QAe=function(s){return eval(s)};' + h[i:]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
class Srv(socketserver.ThreadingTCPServer): daemon_threads = True
srv = Srv(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT))); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
RES = []
def check(n, ok, d=''):
    RES.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + ('' if ok else ' — ' + str(d)[:500]), flush=True)
GAMES = {'chess': ('chMode', ['learn', 'puzzle', 'cpu', 'two']), 'checkers': ('ckMode', ['cpu', 'two']), 'fourrow': ('frMode', ['cpu', 'two']),
         'silkroad': ('srMode', ['1', '2', '3', '4']), 'reversi': ('rvMode', ['cpu', 'two']), 'mancala': ('mcMode', ['cpu', 'two']),
         'dotsboxes': ('dbMode', ['cpu', 'two']), 'lightecho': (None, [None])}
with sync_playwright() as pw:
    b = pw.chromium.launch(); c = b.new_context(has_touch=True, viewport={'width': 360, 'height': 780}, service_workers='block')
    c.route(re.compile(r'^http://127\.0\.0\.1:\d+/(index\.html)?(\?.*)?(#.*)?$'), lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=HTML))
    pg = c.new_page(); pg.set_default_timeout(8000); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'Failed to load' not in m.text else None)
    pg.goto(f'http://127.0.0.1:{port}/?testfamily=1'); pg.wait_for_function('!!window.__QAe'); pg.wait_for_timeout(800)
    q = lambda s: pg.evaluate('s=>window.__QAe(s)', s)
    ids = '[' + ','.join(f'"{g}"' for g in GAMES) + ']'
    check('all 8 games registered with How to play, title and text in 4 languages', q(f"{ids}.every(i=>ACT[i]&&GAME_HOW[i]&&['en','uz','ru','ar'].every(l=>ACT[i].t4[l]&&ACT[i].d4[l]&&GAME_HOW[i][l]))"))
    kid = q("S.profiles.find(p=>p.role==='child').id")
    check('new games need parent approval', q(f"(()=>{{const p=byId('{kid}');p.apInit=true;p.ap=p.ap||{{}};return {ids}.every(i=>!allowed(p,i))}})()"))
    q(f"lockParent();SES.pid='{kid}';SES.parent=false;byId('{kid}').apInit=false;localStorage.setItem('llcTestNoLearn','1');save()")
    def open_(g, lang='en', age=None, lvl=1, mode=None, keep=False):
        k = GAMES[g][0]; age = age or q(f"ACT['{g}'].ages[1]")
        q(f"(()=>{{const p=P();p.lang='{lang}';p.age={age};p.grade={age-6};p.prog=p.prog||{{}};p.prog['{g}']={{lvl:{lvl},n:0}};{'' if keep else 'p.bkg={};'}{f'p.{k}={mode!r};' if k else ''}save();go('act',{{id:'{g}'}},false,true)}})()"); pg.wait_for_timeout(60)
    # texts of every dictionary the games use: all four languages, same placeholders
    check('every line has 4 languages with the same placeholders', q("""(()=>{const bad=[];const w=(o,k)=>{if(!o||typeof o!=='object')return;if(typeof o.en==='string'){const f=s=>(String(s).match(/\\{\\w+\\}/g)||[]).sort().join();['uz','ru','ar'].forEach(l=>{if(!o[l]||f(o[l])!==f(o.en))bad.push(k+':'+l)});return}Object.entries(o).forEach(([a,x])=>w(x,k+'.'+a))};[BGK.T,CHT,CKT,FRT,SRT,RVT,MCT,DBT,LET].forEach((o,i)=>w(o,'T'+i));return bad.join(' ')})()""") == '')
    for g, (k, modes) in GAMES.items():
        bad = []; lo, hi = q(f"ACT['{g}'].ages")
        for lang in ('en', 'uz', 'ru', 'ar'):
            for m in modes:
                for age, lvl in ((lo, 1), (hi, 30)):
                    e0 = len(errs); open_(g, lang, age, lvl, m)
                    r = pg.evaluate("""()=>{const s=document.querySelector('#stage'),R=s.getBoundingClientRect();const over=[...s.querySelectorAll('button,.srt,.bgt,.src p')].filter(x=>{const r=x.getBoundingClientRect();return r.width&&(r.right>innerWidth+1||r.left<-1)}).length;
                      const cut=[...s.querySelectorAll('.srt b,.src button,.src p')].filter(x=>x.scrollWidth>x.clientWidth+2).map(x=>x.textContent.slice(0,20));return{txt:s.innerText.trim().length,over,cut,wide:document.documentElement.scrollWidth>innerWidth+1}}""")
                    if len(errs) > e0 or not r['txt'] or r['over'] or r['wide'] or r['cut']: bad.append((lang, m, age, r, errs[e0:e0+1]))
                    if SHOTS and lang in ('en', 'ar') and age == hi: SHOTS.mkdir(exist_ok=True, parents=True); pg.screenshot(path=str(SHOTS / f'{g}-{m}-{lang}.png'), full_page=True)
        check(f'{g}: every mode opens in 4 languages, fits a 360 px phone, no errors', not bad, bad[:3])
    tap = lambda s: pg.locator(f'#stage {s}').first.click()
    n = lambda s: pg.locator(f'#stage {s}').count()
    # chess
    open_('chess', mode='learn'); 
    for _ in range(60):
        if n('.win') or not n('.go'): break
        pg.evaluate("()=>{const c=document.querySelector('#stage .go.cap'),L=[...document.querySelectorAll('#stage .go')];(c||L[Math.floor(Math.random()*L.length)]).click()}")
    pg.wait_for_timeout(500); check('chess learn: collecting the stars wins the round', n('.win [data-n]') == 1)
    open_('chess', mode='puzzle'); f, t = q("(()=>{const s=CH.fen(CH_PUZ[0]);const m=CH.moves(s).find(m=>{const o=CH.over(CH.make(s,m));return o&&o.why==='mate'});return[m&63,m>>6&63]})()")
    q("P().chP=0;save()"); open_('chess', mode='puzzle'); tap(f'[data-i="{f}"]'); tap(f'[data-i="{t}"]'); pg.wait_for_timeout(1000); check('chess puzzle: the mating move wins', n('.win [data-n]') == 1)
    open_('chess', mode='cpu'); tap('[data-i="52"]'); check('chess: a pawn shows two moves', n('.go') == 2, n('.go')); tap('[data-i="36"]'); pg.wait_for_timeout(1800)
    check('chess: the computer answers', q("P().bkg['chess-cpu'].m.length") == 2)
    open_('chess', mode='cpu', keep=True); check('chess: an unfinished game comes back', n('#bu:not([disabled])') == 1 and n('[data-i="36"] svg') == 1)
    tap('#bu'); check('chess: take back undoes both moves', q("!P().bkg['chess-cpu']") and n('[data-i="52"] svg') == 1)
    tap('#bh'); check('chess: hint marks a move', n('.hnt') == 2)
    # promotion picker, then checkmate against the computer gives a win
    q("CH.__s=CH.start;CH.start=()=>CH.fen('k7/7P/1K6/8/8/8/8/8 w - - 0')"); open_('chess', mode='cpu'); tap('[data-i="15"]'); tap('[data-i="7"]'); check('chess: promotion offers 4 pieces', n('[data-pr]') == 4)
    tap('[data-pr="4"]'); pg.wait_for_timeout(1300); check('chess: checkmate shows the win box', n('.win [data-n]') == 1); q("CH.start=CH.__s")
    # checkers: must-jump, multi-jump
    q("""CK.__s=CK.start;CK.start=()=>{const b=new Int8Array(64);b[42]=1;b[33]=-1;b[17]=-1;b[62]=1;return{b,t:1,h:0}}"""); open_('checkers', mode='cpu')
    tap('[data-i="62"]'); check('checkers: only the jumping piece can move', n('.go') == 0); tap('[data-i="42"]'); tap('[data-i="24"]'); check('checkers: the jump goes on', n('.go') == 1); tap('[data-i="10"]'); pg.wait_for_timeout(1000)
    check('checkers: taking the last pieces wins', n('.win [data-n]') == 1); q("CK.start=CK.__s"); open_('checkers', mode='cpu'); tap('[data-i="40"]'); tap('.go'); pg.wait_for_timeout(1200); check('checkers: the computer answers', n('#bu:not([disabled])') == 1)
    # four lanterns, two players: gold lines up four
    open_('fourrow', mode='two')
    for col in (0, 1, 0, 1, 0, 1, 0): tap(f'[data-i="{col}"]')
    pg.wait_for_timeout(1000); check('four lanterns: four in a row ends the game', n('i.w') == 4 and n('[data-i="3"]:not([disabled])') == 0)
    open_('fourrow', mode='cpu', age=5); tap('[data-i="3"]'); pg.wait_for_timeout(900); check('four lanterns: the computer answers', n('.frb i svg') == 2)
    # reversi, mancala, dots
    open_('reversi', mode='cpu'); check('reversi: 4 first moves', n('.go') == 4); tap('.go'); pg.wait_for_timeout(1000); check('reversi: the computer answers', n('.b8 svg') == 6)
    open_('mancala', mode='two'); tap('[data-i="2"]'); pg.wait_for_timeout(1500); check('mancala: last seed in the store goes again', n('.cup.on') == 5)
    open_('dotsboxes', mode='two'); 
    for e in q("DB.sides(4,0)"): pg.evaluate("i=>document.querySelector(`#stage .dln[data-i=\"${i}\"]`).dispatchEvent(new MouseEvent('click',{bubbles:true}))", e)
    check('dots and boxes: closing a box scores', 'Green 1' in pg.inner_text('#stage')); r = pg.locator('#stage .dln').first.bounding_box(); check('dots and boxes: line touch target is 44 px or more', min(r['width'], r['height']) >= 44, r)
    # silk road: a whole two-player game by tapping
    open_('silkroad', mode='2'); q("P().srx=1")
    pg.evaluate("()=>{window.__st=window.setTimeout;window.setTimeout=(f,ms,...a)=>window.__st(f,Math.min(ms||0,5),...a)}"); steps = 0
    while steps < 400 and not n('#ba'):
        if n('.src button'): pg.evaluate("()=>{const L=[...document.querySelectorAll('#stage .src button')];L[Math.floor(Math.random()*L.length)].click()}")
        steps += 1; pg.wait_for_timeout(15)
    check('silk road: 24 turns lead to the count', n('#ba') == 1, steps); 
    open_('silkroad', mode='1'); steps = 0
    while steps < 600 and not n('.win'):
        if n('.src button'): pg.evaluate("()=>document.querySelector('#stage .src button').click()")
        steps += 1; pg.wait_for_timeout(15)
    check('silk road: a game with the computer ends with a win or try-again box', n('.win') == 1, steps)
    pg.evaluate("()=>{window.setTimeout=window.__st}")
    # copy the lights: read the lights as they flash and repeat them
    open_('lightecho', age=5); pg.evaluate("()=>{window.__f=[];new MutationObserver(M=>M.forEach(m=>{if(m.target.classList.contains('on')&&!(m.oldValue||'').includes('on'))window.__f.push(+m.target.dataset.i)})).observe(document.querySelector('#stage'),{subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true})}")
    tap('#les')
    for _ in range(3):
        pg.wait_for_function("()=>document.querySelector('#stage [data-i]:not([disabled])')", timeout=15000); S = pg.evaluate("()=>window.__f.slice()")
        for x in S: tap(f'[data-i="{x}"]'); pg.wait_for_timeout(260)
        pg.evaluate("()=>{window.__f=[]}")
    pg.wait_for_timeout(700); check('copy the lights: three right rounds win', n('.win [data-n]') == 1)
    check('no page errors overall', not errs, errs[:5]); b.close()
print(f'{sum(RES)}/{len(RES)} passed'); sys.exit(0 if all(RES) else 1)
