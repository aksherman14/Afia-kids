// qa/test_order.js — learning order (src/content/steps.js) and the three activities added with it: Understand Arabic, Reading Ladder, Flashcards.
// Run: NODE_PATH=<dir with jsdom> node qa/test_order.js   (needs a built index.html; jsdom 24+). Exit code 1 on any failure.
// Checks: every activity has a place; letters come before reading, words before sentences; the category and room pages follow the steps; old progress is
// untouched; every lesson, rung and card renders and can be finished in all four languages; every practice question has one right answer; no Quran text.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');const R=path.join(__dirname,'..')+path.sep;
let fails=0,checks=0;const ok=(c,m)=>{checks++;if(!c){fails++;console.log('FAIL',m)}};
let h=fs.readFileSync(R+'index.html','utf8');const at=h.lastIndexOf('}</script>');h=h.slice(0,at)+';window.__QAe=function(s){return eval(s)};window.__llcTest={};'+h.slice(at);
const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.detail&&e.detail.stack||e.message).slice(0,300)));vc.on('error',(...a)=>errs.push(a.map(x=>String(x&&x.stack||x)).join(' ').slice(0,300)));
const dom=new JSDOM(h,{runScripts:'dangerously',url:'http://localhost/?app=all&testfamily=1',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){w.matchMedia=()=>({matches:false,addEventListener(){},addListener(){}});w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=()=>{};w.HTMLMediaElement.prototype.play=()=>Promise.resolve();w.HTMLMediaElement.prototype.pause=()=>{};w.HTMLCanvasElement.prototype.getContext=()=>null;w.fetch=()=>new Promise(()=>{});if(!w.structuredClone)w.structuredClone=x=>JSON.parse(JSON.stringify(x))}});
const w=dom.window,q=s=>w.__QAe(s),J=s=>JSON.parse(q(`JSON.stringify(${s})`));

