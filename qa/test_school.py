#!/usr/bin/env python3
"""End-to-end: school device and family device exchange invite → join → homework → report, all parent-approved."""
import re, threading, http.server, socketserver, functools
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[1]
h = (ROOT / 'index.html').read_text(); sw = h.find("<script>window.APPV"); i = h.rfind('}</script>', 0, sw)
HTML = h[:i] + ';window.__QAe=function(s){return eval(s)};' + Path(__file__).with_name('screentime_ack.js').read_text() + h[i:]
INIT = "navigator.share=async d=>{window.__shared=d};"
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT))); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start(); BASE = f'http://127.0.0.1:{port}'
RES = []
def check(n, ok, d=''):
    RES.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + ('' if ok else ' — ' + str(d)[:300]), flush=True)
def dev(b, url, w=390):
    c = b.new_context(viewport={'width': w, 'height': 844}, service_workers='block')
    c.route(re.compile(r'^http://127\.0\.0\.1:\d+/(index\.html)?(\?.*)?(#.*)?$'), lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=HTML))
    c.add_init_script(INIT); pg = c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE + url); pg.wait_for_timeout(1500); return pg, errs
def pin(pg, v):
    pg.wait_for_selector('.pinask .pd'); [pg.fill(f'.pinask .pd >> nth={i}', ch) for i, ch in enumerate(v)]; pg.wait_for_timeout(400)
