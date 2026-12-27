#!/usr/bin/env python3
"""Pictures of the Quran reader (Read and Listen) on phone and iPad sizes, with real ayah lengths from At-Takwir 81:25-29."""
import sys, json, re
sys.argv = [sys.argv[0], 'index.html', *sys.argv[1:]]
sys.path.insert(0, 'qa')
import test_quran_reader as T
from pathlib import Path
import tempfile
OUT = Path(sys.argv[2]); OUT.mkdir(parents=True, exist_ok=True)
bad = 0
def check(n, ok, d=''):
    global bad; bad += not ok; print(('PASS ' if ok else 'FAIL ') + n + ('' if ok else f' - {d}'), flush=True)
tmp = Path(tempfile.mkdtemp()); audio = T.build_copy(tmp); url = (tmp / 'index.html').as_uri()
AR = 'وَمَا تَشَآءُونَ إِلَّآ أَن يَشَآءَ ٱللَّهُ رَبُّ ٱلْعَٰلَمِينَ'
def mock(n, tr):
    ar = [{'number': 5800 + i, 'numberInSurah': i + 1, 'text': (T.BASM + ' ' if i == 0 else '') + AR} for i in range(29)]
    return {'code': 200, 'status': 'OK', 'data': [{'number': n, 'ayahs': ar}, {'number': n, 'ayahs': [{**a, 'text': 'And you do not will except that Allah wills - Lord of the worlds.'} for a in ar]}]}
with T.sync_playwright() as p:
    b = p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    for tag, w, h in (('phone', 440, 956), ('small', 360, 640), ('ipad', 820, 1180), ('ipad-wide', 1180, 820)):
        ctx = b.new_context(viewport={'width': w, 'height': h}, service_workers='block')
        ctx.route('**/api.alquran.cloud/**', lambda r: r.fulfill(status=200, content_type='application/json', body=json.dumps(mock(81, 1))))
        ctx.route('**/cdn.islamic.network/**', lambda r: r.fulfill(status=200, content_type='audio/mpeg', body=audio))
        pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        q = lambda s: pg.evaluate('s=>window.__QAe(s)', s)
        pg.goto(url); pg.wait_for_timeout(300); pg.evaluate("localStorage.setItem('llcTestFull','1')"); pg.click('#demo'); pg.wait_for_timeout(300)
        q("S.profiles.forEach(p=>{p.cap=0;if(p.role==='child'){p.quranOK=true;p.readerOK=true}});save();unlockParent('hub')"); pg.wait_for_timeout(300)
        for i in (0, 28):
            q(f"P().rd={{}};save();go('reader',{{n:81,i:{i},md:'read'}},false,true)"); pg.wait_for_timeout(900)
            pg.screenshot(path=str(OUT / f'read-{i+1}-{tag}.png'))
            check(f'{tag} ayah {i+1} Read: card gone, list shown', not pg.is_visible('#rqc') and pg.locator('.rd-ay').count() == 29)
            check(f'{tag} ayah {i+1} Read: selected ayah on screen', pg.evaluate("(()=>{const r=document.querySelector('.rd-ay.cur').getBoundingClientRect();return r.top<innerHeight&&r.bottom>0})()"))
            g = pg.evaluate("(()=>{const a=document.querySelector('.rq .dd').getBoundingClientRect(),b=document.querySelector('.rq-at').getBoundingClientRect();return b.top-a.bottom})()")
            check(f'{tag} ayah {i+1} Read: no gap left', 0 <= g <= 30, g)
        pg.evaluate('scrollTo(0,0)'); pg.wait_for_timeout(200); pg.screenshot(path=str(OUT / f'read-top-{tag}.png'))
        # what it looked like before, for comparison
        pg.add_style_tag(content='.rq .rq-card{display:block!important}'); pg.screenshot(path=str(OUT / f'before-{tag}.png'))
        q("go('reader',{n:81,i:28,md:'listen'},false,true)"); pg.wait_for_timeout(900); pg.screenshot(path=str(OUT / f'listen-{tag}.png'))
        check(f'{tag} Listen: card shown', pg.is_visible('#rqc') and pg.inner_text('#rqa').strip() != '')
        check(f'{tag}: no sideways scroll', pg.evaluate('document.documentElement.scrollWidth-innerWidth') <= 1)
        check(f'{tag}: no script errors', not errs, errs); ctx.close()
sys.exit(1 if bad else 0)
