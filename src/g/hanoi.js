G('hanoi',{title:'Tower of Hanoi',subj:'Logic',desc:'Move the whole tower to the marked peg — never put a big disc on a small one.',run(ctx){
 css('hcss',`.hnm{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 10px}.hnm .chip{min-height:40px;font-size:14px;max-width:none}.hnmd{text-align:center;font-size:14px;color:var(--mut);margin:-4px auto 10px;max-width:520px}.hnlook{text-align:center;margin-top:10px}.hnlook summary{cursor:pointer;font-weight:800;color:var(--mut);min-height:40px;display:inline-flex;align-items:center}.hnm .chip.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .hnp{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;text-align:center}.hnp .prompt{margin:6px 0}
 .pegs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;max-width:640px;margin:8px auto 0}.pegs.k4{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
 .peg{position:relative;height:clamp(200px,40vh,360px);border-radius:16px;border:2px solid var(--line);background:var(--card);display:flex;flex-direction:column-reverse;align-items:center;padding:14px 4px;gap:3px;touch-action:none;user-select:none;-webkit-user-select:none}
 .pegs.pic .peg{height:clamp(240px,42vh,380px)}
 .peg::before{content:"";position:absolute;bottom:10px;top:20px;width:10px;border-radius:5px;background:linear-gradient(90deg,#8A6440,#B98E58,#8A6440);z-index:0}.peg::after{content:"";position:absolute;bottom:4px;left:8%;right:8%;height:10px;border-radius:5px;background:linear-gradient(#B98E58,#8A6440)}
 .peg.tg{border-color:var(--brass);border-style:dashed}.peg.tg::after{background:linear-gradient(#E2C27A,#B08A3E)}.peg .flag{position:absolute;top:4px;right:8px;font-size:15px;color:var(--brass);font-weight:900}
 .peg.sel{border-color:var(--brass);box-shadow:0 0 0 3px color-mix(in srgb,var(--brass) 30%,transparent)}.peg.hA{box-shadow:0 0 0 4px #5B8A57}.peg.hB{box-shadow:0 0 0 4px #3F6E8C;border-color:#3F6E8C}
 .disc{position:relative;z-index:1;border-radius:12px;background-image:linear-gradient(rgb(255 255 255/.35),rgb(0 0 0/.12));box-shadow:0 3px 0 rgb(0 0 0/.18);transition:transform .15s;pointer-events:none;display:grid;place-items:center;flex:none}
 .disc b{font-size:11px;font-weight:800;color:rgb(255 255 255/.75);line-height:1}.peg.sel .disc:last-child{transform:translateY(-14px)}.disc.drag{transition:none;z-index:9}
 .sk-books .disc{border-radius:3px;background-image:linear-gradient(90deg,rgb(0 0 0/.18) 0 6%,transparent 6% 94%,rgb(0 0 0/.18) 94%),linear-gradient(rgb(255 255 255/.25),rgb(0 0 0/.1))}
 .sk-bread .disc{border-radius:50%/60%;background-image:radial-gradient(ellipse at 50% 30%,rgb(255 245 220/.55),transparent 60%),linear-gradient(rgb(255 255 255/.15),rgb(0 0 0/.15))}
 .sk-stone .disc{border-radius:7px;background-image:radial-gradient(circle at 20% 30%,rgb(255 255 255/.25) 0 8%,transparent 9%),radial-gradient(circle at 70% 70%,rgb(0 0 0/.12) 0 10%,transparent 11%),linear-gradient(rgb(255 255 255/.2),rgb(0 0 0/.15))}
 .pegs.pic .disc{border-radius:14px}.pegs.pic .disc b{font-size:16px}
 .hntab{border-collapse:collapse;margin:10px auto;font-weight:700}.hntab td,.hntab th{border:1px solid var(--line);padding:6px 12px;text-align:center}.hntab .q{color:var(--brass);font-size:20px}
 .hnfact{max-width:560px;margin:10px auto;padding:12px 14px;border-radius:14px;background:var(--soft);line-height:1.5}`);
 const TX={
  m_pic:{en:'Picture Stack',uz:'Rasmli minora',ru:'Пирамидка',ar:'البرج المصوّر'},m_classic:{en:'Classic',uz:'Klassik',ru:'Классика',ar:'الكلاسيكي'},m_budget:{en:'Move Budget',uz:'Yurish limiti',ru:'Лимит ходов',ar:'عدد محدود'},
  m_any:{en:'Start Anywhere',uz:'Aralash boshlanish',ru:'Вразброс',ar:'بداية مبعثرة'},m_disc:{en:'Find the Rule',uz:'Qoidani top',ru:'Найди правило',ar:'اكتشف القاعدة'},m_four:{en:'Four Pegs',uz:'Toʻrt qoziq',ru:'Четыре стержня',ar:'أربعة أعمدة'},m_daily:{en:'Daily puzzle',uz:'Kunlik jumboq',ru:'Задача дня',ar:'لغز اليوم'},
  s_disc:{en:'Discs',uz:'Disklar',ru:'Диски',ar:'أقراص'},s_books:{en:'Library',uz:'Kutubxona',ru:'Библиотека',ar:'المكتبة'},s_bread:{en:'Bakery',uz:'Novvoyxona',ru:'Пекарня',ar:'المخبز'},s_stone:{en:'Stone Tower',uz:'Tosh minora',ru:'Каменная башня',ar:'برج الحجارة'},
  p_pic:{en:'Move the stack to the marked spot. Big ones go at the bottom!',uz:'Minorani belgilangan joyga oʻtkaz. Kattalari pastda turadi!',ru:'Перенеси башенку на отмеченное место. Большие — внизу!',ar:'انقل البرج إلى المكان المُعلَّم. الكبير في الأسفل!'},
  p_classic:{en:'Move all {n} discs to the marked peg.',uz:'Barcha {n} ta diskni belgilangan qoziqqa oʻtkaz.',ru:'Перенеси все диски ({n}) на отмеченный стержень.',ar:'انقل كل الأقراص ({n}) إلى العمود المُعلَّم.'},
  p_budget:{en:'Move all {n} discs to the marked peg in {b} moves or fewer.',uz:'{n} ta diskni belgilangan qoziqqa {b} yoki undan kam yurishda oʻtkaz.',ru:'Перенеси {n} дисков на отмеченный стержень не больше чем за {b} ходов.',ar:'انقل {n} أقراص إلى العمود المُعلَّم في {b} نقلة أو أقل.'},
  p_any:{en:'The discs are mixed up! Build the whole tower on the marked peg.',uz:'Disklar aralashib ketdi! Butun minorani belgilangan qoziqda qur.',ru:'Диски перемешаны! Собери всю башню на отмеченном стержне.',ar:'الأقراص مبعثرة! ابنِ البرج كله على العمود المُعلَّم.'},
  p_four:{en:'Four pegs! Move all {n} discs to the marked peg.',uz:'Toʻrtta qoziq! {n} ta diskni belgilangan qoziqqa oʻtkaz.',ru:'Четыре стержня! Перенеси {n} дисков на отмеченный стержень.',ar:'أربعة أعمدة! انقل {n} أقراص إلى العمود المُعلَّم.'},
  p_daily:{en:'Today’s puzzle: build the whole tower on the marked peg.',uz:'Bugungi jumboq: butun minorani belgilangan qoziqda qur.',ru:'Задача дня: собери всю башню на отмеченном стержне.',ar:'لغز اليوم: ابنِ البرج كله على العمود المُعلَّم.'},
  p_disc:{en:'Step {s} of 4: move {n} disc(s) to the marked peg in the fewest moves.',uz:'{s}/4-qadam: {n} ta diskni eng kam yurishda belgilangan qoziqqa oʻtkaz.',ru:'Шаг {s} из 4: перенеси диски ({n}) на отмеченный стержень за наименьшее число ходов.',ar:'الخطوة {s} من 4: انقل {n} قرص إلى العمود المُعلَّم بأقل عدد من النقلات.'},
  bad:{en:'A bigger disc can’t go on a smaller one.',uz:'Katta disk kichigining ustiga qoʻyilmaydi.',ru:'Большой диск нельзя класть на маленький.',ar:'لا يوضع القرص الكبير فوق الصغير.'},
  badPic:{en:'Big ones go at the bottom!',uz:'Kattalari pastda turadi!',ru:'Большие — внизу!',ar:'الكبير في الأسفل!'},
  moves:{en:'Moves',uz:'Yurishlar',ru:'Ходы',ar:'النقلات'},fewest:{en:'Fewest possible',uz:'Eng kami',ru:'Минимум',ar:'أقل عدد'},left:{en:'Moves left',uz:'Qolgan yurish',ru:'Осталось ходов',ar:'النقلات المتبقية'},
  undo:{en:'Undo',uz:'Orqaga',ru:'Отменить',ar:'تراجع'},hint:{en:'Hint',uz:'Yordam',ru:'Подсказка',ar:'تلميح'},restart:{en:'Restart',uz:'Qaytadan',ru:'Заново',ar:'من جديد'},watch:{en:'Watch how',uz:'Koʻrib ol',ru:'Покажи как',ar:'شاهد الطريقة'},listen:{en:'Listen',uz:'Tingla',ru:'Слушать',ar:'استمع'},
  demo:{en:'Watch: move the small tower aside, move the big disc, then put the small tower back on top.',uz:'Qara: kichik minorani chetga ol, katta diskni oʻtkaz, soʻng kichik minorani uning ustiga qaytar.',ru:'Смотри: убери маленькую башню в сторону, перенеси большой диск, потом верни маленькую башню наверх.',ar:'شاهد: انقل البرج الصغير جانبًا، ثم انقل القرص الكبير، ثم أعد البرج الصغير فوقه.'},
  hintUsed:{en:'Hint: move the glowing peg’s top disc to the blue peg. (No first-try star this round.)',uz:'Yordam: yongan qoziqning ustki diskini koʻk qoziqqa oʻtkaz. (Bu safar “birinchi urinish” yoʻq.)',ru:'Подсказка: перенеси верхний диск с подсвеченного стержня на синий. (В этом раунде без «с первой попытки».)',ar:'تلميح: انقل القرص العلوي من العمود المضيء إلى العمود الأزرق. (بلا نجمة المحاولة الأولى هذه المرة.)'},
  w3:{en:'Perfect — fewest moves!',uz:'Aʼlo — eng kam yurish!',ru:'Идеально — минимум ходов!',ar:'ممتاز — أقل عدد من النقلات!'},
  w2:{en:'Tower moved in {m} moves — very close to the fewest ({o})!',uz:'Minora {m} yurishda oʻtdi — eng kamiga ({o}) juda yaqin!',ru:'Башня перенесена за {m} ходов — почти минимум ({o})!',ar:'نُقل البرج في {m} نقلة — قريب جدًا من الأقل ({o})!'},
  w1:{en:'Tower moved in {m} moves! Fewest possible: {o}.',uz:'Minora {m} yurishda oʻtdi! Eng kami: {o}.',ru:'Башня перенесена за {m} ходов! Минимум: {o}.',ar:'نُقل البرج في {m} نقلة! الأقل: {o}.'},
  wPic:{en:'You moved the whole stack!',uz:'Butun minorani oʻtkazding!',ru:'Ты перенёс всю башенку!',ar:'نقلتَ البرج كله!'},
  over:{en:'Out of moves — let’s try that tower again. You can do it!',uz:'Yurishlar tugadi — bu minorani yana bir bor urinib koʻramiz. Uddalaysan!',ru:'Ходы закончились — попробуем эту башню ещё раз. У тебя получится!',ar:'انتهت النقلات — لنحاول هذا البرج مرة أخرى. تستطيع!'},
  dailyDone:{en:'Solved again! Today’s daily star is already yours — a new puzzle comes tomorrow.',uz:'Yana yechding! Bugungi yulduz allaqachon sizniki — ertaga yangi jumboq.',ru:'Снова решено! Звезда дня уже твоя — новая задача будет завтра.',ar:'حُلّ مرة أخرى! نجمة اليوم لك — لغز جديد غدًا.'},
  step:{en:'Solved in {m} moves (fewest: {o}). Next step!',uz:'{m} yurishda yechildi (eng kami: {o}). Keyingi qadam!',ru:'Решено за {m} ходов (минимум: {o}). Следующий шаг!',ar:'حُلّت في {m} نقلة (الأقل: {o}). الخطوة التالية!'},
  next:{en:'Next',uz:'Keyingi',ru:'Дальше',ar:'التالي'},submit:{en:'Submit',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'},
  discs:{en:'Discs',uz:'Disklar',ru:'Диски',ar:'الأقراص'},fewMoves:{en:'Fewest moves',uz:'Eng kam yurish',ru:'Минимум ходов',ar:'أقل النقلات'},
  dq:{en:'Look at the table. What is the fewest number of moves for {n} discs?',uz:'Jadvalga qara. {n} ta disk uchun eng kam yurish nechta?',ru:'Посмотри на таблицу. Какое наименьшее число ходов для {n} дисков?',ar:'انظر إلى الجدول. ما أقل عدد من النقلات لـ{n} أقراص؟'},
  dhint:{en:'Look: each number is double the one before, plus 1.',uz:'Qara: har bir son oldingisining ikki baravari plyus 1.',ru:'Смотри: каждое число — это удвоенное предыдущее плюс 1.',ar:'انظر: كل عدد هو ضعف الذي قبله زائد 1.'},
  dwin:{en:'You found the rule: double + 1 → 2ⁿ − 1!',uz:'Qoidani topding: ikki baravar + 1 → 2ⁿ − 1!',ru:'Ты нашёл правило: удвой и прибавь 1 → 2ⁿ − 1!',ar:'وجدتَ القاعدة: الضعف + 1 ← 2ⁿ − 1!'},
  dexp:{en:'Why? To move a tower, move the smaller tower aside, move the biggest disc once, then move the smaller tower back on top. So each new disc doubles the work and adds 1: 1, 3, 7, 15, 31, 63… = 2ⁿ − 1.',uz:'Nega? Minorani oʻtkazish uchun kichikroq minorani chetga olasan, eng katta diskni bir marta oʻtkazasan, keyin kichik minorani uning ustiga qaytarasan. Shuning uchun har yangi disk ishni ikki baravar qilib, 1 qoʻshadi: 1, 3, 7, 15, 31, 63… = 2ⁿ − 1.',ru:'Почему? Чтобы перенести башню, убираешь меньшую башню в сторону, один раз переносишь самый большой диск и возвращаешь меньшую башню наверх. Поэтому каждый новый диск удваивает работу и добавляет 1: 1, 3, 7, 15, 31, 63… = 2ⁿ − 1.',ar:'لماذا؟ لنقل برج، تنقل البرج الأصغر جانبًا، ثم تنقل القرص الأكبر مرة واحدة، ثم تعيد البرج الأصغر فوقه. لذلك كل قرص جديد يضاعف العمل ويزيد 1: ‎1، 3، 7، 15، 31، 63… = 2ⁿ − 1.'},
  dfact:{en:'A step-by-step plan like this is called an algorithm. The word comes from the name of the Muslim scholar al-Khwarizmi, who worked in Baghdad about 1,200 years ago.',uz:'Bunday qadam-baqadam reja algoritm deyiladi. Bu soʻz musulmon olim al-Xorazmiy nomidan kelib chiqqan — u taxminan 1200 yil oldin Bagʻdodda ishlagan.',ru:'Такой пошаговый план называется алгоритмом. Это слово произошло от имени мусульманского учёного аль-Хорезми, который работал в Багдаде около 1200 лет назад.',ar:'تُسمّى هذه الخطة خطوةً بخطوة «خوارزمية»، وهي كلمة مأخوذة من اسم العالم المسلم الخوارزمي الذي عمل في بغداد قبل نحو 1200 عام.'},
  peg:{en:'Peg',uz:'Qoziq',ru:'Стержень',ar:'العمود'},empty:{en:'empty',uz:'boʻsh',ru:'пусто',ar:'فارغ'},top:{en:'Top',uz:'Ustki',ru:'Верхний',ar:'العلوي'},goal:{en:'goal',uz:'maqsad',ru:'цель',ar:'الهدف'}};
 const MD={pic:{en:'Move the picture stack to the ★ spot. Big pieces stay at the bottom.',uz:'Rasmli minorani ★ joyga oʻtkaz. Kattalari doim pastda.',ru:'Перенеси башенку на место со ★. Большие всегда внизу.',ar:'انقل البرج إلى مكان ★. القطع الكبيرة تبقى في الأسفل.'},
  classic:{en:'Move the whole tower to the ★ peg, one disc at a time.',uz:'Butun minorani ★ qoziqqa bittadan disk bilan oʻtkaz.',ru:'Перенеси всю башню на стержень со ★, по одному диску.',ar:'انقل البرج كله إلى عمود ★، قرصًا قرصًا.'},
  budget:{en:'Like Classic, but you only have a few spare moves.',uz:'Klassik kabi, lekin ortiqcha yurishlar juda oz.',ru:'Как классика, но лишних ходов совсем мало.',ar:'مثل الكلاسيكي، لكن الحركات الزائدة قليلة.'},
  any:{en:'The discs start mixed up on all pegs. Build the tower on the ★ peg.',uz:'Disklar turli qoziqlarda aralash. Minorani ★ qoziqda qur.',ru:'Диски разбросаны по стержням. Собери башню на стержне со ★.',ar:'الأقراص مبعثرة على الأعمدة. ابنِ البرج على عمود ★.'},
  disc:{en:'Solve with 1, 2, 3… discs and find the rule for the fewest moves.',uz:'1, 2, 3… disk bilan yeching va eng kam yurish qoidasini toping.',ru:'Реши с 1, 2, 3… дисками и найди правило наименьшего числа ходов.',ar:'حلّ بقرص ثم قرصين ثم ثلاثة… واكتشف قاعدة أقل عدد من الحركات.'},
  four:{en:'A fourth peg makes big towers quicker. Find the shortcut.',uz:'Toʻrtinchi qoziq katta minorani tezlashtiradi. Qisqa yoʻlni toping.',ru:'Четвёртый стержень ускоряет большие башни. Найди короткий путь.',ar:'العمود الرابع يجعل البرج الكبير أسرع. اكتشف الطريق الأقصر.'},
  daily:{en:'One mixed-up puzzle a day, the same for the whole family.',uz:'Kuniga bitta aralash jumboq, butun oila uchun bir xil.',ru:'Одна задача в день, одна для всей семьи.',ar:'لغز واحد كل يوم، نفسه لكل العائلة.'}};
 const MORE={en:'More games',uz:'Boshqa oʻyinlar',ru:'Ещё игры',ar:'ألعاب أخرى'},LOOK={en:'Look',uz:'Koʻrinish',ru:'Вид',ar:'الشكل'};
 let moreOpen=false;
 const t=(k,v={})=>L4(TX[k]).replace(/\{(\w+)\}/g,(_,x)=>v[x]);
 const p=ctx.p,lang=curLang(),pre=isPreReader(p),age=p.age!=null?p.age:(p.grade!=null?p.grade+6:8);
 const ar=lang==='ar'?' dir="rtl" lang="ar"':'';
 const MODES=[['pic',0,7],['classic',6,99],['budget',8,99],['any',9,99],['disc',9,99],['four',11,99],['daily',6,99]].filter(m=>age>=m[1]&&age<=m[2]).map(m=>m[0]);
 if(!MODES.length)MODES.push('pic');
 const SKINS={disc:['#B0413E','#C98E4B','#A8874F','#7C8A6E','#5D6B7A','#7A6F8C','#9A5B3F','#4F7A78'],books:['#7A2E2B','#2F5A73','#5B7A3E','#8C6A2F','#5A4A78','#9A4E3A','#3E6B5F','#6B5440'],bread:['#E0B97A','#D9A866','#CF9A55','#C68C48','#BC7F3D','#B27334','#A8682C','#9E5E26'],stone:['#B8AFA2','#A79E90','#988F82','#8A8275','#9C8C78','#8E7F6C','#80725F','#736655']};
 let mode=MODES.includes(p.hnMode)?p.hnMode:(age<=5||pre)?'pic':MODES.includes('classic')?'classic':MODES[0];
 let skin=SKINS[p.hnSkin]?p.hnSkin:'disc';
 let pegs,start,k,n,tg,moves,opt,budget,sel,hist,hinted,restarted,lock=false,drag=null,disc=null,dailyDone=false;
 const speak=s=>{if(!p.muted)say(s,lang)};
 // ---- exact solver: BFS from the goal over all k^n states (moves are reversible) ----
 const BFS={};
 function dists(n,k,tg){const key=n+','+k+','+tg;if(BFS[key])return BFS[key];const N=k**n,D=new Int16Array(N).fill(-1),Q=new Int32Array(N),pw=[...Array(n)].map((_,i)=>k**i);
  let g=0;for(let i=0;i<n;i++)g+=tg*pw[i];D[g]=0;Q[0]=g;let h=0,tl=1;const top=new Int8Array(k);
  while(h<tl){const c=Q[h++];top.fill(0);for(let d=n;d>=1;d--)top[Math.floor(c/pw[d-1])%k]=d;
   for(let a=0;a<k;a++){const d=top[a];if(!d)continue;for(let b=0;b<k;b++){if(b===a||(top[b]&&top[b]<d))continue;const x=c+(b-a)*pw[d-1];if(D[x]<0){D[x]=D[c]+1;Q[tl++]=x}}}}
  return BFS[key]=D}
 const code=()=>{let c=0;pegs.forEach((pg,i)=>pg.forEach(d=>c+=i*k**(d-1)));return c};
 const distNow=()=>dists(n,k,tg)[code()];
 const legal=(a,b)=>{const A=pegs[a],B=pegs[b];return A.length&&(!B.length||B[B.length-1]>A[A.length-1])};
 function bestMove(){const D=dists(n,k,tg),cur=D[code()];for(let a=0;a<k;a++)for(let b=0;b<k;b++)if(a!==b&&legal(a,b)){pegs[b].push(pegs[a].pop());const v=D[code()];pegs[a].push(pegs[b].pop());if(v===cur-1)return[a,b]}return null}
 const tower=(n,at,k)=>{const P=[...Array(k)].map(()=>[]);for(let d=n;d>=1;d--)P[at].push(d);return P};
 const fromPos=(pos,k)=>{const P=[...Array(k)].map(()=>[]);for(let d=pos.length;d>=1;d--)P[pos[d-1]].push(d);return P};
 const rng=s=>()=>{s=s+0x6D2B79F5|0;let x=Math.imul(s^s>>>15,1|s);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296};
 const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h|0};
 function scatter(R){const full=2**n-1;for(let tries=0;tries<200;tries++){const tgt=Math.floor(R()*3),pos=[...Array(n)].map(()=>Math.floor(R()*3));tg=tgt;pegs=fromPos(pos,3);const d=distNow();if(d>=Math.max(3,Math.ceil(full*.45)))return}}
 // ---- rounds ----
 function round(){sel=null;hist=[];hinted=false;restarted=false;moves=0;budget=0;disc=mode==="disc"?(disc&&disc.s<=4&&disc.active?disc:{s:1,rec:[],active:true}):null;
  const L=ctx.L,T=x=>tier(ctx,x);k=3;tg=2;
  if(mode==='pic'){n=ctx.lvl<=3?2:ctx.lvl<=20?3:4;if(age>=6&&ctx.lvl>10)n=Math.max(n,3)}
  else if(mode==='classic')n=Math.min([5,7,8,8][L],[3,3,4,4][L]+T(6));
  else if(mode==='budget')n=Math.min(7,[3,3,4,4][L]+T(4));
  else if(mode==='four'){k=4;tg=3;n=Math.min(8,5+T(4))}
  else if(mode==='disc')n=disc.s;
  if(mode==='any'){n=Math.min(8,[4,4,5,5][L]+T(4));scatter(Math.random)}
  else if(mode==='daily'){const dk=dayKey(p);n=[4,5,6,6][L];scatter(rng(hash('hanoi'+dk)));const r=rec(p);dailyDone=!!(r.hnDaily===dk||r.hnDaily===true)}
  else pegs=tower(n,0,k);
  start=pegs.map(x=>[...x]);opt=distNow();
  if(mode==='budget'){const s=[.6,.4,.25,.1][T(4)];budget=opt+Math.max(1,Math.round(opt*s))}
  draw(true);
  if(!p.hnDemo&&(mode==='pic'||mode==='classic')){p.hnDemo=1;save();setTimeout(()=>demo(),500)}}
 function promptText(){return mode==='pic'?t('p_pic'):mode==='disc'?t('p_disc',{s:disc.s,n}):mode==='budget'?t('p_budget',{n,b:budget}):mode==='four'?t('p_four',{n}):mode==='any'?t('p_any'):mode==='daily'?t('p_daily'):t('p_classic',{n})}
 function pegLabel(pg,i){return `${t('peg')} ${i+1}${i===tg?' ('+t('goal')+')':''}: ${pg.length?pg.join(', ')+'. '+t('top')+': '+pg[pg.length-1]:t('empty')}`}
 function draw(fresh){const pic=mode==='pic',H=pic?Math.min(54,Math.floor(220/n)):Math.max(14,Math.min(28,Math.floor(170/n))),C=SKINS[skin];
  const pr=promptText();
  const MAIN=MODES.filter(m=>['pic','classic','budget','daily'].includes(m)).slice(0,3),EXTRA=MODES.filter(m=>!MAIN.includes(m));if(EXTRA.includes(mode))moreOpen=true;
  const chip=m=>`<button class="chip ${m===mode?'on':''}" data-m="${m}" role="tab" aria-selected="${m===mode}">${esc(t('m_'+m))}</button>`;
  ctx.el.innerHTML=`<div class="hnm" role="tablist">${MODES.length>1?MAIN.map(chip).join('')+(EXTRA.length?`<button class="chip" id="hmore" aria-expanded="${moreOpen}">${esc(L4(MORE))} ${moreOpen?'▴':'▾'}</button>`:''):''}</div>
  ${moreOpen&&EXTRA.length?`<div class="hnm">${EXTRA.map(chip).join('')}</div>`:''}${MODES.length>1?`<p class="hnmd"${ar}>${esc(L4(MD[mode]))}</p>`:''}
  <div class="hnp"><p class="prompt"${ar}>${esc(pr)}</p>${sayBtn(pr,lang,esc(t('listen')))}</div>
  <div class="pegs ${k===4?'k4':''} ${pic?'pic':''} sk-${skin}">${pegs.map((pg,i)=>`<button class="peg ${sel===i?'sel':''} ${i===tg?'tg':''}" data-p="${i}" aria-label="${esc(pegLabel(pg,i))}">${i===tg?'<span class="flag" aria-hidden="true">★</span>':''}${pg.map(d=>`<span class="disc" style="width:${(pic?30:20)+d*((pic?66:72)/n)}%;height:${H}px;background-color:${C[(d-1)%C.length]}"><b>${d}</b></span>`).join('')}</button>`).join('')}</div>
  <div class="row" style="justify-content:center;margin-top:12px;flex-wrap:wrap;gap:6px">
   ${pic?'':`<span class="pill">${esc(t('moves'))}: ${moves}</span>`}${mode==='budget'?`<span class="pill">${esc(t('left'))}: ${Math.max(0,budget-moves)}</span>`:pic?'':`<span class="pill">${esc(t('fewest'))}: ${opt}</span>`}
   <button class="btn sm" id="hun" ${hist.length?'':'disabled'}>${esc(t('undo'))}</button><button class="btn sm" id="hhi">${esc(t('hint'))}</button><button class="btn sm" id="hrs">${esc(t('restart'))}</button>${k===3&&mode!=='daily'?`<button class="btn sm" id="hdm">${esc(t('watch'))}</button>`:''}</div>
  <details class="hnlook"><summary${ar}>🎨 ${esc(L4(LOOK))}: ${esc(t('s_'+skin))}</summary><div class="hnm" style="margin-top:8px">${Object.keys(SKINS).map(s=>`<button class="chip ${s===skin?'on':''}" data-s="${s}">${esc(t('s_'+s))}</button>`).join('')}</div></details>
  ${disc?discTable():''}
  <div class="fb" id="fb" style="text-align:center"${ar}></div>`;
  $$('[data-m]',ctx.el).forEach(b=>b.onclick=()=>{if(lock)return;mode=b.dataset.m;p.hnMode=mode;save();disc=null;sfx('tap');round()});
  $$('[data-s]',ctx.el).forEach(b=>b.onclick=()=>{skin=b.dataset.s;p.hnSkin=skin;save();sfx('tap');draw();const d=$('.hnlook',ctx.el);if(d)d.open=true});
  if($('#hmore'))$('#hmore').onclick=()=>{moreOpen=!moreOpen;sfx('tap');draw()};
  $$('.peg',ctx.el).forEach(b=>{const i=+b.dataset.p;
   b.onpointerdown=e=>{if(lock||ctx.busy)return;const dEl=pegs[i].length?b.querySelector('.disc:last-child'):null;drag={i,x:e.clientX,y:e.clientY,moved:false,dEl};try{b.setPointerCapture(e.pointerId)}catch(_){}};
   b.onpointermove=e=>{if(!drag||!drag.dEl)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.abs(dx)+Math.abs(dy)>14){drag.moved=true;drag.dEl.classList.add('drag')}if(drag.moved)drag.dEl.style.transform=`translate(${dx}px,${dy}px)`};
   b.onpointerup=e=>{const d=drag;drag=null;if(!d)return;if(d.moved){const el=document.elementFromPoint(e.clientX,e.clientY),pb=el&&el.closest('.peg');if(pb&&+pb.dataset.p!==d.i){sel=null;tryMove(d.i,+pb.dataset.p)}else{d.dEl.style.transform='';d.dEl.classList.remove('drag')}return}tap(d.i)};
   b.onpointercancel=()=>{if(drag&&drag.dEl){drag.dEl.style.transform='';drag.dEl.classList.remove('drag')}drag=null};
   b.onclick=e=>{if(e.detail===0)tap(i)}});
  const E=ctx.el;$('#hun',E).onclick=undo;$('#hhi',E).onclick=hint;$('#hrs',E).onclick=restart;if($('#hdm',E))$('#hdm',E).onclick=()=>demo();
  if(fresh&&pre)speak(pr)}
 function tap(i){if(lock||ctx.busy)return;if(sel==null){if(pegs[i].length){sel=i;sfx('tap')}draw();return}if(i===sel){sel=null;draw();return}const a=sel;sel=null;tryMove(a,i)}
 function fb(msg,cls){const f=$('#fb');if(f){f.className='fb '+(cls||'');f.textContent=msg}}
 function tryMove(a,b){if(!legal(a,b)){draw();const pb=$(`.peg[data-p="${b}"]`,ctx.el);if(pb){pb.classList.remove('shake');void pb.offsetWidth;pb.classList.add('shake');pb.addEventListener('animationend',()=>pb.classList.remove('shake'),{once:true})}
   sfx('bad');const m=mode==='pic'?t('badPic'):t('bad');fb(m,mode==='pic'?'':'bad');if(pre||mode==='pic')speak(m);return}
  pegs[b].push(pegs[a].pop());hist.push([a,b]);moves++;sfx(mode==='pic'?'pop':'tap');draw();check()}
 function undo(){if(lock||!hist.length)return;const[a,b]=hist.pop();pegs[a].push(pegs[b].pop());if(mode!=='pic')moves++;sel=null;sfx('whoosh');draw();if(mode==='budget')overCheck()}
 function restart(){if(lock)return;pegs=start.map(x=>[...x]);hist=[];sel=null;if(moves)restarted=true;moves=0;sfx('whoosh');draw()}
 function hint(){if(lock)return;const m=bestMove();if(!m)return;hinted=true;sel=null;draw();const A=$(`.peg[data-p="${m[0]}"]`,ctx.el),B=$(`.peg[data-p="${m[1]}"]`,ctx.el);A.classList.add('hA');B.classList.add('hB');fb(t('hintUsed'));if(pre)speak(t('hintUsed'));setTimeout(()=>{A.classList.remove('hA');B.classList.remove('hB')},1600)}
 function overCheck(){if(moves>budget){lock=false;ctx.lose(t('over'),()=>{pegs=start.map(x=>[...x]);hist=[];moves=0;restarted=true;draw(true)});return true}return false}
 function check(){if(pegs[tg].length!==n){if(mode==='budget')overCheck();return}
  const s=moves<=opt?3:moves<=Math.ceil(opt*1.5)?2:1,stars='★'.repeat(s)+'☆'.repeat(3-s)+' ';
  const msg=s===3?t('w3'):s===2?t('w2',{m:moves,o:opt}):t('w1',{m:moves,o:opt}),first=!hinted&&!restarted&&s>=2;
  if(mode==='pic')return ctx.win(t('wPic'),true,round,'planning');
  if(mode==='budget'&&overCheck())return;
  if(mode==='disc'){disc.rec[disc.s-1]=moves;if(disc.s<4){fb(t('step',{m:moves,o:opt}),'ok');sfx('good');lock=true;setTimeout(()=>{lock=false;if(!ctx.el.isConnected)return;disc.s++;round()},1300);return}return discQuiz()}
  if(mode==='daily'){if(dailyDone){fb(stars+t('dailyDone'),'ok');sfx('good');ctx.play('planning');return}const r=rec(p);r.hnDaily=dayKey(p);save();dailyDone=true}
  ctx.win(stars+msg,first,round,'planning')}
 function discTable(nAsk){const row=[1,2,3,4].map(i=>i<disc.s||disc.rec[i-1]!=null?2**i-1:'');return `<table class="hntab"${ar}><tr><th>${esc(t('discs'))}</th>${[1,2,3,4].map(i=>`<td>${i}</td>`).join('')}${nAsk?`<td>${nAsk}</td>`:''}</tr><tr><th>${esc(t('fewMoves'))}</th>${row.map(x=>`<td>${x}</td>`).join('')}${nAsk?'<td class="q">?</td>':''}</tr></table>`}
 function discQuiz(){disc.s=5;disc.rec=[1,3,7,15];const nAsk=ctx.lvl>=16&&age>=11?6:5,ans=2**nAsk-1,prev=2**(nAsk-1)-1;
  const opts=shuffle([...new Set([ans,ans-1,ans+1,prev+nAsk,prev*2,ans+2])].filter(x=>x!==ans).slice(0,3).concat(ans));let pickd=null,miss=0;
  const q=t('dq',{n:nAsk});
  ctx.el.innerHTML=`<div class="hnp"><p class="prompt"${ar}>${esc(q)}</p>${sayBtn(q,lang,esc(t('listen')))}</div>${discTable(nAsk).replace('<td>4</td>','<td>4</td>'+(nAsk===6?'<td>5</td>':'')).replace('<td>15</td>','<td>15</td>'+(nAsk===6?'<td>31</td>':''))}
  <div class="opts" style="max-width:420px;margin:0 auto">${opts.map(o=>`<button class="opt" style="text-align:center" data-o="${o}">${o}</button>`).join('')}</div>
  <div class="row" style="justify-content:center;margin-top:10px"><button class="btn pri" id="hsub" disabled>${esc(t('submit'))}</button></div><div class="fb" id="fb" style="text-align:center"${ar}></div><div id="hexp"></div>`;
  if(pre)speak(q);
  $$('.opt',ctx.el).forEach(b=>b.onclick=()=>{pickd=+b.dataset.o;$$('.opt',ctx.el).forEach(x=>x.classList.toggle('sel',x===b));$$('.opt',ctx.el).forEach(x=>x.style.borderColor=x===b?'var(--brass)':'');say(String(pickd),lang);$('#hsub').disabled=false});
  $('#hsub').onclick=()=>{if(pickd==null)return;if(pickd===ans){sfx('good');$$('.opt',ctx.el).forEach(x=>{if(+x.dataset.o===ans)x.classList.add('ok')});$('#hsub').remove();
    $('#hexp').innerHTML=`<div class="hnfact"${ar}><b>${esc(t('dwin'))}</b><br>${esc(t('dexp'))}</div><div class="hnfact"${ar}>${esc(t('dfact'))}</div><div class="row" style="justify-content:center">${sayBtn(t('dexp')+' '+t('dfact'),lang,esc(t('listen')))}<button class="btn pri" id="hnx">${esc(t('next'))}</button></div>`;
    $('#hnx').onclick=()=>{disc=null;ctx.win(t('dwin'),miss===0,round,'patterns')}}
   else{miss++;sfx('bad');$$('.opt',ctx.el).forEach(x=>{if(+x.dataset.o===pickd)x.classList.add('bad')});fb(t('dhint'),'bad');if(pre)speak(t('dhint'))}}}
 function demo(){if(lock||k!==3||!ctx.el.isConnected||ctx.busy)return;lock=true;const saved={pegs:pegs.map(x=>[...x]),moves,hist:[...hist],sel,n,tg};const dn=mode==='pic'?2:3;n=dn;tg=2;pegs=tower(dn,0,3);moves=0;hist=[];sel=null;
  const seq=[];const solve=(m,a,b,c)=>{if(!m)return;solve(m-1,a,c,b);seq.push([a,b]);solve(m-1,c,b,a)};solve(dn,0,2,1);
  draw();fb(t('demo'));speak(t('demo'));let i=0;
  const stepIt=()=>{if(!ctx.el.isConnected){lock=false;return}if(i<seq.length){const[a,b]=seq[i++];pegs[b].push(pegs[a].pop());sfx('tap');draw();fb(t('demo'));setTimeout(stepIt,650)}
   else setTimeout(()=>{if(!ctx.el.isConnected){lock=false;return}lock=false;pegs=saved.pegs;moves=saved.moves;hist=saved.hist;sel=null;n=saved.n;tg=saved.tg;draw()},900)};
  setTimeout(stepIt,900)}
 round();
}});
