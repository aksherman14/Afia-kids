// Sentence Builder (wave 2, lang-a) — put word tiles in order under a picture. EN · UZ · RU · AR (Arabic RTL).
// Steps (tier of 5 across 30 levels): 0 short sentences · 1 longer · 2 long with joining words · 3 + one extra word that does not belong · 4 grammar twin (pick the right ending).
// Pictures are ART stickers only (closed-eye animals, faceless people). No sacred words as tiles. Native-speaker check welcome for UZ/RU/AR.
// Row: [sticker, en, uz, ru, ar, step]
const SENTENCEBUILDER_S=[
 ['🐱','The cat drinks milk.','Mushuk sut ichyapti.','Кошка пьёт молоко.','القطة تشرب الحليب.',0],
 ['👩','Mother reads a book.','Onam kitob oʻqiyapti.','Мама читает книгу.','أمي تقرأ كتابا.',0],
 ['🐄','The cow eats grass.','Sigir oʻt yeyapti.','Корова ест траву.','البقرة تأكل العشب.',0],
 ['🐶','The dog runs fast.','It tez yuguryapti.','Собака быстро бежит.','الكلب يجري بسرعة.',0],
 ['👨','Father drinks tea.','Otam choy ichyapti.','Папа пьёт чай.','أبي يشرب الشاي.',0],
 ['🐦','The bird flies high.','Qush baland uchyapti.','Птица летит высоко.','الطائر يطير عاليا.',0],
 ['🐟','The fish swims slowly.','Baliq sekin suzyapti.','Рыба медленно плывёт.','السمكة تسبح ببطء.',0],
 ['👶','The baby sleeps quietly.','Chaqaloq tinch uxlayapti.','Малыш тихо спит.','الرضيع ينام بهدوء.',0],
 ['🐝','Bees make honey.','Asalarilar asal tayyorlaydi.','Пчёлы делают мёд.','النحل يصنع العسل.',0],
 ['🍎','I eat an apple.','Men olma yeyapman.','Я ем яблоко.','أنا آكل تفاحة.',0],
 ['⚽','We play football.','Biz futbol oʻynaymiz.','Мы играем в футбол.','نحن نلعب الكرة.',0],
 ['🎈','This balloon is red.','Bu shar qizil.','Этот шар красный.','هذا البالون أحمر.',0],
 ['🌳','This tree is tall.','Bu daraxt baland.','Это дерево высокое.','هذه الشجرة طويلة.',0],
 ['🏠','This house is big.','Bu uy katta.','Этот дом большой.','هذا البيت كبير.',0],
 ['🐫','The camel carries water.','Tuya suv tashiyapti.','Верблюд везёт воду.','الجمل يحمل الماء.',0],
 ['🐔','The hen lays eggs.','Tovuq tuxum qoʻyadi.','Курица несёт яйца.','الدجاجة تضع البيض.',0],
 ['👵','Grandma bakes bread.','Buvim non yopyapti.','Бабушка печёт хлеб.','جدتي تخبز الخبز.',0],
 ['✉️','I write a letter.','Men xat yozyapman.','Я пишу письмо.','أنا أكتب رسالة.',0],
 ['🎁','I open the gift.','Men sovgʻani ochyapman.','Я открываю подарок.','أنا أفتح الهدية.',0],
 ['🐑','This sheep is white.','Bu qoʻy oq.','Эта овца белая.','هذا الخروف أبيض.',0],
 ['🍌','Monkeys like bananas.','Maymunlar bananni yaxshi koʻradi.','Обезьяны любят бананы.','القرود تحب الموز.',0],
 ['🐘','This elephant is big.','Bu fil katta.','Этот слон большой.','هذا الفيل كبير.',0],
 ['🚆','This train is fast.','Bu poyezd tez.','Этот поезд быстрый.','هذا القطار سريع.',0],
 ['🧀','I like cheese.','Men pishloqni yaxshi koʻraman.','Я люблю сыр.','أنا أحب الجبن.',0],
 ['🐇','The rabbit eats carrots.','Quyon sabzi yeyapti.','Кролик ест морковь.','الأرنب يأكل الجزر.',0],
 ['💧','We drink water.','Biz suv ichamiz.','Мы пьём воду.','نحن نشرب الماء.',0],
 ['📚','Children read books.','Bolalar kitob oʻqiydi.','Дети читают книги.','الأطفال يقرؤون الكتب.',0],
 ['🍉','This watermelon is sweet.','Bu tarvuz shirin.','Этот арбуз сладкий.','هذا البطيخ حلو.',0],
 ['🦁','The lion is strong.','Sher kuchli.','Лев сильный.','الأسد قوي.',0],
 ['🌸','This flower is pink.','Bu gul pushti.','Этот цветок розовый.','هذه الزهرة وردية.',0],
 // step 1
 ['🌳','Birds sit in the tree.','Qushlar daraxt ustida oʻtiribdi.','Птицы сидят на дереве.','الطيور تجلس على الشجرة.',1],
 ['📖','I read a book every day.','Men har kuni kitob oʻqiyman.','Я читаю книгу каждый день.','أنا أقرأ كتابا كل يوم.',1],
 ['🐱','The cat sleeps on the bed.','Mushuk karavot ustida uxlayapti.','Кошка спит на кровати.','القطة تنام على السرير.',1],
 ['🍞','Grandma bakes bread in the morning.','Buvim ertalab non yopadi.','Бабушка печёт хлеб утром.','جدتي تخبز الخبز في الصباح.',1],
 ['☂️','I open my umbrella.','Men soyabonimni ochaman.','Я открываю свой зонт.','أنا أفتح مظلتي.',1],
 ['🐫','The camel walks in the desert.','Tuya choʻl boʻylab yuradi.','Верблюд идёт по пустыне.','الجمل يمشي في الصحراء.',1],
 ['🍎','My sister eats a red apple.','Singlim qizil olma yeyapti.','Сестра ест красное яблоко.','أختي تأكل تفاحة حمراء.',1],
 ['👴','Grandpa drinks tea with honey.','Bobom asal bilan choy ichadi.','Дедушка пьёт чай с мёдом.','جدي يشرب الشاي بالعسل.',1],
 ['🚆','The train goes to the big city.','Poyezd katta shaharga ketyapti.','Поезд едет в большой город.','القطار يذهب إلى المدينة الكبيرة.',1],
 ['✈️','The plane flies above the clouds.','Samolyot bulutlar ustida uchyapti.','Самолёт летит над облаками.','الطائرة تطير فوق السحاب.',1],
 ['🎂','We share the cake with friends.','Biz tortni doʻstlar bilan baham koʻramiz.','Мы делимся тортом с друзьями.','نحن نتقاسم الكعكة مع الأصدقاء.',1],
 ['🐝','The bee sits on a flower.','Ari gul ustida oʻtiribdi.','Пчела сидит на цветке.','النحلة تقف على الزهرة.',1],
 ['🦆','Ducks swim in the lake.','Oʻrdaklar koʻlda suzib yuribdi.','Утки плавают в озере.','البط يسبح في البحيرة.',1],
 ['🧃','My brother drinks apple juice.','Ukam olma sharbatini ichyapti.','Брат пьёт яблочный сок.','أخي يشرب عصير التفاح.',1],
 ['🏮','The lantern gives warm light.','Fonar iliq yorugʻlik beradi.','Фонарь даёт тёплый свет.','الفانوس يعطي ضوءا دافئا.',1],
 ['🐴','The horse runs in the field.','Ot dalada chopib yuribdi.','Лошадь бежит по полю.','الحصان يجري في الحقل.',1],
 ['⭐','Stars shine at night.','Yulduzlar kechasi porlaydi.','Звёзды светят ночью.','النجوم تلمع في الليل.',1],
 ['🎁','Mother gives me a nice gift.','Onam menga chiroyli sovgʻa beradi.','Мама дарит мне красивый подарок.','أمي تعطيني هدية جميلة.',1],
 ['🐻','The bear sleeps in winter.','Ayiq qishda uxlaydi.','Медведь спит зимой.','الدب ينام في الشتاء.',1],
 ['🍯','Honey is sweet and healthy.','Asal shirin va foydali.','Мёд сладкий и полезный.','العسل حلو ومفيد.',1],
 ['🥛','I drink milk every morning.','Men har kuni ertalab sut ichaman.','Я пью молоко каждое утро.','أنا أشرب الحليب كل صباح.',1],
 ['🧱','We build a house from bricks.','Biz gʻishtdan uy quramiz.','Мы строим дом из кирпича.','نحن نبني بيتا من الطوب.',1],
 ['🦊','The fox lives in the forest.','Tulki oʻrmonda yashaydi.','Лиса живёт в лесу.','الثعلب يعيش في الغابة.',1],
 ['🌲','The fir tree is green all year.','Archa yil boʻyi yashil turadi.','Ель зелёная круглый год.','شجرة الصنوبر خضراء طوال السنة.',1],
 ['🏢','My father works in a tall building.','Otam baland binoda ishlaydi.','Папа работает в высоком здании.','أبي يعمل في مبنى عال.',1],
 ['🍇','We wash the grapes with water.','Biz uzumni suv bilan yuvamiz.','Мы моем виноград водой.','نحن نغسل العنب بالماء.',1],
 ['🦒','The giraffe has a long neck.','Jirafaning boʻyni uzun.','У жирафа длинная шея.','للزرافة رقبة طويلة.',1],
 ['🍵','Grandma pours tea for the guests.','Buvim mehmonlarga choy quyadi.','Бабушка наливает чай гостям.','جدتي تصب الشاي للضيوف.',1],
 // step 2
 ['☂️','I take an umbrella because it is raining.','Yomgʻir yogʻayotgani uchun men soyabon olaman.','Я беру зонт, потому что идёт дождь.','آخذ المظلة لأن المطر ينزل.',2],
 ['👵','After school I help my grandmother.','Maktabdan keyin men buvimga yordam beraman.','После школы я помогаю бабушке.','بعد المدرسة أساعد جدتي.',2],
 ['🌳','We planted a small tree in the garden.','Biz bogʻda kichik daraxt ekdik.','Мы посадили маленькое дерево в саду.','زرعنا شجرة صغيرة في الحديقة.',2],
 ['📚','My brother reads books before sleeping.','Akam uxlashdan oldin kitob oʻqiydi.','Брат читает книги перед сном.','أخي يقرأ الكتب قبل النوم.',2],
 ['🐄','The farmer milks the cow every morning.','Dehqon har kuni ertalab sigir sogʻadi.','Фермер доит корову каждое утро.','المزارع يحلب البقرة كل صباح.',2],
 ['🍉','In summer we eat sweet watermelon.','Yozda biz shirin tarvuz yeymiz.','Летом мы едим сладкий арбуз.','في الصيف نأكل البطيخ الحلو.',2],
 ['✈️','Tomorrow we will fly to Tashkent by plane.','Ertaga biz samolyotda Toshkentga uchamiz.','Завтра мы полетим в Ташкент на самолёте.','غدا سنسافر إلى طشقند بالطائرة.',2],
 ['🐦','The little bird built a nest in the tree.','Kichkina qush daraxtga uya qurdi.','Маленькая птица свила гнездо на дереве.','الطائر الصغير بنى عشا على الشجرة.',2],
 ['🎈','My sister has a blue and yellow balloon.','Singlimda koʻk va sariq shar bor.','У сестры есть синий и жёлтый шар.','عند أختي بالون أزرق وأصفر.',2],
 ['🍞','We wash our hands before we eat.','Biz ovqatdan oldin qoʻlimizni yuvamiz.','Мы моем руки перед едой.','نحن نغسل أيدينا قبل الأكل.',2],
 ['🐫','Camels can walk for many days without water.','Tuyalar suvsiz koʻp kun yura oladi.','Верблюды могут идти много дней без воды.','الجمال تستطيع المشي أياما كثيرة بلا ماء.',2],
 ['👥','Our family eats dinner together every evening.','Oilamiz har kuni kechqurun birga ovqatlanadi.','Наша семья ужинает вместе каждый вечер.','عائلتنا تتناول العشاء معا كل مساء.',2],
 ['🌅','The sun goes down and the sky turns red.','Quyosh botadi va osmon qizaradi.','Солнце садится, и небо краснеет.','الشمس تغرب والسماء تحمر.',2],
 ['🦅','The falcon flies high above the mountains.','Lochin togʻlar ustida baland uchadi.','Сокол летит высоко над горами.','الصقر يطير عاليا فوق الجبال.',2],
 ['🐘','Elephants drink water with their long trunks.','Fillar uzun xartumlari bilan suv ichadi.','Слоны пьют воду длинными хоботами.','الفيلة تشرب الماء بخراطيمها الطويلة.',2],
 ['📦','Please put the toys back in the box.','Iltimos, oʻyinchoqlarni qutiga qaytarib qoʻy.','Пожалуйста, положи игрушки обратно в коробку.','من فضلك ضع الألعاب في الصندوق.',2],
 ['🌸','Bees visit flowers to collect sweet nectar.','Asalarilar shirin nektar yigʻish uchun gullarga uchadi.','Пчёлы летят к цветам за сладким нектаром.','النحل يزور الأزهار ليجمع الرحيق الحلو.',2],
 ['🚪','Close the door quietly when the baby sleeps.','Chaqaloq uxlaganda eshikni sekin yop.','Закрой дверь тихо, когда малыш спит.','أغلق الباب بهدوء عندما ينام الطفل.',2],
 ['🐑','The shepherd brings the sheep home in the evening.','Choʻpon kechqurun qoʻylarni uyga haydaydi.','Вечером пастух гонит овец домой.','الراعي يعيد الخراف إلى البيت في المساء.',2],
 ['🎁','On Eid we visit our grandparents with gifts.','Hayitda biz sovgʻalar bilan bobo-buvimiznikiga boramiz.','На Ид мы ходим к бабушке и дедушке с подарками.','في العيد نزور أجدادنا ومعنا الهدايا.',2],
 ['🍯','Honey is made by bees from flowers.','Asalni asalarilar gullardan tayyorlaydi.','Мёд делают пчёлы из нектара цветов.','النحل يصنع العسل من رحيق الأزهار.',2],
 ['⚽','After lunch the children play football outside.','Tushlikdan keyin bolalar tashqarida futbol oʻynaydi.','После обеда дети играют в футбол на улице.','بعد الغداء يلعب الأطفال الكرة في الخارج.',2],
];
// Grammar twins (step 4): [sticker, sentence, right tile, wrong twin] per language
const SENTENCEBUILDER_AG={
 en:[['🐱','The cats are sleeping now.','are','is'],['🐶','My dog runs very fast.','runs','run'],['📚','I have three new books.','books','book'],['🍎','She eats an apple every day.','an','a'],
  ['🍞','Yesterday my father baked bread.','baked','bakes'],['🐑','Many sheep eat grass on the hill.','sheep','sheeps'],['👶','The babies are sleeping now.','babies','babys'],['🐦','The birds were flying south.','were','was'],
  ['🦊','Foxes live in the forest.','live','lives'],['🎁','He gave me a gift yesterday.','gave','give'],['🐟','There are many fish in the river.','are','is'],['⭐','Stars shine brightly at night.','shine','shines'],
  ['🐄','The cow gives us milk.','gives','give'],['🐘','Elephants are bigger than horses.','bigger','more big'],['🌳','This is the tallest tree in our street.','tallest','most tall']],
 ru:[['📚','У меня есть две новые книги.','книги','книга'],['🐱','Белая кошка спит на окне.','Белая','Белый'],['🏠','Наш дом очень большой.','большой','большая'],['🍎','Я ем красное яблоко.','красное','красный'],
  ['👩','Мама читала интересную книгу.','читала','читал'],['🐶','Собаки быстро бегут по полю.','бегут','бежит'],['💧','Мы пьём холодную воду.','воду','вода'],['🌳','Птицы сидят на дереве.','дереве','дерево'],
  ['👨','Папа вчера купил хлеб.','купил','купила'],['🐟','В реке живут пять рыб.','рыб','рыбы'],['⭐','Ночью на небе много звёзд.','звёзд','звёзды'],['🎁','Я дарю подарок бабушке.','бабушке','бабушка'],
  ['🐄','Корова даёт нам молоко.','даёт','дают'],['🐦','Птицы летят на юг.','летят','летит']],
 uz:[['📚','Menda ikkita yangi kitob bor.','kitob','kitoblar'],['🏢','Otam shu binoda ishlaydi.','binoda','binoga'],['🍎','Men olmani yaxshi koʻraman.','olmani','olmaga'],['👵','Men buvimga yordam beraman.','buvimga','buvimni'],
  ['🐱','Mushuk stol tagida uxlayapti.','tagida','tagiga'],['🐦','Uchta qush daraxtda oʻtiribdi.','qush','qushlar'],['📖','Biz har kuni kitob oʻqiymiz.','oʻqiymiz','oʻqiyman'],['✉️','Men bobomga xat yozdim.','bobomga','bobomda'],
  ['🌳','Bolalar bogʻda oʻynayapti.','bogʻda','bogʻni'],['🐟','Baliqlar suvda yashaydi.','suvda','suvga'],['🏠','Biz kechqurun uyga qaytamiz.','uyga','uyda'],['🍞','Onam nonni stolga qoʻydi.','stolga','stolda']],
 ar:[['🐱','القطة الصغيرة نائمة.','الصغيرة','الصغير'],['🏠','البيت كبير وجميل.','كبير','كبيرة'],['👩','أمي تقرأ كتابا.','تقرأ','يقرأ'],['👨','أبي يشرب الشاي.','يشرب','تشرب'],
  ['📚','عندي كتابان جديدان.','كتابان','كتاب'],['🌳','هذه شجرة طويلة.','هذه','هذا'],['🐄','البقرة تأكل العشب.','تأكل','يأكل'],['🐦','الطيور تطير في السماء.','تطير','يطير'],
  ['🍎','أكلت تفاحة حمراء.','حمراء','أحمر'],['🐶','الكلب يجري في الحديقة.','يجري','تجري'],['👵','جدتي طيبة جدا.','طيبة','طيب'],['✉️','كتبت رسالة طويلة.','طويلة','طويل']]
};

