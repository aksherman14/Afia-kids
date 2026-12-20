G('sudoku',{title:'Sudoku',subj:'Logic',desc:'Fill the grid so every row, column and box has each symbol once.',run(ctx){
 css('sdcss',`.sd{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));max-width:460px;margin:0 auto;border:3px solid var(--pri);border-radius:12px;overflow:hidden;touch-action:manipulation}
 .sd button{position:relative;aspect-ratio:1;border:1px solid var(--line);background:var(--card);font-weight:800;font-size:clamp(14px,4vw,24px);padding:0;display:grid;place-items:center;color:var(--ink,#313B33)}
 .sd button.giv{background:var(--soft)}.sd button.peer{background:#F4EBDA}.sd button.giv.peer{background:#E9DFC9}.sd button.same{box-shadow:inset 0 0 0 3px var(--brass)}
 .sd button.sel{background:#EBDDC4;color:#313B33}.sd button.bad{color:var(--bad)}.sd button.wr{background:#F6D9D4}
 .sd button.glow{animation:sdg .6s 4 alternate}@keyframes sdg{to{background:#F2D58A}}
 .sd button.ev::after{content:"";position:absolute;inset:16%;border-radius:50%;background:rgb(60 68 65/.13);pointer-events:none}
 .sd button.dg{background-image:linear-gradient(135deg,rgb(156 123 69/.08),rgb(156 123 69/.08))}
 .sd .br{border-right:3px solid var(--pri)}.sd .bb{border-bottom:3px solid var(--pri)}
 .sd .cg{position:absolute;top:2px;left:3px;font-size:clamp(8px,2.2vw,12px);font-weight:900;color:#8A3B2E;line-height:1}
 .sd .nt{position:absolute;inset:2px;display:grid;grid-template-columns:repeat(3,1fr);font-size:clamp(7px,1.9vw,11px);color:var(--mut);font-weight:700;line-height:1;place-items:center}
 .sd .pic,.pad .pic{width:78%;height:78%;object-fit:contain;pointer-events:none}.sd svg,.pad svg{width:70%;height:70%;pointer-events:none}
 .sd .mo{font-size:clamp(8px,2.3vw,13px);line-height:1.05;text-align:center}
 .pad{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:12px 0}.pad button{min-width:48px;height:52px;font-size:22px;touch-action:none;display:inline-grid;place-items:center}
 .pad.big button{min-width:0;width:min(76px,21vw);height:min(76px,21vw);padding:0}.pad button.on{background:var(--pri);color:#fff}
 .sdmd{text-align:center;font-size:14px;color:var(--mut);margin:0 0 8px}.sdsym{text-align:center;margin:10px auto 0;max-width:520px}.sdsym summary{cursor:pointer;font-weight:800;color:var(--mut);min-height:40px;display:inline-flex;align-items:center;gap:4px}
 .sdtabs{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:8px}.sdtabs .btn.on{background:var(--pri);color:#fff}
 .sdtip{max-width:460px;margin:0 auto 12px;border:2px solid var(--brass);border-radius:14px;padding:12px;background:var(--card)}
 .sdtip .ex{display:inline-grid;grid-auto-flow:column;gap:3px;margin:6px 0}.sdtip .ex b{width:30px;height:30px;display:grid;place-items:center;border:1px solid var(--line);border-radius:6px}.sdtip .ex b.q{background:#F2D58A}
 .sdghost{position:fixed;z-index:50;width:56px;height:56px;pointer-events:none;display:grid;place-items:center;font-size:30px;transform:translate(-50%,-50%);opacity:.85}
 .sdleg{font-size:13px;color:var(--mut);text-align:center;max-width:460px;margin:6px auto}`);
 const S={
  prompt:{en:'Each row, column and box needs every symbol once.',uz:'Har bir qator, ustun va qutida har bir belgi bir martadan boʻlsin.',ru:'В каждом ряду, столбце и блоке каждый символ — один раз.',ar:'كل صف وعمود ومربع يحتاج كل رمز مرة واحدة.'},
  promptNum:{en:'Each row, column and box needs each number from {o} to {n} once.',uz:'Har bir qator, ustun va qutida {o} dan {n} gacha har bir son bir martadan boʻlsin.',ru:'В каждом ряду, столбце и блоке — каждое число от {o} до {n} по одному разу.',ar:'كل صف وعمود ومربع يحتاج كل رقم من {o} إلى {n} مرة واحدة.'},
  promptMini:{en:'Each row needs one {w}. Each column too!',uz:'Har bir qatorda bitta {w} boʻlsin. Har bir ustunda ham!',ru:'В каждом ряду нужен один предмет «{w}». И в каждом столбце!',ar:'كل صف يحتاج {w} واحدًا. وكل عمود أيضًا!'},
  how:{en:'Tap a square, then a symbol (or drag a symbol onto a square).',uz:'Katakni, soʻng belgini bosing (yoki belgini katakka suring).',ru:'Нажми на клетку, потом на символ (или перетащи символ в клетку).',ar:'اضغط مربعًا ثم رمزًا (أو اسحب الرمز إلى المربع).'},
  erase:{en:'Erase',uz:'Oʻchirish',ru:'Стереть',ar:'مسح'},undo:{en:'Undo',uz:'Orqaga',ru:'Отменить',ar:'تراجع'},hint:{en:'Hint',uz:'Yordam',ru:'Подсказка',ar:'تلميح'},
  check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقق'},newp:{en:'New puzzle',uz:'Yangi jumboq',ru:'Новая',ar:'لغز جديد'},notes:{en:'Notes',uz:'Qaydlar',ru:'Заметки',ar:'ملاحظات'},
  pickCell:{en:'Tap a square first.',uz:'Avval katakni bosing.',ru:'Сначала выбери клетку.',ar:'اختر مربعًا أولًا.'},fixed:{en:'This square is already given — pick an empty one.',uz:'Bu katak berilgan — boʻsh katakni tanlang.',ru:'Эта клетка уже дана — выбери пустую.',ar:'هذا المربع معطى — اختر مربعًا فارغًا.'},
  allGood:{en:'All good so far!',uz:'Hozircha hammasi toʻgʻri!',ru:'Пока всё верно!',ar:'كل شيء صحيح حتى الآن!'},wrongN:{en:'{n} square(s) are not right yet — they are marked.',uz:'{n} ta katak hali notoʻgʻri — belgilandi.',ru:'Неверных клеток: {n} — они отмечены.',ar:'{n} مربعات غير صحيحة بعد — تم تعليمها.'},
  full:{en:'The board is full, but something is not right yet. Tap Check to find it.',uz:'Taxta toʻldi, lekin nimadir notoʻgʻri. Tekshirishni bosing.',ru:'Поле заполнено, но что-то не так. Нажми «Проверить».',ar:'امتلأت اللوحة لكن هناك خطأ. اضغط تحقق.'},
  hLast:{en:'{u} has only one empty square left, so it must be {v}.',uz:'{u}da faqat bitta boʻsh katak qoldi, demak u {v}.',ru:'В {u} осталась одна пустая клетка — значит, там {v}.',ar:'في {u} بقي مربع فارغ واحد، إذن هو {v}.'},
  hHidden:{en:'In {u}, {v} can only go in this square.',uz:'{u}da {v} faqat shu katakka sigʻadi.',ru:'В {u} символ {v} может стоять только здесь.',ar:'في {u} لا يمكن أن يكون {v} إلا هنا.'},
  hNaked:{en:'This square’s row, column and box already have every other symbol, so it must be {v}.',uz:'Bu katakning qatori, ustuni va qutisida boshqa barcha belgilar bor, demak u {v}.',ru:'В ряду, столбце и блоке этой клетки уже есть все другие символы — значит, здесь {v}.',ar:'صف هذا المربع وعموده ومربعه فيها كل الرموز الأخرى، إذن هو {v}.'},
  hCage:{en:'Look at the cage clue in this square: only {v} works here.',uz:'Shu katakdagi qafas shartiga qarang: faqat {v} toʻgʻri keladi.',ru:'Посмотри на подсказку области: здесь подходит только {v}.',ar:'انظر إلى رقم القفص: لا يصلح هنا إلا {v}.'},
  hWrong:{en:'This square doesn’t fit yet. Try a different symbol.',uz:'Bu katak hali mos emas. Boshqa belgini sinab koʻring.',ru:'Эта клетка пока не подходит. Попробуй другой символ.',ar:'هذا المربع غير صحيح بعد. جرّب رمزًا آخر.'},
  hFree:{en:'Here is one to help: this square is {v}.',uz:'Yordam: bu katak — {v}.',ru:'Помощь: в этой клетке {v}.',ar:'مساعدة: هذا المربع هو {v}.'},
  row:{en:'row {n}',uz:'{n}-qator',ru:'ряду {n}',ar:'الصف {n}'},col:{en:'column {n}',uz:'{n}-ustun',ru:'столбце {n}',ar:'العمود {n}'},box:{en:'this box',uz:'shu quti',ru:'этом блоке',ar:'هذا المربع'},diag:{en:'this diagonal',uz:'shu diagonal',ru:'этой диагонали',ar:'هذا القطر'},
  empty:{en:'empty',uz:'boʻsh',ru:'пусто',ar:'فارغ'},rc:{en:'row {r}, column {c}',uz:'{r}-qator, {c}-ustun',ru:'ряд {r}, столбец {c}',ar:'الصف {r}، العمود {c}'},
  solved:{en:'Solved!',uz:'Yechildi!',ru:'Решено!',ar:'تم الحل!'},again:{en:'Solved again — today’s star for this one is already yours.',uz:'Yana yechildi — bugungi yulduz allaqachon sizniki.',ru:'Снова решено — звезда за сегодня уже твоя.',ar:'حُلّت مرة أخرى — نجمة اليوم لك بالفعل.'},
  withH:{en:'with {n} hint(s)',uz:'{n} ta yordam bilan',ru:'с подсказками: {n}',ar:'مع {n} تلميح'},noH:{en:'no hints',uz:'yordamsiz',ru:'без подсказок',ar:'بلا تلميحات'},noM:{en:'no mistakes',uz:'xatosiz',ru:'без ошибок',ar:'بلا أخطاء'},
  play:{en:'Play',uz:'Oʻynash',ru:'Играть',ar:'العب'},daily:{en:'Daily puzzle',uz:'Kun jumbogʻi',ru:'Задача дня',ar:'لغز اليوم'},variants:{en:'Variants',uz:'Turlar',ru:'Варианты',ar:'أنواع'},
  dailyP:{en:'Everyone in the family gets today’s puzzle — each at their own size.',uz:'Butun oila bugungi jumboqni oladi — har kim oʻz oʻlchamida.',ru:'Вся семья решает сегодняшнюю задачу — каждый своего размера.',ar:'كل العائلة تحل لغز اليوم — كلٌّ بحجمه.'},
  streak:{en:'Daily streak',uz:'Kunlik seriya',ru:'Дней подряд',ar:'أيام متتالية'},
  gotIt:{en:'Got it',uz:'Tushundim',ru:'Понятно',ar:'فهمت'},why:{en:'Why it works',uz:'Nega ishlaydi',ru:'Почему это работает',ar:'لماذا ينجح'},
  even:{en:'Shaded squares hold even numbers; plain squares hold odd numbers.',uz:'Soyali kataklarda juft sonlar, oddiylarida toq sonlar.',ru:'В затенённых клетках чётные числа, в остальных — нечётные.',ar:'المربعات المظللة فيها أرقام زوجية، والباقية فردية.'},
  xrule:{en:'Both long diagonals also need every number once.',uz:'Ikkala katta diagonalda ham har bir son bir martadan.',ru:'На обеих длинных диагоналях тоже каждое число по разу.',ar:'القطران الطويلان أيضًا يحتاجان كل رقم مرة.'},
  jrule:{en:'The thick-lined shapes work like boxes: each needs every number once.',uz:'Qalin chiziqli shakllar quti kabi: har birida har bir son bir martadan.',ru:'Фигуры с толстыми линиями — как блоки: в каждой каждое число по разу.',ar:'الأشكال ذات الخطوط السميكة مثل المربعات: كل رقم مرة.'},
  krule:{en:'Red-edged cages: the numbers inside add up to the small clue, and never repeat in a cage.',uz:'Qizil qafaslar: ichidagi sonlar yigʻindisi kichik songa teng va takrorlanmaydi.',ru:'Красные области: сумма чисел внутри равна подсказке, числа не повторяются.',ar:'الأقفاص الحمراء: مجموع الأرقام داخلها يساوي الرقم الصغير، دون تكرار.'},
  kkrule:{en:'KenKen: no number repeats in a row or column. Each cage’s numbers make its clue with the sign shown (+ − × ÷).',uz:'KenKen: qator va ustunda son takrorlanmaydi. Qafasdagi sonlar koʻrsatilgan amal bilan shartni beradi (+ − × ÷).',ru:'KenKen: в ряду и столбце числа не повторяются. Числа в каждой области дают подсказку с указанным знаком (+ − × ÷).',ar:'كين كين: لا يتكرر رقم في صف أو عمود. أرقام كل قفص تعطي الرقم بالعملية المبيّنة (+ − × ÷).'},
  vX:{en:'Diagonal X',uz:'Diagonal X',ru:'Диагональ X',ar:'قطري X'},vEO:{en:'Even/Odd',uz:'Juft/Toq',ru:'Чёт/Нечет',ar:'زوجي/فردي'},vK:{en:'Killer-lite',uz:'Killer-lite',ru:'Киллер-лайт',ar:'كيلر الخفيف'},vJ:{en:'Jigsaw',uz:'Jigsaw',ru:'Пазл',ar:'أحجية'},vKK:{en:'KenKen',uz:'KenKen',ru:'КенКен',ar:'كين كين'},
  making:{en:'Making a puzzle…',uz:'Jumboq tayyorlanmoqda…',ru:'Готовлю головоломку…',ar:'أُعدّ اللغز…'},digits:{en:'Digits',uz:'Raqamlar',ru:'Цифры',ar:'الأرقام'},
 };
 const t=(k,o={})=>{let s=L4(S[k]);for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
 const DIFF=[{en:'Mini',uz:'Mini',ru:'Мини',ar:'صغير'},{en:'Gentle',uz:'Yengil',ru:'Лёгкая',ar:'لطيف'},{en:'Easy',uz:'Oson',ru:'Простая',ar:'سهل'},{en:'Medium',uz:'Oʻrta',ru:'Средняя',ar:'متوسط'},{en:'Hard',uz:'Qiyin',ru:'Сложная',ar:'صعب'}];
 const TIPS=[
  {lv:1,k:'last',t:{en:'Last square: look for a row, column or box with only one empty square. Only one symbol is missing — that is the answer!',uz:'Oxirgi katak: faqat bitta boʻsh katagi bor qator, ustun yoki qutini toping. Bitta belgi yetishmaydi — javob shu!',ru:'Последняя клетка: найди ряд, столбец или блок с одной пустой клеткой. Не хватает одного символа — это и есть ответ!',ar:'المربع الأخير: ابحث عن صف أو عمود أو مربع فيه خانة فارغة واحدة. ينقص رمز واحد — هو الجواب!'},ex:[1,2,0,4],a:3},
  {lv:6,k:'hidden',t:{en:'Only place: pick one symbol and one row. If every other square in that row is blocked for it, it goes in the one place left.',uz:'Yagona joy: bitta belgi va bitta qatorni tanlang. Qolgan kataklar unga yopiq boʻlsa, u qolgan yagona joyga tushadi.',ru:'Единственное место: возьми символ и ряд. Если все остальные клетки для него закрыты, он идёт в оставшуюся.',ar:'المكان الوحيد: اختر رمزًا وصفًا. إذا كانت كل الخانات الأخرى ممنوعة عليه، فمكانه الخانة الباقية.'},ex:[0,0,3,0],a:3},
  {lv:12,k:'box',t:{en:'Box scan: look across the rows and down the columns that pass through a box. They show where a symbol cannot go inside it.',uz:'Qutini koʻzdan kechirish: qutidan oʻtuvchi qator va ustunlarga qarang. Ular belgining qayerga tusha olmasligini koʻrsatadi.',ru:'Осмотр блока: посмотри на ряды и столбцы, проходящие через блок. Они показывают, куда символ поставить нельзя.',ar:'مسح المربع: انظر إلى الصفوف والأعمدة المارّة بالمربع. تُظهر أين لا يمكن وضع الرمز.'},ex:[2,0,0,1],a:4},
  {lv:18,k:'pairs',t:{en:'Pairs: if two squares in a row can only be the same two symbols, those two symbols are used up — cross them out everywhere else in that row.',uz:'Juftliklar: qatordagi ikki katakka faqat bir xil ikki belgi tushsa, bu belgilar band — qatorning boshqa joylarida ularni chizib tashlang.',ru:'Пары: если две клетки ряда могут быть только одними и теми же двумя символами, эти символы заняты — вычеркни их в остальных клетках ряда.',ar:'الأزواج: إذا كان مربعان في صف لا يقبلان إلا الرمزين نفسيهما، فهما محجوزان — احذفهما من باقي الصف.'},ex:[0,0,1,2],a:0},
  {lv:24,k:'notes',t:{en:'Notes: in big grids, write small possible symbols in each square. When a square has just one note left, that is the answer.',uz:'Qaydlar: katta jadvalda har katakka mumkin boʻlgan belgilarni kichik yozing. Bitta qayd qolsa — javob shu.',ru:'Заметки: в больших сетках пиши мелкие варианты в клетках. Когда остаётся одна заметка — это ответ.',ar:'الملاحظات: في الشبكات الكبيرة اكتب الرموز الممكنة صغيرة. إذا بقيت ملاحظة واحدة فهي الجواب.'},ex:[0,0,0,0],a:0},
 ];
 // ----- symbol sets (stickers only via pic(); no animals, no sacred items) -----
 const W=(en,uz,ru,ar)=>({en,uz,ru,ar});
 const SHP=['<circle cx="12" cy="12" r="9"/>','<rect x="3.5" y="3.5" width="17" height="17" rx="2"/>','<path d="M12 3l9.5 17h-19z"/>','<path d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/>','<path d="M12 2l9 10-9 10-9-10z"/>','<path d="M12 21s-8.5-5.3-8.5-11A4.6 4.6 0 0 1 12 7.3 4.6 4.6 0 0 1 20.5 10c0 5.7-8.5 11-8.5 11z"/>','<path d="M7 3.5h10l5 8.5-5 8.5H7l-5-8.5z"/>','<path d="M12 2.5l9.5 7-3.6 11.2H6.1L2.5 9.5z"/>','<ellipse cx="12" cy="12" rx="10" ry="6.5"/>'];
 const SHC=['#9C7B45','#6E7F4F','#3F7F86','#B0413E','#6B5B8C','#2F4E6B','#C27C2C','#4F6B3A','#8A6A5B'];
 const SETS={
  fruit:{nm:W('Fruit','Mevalar','Фрукты','فواكه'),e:['🍎','🍇','🍊','🍌','🍋','🍉','🌴','🍯','🧀'],w:[W('apple','olma','яблоко','تفاحة'),W('grapes','uzum','виноград','عنب'),W('orange','apelsin','апельсин','برتقالة'),W('banana','banan','банан','موزة'),W('lemon','limon','лимон','ليمونة'),W('watermelon','tarvuz','арбуз','بطيخة'),W('dates','xurmo','финики','تمر'),W('honey','asal','мёд','عسل'),W('cheese','pishloq','сыр','جبن')]},
  garden:{nm:W('Garden','Bogʻ','Сад','حديقة'),e:['🌹','🌸','🌳','☁','🌲','💧','🍄','⭐','☂'],w:[W('rose','atirgul','роза','وردة'),W('flower','gul','цветок','زهرة'),W('tree','daraxt','дерево','شجرة'),W('cloud','bulut','облако','غيمة'),W('fir tree','archa','ель','صنوبرة'),W('drop','tomchi','капля','قطرة'),W('mushroom','qoʻziqorin','гриб','فطر'),W('star','yulduz','звезда','نجمة'),W('umbrella','soyabon','зонт','مظلة')]},
  things:{nm:W('Things','Narsalar','Вещи','أشياء'),e:['🪁','⚽','🎈','🎁','📦','✏','📚','🏮','🪀'],w:[W('kite','varrak','воздушный змей','طائرة ورقية'),W('ball','toʻp','мяч','كرة'),W('balloon','shar','шарик','بالون'),W('gift','sovgʻa','подарок','هدية'),W('box','quti','коробка','صندوق'),W('pencil','qalam','карандаш','قلم'),W('books','kitoblar','книги','كتب'),W('lantern','fonar','фонарь','فانوس'),W('yo-yo','yo-yo','йо-йо','يويو')]},
  shapes:{nm:W('Shapes','Shakllar','Фигуры','أشكال'),w:[W('circle','doira','круг','دائرة'),W('square','kvadrat','квадрат','مربع'),W('triangle','uchburchak','треугольник','مثلث'),W('star','yulduz','звезда','نجمة'),W('diamond','romb','ромб','معيّن'),W('heart','yurak','сердце','قلب'),W('hexagon','oltiburchak','шестиугольник','سداسي'),W('pentagon','beshburchak','пятиугольник','خماسي'),W('oval','oval','овал','بيضاوي')]},
  abc:{nm:W('Letters','Harflar','Буквы','حروف'),L:{en:'ABCDEFGHI'.split(''),uz:'ABDEFGHIJ'.split(''),ru:'АБВГДЕЖЗИ'.split(''),ar:'ابتثجحخدذ'.split('')}},
  arabic:{nm:W('Arabic letters','Arab harflari','Арабские буквы','الحروف العربية'),L:'ابتثجحخدذ'.split(''),nmAr:['ألف','باء','تاء','ثاء','جيم','حاء','خاء','دال','ذال']},
  months:{nm:W('Islamic months','Hijriy oylar','Исламские месяцы','الأشهر الهجرية'),w:[W('Muharram','Muharram','Мухаррам','محرم'),W('Safar','Safar','Сафар','صفر'),W('Rabiʻ al-Awwal','Rabiul avval','Раби аль-авваль','ربيع الأول'),W('Rabiʻ al-Thani','Rabiul oxir','Раби ас-сани','ربيع الآخر'),W('Jumada al-Ula','Jumodul avval','Джумада аль-уля','جمادى الأولى'),W('Jumada al-Akhira','Jumodul oxir','Джумада аль-ахира','جمادى الآخرة'),W('Rajab','Rajab','Раджаб','رجب'),W('Shaʻban','Shaʼbon','Шаабан','شعبان'),W('Ramadan','Ramazon','Рамадан','رمضان')],
   sh:{en:['Muh','Saf','Rab I','Rab II','Jum I','Jum II','Raj','Sha','Ram'],uz:['Muh','Saf','Rab I','Rab II','Jum I','Jum II','Raj','Sha','Ram'],ru:['Мух','Саф','Раб I','Раб II','Джу I','Джу II','Рдж','Шаб','Рам'],ar:['محرم','صفر','ربيع١','ربيع٢','جمادى١','جمادى٢','رجب','شعبان','رمضان']}},
  num:{nm:W('Numbers','Sonlar','Числа','أرقام')},
 };
 const lang=curLang(),LA=langAttr(),p=ctx.p,g=prog(p,ctx.id),pre=isPreReader(p);
 const age=p.age!=null?p.age:(p.grade!=null?p.grade+6:8);
 const EAD='٠١٢٣٤٥٦٧٨٩',ead=()=>lang==='ar'&&g.ead!==false;
 const dg=v=>ead()?String(v).replace(/\d/g,d=>EAD[d]):String(v);
 const today=dayKey(p);
 // ----- RNG (seeded for the Daily puzzle) -----
 let R=Math.random;const seeded=s=>{let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let q=Math.imul(a^a>>>15,1|a);q=q+Math.imul(q^q>>>7,61|q)^q;return((q^q>>>14)>>>0)/4294967296}};
 const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const hash=s=>{let h=2166136261;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
 const pop=m=>{let c=0;while(m){m&=m-1;c++}return c},low=m=>31-Math.clz32(m&-m);
 // ----- model: units, peers, regions, cages, parity -----
 const JIG='AAABBBAACCBBDACCBEDDCCEEDDFFEEDFFFFE';
 function jigLayout(){let L=[...Array(6)].map((_,r)=>JIG.slice(r*6,r*6+6).split(''));const k=Math.floor(R()*8);for(let i=0;i<k%4;i++)L=L[0].map((_,c)=>L.map(row=>row[c]).reverse());if(k>=4)L=L.map(r=>r.reverse());return L.flat().map(ch=>ch.charCodeAt(0)-65)}
 function model(n,br,bc,o={}){const NN=n*n,units=[],reg=new Array(NN).fill(-1);
  for(let r=0;r<n;r++)units.push({k:'row',i:r,c:[...Array(n).keys()].map(c=>r*n+c)});
  for(let c=0;c<n;c++)units.push({k:'col',i:c,c:[...Array(n).keys()].map(r=>r*n+c)});
  if(o.jig){o.jig.forEach((x,i)=>reg[i]=x)}else if(br){for(let i=0;i<NN;i++){const r=Math.floor(i/n),c=i%n;reg[i]=Math.floor(r/br)*(n/bc)+Math.floor(c/bc)}}
  if(reg[0]>=0)for(let k=0;k<n;k++)units.push({k:'box',i:k,c:reg.map((x,i)=>x===k?i:-1).filter(i=>i>=0)});
  if(o.diag){units.push({k:'diag',i:0,c:[...Array(n).keys()].map(i=>i*n+i)});units.push({k:'diag',i:1,c:[...Array(n).keys()].map(i=>i*n+n-1-i)})}
  const peers=[...Array(NN)].map(()=>new Set());units.forEach(U=>U.c.forEach(a=>U.c.forEach(b=>{if(a!==b)peers[a].add(b)})));
  return{n,br,bc,reg,units,peers:peers.map(s=>[...s]),full:((1<<(n+1))-2),diag:!!o.diag,jig:!!o.jig,cages:null,cageOf:null,par:null,kk:!!o.kk}}
 function setCages(M,cages){M.cages=cages;M.cageOf=new Array(M.n*M.n).fill(-1);cages.forEach((C,k)=>C.cells.forEach(i=>M.cageOf[i]=k))}
 function cageOK(M,b,k,i,v){const C=M.cages[k];let s=0,pr=1,e=0;const a=[];for(const c of C.cells){const x=c===i?v:b[c];if(!x)e++;else{s+=x;pr*=x;a.push(x)}}
  if(C.dist&&new Set(a).size<a.length)return false;const n=M.n;
  switch(C.op){case'+':return e?s+e<=C.t&&s+e*n>=C.t:s===C.t;case'×':return e?C.t%pr===0:pr===C.t;case'−':return e?true:Math.abs(a[0]-a[1])===C.t;case'÷':return e?true:Math.max(...a)/Math.min(...a)===C.t;case'=':return v===C.t}return true}
 function cand(M,b,i){let m=M.full;for(const q of M.peers[i])if(b[q])m&=~(1<<b[q]);
  if(M.par&&M.par[i]){let pm=0;for(let v=1;v<=M.n;v++)if((v%2===0)===(M.par[i]===2))pm|=1<<v;m&=pm}
  if(M.cageOf&&M.cageOf[i]>=0){let mm=0;for(let v=1;v<=M.n;v++)if(m&(1<<v)&&cageOK(M,b,M.cageOf[i],i,v))mm|=1<<v;m=mm}return m}
 function solveAll(M,b0,lim,rand){const b=b0.slice(),NN=M.n*M.n,out=[];let nodes=0;
  const rec=()=>{if(++nodes>400000)return;let best=-1,bm=0,bc=99;for(let i=0;i<NN;i++){if(b[i])continue;const m=cand(M,b,i),c=pop(m);if(c<bc){bc=c;best=i;bm=m;if(!c)return}}
   if(best<0){out.push(b.slice());return}const vs=[];for(let v=1;v<=M.n;v++)if(bm&(1<<v))vs.push(v);if(rand)shuf(vs);
   for(const v of vs){b[best]=v;rec();b[best]=0;if(out.length>=lim||nodes>400000)return}};rec();return nodes>400000&&out.length<lim?out.concat([null]):out}
 const unique=(M,b)=>{const r=solveAll(M,b,2);return r.length===1&&r[0]};
 // technique-graded logical solver: 1 = naked singles, 2 = + hidden singles, 3 = + naked pairs
 function logic(M,b0,lvl){const b=b0.slice(),NN=M.n*M.n,c=b.map((x,i)=>x?0:cand(M,b,i));
  const put=(i,v)=>{b[i]=v;c[i]=0;for(const q of M.peers[i])c[q]&=~(1<<v)};
  for(let guard=0;guard<500;guard++){let pr=false;
   for(let i=0;i<NN;i++)if(!b[i]){if(!c[i])return false;if(pop(c[i])===1){put(i,low(c[i]));pr=true}}
   if(pr)continue;
   if(lvl>=2)for(const U of M.units){for(let v=1;v<=M.n;v++){let at=-1,k=0;for(const i of U.c){if(b[i]===v){k=-99;break}if(!b[i]&&c[i]&(1<<v)){k++;at=i}}if(k===1){put(at,v);pr=true}}}
   if(pr)continue;
   if(lvl>=3)for(const U of M.units){const pr2=U.c.filter(i=>!b[i]&&pop(c[i])===2);for(let x=0;x<pr2.length;x++)for(let y=x+1;y<pr2.length;y++)if(c[pr2[x]]===c[pr2[y]]){const mk=c[pr2[x]];for(const o of U.c)if(o!==pr2[x]&&o!==pr2[y]&&!b[o]&&c[o]&mk){c[o]&=~mk;pr=true}}}
   if(!pr)break}
  return b.every(x=>x)}
 // ----- generators -----
 function dig(M,sol,holes,tech,givensKeep){const NN=M.n*M.n,b=sol.slice();let h=0;const t0=performance.now();
  for(const i of shuf([...Array(NN).keys()])){if(h>=holes||performance.now()-t0>700)break;if(givensKeep&&givensKeep.has(i))continue;const k=b[i];b[i]=0;
   if((tech&&!logic(M,b,tech))||!unique(M,b))b[i]=k;else h++}return b}
 function classic(n,holes,tech,o={}){const[br,bc]=n===4?[2,2]:n===6?[2,3]:[3,3];let best=null;
  for(let a=0;a<4;a++){const M=model(n,br,bc,{diag:o.diag,jig:o.jig?jigLayout():null});const sol=solveAll(M,new Array(n*n).fill(0),1,true)[0];if(!sol)continue;
   if(o.par)M.par=sol.map(v=>v%2?1:2);
   const b=dig(M,sol,holes,tech);const h=b.filter(x=>!x).length;if(!best||h>best.h)best={M,sol,b,h};if(h>=holes)break}
  return best}
 function cagePartition(n,sizes){const NN=n*n,own=new Array(NN).fill(-1),cages=[];
  for(const s of shuf([...Array(NN).keys()])){if(own[s]>=0)continue;const want=sizes();const cells=[s];own[s]=cages.length;
   while(cells.length<want){const fr=[];for(const c of cells){const r=Math.floor(c/n),cc=c%n;[[r-1,cc],[r+1,cc],[r,cc-1],[r,cc+1]].forEach(([y,x])=>{if(y>=0&&y<n&&x>=0&&x<n&&own[y*n+x]<0)fr.push(y*n+x)})}if(!fr.length)break;const nx=fr[Math.floor(R()*fr.length)];own[nx]=cages.length;cells.push(nx)}
   cages.push({cells:cells.sort((a,b)=>a-b)})}return cages}
 function fixUnique(M,b,sol){for(let k=0;k<40;k++){const r=solveAll(M,b,2);if(r.length===1&&r[0])return b;const alt=r.find(x=>x&&x.some((v,i)=>v!==sol[i]))||null;const diff=alt?[...alt.keys()].filter(i=>!b[i]&&alt[i]!==sol[i]):[...b.keys()].filter(i=>!b[i]);const i=diff[Math.floor(R()*diff.length)];b[i]=sol[i]}return b}
 function killer(n,tier){const M=model(n,2,3);const sol=solveAll(M,new Array(n*n).fill(0),1,true)[0];
  setCages(M,cagePartition(n,()=>R()<.6?2:3).map(C=>({...C,op:'+',dist:true,t:C.cells.reduce((s,i)=>s+sol[i],0)})));
  return{M,sol,b:dig(M,sol,[24,27,30,33][tier]||27,0)}}
 function kenken(n,tier){const M=model(n,0,0,{kk:true});const sol=solveAll(M,new Array(n*n).fill(0),1,true)[0];
  const ops=tier===0?['+','−']:['+','−','×','÷'];
  setCages(M,cagePartition(n,()=>{const x=R();return x<.06?1:x<.55?2:x<.9?3:4}).map(C=>{const v=C.cells.map(i=>sol[i]);let op,tt;
   if(v.length===1){op='=';tt=v[0]}else if(v.length===2){const hi=Math.max(...v),lo=Math.min(...v);const can=ops.filter(o=>o!=='÷'||hi%lo===0);op=can[Math.floor(R()*can.length)];tt=op==='+'?hi+lo:op==='−'?hi-lo:op==='×'?hi*lo:hi/lo}
   else{op=ops.includes('×')&&R()<.4?'×':'+';tt=op==='+'?v.reduce((a,b)=>a+b,0):v.reduce((a,b)=>a*b,1)}return{...C,op,t:tt}}));
  const b=fixUnique(M,new Array(n*n).fill(0),sol);return{M,sol,b}}
 // ----- difficulty ladder: band (ctx.L) x level tier (ctx.lvl) -----
 const lt=()=>{const l=ctx.lvl||1;return l<=5?0:l<=12?1:l<=20?2:3};
 const LAD=[
  [{n:4,h:4,tc:1,d:0,pics:1},{n:4,h:7,tc:2,d:0,pics:1},{n:4,h:8,tc:2,d:1},{n:4,h:10,tc:2,d:1}],
  [{n:4,h:10,tc:2,d:1},{n:6,h:14,tc:2,d:1},{n:6,h:18,tc:2,d:2},{n:6,h:22,tc:2,d:3}],
  [{n:6,h:20,tc:2,d:2},{n:9,h:43,tc:1,d:1},{n:9,h:49,tc:2,d:2},{n:9,h:53,tc:3,d:3}],
  [{n:9,h:49,tc:2,d:2},{n:9,h:53,tc:3,d:3},{n:9,h:56,tc:3,d:4},{n:9,h:57,tc:3,d:4}]];
 const spec=()=>{const s={...LAD[ctx.L||0][lt()]};if(pre&&lt()===0)s.h=3;return s};
 const canVar=age>=12||ctx.L>=2||p.role==='parent';
 let mode=g.smode&&(g.smode!=='var'||canVar)?g.smode:'play',vk=g.svk||'kk',st=null,sel=null,notesOn=false,dragV=null;
 const defTheme=()=>pre||(ctx.L===0&&lt()<2)?'fruit':'num';
 // ----- symbols -----
 const theme=()=>st.kind!=='classic'?'num':st.theme;
 function word(v){const th=theme();if(!v)return t('empty');const s=SETS[th];
  if(th==='num')return String(v);if(th==='abc')return s.L[lang][v-1];if(th==='arabic')return s.L[v-1];return L4(s.w[v-1])}
 function symHTML(v,pad){if(!v)return'';const th=theme();const s=SETS[th];
  if(th==='num')return dg(v);
  if(th==='fruit'||th==='garden'||th==='things')return pic(s.e[v-1]);
  if(th==='shapes')return `<svg viewBox="0 0 24 24" fill="${SHC[v-1]}" aria-hidden="true">${SHP[v-1]}</svg>`;
  if(th==='abc')return `<span${lang==='ar'?' dir="rtl" lang="ar"':''}>${s.L[lang][v-1]}</span>`;
  if(th==='arabic')return `<span dir="rtl" lang="ar" style="font-size:1.15em">${s.L[v-1]}</span>`;
  if(th==='months')return pad?`<span class="mo"${LA}>${esc(s.sh[lang][v-1])}<br><small>${dg(v)}</small></span>`:`<span class="mo"${LA}>${esc(s.sh[lang][v-1])}</span>`;return String(v)}
 function sayV(v){const th=theme();if(th==='arabic')return say(SETS.arabic.nmAr[v-1],'ar');if(th==='abc')return say(SETS.abc.L[lang][v-1],lang);if(th!=='num'&&(pre||age<8||th==='months'))say(word(v),lang)}
 // ----- round setup -----
 function round(){g.smode=mode;save();sel=null;notesOn=false;
  ctx.el.innerHTML=`<p class="hint" style="text-align:center"${LA}>${t('making')}</p>`;
  setTimeout(build,20)}
 function build(){let P,kind='classic',sp=spec(),daily=false;
  if(mode==='daily'){daily=true;R=seeded(hash(today+':'+sp.n))}
  try{
   if(mode==='var'&&canVar){const tr=lt();kind=vk;
    if(vk==='kk'){const n=[4,4,5,6][tr];P=kenken(n,tr);sp={n,d:[1,2,3,4][tr]}}
    else if(vk==='k'){P=killer(6,tr);sp={n:6,d:[2,3,3,4][tr]}}
    else if(vk==='j'){P=classic(6,[16,19,21,23][tr],0,{jig:1});sp={n:6,d:[2,2,3,4][tr]}}
    else if(vk==='x'){const n=tr<2?6:9;P=classic(n,n===6?[18,22][tr]:[50,55][tr-2],0,{diag:1});sp={n,d:[2,3,3,4][tr]}}
    else{const n=tr<2?6:9;P=classic(n,n===6?[24,27][tr]:[58,62][tr-2],0,{par:1});sp={n,d:[2,3,3,4][tr]}}}
   else P=classic(sp.n,sp.h,sp.tc)}
  finally{R=Math.random}
  const th=kind==='classic'?(g.stheme&&ok4(g.stheme,sp.n)?g.stheme:(sp.pics?'fruit':defTheme())):'num';
  st={...P,n:sp.n,d:sp.d,kind,theme:ok4(th,sp.n)?th:'num',daily,giv:P.b.map(x=>!!x),b:P.b.slice(),notes:new Array(sp.n*sp.n).fill(0),hist:[],hints:0,mist:0,wr:new Set(),glow:-1};
  draw();if(pre)setTimeout(()=>say(promptText(),lang),300)}
 const ok4=(th,n)=>th==='num'||th==='abc'||th==='arabic'||(th==='months'?n<=9:!!SETS[th]);
 function promptText(){if(st.kind==='kk')return t('kkrule');if(st.kind==='k')return t('krule');if(st.kind==='j')return t('jrule');if(st.kind==='x')return t('promptNum',{n:dg(st.n),o:dg(1)})+' '+t('xrule');if(st.kind==='eo')return t('promptNum',{n:dg(st.n),o:dg(1)})+' '+t('even');
  if(pre||st.n===4&&theme()!=='num')return t('promptMini',{w:word(1)});return theme()==='num'?t('promptNum',{n:dg(st.n),o:dg(1)}):t('prompt')}
 // ----- drawing (board built once per puzzle; refresh() patches cells) -----
 const MDESC={play:{en:'A new puzzle that grows with your level.',uz:'Darajangizga mos yangi jumboq.',ru:'Новая задача по твоему уровню.',ar:'لغز جديد يناسب مستواك.'},daily:{en:'One puzzle a day for the whole family — each at their own size.',uz:'Butun oila uchun kuniga bitta jumboq — har kim oʻz oʻlchamida.',ru:'Одна задача в день для всей семьи — каждому своего размера.',ar:'لغز واحد يوميًا لكل العائلة — كلٌّ بحجمه.'},var:{en:'Sudoku with an extra rule: pick one below.',uz:'Qoʻshimcha qoidali sudoku: quyidan birini tanlang.',ru:'Судоку с дополнительным правилом: выбери ниже.',ar:'سودوكو بقاعدة إضافية: اختر واحدًا بالأسفل.'}};
 const SYMW={en:'Symbols',uz:'Belgilar',ru:'Символы',ar:'الرموز'};
 function tabs(){return `<div class="sdtabs">${[['play','play'],['daily','daily'],...(canVar?[['var','variants']]:[])].map(([m,k])=>`<button class="btn sm ${mode===m?'on':''}" data-m="${m}">${t(k)}</button>`).join('')}</div>
  ${!pre&&(canVar||mode!=='play')?`<p class="sdmd"${LA}>${esc(L4(MDESC[mode]))}</p>`:''}
  ${mode==='var'?`<div class="sdtabs">${[['kk','vKK'],['k','vK'],['j','vJ'],['x','vX'],['eo','vEO']].map(([k,s])=>`<button class="btn sm ${vk===k?'on':''}" data-v="${k}">${t(s)}</button>`).join('')}</div>`:''}`}
 // the symbol skins used to fill a whole row above the board; now one folded picker under the buttons
 function themeRow(){if(st.kind!=='classic')return'';const ks=Object.keys(SETS).filter(k=>ok4(k,st.n));if(ks.length<2&&lang!=='ar')return'';
  return `<details class="sdsym"><summary${LA}>🎨 ${esc(L4(SYMW))}: ${esc(L4(SETS[theme()].nm))}</summary><div class="sdtabs" style="margin-top:8px">${ks.map(k=>`<button class="btn sm ${theme()===k?'on':''}" data-th="${k}"${LA}>${esc(L4(SETS[k].nm))}</button>`).join('')}${lang==='ar'?`<button class="btn sm" id="ead">${ead()?'123':'١٢٣'}</button>`:''}</div></details>`}
 function tipCard(){if(!g.swins)return'';g.tips=g.tips||[];const tp=TIPS.find(x=>(ctx.lvl||1)>=x.lv&&!g.tips.includes(x.k));if(!tp)return'';
  return `<div class="sdtip" id="tip"${LA}><b>💡 ${t('why')}</b><div class="ex" aria-hidden="true">${tp.ex.map(x=>`<b class="${x?'':'q'}">${x?dg(x):'?'}</b>`).join('')}</div><p style="margin:4px 0">${esc(L4(tp.t))}</p><div class="row">${sayBtn(L4(tp.t),lang,L4(TB_LISTEN))}<button class="btn sm pri" id="tipok" data-k="${tp.k}">${t('gotIt')}</button></div></div>`}
 function draw(){const{n}=st;const el=ctx.el;
  el.innerHTML=`${tabs()}${tipCard()}${mode==='daily'?`<p class="hint" style="text-align:center"${LA}>${esc(t('dailyP'))}${g.sstreak?` · ${t('streak')}: ${g.sstreak}`:''}</p>`:''}
  <div class="row" style="justify-content:center"><p class="prompt" style="margin:0"${LA}>${esc(promptText())}</p>${sayBtn(promptText(),lang,L4(TB_LISTEN))}<span class="pill">${n}×${n} · ${esc(L4(DIFF[st.d]||DIFF[0]))}</span></div>
  <div class="sd" id="sd" style="--n:${n};margin-top:10px" role="grid">${st.b.map((_,i)=>`<button data-i="${i}" role="gridcell"></button>`).join('')}</div>
  ${st.theme==='months'&&st.kind==='classic'?`<p class="sdleg"${LA}>${SETS.months.w.slice(0,n).map((w,i)=>`${dg(i+1)}. ${esc(L4(w))}`).join(' · ')}</p>`:''}
  <div class="pad ${pre||n===4?'big':''}" id="pad">${[...Array(n).keys()].map(k=>`<button class="btn" data-pv="${k+1}" aria-label="${esc(word(k+1))}">${symHTML(k+1,1)}</button>`).join('')}<button class="btn" data-pv="0" aria-label="${t('erase')}">⌫</button></div>
  <div class="row" style="justify-content:center"><button class="btn sm" id="sun">↶ ${t('undo')}</button><button class="btn sm" id="shn">💡 ${t('hint')}</button><button class="btn sm" id="sck">✓ ${t('check')}</button>${n>=6?`<button class="btn sm" id="snt" aria-pressed="false">✎ ${t('notes')}</button>`:''}<button class="btn sm" id="snw">${t('newp')}</button></div>
  <div class="fb" id="fb" aria-live="polite" style="text-align:center"${LA}></div>${themeRow()}${pre?'':`<p class="hint" style="text-align:center"${LA}>${esc(t('how'))}</p>`}`;
  // static cell decoration (regions, cages, parity, diagonals)
  const M=st.M;$$('#sd button',el).forEach(b=>{const i=+b.dataset.i,r=Math.floor(i/n),c=i%n;
   if(M.reg[0]>=0){if(c<n-1&&M.reg[i]!==M.reg[i+1])b.classList.add('br');if(r<n-1&&M.reg[i]!==M.reg[i+n])b.classList.add('bb')}
   if(M.cageOf){const k=M.cageOf[i],col=st.kind==='kk'?'#313B33':'#B0413E',w=st.kind==='kk'?3:2;const sh=[];if(c===0||M.cageOf[i-1]!==k)sh.push(`inset ${w}px 0 0 ${col}`);if(c===n-1||M.cageOf[i+1]!==k)sh.push(`inset -${w}px 0 0 ${col}`);if(r===0||M.cageOf[i-n]!==k)sh.push(`inset 0 ${w}px 0 ${col}`);if(r===n-1||M.cageOf[i+n]!==k)sh.push(`inset 0 -${w}px 0 ${col}`);b.dataset.sh=sh.join(',')}
   if(M.par&&M.par[i]===2)b.classList.add('ev');if(M.diag&&(r===c||r+c===n-1))b.classList.add('dg');
   b.onclick=()=>pickCell(i);b.onkeydown=e=>keyNav(e,i)});
  $$('[data-m]',el).forEach(b=>b.onclick=()=>{if(b.dataset.m!==mode){mode=b.dataset.m;round()}});
  $$('[data-v]',el).forEach(b=>b.onclick=()=>{vk=b.dataset.v;g.svk=vk;round()});
  $$('[data-th]',el).forEach(b=>b.onclick=()=>{st.theme=b.dataset.th;g.stheme=st.theme;save();draw();const d=$('.sdsym',ctx.el);if(d)d.open=true});
  if($('#ead'))$('#ead').onclick=()=>{g.ead=!ead();save();draw()};
  if($('#tipok'))$('#tipok').onclick=e=>{g.tips.push(e.target.dataset.k);save();$('#tip').remove()};
  $$('#pad button',el).forEach(bindPad);
  $('#sun').onclick=undo;$('#shn').onclick=hint;$('#sck').onclick=check;$('#snw').onclick=()=>{sfx('tap');round()};
  if($('#snt'))$('#snt').onclick=()=>{notesOn=!notesOn;$('#snt').classList.toggle('on',notesOn);$('#snt').setAttribute('aria-pressed',notesOn);sfx('tap')};
  if(pre&&sel==null){const nx=nextEasy();if(nx>=0){sel=nx;st.glow=nx}}
  refresh()}
 const cache=new Map();
 function refresh(){const{n,b,M}=st;const sv=sel!=null?b[sel]:0;const sr=sel!=null?Math.floor(sel/n):-1,sc=sel!=null?sel%n:-1;const peerSet=sel!=null?new Set(M.peers[sel]):null;
  $$('#sd button',ctx.el).forEach(el=>{const i=+el.dataset.i,v=b[i],r=Math.floor(i/n),c=i%n;
   const clash=v&&!st.giv[i]&&M.peers[i].some(q=>b[q]===v);
   el.classList.toggle('giv',st.giv[i]);el.classList.toggle('sel',i===sel);el.classList.toggle('peer',!!peerSet&&peerSet.has(i));el.classList.toggle('same',!!sv&&v===sv&&i!==sel);
   el.classList.toggle('bad',!!clash);el.classList.toggle('wr',st.wr.has(i));el.classList.toggle('glow',i===st.glow);
   let html='';if(M.cages){const k=M.cageOf[i],C=M.cages[k];if(C.cells[0]===i&&C.op!=='='||C.cells[0]===i&&!st.giv[i])html+=`<span class="cg">${dg(C.t)}${st.kind==='kk'&&C.op!=='='?C.op:''}</span>`}
   if(v)html+=symHTML(v);else if(st.notes[i])html+=`<span class="nt">${[...Array(n).keys()].map(k=>`<i>${st.notes[i]&(1<<(k+1))?dg(k+1):''}</i>`).join('')}</span>`;
   if(cache.get(el)!==html){el.innerHTML=html;cache.set(el,html)}
   if(el.dataset.sh)el.style.boxShadow=el.dataset.sh+(el.classList.contains('same')?',inset 0 0 0 3px var(--brass)':'');
   el.setAttribute('aria-label',`${t('rc',{r:r+1,c:c+1})}, ${word(v)}`);el.setAttribute('aria-selected',i===sel)})}
 function fb(m,bad){const f=$('#fb');if(f){f.className='fb '+(bad?'bad':'ok');f.textContent=m}}
 function pickCell(i){if(st.giv[i]){sel=i;refresh();fb(t('fixed'));sfx('tap');return}sel=i;st.glow=-1;sfx('tap');refresh()}
 function keyNav(e,i){const n=st.n;const mv={ArrowUp:-n,ArrowDown:n,ArrowLeft:lang==='ar'?1:-1,ArrowRight:lang==='ar'?-1:1}[e.key];
  if(mv!=null){e.preventDefault();const j=i+mv;if(j>=0&&j<n*n&&(Math.abs(mv)!==1||Math.floor(j/n)===Math.floor(i/n))){pickCell(j);$(`#sd button[data-i="${j}"]`,ctx.el).focus()}return}
  if(/^[1-9]$/.test(e.key)&&+e.key<=n){sel=i;enter(+e.key)}else if(e.key==='Backspace'||e.key==='Delete'||e.key==='0'){sel=i;enter(0)}}
 function bindPad(btn){const v=+btn.dataset.pv;let s=null,gh=null;
  btn.onpointerdown=e=>{s={x:e.clientX,y:e.clientY};try{btn.setPointerCapture(e.pointerId)}catch(_){}};
  btn.onpointermove=e=>{if(!s)return;if(!gh&&Math.hypot(e.clientX-s.x,e.clientY-s.y)>12){gh=document.createElement('div');gh.className='sdghost';gh.innerHTML=btn.innerHTML;document.body.appendChild(gh)}if(gh){gh.style.left=e.clientX+'px';gh.style.top=e.clientY+'px'}};
  btn.onpointerup=e=>{if(!s)return;s=null;if(gh){gh.remove();gh=null;const t2=document.elementFromPoint(e.clientX,e.clientY);const cell=t2&&t2.closest&&t2.closest('#sd button');if(cell){const i=+cell.dataset.i;if(st.giv[i]){fb(t('fixed'));return}sel=i;enter(v)}return}enter(v)};
  btn.onpointercancel=()=>{s=null;if(gh){gh.remove();gh=null}};
  btn.onclick=e=>{if(e.detail===0)enter(v)}}
 function snap(){st.hist.push({b:st.b.slice(),nt:st.notes.slice()});if(st.hist.length>200)st.hist.shift()}
 function enter(v){if(sel==null){fb(t('pickCell'),1);if(pre)say(t('pickCell'),lang);sfx('tap');return}if(st.giv[sel]){fb(t('fixed'));return}
  const{n,M}=st;if(v)sayV(v);
  if(notesOn&&v&&!st.b[sel]){snap();st.notes[sel]^=1<<v;sfx('tap');refresh();return}
  if(st.b[sel]===v&&v){refresh();return}
  snap();st.b[sel]=v;st.notes[sel]=0;st.wr.delete(sel);st.glow=-1;
  if(v){for(const q of M.peers[sel])st.notes[q]&=~(1<<v);
   if(M.peers[sel].some(q=>st.b[q]===v)){st.mist++;sfx('bad');fb(L4({en:'That one clashes — look for the red one.',uz:'Bu toʻqnashdi — qizilini toping.',ru:'Совпадение — найди красный символ.',ar:'هناك تكرار — ابحث عن الأحمر.'}),1)}else{sfx('pop');fb('')}}
  else sfx('tap');
  refresh();
  if(st.b.every((x,i)=>x===st.sol[i]))return won();
  if(st.b.every(x=>x))fb(t('full'),1);
  if(pre&&v&&v===st.sol[sel]){const nx=nextEasy();if(nx>=0){sel=nx;st.glow=nx;refresh()}}}
 function undo(){const h=st.hist.pop();if(!h){sfx('tap');return}st.b=h.b;st.notes=h.nt;st.wr.clear();sfx('tap');refresh();fb('')}
 function check(){const wr=[];st.b.forEach((v,i)=>{if(v&&!st.giv[i]&&v!==st.sol[i])wr.push(i)});st.wr=new Set(wr);
  if(wr.length){st.mist++;sfx('bad');fb(t('wrongN',{n:dg(wr.length)}),1)}else{sfx('good');fb(t('allGood'))}refresh()}
 // the easiest next square (for hints and the Mini "one hole at a time" glow)
 function findStep(){const{n,M,b}=st;
  for(const U of M.units){const e=U.c.filter(i=>!b[i]);if(e.length===1)return{i:e[0],why:'last',U}}
  const c=b.map((x,i)=>x?0:cand(M,b,i));
  for(const U of M.units)for(let v=1;v<=n;v++){if(U.c.some(i=>b[i]===v))continue;const at=U.c.filter(i=>!b[i]&&c[i]&(1<<v));if(at.length===1&&st.sol[at[0]]===v)return{i:at[0],why:'hidden',U,v}}
  for(let i=0;i<n*n;i++)if(!b[i]&&pop(c[i])===1&&low(c[i])===st.sol[i])return{i,why:M.cageOf?'cage':'naked'};
  const e=[...b.keys()].filter(i=>!b[i]);return e.length?{i:e[0],why:'free'}:null}
 function nextEasy(){if(st.b.some((v,i)=>v&&v!==st.sol[i]))return -1;const s=findStep();return s?s.i:-1}
 const uName=U=>U.k==='row'?t('row',{n:dg(U.i+1)}):U.k==='col'?t('col',{n:dg(U.i+1)}):U.k==='diag'?t('diag'):t('box');
 function hint(){const wrong=st.b.findIndex((v,i)=>v&&!st.giv[i]&&v!==st.sol[i]);st.hints++;let msg,i;
  if(wrong>=0){i=wrong;msg=t('hWrong')}else{const s=findStep();if(!s)return;i=s.i;const v=word(st.sol[i]);
   msg=s.why==='last'?t('hLast',{u:uName(s.U),v}):s.why==='hidden'?t('hHidden',{u:uName(s.U),v}):s.why==='naked'?t('hNaked',{v}):s.why==='cage'?t('hCage',{v}):t('hFree',{v})}
  sel=i;st.glow=i;sfx('pop');refresh();const f=$('#fb');f.className='fb ok';f.innerHTML=`${esc(msg)} ${sayBtn(msg,lang,L4(TB_LISTEN))}`;if(pre)say(msg,lang)}
 function won(){const s=3-(st.hints?1:0)-(st.mist?1:0);g.swins=(g.swins||0)+1;sel=null;st.glow=-1;refresh();
  const size=`${st.n}×${st.n} ${L4(DIFF[st.d]||DIFF[0])}`;const line=`${size} — ${st.hints?t('withH',{n:st.hints}):t('noH')}${st.mist?'':', '+t('noM')}`;
  try{logQ(p,{act:ctx.id,q:'Sudoku '+st.n+'×'+st.n+' '+(DIFF[st.d]||DIFF[0]).en+(st.kind!=='classic'?' ('+st.kind+')':''),given:`${st.hints} hint(s), ${st.mist} mistake(s)`,correct:'solved',ok:true,first:s===3})}catch(e){}
  const msg=`${'★'.repeat(s)}${'☆'.repeat(3-s)}  ${t('solved')} ${line}`;
  if(st.daily){const fresh=g.sdaily!==today;if(fresh){const y=dayKey(p,new Date(Date.now()-864e5));g.sstreak=g.slast===y?(g.sstreak||0)+1:1;g.slast=today;g.sdaily=today}save();
   if(!fresh){ctx.play('logic');sfx('good');fb(msg+' — '+t('again'));return}}
  save();ctx.win(msg,s===3,round,'logic')}
 round();
}});
