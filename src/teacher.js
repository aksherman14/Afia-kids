// ================= TEACHER TOOLS (school side only) =================
// Everything here lives on the teacher's device inside SCH. Nothing is sent anywhere.
// Children's data never comes here except what a parent chooses to send in a report.
//   Term plan      : c.plan = [{wid,title,note,tasks}]  weeks of homework, sent one at a time
//   Recitation log : c.rec  = {tok:[{id,k:'qaida'|'surah',n,mark,note,at}]}  the teacher listens and marks (no microphone)
//   Show on screen : a full-screen class view of the school's own quizzes and readings, or the Arabic letters
//   Print          : worksheets from the school's own content, and recitation certificates (no faces in any art)
css('teacher',`.tt-tools{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,200px),1fr));gap:10px;margin:8px 0 18px}
.tt-tools button{text-align:start;font:inherit;color:inherit;cursor:pointer;padding:14px;border-radius:16px;border:1px solid var(--line);background:var(--card)}
.tt-tools b{display:block;font-size:17px}.tt-tools small{color:var(--muted,#666)}
.tt-wk{border:1px solid var(--line);border-radius:16px;background:var(--card);padding:12px;margin:10px 0}
.tt-wk h3{margin:0 0 4px}.tt-marks{display:flex;gap:8px;flex-wrap:wrap}
.tt-marks button{flex:1 1 120px;min-height:52px;border-radius:14px;border:1px solid var(--line);background:var(--card);font:inherit;font-weight:800;color:inherit;cursor:pointer}
.tt-marks button.on{background:#2f6b45;color:#fff}
.tt-show{position:fixed;inset:0;z-index:9999;background:#0f1e2b;color:#fff;display:flex;flex-direction:column}
.tt-show .bar{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:12px 16px;font-size:18px}
.tt-show .bar button{font:inherit;font-size:18px;min-height:48px;padding:0 18px;border-radius:12px;border:0;background:#24384a;color:#fff;cursor:pointer}
.tt-show .stage{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;overflow:auto}
.tt-show .big{font-size:clamp(40px,9vw,120px);font-weight:800;line-height:1.25}
.tt-show .ar{font-size:clamp(90px,22vw,260px);line-height:1.2}
.tt-show .opts{display:grid;gap:12px;margin-top:24px;width:min(100%,900px)}
.tt-show .opts div{font-size:clamp(22px,4vw,44px);padding:12px 20px;border-radius:16px;background:#1b2d3d;text-align:start}
.tt-show .opts div.ok{background:#2f6b45}
.tt-show .read{font-size:clamp(22px,3.6vw,40px);line-height:1.5;max-width:1100px;text-align:start}
.tt-print{background:#fff;color:#111;padding:20px;max-width:800px;margin:0 auto}
.tt-print h1{font-size:26px}.tt-print .ln{border-bottom:1px solid #999;display:inline-block;min-width:260px}
.tt-print ol li{margin:14px 0;font-size:18px}.tt-print .op{display:block;margin:6px 0 0 8px}
.tt-cert{border:10px double #b08a3e;border-radius:18px;padding:48px 32px;text-align:center;margin:20px auto;max-width:760px;background:#fffdf6;color:#1d2a36}
.tt-cert .t1{font-size:34px;font-weight:800;margin:0}.tt-cert .nm{font-size:40px;font-weight:800;margin:24px 0 8px;border-bottom:2px solid #b08a3e;display:inline-block;padding:0 24px}
.tt-cert .it{font-size:22px;margin:10px 0}.tt-cert .ft{display:flex;justify-content:space-between;margin-top:40px;font-size:16px;gap:20px}
@media print{body *{visibility:hidden}.tt-print,.tt-print *,.tt-cert,.tt-cert *{visibility:visible}.tt-print,.tt-cert{position:absolute;left:0;top:0;width:100%;margin:0}.tt-noprint{display:none!important}}`);
const TT_MARK=[['ex','Excellent'],['good','Good'],['more','Keep practising']];
const ttMarkName=m=>(TT_MARK.find(x=>x[0]===m)||[0,m])[1];
const ttItem=e=>e.k==='surah'?(SURAHS[e.n-1]?`Surah ${SURAHS[e.n-1].name} (${e.n})`:'Surah '+e.n):`Qaida lesson ${e.n}`;
const ttInp='font-size:16px;padding:10px;border-radius:10px;border:1px solid var(--line)';
// ---------- Teacher tools on the class page ----------
const ttClassView=VIEWS['school-class'];
VIEWS['school-class']=(app,prm)=>{ttClassView(app,prm);if(!SCH||!SCH_OPEN)return;const c=schClass(prm.cid);if(!c)return;
 const h2=[...app.querySelectorAll('h2')].find(x=>x.textContent.trim()==='Homework');const box=document.createElement('div');
 box.innerHTML=`<h2>Teacher tools</h2><div class="tt-tools">
  <button id="tt-plan"><b>📅 Term plan</b><small>${(c.plan||[]).length} week${(c.plan||[]).length===1?'':'s'} planned</small></button>
  <button id="tt-rec"><b>📖 Recitation log</b><small>Mark Qaida and surah recitation you heard in class</small></button>
  <button id="tt-show"><b>🖥️ Show on screen</b><small>Quizzes, readings or Arabic letters on a projector or TV</small></button>
  <button id="tt-print"><b>🖨️ Print</b><small>Worksheets from your content</small></button></div>`;
 const at=h2?(h2.closest('.row')||h2):null;if(at)at.parentNode.insertBefore(box,at);else app.appendChild(box);
 $('#tt-plan',app).onclick=()=>go('school-plan',{cid:c.cid});$('#tt-rec',app).onclick=()=>go('school-recite',{cid:c.cid});
 $('#tt-show',app).onclick=()=>go('school-show',{cid:c.cid});$('#tt-print',app).onclick=()=>go('school-print',{cid:c.cid})};
