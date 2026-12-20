// ================= ORBIT LAB (g/orbitlab.js) =================
// Gravity-slingshot puzzle: pull back, launch a probe, let real inverse-square gravity bend its path to the gold gate.
// Every 5th level is an orbit challenge. "Predict" mode = trajectory quiz (read-to-me, tap speaks + selects, Submit).
// Astronomy only — no zodiac, horoscopes or "lucky stars". Uses skArena/skAsk from g/archery.js.
const ORB_T={
 mode:{mission:{en:'Missions',uz:'Missiyalar',ru:'Миссии',ar:'المهمات'},predict:{en:'Predict the path',uz:'Yoʻlni taxmin qil',ru:'Угадай траекторию',ar:'توقّع المسار'}},
 hintGo:{en:'Pull back anywhere, aim, and let go. Gravity bends the path — fly through the gold gate.',uz:'Istalgan joydan orqaga torting, moʻljallang va qoʻyib yuboring. Tortishish yoʻlni egadi — oltin darvozadan oʻting.',ru:'Потяни назад в любом месте, прицелься и отпусти. Гравитация изгибает путь — пролети через золотые ворота.',ar:'اسحب للخلف من أي مكان وصوّب ثم اترك. الجاذبية تحني المسار — مرّ عبر البوابة الذهبية.'},
 hintOrb:n=>({en:`Orbit challenge: launch the probe so it circles the planet ${n} time${n>1?'s':''} without crashing or flying away.`,uz:`Orbita sinovi: zondni sayyora atrofida ${n} marta aylanadigan qilib uchiring — urilmasin va uchib ketmasin.`,ru:`Орбитальное задание: запусти зонд так, чтобы он облетел планету ${n} раз(а), не разбившись и не улетев.`,ar:`تحدّي المدار: أطلق المسبار ليدور حول الكوكب ${n} مرة دون أن يصطدم أو يبتعد.`}),
 md:{mission:{en:'Fly missions: launch the probe and let gravity curve it through the gold gate.',uz:'Missiyalar: zondni uchiring, tortishish uni egib oltin darvozadan oʻtkazsin.',ru:'Миссии: запусти зонд, и пусть гравитация проведёт его через золотые ворота.',ar:'مهمّات: أطلق المسبار ودع الجاذبية تحني مساره عبر البوابة الذهبية.'},
  predict:{en:'Quiz: look at the launch and choose the path the probe will really take.',uz:'Test: uchirishga qarang va zond qaysi yoʻldan borishini tanlang.',ru:'Тест: посмотри на запуск и выбери, по какому пути полетит зонд.',ar:'اختبار: انظر إلى الإطلاق واختر المسار الذي سيسلكه المسبار فعلًا.'}},
 ready:{en:'Read the mission above, then tap here to begin.',uz:'Yuqoridagi topshiriqni oʻqing, keyin boshlash uchun shu yerni bosing.',ru:'Прочитай задание выше и нажми здесь, чтобы начать.',ar:'اقرأ المهمة في الأعلى ثم اضغط هنا للبدء.'},
 hintQ:{en:'Study the picture, choose the path the probe will really follow, then press Submit.',uz:'Rasmga qarang, zond haqiqatan qaysi yoʻldan borishini tanlang va «Javob berish»ni bosing.',ru:'Изучи картинку, выбери путь, по которому зонд полетит на самом деле, и нажми «Ответить».',ar:'تأمّل الصورة واختر المسار الذي سيسلكه المسبار فعلًا ثم اضغط «أرسل».'},
 probes:{en:'Probes',uz:'Zondlar',ru:'Зонды',ar:'المسابير'},orbits:{en:'Orbits',uz:'Aylanishlar',ru:'Витки',ar:'الدورات'},right:{en:'Right',uz:'Toʻgʻri',ru:'Верно',ar:'صحيح'},
 vecOn:{en:'Forces: on',uz:'Kuchlar: yoniq',ru:'Силы: вкл.',ar:'القوى: ظاهرة'},vecOff:{en:'Forces: off',uz:'Kuchlar: oʻchiq',ru:'Силы: выкл.',ar:'القوى: مخفية'},
 key:{en:'Blue arrow = velocity · orange arrow = pull of gravity',uz:'Koʻk oʻq = tezlik · toʻq sariq oʻq = tortishish kuchi',ru:'Синяя стрелка = скорость · оранжевая = притяжение',ar:'السهم الأزرق = السرعة · السهم البرتقالي = شدّ الجاذبية'},
 speed:{en:'speed',uz:'tezlik',ru:'скорость',ar:'السرعة'},angle:{en:'angle',uz:'burchak',ru:'угол',ar:'الزاوية'},
 crash:{en:'Crashed! Try a wider path.',uz:'Urildi! Kengroq yoʻl tanlang.',ru:'Столкновение! Попробуй путь пошире.',ar:'اصطدم! جرّب مسارًا أوسع.'},lost:{en:'Lost in space. Try again!',uz:'Fazoda adashdi. Yana urinib koʻring!',ru:'Улетел в космос. Ещё раз!',ar:'ضاع في الفضاء. حاول مجددًا!'},
 hint:{en:'Hint: the faint arrow shows one direction that works.',uz:'Maslahat: xira oʻq ishlaydigan yoʻnalishlardan birini koʻrsatadi.',ru:'Подсказка: бледная стрелка показывает одно рабочее направление.',ar:'تلميح: السهم الباهت يُظهر اتجاهًا واحدًا ينجح.'},
 reached:{en:'Through the gate!',uz:'Darvozadan oʻtdi!',ru:'Прошёл через ворота!',ar:'عبر البوابة!'},orbited:{en:'Orbit complete!',uz:'Orbita bajarildi!',ru:'Орбита пройдена!',ar:'اكتمل المدار!'},
 out:{en:'Out of probes — gravity can be tricky. Try this system again!',uz:'Zondlar tugadi — tortishish qiyin boʻlishi mumkin. Shu tizimni yana sinab koʻring!',ru:'Зонды закончились — гравитация коварна. Попробуй эту систему ещё раз!',ar:'نفدت المسابير — الجاذبية قد تكون صعبة. جرّب هذا النظام مرة أخرى!'},
 fact:{en:'Fact card',uz:'Maʼlumot kartasi',ru:'Карточка-факт',ar:'بطاقة معلومة'},
 sys:[{en:'Training orbit',uz:'Mashq orbitasi',ru:'Учебная орбита',ar:'مدار التدريب'},{en:'Twin planets',uz:'Egizak sayyoralar',ru:'Планеты-близнецы',ar:'الكوكبان التوأمان'},{en:'Moon dance',uz:'Oy raqsi',ru:'Танец лун',ar:'رقصة الأقمار'},{en:'Deep field',uz:'Chuqur fazo',ru:'Глубокий космос',ar:'الفضاء العميق'}],
 qPath:{en:'Which path will the probe really follow?',uz:'Zond haqiqatan qaysi yoʻldan boradi?',ru:'По какому пути зонд полетит на самом деле?',ar:'أي مسار سيسلكه المسبار فعلًا؟'},
 exPath:{en:'Gravity always pulls toward the planet’s centre, so the path bends toward it — more when the probe passes close or moves slowly.',uz:'Tortishish doim sayyora markaziga tortadi, shuning uchun yoʻl unga tomon egiladi — zond yaqindan yoki sekin oʻtsa, koʻproq.',ru:'Гравитация всегда тянет к центру планеты, поэтому путь изгибается к ней — сильнее, если зонд пролетает близко или медленно.',ar:'الجاذبية تشدّ دائمًا نحو مركز الكوكب، فينحني المسار نحوه — أكثر إذا مرّ المسبار قريبًا أو ببطء.'},
 qInv:(F,k)=>({en:`At distance d the planet pulls the probe with ${F} units of force. How strong is the pull at distance ${k}?`,uz:`d masofada sayyora zondni ${F} birlik kuch bilan tortadi. ${k} masofada tortishish qancha boʻladi?`,ru:`На расстоянии d планета притягивает зонд с силой ${F} единиц. Какой будет сила на расстоянии ${k}?`,ar:`على المسافة d يشدّ الكوكب المسبار بقوة ${F} وحدة. ما قوة الشدّ على المسافة ${k}؟`}),
 exInv:{en:'Gravity follows the inverse-square law: double the distance → ¼ of the pull; triple it → ⅑; half the distance → 4 times the pull.',uz:'Tortishish teskari kvadrat qonuniga boʻysunadi: masofa 2 barobar → kuch ¼; 3 barobar → ⅑; masofa yarmi → kuch 4 barobar.',ru:'Гравитация подчиняется закону обратных квадратов: расстояние ×2 → сила ¼; ×3 → ⅑; вдвое ближе → сила ×4.',ar:'تتبع الجاذبية قانون التربيع العكسي: ضعف المسافة → ربع الشدّ؛ ثلاثة أضعاف → تُسع؛ نصف المسافة → أربعة أضعاف.'},
 qMass:(n)=>({en:`Planet B has ${n} times the mass of planet A. At the same distance, how does B’s pull compare with A’s?`,uz:`B sayyoraning massasi A nikidan ${n} barobar katta. Bir xil masofada B ning tortishishi A nikiga nisbatan qanday?`,ru:`Масса планеты B в ${n} раз больше массы A. Как сила притяжения B на том же расстоянии соотносится с A?`,ar:`كتلة الكوكب B تساوي ${n} أضعاف كتلة A. على المسافة نفسها، كيف يقارن شدّ B بشدّ A؟`}),
 times:n=>({en:`${n} times as strong`,uz:`${n} barobar kuchli`,ru:`в ${n} раз(а) сильнее`,ar:`أقوى ${n} مرات`}),same:{en:'The same',uz:'Bir xil',ru:'Одинаково',ar:'نفسه'},part:n=>({en:`1/${n} as strong`,uz:`1/${n} qism`,ru:`1/${n} силы`,ar:`1/${n} من القوة`}),
 exMass:{en:'Pull grows in step with mass: twice the mass gives twice the pull at the same distance.',uz:'Tortishish massaga mutanosib: massa 2 barobar boʻlsa, oʻsha masofada tortishish ham 2 barobar.',ru:'Сила растёт пропорционально массе: вдвое больше масса — вдвое сильнее притяжение.',ar:'يزداد الشدّ بتناسب مع الكتلة: ضعف الكتلة يعطي ضعف الشدّ على المسافة نفسها.'},
 score:{en:'right answers',uz:'ta toʻgʻri javob',ru:'верных ответов',ar:'إجابات صحيحة'},need:{en:'4 of 5 for a star',uz:'Yulduz uchun 5 tadan 4 ta',ru:'4 из 5 — звезда',ar:'٤ من ٥ للنجمة'},
 tick:{en:'Question',uz:'Savol',ru:'Вопрос',ar:'السؤال'}
};
// Concept questions (4 languages). r = index of the right option.
const ORB_Q=[
 {q:{en:'A fast probe and a slow probe pass the same planet at the same distance. Which path bends more?',uz:'Tez va sekin zond bir sayyora yonidan bir xil masofada oʻtadi. Qaysi birining yoʻli koʻproq egiladi?',ru:'Быстрый и медленный зонды пролетают мимо планеты на одном расстоянии. Чей путь изогнётся сильнее?',ar:'مسبار سريع وآخر بطيء يمرّان بالكوكب على المسافة نفسها. أيهما ينحني مساره أكثر؟'},
  o:[{en:'The slow one',uz:'Sekini',ru:'Медленного',ar:'البطيء'},{en:'The fast one',uz:'Tezi',ru:'Быстрого',ar:'السريع'},{en:'They bend the same',uz:'Bir xil',ru:'Одинаково',ar:'بالقدر نفسه'}],r:0,
  ex:{en:'The slow probe spends more time near the planet, so gravity has longer to turn it.',uz:'Sekin zond sayyora yonida koʻproq vaqt boʻladi, tortishish uni koʻproq buradi.',ru:'Медленный зонд дольше находится рядом с планетой, и гравитация успевает сильнее его повернуть.',ar:'يقضي المسبار البطيء وقتًا أطول قرب الكوكب، فتدير الجاذبية مساره أكثر.'}},
 {q:{en:'Which way does a planet’s gravity pull the probe?',uz:'Sayyoraning tortishishi zondni qaysi tomonga tortadi?',ru:'Куда гравитация планеты тянет зонд?',ar:'في أي اتجاه تشدّ جاذبية الكوكب المسبار؟'},
  o:[{en:'Toward the planet’s centre',uz:'Sayyora markaziga',ru:'К центру планеты',ar:'نحو مركز الكوكب'},{en:'Away from the planet',uz:'Sayyoradan uzoqqa',ru:'От планеты',ar:'بعيدًا عن الكوكب'},{en:'Always downward on the screen',uz:'Doim ekranning pastiga',ru:'Всегда вниз по экрану',ar:'دائمًا إلى أسفل الشاشة'}],r:0,
  ex:{en:'Gravity points from the probe straight to the centre of the planet.',uz:'Tortishish zonddan toʻgʻri sayyora markaziga yoʻnalgan.',ru:'Гравитация направлена от зонда прямо к центру планеты.',ar:'تتجه الجاذبية من المسبار مباشرة إلى مركز الكوكب.'}},
 {q:{en:'Johannes Kepler showed that planets move around the Sun in…',uz:'Iogann Kepler sayyoralar Quyosh atrofida … boʻylab harakatlanishini koʻrsatgan.',ru:'Иоганн Кеплер показал, что планеты движутся вокруг Солнца по…',ar:'بيّن يوهانس كبلر أن الكواكب تدور حول الشمس في…'},
  o:[{en:'Ellipses (stretched circles)',uz:'Ellipslar (choʻzilgan doiralar)',ru:'Эллипсам (вытянутым кругам)',ar:'قطوع ناقصة (دوائر ممطوطة)'},{en:'Squares',uz:'Kvadratlar',ru:'Квадратам',ar:'مربعات'},{en:'Straight lines',uz:'Toʻgʻri chiziqlar',ru:'Прямым линиям',ar:'خطوط مستقيمة'}],r:0,
  ex:{en:'Kepler’s first law (1609): every planet’s orbit is an ellipse with the Sun at one focus.',uz:'Keplerning birinchi qonuni (1609): har bir sayyora orbitasi ellips, Quyosh uning fokuslaridan birida.',ru:'Первый закон Кеплера (1609): орбита каждой планеты — эллипс, в одном из фокусов которого Солнце.',ar:'قانون كبلر الأول (1609): مدار كل كوكب قطع ناقص تقع الشمس في إحدى بؤرتيه.'}},
 {q:{en:'Space missions fly close to planets on purpose (a “gravity assist”). Why?',uz:'Kosmik apparatlar ataylab sayyoralarga yaqin uchadi («gravitatsion manyovr»). Nega?',ru:'Космические аппараты нарочно пролетают рядом с планетами («гравитационный манёвр»). Зачем?',ar:'تقترب المركبات الفضائية من الكواكب عمدًا («مساعدة الجاذبية»). لماذا؟'},
  o:[{en:'To change speed and direction without fuel',uz:'Yoqilgʻisiz tezlik va yoʻnalishni oʻzgartirish uchun',ru:'Чтобы без топлива изменить скорость и направление',ar:'لتغيير السرعة والاتجاه دون وقود'},{en:'To refuel there',uz:'U yerda yoqilgʻi olish uchun',ru:'Чтобы там заправиться',ar:'للتزوّد بالوقود هناك'},{en:'To take a rest',uz:'Dam olish uchun',ru:'Чтобы отдохнуть',ar:'لتأخذ استراحة'}],r:0,
  ex:{en:'Voyager 2 used gravity assists to visit Jupiter, Saturn, Uranus and Neptune.',uz:'«Voyajer-2» gravitatsion manyovrlar yordamida Yupiter, Saturn, Uran va Neptunga yetib borgan.',ru:'«Вояджер-2» с помощью гравитационных манёвров посетил Юпитер, Сатурн, Уран и Нептун.',ar:'استعملت «فوياجر 2» مساعدة الجاذبية لزيارة المشتري وزحل وأورانوس ونبتون.'}},
 {q:{en:'Al-Biruni used a mountain and careful angle measurements to estimate…',uz:'Beruniy togʻ va aniq burchak oʻlchovlari yordamida … ni hisoblagan.',ru:'Аль-Бируни с помощью горы и точного измерения углов оценил…',ar:'استعمل البيروني جبلًا وقياسات دقيقة للزوايا لتقدير…'},
  o:[{en:'The radius of the Earth',uz:'Yer radiusi',ru:'Радиус Земли',ar:'نصف قطر الأرض'},{en:'The distance to Mars',uz:'Marsgacha masofa',ru:'Расстояние до Марса',ar:'المسافة إلى المريخ'},{en:'The speed of light',uz:'Yorugʻlik tezligi',ru:'Скорость света',ar:'سرعة الضوء'}],r:0,
  ex:{en:'His result, about 6,340 km, is very close to today’s value of about 6,371 km.',uz:'Uning natijasi — taxminan 6 340 km — bugungi 6 371 km ga juda yaqin.',ru:'Его результат — около 6340 км — очень близок к современному значению около 6371 км.',ar:'نتيجته نحو 6340 كم، وهي قريبة جدًا من القيمة الحالية نحو 6371 كم.'}},
 {q:{en:'Al-Battani is famous for measuring very precisely the length of…',uz:'Al-Battoniy … uzunligini juda aniq oʻlchagani bilan mashhur.',ru:'Аль-Баттани знаменит очень точным измерением продолжительности…',ar:'اشتهر البتّاني بقياسه الدقيق جدًا لطول…'},
  o:[{en:'The solar year',uz:'Quyosh yili',ru:'Солнечного года',ar:'السنة الشمسية'},{en:'A day on Jupiter',uz:'Yupiterdagi kun',ru:'Дня на Юпитере',ar:'اليوم على المشتري'},{en:'A comet’s tail',uz:'Kometa dumi',ru:'Хвоста кометы',ar:'ذيل المذنّب'}],r:0,
  ex:{en:'He found 365 days, 5 hours, 46 minutes and 24 seconds — only minutes away from the modern value.',uz:'U 365 kun 5 soat 46 daqiqa 24 soniya deb topgan — bugungi qiymatdan bir necha daqiqa farq qiladi.',ru:'Он получил 365 дней 5 часов 46 минут 24 секунды — всего на несколько минут от современного значения.',ar:'وجدها 365 يومًا و5 ساعات و46 دقيقة و24 ثانية — بفارق دقائق فقط عن القيمة الحديثة.'}},
 {q:{en:'In which city did Ulugh Beg build his great observatory in the 1420s?',uz:'Ulugʻbek 1420-yillarda buyuk rasadxonasini qaysi shaharda qurdirgan?',ru:'В каком городе Улугбек построил свою великую обсерваторию в 1420-х годах?',ar:'في أي مدينة بنى أُلُغ بيك مرصده الكبير في عشرينيات القرن الخامس عشر؟'},
  o:[{en:'Samarkand',uz:'Samarqand',ru:'Самарканд',ar:'سمرقند'},{en:'Cairo',uz:'Qohira',ru:'Каир',ar:'القاهرة'},{en:'Cordoba',uz:'Kordova',ru:'Кордова',ar:'قرطبة'}],r:0,
  ex:{en:'Its giant curved instrument, cut into a hillside, measured star positions for a catalogue of nearly 1,000 stars.',uz:'Tepalikka oʻyib qurilgan ulkan yoysimon asbob deyarli 1 000 yulduzli katalog uchun yulduzlar oʻrnini oʻlchagan.',ru:'Огромный дуговой инструмент, врезанный в холм, измерял положения звёзд для каталога почти из 1000 звёзд.',ar:'قاسَت آلته المقوّسة العملاقة المحفورة في التل مواقع النجوم لفهرس يضم نحو 1000 نجم.'}},
 {q:{en:'What is the difference between astronomy and astrology?',uz:'Astronomiya va astrologiya oʻrtasidagi farq nima?',ru:'Чем астрономия отличается от астрологии?',ar:'ما الفرق بين علم الفلك والتنجيم؟'},
  o:[{en:'Astronomy measures how the sky really moves; astrology claims stars decide your future',uz:'Astronomiya osmon qanday harakatlanishini oʻlchaydi; astrologiya yulduzlar taqdirni belgilaydi, deydi',ru:'Астрономия измеряет, как на самом деле движется небо; астрология утверждает, что звёзды решают судьбу',ar:'علم الفلك يقيس حركة السماء الحقيقية؛ والتنجيم يزعم أن النجوم تحدّد مستقبلك'},{en:'They are the same thing',uz:'Ikkalasi bir xil',ru:'Это одно и то же',ar:'هما الشيء نفسه'},{en:'Astrology uses telescopes, astronomy does not',uz:'Astrologiya teleskop ishlatadi, astronomiya yoʻq',ru:'Астрология использует телескопы, астрономия — нет',ar:'التنجيم يستعمل التلسكوبات والفلك لا يستعملها'}],r:0,
  ex:{en:'Muslim astronomers measured the sky to find prayer times and the qibla. Telling fortunes by the stars is not science, and Islam forbids it.',uz:'Musulmon astronomlar namoz vaqtlari va qiblani topish uchun osmonni oʻlchaganlar. Yulduzlarga qarab fol ochish ilm emas va Islomda man etilgan.',ru:'Мусульманские астрономы измеряли небо, чтобы определять время намаза и киблу. Гадание по звёздам — не наука, и ислам его запрещает.',ar:'قاس الفلكيون المسلمون السماء لمعرفة أوقات الصلاة والقبلة. أمّا التنبؤ بالمستقبل من النجوم فليس علمًا والإسلام يحرّمه.'}}];
