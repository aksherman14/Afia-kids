// ---------- 1. Sound Garden (Little ones, 2–5) — research concept #1 (P1) ----------
// A closed-eye animal says a first sound → the child taps the picture that starts with it → (from 4, when a parent
// switches letters on) traces the letter while the app says the sound: groove → dotted → freehand, back to groove after 2 misses
// → a seed sprouts in the child's own garden. Under 4: sound games only, with a co-play card for the grown-up.
// Methods: #23 #26 sounds before names · #30 #31 tracing ladder, say-while-trace · #13 gentle · #40 co-play · #82
function sgSound(w,lang){const s=String(w).toLowerCase();
 if(lang==='en'){const d=s.slice(0,2);if(['sh','ch','th'].includes(d))return{k:d,say:SB_PH[d]};return{k:s[0],say:SB_PH[s[0]]||s[0]}}
 if(lang==='uz'){const d=s.slice(0,2);if(['sh','ch','oʻ','gʻ','ng'].includes(d))return{k:d,say:d};return{k:s[0],say:'mnlrsvzfxshj'.includes(s[0])?s[0]+s[0]+s[0]:s[0]}}
 if(lang==='ru'){const c=s[0];return{k:c,say:'млнрсшвзжфх'.includes(c)?c+c+c:c}}
 if(lang==='ar'){let c=s.replace(/[ً-ْٰ]/g,'')[0];if('أإآ'.includes(c))c='ا';return{k:c,say:c==='ا'?'أَ':c+'َ'}}
 return{k:s[0],say:s[0]}}