// ---------- Homework editor: save a copy into the term plan ----------
const ttHwView=VIEWS['school-hw'];
VIEWS['school-hw']=(app,prm)=>{ttHwView(app,prm);if(!SCH||!SCH_OPEN)return;const c=schClass(prm.cid);const ui=SES.ui.schHw;if(!c||!ui||!$('#sv',app))return;
 const b=document.createElement('button');b.className='btn';b.id='tt-toplan';b.textContent='Add to term plan';$('#sv',app).parentNode.appendChild(b);
 b.onclick=()=>{const h=ui.d;h.title=$('#ht',app).value.trim();$$('[data-n]',app).forEach(x=>{h.tasks[+x.dataset.n].n=Math.max(1,Math.min(20,+x.value||1))});if(!h.title)return toast('Add a title first.');if(!h.tasks.length)return toast('Add at least one task first.');
  c.plan=c.plan||[];c.plan.push({wid:sid8(),title:h.title,note:'',tasks:JSON.parse(JSON.stringify(h.tasks))});schSave();toast('Added to the term plan as week '+c.plan.length)}};
// ---------- Term plan ----------
VIEWS['school-plan']=(app,{cid})=>{if(!schGuard(app))return;const c=schClass(cid);if(!c)return go('school',{},false,true);c.plan=c.plan||[];
 app.innerHTML=`<h1>Term plan</h1><p class="small muted">${esc(c.name)} · Plan the term week by week, then send each week as homework when you're ready. The plan stays on this device.</p>
 <div class="row" style="gap:8px;flex-wrap:wrap;margin:10px 0"><button class="btn pri" id="tp-add">+ Add a week</button>${c.hw.length?`<select id="tp-from" aria-label="Copy a homework into the plan" style="font-size:16px;padding:8px;border-radius:10px"><option value="">Copy a homework into the plan…</option>${c.hw.map(h=>`<option value="${h.hid}">${esc(h.title)}</option>`).join('')}</select>`:''}</div>
 ${c.plan.map((w,i)=>`<div class="tt-wk"><h3>Week ${i+1}: <input data-wt="${i}" value="${esc(w.title)}" maxlength="60" aria-label="Week title" style="${ttInp};font-weight:800;width:min(100%,420px)"></h3>
  <label class="small">Notes for you (not sent to families)<br><textarea data-wn="${i}" rows="2" style="${ttInp};width:100%">${esc(w.note||'')}</textarea></label>
  <ul class="small" style="margin:8px 0">${w.tasks.map(t=>`<li>${esc(taskTitle(t))} — ${esc(TASK_KIND[t.k])}, ${esc(taskSub(t))}</li>`).join('')||'<li class="muted">No tasks yet. Build the homework, then use “Add to term plan” in the homework editor, or copy one above.</li>'}</ul>
  <div class="row" style="gap:8px;flex-wrap:wrap">${w.tasks.length?`<button class="btn pri sm" data-use="${i}">Make this week's homework</button>`:''}<button class="btn sm" data-up="${i}" ${i?'':'disabled'} aria-label="Move up">↑</button><button class="btn sm" data-dn="${i}" ${i<c.plan.length-1?'':'disabled'} aria-label="Move down">↓</button><button class="btn sm" data-rmw="${i}">Remove</button></div></div>`).join('')||'<div class="empty">No weeks yet.</div>'}`;
 const keep=()=>{$$('[data-wt]',app).forEach(x=>{c.plan[+x.dataset.wt].title=x.value.trim()});$$('[data-wn]',app).forEach(x=>{c.plan[+x.dataset.wn].note=x.value});schSave()};
 $$('[data-wt],[data-wn]',app).forEach(x=>x.onchange=keep);
 $('#tp-add').onclick=()=>{keep();c.plan.push({wid:sid8(),title:'Week '+(c.plan.length+1),note:'',tasks:[]});schSave();render()};
 if($('#tp-from'))$('#tp-from').onchange=e=>{const h=c.hw.find(x=>x.hid===e.target.value);if(!h)return;keep();c.plan.push({wid:sid8(),title:h.title,note:'',tasks:JSON.parse(JSON.stringify(h.tasks))});schSave();toast('Copied into the plan');render()};
 $$('[data-up]',app).forEach(b=>b.onclick=()=>{keep();const i=+b.dataset.up;[c.plan[i-1],c.plan[i]]=[c.plan[i],c.plan[i-1]];schSave();render()});
 $$('[data-dn]',app).forEach(b=>b.onclick=()=>{keep();const i=+b.dataset.dn;[c.plan[i+1],c.plan[i]]=[c.plan[i],c.plan[i+1]];schSave();render()});
 $$('[data-rmw]',app).forEach(b=>b.onclick=async()=>{if(!await schPin('Remove this week from the plan?'))return;keep();c.plan.splice(+b.dataset.rmw,1);schSave();render()});
 $$('[data-use]',app).forEach(b=>b.onclick=()=>{keep();const w=c.plan[+b.dataset.use];const hid=sid8();
  SES.ui.schHw={cid,hid,d:{hid,title:w.title,due:0,tasks:JSON.parse(JSON.stringify(w.tasks))}};go('school-hw',{cid,hid})})};
