import sys,json,os;sys.path.insert(0,'/home/claude/qawork');os.environ['QPORT']='8816'
from h import *
JS=r"""(()=>{const txt=v=>typeof v==='string'?v:(v&&v.en)||'';const res={};
function walk(b,v,d){if(!v||d>6)return;if(Array.isArray(v))return v.forEach(x=>walk(b,x,d+1));if(typeof v==='object'){if('q' in v&&(Array.isArray(v.a)||Array.isArray(v.o))){let o,ci;if(Array.isArray(v.a)&&v.a.length>1){o=v.a;ci=0}else if(Array.isArray(v.o)&&typeof v.r==='number'){o=v.o;ci=v.r}else return;
 const L=o.map(x=>txt(x).length);const m=Math.max(...L);const R=res[b]=res[b]||{n:0,longest:0,exp:0};R.n++;if(L[ci]===m&&L.filter(x=>x===m).length===1)R.longest++;R.exp+=1/o.length}
 for(const k of Object.keys(v))if(k!=='a'&&k!=='o')walk(b,v[k],d+1)}}
for(const b of ['SCIENCE','QURANQ','READING','READING_QUIZ','STORYQ'])walk(b,eval(b),0);
for(const k in res){res[k].rate=+(res[k].longest/res[k].n).toFixed(2);res[k].chance=+(res[k].exp/res[k].n).toFixed(2)}return JSON.stringify(res)})()"""
with sync_playwright() as pw:
    srv,b=boot(pw);a=app(b);a.goto('/?testfamily=1',1500);print(a.q(JS))
