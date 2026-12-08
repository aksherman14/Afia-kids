// ---------- Ordering content (content-A): Timeline sets, Food chains, Islamic months ----------
// TL_SETS[band] → [{id, title:{en,uz,ru,ar}, yrs, ask?, items:[{t (en), uz?, ru?, ar?, y, c?}]}]
//  yrs:false → y is only the order (no years to reveal). c:true → approximate ("c."). y<0 → BCE.
//  Text only: no pictures of Prophets ﷺ or Companions. Wudu/salah step order is NOT here (guided, not graded; scholar first).
const ORD4=(en,uz,ru,ar)=>({en,uz,ru,ar});
const tlItem=(y,t,uz,ru,ar,x)=>Object.assign({t,y},uz?{uz,ru,ar}:{},x||{});
const TL_SETS={
0:[
 {id:'prayers',title:ORD4('The five daily prayers','Besh vaqt namoz','Пять ежедневных молитв','الصَّلَوَات الخَمْس'),yrs:false,items:[tlItem(1,'Fajr','Bomdod','Фаджр','الفَجْر'),tlItem(2,'Dhuhr','Peshin','Зухр','الظُّهْر'),tlItem(3,'Asr','Asr','Аср','العَصْر'),tlItem(4,'Maghrib','Shom','Магриб','المَغْرِب'),tlItem(5,'Isha','Xufton','Иша','العِشَاء')]},
 {id:'seed',title:ORD4('From seed to tree','Urugʻdan daraxtgacha','От семени до дерева','مِنَ البِذْرَة إِلَى الشَّجَرَة'),yrs:false,items:[tlItem(1,'Seed','Urugʻ','Семя','بِذْرَة',{p:'🌰'}),tlItem(2,'Sprout','Maysa','Росток','بُرْعُم',{p:'🌱'}),tlItem(3,'Young plant','Yosh nihol','Молодое растение','شَتْلَة',{p:'🌿'}),tlItem(4,'Tree','Daraxt','Дерево','شَجَرَة',{p:'🌳'})]},
 {id:'butterfly',title:ORD4('A butterfly grows','Kapalak qanday oʻsadi','Как растёт бабочка','كَيْفَ تَنْمُو الفَرَاشَة'),yrs:false,items:[tlItem(1,'Egg','Tuxum','Яйцо','بَيْضَة'),tlItem(2,'Caterpillar','Qurtcha','Гусеница','يَرَقَة'),tlItem(3,'Chrysalis','Gʻumbak','Куколка','خَادِرَة'),tlItem(4,'Butterfly','Kapalak','Бабочка','فَرَاشَة')]},
 {id:'bread',title:ORD4('How bread is made','Non qanday tayyorlanadi','Как делают хлеб','كَيْفَ يُصْنَع الخُبْز'),yrs:false,items:[tlItem(1,'Plant the wheat','Bugʻdoy ekiladi','Сеют пшеницу','زِرَاعَة القَمْح'),tlItem(2,'Harvest the wheat','Hosil yigʻiladi','Собирают урожай','حَصَاد القَمْح'),tlItem(3,'Grind it into flour','Un tortiladi','Мелют муку','طَحْن الدَّقِيق'),tlItem(4,'Bake the bread','Non yopiladi','Пекут хлеб','خَبْز الخُبْز',{p:'🍞'})]},
 {id:'morning',title:ORD4('My morning','Mening tongim','Моё утро','صَبَاحِي'),yrs:false,items:[tlItem(1,'Wake up and say the dua','Uygʻonib duo qilaman','Просыпаюсь и читаю дуа','أَسْتَيْقِظ وَأَقُول الدُّعَاء'),tlItem(2,'Pray Fajr','Bomdod namozini oʻqiyman','Совершаю намаз Фаджр','أُصَلِّي الفَجْر'),tlItem(3,'Eat breakfast','Nonushta qilaman','Завтракаю','أَتَنَاوَل الفُطُور'),tlItem(4,'Go to school','Maktabga boraman','Иду в школу','أَذْهَب إِلَى المَدْرَسَة')]},
 {id:'grow',title:ORD4('Growing up','Ulgʻayish','Как мы растём','نَكْبَر'),yrs:false,items:[tlItem(1,'Baby','Chaqaloq','Младенец','رَضِيع'),tlItem(2,'Toddler','Kichkintoy','Малыш','طِفْل صَغِير'),tlItem(3,'Child','Bola','Ребёнок','طِفْل'),tlItem(4,'Grown-up','Katta odam','Взрослый','بَالِغ')]},
 {id:'day',title:ORD4('One day','Bir kun','Один день','يَوْم وَاحِد'),yrs:false,items:[tlItem(1,'Sunrise','Quyosh chiqishi','Восход','شُرُوق الشَّمْس'),tlItem(2,'Noon','Tush','Полдень','الظَّهِيرَة'),tlItem(3,'Sunset','Quyosh botishi','Закат','غُرُوب الشَّمْس'),tlItem(4,'Night','Tun','Ночь','اللَّيْل')]},
 {id:'apple',title:ORD4('An apple grows','Olma qanday pishadi','Как растёт яблоко','كَيْفَ تَنْمُو التُّفَّاحَة'),yrs:false,items:[tlItem(1,'Blossom','Gul','Цветок','زَهْرَة',{p:'🌸'}),tlItem(2,'Small green apple','Kichik yashil olma','Маленькое зелёное яблоко','تُفَّاحَة خَضْرَاء صَغِيرَة'),tlItem(3,'Big red apple','Katta qizil olma','Большое красное яблоко','تُفَّاحَة حَمْرَاء كَبِيرَة',{p:'🍎'})]},
 {id:'heat',title:ORD4('Heat it up','Isitamiz','Нагреваем','نُسَخِّن'),yrs:false,items:[tlItem(1,'Ice','Muz','Лёд','جَلِيد'),tlItem(2,'Water','Suv','Вода','مَاء',{p:'💧'}),tlItem(3,'Steam','Bugʻ','Пар','بُخَار')]},
 {id:'size',title:ORD4('Smallest to biggest','Eng kichigidan eng kattasigacha','От самого маленького до самого большого','مِنَ الأَصْغَر إِلَى الأَكْبَر'),yrs:false,ask:ORD4('Put them in order, smallest first.','Eng kichigidan boshlab tartiblang.','Расставь по порядку, начиная с самого маленького.','رَتِّبْهَا مِنَ الأَصْغَر إِلَى الأَكْبَر.'),items:[tlItem(1,'Ant','Chumoli','Муравей','نَمْلَة'),tlItem(2,'Cat','Mushuk','Кошка','قِطَّة',{p:'🐱'}),tlItem(3,'Horse','Ot','Лошадь','حِصَان',{p:'🐴'}),tlItem(4,'Elephant','Fil','Слон','فِيل',{p:'🐘'})]},
 {id:'week',title:ORD4('School days','Maktab kunlari','Школьные дни','أَيَّام الدِّرَاسَة'),yrs:false,items:[tlItem(1,'Monday','Dushanba','Понедельник','الاثْنَيْن'),tlItem(2,'Tuesday','Seshanba','Вторник','الثُّلَاثَاء'),tlItem(3,'Wednesday','Chorshanba','Среда','الأَرْبِعَاء'),tlItem(4,'Thursday','Payshanba','Четверг','الخَمِيس'),tlItem(5,'Friday (Jumuʻah)','Juma','Пятница (Джума)','الجُمُعَة')]}
],
1:[
 {id:'seerah',title:ORD4('Life of the Prophet ﷺ','Paygʻambarimiz ﷺ hayoti','Жизнь Пророка ﷺ','سِيرَة النَّبِيّ ﷺ'),yrs:false,items:[
  tlItem(1,'Born in Makkah in the Year of the Elephant','Makkada, Fil yilida tugʻildilar','Рождение в Мекке в Год слона','الوِلَادَة فِي مَكَّة عَام الفِيل'),
  tlItem(2,'The first revelation in the Cave of Hira','Hiro gʻorida birinchi vahiy','Первое откровение в пещере Хира','نُزُول الوَحْي فِي غَار حِرَاء'),
  tlItem(3,'The Hijrah to Madinah','Madinaga hijrat','Хиджра в Медину','الهِجْرَة إِلَى المَدِينَة'),
  tlItem(4,'The Battle of Badr','Badr jangi','Битва при Бадре','غَزْوَة بَدْر'),
  tlItem(5,'The Treaty of Hudaybiyyah','Hudaybiya sulhi','Худайбийский договор','صُلْح الحُدَيْبِيَة'),
  tlItem(6,'The opening of Makkah','Makkaning fathi','Освобождение Мекки','فَتْح مَكَّة'),
  tlItem(7,'The Farewell Hajj','Vidolashuv haji','Прощальный хадж','حَجَّة الوَدَاع')]},
 {id:'caliphs',title:ORD4('The four rightly guided caliphs','Toʻrt xalifa','Четыре праведных халифа','الخُلَفَاء الرَّاشِدُون'),yrs:false,note:ORD4('May Allah be pleased with them.','Alloh ulardan rozi boʻlsin.','Да будет доволен ими Аллах.','رَضِيَ اللهُ عَنْهُم'),items:[
  tlItem(1,'Abu Bakr as-Siddiq','Abu Bakr Siddiq','Абу Бакр ас-Сиддик','أَبُو بَكْر الصِّدِّيق'),tlItem(2,'Umar ibn al-Khattab','Umar ibn Xattob','Умар ибн аль-Хаттаб','عُمَر بْن الخَطَّاب'),
  tlItem(3,'Uthman ibn Affan','Usmon ibn Affon','Усман ибн Аффан','عُثْمَان بْن عَفَّان'),tlItem(4,'Ali ibn Abi Talib','Ali ibn Abu Tolib','Али ибн Абу Талиб','عَلِيّ بْن أَبِي طَالِب')]},
 {id:'prophets',title:ORD4('Prophets in order','Paygʻambarlar tartibi','Пророки по порядку','الأَنْبِيَاء بِالتَّرْتِيب'),yrs:false,note:ORD4('Peace be upon them all.','Ularning barchasiga salom boʻlsin.','Мир им всем.','عَلَيْهِمُ السَّلَام'),items:[
  tlItem(1,'Adam','Odam','Адам','آدَم'),tlItem(2,'Nuh','Nuh','Нух','نُوح'),tlItem(3,'Ibrahim','Ibrohim','Ибрахим','إِبْرَاهِيم'),tlItem(4,'Musa','Muso','Муса','مُوسَى'),tlItem(5,'Isa','Iso','Иса','عِيسَى'),tlItem(6,'Muhammad ﷺ','Muhammad ﷺ','Мухаммад ﷺ','مُحَمَّد ﷺ')]},
 {id:'ibrahim-family',title:ORD4('The family of Ibrahim','Ibrohim alayhissalom oilasi','Семья Ибрахима','آل إِبْرَاهِيم'),yrs:false,note:ORD4('Peace be upon them all.','Ularning barchasiga salom boʻlsin.','Мир им всем.','عَلَيْهِمُ السَّلَام'),items:[
  tlItem(1,'Ibrahim','Ibrohim','Ибрахим','إِبْرَاهِيم'),tlItem(2,'Ismail and Ishaq','Ismoil va Ishoq','Исмаил и Исхак','إِسْمَاعِيل وَإِسْحَاق'),tlItem(3,'Yaqub','Yaʼqub','Якуб','يَعْقُوب'),tlItem(4,'Yusuf','Yusuf','Юсуф','يُوسُف')]},
 {id:'musa-sulayman',title:ORD4('From Musa to Sulayman','Musodan Sulaymongacha','От Мусы до Сулеймана','مِنْ مُوسَى إِلَى سُلَيْمَان'),yrs:false,note:ORD4('Peace be upon them all.','Ularning barchasiga salom boʻlsin.','Мир им всем.','عَلَيْهِمُ السَّلَام'),items:[
  tlItem(1,'Musa','Muso','Муса','مُوسَى'),tlItem(2,'Dawud','Dovud','Дауд','دَاوُود'),tlItem(3,'Sulayman','Sulaymon','Сулейман','سُلَيْمَان')]},
 {id:'travel',title:ORD4('How people travelled','Odamlar qanday sayohat qilgan','Как путешествовали люди','كَيْفَ سَافَرَ النَّاس'),yrs:false,ask:ORD4('Put them in order, oldest first.','Eng qadimgisidan boshlab tartiblang.','Расставь по порядку, начиная с самого древнего.','رَتِّبْهَا مِنَ الأَقْدَم إِلَى الأَحْدَث.'),items:[
  tlItem(1,'On foot','Piyoda','Пешком','مَشْيًا'),tlItem(2,'Camel caravan','Karvon','Караван верблюдов','قَافِلَة الجِمَال'),tlItem(3,'Steam train','Bugʻ poyezdi','Паровоз','قِطَار بُخَارِيّ',{p:'🚆'}),
  tlItem(4,'Car','Mashina','Автомобиль','سَيَّارَة'),tlItem(5,'Aeroplane','Samolyot','Самолёт','طَائِرَة',{p:'✈️'}),tlItem(6,'Rocket to the Moon','Oyga raketa','Ракета к Луне','صَارُوخ إِلَى القَمَر')]},
 {id:'history-a',title:ORD4('Journeys and cities','Safarlar va shaharlar','Путешествия и города','رِحْلَات وَمُدُن'),yrs:true,items:ORDER_SETS.history[0]},
 {id:'wide',title:ORD4('Far apart in time','Turli asrlar','Разные века','قُرُون مُتَبَاعِدَة'),yrs:true,items:[tlItem(570,'The Prophet ﷺ is born in Makkah',0,0,0,{c:true}),tlItem(810,'Imam al-Bukhari is born in Bukhara'),tlItem(1557,'Mimar Sinan completes the Süleymaniye Mosque'),tlItem(1969,'People first walk on the Moon')]},
 {id:'golden-a',title:ORD4('Muslim scientists','Musulmon olimlar','Мусульманские учёные','عُلَمَاء مُسْلِمُون'),yrs:true,items:[tlItem(751,'Papermaking begins in Samarkand',0,0,0,{c:true}),tlItem(820,'Al-Khwarizmi writes his book on algebra',0,0,0,{c:true}),tlItem(973,'Al-Biruni is born in Khwarazm'),tlItem(1015,'Ibn al-Haytham writes the Book of Optics',0,0,0,{c:true}),tlItem(1206,'Al-Jazari finishes his Book of Ingenious Devices')]}
],
2:[
 {id:'seerah-makkah',title:ORD4('The Seerah: Makkah years','Sira: Makka davri','Сира: мекканский период','السِّيرَة: العَهْد المَكِّيّ'),yrs:true,items:[tlItem(570,'The Prophet ﷺ is born in Makkah',0,0,0,{c:true}),tlItem(610,'The first revelation in the Cave of Hira',0,0,0,{c:true}),tlItem(615,'The first Muslims migrate to Abyssinia',0,0,0,{c:true}),tlItem(619,'The Year of Sorrow',0,0,0,{c:true}),tlItem(622,'The Hijrah to Madinah')]},
 {id:'seerah-madinah',title:ORD4('The Seerah: Madinah years','Sira: Madina davri','Сира: мединский период','السِّيرَة: العَهْد المَدَنِيّ'),yrs:true,items:[tlItem(624,'The Battle of Badr'),tlItem(625,'The Battle of Uhud'),tlItem(627,'The Battle of the Trench (Khandaq)'),tlItem(628,'The Treaty of Hudaybiyyah'),tlItem(630,'The opening of Makkah'),tlItem(632,'The Farewell Hajj')]},
 {id:'caliphs-years',title:ORD4('The rightly guided caliphs','Xalifalar','Праведные халифы','الخُلَفَاء الرَّاشِدُون'),yrs:true,items:[tlItem(632,'Abu Bakr becomes caliph'),tlItem(634,'Umar becomes caliph'),tlItem(644,'Uthman becomes caliph'),tlItem(656,'Ali becomes caliph')]},
 {id:'history-b',title:ORD4('Scholars and builders','Olimlar va meʼmorlar','Учёные и зодчие','عُلَمَاء وَبُنَاة'),yrs:true,items:ORDER_SETS.history[1]},
 {id:'history-c',title:ORD4('Mixed eras','Turli davrlar','Разные эпохи','عُصُور مُخْتَلِفَة'),yrs:true,items:ORDER_SETS.history[2].map(x=>/Edhi/.test(x.t)?{...x,t:'Abdul Sattar Edhi opens his first free clinic in Karachi'}:x)},
 {id:'mosques-a',title:ORD4('Great mosques I','Buyuk masjidlar I','Великие мечети I','مَسَاجِد عَظِيمَة ١'),yrs:true,items:[tlItem(622,'Masjid Quba is built'),tlItem(670,'The Great Mosque of Kairouan is founded'),tlItem(691,'The Dome of the Rock is completed'),tlItem(715,'The Umayyad Mosque in Damascus is completed'),tlItem(785,'Work begins on the Great Mosque of Córdoba')]},
 {id:'mosques-b',title:ORD4('Great mosques II','Buyuk masjidlar II','Великие мечети II','مَسَاجِد عَظِيمَة ٢'),yrs:true,items:[tlItem(972,'Al-Azhar Mosque is completed in Cairo'),tlItem(1557,'The Süleymaniye Mosque is completed'),tlItem(1616,'The Sultan Ahmed Mosque is completed'),tlItem(1673,'The Badshahi Mosque is completed in Lahore'),tlItem(1986,'The Faisal Mosque is completed in Islamabad')]},
 {id:'golden-b',title:ORD4('Science of the Golden Age','Oltin davr ilmi','Наука золотого века','عِلْم العَصْر الذَّهَبِيّ'),yrs:true,items:[tlItem(795,'A paper mill opens in Baghdad',0,0,0,{c:true}),tlItem(820,'Al-Khwarizmi writes his book on algebra',0,0,0,{c:true}),tlItem(1015,'Ibn al-Haytham writes the Book of Optics',0,0,0,{c:true}),tlItem(1025,'Ibn Sina completes the Canon of Medicine',0,0,0,{c:true}),tlItem(1154,'Al-Idrisi makes his world map'),tlItem(1206,'Al-Jazari finishes his Book of Ingenious Devices')]},
 {id:'central-asia',title:ORD4('Scholars of Central Asia','Markaziy Osiyo allomalari','Учёные Центральной Азии','عُلَمَاء آسِيَا الوُسْطَى'),yrs:true,items:[tlItem(810,'Imam al-Bukhari is born'),tlItem(824,'Imam al-Tirmidhi is born',0,0,0,{c:true}),tlItem(973,'Al-Biruni is born in Khwarazm'),tlItem(980,'Ibn Sina is born near Bukhara'),tlItem(1428,'Ulugh Beg’s observatory is built in Samarkand',0,0,0,{c:true}),tlItem(1636,'The Sher-Dor Madrasa is completed in Samarkand')]},
 {id:'abbasids',title:ORD4('The Abbasids','Abbosiylar','Аббасиды','العَبَّاسِيُّون'),yrs:true,items:[tlItem(750,'The Abbasid caliphate begins'),tlItem(762,'Baghdad is founded'),tlItem(786,'Harun al-Rashid becomes caliph'),tlItem(813,'Al-Maʼmun becomes caliph'),tlItem(1258,'The Mongols destroy Baghdad')]}
],
3:[
 {id:'andalus',title:ORD4('Al-Andalus','Andalus','Аль-Андалус','الأَنْدَلُس'),yrs:true,items:[tlItem(711,'Muslims cross into Iberia'),tlItem(756,'Abd al-Rahman I founds the Emirate of Córdoba'),tlItem(785,'Work begins on the Great Mosque of Córdoba'),tlItem(929,'Abd al-Rahman III declares the Caliphate of Córdoba'),tlItem(1238,'Work begins on the Alhambra in Granada',0,0,0,{c:true}),tlItem(1492,'Granada, the last Muslim kingdom in Spain, falls')]},
 {id:'ottomans',title:ORD4('The Ottomans','Usmoniylar','Османы','العُثْمَانِيُّون'),yrs:true,items:[tlItem(1299,'Osman I founds the Ottoman state',0,0,0,{c:true}),tlItem(1453,'Mehmed II opens Constantinople (Istanbul)'),tlItem(1557,'The Süleymaniye Mosque is completed'),tlItem(1575,'The Selimiye Mosque is completed in Edirne'),tlItem(1616,'The Sultan Ahmed Mosque is completed'),tlItem(1922,'The Ottoman sultanate ends')]},
 {id:'timurids',title:ORD4('Temur to Babur','Temurdan Boburgacha','От Тимура до Бабура','مِنْ تَيْمُور إِلَى بَابُر'),yrs:true,items:[tlItem(1370,'Amir Temur makes Samarkand his capital'),tlItem(1399,'Work begins on the Bibi-Khanym Mosque'),tlItem(1420,'Ulugh Beg’s madrasa on the Registan is completed'),tlItem(1428,'Ulugh Beg’s observatory is built',0,0,0,{c:true}),tlItem(1526,'Babur founds the Mughal Empire'),tlItem(1636,'The Sher-Dor Madrasa is completed')]},
 {id:'mughals',title:ORD4('The Mughals','Boburiylar','Империя Великих Моголов','المُغُول فِي الهِنْد'),yrs:true,items:[tlItem(1526,'Babur wins at Panipat'),tlItem(1556,'Akbar becomes emperor'),tlItem(1656,'The Jama Masjid in Delhi is completed'),tlItem(1673,'The Badshahi Mosque is completed in Lahore')]},
 {id:'uzbekistan',title:ORD4('Uzbekistan through time','Oʻzbekiston tarixi','Узбекистан сквозь века','أُوزْبَكِسْتَان عَبْرَ التَّارِيخ'),yrs:true,items:[tlItem(810,'Imam al-Bukhari is born in Bukhara'),tlItem(1370,'Amir Temur makes Samarkand his capital'),tlItem(1420,'Ulugh Beg’s madrasa is completed'),tlItem(1966,'An earthquake hits Tashkent; the city is rebuilt'),tlItem(1977,'The Tashkent Metro opens'),tlItem(1991,'Uzbekistan becomes independent')]},
 {id:'world',title:ORD4('World history','Jahon tarixi','Всемирная история','تَارِيخ العَالَم'),yrs:true,items:[tlItem(-2560,'The Great Pyramid of Giza is built',0,0,0,{c:true}),tlItem(622,'The Hijrah: year 1 of the Islamic calendar'),tlItem(1450,'Gutenberg’s printing press',0,0,0,{c:true}),tlItem(1903,'The first powered aeroplane flight'),tlItem(1969,'People first walk on the Moon'),tlItem(1991,'The World Wide Web goes public'),tlItem(2007,'The first iPhone goes on sale')]},
 {id:'discoveries',title:ORD4('Great discoveries','Buyuk kashfiyotlar','Великие открытия','اكْتِشَافَات عَظِيمَة'),yrs:true,items:[tlItem(1015,'Ibn al-Haytham’s Book of Optics',0,0,0,{c:true}),tlItem(1242,'Ibn al-Nafis describes blood flow through the lungs',0,0,0,{c:true}),tlItem(1687,'Newton publishes his laws of motion'),tlItem(1869,'Mendeleev’s periodic table'),tlItem(1928,'Fleming discovers penicillin'),tlItem(1953,'The double-helix structure of DNA is described'),tlItem(2003,'The Human Genome Project is completed')]},
 {id:'imams',title:ORD4('Great imams and scholars','Buyuk imomlar va allomalar','Великие имамы и учёные','أَئِمَّة وَعُلَمَاء كِبَار'),yrs:true,note:ORD4('May Allah have mercy on them.','Alloh ularni rahmat qilsin.','Да помилует их Аллах.','رَحِمَهُمُ الله'),items:[tlItem(699,'Imam Abu Hanifa is born in Kufa',0,0,0,{c:true}),tlItem(711,'Imam Malik is born in Madinah',0,0,0,{c:true}),tlItem(767,'Imam al-Shafiʻi is born in Gaza'),tlItem(780,'Imam Ahmad ibn Hanbal is born in Baghdad'),tlItem(1058,'Al-Ghazali is born in Tus'),tlItem(1332,'Ibn Khaldun is born in Tunis')]},
 {id:'explorers',title:ORD4('Explorers and mapmakers','Sayyohlar va xaritachilar','Путешественники и картографы','رَحَّالَة وَرَسَّامُو خَرَائِط'),yrs:true,items:[tlItem(1154,'Al-Idrisi makes his world map'),tlItem(1325,'Ibn Battuta sets out from Tangier'),tlItem(1405,'Admiral Zheng He’s first voyage',0,0,0,{c:true}),tlItem(1437,'Ulugh Beg’s star catalogue is finished',0,0,0,{c:true}),tlItem(1513,'Piri Reis draws his world map')]},
 {id:'modern',title:ORD4('Modern times','Yangi davr','Новое время','العَصْر الحَدِيث'),yrs:true,items:[tlItem(1922,'The Ottoman sultanate ends'),tlItem(1951,'Abdul Sattar Edhi opens his first free clinic in Karachi'),tlItem(1969,'People first walk on the Moon'),tlItem(1975,'Muhammad Ali embraces Sunni Islam'),tlItem(1986,'The Faisal Mosque is completed in Islamabad'),tlItem(1991,'Uzbekistan becomes independent')]}
]};
// Year label for reveals: 'c. 570 CE', '2560 BCE', with optional AH (approx.) for CE ≥ 622.
const tlYear=(x,ah)=>{const y=x.y;if(y<0)return(x.c?'c. ':'')+(-y)+' BCE';let s=(x.c?'c. ':'')+y;if(ah&&y>=622)s+=` CE · ${Math.max(1,Math.round((y-622)*33/32))} AH`;return s};

