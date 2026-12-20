// Fruit Merge — uses smArena/smT/smSet/smImg/smStk/smDay/smChips from g/snake.js
const MG_T={
 modes:{fruit:{en:'Fruits',uz:'Mevalar',ru:'Фрукты',ar:'فواكه'},sunnah:{en:'Sunnah fruits',uz:'Sunnat mevalari',ru:'Фрукты сунны',ar:'فواكه السنة'},number:{en:'Number Merge',uz:'Raqamlarni birlashtirish',ru:'Слияние чисел',ar:'دمج الأرقام'},letter:{en:'Letter Merge',uz:'Harflarni birlashtirish',ru:'Слияние букв',ar:'دمج الحروف'}},
 plays:{calm:{en:'Calm',uz:'Xotirjam',ru:'Спокойно',ar:'هادئ'},normal:{en:'Normal',uz:'Oddiy',ru:'Обычно',ar:'عادي'},expert:{en:'Expert',uz:'Usta',ru:'Эксперт',ar:'خبير'},relax:{en:'Relax',uz:'Dam olish',ru:'Отдых',ar:'استرخاء'}},
 pdesc:{calm:{en:'No game over. Small fruits only — the top one pops away when it gets full.',uz:'Yutqazish yoʻq. Faqat kichik mevalar — savat toʻlsa, yuqoridagisi uchib ketadi.',ru:'Без проигрыша. Только маленькие фрукты — если тесно, верхний исчезает.',ar:'لا خسارة. فواكه صغيرة فقط — تختفي العليا إذا امتلأت السلة.'},normal:{en:'Keep the fruit below the line.',uz:'Mevalarni chiziqdan pastda saqlang.',ru:'Держи фрукты ниже линии.',ar:'أبقِ الفواكه تحت الخط.'},expert:{en:'Narrow basket and a 150-second timer.',uz:'Tor savat va 150 soniyalik taymer.',ru:'Узкая корзина и таймер на 150 секунд.',ar:'سلة ضيقة ومؤقت 150 ثانية.'},relax:{en:'No line, no score. When the basket is full, we harvest it.',uz:'Chiziq ham, ochko ham yoʻq. Savat toʻlsa, hosil yigʻamiz.',ru:'Без линии и очков. Когда корзина полна — собираем урожай.',ar:'لا خط ولا نقاط. عندما تمتلئ السلة نحصدها.'}},
 pickH:{en:'Choose a game',uz:'Oʻyinni tanlang',ru:'Выбери игру',ar:'اختر لعبة'},moreH:{en:'Daily challenge and Fruit Book',uz:'Kunlik sinov va Mevalar kitobi',ru:'Задание дня и Книга фруктов',ar:'تحدي اليوم وكتاب الفواكه'},
 mdesc:{fruit:{en:'Cherry + cherry makes a strawberry, and so on up to a watermelon.',uz:'Gilos + gilos = qulupnay, va shu tariqa tarvuzgacha.',ru:'Черешня + черешня = клубника, и так до арбуза.',ar:'كرزة + كرزة = فراولة، وهكذا حتى البطيخة.'},
  sunnah:{en:'Shorter chain: date, bunch of dates, grapes, bowl of dates, watermelon.',uz:'Qisqa zanjir: xurmo, xurmo shingili, uzum, bir kosa xurmo, tarvuz.',ru:'Короткая цепочка: финик, гроздь фиников, виноград, миска фиников, арбуз.',ar:'سلسلة أقصر: تمرة، عذق تمر، عنب، طبق تمر، بطيخة.'},
  number:{en:'Doubling: 1 + 1 makes 2, 2 + 2 makes 4, 4 + 4 makes 8… up to 1024.',uz:'Ikki baravar: 1 + 1 = 2, 2 + 2 = 4, 4 + 4 = 8… 1024 gacha.',ru:'Удвоение: 1 + 1 = 2, 2 + 2 = 4, 4 + 4 = 8… до 1024.',ar:'المضاعفة: ١ + ١ = ٢، ٢ + ٢ = ٤، ٤ + ٤ = ٨… حتى ١٠٢٤.'},
  letter:{en:'Two A’s make B, two B’s make C. Climb the alphabet!',uz:'Ikki A dan B, ikki B dan D chiqadi. Alifbo boʻylab koʻtariling!',ru:'Две А дают Б, две Б дают В. Поднимайся по алфавиту!',ar:'حرفا أ يصنعان ب، وحرفا ب يصنعان ت. اصعد في الحروف!'}},
 playH:{en:'How hard?',uz:'Qanchalik qiyin?',ru:'Сложность',ar:'الصعوبة'},
 make:{en:'Make: {x}',uz:'Yasang: {x}',ru:'Сделай: {x}',ar:'اصنع: {x}'},drops:{en:'{n} drops left',uz:'{n} ta tashlash qoldi',ru:'Осталось бросков: {n}',ar:'تبقّى {n} رميات'},chainN:{en:'and a Chain ×3',uz:'va Zanjir ×3',ru:'и цепочку ×3',ar:'وسلسلة ×3'},
 warn:{en:'Too high! Make room…',uz:'Juda baland! Joy oching…',ru:'Слишком высоко! Освободи место…',ar:'مرتفع جدًا! أفسح مكانًا…'},next:{en:'Next',uz:'Keyingi',ru:'Далее',ar:'التالي'},chain:{en:'Chain',uz:'Zanjir',ru:'Цепочка',ar:'سلسلة'},
 shared:{en:'Shared with a neighbour!',uz:'Qoʻshniga ulashildi!',ru:'Поделились с соседом!',ar:'شاركناها مع الجار!'},sharedN:{en:'Shared with neighbours: {n}',uz:'Qoʻshnilarga ulashildi: {n}',ru:'Поделились с соседями: {n}',ar:'شاركنا الجيران: {n}'},harvest:{en:'Harvest!',uz:'Hosil!',ru:'Урожай!',ar:'الحصاد!'},
 book:{en:'Fruit Book',uz:'Mevalar kitobi',ru:'Книга фруктов',ar:'كتاب الفواكه'},bookH:{en:'Make a fruit to unlock its card.',uz:'Kartani ochish uchun mevani yasang.',ru:'Сделай фрукт, чтобы открыть карточку.',ar:'اصنع الفاكهة لتفتح بطاقتها.'},
 win:{en:'You made {x}!',uz:'{x} tayyor!',ru:'Получилось: {x}!',ar:'صنعت {x}!'},full:{en:'The basket got too full.',uz:'Savat haddan tashqari toʻldi.',ru:'Корзина переполнилась.',ar:'امتلأت السلة كثيرًا.'},noDrops:{en:'Out of drops.',uz:'Tashlashlar tugadi.',ru:'Броски закончились.',ar:'نفدت الرميات.'},
 half:{en:'A fruit stayed above the halfway line.',uz:'Meva oʻrta chiziqdan yuqorida qoldi.',ru:'Фрукт остался выше середины.',ar:'بقيت فاكهة فوق خط المنتصف.'},timeUp:{en:'Time is up!',uz:'Vaqt tugadi!',ru:'Время вышло!',ar:'انتهى الوقت!'},
 hint:{en:'Move your finger to aim, lift to drop. ← → and Space work too.',uz:'Moʻljal olish uchun barmoqni suring, tashlash uchun qoʻyib yuboring. ← → va Space ham ishlaydi.',ru:'Веди пальцем, чтобы прицелиться, отпусти — чтобы бросить. Можно и ← → с пробелом.',ar:'حرّك إصبعك للتصويب وارفعه للإسقاط. تعمل أيضًا ← → والمسافة.'},
 dly:[{en:'Make an apple in 30 drops',uz:'30 ta tashlashda olma yasang',ru:'Сделай яблоко за 30 бросков',ar:'اصنع تفاحة في 30 رمية'},{en:'Make a Chain ×3',uz:'Zanjir ×3 yasang',ru:'Сделай цепочку ×3',ar:'اصنع سلسلة ×3'},{en:'Score 300 with no fruit above the halfway line',uz:'Oʻrta chiziqdan yuqoriga meva chiqarmay 300 ochko toʻplang',ru:'Набери 300 очков, не поднимая фрукты выше середины',ar:'اجمع 300 نقطة دون فاكهة فوق خط المنتصف'}]};
