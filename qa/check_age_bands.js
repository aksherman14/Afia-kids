// qa/check_age_bands.js — checks src/content/agebands.js without a browser.
// Usage: node qa/check_age_bands.js   (exit 1 on any failure)
// Checks: bands cover ages 2–18 with no gaps; reading limits grow band by band; every activity in src has a row
// in ACT_AGE; every row is a real activity with a sane range; from age 12 up no more than TEEN_PLAY_MAX play games.
const fs=require('fs'),path=require('path'),vm=require('vm');
const SRC=path.join(__dirname,'..','src');
const ctx={};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(SRC,'content','agebands.js'),'utf8')+
 ';this.AGE_BANDS=AGE_BANDS;this.ACT_AGE=ACT_AGE;this.TEEN_PLAY_MAX=TEEN_PLAY_MAX;this.ageBandOf=ageBandOf;this.STORY_LEVEL_BANDS=STORY_LEVEL_BANDS;',ctx);
const {AGE_BANDS,ACT_AGE,TEEN_PLAY_MAX,ageBandOf,STORY_LEVEL_BANDS}=ctx;
let fail=0;const bad=(m)=>{fail++;console.log('FAIL',m)};const ok=m=>console.log('ok  ',m);
// 1. bands
for(let a=2;a<=18;a++){const b=AGE_BANDS.filter(x=>a>=x.lo&&a<=x.hi);if(b.length!==1)bad(`age ${a} is in ${b.length} bands`)}
ok('every age 2–18 is in exactly one band');
for(let i=1;i<AGE_BANDS.length;i++){const p=AGE_BANDS[i-1].read,c=AGE_BANDS[i].read;
 if(!(c.story[0]>=p.story[0]&&c.story[1]>=p.story[1]))bad(`${AGE_BANDS[i].id} story length is not longer than ${AGE_BANDS[i-1].id}`);
 if(!(c.total[1]>=p.total[1]))bad(`${AGE_BANDS[i].id} total length is not longer than ${AGE_BANDS[i-1].id}`);
 if(!(AGE_BANDS[i].tools.length>=AGE_BANDS[i-1].tools.length))bad(`${AGE_BANDS[i].id} has fewer tools than ${AGE_BANDS[i-1].id}`)}
AGE_BANDS.forEach(b=>{if(b.read.story[0]>b.read.story[1]||b.read.total[0]>b.read.total[1])bad(`${b.id} has a min above its max`);if(b.tools.includes('tts'))bad(`${b.id} lists device voice`)});
ok('reading limits and tools grow with age');
const allBands=Object.values(STORY_LEVEL_BANDS).flat().sort().join();
if(allBands!==AGE_BANDS.map(b=>b.id).sort().join())bad('STORY_LEVEL_BANDS does not cover every band once');
// 2. activities defined in src
const ids=new Set();
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).forEach(e=>{const f=path.join(d,e.name);if(e.isDirectory())return walk(f);if(!f.endsWith('.js'))return;
 const t=fs.readFileSync(f,'utf8');
 for(const re of [/\b(?:G|AG)\('([a-z0-9]+)'/g,/\bACT\.([a-z0-9]+)\s*=\s*\{/g,/\bACT\[['"]([a-z0-9]+)['"]\]\s*=/g])for(const m of t.matchAll(re))ids.add(m[1])});
walk(SRC);
// the shared helper names themselves are not activities
['id'].forEach(x=>ids.delete(x));
// only files that the build includes count (src/g files listed in g/EXTRA or the built-in GAMES list)
const built=new Set(('garage trails memory spelling balance bakery rocket market camel sudoku hanoi patterns timeline foodchain circuit plantlab snake archery stack merge '+fs.readFileSync(path.join(SRC,'g','EXTRA'),'utf8')).split(/\s+/).filter(Boolean));
const gfile=id=>fs.existsSync(path.join(SRC,'g',id+'.js'));
const missing=[...ids].filter(id=>!ACT_AGE[id]&&!(gfile(id)&&!built.has(id)));
if(missing.length)bad('activities with no age row (hidden from children until added): '+missing.join(', '));else ok(`all ${ids.size} activities found in src have an age row`);
const extra=Object.keys(ACT_AGE).filter(id=>!ids.has(id));
if(extra.length)console.log('warn','age rows with no activity found by the scanner: '+extra.join(', '));
// 3. ranges and types
Object.entries(ACT_AGE).forEach(([id,r])=>{const [t,lo,hi]=r;if(!['L','P'].includes(t))bad(`${id} type ${t}`);if(!(lo>=2&&hi<=18&&lo<=hi))bad(`${id} range ${lo}-${hi}`)});
ok('every row has type L or P and a range inside 2–18');
// 4. teen play cap
for(let a=12;a<=18;a++){const p=Object.entries(ACT_AGE).filter(([,[t,lo,hi]])=>t==='P'&&a>=lo&&a<=hi).map(([id])=>id);
 if(p.length>TEEN_PLAY_MAX)bad(`age ${a} has ${p.length} play games: ${p.join(', ')}`)}
ok(`ages 12–18 have at most ${TEEN_PLAY_MAX} play games`);
// 5. table by band
const rows=Object.entries(ACT_AGE).map(([id,[t,lo,hi]])=>[id,t,AGE_BANDS.filter(b=>lo<=b.hi&&hi>=b.lo).map(b=>b.label)]);
if(process.argv.includes('--table'))rows.forEach(r=>console.log(r[0].padEnd(20),r[1],r[2].join(' · ')));
console.log(fail?`${fail} problem(s)`:'all age-band checks pass');process.exit(fail?1:0);
