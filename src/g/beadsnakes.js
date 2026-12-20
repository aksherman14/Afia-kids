// ---------- 6. Bead Snakes (Math, ages 5–8) — research concept #6 (P1) ----------
// Closed-eye bead snakes join head-to-tail to make a sum, or get snipped to take away, to reach the fruit on a number-line path.
// Each skill: worked example → half-done → alone (#52). "Why that's tempting" feedback (#104). Three-step hints (#51).
// Levels: dates → bars → numerals (#72 CPA). Review mixes + and − (#63). Ages 7+: "Why?" for some right answers (#58).
G('beadsnakes',{title:'Bead Snakes',subj:'Math',ages:[5,8],
 desc:'Join bead snakes to make a number, or snip them to take some away, and reach the fruit.',
 t4:{en:'Bead Snakes',uz:'Munchoq ilonlar',ru:'Змейки из бусин',ar:'ثعابين الخرز'},
 d4:{en:'Join bead snakes to make a number, or snip them to take some away, and reach the fruit.',uz:'Munchoq ilonlarni ulab son hosil qiling yoki kesib ayiring va mevaga yeting.',ru:'Соединяй змеек из бусин, чтобы получить число, или отрезай лишнее, и доберись до фрукта.',ar:'اربط ثعابين الخرز لتكوّن عددًا، أو قصّها لتطرح، وصِل إلى الفاكهة.'},
 how:{en:'The first snake is on the path. Pick the snake that joins it to reach the fruit exactly. When a snake is too long, pick how many beads to snip off. Tap “Hint” if you are stuck.',uz:'Birinchi ilon yoʻlda turibdi. Unga ulanib, aynan mevaga yetadigan ilonni tanlang. Ilon juda uzun boʻlsa, nechta munchoqni kesishni tanlang. Qiynalsangiz «Yordam»ni bosing.',ru:'Первая змейка уже на дорожке. Выбери змейку, которая присоединится к ней и дотянется ровно до фрукта. Если змейка слишком длинная, выбери, сколько бусин отрезать. Застрял — нажми «Подсказка».',ar:'الثعبان الأول على الطريق. اختر الثعبان الذي يتصل به ليصل إلى الفاكهة تمامًا. إذا كان الثعبان طويلًا جدًا، اختر كم خرزة تقص. اضغط «تلميح» إن احترت.'},
 run(ctx){K14.css();
 css('bscss',`.bs .line{position:relative;height:120px;margin:10px auto;max-width:560px}
  .bs .tick{position:absolute;bottom:0;transform:translateX(-50%);font-size:12px;font-weight:800;color:var(--mut)}
  .bs .snake{position:absolute;bottom:22px;height:34px;display:flex;align-items:center;transition:left .6s,width .6s}
  .bs .snake .b{flex:1;height:30px;border-radius:50%;margin:0 1px;display:grid;place-items:center}.bs .snake .b img{width:28px;height:28px}
  .bs .snake.sbar .b{border-radius:6px;margin:0}.bs .snake.num{border-radius:10px;justify-content:center;color:#fff;font-weight:900;font-size:20px}
  .bs .snake .hd{width:26px;height:26px;margin-left:-4px}.bs .snake .hd img{width:100%;height:100%}
  .bs .snake.ghost{opacity:.35;outline:2px dashed var(--brass);border-radius:10px}.bs .snake .b.cut{opacity:.2}
  .bs .fruit{position:absolute;bottom:60px;transform:translateX(-50%);width:40px;height:40px}.bs .fruit img{width:100%;height:100%}
  .bs .axis{position:absolute;left:0;right:0;bottom:16px;height:4px;background:#9C7B45;border-radius:2px}
  .bs .eq{font-size:30px;font-weight:900;margin:4px 0}`);
 const T={
  addQ:{en:'Which snake joins on to reach the fruit at {x}?',uz:'Qaysi ilon ulanib, {x} dagi mevaga yetadi?',ru:'Какая змейка присоединится и дотянется до фрукта на {x}?',ar:'أيّ ثعبان يتصل ليصل إلى الفاكهة عند {x}؟'},
  subQ:{en:'This snake is too long. How many beads should we snip off to stop at {x}?',uz:'Bu ilon juda uzun. {x} da toʻxtash uchun nechta munchoqni kesamiz?',ru:'Эта змейка слишком длинная. Сколько бусин отрезать, чтобы остановиться на {x}?',ar:'هذا الثعبان طويل جدًا. كم خرزة نقص لنتوقف عند {x}؟'},
  watchQa:{en:'Watch how I pick the snake that reaches the fruit.',uz:'Mevaga yetadigan ilonni qanday tanlashimni kuzating.',ru:'Смотри, как я выбираю змейку, которая дотянется до фрукта.',ar:'شاهد كيف أختار الثعبان الذي يصل إلى الفاكهة.'},
  watchQs:{en:'Watch how I snip the snake so it stops at the fruit.',uz:'Ilonni mevada toʻxtashi uchun qanday kesishimni kuzating.',ru:'Смотри, как я отрезаю змейку, чтобы она остановилась у фрукта.',ar:'شاهد كيف أقص الثعبان ليتوقف عند الفاكهة.'},
  watchAdd:{en:'Watch: the snake of {a} joins the snake of {b}. {a} + {b} = {x}.',uz:'Kuzating: {a} lik ilon {b} lik ilonga ulanadi. {a} + {b} = {x}.',ru:'Смотри: змейка из {a} соединяется со змейкой из {b}. {a} + {b} = {x}.',ar:'شاهد: ثعبان {a} يتصل بثعبان {b}. {a} + {b} = {x}.'},
  watchSub:{en:'Watch: we snip {b} beads off the snake of {a}. {a} − {b} = {x}.',uz:'Kuzating: {a} lik ilondan {b} ta munchoqni kesamiz. {a} − {b} = {x}.',ru:'Смотри: отрезаем {b} бусин от змейки из {a}. {a} − {b} = {x}.',ar:'شاهد: نقص {b} خرزات من ثعبان {a}. {a} − {b} = {x}.'},
  wedo:{en:'We found two snakes that might fit. Which one is it?',uz:'Mos kelishi mumkin boʻlgan ikkita ilon topdik. Qaysi biri?',ru:'Мы нашли две змейки, которые могут подойти. Какая из них?',ar:'وجدنا ثعبانين قد يناسبان. أيّهما؟'},
  ok:{en:'Yes! {a} {op} {b} = {x}.',uz:'Ha! {a} {op} {b} = {x}.',ru:'Да! {a} {op} {b} = {x}.',ar:'نعم! {a} {op} {b} = {x}.'},
  long:{en:'That one goes past the fruit by {d}. Count the beads between the snake and the fruit again.',uz:'Bu mevadan {d} ta oʻtib ketadi. Ilon bilan meva orasidagi munchoqlarni yana sanang.',ru:'Эта уходит за фрукт на {d}. Посчитай ещё раз бусины между змейкой и фруктом.',ar:'هذا يتجاوز الفاكهة بـ {d}. عُدّ الخرز بين الثعبان والفاكهة مرة أخرى.'},
  short:{en:'That one stops {d} before the fruit. Count the gap again.',uz:'Bu mevaga {d} ta yetmay toʻxtaydi. Boʻshliqni yana sanang.',ru:'Эта останавливается за {d} до фрукта. Посчитай промежуток ещё раз.',ar:'هذا يتوقف قبل الفاكهة بـ {d}. عُدّ الفراغ مرة أخرى.'},
  isX:{en:'{x} is where the fruit is, but the first snake already covers {a}. We only need the gap.',uz:'{x} — mevaning joyi, lekin birinchi ilon allaqachon {a} ni egallagan. Bizga faqat boʻshliq kerak.',ru:'{x} — это место фрукта, но первая змейка уже занимает {a}. Нужен только промежуток.',ar:'{x} هو مكان الفاكهة، لكن الثعبان الأول يغطي {a} بالفعل. نحتاج الفراغ فقط.'},
  subLong:{en:'Snipping {c} leaves {r}. That is not {x} yet.',uz:'{c} ni kessak, {r} qoladi. Bu hali {x} emas.',ru:'Если отрезать {c}, останется {r}. Это ещё не {x}.',ar:'إذا قصصنا {c} يبقى {r}. هذا ليس {x} بعد.'},
  h1:{en:'Start at the end of the snake and count to the fruit.',uz:'Ilonning oxiridan boshlab mevagacha sanang.',ru:'Начни с конца змейки и считай до фрукта.',ar:'ابدأ من نهاية الثعبان وعُدّ حتى الفاكهة.'},
  h2:{en:'The answer is between {lo} and {hi}.',uz:'Javob {lo} bilan {hi} orasida.',ru:'Ответ между {lo} и {hi}.',ar:'الإجابة بين {lo} و{hi}.'},
  h3:{en:'Look: {a} … then count on {b} more: {seq}.',uz:'Qarang: {a} … yana {b} ta sanaymiz: {seq}.',ru:'Смотри: {a} … и досчитываем ещё {b}: {seq}.',ar:'انظر: {a} … ثم نعدّ {b} أخرى: {seq}.'},
  h3s:{en:'Look: count back from {a} to {x}: {seq}. That is {b} beads.',uz:'Qarang: {a} dan {x} gacha orqaga sanang: {seq}. Bu {b} ta munchoq.',ru:'Смотри: считай назад от {a} до {x}: {seq}. Это {b} бусин.',ar:'انظر: عُدّ تنازليًا من {a} إلى {x}: {seq}. هذه {b} خرزات.'},
  w1:{en:'Because {a} and {b} make {x} together.',uz:'Chunki {a} va {b} birga {x} boʻladi.',ru:'Потому что {a} и {b} вместе дают {x}.',ar:'لأن {a} و{b} معًا يساويان {x}.'},
  w1s:{en:'Because {a} take away {b} leaves {x}.',uz:'Chunki {a} dan {b} ni olsak, {x} qoladi.',ru:'Потому что {a} без {b} — это {x}.',ar:'لأن {a} ناقص {b} يبقى {x}.'},
  w2:{en:'Because it is the longest snake.',uz:'Chunki bu eng uzun ilon.',ru:'Потому что это самая длинная змейка.',ar:'لأنه أطول ثعبان.'},
  w3:{en:'Because the fruit likes that colour.',uz:'Chunki meva shu rangni yaxshi koʻradi.',ru:'Потому что фрукту нравится этот цвет.',ar:'لأن الفاكهة تحب هذا اللون.'},
  win:{en:'Your snakes reached every fruit!',uz:'Ilonlaringiz hamma mevaga yetdi!',ru:'Твои змейки добрались до всех фруктов!',ar:'وصلت ثعابينك إلى كل الفواكه!'},
 };
 const t=(k,o)=>K14.t(T,k,o);const p=ctx.p,age=K14.age(p),LF=mxLife(ctx),LA=langAttr();
 const COLS=['#C8553D','#2E7DAF','#E2B33C','#4F8A4B','#8A5BA6','#D9822B'];const FRUIT=['apple','orange','grapes','banana','lemon'];
 const tr=()=>tier(ctx,6);// 0–1 dates, to 10 · 2–3 bars, to 10/15 · 4–5 numerals, to 20
 const MAX=()=>[10,10,10,15,20,20][tr()];const look=()=>tr()<=1?'date':tr()<=3?'bar':'num';
 let items=[],ix=0,miss=0,it=null;
 function mk(kind){const M=MAX();if(kind==='add'){const x=K14.R(3,M),a=K14.R(1,x-1);return{kind,a,b:x-a,x}}const a=K14.R(4,M),b=K14.R(1,Math.min(a-1,tr()<2?4:9));return{kind,a,b,x:a-b}}
 function round(){LF.stop();ctx.busy=false;const sub=tr()>=1;const kinds=sub?shuffle(['add','sub',K14.pick(['add','sub'])]):['add','add','add'];
  items=kinds.map(mk);ix=0;miss=0;start()}
 function start(){it=items[ix];it.bad=new Set();it.hint=K14.hints([()=>t('h1'),()=>t('h2',{lo:Math.max(1,it.b-1),hi:it.b+1}),()=>it.kind==='add'?t('h3',{a:it.a,b:it.b,seq:[...Array(it.b)].map((_,i)=>it.a+i+1).join(', ')}):t('h3s',{a:it.a,x:it.x,b:it.b,seq:[...Array(it.b+1)].map((_,i)=>it.a-i).join(', ')})]);
  it.ph=K14.phase(p,'bs-'+it.kind+'-'+look());it.sel=null;it.done=false;
  const M=MAX();if(it.ph==='wedo'){it.opts=shuffle([it.b,it.b+(it.b>1&&Math.random()<.5?-1:1)])}
  else{const s=new Set([it.b]);[it.b-1,it.b+1,it.kind==='add'?it.x:it.a,it.b+2].filter(v=>v>=1&&v<=M).forEach(v=>{if(s.size<4)s.add(v)});while(s.size<3)s.add(K14.R(1,M));it.opts=shuffle([...s])}
  draw();autoSay(prompt());if(it.ph==='watch')LF.later(()=>{it.sel=it.b;it.done=true;draw();autoSay(watchText())},1400)}
 const prompt=()=>it.ph==='watch'?t(it.kind==='add'?'watchQa':'watchQs'):it.kind==='add'?t('addQ',{x:it.x}):t('subQ',{x:it.x});
 const watchText=()=>t(it.kind==='add'?'watchAdd':'watchSub',{a:it.a,b:it.b,x:it.x});
 function snake(start,len,col,cls='',cut=0){const M=MAX(),L=look();const left=start/M*100,w=len/M*100;
  const head=`<span class="hd"><svg viewBox="0 0 26 26"><circle cx="13" cy="13" r="12" fill="${col}"/><path d="M8 11 q2 -2 4 0 M14 11 q2 -2 4 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg></span>`;
  if(L==='num')return `<div class="snake num ${cls}" style="left:${left}%;width:${w}%;background:${col}">${len}</div>`;
  return `<div class="snake ${L==='bar'?'sbar':''} ${cls}" style="left:${left}%;width:${w}%">${[...Array(len)].map((_,i)=>`<span class="b ${i>=len-cut?'cut':''}" style="background:${L==='date'?'transparent':(i%10<5?col:'#fff')};${L==='bar'?`border:1px solid ${col}`:''}">${L==='date'?'<img src="art/stk-dates.webp" alt="">':''}</span>`).join('')}${head}</div>`}
 function draw(){const el=ctx.el,M=MAX();const sel=it.sel;const fr=FRUIT[ix%FRUIT.length];
  let sn='';if(it.kind==='add'){sn=snake(0,it.a,COLS[0]);if(sel!=null)sn+=snake(it.a,sel,COLS[1],it.done?'':'ghost')}
  else{sn=snake(0,it.a,COLS[2],'',sel!=null?Math.min(sel,it.a):0)}
  const ticks=[...Array(M+1)].map((_,i)=>M<=10||i%5===0||i===it.x?`<span class="tick" style="left:${i/M*100}%">${i}</span>`:'').join('');
  const eq=it.done?`${it.a} ${it.kind==='add'?'+':'−'} ${it.b} = ${it.x}`:`${it.a} ${it.kind==='add'?'+':'−'} ? = ${it.x}`;
  el.innerHTML=`<div class="k14 bs">${K14.dots(items.length,ix)}${K14.phaseTag(it.ph)}<p class="prompt"${LA}>${esc(it.ph==='watch'&&it.done?watchText():it.ph==='wedo'?t('wedo'):prompt())}</p>
  <div class="eq" dir="ltr">${eq}</div>
  <div class="line" dir="ltr"><div class="axis"></div>${ticks}<div class="fruit" style="left:${it.x/M*100}%"><img src="art/stk-${fr}.webp" alt=""></div>${sn}</div>
  ${it.ph==='watch'?(it.done?`<div class="k14bar"><button class="btn pri" id="bsn"${LA}>${esc(K14.t({},'next'))} →</button></div>`:''):
  `<div class="ch" id="bsch" dir="ltr">${it.opts.map(v=>`<button data-v="${v}" class="${sel===v?'on':''}" ${it.bad.has(v)||it.done?'disabled':''}>${v}</button>`).join('')}</div>
  ${it.done?'':`<div class="k14bar"><button class="btn pri" id="bsck"${LA}>✓ ${esc(K14.t({},'check'))}</button><button class="btn sm" id="bsh"${LA}>${esc(K14.t({},'hint'))}</button></div>`}`}
  <div id="bshint"></div><div class="fb" id="fb" aria-live="polite"${LA}></div></div>`;
  $$('#bsch button',el).forEach(b=>b.onclick=()=>{it.sel=+b.dataset.v;sfx('tap');draw()});
  if($('#bsck'))$('#bsck').onclick=check;if($('#bsn'))$('#bsn').onclick=()=>{K14.phaseDone(p,'bs-'+it.kind+'-'+look());next()};
  if($('#bsh'))$('#bsh').onclick=()=>{miss++;it.hinted=true;const h=it.hint.next();$('#bshint',el).innerHTML=`<div class="hintb"${LA}>${esc(h)}</div>`;autoSay(h)}}
 function check(){const v=it.sel;if(v==null)return;const first=!it.bad.size&&!it.hinted;
  if(v===it.b){sfx('good');it.done=true;draw();K14.fb(ctx.el,t('ok',{a:it.a,op:it.kind==='add'?'+':'−',b:it.b,x:it.x}));
   K14.review(p,ctx.id,`${it.a} ${it.kind==='add'?'+':'−'} ? = ${it.x}`,it.opts.map(String),it.opts.indexOf(it.b),first,null,it.kind==='add'?'addition':'subtraction');
   try{logQ(p,{act:ctx.id,q:`${it.a}${it.kind==='add'?'+':'-'}?=${it.x}`,given:String(v),correct:String(it.b),ok:true,first})}catch(e){}
   if(it.ph==='wedo')K14.phaseDone(p,'bs-'+it.kind+'-'+look());else if(first&&it.ph==='you')K14.phaseDone(p,'bs-'+it.kind+'-'+look());
   if(K14.whyDue(p)){const rs=shuffle([t(it.kind==='add'?'w1':'w1s',{a:it.a,b:it.b,x:it.x}),t('w2'),t('w3')]);LF.later(()=>K14.why($('.k14',ctx.el),rs,rs.indexOf(t(it.kind==='add'?'w1':'w1s',{a:it.a,b:it.b,x:it.x})),next),900);return}
   LF.later(next,1500);return}
  miss++;it.bad.add(v);it.sel=null;sfx('tap');let m;
  if(it.kind==='add'){if(v===it.x)m=t('isX',{x:it.x,a:it.a});else if(v>it.b)m=t('long',{d:v-it.b});else m=t('short',{d:it.b-v})}
  else m=t('subLong',{c:v,r:it.a-v,x:it.x});
  draw();K14.fb(ctx.el,K14.t({},'almost')+' '+m,1)}
 function next(){ix++;if(ix<items.length)start();else ctx.win(t('win'),miss===0,round,'addition and subtraction')}
 round();
}});
