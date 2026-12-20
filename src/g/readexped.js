// ---------- 13. Reading Expeditions (Reading, ages 8–12) — research concept #13 (P3) ----------
// Parent-approved levelled passages (content/reading.js) → a wonder question first (#114) → read, tapping any word to
// hear it, with an optional guided-pace window → "Tell it back" with a grown-up (#37) → questions with "why that's tempting"
// feedback and a re-ask later (#104) → "Why?" for some right answers (#58) → 80% to move up a level (#50) →
// every passage read adds a stop on the child's expedition map. English passages only for now (enOnly).
G('readexped',{title:'Reading Expeditions',subj:'Reading',ages:[8,12],enOnly:true,noLevel:true,
 desc:'Read a passage, tell it back, answer questions and travel to a new city on your expedition map.',
 t4:{en:'Reading Expeditions',uz:'Oʻqish sayohati',ru:'Читательская экспедиция',ar:'رحلات القراءة'},
 d4:{en:'Read a passage, tell it back, answer questions and travel to a new city on your expedition map.',uz:'Matnni oʻqing, qayta aytib bering, savollarga javob bering va sayohat xaritangizda yangi shaharga boring.',ru:'Прочитай текст, перескажи его, ответь на вопросы и отправляйся в новый город на карте экспедиции.',ar:'اقرأ نصًا، وأعد حكايته، وأجب عن الأسئلة، وسافر إلى مدينة جديدة على خريطة رحلتك.'},
 how:{en:'Read the question at the top first, then read the passage to find out. Tap any word to hear it. Tell the story back to a grown-up, then answer the questions. Each passage moves you to a new city on your map.',uz:'Avval yuqoridagi savolni oʻqing, soʻng javobni bilish uchun matnni oʻqing. Istalgan soʻzni eshitish uchun uni bosing. Hikoyani kattalarga qayta aytib bering, soʻng savollarga javob bering. Har bir matn sizni xaritadagi yangi shaharga olib boradi.',ru:'Сначала прочитай вопрос вверху, потом читай текст, чтобы найти ответ. Нажми на любое слово, чтобы услышать его. Перескажи историю взрослому, потом ответь на вопросы. Каждый текст ведёт тебя в новый город на карте.',ar:'اقرأ السؤال في الأعلى أولًا، ثم اقرأ النص لتعرف الجواب. اضغط أي كلمة لتسمعها. أعد حكاية القصة لشخص كبير، ثم أجب عن الأسئلة. كل نص ينقلك إلى مدينة جديدة على خريطتك.'},
 run(ctx){K14.css();
 css('rxcss',`.rx .pass{text-align:start;font-size:19px;line-height:1.7;background:#FFFDF6;border:2px solid var(--line);border-radius:16px;padding:12px 14px;max-width:620px;margin:8px auto}
  .rx .pass span.w{cursor:pointer;border-radius:4px}.rx .pass span.w:active{background:#F2E6CC}.rx .pass .s.dim{opacity:.25}.rx .pass .s.cur{background:#FFF3C9}
  .rx .wonder{background:#EEF2E6;border-radius:14px;padding:8px 12px;max-width:600px;margin:6px auto;font-weight:800}
  .rx .opts{display:grid;gap:8px;max-width:560px;margin:8px auto}.rx .opts button{min-height:54px;text-align:start;font-weight:700;padding:8px 12px;border-radius:14px;border:2px solid var(--line);background:var(--card)}
  .rx .opts button.on{border-color:var(--pri);box-shadow:0 0 0 3px var(--brass)}.rx .opts button:disabled{opacity:.4}
  .rx .map{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:2px;margin:10px auto;max-width:620px}.rx .map span{font-size:12px;font-weight:800;padding:3px 7px;border-radius:999px;background:var(--line);color:var(--mut)}
  .rx .map span.on{background:var(--pri);color:#fff}.rx .map i{width:18px;height:2px;background:var(--line)}.rx .map{gap:6px}.rx .map small{font-size:12px;font-weight:700}`);
 const T={
  wonder:{en:'Read to find out: {q}'},guided:{en:'Guided reading: one sentence at a time'},all:{en:'Show the whole passage'},nextS:{en:'Next sentence'},
  done:{en:'I finished reading'},tellT:{en:'Ask your child to tell the passage back in their own words: who, where, what happened, and how it ended.'},
  well:{en:'Told it well'},help:{en:'Needs help'},skip:{en:'No grown-up right now'},
  why:{en:'Not quite. That answer is tempting, but look at this part of the passage: {ex}'},again:{en:'This one comes back in a moment.'},
  ok:{en:'Right!'},up:{en:'80% or more: you move up a reading level!'},stay:{en:'Good work. Let’s read another at this level to get even stronger.'},
  res:{en:'{r} of {n} right first time.'},city:{en:'Your expedition reached {c}!'},
  r2:{en:'Because it is the longest answer.'},r3:{en:'Because it sounds nice.'},
 };
 const t=(k,o)=>K14.t(T,k,o);const p=ctx.p,age=K14.age(p),LF=K14.life(ctx);
 p.k14=p.k14||{};const S=p.k14.rx=p.k14.rx||{band:age<=8?0:age<=10?1:2,hist:[],stops:0,read:[]};
 const CITIES=['Makkah','Madinah','Damascus','Baghdad','Cairo','Fez','Cordoba','Samarkand','Bukhara','Istanbul','Isfahan','Timbuktu','Kairouan','Tashkent','Delhi','Jakarta'];
 // compact map: where you are now → the next city (the full list of 16 chips was too busy on a phone)
 const map=()=>{const k=S.stops%CITIES.length;return `<div class="map" aria-label="Expedition map"><small class="muted">Expedition:</small><span class="on">${CITIES[k]}</span><i></i><span>${CITIES[(k+1)%CITIES.length]}</span><small class="muted">· city ${k+1} of ${CITIES.length}</small></div>`};
 let P0,qs,qi,right,missed,retry,guided=false,si=0,t0=0;
 function round(){LF.stop();ctx.busy=false;const bank=(READING_PRACTICE[S.band]||READING_PRACTICE[0]||[]).filter(x=>x&&x.qs&&x.qs.length);
  const fresh=bank.filter(x=>!S.read.includes(x.t));P0=K14.pick(fresh.length?fresh:bank);qs=shuffle(P0.qs).slice(0,Math.min(6,P0.qs.length)).map(q=>({...q,o:shuffle(q.a)}));
  qi=0;right=0;missed=new Set();retry=[];si=0;t0=Date.now();read()}
 const sentences=()=>P0.p.match(/[^.!?]+[.!?”"]*\s*/g)||[P0.p];
 function read(){const el=ctx.el;const ss=sentences();
  el.innerHTML=`<div class="k14 rx" dir="ltr" lang="en">${map()}<h2 class="sub2">${esc(P0.t)}</h2><div class="wonder">${esc(t('wonder',{q:qs[0].q}))}</div>
  <div class="k14bar"><button class="btn sm" id="rxg">${esc(guided?t('all'):t('guided'))}</button></div>
  <div class="pass">${ss.map((s,i)=>`<span class="s ${guided?(i===si?'cur':i>si?'dim':''):''}">${s.split(/(\s+)/).map(w=>/\S/.test(w)?`<span class="w">${esc(w)}</span>`:w).join('')}</span>`).join('')}</div>
  <div class="k14bar">${guided&&si<ss.length-1?`<button class="btn" id="rxn">${esc(t('nextS'))} →</button>`:''}<button class="btn pri" id="rxd">${esc(t('done'))}</button></div></div>`;
  $$('.pass .w',el).forEach(w=>w.onclick=()=>say(w.textContent.replace(/[^\w’'-]/g,''),'en'));
  $('#rxg').onclick=()=>{guided=!guided;read()};if($('#rxn'))$('#rxn').onclick=()=>{si++;read()};$('#rxd').onclick=tell}
 function tell(){const el=ctx.el;el.innerHTML=`<div class="k14 rx" dir="ltr" lang="en">${map()}<h2 class="sub2">${esc(P0.t)}</h2>${K14.grown(t('tellT'))}
  <div class="k14bar"><button class="btn pri" data-g="1">${esc(t('well'))}</button><button class="btn" data-g="0">${esc(t('help'))}</button><button class="btn sm" data-g="-">${esc(t('skip'))}</button></div></div>`;
  $$('[data-g]',el).forEach(b=>b.onclick=()=>{S.tell=(S.tell||[]).slice(-19).concat(b.dataset.g);save();ask()})}
 function ask(){const q=qs[qi];let sel=null;const el=ctx.el;const bad=q.bad=q.bad||new Set();
  const dr=(m,b)=>{el.innerHTML=`<div class="k14 rx" dir="ltr" lang="en">${K14.dots(qs.length,qi)}<p class="prompt">${esc(q.q)}</p>
   <details><summary class="muted">${esc(P0.t)}</summary><div class="pass">${esc(P0.p)}</div></details>
   <div class="opts">${q.o.map((a,i)=>`<button data-i="${i}" class="${sel===i?'on':''}" ${bad.has(i)?'disabled':''}>${esc(a)}</button>`).join('')}</div>
   <div class="k14bar"><button class="btn pri" id="rxc">✓ ${esc(K14.t({},'check'))}</button></div><div class="fb" id="fb" aria-live="polite"></div></div>`;
   if(m)K14.fb(el,m,b);
   $$('.opts button',el).forEach(x=>x.onclick=()=>{sel=+x.dataset.i;$$('.opts button',el).forEach(y=>y.classList.toggle('on',y===x))});
   $('#rxc').onclick=()=>{if(sel==null)return;const ok=q.o[sel]===q.a[0];const first=!bad.size&&!q.re;
    if(ok){sfx('good');if(first)right++;K14.review(p,ctx.id,q.q,q.o,q.o.indexOf(q.a[0]),first,q.ex,q.skill||'comprehension');
     try{logQ(p,{act:ctx.id,q:q.q,given:q.o[sel],correct:q.a[0],ok:true,first})}catch(e){}
     K14.fb(el,t('ok'));$$('.opts button,#rxc',el).forEach(y=>y.disabled=true);
     if(K14.whyDue(p)&&q.ex){const rs=shuffle([q.ex,t('r2'),t('r3')]);LF.later(()=>K14.why($('.k14',el),rs,rs.indexOf(q.ex),nextQ),600)}else LF.later(nextQ,900);return}
    bad.add(sel);sel=null;sfx('tap');if(!q.re&&!retry.includes(q))retry.push(q);dr(t('why',{ex:q.ex||''})+(q.re?'':' '+t('again')),1)}};
  dr()}
 function nextQ(){qi++;if(qi<qs.length)return ask();if(retry.length){const q=retry.shift();q.re=true;q.bad=new Set();q.o=shuffle(q.a);qs.push(q);return ask()}finish()}
 function finish(){const n=qs.filter(q=>!q.re).length,acc=right/Math.max(1,n);S.hist.push(acc);if(S.hist.length>20)S.hist.shift();S.read.push(P0.t);if(S.read.length>200)S.read.shift();
  S.stops++;S.mins=(S.mins||0)+Math.round((Date.now()-t0)/60000);let msg=t('res',{r:right,n});
  if(acc>=.8&&S.band<3){S.band++;msg+=' '+t('up')}else if(acc<.8)msg+=' '+t('stay');save();
  ctx.win(msg+' '+t('city',{c:CITIES[S.stops%CITIES.length]}),acc===1,round,'comprehension')}
 round();
}});
