// content/qaida.js — NOORANI QAIDA PATH (Arabic room). Data and lesson text only; the screens are in src/g/qaida.js.
// Lesson order follows the Noorani Qaida method of Shaykh Noor Muhammad Haqqani (d. 1343 AH), the method of the owner's
// copy: "Al-Qawaid an-Nooraniyyah / Noorani Qa'idah" (Arabic-English, Uthmani script), compiled by Prof. Muhammad ar-Ra'ee,
// Noorani Publishing. Only the ORDER and the RULES come from the method. Every explanation, drill, quiz, colour and layout
// here is Afia Kids' own. No text, colour coding, page layout or audio is copied from any printed edition.
// Practice words come only from the Quran (Juz ʿAmma, surahs 78–114) and are in src/content/qaida_words.js (generated,
// checked against two Quran texts). Quran words are for reading and listening only: no quiz or game is built from them.
// Quizzes use our own letter drills (بَ بِ بُ …), never Quran text.
// 🎓 Every rule, example and audio clip here is PENDING sign-off (reviews/qaida/scholar-signoff.md). Owner's choice (Dec 22 2026):
// all audio is made with Azure's voice, then the scholar (or a qualified reciter) listens to every clip before children get it.
// Children see the path only after both sign-offs are recorded below; parents and teachers can preview it now.

// Sign-off record. Set a field to the reviewer's name and date ONLY after their written sign-off. Never fill this in for them.
// scholar = the rules and words; reciter = the person who listened to and approved every audio clip.
const QD_REVIEW={scholar:'',reciter:''};
// Audio clips (audio/<id>.mp3), made with Azure's voice and approved by the scholar or a reciter. Empty until they arrive:
// the phone's own voice is never used instead.
// Add each id from reviews/qaida/recordings.md once its mp3 is in audio/.
const QD_REC=new Set([]);

// The Qaida's letter chart: [letter, name, joins the next letter?]
const QD_LET=[['ا','Alif',0],['ب','Bā',1],['ت','Tā',1],['ث','Thā',1],['ج','Jīm',1],['ح','Ḥā',1],['خ','Khā',1],['د','Dāl',0],['ذ','Dhāl',0],
 ['ر','Rā',0],['ز','Zāy',0],['س','Sīn',1],['ش','Shīn',1],['ص','Ṣād',1],['ض','Ḍād',1],['ط','Ṭā',1],['ظ','Ẓā',1],['ع','ʿAyn',1],['غ','Ghayn',1],
 ['ف','Fā',1],['ق','Qāf',1],['ك','Kāf',1],['ل','Lām',1],['م','Mīm',1],['ن','Nūn',1],['و','Wāw',0],['ه','Hā',1],['ء','Hamzah',0],['ي','Yā',1]];
// each letter's name in Arabic, as spoken in the audio clips (lesson 1); in the opening letters of surahs some are said shorter (QD_MUQN)
const QD_LETN={'ا':'أَلِف','ب':'بَاء','ت':'تَاء','ث':'ثَاء','ج':'جِيم','ح':'حَاء','خ':'خَاء','د':'دَال','ذ':'ذَال','ر':'رَاء','ز':'زَاي','س':'سِين','ش':'شِين','ص':'صَاد','ض':'ضَاد','ط':'طَاء','ظ':'ظَاء','ع':'عَيْن','غ':'غَيْن','ف':'فَاء','ق':'قَاف','ك':'كَاف','ل':'لَام','م':'مِيم','ن':'نُون','و':'وَاو','ه':'هَاء','ء':'هَمْزَة','ي':'يَاء'};
const QD_MUQN={'ا':'أَلِف','ل':'لَام','م':'مِيم','ص':'صَاد','ر':'رَا','ك':'كَاف','ه':'هَا','ي':'يَا','ع':'عَيْن','ط':'طَا','س':'سِين','ح':'حَا','ق':'قَاف','ن':'نُون'};
// sound of each letter for the drill transliteration (b in "ba")
const QD_SND={'ب':'b','ت':'t','ث':'th','ج':'j','ح':'ḥ','خ':'kh','د':'d','ذ':'dh','ر':'r','ز':'z','س':'s','ش':'sh','ص':'ṣ','ض':'ḍ','ط':'ṭ','ظ':'ẓ',
 'ع':'ʿ','غ':'gh','ف':'f','ق':'q','ك':'k','ل':'l','م':'m','ن':'n','و':'w','ه':'h','ي':'y'};
