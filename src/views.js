// ================= QURAN, STORIES, GOALS, PARENT =================
const PSEUDO={quran:'Quran practice session',stories:'Read a story'};
const actTitle=id=>PSEUDO[id]||(ACT[id]&&ACT[id].title)||id;
function missionMark(p,id){const r=rec(p);if(p.mission.on&&p.mission.acts.includes(id)&&!r.mission.includes(id)){r.mission.push(id);toast('Mission step complete!')}}
const INT=[1,3,7,14,30,60];
css('vcss',`.qrow{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)}.qrow b{flex:1}.qn{width:40px;height:40px;border-radius:50%;background:var(--soft);display:grid;place-items:center;font-weight:800;font-size:14px;flex:none}
 .bar{height:10px;border-radius:5px;background:var(--soft);overflow:hidden}.bar i{display:block;height:100%;background:var(--brass);border-radius:5px}
 .note{border-left:4px solid var(--brass);background:var(--soft);padding:12px 14px;border-radius:0 14px 14px 0;font-size:15px}
 .tog{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid var(--line)}.tog input[type=checkbox]{appearance:none;-webkit-appearance:none;width:52px;height:32px;border-radius:99px;background:var(--line);position:relative;flex:none;cursor:pointer;transition:background .2s;margin:0}.tog input[type=checkbox]::after{content:'';position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform .2s}.tog input[type=checkbox]:checked{background:var(--pri)}.tog input[type=checkbox]:checked::after{transform:translateX(20px)}
 .apl-h{grid-column:1/-1;margin:12px 0 2px;font-size:.78rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--muted,#6b6f68)}
 .two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:10px}
 .story{font-size:var(--fs,19px);line-height:1.75;max-width:68ch}.story p{margin:0 0 1em}
 .kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,130px),1fr));gap:8px;margin:10px 0}.kv div{background:var(--soft);border-radius:14px;padding:10px 12px}.kv b{display:block;font-size:22px;font-family:"Cormorant Garamond",serif}.kv span{font-size:13px;color:var(--mut);font-weight:700}
 .qlog summary{cursor:pointer;min-height:44px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}.ql{display:grid;gap:6px;margin-top:8px}.qi{display:flex;gap:10px;padding:10px;border-radius:14px;background:var(--soft)}.qi.miss{background:var(--badbg)}.qm{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-weight:900;flex:none;background:var(--card)}.qq{margin:0;font-weight:700}
 .flagbox{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;margin-top:6px}.chk{display:flex;align-items:center;gap:6px;font-weight:600;margin:0;min-height:36px;font-size:14px}
 .sw{display:flex;flex-direction:column;align-items:center;gap:4px;margin:0;font-size:13px;font-weight:700;cursor:pointer}.sw input{position:absolute;opacity:0}.sw span{width:48px;height:48px;border-radius:50%;border:3px solid var(--line)}.sw input:checked+span{border-color:var(--ink);box-shadow:0 0 0 3px var(--card),0 0 0 5px var(--brass)}.sw input:focus-visible+span{outline:3px solid var(--brass)}
 .apg{border:1px solid var(--line);border-radius:16px;padding:0 14px;margin-bottom:8px;background:var(--card)}.apg summary{display:flex;align-items:center;gap:6px;min-height:52px;cursor:pointer;list-style:none}.apg[open]{padding-bottom:10px}
 .apl{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:4px 16px}.apl label{display:flex;gap:10px;align-items:center;font-weight:600;margin:0;min-height:40px}.apl input{width:22px;height:22px;accent-color:var(--brass)}`);

// ---------- Quran ----------
VIEWS.quran=function(app){
 const p=P();if(!p)return go('who',{},false,true);
 if(p.role==='parent'&&SES.parent)return familyQuran(app,arguments[1]||{});
 if(p.role!=='parent'&&!p.quranOK){app.innerHTML='<div class="empty">Quran practice isn’t turned on for this profile yet. Ask a parent.</div>';return}
 const ui=SES.ui.quran=SES.ui.quran||{tab:'mem',q:''};const today=dayKey(p);
 if(ui.tab==='all')ui.tab='mem';app.innerHTML=`<h1>Quran</h1>${qProg(p)}<div class="row" style="margin-bottom:12px"><button class="btn pri" id="grd"><span class="bi">${MOT.Quran}</span>Read & listen</button><button class="btn" id="gdu"><span class="bi">${DUA_I}</span>Duas & adhkar</button></div><div class="seg"><button data-t="mem">My memorization</button><button data-t="qs">Quran questions</button></div><div id="qb" style="margin-top:16px"></div>`;
 $$('.seg button',app).forEach(b=>{b.classList.toggle('on',b.dataset.t===ui.tab);b.onclick=()=>{ui.tab=b.dataset.t;VIEWS.quran(app)}});$('#gdu').onclick=()=>go('duas');$('#grd').onclick=()=>go('reader');
 const qb=$('#qb');
 if(ui.tab==='qs'){qb.innerHTML=`<div class="card"><h3>Quran questions</h3><p class="muted">Questions about the Quran — its surahs, its history and its meanings. No games are made from the ayahs themselves.</p><p class="small muted">Set for ${BAND[bandOf(p.grade)]}.</p><button class="btn pri" id="sq">Start questions</button></div>`;$('#sq').onclick=()=>openAct('quizquran');return}
 const items=Object.entries(p.quran).map(([n,v])=>({s:SURAHS[n-1],...v}));
 if(ui.tab==='mem'){
  const due=items.filter(x=>x.st==='memorized'&&x.due<=today),learning=items.filter(x=>x.st==='learning'),mem=items.filter(x=>x.st==='memorized');
  qb.innerHTML=`<div class="card" id="sess"></div>
  <div class="sec"><h2>Review today</h2><span class="small muted">${due.length} due</span></div>
  ${due.length?due.map(x=>`<div class="qrow"><span class="qn">${x.s.n}</span><b>${x.s.name}<br><small class="muted">Recite it from memory, then tap Reviewed</small></b><button class="btn sm pri" data-rv="${x.s.n}">Reviewed</button></div>`).join(''):'<p class="muted">Nothing due — your memorized surahs are fresh.</p>'}
  <div class="sec"><h2>Learning now</h2></div>
  ${learning.length?learning.map(x=>`<div class="qrow"><span class="qn">${x.s.n}</span><b>${x.s.name}<div class="bar" style="margin-top:6px"><i style="width:${Math.round((x.done||0)/x.s.ay*100)}%"></i></div><small class="muted">${x.done||0} of ${x.s.ay} ayahs memorized (marked by a parent)</small></b></div>`).join(''):'<p class="muted">Your parent chooses which surahs you learn.</p>'}
  <div class="sec"><h2>Memorized</h2><span class="small muted">${mem.length} surah${mem.length===1?'':'s'}</span></div>
  ${mem.length?mem.map(x=>`<div class="qrow"><span class="qn">${x.s.n}</span><b>${x.s.name}</b><small class="muted">Next review ${x.due===today?'today':x.due}</small></div>`).join(''):'<p class="muted">A parent marks a surah as memorized after hearing it.</p>'}
  `;
  let t0=null,iv=null;const sess=$('#sess');
  const drawS=()=>{const el=t0?Math.floor((Date.now()-t0)/1000):0;sess.innerHTML=`<h3>Practice session</h3><p class="muted small" style="margin:0 0 10px">Start the timer while you listen and recite. It counts toward Quran time in the parent report.</p><div class="row"><span class="pill" style="font-size:20px">${Math.floor(el/60)}:${String(el%60).padStart(2,'0')}</span><button class="btn pri" id="ss">${t0?'Finish session':'Start session'}</button></div>`;
   $('#ss').onclick=()=>{if(!t0){const why=blockReason(p,'quran');if(why){timesUp(why);return}t0=Date.now();ACTIVE={kind:'quran'};iv=setInterval(()=>{if(!document.body.contains(sess))return clearInterval(iv);drawS()},1000)}else{clearInterval(iv);const el2=(Date.now()-t0)/1000;t0=null;ACTIVE=null;if(el2>=30){rec(p).quran.sessions++;missionMark(p,'quran');save();toast('Session saved')}else toast('Sessions under 30 seconds aren’t counted');}drawS()}};
  drawS();
  $$('[data-rv]',qb).forEach(b=>b.onclick=()=>{const n=b.dataset.rv,it=p.quran[n];it.step=Math.min((it.step||0)+1,INT.length-1);it.due=addDays(today,INT[it.step]);const r=rec(p);r.quran.reviews++;if(!r.quran.surahs.includes(+n))r.quran.surahs.push(+n);missionMark(p,'quran');save();toast('Reviewed. Next review in '+INT[it.step]+' days');VIEWS.quran(app)});
  return}
 // all surahs
 qb.innerHTML=`<input type="search" id="sq" placeholder="Search surahs by name or number" value="${esc(ui.q)}"><div id="sl" style="margin-top:8px"></div>`;
 const draw=()=>{const q=ui.q.trim().toLowerCase();$('#sl').innerHTML=SURAHS.filter(s=>!q||s.name.toLowerCase().includes(q)||String(s.n)===q).map(s=>{const it=p.quran[s.n];return `<div class="qrow"><span class="qn">${s.n}</span><b>${s.name}<br><small class="muted">${s.ay} ayahs</small></b>${it?`<span class="tag ${it.st==='memorized'?'lv':''}">${it.st==='memorized'?'Memorized':'Learning'}</span>`:`<button class="btn sm" data-add="${s.n}">Start learning</button>`}</div>`}).join('');
  $$('[data-add]',qb).forEach(b=>b.onclick=()=>{p.quran[b.dataset.add]={st:'learning',done:0,step:0,due:null};save();draw();toast('Added to Learning now')})};
 $('#sq').oninput=e=>{ui.q=e.target.value;draw()};draw();
};