// ---------- Recitation log ----------
VIEWS['school-recite']=(app,{cid})=>{if(!schGuard(app))return;const c=schClass(cid);if(!c)return go('school',{},false,true);c.rec=c.rec||{};
 const ui=SES.ui.ttRec=SES.ui.ttRec&&SES.ui.ttRec.cid===cid?SES.ui.ttRec:{cid,tok:(c.roster[0]||{}).tok||'',k:'qaida',n:1,mark:'',note:''};
 const st=c.roster.find(s=>s.tok===ui.tok);const log=(c.rec[ui.tok]||[]).slice().reverse();
 app.innerHTML=`<h1>Recitation log</h1><p class="small muted">${esc(c.name)} · You listen to each child recite in class and mark it here. The app never records a voice. This log stays on this device.</p>
 ${c.roster.length?`<div class="card"><label>Student<br><select id="rc-st" style="${ttInp}">${c.roster.map(s=>`<option value="${s.tok}" ${s.tok===ui.tok?'selected':''}>${esc(s.name)}</option>`).join('')}</select></label>
  <div class="row" style="gap:10px;flex-wrap:wrap;margin-top:12px;align-items:end"><label>What they recited<br><select id="rc-k" style="${ttInp}"><option value="qaida" ${ui.k==='qaida'?'selected':''}>Qaida lesson</option><option value="surah" ${ui.k==='surah'?'selected':''}>Surah</option></select></label>
  ${ui.k==='qaida'?`<label>Lesson<br><input id="rc-n" type="number" min="1" max="40" value="${ui.n}" style="${ttInp};width:90px"></label>`:`<label>Surah<br><select id="rc-n" style="${ttInp};max-width:260px">${SURAHS.map(s=>`<option value="${s.n}" ${s.n===+ui.n?'selected':''}>${s.n}. ${esc(s.name)}</option>`).join('')}</select></label>`}</div>
  <p style="margin:14px 0 6px"><b>How was it?</b></p><div class="tt-marks">${TT_MARK.map(([k,n])=>`<button data-mk="${k}" class="${ui.mark===k?'on':''}">${n}</button>`).join('')}</div>
  <label class="small" style="display:block;margin-top:10px">Note (optional), for example which letters to practise<br><input id="rc-note" value="${esc(ui.note)}" maxlength="140" style="${ttInp};width:100%"></label>
  <p style="margin-top:12px"><button class="btn pri" id="rc-save">Save to log</button></p></div>
  <h2>${esc(st?st.name:'')}'s log</h2>${log.length?`<div class="lrows">${log.map(e=>`<div class="lrow"><span class="li">${e.mark==='ex'?'🌟':e.mark==='good'?'✓':'↻'}</span><span class="lt"><b>${esc(ttItem(e))} · ${esc(ttMarkName(e.mark))}</b><small>${dshort(e.at)}${e.note?' · '+esc(e.note):''}</small></span>${e.mark==='ex'?`<button class="btn sm" data-cert="${e.id}">Certificate</button>`:''}<button class="btn sm" data-rd="${e.id}" aria-label="Delete entry">✕</button></div>`).join('')}</div>
   <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn" id="rc-share">Send this log to ${esc(st?st.name:'')}'s family</button></div>`:'<p class="small muted">Nothing logged yet.</p>'}`
 :'<div class="empty">No students yet. Students appear here once their parents send a join code.</div>'}`;
 if(!c.roster.length)return;
 const keep=()=>{ui.tok=$('#rc-st').value;ui.k=$('#rc-k').value;ui.n=+$('#rc-n').value||1;ui.note=$('#rc-note').value.trim()};
 $('#rc-st').onchange=()=>{keep();render()};$('#rc-k').onchange=()=>{keep();ui.n=1;render()};
 $$('[data-mk]',app).forEach(b=>b.onclick=()=>{keep();ui.mark=b.dataset.mk;render()});
 $('#rc-save').onclick=()=>{keep();if(!ui.mark)return toast('Choose how it went first.');if(ui.k==='surah'&&!SURAHS[ui.n-1])return toast('Choose a surah.');
  (c.rec[ui.tok]=c.rec[ui.tok]||[]).push({id:sid8(),k:ui.k,n:ui.n,mark:ui.mark,note:ui.note,at:Date.now()});schSave();ui.mark='';ui.note='';toast('Saved');render()};
 $$('[data-rd]',app).forEach(b=>b.onclick=async()=>{if(!await schPin('Delete this entry?'))return;c.rec[ui.tok]=(c.rec[ui.tok]||[]).filter(e=>e.id!==b.dataset.rd);schSave();render()});
 $$('[data-cert]',app).forEach(b=>b.onclick=()=>go('school-print',{cid,cert:b.dataset.cert,tok:ui.tok}));
 if($('#rc-share'))$('#rc-share').onclick=()=>{const L=(c.rec[ui.tok]||[]).slice(-10);
  const text=`Recitation log for ${st.name} (${c.name}, ${SCH.name}):\n`+L.map(e=>`• ${dshort(e.at)}: ${ttItem(e)}, ${ttMarkName(e.mark)}${e.note?' ('+e.note+')':''}`).join('\n')+`\n\n— ${SCH.teacher||SCH.name}`;
  shareCode('Recitation log: '+st.name,text,'','afia-recitation-'+st.name.replace(/\W+/g,'-'))}};
// ---------- Show on screen ----------
VIEWS['school-show']=(app,{cid})=>{if(!schGuard(app))return;const items=SCH.lib.filter(x=>x.k==='quiz'||x.k==='read');
 app.innerHTML=`<h1>Show on screen</h1><p class="small muted">Opens full screen for a projector or TV. No child names or results are shown.</p>
 <div class="lrows"><div class="lrow"><span class="li" lang="ar">ب</span><span class="lt"><b>Arabic letters</b><small>${ABT.length} letters, one at a time, with their names</small></span><button class="btn sm pri" data-sh="abt">Show</button></div>
 ${items.map((x,i)=>`<div class="lrow"><span class="li">${TASK_ICON[x.k]}</span><span class="lt"><b>${esc(x.title)}</b><small>${esc(TASK_KIND[x.k])} · ${esc(taskSub(x))}</small></span><button class="btn sm pri" data-sh="${SCH.lib.indexOf(x)}">Show</button></div>`).join('')}</div>
 ${items.length?'':'<p class="small muted">Your own quizzes and readings appear here too once you add them in My content.</p>'}`;
 $$('[data-sh]',app).forEach(b=>b.onclick=()=>ttShow(b.dataset.sh==='abt'?{k:'abt'}:SCH.lib[+b.dataset.sh]))};
function ttShow(x){const slides=x.k==='abt'?ABT.map(l=>({ar:l[0],cap:`${l[2]} · ${l[1]}`})):x.k==='read'?[{read:x.body,title:x.title},...(x.qs||[]).map(q=>({q}))]:(x.qs||[]).map(q=>({q}));
 if(!slides.length)return toast('Nothing to show yet.');let i=0,rev=false;const d=document.createElement('div');d.className='tt-show';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 const draw=()=>{const s=slides[i];d.innerHTML=`<div class="bar tt-noprint"><button data-x>✕ Close</button><span>${esc(x.title||'Arabic letters')} · ${i+1} / ${slides.length}</span><span><button data-p ${i?'':'disabled'}>‹ Back</button> ${s.q?`<button data-r>${rev?'Hide':'Show'} answer</button>`:''} <button data-n ${i<slides.length-1?'':'disabled'}>Next ›</button></span></div>
  <div class="stage">${s.ar?`<div class="ar" lang="ar" dir="rtl">${esc(s.ar)}</div><div class="big" style="font-size:clamp(28px,5vw,64px)">${esc(s.cap)}</div>`:s.read!=null?`<div class="big" style="font-size:clamp(30px,5vw,64px);margin-bottom:20px">${esc(s.title)}</div><div class="read">${String(s.read||'').split(/\n\s*\n/).map(p=>`<p>${esc(p)}</p>`).join('')}</div>`:`<div class="big">${esc(s.q.q)}</div><div class="opts">${s.q.o.map((o,j)=>`<div class="${rev&&j===s.q.r?'ok':''}">${String.fromCharCode(65+j)}. ${esc(o)}</div>`).join('')}</div>`}</div>`;
  $('[data-x]',d).onclick=close;if($('[data-p]',d))$('[data-p]',d).onclick=()=>{if(i){i--;rev=false;draw()}};if($('[data-n]',d))$('[data-n]',d).onclick=()=>{if(i<slides.length-1){i++;rev=false;draw()}};if($('[data-r]',d))$('[data-r]',d).onclick=()=>{rev=!rev;draw()}};
 const key=e=>{if(e.key==='Escape')close();else if(e.key==='ArrowRight'||e.key===' '){if(i<slides.length-1){i++;rev=false;draw()}e.preventDefault()}else if(e.key==='ArrowLeft'){if(i){i--;rev=false;draw()}}};
 function close(){document.removeEventListener('keydown',key);try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}d.remove()}
 document.addEventListener('keydown',key);document.body.appendChild(d);draw();try{d.requestFullscreen&&d.requestFullscreen().catch(()=>{})}catch(e){}}
// ---------- Print: worksheets and certificates ----------
VIEWS['school-print']=(app,{cid,cert,tok,i})=>{if(!schGuard(app))return;const c=schClass(cid);
 if(cert&&c){const st=c.roster.find(s=>s.tok===tok);const e=((c.rec||{})[tok]||[]).find(x=>x.id===cert);if(!st||!e)return go('school-recite',{cid},false,true);
  app.innerHTML=`<div class="row tt-noprint" style="gap:8px;margin-bottom:10px"><button class="btn pri" id="pr">Print</button></div>
  <div class="tt-cert"><p class="t1">Certificate of Recitation</p><p style="font-size:18px;margin:6px 0">This is to certify that</p><p class="nm">${esc(st.name)}</p>
  <p class="it">recited <b>${esc(ttItem(e))}</b> with excellence</p><p class="it" style="font-size:18px">${esc(c.name)} · ${esc(SCH.name)}</p>
  <div class="ft"><span>${new Date(e.at).toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'})}</span><span>${esc(SCH.teacher||'')}<br>Teacher</span></div></div>`;
  $('#pr').onclick=()=>window.print();return}
 if(i!=null){const x=SCH.lib[+i];if(!x)return go('school-print',{cid},false,true);
  app.innerHTML=`<div class="row tt-noprint" style="gap:8px;margin-bottom:10px"><button class="btn pri" id="pr">Print</button><label class="small"><input type="checkbox" id="ans"> Answer sheet</label></div>
  <div class="tt-print"><p style="margin:0">${esc(SCH.name)}${c?' · '+esc(c.name):''}</p><h1>${esc(x.title)}</h1><p>Name: <span class="ln">&nbsp;</span> &nbsp; Date: <span class="ln" style="min-width:140px">&nbsp;</span></p>
  ${x.k==='read'?`<div>${String(x.body||'').split(/\n\s*\n/).map(p=>`<p style="font-size:18px;line-height:1.6">${esc(p)}</p>`).join('')}</div>`:x.k==='off'?`<p style="font-size:18px">${esc(x.body||'')}</p>`:''}
  ${(x.qs||[]).length?`<ol>${x.qs.map(q=>`<li>${esc(q.q)}${q.o.map((o,j)=>`<span class="op" data-ok="${j===q.r?1:0}">☐ ${esc(o)}</span>`).join('')}</li>`).join('')}</ol>`:''}</div>`;
  $('#ans').onchange=e=>$$('[data-ok="1"]',app).forEach(s=>{s.style.fontWeight=e.target.checked?'800':'';s.textContent=(e.target.checked?'☑ ':'☐ ')+s.textContent.slice(2)});
  $('#pr').onclick=()=>window.print();return}
 app.innerHTML=`<h1>Print</h1><p class="small muted">Choose something from your content to print as a worksheet. Certificates are in the Recitation log, next to each “Excellent” entry.</p>
 <div class="lrows">${SCH.lib.map((x,j)=>`<div class="lrow"><span class="li">${TASK_ICON[x.k]}</span><span class="lt"><b>${esc(x.title)}</b><small>${esc(TASK_KIND[x.k])} · ${esc(taskSub(x))}</small></span><button class="btn sm pri" data-pi="${j}">Open</button></div>`).join('')||'<div class="empty">No content yet. Add quizzes and readings in My content.</div>'}</div>`;
 $$('[data-pi]',app).forEach(b=>b.onclick=()=>go('school-print',{cid,i:+b.dataset.pi}))};
