#!/usr/bin/env python3
"""AFIA Kids — Quran reader + Quran control bar + Quran Settings (brief: reviews/quran/brief.txt, "Verify before release").

Usage:  python3 qa/test_quran_reader.py [path/to/index.html]   (default: /home/claude/llc/index.html)
Exit 0 when every check passes. Screenshots: qa/shots/quran-*.png

Quran text (api.alquran.cloud) is mocked; recitation audio (cdn.islamic.network) is routed to a short
silent mp3 so 'ended' fires quickly. Every play() of a Quran file is logged to count plays and detect overlap.
"""
import json, os, re, subprocess, sys, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

QA = Path(__file__).resolve().parent
SHOTS = QA / 'shots'
SRC = Path(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/llc/index.html').resolve()
BASM = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'
RES = []


def check(name, ok, detail=''):
    RES.append((name, bool(ok)))
    print(('PASS ' if ok else 'FAIL ') + name + ('' if ok else f'  — {str(detail)[:300]}'), flush=True)
    return ok


def mock_surah(n, tr):
    ays = 7 if n == 1 else 4
    ar = []
    for i in range(ays):
        t = BASM if (n == 1 and i == 0) else ('ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ' if n == 1 else 'قُلْ هُوَ ٱللَّهُ أَحَدٌ')
        if i == 0 and n not in (1, 9):
            t = '﻿' + BASM + ' ' + t
        ar.append({'number': 6000 + n * 10 + i, 'numberInSurah': i + 1, 'text': t})
    out = [{'number': n, 'ayahs': ar}]
    if tr:
        out.append({'number': n, 'ayahs': [{'number': a['number'], 'numberInSurah': a['numberInSurah'], 'text': f'[{tr}] Translation {a["numberInSurah"]}'} for a in ar]})
    return {'code': 200, 'status': 'OK', 'data': out}


INIT = r"""
window.__ql=[];window.__qmax=0;window.__qels=new Set();window.__speak=0;
try{const s=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=u=>{window.__speak++;(window.__said=window.__said||[]).push(u.text);try{s(u)}catch(e){}}}catch(e){}
const __pl=HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play=function(){const src=this.src||'';
 if(/islamic\.network/.test(src)){window.__ql.push({t:performance.now(),src,ct:this.currentTime});
  if(!window.__qels.has(this)){window.__qels.add(this);this.addEventListener('playing',()=>{let k=0;window.__qels.forEach(m=>{if(!m.paused&&!m.ended)k++});
   document.querySelectorAll('audio,video').forEach(m=>{if(!window.__qels.has(m)&&!m.paused&&!m.ended)k++});window.__qmax=Math.max(window.__qmax,k)})}}
 return __pl.apply(this,arguments)};
"""
HOOK = ';window.__QAe=function(s){return eval(s)};' + Path(__file__).with_name('screentime_ack.js').read_text()


def build_copy(tmp):
    h = SRC.read_text(encoding='utf-8')
    i = h.rfind('}</script>')
    sw = h.find("<script>window.APPV")
    if sw > 0:
        i = h.rfind('}</script>', 0, sw)
    h = h[:i] + HOOK + h[i:]
    (tmp / 'index.html').write_text(h, encoding='utf-8')
    for d in ('art', 'art-signs', 'audio', 'fonts', 'icons', 'pwa'):
        if (SRC.parent / d).exists():
            os.symlink(SRC.parent / d, tmp / d)
    if (SRC.parent / 'fonts.css').exists():
        os.symlink(SRC.parent / 'fonts.css', tmp / 'fonts.css')
    mp3 = tmp / 'silent.mp3'
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=22050:cl=mono', '-t', '0.35', '-q:a', '9', str(mp3)], check=True)
    return mp3.read_bytes()


def main():
    SHOTS.mkdir(parents=True, exist_ok=True)
    tmp = Path(tempfile.mkdtemp(prefix='qreader-'))
    audio = build_copy(tmp)
    url = (tmp / 'index.html').as_uri()
    api_log = []
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
        ctx = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block')
        ctx.add_init_script(INIT)

        def api(r):
            u = r.request.url
            api_log.append(u)
            m = re.search(r'/surah/(\d+)/editions/([^/?]+)', u)
            n = int(m.group(1)) if m else 1
            eds = m.group(2).split(',') if m else []
            r.fulfill(status=200, content_type='application/json', body=json.dumps(mock_surah(n, eds[1] if len(eds) > 1 else None)))
        ctx.route('**/api.alquran.cloud/**', api)
        ctx.route('**/cdn.islamic.network/**', lambda r: r.fulfill(status=200, content_type='audio/mpeg', body=audio))
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        q = lambda s: pg.evaluate('s=>window.__QAe(s)', s)
        W = pg.wait_for_timeout

        pg.goto(url); W(300)
        pg.evaluate("localStorage.setItem('llcTestFull','1')")
        pg.click('#demo'); W(300)
        q("S.profiles.forEach(p=>{p.cap=0;if(p.role==='child'){p.quranOK=true;p.readerOK=true}});save();unlockParent('hub')"); W(300)

        def open_from_hub():
            q("go('hub',{},false,true)"); W(250)
            pg.click('#nav [data-tab=reader]'); W(700)

        def pos():
            return pg.inner_text('#pos').strip()

        def plays():
            return pg.evaluate('window.__ql.length')

        def idle(ms=4000):  # wait until the reader has stopped (Play shown)
            for _ in range(ms // 100):
                if pg.get_attribute('#pp', 'aria-label') == 'Play':
                    return True
                W(100)
            return False

        def set_rep(v):
            for _ in range(7):
                if pg.inner_text('#qrb').strip() == str(v):
                    return
                pg.click('#qrep')

        def goto_ayah(i):  # stopped: use Previous / Next
            for _ in range(10):
                c = int(re.search(r'\d+', pos()).group())
                if c == i:
                    return
                pg.click('#qnx' if c < i else '#qpv'); W(40)

        # ---- 1. open from Parent Hub: bar replaces the main navigation
        q("P().rd={pos:{n:1,i:0}};save()")
        open_from_hub()
        ids = pg.eval_on_selector_all('#qbar > button', 'e=>e.sort((a,b)=>a.getBoundingClientRect().x-b.getBoundingClientRect().x).map(x=>x.id)')
        check('Hub → Quran: main nav hidden, Quran bar shown', not pg.is_visible('#nav') and pg.is_visible('#qbar'))
        check('Bar order: Repeat · Previous · Play · Next · Settings', ids == ['qrep', 'qpv', 'pp', 'qnx', 'qset'], ids)
        lab = pg.eval_on_selector_all('#qbar .ql', 'e=>e.map(x=>x.textContent)')
        check('Bar labels', lab == ['Repeat', 'Previous', 'Play', 'Next', 'Settings'], lab)
        head = pg.inner_text('.rq-head')
        check('Reader shows surah name + "Surah 1 · 7 verses"', 'Al-Fatihah' in head and 'Surah 1 · 7 verses' in head, head)
        check('One screen, no Read / Listen choice: Arabic text, Ayah X of Y, List / One by one', not pg.query_selector('#rmd') and not pg.query_selector('[data-md]') and pg.is_visible('#rvw') and pg.inner_text('.rd-ay .rd-main').strip() != '' and pos() == 'Ayah 1 of 7', pos())
        check('Opens as a list: every ayah shown, no big ayah card', not pg.is_visible('#rqc') and pg.locator('#ays .rd-ay:visible').count() == 7 and pg.get_attribute('[data-vw=list]', 'aria-pressed') == 'true')
        check('Previous disabled on first ayah', pg.is_disabled('#qpv'))

        # ---- 2. repeat badge cycle
        q("P().rd.rx=0;save()"); open_from_hub()
        seq = []
        for _ in range(7):
            pg.click('#qrep'); seq.append(pg.inner_text('#qrb').strip())
        check('Repeat badge from 0: 1,2,3,4,5,0,1', seq == ['1', '2', '3', '4', '5', '0', '1'], seq)

        # ---- 3. repeat 2 → exactly three plays (ayah by ayah, stays on the ayah)
        set_rep(2); goto_ayah(3)
        check('Stopped: Next only changes the ayah (no audio)', plays() == 0 and pos() == 'Ayah 3 of 7', (plays(), pos()))
        pg.evaluate('window.__ql=[]')
        pg.click('#pp'); W(300); idle(6000); W(600)
        ql = pg.evaluate('window.__ql.map(x=>x.src)')
        check('Repeat 2 = exactly 3 plays of the same ayah, then stops on it', len(ql) == 3 and len(set(ql)) == 1 and ql[0].endswith('/6012.mp3') and pos() == 'Ayah 3 of 7', (ql, pos()))
        check('Repeat ayah setting shows the same saved value', q("P().rd.rx") == 2)

        # ---- 4. Previous / Next / Stop while playing
        set_rep(5); pg.evaluate('window.__ql=[]')
        pg.click('#pp'); W(150)
        pg.click('#qnx'); W(150)
        a = pg.evaluate('window.__ql.slice(-1)[0].src'); p1 = pos(); playing1 = pg.get_attribute('#pp', 'aria-label') == 'Stop'
        pg.click('#qpv'); W(150)
        b2 = pg.evaluate('window.__ql.slice(-1)[0].src'); p2 = pos()
        check('Next while playing switches playback to the next ayah', a.endswith('/6013.mp3') and p1 == 'Ayah 4 of 7' and playing1, (a, p1))
        check('Previous while playing switches playback back', b2.endswith('/6012.mp3') and p2 == 'Ayah 3 of 7', (b2, p2))
        pg.click('#pp'); W(100)
        n0 = plays(); W(1500)
        check('Stop cancels audio and queued repeats, keeps the ayah', plays() == n0 and pg.get_attribute('#pp', 'aria-label') == 'Play' and pos() == 'Ayah 3 of 7' and q("RD_AU.paused"), (plays() - n0, pos()))
        pg.click('#pp'); W(120)
        last = pg.evaluate('window.__ql.slice(-1)[0]')
        check('Play after Stop restarts the ayah from the beginning', last['src'].endswith('/6012.mp3') and last['ct'] < 0.05, last)
        pg.click('#pp'); W(100)

        # ---- 5. rapid taps never overlap
        pg.evaluate('window.__qmax=0;window.__ql=[]')
        pg.evaluate("()=>{const c=id=>document.getElementById(id).click();c('pp');c('qnx');c('qnx');c('pp');c('pp');c('qpv');c('pp');c('pp');c('qnx');c('qnx');c('qnx')}")
        W(250)
        mx1 = pg.evaluate('window.__qmax')
        st = q("({p:!RD_AU.paused,src:RD_AU.src})"); ps = pos()
        num = int(re.search(r'\d+', ps).group())
        check('Rapid taps: never more than one recitation at once', mx1 <= 1, mx1)
        check('Rapid taps: audio follows the displayed ayah', (not st['p']) or st['src'].endswith(f'/{6010 + num - 1}.mp3'), (st, ps))
        pg.evaluate("()=>{for(let k=0;k<12;k++)document.getElementById(k%2?'qnx':'qpv').click()}"); W(200)
        pg.evaluate("()=>{for(let k=0;k<9;k++)document.getElementById('pp').click()}"); W(1200)
        check('Rapid Play/Stop + arrows: still one recitation max', pg.evaluate('window.__qmax') <= 1, pg.evaluate('window.__qmax'))
        if pg.get_attribute('#pp', 'aria-label') == 'Stop':
            pg.click('#pp')
        W(200)

        # ---- 6. first / last ayah while playing
        set_rep(0); goto_ayah(1)
        check('First ayah: Previous disabled', pg.is_disabled('#qpv') and not pg.is_disabled('#qnx'))
        goto_ayah(7)
        check('Last ayah: Next disabled', pg.is_disabled('#qnx') and not pg.is_disabled('#qpv'))
        pg.click('#pp'); W(80)
        pg.evaluate("document.getElementById('qnx').click()"); W(80)
        check('Last ayah while playing: Next does nothing', pos() == 'Ayah 7 of 7')
        idle(); goto_ayah(1); pg.click('#pp'); W(80)
        pg.evaluate("document.getElementById('qpv').click()"); W(80)
        check('First ayah while playing: Previous does nothing', pos() == 'Ayah 1 of 7')
        idle()

        # ---- 7. Settings page: change reciter / translation / mode, return to same ayah
        goto_ayah(4)
        pg.click('#qset'); W(400)
        check('Gear opens full-page Quran Settings (no main nav)', pg.is_visible('#qsp') and 'Quran Settings' in pg.inner_text('h1') and not pg.is_visible('#nav') and not pg.is_visible('#qbar'))
        rows = pg.eval_on_selector_all('#qsp .lrow b', 'e=>e.map(x=>x.textContent)')
        check('Settings rows', rows == ['Reciter', 'Show ayahs', 'Playback mode', 'Translation language', 'Show translation', 'Repeat ayah'], rows)
        recs = pg.eval_on_selector_all('#qsRec option', 'e=>e.map(x=>x.value)')
        check('Reciters are recorded audio editions only', recs and all(r in ('ar.alafasy', 'ar.husary', 'ar.mahermuaiqly') for r in recs), recs)
        check('Repeat ayah setting = badge value (0)', pg.input_value('#qsRep') == '0')
        pg.select_option('#qsRec', 'ar.husary'); pg.select_option('#qsTrl', 'ru'); pg.select_option('#qsPm', 'surah'); pg.select_option('#qsRep', '1')
        if not pg.is_checked('#qsTr'):
            pg.click('#qsp label[for=qsTr]')
        shot_set = SHOTS / 'quran-settings-390.png'; pg.screenshot(path=str(shot_set))
        saved = q("JSON.stringify(P().rd)")
        check('Settings saved immediately', all(k in saved for k in ('"rec":"ar.husary"', '"trl":"ru"', '"pm":"surah"', '"rx":1', '"trOn":true')), saved)
        pg.click('#backBtn'); W(700)
        check('Back from Settings returns to the same surah + ayah', pg.is_visible('#qbar') and pos() == 'Ayah 4 of 7' and 'Al-Fatihah' in pg.inner_text('.rq-head'), pos())
        check('The new reciter is kept', q('P().rd.rec') == 'ar.husary')
        check('Translation language applied', any('ru.kuliev' in u for u in api_log) and '[ru.kuliev]' in pg.inner_text('#rqt'), pg.inner_text('#rqt'))
        check('Badge shows the setting value', pg.inner_text('#qrb').strip() == '1')

        # ---- 8. full surah: advances, repeat applies, stops at the end
        set_rep(0); goto_ayah(6); pg.evaluate('window.__ql=[]')
        pg.click('#pp'); W(250)
        seen = set()
        for _ in range(40):
            seen.add(pos()); W(100)
            if pg.get_attribute('#pp', 'aria-label') == 'Play':
                break
        ql = pg.evaluate('window.__ql.map(x=>x.src.split("/").slice(-2).join("/"))')
        check('Full surah: auto-advances, updates display, stops at end', ql == ['ar.husary/6015.mp3', 'ar.husary/6016.mp3'] and 'Ayah 7 of 7' in seen and pg.get_attribute('#pp', 'aria-label') == 'Play', (ql, seen))
        # reciter change (in Settings) while playing: stops, keeps ayah
        goto_ayah(2); set_rep(5); pg.click('#pp'); W(150)
        pg.click('#qset'); W(300); pg.select_option('#qsRec', 'ar.alafasy'); W(100); pg.click('#backBtn'); W(600)
        n0 = plays(); W(900)
        check('Reciter change while playing stops and keeps the ayah', plays() == n0 and pos() == 'Ayah 2 of 7' and pg.get_attribute('#pp', 'aria-label') == 'Play')
        pg.click('#pp'); W(150)
        check('Next Play uses the new reciter', '/ar.alafasy/' in pg.evaluate('window.__ql.slice(-1)[0].src'))
        pg.click('#pp'); W(100)
        # mode change (in Settings) while playing: stops, keeps ayah
        pg.click('#pp'); W(100); pg.click('#qset'); W(300)
        pg.select_option('#qsPm', 'ayah'); n0 = plays(); W(600)
        check('Opening Settings / changing mode while playing stops audio', plays() == n0 and q("RD_AU.paused"))
        pg.select_option('#qsRec', 'ar.husary'); pg.select_option('#qsRep', '2')
        pg.click('#backBtn'); W(600)
        check('…and the selected ayah is kept', pos() == 'Ayah 2 of 7')

        # ---- 8a. Play repeats the same ayah; Next goes to the next one without starting audio; an old saved choice starts clean
        for v in ('one', 'list'):
            q(f"P().rd={{vw:'{v}',md:'listen',pm:'surah',rec:'ar.husary',trOn:true,trl:'ru',pos:{{n:1,i:2}}}};save();go('reader',{{n:1,i:2}},false,true)"); W(700)
            check(f'{v}: opening a surah never starts audio', q('RD_AU.paused') and pos() == 'Ayah 3 of 7', pos())
            pg.evaluate('window.__ql=[]')
            for _ in range(3):
                pg.click('#pp'); W(120); idle(); W(150)
            ql = pg.evaluate('window.__ql.map(x=>x.src.split("/").pop())')
            check(f'{v}: Play, three times, repeats the same ayah and stays on it', ql == ['6012.mp3'] * 3 and pos() == 'Ayah 3 of 7', (ql, pos()))
            pg.click('#qnx'); W(400)
            check(f'{v}: Next goes to the next ayah, silent until Play', pos() == 'Ayah 4 of 7' and plays() == 3 and q('RD_AU.paused'), (pos(), plays()))
        q("P().rd.pos={n:1,i:1};save();go('reader',{n:1,i:1},false,true)"); W(600)

        # ---- 8b. List / One by one
        in_view = lambda sel: pg.evaluate("s=>{const e=document.querySelector(s);if(!e)return false;const r=e.getBoundingClientRect(),b=document.getElementById('qbar').getBoundingClientRect();return r.height>0&&r.top>=60&&r.bottom<=b.top}", sel)
        one = lambda: pg.is_visible('#rqc') and not pg.is_visible('#ays') and pg.locator('.rd-ay:visible').count() == 0
        lst = lambda: not pg.is_visible('#rqc') and pg.is_visible('.rd-ay')
        pg.click('[data-vw=one]'); W(150)
        check('One by one: only the card, same ayah, no list', one() and pos() == 'Ayah 2 of 7' and pg.inner_text('#rqt').strip().endswith('Translation 2'), (pos(), pg.inner_text('#rqt')))
        pg.click('#qnx'); W(80); a3 = pg.inner_text('#rqt').strip(); pg.click('#qpv'); W(80)
        check('One by one: Next / Previous change the card', a3.endswith('Translation 3') and pg.inner_text('#rqt').strip().endswith('Translation 2'), a3)
        set_rep(5); n0 = plays(); pg.click('#rqc'); W(300)
        check('One by one: a tap on the card plays that ayah', plays() == n0 + 1 and pg.get_attribute('#pp', 'aria-label') == 'Stop', plays() - n0)
        pg.click('[data-vw=list]'); W(700)
        check('Switch to List while playing: audio carries on, the playing ayah is marked and on screen', pg.get_attribute('#pp', 'aria-label') == 'Stop' and pos() == 'Ayah 2 of 7' and lst() and pg.get_attribute('.rd-ay.cur', 'data-i') == '1' and in_view('.rd-ay.cur'))
        pg.click('[data-vw=one]'); W(300)
        check('Switch to One by one while playing: audio carries on', pg.get_attribute('#pp', 'aria-label') == 'Stop' and pos() == 'Ayah 2 of 7' and one())
        pg.click('#pp'); W(100)
        # the whole surah in each view: the ayah playing is always the one on screen
        for v in ('one', 'list'):
            q(f"P().rd.pm='surah';P().rd.rx=0;P().rd.vw='{v}';P().rd.pos={{n:1,i:0}};save();go('reader',{{n:1,i:0}},false,true)"); W(600)
            pg.click('#pp'); ok = True; got = set()
            for _ in range(60):
                st = pg.evaluate("()=>({p:document.querySelector('#pos').textContent,t:document.querySelector('#rqt').textContent,c:(document.querySelector('.rd-ay.cur')||{dataset:{}}).dataset.i,s:document.querySelector('#pp').getAttribute('aria-label')})")
                k = int(re.search(r'\d+', st['p']).group()); got.add(k)
                ok = ok and st['t'].endswith(f'Translation {k}') and st['c'] == str(k - 1)
                if st['s'] == 'Play': break
                W(100)
            W(700)
            check(f'{v}: full surah moves ayah by ayah, ends on 7 and it is on screen', ok and got >= {1, 7} and in_view('#rqa' if v == 'one' else '.rd-ay.cur'), (ok, got))
        # basmala apart from ayah 1; memorize mode covers the card until it is tapped
        q("P().rd.vw='one';save();go('reader',{n:112,i:0},false,true)"); W(700)
        check('One by one: the basmala stands apart from ayah 1', pg.is_visible('#rqb') and pg.inner_text('#rqb').startswith('بِسْمِ') and not pg.inner_text('#rqa').startswith('بِسْمِ'))
        pg.click('#qnx'); W(80); check('One by one: no basmala on ayah 2', not pg.is_visible('#rqb'))
        q("P().rd.mem=true;save();go('reader',{n:112,i:1},false,true)"); W(700); n0 = plays()
        hid = pg.evaluate("document.querySelector('#rqa').classList.contains('hide')"); pg.click('#rqc'); W(100)
        shown = not pg.evaluate("document.querySelector('#rqa').classList.contains('hide')")
        pg.click('#qnx'); W(80)
        check('Memorize mode: card covered, first tap uncovers without playing, next ayah covered again', hid and shown and plays() == n0 and pg.evaluate("document.querySelector('#rqa').classList.contains('hide')"), (hid, shown, plays() - n0))
        q("P().rd.mem=false;save()")
        # a surah that can't load shows its message and Retry in this view too
        ctx.route('**/surah/36/**', lambda r: r.abort())
        q("go('reader',{n:36,i:0},false,true)"); W(700)
        check('One by one: load error and Retry are visible', pg.is_visible('#rtry') and not pg.is_visible('#rqc'))
        # Quran Settings has the same choice
        q("go('reader',{n:1,i:1},false,true)"); W(600); pg.click('#qset'); W(300)
        v0 = pg.input_value('#qsVw'); pg.select_option('#qsVw', 'list'); pg.click('#backBtn'); W(600)
        check('Quran Settings: Show ayahs sets the view', v0 == 'one' and lst())
        pg.click('[data-vw=one]'); W(100)
        q("P().rd.pm='ayah';P().rd.rx=2;P().rd.pos={n:1,i:1};save();go('hub',{},false,true)"); W(300)
        pg.click('#nav [data-tab=reader]'); W(700)

        # ---- 9. back to Parent Hub restores the nav
        pg.click('#backBtn'); W(400)
        check('Back from reader → Parent Hub with its normal nav', q("CUR.v") == 'hub' and pg.is_visible('#nav') and pg.is_visible('#navP') and not pg.query_selector('#qbar'))

        # ---- 10. persistence after reload + per-profile independence
        pg.reload(); W(500)
        q("unlockParent('hub')"); W(300)
        pg.click('#nav [data-tab=reader]'); W(700)
        check('Reopen: resumes same surah + ayah', pos() == 'Ayah 2 of 7' and 'Al-Fatihah' in pg.inner_text('.rq-head'), pos())
        check('Reopen: reciter / repeat / translation persist', q('P().rd.rec') == 'ar.husary' and pg.inner_text('#qrb').strip() == '2' and '[ru.kuliev]' in pg.inner_text('#rqt'))
        check('Reopen: One by one is remembered', one() and pg.get_attribute('[data-vw=one]', 'aria-pressed') == 'true')
        kid = q("S.profiles.find(p=>p.role==='child').id")
        q(f"lockParent();SES.pid='{kid}';SES.parent=false;P().rd={{}};save();go('reader',{{n:1}},false,true)"); W(700)
        kid_rec, kid_rep = q('P().rd.rec'), pg.inner_text('#qrb').strip()
        check('Other profile has its own settings', kid_rec == 'ar.alafasy' and kid_rep == '0', (kid_rec, kid_rep))
        pg.click('#qset'); W(300); pg.select_option('#qsRec', 'ar.mahermuaiqly'); pg.click('#backBtn'); W(600)
        pg.click('#qrep'); goto_ayah(3)
        par = q("JSON.stringify(S.profiles.find(p=>p.role==='parent').rd)")
        check("Changing one profile doesn't touch another", '"rec":"ar.husary"' in par and '"rx":2' in par and '"i":1' in par, par)
        check('Each profile has its own view: the child still sees the list', lst())
        pg.click('[data-vw=one]'); W(100)
        ks = q("S.profiles.filter(p=>p.role==='child').map(p=>(p.rd||{}).vw||'list')")
        check('A child can switch, for that child only', one() and ks[0] == 'one' and 'one' not in ks[1:], ks)
        q("unlockParent('hub')"); W(200); q(f"SES.ui.pk='{kid}';go('p-profiles',{{}},false,true)"); W(400)
        if not pg.query_selector('#rvwk'):
            pg.click('[data-tb=ap]'); W(300)
        pv = pg.input_value('#rvwk'); pg.select_option('#rvwk', 'list'); W(200)
        check("Parents can set a child's view", pv == 'one' and q(f"S.profiles.find(p=>p.id==='{kid}').rd.vw") == 'list', pv)
        q(f"lockParent();SES.pid='{kid}';SES.parent=false;go('reader',{{n:1,i:2}},false,true)"); W(700)
        check("The parent's choice is what the child opens", lst())
        check('Kid bar replaces the kids nav too', not pg.is_visible('#nav') and pg.is_visible('#qbar'))

        # ---- 11. kid Quran features + approvals still work
        q("const k=P();k.quran={};[1,112].forEach(n=>k.quran[n]={st:'learning',done:0,step:0,due:null});k.qSet=true;save();go('reader',{},false,true)"); W(400)
        rows = pg.eval_on_selector_all('#rl .qrow', 'e=>e.map(x=>+x.dataset.n)')
        check('Kid surah list = parent-approved surahs', rows == [1, 112], rows)
        q("go('reader',{n:2},false,true)"); W(300)
        check('Non-approved surah still blocked for the kid', pg.query_selector('#rbk') is not None)
        check('No speech synthesis used for Quran recitation', not [t for t in pg.evaluate('window.__said||[]') if re.search('[\u0600-\u06FF]', t or '')], pg.evaluate('window.__said||[]'))

        # ---- 12. small phone + tablet
        q("SES.pid=S.profiles.find(p=>p.role==='parent').id;unlockParent('hub')"); W(300)
        for (w, h) in ((360, 640), (1024, 1366)):
            pg.set_viewport_size({'width': w, 'height': h}); W(200)
            pg.click('#nav [data-tab=reader]'); W(700)
            m = pg.evaluate("""()=>{const bar=document.getElementById('qbar').getBoundingClientRect();
              const bs=[...document.querySelectorAll('#qbar > button')].map(b=>{const r=b.getBoundingClientRect();const c=b.id==='pp'?b.querySelector('.mc').getBoundingClientRect():r;
                const hit=document.elementFromPoint(r.x+r.width/2,Math.max(r.y,bar.y)+ (Math.min(r.bottom,bar.bottom)-Math.max(r.y,bar.y))/2);
                return {id:b.id,w:Math.round(r.width),h:Math.round(r.height),cw:Math.round(c.width),ok:!!hit&&b.contains(hit),in:r.left>=0&&r.right<=innerWidth}});
              return {bs,gap:Math.round(innerHeight-bar.bottom),barTop:bar.top}}""")
            okb = all(x['w'] >= 48 and x['h'] >= 48 and x['ok'] and x['in'] for x in m['bs']) and [x for x in m['bs'] if x['id'] == 'pp'][0]['cw'] >= 64
            check(f'{w}×{h}: five buttons ≥48px, centre ≥64px, all tappable', okb, m['bs'])
            check(f'{w}×{h}: bar clears the bottom edge / home indicator', m['gap'] >= 10, m['gap'])
            for v in ('one', 'list'):
                pg.click(f'[data-vw={v}]'); W(150)
                bx = pg.eval_on_selector_all('#rvw button', 'e=>e.map(x=>{const r=x.getBoundingClientRect();return [Math.round(r.height),r.left>=0&&r.right<=innerWidth]})')
                check(f'{w}×{h} {v}: view buttons ≥44px and on screen, no sideways scroll', all(a >= 44 and c for a, c in bx) and pg.evaluate('document.documentElement.scrollWidth-innerWidth') <= 1, bx)
            pg.click('[data-vw=one]'); W(100)
            pg.evaluate('scrollTo(0,0)'); W(100)
            top = pg.evaluate("(()=>{const a=document.querySelector('#rqa').getBoundingClientRect(),b=document.getElementById('qbar').getBoundingClientRect();return [Math.round(a.top),Math.round(a.bottom),Math.round(b.top)]})()")
            check(f'{w}×{h}: the verse shows without scrolling', top[1] <= top[2], top)
            pg.click('#pp'); W(100)
            pg.evaluate('scrollTo(0,document.body.scrollHeight)'); W(250)
            pr = pg.evaluate("(()=>{const r=document.querySelector('.rq-at').getBoundingClientRect(),b=document.getElementById('qbar').getBoundingClientRect();return {pb:Math.round(r.bottom),bt:Math.round(b.top)}})()")
            check(f'{w}×{h}: Ayah X of Y + progress stay visible above the bar', pr['pb'] <= pr['bt'], pr)
            pg.evaluate('scrollTo(0,0)'); W(150)
            pg.screenshot(path=str(SHOTS / f'quran-reader-{w}x{h}.png'))
            pg.click('[data-vw=list]'); W(150)
            pg.evaluate('scrollTo(0,document.body.scrollHeight)'); W(250)
            pr = pg.evaluate("(()=>{const r=document.getElementById('rend').getBoundingClientRect(),b=document.getElementById('qbar').getBoundingClientRect();return {eb:Math.round(r.bottom),bt:Math.round(b.top)}})()")
            check(f'{w}×{h}: last line of the reader clears the bar', pr['eb'] <= pr['bt'], pr)
            pg.click('#qset'); W(400)
            pg.screenshot(path=str(SHOTS / f'quran-settings-{w}x{h}.png'))
            pg.click('#backBtn'); W(400)
            if pg.get_attribute('#pp', 'aria-label') == 'Stop':
                pg.click('#pp')
            q("go('hub',{},false,true)"); W(200)

        check('No JS errors', not errs, errs[:3])
        b.close()
    bad = [n for n, ok in RES if not ok]
    print(f'\n{len(RES) - len(bad)}/{len(RES)} passed' + (f' — FAILED: {bad}' if bad else ''))
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