// ---- 1. every activity has exactly one place in its section, and every place is a real activity ----
const acts=J("Object.entries(ACT).map(([id,a])=>[id,a.subj])"),ids=new Set(acts.map(a=>a[0]));
const sec=J("Object.fromEntries(Object.entries(SEC_STEPS).map(([s,g])=>[s,g.flatMap(x=>x[1])]))"),room=J("ROOM_STEPS.flatMap(x=>x[1])");
for(const [id,s] of acts){if(s==='Quran')continue;const l=s==='World languages'?room:sec[s]||[];ok(l.filter(x=>x===id).length===1,`${id} (${s}) needs exactly one place in src/content/steps.js`)}
for(const [s,l] of Object.entries(sec))for(const id of l)ok(ids.has(id),`steps.js ${s}: "${id}" is not an activity`);for(const id of room)ok(ids.has(id),`steps.js rooms: "${id}" is not an activity`);
ok(J("SUBJ_LEARN").length===J("Object.keys(SEC_STEPS)").length+1,'every category is in SUBJ_LEARN');
// titles in four languages
for(const t of J("[...Object.values(SEC_STEPS).flat(),...ROOM_STEPS].map(x=>x[0])"))for(const l of ['en','uz','ru','ar'])ok(t[l],'step title missing '+l+': '+t.en);
// ---- 2. the order itself: what comes first comes first ----
const before=(l,a,b,n)=>ok(l.indexOf(a)>=0&&l.indexOf(b)>=0&&l.indexOf(a)<l.indexOf(b),`${n}: ${a} must come before ${b}`);
for(const [a,b] of [['letters','readladder'],['soundblender','readladder'],['readladder','memory'],['wordhunt','spelling'],['spelling','sentencebuilder']])before(sec.Language,a,b,'Language');
for(const [a,b] of [['letters','readladder'],['qaida','memory'],['wordgarden','phrasebuilder'],['sentencebuilder','arabicpath'],['arabicpath','quranicwords'],['quranicwords','quizlang']])before(room,a,b,'Language rooms');
for(const [a,b] of [['peekcount','beadsnakes'],['rocket','tables'],['tables','linerider']])before(sec.Math,a,b,'Math');before(sec.Reading,'readmatch','readpractice','Reading');before(sec.Coding,'pathbuilder','cipherlab','Coding');
const order=J("Object.keys(ACT)");before(order,'letters','memory','ACT');
const ch=J("STORIES.map(s=>s.id)");before(ch,'prophet','khwarizmi','Stories');const du=J("DUAS.map(d=>d.id)");before(du,'wake','sleep','Duas');
ok(J("[...new Array(114)].map((_,i)=>i+1).sort((a,b)=>surahLearnRank(a)-surahLearnRank(b)).slice(0,4)").join()==='1,114,113,112','surahs to learn start with Al-Fatihah, An-Nas, Al-Falaq, Al-Ikhlas');
// ---- 3. the pages follow the steps, and saved progress stays where it was ----
const kid=(age,lang)=>`(()=>{S.testFamily=true;const k=S.profiles.find(p=>p.role==='child');k.age=${age};k.grade=Math.max(0,${age}-6);k.lang='${lang}';delete k.birth;delete k.dob;k.rooms=['en','uz','ru','ar','more'];k.quranOK=true;SES.pid=k.id;SES.parent=false;return k.id})()`;
q(kid(10,'en'));
if(q("P()&&P().role")==='child'){
 q("P().prog=Object.assign(P().prog||{},{'spelling':{lvl:7,n:20,run:0},'memory@ar':{lvl:4,n:9,run:0}})");
 const box=w.document.createElement('div');w.document.body.appendChild(box);w.__box=box;
 q("VIEWS.room(window.__box,{r:'ar'})");const got=[...box.querySelectorAll('.act .go')].map(b=>b.dataset.id);ok(got.length>4,'Arabic room lists activities');
 ok(JSON.stringify(got)===JSON.stringify([...got].sort((a,b)=>room.indexOf(a)-room.indexOf(b))),'Arabic room is in learning order: '+got.join());
 ok(q("progR(P(),'memory@ar').lvl")===4&&q("prog(P(),'spelling').lvl")===7,'saved levels survive the new order');
 for(const s of Object.keys(sec)){q(`VIEWS.cat(window.__box,{s:${JSON.stringify(s)}})`);const g=[...box.querySelectorAll('.act .go')].map(b=>b.dataset.id);ok(JSON.stringify(g)===JSON.stringify([...g].sort((a,b)=>sec[s].indexOf(a)-sec[s].indexOf(b))),s+' page is in learning order')}
 box.remove()}else ok(false,'test child profile');

// ---- 4. Understand Arabic: data ----
const SA=/[\u0600-\u06FF]/;
for(const L of J("AP_L")){for(const l of ['en','uz','ru','ar'])ok(L.t[l],`lesson ${L.id}: title ${l}`);
 if(L.mix){ok(L.mix.every(id=>J("AP_L").some(x=>x.id===id&&!x.mix)),L.id+': mixes real lessons');continue}
 ok(L.cards.length>=2,L.id+': teaches before it asks');for(const l of ['en','uz','ru','ar'])ok(L.rule[l]&&L.cards.every(c=>c.t[l]),`lesson ${L.id}: rule and cards in ${l}`);
 for(const c of L.cards)for(const x of c.x)ok(SA.test(x[0])&&(c.quiet||x[1]&&x[2]&&x[3]),`lesson ${L.id}: example "${x[0]}" has its meaning in en, uz, ru`);
 for(let r=0;r<4;r++)for(const x of J(`AP_BANK['${L.id}']()`)){const o=x.o.map(y=>typeof y==='string'?y:y.en);ok(o.length>=2&&new Set(o).size===o.length&&o.every(Boolean),`lesson ${L.id}: options must differ: ${o.join(' | ')}`);
  for(const l of ['en','uz','ru'])ok(x.q[l]&&!/undefined|null|NaN/.test(x.q[l]),`lesson ${L.id}: question in ${l}`);ok(x.q.ar||x.arq&&x.arq.ar,`lesson ${L.id}: question in ar`)}}