// [emoji or img, color, name, fact]
const MG_FRUIT=[
 ['🍒','#E25A5A',{en:'Cherry',uz:'Gilos',ru:'Черешня',ar:'كرز'},{en:'Cherries grow on trees and have one hard stone inside.',uz:'Gilos daraxtda oʻsadi, ichida bitta qattiq danagi bor.',ru:'Черешня растёт на деревьях, внутри у неё одна твёрдая косточка.',ar:'ينمو الكرز على الأشجار وفي داخله نواة واحدة صلبة.'}],
 ['🍓','#F06C6C',{en:'Strawberry',uz:'Qulupnay',ru:'Клубника',ar:'فراولة'},{en:'Strawberries wear their seeds on the outside.',uz:'Qulupnayning urugʻlari tashqarisida boʻladi.',ru:'У клубники семечки снаружи.',ar:'بذور الفراولة على سطحها من الخارج.'}],
 ['🍇','#9B6BC2',{en:'Grapes',uz:'Uzum',ru:'Виноград',ar:'عنب'},{en:'Grapes grow in bunches on climbing vines.',uz:'Uzum chirmashib oʻsadigan tokda shingil boʻlib pishadi.',ru:'Виноград растёт гроздьями на вьющейся лозе.',ar:'ينمو العنب عناقيدَ على كرمة متسلقة.'}],
 ['🍋','#EBCB48',{en:'Lemon',uz:'Limon',ru:'Лимон',ar:'ليمون'},{en:'Lemons are sour and full of vitamin C.',uz:'Limon nordon va C vitaminiga boy.',ru:'Лимон кислый и богат витамином C.',ar:'الليمون حامض وغني بفيتامين C.'}],
 ['🍊','#F29C38',{en:'Orange',uz:'Apelsin',ru:'Апельсин',ar:'برتقال'},{en:'An orange is made of juicy sections you can share.',uz:'Apelsin boʻlaklarga boʻlinadi — ulashish oson.',ru:'Апельсин состоит из долек — ими легко делиться.',ar:'البرتقال مقسّم إلى فصوص يسهل مشاركتها.'}],
 ['🍎','#D64545',{en:'Apple',uz:'Olma',ru:'Яблоко',ar:'تفاحة'},{en:'Apple trees bloom with white and pink flowers in spring.',uz:'Olma daraxti bahorda oq-pushti gullaydi.',ru:'Весной яблоня цветёт белыми и розовыми цветами.',ar:'تزهر شجرة التفاح بأزهار بيضاء ووردية في الربيع.'}],
 ['🍐','#B9C95B',{en:'Pear',uz:'Nok',ru:'Груша',ar:'كمثرى'},{en:'Pears ripen best after they are picked.',uz:'Nok uzib olingandan keyin yaxshiroq pishadi.',ru:'Груши лучше дозревают после того, как их сорвут.',ar:'تنضج الكمثرى أفضل بعد قطفها.'}],
 ['🥭','#F2B740',{en:'Mango',uz:'Mango',ru:'Манго',ar:'مانجو'},{en:'Mango trees can grow taller than a house.',uz:'Mango daraxti uydan ham baland oʻsishi mumkin.',ru:'Манговое дерево может вырасти выше дома.',ar:'قد تنمو شجرة المانجو أطول من البيت.'}],
 ['🍍','#E8C547',{en:'Pineapple',uz:'Ananas',ru:'Ананас',ar:'أناناس'},{en:'A pineapple plant takes about two years to grow one fruit.',uz:'Ananas bitta meva berishi uchun taxminan ikki yil kerak.',ru:'Ананасу нужно около двух лет, чтобы вырастить один плод.',ar:'تحتاج نبتة الأناناس نحو سنتين لتُخرج ثمرة واحدة.'}],
 ['🍈','#A9D47F',{en:'Melon',uz:'Qovun',ru:'Дыня',ar:'شمام'},{en:'Melons grow on vines that creep along the ground.',uz:'Qovun yer bagʻirlab oʻsadigan palakda pishadi.',ru:'Дыни растут на плетях, стелющихся по земле.',ar:'ينمو الشمام على سيقان تزحف على الأرض.'}],
 ['🍉','#5FA65A',{en:'Watermelon',uz:'Tarvuz',ru:'Арбуз',ar:'بطيخ'},{en:'A watermelon is mostly water — great on a hot day.',uz:'Tarvuzning koʻp qismi suv — issiq kunda ayni muddao.',ru:'Арбуз почти весь из воды — то, что нужно в жару.',ar:'معظم البطيخ ماء — رائع في يوم حار.'}]];