// ---------- Food chains: every animal has a closed-eye sticker (p in ART). No pigs, no poisonous plants/fungi. ----------
// FOOD_CHAINS[band] → [{id, hab:{en,..}, items:[{k, t, p, y, r}]}]   r = role key (FC_ROLE)
const FC_N={sun:ORD4('Sun','Quyosh','Солнце','الشَّمْس'),grass:ORD4('Grass','Oʻt','Трава','العُشْب'),leaves:ORD4('Acacia leaves','Akatsiya barglari','Листья акации','أَوْرَاق السَّنْط'),
 flowers:ORD4('Flowers','Gullar','Цветы','الأَزْهَار'),corn:ORD4('Corn','Makkajoʻxori','Кукуруза','الذُّرَة'),seeds:ORD4('Seeds','Urugʻlar','Семена','البُذُور'),algae:ORD4('Water plants (algae)','Suv oʻtlari','Водоросли','الطَّحَالِب'),
 rabbit:ORD4('Rabbit','Quyon','Кролик','الأَرْنَب'),fox:ORD4('Fox','Tulki','Лиса','الثَّعْلَب'),zebra:ORD4('Zebra','Zebra','Зебра','الحِمَار الوَحْشِيّ'),lion:ORD4('Lion','Sher','Лев','الأَسَد'),
 deer:ORD4('Deer','Bugʻu','Олень','الأَيِّل'),wolf:ORD4('Wolf','Boʻri','Волк','الذِّئْب'),bee:ORD4('Bee','Ari','Пчела','النَّحْلَة'),sheep:ORD4('Sheep','Qoʻy','Овца','الخَرُوف'),hen:ORD4('Hen','Tovuq','Курица','الدَّجَاجَة'),
 giraffe:ORD4('Giraffe','Jirafa','Жираф','الزَّرَافَة'),bird:ORD4('Small bird','Kichik qush','Маленькая птица','طَائِر صَغِير'),beeeater:ORD4('Bee-eater bird','Qizilishton qush','Щурка','الوَرْوَار'),falcon:ORD4('Falcon','Lochin','Сокол','الصَّقْر'),
 duck:ORD4('Duck','Oʻrdak','Утка','البَطَّة'),smallfish:ORD4('Small fish','Mayda baliq','Мелкая рыба','سَمَكَة صَغِيرَة'),bigfish:ORD4('Big fish','Katta baliq','Крупная рыба','سَمَكَة كَبِيرَة'),bear:ORD4('Bear','Ayiq','Медведь','الدُّبّ'),
 cow:ORD4('Cow','Sigir','Корова','البَقَرَة'),horse:ORD4('Horse','Ot','Лошадь','الحِصَان'),elephant:ORD4('Elephant','Fil','Слон','الفِيل'),camel:ORD4('Camel','Tuya','Верблюд','الجَمَل'),shrubs:ORD4('Desert shrubs','Choʻl butalari','Пустынные кустарники','شُجَيْرَات الصَّحْرَاء'),eagle:ORD4('Eagle','Burgut','Орёл','العُقَاب'),
 tadpole:ORD4('Tadpoles (young frogs)','Itbaliqlar (qurbaqa bolalari)','Головастики','الشَّرَاغِيف'),decomp:ORD4('Decomposers (bacteria and fungi)','Parchalovchilar (bakteriya va zamburugʻlar)','Редуценты (бактерии и грибы)','المُحَلِّلَات (البَكْتِيرْيَا وَالفُطْرِيَّات)')};