// grammar guards on every form the practice can show as RIGHT
for(const [id,test,why] of [['al',x=>!(/^ال/.test(x.o[0])&&/[ًٌٍ]$/.test(x.o[0])),'al- and tanween never together'],['dual',x=>/انِ$/.test(x.o[0])&&!/ة/.test(x.o[0]),'dual ends in -ani and opens ة'],['menpl',x=>typeof x.o[0]!=='string'||/(ُونَ|ِينَ)$/.test(x.o[0]),'sound plural ending'],
 ['jarr',x=>/ِ$/.test(x.o[0]),'after a preposition: kasra'],['idafa',x=>!/^ال/.test(x.o[0])&&/ِ$/.test(x.o[0])&&!/[ًٌٍ]/.test(x.o[0]),'idafa: no al- on the first word, kasra on the second'],['inna',x=>/^إِنَّ \S+َ \S+ٌ$/.test(x.o[0]),'after inna: fatha, then tanween damma']])
 for(const x of J(`AP_BANK['${id}']()`))ok(test(x),`${id}: ${why}: ${x.o[0]}`);
// a sun letter always carries its shaddah after al-
for(const a of J("AP_N.map(n=>[n.s,apAl(n)])"))ok(a[0]===/^ال.ّ/.test(a[1]),'sun letter shaddah: '+a[1]);
ok(!/QURAN|SURAH|islamic\.network/.test(fs.readFileSync(R+'src/content/arabicpath.js','utf8').replace(/^\/\/.*$/gm,'')),'Understand Arabic uses no Quran text');

// ---- 5. play all three, by tapping, in every app language ----
function play(id,room,p,step){const el=w.document.createElement('div');w.document.body.appendChild(el);w.__el=el;w.__won=0;w.__lost=0;w.__pp=p;el.dir=room==='ar'?'rtl':'ltr';
 q(`(()=>{const c={p:window.__pp,el:window.__el,id:'${id}',room:${room?`'${room}'`:'null'},tgt:${room?`'${room}'`:'null'},lang:window.__pp.lang,lvl:1,muted:!!window.__pp.muted,win:(m,f,n)=>{window.__won++;window.__msg=m},lose:()=>{window.__lost++},play(){},task(){}};ACT['${id}'].run(c)})()`);ok(el.dir===(p.lang==='ar'?'rtl':'ltr'),`${id} in the ${room} room reads in the child's own direction (${p.lang})`);step(el);el.remove()}
