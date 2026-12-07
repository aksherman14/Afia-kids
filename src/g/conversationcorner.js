// ================= CONVERSATION CORNER (World languages, ages 10–18) — reviews/lead-world-languages-quran.md #7 =================
// Short everyday scenes (shop, school, a guest visiting, the phone, lunch at a friend's, the masjid, the library, the doctor).
// The other person speaks in the PRACTICE language (UZ/RU/AR/EN, the child picks); the child picks the polite, fitting reply
// from 3 via quizRun (tap hears + selects, Submit grades). Adab is part of every scene: salam, thanks, please, Bismillah,
// InshaAllah, JazakAllahu khayran. Phrases with Allah's name or salam appear only as RIGHT answers, never as wrong ones.
// People are drawn faceless (no eyes/mouth); the masjid scene shows arches and a shoe shelf, no crescent.
// Tier 0: context + a translation of the line in the child's own language. Tier 1: no translation. Tier 2: listen first —
// the line is hidden until "Show the words" (harder scenes too).
// Turn = [context, line, right reply, wrong 1, wrong 2, why]; each is [en, uz, ru, ar].
const conversationcorner_S=[
 {id:'shop',lv:0,who:'man',bg:'shop',t:['At the shop','Doʻkonda','В магазине','في المتجر'],turns:[
  [['You walk into a small shop. The shopkeeper greets you.','Kichik doʻkonga kirdingiz. Sotuvchi salom beradi.','Ты заходишь в маленький магазин. Продавец здоровается.','تدخل متجرًا صغيرًا. البائع يسلّم عليك.'],
   ['Assalamu alaykum!','Assalomu alaykum!','Ассаляму алейкум!','السلام عليكم!'],
   ['Wa alaykum assalam!','Va alaykum assalom!','Ва алейкум ассалям!','وعليكم السلام!'],
   ['Give me bread.','Menga non ber.','Дай мне хлеб.','أعطني خبزًا.'],['Good night!','Xayrli tun!','Спокойной ночи!','تصبح على خير!'],
   ['When someone gives salam, we answer it: “Wa alaykum assalam.”','Kimdir salom bersa, alik olamiz: «Va alaykum assalom».','Когда нам говорят салям, мы отвечаем: «Ва алейкум ассалям».','إذا سلّم علينا أحد نردّ السلام: «وعليكم السلام».']],
  [['The shopkeeper asks what you need.','Sotuvchi sizga nima kerakligini soʻraydi.','Продавец спрашивает, что тебе нужно.','البائع يسألك عمّا تحتاج.'],
   ['What would you like?','Nima kerak?','Что вы хотите?','ماذا تريد؟'],
   ['Some bread, please.','Non bering, iltimos.','Хлеб, пожалуйста.','خبزًا، من فضلك.'],
   ['Bread. Quickly!','Non. Tez boʻl!','Хлеб. Быстро!','خبزًا. بسرعة!'],['I am ten years old.','Men oʻn yoshdaman.','Мне десять лет.','عمري عشر سنوات.'],
   ['“Please” makes a request polite.','«Iltimos» soʻzi iltimosni xushmuomala qiladi.','Слово «пожалуйста» делает просьбу вежливой.','كلمة «من فضلك» تجعل الطلب مهذبًا.']],
  [['He gives you the bread.','U sizga non beradi.','Он даёт тебе хлеб.','يعطيك الخبز.'],
   ['Here you are. Anything else?','Mana, oling. Yana biror narsa kerakmi?','Вот, пожалуйста. Что-нибудь ещё?','تفضّل. هل تريد شيئًا آخر؟'],
   ['No, thank you.','Yoʻq, rahmat.','Нет, спасибо.','لا، شكرًا.'],
   ['It is raining.','Yomgʻir yogʻyapti.','Идёт дождь.','إنها تمطر.'],['Hurry up!','Tezroq qiling!','Побыстрее!','أسرع!'],
   ['We answer the question and say thank you.','Savolga javob berib, rahmat aytamiz.','Мы отвечаем на вопрос и говорим спасибо.','نجيب عن السؤال ونقول شكرًا.']],
  [['Now it is time to pay.','Endi pul toʻlash vaqti.','Теперь нужно заплатить.','حان وقت الدفع.'],
   ['It costs five.','Narxi besh.','Это стоит пять.','ثمنه خمسة.'],
   ['Here you are.','Mana, oling.','Вот, возьмите.','تفضّل.'],
   ['I don’t want to pay.','Men pul toʻlamayman.','Я не буду платить.','لن أدفع.'],['My bag is blue.','Sumkam koʻk.','Моя сумка синяя.','حقيبتي زرقاء.'],
   ['We pay for what we buy and hand over the money politely.','Sotib olgan narsamiz uchun toʻlaymiz va pulni odob bilan uzatamiz.','Мы платим за покупку и вежливо передаём деньги.','ندفع ثمن ما نشتري ونناول المال بأدب.']],
  [['The shopkeeper says goodbye.','Sotuvchi xayrlashadi.','Продавец прощается.','البائع يودّعك.'],
   ['Thank you! Goodbye!','Rahmat! Xayr!','Спасибо! До свидания!','شكرًا! مع السلامة!'],
   ['Thank you too! Goodbye!','Sizga ham rahmat! Xayr!','И вам спасибо! До свидания!','شكرًا لك! مع السلامة!'],
   ['What is this?','Bu nima?','Что это?','ما هذا؟'],['Good morning!','Xayrli tong!','Доброе утро!','صباح الخير!'],
   ['When we leave, we say thank you and goodbye.','Ketayotganda rahmat va xayr deymiz.','Уходя, мы говорим спасибо и до свидания.','عند المغادرة نقول شكرًا ومع السلامة.']]]},
 {id:'school',lv:0,who:'woman',bg:'school',t:['At school','Maktabda','В школе','في المدرسة'],turns:[
  [['You arrive at class in the morning. Your teacher speaks first.','Ertalab darsga keldingiz. Ustozingiz birinchi gapiradi.','Утром ты приходишь в класс. Учительница говорит первой.','تصل إلى الصف صباحًا. معلمتك تتكلم أولًا.'],
   ['Good morning!','Xayrli tong!','Доброе утро!','صباح الخير!'],
   ['Good morning, teacher!','Xayrli tong, ustoz!','Доброе утро, учитель!','صباح النور يا معلمتي!'],
   ['Good night!','Xayrli tun!','Спокойной ночи!','تصبحين على خير!'],['I am hungry.','Qornim och.','Я голоден.','أنا جائع.'],
   ['We answer a greeting with a greeting.','Salomga salom bilan javob beramiz.','На приветствие отвечаем приветствием.','نردّ التحية بتحية.']],
  [['The teacher asks how you are.','Ustoz ahvolingizni soʻraydi.','Учительница спрашивает, как ты.','المعلمة تسأل عن حالك.'],
   ['How are you today?','Bugun qalaysiz?','Как ты сегодня?','كيف حالك اليوم؟'],
   ['I’m fine, alhamdulillah. And you?','Yaxshi, alhamdulillah. Oʻzingiz-chi?','Хорошо, альхамдулиллях. А вы?','بخير، الحمد لله. وأنتِ؟'],
   ['Yesterday.','Kecha.','Вчера.','أمس.'],['Not your business.','Sizga nima?','Не ваше дело.','ليس من شأنك.'],
   ['We answer kindly and ask about the other person too.','Muloyim javob beramiz va boshqa odamning ahvolini ham soʻraymiz.','Мы отвечаем вежливо и тоже спрашиваем, как дела у другого.','نجيب بلطف ونسأل عن حال الآخر أيضًا.']],
  [['It is time to write, but you have no pencil.','Yozish vaqti, lekin qalamingiz yoʻq.','Пора писать, а у тебя нет карандаша.','حان وقت الكتابة، وليس معك قلم.'],
   ['Please take out your pencils.','Qalamlaringizni oling.','Достаньте карандаши, пожалуйста.','أخرجوا أقلامكم من فضلكم.'],
   ['Excuse me, may I borrow a pencil?','Kechirasiz, qalam berib turasizmi?','Извините, можно взять карандаш?','عفوًا، هل يمكنني أن أستعير قلمًا؟'],
   ['I took my friend’s pencil without asking.','Doʻstimning qalamini soʻramay oldim.','Я взял карандаш друга без спроса.','أخذت قلم صديقي دون أن أسأل.'],['I like football.','Men futbolni yaxshi koʻraman.','Я люблю футбол.','أحب كرة القدم.'],
   ['We ask before we take something that is not ours.','Oʻzimizniki boʻlmagan narsani olishdan oldin soʻraymiz.','Прежде чем взять чужое, мы спрашиваем.','نستأذن قبل أن نأخذ شيئًا ليس لنا.']],
  [['You did not understand the task.','Topshiriqni tushunmadingiz.','Ты не понял задание.','لم تفهم المهمة.'],
   ['Do you have any questions?','Savollaringiz bormi?','Есть вопросы?','هل لديكم أسئلة؟'],
   ['Yes. Could you explain it again, please?','Ha. Iltimos, yana bir bor tushuntirib bera olasizmi?','Да. Объясните, пожалуйста, ещё раз.','نعم. هل يمكنكِ أن تشرحي مرة أخرى من فضلك؟'],
   ['This is boring!','Bu zerikarli!','Это скучно!','هذا مملّ!'],['Goodbye!','Xayr!','До свидания!','إلى اللقاء!'],
   ['Asking politely helps us learn. Seeking knowledge is a good deed.','Odob bilan soʻrash oʻrganishga yordam beradi. Ilm olish — savobli ish.','Вежливый вопрос помогает учиться. Стремиться к знаниям — доброе дело.','السؤال بأدب يساعدنا على التعلّم، وطلب العلم عمل صالح.']],
  [['The lesson ends.','Dars tugadi.','Урок заканчивается.','انتهى الدرس.'],
   ['Well done today. See you tomorrow!','Bugun barakalla. Ertaga koʻrishguncha!','Молодцы сегодня. До завтра!','أحسنتم اليوم. إلى اللقاء غدًا!'],
   ['Thank you, teacher! See you tomorrow!','Rahmat, ustoz! Ertaga koʻrishguncha!','Спасибо, учитель! До завтра!','شكرًا يا معلمتي! إلى اللقاء غدًا!'],
   ['Where is the shop?','Doʻkon qayerda?','Где магазин?','أين المتجر؟'],['No!','Yoʻq!','Нет!','لا!'],
   ['We thank our teachers for what they teach us.','Ustozlarimizga oʻrgatganlari uchun rahmat aytamiz.','Мы благодарим учителей за то, чему они нас учат.','نشكر معلمينا على ما يعلّموننا.']]]},
 {id:'guest',lv:1,who:'woman',bg:'door',t:['A guest visits','Mehmon keldi','Пришла гостья','زيارة ضيفة'],turns:[
  [['Someone knocks. You ask who it is.','Kimdir eshikni taqillatdi. Kimligini soʻradingiz.','Кто-то стучит. Ты спрашиваешь, кто там.','أحدهم يطرق الباب. تسأل من الطارق.'],
   ['It’s me, Aunt Zaynab.','Men, Zaynab xolangman.','Это я, тётя Зайнаб.','أنا خالتك زينب.'],
   ['Assalamu alaykum, Aunt! Please come in.','Assalomu alaykum, xola! Marhamat, kiring.','Ассаляму алейкум, тётя! Проходите, пожалуйста.','السلام عليكم يا خالتي! تفضّلي بالدخول.'],
   ['Go away.','Keting.','Уходите.','اذهبي.'],['I am at school.','Men maktabdaman.','Я в школе.','أنا في المدرسة.'],
   ['We welcome guests with salam and kind words.','Mehmonni salom va shirin soʻz bilan kutib olamiz.','Мы встречаем гостей с салямом и добрыми словами.','نستقبل الضيف بالسلام والكلام الطيب.']],
  [['Your aunt sits down.','Xolangiz oʻtiradi.','Тётя садится.','تجلس خالتك.'],
   ['How is your family?','Oilangiz qalay?','Как твоя семья?','كيف حال عائلتك؟'],
   ['Everyone is well, alhamdulillah.','Hammasi yaxshi, alhamdulillah.','У всех всё хорошо, альхамдулиллях.','كلهم بخير، الحمد لله.'],
   ['Blue.','Koʻk.','Синий.','أزرق.'],['I don’t know you.','Men sizni tanimayman.','Я вас не знаю.','لا أعرفك.'],
   ['We answer kindly and praise Allah for the good.','Muloyim javob beramiz va yaxshilik uchun Allohga hamd aytamiz.','Мы отвечаем по-доброму и благодарим Аллаха за благо.','نجيب بلطف ونحمد الله على الخير.']],
  [['You want to offer your aunt a drink.','Xolangizga ichimlik taklif qilmoqchisiz.','Ты хочешь предложить тёте попить.','تريد أن تقدّم لخالتك شرابًا.'],
   ['It is very hot today!','Bugun juda issiq!','Сегодня очень жарко!','الجو حار جدًا اليوم!'],
   ['Would you like some cold water or tea?','Sovuq suv yoki choy ichasizmi?','Хотите холодной воды или чаю?','هل تريدين ماءً باردًا أو شايًا؟'],
   ['The kitchen is closed.','Oshxona yopiq.','Кухня закрыта.','المطبخ مغلق.'],['I like winter.','Men qishni yaxshi koʻraman.','Я люблю зиму.','أحب الشتاء.'],
   ['Honouring a guest is part of good Muslim manners.','Mehmonni hurmat qilish — musulmon odobining bir qismi.','Уважение к гостю — часть мусульманского этикета.','إكرام الضيف من آداب المسلم.']],
  [['You bring the tea. Your aunt thanks you.','Choy olib keldingiz. Xolangiz rahmat aytadi.','Ты приносишь чай. Тётя благодарит тебя.','أحضرت الشاي. خالتك تشكرك.'],
   ['JazakAllahu khayran!','Jazakallohu xoyran!','Джазакаллаху хайран!','جزاك الله خيرًا!'],
   ['Wa iyyakum! You are welcome.','Va iyyakum! Arzimaydi.','Ва ийякум! Не за что.','وإياكِ!'],
   ['Why?','Nega?','Почему?','لماذا؟'],['It’s cold.','Sovuq.','Холодно.','الجو بارد.'],
   ['When someone says “JazakAllahu khayran”, we can answer “Wa iyyakum” (and to you).','Kimdir «Jazakallohu xoyran» desa, «Va iyyakum» (sizga ham) deb javob berish mumkin.','На «Джазакаллаху хайран» можно ответить «Ва ийякум» (и вам тоже).','إذا قيل لك «جزاك الله خيرًا» فيمكنك أن تقول «وإياك».']],
  [['Your aunt is leaving.','Xolangiz ketmoqda.','Тётя уходит.','خالتك تغادر.'],
   ['I must go now. Assalamu alaykum!','Endi ketishim kerak. Assalomu alaykum!','Мне пора. Ассаляму алейкум!','يجب أن أذهب الآن. السلام عليكم!'],
   ['Wa alaykum assalam! Please come again.','Va alaykum assalom! Yana keling.','Ва алейкум ассалям! Приходите ещё.','وعليكم السلام! زورينا مرة أخرى.'],
   ['Finally!','Nihoyat!','Наконец-то!','أخيرًا!'],['Pass me the salt.','Tuzni uzating.','Передайте соль.','ناوليني الملح.'],
   ['We return the salam and invite the guest to visit again.','Salomga alik olamiz va mehmonni yana kelishga taklif qilamiz.','Мы отвечаем на салям и приглашаем гостя прийти снова.','نردّ السلام وندعو الضيف للزيارة مرة أخرى.']]]},
 {id:'phone',lv:1,who:'grandma',bg:'phone',t:['On the phone','Telefonda','По телефону','على الهاتف'],turns:[
  [['The phone rings. It is your grandmother.','Telefon jiringladi. Buvingiz qoʻngʻiroq qilyapti.','Звонит телефон. Это бабушка.','يرنّ الهاتف. إنها جدتك.'],
   ['Hello! Assalamu alaykum!','Alo! Assalomu alaykum!','Алло! Ассаляму алейкум!','ألو! السلام عليكم!'],
   ['Wa alaykum assalam, Grandma! How are you?','Va alaykum assalom, buvijon! Yaxshimisiz?','Ва алейкум ассалям, бабушка! Как вы?','وعليكم السلام يا جدتي! كيف حالك؟'],
   ['Who is this? Bye.','Kim bu? Xayr.','Кто это? Пока.','من هذا؟ وداعًا.'],['I am eating an apple.','Men olma yeyapman.','Я ем яблоко.','أنا آكل تفاحة.'],
   ['We return the greeting and ask how the caller is.','Salomga alik olamiz va qoʻngʻiroq qilganning ahvolini soʻraymiz.','Мы отвечаем на приветствие и спрашиваем, как дела у звонящего.','نردّ السلام ونسأل عن حال المتصل.']],
  [['Grandma wants to talk to your father, but he is out.','Buvingiz dadangiz bilan gaplashmoqchi, lekin u uyda yoʻq.','Бабушка хочет поговорить с папой, но его нет дома.','جدتك تريد أن تكلم والدك، لكنه خارج البيت.'],
   ['Can I speak to your father?','Dadang bilan gaplasha olamanmi?','Можно поговорить с твоим папой?','هل يمكنني أن أتكلم مع والدك؟'],
   ['He is not home now. Shall I ask him to call you?','U hozir uyda yoʻq. Sizga qoʻngʻiroq qilishini aytaymi?','Его сейчас нет дома. Передать, чтобы он вам перезвонил?','ليس في البيت الآن. هل أطلب منه أن يتصل بك؟'],
   ['I don’t know.','Bilmayman.','Не знаю.','لا أعرف.'],['My favourite colour is green.','Sevimli rangim yashil.','Мой любимый цвет — зелёный.','لوني المفضل أخضر.'],
   ['We give a helpful answer and offer to pass on the message.','Foydali javob beramiz va xabarni yetkazishni taklif qilamiz.','Мы отвечаем по делу и предлагаем передать сообщение.','نجيب إجابة مفيدة ونعرض أن نوصل الرسالة.']],
  [['Grandma asks about your studies.','Buvingiz oʻqishingiz haqida soʻraydi.','Бабушка спрашивает об учёбе.','جدتك تسأل عن دراستك.'],
   ['How is school going?','Oʻqishlaring qalay?','Как дела в школе?','كيف حال دراستك؟'],
   ['It’s going well. I learned new words this week.','Yaxshi. Bu hafta yangi soʻzlar oʻrgandim.','Хорошо. На этой неделе я выучил новые слова.','جيدة. تعلمت كلمات جديدة هذا الأسبوع.'],
   ['Tomorrow at five.','Ertaga beshda.','Завтра в пять.','غدًا في الخامسة.'],['Stop asking me.','Mendan soʻramang.','Не спрашивайте меня.','توقفي عن سؤالي.'],
   ['Grandparents love to hear our news. Sharing it is kindness to family.','Buvi-buvalar yangiliklarimizni eshitishni yaxshi koʻradi. Ularni aytib berish — oilaga mehribonlik.','Бабушки и дедушки любят слушать наши новости. Делиться ими — доброта к семье.','يحب الأجداد سماع أخبارنا، ومشاركتها برٌّ بالعائلة.']],
  [['Grandma invites your family.','Buvingiz oilangizni mehmonga chaqiradi.','Бабушка приглашает вашу семью.','جدتك تدعو عائلتك.'],
   ['Come and visit us on Friday!','Juma kuni bizga mehmonga kelinglar!','Приходите к нам в гости в пятницу!','تعالوا لزيارتنا يوم الجمعة!'],
   ['InshaAllah, we will come. Thank you!','Inshaalloh, boramiz. Rahmat!','Иншааллах, придём. Спасибо!','إن شاء الله سنأتي. شكرًا!'],
   ['I came yesterday.','Kecha keldim.','Я пришёл вчера.','جئت أمس.'],['My shoes are new.','Oyoq kiyimim yangi.','У меня новые ботинки.','حذائي جديد.'],
   ['For something we plan to do in the future, we say “InshaAllah”.','Kelajakda qiladigan ishimiz haqida «Inshaalloh» deymiz.','О том, что собираемся сделать в будущем, мы говорим «Иншааллах».','نقول «إن شاء الله» عن شيء نريد فعله في المستقبل.']],
  [['Grandma says goodbye.','Buvingiz xayrlashadi.','Бабушка прощается.','جدتك تودّعك.'],
   ['Take care. Give my salam to everyone!','Oʻzingni ehtiyot qil. Hammaga salom ayt!','Береги себя. Передай всем салям!','اعتنِ بنفسك. سلّم على الجميع!'],
   ['I will, inshaAllah. Goodbye, Grandma!','Aytaman, inshaalloh. Xayr, buvijon!','Передам, иншааллах. До свидания, бабушка!','سأفعل إن شاء الله. مع السلامة يا جدتي!'],
   ['What time is it?','Soat necha?','Который час?','كم الساعة؟'],['I am busy, don’t call.','Bandman, qoʻngʻiroq qilmang.','Я занят, не звоните.','أنا مشغول، لا تتصلي.'],
   ['We end a call kindly and pass the salam on to the family.','Suhbatni muloyim tugatamiz va salomni oilaga yetkazamiz.','Мы вежливо заканчиваем разговор и передаём салям семье.','ننهي المكالمة بلطف ونبلّغ السلام للأهل.']]]},
 {id:'lunch',lv:1,who:'woman',bg:'table',t:['Lunch at a friend’s house','Doʻstnikida tushlik','Обед у друга','غداء في بيت صديق'],turns:[
  [['Your friend’s mother puts food on the table.','Doʻstingizning onasi dasturxonga ovqat qoʻydi.','Мама друга ставит еду на стол.','أمّ صديقك تضع الطعام على المائدة.'],
   ['Please, help yourself!','Marhamat, olinglar!','Угощайтесь, пожалуйста!','تفضّلوا، كلوا!'],
   ['Thank you! Bismillah.','Rahmat! Bismillah.','Спасибо! Бисмиллях.','شكرًا! بسم الله.'],
   ['I don’t like this food. Yuck!','Bu ovqat yoqmaydi. Fu!','Не люблю эту еду. Фу!','لا أحب هذا الطعام. يع!'],['Where is the bus?','Avtobus qayerda?','Где автобус?','أين الحافلة؟'],
   ['We say Bismillah before eating, and we never insult food.','Ovqatdan oldin «Bismillah» deymiz va ovqatni hech qachon yomonlamaymiz.','Перед едой говорим «Бисмиллях» и никогда не ругаем еду.','نقول «بسم الله» قبل الأكل ولا نعيب الطعام أبدًا.']],
  [['She offers you more.','U sizga yana taklif qiladi.','Она предлагает добавки.','تعرض عليك المزيد.'],
   ['Would you like some more rice?','Yana palov solaymi?','Хочешь ещё риса?','هل تريد مزيدًا من الأرز؟'],
   ['Yes, a little, please. It’s delicious!','Ha, ozgina, iltimos. Juda mazali!','Да, немного, пожалуйста. Очень вкусно!','نعم، قليلًا من فضلك. إنه لذيذ!'],
   ['Give me all of it!','Hammasini menga bering!','Дайте мне всё!','أعطيني كله!'],['I am seven.','Men yetti yoshdaman.','Мне семь.','عمري سبع سنوات.'],
   ['We take a fair share and praise the food.','Insof bilan olamiz va ovqatni maqtaymiz.','Берём в меру и хвалим еду.','نأخذ بقدر ونمدح الطعام.']],
  [['You have finished eating.','Ovqatni yeb boʻldingiz.','Ты поел.','انتهيت من الأكل.'],
   ['Are you full?','Toʻydingmi?','Наелся?','هل شبعت؟'],
   ['Yes, alhamdulillah. Thank you for the meal.','Ha, alhamdulillah. Ovqat uchun rahmat.','Да, альхамдулиллях. Спасибо за угощение.','نعم، الحمد لله. شكرًا على الطعام.'],
   ['The food was bad.','Ovqat yomon edi.','Еда была плохая.','كان الطعام سيئًا.'],['It is Tuesday.','Bugun seshanba.','Сегодня вторник.','اليوم الثلاثاء.'],
   ['After eating we say Alhamdulillah and thank the host.','Ovqatdan keyin «Alhamdulillah» deymiz va uy egasiga rahmat aytamiz.','После еды говорим «Альхамдулиллях» и благодарим хозяев.','بعد الأكل نقول «الحمد لله» ونشكر المضيف.']],
  [['She starts to clear the table.','U dasturxonni yigʻishtira boshlaydi.','Она начинает убирать со стола.','تبدأ برفع الأطباق.'],
   ['Let me clear the table.','Dasturxonni yigʻishtirib olay.','Сейчас уберу со стола.','دعني أرفع الأطباق.'],
   ['May I help you?','Yordam beraymi?','Можно вам помочь?','هل أساعدك؟'],
   ['That’s your job.','Bu sizning ishingiz.','Это ваша работа.','هذا عملك.'],['My bike is red.','Velosipedim qizil.','Мой велосипед красный.','دراجتي حمراء.'],
   ['Offering to help is good manners, especially for a guest.','Yordam taklif qilish — yaxshi odob, ayniqsa mehmon uchun.','Предложить помощь — хорошие манеры, особенно для гостя.','عرض المساعدة من حسن الأدب، خاصة للضيف.']],
  [['It is time to go home.','Uyga ketish vaqti boʻldi.','Пора идти домой.','حان وقت العودة إلى البيت.'],
   ['Thank you for coming!','Kelganing uchun rahmat!','Спасибо, что пришёл!','شكرًا لزيارتك!'],
   ['Thank you for having me. JazakAllahu khayran!','Meni chaqirganingiz uchun rahmat. Jazakallohu xoyran!','Спасибо, что пригласили. Джазакаллаху хайран!','شكرًا لاستضافتي. جزاكِ الله خيرًا!'],
   ['Where is my bag? Give it!','Sumkam qani? Bering!','Где моя сумка? Дайте!','أين حقيبتي؟ أعطيني إياها!'],['I am coming in.','Kiryapman.','Я вхожу.','أنا داخل.'],
   ['We thank the host and make a good dua for them.','Uy egasiga rahmat aytamiz va unga yaxshi duo qilamiz.','Мы благодарим хозяев и делаем за них хорошее дуа.','نشكر المضيف وندعو له بالخير.']]]},
 {id:'masjid',lv:2,who:'grandpa',bg:'masjid',t:['At the masjid','Masjidda','В мечети','في المسجد'],turns:[
  [['You enter the masjid courtyard. An elderly man greets you.','Masjid hovlisiga kirdingiz. Bir keksa kishi salom beradi.','Ты входишь во двор мечети. Пожилой мужчина приветствует тебя.','تدخل ساحة المسجد. رجل كبير في السن يسلّم عليك.'],
   ['Assalamu alaykum wa rahmatullah!','Assalomu alaykum va rahmatulloh!','Ассаляму алейкум ва рахматуллах!','السلام عليكم ورحمة الله!'],
   ['Wa alaykum assalam wa rahmatullahi wa barakatuh!','Va alaykum assalom va rahmatullohi va barakotuh!','Ва алейкум ассалям ва рахматуллахи ва баракятух!','وعليكم السلام ورحمة الله وبركاته!'],
   ['What?','Nima?','Что?','ماذا؟'],['I lost my ball.','Toʻpimni yoʻqotdim.','Я потерял мяч.','أضعت كرتي.'],
   ['The Quran teaches us to answer a greeting with a better one, or the same (An-Nisa 4:86).','Qurʼon salomga undan yaxshirogʻi yoki xuddi shunday javob berishni oʻrgatadi (Niso 4:86).','Коран учит отвечать на приветствие лучшим или таким же (ан-Ниса 4:86).','يعلّمنا القرآن أن نردّ التحية بأحسن منها أو مثلها (النساء 4:86).']],
  [['You are talking loudly with a friend inside. The man speaks to you gently.','Ichkarida doʻstingiz bilan baland ovozda gaplashyapsiz. Kishi sizga muloyim gapiradi.','Ты громко разговариваешь с другом внутри. Мужчина мягко говорит тебе.','تتكلم بصوت عالٍ مع صديقك في الداخل. الرجل يكلمك بلطف.'],
   ['People are praying. Let’s speak quietly.','Odamlar namoz oʻqiyapti. Sekinroq gaplashaylik.','Люди молятся. Давайте говорить тише.','الناس يصلّون. لنتكلم بهدوء.'],
   ['Sorry! We will be quiet.','Kechirasiz! Jim boʻlamiz.','Извините! Мы будем тише.','آسف! سنكون هادئين.'],
   ['We can shout if we want.','Xohlasak, baqiramiz.','Хотим — и кричим.','نصرخ إن أردنا.'],['The bread is fresh.','Non yangi.','Хлеб свежий.','الخبز طازج.'],
   ['In the masjid we keep our voices low so others can pray.','Masjidda boshqalar namoz oʻqiy olishi uchun ovozimizni pasaytiramiz.','В мечети мы говорим тихо, чтобы другие могли молиться.','في المسجد نخفض أصواتنا ليصلي الآخرون.']],
  [['The man asks if you are ready for salah.','Kishi namozga tayyormisiz, deb soʻraydi.','Мужчина спрашивает, готов ли ты к намазу.','الرجل يسألك إن كنت مستعدًا للصلاة.'],
   ['Have you made wudu?','Tahorat oldingmi?','Ты совершил омовение?','هل توضأت؟'],
   ['Not yet. Where is the wudu area, please?','Hali yoʻq. Tahoratxona qayerda, iltimos?','Ещё нет. Подскажите, пожалуйста, где место для омовения?','ليس بعد. أين مكان الوضوء من فضلك؟'],
   ['I don’t need to.','Shart emas.','Не нужно.','لا داعي.'],['I have a red bike.','Mening qizil velosipedim bor.','У меня красный велосипед.','عندي دراجة حمراء.'],
   ['We make wudu before salah, and we ask politely when we need help.','Namozdan oldin tahorat olamiz va yordam kerak boʻlsa, odob bilan soʻraymiz.','Перед намазом совершаем омовение, а если нужна помощь — вежливо спрашиваем.','نتوضأ قبل الصلاة، ونسأل بأدب إذا احتجنا إلى مساعدة.']],
  [['The man shows you where to put your shoes.','Kishi oyoq kiyimni qayerga qoʻyishni koʻrsatadi.','Мужчина показывает, куда поставить обувь.','الرجل يريك أين تضع حذاءك.'],
   ['You can put your shoes on this shelf.','Oyoq kiyimingni shu tokchaga qoʻysang boʻladi.','Обувь можно поставить на эту полку.','يمكنك أن تضع حذاءك على هذا الرف.'],
   ['Thank you! JazakAllahu khayran.','Rahmat! Jazakallohu xoyran.','Спасибо! Джазакаллаху хайран.','شكرًا! جزاك الله خيرًا.'],
   ['I’ll leave them in the doorway.','Eshik oldida qoldiraman.','Оставлю её в проходе.','سأتركه عند الباب.'],['Where is the sea?','Dengiz qayerda?','Где море?','أين البحر؟'],
   ['We keep the masjid tidy and thank people who help us.','Masjidni tartibli saqlaymiz va yordam berganlarga rahmat aytamiz.','Мы поддерживаем порядок в мечети и благодарим тех, кто нам помогает.','نحافظ على نظام المسجد ونشكر من يساعدنا.']],
  [['You are leaving the masjid.','Masjiddan chiqyapsiz.','Ты уходишь из мечети.','تغادر المسجد.'],
   ['May Allah reward you. Come again!','Alloh ajr bersin. Yana kel!','Да вознаградит тебя Аллах. Приходи ещё!','آجرك الله. تعال مرة أخرى!'],
   ['Ameen! InshaAllah. Assalamu alaykum!','Omin! Inshaalloh. Assalomu alaykum!','Амин! Иншааллах. Ассаляму алейкум!','آمين! إن شاء الله. السلام عليكم!'],
   ['Maybe never.','Balki hech qachon.','Может, никогда.','ربما لا أعود أبدًا.'],['Pass the ball!','Toʻpni oshir!','Пасуй мяч!','مرّر الكرة!'],
   ['We say “Ameen” to a good dua and leave with salam.','Yaxshi duoga «Omin» deymiz va salom bilan xayrlashamiz.','На доброе дуа отвечаем «Амин» и уходим с салямом.','نقول «آمين» للدعاء الطيب ونودّع بالسلام.']]]},
 {id:'library',lv:2,who:'woman',bg:'library',t:['Finding the library','Kutubxonani izlab','В поисках библиотеки','البحث عن المكتبة'],turns:[
  [['You and your mother are looking for the library. A woman at the bus stop offers help.','Siz onangiz bilan kutubxonani qidiryapsiz. Bekatdagi bir ayol yordam taklif qiladi.','Вы с мамой ищете библиотеку. Женщина на остановке предлагает помощь.','أنت وأمك تبحثان عن المكتبة. امرأة في موقف الحافلات تعرض المساعدة.'],
   ['Are you lost? Can I help you?','Adashib qoldingizmi? Yordam beraymi?','Вы заблудились? Вам помочь?','هل أنتم تائهون؟ هل أساعدكم؟'],
   ['Yes, please. Where is the library?','Ha, iltimos. Kutubxona qayerda?','Да, пожалуйста. Где библиотека?','نعم، من فضلك. أين المكتبة؟'],
   ['Leave us alone!','Bizni tinch qoʻying!','Оставьте нас в покое!','اتركينا!'],['I like apples.','Men olmani yaxshi koʻraman.','Я люблю яблоки.','أحب التفاح.'],
   ['We accept help politely and ask a clear question.','Yordamni odob bilan qabul qilamiz va aniq savol beramiz.','Мы вежливо принимаем помощь и задаём ясный вопрос.','نقبل المساعدة بأدب ونسأل سؤالًا واضحًا.']],
  [['She explains the way.','U yoʻlni tushuntiradi.','Она объясняет дорогу.','تشرح لكم الطريق.'],
   ['Go straight, then turn left at the bakery.','Toʻgʻriga yuring, keyin novvoyxonadan chapga buriling.','Идите прямо, потом у пекарни поверните налево.','امشوا إلى الأمام، ثم انعطفوا يسارًا عند المخبز.'],
   ['Straight, then left at the bakery. Thank you!','Toʻgʻriga, keyin novvoyxonadan chapga. Rahmat!','Прямо, потом налево у пекарни. Спасибо!','إلى الأمام، ثم يسارًا عند المخبز. شكرًا!'],
   ['Right at the school, then stop.','Maktabdan oʻngga, keyin toʻxtaymiz.','Направо у школы, потом стоп.','يمينًا عند المدرسة، ثم نتوقف.'],['I want ice cream.','Muzqaymoq xohlayman.','Хочу мороженое.','أريد مثلجات.'],
   ['Repeating the directions shows we listened, and checks that we understood.','Yoʻl-yoʻriqni takrorlash tinglaganimizni koʻrsatadi va tushunganimizni tekshiradi.','Повторяя дорогу, мы показываем, что слушали, и проверяем, что поняли.','تكرار الإرشادات يُظهر أننا استمعنا ويتأكد من أننا فهمنا.']],
  [['You reach the library. The librarian speaks to you.','Kutubxonaga yetib keldingiz. Kutubxonachi siz bilan gaplashadi.','Вы пришли в библиотеку. Библиотекарь говорит с тобой.','وصلتم إلى المكتبة. أمينة المكتبة تكلمك.'],
   ['Welcome! What are you looking for?','Xush kelibsiz! Nima qidiryapsiz?','Добро пожаловать! Что ты ищешь?','أهلًا وسهلًا! عمّ تبحث؟'],
   ['A book about the stars, please.','Yulduzlar haqidagi kitob, iltimos.','Книгу о звёздах, пожалуйста.','كتابًا عن النجوم، من فضلك.'],
   ['Nothing. Bye.','Hech narsa. Xayr.','Ничего. Пока.','لا شيء. وداعًا.'],['The bus is late.','Avtobus kechikdi.','Автобус опаздывает.','الحافلة متأخرة.'],
   ['Saying clearly what we need helps people help us.','Nima kerakligini aniq aytish odamlarga yordam berishni osonlashtiradi.','Когда мы ясно говорим, что нужно, нам легче помочь.','حين نقول بوضوح ما نحتاجه يسهل على الناس مساعدتنا.']],
  [['The librarian gives you the book.','Kutubxonachi sizga kitob beradi.','Библиотекарь даёт тебе книгу.','أمينة المكتبة تعطيك الكتاب.'],
   ['Please return it in two weeks.','Iltimos, uni ikki haftada qaytaring.','Пожалуйста, верни её через две недели.','أرجو أن تعيده بعد أسبوعين.'],
   ['I will. I’ll take good care of it.','Albatta. Uni ehtiyot qilaman.','Хорошо. Я буду бережно с ней обращаться.','حسنًا. سأحافظ عليه جيدًا.'],
   ['I’ll keep it forever.','Uni butunlay olib qolaman.','Я оставлю её себе навсегда.','سأحتفظ به إلى الأبد.'],['It is sunny.','Kun quyoshli.','Солнечно.','الجو مشمس.'],
   ['Keeping a promise and returning what we borrow is part of being trustworthy (amanah).','Vaʼdaga vafo qilish va olgan narsani qaytarish — omonatdorlik.','Выполнять обещание и возвращать взятое — это честность (аманат).','الوفاء بالوعد وردّ ما نستعيره من الأمانة.']],
  [['You start chatting in the reading room.','Oʻqish zalida gaplasha boshladingiz.','Ты начинаешь болтать в читальном зале.','تبدأ بالكلام في قاعة القراءة.'],
   ['Please speak quietly in the reading room.','Oʻqish zalida sekin gapiring, iltimos.','В читальном зале, пожалуйста, говори тихо.','من فضلك تكلّم بهدوء في قاعة القراءة.'],
   ['Of course. Sorry.','Albatta. Kechirasiz.','Конечно. Извините.','بالتأكيد. آسف.'],
   ['I’ll talk as loudly as I like!','Xohlaganimcha baland gapiraman!','Буду говорить так громко, как хочу!','سأتكلم بصوت عالٍ كما أريد!'],['Two weeks ago.','Ikki hafta oldin.','Две недели назад.','قبل أسبوعين.'],
   ['We respect the place and the people around us.','Joyni va atrofimizdagi odamlarni hurmat qilamiz.','Мы уважаем место и людей вокруг.','نحترم المكان والناس من حولنا.']]]},
 {id:'doctor',lv:2,who:'woman',bg:'doctor',t:['At the doctor’s','Shifokorda','У врача','عند الطبيبة'],turns:[
  [['You visit the doctor with your father.','Dadangiz bilan shifokorga keldingiz.','Ты пришёл к врачу с папой.','تزور الطبيبة مع والدك.'],
   ['Hello. What’s the matter?','Salom. Nima boʻldi?','Здравствуй. Что случилось?','مرحبًا. ما المشكلة؟'],
   ['Assalamu alaykum. My throat hurts.','Assalomu alaykum. Tomogʻim ogʻriyapti.','Ассаляму алейкум. У меня болит горло.','السلام عليكم. حلقي يؤلمني.'],
   ['Guess!','Topingchi!','Угадайте!','خمّني!'],['I like trains.','Men poyezdlarni yaxshi koʻraman.','Я люблю поезда.','أحب القطارات.'],
   ['We explain the problem clearly so the doctor can help.','Shifokor yordam bera olishi uchun muammoni aniq tushuntiramiz.','Мы ясно объясняем проблему, чтобы врач мог помочь.','نشرح المشكلة بوضوح لتتمكن الطبيبة من المساعدة.']],
  [['The doctor asks when it started.','Shifokor bu qachon boshlanganini soʻraydi.','Врач спрашивает, когда это началось.','تسأل الطبيبة متى بدأ ذلك.'],
   ['Since when?','Qachondan beri?','С каких пор?','منذ متى؟'],
   ['Since yesterday morning.','Kecha ertalabdan beri.','Со вчерашнего утра.','منذ صباح أمس.'],
   ['It is green.','U yashil.','Он зелёный.','إنه أخضر.'],['In the kitchen.','Oshxonada.','На кухне.','في المطبخ.'],
   ['“Since when?” asks about time, so we answer with a time.','«Qachondan beri?» vaqt haqida soʻraydi, shuning uchun vaqt bilan javob beramiz.','«С каких пор?» — вопрос о времени, поэтому отвечаем временем.','«منذ متى؟» سؤال عن الوقت، فنجيب بوقت.']],
  [['The doctor wants to look at your throat.','Shifokor tomogʻingizni koʻrmoqchi.','Врач хочет посмотреть горло.','الطبيبة تريد أن تنظر إلى حلقك.'],
   ['Please open your mouth and say “aah”.','Ogʻzingni och va «aa» de.','Открой рот и скажи «а-а».','افتح فمك وقل «آه».'],
   ['Okay. Aah.','Mayli. Aa.','Хорошо. А-а.','حسنًا. آه.'],
   ['No, I won’t.','Yoʻq, ochmayman.','Нет, не открою.','لا، لن أفتحه.'],['Tomorrow is Monday.','Ertaga dushanba.','Завтра понедельник.','غدًا الاثنين.'],
   ['We follow the doctor’s instructions. Our health is a trust from Allah.','Shifokorning koʻrsatmalariga amal qilamiz. Sogʻligʻimiz — Allohning omonati.','Мы выполняем указания врача. Наше здоровье — доверенное нам Аллахом.','نتبع تعليمات الطبيبة، فصحتنا أمانة من الله.']],
  [['The doctor gives advice.','Shifokor maslahat beradi.','Врач даёт совет.','الطبيبة تعطيك نصيحة.'],
   ['Drink warm water and rest for two days.','Iliq suv ich va ikki kun dam ol.','Пей тёплую воду и отдыхай два дня.','اشرب ماءً دافئًا واسترح يومين.'],
   ['Warm water and two days of rest. I understand.','Iliq suv va ikki kun dam. Tushundim.','Тёплая вода и два дня отдыха. Понятно.','ماء دافئ وراحة يومين. فهمت.'],
   ['Cold water and football tomorrow.','Sovuq suv va ertaga futbol.','Холодная вода и завтра футбол.','ماء بارد وكرة قدم غدًا.'],['Where is my pencil?','Qalamim qayerda?','Где мой карандаш?','أين قلمي؟'],
   ['Repeating the advice helps us remember it correctly.','Maslahatni takrorlash uni toʻgʻri eslab qolishga yordam beradi.','Повторив совет, легче правильно его запомнить.','تكرار النصيحة يساعدنا على تذكّرها بشكل صحيح.']],
  [['The visit is over.','Qabul tugadi.','Приём окончен.','انتهت الزيارة.'],
   ['Get well soon!','Tezroq tuzalib ket!','Скорее поправляйся!','شفاك الله!'],
   ['Thank you, doctor! JazakAllahu khayran.','Rahmat, doktor! Jazakallohu xoyran.','Спасибо, доктор! Джазакаллаху хайран.','شكرًا يا دكتورة! جزاكِ الله خيرًا.'],
   ['You talk too much.','Siz juda koʻp gapirasiz.','Вы слишком много говорите.','أنتِ تتكلمين كثيرًا.'],['I am at the shop.','Men doʻkondaman.','Я в магазине.','أنا في المتجر.'],
   ['We thank people who help us and make dua for them.','Bizga yordam berganlarga rahmat aytamiz va ularga duo qilamiz.','Мы благодарим тех, кто нам помог, и делаем за них дуа.','نشكر من يساعدنا وندعو له.']]]}];
