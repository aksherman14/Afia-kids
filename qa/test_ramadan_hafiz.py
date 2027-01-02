#!/usr/bin/env python3
"""Ramadan page (src/ramadan.js) and hafiz path (src/hafiz.js): dates, approvals, privacy from children, data, print, and no change for other languages."""
import json, math, re, threading, http.server, socketserver, functools, datetime as dt
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[1]
h = (ROOT / 'index.html').read_text(); sw = h.find("<script>window.APPV"); i = h.rfind('}</script>', 0, sw)
HTML = h[:i] + ';window.__QAe=function(s){return eval(s)};' + Path(__file__).with_name('screentime_ack.js').read_text() + h[i:]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
class T(socketserver.ThreadingTCPServer):
    daemon_threads = True
srv = T(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT))); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
RES = []
def check(n, ok, d=''):
    RES.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + ('' if ok else ' — ' + str(d)[:400]), flush=True)
at = lambda s: dt.datetime.fromisoformat(s + 'T17:00:00+00:00')
with sync_playwright() as pw:
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', timezone_id='America/New_York')
    c.route(re.compile(r'^http://127\.0\.0\.1:\d+/(index\.html)?(\?.*)?(#.*)?$'), lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=HTML))
    c.set_default_timeout(6000); pg = c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'Failed to load' not in m.text and 'ERR_' not in m.text else None)
    pg.clock.set_system_time(at('2027-01-10'))
    pg.goto(f'http://127.0.0.1:{port}/?testfamily=1'); pg.wait_for_timeout(1200)
    q = lambda s: pg.evaluate('s=>window.__QAe(s)', s)
    day = lambda s: (pg.clock.set_system_time(at(s)), pg.wait_for_timeout(50))
    K = {a: q(f"S.profiles.find(p=>p.role==='child'&&p.age==={a}).id") for a in (4, 6, 9, 14)}
    q("S.profiles.forEach(p=>{p.tz='America/New_York'});save()")
    def kid(a, v='play', prm='{}'): q(f"lockParent();SES.pid='{K[a]}';SES.parent=false;go('{v}',{prm},false,true);0"); pg.wait_for_timeout(200)
    def par(v='hub', prm='{}'): q(f"unlockParent('hub');SES.ui.pk='{K[9]}';go('{v}',{prm},false,true);0"); pg.wait_for_timeout(200)
    txt = lambda s='#app': pg.inner_text(s)
    has = lambda s: pg.query_selector(s) is not None

    # ---- off until a parent turns it on, in every language ----
    for l in ('en', 'uz', 'ru', 'ar'):
        q(f"byId('{K[9]}').lang='{l}';save()"); kid(9)
        check(f'{l}: nothing about Ramadan before a parent turns it on', not has('#ramgo') and 'Ramadan is coming' not in txt())
        kid(9, 'quran'); check(f"{l}: hafiz invitation {'shown' if l == 'en' else 'not shown'}", has('#hzgo') == (l == 'en'))
    q(f"byId('{K[9]}').lang='en';save()")
    kid(9, 'ramadan'); check('typed in by a child while off: says ask a parent', 'Ask a parent' in txt() and not has('.rdd'))
    kid(4, 'quran'); check('under 5 gets no hafiz invitation', not has('#hzgo'))

    # ---- the parent's page and the dates ----
    check('Ramadan 2027 is calculated as February 8', q("ramAuto('2027-01-10')") == '2027-02-08', q("ramAuto('2027-01-10')"))
    check('next Ramadans follow', [q(f"ramAuto('{d}')") for d in ('2027-06-01', '2028-06-01')] == ['2028-01-28', '2029-01-16'], [q(f"ramAuto('{d}')") for d in ('2027-06-01', '2028-06-01')])
    par(); check('Hub offers the Ramadan page within 60 days', has('#hram')); pg.click('#hram'); pg.wait_for_timeout(200)
    pg.click(f'[data-pk="{K[9]}"]') if q("SES.ui.pk") != K[9] else None
    check('date box starts on February 8', pg.input_value('#rst') == '2027-02-08')
    check('Quran deeds only when Quran is on; fasting starts off under 12', q(f"ramFast(byId('{K[9]}'))") == 'off' and q(f"ramFast(byId('{K[14]}'))") == 'full')
    pg.check('#ron'); check('turning it on is saved', q(f"JSON.parse(localStorage.getItem(KEY)).profiles.find(p=>p.id==='{K[9]}').ram.on") is True)
    pg.click('#rpvw'); pg.wait_for_timeout(200)
    check('preview shows a day in the middle and says nothing is saved', 'Nothing you tap here is saved' in txt() and 'day 6' in txt())
    before = q("JSON.stringify(S.profiles)"); pg.click('.rdd:not(.on)'); pg.wait_for_timeout(150); check('tapping in the preview saves nothing', q("JSON.stringify(S.profiles)") == before)
    kid(9); check('child sees the countdown', 'Ramadan is coming' in txt() and '29 days' in txt(), txt()[:200]); pg.click('#ramgo'); pg.wait_for_timeout(150)
    check('before it starts there is nothing to tick', not has('.rdd') and pg.locator('.rgd').count() == 30)
    kid(6); check('a sibling who was not turned on sees nothing', not has('#ramgo'))

    # ---- during Ramadan ----
    day('2027-02-13'); kid(9); check('Play shows today’s day', 'Ramadan, day 6' in txt()); pg.click('#ramgo'); pg.wait_for_timeout(150)
    stars = q(f"byId('{K[9]}').stars")
    pg.click('[data-rd=pray]'); pg.wait_for_timeout(150); check('one deed lights the moon', has('.rhero .rmoon.lit') and 'shining' in txt('#rmsg'))
    pg.click('[data-rd=quran]'); pg.click('[data-pg="1"]'); pg.click('[data-pg="1"]'); check('pages are counted', pg.inner_text('#rpgn') == '2' and '2 pages of Quran' in txt())
    check('good deeds give no app stars', q(f"byId('{K[9]}').stars") == stars)
    pg.fill('#rth', '<img src=x onerror=alert(1)> my family'); pg.press('#rth', 'Tab'); pg.wait_for_timeout(100)
    pg.click('[data-dy="3"]'); pg.wait_for_timeout(100); check('an earlier day can be filled in', 'day 3' in txt('.rhero') and has('.rdd')); pg.click('[data-rd=kind]')
    pg.click('[data-dy="20"]'); pg.wait_for_timeout(100); check('a future day cannot be opened', 'day 3' in txt('.rhero'))
    check('days are stored by date', sorted(q(f"Object.keys(byId('{K[9]}').ram.log)")) == ['2027-02-10', '2027-02-13'])
    pg.reload(); pg.wait_for_timeout(1000); kid(9, 'ramadan'); check('ticks survive a reload', pg.locator('.rgd .rmoon.lit').count() == 2)
    check('un-ticking everything leaves no empty record', (pg.click('[data-dy="3"]'), pg.wait_for_timeout(80), pg.click('[data-rd=kind]'), pg.wait_for_timeout(80), q(f"'2027-02-10' in byId('{K[9]}').ram.log"))[-1] is False)
    par('p-ramadan'); check('parent sees the ticks and the words, safely', 'my family' in txt('.rlist') and not has('.rlist img'), txt('.rlist'))
    pg.click('#rok'); pg.wait_for_timeout(100); kid(9, 'ramadan'); check('child sees that a parent looked', 'A parent saw this day' in txt())
    par('p-ramadan'); pg.fill('#rst', '2027-02-09'); pg.dispatch_event('#rst', 'change'); pg.wait_for_timeout(150); kid(9, 'ramadan')
    check('moving the first day moves the day number, ticks stay on their date', 'day 5' in txt('.rhero') and has('.rhero .rmoon.lit'), txt('.rhero'))
    par('p-ramadan'); pg.click('[data-fa=part]'); pg.wait_for_timeout(100); kid(9, 'ramadan'); check('part-day fasting appears with the gentle note', 'part of the day' in txt() and 'that is fine' in txt())
    q(f"byId('{K[9]}').quranOK=false;save()"); kid(9, 'ramadan'); check('Quran off: no Quran deed and no Quran idea', not has('[data-rd=quran]') and not any(re.search('surah|Quran', q(f"ramIdea(byId('{K[9]}'),{d})")) for d in range(1, 31))); q(f"byId('{K[9]}').quranOK=true;save()")
    day('2027-03-02'); kid(9, 'ramadan'); check('last ten nights: the Laylat al-Qadr dua opens', has('.rdu[open] .ar'))
    day('2027-03-12'); kid(9); check('after the last day: Eid Mubarak for a week', 'Eid Mubarak' in txt())
    day('2027-03-25'); kid(9); check('then the card goes away', not has('#ramgo')); par(); check('and the Hub row too', not has('#hram'))
    day('2027-12-15'); par('p-ramadan'); check('next year starts from its own date', pg.input_value('#rst') == '2028-01-28', pg.input_value('#rst')); kid(9); check('with last year’s ticks left in last year', 'About 44 days' in txt(), txt()[:160])
    day('2027-02-13'); q("S.ram={start:'2027-02-08',len:30};save()")

    # ---- wording by age ----
    for a, t, no in ((6, 'I prayed with my family', 'thankful'), (14, 'I prayed my five prayers', 'with my family')):
        q(f"byId('{K[a]}').ram={{on:true}};save()"); kid(a, 'ramadan'); check(f'age {a}: own wording', t in txt() and no not in txt(), txt()[:300])
    check('30 ideas for each age group, none empty', q("RAM_IDEAS.length===30&&RAM_IDEAS.every(x=>x.length===2&&x.every(t=>t.length>8&&t.length<90))"))

    # ---- crescents: horns level and up, thickest at the bottom ----
    bad = []
    for el in ('.rhero .rmoon .m', '.rgd .rmoon .m'):
        r = pg.evaluate("""s=>{const p=document.querySelector(s),b=p.getBBox(),n=p.getTotalLength(),P=[...Array(400).keys()].map(i=>p.getPointAtLength(n*i/400));const top=Math.min(...P.map(q=>q.y)),t=P.filter(q=>q.y<top+1);
          const mid=P.filter(q=>Math.abs(q.x-(b.x+b.width/2))<1).map(q=>q.y);return {l:Math.min(...t.map(q=>q.x))-b.x,r:b.x+b.width-Math.max(...t.map(q=>q.x)),thick:Math.max(...mid)-Math.min(...mid),h:b.height,midTop:Math.min(...mid)-top}}""", el)
        if not (r['l'] < 6 and r['r'] < 6 and r['thick'] > r['h'] * .3 and r['midTop'] > r['h'] * .4): bad.append(r)
    check('every moon is a crescent with its horns up', not bad, bad)

    # ---- hafiz path ----
    check('30 juz cover all 6,236 ayahs once', q("hzJuz({quran:{}}).reduce((a,j)=>a+j.of,0)") == 6236 and q("JUZ.length") == 30 and q("hzJuz({quran:{}}).every(j=>j.of>100)"))
    check('a fully known Quran fills every book', q("(()=>{const p={quran:{}};SURAHS.forEach(s=>p.quran[s.n]={st:'memorized'});return hzJuz(p).every(j=>j.ay===j.of)})()"))
    check('the whole Quran is 604 pages, Juz ʿAmma about 20', abs(q("hzPages({quran:{}},{t:'all'})") - 604) < .01 and abs(q("hzPages({quran:{}},{t:'amma'})") - 20.13) < .1)
    check('orders: end first, then from the beginning; Al-Fatihah always first', q("JSON.stringify([hzList({t:'all'}).slice(0,3),hzList({t:'all',order:'start'}).slice(0,3),hzList({t:'ten'}).length,new Set(hzList({t:'all'})).size])") == '[[1,114,113],[1,2,3],10,114]')
    q(f"byId('{K[9]}').quran={{1:{{st:'memorized',done:7,step:0,due:'2027-03-01'}},114:{{st:'learning',done:2,step:0,due:null}}}};byId('{K[9]}').qSet=true;save()")
    kid(9, 'quran'); pg.click('#hzgo'); pg.wait_for_timeout(150); check('no target is set by itself', 'Choose a target' in txt() and not q(f"!!(byId('{K[9]}').hz&&byId('{K[9]}').hz.t)"))
    pg.click('[data-ht=amma]'); pg.wait_for_timeout(150); check('a child’s choice waits for a parent', 'Waiting for a parent' in txt() and q(f"Object.keys(byId('{K[9]}').quran).length") == 2)
    par(); check('the Hub shows the question', has('[data-hza]')); par('parent'); check('so does the dashboard', has('[data-hzd]'))
    par(); pg.click('[data-hza]'); pg.wait_for_timeout(200); pg.click('#hzn'); pg.wait_for_timeout(150); kid(9, 'hafiz'); check('“not yet” is said kindly and the list is still there', 'not yet' in txt() and has('[data-ht=ten]'))
    pg.click('[data-ht=ten]'); pg.wait_for_timeout(100); par(); pg.click('[data-hza]'); pg.wait_for_timeout(200); pg.click('#hzy'); pg.wait_for_timeout(200)
    check('parent sees finish months', re.search(r'(January|February|March|April|May|June|July|August|September|October|November|December) 20\d\d', txt('#hzp')))
    kid(9, 'hafiz'); t = txt(); check('child sees progress and the next surah', '0 of 10 surahs' in t and 'Next: An-Nas' in t and '2 of 6 ayahs' in t, t[:400])
    months = r'(January|February|March|April|May|June|July|August|September|October|November|December) 20\d\d|finish'
    check('child never sees a finish date', not re.search(months, t)); kid(9, 'quran'); check('nor on the Quran page card', not re.search(months, txt('#hzgo')))
    q(f"byId('{K[9]}').quran[114]={{st:'memorized',done:6,step:0,due:'2027-03-01'}};save()"); kid(9, 'hafiz')
    check('when a parent marks a surah known, the next one opens by itself', q(f"byId('{K[9]}').quran[113]&&byId('{K[9]}').quran[113].st") == 'learning' and 'Next: Al-Falaq' in txt())
    q(f"delete byId('{K[9]}').quran[113];save()"); kid(9, 'hafiz'); check('a surah the parent takes off stays off', not q(f"!!byId('{K[9]}').quran[113]") and 'Ask a parent to turn this surah on' in txt())
    q(f"for(let n=105;n<=114;n++)byId('{K[9]}').quran[n]={{st:'memorized',done:SURAHS[n-1].ay,step:0,due:'2027-03-01'}};save()"); kid(9, 'hafiz'); check('reached: a kind word and a bigger step to choose', 'You reached your target' in txt() and has('[data-ht=all]') and pg.is_disabled('[data-ht=ten]'))
    pg.click('[data-ht=all]'); pg.wait_for_timeout(100); par('quran', f"{{who:'{K[9]}'}}"); pg.click('#hzy'); pg.wait_for_timeout(200); n0 = q(f"Object.keys(byId('{K[9]}').quran).length"); kid(9, 'hafiz')
    check('the whole Quran: only one new surah is opened', n0 == 12 and '11 of 114 surahs' in txt(), (n0, txt()[:300]))
    par('quran', f"{{who:'{K[9]}'}}"); pg.click('#hzp summary'); pg.click('#hzstop'); pg.wait_for_timeout(100); pg.click('.sheet [data-sb="0"]'); pg.wait_for_timeout(150); check('a target can be stopped and the surahs stay', q(f"!byId('{K[9]}').hz||!byId('{K[9]}').hz.t") and q(f"Object.keys(byId('{K[9]}').quran).length") == 12)
    q(f"byId('{K[9]}').lang='uz';byId('{K[9]}').hz={{t:'amma',at:'2027-02-01'}};save()"); kid(9, 'hafiz'); check('Uzbek profile with a target: clean English page, letters not converted', 'Change my target' in txt() and 'surahs' in txt() and 'ş' not in txt('#app > div'), txt()[:200])
    q(f"byId('{K[9]}').lang='ar';save()"); kid(9, 'ramadan'); check('Arabic profile: English page reads left to right', pg.eval_on_selector('.rpage', 'e=>getComputedStyle(e).direction') == 'ltr'); q(f"byId('{K[9]}').lang='en';save()")

    # ---- children cannot reach the parent side ----
    for v in ('p-ramadan', 'parent'):
        kid(9, v); check(f'child opening {v} gets the PIN, not the settings', not has('#ron') and 'PIN' in txt())
    # ---- layout at three sizes, light and dark ----
    small, over = [], []
    for w, hh in ((320, 640), (390, 844), (820, 1180)):
        pg.set_viewport_size({'width': w, 'height': hh})
        for scheme in ('light', 'dark'):
            pg.emulate_media(color_scheme=scheme)
            for who, v in (('k', 'play'), ('k', 'ramadan'), ('k', 'hafiz'), ('k', 'ramprint'), ('p', 'p-ramadan')):
                kid(9, v) if who == 'k' else par(v)
                if pg.evaluate('document.documentElement.scrollWidth-innerWidth') > 0: over.append((w, v))
                if who == 'k': small += [(w, v, x) for x in pg.evaluate("[...document.querySelectorAll('#app button:not(.cr)')].filter(b=>b.offsetParent&&(b.offsetHeight<48||b.offsetWidth<40)).map(b=>b.className+' '+b.offsetWidth+'x'+b.offsetHeight)") if 'lnk' not in x]
    check('no sideways scrolling', not over, over); check('child buttons are big enough to tap', not small, small[:5])
    pg.emulate_media(color_scheme='light'); pg.set_viewport_size({'width': 390, 'height': 844})
    # ---- print: one page on Letter and on A4 ----
    for a in (6, 14):
        kid(a, 'ramprint')
        for f in ('Letter', 'A4'):
            pdf = pg.pdf(format=f, prefer_css_page_size=False); n = len(re.findall(rb'/Type\s*/Page[^s]', pdf)); check(f'age {a}: prints on one {f} page', n == 1, n)
        ob = pg.evaluate("""()=>{const s=document.querySelector('.ram-sheet svg'),out=[];s.querySelectorAll('text').forEach(t=>{const b=t.getBBox();if(b.x<5||b.x+b.width>185)out.push(t.textContent)});return out}"""); check(f'age {a}: no words run over the frame', not ob, ob)
    # ---- backup keeps it ----
    check('backup and restore keep both', q(f"(()=>{{const d=parseBackup(backupCode()),k=d.profiles.find(p=>p.id==='{K[9]}');return !!(d.ram&&d.ram.start&&k.ram.log&&k.hz.t)}})()"))
    check('no faces, music or outside links in the new files', not re.search(r'https?://(?!www\.w3\.org)|new Audio|\bsay\(', (ROOT / 'src/ramadan.js').read_text() + (ROOT / 'src/hafiz.js').read_text()))
    check('no page errors', not errs, errs[:3])
    b.close()
print(f'{sum(RES)}/{len(RES)} passed')
raise SystemExit(0 if all(RES) else 1)