const ORB_FACTS=[
 {en:'Al-Battani (about 858–929) worked at Raqqa in Syria. He measured the solar year as 365 days, 5 hours, 46 minutes and 24 seconds. Centuries later Copernicus quoted his work.',uz:'Al-Battoniy (taxm. 858–929) Suriyaning Raqqa shahrida ishlagan. U quyosh yilini 365 kun 5 soat 46 daqiqa 24 soniya deb oʻlchagan. Asrlar oʻtib Kopernik uning asaridan iqtibos keltirgan.',ru:'Аль-Баттани (около 858–929) работал в Ракке (Сирия). Он измерил солнечный год: 365 дней 5 часов 46 минут 24 секунды. Спустя века его труды цитировал Коперник.',ar:'عمل البتّاني (نحو 858–929) في الرقّة بسوريا. قاس السنة الشمسية بـ365 يومًا و5 ساعات و46 دقيقة و24 ثانية. وبعد قرون استشهد كوبرنيكوس بعمله.'},
 {en:'Al-Battani also measured the tilt of the Earth’s axis (about 23.6°) and improved tables for the motions of the Sun and Moon.',uz:'Al-Battoniy Yer oʻqining ogʻishini (taxm. 23,6°) ham oʻlchagan va Quyosh hamda Oy harakati jadvallarini aniqlashtirgan.',ru:'Аль-Баттани также измерил наклон земной оси (около 23,6°) и уточнил таблицы движения Солнца и Луны.',ar:'قاس البتّاني أيضًا ميل محور الأرض (نحو 23.6°) وحسّن جداول حركة الشمس والقمر.'},
 {en:'Al-Biruni (973–1048), born in Khwarazm (today’s Uzbekistan), climbed a mountain near Nandana and measured the dip of the horizon. From it he worked out the Earth’s radius: about 6,340 km.',uz:'Xorazmda tugʻilgan Abu Rayhon Beruniy (973–1048) Nandana yaqinidagi togʻga chiqib, ufqning pasayish burchagini oʻlchagan va Yer radiusini hisoblagan: taxminan 6 340 km.',ru:'Аль-Бируни (973–1048), уроженец Хорезма (нынешний Узбекистан), поднялся на гору у Нанданы и измерил наклон горизонта. Отсюда он вычислил радиус Земли — около 6340 км.',ar:'صعد البيروني (973–1048)، المولود في خوارزم (أوزبكستان اليوم)، جبلًا قرب ناندنا وقاس انخفاض الأفق، فحسب منه نصف قطر الأرض: نحو 6340 كم.'},
 {en:'Al-Biruni discussed whether the Earth turns on its axis every day, and said the question must be settled by careful calculation, not by guessing.',uz:'Beruniy Yer har kuni oʻz oʻqi atrofida aylanadimi, degan masalani muhokama qilgan va buni taxmin bilan emas, aniq hisob bilan hal qilish kerak, degan.',ru:'Аль-Бируни обсуждал, вращается ли Земля вокруг своей оси каждый день, и писал, что вопрос нужно решать точным расчётом, а не догадками.',ar:'ناقش البيروني هل تدور الأرض حول محورها كل يوم، وقال إن المسألة تُحسم بالحساب الدقيق لا بالظن.'},
 {en:'Ulugh Beg’s observatory in Samarkand (1420s) had a giant curved instrument cut into the hill. His star catalogue listed nearly 1,000 stars.',uz:'Ulugʻbekning Samarqanddagi rasadxonasida (1420-yillar) tepalikka oʻyib qurilgan ulkan yoysimon asbob boʻlgan. Uning yulduzlar katalogida 1 000 ga yaqin yulduz bor.',ru:'В обсерватории Улугбека в Самарканде (1420-е годы) был огромный дуговой инструмент, врезанный в холм. Его каталог содержал почти 1000 звёзд.',ar:'كان في مرصد أُلُغ بيك في سمرقند (عشرينيات القرن الخامس عشر) آلة مقوّسة عملاقة محفورة في التل، وضمّ فهرسه نحو 1000 نجم.'},
 {en:'In 964 the astronomer ʻAbd al-Rahman al-Sufi wrote the Book of Fixed Stars. It has the first known description of the Andromeda galaxy — he called it a “small cloud”.',uz:'964-yilda astronom Abdurahmon as-Sufiy «Sobit yulduzlar kitobi»ni yozgan. Unda Andromeda galaktikasining ilk maʼlum tavsifi bor — u uni «kichik bulut» deb atagan.',ru:'В 964 году астроном Абд ар-Рахман ас-Суфи написал «Книгу неподвижных звёзд». В ней первое известное описание галактики Андромеды — он назвал её «маленьким облаком».',ar:'كتب الفلكي عبد الرحمن الصوفي سنة 964 «كتاب صور الكواكب الثابتة»، وفيه أول وصف معروف لمجرّة المرأة المسلسلة — سمّاها «لطخة سحابية صغيرة».'},
 {en:'Muslim astronomers used the astrolabe to tell the time from the Sun and stars, and to work out prayer times and the direction of the qibla.',uz:'Musulmon astronomlar Quyosh va yulduzlarga qarab vaqtni bilish, namoz vaqtlari va qibla yoʻnalishini aniqlash uchun usturlobdan foydalanganlar.',ru:'Мусульманские астрономы с помощью астролябии определяли время по Солнцу и звёздам, а также время намаза и направление киблы.',ar:'استعمل الفلكيون المسلمون الأسطرلاب لمعرفة الوقت من الشمس والنجوم، ولحساب أوقات الصلاة واتجاه القبلة.'},
 {en:'Isaac Newton published the law of gravity in 1687: the pull grows with mass and becomes four times weaker when the distance doubles. That is the rule this game uses.',uz:'Isaak Nyuton 1687-yilda tortishish qonunini eʼlon qilgan: tortishish massa bilan oshadi, masofa 2 barobar oshsa, 4 barobar kuchsizlanadi. Bu oʻyin aynan shu qoidadan foydalanadi.',ru:'Исаак Ньютон опубликовал закон тяготения в 1687 году: сила растёт с массой и ослабевает в 4 раза, когда расстояние удваивается. Именно по этому правилу работает игра.',ar:'نشر إسحاق نيوتن قانون الجاذبية سنة 1687: يزداد الشدّ مع الكتلة ويضعف أربع مرات عندما تتضاعف المسافة. وهذه هي القاعدة التي تستعملها هذه اللعبة.'},
 {en:'Astronomy measures how the sky really moves. Telling fortunes by the stars (astrology) is not science, and Islam forbids it.',uz:'Astronomiya osmon qanday harakatlanishini oʻlchaydi. Yulduzlarga qarab fol ochish (astrologiya) ilm emas va Islomda man etilgan.',ru:'Астрономия измеряет, как на самом деле движется небо. Гадание по звёздам (астрология) — не наука, и ислам его запрещает.',ar:'علم الفلك يقيس حركة السماء الحقيقية. أمّا التنبؤ بالمستقبل من النجوم (التنجيم) فليس علمًا والإسلام يحرّمه.'},
 {en:'Voyager 2 used gravity assists — just like your probe — to fly past Jupiter, Saturn, Uranus and Neptune.',uz:'«Voyajer-2» xuddi sizning zondingiz kabi gravitatsion manyovrlar bilan Yupiter, Saturn, Uran va Neptun yonidan uchib oʻtgan.',ru:'«Вояджер-2» с помощью гравитационных манёвров — как твой зонд — пролетел мимо Юпитера, Сатурна, Урана и Нептуна.',ar:'استعملت «فوياجر 2» مساعدة الجاذبية — مثل مسبارك — للمرور بالمشتري وزحل وأورانوس ونبتون.'}];