const T=n=>w.__llcTest[n],right=el=>{let n=0;const end=w.__won+w.__lost;while(w.__won+w.__lost===end&&el.querySelector('.pth-o')&&n++<30){const b=el.querySelector('.pth-o button[data-k="0"]');if(!b)break;b.click();const nx=el.querySelector('#pthnx');if(!nx)break;nx.click()}return n};
for(const lang of ['en','uz','ru','ar']){q(kid(12,lang));const p=q("P()");p.arp={done:{}};p.fc={};p.rlad={};
 play('arabicpath','ar',p,el=>{const L=J("AP_L.map(l=>l.id)");ok(el.querySelectorAll('[data-l]').length===L.length,lang+': the whole path is on one page');
  for(const id of L){T('arabicpath').open(q(`AP_L.find(l=>l.id==='${id}')`));let n=0;while(el.querySelector('#pthn')&&n++<8){ok(el.querySelector('.pth-c').textContent.trim().length>20,`${lang} ${id}: card ${n}`);el.querySelector('#pthn').click()}const won=w.__won;const k=right(el);ok(k>=6,`${lang} ${id}: at least six questions (${k})`);ok(w.__won===won+1&&p.arp.done[id],`${lang} ${id}: finishing marks it done`)}
  ok(!/undefined|NaN|\[object/.test(el.textContent),lang+': clean text')});
 // a wrong answer: shows the rule, comes back once more, and lands in the flashcards
 play('arabicpath','ar',p,el=>{const before=Object.keys(p.fc.ar&&p.fc.ar.c||{}).length;T('arabicpath').quiz(q("AP_L.find(l=>l.id==='gender')"));el.querySelector('.pth-o button:not([data-k="0"])').click();ok(el.querySelector('.pth-o button.ok')&&el.querySelectorAll('#pthfb p').length>=2,lang+': a miss shows the answer and the rule');el.querySelector('#pthnx').click();const k=right(el);ok(k>=6,lang+': the missed question comes back');ok(Object.keys(p.fc.ar.c).length===before+1,lang+': the missed word is on a flashcard')});
 for(const rm of ['en','uz','ru','ar'])play('readladder',rm,p,el=>{const Ls=T('readladder').lessons;ok(Ls.length>=6,`${lang}/${rm}: ladder has ${Ls.length} steps`);ok(/2/.test(q('L4')(Ls[0].t))||lang==='ar',`${lang}/${rm}: first step is two letters`);
  for(const L of Ls){T('readladder').open(L);let n=0;while(el.querySelector('#pthn')&&n++<6)el.querySelector('#pthn').click();ok(n>=2,`${lang}/${rm} ${L.id}: words are shown first`);const won=w.__won,k=right(el);ok(k>=6&&w.__won===won+1,`${lang}/${rm} ${L.id}: round can be finished (${k})`)}ok(Object.keys(p.rlad[rm].done).length===Ls.length,`${lang}/${rm}: steps saved`)});
 for(const rm of [null,'ar','en'])play('flashcards',rm,p,el=>{const go=el.querySelector('#fcgo')||el.querySelector('#fcag');ok(go,`${lang}/${rm}: flashcards have cards`);if(!go)return;go.click();let n=0,no=0;while(n++<60&&!w.__won){const b=el.querySelector('#fcok')||el.querySelector('#fct');if(!b)break;b.click();if(el.querySelector('#fcy'))(no++===0?el.querySelector('#fcn'):el.querySelector('#fcy')).click()}ok(w.__won===1,`${lang}/${rm}: a round of flashcards ends`);ok(!/undefined|NaN|\[object/.test(el.textContent),`${lang}/${rm}: clean cards`)})}
// muted child: no listen question, still playable
{q(kid(6,'en'));const p=q("P()");p.muted=true;p.rlad={};play('readladder','en',p,el=>{T('readladder').open(T('readladder').lessons[0]);while(el.querySelector('#pthn'))el.querySelector('#pthn').click();ok(!el.querySelector('[data-say]'),'muted: no listen button');right(el);ok(w.__won===1,'muted: first step can be finished')});p.muted=false}
// missed words elsewhere reach the flashcards
{const p=q("P()");p.fc={};w.__pp=p;q("reviewAdd(window.__pp,{q:'x',o:['a','b'],r:0,olang:'ar',about:'cat'},'wordhunt')");q("missWord(window.__pp,'ru','кошка')");q("missWord(window.__pp,'ar','not a word')");ok(p.fc.ar&&p.fc.ar.c.cat&&Object.keys(p.fc.ar.c).length===1,'a missed Word Hunt word becomes a flashcard');ok(p.fc.ru&&p.fc.ru.c.cat,'a missed spelling word becomes a flashcard')}
// two-letter step really has two-letter words, and so on up
for(const l of ['en','uz','ru','ar'])for(const n of [2,3,4])for(const x of J(`ladWords('${l}',${n})`))ok(q(`ladToks(${JSON.stringify(x.s)},'${l}').length`)===n,`${l}: "${x.s}" has ${n} letters`);
// ---- 6. every line the three activities can speak has a recording, and they are not on the hidden list ----
const silent=J("[...apLines(),...ladLines(),...['arabicpath','readladder','flashcards'].flatMap(id=>['en','uz','ru','ar'].flatMap(l=>[[l,ACT[id].d4[l]],[l,ACT[id].how[l]]]))].filter(x=>!hasClip(x[1],x[0])).map(x=>x.join(' '))");ok(!silent.length,silent.length+' lines have no recording: '+silent.slice(0,5).join(' | '));
for(const id of ['arabicpath','readladder','flashcards'])ok(!q(`CONTENT_PENDING['act:${id}']`),id+' meets the content standard and is shown to children');
ok(!errs.length,'no script errors: '+errs.slice(0,3).join(' || '));
console.log(`${fails?'FAILED':'PASS'}: ${checks-fails}/${checks} checks`);process.exit(fails?1:0);