// ---------- Stories ----------
const ERAS=['The Prophet’s time','The early caliphs','The Golden Age','The Middle Ages','The Ottoman era','Modern times'];
const SLV={little:{n:'Read-aloud',a:'ages 4–7',wpm:100},young:{n:'Young reader',a:'ages 8–11',wpm:140},older:{n:'Older reader',a:'ages 12+',wpm:200}};
const childLevel=p=>p.storyLevel||(['little','young','older','older'][bandOf(p.grade)]);
const levelsFor=p=>SES.parent||p.role==='parent'?['little','young','older']:['little','young','older'].slice(0,['little','young','older'].indexOf(childLevel(p))+1);
const words=t=>t.split(/\s+/).length;
VIEWS.stories=app=>{
 const p=P();if(!p)return go('who',{},false,true);
 const ui=SES.ui.stories=SES.ui.stories||{q:'',set:'muslims'};ui.set=ui.set||'muslims';const lv=SES.parent||p.role==='parent'?'young':childLevel(p);
 const SET=ui.set==='prophets'?PROPHETS:STORIES;
 const segH=`<div class="seg" style="margin-bottom:12px"><button data-set="muslims" class="${ui.set==='muslims'?'on':''}">Great Muslims</button><button data-set="prophets" class="${ui.set==='prophets'?'on':''}">Prophets</button><button data-set="sports" class="${ui.set==='sports'?'on':''}">Sports & Health</button></div>`;
 if(ui.set==='sports'){app.innerHTML=segH+'<h1>Sports & Health</h1><div id="spv"></div>';$$('[data-set]',app).forEach(b=>b.onclick=()=>{ui.set=b.dataset.set;VIEWS.stories(app)});VIEWS.sports($('#spv'));return}
 app.innerHTML=`${segH}<h1>${ui.set==='prophets'?'Stories of the Prophets':'Stories of great Muslims'}</h1><p class="muted" style="max-width:640px">${ui.set==='prophets'?'All 25 prophets named in the Quran, from Adam to Muhammad ﷺ.':'From the Prophet ﷺ to our own times.'} ${SES.parent||p.role==='parent'?'Parents can open every reading level to read aloud together.':`Written for ${SLV[lv].n.toLowerCase()}s (${SLV[lv].a}).`}</p>
 <input type="search" id="sq" placeholder="Search by name or place" value="${esc(ui.q)}"><div id="sl"></div>`;
 $$('[data-set]',app).forEach(b=>b.onclick=()=>{ui.set=b.dataset.set;VIEWS.stories(app)});
 const kidOff=p.role==='child'?(p.storyOff||[]):[];
 const draw=()=>{const q=ui.q.trim().toLowerCase();const list=SET.filter(s=>!kidOff.includes(s.id)).filter(s=>!q||(s.name+' '+s.place+' '+s.era).toLowerCase().includes(q));
  $('#sl').innerHTML=(ui.set==='prophets'?['Prophets']:ERAS).map(e=>{const xs=list.filter(s=>s.era===e);if(!xs.length)return'';return `<div class="sec"><h2>${e}</h2></div><div class="grid">${xs.map(s=>`<button class="act" data-s="${s.id}"><img class="cov" src="art/cv-${s.id}.webp" loading="lazy" alt=""><b>${esc(s.name)}</b><small>${esc(s.years)} · ${esc(s.place)}</small><span class="meta"><span class="tag lv">${Math.max(1,Math.round(words(s[lv])/SLV[lv].wpm))} min read</span><span class="tag">${SLV[lv].n}</span>${rec(p).storyDone&&rec(p).storyDone.includes(s.id)?'<span class="tag">Read today</span>':''}</span></button>`).join('')}</div>`}).join('')||'<div class="empty">No stories match.</div>';
  $$('[data-s]',app).forEach(b=>b.onclick=()=>go('story',{id:b.dataset.s}))};
 $('#sq').oninput=e=>{ui.q=e.target.value;draw()};draw();
};
VIEWS.story=(app,{id})=>{
 const p=P(),s=STORIES.find(x=>x.id===id)||PROPHETS.find(x=>x.id===id);if(!s)return back();
 const lvs=levelsFor(p);const ui=SES.ui.story=SES.ui.story||{fs:19};let lv=ui.lv&&lvs.includes(ui.lv)?ui.lv:lvs[lvs.length-1];
 const draw=()=>{const txt=s[lv];
  app.innerHTML=`<article><p class="small muted" style="margin:0">${esc(s.era)} · ${esc(s.place)}</p><h1>${esc(s.name)}</h1><p class="muted">${esc(s.years)}</p><img class="cvb" src="art/cv-${s.id}.webp" alt="">
  ${lvs.length>1?`<div class="seg" style="margin-bottom:12px">${lvs.map(l=>`<button data-l="${l}" class="${l===lv?'on':''}">${SLV[l].n}</button>`).join('')}</div>`:''}
  <div class="row" style="margin-bottom:14px"><span class="tag lv">${words(txt)} words · about ${Math.max(1,Math.round(words(txt)/SLV[lv].wpm))} min</span><span class="tag">${SLV[lv].a}</span><button class="btn sm" id="fm" aria-label="smaller text">A−</button><button class="btn sm" id="fp" aria-label="larger text">A+</button></div>
  <div class="story card" style="--fs:${ui.fs}px">${txt.split('\n\n').map(x=>`<p>${esc(x)}</p>`).join('')}</div>
  <div class="note" style="margin-top:16px"><b>Talk about it:</b> ${esc(s.talk[lv])}</div>
  <div class="row" style="margin-top:16px"><button class="btn pri" id="fin">I finished reading</button></div></article>`;
  $$('[data-l]',app).forEach(b=>b.onclick=()=>{lv=ui.lv=b.dataset.l;draw()});
  $('#fm').onclick=()=>{ui.fs=Math.max(15,ui.fs-2);draw()};$('#fp').onclick=()=>{ui.fs=Math.min(28,ui.fs+2);draw()};
  $('#fin').onclick=()=>{const r=rec(p);r.storyDone=r.storyDone||[];const k=s.id+':'+lv;if(r.storyDone.includes(k)){toast('Already counted today');return}r.storyDone.push(k);if(!r.storyDone.includes(s.id))r.storyDone.push(s.id);r.stories++;award(p,1);missionMark(p,'stories');save();toast('+1 star for reading!')}};
 draw();
};

// ---------- Toy Goals ----------
const money=c=>'$'+(c/100).toFixed(2);
const needStars=(p,c)=>Math.ceil(c*p.rate/100);
VIEWS.goals=app=>{
 const p=P();if(!p)return go('who',{},false,true);
 if(p.role==='parent'){app.innerHTML=`<h1>Toy Goals</h1><p class="muted">Children suggest a toy; you approve the exact toy and price and choose how many stars each dollar costs.</p><button class="btn pri" id="pg">Manage toy goals</button>`;$('#pg').onclick=()=>SES.parent?go('p-goals'):go('pin',{to:'p-goals'});return}
 if(!p.goalsOn){app.innerHTML='<div class="empty">Toy Goals is turned off for this profile.</div>';return}
 const g=p.goal;
 app.innerHTML=`<h1>My Toy Goal</h1>${g?`<div class="card"><p class="small muted" style="margin:0">${g.status==='approved'?'Approved goal':'Waiting for a parent to approve'}</p><h2>${esc(g.toy)}</h2><p>${money(g.cents)}</p>
  ${g.status==='approved'?(()=>{const need=needStars(p,g.cents),left=Math.max(0,need-p.stars);return `<div class="kv"><div><b>${p.stars.toLocaleString()}</b><span>Stars now</span></div><div><b>${need.toLocaleString()}</b><span>Stars needed</span></div><div><b>${left.toLocaleString()}</b><span>Stars to go</span></div></div><div class="bar"><i style="width:${Math.min(100,p.stars/need*100)}%"></i></div>${left===0?'<p class="fb ok">You reached your goal! Show a parent.</p>':''}`})():'<p class="muted">A parent will check the toy and the price.</p>'}
  <button class="btn" id="ch" style="margin-top:12px">Change my goal</button></div>`:''}
 <form class="card" id="gf" style="margin-top:14px;${g?'display:none':''}"><h3>Suggest a toy</h3><label for="gt">Toy name</label><input type="text" id="gt" required maxlength="80"><label for="gp">Price ($)</label><input type="number" id="gp" min="1" step="0.01" required>
 <p class="small muted">Ask a parent to look for ideas with you. Changing the toy or price needs a parent’s approval again.</p><button class="btn pri">Send to parent</button></form>`;
 if($('#ch'))$('#ch').onclick=()=>{$('#gf').style.display='';$('#ch').remove()};
 $('#gf').onsubmit=e=>{e.preventDefault();const cents=Math.round(parseFloat($('#gp').value)*100);if(!(cents>0))return;p.goal={toy:$('#gt').value.trim(),cents,status:'pending'};save();toast('Sent to your parent');VIEWS.goals(app)};
};

