// ---------- helpers ----------
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const uid=()=>Math.random().toString(36).slice(2,9);
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2600)}
const STAR='<svg class="burst" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>';

// ---------- state ----------
const KEY='llc-afia-v1';
let S=null;
function seed(){
 return {demo:true,pin:'1234',fails:0,lockUntil:0,days:{},
  profiles:[
   mkProfile('Parent',34,13,'en','parent'),
   mkProfile('Yusuf (sample)',9,4,'en','child'),
   mkProfile('Maryam (sample)',6,1,'en','child')]};
}
function mkProfile(name,age,grade,lang,role){
 return {id:uid(),name,age,grade,lang,role,stars:0,ap:{},apInit:false,quranOK:true,muted:false,cap:0,hoursOn:false,from:'15:00',to:'19:30',
  tz:Intl.DateTimeFormat().resolvedOptions().timeZone||'America/New_York',quranCounts:true,mission:{on:false,acts:[]},goalsOn:true,rate:10,goal:null,prog:{},quran:{},storyLevel:null}
}
function load(){try{const j=localStorage.getItem(KEY);if(j)S=JSON.parse(j)}catch(e){}if(!S||!S.profiles)S=null;}
// Saved in this browser, and — for the owner and invited family members signed in to Claude — also in the page's private storage, so the family and PIN survive across devices and cleared browsers.
let SYNC=null,syncOff=false,pushT=null,pushing=false,pushAgain=false;
const getSync=()=>SYNC||(SYNC=(async()=>{try{if(!window.claude||!claude.use)return null;const t=new Promise(r=>setTimeout(()=>r([null,null]),10000));const[db,u]=await Promise.race([Promise.all([claude.use('db'),claude.use('user')]),t]);if(!db||!u)return null;const id=await u.id();return id?db.doc('data/users/'+id+'/family'):null}catch(e){return null}})());
function prune(){const ks=Object.keys(S.days||{}).sort();while(ks.length>90)delete S.days[ks.shift()];let j=JSON.stringify(S);while(j.length>230000&&Object.keys(S.days).length>7){delete S.days[Object.keys(S.days).sort()[0]];j=JSON.stringify(S)}return j}
async function push(){if(syncOff)return;const ref=await getSync();if(!ref)return;if(pushing){pushAgain=true;return}pushing=true;
 try{await ref.set({savedAt:S?S.savedAt:Date.now(),json:S?prune():null})}catch(e){if(e&&e.code==='invalid_argument')syncOff=true}pushing=false;if(pushAgain){pushAgain=false;push()}}
function save(){if(S)S.savedAt=Date.now();try{S?localStorage.setItem(KEY,JSON.stringify(S)):localStorage.removeItem(KEY)}catch(e){}clearTimeout(pushT);pushT=setTimeout(push,1500)}
async function pullSync(){const ref=await getSync();if(!ref)return;try{const snap=await ref.get();if(!snap.exists){if(S)push();return}const d=snap.data()||{};
 if((d.savedAt||0)>((S&&S.savedAt)||0)){S=d.json?JSON.parse(d.json):null;try{S?localStorage.setItem(KEY,JSON.stringify(S)):localStorage.removeItem(KEY)}catch(e){}
  if(!CUR||['who','setup','pin','pinreset'].includes(CUR.v)){SES.pid=null;SES.parent=false;go(S?'who':'setup',{},false,true)}else toast('Your family was updated from another device')}
 else if(S&&(d.savedAt||0)<S.savedAt)push()}catch(e){}}
load();
const SES={pid:null,parent:false,ui:{}};
const P=()=>S&&S.profiles.find(p=>p.id===SES.pid);
const byId=id=>S&&S.profiles.find(p=>p.id===id);

