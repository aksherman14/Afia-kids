// ================= SINK OR FLOAT (Science, ages 2–6) — wave 2 (science-a), owner fix: 62 checked objects + livelier water =================
// Predict → drop → observe → explain (L11+). Objects: ART stickers via pic()/sfImg or neutral object emoji. No animals, no faces, no haram food.
// Uses tl4/la4/labDir/labAsk from g/circuit.js. Tiers: 0 tap-only (3 objects) · 1 + "Why?" (4 objects, trickier) · 2 + experiments (salty egg, clay boat), density words.
// d = density compared with water (below 1 floats). w = reason: air | light | heavy. t = first tier it appears.
// Owner fix: 64 objects, each checked against how it really behaves in plain fresh water (whole, dry, dropped in gently).
// Left out on purpose because the real answer depends (ripe/unripe, size, kind): tomato, lime, pear, olive, cheese, soap, crayon, toothbrush, shoes, cups, bells.
// e = emoji / ART key · s = sticker file in art/ (objects only) · dr = drawn on the canvas.
const sfN=(en,uz,ru,ar)=>[en,uz,ru,ar];
const SF_OBJ=[
 // ---- floats ----
 {k:'leaf',e:'🍃',d:.6,w:'light',t:0,n:sfN('leaf','barg','лист','ورقة شجر')},
 {k:'wood',e:'🪵',d:.6,w:'light',t:0,n:sfN('piece of wood','yogʻoch boʻlagi','кусок дерева','قطعة خشب')},
 {k:'ball',e:'⚽',d:.15,w:'air',t:0,n:sfN('ball','toʻp','мяч','كرة')},
 {k:'balloon',e:'🎈',d:.05,w:'air',t:0,n:sfN('balloon','havo shari','воздушный шарик','بالون')},
 {k:'boat',s:'boat',d:.3,w:'air',t:0,n:sfN('toy boat','oʻyinchoq qayiq','игрушечная лодка','قارب لعبة')},
 {k:'apple',e:'🍎',d:.8,w:'air',t:0,n:sfN('apple','olma','яблоко','تفاحة'),x:['An apple is about one quarter air!','Olmaning taxminan chorak qismi havo!','Яблоко примерно на четверть состоит из воздуха!','نحو ربع التفاحة هواء!']},
 {k:'feather',e:'🪶',d:.2,w:'light',t:0,n:sfN('feather','pat','пёрышко','ريشة')},
 {k:'basketball',s:'basketball',d:.1,w:'air',t:0,n:sfN('basketball','basketbol toʻpi','баскетбольный мяч','كرة سلة')},
 {k:'tennis',e:'🎾',d:.4,w:'air',t:0,n:sfN('tennis ball','tennis toʻpi','теннисный мяч','كرة تنس')},
 {k:'pingpong',dr:'pp',d:.1,w:'air',t:0,n:sfN('ping-pong ball','stol tennisi toʻpi','шарик для пинг-понга','كرة تنس الطاولة')},
 {k:'ring2',e:'🛟',d:.1,w:'air',t:0,n:sfN('swim ring','suzish chambaragi','спасательный круг','عوّامة')},
 {k:'blocks',s:'blocks',d:.6,w:'light',t:0,n:sfN('wooden blocks','yogʻoch kubiklar','деревянные кубики','مكعبات خشبية')},
 {k:'paperboat',dr:'paper',d:.2,w:'air',t:0,n:sfN('paper boat','qogʻoz qayiq','бумажный кораблик','قارب ورقي')},
 {k:'stick',dr:'stick',d:.6,w:'light',t:0,n:sfN('stick','choʻp','палочка','عود خشب')},
 {k:'ice',e:'🧊',d:.92,w:'light',t:1,n:sfN('ice cube','muz boʻlagi','кубик льда','مكعب ثلج'),x:['Water spreads out when it freezes, so ice is lighter than the same amount of water.','Suv muzlaganda kengayadi, shuning uchun muz shuncha suvdan yengilroq.','Замерзая, вода расширяется, поэтому лёд легче такого же объёма воды.','يتمدّد الماء عندما يتجمّد، فيكون الثلج أخفّ من الكمية نفسها من الماء.']},
 {k:'orange',e:'🍊',d:.85,w:'air',t:1,n:sfN('orange','apelsin','апельсин','برتقالة'),x:['The peel is full of tiny air pockets. A peeled orange sinks!','Poʻstida mayda havo pufakchalari bor. Archilgan apelsin choʻkadi!','В кожуре много крошечных пузырьков воздуха. Очищенный апельсин тонет!','القشرة مليئة بجيوب هواء صغيرة. البرتقالة المقشّرة تغرق!']},
 {k:'lemon',e:'🍋',d:.9,w:'air',t:1,n:sfN('lemon','limon','лимон','ليمونة')},
 {k:'coconut',e:'🥥',d:.6,w:'air',t:1,n:sfN('coconut','kokos yongʻogʻi','кокос','جوزة هند'),x:['The hairy husk traps air. Coconuts can float across seas to new islands!','Tukli poʻsti havoni ushlab turadi. Kokoslar dengizlar osha yangi orollarga suzib borishi mumkin!','Волокнистая оболочка держит воздух. Кокосы могут переплывать моря к новым островам!','يحبس الغلاف الليفي الهواء، ويمكن لجوز الهند أن يطفو عبر البحار إلى جزر جديدة!']},
 {k:'pencil',e:'✏',d:.6,w:'light',t:1,n:sfN('wooden pencil','yogʻoch qalam','деревянный карандаш','قلم رصاص خشبي')},
 {k:'sponge',e:'🧽',d:.2,w:'air',t:1,n:sfN('dry sponge','quruq gubka','сухая губка','إسفنجة جافة')},
 {k:'banana',e:'🍌',d:.95,w:'light',t:1,n:sfN('banana','banan','банан','موزة')},
 {k:'cork',dr:'cork',d:.25,w:'air',t:1,n:sfN('cork','probka','пробка','فلّينة'),x:['Cork comes from the bark of a tree and is full of tiny air pockets.','Probka daraxt poʻstlogʻidan olinadi va mayda havo pufakchalariga toʻla.','Пробку делают из коры дерева, в ней много крошечных пузырьков воздуха.','الفلّين من لحاء شجرة، وهو مليء بجيوب هواء صغيرة.']},
 {k:'lifejacket',e:'🦺',d:.15,w:'air',t:1,n:sfN('life jacket','qutqaruv kamzuli','спасательный жилет','سترة نجاة'),x:['A life jacket is full of foam with lots of air in it, so it helps people float safely.','Qutqaruv kamzuli ichida havoga toʻla koʻpik bor, u odamlarga xavfsiz suzishga yordam beradi.','Спасательный жилет наполнен пеной с воздухом и помогает людям держаться на воде.','سترة النجاة مليئة بإسفنج فيه هواء كثير، فتساعد الناس على الطفو بأمان.']},
 {k:'canoe',e:'🛶',d:.3,w:'air',t:1,n:sfN('canoe','kanoe qayigʻi','каноэ','زورق كانو')},
 {k:'chopsticks',e:'🥢',d:.7,w:'light',t:1,n:sfN('wooden chopsticks','yogʻoch choʻpcha','деревянные палочки для еды','عيدان أكل خشبية')},
 {k:'flower',e:'🌸',d:.5,w:'light',t:1,n:sfN('flower','gul','цветок','زهرة')},
 {k:'rose',e:'🌹',d:.6,w:'light',t:1,n:sfN('rose','atirgul','роза','وردة')},
 {k:'watermelon',e:'🍉',d:.95,w:'light',t:2,n:sfN('watermelon','tarvuz','арбуз','بطيخة'),x:['Even a huge watermelon floats: big does not mean it will sink!','Hatto katta tarvuz ham suzadi: katta boʻlish choʻkish degani emas!','Даже огромный арбуз плавает: большой не значит тонущий!','حتى البطيخة الكبيرة تطفو: الكبير لا يعني أنه سيغرق!']},
 {k:'bottle',e:'🧴',d:.1,w:'air',t:2,n:sfN('closed empty bottle','yopiq boʻsh idish','закрытая пустая бутылка','قارورة فارغة مغلقة')},
 {k:'bread',e:'🍞',d:.3,w:'air',t:2,n:sfN('bread','non','хлеб','خبز')},
 {k:'candle',e:'🕯',d:.9,w:'light',t:2,n:sfN('candle','sham','свеча','شمعة')},
 {k:'peanut',e:'🥜',d:.5,w:'air',t:2,n:sfN('peanut in its shell','poʻchoqli yeryongʻoq','арахис в скорлупе','فول سوداني بقشره')},
 {k:'cucumber',e:'🥒',d:.95,w:'light',t:2,n:sfN('cucumber','bodring','огурец','خيارة')},
 {k:'chair',s:'chair',d:.6,w:'light',t:2,n:sfN('wooden chair','yogʻoch stul','деревянный стул','كرسي خشبي'),x:['A whole wooden chair floats, because wood is lighter than the same amount of water.','Butun yogʻoch stul ham suzadi, chunki yogʻoch shuncha suvdan yengil.','Целый деревянный стул плавает: дерево легче такого же объёма воды.','يطفو الكرسي الخشبي كله، لأن الخشب أخفّ من الكمية نفسها من الماء.']},
 {k:'mushroom',s:'porcini',d:.8,w:'air',t:2,n:sfN('mushroom','qoʻziqorin','гриб','فطر')},
 // ---- sinks ----
 {k:'rock',e:'🪨',d:2.6,w:'heavy',t:0,n:sfN('rock','tosh','камень','حجر')},
 {k:'key',e:'🔑',d:8,w:'heavy',t:0,n:sfN('key','kalit','ключ','مفتاح')},
 {k:'coin',s:'coin',d:8,w:'heavy',t:0,n:sfN('coin','tanga','монета','عملة معدنية')},
 {k:'spoon',e:'🥄',d:7.8,w:'heavy',t:0,n:sfN('metal spoon','temir qoshiq','металлическая ложка','ملعقة معدنية')},
 {k:'fork',e:'🍴',d:7.8,w:'heavy',t:0,n:sfN('metal fork','temir sanchqi','металлическая вилка','شوكة معدنية')},
 {k:'brick',e:'🧱',d:1.9,w:'heavy',t:0,n:sfN('brick','gʻisht','кирпич','طوبة')},
 {k:'anchor',e:'⚓',d:7.8,w:'heavy',t:0,n:sfN('anchor','langar','якорь','مرساة'),x:['A ship drops its heavy anchor to the bottom so the ship stays in one place.','Kema bir joyda turishi uchun ogʻir langarini tubga tashlaydi.','Корабль бросает тяжёлый якорь на дно, чтобы стоять на месте.','تُلقي السفينة مرساتها الثقيلة إلى القاع لتبقى في مكانها.']},
 {k:'marble',dr:'marble',d:2.5,w:'heavy',t:0,n:sfN('glass marble','shisha sharcha','стеклянный шарик','كرة زجاجية')},
 {k:'grapes',e:'🍇',d:1.1,w:'heavy',t:1,n:sfN('grapes','uzum','виноград','عنب'),x:['Grapes are full of sweet juice and have no air pockets, so they sink.','Uzum shirin sharbatga toʻla, havo boʻshligʻi yoʻq, shuning uchun choʻkadi.','Виноград полон сладкого сока и без воздуха внутри, поэтому тонет.','العنب مليء بالعصير الحلو ولا هواء فيه، فيغرق.']},
 {k:'egg',e:'🥚',d:1.03,w:'heavy',t:1,n:sfN('egg','tuxum','яйцо','بيضة'),x:['A fresh egg sinks in plain water. In very salty water it floats!','Yangi tuxum oddiy suvda choʻkadi. Juda shoʻr suvda esa suzadi!','Свежее яйцо тонет в обычной воде. А в очень солёной — плавает!','البيضة الطازجة تغرق في الماء العادي، وتطفو في الماء المالح جدًا!']},
 {k:'ring',e:'💍',d:10,w:'heavy',t:1,n:sfN('metal ring','metall uzuk','металлическое кольцо','خاتم معدني')},
 {k:'scissors',e:'✂',d:7.8,w:'heavy',t:1,n:sfN('metal scissors','temir qaychi','металлические ножницы','مقص معدني')},
 {k:'hammer',e:'🔨',d:3,w:'heavy',t:1,n:sfN('hammer','bolgʻa','молоток','مطرقة')},
 {k:'wrench',e:'🔧',d:7.8,w:'heavy',t:1,n:sfN('wrench','kalit-asbob','гаечный ключ','مفتاح ربط')},
 {k:'chain',e:'⛓',d:7.8,w:'heavy',t:1,n:sfN('metal chain','temir zanjir','металлическая цепь','سلسلة معدنية')},
 {k:'lock',e:'🔒',d:6,w:'heavy',t:1,n:sfN('padlock','qulf','замок','قفل')},
 {k:'honey',e:'🍯',d:1.5,w:'heavy',t:1,n:sfN('jar of honey','bir banka asal','банка мёда','برطمان عسل')},
 {k:'potato',e:'🥔',d:1.08,w:'heavy',t:2,n:sfN('potato','kartoshka','картофель','بطاطا'),x:['A potato feels light, but for its size it is a bit heavier than water.','Kartoshka yengil tuyuladi, lekin oʻz kattaligiga nisbatan suvdan biroz ogʻir.','Картофель кажется лёгким, но для своего размера он чуть тяжелее воды.','تبدو البطاطا خفيفة، لكنها بالنسبة لحجمها أثقل قليلًا من الماء.']},
 {k:'carrot',s:'carrot',d:1.04,w:'heavy',t:2,n:sfN('carrot','sabzi','морковь','جزرة')},
 {k:'paperclip',e:'📎',d:7.8,w:'heavy',t:2,n:sfN('paper clip','qogʻoz qisqich','скрепка','مشبك ورق'),x:['Even a tiny paper clip sinks: small does not mean it will float!','Hatto kichkina qisqich ham choʻkadi: kichik boʻlish suzish degani emas!','Даже маленькая скрепка тонет: маленький не значит плавающий!','حتى المشبك الصغير يغرق: الصغير لا يعني أنه سيطفو!']},
 {k:'bolt',e:'🔩',d:7.8,w:'heavy',t:2,n:sfN('metal bolt','temir bolt','металлический болт','مسمار ملولب معدني')},
 {k:'battery',s:'battery',d:2.5,w:'heavy',t:2,n:sfN('battery','batareya','батарейка','بطارية')},
 {k:'magnet',e:'🧲',d:5,w:'heavy',t:2,n:sfN('magnet','magnit','магнит','مغناطيس')},
 {k:'screwdriver',e:'🪛',d:2.5,w:'heavy',t:2,n:sfN('screwdriver','otvyortka','отвёртка','مفك براغي')},
 {k:'medal',e:'🏅',d:8,w:'heavy',t:2,n:sfN('metal medal','metall medal','металлическая медаль','ميدالية معدنية')},
 {k:'gem',e:'💎',d:3.5,w:'heavy',t:2,n:sfN('gemstone','qimmatbaho tosh','драгоценный камень','حجر كريم')},
 {k:'nail',dr:'nail',d:7.8,w:'heavy',t:2,n:sfN('iron nail','temir mix','железный гвоздь','مسمار حديدي')}];
