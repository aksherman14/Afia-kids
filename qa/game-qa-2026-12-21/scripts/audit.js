(()=>{
const out=[];const add=(bank,path,issue,detail)=>out.push({bank,path,issue,detail:String(detail).slice(0,240)});
const norm=s=>String(s==null?'':s).trim().toLowerCase().replace(/\s+/g,' ');
const txt=v=>typeof v==='string'?v:(v&&typeof v==='object'&&v.en!=null?v.en:JSON.stringify(v));
let nItems={};
function chkQ(bank,path,it){
  nItems[bank]=(nItems[bank]||0)+1;
  let opts,ci;
  if(Array.isArray(it.a)&&it.a.length>1){opts=it.a;ci=0}
  else if(Array.isArray(it.o)&&typeof it.r==='number'){opts=it.o;ci=it.r}
  else if(Array.isArray(it.o)&&it.a!=null&&!Array.isArray(it.a)){opts=it.o;ci=it.o.findIndex(x=>norm(txt(x))===norm(txt(it.a)));if(ci<0)add(bank,path,'answer not among options',txt(it.a)+' | '+it.o.map(txt).join(' / '))}
  else return;
  if(!it.q||!String(txt(it.q)).trim())add(bank,path,'empty question','');
  if(ci<0||ci>=opts.length){add(bank,path,'answer index out of range',ci);return}
  const t=opts.map(x=>norm(txt(x)));
  if(t.some(x=>!x))add(bank,path,'empty option',t.join(' / '));
  const dup=t.filter((x,i)=>t.indexOf(x)!==i);if(dup.length)add(bank,path,'duplicate option',dup.join(' / ')+' :: '+txt(it.q));
  // giveaway: correct strictly longest by >40% and >15 chars
  const L=opts.map(x=>txt(x).length),c=L[ci],others=L.filter((_,i)=>i!==ci),mx=Math.max(...others);
  if(opts.length>=3&&c>mx*1.4&&c-mx>15)add(bank,path,'correct option is conspicuously longest',`${c} vs ${mx} :: ${txt(it.q)} => ${txt(opts[ci])}`);
  // "all/none of the above" style
  if(t.some(x=>/all of the above|none of the above|both/i.test(x)))add(bank,path,'"of the above"/"both" option (breaks when shuffled)',t.join(' / '));
  if(opts.length<2)add(bank,path,'fewer than 2 options','');
}
function walk(bank,v,path,depth){if(depth>6||v==null)return;
  if(Array.isArray(v)){v.forEach((x,i)=>walk(bank,x,path+'['+i+']',depth+1));return}
  if(typeof v==='object'){if(('q' in v)&&(Array.isArray(v.a)||Array.isArray(v.o)))chkQ(bank,path,v);
    for(const k of Object.keys(v)){if(k==='a'||k==='o')continue;const x=v[k];if(x&&typeof x==='object')walk(bank,x,path+'.'+k,depth+1)}}}
const banks=['SCIENCE','SCI_ISLAM','QURANQ','READING','READING_QUIZ','READING_PRACTICE','STORYQ','HJ_Q','ORB_Q','WC_Q','MW_Q','FQT','RBANK','TL_SETS','FOOD_CHAINS','ORDER_SETS','DEFS','WH_DEFS','JOBS','LR_T','DATADETECTIVE_T','REDLANTERN_T','MINICROSSWORD_DEF','K14','CI_ITEMS','PL_SCI','RKSCI'];
for(const b of banks){let v;try{v=eval(b)}catch(e){add(b,'','bank not defined in build','');continue}walk(b,v,b,0)}
// duplicate question text within a bank-band
for(const b of ['SCIENCE','QURANQ']){let v;try{v=eval(b)}catch(e){continue}for(const k of Object.keys(v)){const arr=v[k];if(!Array.isArray(arr))continue;const seen={};arr.forEach((it,i)=>{const q=norm(txt(it.q));if(seen[q]!=null)add(b,`${b}[${k}][${i}]`,'duplicate question in same band','first at '+seen[q]+' :: '+q);else seen[q]=i})}}
// timelines / food chains: order keys
try{for(const [band,sets] of Object.entries(TL_SETS))sets.forEach((s,i)=>{nItems.TL_order=(nItems.TL_order||0)+1;const ys=s.items.map(x=>x.y);if(new Set(ys).size!==ys.length)add('TL_SETS',`TL_SETS[${band}][${i}] ${s.id}`,'tied order keys -> ambiguous correct order',ys.join(','));if(s.items.length<3)add('TL_SETS',s.id,'fewer than 3 items',s.items.length)})}catch(e){add('TL_SETS','','err',e)}
try{const fc=FOOD_CHAINS;walk('FOOD_CHAINS_raw',fc,'FOOD_CHAINS',0);const flat=JSON.stringify(fc).slice(0,0)}catch(e){}
// vocab: images, sacred leakage, translations
try{VOCAB.forEach((w,i)=>{nItems.VOCAB=(nItems.VOCAB||0)+1;for(const l of['en','uz','ru','ar'])if(!w[l])add('VOCAB',`VOCAB[${i}] ${w.en}`,'missing translation',l);
 const s=VOCAB.filter(x=>x!==w&&norm(x.en)===norm(w.en));if(s.length)add('VOCAB',w.en,'duplicate English word','')});
 const sac=(typeof VOCAB_SACRED!=='undefined'?VOCAB_SACRED:[]).map(x=>norm(x.en));VOCAB.forEach(w=>{if(sac.includes(norm(w.en)))add('VOCAB',w.en,'sacred word also in VOCAB (could be a wrong option)','')});
 for(const l of['uz','ru','ar']){const m={};VOCAB.forEach(w=>{const k=norm(w[l]);if(!k)return;(m[k]=m[k]||[]).push(w.en)});for(const[k,v]of Object.entries(m))if(v.length>1)add('VOCAB',l+':'+k,'two English words share one translation (wrong-option collision)',v.join(', '))}
}catch(e){add('VOCAB','','err',e)}
// STORYQ positional spread
try{const pos=[0,0,0,0];for(const s of Object.values(STORYQ))for(const lv of Object.values(s))lv.forEach(q=>pos[q.r]=(pos[q.r]||0)+1);add('STORYQ','*','info: correct-position distribution',pos.join(','))}catch(e){}
return JSON.stringify({out,nItems});
})()
