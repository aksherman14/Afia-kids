// Content standard check (v1, Dec 22 2026). Run: node qa/check_content.js        (checks; exits 1 if src/content/zpending.js is out of date)
//                                              node qa/check_content.js --write (regenerates src/content/zpending.js, then rebuild)
// Needs a built index.html (python3 tools/rebuild.py <V> sw). The standard itself is written out in CONTRIBUTING.md.
// Every item in the app (activity, story, prophet story, career, sport, dua) must either be in the baseline list in
// sources/content-items.json (items that were already in the app on Dec 22 2026) or be declared there in "items" and meet the standard.
// Items that fail are NOT a build error: they are listed in zpending.js, hidden from children, and shown to parents as pending.
const fs=require('fs'),vm=require('vm'),path=require('path');
const R=path.resolve(__dirname,'..');
const META=JSON.parse(fs.readFileSync(R+'/sources/content-items.json','utf8'));
const BANDS={'0-6':[0,5],'6-8':[6,7],'8-12':[8,11],'12-14':[12,13],'14-16':[14,15],'16-18':[16,18]};
const LANGS=['en','uz','ru','ar'];

// ---- load the built app in a sandbox and read its item lists (same approach as the activity extractor) ----
const h=fs.readFileSync(R+'/index.html','utf8');
const code=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).sort((a,b)=>b.length-a.length)[0];
const P=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='length'?0:P,apply:()=>P,construct:()=>P});
const ctx={console:{log(){},warn(){},error(){}},document:P,window:P,localStorage:{getItem:()=>null,setItem(){},removeItem(){}},navigator:{userAgent:'',serviceWorker:P},location:{hash:'',search:'',href:'http://localhost/'},setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,requestAnimationFrame:()=>0,addEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}}),fetch:()=>new Promise(()=>{}),Image:function(){},Audio:function(){},history:P,screen:P,performance:{now:()=>0},speechSynthesis:P};
ctx.window=ctx;vm.createContext(ctx);
const tail=';try{globalThis.__C={act:Object.keys(ACT),actMeta:Object.fromEntries(Object.entries(ACT).map(([k,a])=>[k,{subj:a.subj,ages:a.ages}])),cats:Object.keys(CAT_INFO),'+
 'story:STORIES.map(s=>s.id),prophet:PROPHETS.map(s=>s.id),job:JOBS.map(j=>j.id),sport:SPORTS.map(s=>s.id),dua:DUAS.map(d=>d.id),hasClip}}catch(e){globalThis.__CE=e.message}';
const end=code.lastIndexOf('}');
ctx.__G=new Proxy({},{has:(t,k)=>typeof k==='string'&&!['globalThis','__C','__CE'].includes(k)&&!(k in globalThis),get:(t,k)=>k===Symbol.unscopables?undefined:(k in ctx?ctx[k]:P),set:(t,k,v)=>{ctx[k]=v;return true}});
try{vm.runInContext('with(__G){'+code.slice(0,end)+tail+code.slice(end)+'}',ctx)}catch(e){}
const C=ctx.__C;if(!C){console.error('Could not read the app ('+(ctx.__CE||'load failed')+'). Rebuild index.html first.');process.exit(2)}