const conversationcorner_LI={en:0,uz:1,ru:2,ar:3};
// faceless figures (head shape only, no eyes/mouth) — w: woman in hijab, m: man with cap, g: grandpa, gm: grandma
function conversationcorner_person(k){const skin='#E2B58C',head=`<circle cx="40" cy="30" r="15" fill="${skin}"/>`;
 const body=c=>`<path d="M16 118c0-30 10-62 24-62s24 32 24 62z" fill="${c}"/>`;
 if(k==='woman'||k==='grandma'){const c=k==='grandma'?'#8C6FA8':'#3B7A8C';return `<svg viewBox="0 0 80 120" class="cc-p" aria-hidden="true">${body(c)}<path d="M21 34a19 21 0 0 1 38 0v14c0 8-8 12-19 12s-19-4-19-12z" fill="${k==='grandma'?'#E6E0EE':'#D9EEF2'}"/><ellipse cx="40" cy="33" rx="11" ry="13" fill="${skin}"/>${k==='grandma'?'<rect x="30" y="80" width="20" height="4" rx="2" fill="#E6E0EE"/>':''}</svg>`}
 const c=k==='grandpa'?'#6B7F5A':'#B4683E';return `<svg viewBox="0 0 80 120" class="cc-p" aria-hidden="true">${body(c)}${head}<path d="M25 24a15 10 0 0 1 30 0z" fill="${k==='grandpa'?'#F4F1EA':'#2F4858'}"/>${k==='grandpa'?'<path d="M29 36c2 12 20 12 22 0c-3 4-19 4-22 0z" fill="#EDEDED"/><path d="M60 60l8 58" stroke="#8C5A2B" stroke-width="4" stroke-linecap="round"/>':''}</svg>`}
