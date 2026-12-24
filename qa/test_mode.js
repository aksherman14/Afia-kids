// Kids app / parents app split (Stage 1). Run after a build: node qa/test_mode.js   (needs jsdom: npm i jsdom@24)
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');const R=path.resolve(__dirname,'..');
function load(file,url){let h=fs.readFileSync(R+'/'+file,'utf8');const sw=h.indexOf('<script>window.APPV');const i=h.lastIndexOf('}</script>',sw);
 h=h.slice(0,i)+';window.__QAe=function(s){return eval(s)};'+fs.readFileSync(__dirname+'/screentime_ack.js','utf8')+h.slice(i);const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>{const m=String(e.message||e);if(!/getContext|scrollTo/.test(m))errs.push(m.slice(0,200))});
 const dom=new JSDOM(h,{runScripts:'dangerously',url,virtualConsole:vc,pretendToBeVisual:true,beforeParse(w){w.speechSynthesis={getVoices:()=>[],speak(){},cancel(){},speaking:false,addEventListener(){}};w.HTMLMediaElement.prototype.play=()=>Promise.resolve();w.HTMLMediaElement.prototype.pause=()=>{}}});return {dom,errs}}
const K=load('index.html','http://localhost/?testfamily=1'),P=load('parents.html','http://localhost/parents.html?testfamily=1'),E=load('index.html','http://localhost/'),A=load('index.html','http://localhost/?app=all&testfamily=1');
let fail=0;const t=(name,ok)=>{console.log((ok?'PASS ':'FAIL ')+name);if(!ok)fail++};
setTimeout(async()=>{const q=(d,s)=>{try{return d.dom.window.__QAe(s)}catch(e){return 'ERR '+e.message}};const txt=d=>d.dom.window.document.getElementById('app').textContent;
 t('M1 index.html is the kids app',q(K,'APP_MODE')==='kids');
 q(K,"go('who',{},false,true)");t('M2 kids who screen has no parent button',q(K,"!document.querySelector('.kid.par')")===true);
 t('M3 kids who screen lists the children',q(K,"document.querySelectorAll('.kid[data-k]').length")>0);
 t('M4 kids app: PIN screen sends back to who',q(K,"(go('pin',{to:'hub'}),CUR.v)")==='who');
 t('M5 kids app: unlockParent does nothing',q(K,"(unlockParent('hub'),SES.parent)")===false);
 t('M6 kids app: parent pages send back to who',['hub','p-settings','feedback','pending','pinreset'].every(v=>q(K,`(go('${v}',{}),CUR.v)`)==='who'));
 t('M7 kids app: askPin always refuses',(await q(K,"askPin('x')"))===false);
 t('M8 kids app: no school setup button',q(K,"(go('who',{},false,true),!document.getElementById('schgo'))")===true);
 t('M9 empty kids app asks for a grown-up',/Ask a grown-up/.test(txt(E))&&!E.dom.window.document.getElementById('schgo'));
 t('M10 kids app: child feedback link on play page',q(K,"(()=>{const k=S.profiles.find(p=>p.role==='child');SES.pid=k.id;go('play',{},false,true);return !!document.getElementById('kfbl')})()")===true);
 t('M11 parents.html is the parents app',q(P,'APP_MODE')==='parents'&&P.dom.window.document.title==='AFIA Kids Parents');
 t('M12 parents app opens at the PIN',(q(P,"(go('who',{},false,true),!!document.querySelector('.pinc'))"))===true);
 t('M13 parents app: PIN unlock opens parent tools',q(P,"(unlockParent('hub'),CUR.v+' '+SES.parent)")==='hub true');
 t('M14 parents app: lock returns to the PIN',q(P,"(lockParent(),!!document.querySelector('.pinc'))")===true);
 t('M15 parents.html links its own manifest',/href="parents.webmanifest"/.test(fs.readFileSync(R+'/parents.html','utf8'))&&JSON.parse(fs.readFileSync(R+'/parents.webmanifest','utf8')).start_url==='./parents.html');
 t('M16 sw.js caches parents.html and serves it offline',/parents\.html/.test(fs.readFileSync(R+'/sw.js','utf8')));
 t('M17 ?app=all keeps the combined app for qa suites',q(A,'APP_MODE')==='all'&&q(A,"(go('who',{},false,true),!!document.querySelector('.kid.par'))")===true);
 t('M18 no script errors',!K.errs.length&&!P.errs.length&&!E.errs.length);
 if(K.errs.length||P.errs.length)console.log(K.errs,P.errs);
 console.log(fail?fail+' failed':'all passed');process.exit(fail?1:0)},3000);
