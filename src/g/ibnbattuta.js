// ---------- Ibn Battuta's Journey (g/ibnbattuta.js, geo-b) ----------
// Clue chase along his real route. Stops are cities, mosques, madrasas and ports only (no shrine visits).
// Map: GEO (geo.js, read-only) is equirectangular: x=124.9+6.253*lon, y=417.6-6.253*lat; viewBox 0 0 1000 560 reaches China.
// Makkah and Madinah are never used as wrong pins (decoys) — only as calm correct stops.
const ib_XY=(la,lo)=>[124.9+6.253*lo,417.6-6.253*la];
const ib_KM=(a,b)=>{const r=Math.PI/180,dLa=(b[0]-a[0])*r,dLo=(b[1]-a[1])*r;const h=Math.sin(dLa/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dLo/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const ib_BRG=(a,b)=>{const r=Math.PI/180,la1=a[0]*r,la2=b[0]*r,dl=(b[1]-a[1])*r;return(Math.atan2(Math.sin(dl)*Math.cos(la2),Math.cos(la1)*Math.sin(la2)-Math.sin(la1)*Math.cos(la2)*Math.cos(dl))/r+360)%360};
// 8 compass points (shared with g/treasuremap.js)
const ib_DIR8=[{en:'North',uz:'Shimol',ru:'Север',ar:'الشمال'},{en:'North-east',uz:'Shimoli-sharq',ru:'Северо-восток',ar:'الشمال الشرقي'},{en:'East',uz:'Sharq',ru:'Восток',ar:'الشرق'},{en:'South-east',uz:'Janubi-sharq',ru:'Юго-восток',ar:'الجنوب الشرقي'},{en:'South',uz:'Janub',ru:'Юг',ar:'الجنوب'},{en:'South-west',uz:'Janubi-gʻarb',ru:'Юго-запад',ar:'الجنوب الغربي'},{en:'West',uz:'Gʻarb',ru:'Запад',ar:'الغرب'},{en:'North-west',uz:'Shimoli-gʻarb',ru:'Северо-запад',ar:'الشمال الغربي'}];
const ib_dirLow=i=>{const t=L4(ib_DIR8[i]);return curLang()==='ar'?t:t.toLowerCase()};
const ib_F=(o,...a)=>L4(o).replace(/\{(\d)\}/g,(m,i)=>a[i]);
const ib_LA=()=>langAttr();
const IBT={
 how:{en:'Read the clues, then tap the next stop on the map.',uz:'Ishoralarni oʻqing, soʻng xaritada keyingi bekatni bosing.',ru:'Прочитай подсказки и нажми на карте следующую остановку.',ar:'اقرأ الأدلة ثم اضغط المحطة التالية على الخريطة.'},
 howTap:{en:'No pins now: tap the place itself on the map. Use + and − to zoom.',uz:'Endi belgilar yoʻq: xaritada joyning oʻzini bosing. Kattalashtirish uchun + va − dan foydalaning.',ru:'Меток нет: нажми на само место на карте. Масштаб: + и −.',ar:'لا دبابيس الآن: اضغط المكان نفسه على الخريطة. استخدم + و − للتكبير.'},
 from:{en:'From {0}, where next?',uz:'{0} dan keyin qayerga?',ru:'Из пункта «{0}» — куда дальше?',ar:'من {0}، إلى أين بعد ذلك؟'},
 head:{en:'Head {0}.',uz:'{0} tomonga yoʻl oling.',ru:'Направление: {0}.',ar:'اتّجه نحو {0}.'},
 km:{en:'About {0} km away.',uz:'Taxminan {0} km uzoqlikda.',ru:'Примерно {0} км.',ar:'على بُعد نحو {0} كم.'},
 clues:{en:'Clues',uz:'Ishoralar',ru:'Подсказки',ar:'الأدلة'},
 listen:{en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'},
 thats:{en:'That is {0}. Read the clues again.',uz:'Bu — {0}. Ishoralarni yana oʻqing.',ru:'Это {0}. Перечитай подсказки.',ar:'هذه {0}. اقرأ الأدلة مرة أخرى.'},
 further:{en:'Not quite. Look further {0}.',uz:'Unchalik emas. Yana {0} tomonroqqa qarang.',ru:'Не совсем. Ищи дальше на направлении: {0}.',ar:'ليس تمامًا. ابحث أبعد نحو {0}.'},
 glow:{en:'Look for the glowing place.',uz:'Yorqin joyga qarang.',ru:'Посмотри на светящееся место.',ar:'انظر إلى المكان المضيء.'},
 extra:{en:'New clue added.',uz:'Yangi ishora qoʻshildi.',ru:'Добавлена новая подсказка.',ar:'أُضيف دليل جديد.'},
 arrive:{en:'You reached {0}!',uz:'{0} ga yetib keldingiz!',ru:'Ты прибыл: {0}!',ar:'وصلت إلى {0}!'},
 cont:{en:'Continue',uz:'Davom etish',ru:'Дальше',ar:'تابع'},
 setoff:{en:'Set off!',uz:'Yoʻlga chiqish!',ru:'В путь!',ar:'انطلق!'},
 chap:{en:'Chapter done! {0} of {1} stops reached.',uz:'Bob tugadi! {1} ta bekatdan {0} tasiga yetdingiz.',ru:'Глава пройдена! Остановок: {0} из {1}.',ar:'انتهى الفصل! وصلت إلى {0} من {1} محطة.'},
 done:{en:'Journey complete! You followed Ibn Battuta for about {0} km.',uz:'Sayohat tugadi! Ibn Battuta izidan taxminan {0} km yurdingiz.',ru:'Путешествие завершено! Ты прошёл за Ибн Баттутой около {0} км.',ar:'اكتملت الرحلة! تتبّعت ابن بطوطة نحو {0} كم.'},
 real:{en:'In about 30 years (1325–1354) he travelled about 117,000 km. His travel book is called the Rihla.',uz:'Taxminan 30 yil ichida (1325–1354) u 117 000 km ga yaqin yoʻl bosdi. Uning safarnomasi «Rihla» deb ataladi.',ru:'Примерно за 30 лет (1325–1354) он проехал около 117 000 км. Его книга о путешествиях называется «Рихла».',ar:'في نحو ثلاثين سنة (1325–1354) قطع نحو 117 ألف كم، واسم كتاب رحلته «الرحلة».'},
 again:{en:'New journey',uz:'Yangi sayohat',ru:'Новое путешествие',ar:'رحلة جديدة'},
 stop:{en:'Stop {0} of {1}',uz:'{0}/{1}-bekat',ru:'Остановка {0} из {1}',ar:'المحطة {0} من {1}'},
 here:{en:'You are here',uz:'Siz shu yerdasiz',ru:'Ты здесь',ar:'أنت هنا'},
 route:[{en:'Short route',uz:'Qisqa yoʻl',ru:'Короткий маршрут',ar:'الطريق القصير'},{en:'Long route',uz:'Uzun yoʻl',ru:'Длинный маршрут',ar:'الطريق الطويل'},{en:'Full journey home',uz:'Uyga qaytishgacha',ru:'До возвращения домой',ar:'الرحلة كاملة حتى العودة'}]
};
// stops: n name, ll [lat,lon], k clues (hard→easy), f fact, v [previous stop, leg intro]
const IB_S={
 tangier:{n:{en:'Tangier',uz:'Tanja',ru:'Танжер',ar:'طنجة'},ll:[35.78,-5.81],k:[],
  f:{en:'Ibn Battuta was born in Tangier in 1304. In 1325, aged 21, he set off alone for the Hajj.',uz:'Ibn Battuta 1304-yilda Tanjada tugʻilgan. 1325-yilda, 21 yoshida, u yolgʻiz oʻzi hajga yoʻl oldi.',ru:'Ибн Баттута родился в Танжере в 1304 году. В 1325 году, в 21 год, он один отправился в хадж.',ar:'وُلد ابن بطوطة في طنجة سنة 1304. وفي سنة 1325، وعمره 21 سنة، خرج وحده قاصدًا الحج.'}},
 alexandria:{n:{en:'Alexandria',uz:'Iskandariya',ru:'Александрия',ar:'الإسكندرية'},ll:[31.2,29.92],k:[
  {en:'A port where a famous lighthouse of the ancient world stood.',uz:'Qadimgi dunyoning mashhur mayogʻi turgan port.',ru:'Порт, где стоял знаменитый маяк древнего мира.',ar:'ميناء كانت تقوم فيه منارة شهيرة من العالم القديم.'},
  {en:'On Egypt’s Mediterranean coast, west of where the Nile reaches the sea.',uz:'Misrning Oʻrta yer dengizi sohilida, Nil dengizga quyiladigan joydan gʻarbda.',ru:'На средиземноморском берегу Египта, к западу от устья Нила.',ar:'على ساحل مصر على البحر المتوسط، غربَ مصبّ النيل.'},
  {en:'It is named after Alexander the Great.',uz:'U Aleksandr Makedonskiy nomi bilan atalgan.',ru:'Назван в честь Александра Македонского.',ar:'سُمّيت باسم الإسكندر المقدوني.'}],
  f:{en:'He saw the old lighthouse, already partly ruined. When he passed again in 1349, it had fallen into complete ruin.',uz:'U yarim vayron boʻlgan eski mayoqni koʻrdi. 1349-yilda yana oʻtganida, mayoq butunlay vayron boʻlgan edi.',ru:'Он видел старый маяк, уже частично разрушенный. Когда он снова проезжал здесь в 1349 году, маяк лежал в руинах.',ar:'رأى المنارة القديمة وقد تهدّم بعضها، ولمّا مرّ ثانيةً سنة 1349 وجدها خرابًا كاملًا.'}},
 cairo:{n:{en:'Cairo',uz:'Qohira',ru:'Каир',ar:'القاهرة'},ll:[30.04,31.24],k:[
  {en:'A huge city on the River Nile, near the great pyramids.',uz:'Nil daryosi boʻyidagi ulkan shahar, buyuk piramidalar yaqinida.',ru:'Огромный город на Ниле, рядом с великими пирамидами.',ar:'مدينة ضخمة على نهر النيل، قرب الأهرامات الكبرى.'},
  {en:'Home of al-Azhar, a place of learning founded in 970.',uz:'970-yilda asos solingan ilm maskani al-Azhar shu yerda.',ru:'Здесь находится аль-Азхар — центр знаний, основанный в 970 году.',ar:'فيها الأزهر، منارة العلم التي أُسّست سنة 970.'},
  {en:'Today it is the capital of Egypt.',uz:'Bugun u Misrning poytaxti.',ru:'Сегодня это столица Египта.',ar:'هي اليوم عاصمة مصر.'}],
  f:{en:'He called Cairo the “mother of cities” and wrote about its crowded streets, its boats on the Nile and its many madrasas.',uz:'U Qohirani «shaharlar onasi» deb atadi va uning gavjum koʻchalari, Nildagi qayiqlari va koʻplab madrasalari haqida yozdi.',ru:'Он назвал Каир «матерью городов» и описал его людные улицы, лодки на Ниле и множество медресе.',ar:'سمّى القاهرة «أمّ المدن»، ووصف شوارعها المزدحمة وسفنها في النيل ومدارسها الكثيرة.'}},
 damascus:{n:{en:'Damascus',uz:'Damashq',ru:'Дамаск',ar:'دمشق'},ll:[33.51,36.29],k:[
  {en:'One of the oldest cities in the world where people still live.',uz:'Dunyodagi odamlar hamon yashayotgan eng qadimiy shaharlardan biri.',ru:'Один из древнейших городов мира, где люди живут до сих пор.',ar:'من أقدم مدن العالم التي ما زال الناس يسكنونها.'},
  {en:'Its Umayyad Mosque was built between 705 and 715.',uz:'Uning Umaviylar masjidi 705–715-yillarda qurilgan.',ru:'Его мечеть Омейядов построена в 705–715 годах.',ar:'بُني جامعها الأموي بين سنتي 705 و715.'},
  {en:'Today it is the capital of Syria.',uz:'Bugun u Suriyaning poytaxti.',ru:'Сегодня это столица Сирии.',ar:'هي اليوم عاصمة سوريا.'}],
  f:{en:'He spent Ramadan 1326 here, studying. He praised its waqfs (charities) — one even paid for dishes that servants broke by accident.',uz:'U 1326-yilgi Ramazonni shu yerda ilm olib oʻtkazdi. U shahar vaqflarini maqtadi — hatto xizmatkorlar bexosdan sindirgan idishlar uchun pul toʻlaydigan vaqf ham bor edi.',ru:'Он провёл здесь Рамадан 1326 года, занимаясь учёбой. Он хвалил местные вакфы (благотворительные фонды) — один даже оплачивал посуду, которую слуги случайно разбили.',ar:'قضى هنا رمضان سنة 1326 يطلب العلم، وأثنى على أوقافها، ومنها وقفٌ يعوّض الأواني التي يكسرها الخدم خطأً.'}},
 madinah:{n:{en:'Madinah',uz:'Madina',ru:'Медина',ar:'المدينة المنورة'},ll:[24.47,39.61],k:[
  {en:'The city the Prophet ﷺ moved to in the Hijrah.',uz:'Paygʻambarimiz ﷺ hijrat qilgan shahar.',ru:'Город, куда Пророк ﷺ переселился во время хиджры.',ar:'المدينة التي هاجر إليها النبي ﷺ.'},
  {en:'Its old name was Yathrib.',uz:'Uning qadimgi nomi Yasrib edi.',ru:'Раньше он назывался Ясриб.',ar:'كان اسمها القديم يثرب.'},
  {en:'Home of al-Masjid an-Nabawi, the Prophet’s ﷺ Masjid.',uz:'Masjidi Nabaviy — Paygʻambarimiz ﷺ masjidi shu yerda.',ru:'Здесь находится Мечеть Пророка ﷺ (аль-Масджид ан-Набави).',ar:'فيها المسجد النبوي، مسجد النبي ﷺ.'}],
  f:{en:'He travelled with the big Hajj caravan from Damascus and prayed in the Prophet’s ﷺ Masjid.',uz:'U Damashqdan chiqqan katta haj karvoni bilan keldi va Masjidi Nabaviyda namoz oʻqidi.',ru:'Он пришёл с большим караваном паломников из Дамаска и молился в Мечети Пророка ﷺ.',ar:'جاء مع ركب الحج الكبير من دمشق، وصلّى في المسجد النبوي.'}},
 makkah:{n:{en:'Makkah',uz:'Makka',ru:'Мекка',ar:'مكة المكرمة'},ll:[21.42,39.83],k:[
  {en:'Pilgrims from every land travel here for the Hajj.',uz:'Har bir yurtdan hojilar haj uchun shu yerga keladi.',ru:'Сюда на хадж приходят паломники из всех стран.',ar:'يقصدها الحجّاج من كل البلاد لأداء الحج.'},
  {en:'It lies in a dry valley in the Hijaz, inland from the Red Sea.',uz:'U Hijozdagi quruq vodiyda, Qizil dengizdan ichkarida joylashgan.',ru:'Он лежит в сухой долине Хиджаза, в глубине суши от Красного моря.',ar:'تقع في وادٍ غير ذي زرع في الحجاز، في الداخل من البحر الأحمر.'},
  {en:'Muslims everywhere face it in prayer.',uz:'Butun dunyo musulmonlari namozda unga yuzlanadi.',ru:'Мусульмане всего мира обращаются к нему в молитве.',ar:'يستقبلها المسلمون في صلاتهم في كل مكان.'}],
  f:{en:'He completed his first Hajj in 1326. Later he came back to Makkah several times and stayed to study.',uz:'U birinchi hajini 1326-yilda ado etdi. Keyin Makkaga bir necha bor qaytib, ilm olish uchun qoldi.',ru:'Свой первый хадж он совершил в 1326 году. Позже он несколько раз возвращался в Мекку и оставался там учиться.',ar:'أدّى حجّته الأولى سنة 1326، ثم عاد إلى مكة مرّات عدّة وأقام فيها يطلب العلم.'}},
 baghdad:{n:{en:'Baghdad',uz:'Bagʻdod',ru:'Багдад',ar:'بغداد'},ll:[33.31,44.36],k:[
  {en:'The Abbasid caliph al-Mansur built it as a round city.',uz:'Abbosiy xalifa al-Mansur uni dumaloq shahar qilib qurgan.',ru:'Аббасидский халиф аль-Мансур построил его как круглый город.',ar:'بناها الخليفة العباسي المنصور مدينةً مدوّرة.'},
  {en:'The River Tigris flows through it.',uz:'Undan Dajla daryosi oqib oʻtadi.',ru:'Через него течёт река Тигр.',ar:'يجري فيها نهر دجلة.'},
  {en:'Once home of the Bayt al-Hikma, the House of Wisdom.',uz:'Bir paytlar «Bayt ul-Hikma» — Donishmandlar uyi shu yerda edi.',ru:'Когда-то здесь был Байт аль-Хикма — Дом мудрости.',ar:'كان فيها يومًا بيت الحكمة.'}],
  f:{en:'He saw Baghdad in 1327, about 70 years after the Mongols attacked it. He wrote about its bridges made of boats across the Tigris.',uz:'U Bagʻdodni 1327-yilda, moʻgʻullar hujumidan 70 yilcha keyin koʻrdi. U Dajla ustidagi qayiqlardan qurilgan koʻpriklar haqida yozdi.',ru:'Он увидел Багдад в 1327 году, примерно через 70 лет после нападения монголов. Он описал мосты из лодок через Тигр.',ar:'رأى بغداد سنة 1327، بعد نحو سبعين سنة من هجوم المغول عليها، ووصف جسورها المصنوعة من القوارب على دجلة.'}},
 mogadishu:{n:{en:'Mogadishu',uz:'Mogadisho',ru:'Могадишо',ar:'مقديشو'},ll:[2.05,45.32],v:['baghdad',{en:'After more time in Makkah, he sailed down the Red Sea and along the coast of Africa.',uz:'Makkada yana bir muddat qolgach, u Qizil dengiz va Afrika sohili boʻylab suzdi.',ru:'Пробыв ещё в Мекке, он поплыл по Красному морю и вдоль берега Африки.',ar:'بعد إقامة أخرى في مكة أبحر في البحر الأحمر ثم على ساحل أفريقيا.'}],k:[
  {en:'A trading port on the Horn of Africa, by the Indian Ocean.',uz:'Afrika Shoxidagi, Hind okeani boʻyidagi savdo porti.',ru:'Торговый порт на Африканском Роге, у Индийского океана.',ar:'ميناء تجاري في القرن الأفريقي على المحيط الهندي.'},
  {en:'Fine cloth woven here was sold as far away as Egypt.',uz:'Bu yerda toʻqilgan nafis mato hatto Misrgacha sotilgan.',ru:'Тонкую ткань, сотканную здесь, продавали даже в Египте.',ar:'كان قماشها الناعم يُباع حتى في مصر.'},
  {en:'Today it is the capital of Somalia.',uz:'Bugun u Somalining poytaxti.',ru:'Сегодня это столица Сомали.',ar:'هي اليوم عاصمة الصومال.'}],
  f:{en:'Merchants were welcomed here as guests. He wrote about meals of rice cooked with butter, served with bananas and mangoes.',uz:'Bu yerda savdogarlarni mehmon sifatida kutib olishardi. U sariyogʻda pishirilgan guruch, banan va mango bilan tortilgan taomlar haqida yozdi.',ru:'Купцов здесь принимали как гостей. Он описал угощение: рис, сваренный на масле, с бананами и манго.',ar:'كان التجار يُستقبلون هنا ضيوفًا، ووصف طعامهم من الأرز المطبوخ بالسمن مع الموز والمانجو.'}},
 constantinople:{n:{en:'Constantinople (Istanbul)',uz:'Konstantinopol (Istanbul)',ru:'Константинополь (Стамбул)',ar:'القسطنطينية (إسطنبول)'},ll:[41.01,28.98],v:['mogadishu',{en:'He travelled north through Anatolia and the lands of the Golden Horde.',uz:'U Anadolu va Oltin Oʻrda yerlari orqali shimolga yoʻl oldi.',ru:'Он отправился на север через Анатолию и земли Золотой Орды.',ar:'سافر شمالًا عبر الأناضول وبلاد القبيلة الذهبية.'}],k:[
  {en:'A great city that stands on two continents, Europe and Asia.',uz:'Ikki qitʼada — Yevropa va Osiyoda turgan buyuk shahar.',ru:'Великий город, стоящий на двух континентах — в Европе и Азии.',ar:'مدينة عظيمة تقوم على قارّتين: أوروبا وآسيا.'},
  {en:'The narrow Bosphorus strait runs through it.',uz:'Undan tor Bosfor boʻgʻozi oʻtadi.',ru:'Через него проходит узкий пролив Босфор.',ar:'يمرّ بها مضيق البوسفور الضيّق.'},
  {en:'Today it is called Istanbul.',uz:'Bugun u Istanbul deb ataladi.',ru:'Сегодня он называется Стамбул.',ar:'تُسمّى اليوم إسطنبول.'}],
  f:{en:'He visited more than 100 years before Sultan Mehmed II made it the Ottoman capital in 1453.',uz:'U bu yerga Sulton Mehmed II uni 1453-yilda Usmonlilar poytaxtiga aylantirishidan 100 yildan koʻproq oldin kelgan.',ru:'Он побывал здесь более чем за 100 лет до того, как султан Мехмед II сделал город столицей Османов в 1453 году.',ar:'زارها قبل أكثر من مئة سنة من أن يجعلها السلطان محمد الثاني عاصمةً للعثمانيين سنة 1453.'}},
 bukhara:{n:{en:'Bukhara',uz:'Buxoro',ru:'Бухара',ar:'بخارى'},ll:[39.77,64.42],v:['constantinople',{en:'He crossed the steppe and the desert to Khwarazm, then went on south-east.',uz:'U dasht va choʻlni kesib Xorazmga bordi, soʻng janubi-sharqqa yoʻl oldi.',ru:'Он пересёк степь и пустыню до Хорезма, а затем двинулся на юго-восток.',ar:'عبر السهوب والصحراء إلى خوارزم، ثم مضى نحو الجنوب الشرقي.'}],k:[
  {en:'A Silk Road city in a green oasis by the Zarafshan river.',uz:'Zarafshon daryosi boʻyidagi yashil vohada joylashgan Ipak yoʻli shahri.',ru:'Город Шёлкового пути в зелёном оазисе у реки Зеравшан.',ar:'مدينة على طريق الحرير في واحة خضراء قرب نهر زرافشان.'},
  {en:'Imam al-Bukhari, who gathered the Sahih collection of hadith, was born here.',uz:'«Sahih» hadislar toʻplamini jamlagan Imom al-Buxoriy shu yerda tugʻilgan.',ru:'Здесь родился имам аль-Бухари, составивший сборник хадисов «Сахих».',ar:'وُلد فيها الإمام البخاري جامع «الصحيح».'},
  {en:'Its Kalyan Minaret was built in 1127 and still stands.',uz:'Uning Kalon minorasi 1127-yilda qurilgan va hamon turibdi.',ru:'Её минарет Калян построен в 1127 году и стоит до сих пор.',ar:'بُنيت مئذنة كَلان فيها سنة 1127 وما زالت قائمة.'}],
  f:{en:'About 100 years after the Mongol attack, he found many of its mosques and madrasas still in ruins.',uz:'Moʻgʻullar hujumidan 100 yilcha keyin ham u shahardagi koʻp masjid va madrasalarni xarobaligicha koʻrdi.',ru:'Спустя около 100 лет после нападения монголов он увидел, что многие мечети и медресе всё ещё в руинах.',ar:'بعد نحو مئة سنة من هجوم المغول وجد كثيرًا من مساجدها ومدارسها ما زالت خرابًا.'}},
 samarkand:{n:{en:'Samarkand',uz:'Samarqand',ru:'Самарканд',ar:'سمرقند'},ll:[39.65,66.96],k:[
  {en:'One of the oldest cities of Central Asia, east of Bukhara.',uz:'Markaziy Osiyoning eng qadimiy shaharlaridan biri, Buxorodan sharqda.',ru:'Один из древнейших городов Средней Азии, к востоку от Бухары.',ar:'من أقدم مدن آسيا الوسطى، شرقيّ بخارى.'},
  {en:'Later, Ulugh Beg built an observatory here to study the stars.',uz:'Keyinroq Ulugʻbek bu yerda yulduzlarni oʻrganish uchun rasadxona qurdi.',ru:'Позже Улугбек построил здесь обсерваторию для изучения звёзд.',ar:'وفيما بعد بنى أولوغ بيك فيها مرصدًا لدراسة النجوم.'},
  {en:'Its Registan square has three great madrasas.',uz:'Uning Registon maydonida uchta ulkan madrasa bor.',ru:'На её площади Регистан стоят три великих медресе.',ar:'في ساحة ريجستان فيها ثلاث مدارس عظيمة.'}],
  f:{en:'He called Samarkand one of the biggest and most beautiful cities in the world, with gardens along its river.',uz:'U Samarqandni dunyodagi eng katta va goʻzal shaharlardan biri deb atadi; daryo boʻyida bogʻlari bor edi.',ru:'Он назвал Самарканд одним из самых больших и красивых городов мира, с садами вдоль реки.',ar:'عدّ سمرقند من أكبر مدن العالم وأجملها، تمتدّ بساتينها على ضفة نهرها.'}},
 delhi:{n:{en:'Delhi',uz:'Dehli',ru:'Дели',ar:'دلهي'},ll:[28.61,77.21],v:['samarkand',{en:'He crossed the high Hindu Kush mountains into India.',uz:'U baland Hindukush togʻlaridan oshib Hindistonga kirdi.',ru:'Он перешёл высокие горы Гиндукуш и попал в Индию.',ar:'عبر جبال هندوكوش العالية إلى الهند.'}],k:[
  {en:'The capital of Sultan Muhammad ibn Tughluq.',uz:'Sulton Muhammad ibn Tugʻluqning poytaxti.',ru:'Столица султана Мухаммада ибн Туглука.',ar:'عاصمة السلطان محمد بن تغلق.'},
  {en:'It stands by the Yamuna river in northern India.',uz:'U Shimoliy Hindistonda, Yamuna daryosi boʻyida joylashgan.',ru:'Он стоит на реке Ямуна на севере Индии.',ar:'تقع على نهر يامونا في شمال الهند.'},
  {en:'Today India’s capital, New Delhi, is part of it.',uz:'Bugun Hindiston poytaxti Yangi Dehli shu shahar tarkibida.',ru:'Сегодня столица Индии, Нью-Дели, — часть этого города.',ar:'عاصمة الهند اليوم، نيودلهي، جزء منها.'}],
  f:{en:'The Sultan made him a qadi (judge). He lived in Delhi for about seven years.',uz:'Sulton uni qozi etib tayinladi. U Dehlida yetti yilcha yashadi.',ru:'Султан назначил его кади (судьёй). Он прожил в Дели около семи лет.',ar:'ولّاه السلطان القضاء، فأقام في دلهي نحو سبع سنين.'}},
 calicut:{n:{en:'Calicut',uz:'Kalikut',ru:'Каликут',ar:'قاليقوط'},ll:[11.25,75.78],v:['delhi',{en:'The Sultan sent him as an envoy to China, by way of India’s coast.',uz:'Sulton uni elchi qilib Xitoyga, Hindiston sohili orqali joʻnatdi.',ru:'Султан отправил его послом в Китай через побережье Индии.',ar:'أرسله السلطان سفيرًا إلى الصين عن طريق ساحل الهند.'}],k:[
  {en:'A busy pepper-trading port on India’s south-west coast.',uz:'Hindistonning janubi-gʻarbiy sohilidagi gavjum qalampir savdosi porti.',ru:'Оживлённый порт торговли перцем на юго-западном берегу Индии.',ar:'ميناء مزدحم لتجارة الفلفل على ساحل الهند الجنوبي الغربي.'},
  {en:'Huge Chinese ships called junks came to this harbour.',uz:'Bu bandargohga «jonka» deb ataluvchi ulkan Xitoy kemalari kelardi.',ru:'В эту гавань заходили огромные китайские корабли — джонки.',ar:'كانت السفن الصينية الضخمة المسمّاة «الجُنك» ترسو فيه.'},
  {en:'Today it is called Kozhikode, in Kerala.',uz:'Bugun u Kerala shtatidagi Kojikode deb ataladi.',ru:'Сегодня он называется Кожикоде, в штате Керала.',ar:'تُسمّى اليوم كوزيكود، في ولاية كيرالا.'}],
  f:{en:'He saw Chinese junks with four decks. A storm wrecked the ship carrying his goods, so he went on without them.',uz:'U toʻrt qavatli Xitoy kemalarini koʻrdi. Boʻron uning yuklari ortilgan kemani halok qildi, u yuksiz yoʻlda davom etdi.',ru:'Он видел четырёхпалубные китайские джонки. Шторм разбил корабль с его вещами, и он продолжил путь без них.',ar:'رأى جنوكًا صينية ذات أربعة طوابق، ثم حطّمت عاصفةٌ السفينة التي تحمل متاعه، فمضى من غيره.'}},
 maldives:{n:{en:'Maldives',uz:'Maldiv orollari',ru:'Мальдивы',ar:'جزر المالديف'},ll:[4.18,73.51],k:[
  {en:'More than a thousand small coral islands.',uz:'Mingdan ortiq kichik marjon orollari.',ru:'Более тысячи маленьких коралловых островов.',ar:'أكثر من ألف جزيرة مرجانية صغيرة.'},
  {en:'They lie south-west of India, in the Indian Ocean.',uz:'Ular Hind okeanida, Hindistondan janubi-gʻarbda joylashgan.',ru:'Они лежат к юго-западу от Индии, в Индийском океане.',ar:'تقع جنوب غرب الهند في المحيط الهندي.'},
  {en:'The islanders traded cowrie shells, which people used as money.',uz:'Orolliklar odamlar pul sifatida ishlatgan kauri chigʻanoqlari bilan savdo qilardi.',ru:'Островитяне торговали раковинами каури, которые служили деньгами.',ar:'كان أهل الجزر يتاجرون بالودع الذي استعمله الناس نقودًا.'}],
  f:{en:'He served as a qadi (judge) on the islands. Cowrie shells from here were used as money as far away as Bengal and West Africa.',uz:'U orollarda qozi boʻlib xizmat qildi. Bu yerdagi chigʻanoqlar Bengaliya va Gʻarbiy Afrikagacha pul sifatida ishlatilgan.',ru:'Он служил на островах кади (судьёй). Местные раковины каури служили деньгами даже в Бенгалии и Западной Африке.',ar:'تولّى القضاء في الجزر، وكان الودع منها يُستعمل نقودًا حتى في البنغال وغرب أفريقيا.'}},
 samudera:{n:{en:'Samudera Pasai (Sumatra)',uz:'Samudra-Pasay (Sumatra)',ru:'Самудра-Пасай (Суматра)',ar:'سمطرة باساي (سومطرة)'},ll:[5.2,97.1],v:['maldives',{en:'He sailed east across the Bay of Bengal.',uz:'U Bengal qoʻltigʻi orqali sharqqa suzdi.',ru:'Он поплыл на восток через Бенгальский залив.',ar:'أبحر شرقًا عبر خليج البنغال.'}],k:[
  {en:'A sultanate at the northern tip of a large island in today’s Indonesia.',uz:'Bugungi Indoneziyadagi katta orolning shimoliy uchidagi sultonlik.',ru:'Султанат на северной оконечности большого острова в нынешней Индонезии.',ar:'سلطنة في الطرف الشمالي لجزيرة كبيرة في إندونيسيا اليوم.'},
  {en:'It stood on the island of Sumatra, by the Strait of Malacca.',uz:'U Malakka boʻgʻozi yonidagi Sumatra orolida joylashgan edi.',ru:'Он находился на острове Суматра, у Малаккского пролива.',ar:'كانت في جزيرة سومطرة قرب مضيق ملقا.'},
  {en:'Its Sultan was one of the first Muslim rulers in Southeast Asia.',uz:'Uning sultoni Janubi-Sharqiy Osiyodagi ilk musulmon hukmdorlardan biri edi.',ru:'Его султан был одним из первых мусульманских правителей Юго-Восточной Азии.',ar:'كان سلطانها من أوائل الحكّام المسلمين في جنوب شرق آسيا.'}],
  f:{en:'The Sultan, who loved learning, welcomed him and gave him a ship and supplies to sail on to China.',uz:'Ilmni sevuvchi sulton uni iliq kutib oldi va Xitoyga suzish uchun kema va oziq-ovqat berdi.',ru:'Султан, любивший знания, радушно принял его и дал корабль и припасы, чтобы плыть в Китай.',ar:'رحّب به السلطان المحبّ للعلم، وأعطاه سفينة وزادًا ليبحر إلى الصين.'}},
 quanzhou:{n:{en:'Quanzhou (Zaytun)',uz:'Tsyuanchjou (Zaytun)',ru:'Цюаньчжоу (Зайтун)',ar:'الزيتون (تشيوانتشو)'},ll:[24.87,118.59],k:[
  {en:'A great harbour on China’s south-east coast.',uz:'Xitoyning janubi-sharqiy sohilidagi buyuk bandargoh.',ru:'Большая гавань на юго-восточном побережье Китая.',ar:'ميناء عظيم على ساحل الصين الجنوبي الشرقي.'},
  {en:'Arab and Persian traders called it Zaytun.',uz:'Arab va fors savdogarlari uni Zaytun deb atashgan.',ru:'Арабские и персидские купцы называли его Зайтун.',ar:'سمّاه التجار العرب والفرس «الزيتون».'},
  {en:'It was one of the largest ports in the world at that time.',uz:'U oʻsha davrda dunyodagi eng katta portlardan biri edi.',ru:'В то время это был один из крупнейших портов мира.',ar:'كان من أكبر موانئ العالم في ذلك الزمان.'}],
  f:{en:'He wrote that he saw about a hundred big junks in the harbour. The city had a Muslim quarter with its own qadi and masjid.',uz:'U bandargohda yuzga yaqin katta kemani koʻrganini yozdi. Shaharda oʻz qozisi va masjidi bor musulmonlar mahallasi bor edi.',ru:'Он писал, что видел в гавани около сотни больших джонок. В городе был мусульманский квартал со своим кади и мечетью.',ar:'كتب أنه رأى في مرساها نحو مئة جُنك كبير، وكان في المدينة حيٌّ للمسلمين له قاضيه ومسجده.'}},
 fez:{n:{en:'Fez',uz:'Fes',ru:'Фес',ar:'فاس'},ll:[34.03,-4.99],v:['quanzhou',{en:'After many years away, he sailed back west, all the way home to Morocco.',uz:'Koʻp yillik safardan soʻng u gʻarbga, Marokashgacha suzib qaytdi.',ru:'После многих лет странствий он поплыл обратно на запад, домой в Марокко.',ar:'بعد سنين طويلة من الغياب أبحر عائدًا غربًا حتى بلاده المغرب.'}],k:[
  {en:'An old city in the north of Morocco, inland from Tangier.',uz:'Marokash shimolidagi, Tanjadan ichkaridagi qadimiy shahar.',ru:'Старинный город на севере Марокко, в глубине суши от Танжера.',ar:'مدينة قديمة في شمال المغرب، في الداخل جنوبَ طنجة.'},
  {en:'Home of al-Qarawiyyin, founded by Fatima al-Fihri in 859.',uz:'Fotima al-Fihriya 859-yilda asos solgan al-Qaraviyyin shu yerda.',ru:'Здесь находится аль-Карауин, основанный Фатимой аль-Фихрией в 859 году.',ar:'فيها جامع القرويين الذي أسّسته فاطمة الفهرية سنة 859.'},
  {en:'The Sultan of Morocco ruled from this city.',uz:'Marokash sultoni shu shahardan hukm surgan.',ru:'Отсюда правил султан Марокко.',ar:'كان سلطان المغرب يحكم من هذه المدينة.'}],
  f:{en:'Back home in 1349, the Sultan asked him to tell his story. The scholar Ibn Juzayy wrote it down as the Rihla in 1355.',uz:'1349-yilda vataniga qaytgach, sulton undan safarlarini soʻzlab berishni soʻradi. Olim Ibn Juzayy uni 1355-yilda «Rihla» kitobi qilib yozib oldi.',ru:'Вернувшись в 1349 году, он по просьбе султана рассказал о странствиях. Учёный Ибн Джузайй записал их в 1355 году — так появилась «Рихла».',ar:'لمّا عاد سنة 1349 طلب منه السلطان أن يروي رحلته، فدوّنها العالم ابن جُزَيّ سنة 1355 في كتاب «الرحلة».'}},
 timbuktu:{n:{en:'Timbuktu',uz:'Timbuktu',ru:'Тимбукту',ar:'تمبكتو'},ll:[16.77,-3.0],v:['fez',{en:'One more journey: he crossed the Sahara with a salt caravan.',uz:'Yana bir safar: u tuz karvoni bilan Sahroi Kabirni kesib oʻtdi.',ru:'Ещё одно путешествие: он пересёк Сахару с соляным караваном.',ar:'رحلة أخيرة: عبر الصحراء الكبرى مع قافلة الملح.'}],k:[
  {en:'A trading town at the southern edge of the Sahara.',uz:'Sahroi Kabirning janubiy chekkasidagi savdo shaharchasi.',ru:'Торговый город на южном краю Сахары.',ar:'بلدة تجارية على الطرف الجنوبي للصحراء الكبرى.'},
  {en:'It lies near a bend of the Niger river, in the old Mali empire.',uz:'U qadimgi Mali imperiyasida, Niger daryosining burilishi yaqinida joylashgan.',ru:'Он лежит у излучины реки Нигер, в древней империи Мали.',ar:'تقع قرب منعطف نهر النيجر في إمبراطورية مالي القديمة.'},
  {en:'Today it is famous for its mud-brick mosques and old manuscripts.',uz:'Bugun u loy-gʻishtli masjidlari va qadimiy qoʻlyozmalari bilan mashhur.',ru:'Сегодня он знаменит глиняными мечетями и старинными рукописями.',ar:'تشتهر اليوم بمساجدها الطينية ومخطوطاتها القديمة.'}],
  f:{en:'He visited the Mali empire in 1352–1353, then went home to Morocco for good.',uz:'U 1352–1353-yillarda Mali imperiyasida boʻldi, soʻng butunlay Marokashga qaytdi.',ru:'В 1352–1353 годах он побывал в империи Мали, а затем навсегда вернулся в Марокко.',ar:'زار إمبراطورية مالي سنة 1352–1353، ثم عاد إلى المغرب ليستقرّ فيه.'}}
};
// other cities, used only as wrong pins
const IB_X={tunis:[{en:'Tunis',uz:'Tunis',ru:'Тунис',ar:'تونس'},36.8,10.18],tripoli:[{en:'Tripoli',uz:'Tripoli',ru:'Триполи',ar:'طرابلس'},32.89,13.19],kairouan:[{en:'Kairouan',uz:'Qayrovon',ru:'Кайруан',ar:'القيروان'},35.68,10.1],
 aden:[{en:'Aden',uz:'Adan',ru:'Аден',ar:'عدن'},12.8,45.03],muscat:[{en:'Muscat',uz:'Masqat',ru:'Маскат',ar:'مسقط'},23.59,58.41],isfahan:[{en:'Isfahan',uz:'Isfahon',ru:'Исфахан',ar:'أصفهان'},32.65,51.67],
 tabriz:[{en:'Tabriz',uz:'Tabriz',ru:'Тебриз',ar:'تبريز'},38.08,46.29],herat:[{en:'Herat',uz:'Hirot',ru:'Герат',ar:'هراة'},34.35,62.2],kabul:[{en:'Kabul',uz:'Kobul',ru:'Кабул',ar:'كابول'},34.53,69.17],
 tashkent:[{en:'Tashkent',uz:'Toshkent',ru:'Ташкент',ar:'طشقند'},41.3,69.24],lahore:[{en:'Lahore',uz:'Lohur',ru:'Лахор',ar:'لاهور'},31.55,74.34],agra:[{en:'Agra',uz:'Agra',ru:'Агра',ar:'آغرا'},27.18,78.01],
 dhaka:[{en:'Dhaka',uz:'Dakka',ru:'Дакка',ar:'دكا'},23.81,90.41],kl:[{en:'Kuala Lumpur',uz:'Kuala-Lumpur',ru:'Куала-Лумпур',ar:'كوالالمبور'},3.14,101.69],jakarta:[{en:'Jakarta',uz:'Jakarta',ru:'Джакарта',ar:'جاكرتا'},-6.2,106.85],
 guangzhou:[{en:'Guangzhou',uz:'Guanchjou',ru:'Гуанчжоу',ar:'قوانغتشو'},23.13,113.26],beijing:[{en:'Beijing',uz:'Pekin',ru:'Пекин',ar:'بكين'},39.9,116.4],mombasa:[{en:'Mombasa',uz:'Mombasa',ru:'Момбаса',ar:'مومباسا'},-4.04,39.67],
 dakar:[{en:'Dakar',uz:'Dakar',ru:'Дакар',ar:'داكار'},14.72,-17.47],marrakesh:[{en:'Marrakesh',uz:'Marrakesh',ru:'Марракеш',ar:'مراكش'},31.63,-8.0]};
const IB_R=[['tangier','cairo','damascus','makkah','baghdad','bukhara','delhi','maldives','quanzhou'],
 ['tangier','alexandria','cairo','damascus','madinah','makkah','baghdad','mogadishu','constantinople','bukhara','samarkand','delhi','calicut','maldives','samudera','quanzhou'],
 ['tangier','alexandria','cairo','damascus','madinah','makkah','baghdad','mogadishu','constantinople','bukhara','samarkand','delhi','calicut','maldives','samudera','quanzhou','fez','timbuktu']];
const IB_SACRED=['makkah','madinah'];
G('ibnbattuta',{title:'Ibn Battuta’s Journey',subj:'Geography',ages:[8,14],
 desc:'Follow the clues along Ibn Battuta’s real route, from Tangier to China.',
 t4:{en:'Ibn Battuta’s Journey',uz:'Ibn Battuta sayohati',ru:'Путешествие Ибн Баттуты',ar:'رحلة ابن بطوطة'},
 d4:{en:'Follow the clues along Ibn Battuta’s real route, from Tangier to China.',uz:'Ibn Battutaning haqiqiy yoʻli boʻylab Tanjadan Xitoygacha ishoralar izidan boring.',ru:'Иди по подсказкам по настоящему маршруту Ибн Баттуты — от Танжера до Китая.',ar:'تتبَّع الأدلة على طريق ابن بطوطة الحقيقي من طنجة إلى الصين.'},
 run(ctx){
 css('ibcss',`.ibnw{position:relative;border-radius:18px;overflow:hidden;background:#BFDDE6;border:1px solid var(--line)}.ibnw svg{display:block;width:100%;height:auto;touch-action:manipulation;user-select:none;-webkit-user-select:none}
 .ibnw .ibn-ld{fill:#E9CE9B;stroke:#fff;stroke-width:.7;vector-effect:non-scaling-stroke}.ibnw .ibn-rt{fill:none;stroke:#9C5B2E;stroke-width:2.6;stroke-dasharray:7 6;stroke-linecap:round;vector-effect:non-scaling-stroke}
 .ibnw .ibn-pin{cursor:pointer}.ibnw .ibn-pin .ibn-dot{fill:#2F5D7C;stroke:#fff;stroke-width:2;vector-effect:non-scaling-stroke}.ibnw .ibn-pin:hover .ibn-dot{fill:#1F3F57}.ibnw .ibn-pin.ibn-bad .ibn-dot{fill:#C9665A}.ibnw .ibn-pin.ibn-hint .ibn-dot,.ibnw .ibn-hc{fill:#F2C14E;animation:ibp 1s infinite}@keyframes ibp{50%{opacity:.5}}
 .ibnw .ibn-l{font-weight:800;fill:#313B33;paint-order:stroke;stroke:#FFFBF2;stroke-width:3px;stroke-linejoin:round;pointer-events:none}.ibnw .ibn-seen{fill:#9C5B2E;stroke:#fff;stroke-width:1.5;vector-effect:non-scaling-stroke}.ibnw .ibn-me{fill:#B0413E;stroke:#fff;stroke-width:2.5;vector-effect:non-scaling-stroke}
 .ibnz{position:absolute;right:8px;top:8px;display:flex;flex-direction:column;gap:6px}.ibnz .btn{min-height:40px;width:40px;padding:0;font-size:18px}
 .ibnh{display:flex;align-items:center;gap:10px;margin:2px 0 8px}.ibnh .pic{width:46px;height:46px}.ibnh .pill{margin-inline-start:auto}
 .ibnc{list-style:none;padding:0;margin:0 0 10px;display:grid;gap:6px}.ibnc li{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:8px 12px;font-weight:700}.ibnc li.ibn-dir{background:var(--soft)}.ibnc li.ibn-new{border-color:var(--brass);animation:ibn .6s}@keyframes ibn{from{transform:scale(.97)}}
 .ibnv{font-style:italic;color:var(--mut);margin:0 0 6px}.ibnf{background:var(--okbg);border-radius:14px;padding:12px 14px;margin-top:10px}.ibnf b{display:block;margin-bottom:4px}
 .ibnr{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}`);
 const p=ctx.p,lang=curLang(),pre=isPreReader(p),age=p.age!=null?p.age:8;
 const d=Math.min(4,tier(ctx,5)+(age>=12?1:0));
 const rIdx=d<=1?0:d<=3?1:2,route=IB_R[rIdx];
 const st=(p.gm=p.gm||{},p.gm.ibnb=p.gm.ibnb||{});
 if(st.r!==rIdx){const at=st.at&&route.indexOf(st.at);st.r=rIdx;st.i=at>0?at:0;st.at=route[st.i]}
 const nm=id=>IB_S[id]?L4(IB_S[id].n):L4(IB_X[id][0]),llOf=id=>IB_S[id]?IB_S[id].ll:[IB_X[id][1],IB_X[id][2]],xy=id=>ib_XY(...llOf(id));
 const legsPer=d===0?2:3;
 let vb,legMiss=0,chapMiss=0,legsDone=0,clueN=0,cur,tgt,pins=[],ac=new AbortController();
 addEventListener('llc-pause',()=>{try{stopSpeak()}catch(e){}},{signal:ac.signal});
 const alive=()=>{if(!ctx.el.isConnected){ac.abort();return false}return true};
 const sea=lang==='ar'?' dir="rtl"':'';
 const fit=pts=>{let x0=Math.min(...pts.map(q=>q[0])),x1=Math.max(...pts.map(q=>q[0])),y0=Math.min(...pts.map(q=>q[1])),y1=Math.max(...pts.map(q=>q[1]));
  const ar=(ctx.el.clientWidth||390)<600?.8:.56;let w=Math.max(220,x1-x0+120),h=Math.max(y1-y0+100,w*ar);w=Math.max(w,h/ar);
  const cx=(x0+x1)/2,cy=(y0+y1)/2;return[cx-w/2,cy-h/2,w,h]};
 const fs=()=>vb[2]/26;
 function mapSvg(extra){const seenIds=route.slice(0,st.i+1);const pts=seenIds.map(xy);
  return `<svg viewBox="${vb.join(' ')}" id="ibm" role="img" aria-label="map"><rect x="-400" y="-300" width="1900" height="1200" fill="#BFDDE6"/>${GEO.map(([,dd])=>`<path d="${dd}" class="ibn-ld"/>`).join('')}
  ${Object.entries(GEODOT).map(([,[x,y]])=>`<circle cx="${x}" cy="${y}" r="${vb[2]/140}" class="ibn-ld"/>`).join('')}
  ${pts.length>1?`<polyline points="${pts.map(q=>q.join(',')).join(' ')}" class="ibn-rt"/>`:''}
  ${pts.slice(0,-1).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${vb[2]/120}" class="ibn-seen"/>`).join('')}
  ${(()=>{const[x,y]=pts[pts.length-1];return `<circle cx="${x}" cy="${y}" r="${vb[2]/85}" class="ibn-me"/><text x="${x}" y="${y-vb[2]/50}" font-size="${fs()}" text-anchor="middle" class="ibn-l">${esc(nm(cur))}</text>`})()}
  ${extra||''}<g id="ibx"></g><g id="ibt"></g></svg>`}
 function zoomBar(){return `<div class="ibnz"><button class="btn sm" data-z=".7" aria-label="Zoom in">＋</button><button class="btn sm" data-z="1.43" aria-label="Zoom out">－</button></div>`}
 function bindZoom(){$$('[data-z]',ctx.el).forEach(b=>b.onclick=e=>{e.stopPropagation();const f=+b.dataset.z,cx=vb[0]+vb[2]/2,cy=vb[1]+vb[3]/2;vb[2]=Math.max(120,Math.min(1100,vb[2]*f));vb[3]=Math.max(80,Math.min(800,vb[3]*f));vb[0]=cx-vb[2]/2;vb[1]=cy-vb[3]/2;const s=$('#ibm',ctx.el);if(s)s.setAttribute('viewBox',vb.join(' '))})}
 const svgPt=(sv,e)=>{const m=sv.getScreenCTM();if(!m)return[0,0];const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());return[q.x,q.y]};
 // ---- intro / start screen ----
 function intro(){cur=route[st.i];vb=fit([xy(cur),xy(route[Math.min(route.length-1,st.i+1)])]);
  const s=IB_S[cur];const txt=st.i===0?L4(s.f):ib_F(IBT.arrive,nm(cur));
  ctx.el.innerHTML=`<div class="ibnh">${pic('🐫')}<b${sea}>${esc(L4(IBT.route[rIdx]))}</b><span class="pill">${esc(ib_F(IBT.stop,st.i+1,route.length))}</span></div>
  <div class="ibnw">${mapSvg()}</div><div class="ibnf"><b${sea}>${esc(nm(cur))}</b><span${sea}>${esc(txt)}</span> ${sayBtn(txt,lang,L4(IBT.listen))}</div>
  <p class="hint"${sea}>${esc(L4(d>=3?IBT.howTap:IBT.how))}</p><div class="row" style="justify-content:center"><button class="btn pri" id="ibgo">${esc(L4(IBT.setoff))}</button></div>`;
  if(pre)autoSay(txt);$('#ibgo',ctx.el).onclick=()=>{sfx('tap');leg()}}
 // ---- one leg: clues → tap the next stop ----
 let arrived=false;
 function leg(){if(!alive())return;arrived=false;cur=route[st.i];tgt=route[st.i+1];legMiss=0;
  const T=IB_S[tgt],a=llOf(cur),b=llOf(tgt);const brg=ib_BRG(a,b),k8=Math.round(brg/45)%8,km=Math.round(ib_KM(a,b)/100)*100;
  const ks=d===0?[0,1,2]:d===1?[1,2]:d<=3?[0,1]:[0];clueN=ks.length;
  const allK=[...ks,...[0,1,2].filter(i=>!ks.includes(i))];
  const dirLine=d>=1?ib_F(IBT.head,ib_dirLow(k8))+(d>=2?' '+ib_F(IBT.km,km.toLocaleString(lang==='ar'?'ar':lang==='en'?'en':'ru')):''):'';
  // pins
  pins=[];const np=[3,4,5,0,0][d];
  if(np){const others=[...Object.keys(IB_S),...Object.keys(IB_X)].filter(id=>id!==tgt&&id!==cur&&!IB_SACRED.includes(id));
   const tp=xy(tgt);const byD=others.map(id=>[id,Math.hypot(xy(id)[0]-tp[0],xy(id)[1]-tp[1])]).filter(q=>q[1]>38).sort((x,y)=>x[1]-y[1]);
   const pool=byD.slice(0,np+3).map(q=>q[0]);const chosen=[];for(const id of shuffle(pool)){if(chosen.length>=np-1)break;const p0=xy(id);if(chosen.every(c=>Math.hypot(xy(c)[0]-p0[0],xy(c)[1]-p0[1])>30))chosen.push(id)}
   pins=shuffle([tgt,...chosen])}
  vb=np?fit([xy(cur),...pins.map(xy)]):(()=>{const t=xy(tgt),c=xy(cur),j=[rnd(-60,60),rnd(-40,40)];return fit([c,[t[0]+j[0],t[1]+j[1]],[t[0]-j[0]*.3+90,t[1]+60],[t[0]-90,t[1]-50]])})();
  const r=vb[2]/70,lab=d<=1;
  const pinSvg=pins.map(id=>{const[x,y]=xy(id);return `<g class="ibn-pin" data-p="${id}"><circle cx="${x}" cy="${y}" r="${r*2.6}" fill="transparent"/><circle cx="${x}" cy="${y}" r="${r}" class="ibn-dot"/>${lab?`<text x="${x}" y="${y+r*3.2}" font-size="${fs()}" text-anchor="middle" class="ibn-l">${esc(nm(id))}</text>`:''}</g>`}).join('');
  const legIntro=T.v&&T.v[0]===cur?L4(T.v[1]):'';
  const prompt=ib_F(IBT.from,nm(cur));
  const clueLis=n=>allK.slice(0,n).map((i,j)=>`<li class="${j>=clueN?'ibn-new':''}"${sea}>${esc(L4(T.k[i]))}</li>`).join('')+(dirLine?`<li class="ibn-dir"${sea}>${esc(dirLine)}</li>`:'');
  const speakAll=n=>[prompt,...allK.slice(0,n).map(i=>L4(T.k[i])),dirLine].filter(Boolean).join(' ');
  ctx.el.innerHTML=`<div class="ibnh">${pic('🐫')}<p class="prompt" style="margin:0"${sea}>${esc(prompt)}</p><span class="pill">${esc(ib_F(IBT.stop,st.i+2,route.length))}</span></div>
  ${legIntro?`<p class="ibnv"${sea}>${esc(legIntro)}</p>`:''}<div class="row" style="align-items:center;gap:8px;margin-bottom:6px"><b${sea}>${esc(L4(IBT.clues))}</b><span id="ibsay">${sayBtn(speakAll(clueN),lang,L4(IBT.listen))}</span></div>
  <ul class="ibnc" id="ibc">${clueLis(clueN)}</ul>
  <div class="ibnw">${d>=3?zoomBar():''}${mapSvg(pinSvg)}</div><div class="fb" id="fb" aria-live="polite"></div>`;
  if(pre)autoSay(speakAll(clueN));
  const sv=$('#ibm',ctx.el),fb=$('#fb',ctx.el);bindZoom();
  const addClue=()=>{if(clueN<3){clueN++;$('#ibc',ctx.el).innerHTML=clueLis(clueN);$('#ibsay',ctx.el).innerHTML=sayBtn(speakAll(clueN),lang,L4(IBT.listen));return true}return false};
  const hint=()=>{const[x,y]=xy(tgt);const pg=$(`.ibn-pin[data-p="${tgt}"]`,sv);if(pg)pg.classList.add('ibn-hint');else $('#ibx',sv).innerHTML=`<circle cx="${x}" cy="${y}" r="${vb[2]/30}" class="ibn-hc" opacity=".8"/>`};
  const miss=(msg)=>{legMiss++;chapMiss++;sfx('bad');let m=msg;if(legMiss>=1&&addClue())m+=' '+L4(IBT.extra);if(legMiss>=(np?2:3)){hint();m+=' '+L4(IBT.glow)}fb.className='fb bad';fb.innerHTML=`<span${sea}>${esc(m)}</span>`;if(pre)say(m,lang)};
  if(np){$$('.ibn-pin',sv).forEach(g=>g.onclick=e=>{e.stopPropagation();if(ctx.busy)return;const id=g.dataset.p;if(id===tgt)return arrive();g.classList.add('ibn-bad');setTimeout(()=>g.classList.remove('ibn-bad'),800);miss(ib_F(IBT.thats,nm(id)))})}
  else{const rad=d===3?34:26;sv.onclick=e=>{if(ctx.busy)return;const[x,y]=svgPt(sv,e),[tx,ty]=xy(tgt);const dist=Math.hypot(x-tx,y-ty);
    $('#ibt',sv).innerHTML=`<circle cx="${x}" cy="${y}" r="${vb[2]/110}" fill="#C9665A" stroke="#fff" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`;
    if(dist<=rad)return arrive();const k=Math.round(((Math.atan2(tx-x,-(ty-y))*180/Math.PI+360)%360)/45)%8;miss(ib_F(IBT.further,ib_dirLow(k)))}}}
 function arrive(){if(arrived)return;arrived=true;sfx('good');st.i++;st.at=route[st.i];save();legsDone++;const T=IB_S[tgt];const sv=$('#ibm',ctx.el);
  if(sv){const pts=route.slice(0,st.i+1).map(xy);$('#ibt',sv).innerHTML='';$('#ibx',sv).innerHTML=`<polyline points="${pts.map(q=>q.join(',')).join(' ')}" class="ibn-rt"/><circle cx="${xy(tgt)[0]}" cy="${xy(tgt)[1]}" r="${vb[2]/70}" class="ibn-me"/>`;$$('.ibn-pin',sv).forEach(g=>{if(g.dataset.p!==tgt)g.style.opacity=.35})}
  const fact=L4(T.f),head=ib_F(IBT.arrive,nm(tgt));const fb=$('#fb',ctx.el);fb.className='';
  fb.innerHTML=`<div class="ibnf"><b${sea}>${esc(head)}</b><span${sea}>${esc(fact)}</span> ${sayBtn(head+' '+fact,lang,L4(IBT.listen))}</div><div class="row" style="justify-content:center;margin-top:10px"><button class="btn pri" id="ibn">${esc(L4(IBT.cont))}</button></div>`;
  if(pre)autoSay(head+' '+fact);
  const last=st.i>=route.length-1;
  $('#ibn',ctx.el).onclick=()=>{sfx('tap');if(last)return finish();if(legsDone>=legsPer){const m=ib_F(IBT.chap,st.i+1,route.length),first=chapMiss===0;legsDone=0;chapMiss=0;ctx.win(m,first,leg,'geography:routes')}else leg()};
  $('#ibn',ctx.el).focus()}
 function finish(){let km=0;for(let i=1;i<route.length;i++)km+=ib_KM(llOf(route[i-1]),llOf(route[i]));km=Math.round(km/1000)*1000;
  const first=chapMiss===0;chapMiss=0;legsDone=0;st.i=0;st.at=route[0];save();
  cur=route[route.length-1];const pts=route.map(xy);vb=fit(pts);
  const msg=ib_F(IBT.done,km.toLocaleString(lang==='ar'?'ar':lang==='en'?'en':'ru'))+' '+L4(IBT.real);
  ctx.el.innerHTML=`<div class="ibnw"><svg viewBox="${vb.join(' ')}" id="ibm"><rect x="-400" y="-300" width="1900" height="1200" fill="#BFDDE6"/>${GEO.map(([,dd])=>`<path d="${dd}" class="ibn-ld"/>`).join('')}<polyline points="${pts.map(q=>q.join(',')).join(' ')}" class="ibn-rt"/>${route.map(id=>{const[x,y]=xy(id);return `<circle cx="${x}" cy="${y}" r="${vb[2]/130}" class="ibn-seen"/>`}).join('')}</svg></div>
  <div class="ibnf"><span${sea}>${esc(msg)}</span> ${sayBtn(msg,lang,L4(IBT.listen))}</div>`;
  ctx.win(ib_F(IBT.done,km.toLocaleString(lang==='ar'?'ar':lang==='en'?'en':'ru')),first,intro,'geography:routes')}
 intro();
}});