// ---- the standard ----
const keysInApp=[...C.act.map(x=>'act:'+x),...C.story.map(x=>'story:'+x),...C.prophet.map(x=>'prophet:'+x),...C.job.map(x=>'job:'+x),...C.sport.map(x=>'sport:'+x),...C.dua.map(x=>'dua:'+x)];
const inApp=new Set(keysInApp);
const base=new Set(Object.entries(META.baseline||{}).flatMap(([k,ids])=>ids.map(id=>k+':'+id)));
const isSrc=s=>typeof s==='string'?(/^https:\/\/\S+\.\S+/.test(s)||s.trim().length>=8):(s&&typeof s==='object'&&(s.url||s.book||s.title));
const artOK=f=>typeof f==='string'&&/^(art|art-[a-z0-9-]+)\//.test(f)&&/\.(webp|png|svg|jpg)$/.test(f)&&fs.existsSync(path.join(R,f));
function check(key,m){const why=[];const[kind,id]=key.split(':');
 if(!inApp.has(key))why.push('not found in the app');
 const ages=Array.isArray(m.ages)&&m.ages.length===2&&m.ages[0]<=m.ages[1]&&m.ages[0]>=0&&m.ages[1]<=18?m.ages:null;
 if(!ages)why.push('ages missing (need [min,max] within 0-18)');
 // placement: activities must sit in a real category with an age range in the app; other kinds name where they live
 if(kind==='act'){const a=C.actMeta[id]||{};if(!C.cats.includes(a.subj))why.push('placement: category "'+(a.subj||'?')+'" is not a real category');
  if(!a.ages)why.push('placement: no age range in the app (add it to AGE_FIT)');
  else if(ages&&(a.ages[0]!==ages[0]||a.ages[1]!==ages[1]))why.push('placement: app ages '+a.ages.join('-')+' differ from declared '+ages.join('-'))}
 else if(!m.placement)why.push('placement missing (where it appears, e.g. "Read > Prophets")');
 const need=ages?Object.entries(BANDS).filter(([,r])=>r[0]<=ages[1]&&r[1]>=ages[0]).map(([b])=>b):[];
 const langs=(m.langs||['en']).filter(l=>LANGS.includes(l));
 for(const b of need){const e=(m.bands||{})[b];if(!e){why.push('band '+b+': no entry');continue}
  if(!artOK(e.art))why.push('band '+b+': art missing or file not found ('+(e.art||'none')+')');
  for(const l of langs){const t=e.text&&(typeof e.text==='string'?(l==='en'?e.text:null):e.text[l]);
   if(!t||!String(t).trim()){why.push('band '+b+': '+l+' text missing');continue}
   if(!C.hasClip(t,l))why.push('band '+b+': '+l+' Read me recording missing')}}
 for(const [l,t] of (m.lines||[]))if(!C.hasClip(t,l))why.push('recording missing: '+l+' "'+String(t).slice(0,40)+'"');
 if(!Array.isArray(m.sources)||!m.sources.length||!m.sources.every(isSrc))why.push('sources missing or unreadable');
 if(typeof m.islamic!=='boolean')why.push('islamic flag missing (true or false)');
 else if(m.islamic&&!['pending','approved'].includes(m.scholar))why.push('islamic item needs scholar: "pending" or "approved"');
 return why}

const items=META.items||{};const pending={},scholar=[];
for(const key of keysInApp){if(base.has(key))continue;if(!items[key]){pending[key]=['not declared in sources/content-items.json'];continue}
 const w=check(key,items[key]);if(w.length)pending[key]=w;else if(items[key].islamic&&items[key].scholar!=='approved')scholar.push(key)}
for(const key of Object.keys(items))if(!inApp.has(key)&&!pending[key])pending[key]=check(key,items[key]);
const gone=[...base].filter(k=>!inApp.has(k));

const out='// GENERATED by qa/check_content.js --write. Do not edit. Items here are hidden from children and listed to parents as pending.\n'+
 'const CONTENT_PENDING='+JSON.stringify(Object.fromEntries(Object.entries(pending).filter(([k])=>inApp.has(k)).sort()),null,0)+';\n'+
 'const CONTENT_SCHOLAR='+JSON.stringify(scholar.sort())+';\n';
const F=R+'/src/content/zpending.js';const cur=fs.existsSync(F)?fs.readFileSync(F,'utf8'):'';
console.log('Items in app: '+keysInApp.length+' (baseline '+[...base].filter(k=>inApp.has(k)).length+', declared '+Object.keys(items).length+')');
for(const [k,w] of Object.entries(pending))console.log('PENDING '+k+': '+w.join('; '));
if(scholar.length)console.log('Scholar check before launch: '+scholar.join(', '));
if(gone.length)console.log('Note: '+gone.length+' baseline items are no longer in the app: '+gone.slice(0,10).join(', ')+(gone.length>10?' …':''));
if(process.argv.includes('--write')){fs.writeFileSync(F,out);console.log('Wrote src/content/zpending.js. Rebuild index.html now.');process.exit(0)}
if(cur!==out){console.error('FAIL: src/content/zpending.js is out of date. Run: node qa/check_content.js --write, then rebuild.');process.exit(1)}
console.log('OK: content standard check is up to date ('+Object.keys(pending).length+' pending).');
