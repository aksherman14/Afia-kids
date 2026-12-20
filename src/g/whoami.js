// ================= WHO AM I? (History, ages 8–15) — reviews/lead-history-geography.md #5 =================
// Five clues, hardest first. Guess after any clue; the answer is a standard quizRun test. Fewer clues = more clue points.
// Subjects: scholars and scientists, places and inventions ONLY — never Prophets or Companions (FINAL-islamic-compliance C).
const whoami_t=(en,uz,ru,ar)=>L4({en,uz,ru,ar});
const whoami_la=a=>whoami_t(a[0],a[1],a[2],a[3]);
// c: p person · l place · i invention · lv: first tier · st: story id (stories.js) · n: name · cl: 5 clues (hard → easy)
const whoami_S=[
 {k:'ibnsina',c:'p',lv:0,st:'ibnsina',n:['Ibn Sina (Avicenna)','Ibn Sino','Ибн Сина (Авиценна)','ابن سينا'],cl:[
  ['As a teenager I treated a sick ruler of Bukhara, and he let me use his great library.','Oʻsmirligimda Buxoroning kasal hukmdorini davoladim, u menga oʻzining katta kutubxonasidan foydalanishga ruxsat berdi.','Подростком я вылечил больного правителя Бухары, и он открыл мне свою большую библиотеку.','عالجتُ في صباي حاكم بخارى المريض، فسمح لي باستعمال مكتبته الكبيرة.'],
  ['I was born near Bukhara in the year 980.','Men 980-yilda Buxoro yaqinida tugʻilganman.','Я родился недалеко от Бухары в 980 году.','وُلدتُ قرب بخارى سنة 980.'],
  ['I wrote about medicine, philosophy and mathematics.','Men tibbiyot, falsafa va matematika haqida yozganman.','Я писал о медицине, философии и математике.','كتبتُ في الطب والفلسفة والرياضيات.'],
  ['My big medical book was taught in Europe’s universities for hundreds of years.','Mening katta tibbiyot kitobim Yevropa universitetlarida yuzlab yillar oʻqitilgan.','Мою большую книгу по медицине сотни лет изучали в университетах Европы.','دُرِّس كتابي الكبير في الطب في جامعات أوروبا مئات السنين.'],
  ['In Europe they called me Avicenna. I wrote The Canon of Medicine.','Yevropada meni Avitsenna deb atashgan. Men «Tib qonunlari»ni yozganman.','В Европе меня звали Авиценной. Я написал «Канон врачебной науки».','سمّاني الأوروبيون «أفيسينا»، وأنا مؤلف كتاب «القانون في الطب».']]},
 {k:'khwarizmi',c:'p',lv:0,st:'khwarizmi',n:['Al-Khwarizmi','Al-Xorazmiy','Аль-Хорезми','الخوارزمي'],cl:[
  ['I lived about 1,200 years ago and worked in Baghdad.','Men taxminan 1200 yil oldin yashab, Bagʻdodda ishlaganman.','Я жил около 1200 лет назад и работал в Багдаде.','عشتُ قبل نحو 1200 سنة وعملتُ في بغداد.'],
  ['I worked at the House of Wisdom, a great centre of learning.','Men buyuk ilm markazi — «Bayt al-hikma»da ishlaganman.','Я работал в Доме мудрости — большом центре науки.','عملتُ في «بيت الحكمة»، مركز العلم الكبير.'],
  ['My name points to Khwarazm, the land around Khiva in today’s Uzbekistan.','Ismim bugungi Oʻzbekistondagi Xiva atrofidagi Xorazm yurtiga ishora qiladi.','Моё имя указывает на Хорезм — землю вокруг Хивы в нынешнем Узбекистане.','يشير اسمي إلى خوارزم، الأرض المحيطة بخيوة في أوزبكستان اليوم.'],
  ['The word “algorithm” comes from my name.','«Algoritm» soʻzi mening ismimdan kelib chiqqan.','Слово «алгоритм» произошло от моего имени.','كلمة «خوارزمية» مأخوذة من اسمي.'],
  ['The word “algebra” comes from the title of my book.','«Algebra» soʻzi mening kitobim nomidan olingan.','Слово «алгебра» взято из названия моей книги.','كلمة «الجبر» مأخوذة من عنوان كتابي.']]},
 {k:'biruni',c:'p',lv:0,st:'biruni',n:['Al-Biruni','Abu Rayhon Beruniy','Аль-Бируни','البيروني'],cl:[
  ['I worked at the court of Sultan Mahmud of Ghazni.','Men Gʻaznalik Sulton Mahmud saroyida ishlaganman.','Я работал при дворе султана Махмуда Газневи.','عملتُ في بلاط السلطان محمود الغزنوي.'],
  ['I was born in 973 in Khwarazm.','Men 973-yilda Xorazmda tugʻilganman.','Я родился в 973 году в Хорезме.','وُلدتُ سنة 973 في خوارزم.'],
  ['I learned Sanskrit and wrote a big book about India.','Men sanskrit tilini oʻrganib, Hindiston haqida katta kitob yozganman.','Я выучил санскрит и написал большую книгу об Индии.','تعلّمتُ السنسكريتية وكتبتُ كتابًا كبيرًا عن الهند.'],
  ['I worked out the size of the Earth by measuring from a mountain.','Men togʻ ustidan oʻlchab, Yerning kattaligini hisoblaganman.','Я вычислил размер Земли, проводя измерения с горы.','حسبتُ حجم الأرض بقياسات أجريتُها من فوق جبل.'],
  ['A town in Karakalpakstan, Uzbekistan, is named after me.','Oʻzbekistonning Qoraqalpogʻistondagi bir shahri mening nomim bilan atalgan.','В честь меня назван город в Каракалпакстане (Узбекистан).','سُمّيت باسمي مدينة في قراقلباغستان بأوزبكستان.']]},
 {k:'battuta',c:'p',lv:0,st:'battuta',n:['Ibn Battuta','Ibn Battuta','Ибн Баттута','ابن بطوطة'],cl:[
  ['I once worked as a judge on the islands of the Maldives.','Men bir vaqt Maldiv orollarida qozi boʻlib ishlaganman.','Однажды я работал судьёй на Мальдивских островах.','عملتُ مرةً قاضيًا في جزر المالديف.'],
  ['I was born in Tangier, Morocco, in 1304.','Men 1304-yilda Marokashning Tanja shahrida tugʻilganman.','Я родился в Танжере (Марокко) в 1304 году.','وُلدتُ في طنجة بالمغرب سنة 1304.'],
  ['I set out for Hajj at 21 and kept travelling for nearly 30 years.','Men 21 yoshimda hajga yoʻl oldim va qariyb 30 yil sayohat qildim.','В 21 год я отправился в хадж и путешествовал почти 30 лет.','خرجتُ إلى الحج في الحادية والعشرين وبقيتُ أسافر قرابة ثلاثين سنة.'],
  ['I reached West Africa, India and China.','Men Gʻarbiy Afrika, Hindiston va Xitoygacha borganman.','Я добрался до Западной Африки, Индии и Китая.','وصلتُ إلى غرب إفريقيا والهند والصين.'],
  ['My famous travel book is called the Rihla.','Mening mashhur sayohat kitobim «Rihla» deb ataladi.','Моя знаменитая книга путешествий называется «Рихла».','كتاب رحلاتي المشهور اسمه «الرحلة».']]},
 {k:'ulughbeg',c:'p',lv:0,st:'ulughbeg',n:['Ulugh Beg','Mirzo Ulugʻbek','Улугбек','أولُغ بيك'],cl:[
  ['My star catalogue listed about a thousand stars.','Mening yulduzlar jadvalimda mingga yaqin yulduz bor edi.','В моём звёздном каталоге было около тысячи звёзд.','ضمّ جدولي للنجوم نحو ألف نجم.'],
  ['I built a madrasa on the Registan square.','Men Registon maydonida madrasa qurdirganman.','Я построил медресе на площади Регистан.','بنيتُ مدرسة في ساحة ريجستان.'],
  ['I was a ruler and also an astronomer.','Men ham hukmdor, ham astronom boʻlganman.','Я был и правителем, и астрономом.','كنتُ حاكمًا وفلكيًا معًا.'],
  ['My grandfather was Amir Temur.','Mening bobom Amir Temur boʻlgan.','Моим дедом был Амир Темур.','جدّي هو الأمير تيمور.'],
  ['My great observatory stood on a hill in Samarkand.','Mening buyuk rasadxonam Samarqanddagi tepalikda turgan.','Моя большая обсерватория стояла на холме в Самарканде.','كان مرصدي الكبير على تلّ في سمرقند.']]},
 {k:'bukhari',c:'p',lv:0,st:'bukhari',n:['Imam al-Bukhari','Imom al-Buxoriy','Имам аль-Бухари','الإمام البخاري'],cl:[
  ['As a teenager I began travelling to many cities to learn from teachers.','Oʻsmirligimdayoq ustozlardan oʻrganish uchun koʻp shaharlarga safar qila boshladim.','Ещё подростком я начал ездить по многим городам, чтобы учиться у учителей.','بدأتُ في صباي أسافر إلى مدن كثيرة لأتعلّم من الشيوخ.'],
  ['I checked every report very carefully and kept only the strongest.','Men har bir rivoyatni juda sinchiklab tekshirib, faqat eng ishonchlilarini oldim.','Я очень тщательно проверял каждое сообщение и оставлял только самые надёжные.','فحصتُ كل رواية بعناية شديدة ولم أُبقِ إلا أصحّها.'],
  ['I died in 870 in a village near Samarkand.','Men 870-yilda Samarqand yaqinidagi qishloqda vafot etganman.','Я умер в 870 году в селении под Самаркандом.','تُوفّيتُ سنة 870 في قرية قرب سمرقند.'],
  ['I was born in Bukhara in 810.','Men 810-yilda Buxoroda tugʻilganman.','Я родился в Бухаре в 810 году.','وُلدتُ في بخارى سنة 810.'],
  ['My book, the Sahih, is the most famous collection of hadith.','Mening «Sahih» kitobim hadislarning eng mashhur toʻplamidir.','Моя книга «Сахих» — самый известный сборник хадисов.','كتابي «الصحيح» أشهر كتب الحديث.']]},
 {k:'tirmidhi',c:'p',lv:1,st:'tirmidhi',n:['Imam al-Tirmidhi','Imom at-Termiziy','Имам ат-Тирмизи','الإمام الترمذي'],cl:[
  ['I lost my sight later in life, but I kept teaching.','Umrimning oxirida koʻzim ojiz boʻlib qoldi, lekin dars berishda davom etdim.','В конце жизни я потерял зрение, но продолжал учить.','فقدتُ بصري في آخر عمري، لكني واصلتُ التعليم.'],
  ['I studied with Imam al-Bukhari.','Men Imom al-Buxoriydan taʼlim olganman.','Я учился у имама аль-Бухари.','تتلمذتُ على الإمام البخاري.'],
  ['I lived in the 800s and travelled to Iraq and the Hijaz to learn.','Men 800-yillarda yashab, ilm uchun Iroq va Hijozga safar qilganman.','Я жил в IX веке и ради знаний ездил в Ирак и Хиджаз.','عشتُ في القرن التاسع ورحلتُ إلى العراق والحجاز طلبًا للعلم.'],
  ['I came from near Termez, by the Amu Darya river.','Men Amudaryo boʻyidagi Termiz yaqinidan edim.','Я родом из окрестностей Термеза, у реки Амударьи.','كنتُ من قرب ترمذ على نهر جيحون.'],
  ['My hadith book is called Jamiʻ al-Tirmidhi.','Mening hadis kitobim «Jomeʼ at-Termiziy» deb ataladi.','Мой сборник хадисов называется «Джами ат-Тирмизи».','كتابي في الحديث اسمه «جامع الترمذي».']]},
 {k:'fihri',c:'p',lv:0,st:'fatima-fihri',n:['Fatima al-Fihri','Fotima al-Fihriya','Фатима аль-Фихри','فاطمة الفهرية'],cl:[
  ['My family moved from Kairouan, in today’s Tunisia.','Oilam bugungi Tunisdagi Qayrovondan koʻchib kelgan.','Моя семья переехала из Кайруана, что в нынешнем Тунисе.','انتقلت أسرتي من القيروان في تونس اليوم.'],
  ['I used money I inherited to build something for my community.','Men meros qolgan pulni jamoam uchun bir narsa qurishga sarfladim.','На полученное наследство я построила кое-что для своей общины.','أنفقتُ ما ورثتُه من مال لأبني شيئًا لمجتمعي.'],
  ['I lived in Fez, Morocco, in the 800s.','Men 800-yillarda Marokashning Fes shahrida yashaganman.','Я жила в Фесе (Марокко) в IX веке.','عشتُ في فاس بالمغرب في القرن التاسع.'],
  ['My sister Maryam also built a place of worship in Fez.','Singlim Maryam ham Fesda ibodat joyi qurdirgan.','Моя сестра Марьям тоже построила место для молитвы в Фесе.','وبنت أختي مريم أيضًا مكانًا للعبادة في فاس.'],
  ['I founded al-Qarawiyyin in 859; it grew into one of the oldest universities still teaching.','Men 859-yilda al-Qaraviyinga asos solganman; u hozir ham dars beradigan eng qadimiy universitetlardan biriga aylangan.','Я основала аль-Карауин в 859 году; он стал одним из старейших до сих пор действующих университетов.','أسّستُ القرويين سنة 859، فصارت من أقدم الجامعات التي ما زالت تُدرِّس.']]},
 {k:'sinan',c:'p',lv:1,st:'sinan',n:['Mimar Sinan','Meʼmor Sinon','Мимар Синан','المعمار سنان'],cl:[
  ['Before I designed buildings, I built bridges for the army.','Binolar loyihalashdan oldin men qoʻshin uchun koʻpriklar qurganman.','Прежде чем проектировать здания, я строил мосты для армии.','قبل أن أصمّم المباني، بنيتُ الجسور للجيش.'],
  ['I worked for three sultans for about fifty years.','Men uchta sulton uchun qariyb ellik yil ishlaganman.','Я около пятидесяти лет работал на трёх султанов.','عملتُ لثلاثة سلاطين نحو خمسين سنة.'],
  ['I called the Selimiye in Edirne my masterpiece.','Men Edirnadagi Salimiyani eng yaxshi asarim deb atadim.','Своим шедевром я называл Селимие в Эдирне.','عددتُ جامع السليمية في أدرنة أعظم أعمالي.'],
  ['I designed the Süleymaniye in Istanbul.','Men Istanbuldagi Sulaymoniyani loyihalaganman.','Я спроектировал Сулеймание в Стамбуле.','صمّمتُ جامع السليمانية في إسطنبول.'],
  ['I was the chief architect of the Ottoman Empire.','Men Usmonlilar saltanatining bosh meʼmori edim.','Я был главным архитектором Османской империи.','كنتُ كبير معماريي الدولة العثمانية.']]},
 {k:'haytham',c:'p',lv:1,n:['Ibn al-Haytham','Ibn al-Haysam','Ибн аль-Хайсам','ابن الهيثم'],cl:[
  ['I was born in Basra, Iraq, around 965.','Men taxminan 965-yilda Iroqning Basra shahrida tugʻilganman.','Я родился в Басре (Ирак) около 965 года.','وُلدتُ في البصرة بالعراق نحو سنة 965.'],
  ['I did most of my famous work in Cairo.','Mashhur ishlarimning koʻpini Qohirada qilganman.','Большую часть своих известных трудов я сделал в Каире.','أنجزتُ معظم أعمالي المشهورة في القاهرة.'],
  ['I tested ideas with careful experiments — an early scientific method.','Men gʻoyalarni puxta tajribalar bilan sinaganman — bu ilk ilmiy usul edi.','Я проверял идеи тщательными опытами — это был ранний научный метод.','اختبرتُ الأفكار بتجارب دقيقة، وهذا من أوائل المنهج العلمي.'],
  ['I studied light coming through a tiny hole into a dark room.','Men qorongʻi xonaga kichik teshikdan kiradigan yorugʻlikni oʻrgandim.','Я изучал свет, проходящий через крошечное отверстие в тёмную комнату.','درستُ الضوء الداخل من ثقب صغير إلى غرفة مظلمة.'],
  ['I showed that we see because light travels into our eyes. I wrote the Book of Optics.','Men yorugʻlik koʻzimizga kirgani uchun koʻrishimizni koʻrsatdim. «Optika kitobi»ni yozdim.','Я показал, что мы видим, потому что свет попадает в глаза. Я написал «Книгу оптики».','بيّنتُ أننا نرى لأن الضوء يدخل أعيننا، وكتبتُ «كتاب المناظر».']]},
 {k:'zahrawi',c:'p',lv:1,n:['Al-Zahrawi','Az-Zahraviy','Аз-Захрави','الزهراوي'],cl:[
  ['I lived in al-Andalus, near Córdoba, about a thousand years ago.','Men taxminan ming yil oldin Andalusda, Kordova yaqinida yashaganman.','Я жил в аль-Андалусе, недалеко от Кордовы, около тысячи лет назад.','عشتُ في الأندلس قرب قرطبة قبل نحو ألف سنة.'],
  ['I wrote a medical encyclopedia in 30 parts.','Men 30 qismdan iborat tibbiyot qomusini yozganman.','Я написал медицинскую энциклопедию из 30 частей.','كتبتُ موسوعة طبية في ثلاثين جزءًا.'],
  ['My book was translated into Latin and used in Europe.','Kitobim lotin tiliga tarjima qilinib, Yevropada qoʻllangan.','Мою книгу перевели на латынь и использовали в Европе.','تُرجم كتابي إلى اللاتينية واستُعمل في أوروبا.'],
  ['I drew pictures of more than 200 medical tools.','Men 200 dan ortiq tibbiy asbobning rasmini chizganman.','Я нарисовал более 200 медицинских инструментов.','رسمتُ أكثر من مئتي أداة طبية.'],
  ['People call me a father of modern surgery.','Odamlar meni zamonaviy jarrohlikning otasi deb atashadi.','Меня называют отцом современной хирургии.','يسمّيني الناس أبا الجراحة الحديثة.']]},
 {k:'jazari',c:'p',lv:1,n:['Al-Jazari','Al-Jazariy','Аль-Джазари','الجزري'],cl:[
  ['I worked for the Artuqid rulers in Diyarbakır, in today’s Turkey.','Men bugungi Turkiyadagi Diyorbakirda Artuqiy hukmdorlar uchun ishlaganman.','Я работал на правителей-артукидов в Диярбакыре, на территории нынешней Турции.','عملتُ لحكّام بني أرتق في ديار بكر بتركيا اليوم.'],
  ['I finished my book of machines in 1206.','Men mashinalar haqidagi kitobimni 1206-yilda tugatganman.','Свою книгу о машинах я закончил в 1206 году.','أتممتُ كتابي عن الآلات سنة 1206.'],
  ['I designed water-raising machines that used a crank.','Men tirsakli val bilan ishlaydigan suv koʻtaruvchi mashinalar yaratganman.','Я придумал водоподъёмные машины с коленчатым механизмом.','صمّمتُ آلات لرفع الماء تعمل بذراع التدوير.'],
  ['I drew every machine carefully so that others could build it.','Boshqalar qura olishi uchun har bir mashinani sinchiklab chizganman.','Я тщательно рисовал каждую машину, чтобы другие могли её построить.','رسمتُ كل آلة بعناية ليستطيع غيري بناءها.'],
  ['My famous Elephant Clock told the time using water.','Mening mashhur «Fil soati»m vaqtni suv yordamida koʻrsatgan.','Мои знаменитые «Часы-слон» показывали время с помощью воды.','ساعتي المشهورة «ساعة الفيل» كانت تقيس الوقت بالماء.']]},
 {k:'idrisi',c:'p',lv:2,n:['Al-Idrisi','Al-Idrisiy','Аль-Идриси','الإدريسي'],cl:[
  ['I was born in Ceuta, North Africa, around 1100.','Men taxminan 1100-yilda Shimoliy Afrikadagi Seuta shahrida tugʻilganman.','Я родился в Сеуте, в Северной Африке, около 1100 года.','وُلدتُ في سبتة بشمال إفريقيا نحو سنة 1100.'],
  ['I worked at the court of King Roger II of Sicily.','Men Sitsiliya qiroli Rojer II saroyida ishlaganman.','Я работал при дворе короля Сицилии Рожера II.','عملتُ في بلاط ملك صقلية روجر الثاني.'],
  ['I asked many travellers about far lands and checked their reports against each other.','Men koʻp sayyohlardan uzoq yurtlar haqida soʻrab, ularning gaplarini bir-biri bilan solishtirganman.','Я расспрашивал многих путешественников о дальних странах и сверял их рассказы друг с другом.','سألتُ كثيرًا من المسافرين عن البلاد البعيدة وقارنتُ أخبارهم بعضها ببعض.'],
  ['On my map, south is at the top.','Mening xaritamda janub tepada joylashgan.','На моей карте юг находится сверху.','في خريطتي يكون الجنوب في الأعلى.'],
  ['I made a famous world map and book in 1154.','Men 1154-yilda mashhur dunyo xaritasi va kitobini yaratganman.','В 1154 году я создал знаменитую карту мира и книгу к ней.','صنعتُ سنة 1154 خريطة للعالم وكتابًا مشهورين.']]},
 {k:'khaldun',c:'p',lv:2,n:['Ibn Khaldun','Ibn Xaldun','Ибн Хальдун','ابن خلدون'],cl:[
  ['I met Amir Temur outside Damascus in 1401.','Men 1401-yilda Damashq yonida Amir Temur bilan uchrashganman.','В 1401 году я встретился с Амиром Темуром у стен Дамаска.','التقيتُ الأمير تيمور خارج دمشق سنة 1401.'],
  ['I was born in Tunis in 1332.','Men 1332-yilda Tunisda tugʻilganman.','Я родился в Тунисе в 1332 году.','وُلدتُ في تونس سنة 1332.'],
  ['I worked as a judge in Cairo.','Men Qohirada qozi boʻlib ishlaganman.','Я работал судьёй в Каире.','عملتُ قاضيًا في القاهرة.'],
  ['I said historians must check reports with reason, not just copy them.','Men tarixchilar xabarlarni koʻr-koʻrona koʻchirmay, aql bilan tekshirishi kerak, degandim.','Я говорил, что историк должен проверять сообщения разумом, а не просто переписывать.','قلتُ إن على المؤرخ أن يمحّص الأخبار بالعقل لا أن ينقلها فقط.'],
  ['I wrote the Muqaddimah, about why states rise and fall.','Men davlatlar nega yuksalib, nega qulashini tushuntiruvchi «Muqaddima»ni yozganman.','Я написал «Мукаддиму» — о том, почему государства возвышаются и падают.','كتبتُ «المقدمة» عن أسباب قيام الدول وسقوطها.']]},
 {k:'farghani',c:'p',lv:2,n:['Al-Farghani','Ahmad al-Fargʻoniy','Аль-Фаргани','الفرغاني'],cl:[
  ['In 861 I oversaw building a Nilometer to measure the Nile in Cairo.','861-yilda Qohirada Nil suvini oʻlchaydigan inshoot qurilishiga boshchilik qildim.','В 861 году я руководил строительством ниломера в Каире.','أشرفتُ سنة 861 على بناء مقياس النيل في القاهرة.'],
  ['I worked as an astronomer in Baghdad in the 800s.','Men 800-yillarda Bagʻdodda astronom boʻlib ishlaganman.','В IX веке я работал астрономом в Багдаде.','عملتُ فلكيًا في بغداد في القرن التاسع.'],
  ['My book on the stars was read in Europe, where they called me Alfraganus.','Yulduzlar haqidagi kitobim Yevropada oʻqilgan, u yerda meni Alfraganus deb atashgan.','Мою книгу о звёздах читали в Европе, где меня звали Альфраганусом.','قُرئ كتابي في النجوم في أوروبا، وسمّوني هناك «ألفراغانوس».'],
  ['I wrote about the size of the Earth.','Men Yerning kattaligi haqida yozganman.','Я писал о размерах Земли.','كتبتُ عن حجم الأرض.'],
  ['My name comes from the Fergana Valley.','Mening ismim Fargʻona vodiysidan olingan.','Моё имя происходит от Ферганской долины.','اسمي مأخوذ من وادي فرغانة.']]},
 {k:'navoi',c:'p',lv:1,n:['Alisher Navoi','Alisher Navoiy','Алишер Навои','علي شير نوائي'],cl:[
  ['I lived in Herat and paid for schools, hospitals and bridges.','Men Hirotda yashab, maktablar, shifoxonalar va koʻpriklar qurdirganman.','Я жил в Герате и строил на свои средства школы, больницы и мосты.','عشتُ في هراة وبنيتُ مدارس ومستشفيات وجسورًا.'],
  ['I wrote a book comparing two languages, Turkic and Persian.','Men turkiy va forsiy ikki tilni qiyoslovchi kitob yozganman.','Я написал книгу, в которой сравнил два языка — тюркский и персидский.','كتبتُ كتابًا أقارن فيه بين لغتين: التركية والفارسية.'],
  ['I wrote five long story-poems called the Khamsa.','Men «Xamsa» deb ataluvchi beshta katta dostonni yozganman.','Я написал пять больших поэм — «Хамсу».','كتبتُ خمس قصائد قصصية طويلة تُسمّى «الخمسة».'],
  ['I wrote in Chagatai Turkic, the old form of Uzbek.','Men oʻzbek tilining qadimgi shakli — chigʻatoy turkiysida yozganman.','Я писал на чагатайском — старой форме узбекского языка.','كتبتُ بالتركية الجغتائية، الصورة القديمة للأوزبكية.'],
  ['A city and a region of Uzbekistan carry my name.','Oʻzbekistonning bir shahri va viloyati mening nomim bilan atalgan.','Город и область в Узбекистане носят моё имя.','تحمل مدينة وولاية في أوزبكستان اسمي.']]},
 // ---- places ----
 {k:'nafis',c:'p',lv:1,n:['Ibn al-Nafis','Ibn an-Nafis','Ибн ан-Нафис','ابن النفيس'],cl:[
  ['I gave my house and my library to a hospital.','Men uyimni va kutubxonamni shifoxonaga vaqf qilganman.','Я завещал свой дом и библиотеку больнице.','أوقفتُ بيتي ومكتبتي على مستشفى.'],
  ['I was born near Damascus around 1213.','Men taxminan 1213-yilda Damashq yaqinida tugʻilganman.','Я родился недалеко от Дамаска около 1213 года.','وُلدتُ قرب دمشق نحو سنة 1213.'],
  ['I was the head doctor of the great Mansuri hospital in Cairo.','Men Qohiradagi katta Mansuriy shifoxonasining bosh tabibi boʻlganman.','Я был главным врачом большой больницы аль-Мансури в Каире.','كنتُ رئيس الأطباء في البيمارستان المنصوري الكبير بالقاهرة.'],
  ['I said the wall in the middle of the heart is solid, with no hidden holes.','Men yurak oʻrtasidagi devor qattiq, unda yashirin teshiklar yoʻq, dedim.','Я сказал, что стенка посередине сердца сплошная и в ней нет скрытых отверстий.','قلتُ إن الجدار في وسط القلب مصمت ليس فيه ثقوب خفية.'],
  ['I described how blood travels from the heart to the lungs and back.','Men qon yurakdan oʻpkaga va yana orqaga qanday oqishini tasvirlaganman.','Я описал, как кровь идёт от сердца к лёгким и обратно.','وصفتُ كيف ينتقل الدم من القلب إلى الرئتين ثم يعود.']]},
 {k:'kindi',c:'p',lv:2,n:['Al-Kindi','Al-Kindiy','Аль-Кинди','الكندي'],cl:[
  ['I wrote about maths, medicine, light — and even about making swords.','Men matematika, tibbiyot, yorugʻlik va hatto qilich yasash haqida yozganman.','Я писал о математике, медицине, свете и даже о том, как делать мечи.','كتبتُ في الرياضيات والطب والضوء، بل وفي صناعة السيوف.'],
  ['I was born in Kufa, Iraq, around 801.','Men taxminan 801-yilda Iroqning Kufa shahrida tugʻilganman.','Я родился в Куфе (Ирак) около 801 года.','وُلدتُ في الكوفة بالعراق نحو سنة 801.'],
  ['I worked in Baghdad with the translators of the House of Wisdom.','Men Bagʻdodda «Bayt al-hikma» tarjimonlari bilan ishlaganman.','Я работал в Багдаде вместе с переводчиками Дома мудрости.','عملتُ في بغداد مع مترجمي بيت الحكمة.'],
  ['People called me “the philosopher of the Arabs”.','Odamlar meni «arablar faylasufi» deb atashgan.','Меня называли «философом арабов».','لقّبني الناس «فيلسوف العرب».'],
  ['I wrote the oldest known book on breaking secret codes by counting letters.','Men harflarni sanash orqali maxfiy yozuvlarni ochish haqidagi eng qadimgi maʼlum kitobni yozganman.','Я написал древнейшую известную книгу о взломе шифров с помощью подсчёта букв.','كتبتُ أقدم كتاب معروف في كسر الشيفرات بعدّ الحروف.']]},
 {k:'fez',c:'l',lv:0,n:['Fez','Fes','Фес','فاس'],cl:[
  ['Fatima al-Fihri’s family came to me from Kairouan.','Fotima al-Fihriyaning oilasi menga Qayrovondan kelgan.','Семья Фатимы аль-Фихри переселилась ко мне из Кайруана.','جاءت أسرة فاطمة الفهرية إليّ من القيروان.'],
  ['My old city has thousands of narrow lanes, and donkeys still carry goods there.','Eski shahrimda minglab tor koʻchalar bor, u yerda hali ham eshaklar yuk tashiydi.','В моём старом городе тысячи узких улочек, и там до сих пор грузы возят на осликах.','في مدينتي القديمة آلاف الأزقّة الضيقة، وما زالت الحمير تحمل البضائع فيها.'],
  ['Ibn Battuta told the story of his travels to the Sultan here.','Ibn Battuta oʻz sayohatlari haqida shu yerda Sultonga hikoya qilib bergan.','Здесь Ибн Баттута рассказал султану о своих путешествиях.','هنا حكى ابن بطوطة قصة رحلاته للسلطان.'],
  ['Al-Qarawiyyin, one of the oldest universities still teaching, is here.','Hozir ham dars beradigan eng qadimiy universitetlardan biri — al-Qaraviyin shu yerda.','Здесь находится аль-Карауин — один из старейших действующих университетов.','هنا جامعة القرويين، من أقدم الجامعات التي ما زالت تُدرِّس.'],
  ['I am an old city in Morocco.','Men Marokashdagi qadimiy shaharman.','Я — старинный город в Марокко.','أنا مدينة قديمة في المغرب.']]},
 {k:'cairo',c:'l',lv:1,n:['Cairo','Qohira','Каир','القاهرة'],cl:[
  ['The Nilometer on Roda Island measured my river’s floods.','Roda orolidagi Nilometr daryomning toshqinlarini oʻlchagan.','Ниломер на острове Рода измерял разливы моей реки.','كان مقياس النيل في جزيرة الروضة يقيس فيضان نهري.'],
  ['Ibn Khaldun worked as a judge here.','Ibn Xaldun shu yerda qozi boʻlib ishlagan.','Здесь Ибн Хальдун работал судьёй.','عمل ابن خلدون هنا قاضيًا.'],
  ['Al-Azhar has taught students here since the 900s.','Al-Azhar bu yerda 900-yillardan beri talabalarga dars bermoqda.','Аль-Азхар учит здесь студентов с X века.','يُدرِّس الأزهر الطلاب هنا منذ القرن العاشر.'],
  ['The great pyramids stand near me, at Giza.','Buyuk ehromlar yaqinimda, Gizada turibdi.','Рядом со мной, в Гизе, стоят великие пирамиды.','تقف الأهرامات الكبرى قربي في الجيزة.'],
  ['I am the capital of Egypt, on the River Nile.','Men Misrning poytaxtiman, Nil daryosi boʻyida joylashganman.','Я — столица Египта на реке Нил.','أنا عاصمة مصر على نهر النيل.']]},
 {k:'samarkand',c:'l',lv:0,n:['Samarkand','Samarqand','Самарканд','سمرقند'],cl:[
  ['Paper-making spread from me to the rest of the Muslim world in the 700s.','700-yillarda qogʻoz ishlab chiqarish mendan butun musulmon olamiga tarqalgan.','В VIII веке от меня изготовление бумаги распространилось по всему мусульманскому миру.','انتشرت صناعة الورق مني إلى بقية العالم الإسلامي في القرن الثامن.'],
  ['I was a big stop on the Silk Road.','Men Buyuk Ipak yoʻlining katta bekati edim.','Я был большой остановкой на Великом шёлковом пути.','كنتُ محطة كبيرة على طريق الحرير.'],
  ['Ulugh Beg’s observatory stood on a hill here.','Ulugʻbek rasadxonasi shu yerdagi tepalikda turgan.','Здесь на холме стояла обсерватория Улугбека.','كان مرصد أولغ بيك على تلّ هنا.'],
  ['My Registan square has three madrasas.','Mening Registon maydonimda uchta madrasa bor.','На моей площади Регистан стоят три медресе.','في ساحتي ريجستان ثلاث مدارس.'],
  ['I was Amir Temur’s capital, in today’s Uzbekistan.','Men bugungi Oʻzbekistondagi Amir Temurning poytaxti edim.','Я был столицей Амира Темура, в нынешнем Узбекистане.','كنتُ عاصمة الأمير تيمور، في أوزبكستان اليوم.']]},
 {k:'bukhara',c:'l',lv:0,n:['Bukhara','Buxoro','Бухара','بخارى'],cl:[
  ['My Ark fortress has stood for more than a thousand years.','Mening Ark qalʼam ming yildan ortiq vaqtdan beri turibdi.','Моя крепость Арк стоит больше тысячи лет.','قلعتي «الأرك» قائمة منذ أكثر من ألف سنة.'],
  ['My Kalyan Minaret was built in 1127.','Mening Minorai Kalonim 1127-yilda qurilgan.','Мой минарет Калян построен в 1127 году.','بُنيت منارتي «كاليان» سنة 1127.'],
  ['Under the Samanids I was a great city of books and learning.','Somoniylar davrida men kitob va ilmning buyuk shahri edim.','При Саманидах я был великим городом книг и знаний.','كنتُ في عهد السامانيين مدينة عظيمة للكتب والعلم.'],
  ['Imam al-Bukhari was born here.','Imom al-Buxoriy shu yerda tugʻilgan.','Здесь родился имам аль-Бухари.','وُلد الإمام البخاري هنا.'],
  ['I am an Uzbek city famous for the Lyabi-Hauz pool.','Men Labi Hovuz bilan mashhur oʻzbek shahriman.','Я узбекский город, знаменитый прудом Ляби-Хауз.','أنا مدينة أوزبكية مشهورة ببركة «لب حوض».']]},
 {k:'khiva',c:'l',lv:1,n:['Khiva','Xiva','Хива','خيوة'],cl:[
  ['In later centuries I was the capital of a khanate.','Keyingi asrlarda men xonlik poytaxti boʻlganman.','В более поздние века я был столицей ханства.','كنتُ في القرون المتأخرة عاصمة خانية.'],
  ['My short, wide Kalta Minor minaret was never finished.','Mening kalta va keng Kalta Minor minoram hech qachon qurib bitkazilmagan.','Мой короткий и широкий минарет Кальта-Минар так и не достроили.','مئذنتي القصيرة العريضة «كالتا منار» لم تكتمل قط.'],
  ['My inner town, Itchan Kala, is inside thick mud-brick walls.','Mening ichki shahrim — Ichan qalʼa qalin xom gʻisht devorlar ichida.','Мой внутренний город Ичан-Кала окружён толстыми глинобитными стенами.','مدينتي الداخلية «إيتشان قلعة» محاطة بأسوار سميكة من الطوب اللَّبِن.'],
  ['In 1990 I became the first place in Uzbekistan on the UNESCO World Heritage list.','1990-yilda men YUNESKO Jahon merosi roʻyxatiga kiritilgan Oʻzbekistondagi birinchi joy boʻldim.','В 1990 году я стал первым местом Узбекистана в списке Всемирного наследия ЮНЕСКО.','صرتُ سنة 1990 أول موقع في أوزبكستان على قائمة التراث العالمي لليونسكو.'],
  ['I am a walled city in Khorezm, Uzbekistan.','Men Oʻzbekistonning Xorazm viloyatidagi devorli shaharman.','Я город-крепость в Хорезме, Узбекистан.','أنا مدينة مسوّرة في خوارزم بأوزبكستان.']]},
 {k:'baghdad',c:'l',lv:0,n:['Baghdad','Bagʻdod','Багдад','بغداد'],cl:[
  ['I was first built as a round city.','Men dastlab doira shaklidagi shahar sifatida qurilganman.','Сначала меня построили круглым городом.','بُنيتُ أول الأمر مدينةً مستديرة.'],
  ['The Abbasids founded me in 762.','Meni 762-yilda Abbosiylar barpo etgan.','Меня основали Аббасиды в 762 году.','أسّسني العباسيون سنة 762.'],
  ['The House of Wisdom was here.','«Bayt al-hikma» shu yerda edi.','Здесь находился Дом мудрости.','كان «بيت الحكمة» هنا.'],
  ['The Tigris River flows through me.','Mening oʻrtamdan Dajla daryosi oqib oʻtadi.','Через меня течёт река Тигр.','يجري نهر دجلة في وسطي.'],
  ['I am the capital of Iraq.','Men Iroq poytaxtiman.','Я столица Ирака.','أنا عاصمة العراق.']]},
 {k:'cordoba',c:'l',lv:1,n:['Córdoba','Kordova','Кордова','قرطبة'],cl:[
  ['In the 900s I was one of the biggest cities in Europe.','900-yillarda men Yevropaning eng katta shaharlaridan biri edim.','В X веке я был одним из крупнейших городов Европы.','كنتُ في القرن العاشر من أكبر مدن أوروبا.'],
  ['The surgeon al-Zahrawi lived near me.','Jarroh az-Zahraviy mening yonimda yashagan.','Рядом со мной жил хирург аз-Захрави.','عاش الجرّاح الزهراوي قربي.'],
  ['My great mosque has rows of red-and-white striped arches.','Mening katta masjidimda qizil-oq yoʻl-yoʻl ravoqlar qatorlari bor.','В моей большой мечети ряды красно-белых полосатых арок.','في جامعي الكبير صفوف من الأقواس المخططة بالأحمر والأبيض.'],
  ['I was the capital of al-Andalus.','Men Andalusning poytaxti edim.','Я был столицей аль-Андалуса.','كنتُ عاصمة الأندلس.'],
  ['I am a city in southern Spain.','Men Ispaniya janubidagi shaharman.','Я город на юге Испании.','أنا مدينة في جنوب إسبانيا.']]},
 {k:'timbuktu',c:'l',lv:1,n:['Timbuktu','Timbuktu','Тимбукту','تمبكتو'],cl:[
  ['Salt traders and gold traders met here.','Bu yerda tuz va oltin savdogarlari uchrashgan.','Здесь встречались торговцы солью и золотом.','كان تجّار الملح وتجّار الذهب يلتقون هنا.'],
  ['My Sankore madrasa taught many students.','Mening Sankore madrasam koʻp talabalarga dars bergan.','Моё медресе Санкоре обучало многих студентов.','علّمت مدرستي «سنكوري» طلابًا كثيرين.'],
  ['Families here still keep thousands of old handwritten books.','Bu yerdagi oilalar hozir ham minglab qadimiy qoʻlyozma kitoblarni saqlaydi.','Семьи здесь до сих пор хранят тысячи старинных рукописных книг.','ما زالت الأسر هنا تحفظ آلاف الكتب المخطوطة القديمة.'],
  ['I am near the Niger River, at the edge of the Sahara.','Men Niger daryosi yaqinida, Sahroi Kabir chekkasidaman.','Я у реки Нигер, на краю Сахары.','أنا قرب نهر النيجر على طرف الصحراء الكبرى.'],
  ['I am a famous city of learning in Mali.','Men Malidagi mashhur ilm shahriman.','Я знаменитый город науки в Мали.','أنا مدينة علم مشهورة في مالي.']]},
 {k:'alhambra',c:'l',lv:2,n:['The Alhambra','Alhambra','Альгамбра','قصر الحمراء'],cl:[
  ['Water runs through channels in my courtyards.','Mening hovlilarimda ariqchalardan suv oqadi.','По каналам в моих дворах течёт вода.','يجري الماء في قنوات داخل أفنيتي.'],
  ['My walls are covered with carved writing and patterns.','Devorlarim oʻyma yozuvlar va naqshlar bilan qoplangan.','Мои стены покрыты резными надписями и узорами.','جدراني مغطاة بالكتابات والزخارف المنقوشة.'],
  ['The Nasrid rulers built me.','Meni Nasriylar hukmdorlari qurgan.','Меня построили правители Насриды.','بناني حكّام بني نصر.'],
  ['My Arabic name means “the red one”.','Mening arabcha nomim «qizil» degan maʼnoni anglatadi.','Моё арабское имя значит «красная».','اسمي العربي يعني «الحمراء».'],
  ['I am a palace and fortress on a hill in Granada, Spain.','Men Ispaniyaning Granada shahridagi tepalikda turgan saroy va qalʼaman.','Я дворец и крепость на холме в Гранаде, Испания.','أنا قصر وحصن على تلّ في غرناطة بإسبانيا.']]},
 {k:'istanbul',c:'l',lv:0,n:['Istanbul','Istanbul','Стамбул','إسطنبول'],cl:[
  ['Mimar Sinan built many of my buildings.','Meʼmor Sinon mening koʻp binolarimni qurgan.','Мимар Синан построил многие мои здания.','بنى المعمار سنان كثيرًا من مبانيّ.'],
  ['I became the Ottoman capital in 1453.','Men 1453-yilda Usmonlilar poytaxtiga aylanganman.','В 1453 году я стал столицей Османов.','صرتُ عاصمة العثمانيين سنة 1453.'],
  ['The Bosphorus strait runs through me.','Mening oʻrtamdan Bosfor boʻgʻozi oʻtadi.','Через меня проходит пролив Босфор.','يمرّ مضيق البوسفور في وسطي.'],
  ['I was once called Constantinople.','Bir vaqtlar meni Konstantinopol deb atashgan.','Когда-то меня называли Константинополем.','كان اسمي قديمًا القسطنطينية.'],
  ['I am Turkey’s biggest city, on two continents.','Men ikki qitʼada joylashgan, Turkiyaning eng katta shahriman.','Я самый большой город Турции, на двух континентах.','أنا أكبر مدن تركيا، وأقع على قارتين.']]},
 // ---- inventions & ideas ----
 {k:'astrolabe',c:'i',lv:0,n:['The astrolabe','Usturlob','Астролябия','الأسطرلاب'],cl:[
  ['Muslim makers made me out of brass with fine engraving.','Musulmon ustalar meni nozik oʻymakorlik bilan jezdan yasashgan.','Мусульманские мастера делали меня из латуни с тонкой гравировкой.','صنعني الصنّاع المسلمون من النحاس الأصفر بنقش دقيق.'],
  ['I am a flat disc with a star map that turns.','Men aylanadigan yulduzlar xaritasi bor yassi diskman.','Я плоский диск с вращающейся картой звёзд.','أنا قرص مسطّح عليه خريطة نجوم تدور.'],
  ['Travellers used me to tell the time from the sun and stars.','Sayyohlar men yordamida quyosh va yulduzlarga qarab vaqtni bilishgan.','Путешественники узнавали со мной время по солнцу и звёздам.','استعملني المسافرون لمعرفة الوقت من الشمس والنجوم.'],
  ['I helped work out prayer times and the qibla direction.','Men namoz vaqtlari va qibla yoʻnalishini aniqlashga yordam berganman.','Я помогал определять время молитв и направление киблы.','ساعدتُ على حساب أوقات الصلاة واتجاه القبلة.'],
  ['My name comes from Greek words meaning “star-taker”.','Mening nomim yunoncha «yulduz oluvchi» degan soʻzlardan kelgan.','Моё название происходит от греческих слов «берущий звёзды».','اسمي مأخوذ من كلمات يونانية تعني «آخذ النجوم».']]},
 {k:'algebra',c:'i',lv:0,n:['Algebra','Algebra','Алгебра','الجبر'],cl:[
  ['I keep two sides balanced so they stay equal.','Men ikki tomonni teng saqlab, muvozanatda tutaman.','Я держу две стороны в равновесии, чтобы они оставались равными.','أُبقي الطرفين متوازنين ليظلّا متساويين.'],
  ['I help you find an unknown number.','Men nomaʼlum sonni topishga yordam beraman.','Я помогаю найти неизвестное число.','أساعدك على إيجاد العدد المجهول.'],
  ['Long ago I helped people share inheritance and measure land fairly.','Qadimda men odamlarga merosni boʻlish va yerni adolatli oʻlchashda yordam berganman.','Давным-давно я помогала людям делить наследство и честно мерить землю.','ساعدتُ الناس قديمًا على قسمة الميراث وقياس الأرض بالعدل.'],
  ['My name comes from the Arabic word al-jabr, “restoring”.','Mening nomim arabcha «al-jabr» — «tiklash» soʻzidan kelgan.','Моё имя происходит от арабского «аль-джабр» — «восстановление».','اسمي من الكلمة العربية «الجبر» أي الإصلاح والإكمال.'],
  ['Al-Khwarizmi wrote the first big book about me.','Men haqimdagi birinchi katta kitobni al-Xorazmiy yozgan.','Первую большую книгу обо мне написал аль-Хорезми.','كتب الخوارزمي أول كتاب كبير عنّي.']]},
 {k:'paper',c:'i',lv:0,n:['Paper-making','Qogʻoz ishlab chiqarish','Изготовление бумаги','صناعة الورق'],cl:[
  ['I was made from old linen rags and plant fibres.','Meni eski zigʻir latta va oʻsimlik tolalaridan yasashgan.','Меня делали из старого льняного тряпья и растительных волокон.','كنتُ أُصنع من خِرَق الكتّان القديمة وألياف النبات.'],
  ['I came to the Muslim world from China.','Men musulmon olamiga Xitoydan kelganman.','Я пришло в мусульманский мир из Китая.','جئتُ إلى العالم الإسلامي من الصين.'],
  ['One of my first mills in Baghdad opened around the year 794.','Bagʻdoddagi ilk ustaxonalarimdan biri taxminan 794-yilda ochilgan.','Одна из первых моих мастерских в Багдаде открылась около 794 года.','افتُتح أحد أوائل مصانعي في بغداد نحو سنة 794.'],
  ['Samarkand became famous for me in the 700s.','700-yillarda Samarqand men tufayli mashhur boʻlgan.','В VIII веке Самарканд прославился благодаря мне.','اشتهرت سمرقند بي في القرن الثامن.'],
  ['Because of me, books became much cheaper to make.','Men tufayli kitob yasash ancha arzonlashgan.','Благодаря мне книги стали гораздо дешевле.','بفضلي صار صنع الكتب أرخص بكثير.']]},
 {k:'eclock',c:'i',lv:1,n:['The Elephant Clock','Fil soati','Часы-слон','ساعة الفيل'],cl:[
  ['Inside me, a bowl slowly sank in water.','Mening ichimda bir kosacha suvga sekin choʻkardi.','Внутри меня в воде медленно тонула чаша.','في داخلي وعاء يغوص في الماء ببطء.'],
  ['Every half hour a small ball dropped and made a sound.','Har yarim soatda kichik shar tushib, ovoz chiqarardi.','Каждые полчаса падал маленький шарик и раздавался звук.','كل نصف ساعة تسقط كرة صغيرة فتُحدث صوتًا.'],
  ['My design mixed ideas from India, Persia, Egypt and China.','Mening tuzilishimda Hindiston, Fors, Misr va Xitoy gʻoyalari birlashgan.','В моей конструкции соединились идеи Индии, Персии, Египта и Китая.','جمع تصميمي أفكارًا من الهند وفارس ومصر والصين.'],
  ['I was drawn in a book of machines in 1206.','Men 1206-yilda mashinalar kitobida chizilganman.','Меня нарисовали в книге о машинах в 1206 году.','رُسمتُ في كتاب للآلات سنة 1206.'],
  ['I am al-Jazari’s water clock, shaped like a big animal carrying a tower.','Men al-Jazariyning minora koʻtargan katta hayvon shaklidagi suv soatiman.','Я водяные часы аль-Джазари в виде большого животного с башней на спине.','أنا ساعة الجزري المائية على هيئة حيوان كبير يحمل برجًا.']]},
 {k:'bimaristan',c:'i',lv:1,n:['The hospital (bimaristan)','Bimoriston (shifoxona)','Бимаристан (больница)','البيمارستان'],cl:[
  ['Patients were treated free of charge, rich or poor.','Bemorlar boy-kambagʻal demay tekin davolangan.','Больных лечили бесплатно — и богатых, и бедных.','كان المرضى يُعالَجون مجانًا، أغنياء وفقراء.'],
  ['I had separate wards for different illnesses.','Menda turli kasalliklar uchun alohida boʻlimlar bor edi.','У меня были отдельные палаты для разных болезней.','كانت لديّ أقسام منفصلة لأمراض مختلفة.'],
  ['Young doctors trained inside me with their teachers.','Yosh shifokorlar ustozlari bilan mening ichimda tahsil olgan.','Молодые врачи учились во мне вместе с учителями.','تدرّب الأطباء الشباب فيّ مع أساتذتهم.'],
  ['One famous example is the Nuri in Damascus, from 1154.','Mashhur namunalarimdan biri — Damashqdagi Nuriy (1154).','Один знаменитый пример — Нури в Дамаске, 1154 год.','من أشهر أمثلتي «البيمارستان النوري» في دمشق سنة 1154.'],
  ['My Persian name means “a place for the sick”.','Mening forscha nomim «bemorlar joyi» degani.','Моё персидское название значит «место для больных».','اسمي الفارسي يعني «مكان المرضى».']]},
 {k:'windmill',c:'i',lv:2,n:['The windmill','Shamol tegirmoni','Ветряная мельница','طاحونة الهواء'],cl:[
  ['I was first described in Sistan, on the border of Iran and Afghanistan.','Men haqimda ilk bor Eron va Afgʻoniston chegarasidagi Seyistonda yozilgan.','Меня впервые описали в Систане, на границе Ирана и Афганистана.','وُصفتُ أول مرة في سجستان على حدود إيران وأفغانستان.'],
  ['My sails turned around a pole that stood straight up.','Mening qanotlarim tik turgan oʻq atrofida aylangan.','Мои лопасти вращались вокруг вертикального столба.','كانت أشرعتي تدور حول عمود قائم.'],
  ['I needed the strong, steady winds of that region.','Menga oʻsha yurtning kuchli va doimiy shamollari kerak edi.','Мне были нужны сильные постоянные ветры того края.','كنتُ أحتاج رياح تلك المنطقة القوية الدائمة.'],
  ['I ground grain into flour and pumped water.','Men donni unga aylantirib, suv chiqarganman.','Я молола зерно в муку и качала воду.','طحنتُ الحبوب دقيقًا ورفعتُ الماء.'],
  ['The wind turns me.','Meni shamol aylantiradi.','Меня вращает ветер.','الريح هي التي تديرني.']]},
 {k:'obscura',c:'i',lv:2,n:['The camera obscura','Qorongʻi xona (kamera obskura)','Камера-обскура','الغرفة المظلمة'],cl:[
  ['I need a dark room or a closed box.','Menga qorongʻi xona yoki yopiq quti kerak.','Мне нужна тёмная комната или закрытый ящик.','أحتاج غرفة مظلمة أو صندوقًا مغلقًا.'],
  ['A tiny hole lets the light in.','Kichik teshik yorugʻlikni ichkariga kiritadi.','Свет проходит внутрь через крошечное отверстие.','ثقب صغير يُدخل الضوء.'],
  ['I show the world outside upside down.','Men tashqi dunyoni teskari koʻrsataman.','Я показываю мир снаружи вверх ногами.','أُظهر العالم الخارجي مقلوبًا.'],
  ['Ibn al-Haytham studied me carefully.','Ibn al-Haysam meni sinchiklab oʻrgangan.','Ибн аль-Хайсам внимательно изучал меня.','درسني ابن الهيثم بعناية.'],
  ['My Latin name means “dark room”.','Mening lotincha nomim «qorongʻi xona» degani.','Моё латинское название значит «тёмная комната».','اسمي اللاتيني يعني «الغرفة المظلمة».']]},
 {k:'numerals',c:'i',lv:1,n:['The digits 0–9','0–9 raqamlari','Цифры 0–9','الأرقام من 0 إلى 9'],cl:[
  ['My story began in India.','Mening tarixim Hindistonda boshlangan.','Моя история началась в Индии.','بدأت قصتي في الهند.'],
  ['Muslim scholars carried me west to Europe.','Musulmon olimlar meni gʻarbga, Yevropaga olib borishgan.','Мусульманские учёные принесли меня на запад, в Европу.','حملني العلماء المسلمون غربًا إلى أوروبا.'],
  ['I use place value, so a 1 can mean one, ten or a hundred.','Menda xona qiymati bor: 1 bir, oʻn yoki yuz boʻlishi mumkin.','У меня есть разряды, поэтому 1 может значить один, десять или сто.','أعتمد على القيمة المنزلية، فقد يعني الرقم 1 واحدًا أو عشرة أو مئة.'],
  ['Al-Khwarizmi wrote a book on how to calculate with me.','Al-Xorazmiy men bilan qanday hisoblashni oʻrgatuvchi kitob yozgan.','Аль-Хорезми написал книгу о том, как со мной считать.','كتب الخوارزمي كتابًا في الحساب بي.'],
  ['You use me every day: I am the ten digits we write numbers with.','Siz meni har kuni ishlatasiz: men sonlarni yozadigan oʻnta raqamman.','Ты пользуешься мной каждый день: я десять знаков, которыми пишут числа.','تستعملني كل يوم: أنا الرموز العشرة التي نكتب بها الأعداد.']]}];