// look-alike groups: wrong answers in the letter quizzes come from here first
const QD_LOOK=['بتثني','جحخ','دذ','رز','سش','صض','طظ','عغ','فق','كل','مه','وء'];
// letters that open surahs (14)
const QD_MUQL='ا ل م ص ر ك ه ي ع ط س ح ق ن'.split(' ');
// where letters come from (makharij): [id, letters]
const QD_MAKH=[['jawf','ا و ي'],['halq','ء ه ع ح غ خ'],['lisan','ق ك ج ش ي ض ل ن ر ط د ت ص ز س ظ ذ ث'],['shafa','ف و ب م'],['khay','ن م']];
const QD_MAKH_N={jawf:{en:'Open space of the mouth and throat (al-Jawf)',uz:'Ogʻiz va boʻgʻiz boʻshligʻi (al-Javf)',ru:'Полость рта и горла (аль-Джауф)',ar:'الجَوْف'},
 halq:{en:'Throat (al-Ḥalq)',uz:'Boʻgʻiz (al-Halq)',ru:'Горло (аль-Хальк)',ar:'الحَلْق'},
 lisan:{en:'Tongue (al-Lisān)',uz:'Til (al-Lison)',ru:'Язык (аль-Лисан)',ar:'اللِّسَان'},
 shafa:{en:'Lips (ash-Shafatān)',uz:'Lablar (ash-Shafaton)',ru:'Губы (аш-Шафатан)',ar:'الشَّفَتَان'},
 khay:{en:'Nose (al-Khayshūm)',uz:'Burun (al-Xayshum)',ru:'Нос (аль-Хайшум)',ar:'الخَيْشُوم'}};
const QD_MAKH_D={jawf:{en:'The three madd letters: alif after fatha, wāw after damma, yā after kasra.',uz:'Uchta madd harfi: fathadan keyin alif, dammadan keyin vov, kasradan keyin yo.',ru:'Три буквы мадда: алиф после фатхи, вав после даммы, йа после кясры.',ar:'حروف المد الثلاثة: الألف بعد فتح، والواو بعد ضم، والياء بعد كسر.'},
 halq:{en:'Six letters: ء ه from the deepest part, ع ح from the middle, غ خ from the top of the throat.',uz:'Olti harf: ء ه boʻgʻizning eng chuqur joyidan, ع ح oʻrtasidan, غ خ yuqori qismidan.',ru:'Шесть букв: ء ه из самой глубины горла, ع ح из середины, غ خ из верхней части.',ar:'ستة أحرف: ء ه من أقصى الحلق، ع ح من وسطه، غ خ من أدناه.'},
 lisan:{en:'Eighteen letters come from different parts of the tongue.',uz:'Oʻn sakkiz harf tilning turli joylaridan chiqadi.',ru:'Восемнадцать букв произносятся разными частями языка.',ar:'ثمانية عشر حرفًا تخرج من مواضع مختلفة من اللسان.'},
 shafa:{en:'ف: lower lip with the upper front teeth. و ب م: both lips.',uz:'ف: pastki lab va yuqori old tishlar. و ب م: ikkala lab.',ru:'ف: нижняя губа и верхние передние зубы. و ب م: обе губы.',ar:'ف: باطن الشفة السفلى مع أطراف الثنايا العليا. و ب م: من الشفتين.'},
 khay:{en:'The humming sound (ghunnah) of nūn and mīm comes from the nose.',uz:'Nun va mimning gʻunnasi (dimogʻ ovozi) burundan chiqadi.',ru:'Гунна (носовой звук) нуна и мима идёт из носа.',ar:'الغُنّة في النون والميم مخرجها الخيشوم.'}};

