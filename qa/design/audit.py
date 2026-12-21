#!/usr/bin/env python3
"""AFIA Kids — design & accessibility sweep (read-only on the app).

Usage: python3 qa/design/audit.py --tag before|after [--port 8780] [--only id1,id2] [--acts]
Serves the repo, builds a disposable family (ages 2,4,9,15,18 + parent, no real data), opens every screen
in the list below at phone / tablet / desktop, and records per screen:
  tap targets (<56 px kid, <44 px parent), text contrast (WCAG AA), smallest text, unnamed controls,
  symbol-only names, images without alt, horizontal overflow, clipped text, keyboard focus visibility.
Writes qa/design/<tag>/results.json and qa/design/<tag>/shots/*.png.
"""
import argparse, json, sys, time
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import run_qa as R
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
VPS = {'phone': (390, 844), 'tablet': (820, 1180), 'desktop': (1280, 800)}

AUDIT_JS = r"""(kid)=>{
const vis=e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height)return false;const s=getComputedStyle(e);return s.visibility!=='hidden'&&s.display!=='none'&&+s.opacity>0.05&&!e.closest('[hidden],[aria-hidden=true]')};
const rgba=c=>{const m=c.match(/rgba?\(([^)]+)\)/);if(!m)return null;const p=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return [p[0],p[1],p[2],p.length>3?p[3]:1]};
const lum=c=>{const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2])};
const blend=(top,bot)=>{const a=top[3];return [top[0]*a+bot[0]*(1-a),top[1]*a+bot[1]*(1-a),top[2]*a+bot[2]*(1-a),1]};
function bgOf(e){let layers=[];let x=e;while(x&&x.nodeType===1){const s=getComputedStyle(x);if(s.backgroundImage&&s.backgroundImage!=='none'&&!/url\(/.test(s.backgroundImage)===false)return null;if(s.backgroundImage&&/gradient/.test(s.backgroundImage))return null;const c=rgba(s.backgroundColor);if(c&&c[3]>0){layers.push(c);if(c[3]>=0.99)break}x=x.parentElement}
 let b=[255,255,255,1];for(let i=layers.length-1;i>=0;i--)b=blend(layers[i],b);return b}
const root=document.body;const out={contrast:[],small:[],minFont:99,nText:0,unnamed:[],symbolOnly:[],imgNoAlt:[],inputNoLabel:[],targets:[],overflowX:false,clip:[],h1:0,lang:document.documentElement.lang,dir:document.querySelector('#app')?.dir};
const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const seen=new Set();let n;
while(n=w.nextNode()){const t=n.textContent.trim();if(!t)continue;const e=n.parentElement;if(!e||seen.has(e))continue;seen.add(e);if(!vis(e))continue;if(e.closest('script,style,svg,.tz canvas'))continue;
 const s=getComputedStyle(e);const fs=parseFloat(s.fontSize);out.nText++;if(fs<out.minFont)out.minFont=fs;
 if(fs<(kid?14:12))out.small.push([Math.round(fs*10)/10,t.slice(0,30)]);
 const fg=rgba(s.color);const bg=bgOf(e);if(!fg||!bg)continue;const f=fg[3]<1?blend(fg,bg):fg;
 const L1=lum(f),L2=lum(bg);const cr=(Math.max(L1,L2)+0.05)/(Math.min(L1,L2)+0.05);const big=fs>=24||(fs>=18.66&&+s.fontWeight>=700);
 if(cr<(big?3:4.5))out.contrast.push([Math.round(cr*100)/100,Math.round(fs),s.color,'on '+bg.slice(0,3).map(Math.round).join(','),t.slice(0,30)])}
const ctl=[...document.querySelectorAll('button,a[href],[role=button],select,input:not([type=hidden]),textarea,[tabindex]:not([tabindex="-1"])')].filter(vis);
const nm=e=>(e.getAttribute('aria-label')||e.getAttribute('title')||(e.getAttribute('aria-labelledby')&&document.getElementById(e.getAttribute('aria-labelledby'))?.textContent)||e.textContent||e.value||e.placeholder||'').trim();
for(const e of ctl){const name=nm(e);const tag=(e.id?'#'+e.id+' ':'')+(e.className&&typeof e.className==='string'?'.'+e.className.split(' ')[0]+' ':'')+e.tagName.toLowerCase();
 if(['INPUT','SELECT','TEXTAREA'].includes(e.tagName)){const lab=e.labels&&e.labels.length||e.getAttribute('aria-label')||e.getAttribute('aria-labelledby')||e.title;if(!lab&&!['checkbox','radio','range'].includes(e.type))out.inputNoLabel.push(tag+' '+(e.placeholder||''))}
 else if(!name&&!e.querySelector('img[alt]:not([alt=""])'))out.unnamed.push(tag);
 else if(name&&!/[\p{L}\p{N}]/u.test(name)&&!e.getAttribute('aria-label'))out.symbolOnly.push(tag+' "'+name.slice(0,8)+'"');
 const r=e.getBoundingClientRect();const m=Math.min(r.width,r.height);const min=(kid&&e.closest('#app'))?56:44;if(m<min-0.5&&!['checkbox','radio'].includes(e.type))out.targets.push([Math.round(r.width)+'x'+Math.round(r.height),tag,name.slice(0,22)])}
for(const im of document.querySelectorAll('img'))if(vis(im)&&!im.hasAttribute('alt'))out.imgNoAlt.push((im.getAttribute('src')||'').slice(-40));
out.overflowX=document.documentElement.scrollWidth>innerWidth+1;
out.clip=[...document.querySelectorAll('#app h1,#app h2,#app h3,#app b,#app .btn,#app .tag,#app .lt,#app .tile,#app button')].filter(e=>vis(e)&&e.scrollWidth>e.clientWidth+2&&(['hidden','clip'].includes(getComputedStyle(e).overflowX)||getComputedStyle(e).textOverflow==='ellipsis')).map(e=>(e.textContent||'').trim().slice(0,28)).slice(0,8);
out.h1=document.querySelectorAll('#app h1').length;
out.title=(document.querySelector('#app h1,#app h2,#app .wt')||{}).textContent?.trim().slice(0,60)||'';
out.nCtl=ctl.length;return out}"""