// ---------- Parent Tools ----------
function guard(app){if(!SES.parent){go('pin',{to:CUR.v},false);return false}return true}
const kids=()=>S.profiles.filter(p=>p.role==='child');
function kidPicker(app,cb,includeParent){const list=includeParent?S.profiles:kids();SES.ui.pk=list.some(k=>k.id===SES.ui.pk)?SES.ui.pk:(list[0]||{}).id;
 const h=`<div class="seg" style="margin:8px 0 16px">${list.map(k=>`<button data-pk="${k.id}" class="${k.id===SES.ui.pk?'on':''}">${esc(k.name)}</button>`).join('')}</div>`;
 return{h,bind(){$$('[data-pk]',app).forEach(b=>b.onclick=()=>{SES.ui.pk=b.dataset.pk;cb()})},k:byId(SES.ui.pk)}}
VIEWS.parent=app=>{if(!guard(app))return;
const PICO={'p-profiles':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="4"/><circle cx="22" cy="13" r="3"/><path d="M4 26c0-4 3-7 7-7s7 3 7 7M18 26c0-3 2-5.5 5-5.5s5 2.5 5 5.5"/></svg>','p-limits':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="17" r="10"/><path d="M16 11v6l4 2M13 4h6"/></svg>','p-mission':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8l2 2 4-4M6 17l2 2 4-4M6 26l2 2 4-4M16 8h10M16 17h10M16 26h10"/></svg>','p-salah':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4v3M8 27V15a8 8 0 0 1 16 0v12M5 27h22M13 27v-6a3 3 0 0 1 6 0v6"/></svg>','p-goals':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h22v5H5zM7 17h18v10H7zM16 12v15M16 12c-2-5-7-6-7-3s4 3 7 3c3 0 7 0 7-3s-5-2-7 3"/></svg>','p-reports':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 27h22M8 27V17M14 27V10M20 27v-6M26 27V6"/></svg>','p-flags':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 28V5M7 6h16l-3 5 3 5H7"/></svg>','p-settings':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="4"/><path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.8 2.8M22.4 22.4l2.8 2.8M6.8 25.2l2.8-2.8M22.4 9.6l2.8-2.8"/></svg>','feedback':'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6h22v15H14l-6 5.5V21H5z"/><path d="M10 12h12M10 16h8"/></svg>',quran:MOT.Quran};
 const T=[['p-profiles','Children & approvals','Add children, set age, grade and language, and choose what they can open.'],['p-limits','Play limits & narration','Play hours, daily minutes and narration.'],['p-mission','Today’s Mission','Choose up to five daily activities per child.'],['quran','Family Quran','Your own practice and each child’s progress, in one place.'],['p-salah','Salah reminders','Turn prayer-time reminders on or off and approve the message.'],['p-goals','Toy goals','Approve toys and set the star rate.'],['p-reports','Reports','Daily and weekly progress, every question answered, CSV.'],['p-flags','Reported questions','Questions you flagged as wrong or unclear.'],['p-settings','Settings','Voices, backup & restore, parent PIN.'],['feedback','Send feedback','Tell us what to improve.']];
 const pend=kids().filter(k=>k.goal&&k.goal.status==='pending').length;
 app.innerHTML=`<h1>Parent Tools</h1><p class="muted">You’re signed in as the parent. You can also play from your own profile using the Play tab.</p>
 <div class="grid">${T.map(([v,t,d])=>`<button class="act" data-v="${v}" style="min-height:130px"><span class="mot">${PICO[v]||''}</span><b>${t}</b><small>${d}</small>${v==='p-goals'&&pend?`<span class="meta"><span class="tag lv">${pend} waiting</span></span>`:''}</button>`).join('')}</div>`;
 $$('[data-v]',app).forEach(b=>b.onclick=()=>go(b.dataset.v));
};
VIEWS['p-profiles']=app=>{if(!guard(app))return;
 const draw=()=>{const kp=kidPicker(app,draw,true);const k=kp.k;
  if(!k.apInit&&k.role==='child'){Object.keys(ACT).forEach(id=>k.ap[id]=true);k.apInit=true}
  const sel={...k.ap};
  const groups=SUBJ_ORDER.map(s=>[s,Object.entries(ACT).filter(([,a])=>a.subj===s)]).filter(([,x])=>x.length);
  app.innerHTML=`<h1>Children & what they can open</h1>${kp.h}
  <form class="card" id="pf"><div class="two"><div><label for="nm">Name</label><input id="nm" type="text" value="${esc(k.name)}" maxlength="30"></div><div><label for="ag">Age</label><input id="ag" type="number" min="3" max="99" value="${k.age}"></div>
  <div><label for="gr">Grade <small class="muted" id="sug"></small></label><select id="gr">${[...Array(14).keys()].map(g=>`<option value="${g}" ${g===k.grade?'selected':''}>${gradeName(g)}</option>`).join('')}</select></div>
  <div><label for="lg">Language</label><select id="lg">${Object.entries(LANGS).map(([c,n])=>`<option value="${c}" ${c===k.lang?'selected':''}>${n}</option>`).join('')}</select></div>
  ${k.role==='child'?`<div style="grid-column:1/-1"><label>Colors for ${esc(k.name)}’s screens</label><div class="row" id="thm">${Object.entries(KID_THEMES).map(([c,[n,a2,b2]])=>`<label class="sw"><input type="radio" name="thm" value="${c}" ${(k.theme||'afia')===c?'checked':''}><span style="background:linear-gradient(135deg,${b2} 50%,${a2} 50%)"></span>${n}</label>`).join('')}</div><p class="small muted" style="margin:4px 0 0">Only changes what ${esc(k.name)} sees. Parent pages keep the Afia colors.</p></div>`:''}
  <div><label for="slv">Story reading level</label><select id="slv"><option value="">Match grade</option>${Object.entries(SLV).map(([c,v])=>`<option value="${c}" ${k.storyLevel===c?'selected':''}>${v.n} (${v.a})</option>`).join('')}</select></div></div>
  ${k.role==='child'?`<h3 style="margin-top:20px">What ${esc(k.name)} can open</h3><p class="small muted" style="margin-top:0">Children only see activities that are on <b>and</b> fit their age — plus anything you star for them. Tip: you can also tap ☆ on any activity while browsing.</p>
  <div class="row" style="margin-bottom:10px"><button type="button" class="btn sm" data-b="age">Turn on everything for age ${k.age}</button><button type="button" class="btn sm" data-b="clear">Turn everything off</button></div>
  <div id="apl">${groups.map(([s,xs])=>`<details class="apg"><summary><b>${CAT_INFO[s]?CAT_INFO[s][0]:s}</b><span class="small muted" data-cnt="${s}"></span><label class="small" style="margin:0 0 0 auto;display:flex;gap:6px;align-items:center" onclick="event.stopPropagation()"><input type="checkbox" data-all="${s}"> All</label></summary><div class="apl">${xs.map(([id,a])=>`<label><input type="checkbox" data-a="${id}" data-s="${s}" ${sel[id]?'checked':''}><span>${esc(a.title)} <span class="tag">${ageLabel(a)}</span>${(k.starred||[]).includes(id)?' <span class="tag lv">★ starred</span>':''}${fitsAge(k,a)?'':' <span class="tag">not shown at age '+k.age+'</span>'}</span></label>`).join('')}</div></details>`).join('')}</div>
  <details class="apg"><summary><b>Stories ${esc(k.name)} can read</b><span class="small muted" style="margin-left:6px">${[...STORIES,...PROPHETS].filter(x=>!(k.storyOff||[]).includes(x.id)).length} of ${STORIES.length+PROPHETS.length} on</span></summary><div class="apl">${[...STORIES,...PROPHETS].map(x=>`<label><input type="checkbox" data-st="${x.id}" ${(k.storyOff||[]).includes(x.id)?'':'checked'}><span>${esc(x.name)}</span></label>`).join('')}</div></details>
  <p class="small muted">Quran surahs for ${esc(k.name)} are chosen in Family Quran (Quran tab).</p>`:'<p class="muted small" style="margin-top:12px">The parent profile can open every activity.</p>'}
  <div class="row" style="margin-top:16px;position:sticky;bottom:86px;background:var(--card);padding:10px 0;border-top:1px solid var(--line)"><button class="btn pri">Save changes</button>${k.role==='child'?'<button type="button" class="btn" id="del">Remove child</button>':''}</div></form>
  <button class="btn" id="add" style="margin-top:14px">+ Add a child</button>`;
  kp.bind();
  const upd=()=>{const sg=suggestGrade(+$('#ag').value||0);$('#sug').textContent=`(suggested for age: ${gradeName(sg)})`};$('#ag').oninput=upd;upd();
  const cnt=()=>groups.forEach(([sj,xs])=>{const n=xs.filter(([id])=>sel[id]).length;const el=$(`[data-cnt="${sj}"]`,app);if(el)el.textContent=` · ${n} of ${xs.length} on`;const al=$(`[data-all="${sj}"]`,app);if(al)al.checked=n===xs.length});
  $$('[data-a]',app).forEach(c=>c.onchange=()=>{sel[c.dataset.a]=c.checked;cnt()});
  $$('[data-all]',app).forEach(c=>c.onchange=()=>{groups.find(g=>g[0]===c.dataset.all)[1].forEach(([id])=>sel[id]=c.checked);$$(`[data-s="${c.dataset.all}"]`,app).forEach(x=>x.checked=c.checked);cnt()});cnt();
  $$('[data-b]',app).forEach(b=>b.onclick=()=>{const m=b.dataset.b;Object.keys(ACT).forEach(id=>{const a=ACT[id];if(a.subj==='Quran')return;
    if(m==='clear')sel[id]=false;else if(m==='age'){const[lo,hi]=a.ages||[3,99];sel[id]=k.age>=lo&&k.age<=hi}});
   $$('[data-a]',app).forEach(c=>c.checked=!!sel[c.dataset.a]);cnt();toast('Ready — tap Save to keep it')});
  $('#pf').onsubmit=e=>{e.preventDefault();k.name=$('#nm').value.trim()||k.name;k.age=+$('#ag').value||k.age;k.grade=+$('#gr').value;k.lang=$('#lg').value;k.storyLevel=$('#slv').value||null;if(k.role==='child'){const t=app.querySelector('input[name=thm]:checked');if(t)k.theme=t.value}if(k.role==='child'){k.ap=sel;k.ap.quizquran=true;k.apInit=true;k.storyOff=$$('[data-st]',app).filter(c=>!c.checked).map(c=>c.dataset.st)}save();toast('Saved');draw()};
  if($('#del'))$('#del').onclick=()=>{const b=$('#del');if(b.dataset.c){S.profiles=S.profiles.filter(x=>x!==k);save();SES.ui.pk=null;draw()}else{b.dataset.c=1;b.textContent='Tap again to remove '+k.name}};
  $('#add').onclick=()=>{const n=mkProfile('New child',7,2,'en','child');S.profiles.push(n);SES.ui.pk=n.id;save();draw()};
 };draw()};
