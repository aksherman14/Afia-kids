// "How to play" guides for the Math + Money group (see aguide.js for the format).
Object.assign(GAME_GUIDE,{
 trails:{
  keys:[
   {k:{en:'Trail',uz:'Yoʻl',ru:'Тропа',ar:'المسار'},d:{en:'The main game: tap the tiles in the order the task says.',uz:'Asosiy oʻyin: kataklarni topshiriqdagi tartibda bosing.',ru:'Главная игра: нажимай плитки в том порядке, как сказано в задании.',ar:'اللعبة الأساسية: اضغط المربعات بالترتيب الذي تطلبه المهمة.'}},
   {k:{en:'Camel Walk',uz:'Tuya yurishi',ru:'Прогулка верблюда',ar:'مشي الجمل'},d:{en:'For little ones: walk the camel 1 or 2 squares at a time and say each number.',uz:'Kichkintoylar uchun: tuyani 1 yoki 2 katakdan yurgizing va har bir sonni ayting.',ru:'Для малышей: веди верблюда по 1 или 2 клетки и называй числа.',ar:'للصغار: حرّك الجمل مربعًا أو مربعين وقل كل رقم.'}},
   {k:{en:'Path Puzzle',uz:'Yoʻl jumbogʻi',ru:'Головоломка-путь',ar:'لغز المسار'},d:{en:'Put the missing numbers in the grid so each one touches the number before it.',uz:'Yetishmayotgan sonlarni shunday qoʻyingki, har biri oldingisiga tegib tursin.',ru:'Поставь пропущенные числа так, чтобы каждое касалось предыдущего.',ar:'ضع الأرقام الناقصة بحيث يلمس كل رقم الرقم الذي قبله.'}},
   {k:{en:'⏱ Beat your time',uz:'⏱ Vaqtingni yangila',ru:'⏱ Побей своё время',ar:'⏱ تحدَّ وقتك'},d:{en:'Turns a stopwatch on or off. You only race your own best time.',uz:'Sekundomerni yoqadi yoki oʻchiradi. Faqat oʻz rekordingiz bilan bellashasiz.',ru:'Включает или выключает секундомер. Ты соревнуешься только со своим рекордом.',ar:'يشغّل ساعة الإيقاف أو يوقفها. أنت تنافس أفضل وقت لك فقط.'}}],
  ex:{en:'Task: “Count by 2s — tap them from smallest to largest.” The tiles show 8, 2, 6, 4, 10. Tap 2, 4, 6, 8, 10. A line joins the tiles as you go. Tap a wrong tile and it tells you which number comes next.',
   uz:'Topshiriq: “2 tadan sanang — kichigidan kattasiga bosing.” Kataklarda 8, 2, 6, 4, 10. 2, 4, 6, 8, 10 ni bosing. Bosgan sari kataklar chiziq bilan ulanadi. Notoʻgʻri katakni bossangiz, keyingi son qaysi ekanini aytadi.',
   ru:'Задание: «Считай по 2 — нажимай от меньшего к большему». На плитках 8, 2, 6, 4, 10. Нажми 2, 4, 6, 8, 10. Плитки соединяются линией. Если нажмёшь не ту, игра подскажет следующее число.',
   ar:'المهمة: «عُدّ بخطوة 2 — اضغط من الأصغر إلى الأكبر». على المربعات 8، 2، 6، 4، 10. اضغط 2، 4، 6، 8، 10. يصل خطٌّ بين المربعات. إن ضغطت مربعًا خطأ تخبرك اللعبة بالرقم التالي.'}},
 balance:{
  keys:[
   {k:{en:'− / +',uz:'− / +',ru:'− / +',ar:'− / +'},d:{en:'Make your answer (x, or the weight) smaller or bigger.',uz:'Javobingizni (x yoki ogʻirlikni) kamaytiradi yoki oshiradi.',ru:'Уменьшает или увеличивает твой ответ (x или вес).',ar:'يصغّر جوابك (x أو الوزن) أو يكبّره.'}},
   {k:{en:'Weigh it',uz:'Tortib koʻr',ru:'Взвесить',ar:'زِن'},d:{en:'Puts your answer on the scale. It tips to the heavier side or stays level.',uz:'Javobingizni tarozga qoʻyadi. Tarozi ogʻir tomonga ogʻadi yoki teng turadi.',ru:'Ставит твой ответ на весы. Они наклонятся к тяжёлой стороне или останутся ровными.',ar:'يضع جوابك على الميزان، فيميل إلى الجهة الأثقل أو يبقى متوازنًا.'}},
   {k:{en:'Show totals',uz:'Jamini koʻrsat',ru:'Показать суммы',ar:'أظهر المجموع'},d:{en:'Shows how much each side weighs right now. Use it if you are stuck.',uz:'Har bir tomon hozir qancha tortishini koʻrsatadi. Qiynalsangiz, foydalaning.',ru:'Показывает, сколько сейчас весит каждая сторона. Пригодится, если застрял.',ar:'يُظهر وزن كل جهة الآن. استعمله إن احترت.'}},
   {k:{en:'More games ▾',uz:'Boshqa oʻyinlar ▾',ru:'Ещё игры ▾',ar:'ألعاب أخرى ▾'},d:{en:'Shows the other balance games for your age, like Today’s puzzle.',uz:'Yoshingizga mos boshqa tarozi oʻyinlarini, masalan, Bugungi jumboqni koʻrsatadi.',ru:'Показывает другие игры с весами для твоего возраста, например «Задача дня».',ar:'يُظهر ألعاب الميزان الأخرى المناسبة لعمرك، مثل «لغز اليوم».'}}],
  ex:{en:'The scale shows 2x + 3 = x + 10. Try x = 5 and press Weigh it: left = 13, right = 15, so the right side is heavier. Try x = 7: left = 17, right = 17. Balanced!',
   uz:'Tarozida 2x + 3 = x + 10. x = 5 ni sinab “Tortib koʻr” ni bosing: chap = 13, oʻng = 15, oʻng tomon ogʻirroq. x = 7 ni sinang: chap = 17, oʻng = 17. Teng boʻldi!',
   ru:'На весах 2x + 3 = x + 10. Попробуй x = 5 и нажми «Взвесить»: слева 13, справа 15 — правая сторона тяжелее. Попробуй x = 7: слева 17, справа 17. Равновесие!',
   ar:'على الميزان ⁦2x + 3 = x + 10⁩. جرّب ⁦x = 5⁩ واضغط «زِن»: اليسار = 13 واليمين = 15، فاليمين أثقل. جرّب ⁦x = 7⁩: اليسار = 17 واليمين = 17. توازن!'}},
 bakery:{
  keys:[
   {k:{en:'Orders',uz:'Buyurtmalar',ru:'Заказы',ar:'الطلبات'},d:{en:'Cut a pie and serve exactly the fraction the guest asks for.',uz:'Pirogni kesing va mehmon soʻragan kasr qismini aynan bering.',ru:'Разрежь пирог и подай ровно ту долю, что просит гость.',ar:'اقطع الفطيرة وقدّم الكسر الذي يطلبه الضيف بالضبط.'}},
   {k:{en:'3 slices',uz:'3 boʻlak',ru:'3 частей',ar:'3 قطع'},d:{en:'A cutter button: it cuts the pie into that many equal slices.',uz:'Pichoq tugmasi: pirogni shuncha teng boʻlakka kesadi.',ru:'Кнопка-нож: режет пирог на столько равных частей.',ar:'زر السكين: يقطع الفطيرة إلى هذا العدد من القطع المتساوية.'}},
   {k:{en:'Serve',uz:'Berish',ru:'Подать',ar:'قدّم'},d:{en:'Checks the slices you tapped against the order.',uz:'Siz bosgan boʻlaklarni buyurtma bilan solishtiradi.',ru:'Сверяет выбранные куски с заказом.',ar:'يقارن القطع التي اخترتها بالطلب.'}},
   {k:{en:'Which is more?',uz:'Qaysi koʻproq?',ru:'Что больше?',ar:'أيّهما أكثر؟'},d:{en:'Compare two fractions and tap the bigger one, or “Same amount”.',uz:'Ikki kasrni solishtiring va kattasini yoki “Bir xil” ni bosing.',ru:'Сравни две дроби и нажми большую или «Поровну».',ar:'قارن كسرين واضغط الأكبر، أو «الكمية نفسها».'}},
   {k:{en:'Iftar Rush',uz:'Iftorga tayyor',ru:'К ифтару',ar:'قبل الإفطار'},d:{en:'Six orders in a row. The timer stays off unless you turn it on.',uz:'Ketma-ket olti buyurtma. Taymer siz yoqmaguningizcha oʻchiq.',ru:'Шесть заказов подряд. Таймер выключен, пока ты его не включишь.',ar:'ستة طلبات متتالية. يبقى المؤقت متوقفًا ما لم تشغّله.'}}],
  ex:{en:'Order: “Serve 3/4 of the apple pie.” Tap 4 slices to cut the pie into quarters, tap 3 of the slices, then press Serve. 3 quarters = 3/4. Order served!',
   uz:'Buyurtma: “Olma pirogining 3/4 qismini bering.” Pirogni toʻrtga kesish uchun “4 boʻlak” ni bosing, 3 ta boʻlakni tanlang, keyin “Berish” ni bosing. 3 ta chorak = 3/4. Buyurtma berildi!',
   ru:'Заказ: «Подайте 3/4 яблочного пирога». Нажми «4 частей», чтобы разрезать пирог на четверти, выбери 3 куска и нажми «Подать». 3 четверти = 3/4. Заказ подан!',
   ar:'الطلب: «قدّم ⁦3/4⁩ من فطيرة التفاح». اضغط «4 قطع» لتقسمها أرباعًا، واختر 3 قطع، ثم اضغط «قدّم». 3 أرباع = ⁦3/4⁩. تم تقديم الطلب!'}},
 rocket:{
  keys:[
   {k:{en:'Land',uz:'Qoʻnish',ru:'Посадка',ar:'الهبوط'},d:{en:'Drag the rocket (or tap the line) to the target number.',uz:'Raketani nishondagi songa suring (yoki chiziqni bosing).',ru:'Перетащи ракету (или нажми на прямую) к нужному числу.',ar:'اسحب الصاروخ (أو اضغط على الخط) إلى الرقم المطلوب.'}},
   {k:{en:'Launch',uz:'Uchirish',ru:'Пуск',ar:'انطلق'},d:{en:'Flies the rocket to your spot and shows how close you were.',uz:'Raketani siz tanlagan joyga uchiradi va qanchalik yaqin boʻlganingizni koʻrsatadi.',ru:'Отправляет ракету на выбранное место и показывает, насколько ты был близок.',ar:'يطلق الصاروخ إلى المكان الذي اخترته ويُظهر كم كنت قريبًا.'}},
   {k:{en:'Where did it land?',uz:'Qayerga qoʻndi?',ru:'Где села?',ar:'أين هبط؟'},d:{en:'The rocket is already down: read the line and pick its number.',uz:'Raketa allaqachon qoʻngan: chiziqni oʻqib, uning sonini tanlang.',ru:'Ракета уже села: посмотри на прямую и выбери её число.',ar:'الصاروخ هبط: اقرأ الخط واختر رقمه.'}},
   {k:{en:'Zoom Lens',uz:'Lupa',ru:'Лупа',ar:'العدسة'},d:{en:'Zoom in step by step to find decimals like 0.37.',uz:'0.37 kabi oʻnli kasrlarni topish uchun bosqichma-bosqich kattalashtiring.',ru:'Приближай шаг за шагом, чтобы найти дроби вроде 0,37.',ar:'كبّر خطوة بخطوة لتجد أعدادًا عشرية مثل 0.37.'}}],
  ex:{en:'“Land on 73.” The line goes 0, 10, 20 … 100. 73 is between 70 and 80, a little closer to 70. Drag the rocket there and press Launch.',
   uz:'“73 ga qoʻning.” Chiziq 0, 10, 20 … 100. 73 soni 70 bilan 80 orasida, 70 ga biroz yaqinroq. Raketani oʻsha yerga suring va “Uchirish” ni bosing.',
   ru:'«Посадите ракету на 73». На прямой 0, 10, 20 … 100. 73 — между 70 и 80, чуть ближе к 70. Перетащи ракету туда и нажми «Пуск».',
   ar:'«اهبط على 73». الخط فيه 0، 10، 20 … 100. يقع 73 بين 70 و80، وهو أقرب قليلًا إلى 70. اسحب الصاروخ إلى هناك واضغط «انطلق».'}},
 tenframe:{
  keys:[
   {k:{en:'The squares',uz:'Kataklar',ru:'Клетки',ar:'المربعات'},d:{en:'Tap a square to put a date in. Tap it again to take it out.',uz:'Xurmo qoʻyish uchun katakni bosing. Olish uchun yana bosing.',ru:'Нажми клетку, чтобы положить финик. Нажми ещё раз, чтобы убрать.',ar:'اضغط مربعًا لتضع تمرة. اضغطه مرة أخرى لتزيلها.'}},
   {k:{en:'✓ Done / ✓ Check',uz:'✓ Tayyor / ✓ Tekshirish',ru:'✓ Готово / ✓ Проверить',ar:'✓ تم / ✓ تحقّق'},d:{en:'Press it when you think your answer is right.',uz:'Javobingiz toʻgʻri deb oʻylasangiz, bosing.',ru:'Нажми, когда думаешь, что ответ верный.',ar:'اضغطه عندما تظن أن جوابك صحيح.'}},
   {k:{en:'Show again',uz:'Yana koʻrsat',ru:'Показать ещё',ar:'أظهر مرة أخرى'},d:{en:'In “Look fast!” rounds, shows the frame one more time.',uz:'“Tez qarang!” raundlarida ramkani yana bir bor koʻrsatadi.',ru:'В раундах «Смотри быстро!» показывает рамку ещё раз.',ar:'في جولات «انظر بسرعة!» يُظهر الإطار مرة أخرى.'}},
   {k:{en:'Make 10',uz:'10 qilish',ru:'Собрать 10',ar:'كوّن 10'},d:{en:'Moves dates over to fill one frame first, which makes adding easy.',uz:'Avval bitta ramkani toʻldirish uchun xurmolarni oʻtkazadi — qoʻshish osonlashadi.',ru:'Перекладывает финики, чтобы сначала заполнить одну рамку — так легче складывать.',ar:'ينقل التمر ليملأ إطارًا واحدًا أولًا، فيسهل الجمع.'}}],
  ex:{en:'“Put 4 in the frame.” Tap 4 squares: 1, 2, 3, 4. Then press ✓ Done. The frame has 10 squares, so you can also see that 6 are still empty.',
   uz:'“Ramkaga 4 ta qoʻying.” 4 ta katakni bosing: 1, 2, 3, 4. Keyin “Tayyor” ni bosing. Ramkada 10 ta katak bor, demak 6 tasi hali boʻsh.',
   ru:'«Положи 4 в рамку». Нажми 4 клетки: 1, 2, 3, 4. Потом нажми «Готово». В рамке 10 клеток, значит, 6 ещё пустые.',
   ar:'«ضع 4 في الإطار». اضغط 4 مربعات: 1، 2، 3، 4. ثم اضغط «تم». في الإطار 10 مربعات، إذن 6 ما زالت فارغة.'}},
 makenumber:{
  keys:[
   {k:{en:'Number, sign, number',uz:'Son, belgi, son',ru:'Число, знак, число',ar:'رقم، إشارة، رقم'},d:{en:'Tap a tile, then + − × or ÷, then another tile. The two tiles join into one new tile.',uz:'Kartani, keyin + − × yoki ÷ ni, keyin boshqa kartani bosing. Ikkalasi bitta yangi kartaga aylanadi.',ru:'Нажми плитку, потом + − × или ÷, потом другую плитку. Они сольются в одну новую.',ar:'اضغط بطاقة، ثم + − × أو ÷، ثم بطاقة أخرى. تندمج البطاقتان في بطاقة جديدة.'}},
   {k:{en:'↶ Undo',uz:'↶ Orqaga',ru:'↶ Отменить',ar:'↶ تراجع'},d:{en:'Takes back your last step.',uz:'Oxirgi qadamingizni bekor qiladi.',ru:'Отменяет последний шаг.',ar:'يلغي خطوتك الأخيرة.'}},
   {k:{en:'⟲ Start over',uz:'⟲ Qaytadan',ru:'⟲ Сначала',ar:'⟲ من البداية'},d:{en:'Puts all the tiles back as they were at the start.',uz:'Hamma kartalarni boshidagi holatiga qaytaradi.',ru:'Возвращает все плитки, как было в начале.',ar:'يعيد كل البطاقات كما كانت في البداية.'}},
   {k:{en:'💡 Hint',uz:'💡 Yordam',ru:'💡 Подсказка',ar:'💡 تلميح'},d:{en:'Lights up one good step. After a hint, “Show a way” appears if you want the whole answer.',uz:'Bitta yaxshi qadamni yoritadi. Yordamdan keyin, butun javob kerak boʻlsa, “Yechimni koʻrsat” chiqadi.',ru:'Подсвечивает один удачный шаг. После подсказки появится «Показать решение», если нужен весь ответ.',ar:'يضيء خطوة جيدة واحدة. بعد التلميح يظهر «أظهر طريقة» إن أردت الحل كله.'}}],
  ex:{en:'Target 13, tiles 2, 7, 8. Tap 7, then +, then 8: they join into a new tile, 15. Now tap 15, then −, then 2: 15 − 2 = 13. Every tile is used once. Solved!',
   uz:'Maqsad 13, kartalar 2, 7, 8. 7 + 8 = 15 ni qiling, keyin 15 − 2 = 13. Har bir karta bir marta ishlatildi. Yechildi!',
   ru:'Цель 13, плитки 2, 7, 8. Сделай 7 + 8 = 15, потом 15 − 2 = 13. Каждая плитка использована один раз. Решено!',
   ar:'الهدف 13، والبطاقات 2، 7، 8. اصنع ⁦7 + 8 = 15⁩، ثم ⁦15 − 2 = 13⁩. استُعملت كل بطاقة مرة واحدة. تم الحل!'}},
 estimationjar:{
  keys:[
   {k:{en:'Number buttons',uz:'Son tugmalari',ru:'Кнопки с числами',ar:'أزرار الأرقام'},d:{en:'For younger players: tap the guess you think is closest.',uz:'Kichiklar uchun: eng yaqin deb oʻylagan taxminingizni bosing.',ru:'Для младших: нажми догадку, которая кажется ближе всего.',ar:'للأصغر سنًا: اضغط التخمين الذي تظنه الأقرب.'}},
   {k:{en:'− / + and the slider',uz:'− / + va surgich',ru:'− / + и ползунок',ar:'− / + والمنزلق'},d:{en:'Move your guess down or up.',uz:'Taxminingizni kamaytiring yoki oshiring.',ru:'Уменьшай или увеличивай догадку.',ar:'حرّك تخمينك للأسفل أو للأعلى.'}},
   {k:{en:'✓ Lock it in',uz:'✓ Tasdiqlash',ru:'✓ Готово',ar:'✓ ثبّت'},d:{en:'Saves your guess. Then the jar is counted in tens so you can see how close you were.',uz:'Taxminingizni saqlaydi. Keyin banka oʻnlab sanaladi va qanchalik yaqinligingiz koʻrinadi.',ru:'Сохраняет догадку. Потом банку считают десятками, и видно, насколько ты был близок.',ar:'يحفظ تخمينك. ثم تُعدّ الجرة بالعشرات لترى كم كنت قريبًا.'}},
   {k:{en:'⭐ Star zone',uz:'⭐ Yulduz zonasi',ru:'⭐ Зона звезды',ar:'⭐ منطقة النجمة'},d:{en:'How close you must be to win a star.',uz:'Yulduz olish uchun qanchalik yaqin boʻlish kerakligi.',ru:'Насколько близко нужно угадать, чтобы получить звезду.',ar:'كم يجب أن تقترب لتربح نجمة.'}}],
  ex:{en:'A small jar holds 10 dates. The big jar looks about 9 small jars full. Step 1: 50 is surely too low. Step 2: 150 is surely too high. Step 3: guess 90 and lock it in. The real count is 87 — within 5, so you win a star.',
   uz:'Kichik bankada 10 ta xurmo. Katta banka taxminan 9 ta kichik bankaga teng. 1-qadam: 50 albatta juda kam. 2-qadam: 150 albatta juda koʻp. 3-qadam: 90 deb taxmin qiling va tasdiqlang. Aslida 87 ta — 5 ichida, yulduz sizniki.',
   ru:'В маленькой банке 10 фиников. Большая — примерно как 9 маленьких. Шаг 1: 50 — точно мало. Шаг 2: 150 — точно много. Шаг 3: угадай 90 и нажми «Готово». На самом деле 87 — разница меньше 5, звезда твоя.',
   ar:'في الجرة الصغيرة 10 تمرات. والكبيرة تبدو كـ9 جرار صغيرة تقريبًا. الخطوة 1: 50 قليل بالتأكيد. الخطوة 2: 150 كثير بالتأكيد. الخطوة 3: خمّن 90 وثبّت. العدد الحقيقي 87 — الفرق أقل من 5، فتربح نجمة.'}},
 cagesums:{
  keys:[
   {k:{en:'Square, then number',uz:'Katak, keyin son',ru:'Клетка, потом число',ar:'مربع ثم رقم'},d:{en:'Tap an empty square, then a number below to write it in. ⌫ rubs it out.',uz:'Boʻsh katakni, keyin pastdagi sonni bosing. ⌫ uni oʻchiradi.',ru:'Нажми пустую клетку, потом число внизу. ⌫ стирает.',ar:'اضغط مربعًا فارغًا ثم رقمًا في الأسفل لتكتبه. ⌫ يمحوه.'}},
   {k:{en:'5+',uz:'5+',ru:'5+',ar:'5+'},d:{en:'A cage clue: the numbers inside that thick border add up to 5. Two cages can have the same clue.',uz:'Qafas belgisi: qalin chiziq ichidagi sonlar yigʻindisi 5. Ikki qafasda bir xil belgi boʻlishi mumkin.',ru:'Подсказка области: числа внутри жирной рамки в сумме дают 5. У двух областей может быть одинаковая подсказка.',ar:'دليل القفص: مجموع الأرقام داخل الحد السميك 5. قد يكون لقفصين الدليل نفسه.'}},
   {k:{en:'✓ Check',uz:'✓ Tekshirish',ru:'✓ Проверить',ar:'✓ تحقّق'},d:{en:'Marks any square that is not right yet.',uz:'Hali notoʻgʻri boʻlgan kataklarni belgilaydi.',ru:'Отмечает клетки, которые пока неверны.',ar:'يعلّم أي مربع غير صحيح بعد.'}},
   {k:{en:'💡 Hint',uz:'💡 Yordam',ru:'💡 Подсказка',ar:'💡 تلميح'},d:{en:'Explains how to work out one square, using its row, column and cage.',uz:'Bitta katakni qatori, ustuni va qafasi orqali qanday topishni tushuntiradi.',ru:'Объясняет, как найти одну клетку по её ряду, столбцу и области.',ar:'يشرح كيف تجد مربعًا واحدًا من صفه وعموده وقفصه.'}},
   {k:{en:'New puzzle',uz:'Yangi jumboq',ru:'Новая',ar:'لغز جديد'},d:{en:'Starts a different grid.',uz:'Boshqa jadvalni boshlaydi.',ru:'Начинает другую сетку.',ar:'يبدأ شبكة أخرى.'}}],
  ex:{en:'3×3 grid, use 1, 2, 3. A cage of two squares says 5+, so it holds 2 and 3. A one-square cage says 3, so write 3 there. Then 2 must go in the other square of the 5+ cage in that row.',
   uz:'3×3 jadval, 1, 2, 3 ishlatiladi. Ikki katakli qafasda 5+, demak unda 2 va 3. Bir katakli qafasda 3 — oʻsha yerga 3 yozing. Keyin 5+ qafasning shu qatordagi boshqa katagiga 2 tushadi.',
   ru:'Сетка 3×3, числа 1, 2, 3. В области из двух клеток 5+ — значит, там 2 и 3. В области из одной клетки 3 — пиши 3. Тогда в другую клетку области 5+ в этом ряду идёт 2.',
   ar:'شبكة ⁦3×3⁩ والأرقام 1، 2، 3. قفص من مربعين دليله 5+، إذن فيه 2 و3. قفص من مربع واحد دليله 3، فاكتب 3 فيه. عندها يذهب 2 إلى المربع الآخر من قفص 5+ في ذلك الصف.'}},
 gardenplots:{
  keys:[
   {k:{en:'The soil',uz:'Tuproq',ru:'Земля',ar:'التربة'},d:{en:'Tap or drag over squares to add them to your bed. Tap a square again to remove it.',uz:'Polizga qoʻshish uchun kataklarni bosing yoki ustidan suring. Olib tashlash uchun yana bosing.',ru:'Нажимай или проводи по клеткам, чтобы добавить их к грядке. Нажми ещё раз, чтобы убрать.',ar:'اضغط على المربعات أو اسحب فوقها لتضيفها إلى الحوض. اضغط مرة أخرى لإزالتها.'}},
   {k:{en:'Clear',uz:'Tozala',ru:'Очистить',ar:'امسح'},d:{en:'Empties the whole garden so you can start again.',uz:'Butun bogʻni tozalaydi, qaytadan boshlashingiz mumkin.',ru:'Очищает весь огород, чтобы начать заново.',ar:'يفرغ الحديقة كلها لتبدأ من جديد.'}},
   {k:{en:'Count for me',uz:'Sanab ber',ru:'Посчитай',ar:'احسب لي'},d:{en:'Shows the area and fence of your bed so far.',uz:'Polizingizning hozirgi yuzasi va panjarasini koʻrsatadi.',ru:'Показывает площадь и забор твоей грядки сейчас.',ar:'يُظهر مساحة حوضك وسياجه حتى الآن.'}},
   {k:{en:'Plant it!',uz:'Ek!',ru:'Сажаем!',ar:'ازرع!'},d:{en:'Checks your bed against the task.',uz:'Polizingizni topshiriq bilan solishtiradi.',ru:'Проверяет грядку по заданию.',ar:'يتحقق من حوضك حسب المهمة.'}}],
  ex:{en:'“Make a bed with an area of 12 squares and a fence of 14.” Colour 3 rows of 4 squares: area 3 × 4 = 12, fence 4 + 3 + 4 + 3 = 14. Press Plant it!',
   uz:'“Yuzasi 12 katak, panjarasi 14 boʻlgan poliz yasang.” 4 tadan 3 qator katak boʻyang: yuza 3 × 4 = 12, panjara 4 + 3 + 4 + 3 = 14. “Ek!” ni bosing.',
   ru:'«Сделай грядку площадью 12 клеток с забором 14». Закрась 3 ряда по 4 клетки: площадь 3 × 4 = 12, забор 4 + 3 + 4 + 3 = 14. Нажми «Сажаем!».',
   ar:'«اصنع حوضًا مساحته 12 مربعًا وسياجه 14». لوّن 3 صفوف في كل منها 4 مربعات: المساحة ⁦3 × 4 = 12⁩، والسياج ⁦4 + 3 + 4 + 3 = 14⁩. اضغط «ازرع!».'}},
 datadetective:{
  keys:[
   {k:{en:'Bar charts',uz:'Ustunli diagrammalar',ru:'Столбчатые диаграммы',ar:'الأعمدة البيانية'},d:{en:'Build the chart from the table, then answer questions.',uz:'Jadvaldan diagramma tuzing, keyin savollarga javob bering.',ru:'Построй диаграмму по таблице и ответь на вопросы.',ar:'ابنِ المخطط من الجدول ثم أجب عن الأسئلة.'}},
   {k:{en:'Check my chart',uz:'Diagrammani tekshir',ru:'Проверить диаграмму',ar:'تحقّق من مخططي'},d:{en:'Checks that every bar matches its number in the table.',uz:'Har bir ustun jadvaldagi soniga mosligini tekshiradi.',ru:'Проверяет, что каждый столбец совпадает с числом в таблице.',ar:'يتحقق من أن كل عمود يطابق رقمه في الجدول.'}},
   {k:{en:'Submit',uz:'Javob berish',ru:'Ответить',ar:'إرسال'},d:{en:'Sends the answer you tapped. Only your first answer counts for the star.',uz:'Tanlagan javobingizni yuboradi. Yulduz uchun faqat birinchi javob hisoblanadi.',ru:'Отправляет выбранный ответ. Для звезды считается только первый ответ.',ar:'يرسل الجواب الذي اخترته. لا تُحسب للنجمة إلا إجابتك الأولى.'}},
   {k:{en:'Averages',uz:'Oʻrtacha qiymatlar',ru:'Средние',ar:'المتوسطات'},d:{en:'Mean, median, mode and range of a small list.',uz:'Kichik roʻyxatning oʻrta qiymati, medianasi, modasi va oraligʻi.',ru:'Среднее, медиана, мода и размах небольшого списка.',ar:'المتوسط والوسيط والمنوال والمدى لقائمة صغيرة.'}}],
  ex:{en:'Dates eaten: 1, 2, 1, 3, 1. The mode is the most common value: 1 appears three times, so the mode is 1. The mean is (1+2+1+3+1) ÷ 5 = 8 ÷ 5 = 1.6.',
   uz:'Yeyilgan xurmolar: 1, 2, 1, 3, 1. Moda — eng koʻp uchraydigan qiymat: 1 uch marta bor, demak moda 1. Oʻrta qiymat (1+2+1+3+1) ÷ 5 = 8 ÷ 5 = 1,6.',
   ru:'Съедено фиников: 1, 2, 1, 3, 1. Мода — самое частое значение: 1 встречается три раза, значит, мода 1. Среднее: (1+2+1+3+1) ÷ 5 = 8 ÷ 5 = 1,6.',
   ar:'التمرات المأكولة: 1، 2، 1، 3، 1. المنوال هو القيمة الأكثر تكرارًا: 1 تكرر ثلاث مرات، إذن المنوال 1. والمتوسط ⁦(1+2+1+3+1) ÷ 5 = 8 ÷ 5 = 1.6⁩.'}},
 linerider:{
  keys:[
   {k:{en:'− / + and the slider',uz:'− / + va surgich',ru:'− / + и ползунок',ar:'− / + والمنزلق'},d:{en:'Change one number in the equation (m, b, a…). The track moves as you change it.',uz:'Tenglamadagi bitta sonni (m, b, a…) oʻzgartiradi. Yoʻl ham birga siljiydi.',ru:'Меняет одно число в уравнении (m, b, a…). Трасса двигается вместе с ним.',ar:'يغيّر رقمًا واحدًا في المعادلة (m، b، a…). يتحرك المسار معه.'}},
   {k:{en:'Hint',uz:'Yordam',ru:'Подсказка',ar:'تلميح'},d:{en:'Explains how to work out the numbers from two of the stars.',uz:'Ikki yulduz orqali sonlarni qanday topishni tushuntiradi.',ru:'Объясняет, как найти числа по двум звёздам.',ar:'يشرح كيف تجد الأرقام من نجمتين.'}},
   {k:{en:'Roll',uz:'Dumalat',ru:'Катить',ar:'دحرج'},d:{en:'Rolls the marble along your graph. It must pass through every star.',uz:'Sharni grafigingiz boʻylab dumalatadi. U har bir yulduzdan oʻtishi kerak.',ru:'Катит шарик по графику. Он должен пройти через каждую звезду.',ar:'يدحرج الكرة على رسمك. يجب أن تمر بكل نجمة.'}}],
  ex:{en:'Stars at (0, 2), (5, 7) and (7, 9). The track is y = x − 3: the slope is right but it is 5 too low. Press + on b until y = x + 2, then press Roll.',
   uz:'Yulduzlar (0, 2), (5, 7) va (7, 9) da. Yoʻl y = x − 3: qiyalik toʻgʻri, lekin 5 ga past. y = x + 2 boʻlguncha b ning + tugmasini bosing, keyin “Dumalat” ni bosing.',
   ru:'Звёзды в (0, 2), (5, 7) и (7, 9). Трасса y = x − 3: наклон верный, но на 5 ниже. Нажимай + у b, пока не будет y = x + 2, потом «Катить».',
   ar:'النجوم عند (0، 2) و(5، 7) و(7، 9). المسار ⁦y = x − 3⁩: الميل صحيح لكنه أدنى بـ5. اضغط + عند b حتى يصير ⁦y = x + 2⁩، ثم اضغط «دحرج».'}},
 peekcount:{
  keys:[
   {k:{en:'The groups',uz:'Guruhlar',ru:'Группы',ar:'المجموعات'},d:{en:'Tap the group with the same number you saw.',uz:'Koʻrgan soningizga teng guruhni bosing.',ru:'Нажми на группу, где столько же, сколько ты увидел.',ar:'اضغط المجموعة التي فيها العدد الذي رأيته.'}},
   {k:{en:'Peek again',uz:'Yana qarash',ru:'Ещё взгляд',ar:'انظر مرة أخرى'},d:{en:'Shows the hidden group once more.',uz:'Yashiringan guruhni yana bir bor koʻrsatadi.',ru:'Ещё раз показывает спрятанную группу.',ar:'يُظهر المجموعة المخفية مرة أخرى.'}}],
  ex:{en:'Three oranges peek out, then hide behind a curtain. Below are groups of 2, 3 and 1 dates. Tap the group of 3.',
   uz:'Uchta apelsin koʻrinib, parda ortiga yashirinadi. Pastda 2, 3 va 1 ta xurmoli guruhlar. 3 ta xurmoli guruhni bosing.',
   ru:'Три апельсина выглядывают и прячутся за шторкой. Внизу группы из 2, 3 и 1 финика. Нажми на группу из 3.',
   ar:'تظهر ثلاث برتقالات ثم تختبئ خلف ستارة. في الأسفل مجموعات من 2 و3 و1 تمرات. اضغط مجموعة الـ3.'}},
 beadsnakes:{
  keys:[
   {k:{en:'Number buttons',uz:'Son tugmalari',ru:'Кнопки с числами',ar:'أزرار الأرقام'},d:{en:'Pick the snake that reaches the fruit exactly, or how many beads to snip off when a snake is too long.',uz:'Mevaga aynan yetadigan ilonni yoki ilon uzun boʻlsa, nechta munchoq kesishni tanlang.',ru:'Выбери змейку, которая точно дотянется до фрукта, или сколько бусин отрезать, если змейка длинная.',ar:'اختر الثعبان الذي يصل إلى الفاكهة تمامًا، أو كم خرزة تقص إن كان الثعبان طويلًا.'}},
   {k:{en:'✓ Check',uz:'✓ Tekshirish',ru:'✓ Проверить',ar:'✓ تحقّق'},d:{en:'Checks the number you picked.',uz:'Tanlagan soningizni tekshiradi.',ru:'Проверяет выбранное число.',ar:'يتحقق من الرقم الذي اخترته.'}},
   {k:{en:'Hint',uz:'Yordam',ru:'Подсказка',ar:'تلميح'},d:{en:'Shows how to count on from the end of the snake.',uz:'Ilonning oxiridan qanday sanashni koʻrsatadi.',ru:'Показывает, как считать дальше от конца змейки.',ar:'يُظهر كيف تعدّ من نهاية الثعبان.'}}],
  ex:{en:'The first snake is 5 beads long and the fruit is at 7. 5 + ? = 7. Count on from 5: 6, 7 — that is 2. Tap 2, then ✓ Check.',
   uz:'Birinchi ilon 5 munchoqli, meva 7 da. 5 + ? = 7. 5 dan sanang: 6, 7 — bu 2. 2 ni bosing, keyin ✓ Tekshirish.',
   ru:'Первая змейка из 5 бусин, фрукт на 7. 5 + ? = 7. Считай от 5: 6, 7 — это 2. Нажми 2, потом ✓ Проверить.',
   ar:'الثعبان الأول طوله 5 خرزات والفاكهة عند 7. ‏⁦5 + ? = 7⁩. عُدّ من 5: 6، 7 — هذا 2. اضغط 2 ثم ✓ تحقّق.'}},
 factstudio:{
  keys:[
   {k:{en:'Sure / Not sure',uz:'Ishonchim komil / Ishonchim yoʻq',ru:'Уверен / Не уверен',ar:'متأكد / غير متأكد'},d:{en:'Age 9 and up: say how sure you are before you answer. It helps you see which facts you really know.',uz:'9 yoshdan: javobdan oldin qanchalik ishonchingiz borligini ayting. Qaysi misollarni yaxshi bilishingiz koʻrinadi.',ru:'С 9 лет: скажи, насколько ты уверен, до ответа. Так видно, какие примеры ты правда знаешь.',ar:'من سن 9: قل مدى تأكدك قبل أن تجيب، لترى أي الحقائق تعرفها حقًا.'}},
   {k:{en:'Number pad  ⌫  ✓',uz:'Raqamlar paneli  ⌫  ✓',ru:'Цифровая панель  ⌫  ✓',ar:'لوحة الأرقام  ⌫  ✓'},d:{en:'Type your answer, ⌫ rubs out a digit, ✓ checks it.',uz:'Javobni yozing, ⌫ raqamni oʻchiradi, ✓ tekshiradi.',ru:'Набери ответ: ⌫ стирает цифру, ✓ проверяет.',ar:'اكتب جوابك؛ ⌫ يمحو رقمًا، و✓ يتحقق منه.'}},
   {k:{en:'Timer',uz:'Taymer',ru:'Таймер',ar:'المؤقت'},d:{en:'Optional. Tap it to show or hide the seconds.',uz:'Ixtiyoriy. Soniyalarni koʻrsatish yoki yashirish uchun bosing.',ru:'По желанию. Нажми, чтобы показать или скрыть секунды.',ar:'اختياري. اضغطه لإظهار الثواني أو إخفائها.'}},
   {k:{en:'● Star ✎',uz:'● Yulduz ✎',ru:'● Звезда ✎',ar:'● نجمة ✎'},d:{en:'Your studio badge. Tap it to change its shape, colour and stage name.',uz:'Studiya nishoningiz. Shakli, rangi va sahna ismini oʻzgartirish uchun bosing.',ru:'Твой значок студии. Нажми, чтобы сменить форму, цвет и псевдоним.',ar:'شارة الاستوديو. اضغطها لتغيير شكلها ولونها واسمك المستعار.'}}],
  ex:{en:'You see 6 × 8 = ?. Tap Sure, type 48 and press ✓. Right! If you get it wrong, the game shows the answer and a way to think: 6 × 4 = 24, and double it is 48.',
   uz:'Siz 6 × 8 = ? ni koʻrasiz. “Ishonchim komil” ni bosing, 48 ni yozib, ✓ ni bosing. Toʻgʻri! Xato qilsangiz, oʻyin javobni va oʻylash yoʻlini koʻrsatadi: 6 × 4 = 24, ikki baravari 48.',
   ru:'Ты видишь 6 × 8 = ?. Нажми «Уверен», набери 48 и нажми ✓. Верно! Если ошибёшься, игра покажет ответ и способ подумать: 6 × 4 = 24, а вдвое больше — 48.',
   ar:'ترى ⁦6 × 8 = ؟⁩. اضغط «متأكد» واكتب 48 ثم اضغط ✓. صحيح! إن أخطأت تعرض اللعبة الجواب وطريقة للتفكير: ⁦6 × 4 = 24⁩، وضعفها 48.'}},
 balancepuzzles:{
  keys:[
   {k:{en:'+ Add a block to A',uz:'+ A ga gʻisht qoʻshish',ru:'+ Добавить блок к A',ar:'+ أضف قطعة إلى A'},d:{en:'First puzzles: make bar A as long as bar B.',uz:'Birinchi jumboqlar: A ustunini B bilan teng qiling.',ru:'Первые задачи: сделай полоску A такой же длины, как B.',ar:'الألغاز الأولى: اجعل الشريط A بطول الشريط B.'}},
   {k:{en:'Take 1 weight off both sides',uz:'Ikkala tomondan 1 tadan tosh olish',ru:'Снять по 1 гире с обеих сторон',ar:'أزل وزنًا واحدًا من الجهتين'},d:{en:'Removes the same weight from each side, so the scale stays level.',uz:'Har bir tomondan bir xil tosh oladi, tarozi teng qoladi.',ru:'Снимает одинаковую гирю с каждой стороны — весы остаются ровными.',ar:'يزيل الوزن نفسه من كل جهة، فيبقى الميزان مستويًا.'}},
   {k:{en:'Split both sides into equal groups',uz:'Ikkala tomonni teng guruhlarga boʻlish',ru:'Разделить обе стороны на равные группы',ar:'قسّم الجهتين إلى مجموعات متساوية'},d:{en:'When only bags are left on the left, share both sides into the same number of groups.',uz:'Chapda faqat xaltalar qolganda, ikkala tomonni bir xil sonli guruhlarga boʻling.',ru:'Когда слева остались только мешочки, раздели обе стороны на одинаковое число групп.',ar:'عندما لا يبقى في اليسار إلا الأكياس، قسّم الجهتين إلى العدد نفسه من المجموعات.'}}],
  ex:{en:'Left: 2 bags and 3 weights. Right: 11 weights. Take 3 off both sides: 2 bags = 8. Split both sides into 2 groups: 1 bag = 4.',
   uz:'Chapda: 2 xalta va 3 tosh. Oʻngda: 11 tosh. Ikkala tomondan 3 tadan oling: 2 xalta = 8. Ikkala tomonni 2 guruhga boʻling: 1 xalta = 4.',
   ru:'Слева: 2 мешочка и 3 гири. Справа: 11 гирь. Сними по 3 с обеих сторон: 2 мешочка = 8. Раздели обе стороны на 2 группы: 1 мешочек = 4.',
   ar:'اليسار: كيسان و3 أوزان. اليمين: 11 وزنًا. أزل 3 من الجهتين: كيسان = 8. قسّم الجهتين إلى مجموعتين: كيس واحد = 4.'}},
 market:{
  keys:[
   {k:{en:'Sell',uz:'Sotish',ru:'Продавать',ar:'البيع'},d:{en:'Tap coins and notes to put them on the counter: the exact price, or the change.',uz:'Tanga va pullarni bosib peshtaxtaga qoʻying: aniq narxni yoki qaytimni.',ru:'Нажимай на монеты и купюры, чтобы выложить на прилавок точную цену или сдачу.',ar:'اضغط العملات والأوراق لتضعها على المنضدة: السعر بالضبط أو الباقي.'}},
   {k:{en:'Shop with a budget',uz:'Byudjet bilan xarid',ru:'Покупки с бюджетом',ar:'التسوق بميزانية'},d:{en:'Fill the basket without spending more than you have.',uz:'Bor pulingizdan oshirmay savatni toʻldiring.',ru:'Наполни корзину и не потрать больше, чем есть.',ar:'املأ السلة دون أن تنفق أكثر مما معك.'}},
   {k:{en:'More games ▾',uz:'Boshqa oʻyinlar ▾',ru:'Ещё игры ▾',ar:'ألعاب أخرى ▾'},d:{en:'Shows the other market games for your age, like Give / Sadaqah.',uz:'Yoshingizga mos boshqa bozor oʻyinlarini, masalan, Sadaqani koʻrsatadi.',ru:'Показывает другие игры рынка для твоего возраста, например «Садака».',ar:'يُظهر ألعاب السوق الأخرى المناسبة لعمرك، مثل «الصدقة».'}},
   {k:{en:'Give change / Done',uz:'Qaytim berish / Tayyor',ru:'Дать сдачу / Готово',ar:'أعطِ الباقي / تم'},d:{en:'Checks the money on the counter. Clear counter takes it all back.',uz:'Peshtaxtadagi pulni tekshiradi. “Peshtaxtani tozalash” hammasini qaytaradi.',ru:'Проверяет деньги на прилавке. «Очистить прилавок» убирает всё.',ar:'يتحقق من المال على المنضدة. «أفرغ المنضدة» يعيده كله.'}},
   {k:{en:'☰ Other games',uz:'☰ Boshqa oʻyinlar',ru:'☰ Другие игры',ar:'☰ ألعاب أخرى'},d:{en:'Goes back to the list of market games.',uz:'Bozor oʻyinlari roʻyxatiga qaytaradi.',ru:'Возвращает к списку игр рынка.',ar:'يعود إلى قائمة ألعاب السوق.'}}],
  ex:{en:'Sell: dates cost 65¢ and the customer pays with $1. Count up from 65¢: a dime makes 75¢, a quarter makes $1. Tap a 10¢ and a 25¢ coin (35¢ change), then press Give change.',
   uz:'Sotish: xurmo 65¢, xaridor $1 beradi. 65¢ dan sanang: 10¢ bilan 75¢, 25¢ bilan $1. 10¢ va 25¢ tangalarni bosing (35¢ qaytim), keyin “Qaytim berish” ni bosing.',
   ru:'Продавать: финики стоят 65¢, покупатель платит $1. Досчитай от 65¢: 10¢ — будет 75¢, 25¢ — будет $1. Нажми монеты 10¢ и 25¢ (сдача 35¢), потом «Дать сдачу».',
   ar:'البيع: التمر بـ65¢ والزبون يدفع $1. عُدّ من 65¢: بـ10¢ تصير 75¢، وبـ25¢ تصير $1. اضغط عملتي 10¢ و25¢ (الباقي 35¢)، ثم اضغط «أعطِ الباقي».'}},
 coinjars:{
  keys:[
   {k:{en:'Spend jar · Save jar · Give jar',uz:'Sarflash · Jamgʻarish · Ehson bankalari',ru:'Банки «Тратить» · «Копить» · «Дарить»',ar:'جرّة الإنفاق · الادّخار · العطاء'},d:{en:'Tap a coin, then a jar, to put it in. Or drag the coin.',uz:'Tangani, keyin bankani bosing. Yoki tangani suring.',ru:'Нажми на монету, потом на банку. Или перетащи монету.',ar:'اضغط عملة ثم جرّة لتضعها فيها، أو اسحب العملة.'}},
   {k:{en:'A coin in a jar',uz:'Bankadagi tanga',ru:'Монета в банке',ar:'عملة في الجرّة'},d:{en:'Tap it to take it back out.',uz:'Uni qaytarib olish uchun bosing.',ru:'Нажми, чтобы вынуть её.',ar:'اضغطها لتخرجها.'}},
   {k:{en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'},d:{en:'Reads the task out loud.',uz:'Topshiriqni ovoz chiqarib oʻqiydi.',ru:'Читает задание вслух.',ar:'يقرأ المهمة بصوت عالٍ.'}}],
  ex:{en:'“Which jar has more money?” The Save jar has 5¢ + 1¢ + 1¢ = 7¢. The Give jar has 1¢ + 1¢ + 1¢ + 1¢ = 4¢. 7 is more than 4, so tap the Save jar.',
   uz:'“Qaysi bankada koʻproq pul bor?” Jamgʻarish bankasida 5¢ + 1¢ + 1¢ = 7¢. Ehson bankasida 1¢ + 1¢ + 1¢ + 1¢ = 4¢. 7 soni 4 dan koʻp, Jamgʻarish bankasini bosing.',
   ru:'«В какой банке больше денег?» В банке «Копить» 5¢ + 1¢ + 1¢ = 7¢. В банке «Дарить» 1¢ + 1¢ + 1¢ + 1¢ = 4¢. 7 больше 4 — нажми банку «Копить».',
   ar:'«أي جرّة فيها مال أكثر؟» في جرّة الادّخار ⁦5¢ + 1¢ + 1¢ = 7¢⁩. وفي جرّة العطاء ⁦1¢ + 1¢ + 1¢ + 1¢ = 4¢⁩. ‏7 أكثر من 4، فاضغط جرّة الادّخار.'}}
});
