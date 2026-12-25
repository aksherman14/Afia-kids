#!/usr/bin/env python3
"""Audio regression test: fast taps, replay, interruption, navigation, mute, TTS-cancel race.
Serves the repo, drives headless Chromium, logs every voice <audio> and speechSynthesis event.
speechSynthesis is replaced by a deterministic fake (headless Chromium has no voices); --engine safari
makes cancel() fire 'end' on cancelled utterances, --engine chrome fires 'error: interrupted'.
Usage: python3 qa/test_audio.py [--engine safari|chrome]   Exit 1 if any check fails."""
import re, sys, json, threading, http.server, socketserver, functools
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent
ENGINE = sys.argv[sys.argv.index('--engine') + 1] if '--engine' in sys.argv else 'safari'
h = (ROOT / 'index.html').read_text(encoding='utf-8')
i = h.rfind('}</script>', 0, h.find("<script>\n(function(){if(!('serviceWorker'"))
H2 = h[:i] + ';window.__QAe=function(s){return eval(s)};' + Path(__file__).with_name('screentime_ack.js').read_text() + h[i:]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
socketserver.TCPServer.allow_reuse_address = True
srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT))); srv.daemon_threads = True
PORT = srv.server_address[1]; threading.Thread(target=srv.serve_forever, daemon=True).start()
INIT = r"""
window.__L=[];const T0=performance.now();const lg=(k,d)=>window.__L.push([Math.round(performance.now()-T0),k,d]);window.__lg=lg;
const nm=s=>String(s||'').replace(/^.*\/audio\//,'').replace(/^blob:.*/,'SILENT').replace(/\.mp3.*/,'');
const P=HTMLMediaElement.prototype;const op=P.play,opa=P.pause;
P.play=function(){if(!this.__ev){this.__ev=1;['playing','pause','ended'].forEach(e=>this.addEventListener(e,()=>lg('a.'+e,nm(this.currentSrc||this.src))))}lg('a.play()',nm(this.src));const r=op.apply(this,arguments);if(r&&r.catch)r.catch(e=>lg('a.reject',nm(this.src)));return r};
P.pause=function(){lg('a.pause()',nm(this.src));return opa.apply(this,arguments)};
const MODE='%E%';const q=[];let cur=null;
function next(){if(cur||!q.length)return;cur=q.shift();lg('tts.start',cur.text);const u=cur;setTimeout(()=>{if(cur===u&&!u.__dead){cur=null;lg('tts.end',u.text);u.onend&&u.onend({});next()}},Math.max(300,u.text.length*70))}
const fake={get speaking(){return !!cur},get pending(){return q.length>0},speak(u){q.push(u);next()},
 cancel(){const all=[...(cur?[cur]:[]),...q.splice(0)];cur=null;for(const u of all){u.__dead=1;setTimeout(()=>{if(MODE==='safari'){u.onend&&u.onend({})}else{u.onerror&&u.onerror({error:'interrupted'})}},5)}},
 getVoices(){return [{name:'Samantha',lang:'en-US',localService:true}]},onvoiceschanged:null,addEventListener(){},pause(){},resume(){}};
Object.defineProperty(window,'speechSynthesis',{value:fake,configurable:true});window.SpeechSynthesisUtterance=function(t){this.text=t};
try{localStorage.setItem('llcTestNoLearn','1');localStorage.setItem('llcTestFull','1')}catch(e){}
""".replace('%E%', ENGINE)
RES = []
def check(name, ok, detail=''):
    RES.append((name, ok)); print(('PASS ' if ok else 'FAIL ') + name + ('' if ok else f'  -> {detail}'))