const TZS=['America/New_York','America/Chicago','America/Denver','America/Los_Angeles','Europe/London','Europe/Istanbul','Europe/Moscow','Asia/Tashkent','Asia/Riyadh','Asia/Dubai'];
VIEWS['p-limits']=app=>{if(!guard(app))return;
 const draw=()=>{const kp=kidPicker(app,draw,true);const k=kp.k;const tzs=[...new Set([k.tz,...TZS])];
  app.innerHTML=`<h1>Play limits & narration</h1>${kp.h}<form class="card" id="lf">
  ${k.role==='child'?`<div class="tog"><span><b>Play-hours window</b><br><small class="muted">Overnight windows work too, e.g. 20:00–07:00.</small></span><input type="checkbox" id="ho" ${k.hoursOn?'checked':''}></div>
  <div class="two"><div><label for="fr">From</label><input type="time" id="fr" value="${k.from}"></div><div><label for="to">To</label><input type="time" id="to" value="${k.to}"></div>
  <div><label for="tz">Time zone</label><select id="tz">${tzs.map(z=>`<option ${z===k.tz?'selected':''}>${z}</option>`).join('')}</select></div>
  <div><label for="cp">Daily minutes (0 = no cap)</label><input type="number" id="cp" min="0" max="600" value="${k.cap}"></div></div>
  <div class="tog"><span><b>Quran time counts toward the daily cap</b></span><input type="checkbox" id="qc" ${k.quranCounts?'checked':''}></div>`:'<p class="muted small">Limits apply to children. You can still mute narration for your own profile.</p>'}
  <div class="tog"><span><b>Mute game narration</b><br><small class="muted">Hides Listen buttons in games, lessons and stories for this profile.</small></span><input type="checkbox" id="mu" ${k.muted?'checked':''}></div>
  <button class="btn pri" style="margin-top:14px">Save</button><p class="small muted">Today so far: ${Math.round(rec(k).sec/60)} min play, ${Math.round(rec(k).qsec/60)} min Quran.</p></form>`;
  kp.bind();
  $('#lf').onsubmit=e=>{e.preventDefault();if(k.role==='child'){k.hoursOn=$('#ho').checked;k.from=$('#fr').value||k.from;k.to=$('#to').value||k.to;k.tz=$('#tz').value;k.cap=Math.max(0,+$('#cp').value||0);k.quranCounts=$('#qc').checked}k.muted=$('#mu').checked;save();toast('Saved')}};
 draw()};
const groupOpts=opts=>{const m={};opts.forEach(id=>{const g=ACT[id]?ACT[id].subj:'Quran & stories';(m[g]=m[g]||[]).push(id)});return[...SUBJ_ORDER,'Quran & stories'].filter(g=>m[g]).map(g=>[g,m[g]])};
VIEWS['p-mission']=app=>{if(!guard(app))return;
 const draw=()=>{const kp=kidPicker(app,draw);const k=kp.k;if(!k){app.innerHTML='<div class="empty">Add a child first.</div>';return}
  const opts=[...Object.keys(ACT).filter(id=>allowed(k,id)&&ACT[id].subj!=='Quran'),...(k.quranOK?['quran']:[]),'stories'];let sel=[...k.mission.acts.filter(x=>opts.includes(x))];
  app.innerHTML=`<h1>Today’s Mission</h1>${kp.h}<form class="card" id="mf"><div class="tog"><span><b>Show Today’s Mission</b><br><small class="muted">The same plan repeats daily and resets at midnight in ${esc(k.tz)}.</small></span><input type="checkbox" id="on" ${k.mission.on?'checked':''}></div>
  <p class="small muted">Choose up to five approved activities. <b id="cnt">${sel.length}</b>/5 chosen.</p><div class="apl">${groupOpts(opts).map(([g,ids])=>`<div class="apl-h">${esc(CAT_INFO[g]?CAT_INFO[g][0]:g)}</div>`+ids.map(id=>`<label><input type="checkbox" data-m="${id}" ${sel.includes(id)?'checked':''}>${esc(actTitle(id))}</label>`).join('')).join('')}</div>
  <button class="btn pri" style="margin-top:14px">Save mission</button></form>`;
  kp.bind();
  $$('[data-m]',app).forEach(c=>c.onchange=()=>{if(c.checked){if(sel.length>=5){c.checked=false;toast('Five activities at most');return}sel.push(c.dataset.m)}else sel=sel.filter(x=>x!==c.dataset.m);$('#cnt').textContent=sel.length});
  $('#mf').onsubmit=e=>{e.preventDefault();k.mission={on:$('#on').checked,acts:sel};save();toast('Mission saved')}};
 draw()};