G('sentencebuilder',{title:'Sentence Builder',subj:'Language',ages:[6,14],langs:'EN · UZ · RU · AR',
 desc:'Put the word tiles in order to match the picture.',
 t4:{en:'Sentence Builder',uz:'Gap tuz',ru:'Собери предложение',ar:'رتّب الجملة'},
 d4:{en:'Put the word tiles in order to match the picture.',uz:'Soʻzlarni tartib bilan qoʻyib, rasmga mos gap tuz.',ru:'Расставь слова по порядку, чтобы получилось предложение к картинке.',ar:'رتّب بطاقات الكلمات لتصنع جملة تناسب الصورة.'},
 run(ctx){
 css('sntbcss',`.sbw{max-width:760px;margin:0 auto}.sbl{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:0 0 6px}.sbl button{min-height:44px;min-width:52px;padding:0 12px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:800}.sbl button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .sbpic{display:flex;justify-content:center;align-items:center;min-height:120px;font-size:84px;line-height:1}.sbpic img.pic{width:clamp(110px,26vw,150px);height:clamp(110px,26vw,150px);object-fit:contain}
 .sbmean{text-align:center;color:var(--mut);font-weight:700;margin:2px 0 6px}
 .sbline{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-content:flex-start;min-height:72px;padding:10px;border:2px dashed var(--line);border-radius:18px;margin:8px 0;background:var(--soft)}
 .sbline.full{border-style:solid}.sbslot{min-width:64px;height:52px;border-radius:12px;border:2px dashed var(--line);background:var(--card)}
 .sbt{min-height:52px;padding:0 14px;border-radius:12px;border:0;font-size:22px;font-weight:800;background:linear-gradient(#FFF8EA,#EBDDC4);color:#313B33;box-shadow:0 4px 0 #C2AA7E,0 6px 10px rgb(0 0 0/.1);touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}
 .sbt.ar{font-size:28px}.sbt.used{visibility:hidden}.sbt.ok{outline:3px solid var(--ok);outline-offset:1px}.sbt.no{outline:3px solid var(--bad);outline-offset:1px}.sbt.hint{outline:3px solid var(--brass);outline-offset:2px}
 .sbt.fly{position:fixed;z-index:50;pointer-events:none;box-shadow:0 14px 30px rgb(0 0 0/.25);transform:scale(1.06)}
 .sbbank{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:10px 0}.sbrow{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;align-items:center;margin:6px 0}
 .sbpre .sbt{min-height:72px;min-width:72px;font-size:28px}`);
 const p=ctx.p,age=+p.age||(ctx.grade+6),pre=isPreReader(p),T=o=>L4(o);
 const LG=['en','uz','ru','ar'],LN={en:'EN',uz:'UZ',ru:'RU',ar:'AR'};
 let lg=ctx.fixed?(LG.includes(ctx.lang)?ctx.lang:'en'):LG.includes(p.sbLang)?p.sbLang:LG.includes(ctx.lang)?ctx.lang:'en';
 const maxT=age<=7?3:4,step=()=>Math.min(maxT,tier(ctx,5));
 const TX={how:{en:'Tap or drag the words into the line to make a sentence for the picture. Tap a word in the line to send it back.',uz:'Rasmga mos gap tuzish uchun soʻzlarni bosing yoki chiziqqa suring. Qaytarish uchun chiziqdagi soʻzni bosing.',ru:'Нажимай или перетаскивай слова в строку, чтобы получилось предложение к картинке. Нажми на слово в строке, чтобы вернуть его.',ar:'اضغط على الكلمات أو اسحبها إلى السطر لتصنع جملة عن الصورة. اضغط على كلمة في السطر لإرجاعها.'},
  decoy:{en:'One word does not belong. Leave it out.',uz:'Bitta soʻz ortiqcha. Uni ishlatma.',ru:'Одно слово лишнее. Не используй его.',ar:'كلمة واحدة زائدة. اتركها.'},
  twin:{en:'One word has a twin with the wrong ending. Pick the right one.',uz:'Bitta soʻzning notoʻgʻri qoʻshimchali egizagi bor. Toʻgʻrisini tanla.',ru:'У одного слова есть двойник с неправильным окончанием. Выбери правильное.',ar:'لإحدى الكلمات توأم بنهاية خاطئة. اختر الصحيحة.'},
  check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقق'},clear:{en:'Clear',uz:'Tozalash',ru:'Стереть',ar:'مسح'},hint:{en:'Hint',uz:'Yordam',ru:'Подсказка',ar:'تلميح'},
  hear:{en:'Hear the sentence',uz:'Gapni tinglash',ru:'Послушать',ar:'استمع إلى الجملة'},
  notq:{en:'Not quite. Green words are in the right place.',uz:'Unchalik emas. Yashil soʻzlar toʻgʻri joyda.',ru:'Почти! Зелёные слова стоят верно.',ar:'ليس تمامًا. الكلمات الخضراء في مكانها الصحيح.'},
  extra:{en:'The extra word is still in your sentence.',uz:'Ortiqcha soʻz hali gapda turibdi.',ru:'Лишнее слово всё ещё в предложении.',ar:'الكلمة الزائدة ما زالت في جملتك.'},
  wrongtwin:{en:'Look again at the ending of one word.',uz:'Bitta soʻzning qoʻshimchasiga yana qara.',ru:'Посмотри ещё раз на окончание одного слова.',ar:'انظر مرة أخرى إلى نهاية إحدى الكلمات.'},
  ans:{en:'Here is the sentence:',uz:'Mana bu gap:',ru:'Вот это предложение:',ar:'هذه هي الجملة:'},
  win:{en:'Great sentence!',uz:'Ajoyib gap!',ru:'Отличное предложение!',ar:'جملة رائعة!'},again:{en:'Let’s build it again together.',uz:'Keling, birga qayta tuzamiz.',ru:'Давай соберём его ещё раз.',ar:'لنبنِها معًا مرة أخرى.'}};
 // non-repeating draw per profile + language + step
 const draw=(key,n)=>{p.sbDeck=p.sbDeck||{};let d=p.sbDeck[key];if(!Array.isArray(d)||!d.length||d.some(i=>i>=n))d=shuffle([...Array(n).keys()]);const i=d.shift();p.sbDeck[key]=d;save();return i};
 const toks=s=>String(s).trim().split(/\s+/).filter(Boolean);
 const bare=w=>w.toLowerCase().replace(/[.,!?؟،]/g,'');
 const VI={en:1,uz:2,ru:3,ar:4};
 function makeRound(){const st=step();let item,twin=null,decoy=null;
  if(st===4&&age>=8&&SENTENCEBUILDER_AG[lg]&&Math.random()<.65){const a=SENTENCEBUILDER_AG[lg];const r=a[draw('ag'+lg,a.length)];item={pic:r[0],text:r[1],en:null};twin={right:r[2],wrong:r[3]}}
  else{const want=st<=0?[0]:st===1?[1]:st===2?[2]:[1,2];const pool=SENTENCEBUILDER_S.filter(r=>r.length>5&&want.includes(r[5]));const r=pool[draw('s'+lg+want.join(''),pool.length)];item={pic:r[0],text:r[VI[lg]],en:r};
   if(st>=3){const words=new Set(toks(item.text).map(bare));const others=SENTENCEBUILDER_S.filter(x=>x.length>5&&x!==r).flatMap(x=>toks(x[VI[lg]])).filter(w=>w.length>2&&!words.has(bare(w)));
    if(others.length){let d=pick(others).replace(/[.,!?؟،]/g,'');if(lg!=='ar'&&lg!=='en')d=d.toLowerCase();else if(lg==='en'&&d!=='I')d=d.toLowerCase();decoy=d}}}
  return {...item,twin,decoy,words:toks(item.text)}}
 let R,tiles,line,tries,hinted,done,msg,marks;
 function round(){if(!ctx.el.isConnected)return;R=makeRound();tries=0;hinted=false;done=false;msg='';marks=null;line=[];
  const extra=[];if(R.decoy)extra.push(R.decoy);if(R.twin){const w=R.words.find(x=>bare(x)===bare(R.twin.right));let tw=R.twin.wrong;if(w&&/[.,!?؟]$/.test(w))tw+=w.slice(-1);if(w&&w[0]!==w[0].toLowerCase()&&lg!=='ar')tw=tw[0].toUpperCase()+tw.slice(1);extra.push(tw)}
  let order;do{order=shuffle([...R.words,...extra])}while(R.words.length>1&&order.slice(0,R.words.length).every((w,i)=>w===R.words[i]));
  tiles=order.map((w,i)=>({w,i,used:false}));render();
  const say0=()=>{if(pre)say(R.text,lg)};setTimeout(()=>{if(ctx.el.isConnected)say0()},300)}
 const rtl=()=>lg==='ar';
 const homeMean=()=>{if(!R.en||lg===curLang())return'';const h=curLang();const t=R.en[VI[h]];return t?`<p class="sbmean"${langAttr(h)}>${esc(t)}</p>`:''};
 function render(){if(!ctx.el.isConnected)return;const st=step();const ar=rtl();
  const note=R.twin?TX.twin:R.decoy?TX.decoy:null;
  ctx.el.innerHTML=`<div class="sbw ${pre?'sbpre':''}">
  <div class="sbl" role="tablist">${LG.map(l=>`<button data-l="${l}" class="${l===lg?'on':''}" role="tab" aria-selected="${l===lg}">${LN[l]}</button>`).join('')}</div>
  <p class="hint" style="text-align:center;margin:2px 0"${langAttr()}>${esc(T(TX.how))}${note?' <b>'+esc(T(note))+'</b>':''}</p>
  <div class="sbpic">${pic(R.pic)}</div>${homeMean()}
  <div class="sbline ${line.length?'full':''}" id="sbline" dir="${ar?'rtl':'ltr'}"${ar?' lang="ar"':` lang="${lg}"`}>${line.length?line.map((ti,k)=>`<button class="sbt ${ar?'ar':''} ${marks?marks[k]?'ok':(tries>=2?'no':''):''}" data-s="${k}">${esc(tiles[ti].w)}</button>`).join(''):`<span class="sbslot" aria-hidden="true"></span><span class="sbslot" aria-hidden="true"></span><span class="sbslot" aria-hidden="true"></span>`}</div>
  <div class="sbbank" dir="${ar?'rtl':'ltr'}"${ar?' lang="ar"':` lang="${lg}"`}>${tiles.map(t=>`<button class="sbt ${ar?'ar':''} ${t.used?'used':''}" data-t="${t.i}">${esc(t.w)}</button>`).join('')}</div>
  <div class="sbrow">${done?'':`<button class="btn sm" id="sbcl">${esc(T(TX.clear))}</button><button class="btn sm" id="sbhn">${esc(T(TX.hint))}</button>${(st===0||pre)?sayBtn(R.text,lg,T(TX.hear)):''}<button class="btn sm pri" id="sbck" ${line.length?'':'disabled'}>${esc(T(TX.check))}</button>`}</div>
  <div class="fb ${msg?'bad':''}" id="fb"${langAttr()}>${esc(msg)}</div></div>`;
  $$('[data-l]',ctx.el).forEach(b=>b.onclick=()=>{lg=b.dataset.l;p.sbLang=lg;save();sfx('tap');round()});
  $$('.sbbank .sbt',ctx.el).forEach(b=>b.onpointerdown=e=>dragStart(e,b,+b.dataset.t));
  $$('.sbline .sbt',ctx.el).forEach(b=>b.onclick=()=>{if(done)return;const k=+b.dataset.s;tiles[line[k]].used=false;line.splice(k,1);marks=null;msg='';sfx('tap');render()});
  const on=(id,f)=>{const b=$('#'+id,ctx.el);if(b)b.onclick=f};
  on('sbcl',()=>{line.forEach(ti=>tiles[ti].used=false);line=[];marks=null;msg='';render()});
  on('sbhn',hint);on('sbck',check)}
 function place(ti,at){if(done||tiles[ti].used)return;tiles[ti].used=true;if(at==null||at>line.length)line.push(ti);else line.splice(at,0,ti);marks=null;msg='';sfx('tap');try{say(tiles[ti].w.replace(/[.,!?؟،]/g,''),lg)}catch(e){}render()}
 // drag a tile from the bank into the line (drop position = nearest gap); a short tap just adds it at the end
 function dragStart(e,b,ti){if(done)return;e.preventDefault();const x0=e.clientX,y0=e.clientY,r=b.getBoundingClientRect();let fly=null,moved=false;
  const mv=ev=>{const dx=ev.clientX-x0,dy=ev.clientY-y0;if(!moved&&Math.hypot(dx,dy)<8)return;if(!fly){moved=true;fly=b.cloneNode(true);fly.classList.add('fly');fly.style.width=r.width+'px';document.body.appendChild(fly);b.style.visibility='hidden'}
   fly.style.left=(r.left+dx)+'px';fly.style.top=(r.top+dy)+'px'};
  const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
   if(fly){fly.remove();b.style.visibility='';const ln=$('#sbline',ctx.el);if(!ln)return;const lr=ln.getBoundingClientRect();
    if(ev.clientX>=lr.left-20&&ev.clientX<=lr.right+20&&ev.clientY>=lr.top-30&&ev.clientY<=lr.bottom+30){const ws=$$('.sbline .sbt',ctx.el);let at=ws.length;
     for(let k=0;k<ws.length;k++){const q=ws[k].getBoundingClientRect();const sameRow=ev.clientY>=q.top-8&&ev.clientY<=q.bottom+8;const before=rtl()?ev.clientX>q.left+q.width/2:ev.clientX<q.left+q.width/2;if((sameRow&&before)||ev.clientY<q.top-8){at=k;break}}
     place(ti,at)}}
   else place(ti)};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)}
 function hint(){if(done)return;hinted=true;const k=line.findIndex((ti,j)=>tiles[ti].w!==R.words[j]);const pos=k<0?line.length:k;
  line.slice(pos).forEach(ti=>tiles[ti].used=false);line=line.slice(0,pos);if(pos>=R.words.length)return render();
  const t=tiles.find(x=>!x.used&&x.w===R.words[pos]);if(t){t.used=true;line.push(t.i)}sfx('tap');msg='';render()}
 function check(){if(done||!line.length)return;const got=line.map(ti=>tiles[ti].w);
  // Russian word order is free: with the subject first, any order of the other words is a correct sentence (short sentences only)
  // a preposition must stay right before its own word: «на кровати», never «на спит»
  const RUP=new Set(['в','во','на','с','со','к','ко','у','о','об','от','до','из','за','по','под','над','для','без','про','при','через']);
  const prepOk=(g,w)=>w.every((x,i)=>!RUP.has(bare(x).toLowerCase())||g.some((y,j)=>bare(y)===bare(x)&&g[j+1]!=null&&bare(g[j+1])===bare(w[i+1]||'')));
  const same=(a,b)=>{const x=a.map(bare).sort().join('|'),y=b.map(bare).sort().join('|');return x===y};
  const ok=got.length===R.words.length&&(got.every((w,i)=>w===R.words[i])||(lg==='ru'&&R.words.length<=5&&same(got,R.words)&&bare(got[0])===bare(R.words[0])&&prepOk(got,R.words)));
  if(ok){done=true;marks=got.map(()=>true);render();sfx('good');try{logQ(p,{act:ctx.id,q:R.text,given:got.join(' '),correct:R.text,ok:true,first:tries===0&&!hinted,tries})}catch(e){}
   try{say(R.text,lg)}catch(e){}setTimeout(()=>ctx.win(T(TX.win),tries===0&&!hinted,round,'sentences'),900);return}
  tries++;sfx('bad');marks=got.map((w,i)=>w===R.words[i]);
  if(R.decoy&&got.includes(R.decoy))msg=T(TX.extra);else if(R.twin&&got.some(w=>bare(w)===bare(R.twin.wrong)))msg=T(TX.wrongtwin);else msg=T(TX.notq);
  if(tries===1)try{logQ(p,{act:ctx.id,q:R.text,given:got.join(' '),correct:R.text,ok:false,first:false,tries})}catch(e){}
  if(tries>=3){done=true;line.forEach(ti=>tiles[ti].used=false);line=[];R.words.forEach(w=>{const t=tiles.find(x=>!x.used&&x.w===w);if(t){t.used=true;line.push(t.i)}});marks=line.map(()=>true);msg=T(TX.ans)+' '+R.text;render();try{say(R.text,lg)}catch(e){}
   setTimeout(()=>{if(!ctx.el.isConnected)return;if(pre||ctx.gentle){const b=document.createElement('div');b.className='sbrow';b.innerHTML=`<button class="btn pri" id="sbnx">${esc(T({en:'Next',uz:'Keyingi',ru:'Дальше',ar:'التالي'}))}</button>`;$('.sbw',ctx.el).appendChild(b);$('#sbnx',ctx.el).onclick=round}else ctx.lose(T(TX.again),round)},1800);return}
  render()}
 round();
}});