const orbitlab_rng=seed=>{let s=(seed>>>0)||1;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}};
const ORB_DT=1/90,ORB_W=480,ORB_H=360;
// one physics step (semi-implicit Euler, fixed dt) — used by flight, preview, solver and quiz paths alike
function orbitlab_step(L,s,acc){
 let ax=0,ay=0;const t=s.t;
 const pull=(bx,by,r,mu)=>{const dx=bx-s.x,dy=by-s.y,d2=dx*dx+dy*dy,d=Math.sqrt(d2);if(d<r+3)return true;const f=mu/(d2+60);ax+=f*dx/d;ay+=f*dy/d;return false};
 for(const b of L.bodies)if(pull(b.x,b.y,b.r,b.mu))return 'crash';
 for(const m of L.moons){const q=orbitlab_moon(L,m,t);if(pull(q.x,q.y,m.r,m.mu))return 'crash'}
 for(const k of L.rocks){const dx=k.x-s.x,dy=k.y-s.y;if(dx*dx+dy*dy<(k.r+3)*(k.r+3))return 'crash'}
 if(acc){acc.x=ax;acc.y=ay}
 s.vx+=ax*ORB_DT;s.vy+=ay*ORB_DT;s.x+=s.vx*ORB_DT;s.y+=s.vy*ORB_DT;s.t+=ORB_DT;
 if(L.orbit){const c=L.bodies[0],a=Math.atan2(s.y-c.y,s.x-c.x);if(s.la!=null){let d=a-s.la;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;s.sw+=d}s.la=a;if(Math.abs(s.sw)>=L.orbit*2*Math.PI)return 'win'}
 else if(L.tx!=null){const dx=L.tx-s.x,dy=L.ty-s.y;if(dx*dx+dy*dy<(L.tr+4)*(L.tr+4))return 'win'}
 if(s.x<-50||s.x>ORB_W+50||s.y<-50||s.y>ORB_H+50)return 'out';
 if(s.t>L.T)return 'out';
 return null}
