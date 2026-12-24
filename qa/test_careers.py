#!/usr/bin/env python3
"""Careers explorer ("Who do I want to be?"): data, age gating, reading tiers, languages, approvals, dreams, quiz."""
import re, threading, http.server, socketserver, functools
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[1]
h = (ROOT / 'index.html').read_text(); sw = h.find("<script>window.APPV"); i = h.rfind('}</script>', 0, sw)
HTML = h[:i] + ';window.__QAe=function(s){return eval(s)};' + Path(__file__).with_name('screentime_ack.js').read_text() + h[i:]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT))); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start(); BASE = f'http://127.0.0.1:{port}'
RES = []
def check(n, ok, d=''):
    RES.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + ('' if ok else ' — ' + str(d)[:300]), flush=True)
with sync_playwright() as pw:
    b = pw.chromium.launch()
    c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block')
    c.route(re.compile(r'^http://127\.0\.0\.1:\d+/(index\.html)?(\?.*)?(#.*)?$'), lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=HTML))
    pg = c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE + '/?testfamily=1'); pg.wait_for_timeout(1500)
    q = lambda s: pg.evaluate('s=>window.__QAe(s)', s)
    # ---- data ----
    check('100+ jobs', q("JOBS.length") >= 100, q("JOBS.length"))
    check('job ids unique', q("new Set(JOBS.map(j=>j.id)).size===JOBS.length"))
    check('every job has 4-language title and short line', q("JOBS.every(j=>j.t.length===4&&j.y.length===4&&j.t.every(Boolean)&&j.y.every(Boolean))"))
    check('every job has 9–12 and 13+ text, path and subjects', q("JOBS.every(j=>j.m&&j.o&&j.p&&j.s)"))
    check('every job has 3+ known tools', q("JOBS.every(j=>j.tl.length>=3&&j.tl.every(k=>JOB_TOOLS[k]))"), q("JOBS.filter(j=>!(j.tl.length>=3&&j.tl.every(k=>JOB_TOOLS[k]))).map(j=>j.id)"))
    check('every related activity exists', q("JOBS.every(j=>j.a.every(a=>ACT[a]))"))
    check('modern jobs included (YouTuber, influencer, streamer, esports, podcaster, AI)', q("['youtuber','influencer','streamer','esports','podcaster','ai'].every(id=>JOBS.some(j=>j.id===id))"))
    check('online jobs carry the grown-up flag', q("['youtuber','influencer','streamer','esports'].every(id=>JOBS.find(j=>j.id===id).f.includes('g'))"))
    check('short lines are short for ages 6–8 (≤ 16 words in English)', q("JOBS.every(j=>j.y[0].split(/\\s+/).length<=16)"), q("JOBS.filter(j=>j.y[0].split(/\\s+/).length>16).map(j=>j.id)"))
    check('no music or acting jobs', q("!JOBS.some(j=>/music|singer|actor|actress|DJ|rapper/i.test(j.t[0]))"))
    face = q(r"JOBS.map(j=>j.e).concat(Object.values(JOB_TOOLS).map(t=>t[0]),JOB_CATS.map(c=>c[1])).filter(e=>/[\u{1F600}-\u{1F64F}\u{1F466}-\u{1F487}\u{1F9D1}-\u{1F9DF}\u{1F468}\u{1F469}\u{1F471}-\u{1F477}\u{1F574}-\u{1F575}\u{1F64B}-\u{1F64F}\u{1F926}\u{1F937}\u{1F930}-\u{1F931}\u{1F933}-\u{1F93E}\u{1F400}-\u{1F43F}\u{1F980}-\u{1F9AE}\u{1FAB0}-\u{1FABF}\u{1F3C3}-\u{1F3CC}]/u.test(e))")
    check('no face emojis on jobs, tools or categories', not face, face)
    check('activity registered for ages 6+', q("JSON.stringify(ACT.careers.ages)") == '[6,99]')
    # ---- age gating ----
    kids = q("S.profiles.filter(p=>p.role==='child').map(p=>[p.id,p.age])"); print('kids', kids)
    young = [k for k in kids if k[1] < 6]; older = [k for k in kids if k[1] >= 6]
    if young:
        y = young[0][0]; q(f"byId('{y}').apInit=false;save()")
        check('not shown to a child under 6', not q(f"visibleFor(byId('{y}')).some(([id])=>id==='careers')"))
    k9 = next((k for k in kids if 9 <= k[1] <= 12), older[0]); kid = k9[0]
    q(f"byId('{kid}').ap={{}};byId('{kid}').apInit=true;byId('{kid}').lang='en';save()")
    check('hidden until a parent approves it', not q(f"visibleFor(byId('{kid}')).some(([id])=>id==='careers')"))
    q(f"byId('{kid}').ap.careers=true;save()")
    check('visible after approval', q(f"visibleFor(byId('{kid}')).some(([id])=>id==='careers')"))
    q(f"lockParent();SES.pid='{kid}';SES.parent=false;go('play',{{}},false,true)"); pg.wait_for_timeout(500)
    check('Play has a "Who do I want to be?" tile', bool(pg.query_selector('[data-careers]')) and 'Who do I want to be?' in pg.inner_text('[data-careers]'))
    pg.click('[data-careers]'); pg.wait_for_timeout(600)
    check('opens the explorer with all jobs', q("CUR.v")=='act' and len(pg.query_selector_all('.jb-card')) == q("JOBS.length"))
    pg.click('[data-c="tech"]'); pg.wait_for_timeout(300)
    check('category chip filters', len(pg.query_selector_all('.jb-card')) == q("JOBS.filter(j=>j.c==='tech').length"))
    pg.click('[data-c=""]'); pg.fill('#jbq', 'youtube'); pg.wait_for_timeout(300)
    check('search finds YouTuber', len(pg.query_selector_all('.jb-card')) >= 1 and pg.query_selector('[data-j="youtuber"]'))
    pg.click('[data-j="youtuber"]'); pg.wait_for_timeout(400)
    t = pg.inner_text('#stage')
    check('9–12 child sees the paragraph text', q("JOBS.find(j=>j.id==='youtuber').m.slice(0,40)") in t, t[:200])
    check('9–12 child does not see the 13+ path box', 'How to get there' not in t)
    check('tools listed', 'Tools they use' in t and 'Microphone' in t, t[:400])
    check('grown-up warning on online jobs', 'Always ask a parent' in t)
    pg.click('#jbheart'); pg.wait_for_timeout(300)
    check('heart saves to dreams', q(f"byId('{kid}').dreams.includes('youtuber')"))
    pg.click('#jbnext'); pg.wait_for_timeout(300); check('Next opens another job', q("RUNS['jobs:'+P().id].v") != 'youtuber')
    pg.click('#jbback'); pg.wait_for_timeout(300); pg.fill('#jbq', ''); pg.wait_for_timeout(200); pg.click('[data-c="dreams"]'); pg.wait_for_timeout(300)
    check('My dreams lists the hearted job', [e.get_attribute('data-j') for e in pg.query_selector_all('.jb-card')] == ['youtuber'])
    # related activities only shown when approved
    pg.click('[data-c=""]'); pg.wait_for_timeout(200); q("RUNS['jobs:'+P().id].v='list'")
    pg.click('[data-j="chef"]'); pg.wait_for_timeout(300)
    check('related activity hidden when not approved', not pg.query_selector('[data-a="bakery"]'))
    q(f"byId('{kid}').ap.bakery=true;save()"); pg.click('#jbback'); pg.wait_for_timeout(200); pg.click('[data-j="chef"]'); pg.wait_for_timeout(300)
    check('related activity shown when approved', bool(pg.query_selector('[data-a="bakery"]')))
    # quiz
    pg.click('#jbback'); pg.wait_for_timeout(200); pg.click('#jbquiz'); pg.wait_for_timeout(300)
    for _ in range(5): pg.click('[data-o="0"]'); pg.wait_for_timeout(200)
    check('Help me choose ends with suggested jobs', 'You might love these' in pg.inner_text('#stage') and len(pg.query_selector_all('.jb-card')) >= 3)
    # ---- tiers ----
    q(f"byId('{kid}').age=7;save();delete RUNS['jobs:{kid}'];go('act',{{id:'careers'}},false,true)"); pg.wait_for_timeout(400); pg.click('[data-j="doctor"]'); pg.wait_for_timeout(300)
    t = pg.inner_text('#stage')
    check('age 7 sees only the short line', q("JOBS.find(j=>j.id==='doctor').y[0]") in t and q("JOBS.find(j=>j.id==='doctor').m.slice(0,30)") not in t, t[:300])
    q(f"byId('{kid}').age=15;save();go('act',{{id:'careers'}},false,true)"); pg.wait_for_timeout(400)
    t = pg.inner_text('#stage')
    check('age 15 sees 13+ text, path and subjects', q("JOBS.find(j=>j.id==='doctor').o.slice(0,30)") in t and 'How to get there' in t and 'School subjects' in t, t[:300])
    # ---- language separation ----
    q(f"byId('{kid}').lang='uz';save();go('act',{{id:'careers'}},false,true)"); pg.wait_for_timeout(400)
    t = pg.inner_text('#stage')
    check('Uzbek child sees Uzbek title, line and tools', 'Şifokor' in t or q("uz27(JOBS.find(j=>j.id==='doctor').t[1])") in t, t[:200])
    check('Uzbek child sees no English long text', q("JOBS.find(j=>j.id==='doctor').o.slice(0,30)") not in t and 'Tools they use' not in t)
    q(f"byId('{kid}').lang='ar';save();go('act',{{id:'careers'}},false,true)"); pg.wait_for_timeout(400)
    check('Arabic view is right-to-left', pg.eval_on_selector('.jb-hero h2', 'e=>e.getAttribute("dir")') == 'rtl')
    q(f"byId('{kid}').lang='en';byId('{kid}').age={k9[1]};save()")
    check('no page errors', not errs, errs[:3])
    b.close()
print(f'{sum(RES)}/{len(RES)} passed')
