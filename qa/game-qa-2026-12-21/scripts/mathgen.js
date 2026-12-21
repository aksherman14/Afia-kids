(()=>{const bad=[];const cnt={};let n=0;
const val=s=>{s=String(s).replace(/−/g,'-').replace(/[¢$,]/g,'');if(/^-?\d+\/-?\d+$/.test(s)){const[a,b]=s.split('/').map(Number);return a/b}const m=s.match(/^(-?\d+) (\d+)\/(\d+)$/);if(m)return +m[1]+(+m[2]/+m[3])*(m[1].startsWith('-')?-1:1);return Number(s)};
for(let g=0;g<=12;g++)for(const lv of [1,10,11,20,21,30])for(let k=0;k<300;k++){n++;let q,it;try{q=genMath(g,lv);it=mathChoices(q)}catch(e){bad.push({g,lv,issue:'generator threw',d:String(e)});continue}
 const key=g+'|'+(q.skill||'');cnt[key]=(cnt[key]||0)+1;
 const add=(issue,d)=>{if(bad.filter(b=>b.issue===issue&&b.key===key).length<3)bad.push({g,lv,key,issue,q:it.q,o:it.o,r:it.r,ans:q.ans,d})};
 if(it.r<0||it.r>=it.o.length)add('correct answer not among options');
 if(it.o.length<2)add('fewer than 2 options');
 if(new Set(it.o).size!==it.o.length)add('duplicate option text');
 const vs=it.o.map(val);if(vs.every(isFinite)&&new Set(vs.map(v=>+v.toFixed(9))).size!==vs.length)add('two options with equal value (equivalent answer shown as wrong)');
 if(/undefined|NaN|Infinity|null/.test(it.q+it.o.join('|')))add('undefined/NaN in text');
 if(it.o.some(o=>/\.\d{4,}/.test(o)))add('float artifact in option');
 if(g<=2&&it.o.some(o=>/^[−-]/.test(o)))add('negative option for K-2');
 if(typeof q.ans==='number'&&!Number.isFinite(q.ans))add('non-finite answer');
 // arithmetic oracle
 const qs=String(it.q).replace(/−/g,'-').replace(/×/g,'*').replace(/÷/g,'/');let m;
 if((m=qs.match(/^(-?\d+(?:\.\d+)?) ([-+*/]) (-?\d+(?:\.\d+)?) = \?$/))){const want=eval(m[1]+m[2]+'('+m[3]+')');if(Math.abs(want-val(it.o[it.r]))>1e-6)add('arithmetic answer key wrong',want);if(m[2]==='/'&&!Number.isInteger(want)&&g<5)add('non-integer division for young grade',want)}
 if((m=qs.match(/^(\d+) \+ \? = (\d+)$/))){if(+m[2]-+m[1]!==val(it.o[it.r]))add('missing-addend key wrong')}
 if((m=qs.match(/Which number is bigger: (\d+) or (\d+)\?/))){if(m[1]===m[2])add('compare: equal numbers');if(Math.max(+m[1],+m[2])!==val(it.o[it.r]))add('compare key wrong')}
 if((m=qs.match(/Round (\d+) to the nearest (\d+)/))){const w=Math.round(+m[1]/+m[2])*+m[2];if(w!==val(it.o[it.r]))add('rounding key wrong',w)}
 if((m=qs.match(/one (after|before) (\d+)/))){const w=+m[2]+(m[1]==='after'?1:-1);if(w!==val(it.o[it.r]))add('one more/less key wrong',w)}
}
return JSON.stringify({n,bad,skills:Object.keys(cnt).length})})()