const MG_SUN=[
 ['img:g-date','#C79A5B',{en:'Date',uz:'Xurmo',ru:'Финик',ar:'تمرة'},{en:'Date palms grow in hot, dry lands.',uz:'Xurmo palmasi issiq va quruq yerlarda oʻsadi.',ru:'Финиковые пальмы растут в жарких и сухих краях.',ar:'ينمو النخيل في الأراضي الحارة الجافة.'}],
 ['img:stk-dates','#B5824A',{en:'Bunch of dates',uz:'Xurmo shingili',ru:'Гроздь фиников',ar:'عذق تمر'},{en:'Dates grow in big bunches high up on the palm.',uz:'Xurmo palmaning tepasida katta shingil boʻlib oʻsadi.',ru:'Финики растут большими гроздьями высоко на пальме.',ar:'ينمو التمر عذوقًا كبيرة في أعلى النخلة.'}],
 ['🍇','#9B6BC2',MG_FRUIT[2][2],MG_FRUIT[2][3]],
 ['img:stk-datebowl','#D8B983',{en:'Bowl of dates',uz:'Bir kosa xurmo',ru:'Миска фиников',ar:'طبق تمر'},{en:'A bowl of dates is lovely to share with guests.',uz:'Bir kosa xurmo bilan mehmonlarni siylash yoqimli.',ru:'Миской фиников приятно угостить гостей.',ar:'طبق التمر جميل لإكرام الضيوف.'}],
 ['🍉','#5FA65A',MG_FRUIT[10][2],MG_FRUIT[10][3]]];