const FC_P={sun:'☀️',grass:'🌾',leaves:'🌿',flowers:'🌸',corn:'🌽',seeds:'🌾',algae:'🌿',rabbit:'🐇',fox:'🦊',zebra:'🦓',lion:'🦁',deer:'🦌',wolf:'🐺',bee:'🐝',sheep:'🐑',hen:'🐔',giraffe:'🦒',bird:'🐦',beeeater:'🐦',falcon:'🦅',duck:'🦆',smallfish:'🐟',bigfish:'🐟',bear:'🐻',tadpole:'🐸',decomp:null,cow:'🐄',horse:'🐎',elephant:'🐘',camel:'🐫',shrubs:'🌿',eagle:'🦅'};
const FC_ROLE={source:ORD4('Energy source (not alive)','Energiya manbai (jonsiz)','Источник энергии (неживой)','مَصْدَر الطَّاقَة (غَيْر حَيّ)'),producer:ORD4('Producer','Ishlab chiqaruvchi','Продуцент','مُنْتِج'),
 herbivore:ORD4('Herbivore','Oʻtxoʻr','Травоядное','آكِل أَعْشَاب'),omnivore:ORD4('Omnivore','Hammaxoʻr','Всеядное','قَارِت'),carnivore:ORD4('Carnivore','Yirtqich','Хищник','آكِل لُحُوم'),
 top:ORD4('Top predator','Eng yuqori yirtqich','Высший хищник','مُفْتَرِس قِمَّة'),decomposer:ORD4('Decomposer','Parchalovchi','Редуцент','مُحَلِّل')};