with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={'width': 820, 'height': 1180}, service_workers='block'); ctx.add_init_script(INIT)
    ctx.route(re.compile(rf'^http://127\.0\.0\.1:{PORT}/(index\.html)?$'), lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=H2))
    pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(f'http://127.0.0.1:{PORT}/'); pg.wait_for_function('!!window.__QAe')
    q = lambda e: pg.evaluate('s=>window.__QAe(s)', e)
    def tap(loc):
        bb = loc.bounding_box(); pg.mouse.click(bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2)
    def run(fn, wait=2500):
        q('stopSpeak()'); pg.wait_for_timeout(300); pg.evaluate('window.__L.length=0'); fn(); pg.wait_for_timeout(wait); return pg.evaluate('window.__L.slice()')
    ended = lambda L: [x[2] for x in L if x[1] == 'a.ended']
    def kid(age):
        q(f"S=seedTest();S.profiles.forEach(p=>{{p.cap=0;p.hoursOn=false}});const k=S.profiles.find(p=>p.role!=='parent'&&+p.age==={age});k.lang='en';k.muted=false;save();SES.pid=k.id;SES.parent=false;1")
    def act(i): q(f"$$('.timesup,.sheet,.tz').forEach(x=>x.remove());HIST.length=0;go('play',{{}},false,true);go('act',{{id:'{i}'}})"); pg.wait_for_timeout(500)
    kid(7); act('letters'); tap(pg.locator('.lg').nth(1)); pg.wait_for_timeout(2300)
    btn = pg.locator('.lhead .say'); ids = pg.evaluate("[...document.querySelectorAll('.lhead .say')].map(b=>window.__QAe('clipId')(b.dataset.lang,b.dataset.say))")
    L = run(lambda: tap(btn.nth(0))); check('A1 first tap plays the letter-name clip to the end', ended(L) == [ids[0]], L)
    L = run(lambda: (tap(btn.nth(0)), tap(btn.nth(0)))); check('A2 fast double-tap on one speaker still plays the clip', ids[0] in ended(L), L)
    L = run(lambda: (tap(btn.nth(0)), tap(btn.nth(0)), tap(btn.nth(0)))); check('A3 fast triple-tap plays the clip once to the end', ended(L) == [ids[0]], L)
    L = run(lambda: (tap(btn.nth(0)), tap(btn.nth(1)), tap(btn.nth(2)))); check('A4 rapid Name->Sound->Word: only Word finishes, no overlap', ended(L) == [ids[2]] and len([x for x in L if x[1] == 'a.playing']) <= 3, L)
    L = run(lambda: (tap(btn.nth(0)), pg.wait_for_timeout(2300), tap(btn.nth(0))), 2600); check('A5 replay after the clip ended plays again', ended(L) == [ids[0], ids[0]], L)
    sp = pg.locator('.prompt .say').first
    L = run(lambda: (tap(sp), pg.wait_for_timeout(800), tap(sp)), 400); check('A6 deliberate second tap after 0.8 s still stops (Stop kept)', any(x[1] == 'a.pause()' for x in L) and not ended(L), L)
    def interrupted():
        tap(btn.nth(2)); pg.wait_for_timeout(300); pg.evaluate("window.__QAe('VA').pause()"); pg.wait_for_timeout(300); tap(btn.nth(2))
    L = run(interrupted, 2400); check('A7 after a system interruption, one tap replays the clip', ended(L) == [ids[2]], L)
    L = run(lambda: (tap(btn.nth(2)), pg.wait_for_timeout(250), q("go('play',{},false,true);1")), 2400); check('A8 navigating away stops the clip', not ended(L) and any(x[1] == 'a.pause()' for x in L), L)
    # shared 'tap = speak' net: two answer tiles tapped 250 ms apart -> the second one is heard
    kid(7); act('wordhunt'); pg.wait_for_timeout(1000)
    pg.evaluate("""()=>{const d=document.createElement('div');d.innerHTML='<button class="opt" id="qo1">cat</button><button class="opt" id="qo2">dog</button>';document.getElementById('stage').prepend(d)}""")
    cat, dog = q("clipId('en','cat')"), q("clipId('en','dog')")
    # owner rule (Dec 22 2026): picking an answer or an automatic prompt never speaks; a Read me button appears instead
    L = run(lambda: (tap(pg.locator('#qo1')), pg.wait_for_timeout(250), tap(pg.locator('#qo2')))); check('A9 tapping answers speaks nothing (voice only on Read me)', not [x for x in L if x[1] == 'a.playing'], L)
    L = run(lambda: (q("setTimeout(()=>say('cat','en'),0);1"), pg.wait_for_timeout(300))); check('A10 an automatic prompt is held and a Read me button appears', not [x for x in L if x[1] == 'a.playing'] and pg.locator('#readme').count() == 1, L)
    L = run(lambda: (tap(pg.locator('#readme')), pg.wait_for_timeout(200))); check('A10b tapping Read me speaks the held line', any(x[1] == 'a.playing' for x in L), L)
    # TTS fallback race (line without a recorded clip followed by a clip line), as after a Read me tap
    # owner rule (Dec 22 2026): no device/AI voice. A line without a recorded clip stays silent and is listed; a clip line still plays.
    L = run(lambda: q("READ_TAP=Date.now();say('qa line without clip','en');setTimeout(()=>{READ_TAP=Date.now();say('cat','en')},30);1")); check('A11 a line without a clip is silent and does not block the next clip', ended(L) == [cat] and not [x for x in L if x[1].startswith('tts')], L)
    check('A12 lines without a clip are listed for recording', q("window.__noClip&&window.__noClip.has('en|qa line without clip')"))
    # per-child mute
    q('stopSpeak()'); pg.wait_for_timeout(300); pg.evaluate('window.__L.length=0')  # start A13 with a clean log: earlier Read me checks played 'cat'
    q("const k=S.profiles.find(p=>p.role!=='parent'&&+p.age===9);k.muted=true;k.lang='en';save();SES.pid=k.id;1"); act('letters'); tap(pg.locator('.lg').nth(2)); pg.wait_for_timeout(1200)
    L = pg.evaluate('window.__L.slice()'); check('A13 muted child: no speaker buttons and no voice', pg.locator('.lhead .say').count() == 0 and not [x for x in L if x[1] == 'a.playing'], L[-5:])
    check('A14 no page errors', not errs, errs)
    b.close()
print(f"\n{sum(ok for _, ok in RES)}/{len(RES)} passed"); sys.exit(0 if all(ok for _, ok in RES) else 1)
