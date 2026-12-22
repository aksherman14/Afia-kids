// ================= SCHOOL PROFILE & HOMEWORK =================
// No server. A school (teacher) profile lives on the teacher's device; families stay on theirs.
// Everything travels as short codes that a PARENT carries between the two, and every step on the family side
// needs the parent PIN: joining a class, accepting homework, and sending a report.
//   School → family : class invite (AFIA:J), homework (AFIA:H)
//   Family → school : join reply (AFIA:A), report (AFIA:R) — done / not done per task, nothing else
// Codes are deflate-compressed JSON in base64url, so a homework with the school's own quiz or reading fits in a message.
// SCH and SCH_KEY are declared at the top of core.js (the first render can run before this file loads)
function schSave(){try{SCH?localStorage.setItem(SCH_KEY,JSON.stringify(SCH)):localStorage.removeItem(SCH_KEY)}catch(e){}}
const sid8=()=>uid()+uid();
const dshort=t=>t?new Date(t).toLocaleDateString(undefined,{month:'short',day:'numeric'}):'';
// ---------- codes ----------
const b64u=u8=>{let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const ub64=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
async function zip(u8,mode){const cs=new (mode?CompressionStream:DecompressionStream)('deflate-raw');const st=new Blob([u8]).stream().pipeThrough(cs);return new Uint8Array(await new Response(st).arrayBuffer())}
async function codeOf(type,obj){const raw=new TextEncoder().encode(JSON.stringify({v:1,...obj}));
 if(window.CompressionStream){try{return `AFIA:${type}:z${b64u(await zip(raw,true))}`}catch(e){}}return `AFIA:${type}:r${b64u(raw)}`}
async function parseCode(txt){const m=String(txt||'').match(/AFIA:([JAHR]):([zr])([A-Za-z0-9_-]+)/);if(!m)return null;
 try{let u=ub64(m[3]);if(m[2]==='z'){if(!window.DecompressionStream)return{err:'This device is too old to open compressed codes. Update the browser.'};u=await zip(u,false)}
  return{type:m[1],d:JSON.parse(new TextDecoder().decode(u))}}catch(e){return{err:'That code is damaged or incomplete. Copy the whole message again.'}}}
// share a code: system share sheet (WhatsApp, Messages, email), else copy; a file is offered too
async function shareCode(title,intro,code,file){const text=intro+'\n\n'+code;
 try{if(navigator.share){await navigator.share({title,text});return}}catch(e){if(e&&e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(text);toast('Copied — paste it into a message');return}catch(e){}
 try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download=file+'.txt';document.body.appendChild(a);a.click();a.remove();toast('Saved as a file')}catch(e){toast('Could not share. Select the code and copy it.')}}
const codeBox=(id,code)=>`<textarea id="${id}" class="codebx" readonly rows="3" aria-label="Code">${esc(code)}</textarea>`;
const pasteBox=(id,ph)=>`<textarea id="${id}" class="codebx" rows="3" placeholder="${esc(ph)}" aria-label="${esc(ph)}"></textarea><div class="row" style="gap:8px;margin-top:6px;flex-wrap:wrap"><button class="btn pri" data-imp="${id}">Open code</button><label class="btn" style="cursor:pointer">Open file<input type="file" accept=".txt,text/plain" data-file="${id}" hidden></label></div>`;
function bindPaste(root,onCode){$$('[data-imp]',root).forEach(b=>b.onclick=async()=>{const r=await parseCode($('#'+b.dataset.imp,root).value);if(!r){toast('No Afia Kids code found in that text.');return}if(r.err){toast(r.err);return}onCode(r)});
 $$('[data-file]',root).forEach(f=>f.onchange=async()=>{const x=f.files&&f.files[0];if(!x)return;const t=await x.text();$('#'+f.dataset.file,root).value=t;const r=await parseCode(t);if(!r){toast('No Afia Kids code in that file.');return}if(r.err){toast(r.err);return}onCode(r)})}
css('school',`.codebx{width:100%;font:13px/1.4 ui-monospace,Menlo,monospace;border:1px solid var(--line);border-radius:12px;padding:10px;background:var(--card);color:inherit;word-break:break-all}
.hwt{display:flex;gap:10px;align-items:center;padding:12px;border:1px solid var(--line);border-radius:16px;background:var(--card);margin:8px 0}
.hwt .k{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--bg2,#eee);font-weight:900}
.hwt .x{flex:1;min-width:0}.hwt .x b{display:block}.hwt .x small{color:var(--muted,#666)}
.hwdone{background:#2f6b45!important;color:#fff}.schg{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:12px}
.qopt2{display:block;width:100%;text-align:start;margin:8px 0;padding:14px;border-radius:14px;border:1px solid var(--line);background:var(--card);font:inherit;font-size:18px;min-height:56px;color:inherit}
.qopt2.ok{background:#2f6b45;color:#fff}.qopt2.no{background:#9b2c2c;color:#fff}
.sch-roster td,.sch-roster th{padding:6px 8px;border-bottom:1px solid var(--line);text-align:center}.sch-roster th:first-child,.sch-roster td:first-child{text-align:start}`);
// ---------- task helpers (shared by school and family) ----------
const TASK_KIND={act:'Activity',story:'Story',quiz:'Quiz',read:'Reading',off:'Offline task'};
function taskTitle(t){if(t.k==='act'){const a=ACT[t.id];return (a?aT(t.id,a):t.id)+(t.room&&roomOf(t.room)?' · '+roomOf(t.room).n.en:'')}
 if(t.k==='story'){const s=(typeof STORIES!=='undefined'?STORIES:[]).concat(typeof PROPHETS!=='undefined'?PROPHETS:[]).find(x=>x.id===t.id);return s?s.name:t.id}return t.title||TASK_KIND[t.k]}
function taskSub(t){if(t.k==='act')return `Finish ${t.n||1} round${(t.n||1)>1?'s':''}`;if(t.k==='story')return 'Read the story';if(t.k==='quiz')return `${(t.qs||[]).length} questions`;if(t.k==='read')return 'Read'+((t.qs||[]).length?` + ${(t.qs||[]).length} questions`:'');return 'A parent ticks it when done'}
const TASK_ICON={act:'▶',story:'📖',quiz:'?',read:'¶',off:'✓'};
// ======================================================================
// FAMILY SIDE
// p.school = {cls:[{sid,sname,cid,cname,tok,name,at}], hw:[{hid,sid,cid,sname,cname,title,due,tasks,at,prog:[],done:[],sent}]}
const pSch=p=>(p.school=p.school||{cls:[],hw:[]});
const hwOpen=p=>p&&p.role==='child'&&p.school?p.school.hw.filter(h=>h.done.some(x=>!x)):[];
function hwMark(p,h,i){if(!h.done[i]){h.done[i]=Date.now();save();if(h.done.every(Boolean))toast(V4('Homework finished! A parent can send the report to school.','Uy vazifasi tugadi! Ota-ona hisobotni maktabga yuborishi mumkin.','Домашнее задание готово! Родитель может отправить отчёт в школу.','انتهى الواجب! يمكن لأحد الوالدين إرسال التقرير إلى المدرسة.'))}}
// called from logTask (activity rounds) and from the story page (story read)
function hwHook(p,kind,id,pk){if(!p||!p.school||!p.school.hw.length)return;
 p.school.hw.forEach(h=>h.tasks.forEach((t,i)=>{if(h.done[i]||t.k!==kind)return;
  if(kind==='act'){const want=t.room?t.id+'@'+t.room:t.id;if(pk!==want&&!(pk===id&&!t.room&&id===t.id))return;h.prog[i]=(h.prog[i]||0)+1;if(h.prog[i]>=(t.n||1))hwMark(p,h,i);else save()}
  else if(kind==='story'&&t.id===id)hwMark(p,h,i)}))}
// Play-home card for the child
function hwCard(p){const open=hwOpen(p);if(!open.length)return '';const n=open.reduce((s,h)=>s+h.done.filter(x=>!x).length,0);
 return `<button class="card" id="hwgo" style="display:flex;gap:12px;align-items:center;width:100%;text-align:start;margin:0 0 14px;border:2px solid var(--brass,#b08a3e);cursor:pointer"><span style="font-size:28px">🎒</span><span style="flex:1"><b style="display:block;font-size:18px"${langAttr()}>${esc(V4('School homework','Maktab uy vazifasi','Школьное задание','واجب المدرسة'))}</b><small class="muted"${langAttr()}>${esc(V4(`${n} to do`,`${n} ta vazifa`,`Осталось: ${n}`,`${n} للإنجاز`))} · ${esc(open[0].sname)}</small></span><span aria-hidden="true">›</span></button>`}
VIEWS.hw=app=>{const p=P();if(!p)return go('who',{},false,true);const s=pSch(p);
 const list=s.hw.slice().sort((a,b)=>(a.done.every(Boolean)-b.done.every(Boolean))||((a.due||9e15)-(b.due||9e15)));
 app.innerHTML=`<h1${langAttr()}>${esc(V4('Homework','Uy vazifasi','Домашнее задание','الواجب'))}</h1>${list.length?list.map(h=>`<div class="card" style="margin-bottom:14px"><p class="small muted" style="margin:0">${esc(h.sname)} · ${esc(h.cname)}${h.due?` · ${esc(V4('due','muddati','до','حتى'))} ${dshort(h.due)}`:''}</p><h2 style="margin:4px 0 6px">${esc(h.title)}</h2>
  ${h.tasks.map((t,i)=>`<button class="hwt" data-h="${h.hid}" data-i="${i}" style="width:100%;text-align:start;cursor:pointer;font:inherit;color:inherit"><span class="k ${h.done[i]?'hwdone':''}">${h.done[i]?'✓':TASK_ICON[t.k]}</span><span class="x"><b>${esc(taskTitle(t))}</b><small>${t.k==='act'&&!h.done[i]&&(t.n||1)>1?`${h.prog[i]||0} / ${t.n}`:t.k==='off'&&!h.done[i]?esc(V4('A grown-up ticks this when you finish','Tugatganingizda kattalar belgilaydi','Взрослый отметит, когда закончишь','يضع أحد الكبار علامة عند الانتهاء')):h.done[i]?esc(V4('Done','Bajarildi','Готово','تمّ')):esc(taskSub(t))}</small></span></button>`).join('')}</div>`).join(''):`<div class="empty"${langAttr()}>${esc(V4('No homework yet.','Hozircha uy vazifasi yoʻq.','Заданий пока нет.','لا يوجد واجب بعد.'))}</div>`}`;
 $$('[data-h]',app).forEach(b=>b.onclick=()=>{const h=s.hw.find(x=>x.hid===b.dataset.h),i=+b.dataset.i,t=h.tasks[i];
  if(t.k==='act')openAct(t.id,t.room?{room:t.room}:{});else if(t.k==='story')go('story',{id:t.id});else if(t.k==='quiz'||t.k==='read')go('hwtask',{hid:h.hid,i});else toast(V4('Show a grown-up when you finish this.','Tugatgach, kattalarga koʻrsating.','Покажи взрослому, когда закончишь.','أرِ أحد الكبار عندما تنتهي.'))})};
// the school's own quiz or reading, run on the child's device
VIEWS.hwtask=(app,{hid,i})=>{const p=P();if(!p)return go('who',{},false,true);const h=pSch(p).hw.find(x=>x.hid===hid);if(!h)return go('hw',{},false,true);const t=h.tasks[i];
 const qs=t.qs||[];let step=t.k==='read'?-1:0,tries=0,right=0;
 const draw=()=>{if(step===-1){app.innerHTML=`<h1>${esc(t.title||'')}</h1><div class="story card" style="--fs:19px">${String(t.body||'').split(/\n\s*\n/).map(x=>`<p>${esc(x)}</p>`).join('')}</div><p style="text-align:center;margin-top:14px"><button class="btn pri" id="nx">${esc(qs.length?V4('Answer the questions','Savollarga javob berish','Ответить на вопросы','أجب عن الأسئلة'):V4('I finished reading','Oʻqib tugatdim','Я дочитал(а)','أنهيت القراءة'))}</button></p>`;$('#nx').onclick=()=>{if(qs.length){step=0;draw()}else{hwMark(p,h,i);go('hw',{},false,true)}};return}
  if(step>=qs.length){if(qs.length){h.sc=h.sc||[];h.sc[i]=[right,qs.length]}hwMark(p,h,i);save();app.innerHTML=`<div class="card" style="text-align:center"><p class="wt" style="font-size:26px">✓ ${esc(V4('Finished!','Tugadi!','Готово!','انتهيت!'))}</p><button class="btn pri" id="bk">${esc(V4('Back to homework','Uy vazifasiga qaytish','К заданиям','العودة إلى الواجب'))}</button></div>`;$('#bk').onclick=()=>go('hw',{},false,true);sfx('win');return}
  const q=qs[step];tries=0;
  app.innerHTML=`<p class="small muted">${esc(t.title||'')} · ${step+1} / ${qs.length}</p><h2 style="font-size:24px">${esc(q.q)}</h2><div id="opts">${q.o.map((o,j)=>`<button class="qopt2" data-j="${j}">${esc(o)}</button>`).join('')}</div><div class="fb" id="fb" aria-live="polite"></div>`;
  say(q.q,curLang());
  $$('[data-j]',app).forEach(b=>b.onclick=()=>{const j=+b.dataset.j;if(j===q.r){if(!tries)right++;b.classList.add('ok');sfx('good');$('#fb').textContent=V4('Right!','Toʻgʻri!','Верно!','صحيح!');$$('[data-j]',app).forEach(x=>x.disabled=true);setTimeout(()=>{step++;draw()},800)}
   else{tries++;b.classList.add('no');b.disabled=true;sfx('bad');if(tries>=(q.o.length<=3?1:2)){$$('[data-j]',app).forEach(x=>{x.disabled=true;if(+x.dataset.j===q.r)x.classList.add('ok')});$('#fb').textContent=V4('The answer is: ','Javob: ','Ответ: ','الجواب: ')+q.o[q.r];setTimeout(()=>{step++;draw()},1800)}else $('#fb').textContent=V4('Try again.','Yana urinib koʻring.','Попробуй ещё раз.','حاول مرة أخرى.')}})};
 draw()};
// ---------- parent: School page ----------
VIEWS['p-school']=app=>{if(!guard(app))return;
 const draw=()=>{const kp=kidPicker(app,draw);const k=kp.k;if(!k){app.innerHTML='<div class="empty">Add a child first.</div>';return}const s=pSch(k),nm=esc(shortName(k));
  app.innerHTML=`<h1 class="ttl">School</h1>${kp.h}
  <p class="muted">Nothing reaches ${nm} from a school until you approve it here, and nothing goes back unless you send it. The school sees whether each homework task is done, and quiz scores only if you tick the box when you send a report.</p>
  <h2>Classes</h2>${s.cls.length?`${s.cls.map(c=>`<div class="card" style="margin-bottom:10px"><b>🏫 ${esc(c.sname)} · ${esc(c.cname)}</b><br><small class="muted">${nm} is “${esc(c.name)}” here · joined ${dshort(c.at)}</small><div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button class="btn sm" data-rj="${c.cid}">Send join code again</button><button class="btn sm" data-lv="${c.cid}">Leave class</button></div></div>`).join('')}`:`<p class="small muted">${nm} is not in any class.</p>`}
  <h2>Homework</h2>${s.hw.length?s.hw.map(h=>{const d=h.done.filter(Boolean).length;return `<div class="card" style="margin-bottom:12px"><p class="small muted" style="margin:0">${esc(h.sname)} · ${esc(h.cname)}${h.due?' · due '+dshort(h.due):''}</p><b>${esc(h.title)}</b> <span class="tag">${d}/${h.tasks.length} done</span>
   ${h.tasks.map((t,i)=>t.k==='off'?`<label class="lrow" style="cursor:pointer"><span class="li">✓</span><span class="lt"><b>${esc(taskTitle(t))}</b><small>${esc(t.body||'')}</small></span><input type="checkbox" data-off="${h.hid}:${i}" ${h.done[i]?'checked':''} aria-label="Done"></label>`:'').join('')}
   <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button class="btn pri sm" data-rep="${h.hid}">Send report${h.sent?' again':''}</button><button class="btn sm" data-del="${h.hid}">Remove</button></div>${h.sent?`<p class="small muted" style="margin:6px 0 0">Report sent ${dshort(h.sent)}</p>`:''}</div>`}).join(''):`<p class="small muted">No homework yet.</p>`}
  <h2>Add a code from school</h2><p class="small muted">Paste a class invite or a homework code the teacher sent you.</p>${pasteBox('sc-in','Paste the code from school here')}`;
  kp.bind();
  bindPaste(app,async r=>{if(r.type==='J')return joinClass(k,r.d,draw);if(r.type==='H')return addHw(k,r.d,draw);toast('That code is meant for the school, not for families.')});
  $$('[data-rj]',app).forEach(b=>b.onclick=()=>sendJoin(k,s.cls.find(c=>c.cid===b.dataset.rj)));
  $$('[data-lv]',app).forEach(b=>b.onclick=async()=>{if(!await askPin('Leave this class?','<p class="small">Homework from this class is removed from this device.</p>'))return;s.cls=s.cls.filter(c=>c.cid!==b.dataset.lv);s.hw=s.hw.filter(h=>h.cid!==b.dataset.lv);save();draw()});
  $$('[data-off]',app).forEach(c=>c.onchange=()=>{const[hid,i]=c.dataset.off.split(':');const h=s.hw.find(x=>x.hid===hid);if(c.checked)hwMark(k,h,+i);else{h.done[+i]=0;save()}draw()});
  $$('[data-rep]',app).forEach(b=>b.onclick=()=>sendReport(k,s.hw.find(h=>h.hid===b.dataset.rep),draw));
  $$('[data-del]',app).forEach(b=>b.onclick=async()=>{if(!await askPin('Remove this homework?'))return;s.hw=s.hw.filter(h=>h.hid!==b.dataset.del);save();draw()})};
 draw()};
async function joinClass(k,d,redraw){const s=pSch(k);if(!d.sid||!d.cid)return toast('That invite is incomplete.');
 if(s.cls.some(c=>c.cid===d.cid)){toast(shortName(k)+' is already in this class.');return}
 const def=shortName(k);const body=`<p class="small"><b>${esc(d.sname)}</b> invites a child to <b>${esc(d.cname)}</b>${d.teacher?` (teacher: ${esc(d.teacher)})`:''}.</p><p class="small">Joining lets you accept homework from this class for <b>${esc(def)}</b>. The school will only see the name below and whether homework is done.</p><label class="small">Name the school will see<br><input id="jn" value="${esc(def)}" maxlength="40" style="width:100%;font-size:16px;padding:8px;border-radius:10px;border:1px solid var(--line)"></label>`;
 let name=def;const onIn=e=>{if(e.target&&e.target.id==='jn')name=e.target.value.trim()||def};document.addEventListener('input',onIn,true);
 const ok=await askPin('Join this class?',body);document.removeEventListener('input',onIn,true);if(!ok)return;
 const c={sid:d.sid,sname:d.sname,cid:d.cid,cname:d.cname,tok:sid8(),name,at:Date.now()};s.cls.push(c);save();redraw&&redraw();toast('Joined. Now send the join code to the teacher.');sendJoin(k,c)}
async function sendJoin(k,c){const code=await codeOf('A',{sid:c.sid,cid:c.cid,tok:c.tok,name:c.name});
 shareCode('Afia Kids — joined '+c.cname,`${c.name} has joined ${c.cname} at ${c.sname} on Afia Kids. Teacher: open Afia Kids → School → Inbox and paste this code.`,code,'afia-join-'+c.name.replace(/\W+/g,'-'))}
async function addHw(k,d,redraw){const s=pSch(k);const c=s.cls.find(x=>x.cid===d.cid&&x.sid===d.sid);
 if(!c){toast(`${shortName(k)} is not in ${d.cname||'this class'}. Join the class first.`);return}
 if(s.hw.some(h=>h.hid===d.hid)){toast('This homework is already added.');return}
 const tasks=(d.tasks||[]).filter(t=>TASK_KIND[t.k]&&(t.k!=='act'||ACT[t.id]));
 const turnOn=tasks.filter(t=>t.k==='act'&&!allowed(k,t.id)).map(t=>aT(t.id,ACT[t.id]));
 const rooms=[...new Set(tasks.filter(t=>t.k==='act'&&t.room&&!roomsOf(k).includes(t.room)&&t.room!==k.lang).map(t=>t.room))];
 const stories=tasks.filter(t=>t.k==='story'&&(k.storyOff||[]).includes(t.id)).map(t=>taskTitle(t));
 const body=`<p class="small"><b>${esc(d.title)}</b> from ${esc(d.sname)} · ${esc(d.cname)}${d.due?' · due '+dshort(d.due):''}</p><ol class="small" style="text-align:start;padding-inline-start:20px">${tasks.map(t=>`<li><b>${esc(taskTitle(t))}</b> — ${esc(TASK_KIND[t.k])}, ${esc(taskSub(t))}</li>`).join('')}</ol>${turnOn.length||rooms.length||stories.length?`<p class="small" style="text-align:start">Approving also turns on for ${esc(shortName(k))}: ${esc([...turnOn,...rooms.map(r=>roomOf(r).n.en+' room'),...stories.map(x=>'story “'+x+'”')].join(', '))}.</p>`:''}${(d.tasks||[]).length>tasks.length?'<p class="small">Some tasks need a newer app version and were skipped.</p>':''}`;
 if(!await askPin('Approve this homework?',body))return;
 tasks.forEach(t=>{if(t.k==='act'){k.ap=k.ap||{};k.ap[t.id]=true;if(t.room&&t.room!==k.lang)k.rooms=[...new Set([...roomsOf(k),t.room])]}if(t.k==='story')k.storyOff=(k.storyOff||[]).filter(x=>x!==t.id)});
 s.hw.push({hid:d.hid,sid:d.sid,cid:d.cid,sname:d.sname,cname:d.cname,title:d.title,due:d.due||0,tasks,at:Date.now(),prog:tasks.map(()=>0),done:tasks.map(()=>0),sent:0});save();redraw&&redraw();toast('Homework added for '+shortName(k))}
async function sendReport(k,h,redraw){const c=pSch(k).cls.find(x=>x.cid===h.cid);if(!c)return toast('This child is no longer in that class.');
 const d=h.done.filter(Boolean).length;const sc=h.sc||[];const hasSc=h.tasks.some((t,i)=>sc[i]);
 // quiz scores leave the device only if the parent ticks the box; done / not done is the default, as before
 let withSc=false;const onCh=e=>{if(e.target&&e.target.id==='rsc')withSc=!!e.target.checked};document.addEventListener('change',onCh,true);
 const ok=await askPin('Send report to school?',`<p class="small">The school will see: <b>${esc(c.name)}</b>, “${esc(h.title)}”, ${d} of ${h.tasks.length} tasks done.</p><ol class="small" style="text-align:start;padding-inline-start:20px">${h.tasks.map((t,i)=>`<li>${esc(taskTitle(t))}: <b>${h.done[i]?'done':'not done'}</b>${sc[i]?` <span class="muted">(right first time: ${sc[i][0]} of ${sc[i][1]})</span>`:''}</li>`).join('')}</ol>${hasSc?'<label class="small" style="display:flex;gap:8px;align-items:center;text-align:start"><input type="checkbox" id="rsc"> Also share the quiz scores shown in brackets</label><p class="small muted" style="text-align:start">Left unticked, the school sees only done or not done.</p>':''}`);
 document.removeEventListener('change',onCh,true);if(!ok)return;
 const body={sid:c.sid,cid:c.cid,tok:c.tok,name:c.name,hid:h.hid,done:h.done.map(x=>x?1:0),at:Date.now()};if(withSc&&hasSc)body.sc=h.tasks.map((t,i)=>sc[i]||0);
 const code=await codeOf('R',body);
 h.sent=Date.now();save();redraw&&redraw();
 shareCode('Afia Kids report — '+h.title,`Homework report: ${c.name}, “${h.title}” (${c.cname}) — ${d}/${h.tasks.length} done. Teacher: open Afia Kids → School → Inbox and paste this code.`,code,'afia-report-'+c.name.replace(/\W+/g,'-'))}
// ======================================================================
// SCHOOL SIDE  (SCH = {name,teacher,pin,classes:[{cid,name,grade,roster:[{tok,name,at}],hw:[{hid,title,due,tasks,at,rep:{tok:{done,at}}}]}],lib:[content]})
let SCH_OPEN=false;
function schPin(title){return new Promise(res=>{const d=document.createElement('div');d.className='timesup pinask';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML=`<div class="winbox" style="max-width:400px"><p class="wt" style="font-size:24px">${esc(title)}</p>${pinBoxes(6,'School PIN')}<div class="fb bad" aria-live="polite"></div><div class="row" style="justify-content:center"><button type="button" class="btn" data-x>Cancel</button></div></div>`;
 const m=$('.fb',d),done=v=>{d.remove();res(v)};$('[data-x]',d).onclick=()=>done(false);document.body.appendChild(d);
 const bx=bindPin(d,v=>{if(SCH&&String(v)===String(SCH.pin))done(true);else{m.textContent='That PIN didn’t match.';bx.shake();bx.clear()}})})}
const schGuard=app=>{if(!SCH){go('school-setup',{},false,true);return false}if(!SCH_OPEN){app.innerHTML=`<div class="card" style="max-width:420px;margin:40px auto;text-align:center"><p class="wt" style="font-size:24px">🏫 ${esc(SCH.name)}</p><button class="btn pri" id="su">Unlock school profile</button></div>`;$('#su').onclick=async()=>{if(await schPin('School PIN')){SCH_OPEN=true;render()}};return false}return true};
VIEWS['school-setup']=app=>{SES.pid=null;SES.parent=false;updTop();
 if(SCH)return go('school',{},false,true);
 app.innerHTML=`<h1>Create a school profile</h1><p class="muted">For a teacher or school. It stays on this device. Families join your classes with a code, accept your homework with their parent PIN, and send back done / not done.</p>
 <div class="card" style="max-width:520px"><label>School name<br><input id="sn" maxlength="60" style="width:100%;font-size:16px;padding:10px;border-radius:10px;border:1px solid var(--line)"></label><br><br>
 <label>Your name (shown to families)<br><input id="tn" maxlength="40" style="width:100%;font-size:16px;padding:10px;border-radius:10px;border:1px solid var(--line)"></label><br><br>
 <label>School PIN (6 digits)<br><input id="sp" inputmode="numeric" maxlength="6" pattern="[0-9]*" style="width:100%;font-size:16px;padding:10px;border-radius:10px;border:1px solid var(--line)"></label><div class="fb bad" id="sfb"></div>
 <p><button class="btn pri" id="mk">Create school profile</button></p></div>`;
 $('#mk').onclick=()=>{const n=$('#sn').value.trim(),t=$('#tn').value.trim(),pn=$('#sp').value.trim();if(!n)return $('#sfb').textContent='Add the school name.';if(!/^\d{6}$/.test(pn))return $('#sfb').textContent='The PIN must be 6 digits.';
  SCH={sid:sid8(),name:n,teacher:t,pin:pn,classes:[],lib:[],at:Date.now()};schSave();SCH_OPEN=true;go('school',{},false,true)}};
VIEWS.school=app=>{SES.pid=null;SES.parent=false;updTop();if(!schGuard(app))return;
 app.innerHTML=`<div class="row" style="justify-content:space-between;align-items:center;flex-wrap:wrap"><h1 style="margin:0">🏫 ${esc(SCH.name)}</h1><button class="btn sm" id="lk">Lock</button></div><p class="muted">${esc(SCH.teacher||'')}</p>
 <div class="row" style="gap:8px;flex-wrap:wrap;margin:10px 0 18px"><button class="btn pri" id="nc">+ New class</button><button class="btn" id="ib">Inbox: paste a family code</button><button class="btn" id="lb">My content</button><button class="btn" id="cg">Afia Kids catalog</button></div>
 <div class="schg">${SCH.classes.map(c=>{const hw=c.hw.length,last=c.hw[c.hw.length-1];return `<button class="card" data-c="${c.cid}" style="text-align:start;cursor:pointer;font:inherit;color:inherit"><b style="font-size:20px">${esc(c.name)}</b><br><small class="muted">${c.roster.length} student${c.roster.length===1?'':'s'} · ${hw} homework</small>${last?`<br><small>Latest: ${esc(last.title)} — ${Object.values(last.rep||{}).filter(r=>r.done.every(Boolean)).length}/${c.roster.length} done</small>`:''}</button>`}).join('')||'<div class="empty">No classes yet. Create one, then share its invite code with families.</div>'}</div>
 <p class="small muted" style="margin-top:24px">Everything here stays on this device. Back up: <button class="btn sm" id="bk">Copy school backup</button></p>`;
 $('#lk').onclick=()=>{SCH_OPEN=false;go('who',{},false,true)};$('#nc').onclick=()=>{const n=prompt0('Class name (e.g. Grade 3B)');if(n){const c={cid:sid8(),name:n,roster:[],hw:[],at:Date.now()};SCH.classes.push(c);schSave();go('school-class',{cid:c.cid})}};
 $('#ib').onclick=()=>go('school-inbox');$('#lb').onclick=()=>go('school-lib');$('#cg').onclick=()=>go('school-catalog',{});
 $$('[data-c]',app).forEach(b=>b.onclick=()=>go('school-class',{cid:b.dataset.c}));
 $('#bk').onclick=async()=>{try{await navigator.clipboard.writeText('AFIA-SCHOOL-BACKUP '+JSON.stringify(SCH));toast('Backup copied. Keep it somewhere safe.')}catch(e){toast('Could not copy')}}};
// small inline prompt (window.prompt is blocked in some installed apps)
function prompt0(label){try{return (window.prompt(label)||'').trim()}catch(e){return ''}}
const schClass=cid=>SCH&&SCH.classes.find(c=>c.cid===cid);
VIEWS['school-class']=(app,{cid})=>{if(!schGuard(app))return;const c=schClass(cid);if(!c)return go('school',{},false,true);
 app.innerHTML=`<h1>${esc(c.name)}</h1><p class="small muted">${esc(SCH.name)}</p>
 <div class="card" style="margin-bottom:16px"><h2 style="margin-top:0">Invite families</h2><p class="small">Send this to parents. They paste it in Afia Kids → Parent → School, approve with their PIN, and send you back a join code for your Inbox.</p><button class="btn pri" id="inv">Share invite</button></div>
 <div class="row" style="justify-content:space-between;align-items:center"><h2>Homework</h2><button class="btn pri" id="nh">+ New homework</button></div>
 ${c.hw.length?`<div style="overflow-x:auto"><table class="sch-roster" style="width:100%;border-collapse:collapse"><thead><tr><th>Student</th>${c.hw.map(h=>`<th><button class="btn sm" data-h="${h.hid}" title="${esc(h.title)}">${esc(h.title.slice(0,14))}${h.title.length>14?'…':''}</button><br><small>${h.due?'due '+dshort(h.due):''}</small></th>`).join('')}</tr></thead><tbody>
  ${c.roster.map(s=>`<tr><td>${esc(s.name)}</td>${c.hw.map(h=>{const r=(h.rep||{})[s.tok];const scs=r&&Array.isArray(r.sc)?r.sc.filter(Boolean):[];const sct=scs.length?`<br><small>quiz ${scs.reduce((a,x)=>a+x[0],0)}/${scs.reduce((a,x)=>a+x[1],0)}</small>`:'';return `<td>${!r?'<span class="muted">—</span>':r.done.every(Boolean)?'<b style="color:#2f6b45">✓ done</b>'+sct:`${r.done.filter(Boolean).length}/${r.done.length}`+sct}</td>`}).join('')}</tr>`).join('')||`<tr><td colspan="${c.hw.length+1}" class="muted">No students yet. Join codes from parents go in the Inbox.</td></tr>`}</tbody></table></div><p class="small muted">— means no report yet. Reports arrive when a parent sends one. Quiz scores show only when a parent chose to share them.</p>`:'<p class="small muted">No homework yet.</p>'}
 <h2>Students</h2>${c.roster.length?`<div class="lrows">${c.roster.map(s=>`<div class="lrow"><span class="li">👤</span><span class="lt"><b>${esc(s.name)}</b><small>joined ${dshort(s.at)}</small></span><button class="btn sm" data-rm="${s.tok}">Remove</button></div>`).join('')}</div>`:'<p class="small muted">None yet.</p>'}
 <p style="margin-top:20px"><button class="btn sm" id="dc">Delete class</button></p>`;
 $('#inv').onclick=async()=>{const code=await codeOf('J',{sid:SCH.sid,sname:SCH.name,teacher:SCH.teacher,cid:c.cid,cname:c.name});shareCode('Join '+c.name+' on Afia Kids',`${SCH.name} invites your child to ${c.name} on Afia Kids. Open Afia Kids → Parent → School and paste this code. You approve every homework with your parent PIN.`,code,'afia-invite-'+c.name.replace(/\W+/g,'-'))};
 $('#nh').onclick=()=>go('school-hw',{cid});
 $$('[data-h]',app).forEach(b=>b.onclick=()=>go('school-hw',{cid,hid:b.dataset.h}));
 $$('[data-rm]',app).forEach(b=>b.onclick=async()=>{if(!await schPin('Remove student?'))return;c.roster=c.roster.filter(s=>s.tok!==b.dataset.rm);schSave();render()});
 $('#dc').onclick=async()=>{if(!await schPin('Delete '+c.name+'?'))return;SCH.classes=SCH.classes.filter(x=>x!==c);schSave();go('school',{},false,true)}};
// homework editor: tasks from the Afia Kids catalog or from the school's own content
VIEWS['school-hw']=(app,{cid,hid})=>{if(!schGuard(app))return;const c=schClass(cid);if(!c)return go('school',{},false,true);
 const ui=SES.ui.schHw=SES.ui.schHw&&SES.ui.schHw.cid===cid&&SES.ui.schHw.hid===hid?SES.ui.schHw:{cid,hid,d:hid?JSON.parse(JSON.stringify(c.hw.find(h=>h.hid===hid))):{hid:sid8(),title:'',due:0,tasks:[]}};const h=ui.d;const isNew=!c.hw.some(x=>x.hid===h.hid);
 const due=h.due?(d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`)(new Date(h.due)):'';// local date, not UTC
 app.innerHTML=`<h1>${isNew?'New homework':esc(h.title)}</h1><p class="small muted">${esc(c.name)}</p>
 <div class="card"><label>Title<br><input id="ht" value="${esc(h.title)}" maxlength="60" style="width:100%;font-size:16px;padding:10px;border-radius:10px;border:1px solid var(--line)"></label><br><br><label>Due date<br><input id="hd" type="date" value="${due}" style="font-size:16px;padding:8px;border-radius:10px;border:1px solid var(--line)"></label></div>
 <h2>Tasks</h2>${h.tasks.map((t,i)=>`<div class="hwt"><span class="k">${TASK_ICON[t.k]}</span><span class="x"><b>${esc(taskTitle(t))}</b><small>${esc(TASK_KIND[t.k])} · ${esc(taskSub(t))}</small></span>${t.k==='act'?`<label class="small">Rounds <input type="number" min="1" max="20" value="${t.n||1}" data-n="${i}" style="width:56px;font-size:16px"></label>`:''}<button class="btn sm" data-x="${i}" aria-label="Remove task">✕</button></div>`).join('')||'<p class="small muted">No tasks yet.</p>'}
 <div class="row" style="gap:8px;flex-wrap:wrap;margin:10px 0 18px"><button class="btn" id="ac">+ From Afia Kids catalog</button><button class="btn" id="al">+ From my content</button></div>
 <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn pri" id="sv">${isNew?'Save':'Save changes'}</button>${!isNew?'<button class="btn pri" id="sh">Share with families</button><button class="btn" id="dl">Delete</button>':''}</div>
 ${!isNew?'<p class="small muted">Edited homework must be shared again. Families who already added the old version keep it.</p>':''}`;
 const keep=()=>{h.title=$('#ht').value.trim();const v=$('#hd').value;h.due=v?new Date(v+'T23:59').getTime():0;$$('[data-n]',app).forEach(x=>{h.tasks[+x.dataset.n].n=Math.max(1,Math.min(20,+x.value||1))})};
 $$('[data-x]',app).forEach(b=>b.onclick=()=>{keep();h.tasks.splice(+b.dataset.x,1);render()});
 $('#ac').onclick=()=>{keep();go('school-catalog',{pick:1,cid,hid:h.hid})};$('#al').onclick=()=>{keep();go('school-lib',{pick:1,cid,hid:h.hid})};
 $('#sv').onclick=()=>{keep();if(!h.title)return toast('Add a title.');if(!h.tasks.length)return toast('Add at least one task.');const i=c.hw.findIndex(x=>x.hid===h.hid);const sv={...h,at:Date.now(),rep:i>=0?c.hw[i].rep||{}:{}};if(i>=0)c.hw[i]=sv;else c.hw.push(sv);schSave();SES.ui.schHw=null;go('school-hw',{cid,hid:h.hid},false)};
 if($('#sh'))$('#sh').onclick=async()=>{const d={sid:SCH.sid,sname:SCH.name,cid:c.cid,cname:c.name,hid:h.hid,title:h.title,due:h.due,tasks:h.tasks};const code=await codeOf('H',d);
  shareCode('Homework: '+h.title,`Homework from ${SCH.name} (${c.name}): “${h.title}”${h.due?', due '+dshort(h.due):''}. Parent: open Afia Kids → Parent → School and paste this code to review and approve it.`,code,'afia-homework-'+h.title.replace(/\W+/g,'-'))};
 if($('#dl'))$('#dl').onclick=async()=>{if(!await schPin('Delete homework?'))return;c.hw=c.hw.filter(x=>x.hid!==h.hid);schSave();SES.ui.schHw=null;go('school-class',{cid},false,true)}};
// the Afia Kids "marketplace": every activity and story, filterable, to add to homework
VIEWS['school-catalog']=(app,{pick,cid,hid})=>{if(!schGuard(app))return;const f=SES.ui.schCat=SES.ui.schCat||{s:'',age:'',q:'',tab:'act'};
 const ui=SES.ui.schHw;const add=t=>{if(!ui||!pick)return;ui.d.tasks.push(t);toast('Added: '+taskTitle(t));back()};
 const subs=SUBJ_ORDER.filter(s=>s!=='Quran');
 const acts=Object.entries(ACT).filter(([id,a])=>!a.hidden&&a.subj!=='Quran'&&(!f.s||a.subj===f.s)&&(!f.age||((a.ages||[3,99])[0]<=+f.age&&(a.ages||[3,99])[1]>=+f.age))&&(!f.q||(aT(id,a)+' '+(a.desc||'')).toLowerCase().includes(f.q.toLowerCase())));
 const stories=(typeof STORIES!=='undefined'?STORIES:[]).concat(typeof PROPHETS!=='undefined'?PROPHETS:[]).filter(s=>!f.q||s.name.toLowerCase().includes(f.q.toLowerCase()));
 app.innerHTML=`<h1>Afia Kids catalog</h1><p class="small muted">${pick?'Tap Add to put it in the homework.':'Everything families can be assigned.'} Language-room activities can be set to one language.</p>
 <div class="seg" style="margin:10px 0"><button data-t="act" class="${f.tab==='act'?'on':''}">Activities (${Object.values(ACT).filter(a=>!a.hidden&&a.subj!=='Quran').length})</button><button data-t="story" class="${f.tab==='story'?'on':''}">Stories (${stories.length})</button></div>
 <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:12px"><input id="cq" type="search" placeholder="Search" value="${esc(f.q)}" style="font-size:16px;padding:8px;border-radius:10px;border:1px solid var(--line);flex:1 1 160px">${f.tab==='act'?`<select id="cs" aria-label="Subject" style="font-size:16px;padding:8px;border-radius:10px"><option value="">All subjects</option>${subs.map(s=>`<option ${f.s===s?'selected':''}>${esc(s)}</option>`).join('')}</select><select id="ca" aria-label="Age" style="font-size:16px;padding:8px;border-radius:10px"><option value="">All ages</option>${Array.from({length:17},(_,i)=>i+2).map(a=>`<option ${+f.age===a?'selected':''}>${a}</option>`).join('')}</select>`:''}</div>
 <div class="lrows">${f.tab==='act'?acts.slice(0,200).map(([id,a])=>{const L=(actLangs(a)||[]).filter(x=>['ar','en','uz','ru'].includes(x));return `<div class="lrow"><span class="li">${actIcon(id,a)}</span><span class="lt"><b>${esc(aT(id,a))}</b><small>${esc(a.subj)} · ages ${(a.ages||[3,99]).join('–')} · ${esc(a.desc||'')}</small></span>${pick?`${L.length>1?`<select data-rl="${id}" aria-label="Language" style="font-size:15px;padding:6px;border-radius:8px"><option value="">Child's own language</option>${L.map(l=>`<option value="${l}">${esc(roomOf(l).n.en)} room</option>`).join('')}</select>`:''}<button class="btn sm pri" data-a="${id}">Add</button>`:''}</div>`}).join('')||'<div class="empty">Nothing matches.</div>'
  :stories.map(s=>`<div class="lrow"><span class="li">📖</span><span class="lt"><b>${esc(s.name)}</b><small>${esc(s.years||'')}</small></span>${pick?`<button class="btn sm pri" data-s="${s.id}">Add</button>`:''}</div>`).join('')}</div>`;
 $$('[data-t]',app).forEach(b=>b.onclick=()=>{f.tab=b.dataset.t;f.q='';render()});
 $('#cq').oninput=e=>{f.q=e.target.value;clearTimeout(f.tm);f.tm=setTimeout(()=>{render();const i=$('#cq');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},350)};
 if($('#cs'))$('#cs').onchange=e=>{f.s=e.target.value;render()};if($('#ca'))$('#ca').onchange=e=>{f.age=e.target.value;render()};
 $$('[data-a]',app).forEach(b=>b.onclick=()=>{const sel=$(`[data-rl="${b.dataset.a}"]`,app);const t={k:'act',id:b.dataset.a,n:3};if(sel&&sel.value&&sel.value!=='')t.room=sel.value;add(t)});
 $$('[data-s]',app).forEach(b=>b.onclick=()=>add({k:'story',id:b.dataset.s}))};
// the school's own content: quizzes, readings, offline tasks; typed in or uploaded as a CSV / text file
VIEWS['school-lib']=(app,{pick,edit})=>{if(!schGuard(app))return;const ui=SES.ui.schHw;
 if(edit!=null)return libEdit(app,edit);
 app.innerHTML=`<h1>My content</h1><p class="small muted">Your own quizzes, readings and offline tasks. They travel inside the homework code, so families need nothing else.</p>
 <div class="row" style="gap:8px;flex-wrap:wrap;margin:10px 0 16px"><button class="btn pri" data-new="quiz">+ Quiz</button><button class="btn pri" data-new="read">+ Reading</button><button class="btn pri" data-new="off">+ Offline task</button><label class="btn" style="cursor:pointer">Upload quiz (CSV)<input type="file" accept=".csv,.txt,text/csv,text/plain" id="csv" hidden></label></div>
 <p class="small muted">CSV format, one question per line: <code>question, correct answer, wrong answer, wrong answer, wrong answer</code></p>
 <div class="lrows">${SCH.lib.map((x,i)=>`<div class="lrow"><span class="li">${TASK_ICON[x.k]}</span><span class="lt"><b>${esc(x.title)}</b><small>${esc(TASK_KIND[x.k])} · ${esc(taskSub(x))}</small></span>${pick?`<button class="btn sm pri" data-p="${i}">Add</button>`:''}<button class="btn sm" data-e="${i}">Edit</button></div>`).join('')||'<div class="empty">No content yet.</div>'}</div>`;
 $$('[data-new]',app).forEach(b=>b.onclick=()=>{SCH.lib.push({cid:sid8(),k:b.dataset.new,title:'',body:'',qs:[]});schSave();go('school-lib',{pick,edit:SCH.lib.length-1})});
 $$('[data-e]',app).forEach(b=>b.onclick=()=>go('school-lib',{pick,edit:+b.dataset.e}));
 $$('[data-p]',app).forEach(b=>b.onclick=()=>{if(!ui)return;const x=JSON.parse(JSON.stringify(SCH.lib[+b.dataset.p]));delete x.cid;ui.d.tasks.push(x);toast('Added: '+x.title);back()});
 $('#csv').onchange=async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const qs=parseCSVq(await f.text());if(!qs.length)return toast('No questions found. Use: question, correct, wrong, wrong');SCH.lib.push({cid:sid8(),k:'quiz',title:f.name.replace(/\.\w+$/,''),qs});schSave();toast(qs.length+' questions imported');render()}};
function parseCSVq(txt){const rows=[];for(const line of String(txt).split(/\r?\n/)){if(!line.trim())continue;const cells=[];let cur='',q=false;for(let i=0;i<line.length;i++){const ch=line[i];if(ch==='"'){if(q&&line[i+1]==='"'){cur+='"';i++}else q=!q}else if((ch===','||ch===';'||ch==='\t')&&!q){cells.push(cur.trim());cur=''}else cur+=ch}cells.push(cur.trim());
 const c=cells.filter(Boolean);if(c.length<3)continue;if(/^question$/i.test(c[0]))continue;const o=c.slice(1,5);const ix=shuffle(o.map((_,i)=>i));rows.push({q:c[0],o:ix.map(i=>o[i]),r:ix.indexOf(0)})}return rows}
function libEdit(app,i){const x=SCH.lib[i];if(!x)return go('school-lib',{},false,true);const inp='width:100%;font-size:16px;padding:10px;border-radius:10px;border:1px solid var(--line)';
 app.innerHTML=`<h1>${esc(TASK_KIND[x.k])}</h1><div class="card"><label>Title<br><input id="lt" value="${esc(x.title)}" maxlength="80" style="${inp}"></label>
 ${x.k!=='quiz'?`<br><br><label>${x.k==='read'?'Reading text':'Instructions for the family'}<br><textarea id="lbd" rows="${x.k==='read'?10:4}" style="${inp}">${esc(x.body||'')}</textarea></label>`:''}</div>
 ${x.k!=='off'?`<h2>Questions${x.k==='read'?' (optional)':''}</h2><div id="qs">${(x.qs||[]).map((q,j)=>`<div class="card" style="margin-bottom:10px"><input data-q="${j}" value="${esc(q.q)}" placeholder="Question" style="${inp};font-weight:700">${[0,1,2,3].map(o=>`<div class="row" style="gap:6px;margin-top:6px;align-items:center"><input type="radio" name="r${j}" data-r="${j}:${o}" ${q.r===o?'checked':''} aria-label="Correct answer"><input data-o="${j}:${o}" value="${esc(q.o[o]||'')}" placeholder="${o===0?'Answer':'Another answer (optional)'}" style="${inp}"></div>`).join('')}<button class="btn sm" data-dq="${j}" style="margin-top:6px">Remove question</button></div>`).join('')}</div><button class="btn" id="aq">+ Question</button> <span class="small muted">Tick the correct answer.</span>`:''}
 <div class="row" style="gap:8px;margin-top:18px"><button class="btn pri" id="ls">Save</button><button class="btn" id="ld">Delete</button></div>`;
 const keep=()=>{x.title=$('#lt').value.trim();if($('#lbd'))x.body=$('#lbd').value;$$('[data-q]',app).forEach(e=>{x.qs[+e.dataset.q].q=e.value.trim()});$$('[data-o]',app).forEach(e=>{const[j,o]=e.dataset.o.split(':').map(Number);x.qs[j].o[o]=e.value.trim()});$$('[data-r]',app).forEach(e=>{if(e.checked){const[j,o]=e.dataset.r.split(':').map(Number);x.qs[j].r=o}})};
 if($('#aq'))$('#aq').onclick=()=>{keep();x.qs.push({q:'',o:['','','',''],r:0});render()};
 $$('[data-dq]',app).forEach(b=>b.onclick=()=>{keep();x.qs.splice(+b.dataset.dq,1);render()});
 $('#ls').onclick=()=>{keep();if(!x.title)return toast('Add a title.');
  x.qs=(x.qs||[]).map(q=>{const o=q.o.map((t,k)=>[t,k]).filter(([t])=>t);const r=o.findIndex(([,k])=>k===q.r);return{q:q.q,o:o.map(([t])=>t),r:r<0?0:r}}).filter(q=>q.q&&q.o.length>=2);
  if(x.k==='quiz'&&!x.qs.length)return toast('Add at least one question with two answers.');if(x.k!=='quiz'&&!String(x.body||'').trim())return toast(x.k==='read'?'Add the reading text.':'Add the instructions.');schSave();toast('Saved');back()};
 $('#ld').onclick=async()=>{if(!await schPin('Delete this content?'))return;SCH.lib.splice(i,1);schSave();go('school-lib',{},false,true)}}
// Inbox: join codes and reports from families
VIEWS['school-inbox']=app=>{if(!schGuard(app))return;
 app.innerHTML=`<h1>Inbox</h1><p class="small muted">Paste a join code or a homework report a parent sent you. You can paste several messages at once.</p>${pasteBox('ib-in','Paste one or more codes from families')}<div id="ibr"></div>`;
 const handle=async txt=>{const codes=String(txt).match(/AFIA:[AR]:[zr][A-Za-z0-9_-]+/g)||[];const out=[];
  for(const cd of codes){const r=await parseCode(cd);if(!r||r.err){out.push('✗ A damaged code was skipped');continue}const d=r.d;if(d.sid!==SCH.sid){out.push('✗ A code for another school was skipped');continue}const c=schClass(d.cid);if(!c){out.push('✗ A code for a deleted class was skipped');continue}
   if(r.type==='A'){const s=c.roster.find(x=>x.tok===d.tok);if(s){s.name=d.name;out.push(`✓ ${d.name} is already in ${c.name}`)}else{c.roster.push({tok:d.tok,name:d.name,at:Date.now()});out.push(`✓ ${d.name} joined ${c.name}`)}}
   else{const h=c.hw.find(x=>x.hid===d.hid);if(!h){out.push(`✗ Report for unknown homework from ${d.name}`);continue}if(!c.roster.some(x=>x.tok===d.tok))c.roster.push({tok:d.tok,name:d.name,at:Date.now()});h.rep=h.rep||{};const old=h.rep[d.tok];if(!old||(d.at||0)>=(old.at||0))h.rep[d.tok]=Array.isArray(d.sc)?{done:d.done,sc:d.sc,at:d.at||Date.now()}:{done:d.done,at:d.at||Date.now()};out.push(`✓ ${d.name}: “${h.title}” ${d.done.filter(Boolean).length}/${d.done.length} done`)}}
  schSave();$('#ibr').innerHTML=out.length?`<div class="card" style="margin-top:12px">${out.map(x=>`<p style="margin:4px 0">${esc(x)}</p>`).join('')}</div>`:'<p class="small">No family codes found.</p>'};
 $('[data-imp]',app).onclick=()=>handle($('#ib-in').value);$('[data-file]',app).onchange=async e=>{const f=e.target.files&&e.target.files[0];if(f)handle(await f.text())}};