const orbitlab_moon=(L,m,t)=>{const p=L.bodies[m.p],a=m.ph+m.w*t;return{x:p.x+Math.cos(a)*m.R,y:p.y+Math.sin(a)*m.R}};
const orbitlab_state=(L,ang,v)=>({x:L.sx,y:L.sy,vx:Math.cos(ang)*v,vy:Math.sin(ang)*v,t:0,sw:0,la:null});
function orbitlab_sim(L,ang,v,path,maxT){const s=orbitlab_state(L,ang,v),n=Math.round((maxT||L.T)*90);for(let i=0;i<n;i++){const r=orbitlab_step(L,s);if(path&&i%2===0)path.push([s.x,s.y]);if(r)return r}return maxT?null:'out'}
// level generator: seeded, then checked by a solver so every layout can be solved
function orbitlab_make(lv,seed){
 const t=Math.min(5,Math.floor((lv-1)*6/30)),orbit=lv%5===0;let best=null;
 for(let k=0;k<40;k++){const R=orbitlab_rng(seed+k*977),rr=(a,b)=>a+R()*(b-a);
  const L={bodies:[],moons:[],rocks:[],t,orbit:0,T:orbit?26:11};const far=(x,y,d)=>L.bodies.every(b=>Math.hypot(b.x-x,b.y-y)>b.r+d)&&L.rocks.every(q=>Math.hypot(q.x-x,q.y-y)>q.r+d);
  const planet=(x,y,r)=>{const hue=[18,200,140,35,265,0][Math.floor(R()*6)];L.bodies.push({x,y,r,mu:900*r*r*rr(.85,1.2),hue,band:R()})};
  if(orbit){const r=rr(24,32);planet(240,180,r);L.sx=240;L.sy=180-r-rr(42,70);L.orbit=lv<15?1:2;
   if(t>=2){const p=L.bodies[0];L.moons.push({p:0,R:rr(150,168),w:(R()<.5?-1:1)*rr(.25,.4),ph:rr(0,6.28),r:8,mu:900*64*.8})}
   if(t>=4){planet(R()<.5?60:420,R()<.5?60:300,rr(14,18))}}
  else{L.sx=34;L.sy=rr(60,300);L.tx=rr(420,446);L.ty=rr(50,310);L.tr=[22,19,17,16,14,13][t];
   const np=[1,2,1,2,2,3][t];
   for(let i=0;i<np;i++){let x,y,r,ok=false;for(let j=0;j<60&&!ok;j++){r=rr(18,t>=3?36:32);
     if(i===0&&t>=1){const f=rr(.4,.6);x=L.sx+(L.tx-L.sx)*f+rr(-20,20);y=L.sy+(L.ty-L.sy)*f+rr(-25,25)}else{x=rr(140,360);y=rr(50,310)}
     ok=far(x,y,r+34)&&Math.hypot(x-L.sx,y-L.sy)>r+60&&Math.hypot(x-L.tx,y-L.ty)>r+L.tr+30&&y>r+8&&y<ORB_H-r-8}
    if(ok)planet(x,y,r)}
   const nm=[0,0,0,1,1,2][t];for(let i=0;i<nm&&L.bodies.length;i++){const pi=i%L.bodies.length,p=L.bodies[pi];L.moons.push({p:pi,R:p.r+rr(24,40),w:(R()<.5?-1:1)*rr(.5,1),ph:rr(0,6.28),r:7,mu:900*49*.8})}
   const nr=[0,0,5,3,5,7][t];for(let i=0;i<nr;i++){for(let j=0;j<40;j++){const x=rr(110,400),y=rr(30,330),r=rr(6,11);if(far(x,y,r+16)&&Math.hypot(x-L.sx,y-L.sy)>70&&Math.hypot(x-L.tx,y-L.ty)>L.tr+30&&L.moons.every(m=>{const p=L.bodies[m.p];return Math.abs(Math.hypot(x-p.x,y-p.y)-m.R)>r+14})){L.rocks.push({x,y,r,pts:[...Array(7)].map((_,q)=>.75+R()*.35)});break}}}}
  // solve on a grid of launches
  let wins=[],n=0;const A0=orbit?0:-1.75,A1=orbit?2*Math.PI:1.75,as=orbit?72:70,vs=orbit?[70,85,100,115,130,145,160,175,190,210]:[90,120,150,180,210,240,270];
  for(let i=0;i<as;i++)for(const v of vs){const a=A0+(A1-A0)*i/as;n++;if(orbitlab_sim(L,a,v)==='win')wins.push([a,v])}
  const ratio=wins.length/n,need=orbit?8:[20,14,10,8,6,6][t];L.sol=wins;
  if(wins.length>=need&&(t<2||ratio<.2||k>30)){
   // reject layouts where a straight shot at the gate is obviously enough (from tier 1)
   if(!orbit&&t>=1&&k<30){const a=Math.atan2(L.ty-L.sy,L.tx-L.sx);if(vs.some(v=>orbitlab_sim({...L,bodies:[],moons:[]},a,v)==='win'&&orbitlab_sim(L,a,v)==='win'))continue}
   return L}
  if(wins.length&&(!best||wins.length>best.sol.length))best=L}
 return best||orbitlab_make(1,seed+1)}
