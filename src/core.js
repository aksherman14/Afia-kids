// ---------- helpers ----------
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const uid=()=>Math.random().toString(36).slice(2,9);
// school profile (see school.js): kept apart from the family under its own key
const SCH_KEY='afia-school-v1';let SCH=null;try{SCH=JSON.parse(localStorage.getItem(SCH_KEY)||'null')}catch(e){SCH=null}
function toast(m,lang,ms=2600){const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');if(lang&&lang!=='en'){t.lang=lang;if(lang==='ar')t.dir='rtl'}t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),ms)}
const STAR='<svg class="burst" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>';

// ---------- state ----------
const KEY='llc-afia-v1';
let S=null;
function seed(){
 return {demo:true,pin:'111111',fails:0,lockUntil:0,days:{},
  profiles:[
   mkProfile('Parent',34,13,'en','parent'),
   mkProfile('Yusuf (sample)',9,4,'en','child'),
   mkProfile('Maryam (sample)',6,1,'en','child')]};
}
// Quran access starts OFF for children under 5 (a parent turns it on in Profiles).
function mkProfile(name,age,grade,lang,role){
 return {id:uid(),name,age,grade,lang,role,stars:0,ap:{},apInit:false,quranOK:!(role==='child'&&+age<5),muted:false,sfxOff:false,cap:0,hoursOn:false,from:'15:00',to:'19:30',
  tz:Intl.DateTimeFormat().resolvedOptions().timeZone||'America/New_York',quranCounts:true,mission:{on:false,acts:[]},goalsOn:true,rate:10,goal:null,prog:{},quran:{},storyLevel:null,recent:[]}
}
function seedTest(){const ps=[mkProfile('Parent',34,13,'en','parent')];for(let a=2;a<=18;a++){const k=mkProfile('Age '+a,a,a>=18?13:Math.max(0,Math.min(12,a-5)),'en','child');k.quranOK=a>=5;ps.push(k)}return {demo:true,testFamily:true,pin:'111111',fails:0,lockUntil:0,days:{},profiles:ps}}
function load(){try{const j=localStorage.getItem(KEY);if(j)S=JSON.parse(j)}catch(e){}if(!S||!S.profiles)S=null;
 try{if(/[?&]testfamily=1/.test(location.search)&&!(S&&S.testFamily)){if(!S||S.demo){S=seedTest();localStorage.setItem(KEY,JSON.stringify(S))}}}catch(e){}}
// Saved in this browser, and — for the owner and invited family members signed in to Claude — also in the page's private storage, so the family and PIN survive across devices and cleared browsers.
// Safety: nothing is pushed until the first sync check has finished (so a new device can't overwrite the real family), and a sample (demo) family is never pushed.
let SYNC=null,syncOff=false,pushT=null,pushing=false,pushAgain=false,SYNC_OK=false,SYNC_ON=false;const SYNC_WAIT=[];
const getSync=()=>SYNC||(SYNC=(async()=>{try{if(!window.claude||!claude.use)return null;const t=new Promise(r=>setTimeout(()=>r([null,null]),10000));const[db,u]=await Promise.race([Promise.all([claude.use('db'),claude.use('user')]),t]);if(!db||!u)return null;const id=await u.id();return id?db.doc('data/users/'+id+'/family'):null}catch(e){return null}})());
function syncDone(){if(SYNC_OK)return;SYNC_OK=true;SYNC_WAIT.splice(0).forEach(f=>{try{f()}catch(e){}})}
const whenSynced=()=>SYNC_OK?Promise.resolve():new Promise(r=>SYNC_WAIT.push(r));
setTimeout(syncDone,12000);
function prune(){const ks=Object.keys(S.days||{}).sort();while(ks.length>90)delete S.days[ks.shift()];let j=JSON.stringify(S);while(j.length>230000&&Object.keys(S.days).length>7){delete S.days[Object.keys(S.days).sort()[0]];j=JSON.stringify(S)}return j}
async function push(){if(syncOff||!SYNC_OK||(S&&S.demo))return;const ref=await getSync();if(!ref)return;if(pushing){pushAgain=true;return}pushing=true;
 try{const sn=await ref.get();if(sn&&sn.exists){const d0=sn.data()||{};if(d0.json&&mergeLocks(JSON.parse(d0.json)))try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}}catch(e){}
 try{await ref.set({savedAt:S?S.savedAt:Date.now(),json:S?prune():null})}catch(e){if(e&&e.code==='invalid_argument')syncOff=true}pushing=false;if(pushAgain){pushAgain=false;push()}}
function save(){if(S)S.savedAt=Date.now();try{S?localStorage.setItem(KEY,JSON.stringify(S)):localStorage.removeItem(KEY)}catch(e){}clearTimeout(pushT);pushT=setTimeout(push,1500)}
async function pullSync(){let ref=null;try{ref=await getSync();if(!ref)return;SYNC_ON=true;const snap=await ref.get();syncDone();if(!snap.exists){if(S&&!S.demo)push();return}const d=snap.data()||{};
 const cloud=d.json?JSON.parse(d.json):null;const localDemo=!!(S&&S.demo),cloudReal=!!(cloud&&!cloud.demo);
 if((d.savedAt||0)>((S&&S.savedAt)||0)||(localDemo&&cloudReal)||(!S&&cloud)){S=cloud;try{S?localStorage.setItem(KEY,JSON.stringify(S)):localStorage.removeItem(KEY)}catch(e){}
  if(!CUR||['who','setup','pin','pinreset'].includes(CUR.v)){SES.pid=null;SES.parent=false;go(S?'who':'setup',{},false,true)}else toast('Your family was updated from another device')}
 else if(S&&!S.demo&&(d.savedAt||0)<S.savedAt)push()}catch(e){}finally{syncDone()}}
// screen locks set on another device (Turn off screen / pause all) win when they are newer
function mergeLocks(c){if(!c||!S||!S.profiles)return false;let ch=false;
 if(c.pauseAll&&(c.pauseAll.at||0)>((S.pauseAll&&S.pauseAll.at)||0)){S.pauseAll=c.pauseAll;ch=true}
 S.profiles.filter(p=>p.role==='child').forEach(p=>{const k=dayKey(p),cr=c.days&&c.days[k]&&c.days[k][p.id];if(!cr)return;const r=rec(p);const ct=Math.max(cr.endAt||0,cr.unlockAt||0),lt=Math.max(r.endAt||0,r.unlockAt||0);if(ct>lt){r.ended=!!cr.ended;r.endAt=cr.endAt||0;r.unlockAt=cr.unlockAt||0;ch=true}});return ch}
async function pullLocks(){if(!S||S.demo||!SYNC_OK)return;try{const ref=await getSync();if(!ref)return;const sn=await ref.get();if(!sn.exists)return;const d=sn.data()||{};if(d.json&&mergeLocks(JSON.parse(d.json)))try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}catch(e){}}
setInterval(()=>{if(!document.hidden)pullLocks()},20000);
load();
const SES={pid:null,parent:false,ui:{},prevPid:null};
const P=()=>S&&S.profiles.find(p=>p.id===SES.pid);
const byId=id=>S&&S.profiles.find(p=>p.id===id);

// grade & level band
// ages 2–4 use the Kindergarten content track but are not kindergartners: label them by age (VA kindergarten entry is age 5)
const gradeName=(g,age)=>g===0&&age!=null&&+age>0&&+age<5?(+age<=3?'Preschool':'Pre-K'):g===0?'Kindergarten':g>=13?'Adult':'Grade '+g;
const suggestGrade=age=>age>=18?13:Math.max(0,Math.min(12,age-5));
const bandOf=g=>g<=2?0:g<=5?1:g<=8?2:3;// ctx.L (kept for compatibility): 0 K–G2 · 1 G3–5 · 2 G6–8 · 3 G9+
const BAND=['Ages 4–7','Ages 8–10','Ages 11–13','Ages 14+'];
// ctx.band5 (finer): 0 K–G1 (ages ≤6) · 1 G2–G4 (7–9) · 2 G5–G7 (10–12) · 3 G8–G9 (13–14) · 4 G10+ (15–18 and adults)
const band5Of=g=>g<=1?0:g<=4?1:g<=7?2:g<=9?3:4;
const BAND5=['Ages 4–6','Ages 7–9','Ages 10–12','Ages 13–14','Ages 15–18'];
// dates in the profile's time zone
function dayKey(p,d=new Date()){try{return new Intl.DateTimeFormat('en-CA',{timeZone:p.tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(d)}catch(e){const x=d;return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')}}
function hhmm(p){try{return new Intl.DateTimeFormat('en-GB',{timeZone:p.tz,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date()).replace(/^24/,'00')}catch(e){const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}}
function addDays(key,n){const[y,m,d]=key.split('-').map(Number);const t=new Date(y,m-1,d+n);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')}
// quiet daily streak (owner review, Dec 22 2026): days in a row with any learning, counted on this device only. No sound, no mascot.
function learnStreak(p){const act=d=>{const r=S.days[d]&&S.days[d][p.id];return !!r&&((r.sec||0)+(r.qsec||0)>=60||(r.tasks||0)>0||(r.stories||0)>0||((r.duas||[]).length>0))};let d=dayKey(p),n=0,gap=99;if(!act(d))d=addDays(d,-1);// one rest day allowed in any 7 days (owner, Dec 22); rest days don't add to the count
 for(let i=0;i<4000;i++){if(act(d)){n++;gap++}else if(n&&gap>=6&&act(addDays(d,-1))){gap=0}else break;d=addDays(d,-1)}return n}
const STREAK_STEPS=[3,7,30];// badge steps from the owner's badge grid; the art thread draws the badges
const streakStep=n=>STREAK_STEPS.filter(x=>n>=x).pop()||0
// streak badges (owner's badge grid, Dec 22): art-bands/badges/bands/<band>/streak-<3|7|30> from the art thread; a missing file is simply not shown
const badgeBand=a=>a<6?'4-6':a<8?'6-8':a<12?'8-12':a<14?'12-14':a<16?'14-16':'16-18';
const streakBadge=(p,n)=>{const st=streakStep(n),b=badgeBand(p.age||0);return st?`<img class="sbadge" src="art-bands/badges/bands/${b}/streak-${st}.${b==='4-6'?'svg':'webp'}" alt="" onerror="this.remove()">`:''};
const streakTag=p=>{const n=learnStreak(p);return n>=2?`<span class="streak" title="${n} days in a row">${streakBadge(p,n)}${n} ${L4({en:'days in a row',uz:'kun ketma-ket',ru:'дн. подряд',ar:'أيام متتالية'})}</span>`:''};
function rec(p,key=dayKey(p)){S.days[key]=S.days[key]||{};const r=S.days[key][p.id]=S.days[key][p.id]||{sec:0,qsec:0,tasks:0,stars:0,first:0,graded:0,subj:{},skills:{},acts:{},quran:{sessions:0,reviews:0,surahs:[]},stories:0,mission:[]};return r}

// ---------- activity registry ----------
const ACT={};// id -> {title,kind,subj,desc,langs,run}
const SUBJ_ORDER=SUBJ_LEARN;// learning order: content/steps.js
// older children see reading, language and math first (owner review, Dec 22 2026)
const subjOrderFor=p=>p&&+p.age>=8?SUBJ_LEARN8:SUBJ_ORDER;
const ageLabel=a=>{const[lo,hi]=a.ages||[3,99];return hi>=99?`Ages ${lo}+`:`Ages ${lo}–${hi}`};
const CORE_SUBJ=['Math','Reading','Language','Science'];
function allowed(p,id){if(p.role==='parent')return true;if(!p.apInit)return true;return !!p.ap[id]}
function prog(p,id){return p.prog[id]=p.prog[id]||{lvl:1,n:0}}
const progR=(p,id)=>(p&&p.prog&&p.prog[id])||{lvl:1,n:0};// read-only (no writes while browsing)

// motifs per subject (simple brass line drawings)
const MOT={
 Math:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 10h8M10 6v8M18 10h8M7 20l6 6M13 20l-6 6M18 22h8M18 26h8"/></svg>',
 Logic:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M5 5h10v10H5zM17 17h10v10H17zM17 5h10v10H17z"/><circle cx="10" cy="22" r="5"/></svg>',
 Language:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 25l6-18 6 18M7.5 19h7M20 10h8M24 7v3M21 22c4-1 6-5 6-12M20 15c2 4 5 7 8 8"/></svg>',
 Reading:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M16 8c-3-2-7-2.5-11-2v18c4-.5 8 0 11 2 3-2 7-2.5 11-2V6c-4-.5-8 0-11 2zM16 8v18"/></svg>',
 Science:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4h8M13 4v8L6 25a2 2 0 0 0 2 3h16a2 2 0 0 0 2-3l-7-13V4M9 19h14"/></svg>',
 History:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 27h20M8 27V15M13 27V15M19 27V15M24 27V15M5 15h22M16 4l11 7H5z"/></svg>',
 Money:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="16" cy="16" r="11"/><path d="M20 11.5c-1-1-2.4-1.5-4-1.5-2.2 0-4 1.2-4 3s1.8 2.5 4 3 4 1.2 4 3-1.8 3-4 3c-1.7 0-3.1-.6-4-1.6M16 7v3M16 22v3"/></svg>',
 Coding:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 9l-7 7 7 7M21 9l7 7-7 7M18 6l-4 20"/></svg>',
 'World languages':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="16" cy="16" r="11"/><path d="M5 16h22M16 5c3.5 3.5 4.5 7 4.5 11s-1 7.5-4.5 11c-3.5-3.5-4.5-7-4.5-11s1-7.5 4.5-11z"/></svg>',
 Action:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="11"/><circle cx="16" cy="16" r="6"/><circle cx="16" cy="16" r="1.5" fill="currentColor"/><path d="M27 5l-9 9M27 5h-4M27 5v4"/></svg>',
 'Little ones':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="16" cy="12" r="6"/><path d="M8 27c1.5-4.5 4.5-6.5 8-6.5s6.5 2 8 6.5"/></svg>',
 Geography:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 8l8-3 8 3 8-3v19l-8 3-8-3-8 3zM12 5v19M20 8v19"/></svg>',
 Quran:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M16 8c-3-2-7-2.5-11-2v18c4-.5 8 0 11 2 3-2 7-2.5 11-2V6c-4-.5-8 0-11 2zM16 8v18"/><path d="M9 12h3M20 12h3"/></svg>'
};

const ICO={'readladder':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4v24M22 4v24M10 9h12M10 15h12M10 21h12"/></svg>','flashcards':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="17" height="14" rx="2.5"/><path d="M10 7h15a2 2 0 0 1 2 2v11M10 17h7"/></svg>','arabicpath':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 27c0-6 8-4 8-9S8 13 9 8c.6-3 4-4 7-4"/><circle cx="6" cy="27" r="1.6"/><circle cx="14" cy="18" r="1.6"/><circle cx="16" cy="4" r="1.6"/><path d="M21 14c0 5 7 5 7 0M24.5 21v.1"/></svg>','snake':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M25 7h-8c-3 0-5 2-5 4.5S14 16 17 16h-2c-3 0-5 2-5 4.5S12 25 15 25h11"/><path d="M25 7l3-1.5M25 7l3 1.5"/><circle cx="6" cy="25" r="1.6"/></svg>','stack':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 22h18v5H7zM9 16h15v6H9zM11 10h12v6H11z"/><path d="M14 6h7" /></svg>','merge':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="15" cy="19" r="8.5"/><path d="M15 10.5c0-3 1.5-5.5 4.5-6.5M19 7c2.5-1 5-.5 6.5 1-2 1.8-4.5 2-6.5 1"/></svg>','umar':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 27h9M17 27h12M8 21c2-9 12-12 16-4"/><path d="M24 17l1.5-3.5M24 17l-3.8-.4"/><circle cx="12" cy="9" r="2.4"/></svg>','mathpractice':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 26l2-5L21 8l3 3L11 24zM18 11l3 3"/><path d="M21 23h7M24.5 19.5v7"/></svg>','wordhunt':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="8"/><path d="M20 20l7 7M11 17l3-7 3 7M12 15h4"/></svg>','letters':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 25l6-17 6 17M6.5 19h7"/><circle cx="23" cy="21" r="4"/><path d="M27 17v8"/></svg>','clock':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="11"/><path d="M16 9v7l5 3"/></svg>','hijri':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h22v18H5zM5 13h22M11 5v5M21 5v5"/><path d="M10 18h2M15 18h2M20 18h2M10 22h2M15 22h2"/></svg>','worldmap':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 28s-8-7.5-8-14a8 8 0 0 1 16 0c0 6.5-8 14-8 14z"/><circle cx="16" cy="14" r="3"/></svg>','firstletter':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9.5L16 5l10 4.5v13L16 27 6 22.5zM6 9.5l10 4.5 10-4.5M16 14v13"/><path d="M9.5 19l2-5 2 5"/></svg>','garage':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21v-4.5L7.5 10h17l3.5 6.5V21zM4 16.5h24"/><circle cx="10" cy="22" r="2.6"/><circle cx="22" cy="22" r="2.6"/></svg>','trails':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 24l6-12 8 8 5-12"/><circle cx="7" cy="24" r="2.2"/><circle cx="13" cy="12" r="2.2"/><circle cx="21" cy="20" r="2.2"/><circle cx="26" cy="8" r="2.2"/></svg>','memory':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h11v15H4zM18 7l10 2.5-3.2 14.5-6.8-1.6"/><path d="M8 16.5h3"/></svg>','spelling':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h7.5v8.5H3zM12.3 12h7.5v8.5h-7.5zM21.5 12H29v8.5h-7.5z"/><path d="M5 25h22"/></svg>','balance':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 5v21M10 27h12M6 9h20M6 9l-3.5 8h7zM26 9l-3.5 8h7z"/></svg>','bakery':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-6 5-10 11-10s11 4 11 10zM5 19h22v6H5z"/><path d="M11 13.5l1 3M16 12.5v3M21 13.5l-1 3"/></svg>','rocket':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3.5c5 4 6.5 10 4.5 16.5h-9C9.5 13.5 11 7.5 16 3.5zM11.5 20L8 24v-6.5M20.5 20l3.5 4v-6.5M14 24v4M18 24v4"/><circle cx="16" cy="12" r="2.2"/></svg>','market':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l2-6h18l2 6zM5 12c0 1.7 1.6 3 3.6 3S12 13.7 12 12c0 1.7 1.8 3 4 3s4-1.3 4-3c0 1.7 1.5 3 3.4 3S27 13.7 27 12M7 15v11h18V15M13 26v-6h6v6"/></svg>','sudoku':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5h22v22H5zM12.3 5v22M19.7 5v22M5 12.3h22M5 19.7h22"/></svg>','hanoi':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 27h26M8 27V9M16 27V9M24 27V9M3.5 23h9M4.5 19h7M5.5 15h5"/></svg>','patterns':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="16" r="3.4"/><path d="M13 12.6h6.8v6.8H13zM25 12l4 7.5h-8z"/></svg>','timeline':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16h26"/><circle cx="8" cy="16" r="2.4"/><circle cx="16" cy="16" r="2.4"/><circle cx="24" cy="16" r="2.4"/><path d="M8 11V6M16 21v5M24 11V6"/></svg>','foodchain':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 23c0-8 5-13 12-13 0 8-5 13-12 13zM4 23l7-7"/><path d="M20 20h8M25 17l3 3-3 3"/></svg>','circuit':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c-3-2-5-5-5-8.5a9 9 0 0 1 18 0c0 3.5-2 6.5-5 8.5zM12 25h8M13.5 28.5h5M14 16l2 3 2-3"/></svg>','plantlab':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h14l-2 9H11zM16 18v-6"/><path d="M16 12c-4.5 0-6.5-3-6.5-6.5 4.5 0 6.5 3 6.5 6.5zM16 14c0-3.5 2-5.5 6.5-5.5 0 3.5-2 5.5-6.5 5.5z"/></svg>','_quiz':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6h22v15H14l-6 5.5V21H5z"/><path d="M13.5 11.2a2.6 2.6 0 1 1 3.7 2.3c-.7.4-1.2.9-1.2 1.7M16 18h.01"/></svg>'};
const ART={'❄':'snow','⛰':'mountain','🌊':'sea','🌙':'crescent','🍎':'apple','🍇':'grapes','🍊':'orange','🍋':'lemon','🍌':'banana','🍉':'watermelon','🌴':'dates','🍞':'non','🧀':'cheese','🥚':'egg','🍦':'icecream','🧃':'juice','🥛':'milk','🍵':'tea','🍯':'honey','🎂':'cake','🧂':'salt','🌽':'corn','🐱':'cat','🐶':'dog','🐇':'rabbit','🐴':'horse','🐎':'horse','🐑':'sheep','🐄':'cow','🐔':'hen','🐓':'rooster','🦆':'duck','🦁':'lion','🐒':'monkey','🦓':'zebra','🐘':'elephant','🦒':'giraffe','🐻':'bear','🐺':'wolf','🦊':'fox','🦌':'deer','🐫':'camel','🐟':'fish','🐦':'bird','🐝':'bee','🦔':'hedgehog','🦃':'turkey','🦅':'falcon','🐸':'frog','🐤':'chick','☀':'sun','🌳':'tree','🌲':'firtree','🌸':'flower','🌹':'rose','🍄':'mushroom','☁':'cloud','💧':'drop','⭐':'star','🏠':'house','🚪':'door','🧱':'brick','📖':'book','✏':'pencil','☂':'umbrella','🪁':'kite','⚽':'ball','🪀':'yoyo','📦':'box','🎁':'gift','🎈':'balloon','✉':'envelope','🍴':'fork','👛':'purse','🖼':'picture','👑':'crown','🚩':'flag','🚐':'van','🚆':'train','✈':'plane','👗':'dress','👃':'nose','👁':'eye','✋':'hand','🏢':'building','🕌':'masjid','🕋':'kaaba','📗':'quran','🏮':'lantern','📚':'books','🌅':'sunset','👩':'mother','👨':'father','👵':'grandma','👴':'grandpa','👶':'baby','📿':'tasbih','🟫':'rug','👥':'family'};
const CIMG={'Little ones':'little',Action:'action',Math:'math',Logic:'logic',Language:'language',Reading:'reading',Science:'science',History:'history',Geography:'geography',Money:'money',Coding:'coding','World languages':'worldlang'};
const pic=(e,cls='')=>{const n=ART[String(e).replace(/\uFE0F/g,'')];return n?`<img class="pic ${cls}" src="art/stk-${n}.webp" alt="" draggable="false">`:e};
const DUA_I='<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round"><circle cx="16" cy="13" r="8.5" stroke-width="3.4" stroke-dasharray="0.1 4.4"/><path d="M16 21.5v5M13.5 27h5" stroke-width="2.1"/></svg>';
const actIcon=(id,a)=>ICO[id]||(a.kind==='quiz'?ICO._quiz:MOT[a.subj]||MOT.Logic);
// ---------- speech ----------
let VOICES=[];
function loadVoices(){try{VOICES=speechSynthesis.getVoices()}catch(e){}}
try{loadVoices();speechSynthesis.onvoiceschanged=loadVoices}catch(e){}
// Natural Claude voice when the viewer has it; otherwise the best voice installed on the device.
let TTSP=null;const getTTS=()=>TTSP||(TTSP=(async()=>{try{return window.claude&&claude.use?await claude.use('tts'):null}catch(e){return null}})());
let SPEAKING=null;// {btn,t}
// QA-AUD fix: every say()/stopSpeak() starts a new speech generation; callbacks from an older one (cancelled utterances,
// a slow TTS lookup, an interrupted clip) never stop or replace the newer line.
let SAYG=0;const STOP_GUARD=500;// a second tap on the same speaker within 500 ms is a fast double-tap, not Stop
function setBtn(b,on){if(!b)return;b.classList.toggle('on',on);const l=b.querySelector('.lbl');if(l){if(!b.dataset.l0)b.dataset.l0=l.textContent;l.textContent=on?'Stop':b.dataset.l0}}
function clipId(l,t){t=l+'|'+String(t).trim();let h=0x811c9dc5;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')+t.length.toString(16)}
let CLIP=null;
// iPad/iOS only lets audio play from a user gesture. Use ONE shared <audio> element for every voice clip, unlocked on the
// first touch/pointer/key anywhere (muted silent play), and keep speechSynthesis primed, so say() from timers still speaks.
const SILENT=(()=>{try{const n=800,b=new Uint8Array(44+n),v=new DataView(b.buffer),w=(o,x)=>{for(let i=0;i<x.length;i++)b[o+i]=x.charCodeAt(i)};w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);b.fill(128,44);return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}catch(e){return ''}})();
let VA=null,VUNL=false;const vEl=()=>{if(VA)return VA;VA=new Audio();
 // paused by the system (call, Siri, app switch, other audio): forget the line so the next tap plays it again
 VA.addEventListener('pause',()=>{if(CLIP&&VA.paused&&!VA.ended){CLIP=null;if(SPEAKING){setBtn(SPEAKING.btn,false);SPEAKING=null}}});return VA};
const speechActive=()=>(CLIP&&VA&&!VA.paused)||(!CLIP&&!!(TTSP&&window.__tts))||(()=>{try{return speechSynthesis.speaking||speechSynthesis.pending}catch(e){return false}})();
function unlockVoice(){if(VUNL)return;VUNL=true;
 try{const a=vEl();if(!CLIP&&SILENT){a.muted=true;a.src=SILENT;const pr=a.play();if(pr&&pr.then)pr.then(()=>{if(!CLIP)a.pause();a.muted=false}).catch(()=>{a.muted=false;VUNL=false})}}catch(e){VUNL=false}
 try{if('speechSynthesis'in window&&!speechSynthesis.speaking){const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}}catch(e){}}
['touchstart','pointerdown','keydown'].forEach(t=>document.addEventListener(t,unlockVoice,{capture:true,passive:true}));
function stopSpeak(){SAYG++;if(CLIP){try{VA&&VA.pause()}catch(e){}CLIP=null}const t=TTSP&&window.__tts;try{t&&t.stop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}if(SPEAKING)setBtn(SPEAKING.btn,false);SPEAKING=null}
const chunks=text=>{const out=[];text.split(/\n\n+/).forEach(par=>{let s=par.trim();while(s.length>1800){let k=s.lastIndexOf('. ',1800);if(k<200)k=1800;out.push(s.slice(0,k+1));s=s.slice(k+1).trim()}if(s)out.push(s)});return out};
const BEST=/natural|neural|premium|enhanced|siri|google|samantha|ava|allison|zoe|evan|nicky|milena|yuri|maged|laila/i;
function deviceSay(text,lang,btn){
 if(!('speechSynthesis'in window)){toast('Read-aloud isn’t available on this device');setBtn(btn,false);SPEAKING=null;return}
 const vs=VOICES.filter(v=>v.lang&&v.lang.toLowerCase().replace('_','-').startsWith(lang));
 if(!vs.length&&lang!=='en'){SES.noVoice=SES.noVoice||{};if(!SES.noVoice[lang]){SES.noVoice[lang]=1;const nm=LANGS[lang]||{es:'Spanish',fr:'French',tr:'Turkish',ur:'Urdu',zh:'Chinese',hi:'Hindi'}[lang]||lang;toast(L4({en:'No '+nm+' voice on this device — read it with a grown-up.',uz:'Bu qurilmada '+nm+' ovozi yoʻq — kattalar bilan oʻqing.',ru:'На этом устройстве нет голоса: '+nm+'. Прочитайте вместе со взрослым.',ar:'لا يوجد صوت '+nm+' على هذا الجهاز — اقرأه مع شخص كبير.'}),curLang(),5000);const t=[...document.querySelectorAll('.toast')].pop();if(t){t.style.top='calc(env(safe-area-inset-top) + 70px)';t.style.bottom='auto';t.style.height='auto'}}setBtn(btn,false);SPEAKING=null;return}
 const pref=S&&S.voice&&S.voice[lang];const best=(pref&&vs.find(v=>v.name===pref))||vs.find(v=>/natural|neural|premium|enhanced/i.test(v.name))||vs.find(v=>BEST.test(v.name))||vs.find(v=>v.localService)||vs[0];
 try{speechSynthesis.cancel();const parts=chunks(text);parts.forEach((p,i)=>{const u=new SpeechSynthesisUtterance(p);if(best){u.voice=best;u.lang=best.lang}u.rate=(S&&S.rate&&+S.rate[lang])||.92;u.pitch=1.02;if(i===parts.length-1){const g=SAYG;u.onend=()=>{if(g===SAYG)stopSpeak()}};speechSynthesis.speak(u)})}catch(e){}
}
// ---------- Uzbek 2027 alphabet (law of 21 Oct 2026, in force 22 Apr 2027): Oʻ→Ö, Gʻ→Ğ, Sh→Ş, Ch→Ç ----------
// Content stays in 1995 spelling (audio clips are keyed on it); the screen shows the new letters unless a parent picks the old spelling.
const UZ27=[[/O[ʻ‘'`]/g,'Ö'],[/o[ʻ‘'`]/g,'ö'],[/G[ʻ‘'`]/g,'Ğ'],[/g[ʻ‘'`]/g,'ğ'],[/S[hH]/g,'Ş'],[/sh/g,'ş'],[/C[hH]/g,'Ç'],[/ch/g,'ç']];
const UZ27_OLD={'Ö':'Oʻ','ö':'oʻ','Ğ':'Gʻ','ğ':'gʻ','Ş':'Sh','ş':'sh','Ç':'Ch','ç':'ch'};
const uzNew=()=>{const p=P();return !(p&&p.uzOld)};
function uz27(s){s=String(s??'');for(const [r,t] of UZ27)s=s.replace(r,t);return s}
function uzBack(s){return String(s??'').replace(/[ÖöĞğŞşÇç]/g,c=>UZ27_OLD[c])}
const uzOldOf=ch=>({'Oʻ':'Oʻ','Gʻ':'Gʻ','Sh':'Sh','Ch':'Ch'})[ch]||null;// letters that changed in 2027
// DEF-002/LING-012: the activity stage carries lang="uz" in the Uzbek room, so UI strings in the child's own language (English "Check", "Show", "each")
// sat under it and were converted ("Çeck", "Şow", "eaç"). L4/L4h record every non-Uzbek string they return that uz27 would change; uzConv leaves those alone.
// DEF-001: the reverse case — an Uzbek child's own UI words ("Chizish") under an English or Arabic room stage kept the old letters. UI_UZ holds those; uzConv converts them wherever they sit.
const UI_CONV=new Set(),UI_UZ=new Set();let UI_AT=null;// sets belong to one UI language: a profile switch starts them again
const uiNote=(s,l)=>{const c=curLang();if(c!==UI_AT){UI_CONV.clear();UI_UZ.clear();UI_AT=c}if(s&&s.length>=2&&/[ʻ‘'`hH]/.test(s)){const B=l==='uz'?UI_UZ:UI_CONV;if(B.size<20000&&!B.has(s)&&uz27(s)!==s)B.add(s)}return s};
// one cached regex per set (longest first, whole words only), rebuilt only when the set grows: cheap on every DOM change
const RXC=new Map();function setRx(B){const c=RXC.get(B);if(c&&c.n===B.size&&c.at===UI_AT)return c.rx;const L='A-Za-z\u00C0-\u024F\u02BB\u02BC\u2018\'`';
 const rx=B.size?new RegExp(`(?<![${L}])(?:${[...B].sort((a,b)=>b.length-a.length).map(u=>u.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')})(?![${L}])`,'g'):null;RXC.set(B,{n:B.size,at:UI_AT,rx});return rx}
function uzConvOut(s){const rx=setRx(UI_UZ);return rx?s.replace(rx,m=>uz27(m)):s}
function uzConv(s){s=String(s??'');const rx=setRx(UI_CONV);if(!rx)return uz27(s);let out='',at=0;rx.lastIndex=0;for(const m of s.matchAll(rx)){out+=uz27(s.slice(at,m.index))+m[0];at=m.index+m[0].length}return out+uz27(s.slice(at))}
function uzFix(root){if(!uzNew()||SES.parent)return;try{const w=document.createTreeWalker(root||document.body,NodeFilter.SHOW_TEXT,{acceptNode(n){const e=n.parentElement;if(!e||!n.nodeValue||!/[ʻ‘'`hH]/.test(n.nodeValue))return 2;if(e.closest('script,style,textarea,input,[data-uzkeep]'))return 2;const l=e.closest('[lang]');if(l?l.getAttribute('lang')==='uz':document.documentElement.lang==='uz')return 1;return UI_UZ.size&&curLang()==='uz'?1:2}});const a=[];while(w.nextNode())a.push(w.currentNode);for(const n of a){const l=n.parentElement.closest('[lang]'),inUz=l?l.getAttribute('lang')==='uz':document.documentElement.lang==='uz';const v=inUz?uzConv(n.nodeValue):(curLang()==='uz'?uzConvOut(n.nodeValue):n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}}catch(e){}}
// canvas text (tracing guides, game words) follows the same rule
(function(){try{const P2=CanvasRenderingContext2D.prototype;const isUz=c=>{try{if(!uzNew()||SES.parent)return false;const e=c&&c.closest?c.closest('[lang]'):null;return (e?e.getAttribute('lang'):document.documentElement.lang)==='uz'}catch(e){return false}};for(const fn of ['fillText','strokeText','measureText']){const o=P2[fn];P2[fn]=function(t,...r){if(typeof t==='string'&&/[ʻ‘'`hH]/.test(t)&&isUz(this.canvas))t=uzConv(t);return o.call(this,t,...r)}}}catch(e){}})();
// ---------- no open eyes, no faces: animal and people emoji always show our closed-eye / faceless art ----------
const EMO_LIVE=new Set(['cat','dog','rabbit','horse','sheep','cow','hen','rooster','duck','lion','monkey','zebra','elephant','giraffe','bear','wolf','fox','deer','camel','fish','bird','bee','hedgehog','turkey','falcon','frog','chick','mother','father','grandma','grandpa','baby','family']);
const EMO_RE=new RegExp('('+Object.keys(ART).filter(k=>EMO_LIVE.has(ART[k])).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\uFE0F?','gu');
function emoFix(root){try{const w=document.createTreeWalker(root||document.body,NodeFilter.SHOW_TEXT,{acceptNode(n){EMO_RE.lastIndex=0;if(!n.nodeValue||!EMO_RE.test(n.nodeValue))return 2;const e=n.parentElement;return !e||e.closest('script,style,textarea,input,select,option,title,[data-emokeep]')?2:1}});const a=[];while(w.nextNode())a.push(w.currentNode);for(const n of a){const f=document.createDocumentFragment();let last=0;const v=n.nodeValue;EMO_RE.lastIndex=0;let m;while((m=EMO_RE.exec(v))){if(m.index>last)f.appendChild(document.createTextNode(v.slice(last,m.index)));const im=document.createElement('img');im.className='emo';im.alt='';im.draggable=false;im.src='art/stk-'+ART[m[1]]+'.webp';f.appendChild(im);last=m.index+m[0].length}if(last<v.length)f.appendChild(document.createTextNode(v.slice(last)));n.parentNode.replaceChild(f,n)}}catch(e){}}
const EMO_IMG={};function emoImg(k){const n=ART[k];if(!n||!EMO_LIVE.has(n))return null;if(!EMO_IMG[n]){const i=new Image();i.src='art/stk-'+n+'.webp';EMO_IMG[n]=i}return EMO_IMG[n]}
(function(){try{const P2=CanvasRenderingContext2D.prototype,o=P2.fillText;P2.fillText=function(t,x,y,...r){if(typeof t==='string'&&t.length<=4){const im=emoImg(t.replace(/\uFE0F/g,'').trim());if(im){if(im.complete&&im.naturalWidth){const px=parseFloat((this.font.match(/(\d+(?:\.\d+)?)px/)||[])[1]||16)*1.15;const al=this.textAlign,bl=this.textBaseline;const dx=al==='center'?-px/2:(al==='right'||al==='end')?-px:0;const dy=bl==='middle'?-px/2:(bl==='top'||bl==='hanging')?0:-px*.85;this.drawImage(im,x+dx,y+dy,px,px)}return}}return o.call(this,t,x,y,...r)}}catch(e){}})();
let _uzObs=null;function uzWatch(){if(_uzObs||typeof MutationObserver==='undefined')return;let q=false;_uzObs=new MutationObserver(()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;emoFix(document.body);uzFix(document.body)})});_uzObs.observe(document.body,{childList:true,subtree:true,characterData:true})}
// Owner rule (Dec 22 2026): no voice plays by itself, not on opening a screen, not on picking an answer.
// say() speaks only right after the child taps a Read me / speaker button. Any other say() is held, and a
// floating "Read me" button offers the latest held line instead.
let READ_TAP=0,HELD_SAY=null;
const READ_ME=()=>L4({en:'Read me',uz:'Oʻqib ber',ru:'Прочитай',ar:'اقرأ لي'});
const isReadBtn=el=>{const b=el&&el.closest&&el.closest('button,[role=button],a,.say,[data-say],[data-readme]');return !!b&&(b.matches('[data-say],.say,.snd,.ltspk,[data-readme],#readme')||/M4 10v4h4l5 4V6L8 10z/.test(b.innerHTML))};
['pointerdown','click','keydown'].forEach(t=>document.addEventListener(t,e=>{if(t==='keydown'&&!/^(Enter| )$/.test(e.key))return;if(isReadBtn(e.target))READ_TAP=Date.now()},true));
function hideReadMe(){HELD_SAY=null;const b=document.getElementById('readme');if(b)b.remove()}
function showReadMe(){let b=document.getElementById('readme');if(!b){b=document.createElement('button');b.id='readme';b.className='say';b.type='button';
 b.style.cssText='position:fixed;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));z-index:60;box-shadow:var(--sh)';
 b.onclick=()=>{READ_TAP=Date.now();if(HELD_SAY)say(HELD_SAY.text,HELD_SAY.lang,b)};document.body.appendChild(b)}
 b.innerHTML=SPK+'<span class="lbl">'+esc(READ_ME())+'</span>'}
async function say(text,lang='en',btn=null){if(lang==='uz')text=uzBack(text);
 const p=P();if(p&&p.muted)return;
 if(!btn&&Date.now()-READ_TAP>1500){if(String(text||'').trim()){if(hasClip(text,lang)){HELD_SAY={text,lang};showReadMe()}else(window.__noClip=window.__noClip||new Set()).add(lang+'|'+text)}return}
 if(SPEAKING&&SPEAKING.btn===btn&&btn&&speechActive()){if(performance.now()-SPEAKING.t<STOP_GUARD)return;stopSpeak();return}
 stopSpeak();const g=SAYG;SPEAKING={btn,t:performance.now()};setBtn(btn,true);
 const id=clipId(lang,text);if(typeof AUD!=='undefined'&&AUD.has(id)){const a=vEl(),tok={};CLIP=tok;a.onended=()=>{if(CLIP===tok){CLIP=null;if(SPEAKING&&SPEAKING.btn===btn)stopSpeak()}};a.muted=false;a.src='audio/'+id+'.mp3';try{await a.play();return}catch(e){if(CLIP!==tok||g!==SAYG)return;CLIP=null}}
 // owner rule (Dec 22 2026): no device or AI voice. A line with no recorded clip stays silent and is listed for recording.
 (window.__noClip=window.__noClip||new Set()).add(lang+'|'+text);stopSpeak();
}
const hasClip=(text,lang)=>{if(lang==='uz')text=uzBack(text);return typeof AUD!=='undefined'&&AUD.has(clipId(lang,text))};
function sayBtn(text,lang='en',label){if(label==null)label=READ_ME();const p=P();if(p&&p.muted)return'';if(!hasClip(text,lang)){(window.__noClip=window.__noClip||new Set()).add(lang+'|'+text);return''}return `<button class="say" data-say="${esc(text)}" data-lang="${lang}"${label?'':` aria-label="${esc(L4({en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'}))}"`}>${SPK}<span class="lbl">${label}</span></button>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)say(b.dataset.say,b.dataset.lang,b)});

// ---------- shared contract (see reviews/BUILD.md) ----------
const curLang=()=>{const p=P();return (p&&p.lang)||'en'};
const L4=o=>{if(!o)return'';const l=curLang();return o[l]?uiNote(o[l],l):uiNote(o.en||'','en')};
// L4 as HTML with the right lang/dir, for text that may be Arabic, Russian or Uzbek
const langAttr=(l=curLang())=>l&&l!=='en'?` lang="${l}"${l==='ar'?' dir="rtl"':''}`:'';
const L4h=o=>{const l=curLang(),t=o?(o[l]?l:'en'):'en';return `<span${langAttr(t)}>${esc(uiNote(o?(o[t]||''):'',t))}</span>`};
const tier=(ctx,n)=>{const lv=Math.max(1,Math.min(30,(ctx&&ctx.lvl)||1));return Math.max(0,Math.min(n-1,Math.floor((lv-1)*n/30)))};
// ---------- gradual word difficulty ----------
// wlen: letters a child has to read/spell (Uzbek digraphs count once, Arabic vowel marks and spaces/hyphens don't count)
function wlen(w,lang){w=String(w||'').replace(/[\u064B-\u0652\u0670\s\-ʼ’']/g,'');if(lang==='uz'){let n=0;for(let i=0;i<w.length;){const d=UZ_DIGRAPHS.find(x=>w.toLowerCase().startsWith(x,i));i+=d?d.length:1;n++}return n}return Array.from(w).length}
// lenTarget: level 1..levels walks the word length from lo up to hi, one letter at a time (3 → 4 → 5 → 6 …)
function lenTarget(lv,lo,hi,levels=30){lv=Math.max(1,Math.min(levels,lv||1));if(hi<=lo)return lo;return lo+Math.min(hi-lo,Math.floor((lv-1)*(hi-lo+1)/levels))}
// lenGate: keep only the words that fit this level's length. Widens to shorter words (never far longer) when too few fit.
// o: {lang, levels (default 30), lo, hi, need (default 3), lv (default ctx.lvl)}
function lenGate(arr,ctx,wf=x=>x,o={}){if(!Array.isArray(arr)||arr.length<2)return arr;const lang=o.lang||'en',ls=arr.map(x=>wlen(wf(x),lang)),srt=ls.slice().sort((a,b)=>a-b);
 const lo=Math.max(o.lo||(lang==='ar'?2:3),srt[0]),hi=Math.min(o.hi||12,srt[Math.min(srt.length-1,Math.floor(srt.length*.95))]);const tgt=lenTarget(o.lv||(ctx&&ctx.lvl)||1,lo,hi,o.levels||30),need=Math.min(o.need||3,arr.length);
 for(let d=0;d<=12;d++){const r=arr.filter((x,i)=>ls[i]<=tgt+(d>=2?1:0)&&ls[i]>=tgt-d);if(r.length>=need)return r}return arr}
const isPreReader=p=>!!p&&p.role!=='parent'&&((p.age!=null&&p.age<=5)||(p.grade!=null&&p.grade<=0));
const isTeen=p=>!!p&&(p.role==='parent'||(+p.age||0)>=12);// wording: "My Goals" instead of "Toy Goals"
const isGentle=p=>!!p&&p.role!=='parent'&&(+p.age||0)<8&&p.gentle!==false;// under-8 Gentle mode (no instant fail, slower)
// speaks automatically for pre-readers (respects mute inside say)
function autoSay(text,lang){const p=P();if(!isPreReader(p)||!text)return;try{say(plain(String(text)),lang||curLang())}catch(e){}}
function sfx(kind){try{// owner rule (Dec 22): no sound by itself; effects only if a parent turns them on (SFX.on)
 if(typeof SFX!=='undefined'&&SFX.noise)SFX.noise(kind)}catch(e){}}

// ---------- media: track every <audio>/Audio so limits and the Salah banner can stop it ----------
const MEDIA=new Set();let MEDIA_HOLD=false;
try{const op=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){try{this.__q=/quran/i.test(this.currentSrc||this.src||'')}catch(e){}
 if(MEDIA_HOLD)return new Promise(()=>{});MEDIA.add(this);return op.apply(this,arguments)}}catch(e){}
const mediaPlaying=(onlyQ)=>[...MEDIA].some(m=>!m.paused&&!m.ended&&(!onlyQ||m.__q));
function stopMedia(keepQuran){MEDIA.forEach(m=>{try{if(!m.paused&&!(keepQuran&&m.__q))m.pause();if(m.paused||m.ended)MEDIA.delete(m)}catch(e){}})}
// close full-screen layers (Little Ones .tz, Ibrahim .ufs) and stop sound; arena games pause on 'llc-pause'
function haltActivity(keepQuran){
 $$('.tz').forEach(x=>x.remove());$$('.uwrap.ufs').forEach(x=>x.classList.remove('ufs'));document.body.classList.remove('ufsb');
 try{document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}catch(e){}
 stopSpeak();stopMedia(keepQuran);try{dispatchEvent(new Event('llc-pause'))}catch(e){}
}

// ---------- time tracking & limits ----------
let ACTIVE=null; // {kind:'play'|'quran', listen?:true}
let lastInput=Date.now();
// capture phase: games that stopPropagation() still count as input
['pointerdown','keydown','touchstart','wheel'].forEach(t=>addEventListener(t,()=>{lastInput=Date.now()},{passive:true,capture:true}));
function usedSec(p){const r=rec(p);return r.sec+(p.quranCounts?r.qsec:0)}
const LIM=p=>typeof limitsFor==='function'?limitsFor(p):p;
const capMin=p=>{const r=rec(p);return r.noCap?Infinity:LIM(p).cap+(r.extra||0)};
function inWindow(p){const L=LIM(p);if(!L.hoursOn||!L.from||!L.to||L.from===L.to)return true;const t=hhmm(p),a=L.from,b=L.to;const inside=a<b?(t>=a&&t<b):(t>=a||t<b);if(inside)return true;const r=rec(p);return !!(r.winUntil&&t<r.winUntil)}
function blockKind(p,kind='play'){
 if(!p||p.role==='parent')return null;
 if(S&&S.pauseAll&&S.pauseAll.on&&(!S.pauseAll.day||S.pauseAll.day===dayKey(p)))return 'pause';
 if(rec(p).ended)return 'ended';
 if(kind==='quran'&&!p.quranCounts)return null;
 if(!inWindow(p))return 'hours';
 if(LIM(p).cap>0&&usedSec(p)>=capMin(p)*60)return 'cap';
 return null;
}
function blockReason(p,kind='play'){const k=blockKind(p,kind);if(!k)return null;const L=LIM(p);
 if(k==='pause')return L4(typeof PAUSE_MSG!=='undefined'?PAUSE_MSG:{en:'Time for a break.'});
 if(k==='ended')return L4({en:'Play has ended for today. See you tomorrow!',uz:'Bugungi oʻyin tugadi. Ertaga koʻrishamiz!',ru:'На сегодня игры закончились. До завтра!',ar:'انتهى اللعب لهذا اليوم. نراك غدًا!'});
 if(k==='hours')return L4({en:`Play time is ${L.from}–${L.to}. See you then!`,uz:`Oʻyin vaqti ${L.from}–${L.to}. Koʻrishguncha!`,ru:`Время игр: ${L.from}–${L.to}. До встречи!`,ar:`وقت اللعب ${L.from}–${L.to}. نراك لاحقًا!`});
 const m=capMin(p);return L4({en:`That's all the play time for today (${m} minutes). Great work!`,uz:`Bugungi oʻyin vaqti tugadi (${m} daqiqa). Barakalla!`,ru:`На сегодня время игр закончилось (${m} мин). Молодец!`,ar:`انتهى وقت اللعب اليوم (${m} دقيقة). أحسنت!`})}
// ---------- parent PIN: one lockout for every PIN box (escalates 30 s → 2 → 8 → 32 min → 1 h) ----------
const pinWait=()=>Math.max(0,Math.ceil(((S&&S.lockUntil)||0)-Date.now())/1000|0);
const fmtWait=s=>s>=90?Math.ceil(s/60)+' min':s+' s';
function pinFail(){S.fails=(S.fails||0)+1;if(S.fails>=5){S.lockN=(S.lockN||0)+1;S.lockUntil=Date.now()+Math.min(3600,30*Math.pow(4,S.lockN-1))*1000;S.fails=0}save()}
function checkPin(v){if(!S)return{ok:false,msg:''};const w=pinWait();if(w)return{ok:false,msg:'Too many tries. Wait '+fmtWait(w)+'.'};
 if(String(v||'')===String(S.pin)){S.fails=0;S.lockN=0;S.lockUntil=0;save();return{ok:true}}
 pinFail();const w2=pinWait();return{ok:false,msg:w2?'Too many tries. Wait '+fmtWait(w2)+'.':'That PIN didn’t match.'}}
// PIN digit boxes: auto-advance, Backspace goes back, paste fills, numeric keypad
function pinBoxes(n,label){return `<div class="pinbx" role="group" aria-label="${esc(label)}">${Array.from({length:n},(_,i)=>`<input class="pd" type="password" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="${esc(label)} ${i+1}/${n}">`).join('')}</div>`}
function bindPin(root,done){const ins=$$('.pd',root);const val=()=>ins.map(y=>y.value).join('');
 ins.forEach((x,i)=>{x.oninput=()=>{const t=x.value.replace(/\D/g,'');if(t.length>1){t.split('').forEach((c,j)=>{if(ins[i+j])ins[i+j].value=c});const nx=ins[Math.min(i+t.length,ins.length-1)];nx.focus()}else{x.value=t;if(t&&i<ins.length-1)ins[i+1].focus()}if(val().length===ins.length)done(val())};
  x.onkeydown=e=>{if(e.key==='Backspace'&&!x.value&&i>0){e.preventDefault();ins[i-1].value='';ins[i-1].focus()}else if(e.key==='ArrowLeft'&&i>0)ins[i-1].focus();else if(e.key==='ArrowRight'&&i<ins.length-1)ins[i+1].focus()};
  x.onpaste=e=>{const t=((e.clipboardData||window.clipboardData).getData('text')||'').replace(/\D/g,'');if(!t)return;e.preventDefault();t.slice(0,ins.length-i).split('').forEach((c,j)=>{ins[i+j].value=c});ins[Math.min(i+t.length,ins.length-1)].focus();if(val().length===ins.length)done(val())};
  x.onfocus=()=>{const f=ins.findIndex(y=>!y.value);if(f>=0&&f<i)ins[f].focus()}});
 setTimeout(()=>{if(ins[0]&&!ins[0].disabled)ins[0].focus()},40);
 return{clear(){ins.forEach(y=>y.value='');ins[0]&&ins[0].focus()},dis(on){ins.forEach(y=>y.disabled=on)},shake(){const g=$('.pinbx',root);if(g){g.classList.add('shake');setTimeout(()=>g.classList.remove('shake'),400)}}}}
const demoBanner=()=>S&&S.demo?`<div class="demob" role="note">${S.testFamily?'Test family (ages 2–18)':'Demo'} — parent PIN is 111111</div>`:'';
const pinLen=()=>/^\d{4,12}$/.test(String(S&&S.pin||''))?String(S.pin).length:6;
// PIN prompt (modal, above everything). Resolves true/false.
function askPin(title,body=''){return new Promise(res=>{const d=document.createElement('div');d.className='timesup pinask';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML=`<div class="winbox" style="max-width:400px">${demoBanner()}<p class="wt" style="font-size:24px">${esc(title)}</p>${body}${pinBoxes(pinLen(),'Parent PIN')}<div class="fb bad" aria-live="polite"></div><div class="row" style="justify-content:center"><button type="button" class="btn" data-x>Cancel</button></div></div>`;
 const m=$('.fb',d);const done=v=>{d.remove();res(v)};$('[data-x]',d).onclick=()=>done(false);
 if(pinWait())m.textContent='Too many tries. Wait '+fmtWait(pinWait())+'.';
 document.body.appendChild(d);const bx=bindPin(d,v=>{const c=checkPin(v);if(c.ok)done(true);else{m.textContent=c.msg;bx.shake();bx.clear()}})})}
function nextHalfHours(p){const[h,m]=hhmm(p).split(':').map(Number);const base=h*60+m;const out=[];let t=Math.ceil((base+1)/30)*30;while(out.length<3&&t<24*60){if(t-base>=10)out.push(String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0'));t+=30}if(!out.length)out.push('23:59');return out}
// Time's-up overlay: above every layer, stops the running activity (a Quran recitation finishes its ayah first).
function timesUp(msg,opt={}){
 if($('.timesup:not(.pinask)'))return;
 const p=P();const kind=p?(blockKind(p,(ACTIVE&&ACTIVE.kind)||'play')||blockKind(p,'quran')||'cap'):'cap';
 const running=!!ACTIVE||(CUR&&CUR.v==='act')||!!$('.tz');
 const resume=opt.resume||(running&&CUR&&!['play','cat','who','rooms','room','hw'].includes(CUR.v)?{v:CUR.v,params:{...(CUR.params||{}),y:0}}:null);
 ACTIVE=null;haltActivity(true);try{dispatchEvent(new Event('timesup'))}catch(e){}
 const d=document.createElement('div');d.className='timesup';d.setAttribute('role','alertdialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Time to rest');
 const grant=kind==='hours'?nextHalfHours(p).map(t=>`<button type="button" class="btn sm" data-until="${t}">Allow until ${t}</button>`).join(''):`<button type="button" class="btn sm" data-add="15">+15 min</button><button type="button" class="btn sm" data-add="30">+30 min</button><button type="button" class="btn sm" data-add="all">Rest of today</button>`;
 d.innerHTML=`<div class="winbox">${STAR}<p class="wt">${L4h({en:'Time to rest',uz:'Dam olish vaqti',ru:'Время отдохнуть',ar:'وقت الراحة'})}</p><p${langAttr()}>${esc(msg)}</p><button class="btn pri" id="tok">OK</button>
 <details style="margin-top:12px;text-align:left"><summary class="small" style="cursor:pointer;font-weight:800">Parent: allow more time</summary><input type="password" inputmode="numeric" id="tpin" placeholder="Parent PIN" autocomplete="off" maxlength="12" aria-label="Parent PIN" style="margin-top:8px"><div class="row" style="margin-top:8px">${grant}</div><div class="fb bad" id="tpm" aria-live="polite"></div></details></div>`;
 const close=()=>{d.remove();MEDIA_HOLD=false};
 $('#tok',d).onclick=()=>{close();if(!CUR||CUR.v!=='play')go('play',{},false,true)};
 $$('[data-add],[data-until]',d).forEach(b=>b.onclick=()=>{const c=checkPin($('#tpin',d).value);if(!c.ok){$('#tpm',d).textContent=c.msg;$('#tpin',d).value='';return}
  const pp=P();if(pp){const r=rec(pp);if(r.ended){r.ended=false;r.unlockAt=Date.now()}if(S.pauseAll&&S.pauseAll.on)S.pauseAll={on:false,at:Date.now()};if(b.dataset.until)r.winUntil=b.dataset.until;else if(b.dataset.add==='all')r.noCap=true;else r.extra=(r.extra||0)+(+b.dataset.add)}save();close();
  toast(b.dataset.until?'Allowed until '+b.dataset.until:b.dataset.add==='all'?'No limit for the rest of today':'+'+b.dataset.add+' minutes');
  if(resume&&pp&&!blockKind(pp,'play'))go(resume.v,resume.params,!!CUR&&CUR.v!==resume.v)});
 if(pinWait())$('#tpm',d).textContent='Too many tries. Wait '+fmtWait(pinWait())+'.';
 document.body.appendChild(d);
 // stop the activity underneath; if a Quran recitation is playing, let the current ayah end first
 if(!running)return;
 const leave=()=>{if(d.isConnected&&CUR&&CUR.v!=='play')go('play',{},false,true)};
 const q=[...MEDIA].find(m=>m.__q&&!m.paused&&!m.ended);
 if(q){MEDIA_HOLD=true;let k=0;const f=()=>{if(k++)return;q.removeEventListener('ended',f);q.removeEventListener('pause',f);leave()};q.addEventListener('ended',f);q.addEventListener('pause',f);setTimeout(f,120000)}else leave();
}
let TICKN=0;
// Turn off screen / pause all: the rest screen covers everything at once and comes back until a parent unlocks
setInterval(()=>{const p=P();if(!p||p.role!=='child'||SES.parent||$('.timesup'))return;const k=blockKind(p,'play');if(k==='pause'||k==='ended')timesUp(blockReason(p))},1000);
setInterval(()=>{
 const p=P();if(!p||!ACTIVE||document.hidden)return;
 if($('.salahb')||$('.timesup:not(.pinask)'))return; // Salah reminder showing: clock paused
 if(!ACTIVE.listen&&Date.now()-lastInput>60000&&!mediaPlaying(true))return; // idle (Quran listening still counts)
 const r=rec(p);if(ACTIVE.kind==='quran')r.qsec++;else{r.sec++;if(CUR&&CUR.v==='act'&&CUR.params&&CUR.params.id){r.actSec=r.actSec||{};r.actSec[CUR.params.id]=(r.actSec[CUR.params.id]||0)+1}}
 if(++TICKN%15===0)save();
 if(p.role!=='parent'&&LIM(p).cap>0&&!r.noCap&&(ACTIVE.kind!=='quran'||p.quranCounts)&&capMin(p)*60-usedSec(p)===300)toast(L4({en:'5 minutes left — finish your round',uz:'5 daqiqa qoldi — oʻyinni yakunlang',ru:'Осталось 5 минут — закончи раунд',ar:'بقيت 5 دقائق — أنهِ جولتك'}),curLang());
 const why=blockReason(p,ACTIVE.kind);if(why){save();timesUp(why)}
},1000);
// ---------- Parent Tools auto-lock: 5 min idle, or the app was in the background ≥20 s ----------
let hiddenAt=0;
document.addEventListener('visibilitychange',()=>{if(document.hidden){hiddenAt=Date.now();save();stopSpeak();/* QA-AUD: no voice in the background; iOS would pause it and leave stale state */try{dispatchEvent(new Event('llc-pause'))}catch(e){}}else{if(SES.parent&&hiddenAt&&Date.now()-hiddenAt>=20000)lockParent(true);hiddenAt=0}});
setInterval(()=>{if(SES.parent&&Date.now()-lastInput>300000)lockParent(true)},5000);
// lockParent(): leave Parent Tools. Returns to the child who was playing before the PIN, else to "Who's learning".
function lockParent(auto){if(!SES.parent)return;SES.parent=false;const k=SES.prevPid&&byId(SES.prevPid);SES.prevPid=null;$$('.sheet,.pinask').forEach(x=>x.remove());
 if(k){SES.pid=k.id;go('play',{},false,true)}else{SES.pid=null;go(S?'who':'setup',{},false,true)}toast(L4({en:'Parent Tools locked',uz:'Ota-ona boʻlimi qulflandi',ru:'Раздел родителей закрыт',ar:'أُغلقت أدوات الوالدين'}),curLang())}

// ---------- backup / restore / erase helpers (UI lives in Parent → Settings) ----------
// backupCode(): never contains the PIN or lockout state; keeps at most 365 days.
function backupCode(){const c=JSON.parse(JSON.stringify(S));delete c.pin;delete c.fails;delete c.lockUntil;delete c.lockN;const ks=Object.keys(c.days||{}).sort();while(ks.length>365)delete c.days[ks.shift()];c.backupAt=Date.now();
 return 'LLC1:'+btoa(unescape(encodeURIComponent(JSON.stringify(c))))}
function parseBackup(txt){try{txt=(txt||'').trim();if(!txt.startsWith('LLC1:'))return null;const d=JSON.parse(decodeURIComponent(escape(atob(txt.slice(5)))));if(!d||!Array.isArray(d.profiles)||!d.profiles.length)return null;d.days=d.days||{};d.flags=d.flags||[];return d}catch(e){return null}}
function backupSummary(d){const when=new Date(d.backupAt||d.savedAt||Date.now());return `Backup from ${when.toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})} · ${d.profiles.map(p=>p.name).join(', ')} · ${Object.keys(d.days||{}).length} days of progress`}
async function shareBackup(){const c=backupCode();const name='little-language-club-backup-'+dayKey(S.profiles[0])+'.txt';
 try{const f=new File([c],name,{type:'text/plain'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Backup'});S.lastBackup=Date.now();save();return true}}catch(e){if(e&&e.name==='AbortError')return false}
 try{const b=new Blob([c],{type:'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();S.lastBackup=Date.now();save();return true}catch(e){return false}}
// restoreBackup(txt[,newPin]): asks for the PIN, shows a preview, keeps an undo copy for 24 h. Resolves true when done.
async function restoreBackup(txt,newPin){const d=parseBackup(txt);if(!d){toast('That doesn’t look like a backup from this app.');return false}
 if(S&&!await askPin('Replace current data?',`<p class="small">${esc(backupSummary(d))}</p><p class="small muted">This replaces the family on this device${SYNC_ON?' and on every device signed in to this account':''}. Enter the parent PIN to continue.</p>`))return false;
 const pin=(S&&S.pin)||d.pin||newPin;if(!/^\d{4,12}$/.test(String(pin||''))){toast('Choose a parent PIN first.');return false}
 try{if(S)localStorage.setItem(KEY+'-undo',JSON.stringify({at:Date.now(),S}))}catch(e){}
 d.pin=String(pin);d.fails=0;d.lockUntil=0;d.lockN=0;delete d.demo;S=d;save();SES.pid=null;SES.parent=false;SES.prevPid=null;toast('Restored');go('who',{},false,true);return true}
function canUndoRestore(){try{const u=JSON.parse(localStorage.getItem(KEY+'-undo')||'null');return !!(u&&Date.now()-u.at<86400000)}catch(e){return false}}
async function undoRestore(){try{const u=JSON.parse(localStorage.getItem(KEY+'-undo')||'null');if(!u||Date.now()-u.at>86400000)return false;if(!await askPin('Undo the restore?'))return false;S=u.S;localStorage.removeItem(KEY+'-undo');save();SES.pid=null;SES.parent=false;go('who',{},false,true);return true}catch(e){return false}}
// eraseFamily(): offers a backup first, needs the PIN, states the scope.
async function eraseFamily(){const ok=await askPin('Erase everything?',`<p class="small">This erases all profiles, stars and reports on this device${SYNC_ON?' <b>and on every device signed in to this account</b>':''}. It can’t be undone.</p><p><button type="button" class="btn sm pri" id="ebk">Save a backup first</button></p><p class="small muted">Enter the parent PIN to erase.</p>`);
 if(!ok)return false;S=null;save();SES.pid=null;SES.parent=false;SES.prevPid=null;SES.ui={};go('setup',{},false,true);return true}
document.addEventListener('click',e=>{if(e.target&&e.target.id==='ebk'){e.preventDefault();shareBackup().then(ok=>toast(ok?'Backup saved':'Saving files isn’t available here — use Copy backup code'))}});

// ---------- stars, tasks, missions ----------
// award(): at most 3 stars per activity per day and 20 per child per day (toy goals stay realistic);
// pass key to refuse a second star for the same content on the same day. Returns stars actually given.
const STAR_CAP_ACT=3,STAR_CAP_DAY=20;
function award(p,n=1,id=null,key=null){if(!p||n<=0)return 0;const r=rec(p);r.starBy=r.starBy||{};
 if(!id)id=CUR?(CUR.v==='act'&&CUR.params?CUR.params.id:CUR.v+(CUR.params&&CUR.params.id!=null?':'+CUR.params.id:'')):'misc';
 const k=key!=null?id+'|'+key:null;r.starKeys=r.starKeys||[];if(k&&r.starKeys.includes(k))return 0;
 const give=Math.max(0,Math.min(n,STAR_CAP_ACT-(r.starBy[id]||0),STAR_CAP_DAY-(r.stars||0)));if(!give)return 0;
 if(k)r.starKeys.push(k);r.starBy[id]=(r.starBy[id]||0)+give;p.stars+=give;r.stars+=give;
 if(p.sadaqah){const ev=+p.sadaqah||10;for(let i=0;i<give;i++){p.sqN=(p.sqN||0)+1;if(p.sqN%ev===0&&p.stars>0){p.stars--;p.sjar=(p.sjar||0)+1}}}
 updTop();return give}
const mPlan=p=>typeof missionPlan==='function'?missionPlan(p):((p.mission&&p.mission.acts)||[]);
function missionActs(p){return (p.mission&&p.mission.on&&p.role!=='parent')?mPlan(p).filter(id=>(typeof PSEUDO!=='undefined'&&PSEUDO[id])?(id!=='quran'||p.quranOK):ACT[id]&&allowed(p,id)):[]}
function nextMissionStep(p,except){const r=rec(p);return missionActs(p).find(id=>id!==except&&!r.mission.includes(id))}
// missionStep(p,id): credit one mission step (only call on success). Completion: toast + 2 bonus stars once a day (not when the mission contains Quran).
function missionStep(p,id){const r=rec(p);if(!p.mission||!p.mission.on||!mPlan(p).includes(id)||r.mission.includes(id))return false;r.mission.push(id);
 const all=missionActs(p);if(all.length&&all.every(x=>r.mission.includes(x))&&!r.missionDone){r.missionDone=true;sfx('win');
  if(!all.includes('quran')){p.stars+=2;r.stars+=2;updTop()}toast(L4({en:'Mission complete! Masha’Allah',uz:'Vazifa bajarildi! Mashaalloh',ru:'Миссия выполнена! Машаллах',ar:'اكتملت المهمة! ما شاء الله'}),curLang())}
 else toast(L4({en:'Mission step complete!',uz:'Vazifa bosqichi bajarildi!',ru:'Шаг миссии выполнен!',ar:'اكتملت خطوة من المهمة!'}),curLang());save();return true}
// logTask: ok=success; graded defaults to true except Action / Little ones / Quran (or a.noGrade).
// Stars, level steps and mission credit only on ok. Returns stars given.
const NOGRADE=['Action','Little ones','Quran'];
function logTask(p,id,{ok=true,first=false,graded,star=true,skill=null,level=true,key=null,subj=null,pk=null,half=false}={}){
 const a=ACT[id]||{};const r=rec(p);if(graded===undefined)graded=!NOGRADE.includes(a.subj)&&!a.noGrade;
 if(ok&&p.role==='child')try{hwHook(p,'act',id,pk||id)}catch(e){}
 if(a.subj!=='Quran')r.tasks++;
 if(graded){r.graded++;if(first&&ok)r.first++;const s=subj||a.subj||'Other';r.subj[s]=r.subj[s]||{c:0,a:0};r.subj[s].a++;if(first&&ok)r.subj[s].c++;
  if(skill){r.skills[skill]=r.skills[skill]||{c:0,a:0};r.skills[skill].a++;if(first&&ok)r.skills[skill].c++}}
 else r.plays=(r.plays||0)+1;
 r.acts[id]=(r.acts[id]||0)+1;
 const got=star&&ok?award(p,1,id,key):0;
 if(ok)missionStep(p,id);
 if(level&&!a.noLevel&&a.kind!=='quiz'&&graded!==false){const g0=prog(p,pk||id);g0.r=(g0.r||[]).concat(ok&&first?1:0).slice(-10)}// last 10 results: 1 = right first try
 if(ok&&level&&!a.noLevel&&a.kind!=='quiz'){const g=prog(p,pk||id);g.n+=half?.5:1;// a win after retries is half a step
const R10=g.r||[],acc=R10.length?R10.reduce((s,x)=>s+x,0)/R10.length:1;// level up only after 6 wins AND about 80% right first try lately (Bloom's mastery rule)
if(g.lvl<30&&((g.n>=6&&(R10.length<5||acc>=.8))||g.n>=12)){g.r=[];// 12 steady wins also move on, so no child is ever stuck
g.lvl++;g.n=0;toast(L4({en:'Level '+g.lvl+' unlocked!',uz:g.lvl+'-daraja ochildi!',ru:'Открыт уровень '+g.lvl+'!',ar:'فُتح المستوى '+g.lvl+'!'}),curLang())}}
 save();return got;
}
// recent activities per profile (Continue row)
function noteRecent(p,id){if(!p||!id)return;p.recent=[id,...(p.recent||[]).filter(x=>x!==id)].slice(0,6)}
const recentActs=p=>((p&&p.recent)||[]).filter(id=>ACT[id]&&ACT[id].subj!=='Quran').slice(0,3);
// logQ: every question gets a stable id (flags should use it, not the array index)
let QN=0;
function logQ(p,e){const r=rec(p);r.ql=r.ql||[];if(r.ql.length>=400)r.ql.shift();r.ql.push({id:Date.now().toString(36)+'-'+(QN++).toString(36),at:hhmm(p),...e});save()}
const plain=h=>{const d=document.createElement('div');d.innerHTML=h;return (d.textContent||'').trim()||h};
function celebrate(el){sfx('win');
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.className='confetti';el.appendChild(c);const W=c.width=el.clientWidth,H=c.height=el.clientHeight,g=c.getContext('2d');
 const cols=['#9C7B45','#C9A86A','#313B33','#7C8A6E','#B0413E','#E2B33C'];const ps=[...Array(70)].map(()=>({x:W/2,y:H*.45,vx:(Math.random()-.5)*520,vy:-Math.random()*520-120,r:Math.random()*6,s:3+Math.random()*5,c:cols[Math.floor(Math.random()*cols.length)]}));let t0=performance.now();
 const f=t=>{const dt=.016,el2=(t-t0)/1000;g.clearRect(0,0,W,H);ps.forEach(q=>{q.vy+=900*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.r+=.2;g.save();g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle=q.c;g.fillRect(-q.s/2,-q.s/4,q.s,q.s/2);g.restore()});if(el2<1.6&&c.isConnected)requestAnimationFrame(f);else c.remove()};requestAnimationFrame(f)}
// ---------- routing with a real Back stack (+ hardware / swipe Back) ----------
const HIST=[];let CUR=null;
const TOPS=['play','quran','stories','goals','parent','hub','learn','shop','reports','settings'];
function go(v,params={},push=true,reset=false){
 if(reset)HIST.length=0;else if(push&&CUR){CUR.params={...(CUR.params||{}),y:scrollY};HIST.push(CUR);if(HIST.length>20)HIST.shift()}
 CUR={v,params};hideReadMe();render();
}
// ---------- navigation: every screen says where Back goes, and shows the path (Play › Math › Game) ----------
const NAVN={play:{en:'Play',uz:'Oʻyin',ru:'Игры',ar:'العب'},stories:{en:'Read',uz:'Oʻqish',ru:'Чтение',ar:'اقرأ'},quran:{en:'Quran',uz:'Qurʼon',ru:'Коран',ar:'القرآن'},goals:{en:'Goals',uz:'Maqsadlar',ru:'Цели',ar:'الأهداف'},rooms:{en:'Languages',uz:'Tillar',ru:'Языки',ar:'اللغات'},who:{en:'Who’s learning',uz:'Kim oʻqiydi',ru:'Кто учится',ar:'من يتعلم'}};
function viewName(e){if(!e)return '';try{const v=e.v,q=e.params||{};if(v==='cat')return catN(q.s);if(v==='room'){const R=roomOf(q.r);return R?L4(R.n):''}if(v==='act'&&ACT[q.id])return aT(q.id);return NAVN[v]?L4(NAVN[v]):''}catch(x){return ''}}
function backTarget(){if(HIST.length)return HIST[HIST.length-1];if(!CUR)return null;if(CUR.v==='act'||CUR.v==='cat'||CUR.v==='rooms'||CUR.v==='room')return {v:'play'};return null}
// the path to this screen, each step tappable
function crumbs(steps){const p=P();if(!p||SES.parent)return '';return `<nav class="crumbs" aria-label="${esc(L4({en:'You are here',uz:'Siz shu yerdasiz',ru:'Вы здесь',ar:'أنت هنا'}))}"${langAttr()}>${steps.map((s,i)=>i<steps.length-1?`<button class="cr" data-crumb="${i}">${esc(s[0])}</button><span class="crs" aria-hidden="true">›</span>`:`<span class="cr now" aria-current="page">${esc(s[0])}</span>`).join('')}</nav>`}
function bindCrumbs(root,steps){$$('[data-crumb]',root).forEach(b=>b.onclick=()=>{const st=steps.slice(0,+b.dataset.crumb+1);HIST.length=0;st.slice(0,-1).forEach(s=>HIST.push({v:s[1],params:s[2]||{}}));const last=st[st.length-1];CUR={v:last[1],params:last[2]||{}};render()})}
function back(){
 if($('.tz')||$('.timesup:not(.pinask)'))return; // gated full-screen play / time's up: Back does nothing
 if(HIST.length){CUR=HIST.pop();render();return}
 if(!SES.parent&&P()&&CUR&&['act','cat','room','rooms'].includes(CUR.v)){go('play',{},false,true);return}
 if(!CUR||CUR.v==='who')return;
 if(SES.parent&&CUR.v!=='hub'&&CUR.v!=='pin'){go('hub',{},false,true);return}
 if(['pin','pinreset','pinnew'].includes(CUR.v)&&P()){go('play',{},false,true);return}// cancel PIN: keep the child signed in
 go(S?'who':'setup',{},false,true);
}
// one "trap" history entry keeps hardware/swipe Back inside the app
let HTRAP=false;
function armHist(){if(HTRAP)return;try{history.pushState({llc:1},'');HTRAP=true}catch(e){}}
addEventListener('popstate',()=>{HTRAP=false;if(!CUR||CUR.v==='who'||CUR.v==='setup')return;
 if($('.sheet')){$$('.sheet').forEach(x=>x.remove());armHist();return}
 if(HIST.length||!TOPS.includes(CUR.v))back();
 armHist()});
function confirmSheet(title,text,yes,cb){const d=document.createElement('div');d.className='sheet';
 d.innerHTML=`<div class="sheetbox" role="dialog" aria-modal="true" aria-label="${esc(title)}"><h3${langAttr()}>${esc(title)}</h3><p class="muted"${langAttr()}>${esc(text)}</p><div class="row"><button class="btn pri" data-y>${esc(yes)}</button><button class="btn" data-n>${esc(L4({en:'Cancel',uz:'Bekor qilish',ru:'Отмена',ar:'إلغاء'}))}</button></div></div>`;
 document.body.appendChild(d);const ek=e=>{if(e.key==='Escape')close()};const close=()=>{d.remove();removeEventListener('keydown',ek)};addEventListener('keydown',ek);
 d.onclick=e=>{if(e.target===d)close()};$('[data-n]',d).onclick=close;$('[data-y]',d).onclick=()=>{close();cb()};setTimeout(()=>$('[data-y]',d).focus(),20)}
$('#backBtn').onclick=back;
$('#whoBtn').onclick=()=>{if(SES.parent){lockParent();return}
 const sw=()=>{SES.pid=null;go('who',{},false,true)};
 if(CUR&&(CUR.v==='act'||ACTIVE))confirmSheet(L4({en:'Switch person?',uz:'Boshqa odamga oʻtasizmi?',ru:'Сменить игрока?',ar:'تغيير الشخص؟'}),L4({en:'This will leave the activity you are playing.',uz:'Bu oʻynayotgan mashgʻulotingizdan chiqaradi.',ru:'Это закроет текущее занятие.',ar:'سيؤدي هذا إلى مغادرة النشاط الحالي.'}),L4({en:'Switch',uz:'Oʻtish',ru:'Сменить',ar:'تغيير'}),sw);
 else sw()};
$$('#nav button').forEach(b=>b.onclick=()=>{const t=b.dataset.tab;if(t==='parent'&&!SES.parent){go('pin',{to:'hub'});return}
 if(t==='reader'){const pos=(P()&&P().rd&&P().rd.pos)||{n:1,i:0};go('reader',{n:pos.n,i:pos.i},false,true);return}
 if(CUR&&CUR.v===t&&!HIST.length)return;go(t,{},false,true)});
$('#brandBtn').onclick=()=>{const p=P();if(!p||$('.tz'))return;if(CUR&&CUR.v==='act')return back();go(SES.parent?'hub':'play',{},false,true)};
// which bottom tab lights up for each view (parent set / kids set)
const NAV_OF={shop:'shop',learn:'learn',learnsub:'learn',guides:'learn',liked:'learn',stories:'stories',story:'stories',sport:'stories',sports:'stories',play:'play',cat:'play',act:'play',duas:'quran',
 reader:'reader',quran:'quran',reports:'reports',rep:'reports','p-reports':'reports','p-flags':'reports',settings:'settings',pman:'settings',parent:'settings',feedback:'settings',goals:'goals'};
function navTab(v){if(!SES.parent)return NAV_OF[v]||v;if(v==='quran'||v==='p-quran')return 'reader';if(v.startsWith('p-'))return 'settings';const t=NAV_OF[v];return ['stories','play','quran'].includes(t)?'learn':t||v}
function updTop(){
 const p=P();$('#starPill').hidden=!p||SES.parent;$('#whoBtn').hidden=!p;$('#nav').hidden=!p;$('#navP').hidden=!SES.parent;$('#navK').hidden=!!SES.parent;
 if(p){$('#starN').textContent=p.stars.toLocaleString({uz:'uz-Latn',ru:'ru',ar:'ar-u-nu-latn'}[curLang()]||'en');$('#whoBtn').textContent=SES.parent?'Lock':p.role==='parent'?'Parent':String(p.name).replace(/\s*\(sample\)\s*$/,'');
  $('#whoBtn').setAttribute('aria-label',SES.parent?'Lock Parent Tools':'Switch person ('+p.name+')');
  const gb=$('#nav [data-tab=goals]');gb.hidden=p.role!=='parent'&&!p.goalsOn;
  const qb=$('#nav [data-tab=quran]');qb.hidden=p.role!=='parent'&&!p.quranOK;}
}
function render(){
 const app=$('#app');try{const ar=curLang()==='ar';document.documentElement.classList.toggle('kidrtl',ar);app.dir=ar?'rtl':'ltr';app.lang=curLang();document.documentElement.lang=curLang();uzWatch()}catch(e){}ACTIVE=null;stopSpeak();stopMedia();document.body.classList.remove('gaming','inact');
 $$('.tz,.sheet').forEach(x=>x.remove());if(document.body.classList.contains('ufsb')){document.body.classList.remove('ufsb');try{document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}catch(e){}}
 const v=CUR.v;
 if(v==='setup'&&!SYNC_OK){app.innerHTML=`<div class="card" style="max-width:420px;margin:40px auto;text-align:center"><p style="font-weight:800">Looking for your family…</p><p class="small muted">Checking your private Claude storage. This takes a few seconds.</p></div>`;$('#backBtn').hidden=true;updTop();whenSynced().then(()=>{if(CUR&&CUR.v==='setup')render()});return}
 const p=P();
 $('#backBtn').hidden=v==='who'||v==='hub'||(HIST.length===0&&!(SES.parent&&v!=='pin')&&(TOPS.includes(v)||(v==='setup'&&!S)));
 {const bt=!SES.parent&&p?viewName(backTarget()):'';$('#backLbl').textContent=bt||(v==='act'?L4({en:'Exit',uz:'Chiqish',ru:'Выход',ar:'خروج'}):L4({en:'Back',uz:'Orqaga',ru:'Назад',ar:'رجوع'}));document.body.classList.toggle('kidnav',!!bt);$('#backBtn').setAttribute('aria-label',(L4({en:'Back to',uz:'Qaytish:',ru:'Назад:',ar:'رجوع إلى'}))+' '+(bt||''))}
 const nt=navTab(v);$$('#nav button').forEach(b=>{const on=b.dataset.tab===nt;b.classList.toggle('on',on);on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
 if(TOPS.includes(v))try{history.replaceState(history.state,'','#'+v)}catch(e){}
 document.body.classList.toggle('par',!!SES.parent||!!(p&&p.role==='parent'));document.body.classList.toggle('pre',isPreReader(p));
 updTop();applyTheme();
 try{const NT={play:{en:'Play',uz:'Oʻyin',ru:'Игры',ar:'العب'},stories:{en:'Read',uz:'Oʻqish',ru:'Чтение',ar:'اقرأ'},quran:{en:'Quran',uz:'Qurʼon',ru:'Коран',ar:'القرآن'},goals:{en:'Goals',uz:'Maqsadlar',ru:'Цели',ar:'الأهداف'},parent:{en:'Parent',uz:'Ota-ona',ru:'Родители',ar:'الوالدان'}};$$('#navK button').forEach(b=>{const k=NT[b.dataset.tab];if(!k)return;const t=[...b.childNodes].filter(n=>n.nodeType===3).pop()||[...b.querySelectorAll('*')].map(()=>null)[0];if(t&&t.nodeType===3)t.textContent=L4(k)})}catch(e){}
 const fn=VIEWS[v];app.innerHTML='';$$('.uov').forEach(x=>x.remove());fn(app,CUR.params||{});
 // school / teacher entry on the profile chooser and the first-run setup
 if((v==='who'||(v==='setup'&&!S))&&!SES.parent){const d=document.createElement('p');d.style.cssText='text-align:center;margin:28px 0 8px';d.innerHTML=`<button class="btn sm" id="schgo">🏫 ${SCH?'School profile: '+esc(SCH.name):'I’m a school or teacher'}</button>`;app.appendChild(d);$('#schgo').onclick=async()=>{if(!SCH&&S&&!S.demo&&!await askPin('Set up a school on this device?','<p class="small">This device has a family. A parent enters the PIN to add a school profile.</p>'))return;go(SCH?'school':'school-setup',{})}}
 const y=CUR.params&&CUR.params.y||0;scrollTo(0,y);if(y)requestAnimationFrame(()=>scrollTo(0,y));
 if(v!=='who'&&v!=='setup')armHist();
}
// screen-reader feedback + Salah banner: watch for new nodes
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){if(n.nodeType!==1)continue;
 if(n.classList.contains('fb')&&!n.hasAttribute('aria-live'))n.setAttribute('aria-live','polite');
 if(n.querySelectorAll)n.querySelectorAll('.fb:not([aria-live])').forEach(x=>x.setAttribute('aria-live','polite'));
 if(n.classList.contains('salahb')){if($('.tz'))go('play',{},false,true);haltActivity(true);if(mediaPlaying(true))MEDIA_HOLD=true;}}
 for(const m of ms)for(const n of m.removedNodes)if(n.nodeType===1&&n.classList&&n.classList.contains('salahb')&&!$('.timesup:not(.pinask)'))MEDIA_HOLD=false;
}).observe(document.body,{childList:true,subtree:true});
const KID_THEMES={afia:['Afia (default)','#313B33','#F8F5EE'],rose:['Pink','#B4426A','#FDF1F4'],ocean:['Blue','#2F5F8F','#EEF5FB'],mint:['Green','#2F6E54','#EEF7F2'],lavender:['Purple','#5B4A8B','#F4F1FA'],sunshine:['Yellow','#8A5A12','#FFF8E8']};
function applyTheme(){const p=P();const t=p&&p.role==='child'&&!SES.parent&&p.theme&&p.theme!=='afia'?p.theme:'';if(t)document.body.dataset.kid=t;else delete document.body.dataset.kid}
const VIEWS={};

// ---------- who's playing ----------
VIEWS.who=app=>{
 if(!S)return go('setup',{},false,true);
 SES.pid=null;SES.parent=false;SES.prevPid=null;updTop();
 const kids=S.profiles.filter(p=>p.role==='child');
 app.innerHTML=`<style>.who{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,140px),1fr));gap:14px;margin-top:18px}
 .kid{min-height:140px;border-radius:24px;border:1px solid var(--line);background:var(--card);box-shadow:var(--sh);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font-weight:800;font-size:20px;padding:10px}
 .kid.par{min-height:64px;flex-direction:row;font-size:16px;grid-column:1/-1;justify-self:start;padding:0 18px;border-radius:32px}.kid.par .av{width:40px;height:40px}.kid.par .av svg{width:22px;height:22px}
 .av{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;background:var(--soft);color:var(--brass);font-family:"Cormorant Garamond",serif;font-size:34px;font-weight:700}
 .kid small{font-size:14px;color:var(--mut);font-weight:700}.whohero{max-width:640px;padding:4px 2px}.whohero h1{margin:0;color:var(--ink);font-size:clamp(26px,5vw,36px);letter-spacing:-.01em}</style>
 <div class="whohero"><h1>Who’s learning today?</h1></div>
 <div class="who">${kids.map(k=>`<button class="kid" data-k="${k.id}" ${k.theme&&KID_THEMES[k.theme]&&k.theme!=='afia'?`style="background:${KID_THEMES[k.theme][2]};border-color:${KID_THEMES[k.theme][1]}33"`:''}><span class="av" ${k.theme&&KID_THEMES[k.theme]&&k.theme!=='afia'?`style="background:${KID_THEMES[k.theme][1]};color:#fff"`:''}>${esc(Array.from(k.name||'?')[0]||'?')}</span>${esc(k.name)}<small>${gradeName(k.grade,k.age)} · ${k.stars.toLocaleString()} stars</small></button>`).join('')}
 <button class="kid par" data-parent="1"><span class="av"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span>Parent · PIN</button></div>
 ${S.pinReset?`<p class="small" style="margin-top:14px">A parent PIN reset was started on ${esc(new Date(S.pinReset.at).toLocaleString([], {weekday:'short',hour:'numeric',minute:'2-digit'}))}. Parents: if you didn’t start it, tap Parent · PIN and enter your PIN to cancel it.</p>`:''}<p class="small muted" style="margin-top:18px">${S.demo?'You’re looking at a sample family (parent PIN 111111). ':''}${SYNC_ON?'Saved on this device and in your private Claude storage, so it follows you to your other devices.':'Saved on this device and browser.'}</p>
 <div class="row" style="margin-top:6px"><button class="btn sm" id="fbk">Send feedback</button>${S.demo?'<button class="btn sm pri" id="own">Create my own family</button>':''}</div>`;
 $('#fbk',app).onclick=()=>go('feedback');if($('#own',app))$('#own',app).onclick=()=>go('setup',{fromDemo:1});
 $$('[data-k]',app).forEach(b=>b.onclick=()=>{const k=byId(b.dataset.k);if(k&&k.kpin){go('kpin',{id:k.id});return}SES.pid=b.dataset.k;SES.parent=false;go('play',{},false,true)});
 $('[data-parent]',app).onclick=()=>go('pin',{to:'hub'});
};
function unlockParent(to){SES.parent=true;const cur=P();if(cur&&cur.role==='child')SES.prevPid=cur.id;const par=S.profiles.find(p=>p.role==='parent');if(par&&(!cur||cur.role!=='parent'))SES.pid=par.id;lastInput=Date.now();go(VIEWS[to]?to:'hub',{},false,true)}
VIEWS.pin=(app,prm)=>{if(S&&S.demo&&S.pin!=='111111'){S.pin='111111';save()}const n=pinLen();
 app.innerHTML=`<div class="card pinc">${demoBanner()}<h2>Parent PIN</h2><p class="muted">Enter your ${n}-digit parent PIN.</p>${pinBoxes(n,'Parent PIN')}<div class="fb bad" id="pmsg" aria-live="polite"></div>
 <div class="row" style="margin-top:10px"><button class="btn" id="pcx" style="flex:1">Cancel</button><button class="btn" id="fgt" style="flex:1">Forgot PIN?</button></div></div>`;
 $('#pcx').onclick=back;$('#fgt').onclick=()=>go('pinreset',{to:prm.to});
 const m=$('#pmsg');let tl=0;
 const bx=bindPin(app,v=>{const c=checkPin(v);if(c.ok){if(S.pinReset){delete S.pinReset;save();toast('PIN reset request cancelled')}if(String(S.pin).length!==6&&!S.demo){SES.pinOK=Date.now();go('pinnew',{to:prm.to},false);return}unlockParent(prm.to);return}m.textContent=c.msg;bx.shake();bx.clear();tickLock()});
 const tickLock=()=>{const w=pinWait();bx.dis(!!w);clearTimeout(tl);if(w){m.textContent='Too many tries. Wait '+fmtWait(w)+'.';tl=setTimeout(()=>{if(m.isConnected)tickLock()},1000)}else if(/^Too many/.test(m.textContent)){m.textContent='';bx.clear()}};
 tickLock();
};
// older 4-digit (or other length) parent PINs move to 6 digits on the next unlock
VIEWS.pinnew=(app,prm)=>{if(!SES.pinOK||Date.now()-SES.pinOK>300000)return go('pin',{to:prm.to},false,true);let first='';
 const draw=msg=>{app.innerHTML=`<div class="card pinc"><h2>${first?'Repeat the new PIN':'Choose a new 6-digit PIN'}</h2><p class="muted">Parent PINs now have 6 digits. ${first?'Enter it once more.':'Pick 6 digits only grown-ups know.'}</p>${pinBoxes(6,'New parent PIN')}<div class="fb bad" aria-live="polite">${msg||''}</div></div>`;
  bindPin(app,v=>{if(!first){first=v;draw();return}if(v!==first){first='';draw('The PINs didn’t match. Try again.');return}S.pin=v;S.fails=0;S.lockUntil=0;S.lockN=0;SES.pinOK=0;save();toast('New PIN saved');unlockParent(prm.to)})};
 draw()};
// a child's own 4-digit PIN (set by a parent in Settings → Manage profile)
VIEWS.kpin=(app,{id})=>{const k=byId(id);if(!k||!k.kpin)return go('who',{},false,true);S.kf=S.kf||{};const f=S.kf[id]=S.kf[id]||{n:0,until:0};
 app.innerHTML=`<div class="card pinc" style="text-align:center">${demoBanner()}<span class="avt lg" style="margin:0 auto 8px">${esc((Array.from(k.name)[0]||'?').toUpperCase())}</span><h2${langAttr()}>${esc(k.name)}</h2><p class="muted"${langAttr()}>${esc(L4({en:'Type your 4-digit PIN.',uz:'4 xonali PIN kodingizni kiriting.',ru:'Введи свой PIN из 4 цифр.',ar:'اكتب رمزك المكوّن من 4 أرقام.'}))}</p>${pinBoxes(4,'PIN')}<div class="fb bad" id="kmsg" aria-live="polite"></div><p class="small muted"${langAttr()}>${esc(L4({en:'Forgot it? Ask a parent.',uz:'Unutdingizmi? Ota-onangizdan soʻrang.',ru:'Забыл? Спроси у родителя.',ar:'نسيته؟ اسأل أحد والديك.'}))}</p></div>`;
 const m=$('#kmsg');const wait=()=>{const w=Math.ceil((f.until-Date.now())/1000);bx.dis(w>0);if(w>0){m.textContent=L4({en:'Wait',uz:'Kuting',ru:'Подожди',ar:'انتظر'})+' '+w+' s';setTimeout(()=>{if(m.isConnected)wait()},1000)}else if(f.until){f.until=0;m.textContent='';bx.clear();save()}};
 const bx=bindPin(app,v=>{if(v===String(k.kpin)){f.n=0;save();SES.pid=k.id;SES.parent=false;go('play',{},false,true);return}f.n++;bx.shake();bx.clear();m.textContent=L4({en:'That’s not your PIN.',uz:'Bu sizning PIN kodingiz emas.',ru:'Это не твой PIN.',ar:'هذا ليس رمزك.'});if(f.n>=5){f.n=0;f.until=Date.now()+30000;wait()}save()});wait()};
// PIN reset: parent's full name + a 3-digit × 2-digit product (wrong answers count toward the PIN lockout), then a 24-hour wait on this device
// (AC-03: a child could otherwise reset the PIN in one sitting). Entering the right parent PIN during the wait cancels the reset,
// and the Who's learning screen shows that a reset is waiting, so a parent sees it.
const PIN_RESET_WAIT=24*3600*1000;
VIEWS.pinreset=(app,prm)=>{
 const par=S.profiles.find(p=>p.role==='parent');let a,b,step=S.pinReset?(Date.now()-S.pinReset.at>=PIN_RESET_WAIT?3:2):1,iv=0;const newQ=()=>{a=rnd(112,989);b=rnd(13,97)};newQ();
 const readyAt=()=>new Date(S.pinReset.at+PIN_RESET_WAIT).toLocaleString([], {weekday:'short',hour:'numeric',minute:'2-digit'});
 const norm=s=>String(s||'').trim().toLowerCase().replace(/\s+/g,' ');
 const draw=msg=>{clearInterval(iv);app.innerHTML=`<div class="card" style="max-width:460px;margin:30px auto"><h2>Reset parent PIN</h2>
 ${step===1?`<p class="muted small">Grown-ups only. Wrong answers count toward the PIN lockout.</p>
 <form id="rf"><label for="rn">Parent’s full name, exactly as it was set up</label><input type="text" id="rn" autocomplete="off" autocapitalize="words" spellcheck="false"><label for="ra">What is ${a} × ${b}?</label><input type="text" inputmode="numeric" id="ra" autocomplete="off"><div class="fb bad" id="rm" aria-live="polite"></div><button class="btn pri" style="width:100%">Continue</button></form>`
 :step===2?`<p id="rw">For safety, a new PIN can be chosen on this device after 24 hours: <b>${esc(readyAt())}</b>.</p><p class="muted small">The app keeps working for the children meanwhile. If you remember the PIN, enter it on the Parent PIN screen and this reset is cancelled.</p>`
 :`<p class="muted small">Choose a new 6-digit PIN.</p><form id="rf"><label for="n1">New PIN</label><input type="password" inputmode="numeric" id="n1" maxlength="6" autocomplete="new-password"><label for="n2">Repeat new PIN</label><input type="password" inputmode="numeric" id="n2" maxlength="12" autocomplete="new-password"><div class="fb bad" id="rm" aria-live="polite"></div><button class="btn pri" style="width:100%">Save new PIN</button></form>`}
 <button class="btn" id="rcx" style="width:100%;margin-top:10px">Cancel</button></div>`;
  $('#rcx').onclick=back;
  if(step===2)return;
  const m=$('#rm');if(msg)m.textContent=msg;else if(step===1&&pinWait())m.textContent='Too many tries. Wait '+fmtWait(pinWait())+'.';
  $('#rf').onsubmit=e=>{e.preventDefault();
   if(step===1){const w=pinWait();if(w){m.textContent='Too many tries. Wait '+fmtWait(w)+'.';return}
    if(par&&norm($('#rn').value)===norm(par.name)&&+$('#ra').value.trim()===a*b){S.pinReset={at:Date.now()};save();step=2;draw();return}
    pinFail();newQ();draw(pinWait()?'Too many tries. Wait '+fmtWait(pinWait())+'.':'That’s not right. Ask a parent to help.');return}
   const p1=$('#n1').value,p2=$('#n2').value;if(!/^\d{6}$/.test(p1)){m.textContent='Use exactly 6 digits.';return}if(p1!==p2){m.textContent='The PINs don’t match.';return}
   if(!S.pinReset||Date.now()-S.pinReset.at<PIN_RESET_WAIT){step=S.pinReset?2:1;draw();return}delete S.pinReset;S.pin=p1;S.fails=0;S.lockUntil=0;S.lockN=0;save();toast('PIN reset. Parent Tools unlocked.');unlockParent(prm.to)};
  const f=$('#rn')||$('#n1');f&&f.focus()};
 draw();
};
// activity titles/descriptions in 4 languages (en stays on ACT[id].title/desc); a game may also carry its own t4/d4
const ACT_T4={letters:{t:{uz:'Harflar va yozish',ru:'Буквы и прописи',ar:'الحروف والكتابة'},d:{uz:'Harflarni yozing, nomi va tovushini eshiting, fonetika oʻyinlarini oʻynang.',ru:'Обводи буквы, слушай их названия и звуки, играй в звуки.',ar:'تتبّع الحروف واسمع أسماءها وأصواتها، والعب ألعاب الأصوات.'}},tables:{t:{uz:'Karra jadvali',ru:'Таблица умножения',ar:'تحدي جدول الضرب'},d:{uz:'Xotirjam mashq, 60 soniyalik raundlar va yetishmayotgan son jumboqlari.',ru:'Спокойная тренировка, раунды по 60 секунд и задачи с пропущенным числом.',ar:'تدريب هادئ وجولات من 60 ثانية وألغاز العدد الناقص.'}},clock:{t:{uz:'Soat necha?',ru:'Который час?',ar:'كم الساعة؟'},d:{uz:'Soatni oʻqing va qoʻying: butun, yarim, chorak, har qanday daqiqa.',ru:'Читай и ставь время: ровно, половина, четверть, любая минута.',ar:'اقرأ الساعة واضبطها: تمامًا، والنصف، والربع، وأي دقيقة.'}},hijri:{t:{uz:'Islomiy oylar',ru:'Исламские месяцы',ar:'الشهور الهجرية'},d:{uz:'Hijriy taqvim va oy: 12 oy tartibi va bugungi hijriy sana.',ru:'Календарь хиджры и луна: 12 месяцев по порядку и сегодняшняя дата.',ar:'التقويم الهجري والقمر: الشهور الاثنا عشر بالترتيب وتاريخ اليوم.'}},worldmap:{t:{uz:'Xarita kashfiyotchisi',ru:'Исследователь карты',ar:'مستكشف الخريطة'},d:{uz:'Xaritada mamlakatlar, poytaxtlar, daryolar va islomiy meros joylarini toping.',ru:'Найди на карте страны, столицы, реки и места исламского наследия.',ar:'اعثر على الدول والعواصم والأنهار ومواقع التراث الإسلامي على الخريطة.'}},mathpractice:{t:{uz:'Matematika mashqi',ru:'Тренировка по математике',ar:'تمارين الرياضيات'},d:{uz:'Sinfingizga mos matematika: mashq, aralash takror yoki test.',ru:'Математика по классу: тренировка, повторение или тест.',ar:'رياضيات تناسب صفك: تدريب أو مراجعة أو اختبار.'}},quizmath:{t:{uz:'Matematika testi',ru:'Тест по математике',ar:'اختبار الرياضيات'},d:{uz:'Sinfingizdan sakkiz savol.',ru:'Восемь вопросов по твоему классу.',ar:'ثمانية أسئلة من صفك.'}},wordhunt:{t:{uz:'Soʻz ovi',ru:'Охота за словами',ar:'صيد الكلمات'},d:{uz:'Soʻzlar, rasmlar va maʼnolarni moslang.',ru:'Соединяй слова, картинки и значения.',ar:'طابق الكلمات والصور والمعاني.'}},readpractice:{t:{uz:'Oʻqish mashqi',ru:'Тренировка чтения',ar:'تدريب القراءة'},d:{uz:'Avval qisqa matnni oʻqing, keyin savollarga javob bering.',ru:'Прочитай короткий текст, потом ответь на вопросы.',ar:'اقرأ نصًا قصيرًا ثم أجب عن الأسئلة.'}},quizreading:{t:{uz:'Oʻqish testi',ru:'Тест по чтению',ar:'اختبار القراءة'},d:{uz:'Matnni oʻqing va javob bering.',ru:'Прочитай текст и ответь.',ar:'اقرأ النص ثم أجب.'}},quizscience:{t:{uz:'Fan testi',ru:'Тест по науке',ar:'اختبار العلوم'},d:{uz:'Sinfingizga mos sakkiz savol.',ru:'Восемь вопросов для твоего класса.',ar:'ثمانية أسئلة تناسب صفك.'}},quizquran:{t:{uz:'Qurʼon savollari',ru:'Вопросы о Коране',ar:'أسئلة عن القرآن'},d:{uz:'Qurʼon, uning suralari va tarixi haqida savollar.',ru:'Вопросы о Коране, его сурах и истории.',ar:'أسئلة عن القرآن وسوره وتاريخه.'}},quizlang:{t:{uz:'Til testi',ru:'Тест по языку',ar:'اختبار اللغة'},d:{uz:'Qanday aytiladi? Har soʻzni eshiting va toʻgʻrisini tanlang.',ru:'Как это сказать? Послушай каждое слово и выбери верное.',ar:'كيف تقولها؟ استمع إلى كل كلمة واختر الصحيحة.'}},review:{t:{uz:'Kunlik takror',ru:'Ежедневное повторение',ar:'المراجعة اليومية'},d:{uz:'Xato qilgan savollaringiz kerakli kunda qaytadi.',ru:'Вопросы с ошибками возвращаются в нужный день.',ar:'الأسئلة التي أخطأت فيها تعود في اليوم المناسب.'}},storycheck:{t:{uz:'Hikoya savollari',ru:'Вопросы к рассказу',ar:'أسئلة القصة'},d:{uz:'Hikoyani oʻzingiz oʻqing, keyin savollarga javob bering.',ru:'Прочитай рассказ сам, потом ответь на вопросы.',ar:'اقرأ القصة بنفسك ثم أجب عن الأسئلة.'}},tiny:{t:{uz:'Kichkintoylar oʻyini',ru:'Игры для малышей',ar:'ألعاب الصغار'},d:{uz:'Bosing va tinglang: ranglar, shakllar, sanash va boshqalar.',ru:'Нажимай и слушай: цвета, фигуры, счёт и многое другое.',ar:'المس واستمع: ألوان وأشكال وعدّ والمزيد.'}},firstletter:{t:{uz:'Birinchi harf',ru:'Первая буква',ar:'الحرف الأول'},d:{uz:'Qarang, tinglang va soʻz qaysi harf bilan boshlanishini tanlang.',ru:'Смотри, слушай и выбери, с какой буквы начинается слово.',ar:'انظر واستمع واختر الحرف الذي تبدأ به الكلمة.'}},bakery:{t:{uz:'Novvoyxona buyurtmalari',ru:'Заказы в пекарне',ar:'طلبات المخبز'},d:{uz:'Pirog va laganlarni teng qismlarga boʻling: kasrlar.',ru:'Режь пироги на равные части: дроби.',ar:'قطّع الفطائر إلى أجزاء متساوية: الكسور.'}},camel:{t:{uz:'Tuya vohaga',ru:'Верблюд к оазису',ar:'الجمل إلى الواحة'},d:{uz:'Tuyani dasturlang: strelkalar, takrorlar, shartlar.',ru:'Запрограммируй верблюда: стрелки, циклы, условия.',ar:'برمج الجمل: أسهم وتكرار وشروط.'}},foodchain:{t:{uz:'Oziq zanjiri',ru:'Пищевая цепь',ar:'السلسلة الغذائية'},d:{uz:'Oziq zanjirlarini tuzing: kim nimani yeydi.',ru:'Строй пищевые цепи: кто кого ест.',ar:'ابنِ السلاسل الغذائية: من يأكل ماذا.'}},hanoi:{t:{uz:'Xanoy minorasi',ru:'Ханойская башня',ar:'برج هانوي'},d:{uz:'Minorani belgilangan qoziqqa oʻtkazing.',ru:'Перенеси башню на отмеченный стержень.',ar:'انقل البرج كله إلى الوتد المحدد.'}},memory:{t:{uz:'Xotira',ru:'Память',ar:'الذاكرة'},d:{uz:'Kartalarni oching va juftlarni toping.',ru:'Открывай карточки и находи пары.',ar:'اقلب البطاقات وجد الأزواج المتطابقة.'}},patterns:{t:{uz:'Naqsh quruvchi',ru:'Узоры',ar:'صانع الأنماط'},d:{uz:'Qoidani toping va naqshni davom ettiring.',ru:'Найди правило и продолжи узор.',ar:'اكتشف القاعدة وأكمل النمط.'}},rocket:{t:{uz:'Son oʻqi raketasi',ru:'Ракета на числовой прямой',ar:'صاروخ خط الأعداد'},d:{uz:'Raketani son oʻqi boʻylab uchiring.',ru:'Запусти ракету по числовой прямой.',ar:'طِر بالصاروخ على خط الأعداد.'}},spelling:{t:{uz:'Imlo',ru:'Правописание',ar:'التهجئة'},d:{uz:'Soʻzni harf kartalaridan tuzing.',ru:'Собери слово из букв.',ar:'ركّب الكلمة من بطاقات الحروف.'}},sudoku:{t:{uz:'Sudoku',ru:'Судоку',ar:'سودوكو'},d:{uz:'Har qator, ustun va qutida har belgi bir marta boʻlsin.',ru:'Заполни сетку: каждый символ по разу в строке, столбце и блоке.',ar:'املأ الشبكة: كل رمز مرة واحدة في كل صف وعمود ومربع.'}},trails:{t:{uz:'Son yoʻlakchalari',ru:'Числовые тропинки',ar:'مسارات الأعداد'},d:{uz:'Yoʻlakni toʻgʻri tartibda bosib tugating.',ru:'Нажимай плитки по порядку.',ar:'المس البلاطات بالترتيب الصحيح.'}},balance:{t:{uz:'Tarozi',ru:'Весы',ar:'الميزان'},d:{uz:'Ikki tomonni tenglashtiradigan nomaʼlum vaznni toping.',ru:'Найди неизвестный вес, чтобы весы уравновесились.',ar:'جد الوزن المجهول الذي يوازن الكفتين.'}},circuit:{t:{uz:'Chiroqni yoq',ru:'Зажги лампу',ar:'أضئ المصباح'},d:{uz:'Zanjirni yoping: batareya, simlar, kalitlar, chiroqlar.',ru:'Замкни цепь: батарейка, провода, выключатели, лампы.',ar:'أغلق الدائرة: بطارية وأسلاك ومفاتيح ومصابيح.'}},garage:{t:{uz:'Jumboq garaji',ru:'Гараж-головоломка',ar:'مرآب الألغاز'},d:{uz:'Qizil mashinaga yoʻl ochish uchun mashinalarni suring.',ru:'Двигай машины, чтобы освободить путь красной.',ar:'حرّك السيارات لتفتح الطريق للسيارة الحمراء.'}},market:{t:{uz:'Bozor rastasi',ru:'Торговая лавка',ar:'كشك السوق'},d:{uz:'Soting, byudjet bilan xarid qiling, jamgʻaring va ulashing.',ru:'Продавай, покупай по бюджету, копи и делись.',ar:'بِع واشترِ بميزانية وادّخر وتصدّق.'}},merge:{t:{uz:'Meva birlashtirish',ru:'Слияние фруктов',ar:'دمج الفواكه'},d:{uz:'Ikkita bir xil meva birlashib kattarogʻiga aylanadi.',ru:'Два одинаковых фрукта сливаются в больший.',ar:'ثمرتان متشابهتان تندمجان في ثمرة أكبر.'}},plantlab:{t:{uz:'Oʻsimlik laboratoriyasi',ru:'Лаборатория растений',ar:'مختبر النبات'},d:{uz:'Har bir oʻsimlikka nima kerakligini adolatli tajriba bilan toping.',ru:'Честные опыты: что нужно каждому растению.',ar:'أجرِ تجارب عادلة لتعرف ما يحتاجه كل نبات.'}},snake:{t:{uz:'Ilon',ru:'Змейка',ar:'الثعبان'},d:{uz:'Ilonni xurmolarga yoʻnaltiring.',ru:'Веди змейку к финикам.',ar:'وجّه الثعبان إلى التمر.'}},stack:{t:{uz:'Minora',ru:'Башня',ar:'برج المكعبات'},d:{uz:'Har bir blokni tushirish uchun bosing. Minoralar quring.',ru:'Нажимай, чтобы ронять блоки. Строй минареты.',ar:'المس لإسقاط كل مكعب. ابنِ المآذن.'}},timeline:{t:{uz:'Vaqt chizigʻi',ru:'Лента времени',ar:'الخط الزمني'},d:{uz:'Voqealarni tartibga qoʻying: Siyrat va islom tarixi.',ru:'Расставь события по порядку: Сира и история ислама.',ar:'رتّب الأحداث: السيرة والتاريخ الإسلامي.'}},archery:{t:{uz:'Kamondan otish',ru:'Стрельба из лука',ar:'الرماية'},d:{uz:'Torting, oltinni nishonga oling va shamolga eʼtibor bering.',ru:'Натягивай, целься в золото и учитывай ветер.',ar:'اسحب وصوّب نحو الذهبي وانتبه للريح.'}},umar:{t:{uz:'Ibrohimning sayohati',ru:'Путешествие Ибрахима',ar:'رحلة إبراهيم'},d:{uz:'Ibrohim bilan 99 bosqich boʻylab yuguring va sakrang.',ru:'Беги и прыгай с Ибрахимом через 99 уровней.',ar:'اركض واقفز مع إبراهيم عبر 99 مستوى.'}}};
const aT=(id,a=ACT[id])=>a?(a.t4?L4({en:a.title,...a.t4}):ACT_T4[id]?L4({en:a.title,...ACT_T4[id].t}):a.title):id;
// DEF-005: an activity may describe itself per room (rd4(room) → {en,uz,ru,ar}); room cards and the activity header pass the room.
const aD=(id,a=ACT[id],room)=>{if(a&&room&&typeof a.rd4==='function'){try{const d=a.rd4(room);if(d)return L4(d)}catch(e){}}return aD0(id,a)};
const aD0=(id,a=ACT[id])=>a?(a.d4?L4({en:a.desc,...a.d4}):ACT_T4[id]?L4({en:a.desc,...ACT_T4[id].d}):a.desc):'';
// ---------- Play home: categories first ----------
const CAT_INFO={'Little ones':['Little ones','Tap, listen and play — ages 2–4','#F6E3D6'],Action:['Action','Fast games for quick fingers','#E9DCC3'],Math:['Math','Numbers, fractions and equations','#E3E7D6'],Logic:['Puzzles & logic','Think it through','#E6DED3'],Language:['Words & spelling','Letters, words and spelling','#E8E1CC'],Reading:['Reading','Short passages and questions','#E1E6DF'],Science:['Science','Experiments, circuits, nature','#DCE6E0'],History:['History','Islamic history in order','#EADFD0'],Money:['Money','Earn, spend, save, give','#E4E3CF'],Coding:['Coding','Think like a programmer','#DFE2E6'],Geography:['Geography','Maps of the Muslim world','#DDE6DA'],'World languages':['World languages','English, Uzbek, Russian, Arabic','#E5DFE3']};
// kid-facing category names and lines in the app language (CAT_INFO stays English for parent screens)
const CAT_T4={'Little ones':[{uz:'Kichkintoylar',ru:'Малыши',ar:'الصغار'},{uz:'Bosing, tinglang va oʻynang — 2–4 yosh',ru:'Нажимай, слушай и играй — 2–4 года',ar:'المس واستمع والعب — من 2 إلى 4 سنوات'}],
 Action:[{uz:'Harakat',ru:'Действие',ar:'حركة'},{uz:'Chaqqon barmoqlar uchun tez oʻyinlar',ru:'Быстрые игры для ловких пальцев',ar:'ألعاب سريعة للأصابع الماهرة'}],
 Math:[{uz:'Matematika',ru:'Математика',ar:'الرياضيات'},{uz:'Sonlar, kasrlar va tenglamalar',ru:'Числа, дроби и уравнения',ar:'الأعداد والكسور والمعادلات'}],
 Logic:[{uz:'Boshqotirma va mantiq',ru:'Головоломки и логика',ar:'الألغاز والمنطق'},{uz:'Oʻylab koʻr',ru:'Подумай хорошенько',ar:'فكّر جيدًا'}],
 Language:[{uz:'Soʻzlar va imlo',ru:'Слова и правописание',ar:'الكلمات والإملاء'},{uz:'Harflar, soʻzlar va imlo',ru:'Буквы, слова и правописание',ar:'الحروف والكلمات والإملاء'}],
 Reading:[{uz:'Oʻqish',ru:'Чтение',ar:'القراءة'},{uz:'Qisqa matnlar va savollar',ru:'Короткие тексты и вопросы',ar:'نصوص قصيرة وأسئلة'}],
 Science:[{uz:'Tabiiy fanlar',ru:'Наука',ar:'العلوم'},{uz:'Tajribalar, zanjirlar, tabiat',ru:'Опыты, цепи, природа',ar:'تجارب ودوائر وطبيعة'}],
 History:[{uz:'Tarix',ru:'История',ar:'التاريخ'},{uz:'Islom tarixi tartib bilan',ru:'История ислама по порядку',ar:'التاريخ الإسلامي بالترتيب'}],
 Money:[{uz:'Pul',ru:'Деньги',ar:'المال'},{uz:'Topish, sarflash, jamgʻarish, ulashish',ru:'Зарабатывай, трать, копи, делись',ar:'اكسب وأنفق وادّخر وتصدّق'}],
 Coding:[{uz:'Dasturlash',ru:'Программирование',ar:'البرمجة'},{uz:'Dasturchi kabi oʻyla',ru:'Думай как программист',ar:'فكّر كمبرمج'}],
 Geography:[{uz:'Geografiya',ru:'География',ar:'الجغرافيا'},{uz:'Musulmon olami xaritalari',ru:'Карты мусульманского мира',ar:'خرائط العالم الإسلامي'}],
 'World languages':[{uz:'Dunyo tillari',ru:'Языки мира',ar:'لغات العالم'},{uz:'Ingliz, oʻzbek, rus, arab',ru:'Английский, узбекский, русский, арабский',ar:'الإنجليزية والأوزبكية والروسية والعربية'}]};
const catN=s=>CAT_INFO[s]?L4({en:CAT_INFO[s][0],...(CAT_T4[s]||[{}])[0]}):s,catD=s=>CAT_INFO[s]?L4({en:CAT_INFO[s][1],...(CAT_T4[s]||[{},{}])[1]}):'';
const nAct=n=>n+' '+L4(n===1?{en:'activity',uz:'mashgʻulot',ru:'занятие',ar:'نشاط'}:{en:'activities',uz:'mashgʻulot',ru:n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?'занятия':n%10===1&&n%100!==11?'занятие':'занятий',ar:'نشاطًا'});
const lvlWord=()=>L4({en:'Level',uz:'Daraja',ru:'Уровень',ar:'المستوى'});


// ================= LANGUAGE ROOMS =================
// Main sections teach in the child's app language only (p.lang). Every other language lives in its own room,
// and a parent chooses which rooms each child sees (p.rooms). A room never shows up anywhere else.
const ROOMS=[{id:'ar',b:'ع',n:{en:'Arabic',uz:'Arab tili',ru:'Арабский',ar:'العربية'},self:'العربية',d:{en:'Letters, sounds, words and phrases',uz:'Harflar, tovushlar, soʻzlar va iboralar',ru:'Буквы, звуки, слова и фразы',ar:'الحروف والأصوات والكلمات والعبارات'}},
 {id:'en',b:'EN',n:{en:'English',uz:'Ingliz tili',ru:'Английский',ar:'الإنجليزية'},self:'English',d:{en:'Letters, sounds, words and phrases',uz:'Harflar, tovushlar, soʻzlar va iboralar',ru:'Буквы, звуки, слова и фразы',ar:'الحروف والأصوات والكلمات والعبارات'}},
 {id:'uz',b:'UZ',n:{en:'Uzbek',uz:'Oʻzbek tili',ru:'Узбекский',ar:'الأوزبكية'},self:'Oʻzbekcha',d:{en:'Letters, sounds, words and phrases',uz:'Harflar, tovushlar, soʻzlar va iboralar',ru:'Буквы, звуки, слова и фразы',ar:'الحروف والأصوات والكلمات والعبارات'}},
 {id:'ru',b:'RU',n:{en:'Russian',uz:'Rus tili',ru:'Русский',ar:'الروسية'},self:'Русский',d:{en:'Letters, sounds, words and phrases',uz:'Harflar, tovushlar, soʻzlar va iboralar',ru:'Буквы, звуки, слова и фразы',ar:'الحروف والأصوات والكلمات والعبارات'}},
 {id:'asl',b:'ASL',n:{en:'Sign Language (ASL)',uz:'Imo-ishora tili (ASL)',ru:'Язык жестов (ASL)',ar:'لغة الإشارة (ASL)'},self:'ASL',d:{en:'Signs, fingerspelling and numbers',uz:'Ishoralar, barmoq alifbosi va sonlar',ru:'Жесты, дактилология и числа',ar:'الإشارات والتهجئة بالأصابع والأرقام'}},
 {id:'more',b:'+',n:{en:'More languages',uz:'Boshqa tillar',ru:'Другие языки',ar:'لغات أخرى'},self:'',d:{en:'Spanish, French, Turkish, Urdu, Hindi, Chinese',uz:'Ispan, fransuz, turk, urdu, hind, xitoy',ru:'Испанский, французский, турецкий, урду, хинди, китайский',ar:'الإسبانية والفرنسية والتركية والأردية والهندية والصينية'}}];
const ROOM_IDS=ROOMS.map(r=>r.id);
const roomOf=id=>ROOMS.find(r=>r.id===id);
// activities that belong only to one room, whatever their language list says
const ROOM_ONLY={signs:['asl'],quranicwords:['ar'],surahdetective:['ar'],loanword:['ar']};
// languages an activity can teach in ('EN · UZ · RU · AR' -> ['en','uz','ru','ar']); null = language-neutral
function actLangs(a){if(!a||!a.langs)return null;const s=String(a.langs);if(/10 languages/.test(s))return['ar','en','ru','uz','more'];const m=s.toLowerCase().match(/\b(en|uz|ru|ar)\b/g);return m&&m.length?[...new Set(m)]:null}
const LANG_SUBJ=['Language','Reading','Little ones','Action'];
// is this activity part of room r?
function inRoom(id,a,r){if(!a||a.hidden||a.subj==='Quran')return false;if(ROOM_ONLY[id])return ROOM_ONLY[id].includes(r);
 const L=actLangs(a);if(!L)return false;if(a.subj==='World languages')return L.includes(r);
 return LANG_SUBJ.includes(a.subj)&&L.length>=2&&L.includes(r)}
// rooms a profile sees: the parent's choice, or (first time) Arabic plus any language this child already practised
function roomsOf(p){if(!p)return[];if(p.role==='parent'&&!p.rooms)return ROOM_IDS.filter(r=>r!==p.lang);
 if(!Array.isArray(p.rooms)){const used=[p.sbTrack,p.sbLang,p.ltLang,p.pbLang,p.ccLang,p.mcLang,p.dwLang,p.ssLang,p.rmLang,p.wrTrack,(p.wgarden||{}).lang].filter(x=>['ar','en','uz','ru'].includes(x));
  p.rooms=[...new Set(['ar',...used])]}
 return p.rooms.filter(r=>ROOM_IDS.includes(r)&&r!==p.lang)}
// in the main sections, hide activities that cannot run in the child's own language (World languages live in rooms)
function mainOK(p,a){if(a.subj==='World languages')return false;if(a.enOnly&&(p.lang||'en')!=='en')return false;const L=actLangs(a);if(!L||!LANG_SUBJ.includes(a.subj))return true;return L.includes(p.lang||'en')}
const fitsAge=(p,a)=>{const[lo,hi]=a.ages||[3,99];return p.age>=lo&&p.age<=hi};
// what one profile can see: approved, age-appropriate, plus anything a parent starred for them
// sample family: every category, one item in each (tests set localStorage.llcTestFull='1' or window.__llcTest for everything)
function demoLim(){if(!S||!S.demo||S.testFamily)return false;try{if(window.__llcTest||localStorage.getItem('llcTestFull')==='1')return false}catch(e){}return true}
const firstPer=r=>r.filter(([,a],i)=>r.findIndex(([,b])=>b.subj===a.subj)===i);
const DEMO_NOTE=()=>`<div class="demon"><span${langAttr()}>${esc(L4({en:'Preview — sign up to unlock everything',uz:'Namuna — hammasini ochish uchun roʻyxatdan oʻting',ru:'Пробная версия — зарегистрируйтесь, чтобы открыть всё',ar:'معاينة — سجّل لفتح كل شيء'}))}</span></div>`;
function visibleFor(p){const r=visibleFor0(p);return demoLim()?firstPer(r):r}
function visibleFor0(p){if(p.range){const[lo,hi]=p.range;return Object.entries(ACT).filter(([id,a])=>{const[a1,a2]=a.ages||[3,99];return !a.hidden&&a.subj!=='Quran'&&a.subj!=='World languages'&&a1<=hi&&a2>=lo})}return Object.entries(ACT).filter(([id,a])=>!a.hidden&&a.subj!=='Quran'&&mainOK(p,a)&&(p.role==='parent'||(allowed(p,id)&&fitsAge(p,a))||(p.starred||[]).includes(id)))}
// activities in room r that this profile may open (age + parent approval, like the main sections)
function roomItems(p,r){const out=flatSteps(ROOM_STEPS,roomItems0(p,r));return demoLim()?out.slice(0,1):out}
function roomItems0(p,r){return Object.entries(ACT).filter(([id,a])=>inRoom(id,a,r)&&(p.range?(()=>{const[lo,hi]=p.range,[a1,a2]=a.ages||[3,99];return a1<=hi&&a2>=lo})():(p.role==='parent'||(allowed(p,id)&&fitsAge(p,a))||(p.starred||[]).includes(id))))}
function viewer(){const p=P();const ui=SES.ui.play=SES.ui.play||{};if(p.role==='parent'){const ks=S.profiles.filter(x=>x.role==='child');if(ui.as===undefined&&ks.length)ui.as='kids';if(ui.as==='kids'&&ks.length){const ag=ks.map(k=>k.age);return{...p,range:[Math.min(...ag)-1,Math.max(...ag)+1],starred:p.starred}}if(ui.as){const k=byId(ui.as);if(k)return k}}return p}
const STAR_O='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';
const STAR_F='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';
const isStarred=id=>S.profiles.some(p=>(p.starred||[]).includes(id));
function card(id,a){const v=viewer(),g=progR(v,id),kid=!SES.parent&&P()&&P().role!=='parent';const st=SES.parent?`<button class="starb ${isStarred(id)?'on':''}" data-star="${id}" aria-label="Add ${esc(a.title)} for a child">${isStarred(id)?STAR_F:STAR_O}</button>`:'';
 return `<div class="act"><button class="go" data-id="${id}"><span class="mot">${actIcon(id,a)}</span><b${langAttr()}>${esc(aT(id,a))}</b><small${langAttr()}>${esc(aD(id,a))}</small><span class="meta">${kid?'':`<span class="tag">${ageLabel(a)}</span><span class="tag">${a.kind==='game'?'Game':a.kind==='quiz'?'Quiz':'Practice'}</span>`}${a.kind!=='quiz'&&!a.noLevel&&!isPreReader(P())?`<span class="tag lv"${langAttr()}>${esc(lvlWord())} ${g.lvl}</span>`:''}</span></button>${st}</div>`}
function bindCards(root,refresh){$$('.act .go',root).forEach(b=>b.onclick=()=>openAct(b.dataset.id));$$('[data-star]',root).forEach(b=>b.onclick=e=>{e.stopPropagation();starSheet(b.dataset.star,refresh)})}
// star sheet: choose who this activity is for
function starSheet(id,after){const a=ACT[id];const d=document.createElement('div');d.className='sheet';
 const rows=S.profiles.map(p=>{const on=(p.starred||[]).includes(id);const note=p.role==='child'&&!fitsAge(p,a)?`<small class="muted">${ageLabel(a)} · ${esc(p.name)} is ${p.age}</small>`:'';return `<label class="who-row"><input type="checkbox" data-p="${p.id}" ${on?'checked':''}><span><b>${p.role==='parent'?'Me ('+esc(p.name)+')':esc(p.name)}</b>${note}</span></label>`}).join('');
 d.innerHTML=`<div class="sheetbox" role="dialog" aria-modal="true" aria-label="Add for"><h3>Add “${esc(a.title)}” for…</h3><p class="muted small" style="margin:0 0 8px">Starred activities appear first on that person’s Play screen, and children are allowed to open them.</p>${rows}<div class="row" style="margin-top:12px"><button class="btn pri" id="sv">Done</button><button class="btn" id="cx">Cancel</button></div></div>`;
 document.body.appendChild(d);const ek=e=>{if(e.key==='Escape')close()};const close=()=>{d.remove();removeEventListener('keydown',ek)};addEventListener('keydown',ek);d.onclick=e=>{if(e.target===d)close()};$('#cx',d).onclick=close;
 $('#sv',d).onclick=()=>{$$('[data-p]',d).forEach(c=>{const p=byId(c.dataset.p);p.starred=p.starred||[];const has=p.starred.includes(id);
   if(c.checked===has)return;if(typeof setStar==='function')setStar(p,id,c.checked,after);else{if(c.checked){p.starred.push(id);if(p.apInit)p.ap[id]=true}else p.starred=p.starred.filter(x=>x!==id)}});save();close();toast('Saved');after&&after()};
}
VIEWS.play=app=>{
 const p=P();if(!p)return go('who',{},false,true);
 const ui=SES.ui.play=SES.ui.play||{};const v=viewer();const r=rec(p);const why=blockReason(p);
 const kid=p.role!=='parent';
 let mission='';const macts=missionActs(p);
 if(macts.length){const done=macts.filter(id=>r.mission.includes(id)).length;const nxt=macts.find(id=>!r.mission.includes(id));
  mission=`<section class="mission ${why?'blocked':''}"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Today’s Mission</h3><span class="small">${done} of ${macts.length} done</span></div><div class="mbar"><i style="width:${Math.round(done/macts.length*100)}%"></i></div>
  <div class="mchips">${macts.map(id=>{const d=r.mission.includes(id);return `<button class="mchip ${d?'done':''}" data-go="${id}" ${d||why?'disabled':''}><span class="dot ${d?'done':''}">${d?'✓':''}</span>${esc(actTitle(id))}</button>`}).join('')}</div>
  ${why?'':nxt?`<button class="btn" data-go="${nxt}">${done?'Continue mission':'Start mission'}</button>`:'<b>Mission complete! Masha’Allah.</b>'}</section>`}
 const pool=visibleFor(v);const poolIds=pool.map(([id])=>id);const starred=(v.starred||[]).filter(id=>ACT[id]&&ACT[id].subj!=='Quran');
 const cont=kid?recentActs(p).filter(id=>poolIds.includes(id)):[];
 const cats=subjOrderFor(v).map(s=>[s,pool.filter(([,a])=>a.subj===s)]).filter(([,x])=>x.length);
 const rms=roomsOf(v).filter(r=>roomItems(v,r).length);
 const hi=L4({en:'Salaam, '+p.name+'!',uz:'Salom, '+p.name+'!',ru:'Салам, '+p.name+'!',ar:'السلام عليكم يا '+p.name+'!'}),pickT=L4({en:'Pick a category to start.',uz:'Boshlash uchun boʻlimni tanlang.',ru:'Выбери раздел.',ar:'اختر قسمًا للبدء.'});
 app.innerHTML=`<h1${kid?langAttr():''}>${p.role==='parent'?'Explore activities':esc(hi)}</h1>${kid?streakTag(p):''}${kid?hwCard(p):''}
 ${p.role==='parent'?`<div class="row" style="margin:4px 0 6px"><span class="small muted">Showing what this person sees:</span></div><div class="seg" style="margin-bottom:6px">${kids().length?`<button data-as="kids" class="${ui.as==='kids'?'on':''}">My children’s ages</button>`:''}<button data-as="" class="${!ui.as?'on':''}">Everything</button>${kids().map(k=>`<button data-as="${k.id}" class="${ui.as===k.id?'on':''}">${esc(k.name)} (${k.age})</button>`).join('')}</div>${SES.parent?'<p class="small muted">Tap ☆ on any activity to add it for a child or yourself.</p>':''}`:`<p class="muted" style="margin:-4px 0 10px"${langAttr()}>${esc(pickT)}</p>`}
 ${demoLim()?DEMO_NOTE():''}${mission}
 ${why?`<div class="card note-block" style="margin:10px 0"${langAttr()}>${esc(why)}</div>`:''}
 ${cont.length?`<div class="sec"><h2${langAttr()}>${esc(L4({en:'Continue',uz:'Davom etish',ru:'Продолжить',ar:'تابع'}))}</h2></div><div class="cont">${cont.map(id=>{const a=ACT[id];return `<button class="contb" data-id="${id}" ${why?'disabled':''}><span class="mot">${actIcon(id,a)}</span><span><b${langAttr()}>${esc(aT(id,a))}</b>${a.kind!=='quiz'&&!a.noLevel&&!isPreReader(p)?`<small${langAttr()}>${esc(lvlWord())} ${progR(p,id).lvl}</small>`:''}</span></button>`}).join('')}</div>`:''}
 ${starred.length?`<div class="sec"><h2>${p.role==='parent'&&(!ui.as||ui.as==='kids')?'My starred':'⭐ Picked for '+(v.role==='parent'?'me':esc(v.name))}</h2></div><div class="grid" id="stl">${starred.map(id=>card(id,ACT[id])).join('')}</div>`:''}
 <div class="sec"><h2${langAttr()}>${esc(L4({en:'Categories',uz:'Boʻlimlar',ru:'Разделы',ar:'الأقسام'}))}</h2></div>
 <div class="cats ${why&&kid?'blocked':''}">${cats.map(([s,x])=>`<button class="catt" data-cat="${s}" style="--tint:${CAT_INFO[s][2]}">${CIMG[s]?`<img class="cim" src="art/cat-${CIMG[s]}.webp" alt="">`:`<span class="mot">${MOT[s]||MOT.Logic}</span>`}<b${langAttr()}>${esc(catN(s))}</b><small${langAttr()}>${esc(catD(s))}</small><span class="tag"${langAttr()}>${esc(nAct(x.length))}</span></button>`).join('')||'<div class="empty">Nothing is turned on yet. Ask a parent.</div>'}${rms.length?`<button class="catt" data-rooms="1" style="--tint:${CAT_INFO['World languages'][2]}"><img class="cim" src="art/cat-${CIMG['World languages']}.webp" alt=""><b${langAttr()}>${esc(L4({en:'Languages',uz:'Tillar',ru:'Языки',ar:'اللغات'}))}</b><small${langAttr()}>${esc(rms.map(r=>L4(roomOf(r).n)).join(' · '))}</small><span class="tag"${langAttr()}>${rms.length} ${esc(L4(rms.length===1?{en:'room',uz:'xona',ru:'комната',ar:'غرفة'}:{en:'rooms',uz:'xona',ru:rms.length<5?'комнаты':'комнат',ar:'غرف'}))}</span></button>`:''}${poolIds.includes('careers')?`<button class="catt" data-careers="1" style="--tint:#F3E4C9"><img class="cim" src="art/cat-careers.webp" alt=""><b${langAttr()}>${esc(aT('careers'))}</b><small${langAttr()}>${esc(aD('careers'))}</small><span class="tag"${langAttr()}>${JOBS.length} ${esc(L4({en:'jobs',uz:'kasb',ru:'профессий',ar:'مهنة'}))}</span></button>`:''}</div>`;
 $$('[data-go]',app).forEach(b=>b.onclick=()=>{const id=b.dataset.go;if(typeof PSEUDO!=='undefined'&&PSEUDO[id]){const w=id==='quran'?blockReason(p,'quran'):null;if(w){timesUp(w);return}go(id,{})}else openAct(id)});
 $$('.contb',app).forEach(b=>b.onclick=()=>openAct(b.dataset.id));
 $$('[data-as]',app).forEach(b=>b.onclick=()=>{ui.as=b.dataset.as||null;VIEWS.play(app)});
 $$('[data-cat]',app).forEach(b=>b.onclick=()=>go('cat',{s:b.dataset.cat}));
 $$('[data-rooms]',app).forEach(b=>b.onclick=()=>go('rooms',{}));$$('[data-careers]',app).forEach(b=>b.onclick=()=>openAct('careers'));if($('#hwgo',app))$('#hwgo',app).onclick=()=>go('hw',{});
 if($('#stl'))bindCards($('#stl'),()=>VIEWS.play(app));
 if(kid&&SES.ui.greeted!==p.id){SES.ui.greeted=p.id;autoSay(pickT)}// no spoken name greeting (names can't be pre-recorded)
};

VIEWS.rooms=app=>{const p=P();if(!p)return go('who',{},false,true);const v=viewer();const rms=roomsOf(v).filter(r=>roomItems(v,r).length);const CR=[[L4(NAVN.play),'play'],[L4(NAVN.rooms),'rooms']];
 app.innerHTML=`${crumbs(CR)}<h1${langAttr()}>${esc(L4({en:'Languages',uz:'Tillar',ru:'Языки',ar:'اللغات'}))}</h1><p class="muted"${langAttr()}>${esc(L4({en:'Each language has its own room. A parent chooses which rooms appear.',uz:'Har bir tilning oʻz xonasi bor. Qaysi xonalar koʻrinishini ota-ona tanlaydi.',ru:'У каждого языка своя комната. Какие комнаты видны, выбирают родители.',ar:'لكل لغة غرفتها الخاصة. يختار الوالدان الغرف التي تظهر.'}))}</p>
 <div class="cats">${rms.map(r=>{const R=roomOf(r),n=roomItems(v,r).length;return `<button class="catt" data-room="${r}" style="--tint:#E5DFE3"><span class="mot" style="font-size:${R.b.length>2?18:24}px;font-weight:900;display:grid;place-items:center"${r==='ar'?' lang="ar"':''}>${esc(R.b)}</span><b${langAttr()}>${esc(L4(R.n))}</b><small${langAttr()}>${esc(L4(R.d))}</small><span class="tag"${langAttr()}>${esc(nAct(n))}</span></button>`}).join('')||`<div class="empty"${langAttr()}>${esc(L4({en:'No language rooms are turned on. Ask a parent.',uz:'Til xonalari yoqilmagan. Ota-onangizdan soʻrang.',ru:'Языковые комнаты не включены. Попроси родителей.',ar:'لم تُفعَّل غرف اللغات. اطلب من والديك.'}))}</div>`}</div>`;
 $$('[data-room]',app).forEach(b=>b.onclick=()=>go('room',{r:b.dataset.room}));bindCrumbs(app,CR)};
VIEWS.room=(app,{r})=>{const p=P();if(!p)return go('who',{},false,true);const v=viewer();const R=roomOf(r);if(!R||!roomsOf(v).includes(r))return go('rooms',{},false,true);
 const items=roomItems(v,r),groups=stepGroups(ROOM_STEPS,items),tried=g=>g.items.filter(([id])=>roomTried(v,id,r)).length;const CR=[[L4(NAVN.play),'play'],[L4(NAVN.rooms),'rooms'],[L4(R.n),'room',{r}]];
 app.innerHTML=`${crumbs(CR)}<h1${langAttr()}>${esc(L4(R.n))}</h1><p class="muted"${langAttr()}>${esc(L4(R.d))}</p>${roadBar(v,r,groups)}${groups.map((g,i)=>`${groups.length>1?stepHead(i,g,'rs'+i,tried(g)):''}<div class="grid${items.length>=10?' many':''}${SES.parent?'':' kidc'}">${g.items.map(([id,a])=>roomCard(v,id,a,r)).join('')}</div>`).join('')||'<div class="empty">Nothing here for this age yet.</div>'}`;
 $$('[data-rs]',app).forEach(b=>b.onclick=()=>{const t=$('#'+b.dataset.rs,app);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})});if($('#rdnx',app))$('#rdnx',app).onclick=()=>openAct($('#rdnx',app).dataset.id,{room:r});
 $$('.act .go',app).forEach(b=>b.onclick=()=>openAct(b.dataset.id,{room:r}));bindCrumbs(app,CR)};
// ---------- learning steps (content/steps.js) ----------
const stepHead=(i,g,id,n)=>`<div class="stph" id="${id}"><span class="no" aria-hidden="true">${i+1}</span><h2${langAttr()}>${esc(L4(g.t))}</h2>${n==null?'':`<span class="cnt"${langAttr()}>${n} / ${g.items.length}</span>`}</div>`;
// has this child opened and finished at least one round of it in this room? (reads saved progress only)
function roomTried(p,id,r){const g=progR(p,id+'@'+r);if(g.lvl>1||g.n>0)return true;if(id==='arabicpath')return !!(p.arp&&Object.keys(p.arp.done||{}).length);if(id==='qaida')return !!(p.qd&&Object.keys(p.qd.done||{}).length);if(id==='readladder')return !!(p.rlad&&p.rlad[r]&&Object.keys(p.rlad[r].done||{}).length);
 const a=ACT[id];return !!(a&&(a.noLevel||a.kind==='quiz')&&S&&Object.values(S.days||{}).some(d=>d&&d[p.id]&&d[p.id].acts&&d[p.id].acts[id]))}
// the whole road of a language on one page: every step, where the child is, and the next thing to open
function roadBar(p,r,groups){if(groups.length<2)return'';const kid=p.role==='child';const st=groups.map(g=>g.items.filter(([id])=>roomTried(p,id,r)).length);let at=-1,nx=null;groups.some((g,i)=>g.items.some(([id])=>{if(!roomTried(p,id,r)){at=i;nx=id;return true}}));
 return `<div class="road"><div class="roadl">${groups.map((g,i)=>`<button type="button" data-rs="rs${i}" class="${st[i]===g.items.length?'full':''} ${kid&&i===at?'here':''}"><span class="no">${st[i]===g.items.length?'✓':i+1}</span><span${langAttr()}>${esc(L4(g.t))}</span></button>`).join('')}</div>${kid&&nx?`<div class="roadn"><span${langAttr()}>${esc(L4({en:'Next for you:',uz:'Keyingisi:',ru:'Дальше для тебя:',ar:'التالي لك:'}))} <b>${esc(aT(nx))}</b></span><button class="btn pri" id="rdnx" data-id="${nx}"${langAttr()}>${esc(L4({en:'Open',uz:'Ochish',ru:'Открыть',ar:'افتح'}))}</button></div>`:''}</div>`}
function roomCard(v,id,a,r){const g=progR(v,id+'@'+r),kid=!SES.parent&&P()&&P().role!=='parent';
 return `<div class="act"><button class="go" data-id="${id}"><span class="mot">${actIcon(id,a)}</span><b${langAttr()}>${esc(aT(id,a))}</b><small${langAttr()}>${esc(aD(id,a,r))}</small><span class="meta">${kid?'':`<span class="tag">${ageLabel(a)}</span>`}${a.kind!=='quiz'&&!a.noLevel&&!isPreReader(P())?`<span class="tag lv"${langAttr()}>${esc(lvlWord())} ${g.lvl}</span>`:''}</span></button></div>`}
VIEWS.cat=(app,{s})=>{
 const p=P();if(!p)return go('who',{},false,true);const v=viewer();const ui=SES.ui.play||{};
 const items=visibleFor(v).filter(([,a])=>a.subj===s);
 const groups=stepGroups(SEC_STEPS[s],items);const stepH=groups.length>1;
 const kidC=!SES.parent;const CR=[[L4(NAVN.play),'play'],[catN(s),'cat',{s}]];
 app.innerHTML=`${crumbs(CR)}<h1${langAttr()}>${esc(catN(s))}</h1><p class="muted"${langAttr()}>${esc(catD(s))}${v!==p?` · showing what ${ui.as==='kids'?'your children’s ages':esc(v.name)} see${ui.as==='kids'?'':'s'}`:''}</p>${demoLim()?DEMO_NOTE():''}
 ${items.length>=10&&groups.length>1?`<nav class="cjump" aria-label="Jump to">${groups.map((g,i)=>`<a href="#cg${i}" data-cj="cg${i}"${langAttr()}>${i+1}. ${esc(L4(g.t))}</a>`).join('')}</nav>`:''}
 ${groups.map((g,i)=>`${stepH?stepHead(i,g,'cg'+i):''}<div class="grid${items.length>=10?' many':''}${kidC?' kidc':''}">${g.items.map(([id,a])=>card(id,a)).join('')}</div>`).join('')||'<div class="empty">Nothing here for this age yet.</div>'}`;
 bindCards(app,()=>VIEWS.cat(app,{s}));bindCrumbs(app,CR);
 $$('[data-cj]',app).forEach(b=>b.onclick=e=>{e.preventDefault();const t=$('#'+b.dataset.cj,app);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})});
};
// the next activity in the same list (category or language room), for the "next game" button
function sibNext(id,room){try{const v=viewer();const L=room?roomItems(v,room):visibleFor(v).filter(([,a])=>a.subj===ACT[id].subj);const ids=L.map(([i])=>i);const k=ids.indexOf(id);return ids.length>1&&k>=0?ids[(k+1)%ids.length]:null}catch(e){return null}}
function openAct(id,extra={}){const p=P();if(!p||!ACT[id])return;const why=blockReason(p,ACT[id].subj==='Quran'?'quran':'play');if(why){timesUp(why,{resume:{v:'act',params:{...extra,id}}});return}go('act',{...extra,id})}

// ---------- activity runner ----------
// ctx: p,id,el,L (0..3),band5 (0..4),grade,lvl,lang,muted,gentle,pre,teen,
//      win(msg,first,next,skill,opt) success · lose(msg,next) failed attempt · play(skill) non-graded play · task(first,skill,opt) raw log · say(text,lang) speaks for pre-readers
const RUNS={};// preserved quiz state per profile+activity
VIEWS.act=(app,{id,room})=>{
 const p=P(),a=ACT[id];if(!a||!p)return go('play',{},false,true);
 // a World-languages activity opened from outside a room (mission, Continue) goes to the first room that has it
 if(!room&&a.subj==='World languages')room=roomsOf(p).find(r=>inRoom(id,a,r))||(inRoom(id,a,'ar')?'ar':null);
 if(room&&!inRoom(id,a,room))room=null;const pk=room?id+'@'+room:id;
 if(demoLim()&&!a.hidden&&a.subj!=='Quran'&&!visibleFor(viewer()).some(([x])=>x===id)&&!(room&&roomItems(viewer(),room).some(([x])=>x===id))){app.innerHTML=DEMO_NOTE()+`<p style="text-align:center"><button class="btn pri" id="dsu">Create my own family</button></p>`;$('#dsu').onclick=()=>go('setup',{fromDemo:1});return}
 const blk=blockReason(p,a.subj==='Quran'?'quran':'play');if(blk){go('play',{},false,true);timesUp(blk,{resume:{v:'act',params:{id}}});return}
 ACTIVE={kind:a.subj==='Quran'?'quran':'play'};noteRecent(p,id);
 document.body.classList.add('inact','gaming');
 const g=prog(p,pk);const showLvl=a.kind!=='quiz'&&!a.noLevel&&!isPreReader(p);
 const lvlH=gg=>`${esc(lvlWord())} ${gg.lvl}/30&nbsp;${[0,1,2,3,4,5].map(i=>`<i class="${i<gg.n?'f':''}"></i>`).join('')}`;
 const ACR=(()=>{const st=[[L4(NAVN.play),'play']];if(a.subj==='Quran')return [[L4(NAVN.quran),'quran'],[aT(id,a),'act',{id}]];if(room&&roomOf(room)){st.push([L4(NAVN.rooms),'rooms'],[L4(roomOf(room).n),'room',{r:room}])}else if(CAT_INFO[a.subj])st.push([catN(a.subj),'cat',{s:a.subj}]);st.push([aT(id,a),'act',{id,...(room?{room}:{})}]);return st})();
 app.innerHTML=`${crumbs(ACR)}<div class="ahead"><div><h1${langAttr()}>${esc(aT(id,a))}${SES.parent&&a.subj!=='Quran'?` <button class="starb inl ${isStarred(id)?'on':''}" id="hst" aria-label="Add for a child">${isStarred(id)?STAR_F:STAR_O}</button>`:''}</h1><p class="muted small" style="margin:0"${langAttr()}>${esc(aD(id,a,room))}${SES.parent?' · '+ageLabel(a):''}${room?` · <b${langAttr()}>${esc(L4(roomOf(room).n))}</b>`:''}</p></div>
 ${showLvl?`<div class="lvl" title="Six wins unlock the next level">${lvlH(g)}</div>`:''}</div><div class="stage" id="stage"></div>`;
 const el=$('#stage');bindCrumbs(app,ACR);if($('#hst'))$('#hst').onclick=()=>starSheet(id,()=>{const b=$('#hst');if(b){b.classList.toggle('on',isStarred(id));b.innerHTML=isStarred(id)?STAR_F:STAR_O}});
 const refresh=()=>{const lv=$('.lvl',app);if(lv)lv.innerHTML=lvlH(prog(p,pk));ctx.lvl=prog(p,pk).lvl};
 const guard=()=>{el.style.pointerEvents='none';setTimeout(()=>{el.style.pointerEvents=''},400)};// a fast double tap on Next / Try again must not land on the new round
 const box=(inner)=>{const d=document.createElement('div');d.className='win';d.setAttribute('role','dialog');d.setAttribute('aria-live','polite');d.innerHTML=`<div class="winbox">${inner}</div>`;el.appendChild(d);return d};
 css('fixlang','.fixlang .cc-langs,.fixlang .ltl,.fixlang .pbl,.fixlang .rm-langs,.fixlang .sbl,.fixlang .sbtabs,.fixlang .sstabs .lg,.fixlang .qw-langs,.fixlang .wrbar:not(.m),.fixlang .dwtop [data-l],.fixlang .mctop [data-l],.fixlang .wgl:has([data-l]){display:none!important}');
 const wl=a.subj==='World languages',lng=room&&!wl&&['en','uz','ru','ar'].includes(room)?room:p.lang;el.classList.add('fixlang');try{const AL=actLangs(a);const cl=AL&&!AL.includes(lng)&&!wl?AL[0]:lng;el.dir=cl==='ar'?'rtl':'ltr';el.lang=cl}catch(e){}// stage follows the content language, not the app language
 const ctx={p,id,el,room,tgt:room&&['en','uz','ru','ar'].includes(room)?room:null,fixed:true,L:bandOf(p.grade),band5:band5Of(p.grade),grade:p.grade,lvl:g.lvl,lang:lng,muted:p.muted,gentle:isGentle(p),pre:isPreReader(p),teen:isTeen(p),busy:false,
  say:(t,l)=>autoSay(t,l),
  task(first,skill,opt={}){const got=logTask(p,id,{first,skill,pk,...opt});refresh();return got},
  win(msg,first,next,skill,opt={}){if(ctx.busy)return;if(typeof opt==='number')opt={stars:opt};const ns=Math.max(0,Math.min(3,Math.round(+opt.stars||0)));opt={...opt};delete opt.stars;ctx.busy=true;const got=logTask(p,id,{ok:true,first,half:first===false,skill,pk,...opt});refresh();celebrate(el);autoSay(msg);
   const nm=p.mission&&p.mission.on&&mPlan(p).includes(id)?nextMissionStep(p,id):null;const capped=!got&&opt.star!==false;
   const sub=got?L4h({en:'+1 star',uz:'+1 yulduz',ru:'+1 звезда',ar:'+1 نجمة'})+(first?' · '+L4h({en:'first try!',uz:'birinchi urinishda!',ru:'с первой попытки!',ar:'من أول محاولة!'}):'')
    :capped?L4h({en:'You’ve earned today’s stars here. Keep practising!',uz:'Bugungi yulduzlarni oldingiz. Mashq qilishda davom eting!',ru:'Звёзды здесь на сегодня собраны. Продолжай тренироваться!',ar:'حصلت على نجوم اليوم هنا. واصل التدريب!'}):first?L4h({en:'First try!',uz:'Birinchi urinishda!',ru:'С первой попытки!',ar:'من أول محاولة!'}):'';
   const d=box(`${got?STAR:''}${ns?`<p class="wstars" role="img" aria-label="${ns} of 3 stars">${[1,2,3].map(i=>`<span class="${i<=ns?'on':''}">${i<=ns?STAR_F:STAR_O}</span>`).join('')}</p>`:''}<p class="wt"${langAttr()}>${esc(msg)}</p><p class="muted">${sub}</p><button class="btn pri" data-n>${L4h({en:'Next round',uz:'Keyingi raund',ru:'Следующий раунд',ar:'الجولة التالية'})}</button>${nm?`<button class="btn" data-m style="margin-top:8px">${L4h({en:'Next mission step →',uz:'Keyingi vazifa →',ru:'Следующий шаг миссии →',ar:'خطوة المهمة التالية ←'})}: ${esc(actTitle(nm))}</button>`:''}${(()=>{const sib=sibNext(id,room);const up=ACR[ACR.length-2];return !SES.parent&&up?`<div class="wnav"><button class="btn sm" data-up>‹ ${esc(up[0])}</button>${sib?`<button class="btn sm" data-sib="${sib}"${langAttr()}>${esc(aT(sib))} ›</button>`:''}</div>`:''})()}`);
   $('[data-n]',d).onclick=e=>{e.preventDefault();e.stopPropagation();d.remove();ctx.busy=false;guard();next&&next()};if($('[data-up]',d))$('[data-up]',d).onclick=()=>{d.remove();ctx.busy=false;back()};if($('[data-sib]',d))$('[data-sib]',d).onclick=()=>{const s=$('[data-sib]',d).dataset.sib;d.remove();ctx.busy=false;openAct(s,room?{room}:{});const t=HIST[HIST.length-1];if(t&&t.v==='act'&&t.params&&t.params.id===id)HIST.pop();};
   if(nm)$('[data-m]',d).onclick=()=>{d.remove();ctx.busy=false;if(typeof PSEUDO!=='undefined'&&PSEUDO[nm])go(nm,{});else openAct(nm)};
   $('[data-n]',d).focus()},
  lose(msg,next){if(ctx.busy)return;ctx.busy=true;logTask(p,id,{ok:false,first:false,star:false,pk});refresh();if(!ctx.pre&&!ctx.gentle)sfx('bad');
   const t=msg||L4({en:'Nice try!',uz:'Yaxshi urinish!',ru:'Хорошая попытка!',ar:'محاولة جيدة!'});autoSay(t);
   const d=box(`<p class="wt"${langAttr()}>${esc(t)}</p><button class="btn pri">${L4h({en:'Try again',uz:'Yana urinib koʻring',ru:'Ещё раз',ar:'حاول مرة أخرى'})}</button>`);
   $('button',d).onclick=e=>{e.preventDefault();e.stopPropagation();d.remove();ctx.busy=false;guard();next&&next()};$('button',d).focus()},
  play(skill){const r=rec(p);r.acts[id]=(r.acts[id]||0)+1;r.plays=(r.plays||0)+1;save()},
  runKey:p.id+':'+pk};
 try{a.run(ctx)}catch(err){el.innerHTML='<p class="fb bad">Something went wrong loading this activity.</p>';console.error(err)}
 // games: show how it works the first time only (a.how if the game has one, else its description); "?" in the header reopens it
 if(a.kind==='game'&&a.subj!=='Quran'&&!a.noHow){const how=()=>{const hw0=a.how||(typeof GAME_HOW!=='undefined'&&GAME_HOW[id]);const hw=hw0&&isPreReader(P())&&typeof GAME_HOW_PRE!=='undefined'&&GAME_HOW_PRE[id]||hw0;const t=hw?L4(typeof hw==='string'?{en:hw}:hw):aD(id,a);$$('.howto').forEach(x=>x.remove());const d=document.createElement('div');d.className='win howto uov';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.innerHTML=`<div class="winbox"><p class="wt"${langAttr()}>${esc(L4({en:'How to play',uz:'Qanday oʻynaladi',ru:'Как играть',ar:'طريقة اللعب'}))}</p><p${langAttr()} style="font-size:18px;line-height:1.5">${esc(t)}</p><div style="display:flex;gap:12px;justify-content:center;align-items:center;flex-wrap:wrap;margin-top:12px">${p.muted?'':sayBtn(t,curLang())}<button class="btn pri" data-go${langAttr()}>${esc(L4({en:'Let’s play!',uz:'Oʻynaymiz!',ru:'Играем!',ar:'لنلعب!'}))}</button></div></div>`;document.body.appendChild(d);setTimeout(()=>{try{dispatchEvent(new Event('llc-pause'))}catch(e){}},60);$('[data-go]',d).onclick=()=>{d.remove();p.howto=p.howto||{};p.howto[id]=1;save()};$('[data-go]',d).focus();if(isPreReader(p))autoSay(t)};
  const hb=document.createElement('button');hb.className='starb inl';hb.id='hhow';hb.setAttribute('aria-label','How to play');hb.textContent='?';hb.style.cssText='font-weight:900;font-size:18px';const h1=$('.ahead h1',app);if(h1)h1.appendChild(hb);hb.onclick=how;
  if(!(p.howto&&p.howto[id])&&!SES.parent&&!(()=>{try{return localStorage.getItem('llcTestNoLearn')==='1'}catch(e){return false}})())how()}
};
