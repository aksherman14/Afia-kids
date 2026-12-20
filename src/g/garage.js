G('garage',{title:'Puzzle Garage',subj:'Logic',desc:'Slide the cars and trucks to clear a path for the red car.',run(ctx){
 css('gcss',`.gwrap{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;justify-items:center}
 .gtabs,.gwl,.gbl{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
 .gtabs .btn.on,.gwl .btn.on,.gbl .btn.on,.gpal .btn.on{background:var(--pri);color:#fff}
 .gbl .btn{min-width:44px;padding:0 8px}.gbl .btn small{display:block;font-size:10px;line-height:1;color:var(--brass)}.gbl .btn.on small{color:#fff}
 .gb{position:relative;width:min(100%,420px);aspect-ratio:1;background:#3C4441;border-radius:18px;box-shadow:inset 0 0 0 4px #2C3230,0 8px 20px rgb(0 0 0/.15);touch-action:none}
 .gin{position:absolute;inset:6px}
 .gc{position:absolute;border-radius:6px;background:#47504C;border:1px dashed rgb(255 255 255/.08);padding:0}
 .gc.ht{background:#5a6660}
 .gv{position:absolute;border-radius:12px;border:0;background-image:linear-gradient(rgb(255 255 255/.28),rgb(0 0 0/.1));box-shadow:inset 0 -4px 0 rgb(0 0 0/.22),0 4px 8px rgb(0 0 0/.3);transition:left .15s ease,top .15s ease,transform .3s ease;padding:0;touch-action:none;cursor:grab}
 .gv.drag{transition:none;z-index:3;cursor:grabbing}
 .gv::before,.gv::after{content:"";position:absolute;background:rgb(25 35 45/.55);border-radius:4px}
 .gv.h::before{top:20%;bottom:20%;right:8%;width:9%}.gv.h::after{top:24%;bottom:24%;left:8%;width:6%}
 .gv.v::before{left:20%;right:20%;bottom:8%;height:9%}.gv.v::after{left:24%;right:24%;top:8%;height:6%}
 .gv.tr.h{background-image:linear-gradient(90deg,rgb(0 0 0/.12) 0 66%,rgb(255 255 255/.5) 66% 68%,rgb(255 255 255/.22) 68%)}
 .gv.tr.v{background-image:linear-gradient(180deg,rgb(0 0 0/.12) 0 66%,rgb(255 255 255/.5) 66% 68%,rgb(255 255 255/.22) 68%)}
 .gv.red{background-color:#C2412F}.gv.red::before{background:rgb(255 255 255/.6)}
 .gv.cone{background:none;box-shadow:none;cursor:default}.gv.cone::before{inset:14% 22% 10%;width:auto;height:auto;background:#E07A2E;border-radius:0;clip-path:polygon(50% 0,100% 100%,0 100%)}.gv.cone::after{left:14%;right:14%;bottom:6%;top:auto;height:12%;width:auto;background:#5b3a1e}
 .gv.sel{outline:4px solid var(--brass);outline-offset:-2px}
 .gv.hl{animation:gflash .5s 4 alternate}@keyframes gflash{to{outline:5px solid #fff;outline-offset:-3px}}
 .garr{position:absolute;z-index:4;color:#fff;font-weight:900;font-size:34px;text-shadow:0 2px 4px #000;pointer-events:none;display:grid;place-items:center}
 .gexit{position:absolute;right:-14px;width:14px;border-radius:0 8px 8px 0;background:var(--brass);display:grid;place-items:center;color:#fff;font-weight:900;font-size:12px}
 .gstep{display:flex;align-items:center;gap:8px;justify-content:center;width:100%;max-width:420px}.gstep .btn{min-width:48px;font-size:20px}.gstep .gsl{flex:1;text-align:center;font-weight:800}.gstep .gsl small{color:var(--brass);font-weight:700}
 .gmd{margin:0;text-align:center;font-size:14px;color:var(--mut,#6b6b6b);max-width:420px}
 .gpal{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
 .gturn{font-weight:900;padding:6px 14px;border-radius:20px;background:#EBDDC4;color:#313B33}
 @media (prefers-reduced-motion: reduce){.gv{transition:none}.gv.hl{animation:none;outline:5px solid #fff}}`);
 const PACK=[["1:11a20c00a21a","1:10a01a","1:11a30b21a","1:10a20c","1:11a21a23c","1:10a21c","1:11a00d31a02a","1:11a00d","2:10a20a12c","2:11a03c20c","2:10a00a02c","2:11a21a03c31a","2:10a20a00a02c","2:10a01a20c12c","2:11a03c","2:11a30a13c02a","3:10a03c30a22a","3:10a02c21a23c","3:11a32a13c","3:10a12c00a03c"],["2:23a25c33a11c","2:20a32c14c35d03a40a","2:21a32d23c02a01c","2:21a00a30a24d10c40a","2:22a10a43a24c","2:21a14c30b00c40a43a","2:20a13b33b30c43c12c","2:22a14c01a41a","3:20a30a53a25c13c10a","3:21a24d01c25d","3:20a52a15c22c","3:20a22d51a12a01a03a","3:20a25c53b42b23c","3:22a25c13b54a44a","3:20a30b14d01a51b23c","3:20a04d31d23c","4:22a14c45c04a15c41a","4:20a03d40b32a50a43a","4:20a05d24c32a12c","4:20a51a05d30c23c14c"],["4:20a01c00c02d14a32a13c","4:20a22c23c50a24c01b","4:20a23d10a24d12c30d","4:20a12c01a41c14c42b","4:20a23c13b24d03b45c22c30a","5:21a24c04a32a43a20c03d","5:22a05c44a01c25c33c31c","5:20a04d31d22c13c10a53a00b","5:22a04d34a52b11a10d01a42b","5:20a34a14c12c13d52a44a30c","6:20a53a42c23d25c45c03b","6:20a12c35d15c13c14d42b","6:20a50b13d30c42b15c35d","6:21a44a05d14c32a34a","6:21a32a13b44a43c25c03a02c","7:20a43b11b15d14c22c02b","7:21a13c10a44a15d14d43c02c","7:21a15c10a24c43b04c42c32a","7:21a43b05d23c03a12a24c31c","8:21a34a44c13d01b05d00d31c"],["8:21a14a30c43a41c24c13d42c01c02b","8:20a41a10a33a04d43a52a25c54a01b","8:22a15c44a14d03b10b01a43c32a","8:20a31d30d45c42a13b44c25c02d03a","8:21a44a02a25c33c50b32c04d","9:21a44a23d42c53a04d25c00c","9:20a40c41a25d03b02d51b31a","9:21a44a14c32c54a15d03b51b02c","9:20a30d33a31a01b25c04d10a44a","9:20a33d04c54a05c13c24d01b12c25c","10:22a54a10a40c14d15d33d32d","10:20a01c24d52b12a25c14a45c22c04a","10:21a41c31b14d52a10c54a15c42a12a","10:20a05d14c44a34a31c32a12c50a53b","11:21a33c01b04d44a42c53a30c15d","11:20a31a42b45c25c02d01c52b40c","11:21a44c01c13c02a33d20d04c","11:21a10d13d04d00a32c50b34a","11:23a05d33c32d13a44a50a34a11d","12:21a02a43b04d00d13c42c53b25c31a"],["12:21a43a20c42c13c14d53b15d32a31c","12:21a43c20c33a25d40a10b14c32d54a00a13c","12:21a23d44a02c13a24c53a15d20c","12:22a33x04d11b05d20c32c00a54a43b40c","13:22a20c02c14c03b54a25d31b34c","13:21a40a34a23c50a44c01c03b45c14a42a","13:20a13c35c12c02b31c50a32a42b53b00c14a","13:20a13x22d33b02b05c52a41c11a30d44c","14:21a05c53a11a01a31c32c25c43b10d14d51a","14:21a10x43b13c05d14d42c20d41c32a53b","14:20a13c30d34a42c00a02b10b14c31c32a05c","14:21a13c00d30b15d34c14c03b02c","15:21a33x53a14d20d50a13c03a25d02c43a05c","15:21a31b24c35c03d14a53b43a42c","16:21a15d33c53b00a40c44a32c04d41c10a20c","16:22a35x00a14a21c50a03c04a43b42c32a24c","16:21a05c24c13d25c01a42c53a43b10b","16:20a11x04d53a32c44a25c12c00b05c","18:22a53b42c10c15c43a32a14d02b11d","18:20a34c40c14a30a12d00b41b54a23c52a35c"],["18:20a10e04a51b35d30a14d15c40c01b22c23d","18:22a40c43a00a52a30a11c25d04d10c32c03c","18:22a02c11c34c15c33d32c14c00d30a03a","18:20a22c14d01a23c03a51a15d11a41b00c30a","19:20a42c22c01b04c12a53a25c23d44a05c","19:21a01c02a35d14d43a00d04a30b42c","19:20a15d12a40c51a31c32c44a14c33a10a01a43c","19:21a42c15d20c01a54a31b12a24d40c04a43c","20:20a30d52a12a05c25d14d02b54a42a23c01c22c","20:20a00e40c13a05d33c34c51b41a22c54a10b","20:21a02b00a11a32c43b05c25c10d50b14c33a31c","20:22a30d31c25d32c00b52b03c10c11a43a14d","21:21a10c35c43a30a40c14d32c53b13d41c","21:21a00a10d02c50a32b43c31c44a04d","21:20a51b02a12d41a40c44c15d33a01c13c00c","21:22a14d30d02a01d51a15d53a33c44a31a","22:20a13c03a44c01a41b31a52a12c33a35c00c","22:22a50a21c25c01b10a05c12a32a04d30c44a42c","23:22a32c54a33a00a25c02a04d40c05c10b31d43c","23:20a44a04c15c10a40c12c00b24c03c43c"],["26:20a22c15c23d41a02c54a51b03b01c35c13a40c","26:20a43c54a05c12c41a03a00b32a24c25d30c","26:22a43c11c13a01a24c32a20c15d50a31c42c44a","26:20a32b44a04d25c42a03c00c01a31c05c12c51b","27:20a35d03b32a24c13c53a42b02d14a31c51a","27:20a25c34d50b14a30c13d31a00b03a12c42a","29:21a04c43b02a53a13c05c20d01c33a00c50b32c25c","30:21a02c52a20c03b10a42b45c40a50a34a23c14c","30:20a05c04c40b31b12c52a01a25c24c03d00c","30:22a03c15c11a21c14d32a43a10c42c50a00b45c","30:21a10a03d32c15c04d52b33a43a35d40c20c00b","31:20a31a12c25c45c13d00b42a30c14a03a50a34d","31:20a40c41b14a30a22c35c24c52a03d44c","31:21a00c01c24c50a31a42c02a25c23c43b05c20d53a","32:21a10c43a31a35d42c03b14d30c01c50a12a23c","32:20a30c43a31a23c42c03c25d05c04c00b50a","33:21a32c34a05c45c23c51b10c30c12a04d31c43a","34:22a11c30a01b32a13a43c50a00d15d24c44a04a","38:21a13c14a40a02b25d33a53b10c32d00a","40:20a04a31b35d13c24d02a53a30d42c01c"]];
 const S={
  prompt:{en:'Get the red car to the exit →',uz:'Qizil mashinani chiqishga olib boring →',ru:'Выведи красную машину к выходу →',ar:'أوصل السيارة الحمراء إلى المخرج ←'},
  how:{en:'Drag a car along its lane, or tap a car and then a square in its lane. Cars only slide forwards and backwards.',uz:'Mashinani yoʻlagi boʻylab suring yoki mashinani, soʻng uning yoʻlagidagi katakni bosing. Mashinalar faqat oldinga va orqaga yuradi.',ru:'Тяни машину по её полосе или нажми на машину, а потом на клетку в её полосе. Машины ездят только вперёд и назад.',ar:'اسحب السيارة في مسارها، أو اضغط على السيارة ثم على مربع في مسارها. السيارات تتحرك للأمام وللخلف فقط.'},
  moves:{en:'Moves',uz:'Yurishlar',ru:'Ходы',ar:'الحركات'},best:{en:'Best possible',uz:'Eng kam',ru:'Лучший результат',ar:'أقل عدد'},
  undo:{en:'Undo',uz:'Orqaga',ru:'Отменить',ar:'تراجع'},reset:{en:'Reset',uz:'Qaytadan',ru:'Сначала',ar:'إعادة'},
  hint:{en:'Hint',uz:'Yordam',ru:'Подсказка',ar:'تلميح'},think:{en:'Thinking…',uz:'Oʻylayapman…',ru:'Думаю…',ar:'أفكر…'},
  hintsLeft:{en:'hints left',uz:'yordam qoldi',ru:'подсказок осталось',ar:'تلميحات متبقية'},noHints:{en:'No hints left on this board — you can do it!',uz:'Bu taxtada yordam qolmadi — siz uddalaysiz!',ru:'Подсказки кончились — ты справишься!',ar:'لا تلميحات أخرى — تستطيع!'},
  hintSay:{en:'Move the flashing vehicle this way.',uz:'Miltillayotgan mashinani shu tomonga suring.',ru:'Подвинь мигающую машину в эту сторону.',ar:'حرّك المركبة الوامضة في هذا الاتجاه.'},
  blocked:{en:'Blocked!',uz:'Yoʻl yopiq!',ru:'Занято!',ar:'الطريق مسدود!'},lane:{en:'Tap a square in that vehicle’s own lane.',uz:'Shu mashinaning oʻz yoʻlagidagi katakni bosing.',ru:'Нажми на клетку в полосе этой машины.',ar:'اضغط مربعًا في مسار هذه المركبة.'},
  first:{en:'Tap a vehicle first.',uz:'Avval mashinani bosing.',ru:'Сначала выбери машину.',ar:'اختر مركبة أولًا.'},cone:{en:'Cones never move.',uz:'Konuslar qimirlamaydi.',ru:'Конусы не двигаются.',ar:'الأقماع لا تتحرك.'},
  out:{en:'Out you go!',uz:'Chiqib ketdi!',ru:'Выезжай!',ar:'انطلق!'},perfect:{en:'Perfect parking!',uz:'Ajoyib!',ru:'Идеально!',ar:'ممتاز!'},cleared:{en:'You cleared the way!',uz:'Yoʻlni ochdingiz!',ru:'Путь свободен!',ar:'فتحت الطريق!'},
  planned:{en:'You planned {n} steps ahead.',uz:'Siz {n} qadam oldindan rejaladingiz.',ru:'Ты спланировал {n} шагов вперёд.',ar:'خطّطت {n} خطوات مسبقًا.'},
  worlds:{en:'Worlds',uz:'Olamlar',ru:'Миры',ar:'العوالم'},daily:{en:'Daily',uz:'Kunlik',ru:'Задача дня',ar:'لغز اليوم'},duo:{en:'Duo',uz:'Juftlik',ru:'Вдвоём',ar:'ثنائي'},design:{en:'Design',uz:'Yaratish',ru:'Конструктор',ar:'صمّم'},
  board:{en:'Board',uz:'Taxta',ru:'Поле',ar:'لوحة'},locked:{en:'Solve 15 boards in the world before to open this one.',uz:'Buni ochish uchun oldingi olamda 15 ta taxtani yeching.',ru:'Реши 15 полей в предыдущем мире, чтобы открыть этот.',ar:'حلّ 15 لوحة في العالم السابق لفتح هذا العالم.'},
  sure:{en:'Leave this board? Your moves will be lost.',uz:'Bu taxtadan chiqasizmi? Yurishlar yoʻqoladi.',ru:'Уйти с этого поля? Ходы пропадут.',ar:'هل تترك هذه اللوحة؟ ستضيع حركاتك.'},
  dailyP:{en:'Today’s board is the same for the whole family. Who can do it in the fewest moves?',uz:'Bugungi taxta butun oila uchun bir xil. Kim eng kam yurishda yechadi?',ru:'Сегодняшнее поле одно для всей семьи. Кто решит за меньше ходов?',ar:'لوحة اليوم واحدة لكل العائلة. من يحلها بأقل عدد من الحركات؟'},
  dailyBest:{en:'Your best today',uz:'Bugungi eng yaxshi natijangiz',ru:'Твой лучший результат сегодня',ar:'أفضل نتيجة لك اليوم'},
  again:{en:'Solved again — great practice! (Stars come from new boards.)',uz:'Yana yechildi — zoʻr mashq! (Yulduzlar yangi taxtalar uchun.)',ru:'Снова решено — отличная тренировка! (Звёзды — за новые поля.)',ar:'حُلّت مرة أخرى — تدريب رائع! (النجوم للوحات الجديدة.)'},
  next:{en:'Next board',uz:'Keyingi taxta',ru:'Следующее поле',ar:'اللوحة التالية'},
  duoP:{en:'Take turns: one move each. Plan together!',uz:'Navbat bilan: har kim bitta yurish. Birga rejalang!',ru:'По очереди: по одному ходу. Планируйте вместе!',ar:'بالتناوب: حركة لكل واحد. خطّطا معًا!'},
  turn:{en:'Turn',uz:'Navbat',ru:'Ход',ar:'الدور'},grown:{en:'Grown-up',uz:'Kattalar',ru:'Взрослый',ar:'الكبير'},
  together:{en:'Together in {n} moves!',uz:'Birga {n} yurishda!',ru:'Вместе за {n} ходов!',ar:'معًا في {n} حركات!'},
  designP:{en:'Build your own puzzle. Pick a piece, tap a square to place it. Tap a piece with the eraser to remove it.',uz:'Oʻz jumbogʻingizni yarating. Boʻlakni tanlang va katakni bosing. Oʻchirgich bilan bosib olib tashlang.',ru:'Построй свою головоломку. Выбери деталь и нажми на клетку. Ластиком убери деталь.',ar:'اصنع لغزك. اختر قطعة واضغط مربعًا لوضعها. اضغط قطعة بالممحاة لإزالتها.'},
  check:{en:'How many moves?',uz:'Necha yurish?',ru:'Сколько ходов?',ar:'كم حركة؟'},play:{en:'Play it',uz:'Oʻynash',ru:'Играть',ar:'العبها'},clear:{en:'Clear',uz:'Tozalash',ru:'Очистить',ar:'مسح'},
  takes:{en:'This puzzle takes {n} moves.',uz:'Bu jumboq {n} yurish talab qiladi.',ru:'Эта головоломка решается за {n} ходов.',ar:'هذا اللغز يحتاج {n} حركات.'},
  stuck:{en:'No way out — the red car can never reach the exit.',uz:'Chiqish yoʻq — qizil mashina chiqishga yetolmaydi.',ru:'Выхода нет — красная машина не доедет.',ar:'لا مخرج — لا تصل السيارة الحمراء أبدًا.'},
  big:{en:'Too big for me to count — try fewer pieces.',uz:'Sanash uchun juda katta — kamroq boʻlak qoʻying.',ru:'Слишком сложно посчитать — поставь меньше деталей.',ar:'كبير جدًا للعدّ — جرّب قطعًا أقل.'},
  solvedNow:{en:'The red car is already at the exit!',uz:'Qizil mashina allaqachon chiqishda!',ru:'Красная машина уже у выхода!',ar:'السيارة الحمراء عند المخرج!'},
  nofit:{en:'That piece doesn’t fit there.',uz:'Bu boʻlak u yerga sigʻmaydi.',ru:'Деталь туда не помещается.',ar:'القطعة لا تتسع هنا.'},
  yours:{en:'You solved your own puzzle!',uz:'Oʻz jumbogʻingizni yechdingiz!',ru:'Ты решил свою головоломку!',ar:'حللت لغزك!'},
  car:{en:'car',uz:'mashina',ru:'машина',ar:'سيارة'},truck:{en:'truck',uz:'yuk mashinasi',ru:'грузовик',ar:'شاحنة'},bus:{en:'bus',uz:'avtobus',ru:'автобус',ar:'حافلة'},conew:{en:'cone',uz:'konus',ru:'конус',ar:'قمع'},
  family:{en:'red family car',uz:'qizil oilaviy mashina',ru:'красная семейная машина',ar:'سيارة العائلة الحمراء'},
  row:{en:'row',uz:'qator',ru:'ряд',ar:'صف'},col:{en:'column',uz:'ustun',ru:'столбец',ar:'عمود'},eraser:{en:'Eraser',uz:'Oʻchirgich',ru:'Ластик',ar:'ممحاة'},
  keys:{en:'Keyboard: Tab to a vehicle, then arrow keys.',uz:'Klaviatura: Tab bilan tanlang, soʻng strelkalar.',ru:'Клавиатура: Tab — выбрать, стрелки — двигать.',ar:'لوحة المفاتيح: Tab للاختيار ثم الأسهم.'},
 };
 const t=(k,n)=>L4(S[k]).replace('{n}',n);
 const WN=[{en:'Little Garage',uz:'Kichik garaj',ru:'Маленький гараж',ar:'المرأب الصغير'},{en:'Driveway',uz:'Hovli yoʻli',ru:'Подъездная дорожка',ar:'ممر البيت'},{en:'Market Street',uz:'Bozor koʻchasi',ru:'Рыночная улица',ar:'شارع السوق'},{en:'Masjid Car Park',uz:'Masjid avtoturargohi',ru:'Парковка у мечети',ar:'موقف المسجد'},{en:'Harbour Docks',uz:'Port',ru:'Порт',ar:'الميناء'},{en:'Desert Caravan Yard',uz:'Karvon hovlisi',ru:'Двор каравана',ar:'ساحة القافلة'},{en:'Grand Bazaar',uz:'Katta bozor',ru:'Большой базар',ar:'السوق الكبير'}];
 const COL=[['#7C8A6E',{en:'green',uz:'yashil',ru:'зелёный',ar:'أخضر'}],['#A8874F',{en:'gold',uz:'tilla',ru:'золотой',ar:'ذهبي'}],['#5D6B7A',{en:'blue',uz:'koʻk',ru:'синий',ar:'أزرق'}],['#8A6A5B',{en:'brown',uz:'jigarrang',ru:'коричневый',ar:'بني'}],['#7A6F8C',{en:'purple',uz:'binafsha',ru:'фиолетовый',ar:'بنفسجي'}],['#5E7A86',{en:'teal',uz:'feruza',ru:'бирюзовый',ar:'فيروزي'}],['#B49A6A',{en:'sand',uz:'qum rang',ru:'песочный',ar:'رملي'},],['#4F5D52',{en:'dark green',uz:'toʻq yashil',ru:'тёмно-зелёный',ar:'أخضر داكن'}],['#9A7F65',{en:'tan',uz:'och jigarrang',ru:'бежевый',ar:'بيج'}],['#6B5E52',{en:'grey',uz:'kulrang',ru:'серый',ar:'رمادي'}]];
 const TY={a:[1,2],b:[1,3],c:[0,2],d:[0,3],e:[1,4],f:[0,4],x:[1,1]};
 const parse=(s,N)=>{const[m,c]=s.split(':');const vs=[];for(let i=0;i<c.length;i+=3){const ty=TY[c[i+2]];vs.push({r:+c[i],c:+c[i+1],h:!!ty[0],len:ty[1],fixed:c[i+2]==='x'})}return{vs,m:+m,N}};
 const sizeOf=w=>w===0?4:6;
 const p=ctx.p,g=prog(p,ctx.id);g.gs=g.gs||{};g.gd=g.gd||{};
 const pre=isPreReader(p),age=p.age!=null?p.age:(p.grade!=null?p.grade+6:8),older=age>=9||p.role==='parent';
 const lang=curLang(),LA=langAttr();
 const speak=x=>{if(age<8||pre)say(x,lang)};
 const today=dayKey(p);
 // ----- worlds and unlocking (difficulty from ctx.L + ctx.lvl) -----
 const startW=()=>pre?0:[1,2,3,3][ctx.L]||1;
 const solvedIn=w=>PACK[w].filter((_,i)=>g.gs[w+'-'+i]).length;
 const unlocked=w=>w<=startW()+Math.floor(((ctx.lvl||1)-1)/5)||w<=1||(w>0&&solvedIn(w-1)>=15);
 // ----- solver: BFS with path (numeric keys) -----
 function bfs(N,vs,start,cap=300000){
  const goal=N-2,mul=[];let m=1;for(let i=0;i<vs.length;i++){mul.push(m);m*=8}
  const K=st=>{let k=0;for(let i=0;i<st.length;i++)k+=st[i]*mul[i];return k};
  if(start[0]===goal)return{path:[]};
  const par=new Map([[K(start),null]]);let q=[start];const occ=new Int8Array(N*N);
  while(q.length){const nq=[];for(const st of q){occ.fill(-1);const ks=K(st);
    vs.forEach((v,i)=>{for(let j=0;j<v.len;j++){const r=v.h?v.r:st[i]+j,c=v.h?st[i]+j:v.c;occ[r*N+c]=i}});
    for(let i=0;i<vs.length;i++){const v=vs[i];if(v.fixed)continue;for(const dir of[-1,1]){let pp=st[i];while(true){const np=pp+dir;const lead=dir<0?np:np+v.len-1;if(lead<0||lead>=N)break;const r=v.h?v.r:lead,c=v.h?lead:v.c;if(occ[r*N+c]!==-1)break;pp=np;const ns=st.slice();ns[i]=pp;const k=K(ns);
      if(!par.has(k)){par.set(k,[ks,i,pp]);if(i===0&&pp===goal){const path=[];let kk=k;while(par.get(kk)){const[pk,vi,vp]=par.get(kk);path.unshift([vi,vp]);kk=pk}return{path}}nq.push(ns)}}}}
   }if(par.size>cap)return{cap:true};q=nq}
  return{none:true};
 }
 // ----- state -----
 let mode=g.gmode&&(g.gmode!=='design'||older)?g.gmode:'worlds',W=null,BI=0,B=null,N=6,min=0,moves=0,hist=[],hints=0,sel=null,turn=0,src='',busyHint=false;
 if(mode==='design'&&!older)mode='worlds';
 W=g.cw!=null&&unlocked(g.cw)?g.cw:(()=>{let w=0;for(let i=0;i<PACK.length;i++)if(unlocked(i))w=i;return w})();
 const firstUnsolved=w=>{const i=PACK[w].findIndex((_,j)=>!g.gs[w+'-'+j]);return i<0?Math.floor(Math.random()*PACK[w].length):i};
 const dailyIdx=()=>{let h=0;for(const ch of today)h=(h*31+ch.charCodeAt(0))>>>0;return h%PACK[2].length};
 function load(vs,m,n,from){B=vs.map(v=>({...v}));B.orig=vs.map(v=>({...v}));N=n;min=m;moves=0;hist=[];hints=0;sel=null;turn=0;src=from;draw();if(pre)setTimeout(()=>say(t('prompt'),lang),300)}
 function round(){
  g.gmode=mode;save();
  if(mode==='design')return design();
  if(mode==='daily'){const b=parse(PACK[2][dailyIdx()],6);return load(b.vs,b.m,6,'daily')}
  BI=firstUnsolved(W);const b=parse(PACK[W][BI],sizeOf(W));load(b.vs,b.m,b.N,mode)
 }
 function pickBoard(w,i){const go=()=>{W=w;g.cw=w;BI=i;const b=parse(PACK[w][i],sizeOf(w));load(b.vs,b.m,b.N,mode)};if(moves>0&&!confirm(t('sure')))return;go()}
 const occAt=(r,c)=>B.findIndex(v=>v.h?(v.r===r&&c>=v.c&&c<v.c+v.len):(v.c===c&&r>=v.r&&r<v.r+v.len));
 const posOf=v=>v.h?v.c:v.r;
 function range(i){const v=B[i];let lo=posOf(v),hi=lo;if(v.fixed)return[lo,lo];
  while(lo>0&&occAt(v.h?v.r:lo-1,v.h?lo-1:v.c)===-1)lo--;
  while(hi+v.len<N&&occAt(v.h?v.r:hi+v.len,v.h?hi+v.len:v.c)===-1)hi++;return[lo,hi]}
 function setPos(i,np,silent){const v=B[i],op=posOf(v);if(np===op)return false;hist.push([i,op]);if(v.h)v.c=np;else v.r=np;moves++;if(!silent)sfx('whoosh');if(src==='duo')turn^=1;return true}
 const vName=(v,i)=>{if(v.red)return t('family');const kind=v.fixed?t('conew'):v.len>=4?t('bus'):v.len===3?t('truck'):t('car');return(v.fixed?'':L4(COL[i%COL.length][1])+' ')+kind+`, ${t('row')} ${v.r+1} ${t('col')} ${v.c+1}`};
 // ----- drawing -----
 const MDESC={worlds:{en:'Solve the boards in order. Each new world has harder parking puzzles.',uz:'Taxtalarni tartib bilan yeching. Har bir yangi olamda jumboqlar qiyinroq.',ru:'Решай поля по порядку. В каждом новом мире задачи сложнее.',ar:'حلّ اللوحات بالترتيب. كل عالم جديد ألغازه أصعب.'},
  daily:{en:'One new board every day — the same for the whole family.',uz:'Har kuni bitta yangi taxta — butun oila uchun bir xil.',ru:'Каждый день новое поле — одно для всей семьи.',ar:'لوحة جديدة كل يوم — نفسها لكل العائلة.'},
  duo:{en:'Two players share one board and take turns: one move each.',uz:'Ikki oʻyinchi bitta taxtada navbat bilan bittadan yurish qiladi.',ru:'Двое играют на одном поле по очереди: по одному ходу.',ar:'لاعبان على لوحة واحدة بالتناوب: حركة لكل واحد.'},
  design:{en:'Make your own puzzle, then see how many moves it needs.',uz:'Oʻz jumbogʻingizni yarating va necha yurish kerakligini bilib oling.',ru:'Сделай свою головоломку и узнай, сколько ходов она требует.',ar:'اصنع لغزك وانظر كم حركة يحتاج.'}};
 function head(){const older2=older;return `<div class="gtabs" role="tablist">${[['worlds','worlds'],['daily','daily'],['duo','duo'],...(older2?[['design','design']]:[])].map(([m,k])=>`<button class="btn sm ${mode===m?'on':''}" data-m="${m}" role="tab" aria-selected="${mode===m}">${t(k)}</button>`).join('')}</div>${pre?'':`<p class="gmd"${LA}>${esc(L4(MDESC[mode]))}</p>`}`}
 // one compact stepper for the world and one for the board (was 7 world buttons + 20 board buttons)
 function worldBar(){if(mode!=='worlds'&&mode!=='duo')return'';const nb=PACK[W].length,s=g.gs[W+'-'+BI]||0;
  return `<div class="gstep"><button class="btn sm" data-w="${W-1}" ${W>0?'':'disabled'} aria-label="‹">‹</button><span class="gsl"${LA}>${esc(L4(WN[W]))} <small>${solvedIn(W)}/${nb} ★</small></span><button class="btn sm" data-w="${W+1}" ${W<PACK.length-1?'':'disabled'} aria-label="›">${W<PACK.length-1&&!unlocked(W+1)?'🔒':'›'}</button></div>
  <div class="gstep"><button class="btn sm" data-b="${BI-1}" ${BI>0?'':'disabled'} aria-label="‹">‹</button><span class="gsl"${LA}>${t('board')} ${BI+1}/${nb} <small>${s?'★'.repeat(s):''}</small></span><button class="btn sm" data-b="${BI+1}" ${BI<nb-1?'':'disabled'} aria-label="›">›</button></div>`}
 function draw(){
  const el=ctx.el;
  el.innerHTML=`<div class="gwrap">${head()}${worldBar()}
  <div class="row" style="justify-content:center"><p class="prompt" style="margin:0"${LA}>${mode==='daily'?esc(t('dailyP')):mode==='duo'?esc(t('duoP')):esc(t('prompt'))}</p>${sayBtn(mode==='daily'?t('dailyP'):mode==='duo'?t('duoP'):t('prompt'),lang)}</div>
  ${mode==='duo'?`<div class="gturn" id="gturn" aria-live="polite"></div>`:''}
  <div class="gb" id="gb"><div class="gin" id="gin"></div></div>
  <div class="row" style="justify-content:center"><span class="pill" id="gm"></span><span class="pill">${t('best')}: ${min}</span>${mode==='daily'&&g.daily&&g.daily.d===today?`<span class="pill">${t('dailyBest')}: ${g.daily.best}</span>`:''}</div>
  <div class="row" style="justify-content:center"><button class="btn sm" id="un">↶ ${t('undo')}</button><button class="btn sm" id="rs">${t('reset')}</button><button class="btn sm" id="hn">💡 ${t('hint')} (<span id="hc"></span>)</button></div>
  <p class="hint"${LA}>${esc(t('how'))}${older?' '+esc(t('keys')):''}</p><div class="fb" id="fb" aria-live="polite"${LA}></div></div>`;
  const gin=$('#gin'),u=100/N,ER=N===6?2:1;
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){const b=document.createElement('button');b.className='gc';b.style.cssText=`left:calc(${c*u}% + 2px);top:calc(${r*u}% + 2px);width:calc(${u}% - 4px);height:calc(${u}% - 4px)`;b.dataset.r=r;b.dataset.c=c;b.setAttribute('aria-label',`${t('row')} ${r+1} ${t('col')} ${c+1}`);b.onclick=()=>tap(r,c);gin.appendChild(b)}
  B.forEach((v,i)=>{if(i===0)v.red=true;const b=document.createElement('button');b.className='gv '+(v.h?'h':'v')+(v.red?' red':'')+(v.len>=3?' tr':'')+(v.fixed?' cone':'');b.dataset.i=i;if(!v.red&&!v.fixed)b.style.backgroundColor=COL[i%COL.length][0];bindVeh(b,i);gin.appendChild(b)});
  const ex=document.createElement('div');ex.className='gexit';ex.style.cssText=`top:calc(6px + (100% - 12px)*${ER}/${N});height:calc((100% - 12px)/${N})`;ex.textContent='›';$('#gb').appendChild(ex);
  $$('[data-m]',el).forEach(b=>b.onclick=()=>{if(b.dataset.m===mode)return;if(moves>0&&src!=='design'&&!confirm(t('sure')))return;mode=b.dataset.m;round()});
  $$('[data-w]',el).forEach(b=>b.onclick=()=>{const w=+b.dataset.w;if(!unlocked(w)){fb(t('locked'),1);return}if(w===W)return;pickBoard(w,firstUnsolved(w))});
  $$('[data-b]',el).forEach(b=>b.onclick=()=>{const i=+b.dataset.b;if(i!==BI)pickBoard(W,i)});
  $('#un').onclick=()=>{const h=hist.pop();if(!h){sfx('tap');return}const v=B[h[0]];if(v.h)v.c=h[1];else v.r=h[1];moves--;if(src==='duo')turn^=1;sfx('tap');place()};
  $('#rs').onclick=()=>{B.forEach((v,i)=>Object.assign(v,B.orig[i]));moves=0;hist=[];sel=null;turn=0;sfx('tap');place()};
  $('#hn').onclick=hint;
  place();
 }
 function place(){const u=100/N;$$('.gv',ctx.el).forEach(b=>{const i=+b.dataset.i,v=B[i];b.style.left=`calc(${v.c*u}% + 3px)`;b.style.top=`calc(${v.r*u}% + 3px)`;b.style.width=`calc(${(v.h?v.len:1)*u}% - 6px)`;b.style.height=`calc(${(v.h?1:v.len)*u}% - 6px)`;b.style.transform='';b.classList.toggle('sel',i===sel);b.setAttribute('aria-label',vName(v,i));b.setAttribute('aria-pressed',i===sel)});
  $$('.gc',ctx.el).forEach(c=>{const v=sel!=null&&B[sel];c.classList.toggle('ht',!!v&&!v.fixed&&(v.h?+c.dataset.r===v.r:+c.dataset.c===v.c)&&occAt(+c.dataset.r,+c.dataset.c)===-1)});
  const gm=$('#gm');if(gm)gm.textContent=`${t('moves')}: ${moves}`;const hc=$('#hc');if(hc)hc.textContent=3-hints;
  const gt=$('#gturn');if(gt)gt.textContent=`${t('turn')}: ${turn?t('grown'):(p.name||'')}`;
 }
 function fb(msg,bad){const f=$('#fb');if(!f)return;f.className='fb '+(bad?'bad':'ok');f.textContent=msg}
 function bindVeh(b,i){
  let st=null;
  b.onpointerdown=e=>{const v=B[i];if(v.fixed){fb(t('cone'),1);sfx('bad');return}e.preventDefault();const[lo,hi]=range(i);const cell=$('#gin').clientWidth/N;st={x:e.clientX,y:e.clientY,lo,hi,p0:posOf(v),cell,moved:false};try{b.setPointerCapture(e.pointerId)}catch(_){}};
  b.onpointermove=e=>{if(!st)return;const v=B[i];const d=(v.h?e.clientX-st.x:e.clientY-st.y)/st.cell;if(Math.abs(d)>.2)st.moved=true;if(!st.moved)return;b.classList.add('drag');const c=Math.max(st.lo-st.p0,Math.min(st.hi-st.p0,d));b.style.transform=v.h?`translateX(${c*st.cell}px)`:`translateY(${c*st.cell}px)`};
  b.onpointerup=b.onpointercancel=e=>{if(!st)return;const s=st;st=null;b.classList.remove('drag');const v=B[i];
   if(!s.moved){sel=sel===i?null:i;sfx('tap');place();return}
   const d=(v.h?e.clientX-s.x:e.clientY-s.y)/s.cell;const np=Math.max(s.lo,Math.min(s.hi,Math.round(s.p0+d)));sel=i;
   if(np!==s.p0){setPos(i,np);after()}else{if(Math.abs(d)>.5){fb(t('blocked'),1);speak(t('blocked'));sfx('bad')}place()}};
  b.onclick=e=>{if(e.detail===0){sel=sel===i?null:i;place()}};// keyboard Enter/Space
  b.onkeydown=e=>{const v=B[i];const k=e.key;const dir=(v.h&&k==='ArrowLeft')||(!v.h&&k==='ArrowUp')?-1:(v.h&&k==='ArrowRight')||(!v.h&&k==='ArrowDown')?1:0;if(!dir)return;e.preventDefault();sel=i;const[lo,hi]=range(i);const np=posOf(v)+dir;if(np<lo||np>hi){fb(t('blocked'),1);sfx('bad');place();return}setPos(i,np);after();const nb=$(`.gv[data-i="${i}"]`,ctx.el);nb&&nb.focus()};
 }
 function tap(r,c){if(sel==null){fb(t('first'),1);speak(t('first'));sfx('tap');return}const v=B[sel];if(v.fixed)return;
  if(v.h?r!==v.r:c!==v.c){fb(t('lane'),1);sfx('bad');return}
  const[lo,hi]=range(sel),p0=posOf(v),want=v.h?(c<v.c?c:c-v.len+1):(r<v.r?r:r-v.len+1);const np=Math.max(lo,Math.min(hi,want));
  if(np===p0){fb(t('blocked'),1);speak(t('blocked'));sfx('bad');return}
  if(np!==want){fb(t('blocked'),1)}else fb('');setPos(sel,np);after()}
 function after(){place();$$('.gv.hl',ctx.el).forEach(x=>x.classList.remove('hl'));$$('.garr',ctx.el).forEach(x=>x.remove());
  if(posOf(B[0])===N-2)finish()}
 function stars(){if(moves<=min&&!hints)return 3;if(moves<=Math.ceil(min*1.5)&&hints<=1)return 2;return 1}
 function finish(){const s=stars(),red=$('.gv[data-i="0"]',ctx.el);if(red&&!matchMedia('(prefers-reduced-motion: reduce)').matches)red.style.transform='translateX(130%)';speak(t('out'));
  setTimeout(()=>{const msg=`${'★'.repeat(s)}${'☆'.repeat(3-s)}  ${moves<=min?t('perfect'):t('cleared')} ${t('planned',moves)}`;
   if(src==='design'){ctx.play('planning');fb(t('yours')+' '+msg);sfx('good');const bt=document.createElement('button');bt.className='btn pri';bt.textContent=t('design');bt.onclick=()=>{mode='design';round()};$('#fb').appendChild(document.createElement('br'));$('#fb').appendChild(bt);return}
   if(src==='daily'){const fresh=!(g.daily&&g.daily.d===today&&g.daily.done);g.daily={d:today,best:Math.min(moves,g.daily&&g.daily.d===today?g.daily.best:99),done:true,min};save();
    if(fresh)return ctx.win(msg,s===3,()=>{mode='worlds';round()},'planning');return again(msg)}
   if(src==='duo')return ctx.win(t('together',moves)+' '+'★'.repeat(s),s===3,round,'planning');
   const key=W+'-'+BI,rep=g.gd[key]===today;g.gs[key]=Math.max(g.gs[key]||0,s);g.gd[key]=today;save();
   if(rep)return again(msg);
   ctx.win(msg,s===3,round,'planning')},matchMedia('(prefers-reduced-motion: reduce)').matches?100:450)}
 function again(msg){ctx.play('planning');sfx('good');fb(msg+' — '+t('again'));const bt=document.createElement('button');bt.className='btn pri';bt.style.marginTop='8px';bt.textContent=t('next');bt.onclick=()=>{if(mode==='daily')mode='worlds';const i=firstUnsolved(W);BI=i;round()};$('#fb').appendChild(document.createElement('br'));$('#fb').appendChild(bt)}
 function hint(){if(busyHint)return;if(hints>=3){fb(t('noHints'),1);return}busyHint=true;fb(t('think'));
  setTimeout(()=>{busyHint=false;const res=bfs(N,B,B.map(posOf));if(!res.path||!res.path.length){fb(res.cap?t('big'):t('stuck'),1);return}
   hints++;const[i,np]=res.path[0];sel=i;place();const b=$(`.gv[data-i="${i}"]`,ctx.el);b.classList.add('hl');
   const v=B[i],dir=np-posOf(v);const a=document.createElement('div');a.className='garr';a.textContent=v.h?(dir>0?'→':'←'):(dir>0?'↓':'↑');['left','top','width','height'].forEach(k=>a.style[k]=b.style[k]);$('#gin').appendChild(a);
   fb(t('hintSay'));speak(t('hintSay'));sfx('pop');place()},30)}
 // ----- Design mode (ages 9+) -----
 let DZ=null,tool='a';
 function design(){N=6;src='design';DZ=g.design&&g.design.length?g.design.map(v=>({...v})):[{r:2,c:0,len:2,h:true,red:true}];
  const el=ctx.el;const TOOLS=[['a','🚗 →',t('car')],['c','🚗 ↓',t('car')],['b','🚚 →',t('truck')],['d','🚚 ↓',t('truck')],['x','▲',t('conew')],['del','⌫',t('eraser')]];
  el.innerHTML=`<div class="gwrap">${head()}<div class="row" style="justify-content:center"><p class="prompt" style="margin:0;font-size:18px"${LA}>${esc(t('designP'))}</p>${sayBtn(t('designP'),lang)}</div>
  <div class="gpal">${TOOLS.map(([k,ic,nm])=>`<button class="btn sm ${tool===k?'on':''}" data-t="${k}" aria-label="${esc(nm)}">${ic}</button>`).join('')}</div>
  <div class="gb"><div class="gin" id="gin"></div></div>
  <div class="row" style="justify-content:center"><button class="btn sm pri" id="dck">${t('check')}</button><button class="btn sm" id="dpl">▶ ${t('play')}</button><button class="btn sm" id="dcl">${t('clear')}</button></div><div class="fb" id="fb" aria-live="polite"${LA}></div></div>`;
  $$('[data-m]',el).forEach(b=>b.onclick=()=>{if(b.dataset.m===mode)return;mode=b.dataset.m;round()});
  $$('[data-t]',el).forEach(b=>b.onclick=()=>{tool=b.dataset.t;$$('[data-t]',el).forEach(x=>x.classList.toggle('on',x===b));sfx('tap')});
  const occ=(r,c)=>DZ.findIndex(v=>v.h?(v.r===r&&c>=v.c&&c<v.c+v.len):(v.c===c&&r>=v.r&&r<v.r+v.len));
  const paint=()=>{const gin=$('#gin'),u=100/6;gin.innerHTML='';for(let r=0;r<6;r++)for(let c=0;c<6;c++){const b=document.createElement('button');b.className='gc';b.style.cssText=`left:calc(${c*u}% + 2px);top:calc(${r*u}% + 2px);width:calc(${u}% - 4px);height:calc(${u}% - 4px)`;b.setAttribute('aria-label',`${t('row')} ${r+1} ${t('col')} ${c+1}`);b.onclick=()=>put(r,c);gin.appendChild(b)}
   DZ.forEach((v,i)=>{const b=document.createElement('button');b.className='gv '+(v.h?'h':'v')+(v.red?' red':'')+(v.len>=3?' tr':'')+(v.fixed?' cone':'');if(!v.red&&!v.fixed)b.style.backgroundColor=COL[i%COL.length][0];b.style.cssText+=`;left:calc(${v.c*u}% + 3px);top:calc(${v.r*u}% + 3px);width:calc(${(v.h?v.len:1)*u}% - 6px);height:calc(${(v.h?1:v.len)*u}% - 6px)`;b.setAttribute('aria-label',v.red?t('family'):(v.fixed?t('conew'):v.len===3?t('truck'):t('car')));
    b.onclick=()=>{if(tool==='del'&&!v.red){DZ.splice(i,1);sfx('pop');paint()}else fb(tool==='del'?t('family'):t('nofit'),1)};gin.appendChild(b)});
   g.design=DZ;save()};
  const put=(r,c)=>{if(tool==='del')return;const ty=TY[tool],h=!!ty[0],len=ty[1];if(DZ.length>=14){fb(t('nofit'),1);return}
   if((h?c+len:r+len)>6){fb(t('nofit'),1);sfx('bad');return}
   for(let k=0;k<len;k++)if(occ(h?r:r+k,h?c+k:c)!==-1){fb(t('nofit'),1);sfx('bad');return}
   if(h&&r===2&&tool!=='x'){fb(t('nofit'),1);sfx('bad');return}// keep the exit row for the red car only
   DZ.push({r,c,len,h,fixed:tool==='x'});sfx('tap');fb('');paint()};
  const count=()=>{const r=bfs(6,DZ,DZ.map(v=>v.h?v.c:v.r),200000);return r.path?r.path.length:r.cap?-2:-1};
  $('#dck').onclick=()=>{fb(t('think'));setTimeout(()=>{const n=count();fb(n===0?t('solvedNow'):n>0?t('takes',n):n===-2?t('big'):t('stuck'),n<=0);sfx(n>0?'good':'bad');ctx.play('planning')},30)};
  $('#dpl').onclick=()=>{fb(t('think'));setTimeout(()=>{const n=count();if(n<=0){fb(n===0?t('solvedNow'):n===-2?t('big'):t('stuck'),1);return}load(DZ.map(v=>{const o={...v};delete o.red;return o}),n,6,'design')},30)};
  $('#dcl').onclick=()=>{DZ=[{r:2,c:0,len:2,h:true,red:true}];g.design=DZ;fb('');paint()};
  const ex=document.createElement('div');ex.className='gexit';ex.style.cssText='top:calc(6px + (100% - 12px)*2/6);height:calc((100% - 12px)/6)';ex.textContent='›';$('#gin').parentNode.appendChild(ex);
  paint()}
 round();
}});
