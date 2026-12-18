// First-play "How to play" text for every game (en/uz/ru/ar). Written from each game's own code; UZ/RU/AR need a native-speaker check.
const GAME_HOW={
"garage": {
"en": "Pick a mode, then drag a car along its lane, or tap a car and then a square. Cars only slide forward and back. Get the red car out!",
"uz": "Rejimni tanlang, soʻng mashinani yoʻlagi boʻylab suring yoki mashinani, keyin katakni bosing. Mashinalar faqat oldinga va orqaga yuradi. Qizil mashinani chiqishga olib boring!",
"ru": "Выбери режим, потом тяни машину по её полосе или нажми на машину, а затем на клетку. Машины ездят только вперёд и назад. Выведи красную машину к выходу!",
"ar": "اختر نمطًا، ثم اسحب السيارة على مسارها، أو اضغط السيارة ثم مربعًا. السيارات تتحرك إلى الأمام والخلف فقط. أوصل السيارة الحمراء إلى المخرج!"
},
"balance": {
"en": "Pick a mode, then tap − or + to change the weight. Tap Weigh it to test. Make both sides of the scale balance!",
"uz": "Rejimni tanlang, soʻng ogʻirlikni oʻzgartirish uchun − yoki + ni bosing. Sinash uchun «Tortib koʻr»ni bosing. Tarozining ikkala tomonini teng qiling!",
"ru": "Выбери режим, потом нажимай − или +, чтобы изменить вес. Нажми «Взвесить», чтобы проверить. Уравновесь обе чаши весов!",
"ar": "اختر نمطًا، ثم اضغط − أو + لتغيير الوزن. اضغط «زِن» للتجربة. اجعل كفّتي الميزان متوازنتين!"
},
"camel": {
"en": "Pick a mode, then tap arrow blocks to build a program and tap Run. Guide the camel to the oasis without bumping into rocks!",
"uz": "Rejimni tanlang, soʻng strelka bloklarini bosib dastur tuzing va «Ishga tushirish»ni bosing. Tuyani toshlarga urilmasdan vohaga olib boring!",
"ru": "Выбери режим, нажимай на блоки-стрелки, чтобы составить программу, и нажми «Запуск». Доведи верблюда до оазиса, не врезаясь в камни!",
"ar": "اختر نمطًا، ثم اضغط كتل الأسهم لتبني برنامجًا واضغط «شغّل». أوصل الجمل إلى الواحة دون أن يصطدم بالصخور!"
},
"timeline": {
"en": "Pick a mode, then drag the cards into the right order (or use the arrows). Tap Check to see if you got it right!",
"uz": "Rejimni tanlang, soʻng kartalarni toʻgʻri tartibda suring (yoki strelkalardan foydalaning). Keyin javobingizni tekshiring!",
"ru": "Выбери режим, потом перетащи карточки в правильном порядке (или используй стрелки). Затем проверь ответ!",
"ar": "اختر نمطًا، ثم اسحب البطاقات إلى الترتيب الصحيح (أو استخدم الأسهم). ثم تحقّق من إجابتك!"
},
"snake": {
"en": "Pick a mode and speed, then tap Start. Swipe, tap the arrows, or use the arrow keys to steer the snake. Eat the dates to finish the trail!",
"uz": "Rejim va tezlikni tanlang, soʻng «Boshlash»ni bosing. Ilonni boshqarish uchun ekranni suring, strelkalarni yoki klaviatura strelkalarini bosing. Yoʻlni yakunlash uchun xurmolarni yeng!",
"ru": "Выбери режим и скорость, потом нажми «Начать». Проводи пальцем, нажимай стрелки на экране или клавиши, чтобы вести змейку. Съешь финики, чтобы пройти тропу!",
"ar": "اختر النمط والسرعة، ثم اضغط «ابدأ». اسحب أو اضغط الأسهم أو مفاتيح الأسهم لتوجيه الثعبان. كُل التمرات لتُكمل المسار!"
},
"gaterunner": {
"en": "Pick Math or Words. Swipe, tap a lane, or use the arrow keys to steer the caravan into the gate with the right answer. Get most gates right to win!",
"uz": "Matematika yoki Soʻzlarni tanlang. Karvonni toʻgʻri javobli darvozaga kiritish uchun suring, yoʻlakni bosing yoki strelka tugmalaridan foydalaning. Yutish uchun koʻp darvozalarni toʻgʻri tanlang!",
"ru": "Выбери «Математику» или «Слова». Проводи пальцем, нажимай на дорожку или клавиши-стрелки, чтобы въехать в ворота с верным ответом. Угадай больше ворот, чтобы победить!",
"ar": "اختر الرياضيات أو الكلمات. اسحب أو اضغط على مسار أو استخدم مفاتيح الأسهم لتقود القافلة إلى البوابة ذات الإجابة الصحيحة. أصب معظم البوابات لتفوز!"
},
"girihbreaker": {
"en": "Move the paddle with your finger or the arrow keys. Tap to launch the ball. Break every tile before your 3 balls run out!",
"uz": "Raketkani barmoq yoki strelka tugmalari bilan suring. Toʻpni uchirish uchun bosing. 3 ta toʻp tugamasdan barcha koshinlarni sindiring!",
"ru": "Двигай ракетку пальцем или стрелками. Нажми, чтобы запустить мяч. Разбей все плитки, пока не кончились 3 мяча!",
"ar": "حرّك المضرب بإصبعك أو بمفاتيح الأسهم. اضغط لإطلاق الكرة. اكسر كل البلاطات قبل أن تنفد كراتك الثلاث!"
},
"binarylanterns": {
"en": "Tap lanterns to light them. Make the numbers on the lit lanterns add up to the target, or pick the number they show. Then tap Submit.",
"uz": "Fonarlarni yoqish uchun ularni bosing. Yoniq fonarlardagi sonlar yigʻindisi kerakli songa teng boʻlsin yoki ular koʻrsatgan sonni tanlang. Soʻng «Javob berish»ni bosing.",
"ru": "Нажимай на фонарики, чтобы зажечь их. Сделай так, чтобы числа на горящих фонариках дали нужную сумму, или выбери число, которое они показывают. Потом нажми «Ответить».",
"ar": "اضغط على الفوانيس لتضيئها. اجعل مجموع أعداد الفوانيس المضيئة يساوي العدد المطلوب، أو اختر العدد الذي تُظهره. ثم اضغط «إرسال»."
},
"countrypuzzle": {
"en": "Drag each country onto its place on the map, or tap a country and then tap the map. Fill the whole map to win!",
"uz": "Har bir davlatni xaritadagi oʻrniga suring yoki davlatni, soʻng xaritani bosing. Yutish uchun butun xaritani toʻldiring!",
"ru": "Перетащи каждую страну на её место на карте или нажми на страну, а потом на карту. Собери всю карту, чтобы победить!",
"ar": "اسحب كل دولة إلى مكانها على الخريطة، أو اضغط الدولة ثم الخريطة. أكمل الخريطة كلها لتفوز!"
},
"packtrip": {
"en": "Pick a trip and read the weather. Tap or drag the right clothes and things into the suitcase, then tap Ready to go!",
"uz": "Safarni tanlang va obi-havoni oʻqing. Toʻgʻri kiyim va narsalarni chamadonga bosing yoki suring, soʻng «Tayyor!»ni bosing.",
"ru": "Выбери поездку и узнай погоду. Нажми или перетащи нужные вещи в чемодан, потом нажми «Готово, едем!».",
"ar": "اختر رحلة واقرأ الطقس. اضغط على الملابس والأشياء المناسبة أو اسحبها إلى الحقيبة، ثم اضغط «جاهز للسفر!»."
},
"minicrossword": {
"en": "Each picture or clue is a word. Tap a square, then tap or type the letters. Fill every square, then tap Check!",
"uz": "Har bir rasm yoki topishmoq — bitta soʻz. Katakni bosing, soʻng harflarni bosing yoki yozing. Hamma kataklarni toʻldirib, «Tekshirish»ni bosing!",
"ru": "Каждая картинка или подсказка — это слово. Нажми на клетку, потом нажимай или печатай буквы. Заполни все клетки и нажми «Проверить»!",
"ar": "كل صورة أو تلميح كلمة. اضغط على مربع، ثم اضغط الحروف أو اكتبها. املأ كل المربعات ثم اضغط «تحقق»!"
},
"shadowmatch": {
"en": "Look at the picture, then tap the shadow that matches it!",
"uz": "Rasmga qara, soʻng unga mos soyani bos!",
"ru": "Посмотри на картинку и нажми на подходящую тень!",
"ar": "انظر إلى الصورة، ثم اضغط على الظل المطابق لها!"
},
"bigpuzzles": {
"en": "Drag the big pieces into the picture. Tap a piece to see where it goes. Finish the whole picture!",
"uz": "Katta boʻlaklarni rasmga suring. Boʻlak qayerga borishini koʻrish uchun uni bosing. Butun rasmni yigʻing!",
"ru": "Перетаскивай большие кусочки в картинку. Нажми на кусочек, чтобы увидеть, куда он идёт. Собери всю картинку!",
"ar": "اسحب القطع الكبيرة إلى الصورة. اضغط على قطعة لترى مكانها. أكمل الصورة كلها!"
},
"codebreaker": {
"en": "Tap symbols to fill the row, then tap Check. A gold dot means right thing, right place; a ring means right thing, wrong place. Find the secret code!",
"uz": "Qatorni toʻldirish uchun belgilarni bosing, soʻng «Tekshirish»ni bosing. Tilla nuqta — toʻgʻri narsa, toʻgʻri joy; halqa — toʻgʻri narsa, boshqa joy. Yashirin kodni toping!",
"ru": "Нажимай на знаки, чтобы заполнить ряд, потом нажми «Проверить». Золотая точка — верно и на месте, кольцо — верно, но не на месте. Найди секретный код!",
"ar": "اضغط الرموز لتملأ الصف، ثم اضغط «تحقّق». النقطة الذهبية تعني صحيح وفي مكانه، والحلقة تعني صحيح لكن في مكان آخر. اكتشف الرمز السري!"
},
"cluedetective": {
"en": "Read the clues. In the grids, tap a box once for ✕ (no) and twice for ✓ (yes). When every name has a ✓, press Submit. You get 3 tries.",
"uz": "Ishoralarni oʻqing. Jadvalda katakni bir marta bossangiz ✕ (yoʻq), ikki marta bossangiz ✓ (ha). Har bir ismda ✓ boʻlgach, «Yuborish»ni bosing. 3 ta urinish bor.",
"ru": "Читай подсказки. В таблицах нажми на клетку один раз — ✕ (нет), два раза — ✓ (да). Когда у каждого имени есть ✓, нажми «Отправить». У тебя 3 попытки.",
"ar": "اقرأ الأدلة. في الشبكات اضغط المربع مرة لـ ✕ (لا) ومرتين لـ ✓ (نعم). عندما يكون لكل اسم ✓ اضغط «إرسال». لديك 3 محاولات."
},
"estimationjar": {
"en": "Look and guess how many. Move the slider or tap − and + (or tap a number), then tap Lock it in. Get close to win a star!",
"uz": "Qarang va nechta ekanini taxmin qiling. Surgichni suring yoki − va + ni bosing (yoki sonni bosing), soʻng «Tasdiqlash»ni bosing. Yaqin topsangiz — yulduz!",
"ru": "Посмотри и угадай, сколько. Двигай ползунок или нажимай − и + (или выбери число), потом нажми «Готово». Угадаешь близко — получишь звезду!",
"ar": "انظر وخمّن كم العدد. حرّك المؤشر أو اضغط − و+ (أو اختر رقمًا)، ثم اضغط «ثبّت». اقترب من الجواب لتربح نجمة!"
},
"linerider": {
"en": "Pick a mode, then use − and + to change the numbers in the equation. When the track passes through every star, press Roll!",
"uz": "Rejimni tanlang, soʻng tenglamadagi sonlarni − va + bilan oʻzgartiring. Yoʻl har bir yulduzdan oʻtganda «Dumalat»ni bosing!",
"ru": "Выбери режим и меняй числа в уравнении кнопками − и +. Когда дорожка пройдёт через все звёзды, нажми «Катить»!",
"ar": "اختر نمطًا، ثم استخدم − و+ لتغيير الأعداد في المعادلة. عندما يمرّ المسار بكل النجوم، اضغط «دحرج»!"
},
"evidencehunter": {
"en": "Read the passage and tap the right answer to the question. Then tap the sentence that proves it, and press Submit.",
"uz": "Matnni oʻqing va savolga toʻgʻri javobni bosing. Soʻng buni isbotlovchi gapni bosing va «Topshirish»ni bosing.",
"ru": "Прочитай текст и выбери верный ответ на вопрос. Потом нажми на предложение, которое это доказывает, и нажми «Отправить».",
"ar": "اقرأ النص واضغط الإجابة الصحيحة عن السؤال. ثم اضغط الجملة التي تثبتها، واضغط «إرسال»."
},
"mirrors": {
"en": "Tap a mirror to turn it. Guide the sunbeam to the lantern!",
"uz": "Koʻzguni burish uchun uni bosing. Quyosh nurini fonusga yetkazing!",
"ru": "Нажми на зеркало, чтобы повернуть его. Направь солнечный луч к фонарю!",
"ar": "اضغط على المرآة لتديرها. وجّه شعاع الشمس إلى الفانوس!"
},
"bodybuilder": {
"en": "Pick Organs or Bones. Drag each part to its place in the body, or tap a part and then tap the body. Put every part in place!",
"uz": "Aʼzolar yoki Suyaklarni tanlang. Har bir qismni tanadagi joyiga suring yoki qismni, soʻng tanani bosing. Hamma qismlarni joyiga qoʻying!",
"ru": "Выбери «Органы» или «Кости». Перетащи каждую часть на её место в теле или нажми на часть, а потом на тело. Поставь все части на места!",
"ar": "اختر الأعضاء أو العظام. اسحب كل جزء إلى مكانه في الجسم، أو اضغط الجزء ثم الجسم. ضع كل الأجزاء في أماكنها!"
},
"phrasebuilder": {
"en": "Pick a language. Tap the words in the right order to build the phrase. Tap a word in the line to send it back; gold words are already in place.",
"uz": "Tilni tanlang. Iborani tuzish uchun soʻzlarni toʻgʻri tartibda bosing. Qaytarish uchun chiziqdagi soʻzni bosing; oltin rangli soʻzlar oʻz joyida turibdi.",
"ru": "Выбери язык. Нажимай на слова в правильном порядке, чтобы собрать фразу. Нажми на слово в строке, чтобы вернуть его; золотые слова уже на месте.",
"ar": "اختر لغة. اضغط الكلمات بالترتيب الصحيح لتركّب العبارة. اضغط كلمة في السطر لإعادتها؛ الكلمات الذهبية في مكانها مسبقًا."
},
"conversationcorner": {
"en": "Pick a language and tap Start a new scene. Read or listen to what the person says, tap a reply to hear it, choose the polite one, then press Submit.",
"uz": "Tilni tanlang va «Yangi vaziyatni boshlash»ni bosing. Aytilgan gapni oʻqing yoki tinglang, javobni bosib eshiting, odobli javobni tanlang va yuboring.",
"ru": "Выбери язык и нажми «Начать новую сценку». Прочитай или послушай, что говорит человек, нажми на ответ, чтобы услышать его, выбери вежливый и отправь.",
"ar": "اختر لغة واضغط «ابدأ موقفًا جديدًا». اقرأ أو استمع إلى ما يقوله الشخص، واضغط على ردٍّ لتسمعه، واختر الردّ المهذّب ثم أرسله."
},
"clock": {
"en": "Pick a mode. Read the clock: tap the time it shows. Set the clock: drag the long hand, use the hour buttons, then tap Check.",
"uz": "Rejimni tanlang. «Soatni oʻqi»: koʻrsatilgan vaqtni bosing. «Soatni qoʻy»: uzun milni suring, soat tugmalaridan foydalaning, soʻng tekshiring.",
"ru": "Выбери режим. «Узнай время»: нажми на время, которое показывают часы. «Поставь время»: тяни длинную стрелку, меняй час кнопками и проверь.",
"ar": "اختر نمطًا. «اقرأ الساعة»: اضغط الوقت الذي تُظهره. «اضبط الساعة»: اسحب العقرب الطويل واستخدم أزرار الساعات، ثم تحقّق."
},
"firstletter": {
"en": "Look at the picture and listen. Tap the letter the word starts with, then tap Check!",
"uz": "Rasmga qarang va tinglang. Soʻz qaysi harf bilan boshlansa, oʻsha harfni bosing, soʻng «Tekshirish»ni bosing!",
"ru": "Посмотри на картинку и послушай. Нажми на букву, с которой начинается слово, потом нажми «Проверить»!",
"ar": "انظر إلى الصورة واستمع. اضغط الحرف الذي تبدأ به الكلمة، ثم اضغط «تحقّق»!"
},
"trails": {
"en": "Pick a mode, then tap the tiles in the right order, as the task says. Finish the whole trail to win, and try to beat your best time!",
"uz": "Rejimni tanlang, keyin vazifada aytilganidek plitkalarni toʻgʻri tartibda bosing. Butun yoʻlni tugatsangiz, yutasiz. Oʻz rekordingizni yangilashga harakat qiling!",
"ru": "Выбери режим и нажимай плитки по порядку, как сказано в задании. Пройди всю тропу, чтобы победить, и попробуй побить свой рекорд!",
"ar": "اختر نمطًا، ثم المس البلاطات بالترتيب الصحيح كما تقول المهمة. أكمل المسار كله لتفوز، وحاول أن تتغلب على أفضل وقت لك!"
},
"bakery": {
"en": "Pick a mode. In Orders, choose a cutter, tap the pieces to fill the order, then tap Serve. Match the order exactly to win.",
"uz": "Rejimni tanlang. Buyurtmalarda kesgichni tanlang, buyurtmani toʻldirish uchun boʻlaklarni bosing, keyin «Berish»ni bosing. Buyurtmaga aynan moslang.",
"ru": "Выбери режим. В «Заказах» выбери нож, нажимай на кусочки, чтобы собрать заказ, и нажми «Подать». Собери ровно столько, сколько заказано.",
"ar": "اختر نمطًا. في الطلبات، اختر قطّاعة والمس القطع لتملأ الطلب، ثم اضغط «قدّم». طابق الطلب تمامًا لتفوز."
},
"sudoku": {
"en": "Tap a square, then a symbol (or drag a symbol onto a square). Fill the grid so every row, column and box has each symbol once.",
"uz": "Katakni bosing, keyin belgini bosing (yoki belgini katakka suring). Har qator, ustun va qutida har bir belgi bir martadan boʻlsin.",
"ru": "Нажми на клетку, потом на символ (или перетащи символ в клетку). Заполни сетку: каждый символ по разу в каждой строке, столбце и блоке.",
"ar": "المس مربعًا ثم رمزًا (أو اسحب الرمز إلى المربع). املأ الشبكة بحيث يظهر كل رمز مرة واحدة في كل صف وعمود ومربع."
},
"foodchain": {
"en": "Pick a mode. To build a chain, drag or tap the cards into order: first the plant, then who eats it. Then tap Check order.",
"uz": "Rejimni tanlang. Zanjir tuzish uchun kartalarni tartibga suring yoki bosing: avval oʻsimlik, keyin uni kim yeydi. Soʻng «Tartibni tekshirish»ni bosing.",
"ru": "Выбери режим. Чтобы собрать цепь, расставь карточки по порядку: сначала растение, потом тот, кто его ест. Затем нажми «Проверить порядок».",
"ar": "اختر نمطًا. لتبني السلسلة، اسحب البطاقات أو المسها لترتيبها: النبات أولًا، ثم من يأكله. ثم اضغط «تحقّق من الترتيب»."
},
"archery": {
"en": "Pick a mode. Drag back anywhere to pull the bow, then let go. Aim for the gold and mind the wind! In Little Archer, tap when the sight is on the gold.",
"uz": "Rejimni tanlang. Kamonni tortish uchun istalgan joydan orqaga suring, keyin qoʻyib yuboring. Oltinni nishonga oling, shamolga eʼtibor bering! «Kichik kamonchi»da nishon oltinda boʻlganda bosing.",
"ru": "Выбери режим. Потяни назад в любом месте, чтобы натянуть лук, и отпусти. Целься в золото и следи за ветром! В «Юном лучнике» просто нажми, когда прицел на золоте.",
"ar": "اختر نمطًا. اسحب للخلف من أي مكان لتشدّ القوس، ثم اتركه لترمي. صوّب نحو الذهبي وانتبه للريح! في «الرامي الصغير» المس فقط حين يكون المؤشر على الذهبي."
},
"lettercatch": {
"en": "Pick Letters or Dates. Drag the basket (or use the arrow keys) to catch the letters of the word in order, or catch the dates and skip the stones.",
"uz": "«Harflar» yoki «Xurmolar»ni tanlang. Savatni suring (yoki strelka tugmalaridan foydalaning): soʻz harflarini tartib bilan tuting yoki xurmolarni tuting, toshlardan qoching.",
"ru": "Выбери «Буквы» или «Финики». Двигай корзину (или стрелками), лови буквы слова по порядку или лови финики и пропускай камни.",
"ar": "اختر «الحروف» أو «التمر». حرّك السلة (أو استخدم الأسهم) لتلتقط حروف الكلمة بالترتيب، أو التقط التمر وتجنّب الحجارة."
},
"familypaddle": {
"en": "Pick Two players or Me vs computer. Slide your paddle to hit the ball back (arrow keys work too), and tap to serve. First to 7 points wins!",
"uz": "«Ikki oʻyinchi» yoki «Men kompyuterga qarshi»ni tanlang. Toʻpni qaytarish uchun raketkangizni suring (strelka tugmalari ham ishlaydi), toʻp berish uchun bosing. 7 ochkoga birinchi yetgan yutadi!",
"ru": "Выбери «Два игрока» или «Я против компьютера». Двигай ракетку, чтобы отбить мяч (можно стрелками), нажми для подачи. Кто первым наберёт 7 очков — победил!",
"ar": "اختر «لاعبان» أو «أنا ضد الحاسوب». حرّك مضربك لتردّ الكرة (تعمل الأسهم أيضًا)، والمس للإرسال. أول من يصل إلى ٧ نقاط يفوز!"
},
"algorithmbazaar": {
"en": "Pick a puzzle: find the secret price with few guesses, sort the sacks with the balance scale, or tap roads to find the quickest delivery route. Beat the goal to win.",
"uz": "Jumboqni tanlang: yashirin narxni kam taxmin bilan toping, qoplarni tarozida saralang yoki eng tez yetkazish yoʻlini topish uchun yoʻllarni bosing. Maqsaddan oshib keting!",
"ru": "Выбери задачу: угадай тайную цену за малое число вопросов, рассортируй мешки на весах или нажимай дороги, чтобы найти самый быстрый путь доставки. Уложись в цель!",
"ar": "اختر لغزًا: اعثر على السعر السري بأقل التخمينات، أو رتّب الأكياس بالميزان، أو المس الطرق لتجد أسرع طريق للتوصيل. حقّق الهدف لتفوز."
},
"thennow": {
"en": "Pick a mode. Look at the two things and tap the one from long ago. Or see an old tool and tap what we use today for the same job.",
"uz": "Rejimni tanlang. Ikki narsaga qarang va qadimgisini bosing. Yoki eski asbobni koʻrib, bugun shu ish uchun nima ishlatishimizni bosing.",
"ru": "Выбери режим. Посмотри на две вещи и нажми ту, что из давних времён. Или посмотри на старый предмет и нажми, чем мы пользуемся для этого сегодня.",
"ar": "اختر نمطًا. انظر إلى الشيئين والمس الذي من الزمن القديم. أو انظر إلى أداة قديمة والمس ما نستعمله اليوم للعمل نفسه."
},
"sentencebuilder": {
"en": "Tap or drag the words into the line to make a sentence for the picture. Tap a word in the line to send it back, then tap Check.",
"uz": "Rasmga mos gap tuzish uchun soʻzlarni qatorga bosing yoki suring. Qatordagi soʻzni qaytarish uchun uni bosing, keyin «Tekshirish»ni bosing.",
"ru": "Нажимай или перетаскивай слова в строку, чтобы составить предложение к картинке. Нажми слово в строке, чтобы убрать его, потом нажми «Проверить».",
"ar": "المس الكلمات أو اسحبها إلى السطر لتكوّن جملة تناسب الصورة. المس كلمة في السطر لإرجاعها، ثم اضغط «تحقّق»."
},
"soundblender": {
"en": "Tap each sound tile and listen. Slide your finger along the line to blend the sounds into a word, then tap the right picture.",
"uz": "Har bir tovush plitkasini bosing va tinglang. Tovushlarni soʻzga qoʻshish uchun barmogʻingizni chiziq boʻylab suring, keyin toʻgʻri rasmni bosing.",
"ru": "Нажимай каждую плитку со звуком и слушай. Проведи пальцем по линии, чтобы слить звуки в слово, а потом нажми нужную картинку.",
"ar": "المس كل بلاطة صوت واستمع. مرّر إصبعك على الخط لتدمج الأصوات في كلمة، ثم المس الصورة الصحيحة."
},
"feedcamel": {
"en": "Tap or drag dates into the bowl; each one is counted. Tap a date in the bowl to take it back, then tap Give.",
"uz": "Xurmolarni kosaga bosing yoki suring, har biri sanaladi. Qaytarib olish uchun kosadagi xurmoni bosing. Keyin tuyaga toʻgʻri sonni berish uchun «Berish»ni bosing.",
"ru": "Нажимай или перетаскивай финики в миску — каждый считается. Нажми финик в миске, чтобы забрать его. Потом нажми «Отдать», чтобы накормить верблюда нужным числом.",
"ar": "المس التمرات أو اسحبها إلى الوعاء، وتُعدّ كل واحدة. المس تمرة في الوعاء لتعيدها. ثم اضغط «أعطِ» لتطعم الجمل العدد الصحيح."
},
"beepaths": {
"en": "Put your finger on the bee and follow the path to the flower. Trace lines, curves and spirals, then the numbers.",
"uz": "Barmogʻingizni ariga qoʻying va yoʻl boʻylab gulgacha yuring. Chiziqlar, egri chiziqlar va spirallarni, keyin raqamlarni chizing.",
"ru": "Поставь палец на пчёлку и веди её по дорожке к цветку. Обводи линии, дуги и спирали, а потом цифры.",
"ar": "ضع إصبعك على النحلة واتبع المسار حتى الزهرة. تتبّع الخطوط والمنحنيات واللوالب، ثم الأرقام."
},
"picturegrid": {
"en": "Pick a mode. Tap squares to fill them so each row and column matches its number clues. Use ✕ to mark squares that stay empty. Uncover the hidden picture!",
"uz": "Rejimni tanlang. Har qator va ustun raqamli ishoralariga mos boʻlishi uchun kataklarni bosib toʻldiring. Boʻsh qoladigan kataklarni ✕ bilan belgilang. Yashirin rasmni oching!",
"ru": "Выбери режим. Нажимай на клетки, чтобы закрасить их по числовым подсказкам строк и столбцов. Ставь ✕ в клетки, которые остаются пустыми. Открой спрятанную картинку!",
"ar": "اختر نمطًا. المس المربعات لتلوّنها بحيث يطابق كل صف وعمود أرقامه. استخدم ✕ لتعلّم المربعات التي تبقى فارغة. اكشف الصورة المخفية!"
},
"islandbridges": {
"en": "Drag between two islands (or tap both) to build a bridge; tap it again for a double. Each island needs as many bridges as its number, all joined up.",
"uz": "Koʻprik qurish uchun bir oroldan boshqasiga suring (yoki ikki orolni bosing); ikki qavat koʻprik uchun yana bosing. Har orolga raqamicha koʻprik kerak, hammasi bogʻlansin.",
"ru": "Проведи от одного острова к другому (или нажми два острова), чтобы построить мост; нажми ещё раз для двойного моста. У каждого острова столько мостов, сколько его число, и все должны быть связаны.",
"ar": "اسحب من جزيرة إلى أخرى (أو المس جزيرتين) لتبني جسرًا، والمسه مرة أخرى لجسر مزدوج. تحتاج كل جزيرة جسورًا بعدد رقمها، ويجب أن تتصل كلها."
},
"cagesums": {
"en": "Tap a square, then a number. Use each number once in every row and column, and make the numbers in each cage give its clue.",
"uz": "Katakni bosing, keyin raqamni bosing. Har qator va ustunda har raqam bir marta boʻlsin, har bir qafasdagi raqamlar uning ishorasini bersin.",
"ru": "Нажми на клетку, потом на число. В каждой строке и столбце каждое число встречается один раз, а числа в каждой выделенной группе дают её подсказку.",
"ar": "المس مربعًا ثم رقمًا. استعمل كل رقم مرة واحدة في كل صف وعمود، واجعل أرقام كل قفص تعطي رقمه المكتوب."
},
"shapebuilder": {
"en": "Pick a mode. Drag the pieces into the shape; tap a piece to turn it, and Flip turns it over. Fill the whole shape to win.",
"uz": "Rejimni tanlang. Boʻlaklarni shaklga suring; aylantirish uchun boʻlakni bosing, «Agʻdarish» uni teskari qiladi. Butun shaklni toʻldirsangiz, yutasiz.",
"ru": "Выбери режим. Перетаскивай фигурки в форму; нажми на фигурку, чтобы повернуть её, а «Отразить» переворачивает её. Заполни всю форму, чтобы победить.",
"ar": "اختر نمطًا. اسحب القطع إلى داخل الشكل؛ المس القطعة لتديرها، وزر «اقلب» يقلبها. املأ الشكل كله لتفوز."
},
"speedladder": {
"en": "Tap Start reading and read the passage silently at your normal speed. Then tap “I finished reading”. Listen, read it again, and answer 3 questions without looking back.",
"uz": "«Oʻqishni boshlash»ni bosing va matnni ichingizda odatiy tezlikda oʻqing. Soʻng «Oʻqib boʻldim»ni bosing. Tinglang, yana oʻqing va orqaga qaramasdan 3 ta savolga javob bering.",
"ru": "Нажми «Начать чтение» и прочитай текст про себя в обычном темпе. Потом нажми «Я дочитал(а)». Послушай, прочитай ещё раз и ответь на 3 вопроса, не заглядывая в текст.",
"ar": "اضغط «ابدأ القراءة» واقرأ النص بصمت بسرعتك المعتادة، ثم اضغط «انتهيت من القراءة». استمع، واقرأه مرة أخرى، ثم أجب عن 3 أسئلة دون الرجوع إليه."
},
"watercycle": {
"en": "Make it rain! Slide the Sun to warm the sea, then slide the wind to push the cloud over the farm. Then put the water cycle cards in order.",
"uz": "Yomgʻir yogʻdiring! Dengizni isitish uchun Quyosh surgichini suring, keyin bulutni ferma ustiga surish uchun shamol surgichini suring. Soʻng suv aylanishi kartalarini tartiblang.",
"ru": "Вызови дождь! Двигай ползунок Солнца, чтобы нагреть море, потом ползунок ветра, чтобы пригнать тучу к ферме. Затем расставь карточки круговорота воды по порядку.",
"ar": "اصنع المطر! حرّك منزلق الشمس لتدفئ البحر، ثم منزلق الريح لتدفع السحابة فوق المزرعة. بعد ذلك رتّب بطاقات دورة الماء."
},
"balanceequation": {
"en": "Tap a formula, then a coefficient tile (or use ▲ ▼), so both sides have the same atoms. Tap Check balance. Never change the small numbers inside a formula.",
"uz": "Formulani bosing, keyin koeffitsiyent plitkasini bosing (yoki ▲ ▼), toki ikki tomonda atomlar bir xil boʻlsin. «Tenglikni tekshirish»ni bosing. Formuladagi kichik raqamlarni oʻzgartirmang.",
"ru": "Нажми на формулу, потом на плитку-коэффициент (или ▲ ▼), чтобы атомов с обеих сторон было поровну. Нажми «Проверить». Не меняй маленькие индексы внутри формулы.",
"ar": "المس صيغة ثم بلاطة معامل (أو استخدم ▲ ▼) حتى تتساوى الذرات في الطرفين. اضغط «تحقّق من الموازنة». لا تغيّر الأرقام الصغيرة داخل الصيغة أبدًا."
},
"loanword": {
"en": "Tap Open a new case. Read the case and look at the word. Decide where it came from: tap an answer to hear it, then press Submit.",
"uz": "«Yangi tergovni boshlash»ni bosing. Topshiriqni oʻqing va soʻzga qarang. U qayerdan kelganini aniqlang: eshitish uchun javobni bosing, keyin «Javob berish»ni bosing.",
"ru": "Нажми «Открыть новое дело». Прочитай задание и посмотри на слово. Реши, откуда оно пришло: нажми ответ, чтобы услышать его, потом нажми «Ответить».",
"ar": "اضغط «افتح قضية جديدة». اقرأ القضية وانظر إلى الكلمة. قرّر من أين جاءت: المس إجابة لتسمعها، ثم اضغط «إرسال»."
},
"languages": {
"en": "Choose a language, then pick an activity. Tap to listen, then tap the right picture, word or letter.",
"uz": "Tilni tanlang, keyin mashgʻulotni tanlang. Tinglash uchun bosing, keyin toʻgʻri rasm, soʻz yoki harfni bosing.",
"ru": "Выбери язык, потом занятие. Нажми, чтобы послушать, а потом нажми нужную картинку, слово или букву.",
"ar": "اختر لغة، ثم اختر نشاطًا. المس لتستمع، ثم المس الصورة أو الكلمة أو الحرف الصحيح."
},
"hijri": {
"en": "Pick a mode. In Month order, drag the Islamic months into order, first to last (or use the arrows), then tap Check order.",
"uz": "Rejimni tanlang. «Oylar tartibi»da hijriy oylarni birinchidan oxirgisigacha tartibga suring (yoki strelkalardan foydalaning), keyin «Tartibni tekshirish»ni bosing.",
"ru": "Выбери режим. В «Порядке месяцев» перетащи исламские месяцы по порядку, от первого до последнего (или стрелками), и нажми «Проверить порядок».",
"ar": "اختر نمطًا. في «ترتيب الشهور» اسحب الشهور الهجرية لترتيبها من الأول إلى الأخير (أو استخدم الأسهم)، ثم اضغط «تحقّق من الترتيب»."
},
"memory": {
"en": "Pick a mode, then tap two cards to flip them. If they match, they stay open. Find all the pairs in as few turns as you can.",
"uz": "Rejimni tanlang, keyin ikkita kartani bosib oching. Mos kelsa, ochiq qoladi. Hamma juftlarni iloji boricha kam yurishda toping.",
"ru": "Выбери режим и нажми на две карточки, чтобы открыть их. Если они пара, они останутся открытыми. Найди все пары за меньшее число ходов.",
"ar": "اختر نمطًا، ثم المس بطاقتين لقلبهما. إذا تطابقتا بقيتا مكشوفتين. جد كل الأزواج بأقل عدد من المحاولات."
},
"rocket": {
"en": "Pick a mode. Drag the rocket or tap the number line to aim, then press Launch. Land right on the target number. Arrow keys work too.",
"uz": "Rejimni tanlang. Raketani suring yoki son oʻqini bosib moʻljal oling, soʻng «Uchirish»ni bosing. Aynan nishon songa qoʻning. Strelka tugmalari ham ishlaydi.",
"ru": "Выбери режим. Перетащи ракету или нажми на числовую прямую, затем нажми «Пуск». Посади ракету точно на нужное число. Можно и стрелками.",
"ar": "اختر نمطًا. اسحب الصاروخ أو المس خط الأعداد لتصوّب، ثم اضغط «انطلق». اهبط على العدد المطلوب تمامًا. تعمل الأسهم أيضًا."
},
"hanoi": {
"en": "Pick a mode. Tap a peg, then another peg, to move the top disc (or drag it). Big discs never go on smaller ones. Move the whole tower to the marked peg.",
"uz": "Rejimni tanlang. Qoziqni bosing, keyin boshqa qoziqni bosib ustki diskni oʻtkazing (yoki suring). Katta disk kichigining ustiga qoʻyilmaydi. Butun minorani belgilangan qoziqqa oʻtkazing.",
"ru": "Выбери режим. Нажми на стержень, потом на другой, чтобы перенести верхний диск (или перетащи его). Большой диск нельзя класть на меньший. Перенеси всю башню на отмеченный стержень.",
"ar": "اختر نمطًا. المس وتدًا ثم وتدًا آخر لنقل القرص العلوي (أو اسحبه). لا يوضع قرص كبير على قرص أصغر. انقل البرج كله إلى الوتد المحدد."
},
"circuit": {
"en": "Pick a mode. Tap the wire pieces to turn them and join the battery to the lamp. Close the switch and fill any gap. When the loop is closed, the lamp lights up!",
"uz": "Rejimni tanlang. Sim boʻlaklarini bosib burang va batareyani chiroqqa ulang. Kalitni yoping va boʻshliqni toʻldiring. Zanjir yopilganda chiroq yonadi!",
"ru": "Выбери режим. Нажимай на кусочки провода, чтобы поворачивать их и соединить батарейку с лампой. Замкни выключатель и закрой промежуток. Когда цепь замкнута, лампа загорится!",
"ar": "اختر نمطًا. المس قطع الأسلاك لتدويرها وصِل البطارية بالمصباح. أغلق المفتاح واملأ أي فجوة. عندما تُغلق الدائرة يضيء المصباح!"
},
"stack": {
"en": "Pick a mode. Tap anywhere (or press Space) to drop the moving block. Line it up with the tower, because extra edges fall off. Build up to the goal height.",
"uz": "Rejimni tanlang. Harakatlanayotgan blokni tushirish uchun istalgan joyni bosing (yoki Space). Uni minora bilan tekislang, chiqib qolgan qismi tushib ketadi. Maqsad balandligigacha quring.",
"ru": "Выбери режим. Нажми в любом месте (или пробел), чтобы уронить движущийся блок. Ставь его ровно на башню: лишние края отпадают. Построй башню до нужной высоты.",
"ar": "اختر نمطًا. المس أي مكان (أو اضغط المسافة) لإسقاط المكعب المتحرك. اجعله فوق البرج تمامًا، فالأطراف الزائدة تسقط. ابنِ حتى الارتفاع المطلوب."
},
"redlantern": {
"en": "Read the rule, like “Tap GREEN, freeze on RED”. Tap the big button (or anywhere) for a TAP lantern. Hold still for a FREEZE lantern. Watch out, the rule can change!",
"uz": "Qoidani oʻqing, masalan: «YASHILni bos, QIZILda qot». BOS fonusida katta tugmani (yoki istalgan joyni) bosing. QOT fonusida qimirlamang. Ehtiyot boʻling, qoida oʻzgarishi mumkin!",
"ru": "Прочитай правило, например: «Жми на ЗЕЛЁНЫЙ, замри на КРАСНОМ». Для фонаря «ЖМИ» нажми большую кнопку (или в любом месте). Для «ЗАМРИ» не двигайся. Осторожно, правило может поменяться!",
"ar": "اقرأ القاعدة، مثل: «اضغط الأخضر، وتجمّد عند الأحمر». مع فانوس «اضغط» المس الزر الكبير (أو أي مكان)، ومع «تجمّد» اثبت. انتبه، فقد تتغيّر القاعدة!"
},
"patternturtle": {
"en": "Pick Challenge or Studio. Build a program from blocks like Forward, Turn and Repeat (tap a block to change its number), then press Run. In Challenge, draw over the faint pattern.",
"uz": "Topshiriq yoki Studiyani tanlang. Oldinga, Burilish va Takrorla kabi bloklardan dastur tuzing, sonini oʻzgartirish uchun blokni bosing, soʻng «Ishga tushirish»ni bosing. Topshiriqda qalam xira naqsh ustidan chizsin.",
"ru": "Выбери «Задание» или «Студию». Собери программу из блоков «Вперёд», «Направо», «Налево» и «Повторить», нажми на блок, чтобы изменить число, затем «Запуск». В задании перо должно пройти по бледному узору.",
"ar": "اختر التحدي أو المرسم. ابنِ برنامجًا من كتل مثل «تقدّم» و«استدر يمينًا» و«كرّر»، والمس الكتلة لتغيير رقمها، ثم اضغط «شغّل». في التحدي اجعل القلم يرسم فوق النقش الباهت."
},
"ibnbattuta": {
"en": "Follow Ibn Battuta’s real journey. Read the clues, then tap the next stop on the map. Use + and − to zoom. Reach every stop to finish the journey.",
"uz": "Ibn Battutaning haqiqiy sayohatini kuzating. Ishoralarni oʻqing, keyin xaritada keyingi bekatni bosing. Kattalashtirish uchun + va − dan foydalaning. Sayohatni tugatish uchun har bir bekatga yeting.",
"ru": "Повтори настоящее путешествие Ибн Баттуты. Читай подсказки и нажимай на карте следующую остановку. Кнопки + и − меняют масштаб. Пройди все остановки до конца.",
"ar": "اتبع رحلة ابن بطوطة الحقيقية. اقرأ الأدلة ثم المس المحطة التالية على الخريطة. استخدم + و− للتكبير. صِل إلى كل المحطات لتكمل الرحلة."
},
"whoami": {
"en": "Read the clue and guess the scholar, place or invention. Tap Another clue for help, or tap I know! and pick the answer. Fewer clues give more points.",
"uz": "Ishorani oʻqing va olim, joy yoki ixtironi toping. Yordam uchun «Yana ishora»ni bosing yoki «Bilaman!»ni bosib javobni tanlang. Ishora qancha kam boʻlsa, ball shuncha koʻp.",
"ru": "Прочитай подсказку и угадай учёного, место или изобретение. Нажми «Ещё подсказка» или «Я знаю!» и выбери ответ. Чем меньше подсказок, тем больше очков.",
"ar": "اقرأ الدليل وخمّن العالِم أو المكان أو الاختراع. المس «دليل آخر» للمساعدة، أو «عرفتُ!» واختر الجواب. أدلة أقل تعني نقاطًا أكثر."
},
"wordsorter": {
"en": "Pick a mode. Tap a word to hear it, then tap the basket it belongs in, or drag it there. When all words are sorted, press Check.",
"uz": "Rejimni tanlang. Soʻzni bosib eshiting, keyin u tegishli savatni bosing yoki unga suring. Hamma soʻzlar joylashgach, «Tekshirish»ni bosing.",
"ru": "Выбери режим. Нажми на слово, чтобы услышать его, затем нажми на его корзину или перетащи слово туда. Когда всё разложено, нажми «Проверить».",
"ar": "اختر نمطًا. المس كلمة لتسمعها، ثم المس سلّتها أو اسحبها إليها. عندما ترتّب كل الكلمات اضغط «تحقّق»."
},
"syllablesteps": {
"en": "Pick Syllable Steps or Rhyme Time. Listen to the word and tap Hop once for each part, then Done. In Rhyme Time, tap the picture that rhymes, then Check.",
"uz": "«Boʻgʻin qadamlari» yoki «Qofiya»ni tanlang. Soʻzni tinglang va har bir boʻgʻin uchun bir marta «Sakra»ni bosing, soʻng «Tayyor». «Qofiya»da qofiyadosh rasmni bosing, keyin «Tekshirish».",
"ru": "Выбери «Шаги по слогам» или «Рифмы». Послушай слово и нажми «Прыг» один раз на каждый слог, потом «Готово». В «Рифмах» нажми на картинку в рифму, потом «Проверить».",
"ar": "اختر «خطوات المقاطع» أو «القافية». استمع إلى الكلمة والمس «اقفز» مرة لكل مقطع، ثم «تمّ». في القافية المس الصورة التي تُقافيها، ثم «تحقّق»."
},
"datepalmpath": {
"en": "Pick a number card. Then tap the squares one by one and count as the camel walks. Land on a date to pick it up, and reach the palm tree!",
"uz": "Raqamli kartani tanlang. Keyin kataklarni birma-bir bosib, tuya yurganda sanang. Xurmoni olish uchun uning ustiga qoʻning va xurmo daraxtiga yeting!",
"ru": "Выбери карточку с числом. Потом нажимай на клетки по одной и считай, пока верблюд идёт. Встань на финик, чтобы взять его, и дойди до пальмы!",
"ar": "اختر بطاقة عدد. ثم المس المربعات واحدًا تلو الآخر وعُدّ بينما يمشي الجمل. قف على تمرة لتأخذها، وصِل إلى النخلة!"
},
"whatnext": {
"en": "Pick What comes next or Wudu steps. Tap the pictures in order to fill the boxes, or drag them. Tap a box to take a picture back.",
"uz": "«Keyin nima» yoki «Tahorat qadamlari»ni tanlang. Rasmlarni tartib bilan bosib qutilarni toʻldiring yoki suring. Rasmni qaytarish uchun qutini bosing.",
"ru": "Выбери «Что дальше» или «Шаги омовения». Нажимай на картинки по порядку, чтобы заполнить окошки, или перетаскивай их. Нажми на окошко, чтобы вернуть картинку.",
"ar": "اختر «ماذا بعد» أو «خطوات الوضوء». المس الصور بالترتيب لتملأ المربعات، أو اسحبها. المس مربعًا لتُرجع الصورة."
},
"lanternswitch": {
"en": "Pick a mode. Tap a lantern to switch it and its neighbors on or off. Light every lantern to win, in as few taps as you can.",
"uz": "Rejimni tanlang. Fonusni bosing: u va qoʻshnilari yonadi yoki oʻchadi. Yutish uchun hamma fonuslarni iloji boricha kam bosishda yoqing.",
"ru": "Выбери режим. Нажми на фонарь, чтобы включить или выключить его и соседей. Зажги все фонари за как можно меньше нажатий.",
"ar": "اختر نمطًا. المس فانوسًا لتضيئه أو تطفئه مع جيرانه. أضئ كل الفوانيس لتفوز، بأقل عدد من اللمسات."
},
"tenframe": {
"en": "Listen to the question. Tap the squares to put dates in the frame or to count them, or tap the right number. Then press Check or Done.",
"uz": "Savolni tinglang. Ramkaga xurmo qoʻyish yoki sanash uchun kataklarni bosing yoki toʻgʻri sonni bosing. Keyin «Tekshirish» yoki «Tayyor»ni bosing.",
"ru": "Послушай вопрос. Нажимай на клетки, чтобы положить финики в рамку или посчитать их, или выбери верное число. Потом нажми «Проверить» или «Готово».",
"ar": "استمع إلى السؤال. المس المربعات لتضع التمر في الإطار أو لتعدّه، أو المس العدد الصحيح. ثم اضغط «تحقّق» أو «تم»."
},
"gardenplots": {
"en": "Pick a mode. Tap or drag across the soil to make one garden bed with the area (and fence) asked. Tap a square again to remove it. Then press Plant it!",
"uz": "Rejimni tanlang. Soʻralgan yuza (va devor) boʻyicha bitta poliz yasash uchun tuproqni bosing yoki ustidan suring. Katakni olib tashlash uchun uni yana bosing. Keyin «Ek!»ni bosing.",
"ru": "Выбери режим. Нажимай или веди пальцем по земле, чтобы сделать одну грядку нужной площади (и с нужным забором). Нажми на клетку ещё раз, чтобы убрать её. Потом нажми «Сажаем!».",
"ar": "اختر نمطًا. المس التربة أو اسحب عليها لتصنع حوضًا واحدًا بالمساحة (والسياج) المطلوبة. المس المربع مرة أخرى لإزالته. ثم اضغط «ازرع!»."
},
"readmatch": {
"en": "Read the sentence, then tap the picture that matches it and press Check. Stuck on a word? Tap it to hear it.",
"uz": "Gapni oʻqing, keyin unga mos rasmni bosing va «Tekshirish»ni bosing. Soʻzni oʻqiy olmayapsizmi? Uni bosib eshiting.",
"ru": "Прочитай предложение, нажми на подходящую картинку и нажми «Проверить». Не получается слово? Нажми на него, чтобы услышать.",
"ar": "اقرأ الجملة، ثم المس الصورة التي تطابقها واضغط «تحقّق». صعبت عليك كلمة؟ المسها لتسمعها."
},
"sinkfloat": {
"en": "Will it float or sink? Tap Float or Sink to guess, then tap Drop it in! and watch the water. Then find out why.",
"uz": "U suzadimi yoki choʻkadimi? Taxmin qilish uchun «Suzadi» yoki «Choʻkadi»ni bosing, soʻng «Suvga tashla!»ni bosib kuzating. Keyin sababini bilib oling.",
"ru": "Поплывёт или утонет? Нажми «Плавает» или «Тонет», потом «Бросай в воду!» и смотри. Потом узнай, почему.",
"ar": "هل يطفو أم يغرق؟ المس «يطفو» أو «يغرق» لتخمّن، ثم المس «أسقطه في الماء!» وراقب الماء. ثم اعرف السبب."
},
"buildatom": {
"en": "Pick a mode. Use + and − to add protons, neutrons and electrons. Build the atom or ion the task asks for, then tap Check my atom.",
"uz": "Rejimni tanlang. Proton, neytron va elektron qoʻshish uchun + va − dan foydalaning. Topshiriqdagi atom yoki ionni yasang, soʻng «Atomni tekshirish»ni bosing.",
"ru": "Выбери режим. Кнопками + и − добавляй протоны, нейтроны и электроны. Собери атом или ион из задания, затем нажми «Проверить атом».",
"ar": "اختر نمطًا. استخدم + و− لإضافة البروتونات والنيوترونات والإلكترونات. ابنِ الذرّة أو الأيون المطلوب، ثم المس «تحقّق من ذرّتي»."
},
"listentap": {
"en": "Listen to the word, then tap its picture. Tap the speaker to hear it again. You can pick the language at the top.",
"uz": "Soʻzni tinglang, keyin uning rasmini bosing. Yana eshitish uchun karnayni bosing. Tilni yuqorida tanlash mumkin.",
"ru": "Послушай слово и нажми на его картинку. Нажми на динамик, чтобы услышать ещё раз. Язык можно выбрать вверху.",
"ar": "استمع إلى الكلمة، ثم المس صورتها. المس السمّاعة لتسمعها مرة أخرى. يمكنك اختيار اللغة في الأعلى."
},
"quranicwords": {
"en": "Learn words that appear often in the Quran. Read each Arabic word and its meaning, tap Listen to hear it, then start the quiz and pick the right meaning.",
"uz": "Qurʼonda koʻp uchraydigan soʻzlarni oʻrganing. Har bir arabcha soʻz va maʼnosini oʻqing, eshitish uchun «Tinglash»ni bosing, soʻng testni boshlab toʻgʻri maʼnoni tanlang.",
"ru": "Учи слова, которые часто встречаются в Коране. Прочитай каждое арабское слово и его значение, нажми «Слушать», затем начни тест и выбери верное значение.",
"ar": "تعلّم كلمات تتكرر كثيرًا في القرآن الكريم. اقرأ كل كلمة ومعناها، والمس «استمع» لتسمعها، ثم ابدأ الاختبار واختر المعنى الصحيح."
},
"signs": {
"en": "Pick a mode. Tap each sign to see and hear how to make it, and copy the hand shape. Then answer the quiz. These are American Sign Language (ASL) signs.",
"uz": "Rejimni tanlang. Har bir ishorani bosib, qanday qilinishini koʻring va eshiting, qoʻl shaklini takrorlang. Keyin testga javob bering. Bu Amerika ishora tili (ASL) ishoralari.",
"ru": "Выбери режим. Нажми на каждый жест, чтобы увидеть и услышать, как его показать, и повтори форму руки. Потом пройди тест. Это жесты американского жестового языка (ASL).",
"ar": "اختر نمطًا. المس كل إشارة لترى وتسمع كيف تؤدّيها، وقلّد شكل اليد. ثم أجب عن الاختبار. هذه إشارات لغة الإشارة الأمريكية (ASL)."
},
"worldmap": {
"en": "Pick a mode. Listen to the question, then tap the right place on the map. Use + and − or pinch to zoom, and drag to move the map.",
"uz": "Rejimni tanlang. Savolni tinglang, keyin xaritada toʻgʻri joyni bosing. Kattalashtirish uchun + va − yoki ikki barmoqdan foydalaning, xaritani surib siljiting.",
"ru": "Выбери режим. Послушай вопрос и нажми на нужное место на карте. Масштаб меняй кнопками + и − или двумя пальцами, а карту двигай пальцем.",
"ar": "اختر نمطًا. استمع إلى السؤال، ثم المس المكان الصحيح على الخريطة. استخدم + و− أو إصبعين للتكبير، واسحب لتحريك الخريطة."
},
"spelling": {
"en": "Tap the letter tiles in the right order to build the word, then press Check. Use Hint if you are stuck. Pick a mode at the top for more ways to spell.",
"uz": "Soʻzni yasash uchun harf kartalarini toʻgʻri tartibda bos, soʻng «Tekshirish»ni bos. Qiynalsang, «Yordam»ni bos. Boshqa usullar uchun tepadan rejim tanla.",
"ru": "Нажимай на буквы по порядку, чтобы собрать слово, затем нажми «Проверить». Если трудно, нажми «Подсказка». Вверху можно выбрать другой режим.",
"ar": "اضغط على بطاقات الحروف بالترتيب الصحيح لتركيب الكلمة، ثم اضغط «تحقق». استخدم «تلميح» إذا احترت. اختر وضعًا من الأعلى لطرق أخرى في التهجئة."
},
"market": {
"en": "Pick a mode, like Sell or Shop with a budget. Read each question, tap your answer, then press Submit. Count the money carefully and trade honestly!",
"uz": "Rejim tanla, masalan «Sotish» yoki «Byudjet bilan xarid». Har bir savolni oʻqi, javobni bos, soʻng «Javob berish»ni bos. Pulni diqqat bilan sana va halol savdo qil!",
"ru": "Выбери режим, например «Продавать» или «Покупки с бюджетом». Прочитай вопрос, нажми ответ, затем «Ответить». Считай деньги внимательно и торгуй честно!",
"ar": "اختر وضعًا مثل «البيع» أو «التسوق بميزانية». اقرأ كل سؤال واضغط على إجابتك ثم اضغط «إرسال». احسب المال بعناية وتاجر بأمانة!"
},
"patterns": {
"en": "Look at how the pattern repeats, then tap what comes next to fill the empty spaces. Use the buttons at the top to try numbers, grids, mosque tiles and more.",
"uz": "Naqsh qanday takrorlanishiga qara, soʻng boʻsh joylarni toʻldirish uchun keyingisini bos. Sonlar, kataklar, masjid koshinlari va boshqalarni tepadagi tugmalardan tanla.",
"ru": "Посмотри, как повторяется узор, и нажми, что идёт дальше, чтобы заполнить пустые места. Кнопки вверху: числа, сетки, узоры мечети и другое.",
"ar": "انظر كيف يتكرر النمط، ثم اضغط على ما يأتي بعده لملء الفراغات. جرّب الأرقام والشبكات وبلاط المسجد وغيرها من الأزرار في الأعلى."
},
"plantlab": {
"en": "Tap to set the light, water, soil and warmth, then press Run 7-day test. Change only one thing each time to find what keeps the plant healthy.",
"uz": "Yorugʻlik, suv, tuproq va issiqlikni tanlash uchun bos, soʻng «7 kunlik sinov»ni bos. Oʻsimlikni nima sogʻlom qilishini bilish uchun har safar faqat bitta narsani oʻzgartir.",
"ru": "Нажимай, чтобы выбрать свет, воду, почву и тепло, затем нажми «Опыт на 7 дней». Меняй только одно условие за раз и узнай, что нужно растению.",
"ar": "اضغط لتختار الضوء والماء والتربة والحرارة، ثم اضغط «تجربة 7 أيام». غيّر شيئًا واحدًا فقط كل مرة لتعرف ما يُبقي النبات بصحة جيدة."
},
"merge": {
"en": "Pick fruits, numbers or letters, then press Start. Move your finger to aim and lift it to drop. Two of the same join into a bigger one — keep them below the line!",
"uz": "Mevalar, sonlar yoki harflarni tanla, soʻng «Boshlash»ni bos. Barmogʻingni surib moʻljal ol, qoʻyib yuborib tashla. Ikkita bir xil narsa qoʻshilib, kattarogʻiga aylanadi — ularni chiziqdan pastda saqla!",
"ru": "Выбери фрукты, числа или буквы и нажми «Начать». Веди пальцем, чтобы прицелиться, отпусти, чтобы бросить. Два одинаковых сливаются в больший — не дай им подняться выше линии!",
"ar": "اختر الفواكه أو الأرقام أو الحروف ثم اضغط «ابدأ». حرّك إصبعك للتصويب وارفعه للإسقاط. يندمج الشيئان المتشابهان في شيء أكبر — أبقِها تحت الخط!"
},
"orbitlab": {
"en": "Pull back anywhere, aim and let go to launch the probe. Gravity bends its path — fly through the gold gate before your probes run out. Keys: ↑↓ aim, ←→ speed, Space launches.",
"uz": "Istalgan joydan orqaga torting, moʻljal oling va zondni uchirish uchun qoʻyib yuboring. Tortishish yoʻlni egadi — zondlar tugamasidan oltin darvozadan oʻting. Tugmalar: ↑↓ yoʻnalish, ←→ tezlik, Space uchirish.",
"ru": "Потяни назад в любом месте, прицелься и отпусти, чтобы запустить зонд. Гравитация изгибает путь — пролети через золотые ворота, пока не кончились зонды. Клавиши: ↑↓ угол, ←→ скорость, пробел — запуск.",
"ar": "اسحب للخلف من أي مكان، وصوّب، ثم اترك لإطلاق المسبار. الجاذبية تحني مساره — اعبر البوابة الذهبية قبل أن تنفد المسابير. المفاتيح: ↑↓ للتصويب، ←→ للسرعة، والمسافة للإطلاق."
},
"cipherlab": {
"en": "Crack the secret message with the cipher wheel. Find each secret letter on the inner ring, read the letter above it, type the message and press Submit. Drag the wheel or tap the arrows to turn it.",
"uz": "Shifr gʻildiragi bilan maxfiy xabarni oching. Har bir maxfiy harfni ichki halqadan toping, ustidagi harfni oʻqing, xabarni yozing va «Javob berish»ni bosing. Gʻildirakni suring yoki strelkalarni bosib aylantiring.",
"ru": "Разгадай тайное сообщение с помощью шифровального колеса. Найди каждую тайную букву на внутреннем кольце, прочитай букву над ней, напиши сообщение и нажми «Ответить». Крути колесо пальцем или стрелками.",
"ar": "فُكَّ الرسالة السرية بعجلة التشفير. ابحث عن كل حرف سري في الحلقة الداخلية، واقرأ الحرف الذي فوقه، ثم اكتب الرسالة واضغط «إرسال». اسحب العجلة أو اضغط الأسهم لتدويرها."
},
"treasuremap": {
"en": "Listen to each task and tap the right square on the map. Squares are named letter first, then number, like B3. Follow the compass steps to dig up the treasure!",
"uz": "Har bir topshiriqni tingla va xaritadagi toʻgʻri katakni bos. Katak avval harfi, keyin raqami bilan ataladi, masalan B3. Xazinani qazib olish uchun kompas qadamlari boʻyicha yur!",
"ru": "Слушай каждое задание и нажимай нужную клетку на карте. Клетка называется сначала буквой, потом цифрой, например B3. Иди по шагам компаса и откопай клад!",
"ar": "استمع إلى كل مهمة واضغط على المربع الصحيح في الخريطة. يُسمّى المربع بحرفه أولًا ثم برقمه، مثل B3. اتبع خطوات البوصلة لتستخرج الكنز!"
},
"historydetective": {
"en": "Read the source like a historian and look for clues. Then press Answer the questions: who wrote it, when, why, and what might be missing. Tap an answer and press Submit.",
"uz": "Manbani tarixchi kabi oʻqing va ishoralarni toping. Soʻng «Savollarga javob berish»ni bosing: uni kim, qachon, nega yozgan va nima yetishmasligi mumkin. Javobni tanlab, «Javob berish»ni bosing.",
"ru": "Прочитай источник как историк и найди подсказки. Затем нажми «Ответить на вопросы»: кто написал, когда, зачем и чего может не хватать. Выбери ответ и нажми «Ответить».",
"ar": "اقرأ المصدر كما يقرؤه المؤرخ وابحث عن القرائن. ثم اضغط «أجب عن الأسئلة»: من كتبه، ومتى، ولماذا، وما الذي قد ينقصه. اختر إجابة واضغط «إرسال»."
},
"dailyword": {
"en": "Guess the 5-letter word in six tries. Type a word and press Enter. Green: right letter, right place. Gold: in the word, other place. Grey: not in the word.",
"uz": "5 harfli soʻzni oltita urinishda top. Soʻz yoz va «Kiritish»ni bos. Yashil — toʻgʻri harf, toʻgʻri joyda. Sariq — soʻzda bor, boshqa joyda. Kulrang — soʻzda yoʻq.",
"ru": "Угадай слово из 5 букв за шесть попыток. Набери слово и нажми «Ввод». Зелёная — буква на своём месте. Золотая — есть в слове, но в другом месте. Серая — такой буквы нет.",
"ar": "خمّن الكلمة المكوّنة من 5 أحرف في ست محاولات. اكتب كلمة واضغط «إدخال». الأخضر: حرف صحيح في مكانه. الذهبي: في الكلمة لكن في مكان آخر. الرمادي: ليس في الكلمة."
},
"wordroots": {
"en": "Pick a language and a mode at the top. In Build, tap the word parts in order to make the word that matches the clue, then press Check. Tap a filled box to take a part back.",
"uz": "Tepadan til va rejimni tanla. «Yasash» rejimida topishmoqqa mos soʻzni hosil qilish uchun soʻz qismlarini tartib bilan bos, soʻng «Tekshirish»ni bos. Qismni qaytarish uchun toʻlgan katakni bos.",
"ru": "Выбери язык и режим вверху. В режиме «Собери» нажимай части слова по порядку, чтобы получить слово по подсказке, затем нажми «Проверить». Нажми на заполненную клетку, чтобы убрать часть.",
"ar": "اختر لغة ووضعًا من الأعلى. في وضع «ركّب» اضغط على أجزاء الكلمة بالترتيب لتكوّن الكلمة التي تناسب التلميح، ثم اضغط «تحقّق». اضغط على خانة ممتلئة لإرجاع الجزء."
},
"tidybaskets": {
"en": "Tap the right basket for each picture, or drag the picture into it. Later, find the one that does not belong.",
"uz": "Har bir rasm uchun toʻgʻri savatni bos yoki rasmni savatga sur. Keyin ortiqchasini top.",
"ru": "Нажми на нужную корзину для каждой картинки или перетащи картинку в неё. Потом найди лишнее.",
"ar": "اضغط على السلة الصحيحة لكل صورة، أو اسحب الصورة إليها. ثم ابحث عن الشيء المختلف."
},
"coinjars": {
"en": "Tap a coin, then tap a jar — or drag the coin. Fill the Spend, Save and Give jars as asked. Tap a coin in a jar to take it out.",
"uz": "Tangani bosing, keyin bankani bosing yoki tangani suring. «Sarflash», «Jamgʻarish» va «Ehson» bankalarini aytilganidek toʻldiring. Tangani chiqarish uchun bankadagi tangani bosing.",
"ru": "Нажми на монету, потом на банку — или перетащи монету. Наполни банки «Тратить», «Копить» и «Дарить», как просят. Нажми на монету в банке, чтобы достать её.",
"ar": "اضغط على قطعة نقود ثم على جرة، أو اسحبها. املأ جرار الإنفاق والادخار والعطاء كما يُطلب منك. اضغط على قطعة في الجرة لإخراجها."
},
"sortit": {
"en": "Drag each picture to the right basket, or tap the picture and then the basket. Pick a mode at the top to find the odd one out too.",
"uz": "Har bir rasmni toʻgʻri savatga sur yoki avval rasmni, keyin savatni bos. Ortiqchasini topish uchun tepadan rejim tanla.",
"ru": "Перетащи каждую картинку в нужную корзину или нажми на картинку, а потом на корзину. Вверху можно выбрать режим «Что лишнее».",
"ar": "اسحب كل صورة إلى السلة الصحيحة، أو اضغط على الصورة ثم على السلة. اختر وضعًا من الأعلى لتبحث أيضًا عن الشيء المختلف."
},
"makenumber": {
"en": "Tap a number, then a sign, then another number to join them. Keep going until you make the target, using every tile once. Stuck? Try Undo or Hint.",
"uz": "Ularni birlashtirish uchun sonni, keyin belgini, keyin boshqa sonni bos. Har bir kartani bir marta ishlatib, maqsadli sonni hosil qilguncha davom et. Qiynalsang, «Orqaga» yoki «Yordam»ni bos.",
"ru": "Нажми число, потом знак, потом другое число, чтобы их соединить. Продолжай, пока не получишь нужное число, используя каждую карточку один раз. Застрял? Нажми «Отменить» или «Подсказка».",
"ar": "اضغط على رقم ثم على إشارة ثم على رقم آخر لتربط بينهما. واصل حتى تصل إلى العدد المطلوب مستخدمًا كل بطاقة مرة واحدة. احترت؟ جرّب «تراجع» أو «تلميح»."
},
"datadetective": {
"en": "Pick a chart type at the top. Read the chart or table and answer each question. For bar charts, first tap or drag each bar to match the table, then press Check my chart.",
"uz": "Tepadan diagramma turini tanla. Diagramma yoki jadvalni oʻqi va har bir savolga javob ber. Ustunli diagrammada avval har bir ustunni jadvalga moslab bos yoki sur, soʻng «Diagrammani tekshir»ni bos.",
"ru": "Выбери вид диаграммы вверху. Читай диаграмму или таблицу и отвечай на вопросы. В столбчатой диаграмме сначала нажми или потяни каждый столбик, чтобы он совпал с таблицей, затем нажми «Проверить диаграмму».",
"ar": "اختر نوع الرسم البياني من الأعلى. اقرأ الرسم أو الجدول وأجب عن كل سؤال. في الأعمدة البيانية، اضغط أو اسحب كل عمود ليطابق الجدول أولًا، ثم اضغط «تحقّق من مخططي»."
},
"gapreader": {
"en": "Tap a gap, then tap the word that fits. Read the whole sentence before you choose. Fill every gap, then press Submit.",
"uz": "Boʻsh joyni bosing, keyin unga mos soʻzni bosing. Tanlashdan oldin butun gapni oʻqing. Hamma boʻsh joylarni toʻldirib, «Topshirish»ni bosing.",
"ru": "Нажми на пропуск, потом на подходящее слово. Прочитай всё предложение, прежде чем выбрать. Заполни все пропуски и нажми «Отправить».",
"ar": "اضغط على الفراغ ثم على الكلمة المناسبة. اقرأ الجملة كلها قبل أن تختار. املأ كل الفراغات ثم اضغط «إرسال»."
},
"moonwatch": {
"en": "Put the moons in order through the month, starting with the new crescent. Tap a card to place it; tap it again to take it back. Then answer the questions.",
"uz": "Oy koʻrinishlarini bir oy davomidagi tartibda qoʻying, yangi hilol bilan boshlang. Kartani joylash uchun bosing, qaytarish uchun yana bosing. Keyin savollarga javob bering.",
"ru": "Разложи фазы Луны по порядку за месяц, начиная с молодого месяца. Нажми на карточку, чтобы поставить её, нажми ещё раз, чтобы убрать. Потом ответь на вопросы.",
"ar": "رتّب أشكال القمر خلال الشهر بدءًا بالهلال الجديد. اضغط على البطاقة لتضعها، واضغط عليها مرة أخرى لإرجاعها. ثم أجب عن الأسئلة."
},
"pendulumlab": {
"en": "Pick Pendulum or Ramp. Predict what will happen and lock it in. Then move the sliders and run tests, changing only one thing at a time, and conclude what you found.",
"uz": "«Mayatnik» yoki «Qiya tekislik»ni tanla. Nima boʻlishini taxmin qil va taxminingni saqla. Keyin slayderlarni surib sinovlar oʻtkaz, har safar faqat bitta narsani oʻzgartir va xulosa qil.",
"ru": "Выбери «Маятник» или «Горку». Предскажи, что произойдёт, и запиши прогноз. Затем двигай ползунки и проводи опыты, меняя только одно за раз, и сделай вывод.",
"ar": "اختر «البندول» أو «المنحدر». توقّع ما سيحدث وثبّت توقّعك. ثم حرّك المنزلقات وأجرِ التجارب مغيّرًا شيئًا واحدًا فقط كل مرة، واستنتج ما وجدته."
},
"wordgarden": {
"en": "Pick the language you want to grow, then tap Water today’s garden. Choose what each word means. Every word you remember grows from a seed into a tree. Come back each day!",
"uz": "Oʻstirmoqchi boʻlgan tilni tanla, soʻng «Bugungi bogʻni sugʻorish»ni bos. Har bir soʻz maʼnosini tanla. Eslagan har bir soʻzing urugʻdan daraxtga aylanadi. Har kuni qaytib kel!",
"ru": "Выбери язык, который хочешь вырастить, и нажми «Полить сад сегодня». Выбери значение каждого слова. Каждое запомненное слово растёт из семечка в дерево. Возвращайся каждый день!",
"ar": "اختر اللغة التي تريد أن تُنمّيها، ثم اضغط «اسقِ حديقة اليوم». اختر معنى كل كلمة. كل كلمة تتذكّرها تنمو من بذرة إلى شجرة. عُد كل يوم!"
},
"surahdetective": {
"en": "Read the clue and pick the surah it describes, then press Check. Need help? Open another clue — fewer clues earn more points.",
"uz": "Ishorani oʻqing va u qaysi surani bildirishini tanlang, soʻng «Tekshirish»ni bosing. Yordam kerakmi? Yana bir ishorani oching — ishora qancha kam boʻlsa, ball shuncha koʻp.",
"ru": "Прочитай подсказку и выбери суру, о которой она говорит, затем нажми «Проверить». Нужна помощь? Открой ещё одну подсказку — чем меньше подсказок, тем больше очков.",
"ar": "اقرأ الدليل واختر السورة التي يصفها، ثم اضغط «تحقّق». تحتاج مساعدة؟ افتح دليلًا آخر — كلما قلّت الأدلة زادت النقاط."
},
"umar": {
"en": "Choose a level. Tap ◀ ▶ to run and the jump button to jump — or use the arrow keys and Space. Collect dates and three golden stars, then reach the gate. Bumps cost a heart.",
"uz": "Bosqichni tanla. Yugurish uchun ◀ ▶ ni, sakrash uchun sakrash tugmasini bos — yoki strelkalar va Space tugmasidan foydalan. Xurmolar va uchta oltin yulduzni yigʻib, darvozaga yet. Urilsang, bitta yurak ketadi.",
"ru": "Выбери уровень. Нажимай ◀ ▶, чтобы бежать, и кнопку прыжка, чтобы прыгать, — или стрелки и пробел. Собери финики и три золотые звезды и доберись до ворот. За удар теряешь сердечко.",
"ar": "اختر مرحلة. اضغط ◀ ▶ للجري وزرّ القفز للقفز، أو استخدم الأسهم والمسافة. اجمع التمر والنجوم الذهبية الثلاث ثم صل إلى البوابة. كل اصطدام يكلّفك قلبًا."
},
"tiny": {
"en": "Press Start, then tap the pictures to hear and play. Swipe or tap the big arrows for more cards. To leave, a grown-up holds ✕.",
"uz": "«Boshlash»ni bosing, keyin eshitish va oʻynash uchun rasmlarni bosing. Yana kartalar uchun suring yoki katta strelkalarni bosing. Chiqish uchun kattalar ✕ ni bosib turadi.",
"ru": "Нажми «Начать», потом нажимай на картинки, чтобы слушать и играть. Листай или нажимай большие стрелки, чтобы увидеть другие карточки. Чтобы выйти, взрослый удерживает ✕.",
"ar": "اضغط «ابدأ» ثم المس الصور لتسمع وتلعب. اسحب أو اضغط الأسهم الكبيرة لترى بطاقات أخرى. للخروج، يضغط شخص كبير مطوّلًا على ✕."
}
};

// Simpler how-to for little ones (pre-readers): their version of these games has fewer buttons.
const GAME_HOW_PRE={
 camel:{en:'Tap the arrows to walk the camel to the water. Go around the rocks!',uz:'Tuyani suvga olib borish uchun strelkalarni bosing. Toshlarni aylanib oʻting!',ru:'Нажимай на стрелки, чтобы довести верблюда до воды. Обходи камни!',ar:'اضغط على الأسهم ليمشي الجمل إلى الماء. ابتعد عن الصخور!'},
 coinjars:{en:'Look at the jars. Count the coins, then tap the jar that has more.',uz:'Koʻzalarga qarang. Tangalarni sanang, keyin koʻproq tangali koʻzani bosing.',ru:'Посмотри на баночки. Посчитай монетки и нажми на баночку, где их больше.',ar:'انظر إلى الجرار. عُدَّ النقود، ثم اضغط على الجرة التي فيها أكثر.'},
 shapebuilder:{en:'Drag the shapes into the picture until it is full.',uz:'Shakllarni rasmga surib qoʻying, toʻlguncha davom eting.',ru:'Перетаскивай фигуры в картинку, пока она не заполнится.',ar:'اسحب الأشكال إلى الصورة حتى تمتلئ.'}
};
