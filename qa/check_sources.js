// Source-evidence check (Ali's source policy, Dec 22 2026). Run: node qa/check_sources.js
// Every vocabulary word in VOCAB (data.js + content/vocab.js), IWORDS (tiny.js) and the Language Explorer word list
// (content/worldlangs.js) must have an entry in sources/vocab-sources.json for each language it shows (uz, ru, ar, zh).
// An entry must name an approved dictionary and either an exact entry URL / book page, or status "pending".
// Fails (exit 1) on a missing entry, an unapproved dictionary, or a non-pending entry with no URL/page,
// or when an entry records a word that no longer matches the app's word (so changed words need fresh evidence).
const fs=require('fs'),vm=require('vm'),path=require('path');
const R=path.join(__dirname,'..'),S=path.join(R,'src')+'/';
const P=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='length'?0:P,apply:()=>P,construct:()=>P});
const ctx={console,document:P,window:P,localStorage:P,navigator:P,location:P,setTimeout:()=>0};vm.createContext(ctx);
vm.runInContext('{'+['data.js','content/vocab.js'].map(f=>fs.readFileSync(S+f,'utf8')).join('\n;\n')+'\n;globalThis.__V=VOCAB}',ctx);
const T4=(en,uz,ru,ar)=>({en,uz,ru,ar});
const tiny=fs.readFileSync(S+'tiny.js','utf8');
const IW=eval(tiny.match(/const IWORDS=\[[\s\S]*?\]\];/)[0].replace('const IWORDS=','(').replace(/;$/,')'));
const wl=fs.readFileSync(S+'content/worldlangs.js','utf8');
const line=n=>wl.match(new RegExp('const '+n+'=[^\\n]*'))[0].replace('const ','');
let WL_WK,WL_WPY,WL_W;eval(line('WL_WK'));eval(line('WL_WPY'));
const i0=wl.indexOf('const WL_W={');eval(wl.slice(i0,wl.indexOf('\nconst ',i0+1)).replace('const ',''));
const words={};const add=(en,o)=>{const k=en.toLowerCase();words[k]=words[k]||{};for(const l of ['uz','ru','ar','zh'])if(o[l]){(words[k][l]=words[k][l]||new Set()).add(o[l])}};
ctx.__V.forEach(w=>add(w.en,w));IW.forEach(w=>add(w[1].en,w[1]));
WL_WK.forEach((k,i)=>add(k,{uz:WL_W.uz.split('|')[i],ru:WL_W.ru.split('|')[i],ar:WL_W.ar.split('|')[i],zh:WL_W.zh.split('|')[i]}));
const man=JSON.parse(fs.readFileSync(path.join(R,'sources/vocab-sources.json'),'utf8'));
const APPROVED={uz:['Butayev 2013','Zangori Kema'],ru:['Cambridge English–Russian','Oxford Russian Dictionary 4th ed.'],ar:['Cambridge English–Arabic','Oxford Arabic Dictionary'],zh:['Cambridge English–Chinese (Simplified)','Cambridge English–Chinese (Traditional)','Oxford Chinese Dictionary']};
const err=[];const tally={};
for(const [en,ls] of Object.entries(words))for(const [l,set] of Object.entries(ls)){
 const e=(man.words[en]||{})[l];tally[l]=tally[l]||{verified:0,pending:0,differs:0};
 if(!e){err.push(`missing source: ${en} [${l}]`);continue}
 if(!APPROVED[l].includes(e.dict))err.push(`unapproved dictionary for ${en} [${l}]: ${e.dict}`);
 if(e.status!=='pending'&&!e.ref)err.push(`no entry URL/page for ${en} [${l}]`);
 for(const w of set)if(!(e.app||[]).includes(w))err.push(`app word changed since its source was recorded: ${en} [${l}] "${w}" (recorded: ${(e.app||[]).join(', ')})`);
 tally[l][e.status]=(tally[l][e.status]||0)+1}
console.log('vocabulary sources by language:',JSON.stringify(tally));
if(err.length){console.log(err.length+' problem(s):\n'+err.join('\n'));process.exit(1)}
console.log('OK: every vocabulary word has an approved source entry (pending entries are listed in sources/vocab-sources.json).');
