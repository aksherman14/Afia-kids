// ---------- Estimation Jar (Math, ages 5–14): estimate, then reveal by grouping in tens ----------
G('estimationjar',{title:'Estimation Jar',subj:'Math',ages:[5,14],desc:'Guess how many are in the jar, then count them in tens. Get close for a star.',
 t4:{en:'Estimation Jar',uz:'Taxmin bankasi',ru:'Банка-угадайка',ar:'برطمان التقدير'},
 d4:{en:'Guess how many are in the jar, then count them in tens. Get close for a star.',uz:'Bankada nechta borligini taxmin qiling, soʻng oʻnlab sanang. Yaqin boʻlsa — yulduz.',ru:'Угадай, сколько в банке, потом посчитай десятками. Близко — звезда.',ar:'خمّن كم في البرطمان، ثم عُدّها عشرات. اقترب لتنال نجمة.'},
 run(ctx){
 css('ejcss',`.ej{max-width:620px;margin:0 auto;text-align:center}
 .ej .jars{display:flex;gap:14px;justify-content:center;align-items:flex-end;flex-wrap:wrap}
 .ej .jar,.ej .bench{width:min(43vw,240px)}.ej .bench{opacity:.92}.ej .bench figcaption,.ej .jar figcaption{font-weight:800;font-size:14px;color:var(--mut)}
 .ej figure{margin:0}.ej svg{width:100%;height:auto;display:block}
 .ej .rd{font-size:40px;font-weight:900;margin:4px 0;color:var(--pri)}
 .ej input[type=range]{width:min(90%,440px);height:44px;accent-color:#9C7B45}
 .ej .adj{display:flex;gap:10px;justify-content:center;align-items:center}.ej .adj button{width:56px;height:56px;border-radius:50%;font-size:26px;font-weight:900;border:2px solid var(--line);background:var(--card);color:var(--ink)}
 .ej .ch{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:12px 0}.ej .ch button{min-width:96px;height:84px;border-radius:20px;border:3px solid var(--line);background:var(--card);font-size:34px;font-weight:900;color:var(--ink)}
 .ej .ch button.on{border-color:var(--pri);background:var(--soft);box-shadow:0 0 0 3px var(--brass)}
 .ej .zone{display:inline-block;background:var(--soft);border-radius:14px;padding:4px 12px;font-weight:800;font-size:14px;margin:4px 0}
 .ej .tray{width:100%;max-width:560px;margin:8px auto}.ej .cnt{font-size:22px;font-weight:900;min-height:30px}
 .ej .res{border:2px solid var(--brass);border-radius:16px;padding:10px;margin:10px auto;max-width:480px;background:var(--card)}
 .ej .ejbar{position:relative;height:16px;border-radius:8px;background:var(--soft);margin:22px 8px 6px}.ej .ejbar i{position:absolute;top:-6px;width:4px;height:28px;border-radius:2px}.ej .ejbar .z{position:absolute;top:0;bottom:0;background:#DCEBD2;border-radius:8px}
 .ej .ejbar b{position:absolute;top:-22px;font-size:12px;transform:translateX(-50%);white-space:nowrap}`);
 const T={
  jarQ:{en:'About how many {o} are in the jar?',uz:'Bankada taxminan nechta {o} bor?',ru:'Примерно сколько {o} в банке?',ar:'كم {o} تقريبًا في البرطمان؟'},
  lenQ:{en:'The short stick is 1 unit. About how many units long is the rope?',uz:'Qisqa tayoqcha — 1 birlik. Arqon taxminan necha birlik uzun?',ru:'Короткая палочка — 1 единица. Примерно сколько единиц длина верёвки?',ar:'العصا القصيرة وحدة واحدة. كم وحدة تقريبًا طول الحبل؟'},
  angQ:{en:'About how many degrees is this angle?',uz:'Bu burchak taxminan necha gradus?',ru:'Примерно сколько градусов этот угол?',ar:'كم درجة تقريبًا هذه الزاوية؟'},
  pctQ:{en:'Without working it out exactly: about how much is {p}% of {n}?',uz:'Aniq hisoblamasdan: {n} ning {p}% taxminan qancha?',ru:'Не считая точно: примерно сколько будет {p}% от {n}?',ar:'دون حساب دقيق: كم تقريبًا {p}% من {n}؟'},
  dates:{en:'dates',uz:'xurmo',ru:'фиников',ar:'تمرة'},marbles:{en:'marbles',uz:'shisha sharcha',ru:'шариков',ar:'كرة زجاجية'},peas:{en:'chickpeas',uz:'noʻxat',ru:'нута',ar:'حبة حمص'},
  holds:{en:'This jar has {n}',uz:'Bu bankada {n} ta',ru:'Здесь {n}',ar:'هنا {n}'},
  zone:{en:'Star zone: within {t}',uz:'Yulduz zonasi: ±{t} ichida',ru:'Зона звезды: ±{t}',ar:'منطقة النجمة: ضمن {t}'},
  lo:{en:'Step 1: pick a number that is surely TOO LOW.',uz:'1-qadam: albatta JUDA KAM boʻlgan sonni tanlang.',ru:'Шаг 1: выбери число, которое точно СЛИШКОМ МАЛО.',ar:'الخطوة 1: اختر عددًا أقل من اللازم بالتأكيد.'},
  hi:{en:'Step 2: pick a number that is surely TOO HIGH.',uz:'2-qadam: albatta JUDA KOʻP boʻlgan sonni tanlang.',ru:'Шаг 2: выбери число, которое точно СЛИШКОМ ВЕЛИКО.',ar:'الخطوة 2: اختر عددًا أكبر من اللازم بالتأكيد.'},
  gs:{en:'Now your best estimate.',uz:'Endi eng yaxshi taxminingiz.',ru:'Теперь твоя лучшая оценка.',ar:'والآن أفضل تقدير لك.'},
  lock:{en:'Lock it in',uz:'Tasdiqlash',ru:'Готово',ar:'ثبّت'},next:{en:'Next',uz:'Keyingi',ru:'Дальше',ar:'التالي'},
  pick:{en:'Tap a number first.',uz:'Avval sonni bosing.',ru:'Сначала выбери число.',ar:'اختر رقمًا أولًا.'},
  hiLow:{en:'Too-high must be bigger than too-low.',uz:'Juda koʻp soni juda kamdan katta boʻlishi kerak.',ru:'«Слишком много» должно быть больше «слишком мало».',ar:'يجب أن يكون "الكثير" أكبر من "القليل".'},
  tens:{en:'{t} groups of ten and {o} more = {n}',uz:'{t} ta oʻnlik va yana {o} ta = {n}',ru:'{t} десятков и ещё {o} = {n}',ar:'{t} عشرات و{o} أخرى = {n}'},
  real:{en:'The answer: {n}. Your estimate: {g}.',uz:'Javob: {n}. Taxminingiz: {g}.',ru:'Ответ: {n}. Твоя оценка: {g}.',ar:'الجواب: {n}. تقديرك: {g}.'},
  off:{en:'Off by {d} ({p}%).',uz:'Farq: {d} ({p}%).',ru:'Разница: {d} ({p}%).',ar:'الفرق: {d} ({p}%).'},
  range:{en:'Your range {a}–{b} {ok}',uz:'Oraligʻingiz {a}–{b} {ok}',ru:'Твой диапазон {a}–{b} {ok}',ar:'نطاقك {a}–{b} {ok}'},
  held:{en:'held it ✓',uz:'toʻgʻri chiqdi ✓',ru:'верный ✓',ar:'صحيح ✓'},missed:{en:'missed it — next time go wider',uz:'yetmadi — keyingi safar kengroq oling',ru:'не попал — в следующий раз шире',ar:'لم يصب — وسّعه في المرة القادمة'},
  great:{en:'Great estimate!',uz:'Ajoyib taxmin!',ru:'Отличная оценка!',ar:'تقدير رائع!'},
  close:{en:'Close! The star zone was within {t}. Try another one.',uz:'Yaqin! Yulduz zonasi ±{t} edi. Yana sinab koʻring.',ru:'Близко! Зона звезды была ±{t}. Попробуй ещё.',ar:'قريب! منطقة النجمة كانت ضمن {t}. جرّب أخرى.'},
  far:{en:'This time it was {n}. Use the small jar to compare next time.',uz:'Bu safar {n} ta edi. Keyingi safar kichik banka bilan solishtiring.',ru:'В этот раз было {n}. В следующий раз сравни с маленькой банкой.',ar:'كانت {n} هذه المرة. قارن بالبرطمان الصغير في المرة القادمة.'},
  farX:{en:'This time it was {n}. Use the benchmark to compare next time.',uz:'Bu safar {n} edi. Keyingi safar namunaga solishtiring.',ru:'В этот раз было {n}. В следующий раз сравни с образцом.',ar:'كانت {n} هذه المرة. قارن بالمرجع في المرة القادمة.'},
  closest:{en:'{g} was not the closest — {c} was closer. Let’s try another jar!',uz:'{g} eng yaqini emas edi — {c} yaqinroq. Boshqa bankani sinaymiz!',ru:'{g} — не самое близкое, ближе было {c}. Давай другую банку!',ar:'{g} لم يكن الأقرب — {c} أقرب. لنجرّب برطمانًا آخر!'},
  lenR:{en:'The rope is {n} units long.',uz:'Arqon {n} birlik uzun.',ru:'Длина верёвки — {n} единиц.',ar:'طول الحبل {n} وحدات.'},
  angR:{en:'The angle is {n}°. A square corner is 90°.',uz:'Burchak {n}°. Toʻgʻri burchak — 90°.',ru:'Угол — {n}°. Прямой угол — 90°.',ar:'الزاوية {n}°. الزاوية القائمة 90°.'},
  pctR:{en:'10% of {n} is {a}. So {p}% is {b}.',uz:'{n} ning 10% i — {a}. Demak {p}% — {b}.',ru:'10% от {n} — это {a}. Значит, {p}% — это {b}.',ar:'10% من {n} هي {a}. إذن {p}% هي {b}.'},
  right:{en:'90° corner',uz:'90° burchak',ru:'угол 90°',ar:'زاوية 90°'},
 };
 const t=(k,o={})=>{let s=L4(T[k]);for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
 const p=ctx.p,lang=curLang(),LA=langAttr(),pre=isPreReader(p);
 const age=p.age!=null?+p.age:(p.grade!=null?p.grade+6:8);
 const alive=()=>ctx.el.isConnected;let timers=[];const later=(f,ms)=>{const h=setTimeout(()=>{if(alive())f()},ms);timers.push(h)};
 const ac=new AbortController();let finishNow=null;
 addEventListener('llc-pause',()=>{if(!alive()){ac.abort();return}timers.forEach(clearTimeout);timers=[];if(finishNow)finishNow()},{signal:ac.signal});
 const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
 const stage=()=>Math.min(age<=6?2:age<=8?3:5,tier(ctx,6)+(age>=9?1:0)+(age>=12?1:0));
 const KIND=[['jar'],['jar'],['jar'],['jar','jar','len'],['jar','len','ang'],['jar','ang','pct','len']];
 let Q=null,rounds=0;
 // ---- jar geometry: body x 20..180, y 50..250 (rounded bottom); items packed bottom-up on a jittered hex grid ----
 const BODY={x0:22,x1:178,y0:72,y1:252};
 function pack(n,r){const pts=[],dx=r*2.02,dy=r*1.76;let row=0;
  for(let y=BODY.y1-r-3;y>BODY.y0+r&&pts.length<n*1.2+20;y-=dy,row++){const off=row%2?dx/2:0;
   for(let x=BODY.x0+r+3+off;x<BODY.x1-r-3;x+=dx){// skip the rounded bottom corners
    if(y>230&&(x<44||x>156)&&Math.hypot(x-(x<44?44:156),y-230)>24-r)continue;
    pts.push({x:x+(Math.random()-.5)*r*.35,y:y+(Math.random()-.5)*r*.3,a:R(0,179)})}}
  return pts.length>=n?pts.slice(0,n):null}
 function layout(n,fill){const A=(BODY.x1-BODY.x0)*(BODY.y1-BODY.y0);let r=Math.sqrt(fill*A/(n*3.6));let pts=null;for(let k=0;k<40&&!pts;k++){pts=pack(n,r);if(!pts)r*=.95}return{r,pts}}
 const MCOL=['#3F7F86','#B0413E','#6B5B8C','#C27C2C','#4F6B3A','#2F4E6B'];
 function item(kind,q,r,i){if(kind==='dates')return`<g transform="translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${q.a})"><ellipse rx="${(r*1.05).toFixed(1)}" ry="${(r*.62).toFixed(1)}" fill="#6B3A1E" stroke="#4A2612" stroke-width=".8"/><ellipse rx="${(r*.6).toFixed(1)}" ry="${(r*.18).toFixed(1)}" cy="${(-r*.2).toFixed(1)}" fill="#9A5A32" opacity=".7"/></g>`;
  if(kind==='marbles')return`<g transform="translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})"><circle r="${(r*.95).toFixed(1)}" fill="${MCOL[i%MCOL.length]}"/><circle r="${(r*.3).toFixed(1)}" cx="${(-r*.3).toFixed(1)}" cy="${(-r*.3).toFixed(1)}" fill="#fff" opacity=".55"/></g>`;
  return`<g transform="translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})"><circle r="${(r*.95).toFixed(1)}" fill="#E3C48F" stroke="#B8945C" stroke-width=".8"/><path d="M${(-r*.4).toFixed(1)} ${(-r*.5).toFixed(1)}q${(r*.5).toFixed(1)} ${(r*.4).toFixed(1)} ${(r*.2).toFixed(1)} ${(r*1).toFixed(1)}" stroke="#B8945C" fill="none" stroke-width=".8"/></g>`}
 const JAR=(inner,h=270)=>`<svg viewBox="0 0 200 ${h}" aria-hidden="true"><path d="M50 18h100v22c18 4 30 14 30 30v162c0 14-10 22-24 22H44c-14 0-24-8-24-22V70c0-16 12-26 30-30z" fill="#EEF4F3" stroke="#9FB5B2" stroke-width="3"/>${inner}<rect x="44" y="6" width="112" height="18" rx="6" fill="#9C7B45"/><path d="M34 80v120" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/></svg>`;
 function nice(x){const s=[10,20,25,50,100,200,250,400,500];return s.find(v=>v>=x)||Math.ceil(x/100)*100}
 // ---- make a question ----
 function make(){const st=stage(),ks=KIND[st],kind=ks[rounds++%ks.length];
  if(kind==='jar'){const ob=['dates','marbles','peas'][R(0,2)];
   const NR=[[8,25],[12,40],[25,90],[50,220],[80,320],[120,400]][st];const n=R(NR[0],NR[1]);
   const bench=st===0?0:st<=2?10:st<=4?(n>120?50:25):0;const fill=.45+Math.random()*.45;
   const{r,pts}=layout(n,fill);let bpts=null;if(bench)bpts=pack(bench,r);
   const max=st===0?0:nice(NR[1]*1.25);
   const tol=age<8?Math.max(2,Math.round(n*.2)):Math.max(2,Math.round(n*.1));
   const q={kind,ob,n,r,pts,bench,bpts:bpts||[],max,tol,bounds:st>=2&&age>=9,step:1};
   if(st===0){const c=[n,Math.max(2,Math.round(n/3)),Math.round(n*3)];q.ch=[...new Set(c)].sort((a,b)=>a-b)}
   return q}
  if(kind==='len'){const n=R(6,26)/2;return{kind,n,max:15,step:.5,tol:Math.max(.5,Math.round(n*.1*2)/2),rot:R(-12,12)}}
  if(kind==='ang'){const n=R(2,34)*5;return{kind,n,max:180,step:1,tol:10,rot:R(0,359)}}
  const P=[5,10,15,18,20,25,30,35,40,45,60,75,90][R(0,12)],N=[40,60,80,120,150,180,240,250,320,360,480,500,640,750,900][R(0,14)];
  const ans=P*N/100;return{kind:'pct',p:P,N,n:ans,max:N,step:N>=400?5:1,tol:Math.max(1,Math.round(ans*.1))}}
 let phase,val,lo,hi,sel;
 function round(){ctx.busy=false;timers.forEach(clearTimeout);timers=[];finishNow=null;Q=make();sel=null;lo=hi=null;
  phase=Q.ch?'pick':Q.bounds?'lo':'guess';val=Q.bounds?Q.step*Math.max(1,Math.round(Q.max/10/Q.step)):Q.kind==='jar'?Math.round(Q.max/2):Q.kind==='pct'?Math.round(Q.N/2/Q.step)*Q.step:Math.round(Q.max/2);draw();autoSay(question())}
 function question(){return Q.kind==='jar'?t('jarQ',{o:t(Q.ob)}):Q.kind==='len'?t('lenQ'):Q.kind==='ang'?t('angQ'):t('pctQ',{p:Q.p,n:Q.N})}
 function scene(){if(Q.kind==='jar'){const its=Q.pts.map((q,i)=>item(Q.ob,q,Q.r,i)).join('');
   const b=Q.bench?`<figure class="bench">${JAR(Q.bpts.map((q,i)=>item(Q.ob,q,Q.r,i)).join(''))}<figcaption${LA}>${esc(t('holds',{n:Q.bench}))}</figcaption></figure>`:'';
   return`<div class="jars">${b}<figure class="jar">${JAR(its)}</figure></div>`}
  if(Q.kind==='len'){const U=26,L=Q.n*U;const sticks=phase==='done'?[...Array(Math.ceil(Q.n))].map((_,i)=>`<rect x="${20+i*U}" y="78" width="${Math.min(U,L-i*U)-2}" height="10" rx="2" fill="${i%2?'#9C7B45':'#C9A86A'}"/>`).join(''):'';
   return`<svg viewBox="0 0 440 120" style="max-width:560px;margin:0 auto"><rect x="20" y="16" width="${U-2}" height="12" rx="3" fill="#9C7B45"/><text x="${20+U+8}" y="27" font-size="14" font-weight="800" fill="currentColor">= 1</text>
    <g transform="rotate(${Q.rot} 220 66)"><path d="M20 66h${L}" stroke="#B0413E" stroke-width="7" stroke-linecap="round"/><path d="M20 66h${L}" stroke="#fff" stroke-width="2" stroke-dasharray="3 7" opacity=".6"/></g>${sticks}</svg>`}
  if(Q.kind==='ang'){const a0=Q.rot*Math.PI/180,a1=(Q.rot+Q.n)*Math.PI/180,cx=170,cy=120,L=105;
   const pt=a=>`${(cx+L*Math.cos(a)).toFixed(1)} ${(cy-L*Math.sin(a)).toFixed(1)}`;
   const arc=phase==='done'?`<path d="M${(cx+40*Math.cos(a0)).toFixed(1)} ${(cy-40*Math.sin(a0)).toFixed(1)}A40 40 0 ${Q.n>180?1:0} 0 ${(cx+40*Math.cos(a1)).toFixed(1)} ${(cy-40*Math.sin(a1)).toFixed(1)}" fill="none" stroke="#9C7B45" stroke-width="4"/><text x="${(cx+62*Math.cos((a0+a1)/2)).toFixed(1)}" y="${(cy-62*Math.sin((a0+a1)/2)+5).toFixed(1)}" text-anchor="middle" font-size="18" font-weight="900" fill="currentColor">${Q.n}°</text>`:'';
   return`<svg viewBox="0 0 340 240" style="max-width:360px;margin:0 auto"><path d="M${pt(a0)}L${cx} ${cy}L${pt(a1)}" fill="none" stroke="#313B33" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${cx}" cy="${cy}" r="5" fill="#9C7B45"/>${arc}
    <g transform="translate(16 200)"><path d="M0 0h30M0 0v-30" stroke="#6E7F4F" stroke-width="3"/><path d="M0 -8h8v8" fill="none" stroke="#6E7F4F" stroke-width="2"/><text x="36" y="-4" font-size="12" fill="currentColor"${LA}>${esc(t('right'))}</text></g></svg>`}
  return`<div class="rd" dir="ltr">${Q.p}% × ${Q.N} ≈ ?</div>`}
 const fmtN=v=>Q.step<1?String(v).replace(/\.5$/,'½').replace(/^0½$/,'½'):String(v);
 const unit=()=>Q.kind==='ang'?'°':'';
 function draw(){if(!alive())return;const el=ctx.el;const prompt=phase==='lo'?t('lo'):phase==='hi'?t('hi'):phase==='guess'&&Q.bounds?t('gs'):question();
  const mn=phase==='hi'?lo+Q.step:phase==='guess'&&lo!=null?lo:0,mx=phase==='guess'&&hi!=null?hi:Q.max;
  el.innerHTML=`<div class="ej"><div class="row" style="justify-content:center"><p class="prompt" style="margin:4px 0"${LA}>${esc(phase==='lo'||phase==='hi'||Q.bounds&&phase==='guess'?question():prompt)}</p>${sayBtn(Q.bounds&&(phase==='lo'||phase==='hi'||phase==='guess')?question()+' '+prompt:prompt,lang,L4(TB_LISTEN))}</div>
  ${Q.ch?'':`<span class="zone"${LA}>⭐ ${esc(t('zone',{t:fmtN(Q.tol)+unit()}))}</span>`}
  ${scene()}
  ${phase==='pick'?`<div class="ch" id="ejch">${Q.ch.map(v=>`<button data-v="${v}" class="${sel===v?'on':''}">${v}</button>`).join('')}</div><button class="btn pri" style="min-height:72px;min-width:150px;font-size:22px" id="ejgo">✓ ${esc(t('lock'))}</button>`:''}
  ${phase==='lo'||phase==='hi'||phase==='guess'?`${Q.bounds&&phase!=='lo'?`<p class="hint" dir="ltr">${phase==='hi'?`${lo} &lt; ?`:`${lo} &lt; ? &lt; ${hi}`}</p>`:''}${Q.bounds?`<p class="ejstep" style="font-size:17px;font-weight:800;margin:6px 0;text-align:center"${LA}>${esc(prompt)}</p>`:''}
   <div class="rd" id="ejv" dir="ltr">${fmtN(val)}${unit()}</div>
   <div class="adj"><button id="ejm" aria-label="minus">−</button><input type="range" id="ejr" min="${mn}" max="${mx}" step="${Q.step}" value="${Math.min(mx,Math.max(mn,val))}" aria-label="estimate"><button id="ejp" aria-label="plus">+</button></div>
   <button class="btn pri" style="margin-top:10px;min-width:150px" id="ejgo">✓ ${esc(t('lock'))}</button>`:''}
  <div id="ejrev"></div><div class="fb" id="fb" aria-live="polite"${LA}></div></div>`;
  if(phase==='pick'){$$('#ejch button',el).forEach(b=>b.onclick=()=>{sel=+b.dataset.v;sfx('tap');say(String(sel),lang);$$('#ejch button',el).forEach(x=>x.classList.toggle('on',x===b))});$('#ejgo').onclick=lockPick}
  if($('#ejr')){const r=$('#ejr');val=+r.value;const upd=()=>{val=+r.value;$('#ejv').textContent=fmtN(val)+unit()};r.oninput=upd;
   const nud=d=>{r.value=Math.min(+r.max,Math.max(+r.min,+r.value+d*Q.step));upd();sfx('tap')};$('#ejm').onclick=()=>nud(-1);$('#ejp').onclick=()=>nud(1);$('#ejgo').onclick=lockSlider}}
 function fb(m,bad){const f=$('#fb',ctx.el);if(f){f.className='fb '+(bad?'bad':'ok');f.textContent=m}}
 function lockPick(){if(sel==null){fb(t('pick'),1);autoSay(t('pick'));return}sfx('pop');reveal(sel)}
 function lockSlider(){sfx('pop');if(phase==='lo'){lo=val;phase='hi';val=Math.min(Q.max,Math.max(lo+Q.step,Math.round((lo+Q.max)/2)));draw();return}
  if(phase==='hi'){if(val<=lo){fb(t('hiLow'),1);return}hi=val;phase='guess';val=Math.round((lo+hi)/2/Q.step)*Q.step;draw();return}
  reveal(val)}
 function reveal(g){phase='done';draw();const el=ctx.el;$$('.adj,#ejgo,#ejch',el).forEach(x=>x.remove());
  const box=$('#ejrev',el);
  const finish=()=>{finishNow=null;timers.forEach(clearTimeout);timers=[];result(g)};
  if(Q.kind!=='jar'){finish();return}
  // count in tens: items line up in rows of ten, hundreds as blocks
  const n=Q.n,rows=Math.ceil(n/10),blocks=Math.ceil(rows/10),cs=10,W=Math.max(1,Math.min(blocks,4))*118,H=Math.ceil(blocks/4)*118+4;
  const pos=i=>{const row=Math.floor(i/10),b=Math.floor(row/10),rr=row%10,bx=(b%4)*118,by=Math.floor(b/4)*118;return{x:bx+6+(i%10)*cs+cs/2,y:by+6+rr*cs+cs/2}};
  box.innerHTML=`<svg class="tray" viewBox="0 0 ${W} ${H}" id="ejtray">${[...Array(blocks)].map((_,b)=>`<rect x="${(b%4)*118+2}" y="${Math.floor(b/4)*118+2}" width="108" height="108" rx="6" fill="none" stroke="var(--line)" stroke-dasharray="3 3"/>`).join('')}</svg><div class="cnt" id="ejc" dir="ltr">0</div>`;
  const tray=$('#ejtray',box),jarIt=$$('.jar svg g',el);let shown=0;
  const addRow=()=>{const upto=Math.min(n,shown+10);let s='';for(let i=shown;i<upto;i++){const q=pos(i);s+=item(Q.ob,{x:q.x,y:q.y,a:0},cs*.45,i)}tray.insertAdjacentHTML('beforeend',s);
   for(let i=shown;i<upto;i++)if(jarIt[n-1-i])jarIt[n-1-i].style.opacity='.12';shown=upto;$('#ejc',box).textContent=String(shown);
   if(shown%10===0&&!pre)sfx('tap');if(shown<n)later(addRow,rows>20?70:rows>8?150:320);else later(finish,500)};
  finishNow=()=>{while(shown<n){const upto=Math.min(n,shown+10);let s='';for(let i=shown;i<upto;i++){const q=pos(i);s+=item(Q.ob,{x:q.x,y:q.y,a:0},cs*.45,i)}tray.insertAdjacentHTML('beforeend',s);shown=upto}finish()};
  later(addRow,300)}
 function result(g){const el=ctx.el,n=Q.n,box=$('#ejrev',el);if(!box)return;
  let how='';if(Q.kind==='jar'){const h=Math.floor(n/100),tt=Math.floor(n%100/10),o=n%10;how=n>=100?`${h} × 100 + ${tt} × 10 + ${o} = ${n}`:t('tens',{t:Math.floor(n/10),o,n});const c=$('#ejc',box);if(c)c.textContent=how}
  else if(Q.kind==='len')how=t('lenR',{n:fmtN(n)});else if(Q.kind==='ang')how=t('angR',{n});else{const a=Q.N/10;how=t('pctR',{n:Q.N,a:+a.toFixed(1),p:Q.p,b:+n.toFixed(2)})}
  const d=Math.abs(g-n),pc=Math.round(d/n*100),ok=Q.ch?Q.ch.reduce((b,v)=>Math.abs(v-n)<Math.abs(b-n)?v:b,Q.ch[0])===g:d<=Q.tol;
  const sc=Math.max(Q.max||n*2,g,n)*1.05,X=v=>(v/sc*100).toFixed(1)+'%';
  const bar=Q.ch?'':`<div class="ejbar" dir="ltr"><span class="z" style="left:${X(Math.max(0,n-Q.tol))};width:${X(2*Q.tol)}"></span><i style="left:${X(n)};background:var(--ok)"></i><b style="left:${X(n)}">${fmtN(n)}${unit()}</b><i style="left:${X(g)};background:var(--brass);top:-2px;height:20px"></i></div>`;
  const rng=Q.bounds&&lo!=null?`<p class="small"${LA}>${esc(t('range',{a:lo,b:hi,ok:lo<n&&n<hi?t('held'):t('missed')}))}</p>`:'';
  box.insertAdjacentHTML('beforeend',`<div class="res"${LA}><p style="font-weight:800;margin:4px 0">${esc(Q.kind==='jar'?'':how)}</p><p style="margin:4px 0">${esc(t('real',{n:fmtN(n)+unit(),g:fmtN(g)+unit()}))} ${Q.ch?'':esc(t('off',{d:fmtN(+d.toFixed(2))+unit(),p:pc}))}</p>${bar}${rng}</div>`);
  try{logQ(p,{act:ctx.id,q:'Estimate '+Q.kind+(Q.kind==='pct'?' '+Q.p+'% of '+Q.N:''),given:String(g),correct:String(n),ok,first:ok})}catch(e){}
  autoSay(how);
  later(()=>{if(ok)return ctx.win(t('great')+' '+t('real',{n:fmtN(n)+unit(),g:fmtN(g)+unit()}),true,round,'estimation');
   if(Q.ch){const c=Q.ch.reduce((b,v)=>Math.abs(v-n)<Math.abs(b-n)?v:b,Q.ch[0]);const m=t('closest',{g,c});ctx.play('estimation');fb(m);autoSay(m);
    box.insertAdjacentHTML('beforeend',`<button class="btn pri" style="min-height:72px;min-width:150px;font-size:22px" id="ejn">${esc(t('next'))} →</button>`);$('#ejn',box).onclick=()=>{sfx('tap');round()};return}
   ctx.lose(d<=Q.tol*2.5?t('close',{t:fmtN(Q.tol)+unit()}):Q.kind==='jar'?t('far',{n}):t('farX',{n:fmtN(n)+unit()}),round)},Q.kind==='jar'?1400:900)}
 round();
}});