const SF_T={
 how:['First tap Float or Sink to guess. Then tap Drop it in!','Avval taxmin qilish uchun «Suzadi» yoki «Choʻkadi»ni bosing. Keyin «Suvga tashla!»ni bosing.','Сначала нажми «Плавает» или «Тонет». Потом нажми «Бросай в воду!».','اضغط أولًا «يطفو» أو «يغرق» لتخمّن. ثم اضغط «أسقطه في الماء!».'],
 q:n=>[`Will the ${n} float or sink?`,`${n} suzadimi yoki choʻkadimi?`,`Этот предмет (${n}) поплывёт или утонет?`,`هل يطفو هذا الشيء (${n}) أم يغرق؟`],
 fl:['Float','Suzadi','Плавает','يطفو'],sk:['Sink','Choʻkadi','Тонет','يغرق'],drop:['Drop it in!','Suvga tashla!','Бросай в воду!','أسقطه في الماء!'],
 isF:['It floats!','U suzadi!','Плавает!','إنه يطفو!'],isS:['It sinks!','U choʻkadi!','Тонет!','إنه يغرق!'],
 ok:['You guessed right!','Toʻgʻri taxmin qildingiz!','Твоя догадка верна!','توقّعك صحيح!'],
 sur:['A surprise! Scientists learn from surprises.','Kutilmagan natija! Olimlar kutilmagan narsalardan oʻrganadi.','Сюрприз! Учёные учатся на сюрпризах.','مفاجأة! العلماء يتعلّمون من المفاجآت.'],
 why:(n,f)=>f?[`Why did the ${n} float?`,`${n} nega suzdi?`,`Почему этот предмет (${n}) плавает?`,`لماذا طفا هذا الشيء (${n})؟`]:[`Why did the ${n} sink?`,`${n} nega choʻkdi?`,`Почему этот предмет (${n}) утонул?`,`لماذا غرق هذا الشيء (${n})؟`],
 light:['It is light for its size','U oʻz kattaligiga nisbatan yengil','Он лёгкий для своего размера','إنه خفيف بالنسبة لحجمه'],
 air:['It has air inside','Ichida havo bor','Внутри есть воздух','في داخله هواء'],
 heavy:['It is heavy for its size','U oʻz kattaligiga nisbatan ogʻir','Он тяжёлый для своего размера','إنه ثقيل بالنسبة لحجمه'],
 lightD:['It is less dense than water','Uning zichligi suvnikidan kam','Его плотность меньше, чем у воды','كثافته أقل من كثافة الماء'],
 airD:['It traps air, so overall it is less dense than water','Ichida havo bor, shuning uchun umuman suvdan kam zich','Внутри воздух, поэтому в целом он менее плотный, чем вода','يحبس الهواء، فتكون كثافته الكلية أقل من الماء'],
 heavyD:['It is denser than water','Uning zichligi suvnikidan katta','Он плотнее воды','كثافته أكبر من كثافة الماء'],
 col:['Because of its colour','Rangi tufayli','Из-за своего цвета','بسبب لونه'],big:['Because it is big','Katta boʻlgani uchun','Потому что он большой','لأنه كبير'],small:['Because it is small','Kichik boʻlgani uchun','Потому что он маленький','لأنه صغير'],
 rOk:['Yes, that is the reason.','Ha, sababi shu.','Да, причина в этом.','نعم، هذا هو السبب.'],rNo:['The reason is:','Sababi:','Причина:','السبب:'],
 next:['Next','Keyingisi','Дальше','التالي'],res:['See results','Natijalar','Результаты','النتائج'],fin:['Finish','Tugatish','Завершить','إنهاء'],
 score:(a,b)=>[`${a} of ${b} guesses right`,`${b} tadan ${a} ta taxmin toʻgʻri`,`Верных догадок: ${a} из ${b}`,`${a} من ${b} توقّعات صحيحة`],
 win:['Great experimenting!','Ajoyib tajriba!','Отличные опыты!','تجارب رائعة!'],lose:['Good try! Let’s test some more.','Yaxshi urinish! Yana sinab koʻramiz.','Хорошая попытка! Проверим ещё.','محاولة جيدة! لنجرّب المزيد.'],
 fact:['About 1,000 years ago, the scholar al-Biruni compared how heavy metals and gems are with the same amount of water, using a special flask with a spout. Scientists today call this density.','Taxminan 1000 yil oldin olim Abu Rayhon Beruniy maxsus jumrakli idish yordamida metall va qimmatbaho toshlarning ogʻirligini shuncha suv bilan solishtirgan. Bugun olimlar buni zichlik deb ataydi.','Около 1000 лет назад учёный аль-Бируни с помощью особого сосуда с носиком сравнивал, насколько металлы и камни тяжелее такого же объёма воды. Сегодня учёные называют это плотностью.','قبل نحو ألف سنة قارن العالِم البيروني ثِقَل المعادن والأحجار الكريمة بالكمية نفسها من الماء، مستخدمًا وعاءً خاصًا له مصبّ. ويسمّي العلماء ذلك اليوم الكثافة.'],
 // experiments
 eggQ:['This egg sinks in plain water. If we stir in lots of salt, will it float or sink?','Bu tuxum oddiy suvda choʻkadi. Suvga koʻp tuz aralashtirsak, suzadimi yoki choʻkadimi?','Это яйцо тонет в обычной воде. Если размешать много соли, оно поплывёт или утонет?','هذه البيضة تغرق في الماء العادي. إذا ذوّبنا ملحًا كثيرًا، هل تطفو أم تغرق؟'],
 salt:['Add a spoon of salt','Bir qoshiq tuz qoʻsh','Добавить ложку соли','أضف ملعقة ملح'],spoons:n=>[`Salt: ${n} spoons`,`Tuz: ${n} qoshiq`,`Соль: ${n} ложек`,`الملح: ${n} ملاعق`],
 eggW:['Salty water is heavier for its size (denser), so it pushes up harder. The egg floats! That is why swimmers float easily in very salty seas.','Shoʻr suv oʻz hajmiga nisbatan ogʻirroq (zichroq), shuning uchun kuchliroq itaradi. Tuxum suzadi! Shu sababli juda shoʻr dengizlarda odam oson suzadi.','Солёная вода тяжелее для своего объёма (плотнее) и сильнее выталкивает. Яйцо всплывает! Поэтому в очень солёных морях легко держаться на воде.','الماء المالح أثقل بالنسبة لحجمه (أكثف)، فيدفع إلى الأعلى بقوة أكبر. تطفو البيضة! ولهذا يطفو السبّاحون بسهولة في البحار شديدة الملوحة.'],
 clayQ:['A ball of clay sinks. If we press the same clay into a boat shape, will it float or sink?','Loy toʻpi choʻkadi. Xuddi shu loydan qayiq yasasak, suzadimi yoki choʻkadimi?','Комок пластилина тонет. Если сделать из него лодочку, она поплывёт или утонет?','كرة الطين تغرق. إذا شكّلنا الطين نفسه على هيئة قارب، هل يطفو أم يغرق؟'],
 shape:['Shape it into a boat','Qayiq shakliga keltir','Сделать лодочку','شكّله قاربًا'],
 clayW:['The boat shape holds air and pushes lots of water aside, so the water holds it up. That is how huge steel ships float!','Qayiq shakli havoni ushlaydi va koʻp suvni siqib chiqaradi, suv uni koʻtarib turadi. Ulkan poʻlat kemalar ham shunday suzadi!','Лодочка держит воздух и раздвигает много воды, и вода её поддерживает. Так плавают огромные стальные корабли!','يحبس شكل القارب الهواء ويزيح كثيرًا من الماء، فيحمله الماء. هكذا تطفو السفن الفولاذية الضخمة!'],
 clay:['clay','loy','пластилин','طين'],egg2:['egg in salty water','shoʻr suvdagi tuxum','яйцо в солёной воде','بيضة في ماء مالح'],
 try:['Do the experiment!','Tajribani bajaring!','Проведи опыт!','نفّذ التجربة!']};
