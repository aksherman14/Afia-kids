import sys,json,os,random;sys.path.insert(0,'/home/claude/qawork');os.environ['QPORT']='8807'
from h import *
cat={x['id']:x for x in json.load(open('/home/claude/qawork/catalog.json'))}
INIT2=r"""(()=>{window.__iv=new Set();const si=setInterval,ci=clearInterval;window.setInterval=function(f,t,...a){const id=si(function(){window.__ivf=(window.__ivf||0)+1;return f.apply(this,arguments)},t,...a);window.__iv.add(id);return id};window.clearInterval=function(id){window.__iv.delete(id);return ci(id)};
window.__raf=0;const rf=requestAnimationFrame;window.requestAnimationFrame=function(cb){return rf(function(t){window.__raf++;return cb(t)})};
window.__snd=0;try{const pl=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){window.__snd++;return pl.apply(this,arguments)}}catch(e){};try{const sp=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=u=>{window.__snd++;return sp(u)}}catch(e){}})()"""
res=[]
with sync_playwright() as pw:
    srv,b=boot(pw);
    orig=b.new_context;b.new_context=lambda **k: orig(has_touch=True,**k)
    a=app(b,'leak');a.ctx.add_init_script(INIT2)
    a.goto('/?testfamily=1',1500)
    a.q("window.__lg=[];const __lt=logTask;logTask=function(p,id,o){window.__lg.push({id,ok:o&&o.ok!==false,t:performance.now()});return __lt.apply(this,arguments)};1")
    for id,x in cat.items():
        if x['subj']=='Quran': continue
        lo,hi=x['ages'] or [3,99];age=max(2,min(18,(lo+min(hi,18))//2))
        e0=a.nerr();r=dict(id=id,age=age)
        try:
            a.q(f"lockParent();$$('.timesup,.sheet,.tz,.win').forEach(x=>x.remove());SES.pid=S.profiles.find(p=>p.name==='Age {age}').id;SES.parent=false;HIST.length=0;go('play',{{}},false,true);openAct('{id}');1")
            a.page.wait_for_timeout(900)
            els=a.page.evaluate("()=>[...document.querySelectorAll('#stage button,#stage [data-i],#stage canvas')].filter(e=>{const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&r.top>0&&r.top<innerHeight}).slice(0,12).map(e=>{const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})")
            for (x0,y0) in random.Random(1).sample(els,min(4,len(els))): a.page.touchscreen.tap(x0,y0);a.page.wait_for_timeout(250)
            iv0=a.q("window.__iv.size")
            a.q("back();1");a.page.wait_for_timeout(400)
            a.q("window.__raf=0;window.__ivf=0;window.__snd=0;window.__lg0=window.__lg.length;1")
            a.page.wait_for_timeout(2000)
            r.update(raf=a.q("window.__raf"),ivfires=a.q("window.__ivf"),ivlive=a.q("window.__iv.size"),snd=a.q("window.__snd"),logs_after=a.q("window.__lg.length-window.__lg0"),view=a.q("CUR.v"))
        except Exception as ex: r['harness']=str(ex)[:150]
        r['errs']=[t for k,t in a.errs[e0:]][:3]
        res.append(r);print(r,flush=True)
    json.dump(res,open('/home/claude/qawork/leak.json','w'),indent=0,ensure_ascii=False)
