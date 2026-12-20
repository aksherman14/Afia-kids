// ---------- 4. Word Hunt Together (Little ones, 2–6) — research concept #4, reworked: no camera, no microphone ----------
// Hear a word in the home language, then in the second language → three steps: "This is a camel" → "Tap the camel"
// → "Which one is this?" → an optional Act-it-out card → a grown-up card: "Find something red at home", then the child taps the colour.
// Methods: #81 three-period lesson · #44 meaning-matched gesture (optional) · #42 #57 · #40 #41 parent co-play
G('huntogether',{title:'Word Hunt Together',subj:'Little ones',ages:[2,6],
 desc:'Learn new words in two languages, then hunt for things at home with a grown-up.',
 t4:{en:'Word Hunt Together',uz:'Birga soʻz ovi',ru:'Охота за словами вместе',ar:'صيد الكلمات معًا'},
 d4:{en:'Learn new words in two languages, then hunt for things at home with a grown-up.',uz:'Ikki tilda yangi soʻzlarni oʻrganing, soʻng kattalar bilan uyda narsalarni qidiring.',ru:'Учи новые слова на двух языках, а потом ищи вещи дома вместе со взрослым.',ar:'تعلّم كلمات جديدة بلغتين، ثم ابحث عن أشياء في البيت مع شخص كبير.'},
 how:{en:'First look and listen: “This is…”. Then tap the right picture. Then pick the right word. At the end, a grown-up helps you find something at home.',uz:'Avval qarang va tinglang: «Bu…». Keyin toʻgʻri rasmni bosing. Soʻng toʻgʻri soʻzni tanlang. Oxirida kattalar uyda biror narsa topishga yordam beradi.',ru:'Сначала смотри и слушай: «Это…». Потом нажми на нужную картинку. Потом выбери нужное слово. В конце взрослый поможет найти что-нибудь дома.',ar:'انظر واستمع أولًا: «هذا…». ثم اضغط الصورة الصحيحة. ثم اختر الكلمة الصحيحة. في النهاية يساعدك شخص كبير لتجد شيئًا في البيت.'},
 run(ctx){K14.css();
 css('htcss',`.ht .hpic{width:150px;height:150px;margin:4px auto}.ht .hpic img{width:100%;height:100%;object-fit:contain}
  .ht .wds{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.ht .wds .card{min-width:140px}.ht .wds b{font-size:26px;display:block}
  .ht .cols{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:10px 0}.ht .cols button{width:78px;height:78px;border-radius:50%;border:4px solid #fff;box-shadow:0 0 0 2px var(--line)}
  .ht .cols button:disabled{opacity:.3}.ht .actx{font-size:20px;font-weight:800}`);
 const T={
  this:{en:'This is…',uz:'Bu…',ru:'Это…',ar:'هذا…'},
  tap:{en:'Tap the {w}.',uz:'{w}ni bosing.',ru:'Нажми: {w}.',ar:'اضغط على {w}.'},
  which:{en:'Which word is this?',uz:'Bu qaysi soʻz?',ru:'Какое это слово?',ar:'ما هذه الكلمة؟'},
  ok:{en:'Yes! {w}.',uz:'Ha! {w}.',ru:'Да! {w}.',ar:'نعم! {w}.'},
  no:{en:'That is {w}. Let’s look again.',uz:'Bu — {w}. Yana qaraymiz.',ru:'Это — {w}. Посмотрим ещё раз.',ar:'هذا {w}. لننظر مرة أخرى.'},
  actT:{en:'Act it out! (only if you want to)',uz:'Koʻrsatib bering! (xohlasangiz)',ru:'Покажи это! (если хочешь)',ar:'مثّلها! (إن أردت)'},
  actBig:{en:'Show with your hands how big a {w} is.',uz:'{w} qanchalik katta ekanini qoʻllaringiz bilan koʻrsating.',ru:'Покажи руками, какого размера {w}.',ar:'أرِ بيديك كم حجم {w}.'},
  actMove:{en:'Move like a {w}!',uz:'{w}dek harakat qiling!',ru:'Подвигайся, как {w}!',ar:'تحرّك مثل {w}!'},
  actEat:{en:'Pretend to eat a {w}. Say Bismillah first!',uz:'{w} yeyayotgandek qiling. Avval «Bismillah» deng!',ru:'Сделай вид, что ешь: {w}. Сначала скажи «Бисмиллях»!',ar:'تظاهر أنك تأكل {w}. قل بسم الله أولًا!'},
  next:{en:'Next',uz:'Keyingisi',ru:'Дальше',ar:'التالي'},
  hunt:{en:'Find something {c} at home. Bring it or point to it. Then let your child tap the {c} circle.',uz:'Uydan {c} rangli narsa toping. Olib keling yoki koʻrsating. Soʻng bola {c} doirani bossin.',ru:'Найдите дома что-нибудь {c}. Принесите или покажите. Потом пусть ребёнок нажмёт на круг этого цвета.',ar:'ابحثوا في البيت عن شيء {c}. أحضروه أو أشيروا إليه. ثم دعوا الطفل يضغط دائرة هذا اللون.'},
  tapC:{en:'Tap the colour you found.',uz:'Topgan rangingizni bosing.',ru:'Нажми на цвет, который ты нашёл.',ar:'اضغط اللون الذي وجدته.'},
  found:{en:'Well found! You are a great word hunter.',uz:'Zoʻr topdingiz! Siz ajoyib soʻz ovchisisiz.',ru:'Отлично нашёл! Ты настоящий охотник за словами.',ar:'أحسنت! أنت صياد كلمات رائع.'},
  win:{en:'New words learned!',uz:'Yangi soʻzlar oʻrganildi!',ru:'Новые слова выучены!',ar:'تعلّمت كلمات جديدة!'},
  coplay:{en:'Say each word with your child. Then use it in a short sentence: “The camel is big.”',uz:'Har bir soʻzni bola bilan birga ayting. Soʻng uni qisqa gapda ishlating: «Tuya katta».',ru:'Произносите каждое слово вместе с ребёнком. Потом скажите его в коротком предложении: «Верблюд большой».',ar:'قولوا كل كلمة مع طفلكم. ثم استخدموها في جملة قصيرة: «الجمل كبير».'},
 };
 const COLS=[['#C8553D',{en:'red',uz:'qizil',ru:'красное',ar:'أحمر'}],['#2E7DAF',{en:'blue',uz:'koʻk',ru:'синее',ar:'أزرق'}],['#E2B33C',{en:'yellow',uz:'sariq',ru:'жёлтое',ar:'أصفر'}],['#4F8A4B',{en:'green',uz:'yashil',ru:'зелёное',ar:'أخضر'}],['#FFFFFF',{en:'white',uz:'oq',ru:'белое',ar:'أبيض'}]];
 const t=(k,o)=>K14.t(T,k,o);const p=ctx.p,age=K14.age(p),LF=K14.life(ctx),LA=langAttr();
 const home=['en','uz','ru','ar'].includes(curLang())?curLang():'en';
 const sec=(()=>{try{const r=roomsOf(p).filter(x=>x!==home&&['en','uz','ru','ar'].includes(x));if(r.length)return r[0]}catch(e){}return home==='en'?'ar':'en'})();
 const wd=(v,l)=>l==='ar'?(v.arv||v.ar):v[l];
 const pool=VOCAB.filter(v=>hasArt(v)&&v[home]&&v[sec]&&(v.age||3)<=Math.max(3,age)&&v.th!=='deen');
 const kindOf=v=>v.th==='animals'?'move':v.th==='food'?'eat':'big';
 let words=[],wi=0,step=0,miss=0,bad=new Set(),ch=[];
 function round(){LF.stop();ctx.busy=false;words=shuffle(pool).slice(0,3);wi=0;step=0;miss=0;show()}
 function show(){bad=new Set();const v=words[wi];const el=ctx.el;
  const head=`${K14.dots(words.length*4,wi*4+step)}`;
  if(step===0){el.innerHTML=`<div class="k14 ht">${head}<p class="prompt"${LA}>${esc(t('this'))}</p><div class="hpic">${K14.img(v)}</div>
   <div class="wds"><div class="card"${langAttr(home)}><b>${esc(wd(v,home))}</b>${sayBtn(v[home],home)}</div><div class="card"${langAttr(sec)}><b>${esc(wd(v,sec))}</b>${sayBtn(v[sec],sec)}</div></div>
   <div class="k14bar"><button class="btn pri" id="htn"${LA}>${esc(t('next'))} →</button></div>${age<5?K14.grown(t('coplay')):''}</div>`;
   LF.later(()=>say(v[home],home),300);LF.later(()=>say(v[sec],sec),1500);$('#htn').onclick=()=>{step=1;show()};return}
  if(step===1){ch=shuffle([v,...shuffle(pool.filter(x=>x!==v&&x.th!==v.th||x!==v&&pool.length<8)).slice(0,age<=3?1:2)]);
   el.innerHTML=`<div class="k14 ht">${head}<p class="prompt"${LA}>${esc(t('tap',{w:wd(v,sec)}))} ${sayBtn(v[sec],sec)}</p>
   <div class="ch" id="htch">${ch.map((o,i)=>`<button data-i="${i}" aria-label="${esc(o[home])}">${K14.img(o)}</button>`).join('')}</div><div class="fb" id="fb" aria-live="polite"${LA}></div></div>`;
   LF.later(()=>say(v[sec],sec),300);
   $$('#htch button',el).forEach(b=>b.onclick=()=>{if(b.disabled)return;const o=ch[+b.dataset.i];if(o===v){sfx('good');K14.fb(el,t('ok',{w:wd(v,sec)}));say(v[sec],sec);$$('#htch button',el).forEach(x=>x.disabled=true);LF.later(()=>{step=age<=3?3:2;show()},1200)}
    else{miss++;b.disabled=true;sfx('tap');K14.fb(el,t('no',{w:wd(o,sec)}),1);say(o[sec],sec)}});return}
  if(step===2){ch=shuffle([v,...shuffle(pool.filter(x=>x!==v)).slice(0,2)]);let sel=null;
   el.innerHTML=`<div class="k14 ht">${head}<p class="prompt"${LA}>${esc(t('which'))}</p><div class="hpic">${K14.img(v)}</div>
   <div class="ch txt" id="htch">${ch.map((o,i)=>`<button data-i="${i}"${langAttr(sec)}>${SPK} ${esc(wd(o,sec))}</button>`).join('')}</div>
   <div class="k14bar"><button class="btn pri" id="htck"${LA}>✓ ${esc(K14.t({},'check'))}</button></div><div class="fb" id="fb" aria-live="polite"${LA}></div></div>`;
   $$('#htch button',el).forEach(b=>b.onclick=()=>{sel=+b.dataset.i;say(ch[sel][sec],sec);$$('#htch button',el).forEach(x=>x.classList.toggle('on',x===b))});
   $('#htck').onclick=()=>{if(sel==null||$('#htck').disabled)return;const o=ch[sel];const first=!bad.size;
    if(o===v){sfx('good');K14.fb(el,t('ok',{w:wd(v,sec)}));K14.review(p,ctx.id,t('which')+' '+v.p,ch.map(x=>wd(x,sec)),ch.indexOf(v),first,null,'vocabulary');
     try{logQ(p,{act:ctx.id,q:'Word '+v.en+' ('+sec+')',given:wd(o,sec),correct:wd(v,sec),ok:true,first})}catch(e){}
     $$('#htch button,#htck',el).forEach(x=>x.disabled=true);LF.later(()=>{step=3;show()},1200)}
    else{miss++;bad.add(sel);$(`#htch [data-i="${sel}"]`,el).disabled=true;sel=null;sfx('tap');K14.fb(el,t('no',{w:wd(o,sec)}),1)}};return}
  // step 3: optional act-it-out card, then the next word (or the home hunt after the last word)
  const k=kindOf(v);el.innerHTML=`<div class="k14 ht">${head}<p class="prompt"${LA}>${esc(t('actT'))}</p><div class="hpic">${K14.img(v)}</div>
   <p class="actx"${LA}>${esc(t(k==='move'?'actMove':k==='eat'?'actEat':'actBig',{w:wd(v,home)}))}</p><div class="k14bar"><button class="btn pri" id="htn"${LA}>${esc(t('next'))} →</button></div></div>`;
  autoSay(t(k==='move'?'actMove':k==='eat'?'actEat':'actBig',{w:wd(v,home)}));
  $('#htn').onclick=()=>{if(step!==3)return;step=-1;wi++;step=0;if(wi<words.length)show();else hunt()}}
 function hunt(){const c=K14.pick(COLS);const opts=shuffle([c,...shuffle(COLS.filter(x=>x!==c)).slice(0,age<=3?1:2)]);const el=ctx.el;
  el.innerHTML=`<div class="k14 ht">${K14.grown(t('hunt',{c:L4(c[1])}))}<p class="prompt"${LA}>${esc(t('tapC'))}</p>
  <div class="cols" id="htc">${opts.map((o,i)=>`<button data-i="${i}" style="background:${o[0]}" aria-label="${esc(L4(o[1]))}"></button>`).join('')}</div><div class="fb" id="fb" aria-live="polite"${LA}></div></div>`;
  autoSay(t('tapC'));
  $$('#htc button',el).forEach(b=>b.onclick=()=>{const o=opts[+b.dataset.i];if(o===c){sfx('good');K14.fb(el,t('found'));LF.later(()=>ctx.win(t('win'),miss===0,round,'vocabulary'),1300)}else{b.disabled=true;sfx('tap');say(L4(o[1]),curLang())}})}
 round();
}});
