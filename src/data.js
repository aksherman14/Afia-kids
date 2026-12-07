// ---------- Content data ----------
const LANGS={en:'English',uz:'Oʻzbekcha',ru:'Русский',ar:'العربية'};
const VOICE={en:'en',uz:'uz',ru:'ru',ar:'ar'};
// Picture vocabulary in four languages. Uzbek letter combinations (sh, ch, oʻ, gʻ, ng) are single tiles.
// Fields: p = picture (emoji key; drawn with pic()), img = sticker name in ART or null (null → no closed-eye sticker yet: don't use in picture modes),
// ar = plain Arabic (audio clip id + spelling tiles), arv = vowelled Arabic for display, th = theme, age = youngest suggested age.
// The first 20 entries keep their order (UWORDS, audio). More words are added in content/vocab.js.
const VOCAB=[
 {p:'🍎',en:'apple',uz:'olma',ru:'яблоко',ar:'تفاحة',arv:'تُفَّاحَة',img:'apple',th:'food',age:3},
 {p:'🐱',en:'cat',uz:'mushuk',ru:'кошка',ar:'قطة',arv:'قِطَّة',img:'cat',th:'animals',age:3},
 {p:'🐶',en:'dog',uz:'it',ru:'собака',ar:'كلب',arv:'كَلْب',img:'dog',th:'animals',age:3},
 {p:'🏠',en:'house',uz:'uy',ru:'дом',ar:'بيت',arv:'بَيْت',img:'house',th:'home',age:3},
 {p:'☀️',en:'sun',uz:'quyosh',ru:'солнце',ar:'شمس',arv:'شَمْس',img:'sun',th:'nature',age:3},
 {p:'📖',en:'book',uz:'kitob',ru:'книга',ar:'كتاب',arv:'كِتَاب',img:'book',th:'school',age:3},
 {p:'🐟',en:'fish',uz:'baliq',ru:'рыба',ar:'سمكة',arv:'سَمَكَة',img:'fish',th:'animals',age:3},
 {p:'🐦',en:'bird',uz:'qush',ru:'птица',ar:'طائر',arv:'طَائِر',img:'bird',th:'animals',age:3},
 {p:'🍵',en:'tea',uz:'choy',ru:'чай',ar:'شاي',arv:'شَاي',img:'tea',th:'food',age:3},
 {p:'🍞',en:'bread',uz:'non',ru:'хлеб',ar:'خبز',arv:'خُبْز',img:'non',th:'food',age:3},
 {p:'💧',en:'water',uz:'suv',ru:'вода',ar:'ماء',arv:'مَاء',img:'drop',th:'nature',age:3},
 {p:'🦆',en:'duck',uz:'oʻrdak',ru:'утка',ar:'بطة',arv:'بَطَّة',img:'duck',th:'animals',age:3},
 {p:'🌳',en:'tree',uz:'daraxt',ru:'дерево',ar:'شجرة',arv:'شَجَرَة',img:'tree',th:'nature',age:3},
 {p:'🐴',en:'horse',uz:'ot',ru:'лошадь',ar:'حصان',arv:'حِصَان',img:'horse',th:'animals',age:3},
 {p:'🌸',en:'flower',uz:'gul',ru:'цветок',ar:'زهرة',arv:'زَهْرَة',img:'flower',th:'nature',age:3},
 {p:'🐫',en:'camel',uz:'tuya',ru:'верблюд',ar:'جمل',arv:'جَمَل',img:'camel',th:'animals',age:3},
 {p:'⭐',en:'star',uz:'yulduz',ru:'звезда',ar:'نجمة',arv:'نَجْمَة',img:'star',th:'nature',age:3},
 {p:'🍇',en:'grapes',uz:'uzum',ru:'виноград',ar:'عنب',arv:'عِنَب',img:'grapes',th:'food',age:3},
 {p:'🚗',en:'car',uz:'mashina',ru:'машина',ar:'سيارة',arv:'سَيَّارَة',img:null,th:'travel',age:3},
 {p:'✏️',en:'pencil',uz:'qalam',ru:'карандаш',ar:'قلم رصاص',arv:'قَلَم رَصَاص',img:'pencil',th:'school',age:4}
];
const UZ_DIGRAPHS=['sh','ch','oʻ','gʻ','ng'];
// Older spelling: definitions
const DEFS=[
 ['orbit','The curved path a planet or moon follows around another object'],
 ['harvest','To gather crops when they are ready'],
 ['journey','A long trip from one place to another'],
 ['ancient','Very, very old; from long ago'],
 ['migrate','To move from one region to another, often with the seasons'],
 ['scholar','A person who studies and knows a lot about a subject'],
 ['compass','A tool with a needle that points north'],
 ['predict','To say what you think will happen'],
 ['observe','To watch carefully to learn something'],
 ['generous','Happy to give and share with others'],
 ['fraction','A number that names part of a whole'],
 ['honest','Always telling the truth'],
 ['patient','Able to wait calmly without getting upset'],
 ['library','A place where books are kept for people to read and borrow'],
 ['volcano','A mountain that can erupt with hot lava'],
 ['caravan','A group of travellers journeying together, often with camels'],
 ['evaporate','To change from a liquid into a gas'],
 ['architect','A person who designs buildings'],
 ['telescope','A tool that makes faraway things look closer'],
 ['equation','A number sentence that shows two amounts are equal']
];
// Quiz banks. Each: q, a (array, first is correct), ex (explanation)
const SCIENCE={
0:[{q:'What do plants need to grow?',a:['Water and sunlight','Sand and toys','Only darkness','Ice cream'],ex:'Plants use sunlight and water (and air) to make their food.'},
 {q:'Which one is a living thing?',a:['A bird','A rock','A chair','A spoon'],ex:'Living things grow, need food, and make young (reproduce). A bird does all of these.'},
 {q:'Which season is usually the coldest?',a:['Winter','Summer','Spring','Autumn'],ex:'Winter has the shortest days and the coldest weather.'},
 {q:'What do we use to smell?',a:['Our nose','Our ears','Our elbows','Our knees'],ex:'Our nose helps us notice smells.'},
 {q:'Where does a fish live?',a:['In water','In a tree','In the sand','In the sky'],ex:'Fish breathe through gills and live in water.'},
 {q:'What does a caterpillar turn into?',a:['A butterfly','A spider','A frog','A bee'],ex:'A caterpillar makes a chrysalis and changes into a butterfly (some caterpillars become moths).'}],
1:[{q:'What part of a plant takes in water from the soil?',a:['The roots','The petals','The fruit','The seeds'],ex:'Roots soak up water and minerals from the soil.'},
 {q:'Which state of matter has a fixed shape?',a:['Solid','Liquid','Gas','Steam'],ex:'Solids keep their shape. Liquids and gases take the shape of their container.'},
 {q:'What force pulls things toward the Earth?',a:['Gravity','Magnetism','Friction','Wind'],ex:'Gravity pulls objects toward the centre of the Earth.'},
 {q:'Which planet do we live on?',a:['Earth','Mars','Venus','Jupiter'],ex:'Earth is the third planet from the Sun.'},
 {q:'What happens to water when it freezes?',a:['It turns into ice','It turns into steam','It disappears','It turns into salt'],ex:'At 0 °C (32 °F) water freezes into solid ice.'},
 {q:'A food chain starts with energy from…',a:['The Sun','The Moon','Rocks','Rain'],ex:'Plants capture energy from the Sun, and animals get it by eating.'}],
2:[{q:'What gas do plants take in to make food?',a:['Carbon dioxide','Oxygen','Helium','Nitrogen'],ex:'In photosynthesis plants use carbon dioxide, water, and light, and release oxygen.'},
 {q:'What is the basic unit of all living things?',a:['The cell','The atom','The organ','The bone'],ex:'All living things are made of one or more cells.'},
 {q:'Which layer of the Earth do we live on?',a:['The crust','The mantle','The outer core','The inner core'],ex:'The crust is the thin, rocky outer layer.'},
 {q:'Why do we have day and night?',a:['The Earth spins on its axis','The Sun goes around the Earth','The Moon blocks the Sun','Clouds cover the Sun'],ex:'The Earth rotates once about every 24 hours, so each side faces the Sun and then turns away.'},
 {q:'What does a closed circuit allow?',a:['Electricity to flow','Water to boil','Sound to stop','Magnets to melt'],ex:'Current only flows when there is a complete path.'},
 {q:'Which is a renewable energy source?',a:['Wind','Coal','Oil','Natural gas'],ex:'Wind will not run out. Coal, oil and gas are fossil fuels.'},
 {q:'Water turning into vapour is called…',a:['Evaporation','Condensation','Freezing','Melting'],ex:'Evaporation turns liquid water into a gas.'}],
3:[{q:'What is the chemical formula for water?',a:['H₂O','CO₂','O₂','NaCl'],ex:'Each water molecule has two hydrogen atoms and one oxygen atom.'},
 {q:'Which organelle releases energy from food in cells?',a:['Mitochondria','Nucleus','Cell wall','Ribosome'],ex:'Mitochondria carry out cellular respiration.'},
 {q:'Newton’s first law is also called the law of…',a:['Inertia','Gravity','Energy','Reflection'],ex:'An object keeps its motion unless a force acts on it.'},
 {q:'DNA carries…',a:['Genetic instructions','Oxygen to cells','Electric signals only','Digestive acids'],ex:'DNA holds the code for building and running living things.'},
 {q:'What is the speed of light closest to?',a:['300,000 km per second','300 km per second','3,000 km per hour','30 km per second'],ex:'Light travels about 300,000 km every second.'},
 {q:'An atom’s nucleus contains…',a:['Protons and neutrons','Electrons only','Molecules','Cells'],ex:'Electrons are found outside the nucleus. (Ordinary hydrogen has just one proton and no neutron.)'},
 {q:'What does pH measure?',a:['How acidic or basic something is','Temperature','Mass','Speed'],ex:'At room temperature, below 7 is acidic, 7 is neutral, above 7 is basic.'}]
};
const QURANQ={
0:[{q:'How many daily prayers do Muslims pray?',a:['5','3','7','2'],ex:'Fajr, Dhuhr, Asr, Maghrib and Isha.'},
 {q:'What is the first surah of the Quran?',a:['Al-Fatihah','An-Nas','Al-Ikhlas','Al-Baqarah'],ex:'Al-Fatihah, "The Opening," comes first and is recited in every prayer.'},
 {q:'Which angel brought the Quran to the Prophet ﷺ?',a:['Jibril','Mikail','Israfil','Malik'],ex:'The angel Jibril (Gabriel) brought the revelation.'},
 {q:'In which month did the Quran begin to be revealed?',a:['Ramadan','Shawwal','Muharram','Rajab'],ex:'The Quran says it was revealed in the month of Ramadan.'},
 {q:'In which language was the Quran revealed?',a:['Arabic','Persian','Turkish','Urdu'],ex:'The Quran was revealed in Arabic.'},
 {q:'What do we say before we start reciting?',a:['A‘udhu billahi min ash-shaytan ir-rajim','Alhamdulillah','Assalamu alaykum','Ameen'],ex:'We seek refuge in Allah first, then say Bismillah.'}],
1:[{q:'How many surahs are in the Quran?',a:['114','99','120','30'],ex:'There are 114 surahs.'},
 {q:'Which is the longest surah?',a:['Al-Baqarah','Al-Kawthar','Yasin','Al-Mulk'],ex:'Al-Baqarah has 286 ayahs.'},
 {q:'Which is the shortest surah?',a:['Al-Kawthar','Al-Fatihah','An-Nas','Al-Falaq'],ex:'Al-Kawthar has three short ayahs.'},
 {q:'What was the first word revealed?',a:['Iqra (Read)','Qul (Say)','Alhamdulillah','Bismillah'],ex:'The first revelation began, "Read in the name of your Lord…" (96:1).'},
 {q:'Where was the Prophet ﷺ when the first revelation came?',a:['The Cave of Hira','The Cave of Thawr','Madinah','Jerusalem'],ex:'He was in the Cave of Hira on Mount an-Nur near Makkah.'},
 {q:'How many parts (juz) is the Quran divided into?',a:['30','40','12','60'],ex:'The Quran is divided into 30 juz to make it easier to read in a month.'},
 {q:'Which surah does not begin with Bismillah?',a:['At-Tawbah','Al-Ikhlas','Yusuf','Al-Kahf'],ex:'Surah At-Tawbah (9) is the only one without Bismillah at its start.'}],
2:[{q:'Ayat al-Kursi is found in which surah?',a:['Al-Baqarah','Ali ʿImran','Yasin','Al-Kahf'],ex:'It is ayah 255 of Al-Baqarah.'},
 {q:'Which surah is named after a woman?',a:['Maryam','Hud','Luqman','Ibrahim'],ex:'Surah Maryam (19) is named after Maryam, the mother of Prophet Isa.'},
 {q:'Which surah tells the story of the People of the Cave?',a:['Al-Kahf','Al-Fil','Al-Ankabut','Yusuf'],ex:'Al-Kahf (18) means "The Cave."'},
 {q:'Which surah contains Bismillah twice?',a:['An-Naml','Al-Fatihah','At-Tawbah','Al-Ikhlas'],ex:'It opens An-Naml and also appears in ayah 30, in Prophet Sulayman’s letter.'},
 {q:'The Prophet ﷺ said one surah equals a third of the Quran. Which one?',a:['Al-Ikhlas','Al-Asr','Al-Kawthar','Al-Fil'],ex:'This is reported in Sahih al-Bukhari about Surah Al-Ikhlas.'},
 {q:'Which caliph sent standard copies of the Quran to different cities?',a:['Uthman','Umar','Ali','Abu Bakr'],ex:'Abu Bakr had it compiled; Uthman had standard copies made and sent out.'},
 {q:'Which surah tells the whole story of one prophet from childhood?',a:['Yusuf','Nuh','Hud','Yunus'],ex:'Surah Yusuf (12) tells Prophet Yusuf’s story from his dream as a boy.'}],
3:[{q:'Over about how many years was the Quran revealed?',a:['23','10','40','5'],ex:'From about 610 to 632 CE.'},
 {q:'Which surah is called Umm al-Kitab, "Mother of the Book"?',a:['Al-Fatihah','Al-Baqarah','Yasin','Ar-Rahman'],ex:'Al-Fatihah sums up the Quran’s core themes.'},
 {q:'Who led the compilation of the Quran under Abu Bakr?',a:['Zayd ibn Thabit','Bilal ibn Rabah','Khalid ibn al-Walid','Salman al-Farsi'],ex:'Zayd ibn Thabit, a scribe of the revelation, gathered the written and memorised Quran.'},
 {q:'What does "tajweed" mean?',a:['Rules for reciting correctly','A type of prayer','The study of hadith','Arabic calligraphy'],ex:'Tajweed gives each letter its correct sound and rules.'},
 {q:'What is a "hafiz"?',a:['Someone who has memorised the whole Quran','A Quran printer','A mosque builder','A translator'],ex:'A hafiz (or hafizah) has memorised the entire Quran.'},
 {q:'Which surah tells of Prophet Musa travelling with al-Khidr?',a:['Al-Kahf','Ta-Ha','Al-Qasas','Ash-Shu‘ara'],ex:'The journey of Musa and al-Khidr is in Al-Kahf.'},
 {q:'Surahs revealed before the Hijrah are called…',a:['Makki','Madani','Mutawatir','Muhkam'],ex:'Makki surahs came before the Hijrah, Madani surahs after.'}]
};
const READING={
0:[{t:'Sami’s Kite',p:'Sami has a red kite. He runs in the park. The wind lifts the kite up high. Sami holds the string tight. The kite flies over the trees.',qs:[{q:'What colour is the kite?',a:['Red','Blue','Green','Yellow']},{q:'Where does Sami run?',a:['In the park','In the house','At school','On a boat']},{q:'What lifts the kite?',a:['The wind','A bird','Sami’s dad','The rain']}]},
 {t:'Lina Helps',p:'Lina sees her grandma carrying bags. Lina takes one bag. They walk home together. Grandma smiles and says, "Thank you, Lina." Lina feels happy inside.',qs:[{q:'Who was carrying bags?',a:['Grandma','A teacher','A cat','Lina’s friend']},{q:'How did Lina help?',a:['She carried a bag','She cooked lunch','She ran away','She read a book']},{q:'How did Lina feel?',a:['Happy','Angry','Sleepy','Scared']}]}],
1:[{t:'The Honey Bees',p:'Honey bees live together in a hive. Worker bees fly from flower to flower to collect nectar. Back at the hive, they turn the nectar into honey and store it in wax cells. Bees also carry pollen between flowers, which helps plants make seeds and fruit. Without bees, many of the foods we eat would be hard to grow.',qs:[{q:'Where do honey bees live?',a:['In a hive','In a nest of sticks','Under the ground','In the river']},{q:'What do bees collect from flowers to make honey?',a:['Nectar','Leaves','Water','Seeds']},{q:'Why are bees important for food?',a:['They carry pollen so plants make fruit','They eat insects','They keep flowers warm','They dig the soil']}]},
 {t:'The Market Morning',p:'Every Saturday, Aziz helps his uncle at the market. They wake before sunrise and load the truck with melons and grapes. By eight o’clock the stall is ready. Aziz counts change carefully and greets each customer. When the last melon is sold, his uncle hands him a small bag of apricots. "You earned these," he says.',qs:[{q:'When does Aziz help at the market?',a:['Every Saturday','Every Monday','Only in winter','At night']},{q:'What does Aziz do at the stall?',a:['Counts change and greets customers','Drives the truck','Grows the melons','Paints the stall']},{q:'Why does the uncle give Aziz apricots?',a:['Because he worked hard','Because they were rotten','Because Aziz asked','Because it was his birthday']}]}],
2:[{t:'Paper Comes West',p:'For centuries, people in many lands wrote on parchment made from animal skin, which was expensive. Papermaking spread from China into the Muslim world, and by the late 700s mills were producing paper in Samarkand and Baghdad. Paper was cheaper and lighter, so books became more common. Libraries grew, students could own copies of texts, and scholars could share ideas faster. From the Islamic world, papermaking later spread into Europe.',qs:[{q:'Why was parchment a problem?',a:['It was expensive','It was too thin','It could not hold ink','It was only blue']},{q:'What was the main effect of cheaper paper?',a:['Books and ideas spread faster','People stopped writing','Libraries closed','Parchment became cheaper']},{q:'What can you infer about Samarkand from the passage?',a:['It was a centre of new technology','It was a small farming village','It had no scholars','It was in Europe']}]}],
3:[{t:'The Ocean’s Carbon Pump',p:'The ocean absorbs a large share of the carbon dioxide that humans release. Near the surface, tiny drifting algae called phytoplankton use carbon dioxide in photosynthesis. When they die or are eaten, some of that carbon sinks to the deep sea, where it can remain for centuries. Scientists call this the biological pump. However, absorbing more carbon dioxide also makes seawater more acidic, which can weaken the shells of corals and shellfish.',qs:[{q:'What is the "biological pump"?',a:['Carbon moving from surface life to the deep sea','A machine that cleans the ocean','Fish swimming upstream','Waves pushing water onto land']},{q:'What trade-off does the passage describe?',a:['Absorbing carbon helps the climate but acidifies seawater','Algae grow but fish disappear','The deep sea warms the surface','Shells make the ocean less salty']},{q:'Which word best describes phytoplankton’s role?',a:['Essential','Harmful','Unimportant','Decorative']}]}]
};
// Timeline / ordering sets
// Legacy shape kept for g/timeline.js, g/foodchain.js. Bigger, banded sets: TL_SETS / FOOD_CHAINS / MONTHS4 in content/order.js.
// c:true = approximate year ("c."). Food chain cards carry no emoji text: pictures come from p via pic() (closed-eye stickers only).
const ORDER_SETS={
history:[
 [{t:'The Hijrah to Madinah',y:622},{t:'Fatima al-Fihri founds al-Qarawiyyin in Fez',y:859},{t:'Salahuddin brings Jerusalem back under Muslim rule',y:1187},{t:'Ibn Battuta sets out for Hajj',y:1325}],
 [{t:'Al-Khwarizmi writes his book on algebra',y:820,c:true},{t:'Imam al-Bukhari is born in Bukhara',y:810},{t:'Ibn Sina is born near Bukhara',y:980},{t:'Mimar Sinan completes the Süleymaniye Mosque',y:1557},{t:'Muhammad Ali embraces Sunni Islam',y:1975}],
 [{t:'The Prophet ﷺ is born in Makkah',y:570,c:true},{t:'Umar becomes the second caliph',y:634},{t:'The Selimiye Mosque is completed in Edirne',y:1575},{t:'Abdul Sattar Edhi starts his foundation',y:1951},{t:'Ibn Sina dies in Hamadan',y:1037}]
],
prayers:[{t:'Fajr',y:1},{t:'Dhuhr',y:2},{t:'Asr',y:3},{t:'Maghrib',y:4},{t:'Isha',y:5}],
life:[{t:'🌰 Seed',y:1},{t:'🌱 Sprout',y:2},{t:'🌿 Young plant',y:3},{t:'🌳 Tree',y:4}],
food:[
 [{t:'Sun',p:'☀️',y:1},{t:'Grass',p:'🌾',y:2},{t:'Rabbit',p:'🐇',y:3},{t:'Fox',p:'🦊',y:4}],
 [{t:'Sun',p:'☀️',y:1},{t:'Flowers',p:'🌸',y:2},{t:'Bee',p:'🐝',y:3},{t:'Bird (bee-eater)',p:'🐦',y:4},{t:'Falcon',p:'🦅',y:5}],
 [{t:'Sun',p:'☀️',y:1},{t:'Water plants (algae)',p:'🌿',y:2},{t:'Small fish',p:'🐟',y:3},{t:'Big fish',p:'🐟',y:4},{t:'Bear',p:'🐻',y:5}]
]};
// All 114 surahs: [name, ayahs]
const SURAHS='Al-Fatihah,7|Al-Baqarah,286|Ali ʿImran,200|An-Nisaʾ,176|Al-Maʾidah,120|Al-Anʿam,165|Al-Aʿraf,206|Al-Anfal,75|At-Tawbah,129|Yunus,109|Hud,123|Yusuf,111|Ar-Raʿd,43|Ibrahim,52|Al-Hijr,99|An-Nahl,128|Al-Israʾ,111|Al-Kahf,110|Maryam,98|Ta-Ha,135|Al-Anbiyaʾ,112|Al-Hajj,78|Al-Muʾminun,118|An-Nur,64|Al-Furqan,77|Ash-Shuʿaraʾ,227|An-Naml,93|Al-Qasas,88|Al-ʿAnkabut,69|Ar-Rum,60|Luqman,34|As-Sajdah,30|Al-Ahzab,73|Sabaʾ,54|Fatir,45|Ya-Sin,83|As-Saffat,182|Sad,88|Az-Zumar,75|Ghafir,85|Fussilat,54|Ash-Shura,53|Az-Zukhruf,89|Ad-Dukhan,59|Al-Jathiyah,37|Al-Ahqaf,35|Muhammad,38|Al-Fath,29|Al-Hujurat,18|Qaf,45|Adh-Dhariyat,60|At-Tur,49|An-Najm,62|Al-Qamar,55|Ar-Rahman,78|Al-Waqiʿah,96|Al-Hadid,29|Al-Mujadilah,22|Al-Hashr,24|Al-Mumtahanah,13|As-Saff,14|Al-Jumuʿah,11|Al-Munafiqun,11|At-Taghabun,18|At-Talaq,12|At-Tahrim,12|Al-Mulk,30|Al-Qalam,52|Al-Haqqah,52|Al-Maʿarij,44|Nuh,28|Al-Jinn,28|Al-Muzzammil,20|Al-Muddaththir,56|Al-Qiyamah,40|Al-Insan,31|Al-Mursalat,50|An-Nabaʾ,40|An-Naziʿat,46|ʿAbasa,42|At-Takwir,29|Al-Infitar,19|Al-Mutaffifin,36|Al-Inshiqaq,25|Al-Buruj,22|At-Tariq,17|Al-Aʿla,19|Al-Ghashiyah,26|Al-Fajr,30|Al-Balad,20|Ash-Shams,15|Al-Layl,21|Ad-Duha,11|Ash-Sharh,8|At-Tin,8|Al-ʿAlaq,19|Al-Qadr,5|Al-Bayyinah,8|Az-Zalzalah,8|Al-ʿAdiyat,11|Al-Qariʿah,11|At-Takathur,8|Al-ʿAsr,3|Al-Humazah,9|Al-Fil,5|Quraysh,4|Al-Maʿun,7|Al-Kawthar,3|Al-Kafirun,6|An-Nasr,3|Al-Masad,5|Al-Ikhlas,4|Al-Falaq,5|An-Nas,6'.split('|').map((s,i)=>{const[n,a]=s.split(',');return{n:i+1,name:n,ay:+a,alt:n.replace(/[ʿʾ]/g,'').replace(/^Ali /,'Al-')}});