G('soundgarden',{title:'Sound Garden',subj:'Little ones',ages:[2,5],
 desc:'Hear a sound, tap the picture that starts with it, and grow your garden.',
 t4:{en:'Sound Garden',uz:'Tovushlar bogʻi',ru:'Сад звуков',ar:'حديقة الأصوات'},
 d4:{en:'Hear a sound, tap the picture that starts with it, and grow your garden.',uz:'Tovushni eshiting, shu tovush bilan boshlanadigan rasmni bosing va bogʻingizni oʻstiring.',ru:'Послушай звук, нажми на картинку, которая с него начинается, и вырасти свой сад.',ar:'استمع إلى الصوت، واضغط الصورة التي تبدأ به، ونمِّ حديقتك.'},
 how:{en:'Listen to the sound. Tap the picture that starts with that sound. Older children then trace the letter with a finger. Each right answer plants a flower.',uz:'Tovushni tinglang. Shu tovush bilan boshlanadigan rasmni bosing. Kattaroq bolalar keyin harfni barmoq bilan chizadi. Har bir toʻgʻri javob bitta gul ekadi.',ru:'Послушай звук. Нажми на картинку, которая начинается с этого звука. Дети постарше потом обводят букву пальцем. Каждый верный ответ сажает цветок.',ar:'استمع إلى الصوت. اضغط الصورة التي تبدأ بهذا الصوت. الأطفال الأكبر يتتبعون الحرف بإصبعهم بعد ذلك. كل إجابة صحيحة تزرع زهرة.'},
 run(ctx){K14.css();
 css('sogcss',`.sg .host{display:flex;align-items:center;justify-content:center;gap:10px;margin:4px 0}.sg .host img{width:72px;height:72px}
  .sg .snd{font-size:40px;font-weight:900;min-width:120px;min-height:76px;border-radius:20px}.sg .snd svg{width:30px;height:30px}
  .sg .garden{display:flex;flex-wrap:wrap;gap:2px;justify-content:center;min-height:40px;margin:8px auto;padding:6px;border-radius:14px;background:#EAF0DA;max-width:520px}
  .sg .garden img{width:34px;height:34px}.sg .garden.empty{align-items:center;gap:6px;font-weight:900;color:var(--mut)}.sg .garden.empty img{opacity:.35}.sg .garden img.new{animation:sgup .6s ease-out}
  @keyframes sgup{from{transform:scale(0) translateY(20px)}}
  .sg canvas{touch-action:none;background:#FFFDF6;border:3px solid var(--line);border-radius:18px;width:min(86vw,320px);height:min(86vw,320px)}
  .sg .lvlt{font-weight:800;color:var(--mut);font-size:14px}`);
 const T={
  which:{en:'Which one starts with this sound?',uz:'Qaysi biri shu tovush bilan boshlanadi?',ru:'Что начинается с этого звука?',ar:'أيّها يبدأ بهذا الصوت؟'},
  again:{en:'Hear it again',uz:'Yana eshitish',ru:'Послушать ещё',ar:'اسمع مرة أخرى'},
  yes:{en:'Yes! {w} starts with that sound.',uz:'Ha! {w} shu tovush bilan boshlanadi.',ru:'Да! «{w}» начинается с этого звука.',ar:'نعم! {w} تبدأ بهذا الصوت.'},
  no:{en:'Listen: {w}. It starts with a different sound. Let’s look again.',uz:'Tinglang: {w}. U boshqa tovush bilan boshlanadi. Yana qaraymiz.',ru:'Послушай: «{w}». Это слово начинается с другого звука. Посмотрим ещё раз.',ar:'استمع: {w}. تبدأ بصوت آخر. لننظر مرة أخرى.'},
  trace:{en:'Trace the letter. Say the sound as you go.',uz:'Harfni chizing. Chizayotganda tovushni ayting.',ru:'Обведи букву. Произноси звук, пока ведёшь.',ar:'تتبّع الحرف. قل الصوت وأنت ترسم.'},
  groove:{en:'Follow the wide path',uz:'Keng yoʻl boʻylab yuring',ru:'Веди по широкой дорожке',ar:'اتبع الطريق العريض'},
  dotted:{en:'Follow the dots',uz:'Nuqtalar boʻylab yuring',ru:'Веди по точкам',ar:'اتبع النقاط'},
  free:{en:'Now write it from memory',uz:'Endi yoddan yozing',ru:'Теперь напиши по памяти',ar:'الآن اكتبه من الذاكرة'},
  clear:{en:'Clear',uz:'Tozalash',ru:'Стереть',ar:'امسح'},
  more:{en:'A bit more of the letter. Try again.',uz:'Harfning yana bir qismini chizing. Yana urining.',ru:'Нужно обвести ещё немного буквы. Попробуй снова.',ar:'ارسم جزءًا أكبر من الحرف. حاول مرة أخرى.'},
  back:{en:'Let’s use the wide path again.',uz:'Keling, yana keng yoʻldan foydalanamiz.',ru:'Давай снова по широкой дорожке.',ar:'لنستخدم الطريق العريض مرة أخرى.'},
  sprout:{en:'A new flower grows in your garden!',uz:'Bogʻingizda yangi gul oʻsdi!',ru:'В твоём саду вырос новый цветок!',ar:'نمت زهرة جديدة في حديقتك!'},
  coplay:{en:'Say the sound together, slowly. Point at each picture and say its name. Which one starts the same way?',uz:'Tovushni birga, sekin ayting. Har bir rasmni koʻrsatib, nomini ayting. Qaysi biri xuddi shunday boshlanadi?',ru:'Произнесите звук вместе, медленно. Показывайте на каждую картинку и называйте её. Какая начинается так же?',ar:'قولوا الصوت معًا ببطء. أشيروا إلى كل صورة وقولوا اسمها. أيّها يبدأ بالطريقة نفسها؟'},
  letters:{en:'Grown-up: letter tracing {s}',uz:'Kattalar uchun: harf chizish {s}',ru:'Для взрослого: обводка букв {s}',ar:'للكبار: تتبّع الحروف {s}'},on:{en:'on',uz:'yoqilgan',ru:'вкл.',ar:'مفعّلة'},off:{en:'off',uz:'oʻchirilgan',ru:'выкл.',ar:'متوقفة'},
  pinT:{en:'Turn letter tracing on or off',uz:'Harf chizishni yoqish yoki oʻchirish',ru:'Включить или выключить обводку букв',ar:'تشغيل تتبع الحروف أو إيقافه'},
  win:{en:'Your garden is growing!',uz:'Bogʻingiz oʻsyapti!',ru:'Твой сад растёт!',ar:'حديقتك تنمو!'},
 };
 const t=(k,o)=>K14.t(T,k,o);const p=ctx.p,age=K14.age(p),LF=K14.life(ctx);
 const lang=['en','uz','ru','ar'].includes(ctx.lang)?ctx.lang:'en',LA=langAttr(lang);
 p.k14=p.k14||{};const st=p.k14.sg=p.k14.sg||{garden:0,letters:false,ladder:{}};
 const lettersOn=()=>age>=4&&st.letters;
 const HOSTS=['camel','rabbit','duck','hen','cat','sheep'];const host=HOSTS[(p.id||'').length%HOSTS.length];
 const pool=K14.words(lang,age<=3?3:age,v=>v.th!=='deen');
 let items=[],ix=0,miss=0,it=null;
 function round(){LF.stop();ctx.busy=false;const tr=tier(ctx,3),n=tr===0?2:3,used=new Set();items=[];
  for(let k=0;k<40&&items.length<3;k++){const tg=K14.pick(pool);const s=sgSound(tg.plain,lang);if(used.has(s.k))continue;
   const others=shuffle(pool.filter(v=>sgSound(v.plain,lang).k!==s.k&&v.plain!==tg.plain));const opts=[tg];const ks=new Set([s.k]);
   for(const o of others){if(opts.length>=n)break;const ok=sgSound(o.plain,lang).k;if(!ks.has(ok)){ks.add(ok);opts.push(o)}}
   if(opts.length<n)continue;used.add(s.k);items.push({tg,s,opts:shuffle(opts),bad:new Set()})}
  ix=0;miss=0;start()}
 function start(){it=items[ix];draw();LF.later(()=>say(it.s.say,lang),350)}
 function garden(newOne){const n=st.garden%40,base=st.garden-n;if(!st.garden)return `<div class="garden empty" aria-label="0"><img src="art/stk-flower.webp" alt=""><b>0</b></div>`;return `<div class="garden" aria-label="${st.garden}">${[...Array(n)].map((_,i)=>`<img src="art/stk-${(base/40+i)%5===4?'tree':'flower'}.webp" alt="" class="${newOne&&i===n-1?'new':''}">`).join('')}</div>`}
 function draw(newOne){const el=ctx.el;
  el.innerHTML=`<div class="k14 sg">${K14.dots(items.length,ix)}
  <p class="prompt"${LA}>${esc(t('which'))}</p>
  <div class="host"><img src="art/stk-${host}.webp" alt=""><button class="btn pri snd say" id="sgs" aria-label="${esc(t('again'))}"${LA}>${SPK} ${esc(it.s.k)}</button></div>
  <div class="ch" id="sgch">${it.opts.map((o,i)=>`<button data-i="${i}" ${it.bad.has(i)?'disabled':''} aria-label="${esc(o.w)}">${K14.img(o)}</button>`).join('')}</div>
  <div class="fb" id="fb" aria-live="polite"${LA}></div>
  ${age<4?K14.grown(t('coplay')):''}
  ${garden(newOne)}
  ${age>=4?`<p class="lvlt"><button class="btn sm" id="sglet"${LA} aria-label="${esc(t('pinT'))}">🔒 ${esc(t('letters',{s:t(st.letters?'on':'off')}))}</button></p>`:''}</div>`;
  $('#sgs').onclick=()=>say(it.s.say,lang);
  $$('#sgch button',el).forEach(b=>b.onclick=()=>pickIt(+b.dataset.i));
  if($('#sglet'))$('#sglet').onclick=async()=>{if(await askPin(t('pinT'))){st.letters=!st.letters;save();draw()}}}
 function pickIt(i){const o=it.opts[i];
  if(o===it.tg){sfx('good');$$('#sgch button',ctx.el).forEach(b=>b.disabled=true);K14.fb(ctx.el,t('yes',{w:o.w}));say(o.plain,lang);
   K14.review(p,ctx.id,t('which')+' ('+it.s.k+')',it.opts.map(x=>x.w),it.opts.indexOf(it.tg),!it.bad.size,null,'first sounds');
   LF.later(()=>lettersOn()?traceStep():grow(),1300);return}
  miss++;it.bad.add(i);sfx('tap');say(o.plain,lang);K14.fb(ctx.el,t('no',{w:o.w}),1);
  $(`#sgch [data-i="${i}"]`,ctx.el).disabled=true;LF.later(()=>say(it.s.say,lang),1600)}
 function grow(){st.garden++;save();draw(true);K14.fb(ctx.el,t('sprout'));$$('#sgch button',ctx.el).forEach(b=>b.disabled=true);
  LF.later(()=>{ix++;if(ix<items.length)start();else ctx.win(t('win'),miss===0,round,'first sounds')},1300)}
 // ---------- tracing ladder ----------
 function letterOf(){const k=it.s.k;if(lang==='ar')return k;return k.length>1&&!['sh','ch','th','ng'].includes(k)?k:k}
 function traceStep(){const L=letterOf(),lad=st.ladder[L]=st.ladder[L]||{s:0,m:0};const mode=['groove','dotted','free'][Math.min(2,lad.s)];
  const el=ctx.el;el.innerHTML=`<div class="k14 sg"><p class="prompt"${LA}>${esc(t('trace'))}</p><span class="phase"${LA}>${esc(t(mode))}</span>
  <div><canvas id="sgc" width="320" height="320" aria-label="${esc(L)}"></canvas></div>
  <div class="k14bar"><button class="btn sm" id="sgclr"${LA}>${esc(t('clear'))}</button><button class="btn sm" id="sgsay"${LA}>${SPK} ${esc(L)}</button><button class="btn pri" id="sgok"${LA}>✓ ${esc(K14.t({},'done'))}</button></div>
  <div class="fb" id="fb" aria-live="polite"${LA}></div>${garden()}</div>`;
  const c=$('#sgc',el),g=c.getContext('2d'),W=320;const font=`900 ${L.length>1?150:230}px ${lang==='ar'?'Amiri,serif':'Nunito Sans,Arial,sans-serif'}`;
  // the letter's own pixels are the target
  const m=document.createElement('canvas');m.width=m.height=W;const mg=m.getContext('2d');mg.font=font;mg.textAlign='center';mg.textBaseline='middle';mg.fillText(L,W/2,W/2+(lang==='ar'?-10:8));
  const md=mg.getImageData(0,0,W,W).data,tgt=[];for(let y=0;y<W;y+=8)for(let x=0;x<W;x+=8)if(md[(y*W+x)*4+3]>120)tgt.push([x,y]);
  let pts=[],strokes=0,showModel=mode==='free';
  function paint(){g.clearRect(0,0,W,W);g.font=font;g.textAlign='center';g.textBaseline='middle';const y=W/2+(lang==='ar'?-10:8);
   if(mode==='groove'){g.fillStyle='#E9DFCB';g.fillText(L,W/2,y);g.lineWidth=2;g.strokeStyle='#B08A3E';g.strokeText(L,W/2,y)}
   if(mode==='dotted'){g.setLineDash([3,9]);g.lineWidth=3;g.strokeStyle='#9C7B45';g.strokeText(L,W/2,y);g.setLineDash([])}
   if(showModel){g.fillStyle='rgba(176,138,62,.35)';g.fillText(L,W/2,y)}
   g.lineCap='round';g.lineJoin='round';g.lineWidth=18;g.strokeStyle='#2E3B2A';let last=null;for(const q of pts){if(q===null){last=null;continue}if(last){g.beginPath();g.moveTo(last[0],last[1]);g.lineTo(q[0],q[1]);g.stroke()}last=q}}
  paint();if(showModel)LF.later(()=>{showModel=false;paint()},1500);say(it.s.say,lang);
  const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*W/r.height]};
  let down=false,lastSay=0;c.onpointerdown=e=>{e.preventDefault();down=true;strokes++;showModel=false;c.setPointerCapture(e.pointerId);pts.push(null,pos(e));paint();if(Date.now()-lastSay>1500){lastSay=Date.now();say(it.s.say,lang)}};
  c.onpointermove=e=>{if(!down)return;pts.push(pos(e));paint()};c.onpointerup=c.onpointercancel=()=>{down=false};
  $('#sgclr').onclick=()=>{pts=[];paint()};$('#sgsay').onclick=()=>say(it.s.say,lang);
  $('#sgok').onclick=()=>{const P=pts.filter(Boolean);if(!P.length){K14.fb(el,t('more'),1);return}
   const near=(a,b,r)=>(a[0]-b[0])**2+(a[1]-b[1])**2<=r*r;
   const cov=tgt.filter(q=>P.some(s=>near(q,s,16))).length/Math.max(1,tgt.length);
   const out=P.filter(s=>!tgt.some(q=>near(q,s,26))).length/P.length;
   const need=mode==='groove'?.6:mode==='dotted'?.55:.45;
   if(cov>=need&&out<=.35){sfx('good');lad.s=Math.min(2,lad.s+1);lad.m=0;save();
    try{logQ(p,{act:ctx.id,q:'Trace '+L+' ('+mode+')',given:'traced',correct:'traced',ok:true,first:true})}catch(e){}
    grow();return}
   miss++;lad.m++;if(mode==='free'&&lad.m>=2){lad.s=0;lad.m=0;save();K14.fb(el,t('back'),1);LF.later(traceStep,1300);return}
   save();K14.fb(el,t('more'),1);pts=[];paint()}}
 round();
}});