const conversationcorner_BG={
 shop:'<rect x="0" y="70" width="240" height="50" fill="#C98A4B"/><rect x="0" y="66" width="240" height="8" fill="#A86E3A"/><rect x="130" y="14" width="100" height="6" fill="#A86E3A"/><rect x="130" y="40" width="100" height="6" fill="#A86E3A"/><circle cx="148" cy="8" r="7" fill="#F2B233"/><circle cx="166" cy="8" r="7" fill="#D2553F"/><rect x="180" y="2" width="12" height="12" rx="2" fill="#6FA67A"/><rect x="198" y="3" width="10" height="11" rx="2" fill="#5B8BD0"/><ellipse cx="150" cy="34" rx="12" ry="6" fill="#E0B070"/><ellipse cx="178" cy="34" rx="12" ry="6" fill="#E0B070"/><ellipse cx="160" cy="64" rx="18" ry="7" fill="#E9C07A"/><path d="M146 64c6-4 22-4 28 0" stroke="#B07A45" fill="none"/>',
 school:'<rect x="110" y="8" width="120" height="58" rx="4" fill="#2F5D4A" stroke="#8C5A2B" stroke-width="4"/><path d="M124 26h40M124 38h60M124 50h30" stroke="#E8F0E8" stroke-width="3" stroke-linecap="round"/><text x="196" y="32" font-size="18" fill="#E8F0E8" font-weight="700">A b</text><rect x="0" y="90" width="240" height="30" fill="#E3D3B8"/><rect x="120" y="78" width="80" height="8" fill="#B07A45"/><rect x="126" y="86" width="5" height="26" fill="#8C5A2B"/><rect x="190" y="86" width="5" height="26" fill="#8C5A2B"/>',
 door:'<rect x="0" y="0" width="240" height="120" fill="#F3E8D6"/><path d="M140 42a32 32 0 0 1 64 0v78h-64z" fill="#8C5A2B"/><path d="M150 46a22 22 0 0 1 44 0v66h-44z" fill="#A8723F"/><circle cx="186" cy="80" r="4" fill="#F2B233"/><rect x="0" y="112" width="240" height="8" fill="#C9B38A"/>',
 phone:'<rect x="0" y="0" width="240" height="120" fill="#E2EEF6"/><rect x="150" y="18" width="46" height="84" rx="8" fill="#2F3640"/><rect x="155" y="28" width="36" height="60" rx="3" fill="#7FB8E8"/><path d="M162 50c4-6 18-6 22 0M166 56c2-3 10-3 14 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="173" cy="95" r="3" fill="#666"/><path d="M206 30c6 4 6 14 0 18M214 24c10 7 10 23 0 30" stroke="#5B8BD0" stroke-width="3" fill="none" stroke-linecap="round"/>',
 table:'<rect x="0" y="0" width="240" height="120" fill="#F6EEDF"/><ellipse cx="160" cy="92" rx="76" ry="20" fill="#B5473A"/><ellipse cx="160" cy="88" rx="76" ry="20" fill="#D25C48"/><ellipse cx="160" cy="86" rx="22" ry="8" fill="#fff"/><ellipse cx="160" cy="83" rx="16" ry="5" fill="#E9C07A"/><ellipse cx="116" cy="90" rx="12" ry="5" fill="#fff"/><ellipse cx="204" cy="90" rx="12" ry="5" fill="#fff"/><circle cx="204" cy="88" r="4" fill="#6FA67A"/><ellipse cx="132" cy="80" rx="10" ry="4" fill="#E0B070"/>',
 masjid:'<rect x="0" y="0" width="240" height="120" fill="#EEF3EF"/><path d="M100 120V50a22 22 0 0 1 44 0v70zM150 120V50a22 22 0 0 1 44 0v70zM200 120V50a22 22 0 0 1 40 0v70z" fill="#FFFFFF" stroke="#9FBFAE" stroke-width="3"/><path d="M110 120V56a12 12 0 0 1 24 0v64zM160 120V56a12 12 0 0 1 24 0v64z" fill="#CFE3D7"/><rect x="0" y="96" width="70" height="6" fill="#8C5A2B"/><rect x="0" y="110" width="70" height="6" fill="#8C5A2B"/><rect x="8" y="88" width="14" height="8" rx="3" fill="#5B6B7A"/><rect x="28" y="88" width="14" height="8" rx="3" fill="#B4683E"/><rect x="48" y="102" width="14" height="8" rx="3" fill="#3B6E5A"/><path d="M122 8v10" stroke="#8C7A62" stroke-width="2"/><rect x="116" y="18" width="12" height="16" rx="4" fill="#F2B233"/>',
 library:'<rect x="0" y="0" width="240" height="120" fill="#F3EBDD"/>'+[0,1,2].map(r=>`<rect x="110" y="${34+r*36}" width="130" height="4" fill="#8C5A2B"/>`+[0,1,2,3,4,5,6,7,8,9].map(i=>`<rect x="${114+i*12}" y="${12+r*36+(i%3)*2}" width="9" height="${22-(i%3)*2}" fill="${['#D2553F','#5B8BD0','#6FA67A','#F2B233','#8C6FA8'][(i+r)%5]}"/>`).join('')).join(''),
 doctor:'<rect x="0" y="0" width="240" height="120" fill="#EAF4F4"/><rect x="150" y="20" width="70" height="50" rx="6" fill="#fff" stroke="#9FBFC0" stroke-width="3"/><path d="M168 30v16a14 14 0 0 0 28 0V30" stroke="#3B6E8C" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M182 60v4" stroke="#3B6E8C" stroke-width="4"/><circle cx="182" cy="66" r="5" fill="#3B6E8C"/><rect x="0" y="96" width="240" height="24" fill="#D7E6E6"/>'};
