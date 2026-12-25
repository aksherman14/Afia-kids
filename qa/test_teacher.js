// Run: npm install jsdom@24 (outside the repo is fine), then: node qa/test_teacher.js index.html
// Headless smoke test of the teacher tools and parent-approved scores (jsdom; the Playwright suites can't run here)
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(process.argv[2],'utf8');
const sw=html.indexOf('<script>window.APPV');const i=html.lastIndexOf('}</script>',sw);
const H=html.slice(0,i)+';window.__QAe=function(s){return eval(s)};'+fs.readFileSync(__dirname+'/screentime_ack.js','utf8')+html.slice(i);
const RES=[];const check=(n,ok,d='')=>{RES.push(!!ok);console.log((ok?'PASS ':'FAIL ')+n+(ok?'':' — '+String(d).slice(0,300)))};
function dev(u='/'){const errs=[];const dom=new JSDOM(H,{runScripts:'dangerously',pretendToBeVisual:true,url:'http://localhost/?app=all'+u,
  beforeParse(w){w.TextEncoder=require('util').TextEncoder;w.TextDecoder=require('util').TextDecoder;w.navigator.share=async d=>{w.__shared=d};w.scrollTo=()=>{};w.matchMedia=w.matchMedia||(()=>({matches:false,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}}));
   w.HTMLMediaElement.prototype.play=function(){return Promise.resolve()};w.HTMLMediaElement.prototype.pause=()=>{};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[],addEventListener(){}};
   w.addEventListener('error',e=>errs.push(e.message||String(e.error)));}});
 const w=dom.window;const q=s=>w.__QAe(s);return {w,q,errs,doc:w.document}}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const S=dev();await sleep(800);const {q,doc}=S;
 q("SCH={sid:'S1',name:'Al-Huda Academy',teacher:'Ms. Fatima',pin:'135790',classes:[],lib:[],at:Date.now()};schSave();SCH_OPEN=true");
 q("SCH.classes.push({cid:'C1',name:'Grade 2',roster:[{tok:'T1',name:'Yusuf',at:Date.now()},{tok:'T2',name:'Maryam',at:Date.now()}],hw:[],at:Date.now()});SCH.lib.push({cid:'L1',k:'quiz',title:'Fruits quiz',qs:[{q:'Which is a fruit?',o:['Apple','Chair'],r:0},{q:'Which is red?',o:['Grass','Strawberry'],r:1}]});SCH.lib.push({cid:'L2',k:'read',title:'The date palm',body:'Date palms grow in hot places.\\n\\nTheir fruit is sweet.',qs:[{q:'Where?',o:['Hot places','Snow'],r:0}]});schSave()");
 q("go('school-class',{cid:'C1'})");await sleep(200);
 check('class page shows Teacher tools',!!doc.querySelector('#tt-plan')&&!!doc.querySelector('#tt-rec')&&!!doc.querySelector('#tt-show')&&!!doc.querySelector('#tt-print'));
 const tools=doc.querySelector('.tt-tools'),hw=[...doc.querySelectorAll('h2')].find(x=>x.textContent==='Homework');
 check('Teacher tools sit above Homework',tools&&hw&&(tools.compareDocumentPosition(hw)&4));
 // term plan
 doc.querySelector('#tt-plan').click();await sleep(150);check('term plan opens',q("CUR.v")==='school-plan');
 doc.querySelector('#tp-add').click();await sleep(100);check('a week can be added',q("schClass('C1').plan.length")===1);
 // homework editor → add to plan
 q("go('school-hw',{cid:'C1'})");await sleep(150);doc.querySelector('#ht').value='Week 2 fruits';
 q("SES.ui.schHw.d.tasks.push({k:'quiz',title:'Fruits quiz',qs:SCH.lib[0].qs})");q("render()");await sleep(150);doc.querySelector('#ht').value='Week 2 fruits';
 check('editor offers Add to term plan',!!doc.querySelector('#tt-toplan'));doc.querySelector('#tt-toplan').click();await sleep(100);
 check('homework copied into the plan',q("schClass('C1').plan.length")===2&&q("schClass('C1').plan[1].tasks.length")===1,q("JSON.stringify(schClass('C1').plan)"));
 q("go('school-plan',{cid:'C1'})");await sleep(150);doc.querySelector('[data-use="1"]').click();await sleep(150);
 check('plan week opens as a new homework draft',q("CUR.v")==='school-hw'&&doc.querySelector('#ht').value==='Week 2 fruits'&&q("SES.ui.schHw.d.tasks.length")===1);
 doc.querySelector('#sv').click();await sleep(150);check('draft saves as class homework',q("schClass('C1').hw.length")===1);
 // recitation log
 q("go('school-recite',{cid:'C1'})");await sleep(150);check('recitation log opens with roster',!!doc.querySelector('#rc-st')&&doc.querySelectorAll('#rc-st option').length===2);
 doc.querySelector('#rc-save').click();await sleep(80);check('needs a mark before saving',!(q("schClass('C1').rec.T1||[]").length));
 doc.querySelector('[data-mk="ex"]').click();await sleep(80);doc.querySelector('#rc-n').value='3';doc.querySelector('#rc-note').value='Good makharij';doc.querySelector('#rc-save').click();await sleep(100);
 check('Qaida entry saved',q("schClass('C1').rec.T1.length")===1&&q("schClass('C1').rec.T1[0].n")===3&&q("schClass('C1').rec.T1[0].note")==='Good makharij',q("JSON.stringify(schClass('C1').rec)"));
 const k=doc.querySelector('#rc-k');k.value='surah';k.dispatchEvent(new S.w.Event('change'));await sleep(100);
 check('surah list has 114 surahs',doc.querySelectorAll('#rc-n option').length===114);
 doc.querySelector('#rc-n').value='112';doc.querySelector('[data-mk="good"]').click();await sleep(60);doc.querySelector('#rc-n').value='112';doc.querySelector('#rc-save').click();await sleep(100);
 check('surah entry saved',q("schClass('C1').rec.T1[1].k")==='surah'&&q("schClass('C1').rec.T1[1].n")===112);
 check('log lists both entries, certificate only for Excellent',doc.querySelectorAll('.lrow').length===2&&doc.querySelectorAll('[data-cert]').length===1);
 doc.querySelector('#rc-share').click();await sleep(150);const sh=q("window.__shared&&window.__shared.text")||'';
 check('log shared to family as plain text with no code',sh.includes('Recitation log for Yusuf')&&sh.includes('Al-Ikhlas')&&!sh.includes('AFIA:'),sh);
 doc.querySelector('[data-cert]').click();await sleep(150);check('certificate page',q("CUR.v")==='school-print'&&doc.querySelector('.tt-cert')&&doc.querySelector('.tt-cert').textContent.includes('Yusuf')&&doc.querySelector('.tt-cert').textContent.includes('Qaida lesson 3'));
 check('certificate has no images',!doc.querySelector('.tt-cert img'));
 // print worksheet
 q("go('school-print',{cid:'C1'})");await sleep(120);check('print lists my content',doc.querySelectorAll('[data-pi]').length===2);
 doc.querySelector('[data-pi="0"]').click();await sleep(120);check('worksheet shows questions',doc.querySelectorAll('.tt-print ol li').length===2);
 const a=doc.querySelector('#ans');a.checked=true;a.dispatchEvent(new S.w.Event('change'));await sleep(50);check('answer sheet marks right answers',[...doc.querySelectorAll('[data-ok="1"]')].every(x=>x.textContent.startsWith('☑')));
 // show on screen
 q("go('school-show',{cid:'C1'})");await sleep(120);doc.querySelector('[data-sh="abt"]').click();await sleep(100);
 check('letters show full screen',doc.querySelector('.tt-show .ar')&&doc.querySelector('.tt-show .ar').textContent==='ا');
 doc.querySelector('.tt-show [data-n]').click();await sleep(50);check('next letter',doc.querySelector('.tt-show .ar').textContent==='ب');
 doc.querySelector('.tt-show [data-x]').click();await sleep(50);check('closes',!doc.querySelector('.tt-show'));
 doc.querySelector('[data-sh="0"]').click();await sleep(100);check('quiz on screen hides the answer',doc.querySelectorAll('.tt-show .opts .ok').length===0);
 doc.querySelector('.tt-show [data-r]').click();await sleep(50);check('show answer marks it',doc.querySelectorAll('.tt-show .opts .ok').length===1);
 check('no child names on screen',!doc.querySelector('.tt-show').textContent.includes('Yusuf'));doc.querySelector('.tt-show [data-x]').click();
 // inbox: report with and without scores
 const mk=async body=>q(`codeOf('R',${JSON.stringify(body)})`);
 const hid=q("schClass('C1').hw[0].hid");
 const c1=await mk({sid:'S1',cid:'C1',tok:'T1',name:'Yusuf',hid,done:[1],sc:[[2,2]],at:Date.now()});
 const c2=await mk({sid:'S1',cid:'C1',tok:'T2',name:'Maryam',hid,done:[1],at:Date.now()});
 q("go('school-inbox')");await sleep(100);doc.querySelector('#ib-in').value=c1+'\n'+c2;doc.querySelector('[data-imp]').click();await sleep(400);
 check('inbox keeps scores only when sent',JSON.stringify(q("schClass('C1').hw[0].rep.T1.sc"))==='[[2,2]]'&&q("schClass('C1').hw[0].rep.T2.sc")===undefined);
 q("go('school-class',{cid:'C1'})");await sleep(150);const tbl=doc.querySelector('.sch-roster').textContent;
 check('class table shows a shared score only',tbl.includes('quiz 2/2')&&(tbl.match(/quiz/g)||[]).length===1,tbl);
 check('no page errors on school device',!S.errs.length,S.errs.join(' | '));
 // ---------- family device: quiz score recorded; report without the tick sends no score ----------
 const F=dev('/?testfamily=1');await sleep(800);const fq=F.q,fd=F.doc;
 fq("var kk=S.profiles.find(p=>p.role==='child'&&p.age===9);kk.id='k1';kk.lang='en';kk.school=({cls:[{sid:'S1',sname:'Al-Huda Academy',cid:'C1',cname:'Grade 2',tok:'T1',name:'Yusuf',at:Date.now()}],hw:[{hid:'H9',sid:'S1',cid:'C1',sname:'Al-Huda Academy',cname:'Grade 2',title:'Fruits',due:0,tasks:[{k:'quiz',title:'Fruits quiz',qs:[{q:'Which is a fruit?',o:['Apple','Chair'],r:0},{q:'Which is red?',o:['Grass','Strawberry'],r:1}]}],at:Date.now(),prog:[0],done:[0],sent:0}]});SES.pid='k1';save()");
 const okP=fq("!!S.profiles.find(p=>p.id==='k1')");check('family profiles available',okP);
 fq("go('hwtask',{hid:'H9',i:0})");await sleep(200);
 fd.querySelector('[data-j="0"]').click();await sleep(1000);fd.querySelector('[data-j="0"]').click();await sleep(200);fd.querySelectorAll('[data-j]').length&&fd.querySelector('[data-j="1"]').click();await sleep(2600);
 const sc=fq("JSON.stringify(S.profiles.find(p=>p.id==='k1').school.hw[0].sc)");
 check('child quiz records right-first-time (1 of 2)',sc==='[[1,2]]',sc);
 check('homework marked done',fq("S.profiles.find(p=>p.id==='k1').school.hw[0].done[0]")>0);

 const pin=async(D,W,v)=>{await sleep(150);const bx=[...D.querySelectorAll('.pinask .pd')];v.split('').forEach((ch,i)=>{bx[i].value=ch;bx[i].dispatchEvent(new W.Event('input',{bubbles:true}))});await sleep(500)};
 const dec=async t=>{const m=String(t).match(/AFIA:R:[zr][A-Za-z0-9_-]+/);return m?fq(`parseCode('${m[0]}')`):null};
 fq("window.__shared=null;sendReport(S.profiles.find(p=>p.id==='k1'),S.profiles.find(p=>p.id==='k1').school.hw[0],null)");await sleep(200);
 check('report dialog offers the score tick, unticked',!!fd.querySelector('#rsc')&&!fd.querySelector('#rsc').checked);
 await pin(fd,F.w,'111111');let r1=await dec(fq("window.__shared&&window.__shared.text"));
 check('report without the tick carries no score',r1&&r1.d&&r1.d.done&&r1.d.sc===undefined,JSON.stringify(r1));
 fq("window.__shared=null;sendReport(S.profiles.find(p=>p.id==='k1'),S.profiles.find(p=>p.id==='k1').school.hw[0],null)");await sleep(200);
 const t=fd.querySelector('#rsc');t.checked=true;t.dispatchEvent(new F.w.Event('change',{bubbles:true}));
 await pin(fd,F.w,'111111');let r2=await dec(fq("window.__shared&&window.__shared.text"));
 check('report with the tick carries the score',r2&&r2.d&&JSON.stringify(r2.d.sc)==='[[1,2]]',JSON.stringify(r2));
 check('no page errors on family device',!F.errs.length,F.errs.join(' | '));
 console.log(`\n${RES.filter(Boolean).length}/${RES.length} passed`);process.exit(RES.every(Boolean)?0:1)
})().catch(e=>{console.log('CRASH',e&&e.stack||e);process.exit(2)});
