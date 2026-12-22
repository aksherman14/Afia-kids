// qa/test_qaida.js — checks for the Noorani Qaida path (src/content/qaida.js, src/content/qaida_words.js, src/g/qaida.js).
// Run: NODE_PATH=<dir with jsdom> node qa/test_qaida.js   (jsdom 24+). Exit code 1 on any failure.
// What it checks: data shape and 4 languages; every Quran word matches sources/qaida-sources.json (two Quran texts);
// no quiz ever shows Quran text; no device voice or microphone; clip ids unique and listed in reviews/qaida/recordings.md;
// children cannot see the path before both sign-offs; every lesson and quiz renders.
const fs=require('fs'),path=require('path');const {JSDOM}=require('jsdom');
const R=path.join(__dirname,'..');const rd=f=>fs.readFileSync(path.join(R,f),'utf8');
let fails=0,checks=0;const ok=(c,m)=>{checks++;if(!c){fails++;console.log('FAIL',m)}};
const G_SRC=rd('src/g/qaida.js'),C_SRC=rd('src/content/qaida.js'),W_SRC=rd('src/content/qaida_words.js');
// ---- no device voice, no microphone, no Quran audio streams ----
for(const bad of ['say(','sayBtn(','speechSynthesis','getUserMedia','SpeechRecognition','autoSay','ctx.say','islamic.network'])ok(!G_SRC.includes(bad),'g/qaida.js must not use '+bad);
ok(/G\('qaida'/.test(G_SRC),'activity registered');ok(rd('src/g/EXTRA').split(/\s+/).includes('qaida'),'qaida listed in src/g/EXTRA');
// ---- run the module in a DOM with small stand-ins for the app's helpers ----
const dom=new JSDOM('<!doctype html><html><head></head><body><div id="app"></div></body></html>',{runScripts:'outside-only'});const w=dom.window;
const STUB=`var ACT={};const G=(id,o)=>ACT[id]={kind:'game',...o};const SES={parent:false};let CURP=null;const P=()=>CURP;
const L4=o=>o?(o[(CURP&&CURP.lang)||'en']||o.en||''):'';const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const css=(id,t)=>{if(!document.getElementById(id)){const s=document.createElement('style');s.id=id;s.textContent=t;document.head.appendChild(s)}};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];const save=()=>{};const sfx=()=>{};
const pick=a=>a[Math.floor(Math.random()*a.length)];const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const langAttr=()=>'';const SPK='<svg></svg>';window.__llcTest={};`;
w.eval(STUB+C_SRC+'\n'+W_SRC+'\n'+G_SRC+`\nwindow.QD={ACT,QD_L,QD_LET,QD_WORDS,QD_MUQ,QD_REVIEW,QD_REC,qdSyl,qdId,QD_DL,setP:p=>{CURP=p},SES};`);
const {ACT,QD_L,QD_LET,QD_WORDS,QD_MUQ,QD_REVIEW,QD_REC,qdSyl,qdId,QD_DL,setP,SES}=w.QD;
// ---- data ----
ok(QD_L.length===18&&QD_L.every((L,i)=>L.n===i+1),'18 lessons in order');
for(const L of QD_L)for(const k of ['en','uz','ru','ar'])ok(L.t[k]&&L.d[k],`lesson ${L.n} has title and text in ${k}`);
ok(QD_LET.length===29&&new Set(QD_LET.map(x=>x[0])).size===29,'29 letters, no repeats');
const SRC=JSON.parse(rd('sources/qaida-sources.json'));const srcW=new Map(SRC.words.map(x=>[`${x.lesson}|${x.w}|${x.s}:${x.a}:${x.i}`,x]));
const ALLOWED=new Set([...'ءآأؤإئابةتثجحخدذرزسشصضطظعغفقكلمنهوىي'].concat(['\u064B','\u064C','\u064D','\u064E','\u064F','\u0650','\u0651','\u0652','\u0670','\u06E5','\u06E6','\u0671','\u0653']));
const quranStrings=new Set();let nW=0;
for(const L of QD_L){const ws=QD_WORDS[L.n]||[];if(L.k.includes('words'))ok(ws.length>=5,`lesson ${L.n} has at least 5 practice words`);
 const seen=new Set();for(const [wd,s,a,i] of ws){nW++;quranStrings.add(wd);ok(!seen.has(wd),`lesson ${L.n}: ${wd} listed once`);seen.add(wd);
  ok(s>=78&&s<=114,`${wd}: from Juz ʿAmma`);const e=srcW.get(`${L.n}|${wd}|${s}:${a}:${i}`);ok(e&&e.tanzil===true&&e.quranenc===true,`${wd} ${s}:${a}:${i} matches both Quran texts in sources/qaida-sources.json`);
  ok(e&&e.status&&/pending|signed/.test(e.status),`${wd} has a review status`);
  ok([...wd].every(c=>ALLOWED.has(c)),`${wd}: only marks the lessons teach`);ok(!wd.startsWith('\u0671'),`${wd}: does not start with hamzat al-wasl`);
  ok(!/^.[\u064B-\u0650]*\u0651/.test(wd),`${wd}: does not start with a shaddah letter`);
  ok(!/لله|^[وفل]?رب/.test(wd.replace(/[\u064B-\u0652\u0670]/g,'')),`${wd}: not the Name of Allah or rabb (kept out of drills)`)}}
ok(SRC.words.length===nW,'sources list exactly the words the app shows');
for(const m of QD_MUQ){quranStrings.add(m[0]);ok(SRC.muqattaat.some(x=>x.text===m[0]&&x.s===m[1]&&x.a===m[2]&&x.tanzil&&x.quranenc),`opening letters ${m[0]} ${m[1]}:${m[2]} in sources`)}
// ---- clip ids: unique and listed for the reciter ----
const ids=[...QD_LET.map(x=>qdId.n(x[0])),...QD_MUQ.map(qdId.m),...Object.values(QD_WORDS).flat().map(qdId.w)];
for(const L of QD_L)if(L.dr)for(const x of QD_DL)for(const k of L.dr)for(const [s] of qdSyl[k](x[0]))ids.push(qdId.s(s));
const uniq=[...new Set(ids)];const REC=rd('reviews/qaida/recordings.md');
for(const id of uniq)ok(REC.includes('`'+id+'`'),`recording ${id} listed in reviews/qaida/recordings.md`);
ok([...QD_REC].every(id=>uniq.includes(id)),'every recorded clip belongs to the path');
// ---- children cannot see it before sign-off; parents can preview ----
const kid={role:'child',lang:'en',age:8,quranOK:true,prog:{}},par={role:'parent',lang:'en',prog:{}};
setP(kid);ok(!(QD_REVIEW.scholar&&QD_REVIEW.reciter)?ACT.qaida.hidden===true:ACT.qaida.hidden===false,'hidden from children until both sign-offs');
setP(par);ok(ACT.qaida.hidden===false,'parents can preview');
// ---- every screen renders; quizzes never show Quran text ----
const app=w.document.getElementById('app');let won=0,lost=0;
for(const lang of ['en','uz','ru','ar']){par.lang=lang;par.qd=null;setP(par);
 const ctx={p:par,el:app,win:()=>won++,lose:()=>lost++};ACT.qaida.run(ctx);
 ok(app.querySelectorAll('[data-l]').length===18,`${lang}: lesson list shows 18 lessons`);
 const T=w.__llcTest.qaida;for(let n=1;n<=18;n++){T.lesson(n);ok(app.querySelector('h2')&&app.querySelector('h2').textContent.length>2,`${lang}: lesson ${n} renders`);
  ok(!app.querySelector('[data-say]'),`${lang}: lesson ${n} has no device-voice button`);
  if(n<=2){const ya=[...app.querySelectorAll('.qd-ya')];ok(ya.length>=1&&ya.every(e=>e.textContent==='ي'),`${lang}: lesson ${n} shows Yā with dots (Amiri), owner's choice`);
   ok(/Yā|yo|йа|الياء/.test(app.textContent),`${lang}: lesson ${n} explains the Mushaf's dotless final Yā`)}
  if(QD_L[n-1].k.includes('words'))ok(app.querySelectorAll('.qd-w').length===(QD_WORDS[n]||[]).length,`${lang}: lesson ${n} shows its Quran words`);
  for(let r=0;r<(lang==='en'?150:20);r++){const items=T.build(n);ok(items.length===6,`lesson ${n}: 6 questions`);
   for(const it of items){ok(it.r>=0&&it.r<it.o.length,`lesson ${n}: answer index valid`);ok(new Set(it.o).size===it.o.length,`lesson ${n}: no repeated options (${it.o.join(' | ')})`);
    ok(it.o.length>=3,`lesson ${n}: at least 3 options`);
    const shown=[it.q,it.big||'',...it.o,it.ex||''].join(' ');for(const q of quranStrings)ok(!shown.includes(q),`lesson ${n}: quiz shows no Quran text (${q})`)}}}}
// a full quiz pass through the screen
par.lang='en';setP(par);ACT.qaida.run({p:par,el:app,win:()=>won++,lose:()=>lost++});w.__llcTest.qaida.lesson(4);app.querySelector('#qdq').click();
for(let q=0;q<6;q++){const btns=[...app.querySelectorAll('.qd-o')];const it=null;let clicked=false;
 for(const b of btns){b.click();if(app.querySelector('.qd-o.ok')){clicked=true;break}}ok(clicked,'quiz: a right answer exists');app.querySelector('#qdnx').click()}
ok(won+lost===1,'quiz ends with one result');
console.log(`${checks-fails}/${checks} checks passed`);if(fails)process.exit(1);
