// ================= PARENT VIEWS =================
css('pvcss',`.pvh{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.pvh h1{margin:0}
.lockb svg,.ico16{width:18px;height:18px}.pkw{flex-wrap:wrap;width:auto;overflow:visible;margin:8px 0 14px}.pkw button{position:relative}
.pdot{position:absolute;top:6px;right:6px;width:9px;height:9px;border-radius:50%;background:var(--bad)}
.needs{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.needs button{min-height:44px;padding:0 14px;border-radius:22px;border:1px solid var(--brass);background:var(--soft);font-weight:800;font-size:14px;color:var(--ink)}
.glance{display:grid;gap:8px;margin:8px 0 4px}.glance button{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;min-height:56px;padding:10px 14px;border-radius:16px;border:1px solid var(--line);background:var(--card);text-align:left;font-size:14px;font-weight:700;color:var(--mut)}.glance b{color:var(--ink);font-size:16px;min-width:7em}
.psec{margin:22px 0 8px;font-size:.8rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--mut)}
.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:12px}.pgrid .act{min-height:118px}
@media(min-width:1000px){.pgrid{grid-template-columns:repeat(3,1fr)}}
@media(max-width:599px){.pgrid{gap:8px}.pgrid .act{min-height:64px;flex-direction:row;align-items:center;padding:10px 14px;gap:12px}.pgrid .act small{display:none}.pgrid .act .mot{width:36px;height:36px;flex:none}.pgrid .act b{font-size:19px}.pgrid .act .meta{margin-left:auto}}
.backkid{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;background:var(--pri);color:var(--onpri);border-radius:18px;padding:10px 14px;margin:10px 0}.backkid .btn{background:var(--onpri);color:var(--pri);border:0}
.svd{font-size:13px;font-weight:800;color:var(--ok);opacity:0;transition:opacity .3s;min-width:5em}.svd.on{opacity:1}
.apg summary::-webkit-details-marker{display:none}.apg summary::marker{content:''}.chev{display:inline-block;width:18px;font-weight:900;color:var(--brass);transition:transform .15s}.apg[open] .chev{transform:rotate(90deg)}
.allb{margin:0 0 0 auto!important;display:flex;gap:6px;align-items:center;min-height:40px}.allb input{width:22px;height:22px;accent-color:var(--brass)}
.aprow{display:flex;align-items:center;gap:8px;min-height:44px}.aprow label{flex:1;display:flex;gap:10px;align-items:center;margin:0;font-weight:600}.aprow input{width:22px;height:22px;accent-color:var(--brass);flex:none}
.stb{width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--brass);display:grid;place-items:center;padding:8px;flex:none}.stb.on{background:var(--soft)}
.chosen{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.chosen .ch{display:flex;align-items:center;gap:4px;padding:4px 4px 4px 12px;border-radius:20px;background:var(--soft);font-weight:700;font-size:14px}.chosen .ch button{width:34px;height:34px;border-radius:50%;border:0;background:var(--card);font-weight:900}
.dayseg{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.dayseg button{min-height:40px;min-width:48px;padding:0 10px;border-radius:20px;border:1px solid var(--line);background:var(--card);font-weight:800;font-size:14px}.dayseg button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}.dayseg button.cust{border-color:var(--brass)}
.warn{background:var(--badbg);color:var(--bad);border-radius:12px;padding:8px 12px;font-weight:700;font-size:14px;margin:8px 0}
.kv4{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0}@media(min-width:600px){.kv4{grid-template-columns:repeat(4,minmax(0,1fr))}}.kv4 div{background:var(--soft);border-radius:14px;padding:10px 12px}.kv4 b{display:block;font-size:22px;font-family:"Cormorant Garamond",serif}.kv4 span{font-size:13px;color:var(--mut);font-weight:700}
.stepd{display:flex;align-items:center;gap:6px;flex-wrap:nowrap}.stepd .btn{min-width:44px;padding:0 12px}.stepd input{width:170px;flex:none}
.arow{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;width:100%;min-height:52px;padding:10px 14px;margin-bottom:8px;border-radius:16px;border:1px solid var(--line);background:var(--card);text-align:left;font-size:14px;font-weight:700;color:var(--mut)}.arow b{color:var(--ink);font-size:16px;min-width:7em}
.jump{position:sticky;top:64px;z-index:5;display:flex;gap:6px;overflow-x:auto;padding:6px 0;margin-bottom:10px;background:var(--bg)}.jump button{min-height:40px;padding:0 14px;border-radius:20px;border:1px solid var(--line);background:var(--card);font-weight:800;font-size:14px;white-space:nowrap}
.set2{display:grid;gap:14px}@media(min-width:1000px){.set2{grid-template-columns:1fr 1fr;align-items:start}.set2 .full{grid-column:1/-1}}
.vlab{min-width:110px;text-align:left;unicode-bidi:isolate}.pvbox{padding-bottom:110px}
.status{background:var(--soft);border-radius:16px;padding:14px;margin-bottom:12px}.status .big{font-size:22px;font-weight:800;color:var(--ink)}
.ghist{display:grid;gap:6px}.ghist div{display:flex;justify-content:space-between;gap:10px;padding:8px 12px;border-radius:12px;background:var(--soft);font-size:14px}`);
function guard(app){if(!SES.parent){go('pin',{to:CUR.v},false);return false}
 if(stPending().length){go('screentime',{to:CUR.v,tp:CUR.params},false);return false}// recommended screen time: read and acknowledged first (screentime.js)
 return true}
const kids=()=>S.profiles.filter(p=>p.role==='child');
const shortName=p=>String(p.name).replace(/\s*\(sample\)\s*$/,'');
// children first, the parent last; remembers the last child chosen
function kidPicker(app,cb,includeParent,dot){const ks=kids();const list=includeParent?[...ks,...S.profiles.filter(p=>p.role!=='child')]:ks;SES.ui.pk=list.some(k=>k.id===SES.ui.pk)?SES.ui.pk:(list[0]||{}).id;
 const h=list.length?`<div class="seg pkw" role="tablist">${list.map(k=>`<button data-pk="${k.id}" role="tab" aria-selected="${k.id===SES.ui.pk}" class="${k.id===SES.ui.pk?'on':''}">${esc(k.role==='parent'?'Me ('+shortName(k)+')':shortName(k))}${dot&&dot(k)?'<i class="pdot" aria-label="needs you"></i>':''}</button>`).join('')}</div>`:'';
 return{h,bind(){$$('[data-pk]',app).forEach(b=>b.onclick=()=>{if(b.dataset.pk===SES.ui.pk)return;SES.ui.pk=b.dataset.pk;cb()})},k:byId(SES.ui.pk)}}
