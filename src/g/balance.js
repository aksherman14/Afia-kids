// ---------- Balance Scale ----------
const BT={
 scale:{en:'Scale',uz:'Tarozi',ru:'Весы',ar:'الميزان'},daily:{en:'Today’s puzzle',uz:'Bugungi jumboq',ru:'Задача дня',ar:'لغز اليوم'},
 bag:{en:'Mystery Bag',uz:'Sirli xalta',ru:'Таинственный мешочек',ar:'الكيس الغامض'},market:{en:'Market weights',uz:'Bozor toshlari',ru:'Гири на рынке',ar:'أوزان السوق'},
 shape:{en:'Shape Weights',uz:'Shakl ogʻirliklari',ru:'Веса фигур',ar:'أوزان الأشكال'},heavy:{en:'Heavier or lighter?',uz:'Ogʻirroqmi, yengilroqmi?',ru:'Тяжелее или легче?',ar:'أثقل أم أخف؟'},
 moves:{en:'Balance Moves',uz:'Muvozanat qadamlari',ru:'Ходы равновесия',ar:'حركات التوازن'},mobile:{en:'Hanger Mobiles',uz:'Osma tarozilar',ru:'Подвесные мобили',ar:'الموازين المعلّقة'},
 khw:{en:'Al-Khwarizmi’s Workshop',uz:'Al-Xorazmiy ustaxonasi',ru:'Мастерская аль-Хорезми',ar:'ورشة الخوارزمي'},
 pBlocks:{en:'Add or take away weights so both sides balance.',uz:'Ikkala tomon teng boʻlishi uchun tosh qoʻshing yoki oling.',ru:'Добавь или убери гири, чтобы весы уравновесились.',ar:'أضف أو أزل أوزانًا حتى يتوازن الطرفان.'},
 pX:{en:'What must x be to balance the scale?',uz:'Tarozi teng boʻlishi uchun x nechaga teng?',ru:'Каким должен быть x, чтобы весы уравновесились?',ar:'كم يجب أن تكون x ليتوازن الميزان؟'},
 weigh:{en:'Weigh it',uz:'Tortib koʻr',ru:'Взвесить',ar:'زِن'},totals:{en:'Show totals',uz:'Jamini koʻrsat',ru:'Показать суммы',ar:'أظهر المجموع'},
 lHeavy:{en:'The left side is heavier.',uz:'Chap tomon ogʻirroq.',ru:'Левая сторона тяжелее.',ar:'الجهة اليسرى أثقل.'},rHeavy:{en:'The right side is heavier.',uz:'Oʻng tomon ogʻirroq.',ru:'Правая сторона тяжелее.',ar:'الجهة اليمنى أثقل.'},
 lr:{en:'Left = {0}, right = {1}.',uz:'Chap = {0}, oʻng = {1}.',ru:'Слева = {0}, справа = {1}.',ar:'اليسار = {0}، اليمين = {1}.'},
 tryUp:{en:'Try a bigger x.',uz:'Kattaroq x ni sinang.',ru:'Попробуй x побольше.',ar:'جرّب x أكبر.'},tryDown:{en:'Try a smaller x.',uz:'Kichikroq x ni sinang.',ru:'Попробуй x поменьше.',ar:'جرّب x أصغر.'},
 tryMoreW:{en:'Put more on the right.',uz:'Oʻngga koʻproq qoʻying.',ru:'Положи справа больше.',ar:'ضع أكثر في اليمين.'},tryLessW:{en:'Take some off the right.',uz:'Oʻngdan biroz oling.',ru:'Убери немного справа.',ar:'أزل بعضها من اليمين.'},
 bal:{en:'Balanced!',uz:'Teng boʻldi!',ru:'Равновесие!',ar:'توازن!'},balX:{en:'x = {0}. Balanced!',uz:'x = {0}. Teng boʻldi!',ru:'x = {0}. Равновесие!',ar:'x = {0}. توازن!'},
 less:{en:'less',uz:'kamroq',ru:'меньше',ar:'أقل'},more:{en:'more',uz:'koʻproq',ru:'больше',ar:'أكثر'},ok:{en:'OK',uz:'OK',ru:'OK',ar:'موافق'},
 check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'},
 pBag:{en:'The bag is full of dates. How many dates are in one bag?',uz:'Xalta xurmoga toʻla. Bitta xaltada nechta xurmo bor?',ru:'Мешочек полон фиников. Сколько фиников в одном мешочке?',ar:'الكيس مليء بالتمر. كم تمرة في الكيس الواحد؟'},
 bagOk:{en:'Yes! {0} dates in each bag.',uz:'Ha! Har bir xaltada {0} ta xurmo.',ru:'Да! В каждом мешочке {0} фиников.',ar:'نعم! في كل كيس {0} تمرات.'},
 bagNo:{en:'Not quite. Look at the scale again — what is left when you take the same dates off both sides?',uz:'Unchalik emas. Tarozga yana qarang — ikkala tomondan bir xil xurmo olsangiz, nima qoladi?',ru:'Не совсем. Посмотри снова: что останется, если снять одинаковые финики с обеих сторон?',ar:'ليس تمامًا. انظر إلى الميزان مرة أخرى — ماذا يبقى إذا أخذت التمر نفسه من الجهتين؟'},
 pMarket:{en:'A customer wants {0} of dates. Put weights on the right pan to match.',uz:'Xaridor {0} xurmo soʻrayapti. Oʻng pallaga mos toshlarni qoʻying.',ru:'Покупатель просит {0} фиников. Поставь гири на правую чашу.',ar:'يريد زبون {0} من التمر. ضع الأوزان على الكفة اليمنى لتساويها.'},
 fewest:{en:'Use as few weights as you can.',uz:'Iloji boricha kam tosh ishlating.',ru:'Используй как можно меньше гирь.',ar:'استعمل أقل عدد ممكن من الأوزان.'},
 tapOff:{en:'Tap a weight on the pan to take it off.',uz:'Olib tashlash uchun pallaga qoʻyilgan toshni bosing.',ru:'Нажми на гирю на чаше, чтобы снять её.',ar:'اضغط على وزن في الكفة لإزالته.'},
 mOk:{en:'Fair measure! {0} of dates.',uz:'Toʻgʻri tortildi! {0} xurmo.',ru:'Честный вес! {0} фиников.',ar:'كيل وافٍ! {0} من التمر.'},
 mFew:{en:'Balanced — can you do it with fewer weights next time?',uz:'Teng — keyingi safar kamroq tosh bilan qila olasizmi?',ru:'Равновесие — а получится меньшим числом гирь?',ar:'توازن — هل تستطيع بأوزان أقل في المرة القادمة؟'},
 pShape:{en:'Each scale is balanced. How much does {0} weigh?',uz:'Har bir tarozi teng. {0} qancha tortadi?',ru:'Все весы в равновесии. Сколько весит {0}?',ar:'كل ميزان متوازن. كم يزن {0}؟'},
 sh:{c:{en:'the circle',uz:'doira',ru:'круг',ar:'الدائرة'},d:{en:'the diamond',uz:'romb',ru:'ромб',ar:'المعيّن'},t:{en:'the triangle',uz:'uchburchak',ru:'треугольник',ar:'المثلث'}},
 shOk:{en:'Right! It weighs {0}.',uz:'Toʻgʻri! U {0} tortadi.',ru:'Верно! Он весит {0}.',ar:'صحيح! وزنه {0}.'},
 shNo:{en:'Not yet. Swap a shape for what it equals on another scale.',uz:'Hali emas. Shaklni boshqa tarozidagi tengi bilan almashtiring.',ru:'Пока нет. Замени фигуру тем, чему она равна на других весах.',ar:'ليس بعد. استبدل شكلًا بما يساويه في ميزان آخر.'},
 pHeavy:{en:'x = {0}. Which way will the scale tip?',uz:'x = {0}. Tarozi qaysi tomonga ogʻadi?',ru:'x = {0}. Куда наклонятся весы?',ar:'x = {0}. إلى أي جهة سيميل الميزان؟'},
 hL:{en:'Left heavier',uz:'Chap ogʻir',ru:'Левая тяжелее',ar:'اليسار أثقل'},hB:{en:'Balanced',uz:'Teng',ru:'Равновесие',ar:'متوازن'},hR:{en:'Right heavier',uz:'Oʻng ogʻir',ru:'Правая тяжелее',ar:'اليمين أثقل'},
 hOk:{en:'Good prediction!',uz:'Yaxshi taxmin!',ru:'Хороший прогноз!',ar:'توقّع جيد!'},hNo:{en:'Not this time — see how it tipped, then try a new one.',uz:'Bu safar emas — qanday ogʻganini koʻring, keyin yangisini sinang.',ru:'Не в этот раз — посмотри, как наклонились весы, и попробуй ещё.',ar:'ليس هذه المرة — انظر كيف مال، ثم جرّب واحدًا جديدًا.'},
 pRange:{en:'Which whole numbers x from 0 to 10 make the left side heavier? Tap all of them.',uz:'0 dan 10 gacha qaysi butun x larda chap tomon ogʻirroq? Hammasini bosing.',ru:'При каких целых x от 0 до 10 левая сторона тяжелее? Отметь все.',ar:'ما الأعداد الصحيحة x من 0 إلى 10 التي تجعل اليسار أثقل؟ اضغطها كلها.'},
 rOk:{en:'Exactly right: x {0}.',uz:'Aynan toʻgʻri: x {0}.',ru:'Точно: x {0}.',ar:'صحيح تمامًا: x {0}.'},rNo:{en:'Some are missing or extra. Test the edge numbers on the scale in your head.',uz:'Baʼzilari yetishmaydi yoki ortiqcha. Chegaradagi sonlarni tekshiring.',ru:'Какие-то лишние или пропущены. Проверь пограничные числа.',ar:'بعضها ناقص أو زائد. اختبر الأعداد عند الحد.'},
 pMoves:{en:'Get x alone on one side. Whatever you do to one side, do to the other.',uz:'x ni bir tomonda yolgʻiz qoldiring. Bir tomonga nima qilsangiz, ikkinchisiga ham shuni qiling.',ru:'Оставь x одного на одной стороне. Что делаешь с одной стороной — делай и с другой.',ar:'اجعل x وحدها في جهة. ما تفعله بجهة افعله بالأخرى.'},
 both:{en:'Do the same to both sides.',uz:'Ikkala tomonga bir xil qiling.',ru:'Делай одно и то же с обеих сторон.',ar:'افعل الشيء نفسه بالجهتين.'},
 cant:{en:'Both sides need that before you can take it away.',uz:'Olib tashlash uchun ikkala tomonda ham u boʻlishi kerak.',ru:'Чтобы убрать, это должно быть на обеих сторонах.',ar:'يجب أن يكون ذلك في الجهتين قبل أن تزيله.'},
 noSplit:{en:'That doesn’t split into equal groups.',uz:'Bu teng guruhlarga boʻlinmaydi.',ru:'Это не делится на равные группы.',ar:'هذا لا ينقسم إلى مجموعات متساوية.'},
 take:{en:'Take {0} from both',uz:'Ikkalasidan {0} ol',ru:'Убрать {0} с обеих',ar:'أزل {0} من الجهتين'},add:{en:'Add {0} to both',uz:'Ikkalasiga {0} qoʻsh',ru:'Добавить {0} к обеим',ar:'أضف {0} إلى الجهتين'},
 split:{en:'Split into {0} equal groups',uz:'{0} ta teng guruhga boʻl',ru:'Разделить на {0} равных групп',ar:'قسّم إلى {0} مجموعات متساوية'},
 mvDone:{en:'x = {0} in {1} moves (fewest: {2}).',uz:'x = {0}, {1} qadamda (eng kami: {2}).',ru:'x = {0} за {1} ходов (минимум: {2}).',ar:'x = {0} في {1} حركات (الأقل: {2}).'},
 restart:{en:'Start again',uz:'Qaytadan',ru:'Заново',ar:'ابدأ من جديد'},moveN:{en:'Moves: {0} · fewest possible: {1}',uz:'Qadamlar: {0} · eng kami: {1}',ru:'Ходов: {0} · минимум: {1}',ar:'الحركات: {0} · الأقل الممكن: {1}'},
 pMob:{en:'Both mobiles hang level. Find the weight of the circle (a) and the triangle (b).',uz:'Ikkala osma tarozi teng. Doira (a) va uchburchak (b) ogʻirligini toping.',ru:'Оба мобиля висят ровно. Найди вес круга (a) и треугольника (b).',ar:'الميزانان المعلّقان متوازنان. أوجد وزن الدائرة (a) والمثلث (b).'},
 mobOk:{en:'a = {0}, b = {1}. Both mobiles balance!',uz:'a = {0}, b = {1}. Ikkalasi teng!',ru:'a = {0}, b = {1}. Оба в равновесии!',ar:'a = {0}، b = {1}. كلاهما متوازن!'},
 mobNo:{en:'Not both balanced yet. Try comparing the two mobiles: what is different between them?',uz:'Hali ikkalasi teng emas. Ikki tarozini solishtiring: farqi nimada?',ru:'Ещё не оба в равновесии. Сравни мобили: чем они отличаются?',ar:'لم يتوازنا كلاهما بعد. قارن بين الميزانين: ما الفرق بينهما؟'},
 dDone:{en:'You solved today’s puzzle! A new one comes tomorrow — ask your family to try it too.',uz:'Bugungi jumboqni yechdingiz! Ertaga yangisi keladi — oilangizga ham taklif qiling.',ru:'Задача дня решена! Завтра будет новая — предложи её и семье.',ar:'حللت لغز اليوم! يأتي لغز جديد غدًا — ادعُ عائلتك لتجربته أيضًا.'},
 dIntro:{en:'One scale a day for the whole family — everyone solves the same puzzle today.',uz:'Butun oila uchun kuniga bitta tarozi — bugun hamma bir xil jumboqni yechadi.',ru:'Одни весы в день для всей семьи — сегодня все решают одну задачу.',ar:'ميزان واحد كل يوم للعائلة كلها — الجميع يحل اللغز نفسه اليوم.'},
 practise:{en:'Practise more',uz:'Yana mashq',ru:'Ещё потренироваться',ar:'تدرّب أكثر'},
 kIntro:{en:'Al-Khwarizmi wrote the book that gave algebra its name. Al-jabr means “restoring”.',uz:'Al-Xorazmiy algebraga nom bergan kitobni yozgan. Al-jabr “tiklash” degani.',ru:'Аль-Хорезми написал книгу, давшую имя алгебре. «Аль-джабр» значит «восполнение».',ar:'كتب الخوارزمي الكتاب الذي أعطى الجبر اسمه. «الجبر» يعني الإصلاح وردّ الناقص.'},
 story:{en:'Read his story',uz:'Uning hikoyasini oʻqing',ru:'Читать его историю',ar:'اقرأ قصته'},
 ch:[{en:'1 · Restoring',uz:'1 · Tiklash',ru:'1 · Восполнение',ar:'١ · الجبر'},{en:'2 · Balancing',uz:'2 · Tenglash',ru:'2 · Уравнивание',ar:'٢ · المقابلة'},{en:'3 · Two unknowns',uz:'3 · Ikki nomaʼlum',ru:'3 · Два неизвестных',ar:'٣ · مجهولان'}],
 chI:[{en:'Restoring (al-jabr): something was taken away — add the same amount to both sides to bring it back.',uz:'Tiklash (al-jabr): nimadir olingan — uni qaytarish uchun ikkala tomonga bir xil miqdor qoʻshing.',ru:'Восполнение (аль-джабр): что-то отняли — добавь столько же к обеим сторонам.',ar:'الجبر: نُقص شيء — أضف المقدار نفسه إلى الجهتين لتردّه.'},
  {en:'Balancing (al-muqabala): take the same from both sides until x stands alone.',uz:'Tenglash (al-muqobala): x yolgʻiz qolguncha ikkala tomondan bir xil narsani oling.',ru:'Уравнивание (аль-мукабала): убирай одинаковое с обеих сторон, пока x не останется один.',ar:'المقابلة: أزل الشيء نفسه من الجهتين حتى تبقى x وحدها.'},
  {en:'Two unknowns: two hangers, two mystery shapes. Compare them to find both.',uz:'Ikki nomaʼlum: ikki osma tarozi, ikki sirli shakl. Ikkalasini topish uchun solishtiring.',ru:'Два неизвестных: два мобиля, две загадочные фигуры. Сравни их, чтобы найти обе.',ar:'مجهولان: ميزانان معلّقان وشكلان غامضان. قارن بينهما لتجد الاثنين.'}],
 puz:{en:'Puzzle {0} of 30',uz:'{0}-jumboq (30 tadan)',ru:'Задача {0} из 30',ar:'اللغز {0} من 30'},again:{en:'Solved again — well done! (Stars come from new puzzles.)',uz:'Yana yechildi — barakalla! (Yulduzlar yangi jumboqlar uchun.)',ru:'Снова решено — молодец! (Звёзды — за новые задачи.)',ar:'حُلّ مرة أخرى — أحسنت! (النجوم للألغاز الجديدة.)'},
 next:{en:'Next',uz:'Keyingisi',ru:'Дальше',ar:'التالي'},
 w:{plus:{en:'plus',uz:'qoʻshuv',ru:'плюс',ar:'زائد'},minus:{en:'minus',uz:'ayiruv',ru:'минус',ar:'ناقص'},eq:{en:'equals',uz:'teng',ru:'равно',ar:'يساوي'},x:{en:'x',uz:'iks',ru:'икс',ar:'إكس'}}
};
const BL_KHW=[[1,-3,0,5],[1,-7,0,2],[2,-4,0,6],[1,-5,0,10],[3,-6,0,9],[2,-1,0,9],[4,-8,0,12],[5,-5,0,20],[3,-2,0,13],[6,-12,0,18],
 [2,3,1,8],[3,1,1,9],[4,2,2,10],[5,1,3,11],[3,7,1,15],[4,5,1,17],[2,9,5,0],[6,4,2,24],[3,-4,1,6],[5,-3,2,9],
 [[1,1,7],[2,0,6]],[[1,1,10],[0,2,8]],[[2,1,14],[1,1,9]],[[1,2,11],[1,1,7]],[[3,1,17],[1,1,9]],[[2,2,16],[1,3,14]],[[3,2,19],[1,1,8]],[[4,1,22],[2,1,14]],[[2,3,24],[1,1,10]],[[5,2,31],[2,1,13]]];
