import sys,json,os,random;sys.path.insert(0,'/home/claude/qawork');os.environ['QPORT']='8815'
from h import *
cat={x['id']:x for x in json.load(open('/home/claude/qawork/catalog.json'))}
IDS=sys.argv[1].split(',') if len(sys.argv)>1 else [i for i,x in cat.items() if x['subj']!='Quran' and i!='tiny']
SNAP="(()=>{const p=P();const r=rec(p);return JSON.stringify({gm:p.gm||{},pr:p.prog||{},st:p.stars,t:r.tasks,g:r.graded,acts:r.acts})})()"
res=[]
with sync_playwright() as pw:
    srv,b=boot(pw);orig=b.new_context;b.new_context=lambda **k: orig(has_touch=True,**k)
    a=app(b,'retap')
    a.goto('/?testfamily=1',1500)
    for id in IDS:
        x=cat[id];lo,hi=x['ages'] or [3,99];age=max(2,min(18,(lo+min(hi,18))//2))
        rnd=random.Random(7);cands=[];e0=a.nerr()
        try:
            a.q(f"lockParent();$$('.timesup,.sheet,.tz,.win').forEach(x=>x.remove());SES.pid=S.profiles.find(p=>p.name==='Age {age}').id;SES.parent=false;HIST.length=0;go('play',{{}},false,true);openAct('{id}');1");a.page.wait_for_timeout(800)
            for s in range(30):
                els=a.page.evaluate("""()=>{const st=document.querySelector('#stage');if(!st)return [];const w=st.querySelector('.win:not(.howto)');
                  return [...(w||st).querySelectorAll('button,[data-i],[data-p],[data-k],.opt,.tile,.card,.cell,svg g[data-p],svg [data-i]')].filter(e=>{if(e.disabled)return false;const r=e.getBoundingClientRect();if(r.width<4||r.height<4||r.top<0||r.top>innerHeight)return false;const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return t&&(t===e||e.contains(t))}).map(e=>{const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,(e.innerText||e.getAttribute('aria-label')||e.dataset.p||'').slice(0,24),!!w]})}""")
                if not els: a.page.wait_for_timeout(300);continue
                e=els[0] if els[0][3] else rnd.choice(els)
                b0=a.q(SNAP);a.page.touchscreen.tap(e[0],e[1]);a.page.wait_for_timeout(60);b1=a.q(SNAP)
                if b1!=b0 and not e[3]:
                    a.page.touchscreen.tap(e[0],e[1]);a.page.wait_for_timeout(60);b2=a.q(SNAP)
                    if b2!=b1:
                        d0,d1,d2=json.loads(b0),json.loads(b1),json.loads(b2)
                        diff={k:(d1[k],d2[k]) for k in d1 if d1[k]!=d2[k]}
                        cands.append(dict(step=s,target=e[2],diff=json.dumps(diff,ensure_ascii=False)[:400]))
                a.page.wait_for_timeout(250)
        except Exception as ex: cands.append(dict(harness=str(ex)[:150]))
        r=dict(id=id,age=age,cands=cands,errs=[t for k,t in a.errs[e0:]][:3]);res.append(r)
        print(id,age,len(cands),cands[:2],flush=True)
        json.dump(res,open('/home/claude/qawork/retap.json','w'),ensure_ascii=False)
