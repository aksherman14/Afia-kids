#!/usr/bin/env python3
"""Pictures of a surah in both views (List, One by one) on phone and iPad sizes, with a long ayah too."""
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
EN = 'And you do not will except that Allah wills - Lord of the worlds.'
def mock(n):
    ar = [{'number': 5800 + i, 'numberInSurah': i + 1, 'text': (T.BASM + ' ' if i == 0 else '') + (AR + ' ') * (12 if i == 10 else 1)} for i in range(29)]
    return {'code': 200, 'status': 'OK', 'data': [{'number': n, 'ayahs': ar}, {'number': n, 'ayahs': [{**a, 'text': (EN + ' ') * (12 if i == 10 else 1)} for i, a in enumerate(ar)]}]}
with T.sync_playwright() as p:
    b = p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    for tag, w, h in (('phone', 440, 956), ('small', 360, 640), ('ipad', 820, 1180), ('ipad-wide', 1180, 820)):
        ctx = b.new_context(viewport={'width': w, 'height': h}, service_workers='block')
        ctx.route('**/api.alquran.cloud/**', lambda r: r.fulfill(status=200, content_type='application/json', body=json.dumps(mock(81))))
        ctx.route('**/cdn.islamic.network/**', lambda r: r.fulfill(status=200, content_type='audio/mpeg', body=audio))
        pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        q = lambda s: pg.evaluate('s=>window.__QAe(s)', s)
        pg.goto(url); pg.wait_for_timeout(300); pg.evaluate("localStorage.setItem('llcTestFull','1')"); pg.click('#demo'); pg.wait_for_timeout(300)
        q("S.profiles.forEach(p=>{p.cap=0;if(p.role==='child'){p.quranOK=true;p.readerOK=true}});save();unlockParent('hub')"); pg.wait_for_timeout(300)
        def openv(v, i, lang='en'):
            q(f"P().lang='{lang}';P().rd={{vw:'{v}'}};save();go('reader',{{n:81,i:{i}}},false,true)"); pg.wait_for_timeout(900)
        for v in ('list', 'one'):
            for i in (0, 28):
                openv(v, i); pg.screenshot(path=str(OUT / f'{v}-{i+1}-{tag}.png'))
                check(f'{tag} {v} ayah {i+1}: right view', pg.is_visible('#rqc') == (v == 'one') and pg.is_visible('#ays') == (v == 'list'))
            pg.evaluate('scrollTo(0,0)'); pg.wait_for_timeout(200)
            if v == 'list': pg.screenshot(path=str(OUT / f'{v}-top-{tag}.png'))
            # Next from ayah 10 to the long ayah 11 and on to 12: the start of the ayah must be on screen
            openv(v, 9)
            for k in (11, 12):
                pg.click('#qnx'); pg.wait_for_timeout(250)
                t = pg.evaluate("s=>{const r=document.querySelector(s).getBoundingClientRect(),b=document.getElementById('qbar').getBoundingClientRect();return [r.top,r.bottom,b.top]}", '#rqa' if v == 'one' else '.rd-ay.cur')
                check(f'{tag} {v}: ayah {k} on screen after Next', t[0] < t[2] - 40 and t[1] > 120 and (t[1] <= t[2] or k == 11), t)
                if k == 11: pg.screenshot(path=str(OUT / f'{v}-long-{tag}.png'))
        for lang in ('uz', 'ru', 'ar'):
            openv('one', 27, lang); check(f'{tag} {lang}: no sideways scroll', pg.evaluate('document.documentElement.scrollWidth-innerWidth') <= 1)
            if tag in ('small', 'ipad'): pg.screenshot(path=str(OUT / f'one-{lang}-{tag}.png'))
        q("P().lang='en';save()")
        q("const k=S.profiles.find(p=>p.role==='child');SES.ui.pk=k.id;go('p-profiles',{},false,true)"); pg.wait_for_timeout(500)
        if pg.query_selector('#rvwk'): pg.locator('#rvwk').scroll_into_view_if_needed()
        pg.wait_for_timeout(200); pg.screenshot(path=str(OUT / f'parents-{tag}.png')); check(f'{tag}: parents page has the choice', pg.query_selector('#rvwk') is not None)
        check(f'{tag}: no script errors', not errs, errs); ctx.close()
sys.exit(1 if bad else 0)