const SF_IMG={};
function sfImg(o){const n=o.s||ART[String(o.e||'').replace(/️/g,'')];if(!n)return null;if(!SF_IMG[n]){const im=new Image();im.src='art/stk-'+n+'.webp';SF_IMG[n]=im}return SF_IMG[n]}
// small drawn objects (no sticker yet): same look on the canvas and in the results list
const SF_SVG={pp:'<circle cx="20" cy="20" r="15" fill="#fff" stroke="#C9CED6" stroke-width="2"/><path d="M9 16a12 12 0 0 1 9-8" stroke="#E8EEF5" stroke-width="3" fill="none"/>',
 cork:'<path d="M11 8h18l4 26H7z" fill="#C8955A"/><ellipse cx="20" cy="8" rx="9" ry="3" fill="#D9AE78"/><circle cx="15" cy="18" r="1.5" fill="#8C6236"/><circle cx="24" cy="24" r="1.5" fill="#8C6236"/><circle cx="17" cy="29" r="1.2" fill="#8C6236"/>',
 marble:'<circle cx="20" cy="20" r="14" fill="#3E7CC9"/><path d="M10 22c6-8 14 2 20-6" stroke="#9FD0F5" stroke-width="3" fill="none"/><circle cx="15" cy="14" r="3" fill="#fff" opacity=".7"/>',
 stick:'<path d="M6 32L34 8" stroke="#8C5A2B" stroke-width="5" stroke-linecap="round"/><path d="M20 20l4 9" stroke="#8C5A2B" stroke-width="3" stroke-linecap="round"/>',
 paper:'<path d="M4 22h32l-6 10H10z" fill="#F4F4F0" stroke="#9AA3AD" stroke-width="1.5"/><path d="M20 6v16H9z" fill="#FFFFFF" stroke="#9AA3AD" stroke-width="1.5"/><path d="M20 9l10 13H20z" fill="#EDEDE6" stroke="#9AA3AD" stroke-width="1.5"/>',
 nail:'<rect x="9" y="6" width="22" height="5" rx="2" fill="#7D8791"/><path d="M18 11h4v19l-2 5-2-5z" fill="#9AA3AD"/>'};