FOCUS_JS = r"""()=>{const a=document.activeElement;if(!a||a===document.body)return null;const s=getComputedStyle(a);
 const ow=parseFloat(s.outlineWidth)||0;const vis=(s.outlineStyle!=='none'&&ow>=1)||(s.boxShadow&&s.boxShadow!=='none');
 return [a.tagName.toLowerCase()+(a.id?'#'+a.id:'')+' '+(a.getAttribute('aria-label')||a.textContent||'').trim().slice(0,20),vis,s.outlineStyle+' '+s.outlineWidth+' '+s.outlineColor]}"""


def screens(fam):
    """(id, group, who, lang, js, kid). who: profile name or 'P' (parent unlocked) or None."""
    k = lambda n: f"S.profiles.find(p=>p.name==='{n}').id"
    L = []
    add = lambda *t: L.append(t)
    # entry
    add('setup', 'Entry', None, 'en', "S=null;go('setup',{},false,true)", False)
    add('setup-ar', 'Entry', None, 'ar', "S=null;go('setup',{},false,true);setTimeout(()=>document.querySelector('[data-lg=ar]')&&document.querySelector('[data-lg=ar]').click(),50)", False)
    add('who', 'Entry', None, 'en', "go('who',{},false,true)", False)
    add('kpin', 'Entry', None, 'en', f"S.profiles.find(p=>p.name==='Bilal').kpin='1234';go('kpin',{{id:{k('Bilal')}}},false,true)", True)
    add('pin', 'Entry', None, 'en', "go('pin',{to:'hub'},false,true)", False)
    add('pinreset', 'Entry', None, 'en', "go('pinreset',{},false,true)", False)
    # kids: play home by age
    for nm, ag in [('Toddler', 2), ('Amina', 4), ('Bilal', 9), ('Hamza', 15), ('Elder', 18)]:
        add(f'play-age{ag}', 'Kids home', nm, 'en', "go('play',{},false,true)", True)
    for lg in ['ar', 'uz', 'ru']:
        add(f'play-age9-{lg}', 'Kids home', 'Bilal', lg, "go('play',{},false,true)", True)
    add('play-age4-ar', 'Kids home', 'Amina', 'ar', "go('play',{},false,true)", True)
    # categories
    for s in ['Math', 'Reading', 'Language', 'Science', 'Logic', 'Little ones', 'Action']:
        add(f'cat-{s.replace(" ", "")}', 'Category', 'Bilal' if s != 'Little ones' else 'Amina', 'en', f"go('cat',{{s:'{s}'}})", True)
    add('cat-Math-ar', 'Category', 'Bilal', 'ar', "go('cat',{s:'Math'})", True)
    # language rooms
    add('rooms', 'Language rooms', 'Bilal', 'en', "go('rooms',{},false,true)", True)
    for r in ['ar', 'en', 'uz', 'ru', 'asl', 'more']:
        add(f'room-{r}', 'Language rooms', 'Bilal', 'en', f"P().rooms=['ar','en','uz','ru','asl','more'];go('room',{{r:'{r}'}})", True)
    add('room-ar-ar', 'Language rooms', 'Bilal', 'ar', "P().rooms=['ar','en','uz','ru','asl','more'];go('room',{r:'en'})", True)
    # stories / duas / sports / goals / quran (kid)
    add('stories', 'Stories', 'Bilal', 'en', "go('stories',{},false,true)", True)
    add('stories-ar', 'Stories', 'Bilal', 'ar', "go('stories',{},false,true)", True)
    add('story-prophet', 'Stories', 'Bilal', 'en', "go('story',{id:PROPHETS[0].id})", True)
    add('story-muslim', 'Stories', 'Bilal', 'en', "go('story',{id:STORIES[0].id})", True)
    add('sports', 'Stories', 'Bilal', 'en', "go('sports',{},false,true)", True)
    add('sport', 'Stories', 'Bilal', 'en', "go('sport',{id:spVisible(P())[0].id})", True)
    add('duas', 'Quran', 'Bilal', 'en', "go('duas',{},false,true)", True)
    add('quran-kid', 'Quran', 'Bilal', 'en', "go('quran',{},false,true)", True)
    add('quran-kid-ar', 'Quran', 'Bilal', 'ar', "go('quran',{},false,true)", True)
    add('reader-kid', 'Quran', 'Bilal', 'en', "go('reader',{n:1,i:0},false,true)", True)
    add('qset', 'Quran', 'Bilal', 'en', "go('qset',{})", True)
    add('goals-kid', 'Goals', 'Bilal', 'en', "P().goalsOn=true;go('goals',{},false,true)", True)
    add('goals-empty', 'Goals', 'Hamza', 'en', "P().goalsOn=true;S.goals=[];go('goals',{},false,true)", True)
    add('hw-empty', 'School (kid)', 'Bilal', 'en', "go('hw',{},false,true)", True)
    add('hw', 'School (kid)', 'Bilal', 'en', "const s=pSch(P());s.cls=[{sid:'s1',cid:'c1',sname:'Al-Noor Academy',cname:'Grade 3 Blue',tok:'t1',name:'Bilal'}];s.hw=[{hid:'h1',sid:'s1',cid:'c1',sname:'Al-Noor Academy',cname:'Grade 3 Blue',title:'Week 1 practice',due:Date.now()+864e5*3,tasks:[{k:'act',id:'garage'},{k:'off',t:'Read a page aloud to a parent'}],at:Date.now(),prog:[0,0],done:[0,0],sent:0}];go('hw',{},false,true)", True)
    # activities (one per kind; the full set runs with --acts)
    add('act-quiz', 'Activity', 'Bilal', 'en', "go('act',{id:Object.keys(ACT).find(i=>ACT[i].kind==='quiz')})", True)
    add('act-lesson', 'Activity', 'Bilal', 'en', "go('act',{id:Object.keys(ACT).find(i=>ACT[i].kind==='lesson')})", True)
    add('act-game', 'Activity', 'Bilal', 'en', "go('act',{id:'garage'})", True)
    # limit / lock states
    add('locked-timesup', 'States', 'Bilal', 'en', "rec(P()).ended=true;rec(P()).endAt=Date.now();go('play',{},false,true)", True)
    add('locked-pause', 'States', 'Bilal', 'en', "S.pauseAll={on:true,at:Date.now(),day:todayKey()};go('play',{},false,true)", True)
    # parent
    for v in ['hub', 'learn', 'guides', 'liked', 'shop', 'reports', 'settings', 'parent', 'feedback',
              'p-profiles', 'p-rooms', 'p-limits', 'p-mission', 'p-quran', 'p-goals', 'p-flags', 'p-settings', 'p-salah', 'p-school', 'p-reports']:
        add(f'P-{v}', 'Parent', 'P', 'en', f"unlockParent('{v}')", False)
    add('P-learnsub-read', 'Parent', 'P', 'en', "unlockParent('learn');go('learnsub',{k:'read'})", False)
    add('P-learnsub-fam', 'Parent', 'P', 'en', "unlockParent('learn');go('learnsub',{k:'fam'})", False)
    add('P-rep', 'Parent', 'P', 'en', f"unlockParent('reports');go('rep',{{pid:{k('Bilal')}}})", False)
    add('P-pman', 'Parent', 'P', 'en', f"unlockParent('settings');go('pman',{{pid:{k('Bilal')}}})", False)
    add('P-psurahs', 'Parent', 'P', 'en', f"unlockParent('settings');go('psurahs',{{pid:{k('Bilal')}}})", False)
    add('P-reader', 'Parent', 'P', 'en', "unlockParent('hub');go('reader',{n:1,i:0},false,true)", False)
    add('P-hub-ar', 'Parent', 'P', 'ar', "unlockParent('hub')", False)
    add('P-hub-ru', 'Parent', 'P', 'ru', "unlockParent('hub')", False)
    add('P-settings-uz', 'Parent', 'P', 'uz', "unlockParent('settings')", False)
    # school
    sch = ("SCH={sid:'s1',name:'Al-Noor Academy',teacher:'Ms. Sara',pin:'111111',classes:[{cid:'c1',name:'Grade 3 Blue',grade:3,"
           "roster:[{tok:'t1',name:'Bilal',at:Date.now()}],hw:[{hid:'h1',title:'Week 1 practice',due:Date.now()+864e5,tasks:[{k:'act',id:'garage'}],at:Date.now(),rep:{}}]}],lib:[],at:Date.now()};")
    add('school-setup', 'School', None, 'en', "SCH=null;go('school-setup',{},false,true)", False)
    add('school-locked', 'School', None, 'en', sch + "SCH_OPEN=false;go('school',{},false,true)", False)
    add('school', 'School', None, 'en', sch + "SCH_OPEN=true;go('school',{},false,true)", False)
    add('school-class', 'School', None, 'en', sch + "SCH_OPEN=true;go('school-class',{cid:'c1'})", False)
    add('school-hw', 'School', None, 'en', sch + "SCH_OPEN=true;go('school-hw',{cid:'c1',hid:'h1'})", False)
    add('school-catalog', 'School', None, 'en', sch + "SCH_OPEN=true;go('school-catalog',{cid:'c1',hid:'h1'})", False)
    add('school-lib', 'School', None, 'en', sch + "SCH_OPEN=true;go('school-lib',{})", False)
    add('school-inbox', 'School', None, 'en', sch + "SCH_OPEN=true;go('school-inbox',{})", False)
    return L