G('conversationcorner',{title:'Conversation Corner',subj:'World languages',ages:[10,18],
 desc:'Everyday scenes in Uzbek, Russian, Arabic or English: pick the polite, fitting reply — at the shop, at school, with guests and on the phone.',
 t4:{en:'Conversation Corner',uz:'Suhbat burchagi',ru:'Уголок разговора',ar:'ركن المحادثة'},
 d4:{en:'Everyday scenes in Uzbek, Russian, Arabic or English: pick the polite, fitting reply — at the shop, at school, with guests and on the phone.',uz:'Oʻzbek, rus, arab yoki ingliz tilidagi kundalik vaziyatlar: doʻkonda, maktabda, mehmon bilan va telefonda odobli, mos javobni tanlang.',ru:'Повседневные сценки на узбекском, русском, арабском или английском: выбери вежливый и подходящий ответ — в магазине, в школе, с гостями и по телефону.',ar:'مواقف يومية بالأوزبكية أو الروسية أو العربية أو الإنجليزية: اختر الردّ المهذب المناسب — في المتجر والمدرسة ومع الضيوف وعلى الهاتف.'},
 run(ctx){
  const T=o=>L4(o),p=ctx.p,el=ctx.el,ui=curLang(),ui4=conversationcorner_LI[ui]??0;
  css('cccss',`.cc-w{max-width:760px;margin:0 auto}.cc-langs{display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:center;margin:0 0 10px}.cc-langs button{min-height:40px;padding:0 14px;border-radius:20px;border:1px solid var(--line);background:var(--card);font-weight:800}.cc-langs button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
  .cc-scene{position:relative;border-radius:18px;overflow:hidden;border:2px solid var(--line);background:var(--soft);margin:4px 0 8px}.cc-scene svg.bg{display:block;width:100%;height:auto;aspect-ratio:2/1}
  .cc-scene .cc-p{position:absolute;left:6%;bottom:0;height:88%;width:auto}.cc-place{position:absolute;right:8px;top:8px;background:rgb(255 255 255/.85);color:#2b2b2b;border-radius:12px;padding:2px 10px;font-weight:800;font-size:14px}
  .cc-bub{position:relative;background:#FFFFFF;color:#1f2a33;border:2px solid #CBD5DD;border-radius:18px;padding:10px 14px;margin:0 0 6px;font-size:clamp(19px,4.8vw,24px);font-weight:800;line-height:1.35}
  .cc-bub:before{content:"";position:absolute;left:26px;top:-10px;border:10px solid transparent;border-top:0;border-bottom-color:#CBD5DD}
  .cc-bub .gl{display:block;font-size:15px;font-weight:600;color:#5a6670;margin-top:4px}.cc-hid{color:#8C98A3;font-style:italic;font-weight:600}
  .cc-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:10px;margin:10px 0}.cc-card{border:2px solid var(--line);border-radius:16px;padding:10px;background:var(--card);text-align:left;font:inherit;color:inherit;cursor:pointer;min-height:64px}
  .cc-card b{display:block;font-size:17px}.cc-card small{opacity:.75}.cc-card.done{border-color:var(--ok)}.cc-card:disabled{opacity:.45;cursor:default}`);
  const LN={en:'English',uz:'Oʻzbekcha',ru:'Русский',ar:'العربية'};
  let tl=p.ccLang&&LN[p.ccLang]?p.ccLang:(ui==='en'?'ar':'en');
  p.ccDone=p.ccDone||{};
  const tierNow=()=>Math.min(2,tier(ctx,3)+((+ctx.grade||0)>=10&&ctx.lvl>3?1:0));
  const U=a=>a[ui4]||a[0],X=a=>a[conversationcorner_LI[tl]];
  const tAttr=l=>l==='ar'?' dir="rtl" lang="ar"':` lang="${l}"`;
  const WHO={man:['The shopkeeper says:','Sotuvchi aytadi:','Продавец говорит:','يقول البائع:'],woman:['She says:','U aytadi:','Она говорит:','تقول:'],grandma:['Grandma says:','Buvingiz aytadi:','Бабушка говорит:','تقول الجدة:'],grandpa:['He says:','U aytadi:','Он говорит:','يقول:']};
  function menu(){const t=tierNow(),avail=conversationcorner_S.filter(s=>s.lv<=t);
   el.innerHTML=`<div class="cc-w"><div class="cc-langs" role="group"><span class="small muted"${langAttr()}>${esc(T({en:'Practise in:',uz:'Mashq tili:',ru:'Язык практики:',ar:'لغة التدريب:'}))}</span>${Object.keys(LN).map(k=>`<button data-l="${k}" class="${k===tl?'on':''}"${tAttr(k)}>${LN[k]}</button>`).join('')}</div>
   <div class="card"><p${langAttr()}>${esc(T({en:'Someone speaks to you. Read (or listen to) what they say, tap a reply to hear it, choose the polite one that fits, then press Submit.',uz:'Kimdir siz bilan gaplashadi. Aytganini oʻqing (yoki tinglang), javobni bosib eshiting, odobli va mosini tanlang, keyin «Yuborish»ni bosing.',ru:'С тобой кто-то говорит. Прочитай (или послушай) его слова, нажми на ответ, чтобы услышать его, выбери вежливый и подходящий, потом нажми «Ответить».',ar:'أحدهم يكلمك. اقرأ (أو استمع إلى) ما يقول، واضغط على الرد لتسمعه، واختر الرد المهذب المناسب، ثم اضغط «إرسال».'}))}</p>
   <p class="small muted"${langAttr()}>${esc([T({en:'Level: easy — you also see what the line means in your language.',uz:'Daraja: oson — gapning maʼnosi oʻz tilingizda ham koʻrsatiladi.',ru:'Уровень: лёгкий — ты видишь и перевод фразы на свой язык.',ar:'المستوى: سهل — ترى أيضًا معنى الجملة بلغتك.'}),T({en:'Level: medium — no translation.',uz:'Daraja: oʻrta — tarjimasiz.',ru:'Уровень: средний — без перевода.',ar:'المستوى: متوسط — بلا ترجمة.'}),T({en:'Level: hard — listen first; the words are hidden until you ask for them.',uz:'Daraja: qiyin — avval tinglang; soʻzlar siz soʻramaguncha yashirin.',ru:'Уровень: сложный — сначала послушай; слова скрыты, пока ты их не откроешь.',ar:'المستوى: صعب — استمع أولًا؛ الكلمات مخفية حتى تطلبها.'})][t])}</p>
   <div class="cc-list">${conversationcorner_S.map(s=>{const ok=s.lv<=t,d=p.ccDone[s.id+':'+tl];return `<button class="cc-card ${d?'done':''}" data-s="${s.id}" ${ok?'':'disabled'}><b${langAttr()}>${esc(U(s.t))}</b><small${langAttr()}>${ok?(d?'✓ '+esc(T({en:'done in this language',uz:'bu tilda bajarildi',ru:'пройдено на этом языке',ar:'أُنجز بهذه اللغة'})):esc(T({en:'5 replies',uz:'5 ta javob',ru:'5 ответов',ar:'5 ردود'}))):esc(T({en:'opens at a higher level',uz:'keyingi darajada ochiladi',ru:'откроется на следующем уровне',ar:'يُفتح في مستوى أعلى'}))}</small></button>`}).join('')}</div>
   <div class="row" style="justify-content:center"><button class="btn pri" id="ccgo"${langAttr()}>${esc(T({en:'Start a new scene',uz:'Yangi vaziyatni boshlash',ru:'Начать новую сценку',ar:'ابدأ موقفًا جديدًا'}))}</button></div></div></div>`;
   $$('.cc-langs [data-l]',el).forEach(b=>b.onclick=()=>{tl=b.dataset.l;p.ccLang=tl;save();sfx('tap');menu()});
   $$('.cc-card[data-s]',el).forEach(b=>b.onclick=()=>{if(!b.disabled)play(conversationcorner_S.find(s=>s.id===b.dataset.s),t)});
   $('#ccgo',el).onclick=()=>{const fresh=avail.filter(s=>!p.ccDone[s.id+':'+tl]),top=fresh.filter(s=>s.lv===t);play(pick(top.length?top:fresh.length?fresh:avail),t)}}
  function play(sc,t){sfx('whoosh');
   const items=sc.turns.map((tu,i)=>{const[c,s,a,w1,w2,x]=tu,opts=shuffle([a,w1,w2]),gl=t===0&&tl!==ui;
    const line=X(s),hid=t===2;
    const pre=`<div class="cc-scene"><svg class="bg" viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${conversationcorner_BG[sc.bg]}</svg>${conversationcorner_person(sc.who)}<span class="cc-place"${langAttr()}>${esc(U(sc.t))}</span></div>
     <div class="cc-bub"><span class="cc-line"${tAttr(tl)} ${hid?'hidden':''}>${esc(line)}</span>${hid?`<span class="cc-hid"${langAttr()}>${esc(T({en:'Listen first…',uz:'Avval tinglang…',ru:'Сначала послушай…',ar:'استمع أولًا…'}))}</span>`:''}${gl?`<span class="gl"${langAttr()}>${esc(U(s))}</span>`:''}
     <div class="row" style="gap:6px;margin-top:6px">${sayBtn(line,tl,T({en:'Hear it',uz:'Eshitish',ru:'Послушать',ar:'استمع'}))}${hid?`<button class="btn small cc-show" type="button"${langAttr()}>${esc(T({en:'Show the words',uz:'Soʻzlarni koʻrsatish',ru:'Показать слова',ar:'أظهر الكلمات'}))}</button>`:''}</div></div>`;
    return{q:U(c)+' '+T({en:'What do you answer?',uz:'Nima deb javob berasiz?',ru:'Что ты ответишь?',ar:'بماذا تجيب؟'}),lang:ui,pre,o:opts.map(X),olang:tl,r:opts.indexOf(a),ex:U(x),id:'cc:'+sc.id+':'+i+':'+tl,skill:'conversation'}});
   if(window.__llcTest)window.__llcTest.conversationcorner=items.map(x=>x.r);
   const box=document.createElement('div');el.innerHTML='';el.appendChild(box);
   quizRun({...ctx,el:box},{items,title:U(sc.t)+' · '+LN[tl],skill:'conversation',stars:false,onDone:res=>finish(res,sc)})}
  function finish(res,sc){if(!el.isConnected)return;const right=(res&&res.right)||0,n=sc.turns.length;
   if(right>=n-1){p.ccDone[sc.id+':'+tl]=1;save()}
   const ns=right>=n?3:right>=n-1?2:1;
   if(right>=Math.ceil(n*.6))ctx.win(T({en:`${right} of ${n} replies were polite and fitting. Well spoken!`,uz:`${n} ta javobdan ${right} tasi odobli va mos boʻldi. Barakalla!`,ru:`${right} из ${n} ответов вежливые и к месту. Отлично сказано!`,ar:`${right} من ${n} ردود كانت مهذبة ومناسبة. أحسنت الكلام!`}),right===n,menu,'conversation',{stars:ns});
   else ctx.lose(T({en:`${right} of ${n}. Listen to each line again and think: what would a kind, polite person say here?`,uz:`${n} tadan ${right} ta. Har bir gapni yana tinglang va oʻylang: muloyim, odobli inson bu yerda nima derdi?`,ru:`${right} из ${n}. Послушай каждую фразу ещё раз и подумай: что сказал бы здесь добрый, вежливый человек?`,ar:`${right} من ${n}. استمع إلى كل جملة مرة أخرى وفكّر: ماذا يقول الشخص اللطيف المهذب هنا؟`}),menu)}
  el.addEventListener('click',e=>{const b=e.target.closest('.cc-show');if(!b)return;const bub=b.closest('.cc-bub');$('.cc-line',bub).hidden=false;const h=$('.cc-hid',bub);if(h)h.remove();b.remove();sfx('tap')});
  menu()}});
