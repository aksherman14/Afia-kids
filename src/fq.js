// ================= FAMILY QURAN (parent mode) =================
// Parent marks reviews after hearing a recitation. No scoring of recitation, no ranking between family members, no stars per tap.
css('fqcss',`.fam{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr));gap:12px}
.mem{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:16px;box-shadow:var(--sh)}
.mem h3{margin:0;display:flex;align-items:center;gap:10px}.mem .av{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--soft);color:var(--brass);font-family:"Cormorant Garamond",serif;font-size:22px;font-weight:700}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.chip2{font-size:13px;font-weight:700;padding:5px 10px;border-radius:12px;background:var(--soft)}.chip2.due{background:#F6E2C8;color:#8A5A12}.chip2.mz{background:var(--okbg);color:var(--ok)}
.together{background:linear-gradient(135deg,var(--pri),color-mix(in srgb,var(--pri) 75%,var(--brass)));color:var(--onpri);border-radius:22px;padding:16px;margin-bottom:14px}
.together h3{margin:0 0 6px}.together .chip2{background:rgb(255 255 255/.16);color:inherit}
.qact{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.qact .btn,.fq-sh .btn{min-height:44px}
.qprog{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.qprog div{background:var(--soft);border-radius:14px;padding:10px 12px}.qprog b{display:block;font-family:"Cormorant Garamond",serif;font-size:24px;line-height:1.1}.qprog span{font-size:12px;color:var(--mut);font-weight:700}
.seg.sm3{padding:3px}.seg.sm3 button{min-height:44px;padding:0 10px;font-size:13px}
.stepper2{display:inline-flex;align-items:center;gap:4px}.stepper2 button{min-width:44px;height:44px;border-radius:12px;border:1px solid var(--line);background:var(--card);font-weight:900}.stepper2 input{width:64px;min-height:44px;text-align:center;font-weight:800;padding:0 4px}.stepper2 small{font-weight:700;color:var(--mut)}
.fq-name{background:none;border:0;padding:0;font:inherit;font-weight:800;color:inherit;text-align:left;cursor:pointer;text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:3px}.fq-ar{font-family:Amiri,"Noto Naskh Arabic",serif;color:var(--brass);font-weight:400;margin-inline-start:6px}
.late{color:#8A5A12;font-weight:800}
.fq-undo{position:fixed;left:50%;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:620;display:flex;gap:12px;align-items:center;background:#313B33;color:#F8F5EE;padding:10px 12px 10px 16px;border-radius:16px;box-shadow:0 10px 30px rgb(0 0 0/.3);max-width:calc(100vw - 20px)}.fq-undo .btn{min-height:44px;background:#F8F5EE;color:#313B33;border:0}
.fq-shw{position:fixed;inset:0;z-index:610;background:rgb(0 0 0/.35);display:flex;align-items:flex-end;justify-content:center}.fq-sh{background:var(--card);width:min(560px,100%);max-height:85vh;overflow:auto;border-radius:22px 22px 0 0;padding:18px;box-shadow:var(--sh)}
@media(min-width:760px){.fq-shw{align-items:center}.fq-sh{border-radius:22px}}`);
const FQT={
 late:{en:'{n} days late',uz:'{n} kun kechikdi',ru:'опоздание {n} дн.',ar:'متأخرة {n} أيام'},late1:{en:'1 day late',uz:'1 kun kechikdi',ru:'опоздание 1 день',ar:'متأخرة يوماً واحداً'},
 dueToday:{en:'Due today',uz:'Bugun',ru:'Сегодня',ar:'اليوم'},next:{en:'Next:',uz:'Keyingisi:',ru:'Следующий:',ar:'التالي:'},
 revToday:{en:'Review today',uz:'Bugungi takror',ru:'Повторить сегодня',ar:'مراجعة اليوم'},heard:{en:'Heard it ✓',uz:'Eshitdim ✓',ru:'Прослушал ✓',ar:'سمعتها ✓'},recited:{en:'I recited it',uz:'Oʻqidim',ru:'Я прочитал',ar:'قرأتها'},
 needs:{en:'Needs work',uz:'Yana mashq kerak',ru:'Нужно повторить',ar:'تحتاج مراجعة'},undo:{en:'Undo',uz:'Bekor qilish',ru:'Отменить',ar:'تراجع'},close:{en:'Close',uz:'Yopish',ru:'Закрыть',ar:'إغلاق'},
 again:{en:'Tap again to confirm',uz:'Tasdiqlash uchun yana bosing',ru:'Нажмите ещё раз для подтверждения',ar:'اضغط مرة أخرى للتأكيد'},
 resetQ:{en:'Tap again: the review schedule will be lost',uz:'Yana bosing: takror jadvali oʻchadi',ru:'Ещё раз: график повторения будет потерян',ar:'اضغط مرة أخرى: سيُحذف جدول المراجعة'},
 off:{en:'Quran is turned off for this child, so no reviews are shown.',uz:'Bu bola uchun Qurʼon oʻchirilgan, takrorlar koʻrsatilmaydi.',ru:'Коран для этого ребёнка выключен, повторения не показываются.',ar:'القرآن متوقف لهذا الطفل، فلا تظهر المراجعات.'},
 j29:{en:'Juz 29',uz:'29-pora',ru:'Джуз 29',ar:'جزء تبارك'},amma:{en:'Juz ʿAmma',uz:'Amma porasi',ru:'Джуз Амма',ar:'جزء عمّ'}};