const LOCK_I='<svg class="ico16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
// friendly dates and time zones
const fDate=(key,o={weekday:'short',day:'numeric',month:'short'})=>{try{const[y,m,d]=key.split('-').map(Number);return new Intl.DateTimeFormat(undefined,o).format(new Date(y,m-1,d))}catch(e){return key}};
const tzName=z=>String(z||'').split('/').pop().replace(/_/g,' ')+' time';
const todayKey=()=>dayKey(kids()[0]||S.profiles[0]);
const daysAgo=ts=>Math.floor((Date.now()-ts)/864e5);
function dowOf(p,d=new Date()){try{return['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(new Intl.DateTimeFormat('en-US',{timeZone:p.tz,weekday:'short'}).format(d))}catch(e){return d.getDay()}}
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
// shared helpers other owners may use (see report)
function limitsFor(p,d=new Date()){const base={hoursOn:p.hoursOn,from:p.from,to:p.to,cap:p.cap};const s=p.sched;if(!s||!s.split||!s.we)return base;return(s.days||[0,6]).includes(dowOf(p,d))?{...base,...s.we}:base}
// the plan for today: a weekday plan if the parent made one, else the every-day plan
function missionPlan(p,d=new Date()){const m=p.mission||{};const x=m.days&&m.days[dowOf(p,d)];return x||m.acts||[]}
const todayMission=p=>p.mission&&p.mission.on&&p.role!=='parent'?missionPlan(p).filter(id=>(typeof PSEUDO!=='undefined'&&PSEUDO[id])?(id!=='quran'||p.quranOK):ACT[id]&&allowed(p,id)):[];
const goalNeed=(p,g)=>g.need||needStars(p,g.cents);
const pauseOn=()=>!!(S&&S.pauseAll&&S.pauseAll.on);
const PAUSE_MSG={en:'Time for a break. A parent has paused play for now.',uz:'Tanaffus vaqti. Ota-onang oʻyinni hozircha toʻxtatdi.',ru:'Время для перерыва. Родитель пока приостановил игру.',ar:'وقت الاستراحة. أوقف أحد الوالدين اللعب الآن.'};
const GOAL_REASONS={expensive:{en:'Too expensive for now',uz:'Hozircha juda qimmat',ru:'Пока слишком дорого',ar:'غالٍ جدًا الآن'},together:{en:'Let’s choose one together',uz:'Keling, birga tanlaymiz',ru:'Давай выберем вместе',ar:'لنختر معًا'},suitable:{en:'Not suitable — let’s find another one',uz:'Mos emas — boshqasini topamiz',ru:'Не подходит — найдём другую',ar:'غير مناسب — لنبحث عن غيره'},later:{en:'Ask me again later',uz:'Keyinroq yana soʻra',ru:'Спроси меня позже',ar:'اسألني مرة أخرى لاحقًا'}};
function lockNow(){if(typeof lockParent==='function')return lockParent();SES.parent=false;go('who',{},false,true)}
// "Saved ✓" after every autosave
function saved(root=document){save();const s=$('.svd',root);if(s){s.textContent='Saved ✓';s.classList.add('on');clearTimeout(s._t);s._t=setTimeout(()=>s.classList.remove('on'),1600)}}
// a small dialog: title, body html, buttons [[label,fn,primary]]
function pvSheet(title,body,btns){const d=document.createElement('div');d.className='sheet';
 d.innerHTML=`<div class="sheetbox" role="dialog" aria-modal="true" aria-label="${esc(title)}"><h3>${esc(title)}</h3><div>${body}</div><div class="row" style="margin-top:14px">${btns.map(([l,,pri],i)=>`<button type="button" class="btn ${pri?'pri':''}" data-sb="${i}">${esc(l)}</button>`).join('')}<button type="button" class="btn" data-sx>Cancel</button></div></div>`;
 const close=()=>{d.remove();removeEventListener('keydown',esck)};const esck=e=>{if(e.key==='Escape')close()};addEventListener('keydown',esck);
 d.onclick=e=>{if(e.target===d)close()};$('[data-sx]',d).onclick=close;$$('[data-sb]',d).forEach(b=>b.onclick=()=>{const r=btns[+b.dataset.sb][1](d);if(r!==false)close()});
 document.body.appendChild(d);const f=$('input,select,textarea',d)||$('[data-sb]',d);f&&f.focus();return d}
const pvConfirm=(title,body,ok,fn)=>pvSheet(title,`<p class="muted" style="margin:0">${body}</p>`,[[ok,fn,true]]);
// star an activity for one profile. Above-age stars ask first; the approval a star adds is removed with the star.
function setStar(p,id,on,after){const a=ACT[id];p.starred=p.starred||[];p.starAp=p.starAp||[];
 const doIt=()=>{if(on){if(!p.starred.includes(id))p.starred.push(id);if(p.role==='child'&&p.apInit&&!p.ap[id]){p.ap[id]=true;if(!p.starAp.includes(id))p.starAp.push(id)}}
  else{p.starred=p.starred.filter(x=>x!==id);if(p.starAp.includes(id)){p.ap[id]=false;p.starAp=p.starAp.filter(x=>x!==id)}}save();after&&after()};
 if(on&&p.role==='child'&&a&&!fitsAge(p,a))pvConfirm(`Star “${a.title}” for ${shortName(p)}?`,`It’s made for ${ageLabel(a).toLowerCase()} and ${esc(shortName(p))} is ${p.age}. A star lets ${esc(shortName(p))} open it anyway. Removing the star takes that permission away again.`,'Star it',doIt);else doIt()}
// approvals start from "fits the age"; Quran follows the Quran switch
function initAp(k){Object.keys(ACT).forEach(id=>k.ap[id]=ACT[id].subj==='Quran'?!!k.quranOK:fitsAge(k,ACT[id]));k.apInit=true}
const ALL_STORIES=()=>[...STORIES,...PROPHETS].map(x=>x.id);
// new stories and Quran items stay off until a parent turns them on (opt-in)
function pvMigrate(){if(!S||!S.profiles)return;let ch=false;const all=Object.keys(ACT),st=ALL_STORIES();
 kids().forEach(k=>{if(!k.apKnown){k.apKnown=all.slice();ch=true}if(!k.stKnown){k.stKnown=st.slice();ch=true}k.storyOff=k.storyOff||[];
  st.forEach(id=>{if(!k.stKnown.includes(id)&&!k.storyOff.includes(id)&&!(k.stOn||[]).includes(id)){k.storyOff.push(id);ch=true}});
  all.forEach(id=>{if(!k.apKnown.includes(id)&&k.apInit&&ACT[id].subj==='Quran'&&k.ap[id]===undefined){k.ap[id]=false;ch=true}})});
 if(ch)save()}
async function pvFile(name,text,type='text/plain'){try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);return 'saved'}catch(e){return 'fail'}}
async function saveBackupFile(){const ok=await shareBackup();toast(ok?'Backup saved — check your Files or Downloads':'Saving files isn’t available here — use Copy backup code');return ok}

// ---------- Parent home ----------
VIEWS.parent=app=>{if(!guard(app))return;pvMigrate();
const PICO={'p-profiles':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="4"/><circle cx="22" cy="13" r="3"/><path d="M4 26c0-4 3-7 7-7s7 3 7 7M18 26c0-3 2-5.5 5-5.5s5 2.5 5 5.5"/></svg>','p-limits':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="17" r="10"/><path d="M16 11v6l4 2M13 4h6"/></svg>','p-mission':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8l2 2 4-4M6 17l2 2 4-4M6 26l2 2 4-4M16 8h10M16 17h10M16 26h10"/></svg>','p-salah':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4v3M8 27V15a8 8 0 0 1 16 0v12M5 27h22M13 27v-6a3 3 0 0 1 6 0v6"/></svg>','p-goals':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h22v5H5zM7 17h18v10H7zM16 12v15M16 12c-2-5-7-6-7-3s4 3 7 3c3 0 7 0 7-3s-5-2-7 3"/></svg>','p-reports':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 27h22M8 27V17M14 27V10M20 27v-6M26 27V6"/></svg>','p-settings':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="4"/><path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.8 2.8M22.4 22.4l2.8 2.8M6.8 25.2l2.8-2.8M22.4 9.6l2.8-2.8"/></svg>','p-quran':MOT.Quran};
 const ks=kids();const fl=(S.flags||[]).filter(f=>f.status==='open').length;
 const pend=ks.filter(k=>k.goal&&k.goal.status==='pending').length;
 const needs=[];
 ks.forEach(k=>{const g=k.goal;if(g&&g.status==='pending')needs.push([`${shortName(k)}: toy goal to approve`,'p-goals',k.id]);else if(g&&g.status==='approved'&&k.stars>=goalNeed(k,g))needs.push([`${shortName(k)} reached a toy goal`,'p-goals',k.id])});
 if(fl)needs.push([`${fl} reported question${fl>1?'s':''} open`,'p-flags']);
 ks.forEach(k=>{const L=limitsFor(k),r=rec(k);if(r.ended||(L.cap>0&&!r.noCap&&usedSec(k)>=(L.cap+(r.extra||0))*60))needs.push([`${shortName(k)} hit today’s limit`,'p-limits',k.id])});
 ks.forEach(k=>{if(!k.mission.on||!todayMission(k).length)needs.push([`${shortName(k)} has no mission today`,'p-mission',k.id])});
 if(ks.length&&(!S.lastBackup||daysAgo(S.lastBackup)>14))needs.push([S.lastBackup?`Last backup ${daysAgo(S.lastBackup)} days ago`:'No backup yet','p-settings']);
 const glance=k=>{const r=rec(k),L=limitsFor(k),m=todayMission(k),done=m.filter(x=>r.mission.includes(x)).length;
  return `<button data-gl="${k.id}"><b>${esc(shortName(k))}</b><span>${mins(r.sec)}${L.cap&&!r.noCap?'/'+(L.cap+(r.extra||0)):''} min</span>${k.mission.on&&m.length?`<span>Mission ${done}/${m.length}</span>`:''}<span>${r.stars} stars today</span>${k.quranOK?`<span>Quran ${mins(r.qsec)} min</span>`:''}</button>`};
 const SECS=[['Every day',[['p-mission','Today’s Mission','Up to five activities a day for each child.'],['p-goals','Toy goals','Approve toys, set the star rate, mark toys given.',pend?`${pend} waiting`:''],['p-reports','Reports','Daily and weekly progress, reported questions.',fl?`${fl} open`:'']]],
  ['Family & faith',[['p-profiles','Children & approvals','What each child can open, and their profiles.'],['p-quran','Family Quran','Surahs, reviews and Quran approval.'],['p-salah','Salah reminders','Prayer-time reminders for each child.']]],
  ['Setup',[['p-limits','Screen time','Daily minutes, play hours and weekends.'],['p-settings','Settings','Backup, voices, PIN, time zones.']]]];
 const b=SES.prevPid&&byId(SES.prevPid);
 app.innerHTML=`<div class="pvbox"><div class="pvh"><h1>Parent Tools</h1><button class="btn lockb" id="lock">${LOCK_I}Lock</button></div>
 ${b?`<div class="backkid"><span>Unlocked from ${esc(shortName(b))}’s session.</span><button class="btn sm" id="bkk">Back to ${esc(shortName(b))}</button></div>`:''}
 ${!ks.length?`<div class="card" style="margin-top:14px;text-align:center"><h2>Add your first child</h2><p class="muted">Then choose what they can open, their play time and today’s mission.</p><button class="btn pri" id="add1">+ Add a child</button></div>`:`
 ${needs.length?`<div class="psec">Needs you</div><div class="needs">${needs.map(([t,v,id],i)=>`<button data-nd="${i}">${esc(t)}</button>`).join('')}</div>`:''}
 <div class="psec">Today at a glance</div><div class="glance">${ks.map(glance).join('')}</div>
 <div class="tog card" style="margin-top:12px;padding:12px 16px"><span><b>Pause play for all children</b><br><small class="muted">${pauseOn()?'Paused — children see “Time for a break” until you turn this off.':'For salah, dinner or bedtime. Stays on until you turn it off.'}</small></span><input type="checkbox" id="pall" aria-label="Pause play for all children" ${pauseOn()?'checked':''}></div>`}
 ${SECS.map(([h,cs])=>`<div class="psec">${h}</div><div class="pgrid">${cs.map(([v,t,d,bd])=>`<button class="act" data-v="${v}"><span class="mot">${PICO[v]||''}</span><b>${t}</b><small>${d}</small>${bd?`<span class="meta"><span class="tag lv">${bd}</span></span>`:''}</button>`).join('')}</div>`).join('')}
 <p style="margin-top:20px"><button class="btn sm" id="fbk">Send feedback</button></p></div>`;
 $$('[data-v]',app).forEach(x=>x.onclick=()=>go(x.dataset.v));
 $$('[data-nd]',app).forEach(x=>x.onclick=()=>{const[,v,id]=needs[+x.dataset.nd];if(id)SES.ui.pk=id;go(v)});
 $$('[data-gl]',app).forEach(x=>x.onclick=()=>go('p-reports',{pid:x.dataset.gl}));
 $('#lock').onclick=lockNow;$('#fbk').onclick=()=>go('feedback');if($('#bkk'))$('#bkk').onclick=lockNow;if($('#add1'))$('#add1').onclick=()=>go('p-profiles',{add:1});
 if($('#pall'))$('#pall').onchange=e=>{S.pauseAll={on:e.target.checked,at:Date.now()};save();toast(e.target.checked?'Play paused for all children':'Play is back on');VIEWS.parent(app)};
};
// ---------- Children & approvals ----------
function addChildSheet(after){const d=pvSheet('Add a child',`<label for="acn">Name</label><input type="text" id="acn" maxlength="30" autocomplete="off"><label for="aca">Age (2–18)</label><input type="number" id="aca" min="2" max="18" inputmode="numeric">
 <label class="chk" style="margin-top:10px"><input type="checkbox" id="acq"> Show Quran practice and Quran Questions</label><p class="small muted" id="acqn" style="margin:2px 0 0">Your choice. We leave it off for children under 5.</p><div class="fb bad" id="acm"></div>`,
 [['Add',dd=>{const n=$('#acn',dd).value.trim(),a=+$('#aca',dd).value;if(!n){$('#acm',dd).textContent='Please enter a name.';return false}if(!(a>=2&&a<=18&&Number.isInteger(a))){$('#acm',dd).textContent='Age must be a whole number from 2 to 18.';return false}
  const c=mkProfile(n,a,suggestGrade(a),'en','child');c.quranOK=$('#acq',dd).checked;initAp(c);c.apKnown=Object.keys(ACT);c.stKnown=ALL_STORIES();if(a<6)c.cap=60;S.profiles.push(c);SES.ui.pk=c.id;save();toast(`${n} added`);after&&after();if(CUR.v!=='screentime')guard()},true]]);
 $('#aca',d).oninput=()=>{const a=+$('#aca',d).value;$('#acq',d).checked=a>=5}}
VIEWS['p-profiles']=(app,prm={})=>{if(!guard(app))return;pvMigrate();
 const ui=SES.ui.ap=SES.ui.ap||{tab:'ap',f:'fit',open:{}};
 const draw=()=>{const y=scrollY;const kp=kidPicker(app,draw,true);const k=kp.k;const child=k.role==='child';if(!child)ui.tab='pf';else if(ui.tabFor!==k.id){ui.tabFor=k.id}
  if(child&&!k.apInit)initAp(k);k.starred=k.starred||[];k.storyOff=k.storyOff||[];k.hideSports=k.hideSports||[];const nm=esc(shortName(k));
  const others=kids().filter(x=>x!==k);
  const tabs=child?`<div class="row" style="justify-content:space-between"><div class="seg"><button data-tb="ap" class="${ui.tab==='ap'?'on':''}">What ${nm} can open</button><button data-tb="pf" class="${ui.tab==='pf'?'on':''}">Profile</button></div><span class="svd" aria-live="polite"></span></div>`:'<span class="svd" aria-live="polite"></span>';
  let body='';
  if(ui.tab==='pf'||!child){const lo=child?2:18,hi=child?18:120;
   body=`<div class="card"><div class="two"><div><label for="nm">Name</label><input id="nm" type="text" value="${esc(k.name)}" maxlength="30"></div><div><label for="ag">Age</label><input id="ag" type="number" inputmode="numeric" min="${lo}" max="${hi}" value="${k.age}"></div>
   <div><label for="gr">Grade <small class="muted" id="sug"></small></label><select id="gr">${[...Array(14).keys()].map(g=>`<option value="${g}" ${g===k.grade?'selected':''}>${gradeName(g,k.age)}</option>`).join('')}</select></div>
   <div><label for="lg">Language</label><select id="lg">${Object.entries(LANGS).map(([c,n])=>`<option value="${c}" ${c===k.lang?'selected':''} ${c==='ar'?'lang="ar"':''}>${n}</option>`).join('')}</select></div>
   <div><label for="uzs">Uzbek letters</label><select id="uzs"><option value="2027" ${k.uzOld?'':'selected'}>New alphabet 2027 (Ö Ğ Ş Ç)</option><option value="1995" ${k.uzOld?'selected':''}>Old spelling 1995 (Oʻ Gʻ Sh Ch)</option></select></div>
   <div><label for="slv">Story reading level</label><select id="slv"><option value="">Match grade</option>${Object.entries(SLV).map(([c,v])=>`<option value="${c}" ${k.storyLevel===c?'selected':''}>${v.n} (${v.a})</option>`).join('')}</select></div>
   ${child?`<div style="grid-column:1/-1"><label>Colors for ${nm}’s screens</label><div class="row" id="thm">${Object.entries(KID_THEMES).map(([c,[n,a2,b2]])=>`<label class="sw"><input type="radio" name="thm" value="${c}" ${(k.theme||'afia')===c?'checked':''}><span style="background:linear-gradient(135deg,${b2} 50%,${a2} 50%)"></span>${n}</label>`).join('')}</div><p class="small muted" style="margin:4px 0 0">Only changes what ${nm} sees. Parent pages keep the Afia colors.</p></div>`:''}</div>
   ${child?`<div class="tog"><span><b>Ibrahim’s Journey: hearts refill instantly</b><br><small class="muted">Off: lost hearts come back slowly over time. On: ${nm} always starts with full hearts.</small></span><input type="checkbox" id="uin" ${k.umar&&k.umar.instant?'checked':''}></div>`:''}
   <div class="fb bad" id="pfm"></div><p class="small muted" style="margin:0">Changes save as you go.</p>
   ${child?'<div class="row" style="margin-top:12px"><button type="button" class="btn" id="del">Remove '+nm+'…</button></div>':'<p class="muted small" style="margin-top:12px">The parent profile can open every activity.</p>'}</div>`}
  else{const fit=a=>fitsAge(k,a);const inF=a=>ui.f==='all'||(ui.f==='fit'?fit(a):!fit(a));
   const acts=Object.entries(ACT).filter(([,a])=>!a.hidden&&a.subj!=='Quran');const nFit=acts.filter(([,a])=>fit(a)).length;
   const groups=SUBJ_ORDER.map(s=>[s,acts.filter(([,a])=>a.subj===s&&inF(a))]).filter(([,x])=>x.length);
   const newA=Object.keys(ACT).filter(id=>!ACT[id].hidden&&!(k.apKnown||[]).includes(id)),newS=ALL_STORIES().filter(id=>!(k.stKnown||[]).includes(id));
   const stName=id=>([...STORIES,...PROPHETS].find(x=>x.id===id)||{}).name||id;
   const row=([id,a])=>{const st=k.starred.includes(id);return `<div class="aprow"><label><input type="checkbox" data-a="${id}" ${k.ap[id]?'checked':''}><span>${esc(a.title)} <span class="tag">${ageLabel(a)}</span>${st?' <span class="tag lv">★ starred</span>':''}</span></label><button type="button" class="stb ${st?'on':''}" data-stz="${id}" aria-label="${st?'Remove star':'Star'} ${esc(a.title)}">${st?STAR_F:STAR_O}</button></div>`};
   const grp=(key,title,inner)=>`<details class="apg" data-g="${key}" ${ui.open[key]?'open':''}><summary><span class="chev" aria-hidden="true">›</span><b>${title}</b><span class="small muted" data-cnt="${key}"></span><label class="small allb" onclick="event.stopPropagation()"><input type="checkbox" data-all="${key}" aria-label="All in ${esc(title)}"> All</label></summary><div class="apl">${inner}</div></details>`;
   const chk=(attr,id,on,label)=>`<label><input type="checkbox" ${attr}="${id}" ${on?'checked':''}><span>${label}</span></label>`;
   const sp=typeof SPORTS!=='undefined'?SPORTS:[];
   body=`${others.length?`<div class="row" style="margin-bottom:10px"><label for="cpf" class="small" style="margin:0">Copy choices from</label><select id="cpf" style="max-width:200px">${others.map(o=>`<option value="${o.id}">${esc(shortName(o))}</option>`).join('')}</select><button type="button" class="btn sm" id="cpb">Copy</button></div>`:''}
   <div class="card" style="padding:4px 16px;margin-bottom:10px"><div class="tog" style="border:0"><span><b>Quran tab & Quran Questions</b><br><small class="muted">${k.age<5?'Off by default under 5 — your choice. ':''}Surahs are chosen in Family Quran.</small></span><input type="checkbox" id="qok" aria-label="Quran for ${nm}" ${k.quranOK?'checked':''}></div>${k.age<5?`<div class="tog"><span><b>Quran reader for under-5s</b><br><small class="muted">Off by default. Turn on to let ${nm} open the Mushaf reader.</small></span><input type="checkbox" id="rok" aria-label="Quran reader for ${nm}" ${k.readerOK===true?'checked':''}></div>`:''}<div class="tog"><span><b>How a surah shows</b><br><small class="muted">The whole list, or one ayah at a time. ${nm} can also switch it on the surah page.</small></span><select id="rvwk" aria-label="How a surah shows for ${nm}" style="max-width:130px">${[['list','List'],['one','One by one']].map(([v,l])=>`<option value="${v}" ${((k.rd||{}).vw||'list')===v?'selected':''}>${l}</option>`).join('')}</select></div><div class="tog"><span><b>Hijri date adjustment</b><br><small class="muted">Match your local moon sighting (Islamic Months).</small></span><select id="hadj" style="max-width:110px">${[-2,-1,0,1,2].map(v=>`<option value="${v}" ${(+k.hijriAdj||0)===v?'selected':''}>${v>0?'+':''}${v} day${Math.abs(v)===1?'':'s'}</option>`).join('')}</select></div></div>
   ${newA.length||newS.length?`<div class="note" style="margin-bottom:10px"><b>New since your last visit</b><p class="small" style="margin:4px 0 8px">New stories and Quran items stay off until you turn them on.</p><div class="apl">${newA.map(id=>chk('data-a',id,k.ap[id],esc(ACT[id].title))).join('')}${newS.map(id=>chk('data-st',id,!k.storyOff.includes(id),esc(stName(id))+' <span class="tag">story</span>')).join('')}</div><button type="button" class="btn sm" id="seen" style="margin-top:8px">Done reviewing</button></div>`:''}
   <div class="row" style="margin-bottom:10px"><button type="button" class="btn sm" data-b="age">Turn on everything for age ${k.age}</button><button type="button" class="btn sm" data-b="clear">Turn everything off</button>${ui.undo&&ui.undo.pid===k.id?'<button type="button" class="btn sm pri" id="undo">Undo</button>':''}</div>
   <div class="row" style="margin-bottom:8px;justify-content:space-between"><div class="seg"><button data-f="fit" class="${ui.f==='fit'?'on':''}">Fits ${nm}’s age (${nFit})</button><button data-f="other" class="${ui.f==='other'?'on':''}">Other ages (${acts.length-nFit})</button><button data-f="all" class="${ui.f==='all'?'on':''}">All</button></div><button type="button" class="btn sm" id="xall">${groups.length&&groups.every(([g])=>ui.open[g])?'Collapse all':'Expand all'}</button></div>
   <p class="small muted" style="margin:0 0 8px">Children see activities that are on <b>and</b> fit their age, plus anything you star. ${ui.f==='other'?'These don’t fit '+nm+'’s age, so they stay hidden unless you star them.':''}</p>
   <div id="apl">${groups.map(([s,xs])=>grp(s,CAT_INFO[s]?CAT_INFO[s][0]:s,xs.map(row).join(''))).join('')||'<p class="muted small">Nothing in this filter.</p>'}</div>
   <div class="psec">Reading</div>
   ${grp('st-gm','Great Muslims',STORIES.map(x=>chk('data-st',x.id,!k.storyOff.includes(x.id),esc(x.name))).join(''))}
   ${grp('st-pr','Prophets',PROPHETS.map(x=>chk('data-st',x.id,!k.storyOff.includes(x.id),esc(x.name))).join(''))}
   ${sp.length?grp('st-sp','Sports & Health',sp.map(x=>chk('data-sp',x.id,!k.hideSports.includes(x.id),esc(x.n))).join('')+'<p class="small muted" style="grid-column:1/-1;margin:6px 0 0">Check the pages for swimming and martial arts first: talk with your child about modest swimwear and about bowing in a dojo (a greeting, not worship).</p>'):''}`}
  app.innerHTML=`<div class="pvbox"><h1>Children & approvals</h1>${kp.h}${tabs}${body}<button class="btn" id="add" style="margin-top:14px">+ Add a child</button><div id="rmu"></div></div>`;
  scrollTo(0,y);kp.bind();
  $$('[data-tb]',app).forEach(b=>b.onclick=()=>{ui.tab=b.dataset.tb;draw()});
  $('#add').onclick=()=>addChildSheet(()=>{ui.tab='ap';draw()});
  if(ui.rm&&Date.now()-ui.rm.at<8000){$('#rmu').innerHTML=`<div class="backkid"><span>Removed ${esc(shortName(ui.rm.p))}.</span><button class="btn sm" id="rmun">Undo</button></div>`;$('#rmun').onclick=()=>{S.profiles.splice(ui.rm.i,0,ui.rm.p);SES.ui.pk=ui.rm.p.id;ui.rm=null;save();draw()};setTimeout(()=>{if($('#rmun'))$('#rmu').innerHTML=''},8000-(Date.now()-ui.rm.at))}
  if(ui.tab==='pf'||!child){
   const upd=()=>{const sg=suggestGrade(+$('#ag').value||0);$('#sug').textContent=`(suggested: ${gradeName(sg,+$('#ag').value||null)})`};upd();const m=$('#pfm');
   $('#nm').onchange=e=>{const v=e.target.value.trim();if(!v){m.textContent='The name can’t be blank.';e.target.value=k.name;return}m.textContent='';k.name=v;saved(app);$$(`[data-pk="${k.id}"]`,app).forEach(b=>b.firstChild.textContent=child?v:'Me ('+v+')')};
   $('#ag').oninput=upd;$('#ag').onchange=e=>{const v=+e.target.value,lo=+e.target.min,hi=+e.target.max;if(!(Number.isInteger(v)&&v>=lo&&v<=hi)){m.textContent=`Age must be a whole number from ${lo} to ${hi}.`;return}m.textContent='';k.age=v;saved(app)};
   $('#gr').onchange=e=>{k.grade=+e.target.value;saved(app)};$('#lg').onchange=e=>{k.lang=e.target.value;saved(app)};if($('#uzs'))$('#uzs').onchange=e=>{k.uzOld=e.target.value==='1995';saved(app)};$('#slv').onchange=e=>{k.storyLevel=e.target.value||null;saved(app)};
   $$('input[name=thm]',app).forEach(r=>r.onchange=()=>{k.theme=r.value;saved(app)});
   if($('#uin'))$('#uin').onchange=e=>{k.umar=k.umar||{best:{},unlocked:1};k.umar.instant=e.target.checked;saved(app)};
   if($('#del'))$('#del').onclick=()=>pvSheet(`Remove ${shortName(k)}?`,`<p class="muted" style="margin:0">This deletes ${nm}’s stars, approvals, toy goal and Quran tracking. Make a backup first if you might want them later.</p>`,[['Save a backup first',()=>{saveBackupFile();return false}],['Remove',()=>{const i=S.profiles.indexOf(k);S.profiles.splice(i,1);ui.rm={p:k,i,at:Date.now()};SES.ui.pk=null;save();draw()},true]]);
   return}
  // approvals: every switch saves at once
  const gIds=key=>key==='st-gm'?STORIES.map(x=>['st',x.id]):key==='st-pr'?PROPHETS.map(x=>['st',x.id]):key==='st-sp'?(typeof SPORTS!=='undefined'?SPORTS:[]).map(x=>['sp',x.id]):$$(`[data-g="${key}"] [data-a]`,app).map(c=>['a',c.dataset.a]);
  const isOn=([t,id])=>t==='a'?!!k.ap[id]:t==='st'?!k.storyOff.includes(id):!k.hideSports.includes(id);
  const setOn=([t,id],on)=>{if(t==='a'){k.ap[id]=on;if(!on&&(k.starAp||[]).includes(id))k.starAp=k.starAp.filter(x=>x!==id)}else{const L=t==='st'?'storyOff':'hideSports';k[L]=k[L].filter(x=>x!==id);if(!on)k[L].push(id);if(t==='st'&&on){k.stOn=k.stOn||[];if(!k.stOn.includes(id))k.stOn.push(id)}}};
  const cnt=()=>$$('[data-g]',app).forEach(g=>{const key=g.dataset.g,ids=gIds(key),n=ids.filter(isOn).length;$(`[data-cnt="${key}"]`,app).textContent=` · ${n} of ${ids.length} on`;const al=$(`[data-all="${key}"]`,app);al.checked=n===ids.length&&n>0;al.indeterminate=n>0&&n<ids.length});
  const sync=()=>{$$('[data-a]',app).forEach(c=>c.checked=!!k.ap[c.dataset.a]);$$('[data-st]',app).forEach(c=>c.checked=!k.storyOff.includes(c.dataset.st));$$('[data-sp]',app).forEach(c=>c.checked=!k.hideSports.includes(c.dataset.sp));cnt()};
  $$('[data-a]',app).forEach(c=>c.onchange=()=>{setOn(['a',c.dataset.a],c.checked);sync();saved(app)});
  $$('[data-st]',app).forEach(c=>c.onchange=()=>{setOn(['st',c.dataset.st],c.checked);sync();saved(app)});
  $$('[data-sp]',app).forEach(c=>c.onchange=()=>{setOn(['sp',c.dataset.sp],c.checked);sync();saved(app)});
  $$('[data-all]',app).forEach(c=>c.onchange=()=>{gIds(c.dataset.all).forEach(x=>setOn(x,c.checked));sync();saved(app)});
  $$('[data-g]',app).forEach(g=>g.ontoggle=()=>{ui.open[g.dataset.g]=g.open});cnt();
  $('#xall').onclick=()=>{const gs=$$('#apl [data-g]',app),open=!gs.every(g=>g.open);gs.forEach(g=>{ui.open[g.dataset.g]=open});draw()};
  $$('[data-f]',app).forEach(b=>b.onclick=()=>{ui.f=b.dataset.f;draw()});
  $('#qok').onchange=e=>{k.quranOK=e.target.checked;Object.keys(ACT).forEach(id=>{if(ACT[id].subj==='Quran')k.ap[id]=k.quranOK});saved(app)};
  if($('#rok'))$('#rok').onchange=e=>{k.readerOK=e.target.checked;saved(app)};if($('#rvwk'))$('#rvwk').onchange=e=>{(k.rd=k.rd||{}).vw=e.target.value;saved(app)};if($('#hadj'))$('#hadj').onchange=e=>{k.hijriAdj=+e.target.value;saved(app)};
  $$('[data-stz]',app).forEach(b=>b.onclick=()=>setStar(k,b.dataset.stz,!k.starred.includes(b.dataset.stz),draw));
  $$('[data-b]',app).forEach(b=>b.onclick=()=>{ui.undo={pid:k.id,ap:{...k.ap},so:[...k.storyOff],hs:[...k.hideSports]};const m=b.dataset.b;
   Object.keys(ACT).forEach(id=>{const a=ACT[id];if(a.subj==='Quran')return;k.ap[id]=m==='age'?fitsAge(k,a):false});if(m==='clear'){k.storyOff=ALL_STORIES();k.hideSports=(typeof SPORTS!=='undefined'?SPORTS:[]).map(x=>x.id)}
   save();toast(m==='age'?`Turned on everything for age ${k.age}`:'Everything turned off');draw()});
  if($('#undo'))$('#undo').onclick=()=>{const u=ui.undo;k.ap=u.ap;k.storyOff=u.so;k.hideSports=u.hs;ui.undo=null;save();toast('Undone');draw()};
  if($('#seen'))$('#seen').onclick=()=>{k.apKnown=Object.keys(ACT);k.stKnown=ALL_STORIES();save();draw()};
  if($('#cpb'))$('#cpb').onclick=()=>{const src=byId($('#cpf').value);if(!src)return;if(!src.apInit)initAp(src);
   pvConfirm(`Copy ${shortName(src)}’s choices to ${shortName(k)}?`,`Activities, stories and Sports & Health switches are copied. The Quran switch stays as it is.`,'Copy',()=>{ui.undo={pid:k.id,ap:{...k.ap},so:[...k.storyOff],hs:[...k.hideSports]};let out=0;
    Object.keys(ACT).forEach(id=>{if(ACT[id].subj==='Quran')return;k.ap[id]=!!src.ap[id];if(k.ap[id]&&!fitsAge(k,ACT[id]))out++});k.storyOff=[...(src.storyOff||[])];k.hideSports=[...(src.hideSports||[])];save();
    toast(out?`Copied. ${out} of these don’t fit ${shortName(k)}’s age, so they stay hidden unless starred.`:'Copied');draw()})};
 };
 draw();if(prm.add)addChildSheet(()=>{ui.tab='ap';draw()})};
// ---------- Screen time ----------
const TZS=['America/New_York','America/Chicago','America/Denver','America/Los_Angeles','Europe/London','Europe/Istanbul','Europe/Moscow','Asia/Tashkent','Asia/Riyadh','Asia/Dubai'];
// Languages to learn: one room per language; only the rooms switched on here appear for this child
VIEWS['p-rooms']=app=>{if(!guard(app))return;
 const draw=()=>{const kp=kidPicker(app,draw);const k=kp.k;if(!k){app.innerHTML='<div class="empty">Add a child first.</div>';return}
  const on=roomsOf(k),nm=esc(shortName(k)),own=k.lang||'en',ownN=(roomOf(own)||{n:{en:'English'}}).n.en;
  app.innerHTML=`<h1 class="ttl">Languages to learn</h1>${kp.h}
  <p class="muted">${nm} learns everything in <b>${esc(ownN)}</b> (the app language). Each extra language has its own room under <b>Languages</b> and appears nowhere else. Turn on only the rooms your family wants.</p>
  <div class="lrows">${ROOMS.filter(R=>R.id!==own).map(R=>{const n=roomItems({...k,role:'child'},R.id).length;return `<label class="lrow" style="cursor:pointer"><span class="li" style="font-weight:900;font-size:${R.b.length>2?13:16}px"${R.id==='ar'?' lang="ar"':''}>${esc(R.b)}</span><span class="lt"><b>${esc(R.n.en)}</b><small>${esc(R.d.en)} · ${n} for ${nm}’s age</small></span><input type="checkbox" data-room="${R.id}" ${on.includes(R.id)?'checked':''} aria-label="${esc(R.n.en)} room"></label>`}).join('')}</div>
  <p class="small muted">To change the app language itself, use Edit profile.</p>`;
  kp.bind();$$('[data-room]',app).forEach(c=>c.onchange=()=>{const cur=roomsOf(k);k.rooms=c.checked?[...new Set([...cur,c.dataset.room])]:cur.filter(x=>x!==c.dataset.room);save();toast(`${(roomOf(c.dataset.room)||{n:{en:''}}).n.en} room ${c.checked?'on':'off'} for ${shortName(k)}`)})};
 draw()};
VIEWS['p-limits']=app=>{if(!guard(app))return;
 const ui=SES.ui.lim=SES.ui.lim||{set:'wd'};
 const draw=()=>{const y=scrollY;const kp=kidPicker(app,draw);const k=kp.k;if(!k){app.innerHTML='<div class="empty">Add a child first.</div>';return}
  const nm=esc(shortName(k)),r=rec(k),L=limitsFor(k),used=usedSec(k),capT=L.cap&&!r.noCap?L.cap+(r.extra||0):0,left=capT?Math.max(0,capT*60-used):0;
  k.sched=k.sched||{split:false,days:[0,6],we:{hoursOn:k.hoursOn,from:k.from,to:k.to,cap:k.cap}};const sc=k.sched;if(!sc.split)ui.set='wd';
  const R=ui.set==='we'?sc.we:k;const why=blockReason(k);const isWe=sc.split&&(sc.days||[]).includes(dowOf(k));
  const winTxt=x=>x.hoursOn?(x.from<x.to?`Allowed ${x.from}–${x.to}`:x.from>x.to?`Allowed ${x.from} → ${x.to} next day`:''):'Any time of day';
  app.innerHTML=`<div class="pvbox"><h1>Screen time</h1>${kp.h}${stLine(k)}
  <div class="status" aria-live="polite"><div class="big">${r.ended?'Ended for today':capT?`Used ${mins(used)} of ${capT} min · ${mins(left)} left`:`Used ${mins(used)} min today · no daily cap`}</div>
   ${capT?`<div class="bar" style="margin:8px 0"><i style="width:${Math.min(100,used/(capT*60)*100)}%"></i></div>`:''}
   <p class="small muted" style="margin:4px 0 10px">${isWe?'Weekend rules today · ':''}${winTxt(L)}${r.extra?` · +${r.extra} min added today`:''}${r.noCap?' · no limit for the rest of today':''}${r.winUntil?' · allowed until '+esc(r.winUntil)+' today':''}${why&&!r.ended?' · <b>'+esc(why)+'</b>':''}</p>
   <div class="row">${L.cap>0||r.ended?'<button class="btn sm pri" id="p15">+15 min</button>':''}<button class="btn sm" id="end">End for today</button><button class="btn sm" id="rst">Reset today</button></div></div>
  <div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Rules for ${nm}</h3><span class="svd" aria-live="polite"></span></div>
   <div class="tog"><span><b>Different rules on weekend days</b><br><small class="muted">For example 60 min on school days, 120 min at the weekend.</small></span><input type="checkbox" id="spl" ${sc.split?'checked':''}></div>
   ${sc.split?`<p class="small" style="margin:10px 0 0;font-weight:800">Weekend days</p><div class="dayseg">${DOW.map((d,i)=>`<button type="button" data-wd="${i}" class="${(sc.days||[]).includes(i)?'on':''}">${d}</button>`).join('')}</div>
   <div class="seg" style="margin:6px 0"><button data-set="wd" class="${ui.set==='wd'?'on':''}">School days</button><button data-set="we" class="${ui.set==='we'?'on':''}">Weekend</button></div>`:''}
   <div class="tog"><span><b>Play-hours window</b><br><small class="muted" id="ovn">${esc(winTxt(R))}</small></span><input type="checkbox" id="ho" ${R.hoursOn?'checked':''}></div>
   <div class="two" style="margin-top:8px"><div><label for="fr">From</label><input type="time" id="fr" value="${R.from}"></div><div><label for="to">To</label><input type="time" id="to" value="${R.to}"></div>
   <div><label for="cp">Daily minutes (0 = no cap)</label><input type="number" id="cp" inputmode="numeric" min="0" max="600" step="5" value="${R.cap}"></div></div>
   <div class="warn" id="lw" hidden></div>
   <div class="tog"><span><b>Quran listening and practice count</b><br><small class="muted">When on, Quran time counts toward the daily cap and follows the play-hours window.</small></span><input type="checkbox" id="qc" ${k.quranCounts?'checked':''}></div>
   ${kids().length>1?'<button type="button" class="btn sm" id="all" style="margin-top:12px">Apply these rules to all children</button>':''}</div>
  <div class="note" style="margin-top:14px"><b>What isn’t counted:</b> reading stories and Sports & Health, time with no taps for a minute, and the parent profile. Quran counts only when the switch above is on. Narration mute and time zones are in Settings.</div>
  <p class="small muted">Today so far: ${mins(r.sec)} min play, ${mins(r.qsec)} min Quran (${esc(tzName(k.tz))}).</p></div>`;
  scrollTo(0,y);kp.bind();
  const w=$('#lw');const warn=t=>{w.hidden=!t;w.textContent=t||''};
  const chk=()=>{const ho=$('#ho').checked,f=$('#fr').value,t=$('#to').value,c=$('#cp').value.trim();
   if(ho&&(!f||!t))return'Choose both a From and a To time.';if(ho&&f===t)return'From and To can’t be the same time — that would block the whole day.';
   if(c===''||!/^\d+$/.test(c)||+c>600)return'Daily minutes must be a whole number from 0 to 600.';return null};
  const store=()=>{const e=chk();warn(e);if(e)return;R.hoursOn=$('#ho').checked;R.from=$('#fr').value;R.to=$('#to').value;R.cap=+$('#cp').value;saved(app);clearTimeout(ui.rt);ui.rt=setTimeout(()=>{if(CUR&&CUR.v==='p-limits')draw()},0)};
  ['ho','fr','to','cp'].forEach(i=>$('#'+i).onchange=store);
  $('#qc').onchange=e=>{k.quranCounts=e.target.checked;saved(app)};
  $('#spl').onchange=e=>{sc.split=e.target.checked;if(sc.split&&!sc.we.from)sc.we={hoursOn:k.hoursOn,from:k.from,to:k.to,cap:k.cap};save();draw()};
  $$('[data-wd]',app).forEach(b=>b.onclick=()=>{const i=+b.dataset.wd;sc.days=sc.days.includes(i)?sc.days.filter(x=>x!==i):[...sc.days,i].sort();save();draw()});
  $$('[data-set]',app).forEach(b=>b.onclick=()=>{ui.set=b.dataset.set;draw()});
  if($('#p15'))$('#p15').onclick=()=>{r.extra=(r.extra||0)+15;if(r.ended){r.ended=false;r.unlockAt=Date.now()}save();toast(`15 more minutes for ${shortName(k)}`);draw()};
  $('#end').onclick=()=>pvConfirm(`End play for ${shortName(k)} today?`,'Play stops now and opens again tomorrow. Use +15 to undo this.','End for today',()=>{r.ended=true;r.endAt=Date.now();save();draw()});
  $('#rst').onclick=()=>pvConfirm(`Reset today for ${shortName(k)}?`,'Today’s counted minutes and any extra time or “ended” go back to zero. Reports keep the activities.','Reset',()=>{r.sec=0;r.qsec=0;r.extra=0;r.ended=false;r.noCap=false;r.winUntil=null;save();draw()});
  if($('#all'))$('#all').onclick=()=>pvConfirm('Apply to all children?',`Every child gets ${nm}’s play hours, daily minutes, weekend rules and Quran setting.`,'Apply',()=>{kids().forEach(o=>{if(o===k)return;['hoursOn','from','to','cap','quranCounts'].forEach(f=>o[f]=k[f]);o.sched=JSON.parse(JSON.stringify(sc))});save();toast('Applied to all children')});
 };
 draw()};

// ---------- Today's Mission ----------
const groupOpts=opts=>{const m={};opts.forEach(id=>{const g=ACT[id]?ACT[id].subj:'Quran & stories';(m[g]=m[g]||[]).push(id)});return[...SUBJ_ORDER,'Quran & stories'].filter(g=>m[g]).map(g=>[g,m[g]])};
const MPRESETS=[['Quick 3',['mathpractice','spelling','stories']],['Quran day',['quran','quizquran','stories']],['Brain day',['sudoku','hanoi','patterns']],['Little ones',['tiny','firstletter','memory']]];
VIEWS['p-mission']=app=>{if(!guard(app))return;
 const ui=SES.ui.mi=SES.ui.mi||{day:'all',showAll:false,open:{}};
 const draw=()=>{const y=scrollY;const kp=kidPicker(app,draw);const k=kp.k;if(!k){app.innerHTML='<div class="empty">Add a child first.</div>';return}
  const M=k.mission=k.mission||{on:false,acts:[]};M.days=M.days||{};const nm=esc(shortName(k));
  const ok=id=>id==='stories'||(id==='quran'?k.quranOK:ACT[id]&&allowed(k,id)&&(ACT[id].subj!=='Quran'||k.quranOK));
  const fit=id=>!ACT[id]||fitsAge(k,ACT[id]);
  const opts=[...Object.keys(ACT).filter(id=>!ACT[id].hidden&&ok(id)&&(ui.showAll||fit(id))&&ACT[id].subj!=='Quran'),...Object.keys(ACT).filter(id=>ACT[id].subj==='Quran'&&ok(id)),...(k.quranOK?['quran']:[]),'stories'];
  const isDay=ui.day!=='all',own=isDay&&M.days[ui.day];const plan=isDay?(own||M.acts):M.acts;const hidden=plan.filter(id=>!ok(id));
  const sel=plan.filter(ok);const any=()=>M.acts.length||Object.values(M.days).some(a=>a&&a.length);
  app.innerHTML=`<div class="pvbox"><h1>Today’s Mission</h1>${kp.h}<div class="card"><div class="row" style="justify-content:space-between"><span></span><span class="svd" aria-live="polite"></span></div>
  <div class="tog" style="padding-top:0"><span><b>Show Today’s Mission</b><br><small class="muted">Resets at midnight, ${esc(tzName(k.tz))}.</small></span><input type="checkbox" id="on" ${M.on?'checked':''}></div><div class="warn" id="mw" hidden></div>
  <p class="small" style="margin:12px 0 0;font-weight:800">Plan for</p><div class="dayseg"><button data-dy="all" class="${!isDay?'on':''}">Every day</button>${DOW.map((d,i)=>`<button data-dy="${i}" class="${ui.day==i?'on':''} ${M.days[i]?'cust':''}">${d}</button>`).join('')}</div>
  ${isDay&&!own?`<p class="small muted">${DOW[ui.day]} uses the every-day plan. <button class="btn sm" id="mk">Make a different plan for ${DOW[ui.day]}</button></p>`:''}
  ${isDay&&own?`<p class="small muted">${DOW[ui.day]} has its own plan. <button class="btn sm" id="ud">Use the every-day plan</button></p>`:''}
  <p class="small" style="margin:10px 0 0"><b>${sel.length}/5 chosen</b>${sel.length?' · use ↑ ↓ to change the order':''}</p>
  <div class="chosen">${sel.map((id,i)=>`<span class="ch">${esc(actTitle(id))}${i?`<button data-up="${i}" aria-label="Move up">↑</button>`:''}${i<sel.length-1?`<button data-dn="${i}" aria-label="Move down">↓</button>`:''}<button data-rm="${id}" aria-label="Remove">×</button></span>`).join('')||'<span class="small muted">Nothing chosen yet. Pick below or use a preset.</span>'}</div>
  ${hidden.length?`<p class="small muted">${hidden.length} step${hidden.length>1?'s are':' is'} hidden because ${hidden.length>1?'they are':'it is'} no longer approved: ${hidden.map(id=>esc(actTitle(id))).join(', ')}.</p>`:''}
  <div class="row" style="margin:6px 0"><span class="small" style="font-weight:800">Presets:</span>${MPRESETS.map(([n],i)=>`<button type="button" class="btn sm" data-pr="${i}">${n}</button>`).join('')}</div></div>
  <div class="row" style="margin:14px 0 8px;justify-content:space-between"><div class="tog" style="border:0;padding:0;gap:10px"><span class="small"><b>Show all approved</b> (not only ${nm}’s age)</span><input type="checkbox" id="sa" ${ui.showAll?'checked':''}></div></div>
  ${groupOpts(opts).map(([g,ids])=>`<details class="apg" data-g="${esc(g)}" ${ui.open[g]?'open':''}><summary><span class="chev" aria-hidden="true">›</span><b>${esc(CAT_INFO[g]?CAT_INFO[g][0]:g)}</b><span class="small muted">· ${ids.filter(id=>sel.includes(id)).length} of ${ids.length}</span></summary><div class="apl">${ids.map(id=>`<label><input type="checkbox" data-m="${id}" ${sel.includes(id)?'checked':''}>${esc(actTitle(id))}</label>`).join('')}</div></details>`).join('')}
  ${kids().length>1?`<div class="row" style="margin-top:14px"><label for="cto" class="small" style="margin:0">Copy this mission to</label><select id="cto" style="max-width:200px">${kids().filter(o=>o!==k).map(o=>`<option value="${o.id}">${esc(shortName(o))}</option>`).join('')}</select><button class="btn sm" id="cpy">Copy</button></div>`:''}</div>`;
  scrollTo(0,y);kp.bind();
  const w=$('#mw');
  const put=a=>{a=a.slice(0,5);if(isDay)M.days[ui.day]=a;else M.acts=a;if(M.on&&!any()){M.on=false;toast('Mission turned off — nothing is chosen')}saved(app);draw()};
  $('#on').onchange=e=>{if(e.target.checked&&!any()){e.target.checked=false;w.hidden=false;w.textContent='Choose at least one activity first, then turn the mission on.';return}M.on=e.target.checked;saved(app)};
  $$('[data-m]',app).forEach(c=>c.onchange=()=>{const id=c.dataset.m;if(c.checked){if(sel.length>=5){c.checked=false;toast('Five activities at most');return}put([...sel,id])}else put(sel.filter(x=>x!==id))});
  $$('[data-rm]',app).forEach(b=>b.onclick=()=>put(sel.filter(x=>x!==b.dataset.rm)));
  const mv=(i,d)=>{const a=[...sel];[a[i],a[i+d]]=[a[i+d],a[i]];put(a)};
  $$('[data-up]',app).forEach(b=>b.onclick=()=>mv(+b.dataset.up,-1));$$('[data-dn]',app).forEach(b=>b.onclick=()=>mv(+b.dataset.dn,1));
  $$('[data-dy]',app).forEach(b=>b.onclick=()=>{ui.day=b.dataset.dy==='all'?'all':+b.dataset.dy;draw()});
  if($('#mk'))$('#mk').onclick=()=>{M.days[ui.day]=[...M.acts];saved(app);draw()};
  if($('#ud'))$('#ud').onclick=()=>{delete M.days[ui.day];saved(app);draw()};
  $$('[data-pr]',app).forEach(b=>b.onclick=()=>{const ids=MPRESETS[+b.dataset.pr][1].filter(id=>ok(id)&&fit(id));if(!ids.length){toast(`None of these are approved for ${shortName(k)}`);return}put(ids);toast(`${MPRESETS[+b.dataset.pr][0]}: ${ids.length} step${ids.length>1?'s':''}`)});
  $('#sa').onchange=e=>{ui.showAll=e.target.checked;draw()};
  $$('.apg[data-g]',app).forEach(g=>g.ontoggle=()=>{ui.open[g.dataset.g]=g.open});
  if($('#cpy'))$('#cpy').onclick=()=>{const t=byId($('#cto').value);if(!t)return;const okT=id=>id==='stories'||(id==='quran'?t.quranOK:ACT[id]&&allowed(t,id)&&(ACT[id].subj!=='Quran'||t.quranOK));
   const f=a=>(a||[]).filter(okT);let skip=M.acts.length-f(M.acts).length;t.mission={on:M.on&&f(M.acts).length>0,acts:f(M.acts),days:{}};Object.entries(M.days).forEach(([d,a])=>{if(a){t.mission.days[d]=f(a);skip+=a.length-f(a).length}});save();
   toast(`Copied to ${shortName(t)}${skip?` — ${skip} step${skip>1?'s':''} skipped (not approved)`:''}`)};
 };
 draw()};
// ---------- Family Quran (parent side) ----------
const PQ_ALIAS={1:'fatiha opening',2:'baqara cow',3:'imran',17:'isra',18:'kahf cave',36:'yasin yaseen',55:'rahman',56:'waqia waqiah',62:'jumua jumah',67:'mulk tabarak',78:'naba amma',94:'inshirah sharh',103:'asr',108:'kawthar kausar',109:'kafirun',110:'nasr',111:'lahab masad',112:'ikhlas tawhid',113:'falaq',114:'nas'};
const pqNorm=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,'');
const pqHit=(s,q)=>{const n=pqNorm(q);return !!n&&(/^\d+$/.test(n)?String(s.n)===n:pqNorm(s.name).includes(n)||pqNorm(s.alt||'').includes(n)||(PQ_ALIAS[s.n]||'').split(' ').some(a=>a.startsWith(n)))};
VIEWS['p-quran']=app=>{if(!guard(app))return;
 const ui=SES.ui.pq=SES.ui.pq||{q:'',tab:'fam'};
 const head=`<div class="seg" style="margin-bottom:12px"><button data-pq="fam" class="${ui.tab==='fam'?'on':''}">Family tracker</button><button data-pq="kids" class="${ui.tab==='kids'?'on':''}">Approvals & surahs</button></div>`;
 const bindHead=()=>$$('[data-pq]',app).forEach(b=>b.onclick=()=>{ui.tab=b.dataset.pq;VIEWS['p-quran'](app)});
 if(ui.tab==='fam'&&typeof familyQuran==='function'){app.innerHTML=`<div class="pvbox">${head}<div id="fqb"></div></div>`;bindHead();familyQuran($('#fqb'));return}
 const draw=()=>{const y=scrollY;const kp=kidPicker(app,()=>{ui.q='';draw()});const k=kp.k;if(!k){app.innerHTML=`<div class="pvbox">${head}<div class="empty">Add a child first.</div></div>`;bindHead();return}
  const today=dayKey(k),nm=esc(shortName(k));k.quran=k.quran||{};
  const late=x=>x.st==='memorized'&&x.due?Math.round((new Date(today)-new Date(x.due))/864e5):null;
  const items=Object.entries(k.quran).map(([n,v])=>({s:SURAHS[n-1],...v})).filter(x=>x.s).map(x=>({...x,late:late(x)})).sort((a,b)=>(b.late??-1e9)-(a.late??-1e9)||a.s.n-b.s.n);
  const lbl=x=>x.st!=='memorized'?'learning':x.late>0?`<b style="color:var(--bad)">${x.late} day${x.late>1?'s':''} late</b>`:x.late===0?'<b>due today</b>':'next review '+fDate(x.due);
  app.innerHTML=`<div class="pvbox">${head}<h1>${nm}’s Quran</h1>${kp.h}<div class="card"><div class="tog" style="border:0;padding-top:0"><span><b>Quran tab & Quran Questions</b><br><small class="muted">${k.age<5?'Off by default under 5 — your choice. ':''}Shows the Quran tab and Quran Questions to ${nm}.</small></span><input type="checkbox" id="qok" ${k.quranOK?'checked':''}></div></div>
  <p class="small muted">Only you mark ayahs as memorized, after hearing ${nm} recite. Listening and practice time never count as memorization. Reviews come after 1, 3, 7, 14, 30 and 60 days. Tap a surah name to open it with a real reciter.</p>
  ${items.length?items.map(x=>`<div class="qrow" style="flex-wrap:wrap"><span class="qn">${x.s.n}</span><b><button class="btn sm" data-rd="${x.s.n}" style="border:0;padding:0;min-height:44px;background:none;font-size:17px">${esc(x.s.name)}</button> <small class="muted">· ${x.s.ay} ayahs · ${lbl(x)}</small></b>
   <label style="margin:0;display:flex;align-items:center;gap:6px;font-weight:600">Memorized ayahs <input type="number" inputmode="numeric" min="0" max="${x.s.ay}" value="${x.done||0}" data-dn="${x.s.n}" style="width:90px;min-height:44px"></label>${x.s.ay>50&&x.st!=='memorized'?`<button class="btn sm" data-p5="${x.s.n}">+5</button>`:''}
   ${x.st==='memorized'?`<button class="btn sm" data-nw="${x.s.n}">Needs more review</button>`:`<button class="btn sm pri" data-mm="${x.s.n}">Mark memorized</button>`}<button class="btn sm" data-rm="${x.s.n}">Remove</button></div>`).join(''):'<p class="muted">No surahs yet. Add one below.</p>'}
  <div class="sec"><h2>Add a surah</h2></div><input type="search" id="sq" placeholder="Search by name or number (e.g. Ikhlas, Yasin, 67)" value="${esc(ui.q)}"><div id="sl"></div></div>`;
  scrollTo(0,y);kp.bind();bindHead();
  $('#qok').onchange=e=>{k.quranOK=e.target.checked;Object.keys(ACT).forEach(id=>{if(ACT[id].subj==='Quran'&&k.apInit)k.ap[id]=k.quranOK});save();toast('Saved')};
  $$('[data-rd]',app).forEach(b=>b.onclick=()=>go('reader',{n:+b.dataset.rd}));
  const setDone=(n,v)=>{const it=k.quran[n],ay=SURAHS[n-1].ay;it.done=Math.max(0,Math.min(ay,v));if(it.done===ay&&it.st!=='memorized'){it.st='memorized';it.step=0;it.due=addDays(today,1);toast('Whole surah memorized — Masha’Allah!');save();draw();return}save();toast('Saved')};
  $$('[data-dn]',app).forEach(i=>i.onchange=()=>setDone(i.dataset.dn,Math.round(+i.value||0)));
  $$('[data-p5]',app).forEach(b=>b.onclick=()=>{setDone(b.dataset.p5,(k.quran[b.dataset.p5].done||0)+5);const i=$(`[data-dn="${b.dataset.p5}"]`,app);if(i)i.value=k.quran[b.dataset.p5].done});
  $$('[data-mm]',app).forEach(b=>b.onclick=()=>{const it=k.quran[b.dataset.mm];it.st='memorized';it.done=SURAHS[b.dataset.mm-1].ay;it.step=0;it.due=addDays(today,1);save();draw()});
  $$('[data-nw]',app).forEach(b=>b.onclick=()=>{const it=k.quran[b.dataset.nw];it.step=0;it.due=addDays(today,1);save();toast('Review set for tomorrow');draw()});
  $$('[data-rm]',app).forEach(b=>b.onclick=()=>{const n=b.dataset.rm;pvConfirm(`Remove ${SURAHS[n-1].name}?`,`${nm}’s progress and review schedule for this surah will be lost.`,'Remove',()=>{delete k.quran[n];save();draw()})});
  const dl=()=>{const q=ui.q.trim();$('#sl').innerHTML=q?SURAHS.filter(s=>pqHit(s,q)).slice(0,12).map(s=>`<div class="qrow"><span class="qn">${s.n}</span><b>${esc(s.name)} <small class="muted">· ${s.ay} ayahs</small></b>${k.quran[s.n]?'<span class="tag">Added</span>':`<button class="btn sm" data-ad="${s.n}">Add</button>`}</div>`).join('')||'<p class="small muted">No surah found.</p>':'';
   $$('[data-ad]',app).forEach(b=>b.onclick=()=>{k.quran[b.dataset.ad]={st:'learning',done:0,step:0,due:null};save();draw()})};
  $('#sq').oninput=e=>{ui.q=e.target.value;dl()};dl()};
 draw()};

// ---------- Toy goals (parent) ----------
VIEWS['p-goals']=app=>{if(!guard(app))return;
 const ui=SES.ui.gl=SES.ui.gl||{};
 const pick0=kids().find(k=>k.goal&&k.goal.status==='pending');if(pick0)SES.ui.pk=pick0.id;
 const draw=()=>{const y=scrollY;const kp=kidPicker(app,draw,false,k=>k.goal&&k.goal.status==='pending');const k=kp.k;if(!k){app.innerHTML='<div class="empty">Add a child first.</div>';return}
  const nm=esc(shortName(k)),g=k.goal;k.goalHist=k.goalHist||[];k.maxPrice=k.maxPrice||20000;const need=g?goalNeed(k,g):0;const dr=ui.dr&&ui.dr.pid===k.id&&g&&ui.dr.at===g.at?ui.dr:null;
  app.innerHTML=`<div class="pvbox"><h1>Toy goals</h1>${kp.h}
  <div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Settings for ${nm}</h3><span class="svd" aria-live="polite"></span></div>
   <div class="tog"><span><b>Show Toy Goals to ${nm}</b></span><input type="checkbox" id="on" ${k.goalsOn?'checked':''}></div>
   <div class="two" style="margin-top:8px"><div><label for="rt">Stars per $1 (1–1000)</label><input type="number" id="rt" inputmode="numeric" min="1" max="1000" value="${k.rate}"></div><div><label for="mx">Highest toy price ($)</label><input type="number" id="mx" inputmode="decimal" min="1" max="10000" step="1" value="${k.maxPrice/100}"></div></div>
   <div class="warn" id="gw" hidden></div>
   <p class="small muted">At this rate a $20 toy needs <b id="ex">${needStars(k,2000).toLocaleString()}</b> stars. ${nm} has ${k.stars.toLocaleString()} stars. Approved goals keep the star price they were approved at.</p>
   <div class="tog"><span><b>Sadaqah share</b><br><small class="muted">1 in every 10 stars goes into a Sadaqah jar. When it fills, give a real coin to charity together — the stars are a reminder, the coin is the sadaqah.</small></span><input type="checkbox" id="sq" ${k.sadaqah?'checked':''}></div>
   <p class="small muted" style="margin:8px 0 0">Stars can come from Quran practice too (see Screen time). Rewards are a thank-you that encourages; we read the Quran for Allah.</p></div>
  <div class="card" style="margin-top:14px">${g&&g.status==='pending'?`<p class="small muted" style="margin:0">Waiting for your approval</p><h2>${esc(g.toy)}</h2>
   <div class="two"><div><label for="et">Toy</label><input type="text" id="et" maxlength="80" value="${esc(dr?dr.toy:g.toy)}"></div><div><label for="ep">Price ($)</label><input type="number" id="ep" inputmode="decimal" step="0.01" min="1" max="${k.maxPrice/100}" value="${dr?dr.price:(g.cents/100).toFixed(2)}"></div></div>
   <p class="small muted" id="nd"></p><div class="fb bad" id="am"></div>
   <div class="row"><button class="btn pri" id="ap">Approve this toy and price</button><button class="btn" id="dc">Decline…</button></div>
   <p class="small muted">Check the toy is suitable: modest, no instruments for entertainment, no magic themes. There’s no checkout here — you buy it yourself.</p>`
  :g&&g.status==='approved'?`<p class="small muted" style="margin:0">Approved goal</p><h2>${esc(g.toy)}</h2><p>${money(g.cents)} · ${need.toLocaleString()} stars</p><div class="bar"><i style="width:${Math.min(100,k.stars/need*100)}%"></i></div>
   <p class="small">${k.stars>=need?`<b>${nm} has enough stars.</b>`:`${(need-k.stars).toLocaleString()} stars to go.`}</p>
   <div class="row">${k.stars>=need?`<button class="btn pri" id="gv">Mark toy given</button>`:''}${need!==needStars(k,g.cents)?`<button class="btn sm" id="rc">Use the current rate (${needStars(k,g.cents).toLocaleString()} stars)</button>`:''}<button class="btn sm" id="cx">Cancel this goal…</button></div>`
  :`<p class="muted" style="margin-top:0">No toy suggested yet. You can set one for ${nm}.</p><div class="two"><div><label for="nt">Toy</label><input type="text" id="nt" maxlength="80"></div><div><label for="np">Price ($)</label><input type="number" id="np" inputmode="decimal" step="0.01" min="1" max="${k.maxPrice/100}"></div></div><div class="fb bad" id="am"></div><button class="btn pri" id="mkg">Create goal for ${nm}</button>`}</div>
  ${k.goalHist.length?`<div class="sec"><h2>Goal history</h2></div><div class="ghist">${k.goalHist.slice(-10).reverse().map(h=>`<div><span><b>${esc(h.toy)}</b> · ${money(h.cents)}${h.need?' · '+h.need.toLocaleString()+' stars':''}</span><span class="muted">${h.status==='given'?'Given':h.status==='declined'?'Declined: '+esc((GOAL_REASONS[h.reason]||{}).en||''):'Cancelled'} · ${fDate(h.d)}</span></div>`).join('')}</div>`:''}</div>`;
  scrollTo(0,y);kp.bind();
  const w=$('#gw');const warn=t=>{w.hidden=!t;w.textContent=t||''};
  $('#on').onchange=e=>{k.goalsOn=e.target.checked;saved(app);updTop()};
  $('#rt').oninput=e=>{const r=+e.target.value;if(Number.isInteger(r)&&r>=1&&r<=1000)$('#ex').textContent=Math.ceil(2000*r/100).toLocaleString()};
  $('#rt').onchange=e=>{const r=+e.target.value;if(!(Number.isInteger(r)&&r>=1&&r<=1000)){warn('Stars per $1 must be a whole number from 1 to 1000.');return}warn();k.rate=r;saved(app)};
  $('#mx').onchange=e=>{const v=+e.target.value;if(!(v>=1&&v<=10000)){warn('Highest price must be between $1 and $10,000.');return}warn();k.maxPrice=Math.round(v*100);saved(app)};
  $('#sq').onchange=e=>{k.sadaqah=e.target.checked?10:0;saved(app)};
  const hist=(st,extra={})=>k.goalHist.push({toy:g.toy,cents:g.cents,need:g.need||null,status:st,d:dayKey(k),...extra});
  const val=(t,p)=>{const m=$('#am');const toy=(t||'').trim(),c=Math.round(parseFloat(p)*100);if(!toy){m.textContent='Please enter the toy’s name.';return null}if(!(c>=100)){m.textContent='The price must be at least $1.';return null}if(c>k.maxPrice){m.textContent=`The price is above your highest price (${money(k.maxPrice)}).`;return null}m.textContent='';return{toy,c}};
  if(g&&g.status==='pending'){g.at=g.at||Date.now();
   const nd=()=>{const c=Math.round(parseFloat($('#ep').value)*100);$('#nd').textContent=c>0?`Needs ${needStars(k,c).toLocaleString()} stars at ${k.rate} stars per $1.`:''};nd();
   ['et','ep'].forEach(i=>$('#'+i).oninput=()=>{ui.dr={pid:k.id,at:g.at,toy:$('#et').value,price:$('#ep').value};nd()});
   $('#ap').onclick=()=>{const r=+$('#rt').value;if(Number.isInteger(r)&&r>=1&&r<=1000)k.rate=r;const v=val($('#et').value,$('#ep').value);if(!v)return;g.toy=v.toy;g.cents=v.c;g.need=needStars(k,v.c);g.status='approved';g.approvedAt=Date.now();k.goalMsg=null;ui.dr=null;save();toast('Approved');draw()};
   $('#dc').onclick=()=>pvSheet(`Decline “${g.toy}”?`,`<p class="muted" style="margin:0 0 8px">${nm} will see the reason in their language.</p>${Object.entries(GOAL_REASONS).map(([key,o],i)=>`<label class="who-row"><input type="radio" name="drs" value="${key}" ${i?'':'checked'}><span>${esc(o.en)}</span></label>`).join('')}`,
    [['Decline',d=>{const rs=$('input[name=drs]:checked',d).value;hist('declined',{reason:rs});k.goalMsg={reason:rs,toy:g.toy,d:dayKey(k)};k.goal=null;ui.dr=null;save();toast('Declined');draw()},true]])}
  if(g&&g.status==='approved'){
   if($('#gv'))$('#gv').onclick=()=>pvConfirm(`Mark “${g.toy}” as given?`,`${need.toLocaleString()} stars are spent and the goal moves to history. ${nm} can then pick a new goal.`,'Toy given',()=>{k.stars=Math.max(0,k.stars-need);hist('given');k.goal=null;save();updTop();if(typeof celebrate==='function')try{celebrate(app)}catch(e){}toast('Masha’Allah! Goal complete');draw()});
   if($('#rc'))$('#rc').onclick=()=>{g.need=needStars(k,g.cents);save();draw()};
   $('#cx').onclick=()=>pvConfirm('Cancel this goal?',`${nm}’s stars stay as they are. The goal moves to history.`,'Cancel goal',()=>{hist('cancelled');k.goal=null;save();draw()})}
  if($('#mkg'))$('#mkg').onclick=()=>{const v=val($('#nt').value,$('#np').value);if(!v)return;k.goal={toy:v.toy,cents:v.c,need:needStars(k,v.c),status:'approved',approvedAt:Date.now(),byParent:true};k.goalMsg=null;save();toast('Goal created');draw()};
 };
 draw()};
// ---------- Reports ----------
function summarize(p,keys){const t={sec:0,qsec:0,tasks:0,stars:0,first:0,graded:0,subj:{},skills:{},q:{sessions:0,reviews:0,surahs:new Set()},stories:0,mission:new Set()};
 keys.forEach(k=>{const r=S.days[k]&&S.days[k][p.id];if(!r)return;['sec','qsec','tasks','stars','first','graded','stories'].forEach(f=>t[f]+=r[f]||0);
  for(const[s,v]of Object.entries(r.subj||{})){t.subj[s]=t.subj[s]||{c:0,a:0};t.subj[s].c+=v.c;t.subj[s].a+=v.a}
  for(const[s,v]of Object.entries(r.skills||{})){t.skills[s]=t.skills[s]||{c:0,a:0};t.skills[s].c+=v.c;t.skills[s].a+=v.a}
  if(r.quran){t.q.sessions+=r.quran.sessions||0;t.q.reviews+=r.quran.reviews||0;(r.quran.surahs||[]).forEach(x=>t.q.surahs.add(x))}(r.mission||[]).forEach(x=>t.mission.add(x))});return t}
const mins=s=>s<60&&s>0?'<1':String(Math.round(s/60));
// accuracy leaves out action games (reflexes aren't right/wrong answers)
const accOf=t=>{const a=t.subj.Action||{c:0,a:0};const g=t.graded-a.a,f=t.first-a.c;return g>0?Math.round(f/g*100)+'%':'—'};
const SKILL_LBL={experiments:'Can run a fair test'};const skLbl=k=>SKILL_LBL[k]||k;
const skillsOf=t=>Object.entries(t.skills).filter(([s,v])=>v.a>=3&&!/reflex/i.test(s)).sort((a,b)=>b[1].c/b[1].a-a[1].c/a[1].a);
const strongNext=sk=>{if(sk.length<2)return{};const a=sk[0],b=sk[sk.length-1];return{st:a[1].c/a[1].a>=.6?a:null,pn:b[1].c/b[1].a<.8?b:null}};
const salahOf=(p,keys)=>{const sh=[],ak=[],pr=[];keys.forEach(d=>{const r=S.days[d]&&S.days[d][p.id];if(r&&r.salah){sh.push(...(r.salah.shown||[]));ak.push(...(r.salah.ack||[]));pr.push(...(r.salah.prayed||[]))}});return{sh,ak,pr}};
// extra progress lines (garage daily best, sudoku daily streak)
const gameLines=p=>{const o=[],g=progR(p,'garage'),u=progR(p,'sudoku');if(g.daily&&g.daily.done)o.push(`Puzzle Garage daily board: best ${g.daily.best} moves (${fDate(g.daily.d)})`);if(u.sstreak)o.push(`Sudoku daily streak: ${u.sstreak} day${u.sstreak>1?'s':''}`);return o};
const isActive=(t)=>t.sec+t.qsec+t.tasks+t.stories+t.q.reviews>0;
const qlKey=(pid,d,x)=>pid+'|'+d+'|'+x.at+'|'+String(x.q||'').slice(0,40);
function weeklyText(keys){const lines=[`AFIA Kids — family week ${fDate(keys[keys.length-1])} – ${fDate(keys[0])}`,''];
 S.profiles.forEach(p=>{const t=summarize(p,keys);if(p.role!=='child'&&!isActive(t))return;const q=typeof qStats==='function'?qStats(p):{mem:[],learning:[]};const{st,pn}=strongNext(skillsOf(t));const{sh,ak,pr}=salahOf(p,keys);let du=0;keys.forEach(d=>{const r=S.days[d]&&S.days[d][p.id];if(r&&r.duas)du+=r.duas.length});
  lines.push(`${shortName(p)}${p.role==='parent'?' (parent)':''} — ${gradeName(p.grade,p.age)}`);
  lines.push(`• Learning: ${mins(t.sec)} min, ${t.tasks} tasks, ${t.stars} stars, first-try ${accOf(t)}`);
  if(st||pn)lines.push(`• ${st?'Strongest: '+skLbl(st[0]):''}${st&&pn?' · ':''}${pn?'Practise next: '+skLbl(pn[0]):''}`);
  lines.push(`• Quran: ${q.mem.length}/114 surahs known (now), ${t.q.reviews} reviews, ${mins(t.qsec)} min practice this week`);
  if(du)lines.push(`• Duas said: ${du}`);if(t.stories)lines.push(`• Stories read: ${t.stories}`);if(sh.length)lines.push(`• Salah reminders: ${sh.length} shown, ${ak.length} acknowledged${pr.length?`, “I prayed” check-ins: ${pr.length}`:''}`);gameLines(p).forEach(x=>lines.push('• '+x));lines.push('')});
 return lines.join('\n')}
const repTabs=on=>{const n=(S.flags||[]).filter(f=>f.status==='open').length;return `<div class="seg" style="margin-bottom:12px"><button data-rt="p-reports" class="${on==='p-reports'?'on':''}">Reports</button><button data-rt="p-flags" class="${on==='p-flags'?'on':''}">Reported questions${n?' ('+n+')':''}</button></div>`};
const bindRepTabs=app=>$$('[data-rt]',app).forEach(b=>b.onclick=()=>{if(CUR.v!==b.dataset.rt)go(b.dataset.rt,{},false)});
VIEWS['p-reports']=(app,prm={})=>{if(!guard(app))return;
 const T=todayKey();const ui=SES.ui.rep=SES.ui.rep||{m:'day',who:'all',qf:'all',qn:20,open:{}};
 ui.d=prm.d&&prm.d<=T?prm.d:T;if(prm.pid)ui.who=prm.pid;if(ui.who!=='all'&&!byId(ui.who))ui.who='all';
 const draw=()=>{const y=scrollY;const keys=ui.m==='day'?[ui.d]:[...Array(7).keys()].map(i=>addDays(ui.d,-i));const per=ui.m==='day'?fDate(ui.d,{weekday:'long',day:'numeric',month:'long'}):`${fDate(keys[6])} – ${fDate(keys[0])}`;
  const QL={};
  const qlog=(p)=>{const all=keys.flatMap(d=>((S.days[d]&&S.days[d][p.id]&&S.days[d][p.id].ql)||[]).map(x=>({...x,d})));if(!all.length)return'<p class="small muted" style="margin:8px 0 0">No questions answered in this period.</p>';
   const miss=x=>!(x.ok&&x.first);const list=all.filter(x=>ui.qf==='all'||(ui.qf==='miss'?miss(x):x.quiz));const shown=list.slice(0,ui.qn);
   return `<details class="qlog" id="qlg" style="margin-top:10px" ${ui.open.ql?'open':''}><summary><b>Questions answered (${all.length})</b> · ${all.filter(miss).length} needed another try or were wrong</summary>
    <div class="seg" style="margin-top:8px"><button data-qf="all" class="${ui.qf==='all'?'on':''}">All</button><button data-qf="miss" class="${ui.qf==='miss'?'on':''}">Needs practice</button><button data-qf="quiz" class="${ui.qf==='quiz'?'on':''}">Quiz only</button></div>
    <div class="ql">${shown.map(x=>{const key=qlKey(p.id,x.d,x);QL[key]={x,p};const rep=(S.flags||[]).some(f=>f.key===key);return `<div class="qi ${miss(x)?'miss':''}"><span class="qm">${x.ok&&x.first?'✓':x.ok?'↻':'✗'}</span><div><p class="qq">${esc(x.q)}</p><p class="small muted" style="margin:2px 0">${esc(ACT[x.act]?ACT[x.act].title:x.act)} · ${ui.m==='week'?fDate(x.d)+' ':''}${esc(x.at)}${x.quiz?' · quiz':''}</p>
     <p class="small" style="margin:2px 0">${x.ok&&x.first?'Answered: ':'Answers given: '}<b>${esc(x.given)}</b>${x.ok&&x.first?'':` · Correct: <b style="color:var(--ok)">${esc(x.correct)}</b>`}</p>
     <button class="btn sm flag" data-f="${esc(key)}" ${rep?'disabled':''}>${rep?'Reported':'Report a problem'}</button></div></div>`}).join('')||'<p class="small muted">Nothing in this filter.</p>'}</div>
    ${list.length>shown.length?`<button class="btn sm" id="qmore" style="margin-top:8px">Show more (${list.length-shown.length} left)</button>`:''}</details>`};
  const card=p=>{const t=summarize(p,keys);const nm=esc(shortName(p));const q=typeof qStats==='function'?qStats(p):null;
   const qline=`<div class="note" style="margin-top:10px"><b>Quran</b> <span class="muted small">· kept separate from school scores</span><br><span class="small">${mins(t.qsec)} min practice · ${t.q.sessions} sessions · ${t.q.reviews} reviews${t.q.surahs.size?` · reviewed: ${[...t.q.surahs].map(n=>SURAHS[n-1]?SURAHS[n-1].name:n).join(', ')}`:''}${q?`<br>Now: ${q.mem.length}/114 surahs known · ${q.learning.length} learning${q.due.length?` · <b>${q.due.length} review${q.due.length>1?'s':''} due</b>`:''}`:''}</span></div>`;
   if(!isActive(t))return `<div class="card"><h2>${nm} <small class="muted" style="font-size:16px">${gradeName(p.grade,p.age)}</small></h2><p class="muted" style="margin:0">No activity ${ui.m==='day'?'on '+fDate(ui.d):'in these 7 days'}.</p>${p.role==='child'||q&&q.it.length?qline:''}</div>`;
   const subj=Object.entries(t.subj).filter(([s])=>s!=='Action');const{st,pn}=strongNext(skillsOf(t));const{sh,ak,pr}=salahOf(p,keys);const gl=gameLines(p);
   const tot={};keys.forEach(d=>{const r=S.days[d]&&S.days[d][p.id];if(!r)return;Object.entries(r.actSec||{}).forEach(([k,s])=>{const n=ACT[k]?ACT[k].title:k;tot[n]=(tot[n]||0)+s});Object.entries(r.tiny||{}).forEach(([k,s])=>{const n='Little Ones: '+(((typeof TCARDS!=='undefined'?TCARDS:[]).find(c=>c.id===k)||{}).n||k);tot[n]=(tot[n]||0)+s})});const top=Object.entries(tot).sort((a,b)=>b[1]-a[1]).slice(0,5);
   const plan=ui.m==='day'&&p.mission&&p.mission.on?todayMission(p):null;
   return `<div class="card"><h2>${nm} <small class="muted" style="font-size:16px">${gradeName(p.grade,p.age)}</small></h2>
   <div class="kv4"><div><b>${mins(t.sec)} min</b><span>Active time</span></div><div><b>${t.tasks}</b><span>Tasks</span></div><div><b>${accOf(t)}</b><span>First-try accuracy</span></div><div><b>${t.stars}</b><span>Stars earned</span></div></div>
   ${subj.length?`<p class="small" style="font-weight:800;margin:12px 0 4px">By subject</p>${subj.map(([s,v])=>`<div style="display:grid;grid-template-columns:minmax(0,9em) minmax(0,1fr) auto;gap:10px;align-items:center;font-size:14px;margin:4px 0"><span>${esc(CAT_INFO[s]?CAT_INFO[s][0]:s)}</span><div class="bar"><i style="width:${v.a?Math.round(v.c/v.a*100):0}%"></i></div><span style="white-space:nowrap">${v.c}/${v.a} first try</span></div>`).join('')}`:''}
   ${st||pn?`<p class="small" style="margin-top:10px">${st?`<b>Strong:</b> ${esc(skLbl(st[0]))} (${st[1].c}/${st[1].a})`:''}${st&&pn?' · ':''}${pn?`<b>Practise next:</b> ${esc(skLbl(pn[0]))} (${pn[1].c}/${pn[1].a})`:''}</p>`:''}
   ${t.stories?`<p class="small" style="margin:8px 0 0"><b>Stories read:</b> ${t.stories}</p>`:''}
   ${(p.dreams||[]).length&&typeof JOBS!=='undefined'?`<p class="small" style="margin:8px 0 0"><b>Dream jobs:</b> ${p.dreams.map(id=>{const j=JOBS.find(x=>x.id===id);return j?j.e+' '+esc(j.t[0]):''}).filter(Boolean).join(', ')}</p>`:''}
   ${top.length?`<p class="small" style="margin:8px 0 0"><b>Most played:</b> ${top.map(([n,s])=>`${esc(n)} (${mins(s)} min)`).join(' · ')}</p>`:''}
   ${plan?`<p class="small" style="margin:6px 0 0"><b>Mission ${plan.filter(x=>t.mission.has(x)).length}/${plan.length}:</b> ${[...t.mission].map(x=>esc(actTitle(x))).join(', ')||'none completed yet'}</p>`:t.mission.size?`<p class="small" style="margin:6px 0 0"><b>Mission steps done:</b> ${[...t.mission].map(x=>esc(actTitle(x))).join(', ')}</p>`:''}
   ${sh.length?`<p class="small" style="margin:8px 0 0"><b>Salah reminders:</b> ${sh.length} shown (${[...new Set(sh)].map(esc).join(', ')}) · ${ak.length} reminder${ak.length===1?'':'s'} acknowledged <span class="muted">(tapped OK — not a record of praying)</span></p>`:''}
   ${pr.length?`<p class="small" style="margin:4px 0 0"><b>“I prayed” check-ins:</b> ${pr.length} (${[...new Set(pr)].map(esc).join(', ')}) <span class="muted">· only you see this</span></p>`:''}
   ${gl.length?`<p class="small" style="margin:6px 0 0">${gl.map(esc).join(' · ')}</p>`:''}
   ${qline}${qlog(p)}</div>`};
  const who=ui.who==='all'?null:byId(ui.who);const list=[...kids(),...S.profiles.filter(p=>p.role!=='child')];
  const allRows=()=>list.map(p=>{const t=summarize(p,keys);if(p.role!=='child'&&!isActive(t))return'';return `<button class="arow" data-who="${p.id}"><b>${esc(p.role==='parent'?'Me ('+shortName(p)+')':shortName(p))}</b>${isActive(t)?`<span>${mins(t.sec)} min</span><span>${t.tasks} tasks</span><span>${accOf(t)} first try</span><span>${t.stars} stars</span>${t.qsec||t.q.reviews?`<span>Quran ${mins(t.qsec)} min</span>`:''}`:'<span>No activity</span>'}</button>`}).join('');
  const csv=['date,profile,grade,active_min,quran_min,tasks,stars,first_try,graded,stories,quran_sessions,quran_reviews'];
  keys.slice().reverse().forEach(k=>S.profiles.forEach(p=>{const t=summarize(p,[k]);csv.push([k,'"'+p.name.replace(/"/g,'""')+'"','"'+gradeName(p.grade,p.age)+'"',Math.round(t.sec/60),Math.round(t.qsec/60),t.tasks,t.stars,t.first,t.graded,t.stories,t.q.sessions,t.q.reviews].join(','))}));
  const qcsv=['date,time,profile,activity,question,answer_given,correct,first_try,quiz'];const cq=s=>'"'+String(s??'').replace(/"/g,'""')+'"';
  keys.slice().reverse().forEach(d=>S.profiles.forEach(p=>((S.days[d]&&S.days[d][p.id]&&S.days[d][p.id].ql)||[]).forEach(x=>qcsv.push([d,x.at,cq(p.name),cq(ACT[x.act]?ACT[x.act].title:x.act),cq(x.q),cq(x.given),cq(x.correct),x.ok&&x.first?1:0,x.quiz?1:0].join(',')))));
  const wk=ui.m==='week'&&!who?weeklyText(keys):'';
  app.innerHTML=`<div class="pvbox"><h1>Reports</h1>${repTabs('p-reports')}
  <div class="seg pkw"><button data-who="all" class="${!who?'on':''}">All</button>${list.map(p=>`<button data-who="${p.id}" class="${who===p?'on':''}">${esc(p.role==='parent'?'Me':shortName(p))}</button>`).join('')}</div>
  <div class="row" style="margin-bottom:10px"><div class="seg"><button data-m="day" class="${ui.m==='day'?'on':''}">Daily</button><button data-m="week" class="${ui.m==='week'?'on':''}">Last 7 days</button></div>
   <div class="stepd"><button class="btn sm" id="dp" aria-label="Previous day">‹</button><input type="date" id="dt" value="${ui.d}" max="${T}" aria-label="Report date"><button class="btn sm" id="dnx" aria-label="Next day" ${ui.d>=T?'disabled':''}>›</button>${ui.d!==T?'<button class="btn sm pri" id="dtd">Today</button>':''}</div></div>
  <p class="small muted">${ui.m==='day'?per:'7 days: '+per}. Idle and background time isn’t counted.</p>
  ${wk?`<div class="card" style="margin-bottom:14px;border-color:var(--brass)"><h2 style="margin-bottom:6px">Weekly family summary</h2><p class="small muted" style="margin-top:0">Ready to send — for example to your spouse every Friday. Nothing is sent unless you share it.</p><textarea id="wk" rows="9" readonly style="font-size:14px">${esc(wk)}</textarea><div class="row" style="margin-top:8px">${navigator.share?'<button class="btn sm pri" id="wks">Share…</button>':''}<button class="btn sm" id="wkc">Copy summary</button></div></div>`:''}
  ${who?card(who):`<div>${allRows()}</div>`}
  <details class="card" style="margin-top:14px"><summary style="font-weight:800;cursor:pointer;min-height:44px;display:flex;align-items:center">Export (CSV)</summary><p class="small muted">Daily totals and every question for this period.</p><div class="row"><button class="btn sm pri" id="cdl">Download totals CSV</button><button class="btn sm" id="qdl">Download questions CSV</button><button class="btn sm" id="cp">Copy totals CSV</button></div><textarea id="csv" rows="5" readonly style="margin-top:10px;font-family:monospace;font-size:13px">${esc(csv.join('\n'))}</textarea></details></div>`;
  scrollTo(0,y);bindRepTabs(app);
  $$('[data-who]',app).forEach(b=>b.onclick=()=>{ui.who=b.dataset.who;ui.qn=20;draw();scrollTo(0,0)});
  $$('[data-m]',app).forEach(b=>b.onclick=()=>{ui.m=b.dataset.m;draw()});
  const setD=d=>{if(d>T)d=T;ui.d=d;draw()};
  $('#dt').onchange=e=>{if(e.target.value)setD(e.target.value)};$('#dp').onclick=()=>setD(addDays(ui.d,-1));$('#dnx').onclick=()=>setD(addDays(ui.d,1));if($('#dtd'))$('#dtd').onclick=()=>setD(T);
  if($('#qlg'))$('#qlg').ontoggle=e=>{ui.open.ql=e.target.open};
  $$('[data-qf]',app).forEach(b=>b.onclick=()=>{ui.qf=b.dataset.qf;ui.qn=20;ui.open.ql=true;draw()});
  if($('#qmore'))$('#qmore').onclick=()=>{ui.qn+=20;ui.open.ql=true;draw()};
  $$('.flag',app).forEach(b=>b.onclick=()=>{const key=b.dataset.f,it=QL[key];if(!it||(S.flags||[]).some(f=>f.key===key))return;const{x,p}=it;
   const box=document.createElement('form');box.className='flagbox';box.innerHTML=`<label>What’s wrong with this question?</label><div class="row">${['Wrong answer marked correct','Question is unclear','Not right for this age','Typo or translation','Other'].map((t,j)=>`<label class="chk"><input type="radio" name="fr" value="${t}" ${j?'':'checked'}> ${t}</label>`).join('')}</div><textarea rows="2" placeholder="Add a note (optional)"></textarea><div class="row" style="margin-top:6px"><button class="btn sm pri">Send report</button><button type="button" class="btn sm" data-x>Cancel</button></div>`;
   b.replaceWith(box);box.querySelector('[data-x]').onclick=()=>box.replaceWith(b);
   box.onsubmit=e=>{e.preventDefault();S.flags=S.flags||[];S.flags.push({key,date:x.d,child:p.name,grade:gradeName(p.grade,p.age),activity:ACT[x.act]?ACT[x.act].title:x.act,question:x.q,given:x.given,correct:x.correct,reason:box.querySelector('input:checked').value,note:box.querySelector('textarea').value.trim(),status:'open'});save();toast('Reported. Thank you!');
    b.textContent='Reported';b.disabled=true;box.replaceWith(b);const tb=$('[data-rt="p-flags"]',app);if(tb){const n=S.flags.filter(f=>f.status==='open').length;tb.textContent='Reported questions ('+n+')'}}});
  const copy=async(el,msg)=>{try{await navigator.clipboard.writeText(el.value);toast(msg)}catch(e){el.select();toast('Select all and copy')}};
  if($('#wkc'))$('#wkc').onclick=()=>copy($('#wk'),'Summary copied');
  if($('#wks'))$('#wks').onclick=async()=>{try{await navigator.share({title:'Family week',text:$('#wk').value})}catch(e){if(!e||e.name!=='AbortError')copy($('#wk'),'Summary copied')}};
  $('#cp').onclick=()=>copy($('#csv'),'CSV copied');
  $('#cdl').onclick=()=>pvFile(`llc-report-${keys[keys.length-1]}-to-${keys[0]}.csv`,csv.join('\n'),'text/csv',false).then(r=>toast(r==='saved'?'CSV is downloading':'Download isn’t available here — use Copy'));
  $('#qdl').onclick=()=>pvFile(`llc-questions-${keys[keys.length-1]}-to-${keys[0]}.csv`,qcsv.join('\n'),'text/csv',false).then(r=>toast(r==='saved'?'CSV is downloading':'Download isn’t available here'));
 };
 draw()};
VIEWS['p-flags']=app=>{if(!guard(app))return;const F=S.flags||[];
 const txt=F.map((f,i)=>`#${i+1} [${f.status}] ${f.date} · ${f.child} (${f.grade}) · ${f.activity}\nQuestion: ${f.question}\nAnswer given: ${f.given}\nMarked correct: ${f.correct}\nProblem: ${f.reason}${f.note?' — '+f.note:''}`).join('\n\n');
 app.innerHTML=`<div class="pvbox"><h1>Reports</h1>${repTabs('p-flags')}<p class="muted">Questions you flagged in a report. In the Afia app these go straight to the Afia team; in this preview, copy them and send them over.</p>
 ${F.length?F.map((f,i)=>`<div class="card" style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><span class="tag ${f.status==='open'?'lv':''}">${f.status==='open'?'Open':'Resolved'}</span><span class="small muted">${esc(f.date)} · ${esc(shortName({name:f.child}))} · ${esc(f.activity)}</span></div>
  <p style="font-weight:800;margin:8px 0 4px">${esc(f.question)}</p><p class="small" style="margin:0">Answer given: ${esc(f.given)} · Marked correct: ${esc(f.correct)}</p><p class="small" style="margin:4px 0 8px"><b>${esc(f.reason)}</b>${f.note?' — '+esc(f.note):''}</p>
  <div class="row"><button class="btn sm" data-st="${i}">${f.status==='open'?'Mark resolved':'Reopen'}</button><button class="btn sm" data-rm="${i}">Delete</button></div></div>`).join('')+`<textarea id="ft" rows="6" readonly style="font-size:13px">${esc(txt)}</textarea><button class="btn sm" id="fc" style="margin-top:8px">Copy all reports</button>`
 :'<div class="empty">No reported questions. Open a report and tap “Report a problem” on any question.</div>'}</div>`;
 bindRepTabs(app);
 $$('[data-st]',app).forEach(b=>b.onclick=()=>{const f=F[b.dataset.st];f.status=f.status==='open'?'resolved':'open';save();VIEWS['p-flags'](app)});
 $$('[data-rm]',app).forEach(b=>b.onclick=()=>pvConfirm('Delete this report?','It will be removed from this list.','Delete',()=>{F.splice(+b.dataset.rm,1);save();VIEWS['p-flags'](app)}));
 if($('#fc'))$('#fc').onclick=async()=>{try{await navigator.clipboard.writeText($('#ft').value);toast('Copied')}catch(e){$('#ft').select();toast('Select all and copy')}};
};
// ---------- Settings ----------
VIEWS['p-settings']=app=>{if(!guard(app))return;
 S.voice=S.voice||{};S.rate=S.rate||{};
 const lb=S.lastBackup;const old=!lb||daysAgo(lb)>14;const undo=typeof canUndoRestore==='function'&&canUndoRestore();
 const size=Math.round(backupCode().length/1024);
 app.innerHTML=`<div class="pvbox"><h1>Settings</h1>
 <nav class="jump" aria-label="Settings sections">${[['sb','Backup'],['ss','Security'],['sv','Voices'],['sp','Profiles'],['sd','Start over']].map(([i,n])=>`<button data-j="${i}">${n}</button>`).join('')}</nav>
 <div class="set2"><div style="display:grid;gap:14px">
 <div class="card" id="sb"><h3>Backup & restore</h3><p class="small" id="sync" style="margin:0 0 6px">Checking where your family is saved…</p>
  <p class="small ${old?'':'muted'}" style="margin:0 0 10px">${lb?`Last backup: ${fDate(new Date(lb).toISOString().slice(0,10),{day:'numeric',month:'short',year:'numeric'})} (${daysAgo(lb)===0?'today':daysAgo(lb)+' days ago'})`:'<b>No backup yet.</b>'}${old?' — we suggest a backup every week or two.':''}</p>
  <div class="row"><button class="btn pri" id="bk2">${navigator.canShare?'Save or share backup file':'Save backup file'}</button><button class="btn" id="bk1">Copy backup code</button></div>
  <p class="small muted">About ${size} KB. Backups never include your parent PIN. Keep them in Files, Notes or your email.</p>
  ${undo?`<div class="backkid"><span>You restored a backup in the last 24 hours.</span><button class="btn sm" id="undo">Undo restore</button></div>`:''}
  <details style="margin-top:10px"><summary style="font-weight:800;cursor:pointer;min-height:44px;display:flex;align-items:center">Restore from a backup</summary><p class="small muted">You’ll see what’s in the backup and confirm with your PIN before anything is replaced. Your current PIN is kept, and you can undo for 24 hours.</p><textarea id="rc" rows="3" placeholder="Paste a backup code here"></textarea><div class="row" style="margin-top:8px"><button class="btn sm pri" id="rs1">Restore from code</button><label class="btn sm" style="margin:0">Choose backup file<input type="file" id="rf" accept=".json,.txt,application/json,text/plain" hidden></label></div><div class="fb" id="rm" aria-live="polite"></div></details></div>
 <form class="card" id="ss"><h3>Security</h3><button type="button" class="btn" id="lk">${LOCK_I}Lock Parent Tools now</button>
  <p class="small muted" style="margin:8px 0 0">Parent Tools also lock by themselves after 5 minutes without taps, or when the app goes to the background.</p>
  <p class="muted" style="font-size:13px">App version ${window.APPV||"dev"}</p><h4 style="margin:16px 0 4px">Change parent PIN</h4><label for="n0">Current PIN</label><input type="password" inputmode="numeric" id="n0" maxlength="12" autocomplete="current-password"><label for="n1">New PIN (6 digits)</label><input type="password" inputmode="numeric" id="n1" maxlength="12" autocomplete="new-password"><label for="n2">Repeat new PIN</label><input type="password" inputmode="numeric" id="n2" maxlength="12" autocomplete="new-password"><div class="fb" id="fb" aria-live="polite"></div><button class="btn pri">Save PIN</button></form></div>
 <div style="display:grid;gap:14px"><div class="card" id="sv"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Read-aloud voices</h3><span class="svd" aria-live="polite"></span></div>
  <p class="small muted">Recorded audio and built-in voices are used first. Your choice here applies when the device’s own voice is used. Quran recitation always uses real reciters — these voices are never used for ayahs.</p><div id="vl"></div>
  <details><summary style="font-weight:800;cursor:pointer;min-height:44px;display:flex;align-items:center">Get better voices</summary><ul class="small" style="padding-left:18px"><li><b>iPad / iPhone:</b> Settings → Accessibility → Spoken Content → Voices → choose a language → download a voice marked Premium or Enhanced.</li><li><b>Mac:</b> System Settings → Accessibility → Spoken Content → System voice → Manage Voices.</li><li><b>Android:</b> Settings → Accessibility → Text-to-speech → install voice data for each language.</li></ul><p class="small muted">Then come back here and pick it. Uzbek voices are rare; without one, Uzbek text isn’t read aloud.</p></details></div>
 <div class="card" id="sp"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Profiles</h3><span class="svd" aria-live="polite"></span></div><p class="small muted" style="margin-top:4px">Narration and time zone for each person. The time zone sets when the day (limits, mission, reports) starts — changing it mid-day can move today’s totals.</p>
  ${[...kids(),...S.profiles.filter(p=>p.role!=='child')].map(p=>{const tzs=[...new Set([p.tz,...TZS])];return `<div style="padding:10px 0;border-bottom:1px solid var(--line)"><b>${esc(p.role==='parent'?'Me ('+shortName(p)+')':shortName(p))}</b><div class="two" style="margin-top:6px;align-items:center"><label class="chk"><input type="checkbox" data-mu="${p.id}" ${p.muted?'checked':''}> Mute game narration</label><select data-tz="${p.id}" aria-label="Time zone for ${esc(shortName(p))}">${tzs.map(z=>`<option value="${esc(z)}" ${z===p.tz?'selected':''}>${esc(tzName(z))} (${esc(z)})</option>`).join('')}</select></div></div>`}).join('')}</div></div>
 <div class="card full" id="sd" style="border-color:var(--bad)"><h3>Start over</h3><p class="muted small" id="sdt">Erases this family’s profiles, stars and reports, then lets you create a new family.</p><button class="btn" id="rs">Erase and start over…</button></div></div></div>`;
 $$('[data-j]',app).forEach(b=>b.onclick=()=>{const t=$('#'+b.dataset.j);t&&t.scrollIntoView({behavior:'smooth',block:'start'})});
 // where the family lives
 {const e=$('#sync'),t=S.savedAt?new Date(S.savedAt).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):'';const on=typeof SYNC_ON!=='undefined'&&SYNC_ON;
  e.innerHTML=S.demo?'<b>Sample family</b> · saved on this device only and never synced.':on?`<b>Synced to your account</b>${t?' · last saved '+t:''}. Changes reach your other signed-in devices.`:`<b>Saved on this device only</b>${t?' · last saved '+t:''}. A backup keeps it safe.`;
  $('#sdt').textContent=on?'Erases this family’s profiles, stars and reports on this device and on every device signed in to your account, then lets you create a new family.':'Erases this family’s profiles, stars and reports on this device, then lets you create a new family.'}
 // voices
 const vl=$('#vl');const VT={en:'Assalamu alaikum! Shall we read a story?',uz:'Assalomu alaykum! Keling, hikoya oʻqiymiz.',ru:'Ассаляму алейкум! Давай почитаем рассказ.',ar:'السلام عليكم! هيا نقرأ قصة.'};
 const drawV=()=>{if(!vl.isConnected)return;loadVoices();vl.innerHTML=Object.entries(LANGS).map(([c,n])=>{const vs=VOICES.filter(v=>v.lang&&v.lang.toLowerCase().replace('_','-').startsWith(c));
  return `<div class="row" style="margin:10px 0"><b class="vlab"><span ${c==='ar'?'lang="ar" dir="rtl"':''}>${n}</span></b>${vs.length?`<select data-vc="${c}" style="flex:1;min-width:160px" aria-label="${c} voice"><option value="">Automatic (best available)</option>${vs.map(v=>`<option ${S.voice[c]===v.name?'selected':''}>${esc(v.name)}</option>`).join('')}</select>`:`<span class="small muted" style="flex:1">${c==='en'?'Using the device default voice':'No voice for this language on this device yet'}</span>`}
   <select data-rt="${c}" style="width:auto" aria-label="${c} reading speed"><option value=".92">Normal speed</option><option value=".75" ${S.rate[c]==.75?'selected':''}>Slow</option></select>${vs.length||c==='en'?`<button type="button" class="btn sm" data-vt="${c}">Test</button>`:''}</div>`}).join('');
  $$('[data-vc]',vl).forEach(s=>s.onchange=()=>{S.voice[s.dataset.vc]=s.value;saved($('#sv'))});
  $$('[data-rt]',vl).forEach(s=>s.onchange=()=>{S.rate[s.dataset.rt]=+s.value;saved($('#sv'))});
  $$('[data-vt]',vl).forEach(b=>b.onclick=()=>{stopSpeak();deviceSay(VT[b.dataset.vt],b.dataset.vt,null)})};
 // owner rule (Dec 22 2026): no device voice anywhere, so no voice picker; only recorded audio plays.
 vl.innerHTML='<p class="small muted">The app uses recorded voices only. Lines without a recording stay silent until one is added.</p>';
 // profiles
 $$('[data-mu]',app).forEach(c=>c.onchange=()=>{byId(c.dataset.mu).muted=c.checked;saved($('#sp'))});
 $$('[data-tz]',app).forEach(s=>s.onchange=()=>{byId(s.dataset.tz).tz=s.value;saved($('#sp'))});
 // backup
 $('#bk1').onclick=async()=>{const c=backupCode();try{await navigator.clipboard.writeText(c);S.lastBackup=Date.now();save();toast('Backup code copied — paste it into Notes')}catch(e){$('#rc').value=c;$('#rc').closest('details').open=true;$('#rc').select();toast('Select the code and copy it')}};
 $('#bk2').onclick=()=>saveBackupFile();
 const rm=$('#rm');const doRestore=async txt=>{rm.className='fb';rm.textContent='';if(typeof parseBackup==='function'&&!parseBackup(txt)){rm.className='fb bad';rm.textContent='That doesn’t look like a backup from this app.';return}await restoreBackup(txt)};
 $('#rs1').onclick=()=>doRestore($('#rc').value);$('#rf').onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>doRestore(rd.result);rd.readAsText(f)};
 if($('#undo'))$('#undo').onclick=async()=>{if(!await undoRestore())toast('Undo isn’t available any more')};
 // security
 $('#lk').onclick=lockNow;
 $('#ss').onsubmit=e=>{e.preventDefault();const z=$('#n0').value,a=$('#n1').value,b=$('#n2').value;const fb=$('#fb');const bad=t=>{fb.className='fb bad';fb.textContent=t};
  const c=typeof checkPin==='function'?checkPin(z):{ok:z===S.pin,msg:'The current PIN isn’t right.'};if(!c.ok){bad(c.msg==='That PIN didn’t match.'?'The current PIN isn’t right.':c.msg);$('#n0').value='';return}if(!/^\d{6}$/.test(a)){bad('Use exactly 6 digits.');return}if(a!==b){bad('The new PINs don’t match.');return}
  S.pin=a;save();['n0','n1','n2'].forEach(i=>$('#'+i).value='');fb.className='fb ok';fb.textContent='PIN updated.';setTimeout(()=>{if(fb.isConnected)fb.textContent=''},4000)};
 // erase
 $('#rs').onclick=()=>eraseFamily();
};
// ---------- ages ----------
Object.entries({"tiny":[2,5],"firstletter":[3,7],"umar":[5,99],"letters":[3,8],"tables":[7,99],"clock":[5,14],"hijri":[6,99],"worldmap":[5,99],"snake":[5,99],"archery":[4,99],"stack":[4,99],"merge":[4,99],"garage":[5,99],"trails":[3,18],"memory":[3,99],"spelling":[4,12],"balance":[5,18],"bakery":[6,14],"rocket":[5,99],"market":[5,18],"camel":[4,16],"sudoku":[4,99],"hanoi":[6,99],"patterns":[3,14],"timeline":[5,99],"foodchain":[5,12],"circuit":[6,99],"plantlab":[6,14],"mathpractice":[4,99],"wordhunt":[3,12],"readpractice":[5,99],"quizmath":[5,99],"quizscience":[4,99],"quizreading":[5,99],"quizlang":[6,99],"quizquran":[4,99],"review":[5,99],"storycheck":[5,18]}).forEach(([id,a])=>{if(ACT[id])ACT[id].ages=a});
try{pvMigrate()}catch(e){}