// grade & level band
const gradeName=g=>g===0?'Kindergarten':g>=13?'Adult':'Grade '+g;
const suggestGrade=age=>age>=18?13:Math.max(0,Math.min(12,age-5));
const bandOf=g=>g<=2?0:g<=5?1:g<=8?2:3;
const BAND=['Ages 4–7','Ages 8–10','Ages 11–13','Ages 14+'];
// dates in the profile's time zone
function dayKey(p,d=new Date()){try{return new Intl.DateTimeFormat('en-CA',{timeZone:p.tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(d)}catch(e){const x=d;return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')}}
function hhmm(p){try{return new Intl.DateTimeFormat('en-GB',{timeZone:p.tz,hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())}catch(e){const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}}
function addDays(key,n){const[y,m,d]=key.split('-').map(Number);const t=new Date(y,m-1,d+n);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')}
function rec(p,key=dayKey(p)){S.days[key]=S.days[key]||{};const r=S.days[key][p.id]=S.days[key][p.id]||{sec:0,qsec:0,tasks:0,stars:0,first:0,graded:0,subj:{},skills:{},acts:{},quran:{sessions:0,reviews:0,surahs:[]},stories:0,mission:[]};return r}

// ---------- activity registry ----------
const ACT={};// id -> {title,kind,subj,desc,langs,run}
const SUBJ_ORDER=['Little ones','Action','Math','Logic','Language','Reading','Science','History','Geography','Money','Coding','World languages'];
const ageLabel=a=>{const[lo,hi]=a.ages||[3,99];return hi>=99?`Ages ${lo}+`:`Ages ${lo}–${hi}`};
const CORE_SUBJ=['Math','Reading','Language','Science'];
function allowed(p,id){if(p.role==='parent')return true;if(!p.apInit)return true;return !!p.ap[id]}
function prog(p,id){return p.prog[id]=p.prog[id]||{lvl:1,n:0}}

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
 'Little ones':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="16" cy="14" r="8"/><path d="M12.5 13h.01M19.5 13h.01M13 17c1.8 1.6 4.2 1.6 6 0M8 26c2-3 5-4 8-4s6 1 8 4"/></svg>',
 Geography:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 8l8-3 8 3 8-3v19l-8 3-8-3-8 3zM12 5v19M20 8v19"/></svg>',
 Quran:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M16 8c-3-2-7-2.5-11-2v18c4-.5 8 0 11 2 3-2 7-2.5 11-2V6c-4-.5-8 0-11 2zM16 8v18"/><path d="M9 12h3M20 12h3"/></svg>'
};

const ICO={'snake':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M25 7h-8c-3 0-5 2-5 4.5S14 16 17 16h-2c-3 0-5 2-5 4.5S12 25 15 25h11"/><path d="M25 7l3-1.5M25 7l3 1.5"/><circle cx="6" cy="25" r="1.6"/></svg>','stack':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 22h18v5H7zM9 16h15v6H9zM11 10h12v6H11z"/><path d="M14 6h7" /></svg>','merge':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="15" cy="19" r="8.5"/><path d="M15 10.5c0-3 1.5-5.5 4.5-6.5M19 7c2.5-1 5-.5 6.5 1-2 1.8-4.5 2-6.5 1"/></svg>','umar':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 27h9M17 27h12M8 21c2-9 12-12 16-4"/><path d="M24 17l1.5-3.5M24 17l-3.8-.4"/><circle cx="12" cy="9" r="2.4"/></svg>','mathpractice':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 26l2-5L21 8l3 3L11 24zM18 11l3 3"/><path d="M21 23h7M24.5 19.5v7"/></svg>','wordhunt':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="8"/><path d="M20 20l7 7M11 17l3-7 3 7M12 15h4"/></svg>','letters':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 25l6-17 6 17M6.5 19h7"/><circle cx="23" cy="21" r="4"/><path d="M27 17v8"/></svg>','clock':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="11"/><path d="M16 9v7l5 3"/></svg>','hijri':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h22v18H5zM5 13h22M11 5v5M21 5v5"/><path d="M10 18h2M15 18h2M20 18h2M10 22h2M15 22h2"/></svg>','worldmap':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 28s-8-7.5-8-14a8 8 0 0 1 16 0c0 6.5-8 14-8 14z"/><circle cx="16" cy="14" r="3"/></svg>','firstletter':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9.5L16 5l10 4.5v13L16 27 6 22.5zM6 9.5l10 4.5 10-4.5M16 14v13"/><path d="M9.5 19l2-5 2 5"/></svg>','garage':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21v-4.5L7.5 10h17l3.5 6.5V21zM4 16.5h24"/><circle cx="10" cy="22" r="2.6"/><circle cx="22" cy="22" r="2.6"/></svg>','trails':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 24l6-12 8 8 5-12"/><circle cx="7" cy="24" r="2.2"/><circle cx="13" cy="12" r="2.2"/><circle cx="21" cy="20" r="2.2"/><circle cx="26" cy="8" r="2.2"/></svg>','memory':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h11v15H4zM18 7l10 2.5-3.2 14.5-6.8-1.6"/><path d="M8 16.5h3"/></svg>','spelling':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h7.5v8.5H3zM12.3 12h7.5v8.5h-7.5zM21.5 12H29v8.5h-7.5z"/><path d="M5 25h22"/></svg>','balance':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 5v21M10 27h12M6 9h20M6 9l-3.5 8h7zM26 9l-3.5 8h7z"/></svg>','bakery':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-6 5-10 11-10s11 4 11 10zM5 19h22v6H5z"/><path d="M11 13.5l1 3M16 12.5v3M21 13.5l-1 3"/></svg>','rocket':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3.5c5 4 6.5 10 4.5 16.5h-9C9.5 13.5 11 7.5 16 3.5zM11.5 20L8 24v-6.5M20.5 20l3.5 4v-6.5M14 24v4M18 24v4"/><circle cx="16" cy="12" r="2.2"/></svg>','market':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l2-6h18l2 6zM5 12c0 1.7 1.6 3 3.6 3S12 13.7 12 12c0 1.7 1.8 3 4 3s4-1.3 4-3c0 1.7 1.5 3 3.4 3S27 13.7 27 12M7 15v11h18V15M13 26v-6h6v6"/></svg>','sudoku':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5h22v22H5zM12.3 5v22M19.7 5v22M5 12.3h22M5 19.7h22"/></svg>','hanoi':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 27h26M8 27V9M16 27V9M24 27V9M3.5 23h9M4.5 19h7M5.5 15h5"/></svg>','patterns':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="16" r="3.4"/><path d="M13 12.6h6.8v6.8H13zM25 12l4 7.5h-8z"/></svg>','timeline':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16h26"/><circle cx="8" cy="16" r="2.4"/><circle cx="16" cy="16" r="2.4"/><circle cx="24" cy="16" r="2.4"/><path d="M8 11V6M16 21v5M24 11V6"/></svg>','foodchain':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 23c0-8 5-13 12-13 0 8-5 13-12 13zM4 23l7-7"/><path d="M20 20h8M25 17l3 3-3 3"/></svg>','circuit':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c-3-2-5-5-5-8.5a9 9 0 0 1 18 0c0 3.5-2 6.5-5 8.5zM12 25h8M13.5 28.5h5M14 16l2 3 2-3"/></svg>','plantlab':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h14l-2 9H11zM16 18v-6"/><path d="M16 12c-4.5 0-6.5-3-6.5-6.5 4.5 0 6.5 3 6.5 6.5zM16 14c0-3.5 2-5.5 6.5-5.5 0 3.5-2 5.5-6.5 5.5z"/></svg>','_quiz':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6h22v15H14l-6 5.5V21H5z"/><path d="M13.5 11.2a2.6 2.6 0 1 1 3.7 2.3c-.7.4-1.2.9-1.2 1.7M16 18h.01"/></svg>'};
const ART={'🍎':'apple','🍇':'grapes','🍊':'orange','🍋':'lemon','🍌':'banana','🍉':'watermelon','🌴':'dates','🍞':'non','🧀':'cheese','🥚':'egg','🍦':'icecream','🧃':'juice','🥛':'milk','🍵':'tea','🍯':'honey','🎂':'cake','🧂':'salt','🌽':'corn','🐱':'cat','🐶':'dog','🐇':'rabbit','🐴':'horse','🐎':'horse','🐑':'sheep','🐄':'cow','🐔':'hen','🐓':'rooster','🦆':'duck','🦁':'lion','🐒':'monkey','🦓':'zebra','🐘':'elephant','🦒':'giraffe','🐻':'bear','🐺':'wolf','🦊':'fox','🦌':'deer','🐫':'camel','🐟':'fish','🐦':'bird','🐝':'bee','🦔':'hedgehog','🦃':'turkey','🦅':'falcon','🐸':'frog','🐤':'chick','☀':'sun','🌳':'tree','🌲':'firtree','🌸':'flower','🌹':'rose','🍄':'mushroom','☁':'cloud','💧':'drop','⭐':'star','🏠':'house','🚪':'door','🧱':'brick','📖':'book','✏':'pencil','☂':'umbrella','🪁':'kite','⚽':'ball','🪀':'yoyo','📦':'box','🎁':'gift','🎈':'balloon','✉':'envelope','🍴':'fork','👛':'purse','🖼':'picture','👑':'crown','🚩':'flag','🚐':'van','🚆':'train','✈':'plane','👗':'dress','👃':'nose','👁':'eye','✋':'hand','🏢':'building','🕌':'masjid','🕋':'kaaba','📗':'quran','🏮':'lantern','📚':'books','🌅':'sunset','👩':'mother','👨':'father','👵':'grandma','👴':'grandpa','👶':'baby'};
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
let SPEAKING=null;// {btn}
function setBtn(b,on){if(!b)return;b.classList.toggle('on',on);const l=b.querySelector('.lbl');if(l){if(!b.dataset.l0)b.dataset.l0=l.textContent;l.textContent=on?'Stop':b.dataset.l0}}
function clipId(l,t){t=l+'|'+String(t).trim();let h=0x811c9dc5;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')+t.length.toString(16)}
let CLIP=null;
function stopSpeak(){if(CLIP){try{CLIP.pause()}catch(e){}CLIP=null}const t=TTSP&&window.__tts;try{t&&t.stop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}if(SPEAKING)setBtn(SPEAKING.btn,false);SPEAKING=null}
const chunks=text=>{const out=[];text.split(/\n\n+/).forEach(par=>{let s=par.trim();while(s.length>1800){let k=s.lastIndexOf('. ',1800);if(k<200)k=1800;out.push(s.slice(0,k+1));s=s.slice(k+1).trim()}if(s)out.push(s)});return out};
const BEST=/natural|neural|premium|enhanced|siri|google|samantha|ava|allison|zoe|evan|nicky|milena|yuri|maged|laila/i;
function deviceSay(text,lang,btn){
 if(!('speechSynthesis'in window)){toast('Read-aloud isn’t available on this device');setBtn(btn,false);SPEAKING=null;return}
 const vs=VOICES.filter(v=>v.lang&&v.lang.toLowerCase().replace('_','-').startsWith(lang));
 if(!vs.length&&lang!=='en'){toast('No '+LANGS[lang]+' voice on this device');setBtn(btn,false);SPEAKING=null;return}
 const pref=S&&S.voice&&S.voice[lang];const best=(pref&&vs.find(v=>v.name===pref))||vs.find(v=>/natural|neural|premium|enhanced/i.test(v.name))||vs.find(v=>BEST.test(v.name))||vs.find(v=>v.localService)||vs[0];
 try{speechSynthesis.cancel();const parts=chunks(text);parts.forEach((p,i)=>{const u=new SpeechSynthesisUtterance(p);if(best){u.voice=best;u.lang=best.lang}u.rate=.92;u.pitch=1.02;if(i===parts.length-1)u.onend=()=>{if(SPEAKING&&SPEAKING.btn===btn)stopSpeak()};speechSynthesis.speak(u)})}catch(e){}
}
async function say(text,lang='en',btn=null){
 const p=P();if(p&&p.muted)return;
 if(SPEAKING&&SPEAKING.btn===btn&&btn){stopSpeak();return}
 stopSpeak();SPEAKING={btn};setBtn(btn,true);
 const id=clipId(lang,text);if(typeof AUD!=='undefined'&&AUD.has(id)){const a=new Audio('audio/'+id+'.mp3');CLIP=a;a.onended=()=>{if(CLIP===a){CLIP=null;if(SPEAKING&&SPEAKING.btn===btn)stopSpeak()}};try{await a.play();return}catch(e){CLIP=null}}
 const t=await Promise.race([getTTS(),new Promise(r=>setTimeout(()=>r(null),1200))]);
 if(SPEAKING&&SPEAKING.btn!==btn)return;
 if(t){window.__tts=t;try{await t.speak(chunks(text).map(x=>({text:x,voice:'rounded',language:lang,rate:lang==='en'?.95:.9})));if(SPEAKING&&SPEAKING.btn===btn)stopSpeak();return}catch(e){if(e&&e.code==='viewer_stopped'||e&&e.code==='not_granted'){stopSpeak();return}}}
 deviceSay(text,lang,btn);
}
function sayBtn(text,lang='en',label='Listen'){const p=P();if(p&&p.muted)return'';return `<button class="say" data-say="${esc(text)}" data-lang="${lang}">${SPK}<span class="lbl">${label}</span></button>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)say(b.dataset.say,b.dataset.lang,b)});

// ---------- time tracking & limits ----------
let ACTIVE=null; // {kind:'play'|'quran'}
let lastInput=Date.now();
['pointerdown','keydown','touchstart'].forEach(t=>addEventListener(t,()=>lastInput=Date.now(),{passive:true}));
function usedSec(p){const r=rec(p);return r.sec+(p.quranCounts?r.qsec:0)}
function blockReason(p,kind='play'){
 if(p.role==='parent')return null;
 if(kind==='quran'&&!p.quranCounts)return null;
 if(p.hoursOn){const t=hhmm(p),a=p.from,b=p.to;const inside=a<=b?(t>=a&&t<b):(t>=a||t<b);if(!inside)return `Play time is ${a}–${b}. See you then!`}
 if(p.cap>0&&usedSec(p)>=(p.cap+((rec(p).extra)||0))*60)return `That's all the play time for today (${p.cap} minutes). Great work!`;
 return null;
}
function timesUp(msg){
 if($('.timesup'))return;
 const d=document.createElement('div');d.className='timesup';
 d.innerHTML=`<div class="winbox">${STAR}<p class="wt">Time to rest</p><p>${esc(msg)}</p><button class="btn pri" id="tok">OK</button><details style="margin-top:12px;text-align:left"><summary class="small" style="cursor:pointer;font-weight:800">Parent: allow 15 more minutes</summary><form id="tpf" class="row" style="margin-top:8px"><input type="password" inputmode="numeric" id="tpin" placeholder="Parent PIN" style="flex:1;min-width:120px" autocomplete="off"><button class="btn sm pri">Allow</button></form><div class="fb bad" id="tpm"></div></details></div>`;
 d.querySelector('#tok').onclick=()=>{d.remove();go('play',{},false,true)};
 d.querySelector('#tpf').onsubmit=e=>{e.preventDefault();if($('#tpin',d).value===S.pin){const p=P();if(p){const r=rec(p);r.extra=(r.extra||0)+15;save()}d.remove();toast('15 more minutes')}else{$('#tpm',d).textContent='That PIN didn’t match.';$('#tpin',d).value=''}};
 document.body.appendChild(d);
}
setInterval(()=>{
 const p=P();if(!p||!ACTIVE||document.hidden)return;
 if(Date.now()-lastInput>60000)return; // idle: stop the clock
 const r=rec(p);if(ACTIVE.kind==='quran')r.qsec++;else{r.sec++;if(CUR&&CUR.v==='act'&&CUR.params&&CUR.params.id){r.actSec=r.actSec||{};r.actSec[CUR.params.id]=(r.actSec[CUR.params.id]||0)+1}}
 if(r.sec%15===0)save();
 const why=blockReason(p,ACTIVE.kind);if(why){ACTIVE=null;save();timesUp(why)}
},1000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});

// ---------- stars, tasks, missions ----------
function award(p,n=1){p.stars+=n;rec(p).stars+=n;updTop()}
function logTask(p,id,{ok=true,first=false,graded=false,star=true,skill=null}={}){
 const a=ACT[id];const r=rec(p);const academic=!(a&&a.subj==='Quran');
 if(academic){r.tasks++;r.graded++;if(first)r.first++;
 const s=a?a.subj:'Other';r.subj[s]=r.subj[s]||{c:0,a:0};r.subj[s].a++;if(first)r.subj[s].c++}
 if(academic&&skill){r.skills[skill]=r.skills[skill]||{c:0,a:0};r.skills[skill].a++;if(first)r.skills[skill].c++}
 r.acts[id]=(r.acts[id]||0)+1;
 if(star&&ok)award(p,1);
 if(p.mission.on&&p.mission.acts.includes(id)&&!r.mission.includes(id)){r.mission.push(id);toast('Mission step complete!')}
 const g=prog(p,id);g.n++;if(g.n>=6&&g.lvl<30){g.lvl++;g.n=0;toast('Level '+g.lvl+' unlocked!')}
 save();
}

function logQ(p,e){const r=rec(p);r.ql=r.ql||[];if(r.ql.length>=400)r.ql.shift();r.ql.push({at:hhmm(p),...e});save()}
const plain=h=>{const d=document.createElement('div');d.innerHTML=h;return (d.textContent||'').trim()||h};
function celebrate(el){try{SFX.tone(660,.1,'triangle',.12);setTimeout(()=>SFX.tone(880,.14,'triangle',.12),90);setTimeout(()=>SFX.tone(1175,.2,'triangle',.1),190)}catch(e){}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.className='confetti';el.appendChild(c);const W=c.width=el.clientWidth,H=c.height=el.clientHeight,g=c.getContext('2d');
 const cols=['#9C7B45','#C9A86A','#313B33','#7C8A6E','#B0413E','#E2B33C'];const ps=[...Array(70)].map(()=>({x:W/2,y:H*.45,vx:(Math.random()-.5)*520,vy:-Math.random()*520-120,r:Math.random()*6,s:3+Math.random()*5,c:cols[Math.floor(Math.random()*cols.length)]}));let t0=performance.now();
 const f=t=>{const dt=.016,el2=(t-t0)/1000;g.clearRect(0,0,W,H);ps.forEach(q=>{q.vy+=900*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.r+=.2;g.save();g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle=q.c;g.fillRect(-q.s/2,-q.s/4,q.s,q.s/2);g.restore()});if(el2<1.6&&c.isConnected)requestAnimationFrame(f);else c.remove()};requestAnimationFrame(f)}
// ---------- routing with a real Back stack ----------
const HIST=[];let CUR=null;
const TOPS=['play','quran','stories','goals','parent'];
function go(v,params={},push=true,reset=false){
 if(reset)HIST.length=0;else if(push&&CUR){CUR.params={...(CUR.params||{}),y:scrollY};HIST.push(CUR)}
 CUR={v,params};render();
}
function back(){
 if(CUR&&CUR.v==='pin'){go('who',{},false,true);return}
 if(HIST.length){CUR=HIST.pop();render()}else if(CUR&&CUR.v!=='who'){go('who',{},false,true)}
}
$('#backBtn').onclick=back;
$('#whoBtn').onclick=()=>{SES.parent=false;go('who',{},false,true)};
$$('#nav button').forEach(b=>b.onclick=()=>{const t=b.dataset.tab;if(t==='parent'&&!SES.parent){go('pin',{to:'parent'});return}if(CUR&&CUR.v===t)return;go(t,{})});
function updTop(){
 const p=P();$('#starPill').hidden=!p;$('#whoBtn').hidden=!p;$('#nav').hidden=!p;
 if(p){$('#starN').textContent=p.stars.toLocaleString();$('#whoBtn').textContent=p.role==='parent'?'Parent':p.name;
  const gb=$('#nav [data-tab=goals]');gb.hidden=p.role!=='parent'&&!p.goalsOn;
  const qb=$('#nav [data-tab=quran]');qb.hidden=p.role!=='parent'&&!p.quranOK;}
}
function render(){
 const app=$('#app');ACTIVE=null;stopSpeak();document.body.classList.remove('gaming');
 const v=CUR.v;
 $('#backBtn').hidden=v==='who'||(HIST.length===0&&(TOPS.includes(v)||(v==='setup'&&!S)));
 $$('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab===v||(v.startsWith('p-')&&b.dataset.tab==='parent')||((v==='act'||v==='cat')&&b.dataset.tab==='play')||(v==='story'&&b.dataset.tab==='stories')));
 if(TOPS.includes(v))try{history.replaceState(null,'','#'+v)}catch(e){}
 updTop();applyTheme();
 const fn=VIEWS[v];app.innerHTML='';fn(app,CUR.params||{});
 const y=CUR.params&&CUR.params.y||0;scrollTo(0,y);if(y)requestAnimationFrame(()=>scrollTo(0,y));
}
const KID_THEMES={afia:['Afia (default)','#313B33','#F8F5EE'],rose:['Pink','#B4426A','#FDF1F4'],ocean:['Blue','#2F5F8F','#EEF5FB'],mint:['Green','#2F6E54','#EEF7F2'],lavender:['Purple','#5B4A8B','#F4F1FA'],sunshine:['Yellow','#8A5A12','#FFF8E8']};
function applyTheme(){const p=P();const t=p&&p.role==='child'&&!SES.parent&&p.theme&&p.theme!=='afia'?p.theme:'';if(t)document.body.dataset.kid=t;else delete document.body.dataset.kid}
const VIEWS={};

// ---------- who's playing ----------
VIEWS.who=app=>{
 if(!S)return go('setup',{},false,true);
 SES.pid=null;updTop();
 const kids=S.profiles.filter(p=>p.role==='child');
 app.innerHTML=`<style>.who{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,180px),1fr));gap:14px;margin-top:18px}
 .kid{min-height:150px;border-radius:24px;border:1px solid var(--line);background:var(--card);box-shadow:var(--sh);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font-weight:800;font-size:20px}
 .av{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;background:var(--soft);color:var(--brass);font-family:"Cormorant Garamond",serif;font-size:34px;font-weight:700}
 .kid small{font-size:13px;color:var(--mut);font-weight:700}.hero{display:grid;gap:6px;max-width:640px}</style>
 <div class="hero"><h1>Who’s learning today?</h1><p class="muted">Children tap their name to start. Parent Tools ask for the parent PIN.</p></div>
 <div class="who">${kids.map(k=>`<button class="kid" data-k="${k.id}" ${k.theme&&k.theme!=='afia'?`style="background:${KID_THEMES[k.theme][2]};border-color:${KID_THEMES[k.theme][1]}33"`:''}><span class="av" ${k.theme&&k.theme!=='afia'?`style="background:${KID_THEMES[k.theme][1]};color:#fff"`:''}>${esc(k.name[0]||'?')}</span>${esc(k.name)}<small>${gradeName(k.grade)} · ${k.stars.toLocaleString()} stars</small></button>`).join('')}
 <button class="kid" data-parent="1"><span class="av"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span>Parent<small>PIN required</small></button></div>
 <p class="small muted" style="margin-top:18px">${S.demo?'You’re looking at a sample family (parent PIN 1234). ':''}Your family’s profiles and progress are saved on this device and browser only.</p>
 <div class="row" style="margin-top:6px"><button class="btn sm" id="fbk">Send feedback</button>${S.demo?'<button class="btn sm pri" id="own">Create my own family</button>':''}</div>`;
 $('#fbk',app).onclick=()=>go('feedback');if($('#own',app))$('#own',app).onclick=()=>go('setup',{fromDemo:1});
 $$('[data-k]',app).forEach(b=>b.onclick=()=>{SES.pid=b.dataset.k;SES.parent=false;go('play',{},false,true)});
 $('[data-parent]',app).onclick=()=>go('pin',{to:'parent'});
};
VIEWS.pin=(app,prm)=>{
 const locked=()=>Date.now()<S.lockUntil;
 app.innerHTML=`<div class="card" style="max-width:420px;margin:30px auto"><h2>Parent PIN</h2><p class="muted small">Enter your 4–12 digit parent PIN.</p>
 <form id="pf"><input type="password" inputmode="numeric" autocomplete="off" id="pinIn" maxlength="12" aria-label="PIN"><div class="fb bad" id="pmsg"></div><button class="btn pri" style="width:100%">Unlock Parent Tools</button></form><button class="btn" id="fgt" style="width:100%;margin-top:10px">Forgot PIN? Reset it</button></div>`;
 $('#fgt').onclick=()=>go('pinreset',{to:prm.to});
 const m=$('#pmsg');
 if(locked())m.textContent='Too many tries. Wait a moment and try again.';
 $('#pinIn').focus();
 $('#pf').onsubmit=e=>{e.preventDefault();
  if(locked()){m.textContent='Too many tries. Wait '+Math.ceil((S.lockUntil-Date.now())/1000)+' seconds.';return}
  if($('#pinIn').value===S.pin){S.fails=0;save();SES.parent=true;const par=S.profiles.find(p=>p.role==='parent');if(!P()||P().role!=='parent')SES.pid=par.id;go(VIEWS[prm.to]?prm.to:'parent',{},false,true)}
  else{S.fails++;if(S.fails>=5){S.lockUntil=Date.now()+30000;S.fails=0}save();m.textContent='That PIN didn’t match.';$('#pinIn').value='';$('#pinIn').classList.add('shake');setTimeout(()=>$('#pinIn').classList.remove('shake'),400)}
 };
};

VIEWS.pinreset=(app,prm)=>{
 const a=rnd(12,29),b=rnd(11,19);let step=1;
 const draw=()=>{app.innerHTML=`<div class="card" style="max-width:440px;margin:30px auto"><h2>Reset parent PIN</h2>
 ${step===1?`<p class="muted small">First, confirm you’re a grown-up. In the Afia app this step asks for your Afia account password instead.</p>
 <form id="rf"><label for="ra">What is ${a} × ${b}?</label><input type="text" inputmode="numeric" id="ra" autocomplete="off"><div class="fb bad" id="rm"></div><button class="btn pri" style="width:100%">Continue</button></form>`
 :`<p class="muted small">Choose a new PIN of 4 to 12 digits.</p><form id="rf"><label for="n1">New PIN</label><input type="password" inputmode="numeric" id="n1" maxlength="12"><label for="n2">Repeat new PIN</label><input type="password" inputmode="numeric" id="n2" maxlength="12"><div class="fb bad" id="rm"></div><button class="btn pri" style="width:100%">Save new PIN</button></form>`}</div>`;
  $('#rf').onsubmit=e=>{e.preventDefault();const m=$('#rm');
   if(step===1){if(+$('#ra').value.trim()===a*b){step=2;draw();$('#n1').focus()}else{m.textContent='That’s not right. Ask a parent to help.';$('#ra').value=''}return}
   const p1=$('#n1').value,p2=$('#n2').value;if(!/^\d{4,12}$/.test(p1)){m.textContent='Use 4 to 12 digits.';return}if(p1!==p2){m.textContent='The PINs don’t match.';return}
   S.pin=p1;S.fails=0;S.lockUntil=0;save();SES.parent=true;const par=S.profiles.find(p=>p.role==='parent');if(!P()||P().role!=='parent')SES.pid=par.id;toast('PIN reset. Parent Tools unlocked.');go(VIEWS[prm.to]?prm.to:'parent',{},false,true)};
  const f=$('#ra')||$('#n1');f&&f.focus()};
 draw();
};
// ---------- Play home: categories first ----------
const CAT_INFO={'Little ones':['Little ones','Tap, listen and play — ages 2–4','#F6E3D6'],Action:['Action','Fast games for quick fingers','#E9DCC3'],Math:['Math','Numbers, fractions and equations','#E3E7D6'],Logic:['Puzzles & logic','Think it through','#E6DED3'],Language:['Words & spelling','Letters, words, four languages','#E8E1CC'],Reading:['Reading','Short passages and questions','#E1E6DF'],Science:['Science','Experiments, circuits, nature','#DCE6E0'],History:['History','Islamic history in order','#EADFD0'],Money:['Money','Shopping and change','#E4E3CF'],Coding:['Coding','Program a camel','#DFE2E6'],Geography:['Geography','Maps of the Muslim world','#DDE6DA'],'World languages':['World languages','English, Uzbek, Russian, Arabic','#E5DFE3']};
const fitsAge=(p,a)=>{const[lo,hi]=a.ages||[3,99];return p.age>=lo&&p.age<=hi};
// what one profile can see: approved, age-appropriate, plus anything a parent starred for them
function visibleFor(p){if(p.range){const[lo,hi]=p.range;return Object.entries(ACT).filter(([id,a])=>{const[a1,a2]=a.ages||[3,99];return a.subj!=='Quran'&&a1<=hi&&a2>=lo})}return Object.entries(ACT).filter(([id,a])=>a.subj!=='Quran'&&(p.role==='parent'||(allowed(p,id)&&fitsAge(p,a))||(p.starred||[]).includes(id)))}
function viewer(){const p=P();const ui=SES.ui.play=SES.ui.play||{};if(p.role==='parent'){const ks=S.profiles.filter(x=>x.role==='child');if(ui.as===undefined&&ks.length)ui.as='kids';if(ui.as==='kids'&&ks.length){const ag=ks.map(k=>k.age);return{...p,range:[Math.min(...ag)-1,Math.max(...ag)+1],starred:p.starred}}if(ui.as){const k=byId(ui.as);if(k)return k}}return p}
const STAR_O='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';
const STAR_F='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';
const isStarred=id=>S.profiles.some(p=>(p.starred||[]).includes(id));
function card(id,a){const g=prog(viewer(),id);const st=SES.parent?`<button class="starb ${isStarred(id)?'on':''}" data-star="${id}" aria-label="Add ${esc(a.title)} for a child">${isStarred(id)?STAR_F:STAR_O}</button>`:'';
 return `<div class="act"><button class="go" data-id="${id}"><span class="mot">${actIcon(id,a)}</span><b>${esc(a.title)}</b><small>${esc(a.desc)}</small><span class="meta"><span class="tag">${ageLabel(a)}</span><span class="tag">${a.kind==='game'?'Game':a.kind==='quiz'?'Quiz':'Practice'}</span>${a.kind!=='quiz'&&!a.noLevel?`<span class="tag lv">Level ${g.lvl}</span>`:''}</span></button>${st}</div>`}
function bindCards(root,refresh){$$('.act .go',root).forEach(b=>b.onclick=()=>openAct(b.dataset.id));$$('[data-star]',root).forEach(b=>b.onclick=e=>{e.stopPropagation();starSheet(b.dataset.star,refresh)})}
// star sheet: choose who this activity is for
function starSheet(id,after){const a=ACT[id];const d=document.createElement('div');d.className='sheet';
 const rows=S.profiles.map(p=>{const on=(p.starred||[]).includes(id);const note=p.role==='child'&&!fitsAge(p,a)?`<small class="muted">${ageLabel(a)} · ${esc(p.name)} is ${p.age}</small>`:'';return `<label class="who-row"><input type="checkbox" data-p="${p.id}" ${on?'checked':''}><span><b>${p.role==='parent'?'Me ('+esc(p.name)+')':esc(p.name)}</b>${note}</span></label>`}).join('');
 d.innerHTML=`<div class="sheetbox" role="dialog" aria-label="Add for"><h3>Add “${esc(a.title)}” for…</h3><p class="muted small" style="margin:0 0 8px">Starred activities appear first on that person’s Play screen, and children are allowed to open them.</p>${rows}<div class="row" style="margin-top:12px"><button class="btn pri" id="sv">Done</button><button class="btn" id="cx">Cancel</button></div></div>`;
 document.body.appendChild(d);const close=()=>d.remove();d.onclick=e=>{if(e.target===d)close()};$('#cx',d).onclick=close;
 $('#sv',d).onclick=()=>{$$('[data-p]',d).forEach(c=>{const p=byId(c.dataset.p);p.starred=p.starred||[];const has=p.starred.includes(id);
   if(c.checked&&!has){p.starred.push(id);if(p.apInit)p.ap[id]=true}if(!c.checked&&has)p.starred=p.starred.filter(x=>x!==id)});save();close();toast('Saved');after&&after()};
}
VIEWS.play=app=>{
 const p=P();if(!p)return go('who',{},false,true);
 const ui=SES.ui.play=SES.ui.play||{};const v=viewer();const r=rec(p);
 let mission='';
 if(p.mission.on&&p.role!=='parent'){
  const acts=p.mission.acts.filter(id=>PSEUDO[id]?(id!=='quran'||p.quranOK):ACT[id]&&allowed(p,id));
  if(acts.length){const done=acts.filter(id=>r.mission.includes(id)).length;const nxt=acts.find(id=>!r.mission.includes(id));
   mission=`<section class="mission"><h3>Today’s Mission</h3><p class="small" style="opacity:.8;margin:0">${done} of ${acts.length} done</p><ul>${acts.map(id=>`<li><span class="dot ${r.mission.includes(id)?'done':''}">${r.mission.includes(id)?'✓':''}</span>${esc(actTitle(id))}</li>`).join('')}</ul>
   ${nxt?`<button class="btn" data-go="${nxt}">${done?'Continue mission':'Start mission'}</button>`:'<b>Mission complete! Masha’Allah.</b>'}</section>`}
 }
 const pool=visibleFor(v);const starred=(v.starred||[]).filter(id=>ACT[id]&&ACT[id].subj!=='Quran');
 const cats=SUBJ_ORDER.map(s=>[s,pool.filter(([,a])=>a.subj===s)]).filter(([,x])=>x.length);
 const why=blockReason(p);
 app.innerHTML=`${mission}<h1>${p.role==='parent'?'Explore activities':'Salaam, '+esc(p.name)+'!'}</h1>
 ${p.role==='parent'?`<div class="row" style="margin:4px 0 6px"><span class="small muted">Showing what this person sees:</span></div><div class="seg" style="margin-bottom:6px">${kids().length?`<button data-as="kids" class="${ui.as==='kids'?'on':''}">My children’s ages</button>`:''}<button data-as="" class="${!ui.as?'on':''}">Everything</button>${kids().map(k=>`<button data-as="${k.id}" class="${ui.as===k.id?'on':''}">${esc(k.name)} (${k.age})</button>`).join('')}</div>${SES.parent?'<p class="small muted">Tap ☆ on any activity to add it for a child or yourself.</p>':''}`:`<p class="muted" style="margin:-4px 0 10px">Pick a category to start.</p>`}
 ${why?`<div class="card" style="margin:10px 0">${esc(why)}</div>`:''}
 ${starred.length?`<div class="sec"><h2>${p.role==='parent'&&(!ui.as||ui.as==='kids')?'My starred':'⭐ Picked for '+(v.role==='parent'?'me':esc(v.name))}</h2></div><div class="grid" id="stl">${starred.map(id=>card(id,ACT[id])).join('')}</div>`:''}
 <div class="sec"><h2>Categories</h2></div>
 <div class="cats">${cats.map(([s,x])=>`<button class="catt" data-cat="${s}" style="--tint:${CAT_INFO[s][2]}">${CIMG[s]?`<img class="cim" src="art/cat-${CIMG[s]}.webp" alt="">`:`<span class="mot">${MOT[s]||MOT.Logic}</span>`}<b>${CAT_INFO[s][0]}</b><small>${CAT_INFO[s][1]}</small><span class="tag">${x.length} ${x.length===1?'activity':'activities'}</span></button>`).join('')||'<div class="empty">Nothing is turned on yet. Ask a parent.</div>'}</div>`;
 $$('[data-go]',app).forEach(b=>b.onclick=()=>{const id=b.dataset.go;if(PSEUDO[id])go(id,{});else openAct(id)});
 $$('[data-as]',app).forEach(b=>b.onclick=()=>{ui.as=b.dataset.as||null;VIEWS.play(app)});
 $$('[data-cat]',app).forEach(b=>b.onclick=()=>go('cat',{s:b.dataset.cat}));
 if($('#stl'))bindCards($('#stl'),()=>VIEWS.play(app));
};
VIEWS.cat=(app,{s})=>{
 const p=P();if(!p)return go('who',{},false,true);const v=viewer();
 const items=visibleFor(v).filter(([,a])=>a.subj===s);
 const groups=[['Games',items.filter(([,a])=>a.kind==='game')],['Practice',items.filter(([,a])=>a.kind==='lesson')],['Quizzes',items.filter(([,a])=>a.kind==='quiz')]].filter(([,x])=>x.length);
 app.innerHTML=`<h1>${CAT_INFO[s]?CAT_INFO[s][0]:esc(s)}</h1><p class="muted">${CAT_INFO[s]?CAT_INFO[s][1]:''}${v!==p?` · showing what ${esc(v.name)} sees`:''}</p>
 ${groups.map(([t,x])=>`${groups.length>1?`<div class="sec"><h2>${t}</h2></div>`:''}<div class="grid">${x.map(([id,a])=>card(id,a)).join('')}</div>`).join('')||'<div class="empty">Nothing here for this age yet.</div>'}`;
 bindCards(app,()=>VIEWS.cat(app,{s}));
};
function openAct(id){const p=P();const why=blockReason(p,ACT[id].subj==='Quran'?'quran':'play');if(why){timesUp(why);return}go('act',{id})}

// ---------- activity runner ----------
const RUNS={};// preserved quiz state per profile+activity
VIEWS.act=(app,{id})=>{
 const p=P(),a=ACT[id];if(!a||!p)return go('play',{},false,true);
 ACTIVE={kind:a.subj==='Quran'?'quran':'play'};
 const g=prog(p,id);
 app.innerHTML=`<div class="ahead"><div><h1>${esc(a.title)}${SES.parent&&a.subj!=='Quran'?` <button class="starb inl ${isStarred(id)?'on':''}" id="hst" aria-label="Add for a child">${isStarred(id)?STAR_F:STAR_O}</button>`:''}</h1><p class="muted small" style="margin:0">${esc(a.desc)} · ${ageLabel(a)}</p></div>
 ${a.kind!=='quiz'&&!a.noLevel?`<div class="lvl" title="Six tasks unlock the next level">Level ${g.lvl}/30&nbsp;${[0,1,2,3,4,5].map(i=>`<i class="${i<g.n?'f':''}"></i>`).join('')}</div>`:''}</div><div class="stage" id="stage"></div>`;
 const el=$('#stage');if($('#hst'))$('#hst').onclick=()=>starSheet(id,()=>{const b=$('#hst');if(b){b.classList.toggle('on',isStarred(id));b.innerHTML=isStarred(id)?STAR_F:STAR_O}});
 const ctx={p,id,el,L:bandOf(p.grade),grade:p.grade,lvl:g.lvl,lang:p.lang,muted:p.muted,busy:false,
  task(first,skill,opt={}){logTask(p,id,{first,skill,...opt});const lv=$('.lvl',app);if(lv){const gg=prog(p,id);lv.innerHTML=`Level ${gg.lvl}/30&nbsp;${[0,1,2,3,4,5].map(i=>`<i class="${i<gg.n?'f':''}"></i>`).join('')}`}ctx.lvl=prog(p,id).lvl},
  win(msg,first,next,skill){if(ctx.busy)return;ctx.busy=true;ctx.task(first,skill);celebrate(el);const d=document.createElement('div');d.className='win';
   d.innerHTML=`<div class="winbox">${STAR}<p class="wt">${esc(msg)}</p><p class="muted">+1 star${first?' · first try!':''}</p><button class="btn pri">Next round</button></div>`;
   d.querySelector('button').onclick=()=>{d.remove();ctx.busy=false;next()};el.appendChild(d);d.querySelector('button').focus()},
  runKey:p.id+':'+id};
 try{a.run(ctx)}catch(err){el.innerHTML='<p class="fb bad">Something went wrong loading this activity.</p>';console.error(err)}
};
