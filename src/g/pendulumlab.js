// ================= PENDULUM & RAMP LAB (wave 2, science-b; reviews/lead-science.md idea 5) =================
// Ages 10–18. Predict → test (fair tests checked) → conclude. Target mode: tune length/angle to hit a measured value.
// Physics: pendulum T = 2π√(L/g)·(1+θ²/16) (large-swing correction); rolling solid ball on a ramp: a = 5/7·g·sinθ, v = √(2·a·d).
const pl2_t=(en,uz,ru,ar)=>L4({en,uz,ru,ar});
const pl2_dir=()=>curLang()==='ar'?' dir="rtl" lang="ar"':'';
const PL2_G={earth:[9.81,'Earth','Yer','Земля','الأرض'],moon:[1.62,'the Moon','Oy','Луна','القمر'],mars:[3.71,'Mars','Mars','Марс','المريخ']};
const pl2_T10=(L,deg,g=9.81)=>{const th=deg*Math.PI/180;return 10*2*Math.PI*Math.sqrt(L/g)*(1+th*th/16)};
const pl2_ramp=(deg,d,g=9.81)=>{const a=5/7*g*Math.sin(deg*Math.PI/180);return{v:Math.sqrt(2*a*d),t:Math.sqrt(2*d/a)}};
const PL2_LABS={
 pen:{name:['Pendulum','Mayatnik','Маятник','البندول'],
  vars:{len:{n:['String length','Ip uzunligi','Длина нити','طول الخيط'],o:[.25,.5,1,1.5,2],u:'m',big:['longer','uzunroq','длиннее','أطول'],small:['shorter','qisqaroq','короче','أقصر']},
   mass:{n:['Bob mass','Yuk massasi','Масса груза','كتلة الثقل'],o:[50,100,200,500],u:'g',big:['heavier','ogʻirroq','тяжелее','أثقل'],small:['lighter','yengilroq','легче','أخف']},
   ang:{n:['Release angle','Qoʻyib yuborish burchagi','Угол отклонения','زاوية الإفلات'],o:[5,10,20,30],u:'°',big:['bigger','kattaroq','больше','أكبر'],small:['smaller','kichikroq','меньше','أصغر']}},
  def:{len:1,mass:100,ang:10},
  res:['Time for 10 swings','10 ta tebranish vaqti','Время 10 колебаний','زمن 10 تأرجحات'],
  ans:[['takes longer','koʻproq vaqt oladi','займёт больше времени','يستغرق وقتًا أطول'],['stays the same','oʻzgarmaydi','не изменится','يبقى كما هو'],['takes less time','kamroq vaqt oladi','займёт меньше времени','يستغرق وقتًا أقل']],
  // which answer index is right when the variable gets bigger: 0 longer,1 same,2 shorter
  eff:{len:0,mass:1,ang:1},
  why:{len:['Only the length changes the swing time: a longer string swings more slowly (4× the length → 2× the time).','Faqat uzunlik tebranish vaqtini oʻzgartiradi: uzunroq ip sekinroq tebranadi (uzunlik 4 marta → vaqt 2 marta).','Время колебаний меняет только длина: длинная нить качается медленнее (длина ×4 → время ×2).','الطول وحده يغيّر زمن التأرجح: الخيط الأطول يتأرجح أبطأ (الطول ×4 ← الزمن ×2).'],
   mass:['Mass does not change the swing time. Heavier bobs are pulled harder by gravity, but they are also harder to speed up, so it cancels out.','Massa tebranish vaqtini oʻzgartirmaydi. Ogʻir yukni tortishish kuchliroq tortadi, lekin uni tezlashtirish ham qiyinroq, shuning uchun bu bir-birini yoʻqqa chiqaradi.','Масса не меняет время колебаний. Тяжёлый груз сильнее тянет вниз, но его и труднее разогнать — одно уравновешивает другое.','الكتلة لا تغيّر زمن التأرجح. الجاذبية تشد الثقل الأثقل أكثر، لكن تحريكه أصعب أيضًا، فيتعادل الأمران.'],
   ang:['For small swings the angle hardly matters — Galileo noticed this. Very big swings are only a tiny bit slower.','Kichik tebranishlarda burchak deyarli ahamiyatsiz — buni Galiley payqagan. Juda katta tebranishlar biroz sekinroq, xolos.','При небольших отклонениях угол почти не важен — это заметил Галилей. Очень большие размахи лишь чуть-чуть медленнее.','في التأرجحات الصغيرة لا تكاد الزاوية تؤثر — لاحظ ذلك غاليليو. والتأرجحات الكبيرة جدًا أبطأ بقليل فقط.']},
  measure(s,g,noise){return{val:pl2_T10(s.len,s.ang,g)+noise,txt:v=>`${v.toFixed(2)} s`}}},
 ramp:{name:['Ramp','Qiya tekislik','Наклонная плоскость','المنحدر'],
  vars:{ang:{n:['Ramp angle','Qiyalik burchagi','Угол наклона','زاوية المنحدر'],o:[10,20,30,40],u:'°',big:['steeper','tikroq','круче','أشد انحدارًا'],small:['less steep','qiyaligi kamroq','положе','أقل انحدارًا']},
   mass:{n:['Ball mass','Shar massasi','Масса шара','كتلة الكرة'],o:[100,500,1000],u:'g',big:['heavier','ogʻirroq','тяжелее','أثقل'],small:['lighter','yengilroq','легче','أخف']},
   dist:{n:['Start distance','Boshlash masofasi','Длина пути','مسافة البدء'],o:[.5,1,2],u:'m',big:['farther up','yuqoriroqdan','выше по склону','أعلى على المنحدر'],small:['lower down','pastroqdan','ниже по склону','أدنى على المنحدر']}},
  def:{ang:20,mass:500,dist:1},
  res:['Speed at the bottom','Pastdagi tezlik','Скорость внизу','السرعة في الأسفل'],
  ans:[['gets faster','tezroq boʻladi','станет больше','تزداد'],['stays the same','oʻzgarmaydi','не изменится','تبقى كما هي'],['gets slower','sekinroq boʻladi','станет меньше','تقل']],
  eff:{ang:0,mass:1,dist:0},
  why:{ang:['A steeper ramp means the ball drops more height, so gravity gives it more speed.','Tikroq qiyalikda shar balandroqdan tushadi, shuning uchun tortishish unga koʻproq tezlik beradi.','На крутом склоне шар опускается с большей высоты, и сила тяжести разгоняет его сильнее.','في المنحدر الأشد تهبط الكرة ارتفاعًا أكبر، فتمنحها الجاذبية سرعة أكبر.'],
   mass:['Mass does not change the speed (without much friction or air): heavy and light balls roll down together.','Massa tezlikni oʻzgartirmaydi (ishqalanish va havo kam boʻlsa): ogʻir va yengil sharlar birga dumalaydi.','Масса не меняет скорость (если трение и воздух малы): тяжёлый и лёгкий шары катятся вместе.','الكتلة لا تغيّر السرعة (إذا قلّ الاحتكاك والهواء): الكرة الثقيلة والخفيفة تتدحرجان معًا.'],
   dist:['Starting higher up the ramp gives the ball more height to drop and more time to speed up.','Qiyalikning yuqorirogʻidan boshlansa, shar balandroqdan tushadi va tezlashish uchun koʻproq vaqt oladi.','Если начать выше по склону, шар опустится с большей высоты и дольше будет разгоняться.','البدء من أعلى المنحدر يعطي الكرة ارتفاعًا أكبر ووقتًا أطول لتتسارع.']},
  measure(s,g,noise){return{val:pl2_ramp(s.ang,s.dist,g).v+noise/10,txt:v=>`${v.toFixed(2)} m/s`}}}};
