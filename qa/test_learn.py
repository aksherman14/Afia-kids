#!/usr/bin/env python3
"""Learn-first cards, first-play how-to, and gradual word difficulty (3 → 4 → 5 … letters)."""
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
    RES.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + ('' if ok else ' — ' + str(d)[:300]), flush=True)
with sync_playwright() as pw:
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block')
    c.route(re.compile(r'^http://127\.0\.0\.1:\d+/(index\.html)?(\?.*)?(#.*)?$'), lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=HTML))
    pg = c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(f'http://127.0.0.1:{port}/?testfamily=1'); pg.wait_for_timeout(1500)
    q = lambda s: pg.evaluate('s=>window.__QAe(s)', s)
    kid = q("S.profiles.find(p=>p.role==='child'&&p.age===9).id")
    q(f"lockParent();SES.pid='{kid}';SES.parent=false;byId('{kid}').apInit=false;byId('{kid}').lang='en';byId('{kid}').learn={{}};byId('{kid}').howto={{}};save()")
    go = lambda a: (q(f"Object.keys(RUNS).forEach(k=>delete RUNS[k]);go('act',{{id:'{a}'}},false,true)"), pg.wait_for_timeout(800))
    # ---- quiz: teaching cards first, then the same facts are tested ----
    q("P().age=6;save()");go('quizscience')
    check('quiz opens on Learn first cards', bool(pg.query_selector('.lrn .lcard')))
    n = q("document.querySelectorAll('.lrn .ldots i').length")
    check('at most 6 cards', 1 <= n <= 6, n)
    learned = q("Object.keys(P().learn).length")
    for _ in range(8):
        if not pg.query_selector('.lrn #lrnx'): break
        pg.click('.lrn #lrnx'); pg.wait_for_timeout(200)
    check('"I’m ready" starts the quiz', bool(pg.query_selector('#stage .qopts .opt')))
    go('quizscience')
    check('the same quiz again: no cards for facts already learned', not pg.query_selector('.lrn .lcard') or q("document.querySelectorAll('.lrn .ldots i').length") <= n, learned)
    go('quizscience')
    check('no "skip" button for children under 8', not pg.query_selector('.lrn #lsk'))
    # ---- comprehension and detective activities never preview their answers ----
    for a in ['quizreading','readpractice','historydetective','speedladder','loanword','storycheck']:
        if not q(f"!!ACT['{a}']"): continue
        go(a); pg.wait_for_timeout(300)
        check(f'{a}: no answer preview cards', not pg.query_selector('.lrn .lcard'))
    # skipping marks only the cards actually shown
    q("P().learn={};save()"); go('quizscience')
    if pg.query_selector('.lrn #lsk'):
        pg.click('.lrn #lsk'); pg.wait_for_timeout(200)
        check('skip on card 1 marks only that card learned', q("Object.keys(P().learn).length") == 1, q("Object.keys(P().learn).length"))
    q("P().age=9;save()"); go('quizscience')
    check('science quiz for 7+: guess first, no answer cards', not pg.query_selector('.lrn .lcard'))
    # previewed items: no star for answering what was just shown; they go to Daily Review
    q("P().age=6;P().learn={};P().review=[];save()"); go('quizscience')
    for _ in range(8):
        if not pg.query_selector('.lrn #lrnx'): break
        pg.click('.lrn #lrnx'); pg.wait_for_timeout(150)
    s0 = q("P().stars||0")
    for _ in range(8):
        if not pg.query_selector('#stage .qopts .opt'): break
        r = q("(()=>{const st=RUNS[Object.keys(RUNS).find(k=>k.includes('quizscience'))]||Object.values(RUNS).pop();const it=st.items[st.i];return it.r})()")
        pg.click(f'#stage .qopts .opt[data-i="{r}"]'); pg.wait_for_timeout(120); pg.click('#qsub'); pg.wait_for_timeout(150)
        if pg.query_selector('#nx'): pg.click('#nx'); pg.wait_for_timeout(150)
    check('previewed answers go to Daily Review', q("(P().review||[]).length") >= 1, q("(P().review||[]).length"))
    q("P().age=9;save()")
    # ---- math: one worked example per level ----
    go('mathpractice')
    check('math starts with a worked example', 'worked example' in pg.inner_text('#stage').lower() and 'Answer:' in pg.inner_text('#stage'))
    pg.click('.lrn #lrnx'); pg.wait_for_timeout(300)
    check('then the child tries a question', bool(pg.query_selector('#stage #qsub')))
    go('mathpractice')
    check('no second example on the same level', not pg.query_selector('.lrn'))
    q("P().prog.mathpractice={lvl:5,n:0};save()"); go('mathpractice')
    check('a new example when the level goes up', bool(pg.query_selector('.lrn')))
    # ---- games: how it works, first time only ----
    go('memory')
    check('first play of a game shows How to play', bool(pg.query_selector('.howto')) and 'How to play' in pg.inner_text('.howto'))
    pg.click('.howto [data-go]'); pg.wait_for_timeout(200)
    go('memory')
    check('second play: no How to play', not pg.query_selector('.howto'))
    pg.click('#hhow'); pg.wait_for_timeout(200)
    check('"?" opens How to play again', bool(pg.query_selector('.howto')))
    for g in ['sudoku','umar','hanoi']:
        q(f"delete P().howto['{g}'];save()"); go(g); pg.wait_for_timeout(900)
        ok = q("(()=>{const b=document.querySelector('.howto [data-go]');if(!b)return false;const r=b.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight})()")
        check(f'{g}: How to play stays on screen with its button visible', ok)
        if pg.query_selector('.howto [data-go]'): pg.click('.howto [data-go]')
    q("delete P().howto.snake;save()"); go('snake'); pg.wait_for_timeout(600)
    t = pg.inner_text('.howto') if pg.query_selector('.howto') else ''
    check('How to play uses the game’s own instructions, not its description', t and q("GAME_HOW.snake.en.slice(0,25)") in t, t[:200])
    check('every game has How to play text in 4 languages', q("Object.entries(ACT).filter(([id,a])=>a.kind==='game'&&a.subj!=='Quran'&&!a.noHow).every(([id])=>GAME_HOW[id]&&['en','uz','ru','ar'].every(l=>GAME_HOW[id][l]))"))
    if pg.query_selector('.howto [data-go]'): pg.click('.howto [data-go]')
    go('careers')
    check('careers explorer has no game how-to', not pg.query_selector('.howto'))
    # ---- gradual word length ----
    lens = q("[1,6,11,16,21,26,30].map(lv=>{const a=lenGate(VOCAB.filter(v=>!/\\s/.test(v.en)),{lvl:lv},v=>v.en);return Math.max(...a.map(v=>wlen(v.en,'en')))})")
    check('word length rises with level (3 → 4 → 5 …)', lens == sorted(lens) and lens[0] == 3 and lens[-1] >= 8, lens)
    ib = q("[1,20,40,60,80,99].map(L=>wlen(levelWord(L,'en').word,'en'))")
    check('Ibrahim’s Journey: words grow with the level', ib == sorted(ib) and ib[0] <= 3 and ib[-1] >= 8, ib)
    ib15 = q("[...Array(20)].map((_,i)=>levelWord(i+1,'en').word).filter(w=>w.length>4)")
    check('Ibrahim’s Journey: no long word in the first 20 levels', not ib15, ib15)
    ib99 = q("[...Array(10)].map((_,i)=>levelWord(90+i,'en').word).filter(w=>w.length<7)")
    check('Ibrahim’s Journey: no short word like "book" near level 90+', not ib99, ib99)
    uz = q("[1,99].map(L=>wlen(levelWord(L,'uz').word,'uz'))")
    check('Uzbek digraphs count once (sh, ch, oʻ, gʻ)', q("wlen('qush','uz')") == 3 and uz[0] < uz[1], uz)
    check('Arabic vowel marks are not counted', q("wlen('كِتَاب','ar')") == 4)
    # all 99 levels place every letter of the word
    miss = q("[...Array(99).keys()].map(i=>{const L=i+1,w=levelWord(L,'en'),lv=genLevel(L,w.toks);return lv.ents.letters.length<w.toks.length?L:null}).filter(Boolean)")
    check('every level has room for every letter', not miss, miss)
    check('no page errors', not errs, errs[:3])
    b.close()
print(f'{sum(RES)}/{len(RES)} passed')
