// ================= RAMADAN PAGE (Jan 2027) =================
// 30 days, one crescent a day (horns up, no faces). A parent turns the page on for each child, chooses the good deeds on it
// and sets the first day, because Ramadan begins when the moon is announced. One good deed lights the day's moon; more add stars.
// No app stars, no streak, no ranking and no penalty for an empty day: an earlier day can be filled in later.
// Everything is kept in the family data on this device: S.ram {start,len} and child.ram {on,deeds,fast,log:{date:{d,pg,th,ok}}}.
// English only for now (owner, Jan 1 2027). It stays off until a parent turns it on, so other languages see nothing new before that.
// What the religious lines rest on: sources/ramadan-hafiz-sources.json.
const EN_ONLY=' lang="en" dir="ltr" data-uzkeep="1"';
// a crescent lying on its back: horns level and pointing up. (cx,cy) = centre of the full disc, R = its radius
function moonPath(cx,cy,R){const f=n=>+n.toFixed(2),a=.92*R,h=.392*R,r=.9205*R;return `M${f(cx-a)} ${f(cy-h)}A${f(R)} ${f(R)} 0 1 0 ${f(cx+a)} ${f(cy-h)}A${f(r)} ${f(r)} 0 0 1 ${f(cx-a)} ${f(cy-h)}Z`}
const starPath=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(2)+' '+(y+q*Math.sin(a)).toFixed(2)}return d+'Z'};
const RAM_STARS=[[50,24,8],[28,15,6],[72,15,6]];
// one day's moon in a 100 x 100 box: n = good deeds ticked that day
function dayMoon(n,cls=''){return `<svg class="rmoon ${n?'lit':''} ${cls}" viewBox="0 0 100 100" aria-hidden="true"><path class="m" d="${moonPath(50,58,34)}"/>${RAM_STARS.slice(0,Math.max(0,Math.min(3,n-1))).map(([x,y,r])=>`<path class="s" d="${starPath(x,y,r)}"/>`).join('')}</svg>`}
const MOON_I=`<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"><path d="${moonPath(16,15.5,11)}"/></svg>`;
const RI=(p)=>`<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const RAM_I={pray:MOSQUE,quran:MOT.Quran,adhkar:DUA_I,
 dua:RI('<path d="M15 27V15.5L10.6 7.4c-.8-1.5-3-.5-2.5 1.2L10 15l-4-2.6c-1.5-.9-2.8.9-1.6 2.1L9 20v7M17 27V15.5l4.4-8.1c.8-1.5 3-.5 2.5 1.2L22 15l4-2.6c1.5-.9 2.8.9 1.6 2.1L23 20v7"/>'),
 istighfar:RI('<path d="M16 4c5 6 8 10 8 14.5a8 8 0 0 1-16 0C8 14 11 10 16 4zM12.5 19a3.6 3.6 0 0 0 3.5 3.6"/>'),
 kind:RI('<path d="M16 26s-10-6.2-10-13a5.5 5.5 0 0 1 10-3.1A5.5 5.5 0 0 1 26 13c0 6.8-10 13-10 13z"/>'),
 share:RI('<path d="M5 12h22v5H5zM7 17h18v10H7zM16 12v15M16 12c-2-5-7-6-7-3s4 3 7 3c3 0 7 0 7-3s-5-2-7 3"/>'),
 thanks:RI('<circle cx="16" cy="12" r="3"/><path d="M16 9c-2-5 2-5 0 0M19 11c4-4 6 0 0 1M18 14.500c4 3 0 5-2 .5M14 14.500c-4 3 0 5 2 .5M13 11c-4-4-6 0 0 1M16 17v10M16 24c3 0 5-1.500 6-4M16 26c-3 0-5-1.500-6-4"/>'),
 iftar:RI('<path d="M5 15h22a11 11 0 0 1-7 10.200V27h-8v-1.800A11 11 0 0 1 5 15zM11 11c0-2 2-2 2-4M17 11c0-2 2-2 2-4"/>'),
 taraweeh:RI(`<path d="${moonPath(16,12,7)}"/><path d="M6 27h20M9 27l2-4h10l2 4"/>`),
 fast:RI('<path d="M4 22h24M8 27h16M9 22a7 7 0 0 1 14 0M16 11V7M7.500 14.500L5 12M24.500 14.500L27 12"/>')};
// good deeds a parent can put on the page. n: wording for [up to 7, 8 to 11, 12 and up]; from: youngest age; h: a short hint
const RAM_DEEDS={
 pray:{n:['I prayed with my family','I prayed today','I prayed my five prayers'],from:3},
 quran:{n:['I listened to the Quran','I read or listened to the Quran','I read the Quran'],from:3,q:1,go:['quran','Open the Quran page']},
 dua:{n:['I said a dua','I said a dua','I made dua'],from:3,go:['duas','Open the duas']},
 kind:{n:['I helped at home','I helped someone','I helped someone'],from:3},
 share:{n:['I shared something','I gave or shared something','I gave charity'],from:3,h:'A smile counts too. The Prophet ﷺ said that smiling at your brother is charity (Tirmidhi 1956).'},
 thanks:{n:['I said Alhamdulillah','I said Alhamdulillah for something','I thanked Allah for something'],from:3},
 iftar:{n:['I helped make iftar','I helped make iftar','I helped make iftar'],from:3},
 adhkar:{n:['I said my adhkar','I said my adhkar','I said my morning and evening adhkar'],from:8,go:['duas','Open duas and adhkar']},
 istighfar:{n:['I said Astaghfirullah','I said Astaghfirullah','I said Astaghfirullah'],from:8,h:'It means: I ask Allah to forgive me.'},
 taraweeh:{n:['I prayed Taraweeh','I prayed Taraweeh','I prayed Taraweeh'],from:6}};
const RAM_FAST={off:['Not shown',''],part:['Part of the day','I fasted for part of the day'],full:['Full day','I fasted today']};
const RAM_MAX=7;
const ramBand=p=>p.age<8?0:p.age<12?1:2;
const ramDefault=p=>[['pray','dua','kind','share'],['pray','quran','dua','kind','share'],['pray','quran','adhkar','istighfar','share']][ramBand(p)];
// one small idea a day; plain good manners, so nothing here claims a reward. [up to 7, 8 and up]
const RAM_IDEAS=[['Say salaam to everyone at home.','Write down one thing you hope to do this Ramadan.'],['Put the dates on the iftar table.','Help make iftar from start to finish.'],['Draw a crescent moon for your door.','Read what a surah you already know means.'],
 ['Say Bismillah before you eat.','Switch off every screen for the hour before iftar.'],['Give someone a big smile.','Do a job at home before anyone asks.'],['Put your toys away without being asked.','Put a little money aside for charity.'],
 ['Ask a grown-up to read you a story of a prophet.','Read about a prophet and tell someone what you learned.'],['Share a toy with someone.','Ask your family who you could invite for iftar.'],['Say thank you to the person who cooked.','Learn one new dua and what it means.'],
 ['Pray next to someone you love.','Pray one prayer slowly and think about the words.'],['Water a plant or a tree.','Take some food to a neighbor with a grown-up.'],['Call a grandparent or someone in your family.','Call a relative you haven’t spoken to for a while.'],
 ['Put a coin in a charity box.','Say something good about someone who isn’t there.'],['Say Alhamdulillah for three things.','Tidy the place where your family prays.'],['Help carry something light.','Half of Ramadan is done. What went well?'],
 ['Learn one short dua.','Give away something that is still good to use.'],['Make a card for a neighbor.','Forgive someone and don’t bring it up again.'],['Listen to a short surah.','Go over a surah you learned a while ago.'],
 ['Make your bed.','Thank a teacher.'],['Say sorry if you made someone sad.','Ask your parents what Ramadan was like when they were young.'],['Lay out the prayer mats.','The last ten nights are here. Choose one good deed to do every night.'],
 ['Put out water for the birds.','Make dua for people you will never meet.'],['Say a dua for your parents.','Find a quiet place and read or listen to one page of Quran.'],['Help set the table.','Help someone younger than you with something.'],
 ['Use kind words all day.','Write a list of people to make dua for.'],['Give away a toy you have outgrown.','Go a whole day without complaining.'],['Say a dua for someone who is sick.','Give charity without telling anyone.'],
 ['Help clean up after iftar.','Ask a grown-up when your family gives zakat al-fitr.'],['Tell your family what you liked most this Ramadan.','Write down one habit you want to keep after Ramadan.'],['Help get ready for Eid.','Help your family get ready for Eid.']];
const RAM_IDEA_NOQ='Say a dua for your family.';// in place of a Quran idea when a parent has Quran turned off
const RAM_DUAS=[{from:1,when:'When it’s time for iftar',ar:'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ',tr:'Dhahabaz-zamaʼu wabtallatil-ʻuruqu wa thabatal-ajru in shaʼ Allah',en:'The thirst is gone, the veins are wet again, and the reward is sure, if Allah wills.',src:'Abu Dawud 2357 (hasan)'},
 {from:20,when:'For Laylat al-Qadr, in the last ten nights',ar:'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',tr:'Allahumma innaka ʻafuwwun tuhibbul-ʻafwa faʻfu ʻanni',en:'O Allah, You are Forgiving and love forgiveness, so forgive me.',src:'Ibn Majah 3850, Tirmidhi 3513'}];
// ---- dates ----
function hijriOf(key){try{const f=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',timeZone:'UTC'}).formatToParts(new Date(key+'T12:00:00Z'));const g=t=>+(f.find(x=>x.type===t)||{}).value;return{d:g('day'),m:g('month')}}catch(e){return{}}}
const RAM_TAIL=7;// the Eid message stays for a week
const ramAutoC={};
// the calculated first day of the Ramadan that is on now or comes next (Umm al-Qura calendar on the device; a fixed date if the device has none)
function ramAuto(today){if(today in ramAutoC)return ramAutoC[today];let r=null;for(let i=-(30+RAM_TAIL);i<400;i++){const k=addDays(today,i),h=hijriOf(k);if(!h.m)break;if(h.m===9&&h.d===1){r=k;break}}
 if(!r&&today<='2027-03-16')r='2027-02-08';return ramAutoC[today]=r}
function ramInfo(p,today=dayKey(p)){const s=S.ram||{},len=s.len===29?29:30;const own=s.start&&fqDays(today,s.start)<30+RAM_TAIL?s.start:null;const start=own||ramAuto(today);if(!start)return null;
 const day=fqDays(today,start)+1;return{start,len,own:!!own,day,today,to:1-day,on:day>=1&&day<=len,done:day>len&&day<=len+RAM_TAIL}}
const ramDate=(i,n)=>addDays(i.start,n-1);
const ramLog=(p,date)=>(p.ram&&p.ram.log&&p.ram.log[date])||{d:[]};
function ramDeeds(p){const R=p.ram||{};const ids=(R.deeds||ramDefault(p)).filter(id=>RAM_DEEDS[id]&&(!RAM_DEEDS[id].q||p.quranOK));const b=ramBand(p);
 const out=ids.map(id=>({id,t:RAM_DEEDS[id].n[b],h:RAM_DEEDS[id].h,go:RAM_DEEDS[id].go}));const f=ramFast(p);if(f!=='off')out.push({id:'fast',t:RAM_FAST[f][1],h:b<2?'Only if you feel well. If you need to eat or drink, that is fine.':''});return out}
const ramFast=p=>(p.ram&&p.ram.fast)||(p.age>=12?'full':'off');
const ramLit=(p,i)=>[...Array(i.len).keys()].filter(k=>ramLog(p,ramDate(i,k+1)).d.length).length;
const ramPages=(p,i)=>[...Array(i.len).keys()].reduce((a,k)=>a+(ramLog(p,ramDate(i,k+1)).pg||0),0);
const ramShown=p=>{if(!p||p.role!=='child'||!p.ram||!p.ram.on)return null;const i=ramInfo(p);return i&&i.to<=60&&i.day<=i.len+RAM_TAIL?i:null};
const nDays=n=>n===1?'1 day':n+' days';
css('ramcss',`.rmoon{display:block;width:100%;height:auto}.rmoon .m{fill:none;stroke:var(--brass);stroke-width:3.5;stroke-linejoin:round;opacity:.55}.rmoon .s{fill:#E2B33C}.rmoon.lit .m{fill:#E2B33C;stroke:#B98A1E;opacity:1}
 .rcard{display:flex;align-items:center;gap:14px;width:100%;text-align:left;border:0;border-radius:var(--afia-radius);padding:12px 16px;margin:4px 0 14px;background:#22352C;color:#F8F2E2;box-shadow:var(--sh);cursor:pointer;min-height:84px}.rcard .rmoon{width:60px;flex:none}.rcard b{display:block;font-family:var(--afia-serif);font-size:25px;line-height:1.1}.rcard small{font-size:15px;opacity:.92}.rcard .rmoon .m{stroke:#E9CF86;opacity:.95}.rcard .rmoon.lit .m{stroke:#F3DA93}
 .rhero{position:relative;overflow:hidden;border-radius:24px;background:#22352C;color:#F8F2E2;padding:16px 18px 74px;text-align:center}.rhero h2{margin:0;font-size:30px}.rhero p{margin:2px 0 0;font-size:16px}.rhero .rmoon{width:min(190px,48vw);margin:-4px auto -10px}.rhero::before{content:'';position:absolute;inset:0 0 45%;background:radial-gradient(circle,#F3DA93 1.4px,transparent 1.9px) 14px 30px/97px 83px,radial-gradient(circle,#F3DA93 1px,transparent 1.5px) 61px 64px/71px 109px;opacity:.5}.rhero>*{position:relative}.rhero>.sky{position:absolute}.rhero .rmoon .m{stroke:#E9CF86;stroke-width:2;opacity:.9}.rhero .rmoon.lit .m{stroke:#F3DA93}
 .rhero .sky{position:absolute;left:0;right:0;bottom:-1px;width:100%;height:66px;display:block}.rhero .idea{display:inline-block;margin-top:8px;padding:8px 14px;border-radius:14px;background:#31493D;font-weight:700;font-size:17px;line-height:1.35}
 .rdl{display:grid;gap:10px;margin:14px 0}.rdd{display:flex;align-items:center;gap:14px;width:100%;min-height:72px!important;padding:10px 14px;border-radius:18px;border:2px solid var(--line);background:var(--card);text-align:left;cursor:pointer;color:var(--ink)}.rdd .i{width:44px;height:44px;border-radius:14px;background:var(--soft);color:var(--brasst);display:grid;place-items:center;flex:none}.rdd .i svg{width:30px;height:30px}.rdd b{flex:1;font-size:18px;line-height:1.25}.rdd .k{width:34px;height:34px;border-radius:50%;border:2.5px solid var(--line);display:grid;place-items:center;flex:none;font-weight:900;color:transparent}
 .rdd.on{border-color:var(--brass);background:color-mix(in srgb,#E2B33C 16%,var(--card))}.rdd.on .k{background:#E2B33C;border-color:#B98A1E;color:#2B2410}
 .rex{margin:8px 2px 6px 60px;font-size:15px;color:var(--mut)}.rex .btn{min-height:48px!important}.rpg{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-weight:700;color:var(--ink)}.rpg button{width:56px;border-radius:14px;border:1px solid var(--line);background:var(--card);font-size:24px;font-weight:800;color:var(--ink)}.rpg span{min-width:30px;text-align:center;font-size:20px;font-weight:800}
 .rgrid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}.rgd{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:3px 3px 4px;border-radius:14px;border:2px solid transparent;background:var(--card);color:var(--ink);font-weight:800;font-size:15px;line-height:1.1;cursor:pointer}.rgd .rmoon{max-width:50px}.rgd.now{border-color:var(--brass)}.rgd.sel{background:var(--soft);border-color:var(--ink)}.rgd.fut{background:transparent;color:var(--mut)}.rgd.fut .rmoon{opacity:.45}
 @media(min-width:760px){.rgrid{grid-template-columns:repeat(10,minmax(0,1fr))}.rdl{grid-template-columns:1fr 1fr;align-items:start}}
 .rthk label{font-weight:800;display:block;margin-bottom:6px}.rthk input{width:100%}.rdu .ar{font-size:27px;line-height:2;margin:4px 0;text-align:center}.rdu p{margin:4px 0}.rquote{font-size:16px;margin:16px 2px}
 .rpv{background:var(--brass);color:#fff;font-weight:800;border-radius:12px;padding:10px 14px;margin-bottom:12px}
 .rlist{display:grid;gap:8px}.rlist .it{display:flex;gap:12px;align-items:center;background:var(--soft);border-radius:14px;padding:8px 12px;font-size:15px}.rlist .rmoon{width:42px;flex:none}.rlist .it b{display:block}.rlist .it>div{flex:1}
 .ram-sheet{max-width:720px;background:#fff;padding:8px;border-radius:12px;border:1px solid var(--line)}.ram-sheet svg{display:block;width:100%;height:auto}
 @page ramsheet{margin:10mm}@media print{body:has(.ram-sheet){background:#fff}.ram-sheet{page:ramsheet;border:0;border-radius:0;padding:0!important;max-width:none}.ram-sheet svg{width:190mm!important;height:255mm!important;margin:0 auto}}`);
// quiet evening skyline: a masjid, two houses and palms; no people, no faces
const RAM_SKY='<svg class="sky" viewBox="0 0 400 66" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 52Q90 38 190 50T400 44V66H0Z" fill="#16241E"/><g fill="#101B16"><path d="M168 54V36h10c0-11 8-17 22-22 14 5 22 11 22 22h10v18Z"/><path d="M150 56V20l4-9 4 9v36ZM242 56V20l4-9 4 9v36Z"/><path d="M199 14V8h2v6Z"/><path d="M60 54V38h26v16ZM92 54V32h20v22ZM300 54V36h28v18Z"/><path d="M346 56c1-10 1-16 3-24-7-2-10 1-13 6 0-8 6-11 12-9-3-4-8-5-12-3 4-6 12-4 14 2 3-6 11-8 15-2-5-2-9 0-12 3 7-1 12 2 13 9-4-5-8-7-13-6-2 8-2 15-2 24ZM28 58c1-8 1-13 2-19-5-2-8 1-10 5 0-7 5-9 9-7-2-4-6-4-9-3 3-4 9-3 11 2 2-5 9-7 12-2-4-1-7 0-10 3 6-1 10 2 10 7-3-4-6-5-10-5-2 7-2 12-2 19Z"/></g><g fill="#E2B33C"><rect x="68" y="43" width="5" height="6" rx="1"/><rect x="99" y="39" width="5" height="6" rx="1"/><rect x="309" y="42" width="5" height="6" rx="1"/><path d="M195 54v-8a5 5 0 0 1 10 0v8Z"/></g></svg>';
function ramIdea(p,n){const t=RAM_IDEAS[(n-1)%30][ramBand(p)?1:0];return !p.quranOK&&/surah|Quran/.test(t)?RAM_IDEA_NOQ:t}
// ---------- the child's page ----------
VIEWS.ramadan=(app,prm={})=>{const me=P();if(!me)return go('who',{},false,true);
 const pv=!!(prm.pid&&SES.parent);let p=pv?byId(prm.pid):me;if(!p||p.role!=='child')return go(SES.parent?'hub':'play',{},false,true);
 let i=ramInfo(p);
 if(pv){// a parent's look at the page: a copy, never saved. Before Ramadan it shows day 6 with a few sample days
  p=JSON.parse(JSON.stringify(p));p.ram={...(p.ram||{}),on:true};if(!i)i={start:dayKey(p),len:30,day:1,to:0,today:dayKey(p)};
  if(!i.on){i={...i,start:addDays(i.today,-5),day:6,to:-5,on:true,done:false};const ids=ramDeeds(p).map(x=>x.id);p.ram.log={};[2,1,4,0,3].forEach((c,k)=>{p.ram.log[ramDate(i,k+1)]={d:ids.slice(0,c)}})}}
 else if(!p.ram||!p.ram.on||!i){app.innerHTML=`<div class="empty"${EN_ONLY}>The Ramadan page isn’t turned on for you yet. Ask a parent.</div>`;return}
 const b=ramBand(p),deeds=ramDeeds(p),keep=()=>{if(!pv)save()};let sel=Math.max(1,Math.min(i.len,i.done?i.len:i.day));if(!i.on&&!i.done)sel=0;
 const CR=[[L4(NAVN.play),'play'],['Ramadan','ramadan']];
 const draw=focus=>{const y=scrollY,date=sel?ramDate(i,sel):null,L=sel?ramLog(p,date):{d:[]},n=L.d.filter(x=>deeds.some(d=>d.id===x)).length,lit=ramLit(p,i),today=sel===i.day;
  const dayMsg=!sel?'':today?(n?'Today’s moon is shining.':'One good deed lights today’s moon.'):n?'This moon is shining.':'You can still fill in this day.';
  app.innerHTML=`<div class="rpage"${EN_ONLY}>${pv?`<div class="rpv">This is a preview for you. Nothing you tap here is saved.</div>`:crumbs(CR)}
  ${i.done?`<section class="rhero"><h2>Eid Mubarak!</h2>${dayMoon(4)}<p>${lit?`You lit ${lit} moon${lit===1?'':'s'} this Ramadan. Masha’Allah!`:'May Allah accept from you and your family.'}</p>${RAM_SKY}</section>`
  :sel?`<section class="rhero"><h2>Ramadan, day ${sel}</h2><p>${esc(fDate(date,{weekday:'long',day:'numeric',month:'long'}))}</p>${dayMoon(n)}<p id="rmsg" role="status">${dayMsg}</p>${today||!b?`<p class="idea">${b?'An idea for today: ':''}${esc(ramIdea(p,sel))}</p>`:''}${RAM_SKY}</section>`
  :`<section class="rhero"><h2>Ramadan is coming</h2>${dayMoon(0)}<p>${i.to===1?'It starts tomorrow, in sha Allah.':`About ${nDays(i.to)} to go, in sha Allah.`}</p><p>It begins when the new moon is announced.</p>${RAM_SKY}</section>`}
  ${sel?`${i.done?`<div class="sec"><h2>Day ${sel}</h2></div>`:''}<div class="rdl">${deeds.map(d=>{const on=L.d.includes(d.id);return `<div><button class="rdd ${on?'on':''}" data-rd="${d.id}" aria-pressed="${on}"><span class="i">${RAM_I[d.id]}</span><b>${esc(d.t)}</b><span class="k" aria-hidden="true">✓</span></button>
   ${d.id==='quran'&&b&&on?`<div class="rex rpg">Pages <button data-pg="-1" aria-label="One page less">−</button><span id="rpgn">${L.pg||0}</span><button data-pg="1" aria-label="One page more">+</button></div>`:''}${d.h&&(b||d.id==='fast')&&(on||d.id==='fast')?`<div class="rex">${saw(esc(d.h))}</div>`:''}${d.go&&!on&&!pv?`<div class="rex"><button class="btn sm" data-rgo="${d.go[0]}">${esc(d.go[1])}</button></div>`:''}</div>`}).join('')}</div>
   ${b?`<div class="card rthk"><label for="rth">${today?'Today I’m':'On this day I was'} thankful for…</label><input type="text" id="rth" maxlength="140" value="${esc(L.th||'')}" autocomplete="off"><p class="small muted" style="margin:6px 0 0">Saved on this device. Your parent can read it.</p></div>`:''}
   ${L.ok?`<p class="small" style="margin:12px 0 0"><b>✓ A parent saw this day. Masha’Allah!</b></p>`:''}`:''}
  <div class="sec"><h2>My 30 moons</h2>${b&&(lit||ramPages(p,i))?`<span class="small muted">${lit} shining${ramPages(p,i)?` · ${ramPages(p,i)} pages of Quran`:''}</span>`:''}</div>
  <div class="rgrid">${[...Array(i.len).keys()].map(k=>{const d=k+1,c=ramLog(p,ramDate(i,d)).d.filter(x=>deeds.some(q=>q.id===x)).length,fut=d>i.day;return `<button class="rgd ${d===i.day?'now':''} ${d===sel?'sel':''} ${fut?'fut':''}" data-dy="${d}" aria-label="Day ${d}${d===i.day?', today':''}${fut?', not here yet':c?', moon shining':''}"${d===sel?' aria-current="true"':''}>${dayMoon(c)}${d}</button>`}).join('')}</div>
  <p class="small muted" style="margin:10px 2px">${!i.on&&!i.done?'Each day has its own moon.':b&&i.on?'Every small deed counts. If a day stayed empty, start again today.':'Tap a day to see its moon.'}</p>
  ${RAM_DUAS.filter(d=>!i.done&&d.from<=Math.max(1,sel)).map(d=>`<details class="card rdu" style="margin-top:10px"${d.from>1?' open':''}><summary style="font-weight:800;padding:12px 0;cursor:pointer">${esc(d.when)}</summary><p class="ar" dir="rtl" lang="ar">${d.ar}</p><p><b>${esc(d.tr)}</b></p><p>${esc(d.en)}</p><p class="small muted">${esc(d.src)}</p></details>`).join('')}
  ${b?`<p class="rquote">${saw('The Prophet ﷺ said that the deeds Allah loves most are the ones done regularly, even if they are small.')} <span class="muted small">Bukhari 6464</span></p>`:''}
  <p style="margin-top:14px"><button class="btn" id="rprint">A page to print and color</button></p></div>`;
  scrollTo(0,y);bindCrumbs(app,CR);
  $$('[data-rd]',app).forEach(x=>x.onclick=()=>{const id=x.dataset.rd,R=p.ram;R.log=R.log||{};const r=R.log[date]=R.log[date]||{d:[]};const first=!r.d.length;r.d=r.d.includes(id)?r.d.filter(q=>q!==id):[...r.d,id];if(id==='quran'&&!r.d.includes('quran'))delete r.pg;delete r.ok;
   if(!r.d.length&&!r.pg&&!r.th)delete R.log[date];keep();draw('[data-rd="'+id+'"]');if(first&&r.d.length&&today){const h=$('.rhero',app);if(h)celebrate(h)}});
  $$('[data-pg]',app).forEach(x=>x.onclick=()=>{const r=p.ram.log[date];r.pg=Math.max(0,Math.min(99,(r.pg||0)+ +x.dataset.pg));keep();draw('[data-pg="'+x.dataset.pg+'"]')});
  $$('[data-rgo]',app).forEach(x=>x.onclick=()=>go(x.dataset.rgo));
  if($('#rth',app))$('#rth',app).onchange=e=>{const R=p.ram;R.log=R.log||{};const t=e.target.value.trim().slice(0,140);const r=R.log[date]=R.log[date]||{d:[]};if(t)r.th=t;else delete r.th;if(!r.d.length&&!r.th)delete R.log[date];keep();if(!pv)toast('Saved')};
  $$('[data-dy]',app).forEach(x=>x.onclick=()=>{const d=+x.dataset.dy;if(d>i.day){toast(i.on?`Day ${d} isn’t here yet.`:'Ramadan hasn’t started yet.');return}sel=d;draw();scrollTo({top:0,behavior:'smooth'})});
  $('#rprint',app).onclick=()=>go('ramprint',{pid:p.id});
  if(focus){const f=$(focus,app);if(f)f.focus({preventScroll:true})}};
 draw()};
// ---------- the page to print: one sheet, Letter or A4, little ink ----------
function ramSheet(p,name){const deeds=ramDeeds(p),b=ramBand(p),G='#2E3B2A',B='#8A6A24';const ln=(x1,x2,y)=>`<path d="M${x1} ${y}H${x2}" stroke="#777" stroke-width=".35" stroke-dasharray=".2 1.1" stroke-linecap="round"/>`;
 const T=(x,y,s,t,o='')=>`<text x="${x}" y="${y}" font-size="${s}" ${o}>${esc(t)}</text>`;
 let g='';for(let k=0;k<30;k++){const cx=22.500+(k%6)*29,cy=76.500+Math.floor(k/6)*27.200;g+=`<path d="${moonPath(cx,cy,8.200)}" fill="#fff" stroke="${G}" stroke-width=".55" stroke-linejoin="round"/>${[[0,-7.800,2.100],[-5.600,-9.600,1.600],[5.600,-9.600,1.600]].map(([x,y,r])=>`<path d="${starPath(cx+x,cy+y,r)}" fill="#fff" stroke="${B}" stroke-width=".35" stroke-linejoin="round"/>`).join('')}${T(cx,cy+13.600,4.600,String(k+1),`text-anchor="middle" font-weight="800" fill="${G}"`)}`}
 const row=deeds.length>6?7.800:9.600;const dd=deeds.map((d,k)=>{const x=12+(k%2)*88,y=204.500+Math.floor(k/2)*row;const ic=RAM_I[d.id].replace('<svg ',`<svg x="${x}" y="${y}" width="7" height="7" color="${B}" `);return ic+T(x+9.500,y+5,4,d.t,`fill="${G}" font-weight="600"`)}).join('');
 return `<svg viewBox="0 0 190 255" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ramadan page to print: 30 moons to color" font-family="'Nunito Sans',sans-serif"><rect width="190" height="255" fill="#fff"/><rect x="2" y="2" width="186" height="251" rx="7" fill="none" stroke="${G}" stroke-width=".8"/><rect x="4" y="4" width="182" height="247" rx="5.500" fill="none" stroke="${B}" stroke-width=".35"/>
 <path d="${moonPath(160,24,12)}" fill="#fff" stroke="${G}" stroke-width=".7" stroke-linejoin="round"/><path d="${starPath(160,13.500,3)}" fill="#fff" stroke="${B}" stroke-width=".45"/>
 ${T(12,26,15,'My Ramadan',`font-family="'Cormorant Garamond',Georgia,serif" font-weight="700" fill="${G}"`)}${T(12,39,4.600,'Name',`font-weight="800" fill="${G}"`)}${name?T(26,39,6,name,`font-weight="800" fill="${G}"`):''}${ln(26,118,40.500)}
 ${T(12,50,4.200,'Color the moon on a day when you do a good deed. Color a star for each one more.',`fill="${G}"`)}${T(12,55.800,3.500,'Did a day stay empty? That’s fine. Start again today.',`fill="#555"`)}
 ${g}<path d="M12 201.500H178" stroke="${B}" stroke-width=".35"/>${dd}
 ${b?T(12,241.500,4.200,'This Ramadan I’m thankful for',`font-weight="800" fill="${G}"`)+ln(74,178,242.500):T(12,241.500,4.200,'My favorite day was day',`font-weight="800" fill="${G}"`)+ln(64,90,242.500)+T(94,241.500,4.200,'because',`font-weight="800" fill="${G}"`)+ln(112,178,242.500)}${T(178,248,2.800,'AFIA Kids',`text-anchor="end" fill="#777"`)}</svg>`}
VIEWS.ramprint=(app,prm={})=>{const me=P();if(!me)return go('who',{},false,true);const p=SES.parent?(byId(prm.pid)||pickKid()):me;if(!p||p.role!=='child')return go(SES.parent?'hub':'play',{},false,true);let nm=true;
 const draw=()=>{app.innerHTML=`<div${EN_ONLY}><div class="tt-noprint"><h1>A page to print</h1><p class="muted">One sheet with 30 moons to color. It fits Letter and A4 paper.</p><div class="row" style="margin-bottom:12px;gap:12px"><button class="btn pri" id="rpb">Print</button><label class="chk"><input type="checkbox" id="rpn" ${nm?'checked':''}> Put ${esc(shortName(p))}’s name on it</label></div></div><div class="tt-print ram-sheet">${ramSheet(p,nm?shortName(p):'')}</div></div>`;
  $('#rpb').onclick=()=>{try{window.print()}catch(e){}};$('#rpn').onchange=e=>{nm=e.target.checked;draw()}};draw()};
// ---------- the parent's page ----------
VIEWS['p-ramadan']=app=>{if(!guard(app))return;
 const draw=()=>{const y=scrollY,kp=kidPicker(app,draw),k=kp.k;if(!k){app.innerHTML='<div class="empty">Add a child first.</div>';return}
  const nm=esc(shortName(k)),R=k.ram=k.ram||{},i=ramInfo(k),auto=ramAuto(dayKey(k)),b=ramBand(k),ids=(R.deeds||ramDefault(k)).filter(x=>RAM_DEEDS[x]),f=ramFast(k);
  const avail=Object.entries(RAM_DEEDS).filter(([id,d])=>k.age>=d.from&&(!d.q||k.quranOK));
  const past=i&&i.day>=1?[...Array(Math.min(i.day,i.len)).keys()].map(x=>x+1).reverse().map(d=>({d,date:ramDate(i,d),L:ramLog(k,ramDate(i,d))})).filter(x=>x.L.d.length||x.L.th):[];const un=past.filter(x=>!x.L.ok).length;
  const name=id=>id==='fast'?(f==='off'?'Fasting':RAM_FAST[f][1]):RAM_DEEDS[id]?RAM_DEEDS[id].n[b]:id;
  app.innerHTML=`<div class="pvbox"><h1>Ramadan page</h1><p class="muted">Thirty moons, one for each day. ${nm} ticks small good deeds, and each day’s moon lights up.</p>${kp.h}
  <div class="card"><div class="row" style="justify-content:flex-end;min-height:0"><span class="svd" aria-live="polite"></span></div><div class="tog" style="padding-top:0;border:0"><span><b>Show the Ramadan page to ${nm}</b><br><small class="muted">It appears at the top of ${nm}’s Play screen from 60 days before until a week after.${k.lang&&k.lang!=='en'?' It is in English only for now.':''}</small></span><input type="checkbox" id="ron" ${R.on?'checked':''}></div>
  <div class="row"><button class="btn" id="rpvw">See ${nm}’s page</button><button class="btn" id="rppr">Print a page to color</button></div></div>
  <h2 class="sub2">First day of Ramadan</h2><div class="card"><div class="two"><div><label for="rst">First day of fasting</label><input type="date" id="rst" value="${i?i.start:''}"></div><div><label for="rln">How many days?</label><select id="rln"><option value="30" ${!i||i.len===30?'selected':''}>30 days</option><option value="29" ${i&&i.len===29?'selected':''}>29 days</option></select></div></div>
  <p class="small muted" style="margin:10px 0 0">${auto?`The calendar expects ${esc(fDate(auto,{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}. `:''}The real first day depends on the moon, so please follow your masjid and change the date here if it differs. It is the same for all your children.</p></div>
  <h2 class="sub2">Good deeds on ${nm}’s page</h2><div class="card"><p class="small muted" style="margin:0 0 8px">Choose up to ${RAM_MAX-1}. Only these show to ${nm}.</p><div class="apl">${avail.map(([id,d])=>`<label><input type="checkbox" data-de="${id}" ${ids.includes(id)?'checked':''}>${esc(d.n[b])}</label>`).join('')}</div>${k.quranOK?'':`<p class="small muted" style="margin:8px 0 0">Quran is turned off for ${nm}, so it isn’t in the list.</p>`}</div>
  <h2 class="sub2">Fasting</h2><div class="card"><div class="seg">${Object.entries(RAM_FAST).map(([v,t])=>`<button data-fa="${v}" class="${f===v?'on':''}">${t[0]}</button>`).join('')}</div>
  <p class="small muted" style="margin:10px 0 0">${k.age<12?'Young children don’t have to fast, so this starts off. The Companions let their children practise and gave them toys until iftar (Bukhari 1960). Choose what suits your child, and ask a doctor first if your child has any health need.':'This adds one line that can be left empty. The app never asks why.'}</p></div>
  <h2 class="sub2">${nm}’s days</h2>${past.length?`${un?`<p><button class="btn pri" id="rok">I saw ${un===1?'this day':'these '+un+' days'}</button></p>`:''}<div class="rlist">${past.map(x=>`<div class="it">${dayMoon(x.L.d.length)}<div><b>Day ${x.d}${x.L.ok?' ✓ seen':''}</b>${x.L.d.map(id=>esc(name(id))).join(', ')}${x.L.pg?` (${x.L.pg} page${x.L.pg===1?'':'s'})`:''}${x.L.th?`<br>Thankful for: “${esc(x.L.th)}”`:''}</div></div>`).join('')}</div><p class="small muted" style="margin-top:8px">${nm} ticks these. They are ${nm}’s own word, and they never change stars, missions or reports.</p>`:`<p class="muted">Nothing ticked yet. ${nm}’s days show here once Ramadan starts.</p>`}</div>`;
  kp.bind();scrollTo(0,y);
  $('#ron').onchange=e=>{R.on=e.target.checked;if(R.on&&!R.deeds)R.deeds=ids.slice();saved(app)};
  $('#rpvw').onclick=()=>go('ramadan',{pid:k.id});$('#rppr').onclick=()=>go('ramprint',{pid:k.id});
  $('#rst').onchange=e=>{const v=e.target.value;if(!/^\d{4}-\d\d-\d\d$/.test(v)||Math.abs(fqDays(v,dayKey(k)))>400){toast('Choose a date within a year from now.');draw();return}S.ram={...(S.ram||{}),start:v};save();draw();saved(app)};
  $('#rln').onchange=e=>{S.ram={...(S.ram||{}),len:+e.target.value};if(!S.ram.start&&i)S.ram.start=i.start;save();draw();saved(app)};
  $$('[data-de]',app).forEach(c=>c.onchange=()=>{let a=ids.slice();if(c.checked){if(avail.filter(([id])=>a.includes(id)).length>=RAM_MAX-1){c.checked=false;toast(`${RAM_MAX-1} at most`);return}a.push(c.dataset.de)}else a=a.filter(x=>x!==c.dataset.de);if(!a.length){c.checked=true;toast('Keep at least one');return}R.deeds=Object.keys(RAM_DEEDS).filter(x=>a.includes(x));save();draw();saved(app)});
  $$('[data-fa]',app).forEach(x=>x.onclick=()=>{R.fast=x.dataset.fa;save();draw();saved(app)});
  if($('#rok'))$('#rok').onclick=()=>{past.forEach(x=>{if(k.ram.log[x.date])k.ram.log[x.date].ok=1});save();draw();toast(`${shortName(k)} will see that you looked`)}};
 draw()};
// ---------- ways in ----------
NAVN.ramadan={en:'Ramadan'};NAV_OF.ramadan='play';NAV_OF.ramprint=NAV_OF.ramadan;
hWrap('play',app=>{const p=kidNow(),i=ramShown(p);if(!i||$('#ramgo',app))return;const n=i.on?ramLog(p,i.today).d.length:i.done?4:0;
 const t=i.done?['Eid Mubarak!','See your moons']:i.on?[`Ramadan, day ${i.day}`,n?'Today’s moon is shining':'Light today’s moon']:['Ramadan is coming',i.to===1?'It starts tomorrow, in sha Allah':`About ${nDays(i.to)} to go`];
 const h=`<button class="rcard" id="ramgo"${EN_ONLY}>${dayMoon(n)}<span><b>${t[0]}</b><small>${t[1]}</small></span></button>`;const a=$('p.muted',app)||$('h1',app);a.insertAdjacentHTML('afterend',h);$('#ramgo',app).onclick=()=>go('ramadan')});
// the parent side: a row on the Hub around Ramadan, one on each child's page, and a card on the dashboard
hWrap('hub',app=>{if(!SES.parent||!kids().length||$('#hram',app))return;const k=pickKid(),i=ramInfo(k);if(!i||i.to>60||i.day>i.len+RAM_TAIL)return;const on=kids().filter(x=>x.ram&&x.ram.on);const h=$('.hero',app);if(!h)return;
 h.insertAdjacentHTML('afterend',`<div class="lrows" style="margin-top:12px">${lrow(MOON_I,'Ramadan page',on.length?'On for '+on.map(x=>esc(shortName(x))).join(', '):i.to>0?`Starts around ${esc(fDate(i.start))}. Choose who sees it.`:'Choose who sees it.','id="hram"')}</div>`);$('#hram',app).onclick=()=>go('p-ramadan')});
hWrap('pman',(app,{pid})=>{const k=byId(pid),a=$('[data-go="p-salah"]',app);if(!k||!a||$('#mram',app))return;a.insertAdjacentHTML('afterend',lrow(MOON_I,'Ramadan page',k.ram&&k.ram.on?'On':'Off','id="mram"'));$('#mram',app).onclick=()=>{SES.ui.pk=k.id;go('p-ramadan')}});
hWrap('parent',app=>{const a=$('[data-v="p-salah"]',app);if(!a||$('#dram',app))return;a.insertAdjacentHTML('afterend',`<button class="act" id="dram"><span class="mot">${MOON_I}</span><b>Ramadan page</b><small>Thirty moons and small good deeds for each child.</small></button>`);$('#dram',app).onclick=()=>go('p-ramadan')});