// The 18 lessons. k = what the lesson shows: letters, forms, muq, drill (our own syllables) and/or words (Quran practice words).
// d = our own explanation. ⚠ Lesson titles follow the standard Noorani Qaida order; the owner is to confirm them against
// his copy (reviews/qaida/confirm-with-book.md), above all lesson 18.
const QD_L=[
 {n:1,k:['letters'],t:{en:'Single letters',uz:'Alohida harflar',ru:'Отдельные буквы',ar:'الحروف المفردة'},
  d:{en:'Arabic is read from right to left. Learn the name of each letter in the chart, one row at a time.',uz:'Arab tili oʻngdan chapga oʻqiladi. Jadvaldagi har bir harfning nomini qatorma-qator oʻrganing.',ru:'По-арабски читают справа налево. Выучи название каждой буквы в таблице, ряд за рядом.',ar:'تُقرأ العربية من اليمين إلى اليسار. تعلّم اسم كل حرف في الجدول صفًّا صفًّا.'}},
 {n:2,k:['forms'],t:{en:'Joined letters',uz:'Qoʻshilgan harflar',ru:'Соединённые буквы',ar:'الحروف المركّبة'},
  d:{en:'Most letters join the letter after them and change shape at the start, middle and end of a word. Six letters (ا د ذ ر ز و) never join the letter after them. Hamzah (ء) stands alone or sits on a seat (أ ؤ ئ).',uz:'Koʻp harflar oʻzidan keyingi harfga qoʻshiladi va soʻz boshida, oʻrtasida va oxirida shaklini oʻzgartiradi. Olti harf (ا د ذ ر ز و) keyingi harfga hech qachon qoʻshilmaydi. Hamza (ء) yolgʻiz turadi yoki kursida turadi (أ ؤ ئ).',ru:'Большинство букв соединяются со следующей буквой и меняют форму в начале, середине и конце слова. Шесть букв (ا د ذ ر ز و) никогда не соединяются со следующей. Хамза (ء) стоит отдельно или на подставке (أ ؤ ئ).',ar:'أكثر الحروف تتصل بما بعدها ويتغيّر شكلها في أول الكلمة ووسطها وآخرها. ستة أحرف (ا د ذ ر ز و) لا تتصل بما بعدها أبدًا. والهمزة (ء) تُكتب منفردة أو على كرسي (أ ؤ ئ).'}},
 {n:3,k:['muq'],t:{en:'Opening letters of surahs',uz:'Suralar boshidagi harflar',ru:'Буквы в начале сур',ar:'الحروف المقطّعة'},
  d:{en:'Some surahs begin with separate letters (al-Ḥurūf al-Muqaṭṭaʿah). Each letter is read by its name: الٓمٓ is read “Alif Lām Mīm”. Fourteen letters appear in them.',uz:'Baʼzi suralar alohida harflar bilan boshlanadi (al-Huruf al-Muqattaʼa). Har bir harf oʻz nomi bilan oʻqiladi: الٓمٓ «Alif Lom Mim» deb oʻqiladi. Ularda oʻn toʻrtta harf bor.',ru:'Некоторые суры начинаются с отдельных букв (аль-хуруф аль-мукатта‘а). Каждая буква читается по названию: الٓمٓ читается «Алиф Лям Мим». В них встречаются четырнадцать букв.',ar:'تبدأ بعض السور بحروف مقطّعة، ويُقرأ كل حرف باسمه: الٓمٓ تُقرأ «ألف لام ميم». وهي أربعة عشر حرفًا.'}},
 {n:4,k:['drill','words'],dr:'h',t:{en:'Fatha, kasra and damma',uz:'Fatha, kasra va damma',ru:'Фатха, кясра и дамма',ar:'الحركات: الفتحة والكسرة والضمة'},
  d:{en:'A fatha (a small line above the letter) gives an “a” sound. A kasra (a small line below) gives an “i” sound. A damma (a small wāw above) gives a “u” sound. All three are short: say them quickly.',uz:'Fatha (zabar, harf ustidagi kichik chiziq) «a» tovushini beradi. Kasra (zer, harf ostidagi kichik chiziq) «i» tovushini beradi. Damma (pesh, harf ustidagi kichik vov) «u» tovushini beradi. Uchalasi ham qisqa: tez ayting.',ru:'Фатха (чёрточка над буквой) даёт звук «а». Кясра (чёрточка под буквой) даёт звук «и». Дамма (маленький вав над буквой) даёт звук «у». Все три краткие: произноси их быстро.',ar:'الفتحة (خط صغير فوق الحرف) تعطي صوت «ـَ»، والكسرة (خط صغير تحته) تعطي صوت «ـِ»، والضمة (واو صغيرة فوقه) تعطي صوت «ـُ». وكلها قصيرة تُنطق بسرعة.'}},
 {n:5,k:['drill','words'],dr:'t',t:{en:'Tanween',uz:'Tanvin',ru:'Танвин',ar:'التنوين'},
  d:{en:'Tanween is a doubled vowel mark at the end of a word. Read the vowel and add an “n” sound: an, in, un. After fathatan an alif is usually written; it is not read while you keep reading.',uz:'Tanvin soʻz oxiridagi qoʻsh harakat belgisidir. Harakatni oʻqib, «n» tovushini qoʻshing: an, in, un. Qoʻsh fathadan keyin odatda alif yoziladi; oʻqishni davom ettirganda u oʻqilmaydi.',ru:'Танвин — удвоенный знак огласовки в конце слова. Прочитай гласную и добавь звук «н»: ан, ин, ун. После двойной фатхи обычно пишется алиф; когда читаешь дальше, он не читается.',ar:'التنوين حركتان في آخر الكلمة، تُقرأ الحركة ويُزاد صوت نون: ـًا ـٍ ـٌ. وبعد تنوين الفتح تُكتب ألف في الغالب، ولا تُقرأ عند الوصل.'}},
 {n:6,k:['drill','words'],dr:'ht',t:{en:'Practice: vowels and tanween',uz:'Mashq: harakatlar va tanvin',ru:'Упражнение: огласовки и танвин',ar:'تدريب على الحركات والتنوين'},
  d:{en:'Read each word slowly, letter by letter, then read it smoothly.',uz:'Har bir soʻzni harfma-harf sekin oʻqing, keyin ravon oʻqing.',ru:'Читай каждое слово медленно, по буквам, а потом плавно.',ar:'اقرأ كل كلمة ببطء حرفًا حرفًا، ثم اقرأها متصلة.'}},
 {n:7,k:['drill','words'],dr:'s',t:{en:'Small alif, small yā and small wāw',uz:'Kichik alif, kichik yo va kichik vov',ru:'Маленькие алиф, йа и вав',ar:'الألف الصغيرة والياء الصغيرة والواو الصغيرة'},
  d:{en:'A small standing alif above a letter makes the fatha long (ā, two counts). A small yā after a letter makes the kasra long (ī), and a small wāw makes the damma long (ū). Read them long when you keep reading; your teacher will show you how to stop on them.',uz:'Harf ustidagi kichik tik alif fathani choʻziq qiladi (ā, ikki harakat). Harfdan keyingi kichik yo kasrani choʻziq qiladi (ī), kichik vov esa dammani choʻziq qiladi (ū). Oʻqishni davom ettirganda ularni choʻzib oʻqing; ularda qanday toʻxtashni ustozingiz koʻrsatadi.',ru:'Маленький стоящий алиф над буквой делает фатху долгой (а̄, два счёта). Маленький йа после буквы делает кясру долгой (ӣ), а маленький вав — дамму (ӯ). Читай их долго, когда продолжаешь чтение; как останавливаться на них, покажет учитель.',ar:'الألف الصغيرة فوق الحرف تمدّ الفتحة حركتين، والياء الصغيرة بعد الحرف تمدّ الكسرة، والواو الصغيرة تمدّ الضمة. تُمدّ عند الوصل، ويبيّن لك المعلّم كيف تقف عليها.'}},
 {n:8,k:['drill','words'],dr:'m',t:{en:'Madd letters and līn letters',uz:'Madd harflari va lin harflari',ru:'Буквы мадда и буквы лин',ar:'حروف المد واللين'},
  d:{en:'Alif after a fatha, wāw after a damma and yā after a kasra make the sound long: ā, ū, ī, for two counts. Wāw or yā with a sukūn after a fatha are līn letters: read them softly, “aw” and “ay”.',uz:'Fathadan keyingi alif, dammadan keyingi vov va kasradan keyingi yo tovushni choʻziq qiladi: ā, ū, ī, ikki harakat. Fathadan keyin sukunli vov yoki yo lin harflaridir: ularni yumshoq oʻqing, «av» va «ay».',ru:'Алиф после фатхи, вав после даммы и йа после кясры делают звук долгим: а̄, ӯ, ӣ — на два счёта. Вав или йа с сукуном после фатхи — буквы лин: читай их мягко, «ау» и «ай».',ar:'الألف بعد الفتح، والواو بعد الضم، والياء بعد الكسر حروف مد تُمدّ حركتين. والواو والياء الساكنتان بعد فتح حرفا لين يُنطقان بلين.'}},
 {n:9,k:['drill','words'],dr:'sm',t:{en:'Practice: long vowels',uz:'Mashq: choʻziq unlilar',ru:'Упражнение: долгие гласные',ar:'تدريب على المد'},
  d:{en:'Find the long sounds in each word before you read it.',uz:'Oʻqishdan oldin har bir soʻzdagi choʻziq tovushlarni toping.',ru:'Прежде чем читать слово, найди в нём долгие звуки.',ar:'ابحث عن المدود في كل كلمة قبل أن تقرأها.'}},
 {n:10,k:['drill','words'],dr:'k',t:{en:'Sukūn',uz:'Sukun (jazm)',ru:'Сукун',ar:'السكون'},
  d:{en:'A sukūn above a letter means it has no vowel. Join it to the letter before it: ab, ib, ub. The letters ق ط ب ج د bounce a little when they have a sukūn (qalqalah).',uz:'Harf ustidagi sukun (jazm) uning harakati yoʻqligini bildiradi. Uni oldingi harfga qoʻshib oʻqing: ab, ib, ub. ق ط ب ج د harflari sukunli boʻlsa, biroz sakrab chiqadi (qalqala).',ru:'Сукун над буквой значит, что у неё нет гласной. Присоедини её к предыдущей букве: аб, иб, уб. Буквы ق ط ب ج د с сукуном произносятся с лёгким отскоком (калкаля).',ar:'السكون فوق الحرف يعني أنه بلا حركة، فيُضمّ إلى الحرف الذي قبله. وحروف القلقلة (ق ط ب ج د) إذا سكنت نطقت بنبرة خفيفة.'}},
 {n:11,k:['drill','words'],dr:'k',t:{en:'Practice: sukūn',uz:'Mashq: sukun',ru:'Упражнение: сукун',ar:'تدريب على السكون'},
  d:{en:'Read the letter with the sukūn together with the letter before it.',uz:'Sukunli harfni oldingi harf bilan birga oʻqing.',ru:'Читай букву с сукуном вместе с буквой перед ней.',ar:'اقرأ الحرف الساكن مع الحرف الذي قبله.'}},
 {n:12,k:['drill','words'],dr:'d',t:{en:'Shaddah',uz:'Shadda (tashdid)',ru:'Шадда',ar:'الشدة'},
  d:{en:'A shaddah means the letter is said twice: first with no vowel, joined to the letter before it, then with its own vowel: abba. Nūn and mīm with a shaddah are held with a humming sound (ghunnah) for two counts.',uz:'Shadda (tashdid) harf ikki marta aytilishini bildiradi: avval harakatsiz, oldingi harfga qoʻshilib, keyin oʻz harakati bilan: abba. Shaddali nun va mim ikki harakat gʻunna (dimogʻ ovozi) bilan ushlab turiladi.',ru:'Шадда значит, что буква произносится дважды: сначала без гласной, вместе с предыдущей буквой, потом со своей гласной: абба. Нун и мим с шаддой тянутся с носовым звуком (гунна) на два счёта.',ar:'الشدة تعني أن الحرف مكرّر: الأول ساكن يُضمّ إلى ما قبله، والثاني متحرّك: أَبَّ. والنون والميم المشدّدتان تُنطقان بغنّة مقدار حركتين.'}},
 {n:13,k:['drill','words'],dr:'d',t:{en:'Practice: shaddah',uz:'Mashq: shadda',ru:'Упражнение: шадда',ar:'تدريب على الشدة'},
  d:{en:'Find the shaddah, say that letter twice, then read the whole word.',uz:'Shaddani toping, oʻsha harfni ikki marta ayting, keyin butun soʻzni oʻqing.',ru:'Найди шадду, произнеси эту букву дважды, потом прочитай всё слово.',ar:'ابحث عن الشدة، وانطق الحرف مكرّرًا، ثم اقرأ الكلمة كلها.'}},
 {n:14,k:['drill','words'],dr:'kd',t:{en:'Shaddah and sukūn together',uz:'Shadda va sukun birga',ru:'Шадда и сукун вместе',ar:'الشدة والسكون'},
  d:{en:'These words have both a shaddah and a sukūn. Read each one the way you learned.',uz:'Bu soʻzlarda ham shadda, ham sukun bor. Har birini oʻrganganingizdek oʻqing.',ru:'В этих словах есть и шадда, и сукун. Читай каждый знак так, как ты учил.',ar:'في هذه الكلمات شدة وسكون، فاقرأ كلًّا منهما كما تعلّمت.'}},
 {n:15,k:['words'],t:{en:'Two shaddahs in one word',uz:'Bir soʻzda ikkita shadda',ru:'Две шадды в одном слове',ar:'شدّتان في كلمة واحدة'},
  d:{en:'Some words have two letters with a shaddah. Say each of them twice.',uz:'Baʼzi soʻzlarda shaddali ikkita harf bor. Ularning har birini ikki marta ayting.',ru:'В некоторых словах две буквы с шаддой. Произнеси каждую из них дважды.',ar:'في بعض الكلمات حرفان مشدّدان، فانطق كلًّا منهما مكرّرًا.'}},
 {n:16,k:['words'],t:{en:'Practice: shaddah, sukūn and madd',uz:'Mashq: shadda, sukun va madd',ru:'Упражнение: шадда, сукун и мадд',ar:'تدريب على الشدة والسكون مع المد'},
  d:{en:'Look for every shaddah, sukūn and long vowel before you read.',uz:'Oʻqishdan oldin har bir shadda, sukun va choʻziq unlini toping.',ru:'Прежде чем читать, найди каждую шадду, сукун и долгую гласную.',ar:'ابحث عن كل شدة وسكون ومد قبل أن تقرأ.'}},
 {n:17,k:['words'],t:{en:'General practice',uz:'Umumiy mashq',ru:'Общее упражнение',ar:'تدريبات عامة'},
  d:{en:'Words with everything you have learned. Read them with your teacher.',uz:'Oʻrganganlaringizning hammasi bor soʻzlar. Ularni ustozingiz bilan oʻqing.',ru:'Слова со всем, что ты выучил. Читай их с учителем.',ar:'كلمات فيها كل ما تعلّمت، فاقرأها مع معلّمك.'}},
 {n:18,k:['makh'],t:{en:'Where letters come from',uz:'Harflar qayerdan chiqadi',ru:'Откуда выходят буквы',ar:'مخارج الحروف'},
  d:{en:'Each letter comes from a place in the mouth, throat or nose (its makhraj). There are five main places.',uz:'Har bir harf ogʻiz, boʻgʻiz yoki burundagi oʻz joyidan chiqadi (maxraj). Beshta asosiy joy bor.',ru:'Каждая буква выходит из своего места во рту, горле или носу (махрадж). Главных мест пять.',ar:'لكل حرف مخرج في الفم أو الحلق أو الأنف، والمخارج العامة خمسة.'}}
];