const fcChain=(id,hab,keys,roles)=>({id,hab,items:keys.map((k,i)=>({k,t:FC_N[k].en,p:FC_P[k],y:i+1,r:roles[i]}))});
const FC_HAB={field:ORD4('Field','Dala','Поле','الحَقْل'),savanna:ORD4('Savanna','Savanna','Саванна','السَّافَانَا'),forest:ORD4('Forest','Oʻrmon','Лес','الغَابَة'),garden:ORD4('Garden','Bogʻ','Сад','الحَدِيقَة'),farm:ORD4('Farm','Ferma','Ферма','المَزْرَعَة'),pond:ORD4('Pond and river','Hovuz va daryo','Пруд и река','البِرْكَة وَالنَّهْر'),meadow:ORD4('Meadow','Yaylov','Луг','المَرْج'),desert:ORD4('Desert','Choʻl','Пустыня','الصَّحْرَاء')};
const FOOD_CHAINS={
0:[fcChain('rabbit-fox',FC_HAB.field,['sun','grass','rabbit','fox'],['source','producer','herbivore','carnivore']),
 fcChain('zebra-lion',FC_HAB.savanna,['sun','grass','zebra','lion'],['source','producer','herbivore','carnivore']),
 fcChain('deer-wolf',FC_HAB.forest,['sun','grass','deer','wolf'],['source','producer','herbivore','carnivore']),
 fcChain('flower-bee',FC_HAB.garden,['sun','flowers','bee'],['source','producer','herbivore']),
 fcChain('grass-sheep',FC_HAB.meadow,['sun','grass','sheep'],['source','producer','herbivore']),
 fcChain('corn-hen',FC_HAB.farm,['sun','corn','hen'],['source','producer','omnivore']),
 fcChain('leaves-giraffe',FC_HAB.savanna,['sun','leaves','giraffe'],['source','producer','herbivore']),
 fcChain('grass-cow',FC_HAB.farm,['sun','grass','cow'],['source','producer','herbivore']),
 fcChain('grass-horse',FC_HAB.meadow,['sun','grass','horse'],['source','producer','herbivore']),
 fcChain('grass-elephant',FC_HAB.savanna,['sun','grass','elephant'],['source','producer','herbivore']),
 fcChain('shrubs-camel',FC_HAB.desert,['sun','shrubs','camel'],['source','producer','herbivore']),
 fcChain('seeds-bird',FC_HAB.garden,['sun','seeds','bird'],['source','producer','herbivore']),
 fcChain('grass-rabbit-wolf',FC_HAB.forest,['sun','grass','rabbit','wolf'],['source','producer','herbivore','carnivore'])],
1:[fcChain('corn-hen-fox',FC_HAB.farm,['sun','corn','hen','fox'],['source','producer','omnivore','carnivore']),
 fcChain('seeds-bird-falcon',FC_HAB.field,['sun','seeds','bird','falcon'],['source','producer','herbivore','carnivore']),
 fcChain('algae-duck-fox',FC_HAB.pond,['sun','algae','duck','fox'],['source','producer','omnivore','carnivore']),
 fcChain('grass-sheep-wolf',FC_HAB.meadow,['sun','grass','sheep','wolf'],['source','producer','herbivore','carnivore']),
 fcChain('leaves-giraffe-lion',FC_HAB.savanna,['sun','leaves','giraffe','lion'],['source','producer','herbivore','carnivore']),
 fcChain('bee-falcon',FC_HAB.meadow,['sun','flowers','bee','beeeater','falcon'],['source','producer','herbivore','carnivore','top']),
 fcChain('grass-rabbit-eagle',FC_HAB.field,['sun','grass','rabbit','eagle'],['source','producer','herbivore','carnivore']),
 fcChain('grass-zebra-lion',FC_HAB.savanna,['sun','grass','zebra','lion'],['source','producer','herbivore','carnivore']),
 fcChain('algae-fish-eagle',FC_HAB.pond,['sun','algae','smallfish','eagle'],['source','producer','herbivore','carnivore']),
 fcChain('seeds-hen-fox',FC_HAB.farm,['sun','seeds','hen','fox'],['source','producer','omnivore','carnivore'])],
2:[fcChain('bee-falcon',FC_HAB.meadow,['sun','flowers','bee','beeeater','falcon'],['source','producer','herbivore','carnivore','top']),
 fcChain('fish-bear',FC_HAB.pond,['sun','algae','smallfish','bigfish','bear'],['source','producer','herbivore','carnivore','top']),
 fcChain('tadpole-bear',FC_HAB.pond,['sun','algae','tadpole','bigfish','bear'],['source','producer','herbivore','carnivore','top']),
 fcChain('fish-duck-fox',FC_HAB.pond,['sun','algae','smallfish','duck','fox'],['source','producer','herbivore','omnivore','top']),
 fcChain('rabbit-fox',FC_HAB.field,['sun','grass','rabbit','fox'],['source','producer','herbivore','top']),
 fcChain('fish-eagle',FC_HAB.pond,['sun','algae','smallfish','bigfish','eagle'],['source','producer','herbivore','carnivore','top']),
 fcChain('deer-wolf-t',FC_HAB.forest,['sun','grass','deer','wolf'],['source','producer','herbivore','top']),
 fcChain('seeds-bird-falcon-t',FC_HAB.field,['sun','seeds','bird','falcon'],['source','producer','herbivore','top']),
 fcChain('corn-hen-fox-t',FC_HAB.farm,['sun','corn','hen','fox'],['source','producer','omnivore','top'])],
3:[fcChain('bee-falcon-d',FC_HAB.meadow,['sun','flowers','bee','beeeater','falcon','decomp'],['source','producer','herbivore','carnivore','top','decomposer']),
 fcChain('fish-bear-d',FC_HAB.pond,['sun','algae','smallfish','bigfish','bear','decomp'],['source','producer','herbivore','carnivore','top','decomposer']),
 fcChain('tadpole-bear-d',FC_HAB.pond,['sun','algae','tadpole','bigfish','bear','decomp'],['source','producer','herbivore','carnivore','top','decomposer']),
 fcChain('fish-duck-fox-d',FC_HAB.pond,['sun','algae','smallfish','duck','fox','decomp'],['source','producer','herbivore','omnivore','top','decomposer']),
 fcChain('zebra-lion-d',FC_HAB.savanna,['sun','grass','zebra','lion','decomp'],['source','producer','herbivore','top','decomposer']),
 fcChain('fish-eagle-d',FC_HAB.pond,['sun','algae','smallfish','bigfish','eagle','decomp'],['source','producer','herbivore','carnivore','top','decomposer']),
 fcChain('deer-wolf-d',FC_HAB.forest,['sun','grass','deer','wolf','decomp'],['source','producer','herbivore','top','decomposer']),
 fcChain('seeds-bird-falcon-d',FC_HAB.field,['sun','seeds','bird','falcon','decomp'],['source','producer','herbivore','top','decomposer']),
 fcChain('rabbit-eagle-d',FC_HAB.field,['sun','grass','rabbit','eagle','decomp'],['source','producer','herbivore','top','decomposer'])]
};
// "Who eats whom" hint for a wrong pair: fcHint(a,b,lang) → "Fox eats Rabbit".
const FC_EATS=ORD4('{b} eats {a}','{b} {a}ni yeydi','{b} ест: {a}','{b} يَأْكُل {a}');
const fcHint=(a,b,lang)=>{if(a.k==='sun')return ORD4('Plants take energy from the Sun','Oʻsimliklar energiyani Quyoshdan oladi','Растения получают энергию от Солнца','تَأْخُذ النَّبَاتَات الطَّاقَة مِنَ الشَّمْس')[lang]||'';if(b.k==='decomp')return FC_ROLE.decomposer[lang]+': '+FC_N.decomp[lang];const f=FC_EATS[lang]||FC_EATS.en;return f.replace('{a}',(FC_N[a.k][lang]||a.t)).replace('{b}',(FC_N[b.k][lang]||b.t))};

