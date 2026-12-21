import sys,json,random,time,os;sys.path.insert(0,'/home/claude/qawork')
from h import *
OUT=sys.argv[1]; LANG=sys.argv[2]; MODE=sys.argv[3]   # MODE: full (lo/hi ages, 70 steps) | lite (mid age, 25 steps)
IDS=sys.argv[4].split(',') if len(sys.argv)>4 and sys.argv[4] else None
STEPS=50 if MODE=='full' else 12
cat={x['id']:x for x in json.load(open('/home/claude/qawork/catalog.json'))}
INSTR=r"""
window.__lg=[];window.__aw=[];
const __lt=logTask;logTask=function(p,id,o){window.__lg.push({id,ok:o&&o.ok!==false,first:!!(o&&o.first),t:performance.now()});return __lt.apply(this,arguments)};
const __aw=award;award=function(p,n,id,key){const g=__aw.apply(this,arguments);window.__aw.push({id,n,g,t:performance.now()});return g};
'ok'"""
CLICK_JS=r"""()=>{const st=document.querySelector('#stage');if(!st)return {none:1};
const vis=e=>{const r=e.getBoundingClientRect();if(r.width<4||r.height<4)return false;const s=getComputedStyle(e);if(s.visibility==='hidden'||s.display==='none'||+s.opacity===0||s.pointerEvents==='none')return false;
 const cx=r.left+r.width/2,cy=r.top+r.height/2;if(cy<0||cy>innerHeight||cx<0||cx>innerWidth)return false;const t=document.elementFromPoint(cx,cy);return !!t&&(t===e||e.contains(t)||t.contains(e))};
const win=st.querySelector('.win:not(.howto)');
const sel='button,[role=button],[data-i],[data-k],[data-v],[data-o],[onclick],.opt,.tile,.card,.cell,.oi,canvas,input,select,svg [data-i],td';
const els=[...(win||st).querySelectorAll(sel)].filter(e=>!e.disabled&&vis(e));
return {win:!!win,winTxt:win?win.innerText.slice(0,80):'',n:els.length,canvas:!!st.querySelector('canvas'),
 els:els.slice(0,60).map(e=>{const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height,tag:e.tagName,t:(e.innerText||e.getAttribute('aria-label')||'').slice(0,20)}}),
 txt:st.innerText.length}}"""
def P(a,js):
    return a.page.evaluate(js)
