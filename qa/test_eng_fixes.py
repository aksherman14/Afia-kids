#!/usr/bin/env python3
"""Regression checks for the engineering batch of 2026-12-21 (tracker DEF-001, DEF-002/LING-012, DEF-004, DEF-005, DEF-011).
Serves the repo, drives headless Chromium with the built-in test family (?testfamily=1). Exit 1 if any check fails.
Usage: python3 qa/test_eng_fixes.py"""
import re, sys, json, threading, http.server, socketserver, functools
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[1]
HOOK = ';window.__QAe=function(s){return eval(s)};' + Path(__file__).with_name('screentime_ack.js').read_text()
h = (ROOT / 'index.html').read_text(encoding='utf-8')
sw = h.find("<script>window.APPV"); i = h.rfind('}</script>', 0, sw if sw > 0 else len(h))
HTML = h[:i] + HOOK + h[i:]

class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT)))
BASE = f'http://127.0.0.1:{srv.server_address[1]}'; threading.Thread(target=srv.serve_forever, daemon=True).start()
RES = []
def check(name, ok, detail=''):
    RES.append((name, bool(ok))); print(('PASS ' if ok else 'FAIL ') + name + ('' if ok else ' — ' + str(detail)[:500]), flush=True)

VISIBLE = "[...document.querySelectorAll('#app *')].filter(e=>e.offsetParent&&!e.closest('[data-uzkeep]')).flatMap(e=>[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue)).join('\\n')"
def has_word(text, w):  # whole word, not inside another word
    return re.search(r'(?<![A-Za-zÀ-ɏʻʼ‘\'`])' + re.escape(w) + r'(?![A-Za-zÀ-ɏʻʼ‘\'`])', text) is not None