VIEWS['p-quran']=app=>{if(!guard(app))return;
 const ui=SES.ui.pq=SES.ui.pq||{q:''};
 const draw=()=>{const kp=kidPicker(app,draw);const k=kp.k;if(!k){app.innerHTML='<div class="empty">Add a child first.</div>';return}const today=dayKey(k);
  const items=Object.entries(k.quran).map(([n,v])=>({s:SURAHS[n-1],...v}));
  app.innerHTML=`<h1>Quran</h1>${kp.h}<div class="card"><div class="tog" style="border:0;padding-top:0"><span><b>Quran practice approved</b><br><small class="muted">Shows the Quran tab and Quran Questions for ${esc(k.name)}.</small></span><input type="checkbox" id="qok" ${k.quranOK?'checked':''}></div></div>
  <div class="sec"><h2>${esc(k.name)}’s surahs</h2></div><p class="small muted">Only you can mark ayahs as memorized — playback and practice time never count as memorization. Once a surah is memorized, reviews are scheduled after 1, 3, 7, 14, 30 and 60 days.</p>
  ${items.length?items.map(x=>`<div class="qrow" style="flex-wrap:wrap"><span class="qn">${x.s.n}</span><b>${x.s.name} <small class="muted">· ${x.s.ay} ayahs · ${x.st==='memorized'?'memorized, next review '+(x.due||'—'):'learning'}</small></b>
   <label style="margin:0;display:flex;align-items:center;gap:6px;font-weight:600">Memorized ayahs <input type="number" min="0" max="${x.s.ay}" value="${x.done||0}" data-dn="${x.s.n}" style="width:90px;min-height:40px"></label>
   ${x.st==='memorized'?`<button class="btn sm" data-nw="${x.s.n}">Needs more review</button>`:`<button class="btn sm pri" data-mm="${x.s.n}">Mark memorized</button>`}<button class="btn sm" data-rm="${x.s.n}">Remove</button></div>`).join(''):'<p class="muted">No surahs yet. Add one below.</p>'}
  <div class="sec"><h2>Add a surah</h2></div><input type="search" id="sq" placeholder="Search surahs" value="${esc(ui.q)}"><div id="sl"></div>`;
  kp.bind();
  $('#qok').onchange=e=>{k.quranOK=e.target.checked;save();toast('Saved')};
  $$('[data-dn]',app).forEach(i=>i.onchange=()=>{const it=k.quran[i.dataset.dn];it.done=Math.max(0,Math.min(SURAHS[i.dataset.dn-1].ay,+i.value||0));save();toast('Saved')});
  $$('[data-mm]',app).forEach(b=>b.onclick=()=>{const it=k.quran[b.dataset.mm];it.st='memorized';it.done=SURAHS[b.dataset.mm-1].ay;it.step=0;it.due=addDays(today,1);save();draw()});
  $$('[data-nw]',app).forEach(b=>b.onclick=()=>{const it=k.quran[b.dataset.nw];it.step=0;it.due=addDays(today,1);save();toast('Review set for tomorrow')});
  $$('[data-rm]',app).forEach(b=>b.onclick=()=>{delete k.quran[b.dataset.rm];save();draw()});
  const dl=()=>{const q=ui.q.trim().toLowerCase();$('#sl').innerHTML=q?SURAHS.filter(s=>s.name.toLowerCase().includes(q)||String(s.n)===q).slice(0,12).map(s=>`<div class="qrow"><span class="qn">${s.n}</span><b>${s.name}</b>${k.quran[s.n]?'<span class="tag">Added</span>':`<button class="btn sm" data-ad="${s.n}">Add</button>`}</div>`).join(''):'';
   $$('[data-ad]',app).forEach(b=>b.onclick=()=>{k.quran[b.dataset.ad]={st:'learning',done:0,step:0,due:null};save();draw()})};
  $('#sq').oninput=e=>{ui.q=e.target.value;dl()};dl()};
 draw()};
VIEWS['p-goals']=app=>{if(!guard(app))return;
 const draw=()=>{const kp=kidPicker(app,draw);const k=kp.k;if(!k){app.innerHTML='<div class="empty">Add a child first.</div>';return}const g=k.goal;
  app.innerHTML=`<h1>Toy goals</h1>${kp.h}<form class="card" id="gf"><div class="tog" style="padding-top:0"><span><b>Show Toy Goals</b></span><input type="checkbox" id="on" ${k.goalsOn?'checked':''}></div>
  <label for="rt">Stars per $1 — you decide</label><input type="number" id="rt" min="1" max="1000" value="${k.rate}"><p class="small muted">At this rate a $20 toy needs <b id="ex">${needStars(k,2000).toLocaleString()}</b> stars. ${esc(k.name)} has ${k.stars.toLocaleString()} stars.</p>
  <button class="btn pri">Save</button></form>
  <div class="card" style="margin-top:14px">${g?`<p class="small muted" style="margin:0">${g.status==='pending'?'Waiting for your approval':'Approved'}</p><h2>${esc(g.toy)}</h2><p>${money(g.cents)} · needs ${needStars(k,g.cents).toLocaleString()} stars</p>
   <div class="two"><div><label for="et">Toy</label><input type="text" id="et" value="${esc(g.toy)}"></div><div><label for="ep">Price ($)</label><input type="number" id="ep" step="0.01" min="1" value="${(g.cents/100).toFixed(2)}"></div></div>
   <div class="row" style="margin-top:12px"><button class="btn pri" id="ap">Approve this toy and price</button><button class="btn" id="dc">Decline</button></div><p class="small muted">There’s no checkout here — you handle any purchase yourself.</p>`:'<p class="muted">No toy suggested yet.</p>'}</div>`;
  kp.bind();
  $('#rt').oninput=e=>{const r=Math.max(1,+e.target.value||1);$('#ex').textContent=Math.ceil(2000*r/100).toLocaleString()};
  $('#gf').onsubmit=e=>{e.preventDefault();k.goalsOn=$('#on').checked;k.rate=Math.max(1,+$('#rt').value||10);save();toast('Saved');draw()};
  if(g){$('#ap').onclick=()=>{g.toy=$('#et').value.trim()||g.toy;g.cents=Math.round(parseFloat($('#ep').value)*100)||g.cents;g.status='approved';save();toast('Approved');draw()};$('#dc').onclick=()=>{k.goal=null;save();draw()}}};
 draw()};
function summarize(p,keys){const t={sec:0,qsec:0,tasks:0,stars:0,first:0,graded:0,subj:{},skills:{},q:{sessions:0,reviews:0,surahs:new Set()},stories:0,mission:new Set()};
 keys.forEach(k=>{const r=S.days[k]&&S.days[k][p.id];if(!r)return;['sec','qsec','tasks','stars','first','graded','stories'].forEach(f=>t[f]+=r[f]||0);
  for(const[s,v]of Object.entries(r.subj)){t.subj[s]=t.subj[s]||{c:0,a:0};t.subj[s].c+=v.c;t.subj[s].a+=v.a}
  for(const[s,v]of Object.entries(r.skills)){t.skills[s]=t.skills[s]||{c:0,a:0};t.skills[s].c+=v.c;t.skills[s].a+=v.a}
  t.q.sessions+=r.quran.sessions;t.q.reviews+=r.quran.reviews;r.quran.surahs.forEach(x=>t.q.surahs.add(x));r.mission.forEach(x=>t.mission.add(x))});return t}
const mins=s=>s<60&&s>0?'<1':String(Math.round(s/60));
function weekly(keys){const lines=[`Little Language Club — family week ending ${keys[0]}`,''];
 S.profiles.forEach(p=>{const t=summarize(p,keys);const q=qStats(p);const acc=t.graded?Math.round(t.first/t.graded*100)+'%':'—';
  const sk=Object.entries(t.skills).filter(([,v])=>v.a>=3).sort((a,b)=>b[1].c/b[1].a-a[1].c/a[1].a);let sal=0,ak=0,du=0;keys.forEach(d=>{const r=S.days[d]&&S.days[d][p.id];if(r){if(r.salah){sal+=r.salah.shown.length;ak+=r.salah.ack.length}if(r.duas)du+=r.duas.length}});
  lines.push(`${p.role==='parent'?p.name+' (parent)':p.name} — ${gradeName(p.grade)}`);
  lines.push(`• Learning: ${Math.round(t.sec/60)} min, ${t.tasks} tasks, ${t.stars} stars, first-try ${acc}`);
  if(sk.length)lines.push(`• Strongest: ${sk[0][0]} · Practise next: ${sk[sk.length-1][0]}`);
  lines.push(`• Quran: ${q.mem.length}/114 surahs known, ${q.learning.length} learning, ${t.q.reviews} reviews, ${Math.round(t.qsec/60)} min practice`);
  if(du)lines.push(`• Duas said: ${du}`);if(t.stories)lines.push(`• Stories read: ${t.stories}`);if(sal)lines.push(`• Salah reminders: ${sal} shown, ${ak} tapped OK`);lines.push('')});
 const txt=lines.join('\n');return `<div class="card" style="margin-bottom:14px;border-color:var(--brass)"><h2 style="margin-bottom:6px">Weekly family summary</h2><p class="small muted" style="margin-top:0">Ready to copy and send — for example to your spouse every Friday.</p><textarea id="wk" rows="9" readonly style="font-size:14px">${esc(txt)}</textarea><button class="btn sm pri" id="wkc" style="margin-top:8px">Copy summary</button></div>`}