res=[]
with sync_playwright() as pw:
    srv,b=boot(pw)
    orig=b.new_context
    b.new_context=lambda **k: orig(has_touch=True,**k)
    a=app(b,'sweep',vp=(1024,768))
    a.goto('/?testfamily=1',1500)
    a.q(INSTR)
    if LANG!='en': a.q(f"S.profiles.forEach(p=>p.lang='{LANG}');save();'ok'")
    a.q("S.profiles.forEach(p=>{p.lim=null;p.limits=null;p.howto=p.howto||{}});save();'ok'")
    ids=IDS or [i for i,x in cat.items() if x['subj']!='Quran']
    for id in ids:
        x=cat[id];lo,hi=(x['ages'] or [3,99]);lo=max(2,lo);hi=min(18,hi)
        ages=[lo,hi] if MODE=='full' and hi>lo else [ (lo+hi)//2 ]
        for age in ages:
            rnd=random.Random(hash((id,age,LANG))&0xffff)
            r=dict(id=id,title=x['title'],subj=x['subj'],age=age,lang=LANG,mode=MODE,errs=[],steps=0,wins=0,loses=0,logs=0,logOK=0,stars=0,frozen=0,rapid=None,resume=None,opened=False,nodes=0,canvas=False,notes=[],burst=0)
            e0=a.nerr()
            try:
                a.q(f"""(()=>{{const k=S.profiles.find(p=>p.name==='Age {age}');lockParent();$$('.timesup,.sheet,.tz,.win').forEach(x=>x.remove());SES.pid=k.id;SES.parent=false;HIST.length=0;window.__lg=[];window.__aw=[];
                  const r=rec(k);r.starBy={{}};r.stars=0;r.starKeys=[];go('play',{{}},false,true);openAct('{id}');return 1}})()""")
                a.page.wait_for_timeout(700)
                st=P(a,CLICK_JS)
                r['opened']=not st.get('none') ; r['nodes']=st.get('n',0); r['canvas']=st.get('canvas',False)
                if st.get('none'):
                    r['notes'].append('no #stage: '+a.q("(document.querySelector('#app')||document.body).innerText.slice(0,120)"))
                else:
                    if st['txt']<2 and not st['canvas']: r['notes'].append('empty stage')
                    still=0;last=None;tried=set()
                    for s in range(STEPS):
                        st=P(a,CLICK_JS)
                        if st.get('none'): r['notes'].append(f'left act at step {s}'); break
                        if st['win']:
                            if 'Try again' in st['winTxt'] or 'urinib' in st['winTxt'] or 'Ещё' in st['winTxt'] or 'حاول' in st['winTxt']: r['loses']+=1
                            else: r['wins']+=1
                        els=st['els']
                        if not els:
                            still+=1
                            if not st['canvas']: a.page.wait_for_timeout(500)
                            if still>=6: r['frozen']+=1; r['notes'].append(f'no visible controls for 6 checks at step {s}'); break
                            for k in ['ArrowRight','ArrowUp',' ','ArrowLeft']: a.page.keyboard.press(k)
                            continue
                        still=0
                        if st['win']:
                            e=els[0];tried=set()
                        else:
                            un=[z for z in els if (round(z['x']/12),round(z['y']/12),z['t']) not in tried]
                            e=rnd.choice(un or els);tried.add((round(e['x']/12),round(e['y']/12),e['t']))
                        # rapid-tap probe once per run on a non-dialog control
                        if r['rapid'] is None and not st['win'] and s>=3 and e['tag']!='CANVAS':
                            n0=a.q("window.__lg.filter(z=>z.ok).length");g0=a.q("window.__aw.reduce((s,z)=>s+z.g,0)")
                            for _ in range(6): a.page.touchscreen.tap(e['x'],e['y'])
                            a.page.mouse.dblclick(e['x'],e['y'])
                            a.page.wait_for_timeout(450)
                            n1=a.q("window.__lg.filter(z=>z.ok).length");g1=a.q("window.__aw.reduce((s,z)=>s+z.g,0)")
                            r['rapid']=dict(target=e['t'],okLogs=n1-n0,stars=g1-g0)
                        elif e['tag']=='CANVAS' or (st['canvas'] and rnd.random()<.3):
                            # drag / swipe on canvas or board
                            x0,y0=e['x'],e['y'];a.page.mouse.move(x0,y0);a.page.mouse.down()
                            for k in range(6): a.page.mouse.move(x0+rnd.randint(-120,120),y0+rnd.randint(-120,120),steps=3)
                            a.page.mouse.up()
                            for k in rnd.sample(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown',' '],2): a.page.keyboard.press(k)
                        elif rnd.random()<.15:
                            # touch drag from this element to another
                            f=rnd.choice(els);a.page.mouse.move(e['x'],e['y']);a.page.mouse.down();a.page.mouse.move(f['x'],f['y'],steps=8);a.page.mouse.up()
                        else:
                            a.page.touchscreen.tap(e['x'],e['y']) if rnd.random()<.5 else a.page.mouse.click(e['x'],e['y'])
                        r['steps']+=1
                        a.page.wait_for_timeout(320)
                    # leave mid-round and resume
                    pre=a.q(f"JSON.stringify(prog(P(),'{id}'))")
                    a.q("back();1");a.page.wait_for_timeout(300)
                    a.q(f"openAct('{id}');1");a.page.wait_for_timeout(600)
                    post=a.q(f"JSON.stringify(prog(P(),'{id}'))")
                    st2=P(a,CLICK_JS)
                    r['resume']=dict(same=(json.loads(pre)['lvl'],json.loads(pre)['n'])==(json.loads(post)['lvl'],json.loads(post)['n']),pre=pre,post=post,reopened=not st2.get('none'))
                lg=json.loads(a.q("JSON.stringify(window.__lg)"));aw=json.loads(a.q("JSON.stringify(window.__aw)"))
                r['logs']=len(lg);r['logOK']=sum(1 for z in lg if z['ok']);r['stars']=sum(z['g'] for z in aw)
                r['starBy']=a.q(f"rec(P()).starBy['{id}']||0")
                # bursts: two ok logs within 250ms
                oks=[z['t'] for z in lg if z['ok']];r['burst']=sum(1 for i in range(1,len(oks)) if oks[i]-oks[i-1]<250)
                r['lvl']=a.q(f"prog(P(),'{id}').lvl")
            except Exception as ex:
                r['notes'].append('harness: '+str(ex)[:200])
                try: a.goto('/?testfamily=1',1200);a.q(INSTR)
                except Exception: pass
            r['errs']=[t for k,t in a.errs[e0:]][:5]
            if r['errs'] or r['frozen'] or (r['rapid'] and (r['rapid']['okLogs']>1 or r['rapid']['stars']>1)) or r['burst']:
                try: R.shot(a.page,f"sw-{LANG}-{id}-{age}")
                except Exception: pass
            res.append(r);print(id,age,LANG,'E' if r['errs'] else '.', r['wins'],r['loses'],r['stars'],r['rapid'],r['notes'][:1],flush=True)
            json.dump(res,open(OUT,'w'),ensure_ascii=False,indent=0)
    a.close();b.close()