const fqT=(k,n)=>L4(FQT[k]).replace('{n}',n);
const fqDays=(a,b)=>{const u=k=>{const[y,m,d]=k.split('-').map(Number);return Date.UTC(y,m-1,d)};return Math.round((u(a)-u(b))/864e5)};
function fqDueLabel(due,today){if(!due)return'';const d=fqDays(today,due);if(d===0)return `<span class="late">${fqT('dueToday')}</span>`;if(d>0)return `<span class="late">${d===1?fqT('late1'):fqT('late',d)}</span>`;
 let s=due;try{const[y,m,dd]=due.split('-').map(Number);s=new Date(y,m-1,dd).toLocaleDateString(curLang()==='uz'?'uz-Latn':curLang(),{weekday:'short',day:'numeric',month:'short'})}catch(e){}return fqT('next')+' '+s}
function fqArm(b,label,fn){if(b.dataset.c){delete b.dataset.c;clearTimeout(b._t);fn();return}const o=b.innerHTML;b.dataset.c=1;b.textContent=label;b.classList.add('pri');b._t=setTimeout(()=>{if(b.isConnected){delete b.dataset.c;b.innerHTML=o;b.classList.remove('pri')}},5000)}
function fqSnap(m){const r=rec(m);return JSON.stringify({q:m.quran||{},rq:r.quran,mi:r.mission})}
function fqRestore(m,s){const o=JSON.parse(s),r=rec(m);m.quran=o.q;r.quran=o.rq;r.mission=o.mi;save()}
function fqUndo(msg,undo){$$('.fq-undo').forEach(x=>x.remove());const d=document.createElement('div');d.className='fq-undo';d.setAttribute('role','status');d.innerHTML=`<span>${esc(msg)}</span><button class="btn sm">${fqT('undo')}</button>`;document.body.appendChild(d);const t=setTimeout(()=>d.remove(),5000);d.querySelector('button').onclick=()=>{clearTimeout(t);d.remove();undo()}}
function qStats(m){const today=dayKey(m);const it=Object.entries(m.quran||{}).filter(([n])=>SURAHS[n-1]).map(([n,v])=>({s:SURAHS[n-1],...v}));return{it,today,due:it.filter(x=>x.st==='memorized'&&x.due&&x.due<=today).sort((a,b)=>a.due<b.due?-1:a.due>b.due?1:a.s.n-b.s.n),learning:it.filter(x=>x.st==='learning'),mem:it.filter(x=>x.st==='memorized'),ay:it.reduce((a,x)=>a+(x.st==='memorized'?x.s.ay:(x.done||0)),0)}}
function qProg(m){const x=qStats(m);const k=x.mem.length,ay=x.ay;return `<div class="qprog"><div><b>${k}/114</b><span>surahs known</span></div><div><b>${ay.toLocaleString()}/6,236</b><span>ayahs</span></div><div><b>${x.learning.length}</b><span>learning now</span></div></div><div class="bar" style="margin:6px 0 12px"><i style="width:${(ay/6236*100).toFixed(1)}%"></i></div>`}
const fqName=s=>`<button class="fq-name" data-rd="${s.n}">${s.name}</button><span class="fq-ar" lang="ar" dir="rtl">${typeof SURAH_AR!=='undefined'?SURAH_AR[s.n-1]:''}</span>`;
const fqQuranOff=m=>m.role==='child'&&!m.quranOK;
// review sheet: big buttons, undo per row
function fqReviewSheet(m,onClose){const self=m.role==='parent';const w=document.createElement('div');w.className='fq-shw';
 const draw=()=>{const x=qStats(m);w.innerHTML=`<div class="fq-sh" role="dialog" aria-modal="true" aria-label="${esc(fqT('revToday'))}"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${fqT('revToday')} · ${self?'Me':esc(m.name)}</h3><button class="btn sm" id="shx">${fqT('close')}</button></div>
  <p class="small muted">${self?'Tap after you recite it.':'Tap after you hear '+esc(m.name)+' recite it.'}</p>
  ${x.due.length?x.due.map(d=>`<div class="qrow" style="flex-wrap:wrap"><span class="qn">${d.s.n}</span><b>${d.s.name}<br><small>${fqDueLabel(d.due,x.today)}</small></b><div class="qact"><button class="btn pri" data-h="${d.s.n}">${self?fqT('recited'):fqT('heard')}</button><button class="btn" data-w="${d.s.n}">${fqT('needs')}</button></div></div>`).join(''):'<div class="empty">Nothing left to review today. Masha’Allah.</div>'}</div>`;
  $('#shx',w).onclick=close;
  $$('[data-h]',w).forEach(b=>b.onclick=()=>{const s=fqSnap(m);reviewed(m,b.dataset.h);draw();fqUndo(SURAHS[b.dataset.h-1].name+' reviewed',()=>{fqRestore(m,s);if(w.isConnected)draw();else onClose()})});
  $$('[data-w]',w).forEach(b=>b.onclick=()=>{const s=fqSnap(m);const it=m.quran[b.dataset.w];it.step=0;it.due=addDays(x.today,1);save();draw();fqUndo('Back for review tomorrow',()=>{fqRestore(m,s);if(w.isConnected)draw();else onClose()})})};
 const close=()=>{w.remove();onClose()};w.onclick=e=>{if(e.target===w)close()};document.body.appendChild(w);draw()}