// quiz scene: one planet (two from tier 3), true path + two wrong paths
function orbitlab_scene(t,R){
 const rr=(a,b)=>a+R()*(b-a);
 for(let k=0;k<60;k++){const L={bodies:[],moons:[],rocks:[],T:3.2,orbit:0};const r=rr(22,32);L.bodies.push({x:rr(200,290),y:rr(130,230),r,mu:900*r*r,hue:[18,200,140,35,265][Math.floor(R()*5)],band:R()});
  if(t>=3){const r2=rr(14,20);L.bodies.push({x:rr(330,420),y:R()<.5?rr(50,110):rr(250,310),r:r2,mu:900*r2*r2,hue:200,band:R()})}
  L.sx=36;L.sy=rr(60,300);const b=L.bodies[0],side=R()<.5?-1:1,aimX=b.x,aimY=b.y+side*(b.r+rr(25,70)),a=Math.atan2(aimY-L.sy,aimX-L.sx),v=rr(150,210);
  const P=(LL)=>{const pa=[];orbitlab_sim(LL,a,v,pa,3.2);return pa};
  const tru=P(L),str=P({...L,bodies:[]}),wrong=t>=2?P({...L,bodies:L.bodies.map(q=>({...q,mu:q.mu*3.2}))}):P({...L,bodies:L.bodies.map(q=>({...q,mu:-q.mu}))});
  if(tru.length<40||str.length<40||wrong.length<30)continue;
  const dev=(p,q)=>{let m=0;for(let i=0;i<Math.min(p.length,q.length);i++)m=Math.max(m,Math.hypot(p[i][0]-q[i][0],p[i][1]-q[i][1]));return m};
  if(dev(tru,str)<45||dev(tru,wrong)<45||dev(str,wrong)<45)continue;
  return{L,paths:[tru,str,wrong]}}
 return null}