AG('merge',{title:'Fruit Merge',desc:'Drop fruits into the basket. Two of the same join into a bigger one.',run(ctx){
 const p=ctx.p,W=380,H=640,A=smArena(ctx,{W,H,mw:400}),g=A.g,st=smSet(p,'merge'),lang=curLang(),pre=isPreReader(p),T=L4;
 const small=pre||(p.age!=null&&p.age<=6);
 const cfg={mode:st.mode||'fruit',play:st.play||(small?'calm':'normal')};
 st.book=st.book||{fruit:[],sunnah:[]};st.shared=st.shared||0;
 const RAD=[13,17,22,27,33,39,46,54,62,72,84],SRAD=[18,26,36,50,66];
 const LETS={en:'ABCDEFGHIJK',uz:'ABDEFGHIJKL',ru:'АБВГДЕЖЗИЙК',ar:'ابتثجحخدذرز'};
 const NCOL=['#E9C46A','#E8A85A','#E07A5F','#C8605A','#9C6BA8','#6D7FC0','#4E9BB0','#4FA383','#7DAE58','#B59A45','#8C6A3F'];
 function tiers(mode){if(mode==='sunnah')return MG_SUN.map((t,i)=>({e:t[0],col:t[1],name:t[2],fact:t[3],r:SRAD[i]}));
  if(mode==='number')return RAD.map((r,i)=>({lab:String(2**i),col:NCOL[i],r,name:{en:String(2**i)}}));
  if(mode==='letter'){const L=(LETS[lang]||LETS.en).split('');return RAD.map((r,i)=>({lab:L[i],col:NCOL[i],r,name:{en:L[i]}}))}
  return MG_FRUIT.map((t,i)=>({e:t[0],col:t[1],name:t[2],fact:t[3],r:RAD[i]}))}
 const fname=t=>T(t.name);
 let F=null,TI=tiers('fruit'),parts=[],pops=[],px=W/2,aiming=false,shake=0;
 // ---------- menu + book ----------
 function menu(){F=null;const dn=smDayN()%3,done=st.daily===smDay();
  const MD=Object.keys(MG_T.modes).map(k=>({id:k,t:MG_T.modes[k],d:MG_T.mdesc[k]}));
  const m=A.menu(`<div class="smmenu${pre?' smbig':''}"><h3>${T(MG_T.pickH)}</h3>${actModes({modes:MD,cur:cfg.mode,big:pre})}
  <h3>${T(MG_T.playH)}</h3><div class="smchips" data-g="play">${Object.keys(MG_T.plays).map(k=>`<button data-v="${k}" class="${cfg.play===k?'on':''}">${T(MG_T.plays[k])}</button>`).join('')}</div><p class="small muted" id="pd" style="margin:0"></p>
  <button class="btn pri" data-go style="min-height:56px">${smT('start')}</button><p class="small muted" style="margin:0">${T(MG_T.hint)}</p>
  <details class="smmore"><summary>${T(MG_T.moreH)}</summary><div class="smcard" style="margin:8px 0"><div><b>${smT('daily')}</b><br><span class="small">${T(MG_T.dly[dn])}</span>${done?`<br><span class="small muted">${smT('dailyDone')}</span>`:''}</div><button class="btn" data-daily>${smT('play')}</button></div>
  <button class="btn" data-book>${T(MG_T.book)}</button></details></div>`);
  const desc=()=>{$('#pd',m).textContent=T(MG_T.pdesc[cfg.play]);$('[data-go]',m).textContent=smT('start')+(cfg.play!=='relax'?` · ${smT('level')} ${ctx.lvl}`:'')};
  smChips(m,cfg,desc);actModesBind(m,{modes:MD,onPick:id=>{cfg.mode=id;desc()}});desc();$('[data-go]',m).onclick=()=>start(false);$('[data-daily]',m).onclick=()=>start(true);$('[data-book]',m).onclick=book}
 function icon(t){if(t.e&&t.e.startsWith('img:')){const n=t.e.slice(4);return`<img src="art/${n}.webp" alt="">`}return`<div class="big">${pic(t.e)}</div>`}
 function book(){const sec=(mode,arr)=>`<h3>${T(MG_T.modes[mode])}</h3><div class="smbook">${tiers(mode).map((t,i)=>arr.includes(i)?`<div>${icon(t)}<p><b>${esc(fname(t))}</b></p><p class="muted">${['en','uz','ru','ar'].filter(l=>l!==lang).map(l=>`<span ${l==='ar'?'dir="rtl" lang="ar"':''}>${esc(t.name[l])}</span>`).join(' · ')}</p><p>${esc(T(t.fact))}</p></div>`:`<div class="lock"><div class="big">?</div><p class="small">${T(MG_T.bookH)}</p></div>`).join('')}</div>`;
  const m=A.menu(`<div class="smmenu"><button class="btn" data-b>← ${smT('back')}</button><h3>${T(MG_T.book)}</h3><p class="small muted" style="margin:0">${smFill(T(MG_T.sharedN),{n:st.shared})}</p>${sec('fruit',st.book.fruit)}${sec('sunnah',st.book.sunnah)}</div>`);$('[data-b]',m).onclick=menu}
 A.onMenu=menu;
 // ---------- round ----------
 function start(daily){const mode=daily?'fruit':cfg.mode,play=daily?'normal':cfg.play;if(!daily){st.mode=cfg.mode;st.play=cfg.play;save()}
  TI=tiers(mode);const n=TI.length,lv=tier(ctx,30)+1;
  let target=mode==='sunnah'?Math.min(4,(play==='calm'?1:2)+Math.floor((lv-1)/10)):play==='calm'?Math.min(6,2+Math.floor((lv-1)/6)):Math.min(n-1,3+Math.floor((lv-1)/4)+(play==='expert'?1:0));
  let limit=0,chainNeed=0,narrow=0;
  if(play==='normal'||play==='expert'){if(lv>=10&&lv%10===0)limit=14+target*6;if(lv>=15&&lv%10===5)chainNeed=3;if(lv>=25)narrow=.15}
  if(play==='expert')narrow=Math.max(narrow,.12);
  const dl=daily?smDayN()%3:-1;if(dl===0){target=5;limit=30}if(dl===1){target=n;chainNeed=3}if(dl===2)target=n;
  const inset=play==='calm'?10:22,bw=(W-2*inset)*(1-narrow);
  F={mode,play,daily,dl,b:[],L0:(W-bw)/2,R0:(W+bw)/2,FL:H-46,LINE:play==='relax'?150:120,cur:0,next:0,cool:0,queued:false,score:0,danger:0,warned:false,warnT:0,over:false,drops:0,limit,target,chainNeed,chain:0,chainT:0,maxChain:0,made:-1,t:0,timer:play==='expert'?150:0,played:false,lastSay:0,halfBad:false};
  F.cur=rnd(0,maxDrop());F.next=rnd(0,maxDrop());px=W/2;aiming=false;parts=[];pops=[];
  A.show();A.setScore(0);$('#extra0',ctx.el).innerHTML='';$('#extra',ctx.el).innerHTML='';hud()}
 const maxDrop=()=>F.mode==='sunnah'?1:F.play==='calm'?1:F.play==='relax'?2:Math.min(4,1+Math.floor(F.score/150));
 function hud(){if(!F)return;const tg=TI[Math.min(F.target,TI.length-1)];
  const goalTxt=F.dl===1?`${T(MG_T.chain)} ×3`:F.dl===2?`300 · ½`:F.target>=TI.length?'':smFill(T(MG_T.make),{x:esc(fname(tg))})+(F.chainNeed?' '+T(MG_T.chainN):'');
  A.goal(F.play==='relax'?'':`${goalTxt}${F.limit?' · '+smFill(T(MG_T.drops),{n:Math.max(0,F.limit-F.drops)}):''}${F.timer?' · '+Math.ceil(F.timer)+'s':''}`);
  A.prompt(F.daily?`${smT('daily')}: ${T(MG_T.dly[F.dl])}`:'');
  $('#sc',ctx.el).parentNode.style.visibility=F.play==='relax'?'hidden':''}
 // ---------- input (pointer capture, no lost taps) ----------
 const clampX=(x,r)=>Math.max(F.L0+r,Math.min(F.R0-r,x));
 A.cv.onpointerdown=e=>{if(!F||!A.running||A.paused||F.over)return;try{A.cv.setPointerCapture(e.pointerId)}catch(_){}aiming=true;px=A.pos(e).x};
 A.cv.onpointermove=e=>{if(aiming||e.pointerType==='mouse')px=A.pos(e).x};
 A.cv.onpointerup=e=>{if(!aiming)return;aiming=false;if(!F||F.over||!A.running)return;px=A.pos(e).x;if(F.cool>0)F.queued=true;else dropF()};
 A.cv.onpointercancel=A.cv.onlostpointercapture=()=>{aiming=false};
 const keyH=e=>{if(!A.cv.isConnected){removeEventListener('keydown',keyH);return}if(!F||!A.running||F.over)return;
  if(e.key==='Escape'||e.key==='p'){e.preventDefault();A.pause(!A.paused);return}if(A.paused)return;
  if(e.key==='ArrowLeft'){e.preventDefault();px-=18}else if(e.key==='ArrowRight'){e.preventDefault();px+=18}else if(e.key===' '||e.key==='ArrowDown'){e.preventDefault();if(F.cool>0)F.queued=true;else dropF()}};
 addEventListener('keydown',keyH);
 function dropF(){F.queued=false;if(F.limit&&F.drops>=F.limit)return;const t=F.cur,r=TI[t].r,x=clampX(px,r);
  F.b.push({x,y:62,px:x,py:60,r,R:r,t,age:0,gr:1,sq:0});F.drops++;F.cur=F.next;F.next=rnd(0,maxDrop());F.cool=.45;A.snd('tap');hud()}
 // ---------- physics: merges are collected, then resolved after each substep ----------
 function phys(dt){const sub=4,h=dt/sub,GR=1500;
  for(let s=0;s<sub;s++){const b=F.b,pairs=[];
   for(const o of b){const vx=(o.x-o.px)*.995,vy=(o.y-o.py)*.995;o.px=o.x;o.py=o.y;o.x+=vx;o.y+=vy+GR*h*h}
   for(let it=0;it<3;it++){
    for(let i=0;i<b.length;i++){const o=b[i];if(o.m)continue;for(let j=i+1;j<b.length;j++){const q=b[j];if(q.m)continue;const dx=q.x-o.x,dy=q.y-o.y,rr=o.r+q.r,d2=dx*dx+dy*dy;
      if(d2<rr*rr&&d2>.0001){if(o.t===q.t&&o.gr>=1&&q.gr>=1){o.m=q.m=true;pairs.push([o,q]);break}
       const d=Math.sqrt(d2),ov=(rr-d)/d*.5,mo=o.r*o.r,mq=q.r*q.r,ms=mo+mq;o.x-=dx*ov*(mq/ms)*2;o.y-=dy*ov*(mq/ms)*2;q.x+=dx*ov*(mo/ms)*2;q.y+=dy*ov*(mo/ms)*2}}}
    for(const o of b){if(o.x-o.r<F.L0)o.x=F.L0+o.r;if(o.x+o.r>F.R0)o.x=F.R0-o.r;if(o.y+o.r>F.FL){if(o.y-o.py>2.5&&!o.sq)o.sq=1;o.y=F.FL-o.r;o.px=o.x-(o.x-o.px)*.8}}}
   if(pairs.length){F.b=b.filter(o=>!o.m);pairs.forEach(([o,q])=>merge(o,q))}}}
 function merge(o,q){const t=o.t+1,x=(o.x+q.x)/2,y=(o.y+q.y)/2,top=t>=TI.length,pts=(t+1)*(t+2)/2,now=performance.now();
  if(!top)F.b.push({x,y,px:x,py:y,r:o.r,r0:o.r,R:TI[t].r,t,age:1,gr:0,pop:1,sq:0});
  F.chain=F.chainT>0?F.chain+1:1;F.chainT=.7;F.maxChain=Math.max(F.maxChain,F.chain);
  if(F.play!=='relax'){F.score+=pts+(top?100:0);A.setScore(F.score)}
  burst(parts,x,y,TI[Math.min(t,TI.length-1)].col,18,180);pops.push({x,y,t:.9,s:top?T(MG_T.shared):F.play==='relax'?'':'+'+pts});
  if(F.chain>=2)pops.push({x,y:y-26,t:.9,s:`${T(MG_T.chain)} ×${F.chain}`});
  A.snd(top?'win':'pop');A.vib();if(t>=6)shake=.12;
  if(top){st.shared++;save()}
  if(!top){F.made=Math.max(F.made,t);const bk=st.book[F.mode];if(bk&&!bk.includes(t)){bk.push(t);save()}
   if(now-F.lastSay>1000){F.lastSay=now;A.say(F.mode==='number'||F.mode==='letter'?TI[t].lab:fname(TI[t]))}}
  else F.made=Math.max(F.made,TI.length);
  if(F.play==='relax'&&!F.played){F.played=true;ctx.play('planning')}
  check()}
 function check(){if(F.over||F.daily&&F.halfBad)return;
  if(F.play==='relax')return;
  if(F.dl===2){if(F.score>=300)finish(true);return}
  const madeOk=F.dl===1||F.made>=F.target,chainOk=!F.chainNeed||F.maxChain>=F.chainNeed;
  if(madeOk&&chainOk)finish(true)}
 function popTop(){let hi=null;for(const o of F.b)if(o.age>1.2&&(!hi||o.y-o.r<hi.y-hi.r))hi=o;if(hi){F.b=F.b.filter(o=>o!==hi);burst(parts,hi.x,hi.y,TI[hi.t].col,12,140);A.snd('pop')}}
 function update(dt){if(!F||F.over)return;F.t+=dt;F.cool-=dt;F.chainT-=dt;if(F.cool<=0&&F.queued)dropF();
  phys(dt);F.b.forEach(o=>{o.age+=dt;if(o.pop)o.pop=Math.max(0,o.pop-dt*4);if(o.sq)o.sq=Math.max(0,o.sq-dt*6);if(o.gr<1){o.gr=Math.min(1,o.gr+dt/.15);const e=1-(1-o.gr)*(1-o.gr);o.r=o.r0+(o.R-o.r0)*e}});
  if(F.timer){const was=Math.ceil(F.timer);F.timer-=dt;if(Math.ceil(F.timer)!==was)hud();if(F.timer<=0){F.timer=0;finish(false,T(MG_T.timeUp));return}}
  if(F.dl===2&&F.b.some(o=>o.age>1.2&&o.y-o.r<H/2)){F.halfBad=true;finish(false,T(MG_T.half));return}
  if(F.limit&&F.drops>=F.limit&&F.cool<-2.5&&!F.over){finish(false,T(MG_T.noDrops));return}
  const high=F.b.some(o=>o.age>1.2&&o.y-o.r<F.LINE);F.danger=high?F.danger+dt:Math.max(0,F.danger-dt*2);
  if(F.play==='calm'){if(F.danger>1.2){F.danger=0;popTop()}return}
  if(F.play==='relax'){if(F.danger>1){F.danger=0;F.b.forEach(o=>burst(parts,o.x,o.y,TI[o.t].col,4,160));F.b=[];A.snd('whoosh');pops.push({x:W/2,y:H/2,t:1.2,s:T(MG_T.harvest)})}return}
  if(F.danger>.8&&!F.warnT){F.warnT=1;F.warned=true;A.snd('tap');A.vib(30)}if(F.danger<=0)F.warnT=0;
  if(F.danger>(F.play==='expert'?2.6:3.2)){finish(false,T(MG_T.full))}}
 function finish(ok,msg){if(F.over)return;F.over=true;const nb=A.setBest(F.score),skill=F.mode==='number'?'doubling':F.mode==='letter'?'alphabet':'planning';
  const replay=`<div class="smrow"><button class="btn pri" data-a>${smT('again')}</button><button class="btn" data-m>${smT('menu')}</button></div>`,daily=F.daily;
  const bind=ov=>{$('[data-a]',ov).onclick=e=>{e.stopPropagation();start(daily)};$('[data-m]',ov).onclick=e=>{e.stopPropagation();menu()}};
  const played=()=>{if(!F.played){F.played=true;ctx.play(skill)}};
  if(ok){if(daily){if(st.daily===smDay()){played();A.snd('win');bind(A.box(`<p class="wt">${smT('dailyAgain')}</p>${replay}`));return}st.daily=smDay();save()}
   const tg=TI[Math.min(F.target,TI.length-1)];A.running=false;
   ctx.win(`${daily?smT('daily'):smFill(T(MG_T.win),{x:fname(tg)})}${nb?' · '+smT('newBest'):''}`,!F.warned,()=>start(daily),skill);return}
  if(pre){played();A.snd('good');bind(A.box(`<p class="wt">${smT('soft')}</p><p style="margin:0;font-weight:800">${smT('score')}: ${F.score}</p>${replay}`));return}
  A.running=false;ctx.lose(msg,()=>start(daily))}
 // ---------- drawing ----------
 function fruit(x,y,t,sc=1,sq=0){const T0=TI[t];if(!T0)return;const r=T0.r*sc;
  g.save();g.translate(x,y);if(sq)g.scale(1+sq*.12,1-sq*.12);
  g.fillStyle=T0.col;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.arc(-r*.3,-r*.35,r*.35,0,7);g.fill();
  if(T0.lab){g.fillStyle='#fff';g.strokeStyle='rgba(27,32,28,.55)';g.lineWidth=3;g.textAlign='center';g.textBaseline='middle';g.font=`900 ${Math.round(r*(T0.lab.length>2?.62:.9))}px Nunito Sans, sans-serif`;g.strokeText(T0.lab,0,2);g.fillText(T0.lab,0,2)}
  else{const im=T0.e.startsWith('img:')?smImg('art/'+T0.e.slice(4)+'.webp'):smStk(T0.e);
   if(im)g.drawImage(im,-r*.85,-r*.85,r*1.7,r*1.7);
   else if(!T0.e.startsWith('img:')){g.font=`${Math.round(r*1.25)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(T0.e,0,r*.06)}
   else{g.fillStyle='#7A4A22';g.beginPath();g.ellipse(0,0,r*.35,r*.6,.4,0,7);g.fill()}}
  g.textBaseline='alphabetic';g.restore()}
 function draw(dt){g.clearRect(0,0,W,H);if(!F)return;g.save();if(shake>0){shake-=dt;g.translate((Math.random()-.5)*6,(Math.random()-.5)*6)}
  g.fillStyle='#F4EDDD';g.fillRect(0,0,W,H);const{L0,R0,FL,LINE}=F;
  g.fillStyle='#EADCC0';g.fillRect(L0,LINE-30,R0-L0,FL-LINE+30);g.fillStyle='#B98E58';g.fillRect(L0-10,LINE-30,10,FL-LINE+40);g.fillRect(R0,LINE-30,10,FL-LINE+40);g.fillRect(L0-10,FL,R0-L0+20,12);
  if(F.play!=='relax'){const warn=F.danger>.8&&F.play!=='calm';if(warn){g.fillStyle=`rgba(176,65,62,${.08+.06*Math.sin(performance.now()/120)})`;g.fillRect(L0,LINE-30,R0-L0,30+40)}
   g.strokeStyle=F.danger>0?`rgba(176,65,62,${.45+Math.sin(performance.now()/90)*.3})`:'rgba(176,65,62,.35)';g.setLineDash([8,8]);g.lineWidth=F.danger>0?3:2;g.beginPath();g.moveTo(L0,LINE);g.lineTo(R0,LINE);g.stroke();g.setLineDash([]);
   if(F.dl===2){g.strokeStyle='rgba(61,111,176,.35)';g.setLineDash([4,6]);g.beginPath();g.moveTo(L0,H/2);g.lineTo(R0,H/2);g.stroke();g.setLineDash([])}}
  if(!F.over&&!(F.limit&&F.drops>=F.limit)){const r=TI[F.cur].r,x=clampX(px,r);g.strokeStyle='rgba(49,59,51,.18)';g.lineWidth=2;g.beginPath();g.moveTo(x,62);g.lineTo(x,FL);g.stroke();
   if(F.cool<=0)fruit(x,62,F.cur);else{g.globalAlpha=.35;fruit(x,62,F.cur);g.globalAlpha=1;g.strokeStyle='#9C7B45';g.lineWidth=3;g.beginPath();g.arc(x,62,r+5,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-F.cool/.45));g.stroke()}}
  F.b.forEach(o=>fruit(o.x,o.y,o.t,o.gr<1?o.r/TI[o.t].r:1+(o.pop||0)*.2,o.sq));
  // next box
  g.fillStyle='rgba(27,32,28,.7)';g.beginPath();g.roundRect?g.roundRect(W-92,8,84,44,14):g.rect(W-92,8,84,44);g.fill();g.fillStyle='#fff';g.font='800 12px Nunito Sans, sans-serif';g.textAlign='left';g.fillText(T(MG_T.next),W-86,35);
  {const T0=TI[F.next];fruit(W-26,30,F.next,Math.min(1,16/T0.r))}
  // fruit ladder strip (tier order, target ringed)
  const n=TI.length,sp=Math.min(32,(W-24)/n),x0=W/2-sp*(n-1)/2,yL=H-16;
  for(let i=0;i<n;i++){const x=x0+i*sp;fruit(x,yL,i,Math.min(1,(sp*.42)/TI[i].r));if(i===F.target&&F.play!=='relax'){g.strokeStyle='#9C7B45';g.lineWidth=2;g.beginPath();g.arc(x,yL,sp*.48,0,7);g.stroke()}if(i<=F.made){g.fillStyle='#4F8A4B';g.beginPath();g.arc(x+sp*.32,yL-sp*.32,3,0,7);g.fill()}}
  drawParts(g,parts,dt,260);
  for(let i=pops.length-1;i>=0;i--){const q=pops[i];q.t-=dt;if(q.t<=0){pops.splice(i,1);continue}if(!q.s)continue;g.globalAlpha=Math.min(1,q.t*2);g.font='900 22px Nunito Sans, sans-serif';g.textAlign='center';const yy=q.y-(.9-q.t)*40,xx=Math.max(90,Math.min(W-90,q.x));g.lineWidth=4;g.strokeStyle='rgba(255,255,255,.9)';g.strokeText(q.s,xx,yy);g.fillStyle='#313B33';g.fillText(q.s,xx,yy);g.globalAlpha=1}
  if(F.danger>.8&&F.play!=='calm'&&F.play!=='relax'&&!F.over){g.font='900 20px Nunito Sans, sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#fff';g.strokeText(T(MG_T.warn),W/2,LINE+28);g.fillStyle='#B0413E';g.fillText(T(MG_T.warn),W/2,LINE+28)}
  g.restore()}
 A.loop(update,draw);menu();
}});