VIEWS['p-reports']=app=>{if(!guard(app))return;
 const ui=SES.ui.rep=SES.ui.rep||{d:dayKey(S.profiles[0]),m:'day'};
 const draw=()=>{const keys=ui.m==='day'?[ui.d]:[...Array(7).keys()].map(i=>addDays(ui.d,-i));
  const card=p=>{const t=summarize(p,keys);const acc=t.graded?Math.round(t.first/t.graded*100)+'%':'—';const sk=Object.entries(t.skills).filter(([,v])=>v.a>=3).sort((a,b)=>b[1].c/b[1].a-a[1].c/a[1].a);
   return `<div class="card" style="margin-bottom:14px"><h2>${esc(p.name)} <small class="muted" style="font-size:16px">${gradeName(p.grade)}</small></h2>
   <div class="kv"><div><b>${mins(t.sec)} min</b><span>Active play</span></div><div><b>${t.tasks}</b><span>Tasks</span></div><div><b>${t.stars}</b><span>Stars earned</span></div><div><b>${acc}</b><span>First-try accuracy</span></div><div><b>${mins(t.qsec)} min</b><span>Quran time</span></div><div><b>${t.stories}</b><span>Stories read</span></div></div>
   ${Object.keys(t.subj).length?`<p class="small" style="font-weight:800;margin:12px 0 4px">By subject</p>${Object.entries(t.subj).map(([s,v])=>`<div style="display:grid;grid-template-columns:minmax(0,9em) minmax(0,1fr) auto;gap:10px;align-items:center;font-size:14px;margin:4px 0"><span>${s}</span><div class="bar"><i style="width:${v.a?Math.round(v.c/v.a*100):0}%"></i></div><span style="white-space:nowrap">${v.c}/${v.a} first try</span></div>`).join('')}`:'<p class="muted small">No learning activity in this period.</p>'}
   ${sk.length?`<p class="small" style="margin-top:10px">${sk[0][1].c/sk[0][1].a>=.6?`<b>Strong:</b> ${sk[0][0]} (${sk[0][1].c}/${sk[0][1].a}) · `:''}<b>Practise next:</b> ${sk[sk.length-1][0]} (${sk[sk.length-1][1].c}/${sk[sk.length-1][1].a})</p>`:''}
   ${(()=>{const sh=[],ak=[];keys.forEach(d=>{const r=S.days[d]&&S.days[d][p.id];if(r&&r.salah){sh.push(...r.salah.shown);ak.push(...r.salah.ack)}});return sh.length?`<p class="small" style="margin:8px 0 0"><b>Salah reminders:</b> ${sh.length} shown (${[...new Set(sh)].join(', ')}), ${ak.length} tapped OK.</p>`:''})()}
   <p class="small" style="margin:8px 0 0"><b>Quran:</b> ${t.q.sessions} practice sessions, ${t.q.reviews} reviews${t.q.surahs.size?`, surahs: ${[...t.q.surahs].map(n=>SURAHS[n-1].name).join(', ')}`:''}. <span class="muted">Quran is kept out of academic scores.</span></p>
   ${(()=>{const ql=keys.flatMap(d=>((S.days[d]&&S.days[d][p.id]&&S.days[d][p.id].ql)||[]).map((x,i)=>({...x,d,i})));if(!ql.length)return'<p class="small muted" style="margin:8px 0 0">No questions answered in this period.</p>';
    return `<details class="qlog" style="margin-top:10px"><summary><b>Questions answered (${ql.length})</b> · ${ql.filter(x=>!x.ok||!x.first).length} needed another try or were wrong</summary>
    <div class="ql">${ql.map(x=>`<div class="qi ${x.ok&&x.first?'':'miss'}"><span class="qm">${x.ok&&x.first?'✓':x.ok?'↻':'✗'}</span><div><p class="qq">${esc(x.q)}</p><p class="small muted" style="margin:2px 0">${esc(ACT[x.act]?ACT[x.act].title:x.act)} · ${ui.m==='week'?x.d+' ':''}${x.at}${x.quiz?' · quiz':''}</p>
     <p class="small" style="margin:2px 0">${x.ok&&x.first?'Answered: ':'Answers given: '}<b>${esc(x.given)}</b>${x.ok&&x.first?'':` · Correct: <b style="color:var(--ok)">${esc(x.correct)}</b>`}</p>
     <button class="btn sm flag" data-f="${p.id}|${x.d}|${x.i}">${(S.flags||[]).some(f=>f.key===p.id+'|'+x.d+'|'+x.i)?'Reported':'Report a problem'}</button></div></div>`).join('')}</div></details>`})()}
   ${(()=>{const tot={};keys.forEach(d=>{const r=S.days[d]&&S.days[d][p.id];if(!r)return;Object.entries(r.actSec||{}).forEach(([k,s])=>tot[ACT[k]?ACT[k].title:k]=(tot[ACT[k]?ACT[k].title:k]||0)+s);Object.entries(r.tiny||{}).forEach(([k,s])=>{const n='Little Ones: '+((TCARDS.find(c=>c.id===k)||{}).n||k);tot[n]=(tot[n]||0)+s})});const top=Object.entries(tot).sort((a,b)=>b[1]-a[1]).slice(0,5);return top.length?`<p class="small" style="margin:8px 0 0"><b>Most played:</b> ${top.map(([n,s])=>`${esc(n)} (${mins(s)} min)`).join(' · ')}</p>`:''})()}
   ${p.mission.on?`<p class="small" style="margin:6px 0 0"><b>Mission:</b> ${[...t.mission].map(actTitle).join(', ')||'none completed'}</p>`:''}</div>`};
  const csv=['date,profile,grade,active_min,quran_min,tasks,stars,first_try,graded,stories,quran_sessions,quran_reviews'];
  keys.forEach(k=>S.profiles.forEach(p=>{const t=summarize(p,[k]);csv.push([k,'"'+p.name.replace(/"/g,'""')+'"',gradeName(p.grade),Math.round(t.sec/60),Math.round(t.qsec/60),t.tasks,t.stars,t.first,t.graded,t.stories,t.q.sessions,t.q.reviews].join(','))}));
  app.innerHTML=`<h1>Reports</h1><div class="row" style="margin-bottom:14px"><div class="seg"><button data-m="day" class="${ui.m==='day'?'on':''}">Daily</button><button data-m="week" class="${ui.m==='week'?'on':''}">Last 7 days</button></div><input type="date" id="dt" value="${ui.d}" style="max-width:200px" aria-label="Report date"></div>
  <p class="small muted">${ui.m==='day'?'Report for '+ui.d:'Week ending '+ui.d}. Idle and background time isn’t counted.</p>${ui.m==='week'?weekly(keys):''}${S.profiles.map(card).join('')}
  <details class="card"><summary style="font-weight:800;cursor:pointer">CSV export</summary><textarea id="csv" rows="6" readonly style="margin-top:10px;font-family:monospace;font-size:13px">${esc(csv.join('\n'))}</textarea><button class="btn sm" id="cp" style="margin-top:8px">Copy CSV</button></details>`;
  $$('.flag',app).forEach(b=>b.onclick=()=>{const key=b.dataset.f;if((S.flags||[]).some(f=>f.key===key))return;const[pid,d,i]=key.split('|');const x=S.days[d][pid].ql[+i];
   const box=document.createElement('form');box.className='flagbox';box.innerHTML=`<label>What’s wrong with this question?</label><div class="row">${['Wrong answer marked correct','Question is unclear','Not right for this age','Typo or translation','Other'].map((t,j)=>`<label class="chk"><input type="radio" name="fr" value="${t}" ${j?'':'checked'}> ${t}</label>`).join('')}</div><textarea rows="2" placeholder="Add a note (optional)"></textarea><div class="row" style="margin-top:6px"><button class="btn sm pri">Send report</button><button type="button" class="btn sm" data-x>Cancel</button></div>`;
   b.replaceWith(box);box.querySelector('[data-x]').onclick=draw;
   box.onsubmit=e=>{e.preventDefault();S.flags=S.flags||[];S.flags.push({key,date:d,child:byId(pid).name,grade:gradeName(byId(pid).grade),activity:ACT[x.act]?ACT[x.act].title:x.act,question:x.q,given:x.given,correct:x.correct,reason:box.querySelector('input:checked').value,note:box.querySelector('textarea').value.trim(),status:'open'});save();toast('Reported. Thank you!');draw()}});
  $$('[data-m]',app).forEach(b=>b.onclick=()=>{ui.m=b.dataset.m;draw()});$('#dt').onchange=e=>{if(e.target.value){ui.d=e.target.value;draw()}};
  if($('#wkc'))$('#wkc').onclick=async()=>{try{await navigator.clipboard.writeText($('#wk').value);toast('Summary copied')}catch(e){$('#wk').select();toast('Select all and copy')}};
  $('#cp').onclick=async()=>{try{await navigator.clipboard.writeText($('#csv').value);toast('CSV copied')}catch(e){$('#csv').select();toast('Select all and copy')}}};
 draw()};
VIEWS['p-flags']=app=>{if(!guard(app))return;const F=S.flags||[];
 const txt=F.map((f,i)=>`#${i+1} [${f.status}] ${f.date} · ${f.child} (${f.grade}) · ${f.activity}\nQuestion: ${f.question}\nAnswer given: ${f.given}\nMarked correct: ${f.correct}\nProblem: ${f.reason}${f.note?' — '+f.note:''}`).join('\n\n');
 app.innerHTML=`<h1>Reported questions</h1><p class="muted">Flag questions from the daily report. In the Afia app these go straight to the Afia team; in this preview, copy them and send them over.</p>
 ${F.length?F.map((f,i)=>`<div class="card" style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><span class="tag ${f.status==='open'?'lv':''}">${f.status==='open'?'Open':'Resolved'}</span><span class="small muted">${f.date} · ${esc(f.child)} · ${esc(f.activity)}</span></div>
  <p style="font-weight:800;margin:8px 0 4px">${esc(f.question)}</p><p class="small" style="margin:0">Answer given: ${esc(f.given)} · Marked correct: ${esc(f.correct)}</p><p class="small" style="margin:4px 0 8px"><b>${esc(f.reason)}</b>${f.note?' — '+esc(f.note):''}</p>
  <div class="row"><button class="btn sm" data-st="${i}">${f.status==='open'?'Mark resolved':'Reopen'}</button><button class="btn sm" data-rm="${i}">Delete</button></div></div>`).join('')+`<textarea id="ft" rows="6" readonly style="font-size:13px">${esc(txt)}</textarea><button class="btn sm" id="fc" style="margin-top:8px">Copy all reports</button>`
 :'<div class="empty">No reported questions. Open a daily report and tap “Report a problem” on any question.</div>'}`;
 $$('[data-st]',app).forEach(b=>b.onclick=()=>{const f=F[b.dataset.st];f.status=f.status==='open'?'resolved':'open';save();VIEWS['p-flags'](app)});
 $$('[data-rm]',app).forEach(b=>b.onclick=()=>{F.splice(+b.dataset.rm,1);save();VIEWS['p-flags'](app)});
 if($('#fc'))$('#fc').onclick=async()=>{try{await navigator.clipboard.writeText($('#ft').value);toast('Copied')}catch(e){$('#ft').select();toast('Select all and copy')}};
};
VIEWS['p-settings']=app=>{if(!guard(app))return;
 app.innerHTML=`<h1>Settings</h1>
 <div class="card"><h3>Read-aloud voices</h3><p class="small muted" style="margin-top:0">Pick the nicest voice installed on this device for each language. For much more natural voices on iPad or iPhone: Settings → Accessibility → Spoken Content → Voices → choose a language → download a voice marked <b>Premium</b> or <b>Enhanced</b>. Then come back here and pick it.</p><div id="vl"></div></div>
 <div class="card" style="margin-top:14px"><h3>Backup & restore</h3><p class="small muted" style="margin-top:0">Your family’s profiles, progress and reports are saved on this device. Make a backup now and then — for example once a week — and keep it in Notes or email it to yourself.</p>
  <div class="row"><button class="btn pri" id="bk1">Copy backup code</button><button class="btn" id="bk2">Save backup file</button></div>
  <details style="margin-top:12px"><summary style="font-weight:800;cursor:pointer">Restore from a backup</summary><p class="small muted">This replaces everything on this device with the backup.</p><textarea id="rc" rows="3" placeholder="Paste a backup code here"></textarea><div class="row" style="margin-top:8px"><button class="btn sm pri" id="rs1">Restore from code</button><label class="btn sm" style="margin:0">Choose backup file<input type="file" id="rf" accept=".json,.txt,application/json,text/plain" hidden></label></div><div class="fb" id="rm"></div></details></div>
 <form class="card" id="pn" style="margin-top:14px"><h3>Change parent PIN</h3><label for="n1">New PIN (4–12 digits)</label><input type="password" inputmode="numeric" id="n1" maxlength="12"><label for="n2">Repeat new PIN</label><input type="password" inputmode="numeric" id="n2" maxlength="12"><div class="fb" id="fb"></div><button class="btn pri">Save PIN</button></form>
 <div class="card" style="margin-top:14px"><h3>Start over</h3><p class="muted small">Erases this family’s profiles, stars and reports on this device, then lets you create a new family.</p><button class="btn" id="rs">Erase and start over</button></div>`;
 const vl=$('#vl');const drawV=()=>{loadVoices();S.voice=S.voice||{};vl.innerHTML=Object.entries(LANGS).map(([c,n])=>{const vs=VOICES.filter(v=>v.lang&&v.lang.toLowerCase().replace('_','-').startsWith(c));return `<div class="row" style="margin:8px 0"><b style="min-width:110px" class="${c==='ar'?'ar':''}">${n}</b>${vs.length?`<select data-vc="${c}" style="flex:1;min-width:160px"><option value="">Automatic (best available)</option>${vs.map(v=>`<option ${S.voice[c]===v.name?'selected':''}>${esc(v.name)}</option>`).join('')}</select><button type="button" class="btn sm" data-vt="${c}">Test</button>`:`<span class="small muted">No ${n} voice on this device yet.</span>`}</div>`}).join('');
  $$('[data-vc]',vl).forEach(s=>s.onchange=()=>{S.voice[s.dataset.vc]=s.value;save()});
  $$('[data-vt]',vl).forEach(b=>b.onclick=()=>say({en:'Assalamu alaikum! Shall we read a story?',uz:'Assalomu alaykum! Keling, ertak oʻqiymiz.',ru:'Ассаламу алейкум! Давай почитаем сказку.',ar:'السلام عليكم! هيا نقرأ قصة.'}[b.dataset.vt],b.dataset.vt))};
 drawV();setTimeout(drawV,800);
 const code=()=>{S.savedAt=Date.now();return 'LLC1:'+btoa(unescape(encodeURIComponent(JSON.stringify(S))))};
 $('#bk1').onclick=async()=>{const c=code();try{await navigator.clipboard.writeText(c);toast('Backup code copied — paste it into Notes')}catch(e){$('#rc').value=c;$('#rc').closest('details').open=true;$('#rc').select();toast('Select the code and copy it')}};
 $('#bk2').onclick=()=>{try{const b=new Blob([code()],{type:'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='little-language-club-backup-'+dayKey(S.profiles[0])+'.txt';document.body.appendChild(a);a.click();a.remove();toast('Backup file saved')}catch(e){toast('Saving files isn’t available here — use Copy backup code')}};
 const restore=txt=>{const m=$('#rm');try{txt=(txt||'').trim();if(!txt.startsWith('LLC1:'))throw 0;const data=JSON.parse(decodeURIComponent(escape(atob(txt.slice(5)))));if(!data.profiles||!data.pin)throw 0;S=data;save();m.className='fb ok';m.textContent='Restored!';SES.pid=null;SES.parent=false;setTimeout(()=>go('who',{},false,true),700)}catch(e){m.className='fb bad';m.textContent='That doesn’t look like a backup from this app.'}};
 $('#rs1').onclick=()=>restore($('#rc').value);$('#rf').onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>restore(rd.result);rd.readAsText(f)};
 $('#pn').onsubmit=e=>{e.preventDefault();const a=$('#n1').value,b=$('#n2').value;const fb=$('#fb');if(!/^\d{4,12}$/.test(a)){fb.className='fb bad';fb.textContent='Use 4 to 12 digits.';return}if(a!==b){fb.className='fb bad';fb.textContent='The PINs don’t match.';return}S.pin=a;save();fb.className='fb ok';fb.textContent='PIN updated.'};
 $('#rs').onclick=()=>{const b=$('#rs');if(!b.dataset.c){b.dataset.c=1;b.textContent='Tap again to erase everything';return}S=null;save();SES.pid=null;SES.parent=false;SES.ui={};go('setup',{},false,true)};
};
// ---------- ages ----------
Object.entries({"tiny": [2, 4], "firstletter": [4, 7], "umar": [5, 99], "letters": [3, 10], "tables": [7, 99], "clock": [5, 12], "hijri": [6, 99], "worldmap": [6, 99], "snake": [6, 99], "archery": [6, 99], "stack": [5, 99], "merge": [4, 99], "garage": [6, 99], "trails": [4, 14], "memory": [3, 99], "spelling": [4, 12], "balance": [5, 14], "bakery": [6, 13], "rocket": [5, 14], "market": [5, 14], "camel": [5, 12], "sudoku": [5, 99], "hanoi": [6, 99], "patterns": [3, 14], "timeline": [5, 99], "foodchain": [5, 12], "circuit": [6, 99], "plantlab": [6, 12], "mathpractice": [4, 99], "wordhunt": [3, 12], "readpractice": [5, 14], "quizmath": [5, 99], "quizscience": [4, 99], "quizreading": [5, 14], "quizlang": [6, 99], "quizquran": [4, 99]}).forEach(([id,a])=>{if(ACT[id])ACT[id].ages=a});
// ---------- boot ----------
// ---------- family setup (accounts on this device) ----------
VIEWS.setup=(app,prm)=>{
 SES.pid=null;SES.parent=false;updTop();
 const kidsF=SES.ui.setupKids=SES.ui.setupKids||[{name:'',age:''}];
 const draw=()=>{
 app.innerHTML=`<div style="max-width:620px;margin:0 auto"><h1>Welcome to Little Language Club</h1><p class="muted">Games, school practice, Quran memorization and stories for your children. Sign up in one minute: your name, a PIN, and your children. No email needed.</p>
 <form class="card" id="sf"><h3>Parent</h3><div class="two"><div><label for="pn">Your name</label><input type="text" id="pn" maxlength="30" required autocomplete="off"></div><input type="hidden" id="pa" value="35">
 <div><label for="p1">Parent PIN (4–12 digits)</label><input type="password" inputmode="numeric" id="p1" maxlength="12" required></div><div><label for="p2">Repeat PIN</label><input type="password" inputmode="numeric" id="p2" maxlength="12" required></div></div>
 <p class="small muted">The PIN keeps Parent Tools away from the children.</p>
 <h3 style="margin-top:18px">Children</h3><div id="kl">${kidsF.map((k,i)=>`<div class="two" style="align-items:end;margin-bottom:6px"><div><label for="kn${i}">Child’s name</label><input type="text" id="kn${i}" data-kn="${i}" value="${esc(k.name)}" maxlength="30"></div><div style="display:flex;gap:8px;align-items:end"><div style="flex:1"><label for="ka${i}">Age</label><input type="number" id="ka${i}" data-ka="${i}" min="2" max="18" value="${esc(k.age)}"></div>${kidsF.length>1?`<button type="button" class="btn sm" data-rk="${i}" aria-label="remove">✕</button>`:''}</div></div>`).join('')}</div>
 <button type="button" class="btn sm" id="ak">+ Add another child</button>
 <p class="small muted">We suggest a school grade from each age. You can change grade, language and approvals later in Parent Tools.</p>
 <div class="note" id="hn" style="margin:10px 0;display:none"><b>Screen-time guidance:</b> the American Academy of Pediatrics and the World Health Organization advise no screens before about 18 months–2 years (except video calls), and about 1 hour a day of good-quality content for ages 2–5, ideally with a parent.</div>
 <label class="chk" id="hl" style="display:none"><input type="checkbox" id="lim" checked> Limit children under 6 to 60 minutes a day (you can change this later)</label>
 <label class="chk"><input type="checkbox" id="qso" checked> Show Quran practice and Islamic stories to my children (you can choose specific surahs and stories later)</label>
 <div class="fb bad" id="sm"></div><button class="btn pri" style="width:100%">Create my family</button></form>
 ${prm.fromDemo?'':'<p style="text-align:center;margin-top:14px"><button class="btn" id="demo">Just look around with a sample family</button></p>'}
 <p class="small muted" style="text-align:center">Everything is saved on this device and browser only. Nothing is sent to a server, and we don’t ask for email addresses.</p></div>`;
 const hv=()=>{const y=kidsF.some(k=>+k.age&&+k.age<6);$('#hn').style.display=y?'':'none';$('#hl').style.display=y?'flex':'none'};$$('[data-kn]',app).forEach(i=>i.oninput=()=>kidsF[i.dataset.kn].name=i.value);$$('[data-ka]',app).forEach(i=>i.oninput=()=>{kidsF[i.dataset.ka].age=i.value;hv()});hv();
 const keep=f=>{const v=['pn','pa','p1','p2'].map(i=>$('#'+i).value);f();['pn','pa','p1','p2'].forEach((i,k)=>$('#'+i).value=v[k])};
 $$('[data-rk]',app).forEach(b=>b.onclick=()=>keep(()=>{kidsF.splice(+b.dataset.rk,1);draw()}));
 $('#ak').onclick=()=>{if(kidsF.length<8)keep(()=>{kidsF.push({name:'',age:''});draw()})};
 if($('#demo'))$('#demo').onclick=()=>{S=seed();save();go('who',{},false,true)};
 $('#sf').onsubmit=e=>{e.preventDefault();const m=$('#sm');const pn=$('#pn').value.trim(),a=$('#p1').value,b=$('#p2').value;
  if(!pn){m.textContent='Please enter your name.';return}if(!/^\d{4,12}$/.test(a)){m.textContent='The PIN must be 4 to 12 digits.';return}if(a!==b){m.textContent='The two PINs don’t match.';return}
  const ks=kidsF.filter(k=>k.name.trim());if(!ks.length){m.textContent='Add at least one child.';return}if(ks.some(k=>!(+k.age>=2&&+k.age<=18))){m.textContent='Each child needs an age between 2 and 18.';return}
  try{localStorage.removeItem(KEY)}catch(e){}
  const lim=$('#lim').checked,qso=$('#qso').checked;S={pin:a,fails:0,lockUntil:0,days:{},profiles:[mkProfile(pn,+$('#pa').value||35,13,'en','parent'),...ks.map(k=>{const c=mkProfile(k.name.trim(),+k.age,suggestGrade(+k.age),'en','child');if(lim&&c.age<6)c.cap=60;c.quranOK=qso;if(!qso)c.storyOff=[...STORIES,...PROPHETS].map(x=>x.id);return c})]};
  SES.ui={};save();toast('Your family is ready!');go('who',{},false,true)}};
 draw();
};
// ---------- feedback (copy and send) ----------
VIEWS.feedback=app=>{
 app.innerHTML=`<div style="max-width:620px;margin:0 auto"><h1>Send feedback</h1><p class="muted">Tell us what your family liked, what was confusing, or what you’d like added. When you’re done, copy it and send it to the person who shared this link.</p>
 <form class="card" id="ff"><label>How was it overall?</label><div class="seg" id="rt">${['Loved it','Good','Okay','Needs work'].map(x=>`<button type="button" data-r="${x}">${x}</button>`).join('')}</div>
 <label for="fa">Which part is this about?</label><select id="fa"><option>General</option><option>Games</option><option>Action games</option><option>Lessons & quizzes</option><option>Quran</option><option>Stories</option><option>Toy goals</option><option>Parent tools & reports</option><option>A bug or something broken</option></select>
 <label for="ft">Your feedback</label><textarea id="ft" rows="6" maxlength="3000" required placeholder="What worked, what didn’t, ideas…"></textarea>
 <label for="fk">Your children’s ages (optional)</label><input type="text" id="fk" maxlength="40" placeholder="e.g. 6 and 10">
 <label for="fn">Name or contact, if you’d like a reply (optional)</label><input type="text" id="fn" maxlength="80">
 <div class="fb" id="fm"></div><button class="btn pri" style="width:100%">Prepare my feedback</button></form>
 <div id="fx"></div></div>`;
 let rating='';$$('#rt button',app).forEach(b=>b.onclick=()=>{rating=b.dataset.r;$$('#rt button',app).forEach(x=>x.classList.toggle('on',x===b))});
 $('#ff').onsubmit=e=>{e.preventDefault();const m=$('#fm');const entry={at:new Date().toISOString(),rating,area:$('#fa').value,text:$('#ft').value.trim(),kids:$('#fk').value.trim(),contact:$('#fn').value.trim(),ua:navigator.userAgent.slice(0,120)};
  if(!entry.text){m.className='fb bad';m.textContent='Please write a little feedback first.';return}
  const t=`Little Language Club feedback\nRating: ${entry.rating||'-'}\nArea: ${entry.area}\nKids' ages: ${entry.kids||'-'}\nFrom: ${entry.contact||'-'}\n\n${entry.text}`;
  m.className='fb ok';m.textContent='Almost done — copy your feedback and send it to the person who shared this link with you (text, WhatsApp or email).';
  $('#fx').innerHTML=`<textarea id="fc" rows="7" readonly style="margin-top:10px">${esc(t)}</textarea><button class="btn pri" id="fcb" style="margin-top:8px">Copy feedback</button>`;
  $('#fcb').onclick=async()=>{try{await navigator.clipboard.writeText($('#fc').value);toast('Copied — now paste it in a message')}catch(e){$('#fc').select();toast('Select the text and copy it')}}};
};

