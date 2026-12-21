import sys,json;sys.path.insert(0,'/home/claude/qawork')
import os;os.environ['QPORT']='8803'
from h import *
T=r"""(()=>{const out={};const k=S.profiles.find(p=>p.name==='Age 9');SES.pid=k.id;SES.parent=false;
const reset=(id)=>{const r=rec(k);r.starBy={};r.stars=0;r.starKeys=[];const g=prog(k,id);g.lvl=1;g.n=0;g.r=[]};
const id='sudoku';
reset(id);for(let i=0;i<6;i++)logTask(k,id,{ok:true,first:true});out.six_first=prog(k,id).lvl;
reset(id);for(let i=0;i<5;i++)logTask(k,id,{ok:true,first:true});out.five_first=prog(k,id).lvl;
reset(id);for(let i=0;i<11;i++){logTask(k,id,{ok:false});logTask(k,id,{ok:true,first:false,half:true})}out.after11retry={lvl:prog(k,id).lvl,n:prog(k,id).n};
reset(id);for(let i=0;i<6;i++){logTask(k,id,{ok:false});logTask(k,id,{ok:true,first:false,half:true})}out.after6retry={lvl:prog(k,id).lvl,n:prog(k,id).n};
reset(id);for(let i=0;i<12;i++){logTask(k,id,{ok:false});logTask(k,id,{ok:true,first:false})}out.after12retry_full={lvl:prog(k,id).lvl,n:prog(k,id).n};
reset(id);const g=prog(k,id);g.lvl=30;for(let i=0;i<20;i++)logTask(k,id,{ok:true,first:true});out.cap30=prog(k,id).lvl;
reset(id);let s=0;for(let i=0;i<10;i++)s+=logTask(k,id,{ok:true,first:true});out.starsPerAct=s;
const r=rec(k);r.stars=0;r.starBy={};let t=0;const ids=Object.keys(ACT).filter(x=>ACT[x].subj!=='Quran').slice(0,12);ids.forEach(x=>{for(let i=0;i<3;i++)t+=logTask(k,x,{ok:true,first:true})});out.starsPerDay=t;
r.stars=0;r.starBy={};r.starKeys=[];out.keyed=[award(k,1,'memory','q1'),award(k,1,'memory','q1'),award(k,1,'memory','q2')];
// level-bar rendering with half steps
reset(id);go('play',{},false,true);openAct(id);const gg=prog(k,id);gg.n=5.5;const lv=document.querySelector('.lvl');
out.dots_at_5_5=null;try{const h=`${[0,1,2,3,4,5].map(i=>i<gg.n?1:0).join('')}`;out.dots_at_5_5=h}catch(e){}
return JSON.stringify(out)})()"""
with sync_playwright() as pw:
    srv,b=boot(pw);a=app(b)
    a.goto('/?testfamily=1',1500)
    print(a.q(T)); print(a.errs)
    a.close();b.close()