// ---------- Islamic (Hijri) months in four languages ----------
// ev = agreed key events only (no disputed dates). sacred = the four sacred months (Quran 9:36; Sahih al-Bukhari 4662).
const MONTHS4=[
 {n:1,en:'Muharram',uz:'Muharram',ru:'Мухаррам',ar:'مُحَرَّم',sacred:true,ev:ORD4('Islamic New Year; the fast of Ashura is on the 10th','Hijriy yangi yil; 10-kuni Ashuro roʻzasi','Новый год по хиджре; 10-го — пост Ашура','رَأْس السَّنَة الهِجْرِيَّة، وَصِيَام عَاشُورَاء فِي العَاشِر')},
 {n:2,en:'Safar',uz:'Safar',ru:'Сафар',ar:'صَفَر'},
 {n:3,en:'Rabi‘ al-Awwal',uz:'Rabiul avval',ru:'Раби аль-авваль',ar:'رَبِيع الأَوَّل'},
 {n:4,en:'Rabi‘ al-Akhir',uz:'Rabiul oxir',ru:'Раби ас-сани',ar:'رَبِيع الآخِر'},
 {n:5,en:'Jumada al-Ula',uz:'Jumodul avval',ru:'Джумада аль-уля',ar:'جُمَادَى الأُولَى'},
 {n:6,en:'Jumada al-Akhirah',uz:'Jumodul oxir',ru:'Джумада ас-сани',ar:'جُمَادَى الآخِرَة'},
 {n:7,en:'Rajab',uz:'Rajab',ru:'Раджаб',ar:'رَجَب',sacred:true},
 {n:8,en:'Sha‘ban',uz:'Shaʼbon',ru:'Шаабан',ar:'شَعْبَان',ev:ORD4('The month before Ramadan','Ramazondan oldingi oy','Месяц перед Рамаданом','الشَّهْر الَّذِي قَبْل رَمَضَان')},
 {n:9,en:'Ramadan',uz:'Ramazon',ru:'Рамадан',ar:'رَمَضَان',ev:ORD4('The month of fasting; the Quran began to be revealed','Roʻza oyi; Qurʼon nozil boʻla boshlagan','Месяц поста; начало ниспослания Корана','شَهْر الصِّيَام، وَفِيه بَدَأ نُزُول القُرْآن')},
 {n:10,en:'Shawwal',uz:'Shavvol',ru:'Шавваль',ar:'شَوَّال',ev:ORD4('Eid al-Fitr is on the 1st','1-kuni Ramazon hayiti','1-го — Ураза-байрам (Ид аль-Фитр)','عِيد الفِطْر فِي أَوَّلِه')},
 {n:11,en:'Dhul-Qa‘dah',uz:'Zulqaʼda',ru:'Зуль-каада',ar:'ذُو القَعْدَة',sacred:true},
 {n:12,en:'Dhul-Hijjah',uz:'Zulhijja',ru:'Зуль-хиджа',ar:'ذُو الحِجَّة',sacred:true,ev:ORD4('Hajj; Eid al-Adha is on the 10th','Haj; 10-kuni Qurbon hayiti','Хадж; 10-го — Курбан-байрам (Ид аль-Адха)','الحَجّ، وَعِيد الأَضْحَى فِي العَاشِر')}
];
// Captions for the reveal strip of orderGame, by kind. (Islamic Months must use 'months', not the food-chain caption.)
const ORDER_CAPTIONS={
 chain:ORD4('Each arrow shows energy passing to the next living thing.','Har bir strelka energiyaning keyingi jonzotga oʻtishini koʻrsatadi.','Каждая стрелка показывает, как энергия переходит к следующему живому существу.','يُبَيِّن كُلّ سَهْم انْتِقَال الطَّاقَة إِلَى الكَائِن الحَيّ التَّالِي.'),
 months:ORD4('Twelve months make one Hijri year. Each month begins with the new crescent moon.','Oʻn ikki oy bir hijriy yilni tashkil qiladi. Har bir oy yangi hilol bilan boshlanadi.','Двенадцать месяцев составляют один год по хиджре. Каждый месяц начинается с появления нового полумесяца.','اثْنَا عَشَرَ شَهْرًا تُكَوِّن السَّنَة الهِجْرِيَّة، وَيَبْدَأ كُلّ شَهْر بِالهِلَال الجَدِيد.'),
 time:ORD4('Dots show when each event happened.','Nuqtalar har bir voqea qachon boʻlganini koʻrsatadi.','Точки показывают, когда произошло каждое событие.','تُبَيِّن النِّقَاط مَتَى وَقَعَ كُلّ حَدَث.')
};