// cover art exists only for some story ids
const whoami_CV=new Set(['ibnsina','khwarizmi','battuta','bukhari','fatima-fihri','sinan']);
const whoami_C={p:['Who am I?','Men kimman?','Кто я?','من أنا؟'],l:['Where am I?','Men qayerman?','Что это за место?','أين أنا؟'],i:['What am I?','Men nimaman?','Что я такое?','ما أنا؟']};
G('whoami',{title:'Who Am I?',subj:'History',ages:[8,15],
 desc:'Clues appear one at a time, hardest first: guess the scholar, place or invention. Fewer clues, more points.',
 t4:{en:'Who Am I?',uz:'Men kimman?',ru:'Кто я?',ar:'من أنا؟'},
 d4:{en:'Clues appear one at a time, hardest first: guess the scholar, place or invention. Fewer clues, more points.',uz:'Ishoralar birma-bir ochiladi, eng qiyini birinchi: olim, joy yoki ixtironi toping. Ishora qancha kam boʻlsa, ball shuncha koʻp.',ru:'Подсказки открываются по одной, сначала самые трудные: угадай учёного, место или изобретение. Чем меньше подсказок, тем больше очков.',ar:'تظهر الأدلة واحدًا تلو الآخر، الأصعب أولًا: خمّن العالِم أو المكان أو الاختراع. أدلة أقل، نقاط أكثر.'},
 run(ctx){
 css('wacss',`.waw{max-width:720px;margin:0 auto}.wahd{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.wachip{display:inline-block;padding:4px 12px;border-radius:20px;background:var(--soft);border:1px solid var(--line);font-weight:900}
 .wacl{list-style:none;padding:0;margin:12px 0;display:grid;gap:8px;counter-reset:c}.wacl li{counter-increment:c;display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:16px;background:var(--card);border:2px solid var(--line);font-size:17px;line-height:1.4}
 .wacl li::before{content:counter(c);flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--soft);font-weight:900;font-size:14px}.wacl li.new{border-color:var(--brass);animation:wain .35s}@keyframes wain{from{opacity:0;transform:translateY(-6px)}}
 .wacl li.lock{color:var(--mut);border-style:dashed;background:transparent}.wapts{font-weight:900;color:var(--brass)}.wabtns{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:8px 0}
 .wareveal{display:flex;gap:14px;align-items:center;padding:12px;border-radius:18px;background:var(--soft);margin-top:12px}.wareveal img{width:84px;height:84px;object-fit:cover;border-radius:14px;flex:none}`);
 const p=ctx.p,lang=curLang(),T=whoami_t,tr=tier(ctx,3);
 const nOpt=[3,4,4][tr],start0=tr===0?2:1;// tier 0 shows 2 clues and 3 choices; later 1 clue and 4 choices from harder subjects
 const pool=whoami_S.filter(s=>s.lv<=tr);
 const nextS=()=>{p.waQ=(p.waQ||[]).filter(k=>pool.some(s=>s.k===k));if(!p.waQ.length)p.waQ=shuffle(pool.map(s=>s.k));const k=p.waQ.shift();save();return pool.find(s=>s.k===k)};
 function round(){
  const s=nextS();let k=start0,done=false;
  const ask=()=>{done=true;draw();const host=$('#waq',ctx.el);
   const same=shuffle(whoami_S.filter(x=>x.c===s.c&&x!==s&&(tr===2||x.lv<=Math.max(1,tr)))).slice(0,nOpt-1),opts=shuffle([s,...same]);
   const it={q:whoami_la(whoami_C[s.c]),lang,olang:lang,o:opts.map(x=>whoami_la(x.n)),r:opts.indexOf(s),ex:whoami_la(s.cl[4]),skill:'historical knowledge',id:'whoami:'+s.k};
   quizRun({...ctx,el:host},{items:[it],single:true,title:'',skill:'historical knowledge',onDone:r=>{const ok=!!(r&&r.ok),pts=ok?6-k:0;
    if(ok){p.waPts=(p.waPts||0)+pts;save();celebrate(ctx.el)}
    host.innerHTML=`<div class="wareveal">${s.st&&whoami_CV.has(s.st)?`<img src="art/cv-${s.st}.webp" alt="">`:''}<div><b>${esc(whoami_la(s.n))}</b><p class="small" style="margin:4px 0">${ok?esc(T(`+${pts} clue points`,`+${pts} ball`,`+${pts} очк.`,`+${pts} نقاط`)):esc(T('Now you know for next time!','Endi keyingi safar bilasiz!','Теперь ты знаешь на будущее!','الآن عرفتَ للمرة القادمة!'))}</p>
    ${s.st&&typeof STORIES!=='undefined'&&STORIES.some(x=>x.id===s.st)?`<button class="btn" id="wast">${esc(T('Read the story →','Hikoyani oʻqish →','Читать историю →','اقرأ القصة ←'))}</button>`:''}</div></div>
    <div class="wabtns"><button class="btn pri" id="wanx">${esc(T('Next mystery','Keyingi topishmoq','Следующая загадка','اللغز التالي'))}</button></div>`;
    const st=$('#wast',host);if(st)st.onclick=()=>go('story',{id:s.st});$('#wanx',host).onclick=round;$('#wanx',host).focus()}})};
  const waPt=n=>T(`${n} point${n===1?'':'s'}`,`${n} ball`,`${n} ${n===1?'очко':n<5?'очка':'очков'}`,`${n} ${n===1?'نقطة':n===2?'نقطتان':n<=10?'نقاط':'نقطة'}`);
 function draw(){const shown=s.cl.slice(0,k),lab=whoami_la(whoami_C[s.c]),last=whoami_la(s.cl[k-1]);
   ctx.el.innerHTML=`<div class="waw"><div class="wahd"><span class="wachip">${esc(lab)}</span><span class="small">${esc(T('Total points','Jami ball','Всего очков','مجموع النقاط'))}: <b class="wapts">${p.waPts||0}</b></span></div>
   <p class="hint">${esc(T('Read the clues. Ask for another clue, or answer when you are sure. Fewer clues = more points.','Ishoralarni oʻqing. Yana ishora soʻrang yoki ishonchingiz komil boʻlsa, javob bering. Ishora qancha kam boʻlsa, ball shuncha koʻp.','Читай подсказки. Попроси ещё одну или отвечай, когда уверен(а). Меньше подсказок — больше очков.','اقرأ الأدلة. اطلب دليلًا آخر، أو أجب عندما تتأكد. أدلة أقل = نقاط أكثر.'))}</p>
   <ol class="wacl">${shown.map((c,i)=>`<li class="${i===k-1&&!done?'new':''}"${langAttr()}>${esc(whoami_la(c))}</li>`).join('')}${done?'':s.cl.slice(k).map(()=>`<li class="lock" aria-hidden="true">?</li>`).join('')}</ol>
   ${done?'<div id="waq"></div>':`<div class="wabtns">${sayBtn(last,lang,T('Read it to me','Menga oʻqib ber','Прочитай мне','اقرأها لي'))}
   ${k<5?`<button class="btn" id="wamore">${esc(T('Another clue','Yana ishora','Ещё подсказка','دليل آخر'))} (−1)</button>`:''}<button class="btn pri" id="waans">${esc(T('I know!','Bilaman!','Я знаю!','عرفتُ!'))} <span class="wapts">(${esc(waPt(6-k))})</span></button></div>`}</div>`;
   if(done)return;
   const m=$('#wamore',ctx.el);if(m)m.onclick=()=>{k++;sfx('tap');draw()};$('#waans',ctx.el).onclick=()=>{sfx('tap');ask()}}
  draw()}
 round();
}});
