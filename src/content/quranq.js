// content/quranq.js — CONTENT-B. Quran Questions: wording fixes + bank growth (≥40 per band).
// Rules: questions ABOUT the Quran only. No ayah text as quiz material, no ayah completion,
// never Allah's names (or the Prophet's ﷺ name) as wrong answers, no weak-hadith claims, no disputed counts.
// Every new item has src:'…'. ⚠ The whole set needs a scholar's read-through before release.
(()=>{
 const fixQ=(b,re,patch)=>{const x=(QURANQ[b]||[]).find(i=>re.test(i.q));if(x)Object.assign(x,patch);return x};
 // 1. Al-Kawthar: fewest words
 fixQ(1,/shortest surah/i,{ex:'Al-Kawthar has the fewest words. Al-‘Asr and An-Nasr also have 3 ayahs, but they are longer.',src:'Mushaf (word count)'});
 // 2. Maryam: the only surah named after a woman
 fixQ(2,/named after a woman/i,{q:'Which is the only surah named after a woman?',ex:'Surah Maryam (19) is named after Maryam, the mother of Prophet Isa. She is also the only woman called by her name in the Quran.',src:'Quran 19'});
 // 3. Yusuf wording
 fixQ(2,/whole story of one prophet|single complete story/i,{q:'Which surah tells one prophet’s story as a single complete story?',ex:'Surah Yusuf (12) tells Prophet Yusuf’s story from his dream as a boy to the end, in one surah.',src:'Quran 12'});
 // 4. Juz: a later reading aid
 fixQ(1,/parts \(juz\)/i,{ex:'The 30 juz are a reading aid added later by scholars; they are not part of the revelation. They help people read the whole Quran in a month.',src:'Mushaf divisions'});
 // 5. al-Khidr name from hadith
 fixQ(3,/al-Khidr/i,{ex:'The journey is in Al-Kahf (18:60–82). The Quran calls him “one of Our servants” (18:65); the name al-Khidr comes from hadith (Sahih al-Bukhari 122).',src:'Quran 18:65; Bukhari 122'});
 // 6. Move the daily-prayers question out (it is about salah, not the Quran)
 QURANQ[0]=QURANQ[0].filter(x=>!/daily prayers/i.test(x.q));
 // 7. Umm al-Kitab note; no name of Allah as a wrong answer
 fixQ(3,/Umm al-Kitab/i,{a:['Al-Fatihah','Al-Baqarah','Yasin','Al-Mulk'],ex:'Al-Fatihah sums up the Quran’s core themes. Note for older readers: the phrase “Umm al-Kitab” also appears in 3:7, 13:39 and 43:4 with other meanings.',src:'Tirmidhi 3124; Bukhari 4704 (Umm al-Quran); Quran 3:7, 13:39, 43:4'});
 // Small accuracy fixes: no sacred phrase as a wrong answer; spellings
 fixQ(0,/before we start reciting/i,{a:['A‘udhu billahi min ash-shaytan ir-rajim','Good morning','Assalamu alaykum','Ameen'],src:'Quran 16:98'});
 fixQ(1,/first word revealed/i,{a:['Iqra (Read)','Qul (Say)','Salam (Peace)','Nur (Light)'],src:'Quran 96:1; Bukhari 3'});
 fixQ(1,/longest surah/i,{ex:'Al-Baqarah has 286 ayahs in the count used in most Mushafs.',src:'Mushaf (Kufan count)'});
 fixQ(2,/Ayat al-Kursi/i,{a:['Al-Baqarah','Ali ‘Imran','Yasin','Al-Kahf'],src:'Quran 2:255'});
 fixQ(2,/third of the Quran/i,{ex:'Reported about Surah Al-Ikhlas in Sahih al-Bukhari 5013 and Sahih Muslim 811.',src:'Bukhari 5013; Muslim 811'});
 fixQ(2,/standard copies/i,{src:'Bukhari 4987'});
 fixQ(3,/compilation of the Quran under Abu Bakr/i,{src:'Bukhari 4986'});

 // Sources for the original items that had none
 [[0,/first surah/i,'Mushaf order'],[0,/Which angel/i,'Quran 2:97; 26:193'],[0,/which month/i,'Quran 2:185'],[0,/which language/i,'Quran 12:2'],
  [1,/How many surahs/i,'Mushaf'],[1,/Where was the Prophet/i,'Bukhari 3'],[1,/not begin with Bismillah/i,'Mushaf'],
  [2,/People of the Cave/i,'Quran 18:9–26'],[2,/Bismillah twice/i,'Quran 27:30'],
  [3,/how many years/i,'Sirah (610–632 CE)'],[3,/tajweed/i,'Tajweed term'],[3,/hafiz/i,'Basic term'],[3,/before the Hijrah/i,'Makki/Madani definition']
 ].forEach(([b,re,src])=>{const x=QURANQ[b].find(i=>re.test(i.q));if(x&&!x.src)x.src=src});
 const Q=(q,a,ex,src)=>({q,a,ex,src});
 const add={
 0:[
  Q('What is the last surah of the Quran?',['An-Nas','Al-Fatihah','Al-Baqarah','Al-Kahf'],'An-Nas is surah 114, the last one.','Mushaf order'),
  Q('The Quran is the words of…',['Allah','a poet','a king','a teacher'],'The Quran is the word of Allah, sent down to the Prophet Muhammad ﷺ.','Quran 9:6'),
  Q('What do we call one verse of the Quran?',['Ayah','Juz','Surah','Dua'],'One verse is an ayah. Many ayahs make a surah.','Basic term'),
  Q('What do we call one chapter of the Quran?',['Surah','Ayah','Juz','Mushaf'],'Each chapter is a surah. The Quran has 114 surahs.','Basic term'),
  Q('Allah sent the Quran to which prophet?',['Muhammad ﷺ','Musa','Isa','Ibrahim'],'The Quran came to Prophet Muhammad ﷺ. Musa was given the Tawrah and Isa the Injil.','Quran 47:2'),
  Q('Surah Al-Fil is about which animal?',['Elephant','Camel','Horse','Lion'],'Al-Fil means “The Elephant”. It tells of an army with an elephant.','Quran 105'),
  Q('Surah An-Nahl is named after…',['The bee','The ant','The spider','The cow'],'An-Nahl (16) means “The Bee”.','Quran 16:68'),
  Q('Before touching the Mushaf, we try to have…',['Wudu','Shoes on','A snack','Gloves'],'Scholars of the four schools teach that we should have wudu to touch the Mushaf.','Four madhhabs (fiqh of the Mushaf)'),
  Q('Surah Al-Baqarah is named after which animal?',['The cow','The camel','The horse','The sheep'],'Al-Baqarah means “The Cow”.','Quran 2:67–73'),
  Q('Which surah is recited in every prayer?',['Al-Fatihah','Al-Fil','Al-Kawthar','Quraysh'],'Al-Fatihah is recited in every prayer.','Bukhari 756'),
  Q('Where should we keep the Mushaf?',['In a clean, high place','On the floor','In the bathroom','Under our shoes'],'We keep the Mushaf clean and in a respectful place.','Adab of the Mushaf'),
  Q('When the Quran is recited, we should…',['Listen quietly','Talk loudly','Run around','Play games'],'The Quran tells us to listen and be quiet when it is recited.','Quran 7:204'),
  Q('The Arabic of the Quran is written from…',['Right to left','Left to right','Top to bottom','Bottom to top'],'Arabic is written from right to left, so the Mushaf opens from the right side.','Arabic script'),
  Q('What do we say after Al-Fatihah in prayer?',['Ameen','Goodbye','Hello','Thank you'],'We say “Ameen”, which means “O Allah, answer us”.','Bukhari 780'),
  Q('Which short surah tells us that Allah is One?',['Al-Ikhlas','Al-Fil','Al-Kawthar','Quraysh'],'Surah Al-Ikhlas (112) is about Allah being One.','Quran 112'),
  Q('There is a surah named after Prophet Nuh. What is it called?',['Nuh','Al-Fil','Al-Kahf','An-Nahl'],'Surah Nuh (71) tells of Prophet Nuh calling his people.','Quran 71'),
  Q('Which surah is named after Prophet Yusuf?',['Yusuf','Al-Fil','Al-Qamar','At-Tin'],'Surah Yusuf (12) tells his story.','Quran 12'),
  Q('Which surah is named after Prophet Ibrahim?',['Ibrahim','Al-Fil','At-Tin','An-Nas'],'Surah Ibrahim is surah 14.','Quran 14'),
  Q('Which surah is named after the fig?',['At-Tin','Al-Fil','An-Nahl','Al-Baqarah'],'At-Tin (95) means “The Fig”.','Quran 95'),
  Q('Which surah is named after the sun?',['Ash-Shams','Al-Qamar','Al-Layl','Al-Fajr'],'Ash-Shams (91) means “The Sun”.','Quran 91'),
  Q('Which surah is named after the moon?',['Al-Qamar','Ash-Shams','An-Najm','Al-Fajr'],'Al-Qamar (54) means “The Moon”.','Quran 54'),
  Q('Which surah is named after the night?',['Al-Layl','Ash-Shams','Ad-Duha','Al-Fajr'],'Al-Layl (92) means “The Night”.','Quran 92'),
  Q('Which surah is named after the dawn?',['Al-Fajr','Al-Layl','Al-Qamar','At-Tin'],'Al-Fajr (89) means “The Dawn”.','Quran 89'),
  Q('Which surah is named after the star?',['An-Najm','Ash-Shams','Al-Qamar','Al-Fil'],'An-Najm (53) means “The Star”.','Quran 53'),
  Q('Which surah’s name means “Mankind” (people)?',['An-Nas','Al-Fil','Al-Fajr','At-Tin'],'An-Nas means “Mankind”. It is the last surah.','Quran 114'),
  Q('Where was the Prophet ﷺ when the first ayahs came?',['In a cave','On a boat','In a market','In a garden'],'He was in the Cave of Hira, near Makkah.','Bukhari 3'),
  Q('Near which city did the Quran begin to come down?',['Makkah','Madinah','Cairo','Damascus'],'The first revelation came in the Cave of Hira near Makkah.','Bukhari 3'),
  Q('The Quran is a book that…',['Guides us','Tells jokes','Is only for grown-ups','Is a game'],'The Quran calls itself guidance for people.','Quran 2:2'),
  Q('Who is the Quran for?',['All people','Only one family','Only kings','Only grown-ups'],'The Quran is guidance for all mankind.','Quran 2:185'),
  Q('After A‘udhu billah, what do we say to start a surah?',['Bismillah ir-Rahman ir-Rahim','Assalamu alaykum','Ameen','Good night'],'We say Bismillah before every surah except At-Tawbah.','Mushaf'),
  Q('How should our hands be when we hold the Mushaf?',['Clean','Sticky','Muddy','Painted'],'We hold the Mushaf with clean hands, out of respect.','Adab of the Mushaf'),
  Q('Did the Quran come down all in one day?',['No, a little at a time over about 23 years','Yes, in one day','Yes, in one week','Yes, in one month'],'The Quran came down bit by bit over about 23 years.','Quran 17:106'),
  Q('Learning the Quran by heart is called…',['Hifz','Iftar','Wudu','Salam'],'Hifz means memorising. Someone who memorises the whole Quran is a hafiz.','Basic term'),
  Q('How should we recite the Quran?',['Slowly and clearly','As fast as we can','While eating','While shouting'],'The Quran asks us to recite it slowly and clearly (tartil).','Quran 73:4'),
  Q('What do we call the Quran written down as a book?',['Mushaf','Masjid','Minbar','Mihrab'],'A written copy of the Quran is called a Mushaf.','Basic term'),
  Q('The Quran is made of 114…',['Surahs','Books','Mosques','Months'],'There are 114 surahs in the Quran.','Mushaf')
 ],
 1:[
  Q('How many ayahs are in Al-Fatihah?',['7','5','10','3'],'All scholars agree Al-Fatihah has 7 ayahs. It is called “the seven oft-repeated”.','Quran 15:87; Bukhari 4474'),
  Q('Which surah is named after the ant?',['An-Naml','An-Nahl','Al-‘Ankabut','Al-Fil'],'An-Naml (27) means “The Ant”.','Quran 27:18'),
  Q('Which surah is named after the spider?',['Al-‘Ankabut','An-Naml','Al-Baqarah','Al-An‘am'],'Al-‘Ankabut (29) means “The Spider”.','Quran 29:41'),
  Q('Which prophet was swallowed by a big fish, and has a surah named after him?',['Yunus','Hud','Nuh','Yusuf'],'Surah Yunus (10) is named after him; his story with the fish is told in other surahs too.','Quran 10; 37:139–148'),
  Q('Someone who has memorised the whole Quran is called…',['A hafiz','An imam','A muezzin','A qadi'],'A hafiz (or hafizah) knows the whole Quran by heart.','Basic term'),
  Q('Surah Al-Fil tells of an army that came to attack…',['The Ka‘bah','Madinah','Jerusalem','Ta’if'],'An army with an elephant came to destroy the Ka‘bah, and Allah stopped it.','Quran 105'),
  Q('Which surah is named after the cave?',['Al-Kahf','Al-Fil','Al-Hijr','At-Tur'],'Al-Kahf (18) means “The Cave”.','Quran 18'),
  Q('Which surah is named after iron?',['Al-Hadid','Al-Hajj','Al-Hashr','Al-Hijr'],'Al-Hadid (57) means “Iron”.','Quran 57:25'),
  Q('Which surah is named after thunder?',['Ar-Ra‘d','An-Nur','Ad-Dukhan','Al-Qamar'],'Ar-Ra‘d (13) means “The Thunder”.','Quran 13:13'),
  Q('Which surah’s name means “The Morning Brightness”?',['Ad-Duha','Al-Layl','Al-Fajr','Ash-Shams'],'Ad-Duha (93) is the bright part of the morning.','Quran 93'),
  Q('Which surah is named after a tribe of Makkah?',['Quraysh','Saba','Ar-Rum','Al-Ahzab'],'Quraysh was the Prophet’s ﷺ tribe. The surah mentions their winter and summer journeys.','Quran 106'),
  Q('Which book was given to Prophet Musa?',['The Tawrah','The Quran','The Injil','The Zabur'],'The Tawrah was given to Musa.','Quran 5:44; 17:2'),
  Q('Which book was given to Prophet Dawud?',['The Zabur','The Tawrah','The Injil','The Quran'],'The Zabur was given to Dawud.','Quran 4:163; 17:55'),
  Q('Which book was given to Prophet Isa?',['The Injil','The Zabur','The Tawrah','The Quran'],'The Injil was given to Isa.','Quran 5:46'),
  Q('What does the word “Quran” mean?',['Recitation (reading aloud)','A building','A journey','A garden'],'“Quran” comes from the word for reading or reciting.','Arabic meaning'),
  Q('In Arabic, “ayah” also means…',['A sign','A river','A house','A star'],'Each ayah is a sign from Allah.','Arabic meaning'),
  Q('Which two surahs are called the “protection surahs” (al-Mu‘awwidhatayn)?',['Al-Falaq and An-Nas','Al-Fil and Quraysh','Al-‘Asr and Al-Kawthar','Al-Layl and Ad-Duha'],'Al-Falaq and An-Nas teach us to seek refuge in Allah.','Muslim 814'),
  Q('On which night did the Quran begin to come down?',['Laylat al-Qadr','The night of Eid','The first night of Muharram','The night of the Hijrah'],'The Quran tells us it was sent down on Laylat al-Qadr, in Ramadan.','Quran 97:1; 2:185'),
  Q('About how old was the Prophet ﷺ when the revelation began?',['40','20','10','60'],'The revelation began when he was forty.','Bukhari 3902'),
  Q('Luqman, in Surah Luqman, gave wise advice to…',['His son','A king','His teacher','An army'],'Surah Luqman tells of Luqman advising his son.','Quran 31:13'),
  Q('In Surah An-Naml, Prophet Sulayman hears a small creature speak. Which one?',['An ant','A bee','A spider','A fly'],'An ant warned the other ants, and Sulayman smiled.','Quran 27:18–19'),
  Q('Which surah’s name means “Time”?',['Al-‘Asr','Al-Fajr','Al-Layl','Ad-Duha'],'Al-‘Asr (103) means “Time” (the passing of time).','Quran 103'),
  Q('“Al-Kawthar” is the name of…',['A river of great good given to the Prophet ﷺ','A city','A mountain','A battle'],'Al-Kawthar is a river of great good in Paradise given to the Prophet ﷺ.','Muslim 400'),
  Q('Which is the second surah of the Quran?',['Al-Baqarah','Ali ‘Imran','An-Nisa','Al-Fatihah'],'After Al-Fatihah comes Al-Baqarah.','Mushaf order'),
  Q('Which surah’s name means “The Women”?',['An-Nisa','Al-Ma’idah','Al-An‘am','Al-Anfal'],'An-Nisa (4) means “The Women”. It has many rules about family.','Quran 4'),
  Q('Surah Al-Ma’idah is named after…',['A table spread with food','A mountain','A ship','A well'],'The disciples of Isa asked for a table spread with food from the sky.','Quran 5:112–115'),
  Q('“Al-An‘am” means…',['Cattle (grazing animals)','Birds','Fish','Insects'],'Al-An‘am (6) means “The Cattle”.','Quran 6'),
  Q('Which surah’s name means “The Prophets”?',['Al-Anbiya','Al-Mu’minun','Al-Ahzab','An-Nur'],'Al-Anbiya (21) tells about many prophets.','Quran 21'),
  Q('The Quran came down in which two cities?',['Makkah and Madinah','Cairo and Damascus','Baghdad and Basra','Jerusalem and Ta’if'],'It came first in Makkah and later in Madinah after the Hijrah.','Sirah; Makki/Madani'),
  Q('Which surah is named after light?',['An-Nur','An-Najm','Al-Fajr','Ad-Duha'],'An-Nur (24) means “The Light”.','Quran 24:35'),
  Q('Which surah is named after the pen?',['Al-Qalam','Al-‘Alaq','Al-Kahf','Al-Hadid'],'Al-Qalam (68) means “The Pen”.','Quran 68:1'),
  Q('What does “Al-Ikhlas” mean?',['Sincerity','Help','Victory','Light'],'Al-Ikhlas means pure sincerity in believing Allah is One.','Arabic meaning'),
  Q('What does “An-Nasr” mean?',['Help (victory)','Night','Time','Fig'],'An-Nasr (110) means Allah’s help and victory.','Quran 110'),
  Q('Surah Yasin is named after…',['The two letters it opens with','A city','A river','An animal'],'Like Ta-Ha, its name comes from the letters at its start.','Mushaf')
 ],
 2:[
  Q('Which prophet is named most often in the Quran?',['Musa','Ibrahim','Nuh','Isa'],'Musa is named about 136 times.','Concordance count (scholar check)'),
  Q('The only Companion named in the Quran is…',['Zayd ibn Harithah','Abu Bakr','Bilal','Umar'],'Zayd is named in Surah Al-Ahzab.','Quran 33:37'),
  Q('Which surah is named after Laylat al-Qadr?',['Al-Qadr','Al-Layl','Al-Fajr','Ad-Duha'],'Surah Al-Qadr (97) is about the Night of Decree.','Quran 97'),
  Q('Prostrating when reciting certain ayahs is called…',['Sujud at-tilawah','Sujud as-sahw','Qunut','Tashahhud'],'Sujud at-tilawah is the prostration of recitation.','Fiqh term (concept only)'),
  Q('Which surah tells of Prophet Sulayman and the Queen of Saba?',['An-Naml','Al-Fil','Al-Kahf','Yusuf'],'The hoopoe brought news of the Queen of Saba.','Quran 27:20–44'),
  Q('Which surah is named after the Romans (Byzantines)?',['Ar-Rum','Saba','Quraysh','Al-Ahzab'],'Ar-Rum (30) opens with news about the Romans.','Quran 30:2–4'),
  Q('Which woman is called by her own name in the Quran?',['Maryam','Khadijah','Asiyah','Hawwa'],'Maryam is the only woman named in the Quran. Others are described without names.','Quran 19:16'),
  Q('The first ayahs ever revealed open which surah?',['Al-‘Alaq','Al-Fatihah','Al-Muddaththir','Al-Baqarah'],'The first five ayahs of Al-‘Alaq came first, in the Cave of Hira.','Bukhari 3'),
  Q('The Prophet ﷺ said Shaytan runs from a house where which surah is recited?',['Al-Baqarah','Al-Fil','Al-‘Asr','Quraysh'],'Reported in Sahih Muslim 780.','Muslim 780'),
  Q('Under which caliph was the Quran first gathered into one book?',['Abu Bakr','Uthman','Ali','Umar ibn Abd al-Aziz'],'After the Battle of Yamamah, Abu Bakr had Zayd ibn Thabit gather it.','Bukhari 4986'),
  Q('After Abu Bakr and Umar, who kept the first gathered copy?',['Hafsah','Aishah','Fatimah','Umm Salamah'],'Hafsah, Umar’s daughter, kept the sheets. Uthman later copied from them.','Bukhari 4987'),
  Q('Al-Baqarah was revealed after the Hijrah. So it is a … surah.',['Madani','Makki','Short','Lost'],'Surahs revealed after the Hijrah are Madani.','Makki/Madani definition'),
  Q('What does “juz” mean?',['Part','Page','Line','Letter'],'A juz is one of the 30 parts used as a reading aid.','Arabic meaning'),
  Q('Surah Al-Kahf tells four stories. Which is one of them?',['The owner of two gardens','The army with the elephant','The ant and Sulayman','The Romans’ defeat'],'Its stories: the People of the Cave, the two gardens, Musa and al-Khidr, and Dhul-Qarnayn.','Quran 18:32–44'),
  Q('Which surah tells of Dhul-Qarnayn, who built a great barrier?',['Al-Kahf','Al-Anbiya','Saba','An-Naml'],'He built a barrier of iron and copper.','Quran 18:83–98'),
  Q('Surah Al-Hujurat teaches manners. Which is one of its lessons?',['Check news before you believe it','Always travel at night','Build houses of stone','Sleep after Asr'],'It tells believers to verify news from an unreliable person.','Quran 49:6'),
  Q('“Al-Hujurat” means…',['The rooms','The stones','The walls','The doors'],'It is named after the rooms (private apartments) of the Prophet ﷺ.','Quran 49:4'),
  Q('Which is one piece of advice Luqman gives his son?',['Do not walk proudly on the earth','Try to become rich','Travel to Egypt','Never speak'],'Luqman warns against pride and arrogance.','Quran 31:18'),
  Q('Which surah is named after Friday?',['Al-Jumu‘ah','As-Sajdah','Al-Fath','Al-Hashr'],'Al-Jumu‘ah (62) tells believers to hurry to the Friday prayer.','Quran 62:9'),
  Q('Which surah tells of the cow that Bani Isra’il were told to slaughter?',['Al-Baqarah','Al-An‘am','Al-A‘raf','Al-Ma’idah'],'The story gives Al-Baqarah its name.','Quran 2:67–73'),
  Q('Which surah’s name means “The Poets”?',['Ash-Shu‘ara','Al-Qalam','Al-Qasas','Fussilat'],'Ash-Shu‘ara is surah 26.','Quran 26'),
  Q('Which surah’s name means “The Stories”?',['Al-Qasas','Yusuf','Al-Kahf','An-Naba'],'Al-Qasas (28) tells much of Prophet Musa’s life.','Quran 28'),
  Q('Which surah’s name means “The Consultation”?',['Ash-Shura','Al-Hujurat','Al-Mulk','An-Nur'],'Ash-Shura (42) praises those who decide their affairs by consultation.','Quran 42:38'),
  Q('On what did the Companions first write the Quran?',['Palm stalks and flat stones','Printed paper','Glass sheets','Metal coins'],'Zayd gathered it from palm stalks, thin white stones and the memories of men.','Bukhari 4986'),
  Q('Each Ramadan, the Prophet ﷺ reviewed the Quran with…',['Jibril','Abu Bakr','Zayd ibn Thabit','Bilal'],'Jibril reviewed it with him every Ramadan, and twice in his last year.','Bukhari 4998'),
  Q('Which of these surahs is Makki (revealed before the Hijrah)?',['Al-Kahf','Al-Baqarah','An-Nisa','Al-Ma’idah'],'Al-Kahf is Makki; the other three are Madani.','Makki/Madani (agreed cases)'),
  Q('Surah Ta-Ha tells mostly about which prophet?',['Musa','Nuh','Hud','Lut'],'Ta-Ha tells Musa’s story at length.','Quran 20:9–98'),
  Q('Ayat al-Kursi is mainly about…',['Allah’s greatness and knowledge','The story of a prophet','Rules of trade','A battle'],'It describes Allah’s life, power, knowledge and throne (kursi).','Quran 2:255; Muslim 810'),
  Q('Which surah is named after the Night Journey?',['Al-Isra','Al-Layl','Al-Qadr','Al-Fajr'],'Al-Isra (17) opens with the Night Journey.','Quran 17:1'),
  Q('The Night Journey went from Masjid al-Haram to…',['Masjid al-Aqsa','Masjid an-Nabawi','Masjid Quba','Masjid al-Qiblatayn'],'It went from Makkah to Masjid al-Aqsa in Jerusalem.','Quran 17:1'),
  Q('The Prophet ﷺ said the best of you are those who…',['Learn the Quran and teach it','Build big houses','Run the fastest','Speak the loudest'],'Reported in Sahih al-Bukhari 5027.','Bukhari 5027'),
  Q('Which surah is named after the Confederates at the Battle of the Trench?',['Al-Ahzab','Al-Anfal','At-Tawbah','Al-Hashr'],'Al-Ahzab (33) tells of the allied tribes who besieged Madinah.','Quran 33:9–27'),
  Q('Which surah’s name means “The Believers”?',['Al-Mu’minun','Al-Munafiqun','Al-Kafirun','An-Nas'],'Al-Mu’minun (23) describes the qualities of believers.','Quran 23:1–11'),
  Q('Which surah was revealed about the Battle of Badr?',['Al-Anfal','Al-Fil','Al-Kahf','Yusuf'],'Al-Anfal (8) deals with Badr and its lessons.','Quran 8; tafsir (agreed)')
 ],
 3:[
  Q('What does “asbab an-nuzul” mean?',['The occasions of revelation','Rules of recitation','Chapters','Translations'],'It is the study of the events connected to when ayahs were revealed.','Ulum al-Quran'),
  Q('What is tafsir?',['Explanation of the Quran’s meaning','A recitation style','Calligraphy','Memorising'],'Tafsir explains meaning, using the Quran, the Sunnah, the Companions and Arabic.','Ulum al-Quran'),
  Q('The most widely printed recitation (riwayah) today is…',['Hafs ‘an ‘Asim','Warsh ‘an Nafi‘','Qalun ‘an Nafi‘','Ad-Duri ‘an Abi ‘Amr'],'Most printed Mushafs follow Hafs ‘an ‘Asim; Warsh is common in North and West Africa.','Qira’at'),
  Q('Letters like Alif-Lam-Mim at the start of some surahs are called…',['Al-huruf al-muqatta‘at','Tajweed marks','Harakat','Waqf signs'],'Their full meaning is known to Allah; scholars have offered views.','Ulum al-Quran'),
  Q('Which surah’s name means “The Criterion”?',['Al-Furqan','Al-Fath','Al-Hadid','Al-Mulk'],'Al-Furqan (25): the Quran separates truth from falsehood.','Quran 25:1'),
  Q('Who gathered the famous “seven readings” in one book?',['Ibn Mujahid','Al-Bukhari','Ibn Kathir','Al-Shafi‘i'],'Ibn Mujahid (d. 324 AH) wrote Kitab al-Sab‘a. Later scholars documented ten readings.','Qira’at history'),
  Q('Uthman’s standard copies followed the dialect of…',['Quraysh','Hudhayl','Tamim','Thaqif'],'Uthman told the scribes to write in the dialect of Quraysh.','Bukhari 4987'),
  Q('The dots and vowel marks (harakat) in today’s Mushaf were…',['Added later to help readers pronounce correctly','Removed by Uthman','Added in the 20th century','Never used'],'Early copies had little or no dotting; marks were added in the first centuries to prevent mistakes.','History of the Mushaf'),
  Q('Ayahs that are clear and decisive in meaning are called…',['Muhkam','Mutashabih','Mansukh','Makki'],'The Quran describes muhkam and mutashabih ayahs.','Quran 3:7'),
  Q('In Quran studies, “naskh” means…',['A later ruling replacing an earlier one','Copying the Mushaf by hand','Reciting very slowly','The dots on letters'],'Naskh is abrogation of a ruling. Scholars discuss which cases exist.','Quran 2:106; ulum al-Quran'),
  Q('In tajweed, the nasal sound held for two counts is called…',['Ghunnah','Qalqalah','Madd','Waqf'],'Ghunnah is the nasal sound on noon and meem with shaddah.','Tajweed term'),
  Q('The bouncing (echo) sound on the letters qaf, ṭa, ba, jim and dal is called…',['Qalqalah','Ghunnah','Idgham','Ikhfa'],'Qalqalah letters echo when they have sukun.','Tajweed term'),
  Q('Lengthening a vowel sound in recitation is called…',['Madd','Ghunnah','Sukun','Shaddah'],'Madd means lengthening.','Tajweed term'),
  Q('Merging one letter into the next in recitation is called…',['Idgham','Izhar','Iqlab','Qalqalah'],'Idgham means merging.','Tajweed term'),
  Q('Reciting slowly and with care, as the Quran asks, is called…',['Tartil','Tafsir','Tawaf','Takbir'],'The Quran asks for recitation with tartil.','Quran 73:4'),
  Q('A “hizb” is…',['Half of a juz (a later reading aid)','One ayah','A whole surah','A tafsir book'],'The Mushaf is often marked in 60 hizb, as a reading aid.','Mushaf divisions'),
  Q('Jami‘ al-Bayan, one of the earliest large tafsirs, was written by…',['At-Tabari','Ibn Sina','Al-Khwarizmi','Al-Biruni'],'Imam at-Tabari (d. 310 AH) wrote it.','History of tafsir'),
  Q('Which of these is a name the Quran gives itself?',['Adh-Dhikr (the Reminder)','Al-Muwatta','Al-Umm','As-Sahih'],'The Quran calls itself Adh-Dhikr. The others are titles of scholars’ books.','Quran 15:9'),
  Q('The “Suhuf” (scrolls) mentioned in Surah Al-A‘la were given to…',['Ibrahim and Musa','Nuh and Hud','Isa and Yahya','Dawud and Sulayman'],'The surah mentions the scrolls of Ibrahim and Musa.','Quran 87:19'),
  Q('Madinah is called by its old name once in the Quran. What is it?',['Yathrib','Bakkah','Ta’if','Sham'],'It is called Yathrib in Surah Al-Ahzab.','Quran 33:13'),
  Q('Makkah is also called by another name in Ali ‘Imran. What is it?',['Bakkah','Yathrib','Tayba','Al-Hijr'],'The first House was set up “at Bakkah”.','Quran 3:96'),
  Q('Which battle is named in the Quran?',['Badr','Khaybar','Tabuk','Mu’tah'],'Badr is named in 3:123, and Hunayn in 9:25.','Quran 3:123; 9:25'),
  Q('Surah Ar-Rum opens by telling that the Romans would…',['Win again after a defeat, within a few years','Never fight again','Move to Arabia','Build a new capital'],'The Romans had been defeated, and the surah foretold their victory within a few years.','Quran 30:2–4'),
  Q('Which uncle of the Prophet ﷺ is named in Surah Al-Masad?',['Abu Lahab','Abu Talib','Hamzah','Al-‘Abbas'],'Abu Lahab opposed the Prophet ﷺ and is named in surah 111.','Quran 111:1'),
  Q('Surah Al-Buruj tells of…',['The People of the Ditch','The People of the Cave','The army with the elephant','The owners of the garden'],'Ashab al-Ukhdud harmed believers for their faith.','Quran 85:4–8'),
  Q('Which surah tells of Talut, Jalut and the young Dawud?',['Al-Baqarah','Al-Anbiya','Saba','Sad'],'The story is in Al-Baqarah.','Quran 2:246–251'),
  Q('Uthman’s copies were sent to cities such as…',['Kufa, Basra and Damascus','Cordoba and Fez','Delhi and Lahore','Samarkand and Bukhara'],'Copies went to the main cities of the time; Cordoba, Delhi and Samarkand came under Muslim rule later.','Bukhari 4987; historians'),
  Q('Transmission by so many people in every generation that error is impossible is called…',['Mutawatir','Da‘if','Gharib','Mursal'],'The Quran is transmitted mutawatir.','Ulum al-Quran'),
  Q('Which surah is named after prostration?',['As-Sajdah','Al-Hajj','Al-‘Alaq','An-Najm'],'As-Sajdah (32) means “The Prostration”.','Quran 32'),
  Q('What is “i‘jaz al-Quran”?',['The Quran’s inimitability: no one can produce its like','How the Quran is printed','A style of recitation','The dots on the letters'],'The Quran challenges people to bring a surah like it.','Quran 2:23; 17:88'),
  Q('Which surah’s name means “The Gathering”, about the exile of Banu an-Nadir?',['Al-Hashr','Al-Qiyamah','Al-Jumu‘ah','Al-Ahzab'],'Al-Hashr (59) is about the Banu an-Nadir.','Quran 59:2; Bukhari 4882'),
  Q('Which surah discusses the Battle of Uhud at length?',['Ali ‘Imran','Al-Anfal','Al-Fath','At-Tawbah'],'Ali ‘Imran (3:121 onward) draws lessons from Uhud.','Quran 3:121–175'),
  Q('Which surah was revealed about the Treaty of Hudaybiyyah?',['Al-Fath','An-Nasr','Al-Hashr','Al-Anfal'],'Al-Fath came on the way back from Hudaybiyyah.','Bukhari 4177'),
  Q('What is a “qari”?',['A skilled reciter of the Quran','A calligrapher','A judge','A translator'],'A qari is an expert reciter.','Basic term'),
  Q('From the start, the Quran was kept in writing and also…',['In the memory of many Companions','Carved on mountains','Only on coins','In a single scroll'],'Zayd gathered it from written pieces and the memories of men.','Bukhari 4986'),
  Q('Why do scholars say “translation of the meanings of the Quran”?',['Only the Arabic text is the Quran itself','Translations are not allowed','There are no translations','The Arabic text was lost'],'A translation conveys meaning; the Quran itself is the Arabic revelation.','Ulum al-Quran')
 ]};
 for(const b of [0,1,2,3]){const have=new Set(QURANQ[b].map(x=>x.q.toLowerCase()));add[b].forEach(x=>{if(!have.has(x.q.toLowerCase())){QURANQ[b].push(x);have.add(x.q.toLowerCase())}})}
})();