let blRng=Math.random;const bR=(a,b)=>a+Math.floor(blRng()*(b-a+1));
const blSeed=s=>{let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}};
const blTerm=s=>{const a=[];if(s.x)a.push((s.x===1?'':s.x===-1?'−':s.x)+'x');if(s.k||!a.length)a.push(a.length?(s.k<0?'− ':'+ ')+Math.abs(s.k):String(s.k).replace('-','−'));return a.join(' ')};
const blEq=(l,r)=>blTerm(l)+' = '+blTerm(r);
const blSpoken=(l,r)=>{const W=BT.w,t=s=>{const a=[];if(s.x)a.push((s.x===1?'':s.x+' ')+L4(W.x));if(s.k||!a.length)a.push(a.length?L4(s.k<0?W.minus:W.plus)+' '+Math.abs(s.k):String(s.k));return a.join(' ')};return t(l)+' '+L4(W.eq)+' '+t(r)};
const blWts=(k,ones)=>{let h='',a=Math.abs(k);const n=k<0?'neg':'';(ones?[[1,'w1']]:[[10,'w10'],[5,'w5'],[1,'w1']]).forEach(([v,c])=>{while(a>=v){h+=`<span class="wt ${c} ${n}">${k<0?'−':''}${v}</span>`;a-=v}});return h};
const blShape=(c,lbl='')=>`<span class="shp ${c}" aria-label="${c}">${lbl}</span>`;
G('balance',{title:'Balance Scale',subj:'Math',desc:'Find the mystery weight that makes both sides balance.',run(ctx){
 css('bcss',`.scale{width:100%;max-width:520px;margin:0 auto;display:block}.pan{display:flex;flex-wrap:wrap-reverse;gap:3px;justify-content:center;align-content:flex-start;height:122px;overflow:hidden}
 .scale .beam{transform-origin:200px 88px;transition:transform .7s cubic-bezier(.3,1.5,.5,1)}.scale .hang{transition:transform .7s cubic-bezier(.3,1.5,.5,1)}.scale.wob .beam{animation:bwob .5s}@keyframes bwob{25%{transform:rotate(-5deg)}75%{transform:rotate(5deg)}}
 .wt{min-width:26px;height:26px;border-radius:50%;background:var(--brass);color:#fff;font-weight:800;display:grid;place-items:center;font-size:13px;padding:0 4px}.wt.w10{min-width:36px;height:36px;background:#7A5A1E;font-size:15px}.wt.w5{min-width:31px;height:31px;background:#9B7428}.wt.w1{background:#C4A050}
 .wt.neg{background:transparent;color:#4E6B3A;border:2px dashed #4E6B3A}
 .wt.g{border-radius:8px;min-width:44px;background:#6E5A2E}.wt.g.g500{min-width:58px;height:40px}.wt.g.g200{min-width:50px;height:34px}.wt.g.g100{height:30px}.wt.g.g50{min-width:38px;height:26px;font-size:12px}
 .bx{width:30px;height:30px;border-radius:8px;background:var(--pri);color:var(--onpri);font-weight:800;display:grid;place-items:center;font-style:italic}
 .pan .pic,.blbig .pic{width:28px;height:28px}.pan .bag .pic{width:46px;height:46px}.pan .bag{position:relative;display:grid;place-items:center}.pan .bag b{position:absolute;bottom:-2px;right:-2px;background:var(--brass);color:#fff;border-radius:10px;font-size:12px;padding:0 5px}
 .stepper{display:flex;align-items:center;gap:10px;justify-content:center}.stepper .btn{min-width:56px;min-height:52px;font-size:24px;touch-action:none}.stepper .val{font-size:30px;font-weight:900;min-width:110px;min-height:52px;border-radius:14px;border:2px dashed var(--line);background:var(--card)}
 .kp{display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;margin-top:8px}.kp button{height:52px;border-radius:12px;border:1px solid var(--line);background:var(--card);font-size:22px;font-weight:800}
 .bleq{text-align:center;font-size:22px;font-weight:900;margin:2px 0;direction:ltr}.blh{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;font-weight:800;color:var(--mut);direction:ltr;font-size:14px}
 .blc{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:12px}.blc button{min-width:84px;min-height:72px;border-radius:18px;border:2px solid var(--line);background:var(--card);font-size:30px;font-weight:900}.blc button.sel{border-color:var(--brass);background:var(--soft);outline:3px solid var(--brass)}.blc.sm button{min-width:0;min-height:52px;font-size:16px;padding:0 12px}
 .blops{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:10px}.blops .btn{font-size:14px}
 .shp{display:inline-block;width:26px;height:26px;vertical-align:middle;position:relative;color:#fff;font-size:11px;font-weight:900;text-align:center;line-height:26px}.shp.c{border-radius:50%;background:#4E8A3A}.shp.d{background:#2F6D9C;transform:rotate(45deg) scale(.8)}.shp.t{width:0;height:0;border-left:15px solid transparent;border-right:15px solid transparent;border-bottom:26px solid #C0662B}
 .blsc{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:10px;margin:8px auto;max-width:460px;border:2px solid var(--line);border-radius:16px;background:var(--card)}.blsc .sd{display:flex;gap:4px;align-items:center;flex-wrap:wrap;min-width:70px;justify-content:center}.blsc i{font-style:normal;font-weight:900;color:var(--brass);font-size:22px}
 .bmob{display:flex;align-items:flex-start;justify-content:center;margin:10px auto;max-width:440px;position:relative;padding-top:18px}.bmob::before{content:"";position:absolute;top:0;left:50%;width:2px;height:18px;background:var(--line)}.bmob .bmbar{position:absolute;top:18px;left:10%;right:10%;height:6px;border-radius:3px;background:var(--pri)}
 .bmob .sd{flex:1;display:flex;gap:4px;flex-wrap:wrap;justify-content:center;padding-top:22px;min-height:60px;border-top:0}
 .nl{display:flex;gap:4px;justify-content:center;flex-wrap:wrap;margin-top:12px;direction:ltr}.nl button{width:42px;height:48px;border-radius:10px;border:2px solid var(--line);background:var(--card);font-weight:900;font-size:18px}.nl button.sel{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .blk{max-width:520px;margin:6px auto;padding:10px 12px;border-radius:14px;background:var(--soft);font-weight:700}`);
 const p=ctx.p,ag=tbAge(ctx),pre=isPreReader(p),lang=curLang(),T=(o,...a)=>tbF(o,...a);
 const modes=[['scale',BT.scale]];
 if(ag<=7||ctx.L===0)modes.push(['bag',BT.bag]);
 if(ag>=6&&ag<=10||ctx.L<=1)modes.push(['market',BT.market]);
 if(ag>=7&&ag<=11||ctx.L===1||ctx.L===2)modes.push(['shape',BT.shape]);
 if(ag>=9||ctx.L>=2)modes.push(['moves',BT.moves]);
 if(ag>=8||ctx.L>=1)modes.push(['heavy',BT.heavy]);
 if(ag>=9||ctx.L>=2)modes.push(['khw',BT.khw]);
 if(ag>=10||ctx.L>=2)modes.push(['mobile',BT.mobile]);
 modes.push(['daily',BT.daily]);
 const BD={scale:{en:'Change the number with − and +, then press Weigh it to see if the two sides are equal.',uz:'Sonni − va + bilan oʻzgartiring, keyin “Tortib koʻr” ni bosib, ikki tomon tengmi, tekshiring.',ru:'Меняй число кнопками − и +, потом нажми «Взвесить» и проверь, равны ли стороны.',ar:'غيّر الرقم بـ − و +، ثم اضغط «زِن» لترى هل تساوى الطرفان.'},
  bag:{en:'Take the same dates off both sides to find how many are in one bag.',uz:'Bitta xaltada nechta xurmo borligini topish uchun ikkala tomondan bir xil xurmo oling.',ru:'Убери одинаковые финики с обеих сторон и узнай, сколько их в мешочке.',ar:'أزل التمر نفسه من الجهتين لتعرف كم تمرة في الكيس.'},
  market:{en:'Put gram weights on the pan to weigh what the customer asks for.',uz:'Xaridor soʻragan narsani tortish uchun pallaga gramm toshlarini qoʻying.',ru:'Ставь гири в граммах, чтобы отвесить то, что просит покупатель.',ar:'ضع أوزان الغرامات في الكفة لتزن ما يطلبه الزبون.'},
  shape:{en:'Use the balanced scales to work out what one shape weighs.',uz:'Teng tarozilar yordamida bitta shakl qancha tortishini toping.',ru:'По уравновешенным весам узнай, сколько весит одна фигура.',ar:'استعمل الموازين المتوازنة لتعرف وزن شكل واحد.'},
  heavy:{en:'Guess which way the scale tips before it moves.',uz:'Tarozi qaysi tomonga ogʻishini oldindan toping.',ru:'Угадай, куда наклонятся весы, до того как они качнутся.',ar:'توقّع إلى أي جهة سيميل الميزان قبل أن يتحرك.'},
  moves:{en:'Do the same move to both sides until x is alone. This is how equations are solved.',uz:'x yolgʻiz qolguncha ikkala tomonga bir xil amal bajaring. Tenglamalar shunday yechiladi.',ru:'Делай одинаковый ход с обеими сторонами, пока x не останется один. Так решают уравнения.',ar:'افعل الحركة نفسها بالجهتين حتى تبقى x وحدها. هكذا تُحل المعادلات.'},
  khw:{en:'30 puzzles in 3 chapters, the way Al-Khwarizmi solved equations.',uz:'3 bobda 30 ta jumboq — Al-Xorazmiy tenglamalarni qanday yechgan boʻlsa, shunday.',ru:'30 задач в 3 главах — уравнения так, как решал их аль-Хорезми.',ar:'30 لغزًا في 3 فصول، على طريقة الخوارزمي في حل المعادلات.'},
  mobile:{en:'Two hanging scales, two mystery shapes: find the weight of both.',uz:'Ikki osma tarozi, ikki sirli shakl: ikkalasining ogʻirligini toping.',ru:'Два подвесных мобиля, две загадочные фигуры: найди вес обеих.',ar:'ميزانان معلّقان وشكلان غامضان: أوجد وزن كليهما.'},
  daily:{en:'One puzzle a day — the same for the whole family.',uz:'Kuniga bitta jumboq — butun oila uchun bir xil.',ru:'Одна задача в день — одна и та же для всей семьи.',ar:'لغز واحد كل يوم — هو نفسه للعائلة كلها.'}};
 modes.forEach(m=>m[2]=BD[m[0]]);
 let mode=(p.gm&&p.gm.balance)||'scale';if(!modes.some(m=>m[0]===mode))mode='scale';
 const head=()=>tbModeBar(ctx,'balance',modes,mode);
 const bindHead=()=>tbBindModes(ctx,'balance',m=>{mode=m;round()});
 const today=()=>new Date().toLocaleDateString('en-CA');
 // ---- shared scale (rendered once per round; only transforms/contents change, so the tilt animates) ----
 function scaleHTML(){return `<svg class="scale" viewBox="0 0 400 240" role="img" aria-label="${esc(L4(BT.scale))}"><path d="M185 236h30l-6-148h-18z" fill="var(--soft)"/>
  <g class="beam"><rect x="20" y="84" width="360" height="8" rx="4" fill="var(--pri)"/></g><circle cx="200" cy="88" r="8" fill="var(--brass)"/>
  ${['L','R'].map((s,i)=>{const x=i?250:10;return `<g class="hang" id="hg${s}"><path d="M${x+70} 92v66" stroke="var(--line)" stroke-width="2"/><rect x="${x}" y="158" width="140" height="8" rx="4" fill="var(--brass)"/><foreignObject x="${x}" y="34" width="140" height="122"><div class="pan" id="pn${s}" xmlns="http://www.w3.org/1999/xhtml"></div></foreignObject></g>`}).join('')}</svg>`}
 function tilt(lv,rv){const mx=Math.max(Math.abs(lv),Math.abs(rv),1);const ang=Math.max(-14,Math.min(14,(rv-lv)/mx*20));const r=ang*Math.PI/180;
  const sv=$('.scale',ctx.el);if(!sv)return;$('.beam',sv).style.transform=`rotate(${ang}deg)`;
  [['L',80],['R',320]].forEach(([s,hx])=>{const dx=hx-200,nx=200+dx*Math.cos(r)-4*Math.sin(r),ny=88+dx*Math.sin(r)+4*Math.cos(r);$('#hg'+s,sv).style.transform=`translate(${nx-hx}px,${ny-92}px)`})}
 const pans=(l,r)=>{const a=$('#pnL'),b=$('#pnR');if(a)a.innerHTML=l;if(b)b.innerHTML=r};
 const wob=()=>{const s=$('.scale',ctx.el);if(!s)return;s.classList.remove('wob');void s.offsetWidth;s.classList.add('wob');sfx('bad')};
 const items=(s,ones)=>{let h='';for(let i=0;i<Math.abs(s.x);i++)h+='<span class="bx">x</span>';return h+blWts(s.k,ones)};
 // ---- choice tiles: tap = speak + select, Check grades (test rule) ----
 function choices(opts,onCheck,cls=''){const id='c'+Math.random().toString(36).slice(2,7);let sel=null;
  setTimeout(()=>{const box=$('#'+id);if(!box)return;$$('button',box).forEach(b=>b.onclick=()=>{sel=+b.dataset.i;$$('button',box).forEach(x=>x.classList.toggle('sel',x===b));sfx('tap');say(b.dataset.t||b.textContent,lang);const ck=$('#'+id+'k');if(ck)ck.disabled=false});
   $('#'+id+'k').onclick=()=>{if(sel!=null&&!ctx.busy)onCheck(sel)}});
  return `<div class="blc ${cls}" id="${id}">${opts.map((o,i)=>`<button data-i="${i}" data-t="${esc(o.t||o.h)}">${o.h}</button>`).join('')}</div><div class="row" style="justify-content:center;margin-top:12px"><button class="btn pri" id="${id}k" disabled>${esc(L4(BT.check))}</button></div>`}
 const numOpts=(ans,n=3,lo=1)=>{const s=new Set([ans]);let g=0;while(s.size<n&&g++<99){const v=ans+bR(-3,3);if(v>=lo&&v!==ans)s.add(v)}return shuffle([...s])};
 // ---- number entry: −/+ with hold-to-repeat, and tap the number for a keypad ----
 function stepper(get,set,lo,hi,label){setTimeout(()=>{let t1,t2;const stop=()=>{clearTimeout(t1);clearInterval(t2)};
   [['#mn',-1],['#pl',1]].forEach(([s,d])=>{const b=$(s,ctx.el);if(!b)return;b.onpointerdown=e=>{e.preventDefault();set(Math.max(lo,Math.min(hi,get()+d)));sfx('tap');stop();t1=setTimeout(()=>t2=setInterval(()=>set(Math.max(lo,Math.min(hi,get()+d))),90),380)};b.onpointerup=b.onpointerleave=b.onpointercancel=stop;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();set(Math.max(lo,Math.min(hi,get()+d)))}}});
   const v=$('#vl',ctx.el);if(v)v.onclick=()=>{const k=$('#kp',ctx.el);if(k.innerHTML){k.innerHTML='';return}let s='';
    k.innerHTML=[1,2,3,4,5,6,7,8,9,lo<0?'−':'',0,'⌫'].map(x=>`<button data-k="${x}">${x}</button>`).join('')+`<button data-k="ok" style="grid-column:span 3" class="btn pri">${esc(L4(BT.ok))}</button>`;
    $$('button',k).forEach(b=>b.onclick=()=>{const c=b.dataset.k;sfx('tap');if(c==='ok'){if(s&&s!=='-')set(Math.max(lo,Math.min(hi,+s)));k.innerHTML='';return}if(c==='⌫')s=s.slice(0,-1);else if(c==='−')s=s[0]==='-'?s.slice(1):'-'+s;else if(c!==''&&s.replace('-','').length<3)s+=c;v.textContent=(label?label+' = ':'')+(s||'_')})}});
  return `<div class="stepper"><button class="btn" id="mn" aria-label="${esc(L4(BT.less))}">−</button><button class="val" id="vl">${label?label+' = ':''}${get()}</button><button class="btn" id="pl" aria-label="${esc(L4(BT.more))}">+</button></div><div class="kp" id="kp"></div>`}
 // ---- generators (use bR so the daily puzzle can be seeded) ----
 function gen(L,lv){const tr=n=>Math.min(n-1,Math.floor((lv-1)*n/30));let x;
  if(L===0)return {mode:'blocks',left:{x:0,k:bR(3,6+Math.floor(lv/6))},right:{x:0,k:0}};
  if(L===1){const s=tr(3);x=bR(2,s?30:12);if(s===2&&bR(0,1)){x=bR(4,30);const a=bR(1,Math.min(9,x-1));return {mode:'x',left:{x:1,k:-a},right:{x:0,k:x-a}}}
   if(s===2){const a=bR(2,3),b=bR(1,9);x=bR(2,12);return {mode:'x',left:{x:a,k:b},right:{x:0,k:a*x+b}}}
   const a=bR(1,s?20:9);return {mode:'x',left:{x:1,k:a},right:{x:0,k:x+a}}}
  if(L===2){if(lv<=10){const a=bR(2,3);x=bR(2,9);const b=bR(1,10);return {mode:'x',left:{x:a,k:b},right:{x:0,k:a*x+b}}}
   const a=bR(2,5);x=bR(2,15);if(lv>20&&bR(0,1)){const b=bR(1,Math.min(20,a*x-1));return {mode:'x',left:{x:a,k:-b},right:{x:0,k:a*x-b}}}
   const b=bR(1,15);return {mode:'x',left:{x:a,k:b},right:{x:0,k:a*x+b}}}
  const s=tr(4);const c=bR(1,3),a=c+bR(1,s>=2?5:3);x=s===3&&bR(0,1)?bR(-9,-1):bR(2,s>=2?20:12);
  let b=bR(1,s>=2?20:8);if(s>=1&&bR(0,1))b=-b;return {mode:'x',left:{x:a,k:b},right:{x:c,k:(a-c)*x+b}}}
 function fixAns(P){if(P.mode==='blocks')return P.left.k;// solve lx*x+lk = rx*x+rk
  return (P.right.k-P.left.k)/(P.left.x-P.right.x)}
 // ---- classic scale ----
 function classic(P,daily){let guess,weighs=0,shown=false;const blocks=P.mode==='blocks';const ans=fixAns(P);const hi=blocks?60:Math.max(30,Math.abs(ans)*2+10),lo=blocks?0:(ans<0?-30:0);
  guess=blocks?bR(0,2):Math.round(lo>=0?Math.max(1,(Math.abs(ans)+bR(3,9))*(bR(0,1)?.5:1.3)):0);if(!blocks&&guess===ans)guess++;guess=Math.max(lo,Math.min(hi,guess));
  const prompt=L4(blocks?BT.pBlocks:BT.pX);const eq=blocks?'':blEq(P.left,P.right);
  ctx.el.innerHTML=`${head()}${tbPrompt(prompt,'',eq?prompt+' '+blSpoken(P.left,P.right):'')}${eq?`<div class="tbp" style="justify-content:center"><p class="bleq" id="eq">${eq}</p></div>`:''}${scaleHTML()}
   ${stepper(()=>guess,v=>{guess=v;upd()},lo,hi,blocks?'':'x')}
   <div class="row" style="justify-content:center;margin-top:12px;gap:8px"><button class="btn pri" id="wg">${esc(L4(BT.weigh))}</button>${blocks?'':`<button class="btn" id="tot">${esc(L4(BT.totals))}</button>`}</div><div class="fb" id="fb" aria-live="polite" style="text-align:center"></div>`;
  bindHead();tbAuto(ctx,blocks?prompt:prompt+' '+blSpoken(P.left,P.right));
  const R=()=>blocks?{x:0,k:guess}:P.right,side=(s,v)=>s.x*v+s.k;
  function upd(){pans(items(P.left,blocks),items(R(),blocks));const v=$('#vl');if(v)v.textContent=(blocks?'':'x = ')+guess}
  upd();tilt(0,0);
  const vals=()=>[blocks?P.left.k:side(P.left,guess),blocks?guess:side(P.right,guess)];
  if($('#tot'))$('#tot').onclick=()=>{shown=true;const[a,b]=vals();tbFb('',T(BT.lr,a,b))};
  $('#wg').onclick=()=>{if(ctx.busy)return;weighs++;const[lv,rv]=vals();tilt(lv,rv);
   if(lv===rv){sfx('good');const msg=blocks?L4(BT.bal):T(BT.balX,guess);tbFb('ok',msg);if(pre)say(msg,lang);
    if(daily){p.blDaily=today();save()}setTimeout(()=>ctx.win(msg,weighs===1&&!shown,daily?()=>{mode='scale';round()}:round,blocks?'equality':'equations'),800)}
   else{sfx('bad');const sl=blocks?-1:P.left.x-P.right.x,up=sl&&(lv-rv)*sl<0;const m=L4(lv>rv?BT.lHeavy:BT.rHeavy)+(shown?' '+T(BT.lr,lv,rv):'')+(sl?' '+L4(blocks?(up?BT.tryMoreW:BT.tryLessW):(up?BT.tryUp:BT.tryDown)):'');tbFb('bad',m);if(pre)say(m,lang)}}}
 // ---- Mystery Bag (picture-only, spoken, 3 big answer tiles) ----
 function bag(){const lv=ctx.lvl;let L,R,ans;const date=pic('🌴'),bagI=v=>`<span class="bag">${pic('👛')}</span>`;
  if(lv<=10){ans=bR(1,6);const k=bR(1,Math.min(4,10-ans));L=bagI()+date.repeat(k);R=date.repeat(ans+k)}
  else if(lv<=20){ans=bR(2,6);L=bagI()+bagI();R=date.repeat(2*ans)}
  else{ans=bR(2,5);L=bagI()+date.repeat(ans);R=bagI()+bagI()}
  const prompt=L4(BT.pBag);let tries=0;
  ctx.el.innerHTML=`${head()}${tbPrompt(prompt)}${scaleHTML()}${choices(numOpts(ans).map(v=>({h:String(v),t:String(v),v})),i=>{const v=+$$('.blc button',ctx.el)[i].textContent;tries++;
    if(v===ans){sfx('good');const m=T(BT.bagOk,ans);tbFb('ok',m);say(m,lang);setTimeout(()=>ctx.win(m,tries===1,round,'equality'),900)}
    else{wob();const m=L4(BT.bagNo);tbFb('bad',m);if(pre)say(m,lang)}})}<div class="fb" id="fb" aria-live="polite" style="text-align:center"></div>`;
  bindHead();tbAuto(ctx,prompt);pans(L,R);tilt(0,0)}
 // ---- Market tie-in: weigh dates with 500/200/100/50 g weights ----
 function market(){const s=tier(ctx,3);const tgt=s===0?100*bR(3,10):s===1?50*bR(6,30):50*bR(10,40);const ws=s===0?[500,200,100]:[500,200,100,50];
  const fmt=g=>g>=1000&&g%500===0?`${g/1000} kg`:g>1000?`${g/1000} kg (${g} g)`:`${g} g`;const minN=(()=>{let r=tgt,n=0;[500,200,100,50].forEach(w=>{if(ws.includes(w)){n+=Math.floor(r/w);r%=w}});return n})();
  let on=[],weighs=0;const prompt=T(BT.pMarket,fmt(tgt));
  ctx.el.innerHTML=`${head()}${tbPrompt(prompt,esc(L4(BT.tapOff))+(s===2?' '+esc(L4(BT.fewest)):''))}${scaleHTML()}<div class="blops">${ws.map(w=>`<button class="btn" data-w="${w}">+ ${w} g</button>`).join('')}</div>
   <div class="row" style="justify-content:center;margin-top:12px"><button class="btn pri" id="wg">${esc(L4(BT.weigh))}</button></div><div class="fb" id="fb" aria-live="polite" style="text-align:center"></div>`;
  bindHead();tbAuto(ctx,prompt);
  const upd=()=>{pans(`<span class="blbig">${pic('🌴').repeat(Math.min(12,Math.round(tgt/100)))}</span><span class="wt g" style="background:#4E6B3A">${fmt(tgt)}</span>`,on.map((w,i)=>`<button class="wt g g${w}" data-i="${i}" style="border:0">${w}</button>`).join(''));
   $$('#pnR [data-i]',ctx.el).forEach(b=>b.onclick=()=>{on.splice(+b.dataset.i,1);sfx('tap');upd()})};
  upd();tilt(tgt,0);
  $$('[data-w]',ctx.el).forEach(b=>b.onclick=()=>{if(on.length<16){on.push(+b.dataset.w);on.sort((a,b)=>b-a);sfx('tap');upd()}});
  $('#wg').onclick=()=>{if(ctx.busy)return;weighs++;const sum=on.reduce((a,b)=>a+b,0);tilt(tgt,sum);
   if(sum===tgt){sfx('good');const few=on.length<=minN;const m=few||s<2?T(BT.mOk,fmt(tgt)):L4(BT.mFew);tbFb('ok',m);setTimeout(()=>ctx.win(m,weighs===1&&(s<2||few),round,'measurement'),800)}
   else{sfx('bad');tbFb('bad',L4(sum<tgt?BT.lHeavy:BT.rHeavy))}}}
 // ---- Shape Weights (pre-algebra with no letters) ----
 function shapes(){const s=tier(ctx,3);let rows,ask,ans;const C='c',D='d',Tt='t';const rep=(c,n)=>Array(n).fill(blShape(c)).join('');
  if(s===0){const c=bR(2,9),n=bR(2,4);if(bR(0,1)){rows=[[rep(C,n),blWts(n*c)]]}else{const k=bR(1,9);rows=[[rep(C,n)+blWts(k),blWts(n*c+k)]]}ask=C;ans=c}
  else if(s===1){const c=bR(2,6),m=bR(2,3),k=bR(1,3);rows=[[blShape(Tt),rep(C,m)],[blShape(Tt)+rep(C,k),blWts((m+k)*c)]];ask=C;ans=c}
  else{const c=bR(2,5),m=bR(2,3);const d=m*c;const t=d+c;rows=[[blShape(D),rep(C,m)],[blShape(Tt),blShape(D)+blShape(C)],[blShape(Tt)+blShape(D),blWts(t+d)]];ask=bR(0,1)?C:Tt;ans=ask===C?c:t}
  const prompt=T(BT.pShape,L4(BT.sh[ask]));let tries=0;
  ctx.el.innerHTML=`${head()}${tbPrompt(prompt)}<p style="text-align:center">${blShape(ask)}</p>${rows.map(([l,r])=>`<div class="blsc"><div class="sd">${l}</div><i>=</i><div class="sd">${r}</div></div>`).join('')}
   ${choices(numOpts(ans,4).map(v=>({h:String(v),v})),i=>{const v=+$$('.blc button',ctx.el)[i].textContent;tries++;if(v===ans){sfx('good');const m=T(BT.shOk,ans);tbFb('ok',m);setTimeout(()=>ctx.win(m,tries===1,round,'pre-algebra'),700)}else{sfx('bad');tbFb('bad',L4(BT.shNo))}})}<div class="fb" id="fb" aria-live="polite" style="text-align:center"></div>`;
  bindHead();tbAuto(ctx,prompt)}
 // ---- Heavier or Lighter? (inequalities) ----
 function heavy(){const s=tier(ctx,3);
  if(s<2){const x=bR(1,9),a=bR(1,4),b=bR(0,9);const lv=a*x+b;const d=[-bR(1,3),0,bR(1,3)][bR(0,2)];let R;if(s===0)R={x:0,k:Math.max(0,lv+d)};else{const c=bR(1,3);R={x:c,k:Math.max(0,lv+d-c*x)}}
   const Lf={x:a,k:b},rv=R.x*x+R.k,truth=lv>rv?0:lv===rv?1:2;const prompt=T(BT.pHeavy,x);
   ctx.el.innerHTML=`${head()}${tbPrompt(prompt,'',prompt+' '+blTerm(Lf)+' ? '+blTerm(R))}<div class="tbp" style="justify-content:center"><p class="bleq">${blTerm(Lf)} ? ${blTerm(R)}</p></div>${scaleHTML()}
    ${choices([BT.hL,BT.hB,BT.hR].map(o=>({h:esc(L4(o))})),i=>{tilt(lv,rv);pans(items(Lf)+`<b>x=${x}</b>`,items(R));if(i===truth){sfx('good');tbFb('ok',L4(BT.hOk));setTimeout(()=>ctx.win(L4(BT.hOk),true,round,'inequalities'),900)}
     else{sfx('bad');tbFb('bad',L4(BT.hNo));setTimeout(()=>ctx.lose(L4(BT.hNo),round),1400)}},'sm')}<div class="fb" id="fb" aria-live="polite" style="text-align:center"></div>`;
   bindHead();pans(items(Lf),items(R));tilt(0,0);return}
  const a=bR(1,4),b=bR(0,10);const bound=bR(2,8);const c=a*bound+b+(s===2?0:bR(0,a-1));const Lf={x:a,k:b},R={x:0,k:c};
  const good=new Set;for(let x=0;x<=10;x++)if(a*x+b>c)good.add(x);const pick=new Set;let tries=0;const prompt=L4(BT.pRange);
  ctx.el.innerHTML=`${head()}${tbPrompt(prompt)}<div class="tbp" style="justify-content:center"><p class="bleq">${blTerm(Lf)} &gt; ${c}</p></div>${scaleHTML()}<div class="nl">${Array.from({length:11},(_,x)=>`<button data-x="${x}">${x}</button>`).join('')}</div>
   <div class="row" style="justify-content:center;margin-top:12px"><button class="btn pri" id="ck">${esc(L4(BT.check))}</button></div><div class="fb" id="fb" aria-live="polite" style="text-align:center"></div>`;
  bindHead();pans(items(Lf),items(R));tilt(0,0);
  $$('.nl button',ctx.el).forEach(b=>b.onclick=()=>{const x=+b.dataset.x;pick.has(x)?pick.delete(x):pick.add(x);b.classList.toggle('sel');sfx('tap');pans(items(Lf)+`<b>x=${x}</b>`,items(R));tilt(a*x+b,c)});
  $('#ck').onclick=()=>{if(ctx.busy)return;tries++;const ok=pick.size===good.size&&[...good].every(x=>pick.has(x));if(ok){sfx('good');const lo=Math.min(...good);const m=T(BT.rOk,good.size?'≥ '+lo:'—');tbFb('ok',m);setTimeout(()=>ctx.win(m,tries===1,round,'inequalities'),700)}else{sfx('bad');tbFb('bad',L4(BT.rNo))}}}
 // ---- Balance Moves (al-jabr / al-muqabala); also drives chapters 1–2 of the Workshop ----
 const OPS=[['s1',1],['s5',5],['s10',10],['a1',1],['a5',5],['sx',0]];
 function apply(st,op,d){let[lx,lk,rx,rk]=st;
  if(op==='sx'){if(lx<1||rx<1)return null;return[lx-1,lk,rx-1,rk]}
  if(op[0]==='s'){const n=d;if(lk<n||rk<n)return null;return[lx,lk-n,rx,rk-n]}
  if(op[0]==='a')return[lx,lk+d,rx,rk+d];
  if(op==='dv'){if(d<2||[lx,lk,rx,rk].some(v=>v%d))return null;return[lx/d,lk/d,rx/d,rk/d]}return null}
 const solved=st=>(st[0]===1&&st[1]===0&&st[2]===0)||(st[2]===1&&st[3]===0&&st[0]===0);
 function minMoves(st){const seen=new Set([st.join()]);let fr=[st];for(let d=0;d<14;d++){const nx=[];for(const s of fr){if(solved(s))return d;
    const cand=[...OPS.map(([o,n])=>apply(s,o,n)),...[2,3,4,5,6,7,8,9].map(n=>apply(s,'dv',n))];for(const c of cand){if(!c||c[1]<-40||c[3]<-40||c[1]>200||c[3]>200)continue;const k=c.join();if(!seen.has(k)){seen.add(k);nx.push(c)}}}fr=nx}return 14}
 function genMoves(){const s=tier(ctx,4);const x=bR(2,s>=2?12:9);
  if(s===0){const b=bR(2,9);return[1,b,0,x+b]}if(s===1){const a=bR(2,3),b=bR(1,9);return[a,b,0,a*x+b]}
  if(s===2){if(bR(0,1)){const a=bR(2,4),b=bR(1,Math.min(9,a*x-1));return[a,-b,0,a*x-b]}const c=bR(1,2),a=c+bR(1,3),b=bR(1,9);return[a,b,c,(a-c)*x+b]}
  const c=bR(1,3),a=c+bR(1,4),b=(bR(0,1)?-1:1)*bR(1,9);return[a,b,c,(a-c)*x+b]}
 function moves(start,onSolved,extraTop='',after){let st=[...start],hist=[blEq({x:st[0],k:st[1]},{x:st[2],k:st[3]})],n=0;const best=minMoves(start);const prompt=L4(BT.pMoves);
  const maxD=()=>Math.max(2,Math.max(st[0],st[2],2));
  function paint(){const Ls={x:st[0],k:st[1]},Rs={x:st[2],k:st[3]};const eq=blEq(Ls,Rs);
   ctx.el.innerHTML=`${head()}${extraTop}${tbPrompt(prompt,'',prompt+' '+blSpoken(Ls,Rs))}<div class="tbp" style="justify-content:center"><p class="bleq">${eq}</p></div>${scaleHTML()}
    <div class="blh">${hist.map((h,i)=>`${i?'<span>→</span>':''}<span>${h}</span>`).join('')}</div>
    <div class="blops">${[['s1',1],['s5',5],['s10',10]].map(([o,d])=>`<button class="btn" data-o="${o}" data-d="${d}">− ${d}</button>`).join('')}<button class="btn" data-o="sx" data-d="0">− x</button>${[['a1',1],['a5',5]].map(([o,d])=>`<button class="btn" data-o="${o}" data-d="${d}">+ ${d}</button>`).join('')}</div>
    <div class="blops">${[2,3,4,5,6,7,8,9].filter(d=>d<=Math.max(maxD(),2)).map(d=>`<button class="btn" data-o="dv" data-d="${d}" title="${esc(T(BT.split,d))}">÷ ${d}</button>`).join('')}</div>
    <p class="hint" style="text-align:center"${tbLA()}>${esc(T(BT.moveN,n,best))}</p><div class="row" style="justify-content:center"><button class="btn" id="rs">${esc(L4(BT.restart))}</button></div><div class="fb" id="fb" aria-live="polite" style="text-align:center"></div>`;
   bindHead();pans(items(Ls),items(Rs));tilt(0,0);
   $$('.blops [data-o]',ctx.el).forEach(b=>{const o=b.dataset.o,d=+b.dataset.d;b.title=o==='dv'?T(BT.split,d):o==='sx'?T(BT.take,'x'):o[0]==='s'?T(BT.take,d):T(BT.add,d);b.setAttribute('aria-label',b.title);
    b.onclick=()=>{if(ctx.busy)return;const nx=apply(st,o,d);if(!nx){wob();tbFb('bad',L4(o==='dv'?BT.noSplit:BT.cant));return}st=nx;n++;sfx('whoosh');hist.push(blEq({x:st[0],k:st[1]},{x:st[2],k:st[3]}));
     if(solved(st)){paint();const xv=st[0]?st[3]:st[1];sfx('good');const m=T(BT.mvDone,xv,n,best);tbFb('ok',m);onSolved(m,n<=best)}else paint()}});
   $$('#pnL,#pnR',ctx.el).forEach(pn=>pn.onclick=()=>{wob();tbFb('bad',L4(BT.both))});
   $('#rs').onclick=()=>{st=[...start];hist=[hist[0]];paint()};after&&after()}
  paint();tbAuto(ctx,prompt)}
 // ---- Hanger Mobiles (two unknowns); also chapter 3 of the Workshop ----
 function mobile(eqs,onSolved,extraTop='',after){let a=0,b=0,tries=0;const prompt=L4(BT.pMob);
  const draw=([p1,q1,s])=>`<div class="bmob"><div class="bmbar"></div><div class="sd">${Array(p1).fill(blShape('c','a')).join('')}${Array(q1).fill(blShape('t')).join('')}</div><div class="sd">${blWts(s)}</div></div>`;
  ctx.el.innerHTML=`${head()}${extraTop}${tbPrompt(prompt)}${eqs.map(draw).join('')}<div class="blh">${eqs.map(([p1,q1,s])=>`<span>${[p1?(p1>1?p1:'')+'a':'',q1?(q1>1?q1:'')+'b':''].filter(Boolean).join(' + ')} = ${s}</span>`).join('<span>·</span>')}</div>
   <div class="row" style="justify-content:center;gap:18px;margin-top:10px;flex-wrap:wrap"><div>${blShape('c','a')} <span id="sa"></span></div><div>${blShape('t')} <span id="sb"></span></div></div>
   <div class="row" style="justify-content:center;margin-top:12px"><button class="btn pri" id="ck">${esc(L4(BT.check))}</button></div><div class="fb" id="fb" aria-live="polite" style="text-align:center"></div>`;
  const mk=(id,get,set,l)=>{const h=$(id,ctx.el);h.innerHTML=`<span class="stepper" style="display:inline-flex"><button class="btn" data-d="-1">−</button><b style="min-width:50px;text-align:center;font-size:24px">${l} = ${get()}</b><button class="btn" data-d="1">+</button></span>`;
   $$('button',h).forEach(x=>x.onclick=()=>{set(Math.max(0,Math.min(30,get()+ +x.dataset.d)));sfx('tap');$('b',h).textContent=`${l} = ${get()}`})};
  mk('#sa',()=>a,v=>a=v,'a');mk('#sb',()=>b,v=>b=v,'b');bindHead();tbAuto(ctx,prompt);after&&after();
  $('#ck').onclick=()=>{if(ctx.busy)return;tries++;if(eqs.every(([p1,q1,s])=>p1*a+q1*b===s)){sfx('good');const m=T(BT.mobOk,a,b);tbFb('ok',m);onSolved(m,tries===1)}else{sfx('bad');tbFb('bad',L4(BT.mobNo))}}}
 function genMobile(){const s=tier(ctx,3);const a=bR(2,s?9:6),b=bR(2,s?9:6);let e1,e2;
  do{e1=[bR(1,s?4:2),bR(s?1:0,s?3:1)];e2=[bR(0,s?3:2),bR(1,s?3:2)]}while(e1[0]*e2[1]-e1[1]*e2[0]===0||e1[0]+e1[1]===0||e2[0]+e2[1]===0);
  return[[e1[0],e1[1],e1[0]*a+e1[1]*b],[e2[0],e2[1],e2[0]*a+e2[1]*b]]}
 // ---- Al-Khwarizmi's Workshop: 30 fixed puzzles, 3 chapters ----
 function workshop(i){const done=p.khwDone||[];if(i==null){i=0;while(i<29&&done.includes(i))i++}const ch=i<10?0:i<20?1:2;
  const top=`<div class="tbm">${BT.ch.map((c,k)=>`<button class="chip${k===ch?' on':''}" data-ch="${k}">${esc(L4(c))}</button>`).join('')}</div>
   <p class="blk"${tbLA()}>${esc(L4(BT.kIntro))} <button class="btn sm" id="kst">${esc(L4(BT.story))}</button></p><p class="hint"${tbLA()}><b>${esc(T(BT.puz,i+1))}</b> · ${esc(L4(BT.chI[ch]))}</p>`;
  const fin=(m,first)=>{if(done.includes(i)){ctx.play('equations');const f=$('#fb');f.innerHTML=`<span${tbLA()}>${esc(L4(BT.again))}</span> <button class="btn sm pri" id="knx">${esc(L4(BT.next))}</button>`;$('#knx').onclick=()=>workshop((i+1)%30);return}
   p.khwDone=[...done,i];save();setTimeout(()=>ctx.win(m,first,()=>workshop(i<29?i+1:null),'equations'),700)};
  const bind=()=>{$$('[data-ch]',ctx.el).forEach(b=>b.onclick=()=>{const c=+b.dataset.ch;let j=c*10;while(j<c*10+9&&(p.khwDone||[]).includes(j))j++;sfx('tap');workshop(j)});
   const ks=$('#kst');if(ks)ks.onclick=()=>go('story',{id:'khwarizmi'})};
  const pz=BL_KHW[i];if(ch<2)moves(pz,fin,top,bind);else mobile(pz,fin,top,bind)}
 // ---- daily puzzle: seeded by date + band, same for the whole family band ----
 function daily(){if(p.blDaily===today()){ctx.el.innerHTML=`${head()}<p class="blk"${tbLA()}>${esc(L4(BT.dDone))}</p><div class="row" style="justify-content:center"><button class="btn pri" id="pm">${esc(L4(BT.practise))}</button></div>`;bindHead();tbAuto(ctx,L4(BT.dDone));$('#pm').onclick=()=>{mode='scale';round()};return}
  blRng=blSeed(today()+':'+ctx.L);const P=gen(ctx.L,ctx.L===0?4:15);blRng=Math.random;classic(P,true)}
 function round(){blRng=Math.random;
  if(mode==='daily')return daily();if(mode==='bag')return bag();if(mode==='market')return market();if(mode==='shape')return shapes();if(mode==='heavy')return heavy();
  if(mode==='moves')return moves(genMoves(),(m,f)=>setTimeout(()=>ctx.win(m,f,round,'equations'),700));
  if(mode==='mobile')return mobile(genMobile(),(m,f)=>setTimeout(()=>ctx.win(m,f,round,'simultaneous equations'),700));
  if(mode==='khw')return workshop();
  if(ctx.L===0&&ctx.lvl>5)return bag();
  classic(gen(ctx.L,ctx.lvl))}
 round();
}});