with sync_playwright() as pw:
    b = pw.chromium.launch()
    ctx = b.new_context(viewport={'width': 1024, 'height': 900}, service_workers='block')
    ctx.route(re.compile(r'^http://127\.0\.0\.1:\d+/(index\.html)?(\?.*)?(#.*)?$'), lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=HTML))
    ctx.route('**/api.alquran.cloud/**', lambda r: r.abort())
    pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE + '/?testfamily=1'); pg.wait_for_timeout(1500)
    q = lambda s: pg.evaluate('s=>window.__QAe(s)', s)
    def kid(k, view='play', params='{}', wait=600):
        q(f"lockParent();SES.pid='{k}';SES.parent=false;byId('{k}').howto=Object.fromEntries(Object.keys(ACT).map(i=>[i,1]));go('{view}',{params},false,true)"); pg.wait_for_timeout(wait)
    kids = q("S.profiles.filter(p=>p.role==='child').map(p=>({id:p.id,age:p.age}))")
    K = {k['age']: k['id'] for k in kids}
    en9, uz7, k12 = K[9], K[7], K[12]
    q(f"byId('{en9}').lang='en';byId('{en9}').rooms=['ar','uz','ru'];byId('{uz7}').lang='uz';delete byId('{uz7}').uzOld;byId('{uz7}').rooms=['ar','uz','en'];byId('{k12}').lang='en';byId('{k12}').rooms=['ar','uz','ru','en'];save()")

    # ---- DEF-002 / LING-012: English UI inside the Uzbek room keeps English spelling; Uzbek content still uses 2027 letters ----
    kid(en9, 'room', "{r:'uz'}")
    ids = pg.eval_on_selector_all('#app .act .go', 'e=>e.map(x=>x.dataset.id)')
    check('Uzbek room lists activities for an English child', len(ids) >= 8, ids)
    bad, uz_seen = {}, 0
    for aid in ids:
        kid(en9, 'act', "{id:'%s',room:'uz'}" % aid, 800)
        txt = q(VISIBLE); conv = q("typeof UI_CONV!=='undefined'?[...UI_CONV]:[]")
        hits = sorted({q(f"uz27({json.dumps(s)})") for s in conv if has_word(txt, q(f"uz27({json.dumps(s)})"))})
        hits += [w for w in ('Çeck', 'Şow', 'Matç', 'eaç', 'Eaç', 'Sçool', 'Engliş', 'Çoose', 'çoose') if has_word(txt, w)]
        if hits: bad[aid] = sorted(set(hits))
        uz_seen += bool(re.search('[ÖöĞğŞşÇç]', txt))
    check('DEF-002: no English UI string shows 2027 letters in any Uzbek-room activity', not bad, bad)
    check('DEF-002: Uzbek content in the room still shows 2027 letters', uz_seen >= 3, uz_seen)

    # ---- DEF-001: one orthography per child — Uzbek UI words follow 2027 letters in non-Uzbek rooms too ----
    for room in ('en', 'ar'):
        kid(uz7, 'room', "{r:'%s'}" % room); rids = pg.eval_on_selector_all('#app .act .go', 'e=>e.map(x=>x.dataset.id)')
        old = {}
        for aid in rids[:8]:
            kid(uz7, 'act', "{id:'%s',room:'%s'}" % (aid, room), 800)
            txt = q(VISIBLE); uzui = q("typeof UI_UZ!=='undefined'?[...UI_UZ]:[]") + ['Chizish', 'Tekshirish', 'Tinglash', 'Eshit']
            o = [s for s in uzui if has_word(txt, s)]
            if o: old[aid] = o
        check(f'DEF-001: Uzbek child sees no old-letter UI words in the {room.upper()} room', not old, old)
    kid(uz7, 'act', "{id:'letters'}", 900); txt = q(VISIBLE)
    check('DEF-001: Uzbek child, main Letters: UI in 2027 letters', has_word(txt, 'Çiziş') and not has_word(txt, 'Chizish'), txt[:200])
    q(f"byId('{uz7}').uzOld=true;save()"); kid(uz7, 'act', "{id:'letters'}", 900); txt = q(VISIBLE)
    check('DEF-001: parent chose 1995 spelling → nothing converted', has_word(txt, 'Chizish') and not re.search('[ÖöĞğŞşÇç]', txt), txt[:200])
    q(f"delete byId('{uz7}').uzOld;save()")

    # profile switch: English child's protected strings do not leak into the Uzbek child's session
    kid(en9, 'room', "{r:'uz'}"); kid(en9, 'act', "{id:'memory',room:'uz'}", 700)
    kid(uz7, 'act', "{id:'letters'}", 900)
    check('switching from an English to an Uzbek child resets protected UI strings', q("typeof UI_CONV!=='undefined'&&[...UI_CONV].every(s=>!/^Match each/.test(s))"), 'UI_CONV missing or stale')

    # ---- DEF-001: trace guide outline — no dashed seam inside composite letters (Ş Ç, Russian Й, Arabic ب) ----
    SEAM = """(()=>{const c=document.querySelector('#tg');if(!c)return null;const g=c.getContext('2d');const S=c.width;const d=g.getImageData(0,0,S,S).data;
      // fill alpha alone is ~.22*255=56; a dashed-stroke pixel adds ~.55 → alpha > 120. Count stroke pixels whose 5x5 neighbourhood is all fill (deep inside the letter).
      const A=(x,y)=>d[(y*S+x)*4+3];let seam=0,stroke=0;for(let y=3;y<S-3;y++)for(let x=3;x<S-3;x++){if(A(x,y)<=120)continue;stroke++;let inside=true;for(let dy=-3;dy<=3&&inside;dy+=3)for(let dx=-3;dx<=3;dx+=3)if(A(x+dx,y+dy)<40){inside=false;break}if(inside)seam++}return {seam,stroke}})()"""
    def trace_seam(kid_id, lang, tile_text, case='up'):
        q(f"byId('{kid_id}').lang='{lang}';SES.ui.letCase='{case}';save()"); kid(kid_id, 'act', "{id:'letters'}", 700)
        tiles = pg.eval_on_selector_all('#stage [data-i]', 'e=>e.map(x=>[x.dataset.i,x.textContent.trim()])')
        t = next((i for i, tx in tiles if tx.startswith(tile_text)), None)
        if t is None: return None
        pg.click(f'#stage [data-i="{t}"]'); pg.wait_for_timeout(900); return q(SEAM)
    for lang, ch in (('uz', 'Ş'), ('uz', 'Ç'), ('ru', 'Й'), ('en', 'A')):
        r = trace_seam(uz7, lang, ch)
        check(f'DEF-001: trace guide {lang.upper()} {ch} has an outline but no seam inside the letter', r and r['stroke'] > 200 and r['seam'] <= 3, r)
    q(f"byId('{uz7}').lang='uz';SES.ui.letCase='up';save()")

    # ---- DEF-011: Conversation Corner reachable in language rooms (ages 10–18), opens and plays in the room language ----
    for room in ('en', 'uz', 'ru', 'ar'):
        q(f"byId('{k12}').lang='{'ru' if room == 'en' else 'en'}';save()")  # a child's own UI language never gets a room (by design)
        kid(k12, 'room', "{r:'%s'}" % room); rids = pg.eval_on_selector_all('#app .act .go', 'e=>e.map(x=>x.dataset.id)')
        check(f'DEF-011: Conversation Corner listed in the {room.upper()} room for age 12', 'conversationcorner' in rids, rids)
    q(f"byId('{k12}').lang='en';save()"); kid(k12, 'room', "{r:'uz'}"); n0 = len(errs); pg.click('#app .act .go[data-id="conversationcorner"]'); pg.wait_for_timeout(900)
    card = pg.locator('#stage .cc-card').first
    check('DEF-011: Conversation Corner opens from the room with scene cards', card.count() == 1, q(VISIBLE)[:200])
    if card.count(): card.click(); pg.wait_for_timeout(800)
    tl = pg.evaluate("[...document.querySelectorAll('#stage .cc-bub [lang]')].map(e=>e.getAttribute('lang'))")
    check('DEF-011: in the Uzbek room the other person speaks Uzbek', 'uz' in tl, tl)
    check('DEF-011: no JS errors while playing Conversation Corner', len(errs) == n0, errs[n0:])
    kid(en9, 'room', "{r:'uz'}"); rids = pg.eval_on_selector_all('#app .act .go', 'e=>e.map(x=>x.dataset.id)')
    check('DEF-011: still hidden below its age range (age 9)', 'conversationcorner' not in rids, rids)
    check('DEF-011: still not in main sections', q("!visibleFor(byId('%s')).some(([i])=>i==='conversationcorner')" % k12))

    # ---- DEF-005: Language Explorer describes the room it is in ----
    q(f"byId('{k12}').rooms=['ar','uz','ru','en','more'];save()")
    for room, want, avoid in (('uz', 'Uzbek', '10'), ('ar', 'Arabic', '10'), ('more', '6 more', '10')):
        kid(k12, 'room', "{r:'%s'}" % room)
        d = pg.evaluate("(()=>{const b=document.querySelector('#app .act .go[data-id=\"languages\"] small');return b&&b.textContent})()")
        check(f'DEF-005: {room} room card describes that room', d and want in d and avoid not in d, d)
    pg.click('#app .act .go[data-id="languages"]'); pg.wait_for_timeout(700)
    hd = pg.evaluate("document.querySelector('.ahead p').textContent")
    check('DEF-005: activity header in the room uses the room description', '6 more' in hd, hd)
    q(f"byId('{k12}').lang='uz';save()"); kid(k12, 'room', "{r:'ru'}")
    d = pg.evaluate("document.querySelector('#app .act .go[data-id=\"languages\"] small').textContent")
    check('DEF-005: room description is in the child\'s UI language', d and 'harflar' in d, d)
    q(f"byId('{k12}').lang='en';save()")

    # ---- DEF-004: one product name ----
    q("SES.pid=null;SES.parent=false;go('setup',{},false,true)"); pg.wait_for_timeout(500)
    src = (ROOT / 'index.html').read_text(encoding='utf-8')
    check('DEF-004: no "Little Language Club" or "Little Club" left in the app page', 'Little Language Club' not in src and 'Little Club' not in src)
    check('DEF-004: setup welcome says AFIA Kids', 'AFIA Kids' in q(VISIBLE) or 'AFIA Kids' in pg.inner_text('body'), pg.inner_text('body')[:200])
    man = json.loads((ROOT / 'manifest.webmanifest').read_text())
    check('DEF-004: manifest name and Home Screen label are AFIA Kids', man['name'] == 'AFIA Kids' and man['short_name'] == 'AFIA Kids', man)
    check('DEF-004: Apple Home Screen title is AFIA Kids', '<meta name="apple-mobile-web-app-title" content="AFIA Kids">' in src)

    # ---- regressions: rapid taps + reload keep saved progress; no page errors ----
    kid(en9, 'act', "{id:'memory',room:'uz'}", 600)
    before = q(f"JSON.stringify({{stars:byId('{en9}').stars,prog:byId('{en9}').prog}})")
    for _ in range(6): pg.mouse.click(500, 500)
    pg.reload(); pg.wait_for_timeout(1500)
    after = q(f"JSON.stringify({{stars:byId('{en9}').stars,prog:byId('{en9}').prog}})")
    check('reload keeps the child\'s stars and progress', before == after, (before[:200], after[:200]))
    check('no page errors in the whole run', not errs, errs[:5])
    b.close()
print(f"\n{sum(ok for _, ok in RES)}/{len(RES)} passed"); sys.exit(0 if all(ok for _, ok in RES) else 1)