with sync_playwright() as pw:
    b = pw.chromium.launch()
    # ---------- school device ----------
    sp, serr = dev(b, '/')
    sq = lambda s: sp.evaluate('s=>window.__QAe(s)', s)
    sp.click('#schgo'); sp.wait_for_timeout(400)
    check('setup page offers "I’m a school or teacher"', sq("CUR.v") == 'school-setup')
    sp.fill('#sn', 'Al-Huda Academy'); sp.fill('#tn', 'Ms. Fatima'); sp.fill('#sp', '135790'); sp.click('#mk'); sp.wait_for_timeout(400)
    check('school profile created and opened', sq("CUR.v") == 'school' and sq("SCH.name") == 'Al-Huda Academy')
    sp.evaluate("()=>{window.prompt=()=> 'Grade 3B'}"); sp.click('#nc'); sp.wait_for_timeout(400)
    cid = sq("SCH.classes[0].cid"); check('class created', sq("CUR.v") == 'school-class' and cid)
    sp.click('#inv'); sp.wait_for_timeout(500); inv = sq("window.__shared&&window.__shared.text")
    check('invite shared as a code in a message', bool(inv) and 'AFIA:J:' in inv, inv)
    # content: own quiz via editor
    sq("go('school-lib',{})"); sp.wait_for_timeout(300); sp.click('[data-new="quiz"]'); sp.wait_for_timeout(300)
    sp.fill('#lt', 'Fruits quiz'); sp.click('#aq'); sp.wait_for_timeout(200)
    sp.fill('[data-q="0"]', 'Which is a fruit?'); sp.fill('[data-o="0:0"]', 'Apple'); sp.fill('[data-o="0:1"]', 'Chair'); sp.check('[data-r="0:0"]')
    sp.click('#ls'); sp.wait_for_timeout(300)
    check('school quiz saved to My content', sq("SCH.lib[0].qs.length") == 1 and sq("SCH.lib[0].qs[0].o.length") == 2, sq("JSON.stringify(SCH.lib)"))
    sq("SCH.lib.push({cid:'o1',k:'off',title:'Practise wudu with a parent',body:'Show the steps of wudu at home.',qs:[]});SCH.lib.push({cid:'r1',k:'read',title:'The date palm',body:'Date palms grow in hot places.\\n\\nTheir fruit is sweet.',qs:[{q:'Where do date palms grow?',o:['Hot places','Snow'],r:0}]});schSave()")
    # homework editor via catalog + my content
    sq(f"go('school-hw',{{cid:'{cid}'}})"); sp.wait_for_timeout(300); sp.fill('#ht', 'Week 1'); sp.fill('#hd', '2026-12-24')
    sp.click('#ac'); sp.wait_for_timeout(500); check('catalog lists activities', len(sp.query_selector_all('[data-a]')) > 50, len(sp.query_selector_all('[data-a]')))
    sp.fill('#cq', 'Memory'); sp.wait_for_timeout(900); sp.eval_on_selector('[data-a="memory"]','e=>e.click()'); sp.wait_for_timeout(400)
    sp.click('#ac'); sp.wait_for_timeout(400); sp.fill('#cq', 'Sound Blender'); sp.wait_for_timeout(700)
    if sp.query_selector('[data-rl="soundblender"]'): sp.select_option('[data-rl="soundblender"]', 'ar')
    sp.eval_on_selector('[data-a="soundblender"]','e=>e.click()'); sp.wait_for_timeout(400)
    sp.click('#ac'); sp.wait_for_timeout(400); sp.click('[data-t="story"]'); sp.wait_for_timeout(300); sp.eval_on_selector('[data-s]','e=>e.click()'); sp.wait_for_timeout(400)
    for i in range(3): sp.click('#al'); sp.wait_for_timeout(300); sp.eval_on_selector(f'[data-p="{i}"]','e=>e.click()'); sp.wait_for_timeout(300)
    n = len(sp.query_selector_all('.hwt')); check('homework has 6 tasks (2 activities, story, quiz, offline, reading)', n == 6, n)
    sp.fill('[data-n="0"]', '1'); sp.click('#sv'); sp.wait_for_timeout(400)
    hid = sq("SCH.classes[0].hw[0].hid"); check('homework saved', bool(hid))
    sq("window.__shared=null"); sp.click('#sh'); sp.wait_for_timeout(500); hwc = sq("window.__shared&&window.__shared.text")
    check('homework shared as a code', bool(hwc) and 'AFIA:H:' in hwc, hwc)
    # ---------- family device ----------
    fp, ferr = dev(b, '/?testfamily=1')
    print('URL', fp.url, ferr[:2]); fq = lambda s: fp.evaluate('s=>window.__QAe(s)', s)
    kid = fq("S.profiles.find(p=>p.role==='child'&&p.age===9).id"); fq(f"byId('{kid}').lang='en';save()")
    # child cannot reach school pages
    fq(f"lockParent();SES.pid='{kid}';SES.parent=false;go('p-school',{{}},false,true)"); fp.wait_for_timeout(300)
    check('child cannot open the parent School page', fq("CUR.v") != 'p-school')
    fq(f"SES.parent=true;SES.ui.pk='{kid}';go('p-school',{{}},false,true)"); fp.wait_for_timeout(400)
    fp.fill('#sc-in', hwc); fp.click('[data-imp="sc-in"]'); fp.wait_for_timeout(400)
    check('homework refused before joining the class', not fq(f"(byId('{kid}').school||{{hw:[]}}).hw.length"))
    fp.fill('#sc-in', inv); fp.click('[data-imp="sc-in"]'); fp.wait_for_timeout(300)
    check('joining asks for the parent PIN', bool(fp.query_selector('.pinask')))
    fp.fill('#jn', 'Amina S.'); pin(fp, '111111'); fp.wait_for_timeout(600)
    cls = fq(f"byId('{kid}').school.cls"); check('child joined the class with the chosen name', len(cls) == 1 and cls[0]['name'] == 'Amina S.', cls)
    join = fq("window.__shared&&window.__shared.text"); check('join reply code produced for the teacher', 'AFIA:A:' in (join or ''), join)
    fq(f"go('p-school',{{}},false,true)"); fp.wait_for_timeout(300)
    fq(f"byId('{kid}').ap={{}};byId('{kid}').apInit=true;save()")  # nothing approved yet
    fp.fill('#sc-in', hwc); fp.click('[data-imp="sc-in"]'); fp.wait_for_timeout(300)
    txt = fp.inner_text('.pinask'); check('homework approval lists tasks and what it turns on', 'Memory' in txt and 'turns on' in txt, txt[:300])
    pin(fp, '111111'); fp.wait_for_timeout(500)
    hw = fq(f"byId('{kid}').school.hw"); check('homework added after parent PIN', len(hw) == 1 and len(hw[0]['tasks']) == 6)
    check('approving turned on the activities and the Arabic room', fq(f"byId('{kid}').ap.memory&&byId('{kid}').ap.soundblender&&roomsOf(byId('{kid}')).includes('ar')"))
    # ---------- the child does homework ----------
    fq(f"lockParent();SES.pid='{kid}';SES.parent=false;go('play',{{}},false,true)"); fp.wait_for_timeout(500)
    check('child sees a homework card on Play', bool(fp.query_selector('#hwgo')))
    fp.click('#hwgo'); fp.wait_for_timeout(400); check('homework list shows 6 tasks', len(fp.query_selector_all('.hwt')) == 6)
    fq(f"logTask(P(),'memory',{{ok:true,pk:'memory'}})"); fq(f"logTask(P(),'soundblender',{{ok:true,pk:'soundblender'}})")
    check('main-language Sound Blender does not count for the Arabic-room task', not fq("P().school.hw[0].done[1]"))
    for _ in range(3): fq(f"logTask(P(),'soundblender',{{ok:true,pk:'soundblender@ar'}})")
    check('activity tasks complete after their rounds', fq("P().school.hw[0].done[0]&&P().school.hw[0].done[1]"), fq("JSON.stringify(P().school.hw[0])"))
    sid = fq("P().school.hw[0].tasks[2].id"); fq(f"hwHook(P(),'story','{sid}')"); check('story task completes when the story is read', fq("!!P().school.hw[0].done[2]"))
    fq(f"go('hwtask',{{hid:'{hid}',i:3}})"); fp.wait_for_timeout(400); fp.click('.qopt2 >> text=Apple'); fp.wait_for_timeout(1200)
    check('school quiz plays and completes', fq("!!P().school.hw[0].done[3]"), fp.inner_text('#app')[:200])
    fq(f"go('hwtask',{{hid:'{hid}',i:5}})"); fp.wait_for_timeout(400); fp.click('#nx'); fp.wait_for_timeout(300); fp.click('.qopt2 >> text=Hot places'); fp.wait_for_timeout(1200)
    check('school reading + question completes', fq("!!P().school.hw[0].done[5]"))
    check('offline task not done until a parent ticks it', not fq("P().school.hw[0].done[4]"))
    fq(f"SES.parent=true;SES.ui.pk='{kid}';go('p-school',{{}},false,true)"); fp.wait_for_timeout(400)
    fp.check(f'[data-off="{hid}:4"]'); fp.wait_for_timeout(300)
    check('parent ticks the offline task', fq(f"!!byId('{kid}').school.hw[0].done[4]"))
    fq("window.__shared=null"); fp.click(f'[data-rep="{hid}"]'); fp.wait_for_timeout(300)
    rtxt = fp.inner_text('.pinask'); check('report preview shows only done / not done', 'done' in rtxt and 'Amina S.' in rtxt, rtxt[:300])
    pin(fp, '111111'); fp.wait_for_timeout(600); rep = fq("window.__shared&&window.__shared.text")
    check('report code produced', 'AFIA:R:' in (rep or ''), rep)
    rd = fq(f"parseCode({rep!r}).then(r=>r.d)"); check('report carries no scores, times or other data', set(rd.keys()) <= {'v', 'sid', 'cid', 'tok', 'name', 'hid', 'done', 'at'}, rd)
    # ---------- back at school ----------
    sq("go('school-inbox',{})"); sp.wait_for_timeout(300); sp.fill('#ib-in', join + '\n\n' + rep); sp.click('[data-imp="ib-in"]'); sp.wait_for_timeout(600)
    out = sp.inner_text('#ibr'); check('inbox reads join + report pasted together', 'joined' in out and '6/6 done' in out, out)
    sq(f"go('school-class',{{cid:'{cid}'}})"); sp.wait_for_timeout(400)
    check('due date survives editing round trips', 'Dec 24' in sp.inner_text('.sch-roster'), sp.inner_text('.sch-roster'))
    check('class table shows the student done', 'Amina S.' in sp.inner_text('.sch-roster') and '✓ done' in sp.inner_text('.sch-roster'))
    sp.screenshot(path=str(ROOT/'qa'/'shots')+'/school-class.png', full_page=True)
    # family screenshot
    fq(f"lockParent();SES.pid='{kid}';SES.parent=false;go('hw',{{}},false,true)"); fp.wait_for_timeout(500); fp.screenshot(path=str(ROOT/'qa'/'shots')+'/kid-hw.png')
    fq(f"SES.parent=true;SES.ui.pk='{kid}';go('p-school',{{}},false,true)"); fp.wait_for_timeout(500); fp.screenshot(path=str(ROOT/'qa'/'shots')+'/parent-school.png', full_page=True)
    check('no JS errors (school device)', not serr, serr[:3]); check('no JS errors (family device)', not ferr, ferr[:3])
    b.close()
srv.shutdown(); print(f"\n{sum(RES)}/{len(RES)} passed")