def run(tag, port, only, acts, sizes):
    out = HERE / tag
    (out / 'shots').mkdir(parents=True, exist_ok=True)
    fam = (HERE / 'family.json').read_text()
    srv = R.start_server(port)
    base = f'http://127.0.0.1:{port}'
    res = []
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required'])
        L = screens(fam)
        if acts:
            a0 = R.App(b, base, 'ids')
            a0.goto('/', 500)
            ids = a0.q('JSON.stringify(Object.keys(ACT))')
            a0.close()
            L = [(f'act-{i}', 'Activity (all)', 'Bilal', 'en', f"go('act',{{id:'{i}'}})", True) for i in json.loads(ids)]
        if only:
            L = [s for s in L if s[0] in only]
        for vp in sizes:
            w, h = VPS[vp]
            a = R.App(b, base, f'd-{vp}', vp=(w, h), test_full=True)
            a.goto('/', 500)
            pg = a.page
            for sid, grp, who, lang, js, kid in L:
                if acts and vp != 'phone':
                    continue
                n0 = a.nerr()
                try:
                    a.q(f"S={fam};S.profiles.forEach(p=>{{p.cap=0;p.quranOK=true;p.goalsOn=p.goalsOn}});save();SES.parent=false;SES.ui={{}};HIST.length=0;try{{SCH_OPEN=false}}catch(e){{}};$$('.sheet,.timesup,.tz').forEach(x=>x.remove())")
                    if who and who != 'P':
                        a.q(f"SES.pid=S.profiles.find(p=>p.name==='{who}').id")
                    if lang != 'en':
                        a.q(f"S.profiles.forEach(p=>p.lang='{lang}')")
                    a.q(js)
                    pg.wait_for_timeout(700 if not acts else 500)
                    m = pg.evaluate(AUDIT_JS, kid)
                    pg.evaluate("document.documentElement.style.scrollBehavior='auto';scrollTo(0,0)")
                    pg.wait_for_timeout(150)
                    shotp = out / 'shots' / f'{sid}-{vp}.png'
                    pg.screenshot(path=str(shotp))
                    if vp == 'phone' and not acts and pg.evaluate('document.documentElement.scrollHeight>innerHeight+40'):
                        pg.evaluate('scrollTo(0,document.documentElement.scrollHeight)')
                        pg.wait_for_timeout(250)
                        pg.screenshot(path=str(out / 'shots' / f'{sid}-{vp}-end.png'))
                    focus = []
                    if vp == 'phone' and not acts:
                        pg.evaluate("document.activeElement&&document.activeElement.blur();scrollTo(0,0)")
                        for _ in range(6):
                            pg.keyboard.press('Tab')
                            f = pg.evaluate(FOCUS_JS)
                            if f:
                                focus.append(f)
                    m.update(id=sid, group=grp, who=who, lang=lang, vp=vp, kid=kid, focus=focus, errs=[e[1][:200] for e in a.errs[n0:]],
                             view=a.q('CUR&&CUR.v'), shot=str(shotp.relative_to(HERE)))
                except Exception as x:
                    m = dict(id=sid, group=grp, who=who, lang=lang, vp=vp, kid=kid, error=str(x)[:300])
                res.append(m)
                print(vp, sid, m.get('view'), 'ERR' if m.get('error') else f"tgt{len(m.get('targets', []))} con{len(m.get('contrast', []))} min{m.get('minFont')}", flush=True)
            a.close()
        b.close()
    srv.shutdown()
    name = 'acts.json' if acts else 'results.json'
    (out / name).write_text(json.dumps(res, ensure_ascii=False, indent=0))
    return res


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--tag', default='before')
    ap.add_argument('--port', type=int, default=8780)
    ap.add_argument('--only', default='')
    ap.add_argument('--acts', action='store_true')
    ap.add_argument('--sizes', default='phone,tablet,desktop')
    ap.add_argument('--dark', action='store_true')
    a = ap.parse_args()
    t = time.time()
    if a.dark:
        import playwright.sync_api._generated as G
        _nc = G.Browser.new_context
        G.Browser.new_context = lambda self, **k: _nc(self, color_scheme='dark', **k)
    run(a.tag, a.port, set(filter(None, a.only.split(','))), a.acts, a.sizes.split(','))
    print('done', round(time.time() - t), 's')