function familyQuran(app,prm){
 const ui=SES.ui.fq=SES.ui.fq||{who:'family',tabs:{},q:'',f:'all',t0:null};ui.tabs=ui.tabs||{};
 if(prm){ui.who=prm.who||'family';if(prm.tab)ui.tabs[ui.who]=prm.tab}const me=P();const members=[me,...kids()];
 if(ui.who!=='family'&&!byId(ui.who))ui.who='family';
 const seg=`<div class="seg" style="margin-bottom:14px">${[['family','Family'],...members.map(m=>[m.id,m.role==='parent'?'Me':esc(m.name)])].map(([w,l])=>`<button data-w="${w}" class="${ui.who===w?'on':''}">${l}</button>`).join('')}</div>`;
 const rerender=()=>{const sc=scrollY;familyQuran(app);scrollTo(0,sc)};
 const switchTo=w=>{if(w===ui.who)return;ui.who=w;ui.q='';ui.f='all';if(CUR)CUR.params={...(CUR.params||{}),who:w==='family'?null:w};familyQuran(app);scrollTo(0,0)};
 const bindSeg=()=>{$$('.seg [data-w]',app).forEach(b=>b.onclick=()=>switchTo(b.dataset.w));$$('[data-rd]',app).forEach(b=>b.onclick=()=>go('reader',{n:+b.dataset.rd}))};
 if(ui.who==='family'){
  const st=members.map(m=>({m,...qStats(m)}));
  const learnMap={};st.forEach(x=>x.it.filter(i=>i.st==='learning').forEach(i=>{(learnMap[i.s.n]=learnMap[i.s.n]||[]).push(x.m)}));
  const tog=Object.entries(learnMap).filter(([,ms])=>ms.length>1);
  app.innerHTML=`<div class="row" style="justify-content:space-between"><h1 style="margin:0">Family Quran</h1><button class="btn pri" id="grd"><span class="bi">${MOT.Quran}</span>Read & listen</button></div>${seg}
  ${tog.length?`<div class="together"><h3>Learning together</h3><div class="chips">${tog.map(([n,ms])=>`<span class="chip2">${SURAHS[n-1].name} · ${ms.map(m=>m.role==='parent'?'you':esc(m.name)).join(', ')}</span>`).join('')}</div><p class="small" style="margin:0;opacity:.85">Recite these to each other — it helps everyone remember.</p></div>`:''}
  <div class="fam">${st.map(x=>{const off=fqQuranOff(x.m);return `<div class="mem"><h3><span class="av">${esc((x.m.role==='parent'?'Me':x.m.name)[0])}</span>${x.m.role==='parent'?'Me':esc(x.m.name)}</h3>
   <p class="small muted" style="margin:6px 0 0"><b style="color:var(--ink)">${x.mem.length}/114 surahs</b> · ${x.learning.length} learning · ${x.ay.toLocaleString()} ayahs</p>
   ${off?`<p class="small" style="margin:8px 0">${fqT('off')}</p>`:x.due.length?`<button class="btn pri" data-sh="${x.m.id}" style="margin-top:10px">${fqT('revToday')} (${x.due.length})</button><p class="small muted" style="margin:4px 0 0">${x.due.slice(0,4).map(d=>d.s.name).join(', ')}${x.due.length>4?'…':''}</p>`:'<p class="small muted" style="margin:10px 0 0">Nothing to review today.</p>'}
   ${x.learning.length?`<div class="chips">${x.learning.map(l=>`<span class="chip2">${l.s.name} ${l.done||0}/${l.s.ay}</span>`).join('')}</div>`:''}
   <button class="btn sm" data-open="${x.m.id}" style="margin-top:8px">Open ${x.m.role==='parent'?'my':esc(x.m.name)+'’s'} Quran</button></div>`}).join('')}</div>
  <div class="row" style="margin-top:16px"><button class="btn" id="qq">Quran questions</button><button class="btn" id="gdu"><span class="bi">${DUA_I}</span>Duas & adhkar</button></div>`;$('#gdu').onclick=()=>go('duas');
  bindSeg();$('#grd').onclick=()=>go('reader');$$('[data-open]',app).forEach(b=>b.onclick=()=>switchTo(b.dataset.open));
  $$('[data-sh]',app).forEach(b=>b.onclick=()=>fqReviewSheet(byId(b.dataset.sh),rerender));
  $('#qq').onclick=()=>openAct('quizquran');return}
 const m=byId(ui.who),self=m.role==='parent',x=qStats(m),off=fqQuranOff(m);
 const tab=ui.tabs[m.id]||(x.due.length&&!off?'review':'all');
 const tabs=[['all','All surahs'],['review','Review'+(x.due.length&&!off?' ('+x.due.length+')':'')],['learning','Learning'],['mem','Known']];
 app.innerHTML=`<h1>${self?'My Quran':esc(m.name)+'’s Quran'}</h1>${seg}${qProg(m)}
 ${self?`<div class="card" id="sess" style="margin-bottom:12px"></div>`:`<div class="tog card" style="margin-bottom:12px;padding:12px 16px"><span><b>Quran is on for ${esc(m.name)}</b><br><small class="muted">Shows the Quran tab, the reader and Quran Questions to them.</small></span><input type="checkbox" id="qok" ${m.quranOK?'checked':''}></div>`}
 <div class="seg" style="margin-bottom:10px">${tabs.map(([k,l])=>`<button data-t="${k}" class="${tab===k?'on':''}">${l}</button>`).join('')}</div><div id="qp"></div>`;
 bindSeg();$$('[data-t]',app).forEach(b=>b.onclick=()=>{ui.tabs[m.id]=b.dataset.t;familyQuran(app)});
 if($('#qok'))$('#qok').onchange=e=>{m.quranOK=e.target.checked;save();toast('Saved');rerender()};
 if(self)practiceCard($('#sess'),m);
 const qp=$('#qp');const row=(it,acts)=>`<div class="qrow" style="flex-wrap:wrap"><span class="qn">${it.s.n}</span><b>${fqName(it.s)}<br><small class="muted">${it.s.ay} ayahs${it.st==='memorized'&&it.due?' · '+fqDueLabel(it.due,x.today):''}</small></b><div class="qact">${acts}</div></div>`;
 const stepper=it=>`<span class="stepper2"><button data-dn="${it.s.n}|-1" aria-label="one less">−</button><input type="number" inputmode="numeric" min="0" max="${it.s.ay}" value="${it.done||0}" data-ay="${it.s.n}" aria-label="Ayahs memorized in ${esc(it.s.name)}"><small>/${it.s.ay}</small><button data-dn="${it.s.n}|1" aria-label="one more">+</button>${it.s.ay>50?`<button data-dn="${it.s.n}|5" aria-label="five more">+5</button>`:''}</span>`;
 if(tab==='review')qp.innerHTML=off?`<div class="empty">${fqT('off')}</div>`:x.due.length?x.due.map(d=>row(d,`<button class="btn sm pri" data-rv="${d.s.n}">${self?fqT('recited'):fqT('heard')}</button><button class="btn sm" data-nw="${d.s.n}">${fqT('needs')}</button>`)).join(''):'<div class="empty">Nothing due today. Reviews come back after 1, 3, 7, 14, 30 and 60 days.</div>';
 if(tab==='learning')qp.innerHTML=x.learning.length?x.learning.map(l=>row(l,`${stepper(l)}<button class="btn sm pri" data-mm="${l.s.n}">Memorized</button><button class="btn sm" data-rm="${l.s.n}">Remove</button>`)).join('')+`<p class="small muted">Use + or type the ayah number when ${self?'you have':esc(m.name)+' has'} memorized more.</p>`:'<div class="empty">Nothing in progress. Add a surah from All surahs.</div>';
 if(tab==='mem')qp.innerHTML=x.mem.length?x.mem.map(l=>row(l,`${off?'':`<button class="btn sm" data-nw="${l.s.n}">Review tomorrow</button>`}<button class="btn sm" data-rm="${l.s.n}">Remove</button>`)).join(''):'<div class="empty">No memorized surahs yet.</div>';
 if(tab==='all'){ui.f=ui.f||'all';qp.innerHTML=`<input type="search" id="sq" placeholder="Search: name, number, Arabic (e.g. Ikhlas, Yasin)" value="${esc(ui.q)}" style="width:100%;margin-bottom:8px"><div class="seg" style="margin-bottom:8px">${[['all','All 114'],['amma',fqT('amma')],['j29',fqT('j29')],['known','Known'],['todo','Not yet']].map(([k,l])=>`<button data-f="${k}" class="${ui.f===k?'on':''}">${l}</button>`).join('')}</div>
  <p class="small muted" style="margin:0 0 6px">Tap <b>Know it</b> for surahs ${self?'you already know':esc(m.name)+' already knows'}, or <b>Learning</b> to start one. Tap a surah’s name to listen to it.${ui.f==='amma'?' <button class="btn sm" id="allamma">Mark all of Juz ʿAmma known</button>':''}</p><div id="sl"></div>`;
  const st=n=>m.quran&&m.quran[n]?m.quran[n].st:'';
  const dl=()=>{let list=SURAHS.filter(s=>typeof rdSurahHit==='function'?rdSurahHit(s,ui.q):(!ui.q||s.name.toLowerCase().includes(ui.q.toLowerCase())));
   if(ui.f==='amma')list=list.filter(s=>s.n>=78);if(ui.f==='j29')list=list.filter(s=>s.n>=67&&s.n<=77);if(ui.f==='known')list=list.filter(s=>st(s.n)==='memorized');if(ui.f==='todo')list=list.filter(s=>st(s.n)!=='memorized');
   $('#sl').innerHTML=list.length?list.map(s=>{const v=st(s.n);const others=members.filter(o=>o!==m&&o.quran&&o.quran[s.n]&&o.quran[s.n].st==='learning');return `<div class="qrow"><span class="qn">${s.n}</span><b>${fqName(s)}<br><small class="muted">${s.ay} ayahs${others.length?' · '+others.map(o=>o.role==='parent'?'you':esc(o.name)).join(', ')+' learning':''}</small></b><div class="seg sm3"><button data-set="${s.n}|" class="${!v?'on':''}" aria-label="not started">–</button><button data-set="${s.n}|learning" class="${v==='learning'?'on':''}">Learning</button><button data-set="${s.n}|memorized" class="${v==='memorized'?'on':''}">Know it</button></div></div>`}).join(''):'<div class="empty">No surahs here.</div>';
   $$('[data-rd]',qp).forEach(b=>b.onclick=()=>go('reader',{n:+b.dataset.rd}));
   $$('[data-set]',qp).forEach(b=>b.onclick=()=>{const[n,v]=b.dataset.set.split('|');m.quran=m.quran||{};const old=m.quran[n];if((old?old.st:'')===(v||''))return;
    const apply=()=>{const s=fqSnap(m);if(!v)delete m.quran[n];else if(v==='learning')m.quran[n]={st:'learning',done:old?Math.min(old.done||0,SURAHS[n-1].ay):0,step:0,due:null};else m.quran[n]={st:'memorized',done:SURAHS[n-1].ay,step:0,due:addDays(x.today,1)};save();dl();
     if(old)fqUndo(SURAHS[n-1].name+': '+(v==='memorized'?'known':v==='learning'?'learning':'removed'),()=>{fqRestore(m,s);if($('#sl'))dl()})};
    const destructive=old&&(old.st==='memorized'&&v!=='memorized'||old.st==='learning'&&!v&&(old.done||0)>0);
    if(destructive)fqArm(b,old.st==='memorized'?fqT('resetQ'):fqT('again'),apply);else apply()})};
  $('#sq').oninput=e=>{ui.q=e.target.value;dl()};$$('[data-f]',qp).forEach(b=>b.onclick=()=>{ui.f=b.dataset.f;familyQuran(app)});
  if($('#allamma')){const todo=SURAHS.filter(s=>s.n>=78&&st(s.n)!=='memorized').length;const b=$('#allamma');if(!todo)b.hidden=true;b.onclick=()=>fqArm(b,`${fqT('again')} (${todo} surahs)`,()=>{const s=fqSnap(m);m.quran=m.quran||{};for(let n=78;n<=114;n++)if(!m.quran[n]||m.quran[n].st!=='memorized')m.quran[n]={st:'memorized',done:SURAHS[n-1].ay,step:0,due:addDays(x.today,1+(n%7))};save();rerender();fqUndo('Juz ʿAmma marked as known',()=>{fqRestore(m,s);rerender()})})}
  dl()}
 $$('[data-rv]',qp).forEach(b=>b.onclick=()=>{const s=fqSnap(m);reviewed(m,b.dataset.rv);rerender();fqUndo(SURAHS[b.dataset.rv-1].name+' reviewed',()=>{fqRestore(m,s);rerender()})});
 $$('[data-nw]',qp).forEach(b=>b.onclick=()=>{const s=fqSnap(m);const it=m.quran[b.dataset.nw];it.step=0;it.due=addDays(x.today,1);save();rerender();fqUndo('Back for review tomorrow',()=>{fqRestore(m,s);rerender()})});
 $$('[data-mm]',qp).forEach(b=>b.onclick=()=>{const s=fqSnap(m);const it=m.quran[b.dataset.mm];it.st='memorized';it.done=SURAHS[b.dataset.mm-1].ay;it.step=0;it.due=addDays(x.today,1);save();rerender();fqUndo('Masha’Allah! First review tomorrow',()=>{fqRestore(m,s);rerender()})});
 $$('[data-rm]',qp).forEach(b=>b.onclick=()=>fqArm(b,'Tap again to remove',()=>{const s=fqSnap(m);delete m.quran[b.dataset.rm];save();rerender();fqUndo(SURAHS[b.dataset.rm-1].name+' removed',()=>{fqRestore(m,s);rerender()})}));
 const setDone=(n,val)=>{const it=m.quran[n];if(!it)return;it.done=Math.max(0,Math.min(SURAHS[n-1].ay,Math.round(val)||0));if(it.done===SURAHS[n-1].ay){it.st='memorized';it.step=0;it.due=addDays(x.today,1);toast('Whole surah memorized — Masha’Allah!')}save();rerender()};
 $$('[data-dn]',qp).forEach(b=>b.onclick=()=>{const[n,d]=b.dataset.dn.split('|');setDone(n,(m.quran[n].done||0)+ +d)});
 $$('[data-ay]',qp).forEach(i=>{i.onchange=()=>setDone(i.dataset.ay,+i.value);i.onkeydown=e=>{if(e.key==='Enter')i.blur()}});
 $$('[data-rd]',qp).forEach(b=>b.onclick=()=>go('reader',{n:+b.dataset.rd}));
}
function reviewed(m,n){const it=m.quran[n];const today=dayKey(m);it.step=Math.min((it.step||0)+1,INT.length-1);it.due=addDays(today,INT[it.step]);const r=rec(m);r.quran.reviews++;if(!r.quran.surahs.includes(+n))r.quran.surahs.push(+n);missionMark(m,'quran');save();toast('Reviewed · next in '+INT[it.step]+' days')}
// practice timer: state lives in SES.ui.fq so re-renders (and leaving and coming back) don't lose it
function practiceCard(el,p){const ui=SES.ui.fq;let iv=null;
 const tick=()=>{if(!el.isConnected){clearInterval(iv);return}draw()};
 const draw=()=>{const s=ui.t0?Math.floor((Date.now()-ui.t0)/1000):0;el.innerHTML=`<div class="row" style="justify-content:space-between"><div><b>Practice session</b><br><small class="muted">${ui.t0?'Running — it keeps going if you switch tabs on this page.':'Time your recitation practice.'}</small></div><div class="row"><span class="pill" style="font-size:18px">${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}</span><button class="btn ${ui.t0?'':'pri'}" id="ss">${ui.t0?'Finish':'Start'}</button>${ui.t0?'<button class="btn sm" id="sx">Cancel</button>':''}</div></div>`;
  $('#ss',el).onclick=()=>{if(!ui.t0){const why=blockReason(p,'quran');if(why){timesUp(why);return}ui.t0=Date.now();ACTIVE={kind:'quran',listen:true};clearInterval(iv);iv=setInterval(tick,1000)}else{clearInterval(iv);const d=(Date.now()-ui.t0)/1000;ui.t0=null;ACTIVE=null;if(d>=30){rec(p).quran.sessions++;save();toast('Session saved · '+Math.round(d/60)+' min')}else toast('Sessions under 30 seconds aren’t counted')}draw()};
  if($('#sx',el))$('#sx',el).onclick=()=>{clearInterval(iv);ui.t0=null;ACTIVE=null;draw()}};
 if(ui.t0){ACTIVE={kind:'quran',listen:true};iv=setInterval(tick,1000)}draw()}
