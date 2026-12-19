// ---------- 2. Peek-and-Count Friends (Math, ages 2–5) — research concept #2 (P1) ----------
// A small group of dates or closed-eye animals flashes for about a second → the child taps the matching group →
// they hop into a ten-frame home. Levels go real objects → dots → numerals (#72 concrete → pictorial → abstract).
// Methods: #72 CPA · #55 small sets (1–3 at 2–3, up to 5 at 4, up to 10 later) · #10 easy first unit · #1 review · #13 gentle
G('peekcount',{title:'Peek-and-Count Friends',subj:'Math',ages:[2,5],
 desc:'A group peeks out for a moment. How many were there? Tap the group that matches.',
 t4:{en:'Peek-and-Count Friends',uz:'Bir qarab sana',ru:'Взгляни и сосчитай',ar:'انظر وعُدّ'},
 d4:{en:'A group peeks out for a moment. How many were there? Tap the group that matches.',uz:'Bir guruh bir lahzaga koʻrinadi. Nechta edi? Mos guruhni bosing.',ru:'Группа выглядывает на миг. Сколько их было? Нажми на такую же группу.',ar:'تظهر مجموعة للحظة. كم كان عددها؟ اضغط المجموعة المطابقة.'},
 how:{en:'Look fast: some friends peek out, then hide. Tap the group with the same number. Tap “Peek again” if you need another look.',uz:'Tez qarang: doʻstlar koʻrinib, yashirinadi. Xuddi shuncha boʻlgan guruhni bosing. Yana koʻrish kerak boʻlsa, «Yana qarash»ni bosing.',ru:'Смотри быстро: друзья выглядывают и прячутся. Нажми на группу с таким же числом. Нажми «Ещё взгляд», если нужно посмотреть снова.',ar:'انظر بسرعة: يظهر الأصدقاء ثم يختبئون. اضغط المجموعة التي فيها العدد نفسه. اضغط «انظر مرة أخرى» إن احتجت.'},
 run(ctx){K14.css();
 css('pkcss',`.pk .peek{position:relative;width:min(84vw,300px);height:min(60vw,200px);margin:6px auto;border-radius:20px;background:#FFF8EA;border:3px solid var(--line)}
  .pk .peek .o{position:absolute;width:54px;height:54px;transform:translate(-50%,-50%);animation:pkin .2s ease-out}.pk .peek .o img{width:100%;height:100%}
  .pk .peek .cl{position:absolute;inset:0;border-radius:17px;background:repeating-linear-gradient(45deg,#6E7F4F 0 12px,#62724A 12px 24px);display:grid;place-items:center;color:#fff;font-size:42px;font-weight:900}
  .pk .peek .o b{position:absolute;top:-6px;right:-6px;background:var(--pri);color:#fff;border-radius:50%;width:24px;height:24px;font-size:14px;display:grid;place-items:center}
  @keyframes pkin{from{transform:translate(-50%,-50%) scale(.2)}}
  .pk .grp{display:grid;grid-template-columns:repeat(3,22px);gap:4px;justify-content:center}.pk .grp i{width:22px;height:22px;border-radius:50%;background:var(--brass)}.pk .grp img{width:24px;height:24px}
  .pk .tfh{display:grid;grid-template-columns:repeat(5,38px);gap:4px;justify-content:center;padding:6px;background:#7A5E2F;border-radius:12px;width:max-content;margin:8px auto}
  .pk .tfh span{width:38px;height:38px;border-radius:8px;background:#FFF8EA;display:grid;place-items:center}.pk .tfh img{width:32px;height:32px;animation:pkhop .4s ease-out backwards}
  @keyframes pkhop{from{transform:translateY(-40px);opacity:0}}`);
 const T={
  look:{en:'Look! How many?',uz:'Qarang! Nechta?',ru:'Смотри! Сколько?',ar:'انظر! كم عددها؟'},
  tapG:{en:'Tap the group with the same number.',uz:'Xuddi shuncha boʻlgan guruhni bosing.',ru:'Нажми на группу, где столько же.',ar:'اضغط المجموعة التي فيها العدد نفسه.'},
  tapN:{en:'Tap the number you saw.',uz:'Koʻrgan sonni bosing.',ru:'Нажми на число, которое ты увидел.',ar:'اضغط العدد الذي رأيته.'},
  peek:{en:'Peek again',uz:'Yana qarash',ru:'Ещё взгляд',ar:'انظر مرة أخرى'},
  yes:{en:'Yes, {n}! They hop into their home.',uz:'Ha, {n}! Ular uychasiga sakrab kirdi.',ru:'Да, {n}! Они прыгают в свой домик.',ar:'نعم، {n}! يقفزون إلى بيتهم.'},
  no:{en:'Let’s count them together: ',uz:'Keling, birga sanaymiz: ',ru:'Давай посчитаем вместе: ',ar:'لنعدّها معًا: '},
  win:{en:'Great looking and counting!',uz:'Zoʻr qaradingiz va sanadingiz!',ru:'Отлично посмотрел и посчитал!',ar:'نظر وعدّ رائعان!'},
  coplay:{en:'Hold up the same number of fingers together. Count them out loud.',uz:'Birga xuddi shuncha barmoqni koʻrsating. Ularni ovoz chiqarib sanang.',ru:'Покажите вместе столько же пальцев. Посчитайте вслух.',ar:'ارفعوا معًا العدد نفسه من الأصابع. عدّوها بصوت عالٍ.'},
 };
 const t=(k,o)=>K14.t(T,k,o);const p=ctx.p,age=K14.age(p),LF=K14.life(ctx),lang=curLang(),LA=langAttr();
 const FR=['dates','camel','duck','apple','rabbit','orange','hen','sheep'];
 const tr=()=>tier(ctx,3);// 0 objects · 1 dots · 2 numerals
 const maxN=()=>age<=3?3:age===4?5:tr()===2?8:6;
 // dice-like layouts keep small groups easy to see at a glance (subitising)
 const LAY={1:[[50,50]],2:[[30,50],[70,50]],3:[[25,70],[50,30],[75,70]],4:[[30,30],[70,30],[30,70],[70,70]],5:[[25,28],[75,28],[50,50],[25,72],[75,72]],6:[[25,30],[50,30],[75,30],[25,70],[50,70],[75,70]],7:[[20,30],[40,30],[60,30],[80,30],[30,70],[50,70],[70,70]],8:[[20,30],[40,30],[60,30],[80,30],[20,70],[40,70],[60,70],[80,70]]};
 let items=[],ix=0,miss=0,it=null;
 function round(){LF.stop();ctx.busy=false;const m=maxN();const used=new Set();items=[];
  for(let k=0;k<3;k++){let n;do{n=K14.R(1,m)}while(used.has(n)&&used.size<m);used.add(n);const opts=new Set([n]);while(opts.size<Math.min(3,m))opts.add(K14.R(1,m));
   items.push({n,fr:K14.pick(FR),opts:shuffle([...opts]),bad:new Set(),show:true,lab:false})}
  ix=0;miss=0;start()}
 function start(){it=items[ix];it.show=true;draw();autoSay(t('look'));LF.later(()=>{it.show=false;draw()},age<=3?1600:tr()===2?900:1200)}
 function grp(n){const mode=tr();if(mode===2)return `<span class="big">${n}</span>`;
  return `<div class="grp">${[...Array(n)].map(()=>mode===0?`<img src="art/stk-${it.fr}.webp" alt="">`:'<i></i>').join('')}</div>`}
 function draw(home){const el=ctx.el;const pos=LAY[it.n]||LAY[8];
  el.innerHTML=`<div class="k14 pk">${K14.dots(items.length,ix)}<p class="prompt"${LA}>${esc(t('look'))}</p>
  <div class="peek">${pos.map(([x,y],i)=>`<div class="o" style="left:${x}%;top:${y}%"><img src="art/stk-${it.fr}.webp" alt="">${it.lab?`<b>${i+1}</b>`:''}</div>`).join('')}${it.show||it.lab||home?'':'<div class="cl">?</div>'}</div>
  ${home?`<div class="tfh">${[...Array(10)].map((_,i)=>`<span>${i<it.n?`<img src="art/stk-${it.fr}.webp" alt="" style="animation-delay:${i*90}ms">`:''}</span>`).join('')}</div>`:
  `<p${LA}>${esc(t(tr()===2?'tapN':'tapG'))}</p><div class="ch" id="pkch">${it.show?'':it.opts.map(v=>`<button data-v="${v}" ${it.bad.has(v)||home?'disabled':''} aria-label="${v}">${grp(v)}</button>`).join('')}</div>
  ${it.show?'':`<div class="k14bar"><button class="btn sm" id="pkpk"${LA}>${esc(t('peek'))}</button></div>`}`}
  <div class="fb" id="fb" aria-live="polite"${LA}></div>${age<4?K14.grown(t('coplay')):''}</div>`;
  $$('#pkch button',el).forEach(b=>b.onclick=()=>pickIt(+b.dataset.v));
  if($('#pkpk'))$('#pkpk').onclick=()=>{it.peeked=true;it.show=true;draw();LF.later(()=>{it.show=false;draw()},1200)}}
 function pickIt(v){if(v===it.n){sfx('good');K14.review(p,ctx.id,'How many? ('+it.n+')',it.opts.map(String),it.opts.indexOf(it.n),!it.bad.size&&!it.peeked,null,'subitising');
   try{logQ(p,{act:ctx.id,q:'Peek '+it.n,given:String(v),correct:String(it.n),ok:true,first:!it.bad.size})}catch(e){}
   draw(true);K14.fb(ctx.el,t('yes',{n:it.n}));LF.later(()=>{ix++;if(ix<items.length)start();else ctx.win(t('win'),miss===0,round,'subitising')},1700);return}
  miss++;it.bad.add(v);it.lab=true;sfx('tap');draw();const c=[...Array(it.n)].map((_,i)=>i+1).join(', ');K14.fb(ctx.el,t('no')+c,1)}
 round();
}});