AG('orbitlab',{title:'Orbit Lab',desc:'Slingshot a probe around planets with real gravity. Orbit challenges, moons, asteroid fields and a trajectory quiz.',
 t4:{en:'Orbit Lab',uz:'Orbita laboratoriyasi',ru:'Орбитальная лаборатория',ar:'مختبر المدارات'},
 d4:{en:'Slingshot a probe around planets with real gravity. Orbit challenges, moons, asteroid fields and a trajectory quiz.',uz:'Haqiqiy tortishish kuchi bilan zondni sayyoralar atrofidan uchiring. Orbita sinovlari, oylar, asteroidlar va traektoriya testi.',ru:'Запускай зонд вокруг планет с настоящей гравитацией. Орбиты, луны, астероиды и тест на траектории.',ar:'أطلق مسبارًا حول الكواكب بجاذبية حقيقية. تحدّيات مدارية وأقمار وكويكبات واختبار مسارات.'},
 ages:[10,18],run(ctx){
 const p=ctx.p,lang=curLang(),pre=isPreReader(p);
 const MODES=[{id:'mission',t:ORB_T.mode.mission,d:ORB_T.md.mission},{id:'predict',t:ORB_T.mode.predict,d:ORB_T.md.predict}];
 let mode=MODES.find(m=>m.id===p.orbMode)?p.orbMode:'mission';
 const A=skArena(ctx,{W:ORB_W,H:ORB_H,mw:720,modes:MODES,mode,key:'orbitlab:'+mode,onMode:id=>{p.orbMode=id;save();ACT.orbitlab.run(ctx)}}),g=A.g;
 const pz=()=>{if(!A.cv.isConnected){removeEventListener('llc-pause',pz);removeEventListener('blur',pz);return}if(A.live())A.pause(true)};addEventListener('llc-pause',pz);addEventListener('blur',pz);
 const stars=(()=>{const R=orbitlab_rng(7);return[...Array(90)].map(()=>[R()*ORB_W,R()*ORB_H,R()*1.4+.3,R()])})();
 let vec=p.orbVec!==false,L=null,st=null,aim=null,trail=[],parts=[],tries=0,miss=0,flash=null,acc={x:0,y:0},keyA={a:0,v:160},attempt=0,showSol=false;
 const day=Math.floor(Date.now()/864e5);
 const ui=()=>{A.extra(`<div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><button class="btn sm" id="ovec" aria-pressed="${vec}">${esc(L4(vec?ORB_T.vecOn:ORB_T.vecOff))}</button>${vec?`<span class="small muted">${esc(L4(ORB_T.key))}</span>`:''}</div><div id="ofact"></div>`);
  $('#ovec',ctx.el).onclick=()=>{vec=!vec;p.orbVec=vec;save();const f=$('#ofact',ctx.el).innerHTML;ui();$('#ofact',ctx.el).innerHTML=f}};
 const factCard=()=>{const i=(p.orbF||0)%ORB_FACTS.length;p.orbF=i+1;save();const tx=L4(ORB_FACTS[i]);
  const f=$('#ofact',ctx.el);if(f)f.innerHTML=`<div class="card" style="margin:10px 0 0;padding:12px"${skAr()}><b>${esc(L4(ORB_T.fact))}</b> ${sayBtn(tx,lang,L4(SKT.listen))}<p style="margin:6px 0 0">${esc(tx)}</p></div>`};
 // ---------- drawing ----------
 const planetDraw=(b)=>{const gr=g.createRadialGradient(b.x-b.r*.4,b.y-b.r*.4,b.r*.1,b.x,b.y,b.r);gr.addColorStop(0,`hsl(${b.hue} 70% 72%)`);gr.addColorStop(1,`hsl(${b.hue} 55% 34%)`);
  g.fillStyle=gr;g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fill();g.save();g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.clip();g.strokeStyle=`hsl(${b.hue} 50% 85% / .25)`;g.lineWidth=b.r*.18;
  for(let i=-1;i<=1;i++){g.beginPath();g.ellipse(b.x,b.y+i*b.r*.42+(b.band-.5)*b.r*.3,b.r*1.2,b.r*.16,0,0,7);g.stroke()}g.restore();
  g.strokeStyle='rgba(255,255,255,.07)';g.lineWidth=1;g.beginPath();g.arc(b.x,b.y,b.r*2.4,0,7);g.stroke()};
 const arrow=(x,y,dx,dy,col)=>{const l=Math.hypot(dx,dy);if(l<3)return;g.strokeStyle=col;g.fillStyle=col;g.lineWidth=2.5;g.beginPath();g.moveTo(x,y);g.lineTo(x+dx,y+dy);g.stroke();const a=Math.atan2(dy,dx);g.beginPath();g.moveTo(x+dx,y+dy);g.lineTo(x+dx-9*Math.cos(a-.45),y+dy-9*Math.sin(a-.45));g.lineTo(x+dx-9*Math.cos(a+.45),y+dy-9*Math.sin(a+.45));g.fill()};
 const sky=(dt)=>{g.fillStyle='#0c1230';g.fillRect(0,0,ORB_W,ORB_H);for(const s of stars){s[3]+=dt*.3;g.globalAlpha=.35+.35*Math.abs(Math.sin(s[3]*3));g.fillStyle='#fff';g.fillRect(s[0],s[1],s[2],s[2])}g.globalAlpha=1};
 const scene=(t)=>{if(!L)return;
  for(const m of L.moons){const pl=L.bodies[m.p];g.strokeStyle='rgba(255,255,255,.12)';g.setLineDash([3,5]);g.lineWidth=1;g.beginPath();g.arc(pl.x,pl.y,m.R,0,7);g.stroke();g.setLineDash([])}
  L.bodies.forEach(planetDraw);
  for(const m of L.moons){const q=orbitlab_moon(L,m,t);const gr=g.createRadialGradient(q.x-2,q.y-2,1,q.x,q.y,m.r);gr.addColorStop(0,'#eceff4');gr.addColorStop(1,'#7d8597');g.fillStyle=gr;g.beginPath();g.arc(q.x,q.y,m.r,0,7);g.fill()}
  for(const k of L.rocks){g.fillStyle='#8a7a6a';g.beginPath();k.pts.forEach((f,i)=>{const a=i/k.pts.length*6.283;g[i?'lineTo':'moveTo'](k.x+Math.cos(a)*k.r*f,k.y+Math.sin(a)*k.r*f)});g.fill();g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.arc(k.x+k.r*.25,k.y-k.r*.1,k.r*.25,0,7);g.fill()}
  if(L.tx!=null){const pu=1+.08*Math.sin(performance.now()/250);g.strokeStyle='#f6c945';g.lineWidth=4;g.beginPath();g.arc(L.tx,L.ty,L.tr*pu,0,7);g.stroke();g.strokeStyle='rgba(246,201,69,.3)';g.lineWidth=10;g.beginPath();g.arc(L.tx,L.ty,L.tr*pu+4,0,7);g.stroke()}
  if(L.orbit&&st){g.fillStyle='#f6c945';g.font='bold 14px system-ui';g.textAlign='center';g.fillText(`${Math.min(L.orbit,Math.floor(Math.abs(st.sw)/6.283))}/${L.orbit}`,L.bodies[0].x,L.bodies[0].y+5)}
  // launch pad
  g.fillStyle='#5b6b8c';g.beginPath();g.arc(L.sx,L.sy,9,0,7);g.fill()};
 const probe=(x,y,vx,vy)=>{const a=Math.atan2(vy||0,vx||1);g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#e9edf5';g.beginPath();g.moveTo(8,0);g.lineTo(-5,-5);g.lineTo(-3,0);g.lineTo(-5,5);g.closePath();g.fill();g.fillStyle='#6fb4ff';g.fillRect(-2,-9,3,18);g.restore()};
 // ---------- mission ----------
 const aimVec=()=>{if(aim){const dx=aim.s.x-aim.c.x,dy=aim.s.y-aim.c.y,l=Math.min(115,Math.hypot(dx,dy));return{a:Math.atan2(dy,dx),v:40+l*2.1,l}}return{a:keyA.a,v:keyA.v,l:(keyA.v-40)/2.1}};
 const guideT=()=>[2.2,1.4,1,.75,.5,.32][L.t]*(L.orbit?1.6:1);
 function newLevel(retry){A.clear();if(!retry)attempt++;L=orbitlab_make(ctx.lvl,ctx.lvl*1009+day*31+attempt*7+(p.id||'').length);tries=[5,5,4,4,3,3][L.t];miss=0;st=null;trail=[];showSol=false;aim=null;keyA={a:L.orbit?0:Math.atan2((L.ty||180)-L.sy,(L.tx||240)-L.sx),v:160};
  A.setScore(tries,L4(ORB_T.probes));const sy=L4(ORB_T.sys[tier(ctx,4)]);A.goal(L.orbit?`${sy} · ${L4(ORB_T.orbits)} ${L.orbit}`:sy);
  A.task(`<p class="small" style="margin:0 0 6px">${esc(L.orbit?L4(ORB_T.hintOrb(L.orbit)):L4(ORB_T.hintGo))}</p>`)}
 function launch(a,v){if(!L||st||tries<=0)return;st=orbitlab_state(L,a,v);trail=[];tries--;A.setScore(tries,L4(ORB_T.probes));sfx('whoosh');}
 function endShot(r){const x=st.x,y=st.y;if(r==='win'){sfx('win');burst(parts,x,y,'#f6c945',26,200);st=null;
   A.after(700,()=>{factCard();A.best(ctx.lvl);A.finish({ok:true,msg:L4(L.orbit?ORB_T.orbited:ORB_T.reached),skill:'physics',next:()=>newLevel(false)})});return}
  sfx('bad');if(r==='crash')burst(parts,x,y,'#ff9a5c',18,140);flash={t:1.6,msg:L4(r==='crash'?ORB_T.crash:ORB_T.lost)};st=null;miss++;if(miss>=2&&L.sol.length)showSol=true;
  if(tries<=0)A.after(900,()=>A.finish({ok:false,msg:L4(ORB_T.out),skill:'physics',next:()=>newLevel(true)}))}
 let accT=0;
 function updMission(dt){if(!st)return;accT+=dt;let n=0;while(accT>=ORB_DT&&n<12){accT-=ORB_DT;n++;const r=orbitlab_step(L,st,acc);if(n%2===0)trail.push([st.x,st.y]);if(trail.length>600)trail.shift();if(r){endShot(r);accT=0;return}}}
 function drawMission(dt){const t=st?st.t:0;scene(t);
  g.strokeStyle='rgba(140,200,255,.55)';g.lineWidth=2;g.beginPath();trail.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.stroke();
  if(!st&&L&&tries>0){const av=aimVec();
   if(showSol){const s=L.sol[Math.floor(L.sol.length/2)];g.globalAlpha=.35;arrow(L.sx,L.sy,Math.cos(s[0])*46,Math.sin(s[0])*46,'#9fe39f');g.globalAlpha=1}
   if(aim||A.live()){const pa=[];orbitlab_sim(L,av.a,av.v,pa,guideT());g.fillStyle='rgba(255,255,255,.75)';pa.forEach((q,i)=>{if(i%3===0){g.beginPath();g.arc(q[0],q[1],1.8,0,7);g.fill()}});
    if(vec)arrow(L.sx,L.sy,Math.cos(av.a)*av.v*.22,Math.sin(av.a)*av.v*.22,'#6fb4ff');
    if(aim){g.strokeStyle='rgba(255,255,255,.3)';g.setLineDash([4,4]);g.beginPath();g.moveTo(aim.s.x,aim.s.y);g.lineTo(aim.c.x,aim.c.y);g.stroke();g.setLineDash([])}
    const deg=Math.round(-av.a*180/Math.PI);g.fillStyle='rgba(255,255,255,.85)';g.font='12px system-ui';g.textAlign='left';g.fillText(`${L4(ORB_T.angle)} ${deg}° · ${L4(ORB_T.speed)} ${Math.round(av.v)}`,10,ORB_H-10)}
   probe(L.sx,L.sy,Math.cos(av.a),Math.sin(av.a))}
  if(st){probe(st.x,st.y,st.vx,st.vy);if(vec){arrow(st.x,st.y,st.vx*.22,st.vy*.22,'#6fb4ff');const al=Math.hypot(acc.x,acc.y),k=Math.min(60,al*.12)/(al||1);arrow(st.x,st.y,acc.x*k,acc.y*k,'#ff9a3c')}}
  drawParts(g,parts,dt,0);
  if(flash){flash.t-=dt;g.globalAlpha=Math.min(1,flash.t);g.fillStyle='#fff';g.font='bold 18px system-ui';g.textAlign='center';g.fillText(flash.msg,ORB_W/2,30);g.globalAlpha=1;if(flash.t<=0)flash=null}}
 // ---------- predict (trajectory quiz) ----------
 let Q=null;const COL=['#6fb4ff','#f6c945','#ff7ab0'],LAB=['A','B','C'];
 function newQuiz(){A.clear();Q={i:0,right:0,R:orbitlab_rng(Date.now()&0xffffff),anim:-1};A.setScore(0,L4(ORB_T.right));A.goal(L4(ORB_T.need));nextQ()}
 function nextQ(){const t=tier(ctx,5),R=Q.R,kinds=['path',t>=1?'inv':'mass','concept','path',t>=2?'inv':'mass'];const kind=kinds[Q.i];Q.scene=null;Q.anim=-1;L=null;
  let q,opts,r,ex;
  if(kind==='path'){const sc=orbitlab_scene(t,R);if(!sc){Q.i++;return Q.i<5?nextQ():doneQ()}const ord=shuffle([0,1,2]);Q.scene={L:sc.L,paths:ord.map(k=>sc.paths[k])};Q.lbl=ord.indexOf(0);L=sc.L;
   q=L4(ORB_T.qPath);opts=LAB.slice();r=Q.lbl;ex=L4(ORB_T.exPath)}
  else if(kind==='inv'){const ks=t>=2?['2d','3d','d/2']:['2d','d/2'],k=ks[Math.floor(R()*ks.length)],base=1+Math.floor(R()*8),F=k==='3d'?9*base:k==='2d'?4*base:base*(2+Math.floor(R()*3)),ans=k==='3d'?F/9:k==='2d'?F/4:F*4;
   const set=[ans,k==='d/2'?F*2:F/2,k==='d/2'?F/2:F*2,k==='3d'?F/3:k==='2d'?F/8:F*8].map(x=>+x.toFixed(2));const u=[...new Set(set)].slice(0,4);const sh=shuffle(u);
   q=L4(ORB_T.qInv(F,k));opts=sh.map(String);r=sh.indexOf(ans);ex=L4(ORB_T.exInv)}
  else if(kind==='mass'){const n=2+Math.floor(R()*3);const o=shuffle([L4(ORB_T.times(n)),L4(ORB_T.same),L4(ORB_T.part(n))]);q=L4(ORB_T.qMass(n));opts=o;r=o.indexOf(L4(ORB_T.times(n)));ex=L4(ORB_T.exMass)}
  else{const used=p.orbQ||0;const it=ORB_Q[used%ORB_Q.length];p.orbQ=used+1;save();const ord=shuffle([0,1,2]);q=L4(it.q);opts=ord.map(k=>L4(it.o[k]));r=ord.indexOf(it.r);ex=L4(it.ex)}
  Q.r=r;skSay(ctx,q);
  skAsk(A,{q:`${L4(ORB_T.tick)} ${Q.i+1}/5 · ${q}`,opts,r,ex,onDone:(ok,fin)=>{if(!fin){if(ok){Q.right++;A.setScore(Q.right,L4(ORB_T.right))}if(Q.scene)Q.anim=0;return}Q.i++;if(Q.i<5)nextQ();else doneQ()}})}
 function doneQ(){A.task('');L=null;Q.scene=null;const ok=Q.right>=4;A.best(Q.right);if(ok)factCard();A.finish({ok,msg:`${Q.right}/5 ${L4(ORB_T.score)}`,skill:'physics',next:newQuiz})}
 function drawQuiz(dt){if(!Q||!Q.scene){g.fillStyle='rgba(255,255,255,.5)';g.font='bold 22px system-ui';g.textAlign='center';g.fillText(Q?`${Q.right} / 5`:'',ORB_W/2,ORB_H/2);return}
  const S=Q.scene;scene(0);S.paths.forEach((pa,i)=>{g.strokeStyle=COL[i];g.lineWidth=2.5;g.setLineDash([7,6]);g.beginPath();pa.forEach((q,j)=>g[j?'lineTo':'moveTo'](q[0],q[1]));g.stroke();g.setLineDash([]);
   const e=pa[Math.min(pa.length-1,Math.floor(pa.length*.92))];const ex=Math.max(14,Math.min(ORB_W-14,e[0])),ey=Math.max(16,Math.min(ORB_H-10,e[1]));g.fillStyle=COL[i];g.beginPath();g.arc(ex,ey,12,0,7);g.fill();g.fillStyle='#0c1230';g.font='bold 14px system-ui';g.textAlign='center';g.fillText(LAB[i],ex,ey+5)});
  let px=S.L.sx,py=S.L.sy,pv=[1,0];const tp=S.paths[Q.lbl];
  if(Q.anim>=0){Q.anim=Math.min(1,Q.anim+dt/1.8);const j=Math.min(tp.length-1,Math.floor(Q.anim*(tp.length-1))),q=tp[j],q0=tp[Math.max(0,j-1)];px=q[0];py=q[1];pv=[q[0]-q0[0],q[1]-q0[1]];
   g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();tp.slice(0,j+1).forEach((q,k)=>g[k?'lineTo':'moveTo'](q[0],q[1]));g.stroke()}
  else{const q=tp[1]||tp[0];pv=[q[0]-px,q[1]-py];if(vec)arrow(px,py,pv[0]*6,pv[1]*6,'#6fb4ff')}
  probe(px,py,pv[0],pv[1])}
 // ---------- input ----------
 A.cv.onpointerdown=e=>{if(!A.live()||mode!=='mission'||st||!L||tries<=0)return;try{A.cv.setPointerCapture(e.pointerId)}catch(_){}const q=A.pos(e);aim={s:q,c:q}};
 A.cv.onpointermove=e=>{if(aim)aim.c=A.pos(e)};
 const rel=()=>{if(!aim)return;const av=aimVec();aim=null;if(av.l>=14){keyA={a:av.a,v:av.v};launch(av.a,av.v)}};A.cv.onpointerup=rel;A.cv.onpointercancel=()=>{aim=null};
 A.key(e=>{if(mode!=='mission'||!A.live()||st||!L)return;const k=e.key;if(k==='ArrowUp')keyA.a-=.035;else if(k==='ArrowDown')keyA.a+=.035;else if(k==='ArrowRight')keyA.v=Math.min(281,keyA.v+5);else if(k==='ArrowLeft')keyA.v=Math.max(60,keyA.v-5);else if(k===' '||k==='Enter')launch(keyA.a,keyA.v);else return;e.preventDefault()});
 A.cv._t={L:()=>L,launch,st:()=>st,Q:()=>Q};// test hook (read-only use by the Playwright check)
 ui();
 if(mode==='mission'){newLevel(false);A.open(ORB_T.ready,()=>{})}else{A.open(ORB_T.hintQ,newQuiz)}
 A.loop(dt=>{sky(dt);if(mode==='mission'){if(A.live())updMission(dt);drawMission(dt)}else drawQuiz(dt)});
}});