G('pendulumlab',{title:'Pendulum & Ramp Lab',subj:'Science',ages:[10,18],desc:'Predict, run fair tests and discover what changes a pendulum’s swing and a ball’s speed.',
 t4:{en:'Pendulum & Ramp Lab',uz:'Mayatnik va qiya tekislik',ru:'Маятник и горка',ar:'مختبر البندول والمنحدر'},
 d4:{en:'Predict, run fair tests and discover what changes a pendulum’s swing and a ball’s speed.',uz:'Taxmin qiling, adolatli sinovlar oʻtkazing va mayatnik tebranishi hamda shar tezligini nima oʻzgartirishini toping.',ru:'Предскажи, проведи честные опыты и узнай, что меняет качание маятника и скорость шара.',ar:'توقّع وأجرِ تجارب عادلة واكتشف ما يغيّر تأرجح البندول وسرعة الكرة.'},
 run(ctx){
 css('pl2css',`.p2wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start}@media(max-width:700px){.p2wrap{grid-template-columns:minmax(0,1fr)}}
 .p2sim{background:var(--soft);border-radius:20px;padding:8px;position:relative}.p2sim svg{width:100%;height:auto;display:block}.p2clock{position:absolute;top:10px;inset-inline-end:12px;background:var(--card);border-radius:12px;padding:4px 10px;font-weight:800;font-variant-numeric:tabular-nums;direction:ltr}
 .p2var{margin:6px 0}.p2var label{display:block;font-weight:800;margin-bottom:4px}.p2var .seg{flex-wrap:wrap;width:auto}.p2var .seg button{min-height:44px;padding:0 12px}.p2var .seg button.chg{outline:2px dashed var(--pri)}
 .p2ans{display:flex;flex-wrap:wrap;gap:8px}.p2ans .btn.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}.p2pred{background:var(--soft);border-radius:14px;padding:8px 12px;margin:6px 0;font-weight:700}
 .p2nb{width:100%;border-collapse:collapse;font-size:14px;margin-top:6px}.p2nb td,.p2nb th{border-bottom:1px solid var(--line);padding:5px;text-align:start}.p2nb tr.fair td{background:var(--okbg)}.p2nb tr.unfair td{background:var(--badbg)}
 .p2bars{display:flex;align-items:flex-end;gap:6px;height:80px;margin:8px 0;direction:ltr}.p2bars i{flex:1;max-width:38px;background:#5D8FC9;border-radius:6px 6px 0 0;position:relative;display:block}.p2bars i b{position:absolute;top:-17px;left:-4px;right:-4px;text-align:center;font-size:10px;font-style:normal}
 .p2slider{width:100%;height:40px}.p2big .btn,.p2big .seg button{min-height:72px;font-size:19px}`);
 const pre=isPreReader(ctx.p),lang=curLang(),T=tier(ctx,4);
 const MODES=[['pen',pl2_t('Pendulum','Mayatnik','Маятник','البندول')],['ramp',pl2_t('Ramp','Qiya tekislik','Горка','المنحدر')]].concat(T>=1||ctx.L>=2?[['target',pl2_t('Hit the target','Nishonga tushir','Попади в цель','أصب الهدف')]]:[]);
 const P2_MD={pen:['Predict, then test: what changes how long a pendulum takes to swing?','Taxmin qiling, soʻng sinang: mayatnik tebranish vaqtini nima oʻzgartiradi?','Предскажи и проверь: что меняет время качания маятника?','توقّع ثم اختبر: ما الذي يغيّر زمن تأرجح البندول؟'],ramp:['Predict, then test: what makes a ball roll further off a ramp?','Taxmin qiling, soʻng sinang: shar qiyalikdan nima sababdan uzoqroq dumalaydi?','Предскажи и проверь: от чего шар укатится с горки дальше?','توقّع ثم اختبر: ما الذي يجعل الكرة تتدحرج أبعد من المنحدر؟'],target:['Use what you found: set the sliders so the result hits the target.','Topganingizni qoʻllang: natija nishonga tushadigan qilib slayderlarni sozlang.','Примени открытое: настрой ползунки, чтобы попасть в цель.','استخدم ما اكتشفته: اضبط المنزلقات لتصيب الهدف.']};
 let mode=MODES.some(m=>m[0]===ctx.p.p2Mode)?ctx.p.p2Mode:'pen',raf=0,alive=true;
 const stop=()=>{cancelAnimationFrame(raf);raf=0};
 const onPause=()=>{stop();const b=$('#p2run',ctx.el);if(b)b.disabled=false};addEventListener('llc-pause',onPause);
 const gone=setInterval(()=>{if(!document.body.contains(ctx.el)){alive=false;stop();removeEventListener('llc-pause',onPause);clearInterval(gone)}},1500);
 const fmtU=(v,u)=>u==='g'&&v>=1000?`${v/1000} kg`:`${v}${u==='°'?'°':' '+u}`;
 function shell(){stop();ctx.el.innerHTML=`<div${pl2_dir()} class="${pre?'p2big':''}">${pickModes(MODES.map(([id,n])=>({id,n,d:P2_MD[id]})),mode,{attr:'p2m'})}<div id="p2m"></div></div>`;
  $$('[data-p2m]',ctx.el).forEach(b=>b.onclick=()=>{mode=b.dataset.p2m;ctx.p.p2Mode=mode;save();sfx('tap');start()});return $('#p2m',ctx.el)}
 function start(){const box=shell();mode==='target'?target(box):poe(box,mode)}
 // ---------- drawing ----------
 function penSvg(L,mass,deg){const Lp=40+L*95,r=7+Math.sqrt(mass)/3;return `<svg viewBox="0 0 320 300" role="img" aria-label="pendulum"><rect x="100" y="8" width="120" height="8" rx="4" fill="#8A6A45"/><path d="M160 16v${Math.min(270,Lp)}" stroke="var(--line)" stroke-dasharray="3 4"/>
  <path d="M160 16 ${(160+Math.sin(deg*Math.PI/180)*Lp).toFixed(1)} ${(16+Math.cos(deg*Math.PI/180)*Lp).toFixed(1)}" stroke="var(--mut)" stroke-dasharray="2 4"/>
  <g id="p2arm" transform="rotate(${-deg} 160 16)"><line x1="160" y1="16" x2="160" y2="${16+Lp}" stroke="#555" stroke-width="2"/><circle cx="160" cy="${16+Lp}" r="${r.toFixed(1)}" fill="#C9883E" stroke="#8B5A22" stroke-width="2"/></g></svg>`}
 function rampSvg(deg,dist,mass){const W=280,ox=20,oy=250,len=260,ex=ox+len*Math.cos(deg*Math.PI/180),ey=oy-len*Math.sin(deg*Math.PI/180),fr=dist/2;
  const sx=ox+(ex-ox)*fr,sy=oy-(oy-ey)*fr,r=6+Math.cbrt(mass)/1.4,nx=-Math.sin(deg*Math.PI/180),ny=-Math.cos(deg*Math.PI/180);
  return `<svg viewBox="0 0 320 270" role="img" aria-label="ramp"><path d="M${ox} ${oy}L${ex.toFixed(1)} ${ey.toFixed(1)}L${ex.toFixed(1)} ${oy}Z" fill="#E7D3B0" stroke="#A68350" stroke-width="2" transform="scale(-1 1) translate(-320 0)"/>
  <rect x="${320-ox-10}" y="${oy-40}" width="6" height="40" fill="#3E7CC9"/><path d="M0 ${oy}H320" stroke="#A68350" stroke-width="3"/>
  <circle id="p2ball" cx="${(320-(sx+nx*r)).toFixed(1)}" cy="${(sy+ny*r).toFixed(1)}" r="${r.toFixed(1)}" fill="#C9883E" stroke="#8B5A22" stroke-width="2" data-x0="${320-sx}" data-y0="${sy}" data-x1="${320-ox}" data-y1="${oy}" data-nx="${-nx*r}" data-ny="${ny*r}"/></svg>`}
 // run animation; speed-up so a run lasts ~3 s; returns via done()
 function animate(kind,s,g,done){stop();const clk=$('#p2clk',ctx.el);
  if(kind==='pen'){const T1=pl2_T10(s.len,s.ang,g)/10,total=T1*10,sp=Math.max(1,total/3.2),arm=$('#p2arm',ctx.el);let t0=null;
   const f=ts=>{if(!alive)return;if(t0==null)t0=ts;const t=Math.min(total,(ts-t0)/1000*sp);const a=-s.ang*Math.cos(2*Math.PI*t/T1);if(arm)arm.setAttribute('transform',`rotate(${a.toFixed(2)} 160 16)`);
    if(clk)clk.textContent=`⏱ ${t.toFixed(2)} s${sp>1.05?` · ⏩×${sp.toFixed(1)}`:''}`;if(t<total)raf=requestAnimationFrame(f);else{raf=0;done()}};raf=requestAnimationFrame(f)}
  else{const b=$('#p2ball',ctx.el),{t:total}=pl2_ramp(s.ang,s.dist,g),sp=Math.max(.35,total/2.2);let t0=null;
   const x0=+b.dataset.x0,y0=+b.dataset.y0,x1=+b.dataset.x1,y1=+b.dataset.y1,nx=+b.dataset.nx,ny=+b.dataset.ny;
   const f=ts=>{if(!alive)return;if(t0==null)t0=ts;const t=Math.min(total,(ts-t0)/1000*sp),fr=(t/total)**2;b.setAttribute('cx',(x0+(x1-x0)*fr+nx).toFixed(1));b.setAttribute('cy',(y0+(y1-y0)*fr+ny).toFixed(1));
    if(clk)clk.textContent=`⏱ ${t.toFixed(2)} s`;if(t<total)raf=requestAnimationFrame(f);else{raf=0;done()}};raf=requestAnimationFrame(f)}}
 // ---------- Predict → Observe → Explain round ----------
 function poe(box,kind){const lab=PL2_LABS[kind],keys=Object.keys(lab.vars).filter(k=>!(kind==='ramp'&&k==='dist'&&T===0));
  const v=T===0?keys[0]:keys[rnd(0,keys.length-1)],up=Math.random()<.6||T===0,V=lab.vars[v];
  const right=up?lab.eff[v]:2-lab.eff[v],noisy=T>=2;
  const s={...lab.def};let phase='pred',pred=-1,runs=[],unfair=false,fairFound=false,sel=-1;
  const q=pl2_t(`Predict: if the ${la(V.n).toLowerCase()} is ${la(up?V.big:V.small)}, the ${la(lab.res).toLowerCase()}…`,`Taxmin qiling: agar ${la(V.n).toLowerCase()} ${la(up?V.big:V.small)} boʻlsa, ${la(lab.res).toLowerCase()}…`,`Предскажи: если ${la(V.n).toLowerCase()} ${la(up?V.big:V.small)}, то ${la(lab.res).toLowerCase()}…`,`توقّع: إذا كان ${la(V.n)} ${la(up?V.big:V.small)}، فإن ${la(lab.res)}…`);
  function la(a){return pl2_t(a[0],a[1],a[2],a[3])}
  const ansBtns=id=>`<div class="p2ans" id="${id}">${lab.ans.map((a,i)=>`<button class="btn" data-a="${i}" aria-pressed="false">${esc(la(a))}</button>`).join('')}</div>`;
  const bindAns=(id,cb)=>{$$(`#${id} [data-a]`,box).forEach(b=>b.onclick=()=>{sel=+b.dataset.a;sfx('tap');say(b.textContent,lang);$$(`#${id} [data-a]`,box).forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});cb&&cb()})};
  function fairCheck(){// a fair pair: two runs that differ only in v
   const diff=(a,b)=>Object.keys(lab.vars).filter(k=>a[k]!==b[k]);
   const last=runs[runs.length-1],prev=runs[runs.length-2];if(prev){const d=diff(prev.s,last.s);last.fair=d.length===1&&d[0]===v;last.unfair=d.length>1;if(last.unfair)unfair=true}
   for(let i=0;i<runs.length;i++)for(let j=i+1;j<runs.length;j++){const d=diff(runs[i].s,runs[j].s);if(d.length===1&&d[0]===v)fairFound=true}}
  function draw(){
   if(phase==='pred'){box.innerHTML=`<p class="prompt">${esc(q)} ${sayBtn(q,lang,pl2_t('Listen','Tinglash','Слушать','استمع'))}</p>${ansBtns('p2pa')}<div class="row" style="margin-top:10px"><button class="btn pri" id="p2ps" disabled>${pl2_t('Lock in my prediction','Taxminimni saqlash','Записать прогноз','ثبّت توقّعي')}</button></div>
    <p class="hint">${esc(pl2_t('Scientists predict first, then test. Wrong predictions are fine — they are how we learn.','Olimlar avval taxmin qiladi, keyin sinaydi. Notoʻgʻri taxmin ham yaxshi — shunday oʻrganamiz.','Учёные сначала предсказывают, потом проверяют. Ошибиться в прогнозе не страшно — так мы учимся.','يتوقّع العلماء أولًا ثم يختبرون. لا بأس بالتوقّع الخاطئ — هكذا نتعلّم.'))}</p>`;
    bindAns('p2pa',()=>$('#p2ps',box).disabled=false);$('#p2ps',box).onclick=()=>{pred=sel;sel=-1;phase='test';sfx('whoosh');draw()};ctx.say(q);return}
   const G0=9.81,m=lab.measure;
   box.innerHTML=`<div class="p2pred">${esc(pl2_t('Your prediction:','Taxminingiz:','Твой прогноз:','توقّعك:'))} ${esc(la(lab.ans[pred]))} · ${esc(pl2_t(`Test it: change only the ${la(V.n).toLowerCase()}.`,`Sinab koʻring: faqat ${la(V.n).toLowerCase()}ni oʻzgartiring.`,`Проверь: меняй только «${la(V.n).toLowerCase()}».`,`اختبره: غيّر ${la(V.n)} فقط.`))}</div>
   <div class="p2wrap"><div class="p2sim"><span class="p2clock" id="p2clk">⏱ 0.00 s</span><div id="p2svg">${kind==='pen'?penSvg(s.len,s.mass,s.ang):rampSvg(s.ang,s.dist,s.mass)}</div></div>
   <div>${Object.keys(lab.vars).filter(k=>!(kind==='ramp'&&k==='dist'&&T===0)).map(k=>{const X=lab.vars[k];return `<div class="p2var"><label>${esc(la(X.n))}</label><div class="seg" data-v="${k}">${X.o.map(o=>`<button data-o="${o}" class="${s[k]===o?'on':''}" aria-pressed="${s[k]===o}">${fmtU(o,X.u)}</button>`).join('')}</div></div>`}).join('')}
   <div class="row" style="margin-top:10px"><button class="btn pri" id="p2run">${kind==='pen'?pl2_t('Time 10 swings','10 ta tebranishni oʻlchash','Засечь 10 колебаний','قِس 10 تأرجحات'):pl2_t('Let it roll','Dumalatish','Отпустить шар','أطلق الكرة')}</button><button class="btn" id="p2con" ${fairFound?'':'disabled'}>${pl2_t('I can conclude','Xulosa qilaman','Могу сделать вывод','يمكنني الاستنتاج')}</button></div>
   <div class="fb" id="p2fb" aria-live="polite"></div></div></div>
   ${runs.length?`<h3 style="margin:12px 0 4px">${pl2_t('Lab notebook','Laboratoriya daftari','Лабораторный журнал','دفتر المختبر')}</h3><div class="p2bars" aria-hidden="true">${(()=>{const mx=Math.max(...runs.map(r=>r.val));return runs.map((r,i)=>`<i style="height:${Math.max(6,r.val/mx*70)}px"><b>${i+1}</b></i>`).join('')})()}</div>
   <div style="overflow-x:auto"><table class="p2nb"><tr><th>#</th>${Object.keys(lab.vars).map(k=>`<th>${esc(la(lab.vars[k].n))}</th>`).join('')}<th>${esc(la(lab.res))}</th></tr>${runs.map((r,i)=>`<tr class="${r.fair?'fair':r.unfair?'unfair':''}"><td>${i+1}</td>${Object.keys(lab.vars).map(k=>`<td>${fmtU(r.s[k],lab.vars[k].u)}</td>`).join('')}<td><b>${r.txt}</b></td></tr>`).join('')}</table></div>`:''}
   ${noisy?`<p class="hint">${esc(pl2_t('Real stopwatches are not perfect: differences smaller than about 0.2 s (or 0.02 m/s) are timing error.','Haqiqiy sekundomerlar mukammal emas: taxminan 0,2 s (yoki 0,02 m/s) dan kichik farqlar oʻlchash xatosi.','Настоящий секундомер неточен: разница меньше 0,2 с (или 0,02 м/с) — это ошибка измерения.','ساعات الإيقاف الحقيقية ليست دقيقة تمامًا: الفروق الأصغر من 0.2 ث تقريبًا (أو 0.02 م/ث) خطأ في القياس.'))}</p>`:''}
   <p class="hint">${esc(pl2_t('Fair test: change one thing, keep everything else the same. Green rows are fair; red rows changed two or more things.','Adolatli sinov: bitta narsani oʻzgartiring, qolganini oʻzgarishsiz qoldiring. Yashil qatorlar adolatli; qizil qatorlarda ikki va undan ortiq narsa oʻzgargan.','Честный опыт: меняй одно, остальное оставь как было. Зелёные строки — честные, красные — изменено два условия или больше.','التجربة العادلة: غيّر شيئًا واحدًا وأبقِ الباقي كما هو. الصفوف الخضراء عادلة، والحمراء غيّرت شيئين أو أكثر.'))}</p>`;
   $$('.p2var .seg',box).forEach(sg=>$$('button',sg).forEach(b=>b.onclick=()=>{if(raf)return;s[sg.dataset.v]=+b.dataset.o;sfx('tap');$$('button',sg).forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
    $('#p2svg',box).innerHTML=kind==='pen'?penSvg(s.len,s.mass,s.ang):rampSvg(s.ang,s.dist,s.mass)}));
   $('#p2run',box).onclick=()=>{$('#p2run',box).disabled=true;sfx('whoosh');const ss={...s};
    animate(kind,ss,G0,()=>{const noise=noisy?(Math.random()-.5)*.3:0,r=m(ss,G0,noise);runs.push({s:ss,val:r.val,txt:r.txt(r.val)});fairCheck();sfx('pop');draw();
     const fb=$('#p2fb',box),last=runs[runs.length-1];if(last.unfair){fb.className='fb bad';fb.textContent=pl2_t('You changed more than one thing since the last test — that is not a fair test.','Oxirgi sinovdan beri bittadan ortiq narsani oʻzgartirdingiz — bu adolatli sinov emas.','С прошлого опыта ты изменил(а) больше одного условия — это нечестный опыт.','غيّرت أكثر من شيء منذ التجربة الأخيرة — هذه ليست تجربة عادلة.')}
     else if(fairFound){fb.className='fb ok';fb.textContent=pl2_t('You have a fair test! Run more, or conclude.','Adolatli sinov bor! Yana sinang yoki xulosa qiling.','Есть честный опыт! Проведи ещё или сделай вывод.','لديك تجربة عادلة! أجرِ المزيد أو استنتج.')}
     else if(runs.length===1){fb.className='fb';fb.textContent=pl2_t(`Now change only the ${la(V.n).toLowerCase()} and run again.`,`Endi faqat ${la(V.n).toLowerCase()}ni oʻzgartirib, yana sinang.`,`Теперь измени только «${la(V.n).toLowerCase()}» и повтори.`,`الآن غيّر ${la(V.n)} فقط وأعد التجربة.`)}})};
   $('#p2con',box).onclick=()=>{if(!fairFound)return;phase='end';conclude()}}
  function conclude(){const cq=pl2_t(`Your fair tests show: when the ${la(V.n).toLowerCase()} is ${la(up?V.big:V.small)}, the ${la(lab.res).toLowerCase()}…`,`Adolatli sinovlaringiz koʻrsatadi: ${la(V.n).toLowerCase()} ${la(up?V.big:V.small)} boʻlsa, ${la(lab.res).toLowerCase()}…`,`Твои честные опыты показывают: если ${la(V.n).toLowerCase()} ${la(up?V.big:V.small)}, то ${la(lab.res).toLowerCase()}…`,`تُظهر تجاربك العادلة: عندما يكون ${la(V.n)} ${la(up?V.big:V.small)}، فإن ${la(lab.res)}…`);
   const nb=$('.p2nb',box)?$('.p2nb',box).outerHTML:'';
   box.innerHTML=`<p class="prompt">${esc(cq)} ${sayBtn(cq,lang,pl2_t('Read it to me','Oʻqib ber','Прочитай мне','اقرأ لي'))}</p>${ansBtns('p2ca')}<div class="row" style="margin-top:10px"><button class="btn pri" id="p2cs" disabled>${pl2_t('Submit','Tekshirish','Проверить','تحقّق')}</button></div><div style="overflow-x:auto;margin-top:10px">${nb}</div>`;
   bindAns('p2ca',()=>$('#p2cs',box).disabled=false);ctx.say(cq);
   $('#p2cs',box).onclick=()=>{$$('#p2ca button,#p2cs',box).forEach(x=>x.disabled=true);const why=la(lab.why[v]);
    if(sel===right){sfx('good');const first=pred===right&&!unfair;
     ctx.win(`${la(lab.ans[right])[0].toUpperCase()+la(lab.ans[right]).slice(1)}. ${why}${pred!==right?' '+pl2_t('Your test changed your mind — that is real science!','Sinovingiz fikringizni oʻzgartirdi — bu haqiqiy fan!','Опыт изменил твоё мнение — это настоящая наука!','غيّرت تجربتك رأيك — هذا هو العلم الحقيقي!'):''}`,first,start,'fairtest')}
    else ctx.lose(`${pl2_t('Look at the notebook again.','Daftarga yana qarang.','Посмотри ещё раз в журнал.','انظر إلى الدفتر مرة أخرى.')} ${la(lab.ans[right])[0].toUpperCase()+la(lab.ans[right]).slice(1)}. ${why}`,start)}}
  draw()}
 // ---------- Target mode ----------
 function target(box){const rampT=Math.random()<.4,planet=T>=3?['earth','moon','mars'][rnd(0,2)]:'earth',g=PL2_G[planet][0],pn=pl2_t(...PL2_G[planet].slice(1));let tries=0;
  if(!rampT){const Lgoal=rnd(20,220)/100,goal=Math.round(pl2_T10(Lgoal,5,g)*10)/10;let L=1;
   const q=pl2_t(`On ${pn}: set the string length so 10 small swings take ${goal.toFixed(1)} s (within 0.1 s).`,`${pn}da: 10 ta kichik tebranish ${goal.toFixed(1)} s davom etishi uchun ip uzunligini sozlang (0,1 s aniqlikda).`,`${pn}: подбери длину нити, чтобы 10 малых колебаний заняли ${goal.toFixed(1)} с (±0,1 с).`,`على ${pn}: اضبط طول الخيط لتستغرق 10 تأرجحات صغيرة ${goal.toFixed(1)} ث (بفارق 0.1 ث).`);
   box.innerHTML=`<p class="prompt">${esc(q)} ${sayBtn(q,lang,pl2_t('Listen','Tinglash','Слушать','استمع'))}</p><div class="p2wrap"><div class="p2sim"><span class="p2clock" id="p2clk">⏱ 0.00 s</span><div id="p2svg">${penSvg(L,100,5)}</div></div>
   <div><label class="p2var"><b>${pl2_t('String length','Ip uzunligi','Длина нити','طول الخيط')}: <span id="p2lv" style="direction:ltr;unicode-bidi:isolate">${L.toFixed(2)} m</span></b></label><input type="range" class="p2slider" id="p2L" min="0.1" max="2.5" step="0.01" value="${L}" aria-label="length">
   <div class="row"><button class="btn pri" id="p2run">${pl2_t('Time 10 swings','10 ta tebranishni oʻlchash','Засечь 10 колебаний','قِس 10 تأرجحات')}</button></div><div class="fb" id="p2fb" aria-live="polite"></div>
   <p class="hint">${esc(pl2_t('Tip: the time grows with the square root of the length. To double the time, make the string 4× longer.','Maslahat: vaqt uzunlikning kvadrat ildiziga qarab oʻsadi. Vaqtni 2 baravar oshirish uchun ipni 4 baravar uzaytiring.','Подсказка: время растёт как квадратный корень из длины. Чтобы время выросло вдвое, сделай нить в 4 раза длиннее.','تلميح: يزداد الزمن مع الجذر التربيعي للطول. لمضاعفة الزمن اجعل الخيط أطول 4 مرات.'))}${planet!=='earth'?' '+esc(pl2_t(`Gravity on ${pn} is weaker than on Earth, so pendulums swing more slowly there.`,`${pn}da tortishish Yerdagidan kuchsizroq, shuning uchun mayatniklar u yerda sekinroq tebranadi.`,`Притяжение (${pn}) слабее земного, поэтому маятники там качаются медленнее.`,`الجاذبية على ${pn} أضعف من الأرض، فتتأرجح البندولات هناك أبطأ.`)):''}</p><div id="p2log" class="small"></div></div></div>`;
   $('#p2L',box).oninput=e=>{L=+e.target.value;$('#p2lv',box).textContent=L.toFixed(2)+' m';$('#p2svg',box).innerHTML=penSvg(L,100,5)};ctx.say(q);
   $('#p2run',box).onclick=()=>{$('#p2run',box).disabled=true;tries++;sfx('whoosh');animate('pen',{len:L,ang:5,mass:100},g,()=>{const v=pl2_T10(L,5,g);$('#p2run',box).disabled=false;
    $('#p2log',box).insertAdjacentHTML('afterbegin',`<div style="direction:ltr">${tries}. L = ${L.toFixed(2)} m → <b>${v.toFixed(2)} s</b></div>`);
    if(Math.abs(v-goal)<=.1){sfx('good');ctx.win(pl2_t(`${v.toFixed(2)} s — on target with a ${L.toFixed(2)} m string!`,`${v.toFixed(2)} s — ${L.toFixed(2)} m ip bilan nishonga tegdi!`,`${v.toFixed(2)} с — точно в цель с нитью ${L.toFixed(2)} м!`,`${v.toFixed(2)} ث — أصبت الهدف بخيط طوله ${L.toFixed(2)} م!`),tries<=3,start,'measure')}
    else{const fb=$('#p2fb',box);fb.className='fb bad';fb.textContent=v<goal?pl2_t('Too fast — make the string longer.','Juda tez — ipni uzaytiring.','Слишком быстро — удлини нить.','سريع جدًا — اجعل الخيط أطول.'):pl2_t('Too slow — make the string shorter.','Juda sekin — ipni qisqartiring.','Слишком медленно — укороти нить.','بطيء جدًا — اجعل الخيط أقصر.');ctx.say(fb.textContent)}})};return}
  const Agoal=rnd(8,50),goal=Math.round(pl2_ramp(Agoal,1.5,g).v*10)/10;let A=20;
  const q=pl2_t(`On ${pn}: set the ramp angle so the ball, starting 1.5 m up the ramp, reaches ${goal.toFixed(1)} m/s at the bottom (within 0.05).`,`${pn}da: qiyalik burchagini shunday sozlangki, 1,5 m yuqoridan boshlagan shar pastda ${goal.toFixed(1)} m/s tezlikka erishsin (0,05 aniqlikda).`,`${pn}: подбери угол наклона, чтобы шар, стартуя в 1,5 м от низа, внизу имел скорость ${goal.toFixed(1)} м/с (±0,05).`,`على ${pn}: اضبط زاوية المنحدر لتصل الكرة، وهي تبدأ على بُعد 1.5 م، إلى ${goal.toFixed(1)} م/ث في الأسفل (بفارق 0.05).`);
  box.innerHTML=`<p class="prompt">${esc(q)} ${sayBtn(q,lang,pl2_t('Listen','Tinglash','Слушать','استمع'))}</p><div class="p2wrap"><div class="p2sim"><span class="p2clock" id="p2clk">⏱ 0.00 s</span><div id="p2svg">${rampSvg(A,1.5,500)}</div></div>
  <div><label class="p2var"><b>${pl2_t('Ramp angle','Qiyalik burchagi','Угол наклона','زاوية المنحدر')}: <span id="p2av" style="direction:ltr;unicode-bidi:isolate">${A}°</span></b></label><input type="range" class="p2slider" id="p2A" min="5" max="60" step="1" value="${A}" aria-label="angle">
  <div class="row"><button class="btn pri" id="p2run">${pl2_t('Let it roll','Dumalatish','Отпустить шар','أطلق الكرة')}</button></div><div class="fb" id="p2fb" aria-live="polite"></div><div id="p2log" class="small"></div></div></div>`;
  $('#p2A',box).oninput=e=>{A=+e.target.value;$('#p2av',box).textContent=A+'°';$('#p2svg',box).innerHTML=rampSvg(A,1.5,500)};ctx.say(q);
  $('#p2run',box).onclick=()=>{$('#p2run',box).disabled=true;tries++;sfx('whoosh');animate('ramp',{ang:A,dist:1.5,mass:500},g,()=>{const v=pl2_ramp(A,1.5,g).v;$('#p2run',box).disabled=false;
   $('#p2log',box).insertAdjacentHTML('afterbegin',`<div style="direction:ltr">${tries}. ${A}° → <b>${v.toFixed(2)} m/s</b></div>`);
   if(Math.abs(v-goal)<=.05){sfx('good');ctx.win(pl2_t(`${v.toFixed(2)} m/s at ${A}° — on target!`,`${A}° da ${v.toFixed(2)} m/s — nishonga tegdi!`,`${v.toFixed(2)} м/с при ${A}° — в цель!`,`${v.toFixed(2)} م/ث عند ${A}° — أصبت الهدف!`),tries<=3,start,'measure')}
   else{const fb=$('#p2fb',box);fb.className='fb bad';fb.textContent=v<goal?pl2_t('Too slow — make the ramp steeper.','Juda sekin — qiyalikni oshiring.','Слишком медленно — сделай горку круче.','بطيء جدًا — اجعل المنحدر أشد.'):pl2_t('Too fast — make the ramp less steep.','Juda tez — qiyalikni kamaytiring.','Слишком быстро — сделай горку положе.','سريع جدًا — اجعل المنحدر أقل انحدارًا.');ctx.say(fb.textContent)}})}}
 start()}});