const SF_DIMG={};
function sfDraw(o){if(!SF_DIMG[o.dr]){const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="160" height="160">${SF_SVG[o.dr]}</svg>`);SF_DIMG[o.dr]=im}return SF_DIMG[o.dr]}
const sfHTML=o=>o.dr?`<svg viewBox="0 0 40 40" class="pic" aria-hidden="true">${SF_SVG[o.dr]}</svg>`:o.s?`<img class="pic" src="art/stk-${o.s}.webp" alt="" draggable="false">`:pic(o.e);
// float/sink icons (drawn, no faces)
const SF_ICO={f:`<svg width="40" height="34" viewBox="0 0 40 34" aria-hidden="true"><circle cx="20" cy="13" r="8" fill="#E8A33D"/><path d="M2 20q4.5-4 9 0t9 0 9 0 9 0" fill="none" stroke="#3B82C4" stroke-width="3" stroke-linecap="round"/><path d="M2 28q4.5-4 9 0t9 0 9 0 9 0" fill="none" stroke="#3B82C4" stroke-width="3" stroke-linecap="round" opacity=".5"/></svg>`,
 s:`<svg width="40" height="34" viewBox="0 0 40 34" aria-hidden="true"><path d="M2 6q4.5-4 9 0t9 0 9 0 9 0" fill="none" stroke="#3B82C4" stroke-width="3" stroke-linecap="round"/><path d="M20 10v10m-5-4 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="27" r="6" fill="#7A6E62"/><path d="M4 33h32" stroke="#B8A58A" stroke-width="2"/></svg>`};
G('sinkfloat',{title:'Sink or Float',subj:'Science',ages:[2,6],desc:'Guess, then drop things into the water: does it float or sink? Find out why.',
 t4:{uz:'Choʻkadimi yoki suzadimi?',ru:'Тонет или плавает',ar:'يغرق أم يطفو'},
 d4:{uz:'Taxmin qiling, keyin narsalarni suvga tashlang: suzadimi yoki choʻkadimi? Sababini bilib oling.',ru:'Угадай, потом бросай предметы в воду: плавает или тонет? Узнай почему.',ar:'توقّع، ثم أسقط الأشياء في الماء: هل تطفو أم تغرق؟ واكتشف السبب.'},
 run(ctx){
 css('sfcss',`.sfw{max-width:620px;margin:0 auto}.sfcv{display:block;width:100%;max-width:520px;margin:0 auto;border-radius:20px;background:linear-gradient(#EEF6FB,#F8F4EC);touch-action:manipulation}
 .sfch{display:flex;gap:10px;justify-content:center;margin:12px 0 4px;flex-wrap:wrap}.sfch .btn{min-width:130px;min-height:56px;font-size:18px;gap:8px}.sfch .btn.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .sfbig .sfch .btn{min-height:84px;min-width:150px;font-size:22px}.sfbig .sfgo{min-height:76px;font-size:22px}.sfres{text-align:center;font-weight:800;font-size:20px;margin:8px 0 2px}.sfdots{display:flex;gap:6px;justify-content:center;margin:4px 0 8px}.sfdots i{width:10px;height:10px;border-radius:50%;background:var(--line)}.sfdots i.ok{background:var(--ok)}.sfdots i.no{background:var(--brass)}.sfdots i.cur{outline:2px solid var(--pri)}
 .sfsum{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}.sfsum div{border:2px solid var(--line);border-radius:14px;padding:6px 10px;display:flex;align-items:center;gap:6px;font-weight:700;background:var(--card)}.sfsum div.ok{border-color:var(--ok);background:var(--okbg)}.sfsum .pic{width:28px;height:28px}`);
 const pre=ctx.pre,lang=curLang(),T=k=>la4(SF_T[k]);
 const older=()=>(ctx.p.age||0)>=6||ctx.L>=1;
 let seen=[];
 const nm=o=>la4(o.n);const cap=t=>t?t[0].toUpperCase()+t.slice(1):t;
 function pickSet(){const t=tier(ctx,3),n=[3,4,5][t];
  let pool=SF_OBJ.filter(o=>o.t<=t&&!seen.includes(o.k));if(pool.length<n+2){seen=[];pool=SF_OBJ.filter(o=>o.t<=t)}
  for(let tries=0;tries<50;tries++){const s=shuffle(pool).slice(0,n);const f=s.filter(o=>o.d<1).length;if(f&&f<n&&(t===0||s.some(o=>o.t===t))){seen.push(...s.map(o=>o.k));return s}}
  return shuffle(pool).slice(0,n)}
 // ---- physics tub on canvas ----
 // ---- water tub on a canvas: splash drops, ripples, gentle bobbing, slow sinking with bubbles, and the water level rises as things go in ----
 function tub(cv){const W=360,H=280,g=cv.getContext('2d'),surf0=128,floor=250;let dpr=1;
  const fit=()=>{dpr=Math.min(3,window.devicePixelRatio||1);const w=cv.clientWidth||W;cv.width=Math.round(w*dpr);cv.height=Math.round(w*H/W*dpr);cv.style.height=(w*H/W)+'px';g.setTransform(cv.width/W,0,0,cv.height/H,0,0);draw()};
  const S={x:180,y:52,v:0,R:30,obj:null,shape:null,drop:false,parts:[],rings:[],t:0,sw:0,salt:0,done:null,still:0,inW:false,dFn:null,lvl:0,sub:0,rt:0,hit:false};
  const SY=()=>surf0-S.lvl;
  const floating=()=>S.drop&&S.inW&&dens()<1&&Math.abs(S.v)<30;
  function drawObj(){const o=S.obj;if(!o&&!S.shape)return;const fl=floating();g.save();g.translate(S.x,S.y+(fl?Math.sin(S.t*2.4)*2.2:0));g.rotate(fl?Math.sin(S.t*1.7)*.07:S.drop?0:Math.sin(S.sw)*.08);
   if(S.shape==='lump'){g.fillStyle='#B5653B';g.beginPath();g.arc(0,0,S.R*.8,0,7);g.fill();g.fillStyle='rgb(255 255 255/.25)';g.beginPath();g.arc(-8,-8,7,0,7);g.fill()}
   else if(S.shape==='boat'){g.fillStyle='#B5653B';g.beginPath();g.moveTo(-S.R*1.3,-S.R*.2);g.quadraticCurveTo(0,S.R*1.4,S.R*1.3,-S.R*.2);g.lineTo(S.R*1.05,-S.R*.2);g.quadraticCurveTo(0,S.R*1.05,-S.R*1.05,-S.R*.2);g.closePath();g.fill()}
   else{const im=o.dr?sfDraw(o):sfImg(o);if(im&&im.complete&&im.naturalWidth)g.drawImage(im,-S.R,-S.R,S.R*2,S.R*2);else{g.font=`${S.R*1.7}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(o.e,0,2)}}
   g.restore()}
  function draw(){g.clearRect(0,0,W,H);const sy=SY();
   // tub glass + a dashed mark at the starting water level, so the rise is easy to see
   g.strokeStyle='#9BB7C9';g.lineWidth=4;g.beginPath();g.moveTo(40,70);g.lineTo(52,floor+8);g.quadraticCurveTo(180,floor+18,308,floor+8);g.lineTo(320,70);g.stroke();
   g.save();g.setLineDash([5,4]);g.strokeStyle='rgba(60,110,150,.55)';g.lineWidth=2;g.beginPath();g.moveTo(28,surf0);g.lineTo(46,surf0);g.stroke();g.restore();
   drawObj();
   const wob=k=>Math.sin(S.t*3+k/22)*1.4+Math.sin(S.t*1.7+k/41)*.8+S.rings.reduce((a,r)=>a+Math.max(0,r.a)*Math.sin((k-r.x)/9-r.t*12)*Math.exp(-Math.abs(k-r.x)/(40+r.t*90)),0);
   const sa=Math.min(1,S.salt/6),gr=g.createLinearGradient(0,sy,0,floor);gr.addColorStop(0,`rgba(${120+sa*40},${195+sa*20},235,.48)`);gr.addColorStop(1,`rgba(${40+sa*60},${110+sa*40},${185+sa*20},.68)`);
   g.fillStyle=gr;g.beginPath();g.moveTo(43,sy+wob(43));for(let k=43;k<=317;k+=5)g.lineTo(k,sy+wob(k));g.lineTo(308,floor+8);g.quadraticCurveTo(180,floor+18,52,floor+8);g.closePath();g.fill();
   g.strokeStyle='rgba(40,110,170,.65)';g.lineWidth=2;g.beginPath();for(let k=43;k<=317;k+=5){k===43?g.moveTo(k,sy+wob(k)):g.lineTo(k,sy+wob(k))}g.stroke();
   g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=2;g.beginPath();for(let k=70;k<=150;k+=5){k===70?g.moveTo(k,sy+5+wob(k)*.6):g.lineTo(k,sy+5+wob(k)*.6)}g.stroke();
   // light ripples on the floor of the tub
   g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=1.5;for(let k=0;k<5;k++){const x=80+k*50+Math.sin(S.t*.9+k)*8;g.beginPath();g.ellipse(x,floor-6,14+Math.sin(S.t*1.3+k*2)*4,3,0,0,7);g.stroke()}
   if(S.salt){g.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<S.salt*6;i++){const px=60+((i*53)%240),py=sy+12+((i*37)%110);g.fillRect(px,py,2,2)}}
   for(const q of S.parts){g.globalAlpha=Math.max(0,Math.min(1,q.life*2));if(q.b){g.fillStyle='rgba(255,255,255,.35)';g.strokeStyle='rgba(60,130,190,.85)';g.lineWidth=1;g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(q.x-q.r*.35,q.y-q.r*.35,q.r*.3,0,7);g.fill()}
    else{g.fillStyle='#5DA9DD';g.beginPath();g.ellipse(q.x,q.y,q.r*.8,q.r*1.15,Math.atan2(q.vy,q.vx)+Math.PI/2,0,7);g.fill()}}g.globalAlpha=1;
   g.fillStyle='#E7DCC8';g.fillRect(56,floor+4,248,4)}
  let raf=0,last=0;
  // motion uses a clamped density so near-1 objects still move clearly and sinkers go down slowly enough to watch
  const dens=()=>{const d=S.dFn?S.dFn():S.obj?S.obj.d:1;return d<1?Math.max(.2,Math.min(d,.8)):Math.min(2.2,Math.max(d,1.5))};
  function step(t){if(!cv.isConnected){cancelAnimationFrame(raf);ro.disconnect();return}const dt=Math.min(.033,(t-(last||t))/1000);last=t;S.t+=dt;S.sw+=dt*2.2;let sub=0;const sy=SY();
   if(S.drop){const d=dens(),R=S.R,s=Math.max(0,Math.min(1,(S.y+R-sy)/(2*R)));sub=s;const wasIn=S.inW;S.inW=s>0;
    if(S.inW&&!wasIn&&S.v>100){for(let i=0;i<24;i++){const a=-Math.PI/2+(Math.random()-.5)*2.2,sp=140+Math.random()*200;S.parts.push({x:S.x+(Math.random()-.5)*R*1.6,y:sy,vx:Math.cos(a)*sp*.7,vy:Math.sin(a)*sp,r:1.5+Math.random()*3,life:.9})}
     S.rings.push({x:S.x,a:7,t:0,k:4},{x:S.x,a:3,t:-.15,k:2});sfx('pop')}
    const a=900*(1-s/d)-(d<1?7:4.5)*S.v*s-(S.inW?1.8*S.v:0);S.v+=a*dt;S.y+=S.v*dt;
    if(S.y+R>floor){S.y=floor-R;if(!S.hit&&S.v>20){S.hit=true;for(let i=0;i<4;i++)S.parts.push({x:S.x+(Math.random()-.5)*R,y:floor-4,vx:0,vy:-30,r:1.5+Math.random()*2,life:1.6,b:1})}S.v=-S.v*.1;if(Math.abs(S.v)<15)S.v=0}
    if(S.inW&&d>1&&Math.abs(S.v)>8&&Math.random()<.5)S.parts.push({x:S.x+(Math.random()-.5)*R*.8,y:S.y-R*.4,vx:0,vy:-45-Math.random()*30,r:1.5+Math.random()*3.5,life:2.5,b:1});
    if(floating()&&S.still>.3){S.rt+=dt;if(S.rt>1.3){S.rt=0;S.rings.push({x:S.x,a:1.4,t:0,k:1})}}
    S.still=Math.abs(S.v)<6?S.still+dt:0;if(S.done&&S.still>.6){const f=S.done;S.done=null;f(S.y+R<floor-2)}}
   // the water level rises by the volume pushed aside (the part of the object under water)
   const tgt=sub*Math.PI*S.R*S.R*.9/270;S.lvl+=(tgt-S.lvl)*Math.min(1,dt*4);
   for(let i=S.parts.length-1;i>=0;i--){const q=S.parts[i];q.life-=dt;if(q.life<=0||(q.b&&q.y<SY()+2)){if(q.b&&q.life>0&&q.r>3)S.rings.push({x:q.x,a:.6,t:0,k:2});S.parts.splice(i,1);continue}
    if(q.b){q.vx=Math.sin(S.t*7+q.y*.15)*14}else{q.vy+=650*dt;if(q.vy>0&&q.y>SY()){S.parts.splice(i,1);continue}}q.x+=q.vx*dt;q.y+=q.vy*dt}
   for(let i=S.rings.length-1;i>=0;i--){const r=S.rings[i];r.t+=dt;if(r.t<0)continue;r.a-=dt*(r.k||4)*(r.a>2?1:.6);if(r.a<=0)S.rings.splice(i,1)}
   draw();raf=requestAnimationFrame(step)}
  const ro=new ResizeObserver(fit);ro.observe(cv);fit();raf=requestAnimationFrame(step);
  return{S,hold(o,shape){S.obj=o;S.shape=shape||null;S.x=180;S.y=52;S.v=0;S.drop=false;S.still=0;S.inW=false;S.dFn=null;S.hit=false},
   drop(cb){S.drop=true;S.v=40;S.done=cb;sfx('whoosh')},
   reset(){S.salt=0;S.dFn=null}}}
 // ---- one round ----
 let set,i,res,why,T0;
 function round(){set=pickSet();i=0;res=[];why=[];T0=tier(ctx,3);item()}
 function dots(){return `<div class="sfdots" aria-hidden="true">${set.map((_,k)=>`<i class="${k<res.length?(res[k]?'ok':'no'):''} ${k===i?'cur':''}"></i>`).join('')}${T0===2?`<i class="${res.length>set.length?(res[set.length]?'ok':'no'):''} ${i===set.length?'cur':''}"></i>`:''}</div>`}
 function shell(q,extra=''){ctx.el.innerHTML=`<div class="sfw ${pre?'sfbig labbig':''}"${labDir()}>${dots()}<p class="prompt" style="text-align:center">${esc(q)} ${sayBtn(q,lang,tl4('Read it to me','Oʻqib ber','Прочитай мне','اقرأ لي'))}</p><p class="hint" style="text-align:center;margin-top:-6px">${esc(T('how'))}</p><canvas class="sfcv" aria-label="${esc(tl4('Water tub','Suv toʻla idish','Ёмкость с водой','حوض ماء'))}"></canvas>${extra}<div id="sfa"></div></div>`;
  say(q,lang);return tub($('canvas',ctx.el))}
 function choose(box,onGo,labels){let sel=null;
  box.innerHTML=`<div class="sfch">${['f','s'].map(c=>`<button class="btn sfo" data-c="${c}" aria-pressed="false">${SF_ICO[c]}<span>${esc(labels?labels[c]:T(c==='f'?'fl':'sk'))}</span></button>`).join('')}</div><div class="row" style="justify-content:center"><button class="btn pri sfgo" disabled>${esc(T('drop'))}</button></div>`;
  $$('.sfo',box).forEach(b=>b.onclick=()=>{sel=b.dataset.c;sfx('tap');say(b.textContent.trim(),lang);$$('.sfo',box).forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});$('.sfgo',box).disabled=false});
  $('.sfgo',box).onclick=()=>{if(!sel)return;$$('button',box).forEach(x=>x.disabled=true);onGo(sel==='f')}}
 function reasons(o){const f=o.d<1,D=older()&&T0>=1;const key=w=>T(D?w+'D':w);const right=key(o.w);
  const other=f?(o.w==='air'?key('light'):key('air')):key('light');
  const dis=T(pick(f?['col','big']:['col','small']));
  // floats: right + heavy (opposite) + distractor · sinks: heavy + light + distractor
  const opts=shuffle(f?[right,key('heavy'),dis]:[right,other,dis]);return{opts,r:opts.indexOf(right),right}}
 function after(o,ok,floated){const box=$('#sfa',ctx.el);const head=`<p class="sfres">${esc(T(floated?'isF':'isS'))} ${esc(T(ok?'ok':'sur'))}</p>`;const note=o.x?`<p class="labcard small">${esc(la4(o.x))}</p>`:'';
  say(T(floated?'isF':'isS')+' '+T(ok?'ok':'sur'),lang);ok?sfx('good'):(!ctx.gentle&&!pre&&sfx('bad'));
  const nextBtn=()=>`<div class="row" style="justify-content:center;margin-top:10px"><button class="btn pri" id="sfn">${esc(i+1<set.length||T0===2&&i<set.length?T('next'):T('res'))}</button></div>`;
  const go=()=>{$('#sfn',ctx.el).onclick=()=>{i++;i<set.length?item():T0===2&&i===set.length?experiment():summary()}};
  if(T0>=1&&!pre){box.innerHTML=head+'<div id="sfw2"></div>';const R=reasons(o);
   setTimeout(()=>labAsk($('#sfw2',box),{q:cap(la4(SF_T.why(nm(o),floated))),opts:R.opts.map(t=>({t})),onSubmit:k=>{const good=k===R.r;why.push(good);good?sfx('good'):(!ctx.gentle&&sfx('bad'));
    $('#sfw2',box).insertAdjacentHTML('beforeend',`<div class="fb ${good?'ok':'bad'}">${esc(good?T('rOk'):T('rNo')+' '+R.right)}</div>${note}${nextBtn()}`);say(good?T('rOk'):T('rNo')+' '+R.right,lang);go()}}),pre?0:900)}
  else{box.innerHTML=head+note+nextBtn();go()}}
 function item(){const o=set[i];const q=cap(la4(SF_T.q(nm(o))));const tb=shell(q);tb.hold(o);
  choose($('#sfa',ctx.el),guess=>{tb.drop(floated=>{const ok=guess===floated;res.push(ok);after(o,ok,floated)})})}
 function experiment(){const egg=(ctx.p.sfExp=(ctx.p.sfExp||0)+1)%2===1;save();
  const q=T(egg?'eggQ':'clayQ');const tb=shell(q);const S=tb.S;
  if(egg){const o=SF_OBJ.find(x=>x.k==='egg');tb.hold(o);S.dFn=()=>1.03/(1+.009*S.salt);tb.drop(()=>{})}else{tb.hold({e:'',d:1.8},'lump');S.R=28;tb.drop(()=>{})}
  const box=$('#sfa',ctx.el);
  choose(box,guess=>{box.innerHTML=`<p class="hint" style="text-align:center">${esc(T('try'))}</p><div class="row" style="justify-content:center"><button class="btn pri" id="sfdo">${esc(T(egg?'salt':'shape'))}</button></div><p class="small muted" id="sfsp" style="text-align:center"></p>`;
   const fin=()=>{const ok=guess===true;res.push(ok);const w=T(egg?'eggW':'clayW');$('#sfdo',ctx.el).disabled=true;
    box.insertAdjacentHTML('beforeend',`<p class="sfres">${esc(T('isF'))} ${esc(T(ok?'ok':'sur'))}</p><p class="labcard small">${esc(w)} ${sayBtn(w,lang,tl4('Read it to me','Oʻqib ber','Прочитай мне','اقرأ لي'))}</p><div class="row" style="justify-content:center"><button class="btn pri" id="sfn">${esc(T('res'))}</button></div>`);
    ok?sfx('good'):0;say(T('isF'),lang);$('#sfn',ctx.el).onclick=summary};
   $('#sfdo',ctx.el).onclick=()=>{if(egg){if(S.salt>=6)return;S.salt++;sfx('pop');S.drop=true;S.still=0;$('#sfsp',ctx.el).textContent=la4(SF_T.spoons(S.salt));if(1.03/(1+.009*S.salt)<1&&!S.fin){S.fin=1;S.still=0;S.done=()=>fin()}}
    else{if(S.fin)return;S.fin=1;sfx('whoosh');S.shape='boat';S.y=Math.min(S.y,100);S.v=0;S.dFn=()=>.35;S.still=0;S.done=()=>fin()}}},{f:T('fl'),s:T('sk')})}
 function summary(){const n=res.length,ok=res.filter(Boolean).length,wy=why.filter(Boolean).length;
  const all=[...set.map(o=>({h:sfHTML(o),t:nm(o)})),...(res.length>set.length?[{h:'🧪',t:''}]:[])];
  ctx.el.innerHTML=`<div class="sfw"${labDir()}><h2 style="text-align:center">${esc(la4(SF_T.score(ok,n)))}</h2><div class="sfsum">${all.map((x,k)=>`<div class="${res[k]?'ok':''}">${x.h}<span>${esc(x.t)}</span><span aria-hidden="true">${res[k]?'✓':'·'}</span></div>`).join('')}</div>
  ${T0>=1&&!pre?`<p class="labcard small">${esc(T('fact'))} ${sayBtn(T('fact'),lang,tl4('Read it to me','Oʻqib ber','Прочитай мне','اقرأ لي'))}</p>`:''}<div class="row" style="justify-content:center"><button class="btn pri" id="sfd">${esc(T('fin'))}</button></div></div>`;
  say(la4(SF_T.score(ok,n)),lang);
  $('#sfd',ctx.el).onclick=()=>{const good=pre||ctx.gentle||ok*2>=n;const first=ok===n&&wy===why.length;
   good?ctx.win(T('win'),first,round,'science'):ctx.lose(T('lose'),round)}}
 round();
}});
