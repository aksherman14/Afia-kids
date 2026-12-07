// Loanword Detective (wave 2, wl-a) — Arabic words hiding inside Uzbek, Russian and English (cognate awareness). Ages 10–18.
// Only well-established etymologies (standard dictionaries: Oʻzbek tilining izohli lugʻati, Vasmer, OED/Etymonline). Words whose story is
// disputed or layered are LEFT OUT on purpose (see LOANWORD_OUT) and the game says so. No sacred words, no Prophets' names as options.
// Steps (tier of 4): 0 Uzbek words: Arabic or Turkic? · 1 Uzbek: Arabic, Persian or Turkic? · 2 + which Arabic word hides inside (UZ/RU/EN) and RU/EN yes/no
// · 3 + "which of these four words came from Arabic?" with Persian look-alike traps. Questions run through quizRun (tap speaks + selects, Check grades).
// Row: [word, lang, source] for non-Arabic words; [word, lang, 'ar', Arabic, transliteration, meaning {en,uz,ru}, via] for Arabic loans.
const loanword_m=(en,uz,ru)=>({en,uz,ru});
const LOANWORD_W=[
 // Uzbek ← Arabic
 ['kitob','uz','ar','كتاب','kitāb',loanword_m('book','kitob','книга')],['ilm','uz','ar','علم','ʿilm',loanword_m('knowledge','bilim','знание')],
 ['vaqt','uz','ar','وقت','waqt',loanword_m('time','vaqt','время')],['dunyo','uz','ar','دنيا','dunyā',loanword_m('world','dunyo','мир')],
 ['sabr','uz','ar','صبر','ṣabr',loanword_m('patience','sabr','терпение')],['hikoya','uz','ar','حكاية','ḥikāya',loanword_m('story','hikoya','рассказ')],
 ['maktab','uz','ar','مكتب','maktab',loanword_m('place of writing, office','yoziladigan joy','место, где пишут')],['shifo','uz','ar','شفاء','shifāʾ',loanword_m('healing','shifo','исцеление')],
 ['adolat','uz','ar','عدالة','ʿadāla',loanword_m('justice','adolat','справедливость')],['qalam','uz','ar','قلم','qalam',loanword_m('pen','qalam','перо')],
 ['muallim','uz','ar','معلم','muʿallim',loanword_m('teacher','oʻqituvchi','учитель')],['hayvon','uz','ar','حيوان','ḥayawān',loanword_m('animal','hayvon','животное')],
 ['inson','uz','ar','إنسان','insān',loanword_m('human being','inson','человек')],['xabar','uz','ar','خبر','khabar',loanword_m('news','xabar','новость')],
 ['savol','uz','ar','سؤال','suʾāl',loanword_m('question','savol','вопрос')],['javob','uz','ar','جواب','jawāb',loanword_m('answer','javob','ответ')],
 ['fikr','uz','ar','فكر','fikr',loanword_m('thought','fikr','мысль')],['aql','uz','ar','عقل','ʿaql',loanword_m('mind','aql','разум')],
 ['tarix','uz','ar','تاريخ','tārīkh',loanword_m('history, date','tarix, sana','история, дата')],['hisob','uz','ar','حساب','ḥisāb',loanword_m('counting','hisob','счёт')],
 ['raqam','uz','ar','رقم','raqm',loanword_m('number, digit','raqam','цифра, номер')],['shoir','uz','ar','شاعر','shāʿir',loanword_m('poet','shoir','поэт')],
 ['lugʻat','uz','ar','لغة','lugha',loanword_m('language','til','язык')],['maʼno','uz','ar','معنى','maʿnā',loanword_m('meaning','maʼno','значение')],
 ['mamlakat','uz','ar','مملكة','mamlaka',loanword_m('kingdom','qirollik','королевство')],['viloyat','uz','ar','ولاية','wilāya',loanword_m('province','viloyat','область')],
 ['xizmat','uz','ar','خدمة','khidma',loanword_m('service','xizmat','служба')],['rahmat','uz','ar','رحمة','raḥma',loanword_m('mercy','mehr-shafqat','милосердие')],
 ['hayot','uz','ar','حياة','ḥayāt',loanword_m('life','hayot','жизнь')],['tabiat','uz','ar','طبيعة','ṭabīʿa',loanword_m('nature','tabiat','природа')],
 ['davlat','uz','ar','دولة','dawla',loanword_m('state','davlat','государство')],['quvvat','uz','ar','قوة','quwwa',loanword_m('strength','kuch','сила')],
 ['haqiqat','uz','ar','حقيقة','ḥaqīqa',loanword_m('truth','haqiqat','истина')],['xat','uz','ar','خط','khaṭṭ',loanword_m('line, handwriting','chiziq, yozuv','линия, почерк')],
 ['mavsum','uz','ar','موسم','mawsim',loanword_m('season','mavsum','сезон')],
 // Uzbek ← Persian
 ...['non','shahar','bozor','doʻst','gul','daraxt','oyna','hafta','dasturxon','rang','xona','shirin','bahor','anor','bodom','osmon','xurmo','sabzi','zamin'].map(w=>[w,'uz','fa']),
 // Uzbek: old Turkic words
 ...['suv','ot','tosh','togʻ','kun','oy','yulduz','qush','olma','ota','ona','bosh','yer','qor','yoʻl','uy','temir','qizil','ikki','baliq','tuz','koʻk','yaxshi','kichik'].map(w=>[w,'uz','tr']),
 // Russian ← Arabic (all came through other languages)
 ['кофе','ru','ar','قهوة','qahwa',loanword_m('coffee','qahva','кофе'),'tk nl'],['жираф','ru','ar','زرافة','zarāfa',loanword_m('giraffe','jirafa','жираф'),'it fr'],
 ['алгебра','ru','ar','الجبر','al-jabr',loanword_m('restoring (broken parts)','tiklash','восстановление'),'la'],['алгоритм','ru','ar','الخوارزمي','al-Khwārizmī',loanword_m('the scholar from Khwarazm','Xorazmlik olim','учёный из Хорезма'),'la'],
 ['цифра','ru','ar','صفر','ṣifr',loanword_m('empty, zero','boʻsh, nol','пустой, ноль'),'la pl'],['магазин','ru','ar','مخازن','makhāzin',loanword_m('storehouses','omborlar','склады'),'fr'],
 ['тариф','ru','ar','تعريف','taʿrīf',loanword_m('making known, a list','bildirish','уведомление')],['адмирал','ru','ar','أمير','amīr',loanword_m('commander','amir, qoʻmondon','командующий'),'fr nl'],
 ['матрас','ru','ar','مطرح','maṭraḥ',loanword_m('cushion, place to lie','toʻshak','подстилка'),'nl'],['муссон','ru','ar','موسم','mawsim',loanword_m('season','mavsum','сезон')],
 ['халва','ru','ar','حلوى','ḥalwā',loanword_m('sweets','shirinlik','сладость'),'tk'],['сундук','ru','ar','صندوق','ṣundūq',loanword_m('box, chest','sandiq','ящик'),'tc'],
 ['арсенал','ru','ar','دار الصناعة','dār aṣ-ṣināʿa',loanword_m('house of making','ustaxona','мастерская'),'it'],['шафран','ru','ar','زعفران','zaʿfarān',loanword_m('saffron','zaʼfaron','шафран')],
 ['визирь','ru','ar','وزير','wazīr',loanword_m('minister','vazir','министр'),'tk'],['зенит','ru','ar','سمت','samt',loanword_m('direction (above the head)','yoʻnalish','направление'),'la'],
 // Russian: not from Arabic
 ...[['вода','sl'],['молоко','sl'],['дом','sl'],['мама','sl'],['окно','sl'],['река','sl'],['город','sl'],['хлеб','ge'],['школа','gr'],['чай','zh'],['помидор','it'],['шоколад','nah'],['компьютер','en'],['базар','fa'],['караван','fa'],['изюм','tc']].map(([w,s])=>[w,'ru',s]),
 // English ← Arabic
 ['algebra','en','ar','الجبر','al-jabr',loanword_m('restoring (broken parts)','tiklash','восстановление'),'la'],['algorithm','en','ar','الخوارزمي','al-Khwārizmī',loanword_m('the scholar from Khwarazm','Xorazmlik olim','учёный из Хорезма'),'la'],
 ['zero','en','ar','صفر','ṣifr',loanword_m('empty, zero','boʻsh, nol','пустой, ноль'),'it'],['coffee','en','ar','قهوة','qahwa',loanword_m('coffee','qahva','кофе'),'tk nl'],
 ['sugar','en','ar','سكر','sukkar',loanword_m('sugar','shakar','сахар'),'la fr'],['cotton','en','ar','قطن','quṭn',loanword_m('cotton','paxta','хлопок'),'fr'],
 ['giraffe','en','ar','زرافة','zarāfa',loanword_m('giraffe','jirafa','жираф'),'it fr'],['admiral','en','ar','أمير','amīr',loanword_m('commander','amir, qoʻmondon','командующий'),'fr'],
 ['magazine','en','ar','مخازن','makhāzin',loanword_m('storehouses','omborlar','склады'),'fr'],['mattress','en','ar','مطرح','maṭraḥ',loanword_m('cushion, place to lie','toʻshak','подстилка'),'it fr'],
 ['sofa','en','ar','صفة','ṣuffa',loanword_m('raised platform, bench','supa','помост, скамья'),'tk fr'],['safari','en','ar','سفر','safar',loanword_m('journey','safar','путешествие'),'sw'],
 ['tariff','en','ar','تعريف','taʿrīf',loanword_m('making known, a list','bildirish','уведомление'),'it'],['monsoon','en','ar','موسم','mawsim',loanword_m('season','mavsum','сезон'),'pt nl'],
 ['zenith','en','ar','سمت','samt',loanword_m('direction (above the head)','yoʻnalish','направление'),'la'],['saffron','en','ar','زعفران','zaʿfarān',loanword_m('saffron','zaʼfaron','шафран'),'la fr'],
 ['alcove','en','ar','القبة','al-qubba',loanword_m('the dome, vaulted room','gumbaz','купол, свод'),'es fr'],['arsenal','en','ar','دار الصناعة','dār aṣ-ṣināʿa',loanword_m('house of making','ustaxona','мастерская'),'it'],
 ['gazelle','en','ar','غزال','ghazāl',loanword_m('gazelle','ohu','газель'),'fr'],['candy','en','ar','قندي','qandī',loanword_m('made of sugar','qanddan','сахарный'),'fr'],
 // English: not from Arabic
 ...[['water','ge'],['bread','ge'],['house','ge'],['apple','ge'],['mother','ge'],['book','ge'],['school','gr'],['tea','zh'],['chocolate','nah'],['tomato','nah'],['banana','af'],['kangaroo','gy'],['robot','cz'],['shampoo','hi'],['pyjamas','fa'],['bazaar','fa'],['caravan','fa'],['igloo','iu']].map(([w,s])=>[w,'en',s])
];
// Left out on purpose: the word story is disputed, or the word only passed through Arabic from somewhere else.
const LOANWORD_OUT=['сахар (came through Greek)','daftar (Arabic, but from Greek)','choy / чай (Chinese)','лимон / lemon / orange (Persian → Arabic → Europe: layered)','average','jar','apricot','spinach','mehnat'];
const LOANWORD_SRC={// "comes ___" per interface language
 fa:{en:'from Persian',uz:'fors tilidan',ru:'из персидского языка',ar:'من الفارسية'},tr:{en:'from the Turkic family: it is Uzbek’s own old word',uz:'turkiy tillardan: bu oʻzbek tilining oʻz qadimiy soʻzi',ru:'из тюркских языков: это исконное узбекское слово',ar:'من اللغات التركية: إنها كلمة أوزبكية أصيلة'},
 tc:{en:'from the Turkic languages',uz:'turkiy tillardan',ru:'из тюркских языков',ar:'من اللغات التركية'},sl:{en:'from the old Slavic languages',uz:'qadimgi slavyan tillaridan',ru:'из древних славянских языков',ar:'من اللغات السلافية القديمة'},
 ge:{en:'from the old Germanic languages (like Old English)',uz:'qadimgi german tillaridan',ru:'из древних германских языков',ar:'من اللغات الجرمانية القديمة'},gr:{en:'from Greek',uz:'yunon tilidan',ru:'из греческого языка',ar:'من اليونانية'},
 zh:{en:'from Chinese',uz:'xitoy tilidan',ru:'из китайского языка',ar:'من الصينية'},nah:{en:'from Nahuatl, the language of the Aztecs',uz:'atsteklarning nahuatl tilidan',ru:'из языка науатль (язык ацтеков)',ar:'من لغة الناواتل لغة الأزتيك'},
 it:{en:'from Italian',uz:'italyan tilidan',ru:'из итальянского языка',ar:'من الإيطالية'},en:{en:'from English',uz:'ingliz tilidan',ru:'из английского языка',ar:'من الإنجليزية'},
 cz:{en:'from Czech',uz:'chex tilidan',ru:'из чешского языка',ar:'من التشيكية'},af:{en:'from a West African language',uz:'Gʻarbiy Afrika tillaridan biridan',ru:'из одного из языков Западной Африки',ar:'من إحدى لغات غرب أفريقيا'},
 gy:{en:'from Guugu Yimithirr, a language of Australia',uz:'Avstraliyadagi guugu-yimitir tilidan',ru:'из австралийского языка гугу-йимитир',ar:'من لغة غوغو يميذير في أستراليا'},hi:{en:'from Hindi',uz:'hind tilidan',ru:'из хинди',ar:'من الهندية'},
 iu:{en:'from Inuktitut, the language of the Inuit',uz:'inuitlar tilidan',ru:'из языка инуитов',ar:'من لغة الإنويت'}};
const LOANWORD_VIA={tk:{en:'Turkish',uz:'turk tili',ru:'турецкий',ar:'التركية'},nl:{en:'Dutch',uz:'golland tili',ru:'голландский',ar:'الهولندية'},it:{en:'Italian',uz:'italyan tili',ru:'итальянский',ar:'الإيطالية'},
 fr:{en:'French',uz:'fransuz tili',ru:'французский',ar:'الفرنسية'},la:{en:'Latin',uz:'lotin tili',ru:'латынь',ar:'اللاتينية'},pl:{en:'Polish',uz:'polyak tili',ru:'польский',ar:'البولندية'},
 sw:{en:'Swahili',uz:'suaxili tili',ru:'суахили',ar:'السواحيلية'},pt:{en:'Portuguese',uz:'portugal tili',ru:'португальский',ar:'البرتغالية'},es:{en:'Spanish',uz:'ispan tili',ru:'испанский',ar:'الإسبانية'},
 tc:{en:'the Turkic languages',uz:'turkiy tillar',ru:'тюркские языки',ar:'اللغات التركية'}};
const LOANWORD_FACTS=[
 {en:'Al-Khwarizmi, a scholar from Khwarazm (a region in today’s Uzbekistan and Turkmenistan), wrote a famous book about “al-jabr”. That word became “algebra”, and his own name became “algorithm”.',uz:'Xorazmlik (bugungi Oʻzbekiston va Turkmaniston hududidagi viloyat) olim al-Xorazmiy “al-jabr” haqida mashhur kitob yozgan. Bu soʻz “algebra”ga, uning ismi esa “algoritm”ga aylangan.',ru:'Учёный из Хорезма (сегодня это земли Узбекистана и Туркменистана) аль-Хорезми написал знаменитую книгу об «аль-джабр». Это слово стало «алгеброй», а его имя — «алгоритмом».',ar:'كتب العالم الخوارزمي من خوارزم (إقليم في أوزبكستان وتركمانستان اليوم) كتابًا مشهورًا عن «الجبر». صارت هذه الكلمة «algebra»، وصار اسمه «algorithm».'},
 {en:'Words travel with traders. Arabic “qahwa” went to Turkish “kahve”, then on to Europe as “coffee” and «кофе».',uz:'Soʻzlar savdogarlar bilan sayohat qiladi. Arabcha “qahva” turkchada “kahve” boʻldi, keyin Yevropaga “coffee” va «кофе» boʻlib bordi.',ru:'Слова путешествуют вместе с купцами. Арабское «кахва» стало турецким «kahve», а потом пришло в Европу как «coffee» и «кофе».',ar:'تسافر الكلمات مع التجار. صارت «قهوة» العربية «kahve» في التركية، ثم وصلت إلى أوروبا باسم «coffee» و«кофе».'},
 {en:'Arabic “ṣifr” means “empty”. It became “zero” in English and «цифра» (digit) in Russian.',uz:'Arabcha “sifr” “boʻsh” degani. U inglizchada “zero”, ruschada «цифра» (raqam) boʻlib qolgan.',ru:'Арабское «сифр» значит «пустой». Оно стало английским «zero» и русским словом «цифра».',ar:'كلمة «صفر» العربية تعني «فارغ». صارت «zero» في الإنجليزية و«цифра» (رقم) في الروسية.'},
 {en:'Many Uzbek words for learning come from Arabic: kitob, maktab, ilm, qalam, muallim, savol, javob.',uz:'Oʻqish bilan bogʻliq koʻp oʻzbekcha soʻzlar arab tilidan kelgan: kitob, maktab, ilm, qalam, muallim, savol, javob.',ru:'Многие узбекские слова об учёбе пришли из арабского: kitob, maktab, ilm, qalam, muallim, savol, javob.',ar:'كثير من الكلمات الأوزبكية عن التعلّم جاءت من العربية: kitob (كتاب)، maktab (مكتب)، ilm (علم)، qalam (قلم)، muallim (معلم)، savol (سؤال)، javob (جواب).'},
 {en:'Uzbek also has many Persian words, like non, bozor, doʻst, gul and shahar. For centuries Persian was spoken in Bukhara and Samarkand.',uz:'Oʻzbek tilida fors tilidan kelgan soʻzlar ham koʻp: non, bozor, doʻst, gul, shahar. Asrlar davomida Buxoro va Samarqandda fors tilida ham gaplashilgan.',ru:'В узбекском много и персидских слов: non, bozor, doʻst, gul, shahar. Веками в Бухаре и Самарканде говорили и по-персидски.',ar:'في الأوزبكية كلمات فارسية كثيرة أيضًا مثل non وbozor وdoʻst وgul وshahar. فقد كانت الفارسية تُتكلَّم في بخارى وسمرقند قرونًا.'},
 {en:'Uzbek “rahmat” (thank you) comes from Arabic “raḥma”, which means mercy.',uz:'Oʻzbekcha “rahmat” soʻzi arabcha “rahma” — “mehr-shafqat” soʻzidan kelgan.',ru:'Узбекское «rahmat» (спасибо) происходит от арабского «рахма» — «милосердие».',ar:'كلمة «rahmat» الأوزبكية (شكرًا) أصلها «رحمة» العربية.'},
 {en:'English “safari” came from Arabic “safar” (journey) through Swahili, a language of East Africa. Uzbek has “safar” too!',uz:'Inglizcha “safari” arabcha “safar” soʻzidan Sharqiy Afrikadagi suaxili tili orqali kelgan. Oʻzbekchada ham “safar” bor!',ru:'Английское «safari» пришло от арабского «сафар» (путешествие) через суахили — язык Восточной Африки. В узбекском тоже есть «safar»!',ar:'جاءت كلمة «safari» الإنجليزية من «سفر» العربية عبر السواحيلية، لغة شرق أفريقيا. وفي الأوزبكية أيضًا «safar»!'},
 {en:'Words can change meaning on the road: Arabic “makhāzin” (storehouses) became French “magasin” (shop), Russian «магазин» (shop) and English “magazine”.',uz:'Soʻzlar yoʻlda maʼnosini oʻzgartirishi mumkin: arabcha “maxozin” (omborlar) fransuzcha “magasin” (doʻkon), ruscha «магазин» va inglizcha “magazine” boʻldi.',ru:'В пути слова меняют значение: арабское «махазин» (склады) стало французским «magasin», русским «магазин» и английским «magazine».',ar:'قد يتغير معنى الكلمة في الطريق: «مخازن» العربية صارت «magasin» (متجر) في الفرنسية و«магазин» في الروسية و«magazine» في الإنجليزية.'},
 {en:'A good detective only says what is proven. Some word stories are not certain, so they are left out of this game.',uz:'Yaxshi tergovchi faqat isbotlangan narsani aytadi. Baʼzi soʻzlarning tarixi aniq emas, shuning uchun ular bu oʻyinga kiritilmagan.',ru:'Хороший детектив говорит только то, что доказано. История некоторых слов не точна, поэтому их нет в этой игре.',ar:'المحقق الجيد لا يقول إلا ما ثبت. بعض قصص الكلمات غير مؤكدة، لذلك لم تُدرج في هذه اللعبة.'}
];
G('loanword',{title:'Loanword Detective',subj:'World languages',ages:[10,18],langs:'EN · UZ · RU · AR',
 desc:'Find the Arabic words hiding inside Uzbek, Russian and English.',
 t4:{en:'Loanword Detective',uz:'Soʻz tergovchisi',ru:'Детектив слов',ar:'محقق الكلمات'},
 d4:{en:'Find the Arabic words hiding inside Uzbek, Russian and English.',uz:'Oʻzbek, rus va ingliz tillarida yashiringan arabcha soʻzlarni toping.',ru:'Найди арабские слова, которые прячутся в узбекском, русском и английском.',ar:'اكتشف الكلمات العربية المختبئة في الأوزبكية والروسية والإنجليزية.'},
 run(ctx){
 css('lwcss',`.lww{max-width:720px;margin:0 auto}.lwfact{padding:16px;border-radius:20px;background:linear-gradient(#FFF8EA,#F3E7CF);border:1px solid #E2D0AA;margin:10px 0}
 .lwfact h3{margin:0 0 6px}.lwcard{display:flex;flex-direction:column;align-items:center;gap:6px;margin:6px auto 10px;padding:14px 18px;border-radius:20px;background:var(--soft);border:2px dashed var(--line);max-width:360px}
 .lwcard b{font-size:36px;letter-spacing:.01em}.lwtag{font-size:12px;font-weight:900;padding:2px 8px;border-radius:10px;background:var(--pri);color:var(--onpri)}
 .lwout{font-size:14px;color:var(--mut)}.lwout summary{cursor:pointer;font-weight:800}.lwar{font-size:26px}.lwtr{font-size:15px;color:var(--mut)}`);
 const p=ctx.p,T=L4,home=curLang();
 const fmt=(o,v)=>T(o).replace(/\{(\w)\}/g,(_,k)=>v[k]??'');
 const LNAME={uz:{en:'Uzbek',uz:'oʻzbekcha',ru:'узбекский',ar:'الأوزبكية'},ru:{en:'Russian',uz:'ruscha',ru:'русский',ar:'الروسية'},en:{en:'English',uz:'inglizcha',ru:'английский',ar:'الإنجليزية'}};
 const TAG={uz:'UZ',ru:'RU',en:'EN'};
 const OPT={ar:{en:'Arabic',uz:'Arab tili',ru:'Арабский',ar:'العربية'},fa:{en:'Persian',uz:'Fors tili',ru:'Персидский',ar:'الفارسية'},tr:{en:'Turkic (Uzbek’s own word)',uz:'Turkiy (oʻzimizning soʻz)',ru:'Тюркский (исконное слово)',ar:'تركي (كلمة أوزبكية أصيلة)'},
  yes:{en:'Yes, from Arabic',uz:'Ha, arab tilidan',ru:'Да, из арабского',ar:'نعم، من العربية'},no:{en:'No, from another language',uz:'Yoʻq, boshqa tildan',ru:'Нет, из другого языка',ar:'لا، من لغة أخرى'}};
 const Q={A:{en:'Where does the Uzbek word «{w}» come from?',uz:'«{w}» soʻzi qaysi tildan kelgan?',ru:'Откуда пришло узбекское слово «{w}»?',ar:'من أين جاءت الكلمة الأوزبكية «{w}»؟'},
  H:{en:'Which Arabic word is hiding inside the {L} word «{w}»?',uz:'{L} «{w}» soʻzi ichida qaysi arabcha soʻz yashiringan?',ru:'Какое арабское слово прячется в слове «{w}» ({L})?',ar:'ما الكلمة العربية المختبئة في الكلمة {L} «{w}»؟'},
  B:{en:'Did the {L} word «{w}» come from Arabic?',uz:'{L} «{w}» soʻzi arab tilidan kelganmi?',ru:'Пришло ли слово «{w}» ({L}) из арабского?',ar:'هل جاءت الكلمة {L} «{w}» من العربية؟'},
  W:{en:'Detective case: which {L} word came from Arabic?',uz:'Tergov: qaysi {L} soʻz arab tilidan kelgan?',ru:'Дело для детектива: какое слово ({L}) пришло из арабского?',ar:'قضية للمحقق: أي كلمة {L} جاءت من العربية؟'}};
 const EX={ar:{en:'«{w}» comes from Arabic {a} ({t}), “{m}”.',uz:'«{w}» arabcha {a} ({t}) — “{m}” soʻzidan kelgan.',ru:'«{w}» происходит от арабского {a} ({t}) — «{m}».',ar:'أصل «{w}» الكلمة العربية «{a}».'},
  via:{en:' It travelled through {v}.',uz:' U {v} orqali kelgan.',ru:' Оно пришло через {v}.',ar:' وانتقلت عبر {v}.'},
  not:{en:'«{w}» comes {f}.',uz:'«{w}» {f} kelgan.',ru:'«{w}» пришло {f}.',ar:'«{w}» جاءت {f}.'}};
 const AND={en:' and ',uz:' va ',ru:' и ',ar:' و'};
 const TX={how:{en:'Read the case, look at the word, and decide where it came from. Tap an answer to hear it, then press Check.',uz:'Topshiriqni oʻqing, soʻzga qarang va u qayerdan kelganini aniqlang. Javobni eshitish uchun bosing, soʻng Tekshirishni bosing.',ru:'Прочитай задание, посмотри на слово и реши, откуда оно пришло. Нажми на ответ, чтобы услышать его, потом нажми «Проверить».',ar:'اقرأ القضية وانظر إلى الكلمة وقرّر من أين جاءت. اضغط على الجواب لتسمعه ثم اضغط تحقّق.'},
  fact:{en:'Detective’s notebook',uz:'Tergovchi daftari',ru:'Блокнот детектива',ar:'دفتر المحقق'},start:{en:'Open a new case',uz:'Yangi tergovni boshlash',ru:'Открыть новое дело',ar:'افتح قضية جديدة'},
  out:{en:'Left out on purpose (word story not certain)',uz:'Ataylab kiritilmagan (soʻz tarixi aniq emas)',ru:'Нарочно не включены (история слова не точна)',ar:'تُركت عمدًا (قصة الكلمة غير مؤكدة)'},
  hear:{en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'},title:{en:'Case',uz:'Tergov',ru:'Дело',ar:'قضية'}};
 const isAr=r=>r[2]==='ar';
 const exOf=r=>{if(isAr(r)){const via=(r[6]||'').split(' ').filter(Boolean).map(c=>T(LOANWORD_VIA[c]));return fmt(EX.ar,{w:r[0],a:r[3],t:r[4],m:r[5][home]||r[5].en})+(via.length?fmt(EX.via,{v:via.join(AND[home]||AND.en)}):'')}
  return fmt(EX.not,{w:r[0],f:T(LOANWORD_SRC[r[2]])})};
 const card=r=>`<div class="lwcard"><span class="lwtag">${TAG[r[1]]}</span><b lang="${r[1]}">${esc(r[0])}</b>${sayBtn(r[0],r[1],T(TX.hear))}</div>`;
 const deck=(key,arr)=>{p.lwDeck=p.lwDeck||{};let d=(p.lwDeck[key]||[]).filter(w=>arr.some(r=>r[0]===w));return n=>{const res=[];let g=0;while(res.length<n&&g++<300){if(!d.length)d=shuffle(arr.map(r=>r[0])).filter(w=>!res.includes(w));const w=d.shift();if(w&&!res.includes(w))res.push(w)}p.lwDeck[key]=d;save();return res.map(w=>arr.find(r=>r[0]===w))}};
 const W=(lang,f)=>LOANWORD_W.filter(r=>r[1]===lang&&(!f||f(r)));
 function itA(r,three){const keys=three?['ar','fa','tr']:['ar','tr'];return{id:'lw:A'+(three?3:2)+':'+r[0],q:fmt(Q.A,{w:r[0]}),lang:home,pre:card(r),o:keys.map(k=>T(OPT[k])),r:keys.indexOf(r[2]),ex:exOf(r),skill:'word origins'}}
 function itB(r){return{id:'lw:B:'+r[1]+':'+r[0],q:fmt(Q.B,{w:r[0],L:T(LNAME[r[1]])}),lang:home,pre:card(r),o:[T(OPT.yes),T(OPT.no)],r:isAr(r)?0:1,ex:exOf(r),skill:'word origins'}}
 function itH(r){const others=shuffle(LOANWORD_W.filter(x=>isAr(x)&&x[3]!==r[3])).filter((x,i,a)=>a.findIndex(y=>y[3]===x[3])===i).slice(0,2);const os=shuffle([r,...others]);
  return{id:'lw:H:'+r[1]+':'+r[0],q:fmt(Q.H,{w:r[0],L:T(LNAME[r[1]])}),lang:home,pre:card(r),o:os.map(x=>x[4]),oh:os.map(x=>`<span class="lwar" dir="rtl" lang="ar">${esc(x[3])}</span> <span class="lwtr" dir="ltr">${esc(x[4])}</span>`),os:os.map(x=>x[3]),olang:'ar',r:os.indexOf(r),ex:exOf(r),skill:'word origins'}}
 function itW(lang,r){const non=shuffle(W(lang,x=>!isAr(x)));// prefer one Persian look-alike as a trap
  const trap=non.filter(x=>x[2]==='fa').slice(0,1);const rest=non.filter(x=>!trap.includes(x)).slice(0,3-trap.length);const os=shuffle([r,...trap,...rest]);
  return{id:'lw:W:'+lang+':'+r[0],q:fmt(Q.W,{w:'',L:T(LNAME[lang])}),lang:home,o:os.map(x=>x[0]),olang:lang,r:os.indexOf(r),ex:exOf(r)+' '+os.filter(x=>x!==r).map(exOf).join(' '),skill:'word origins'}}
 function build(){const t=tier(ctx,4);const items=[];
  const uzAT=deck('uzAT',W('uz',r=>r[2]!=='fa')),uzAll=deck('uz',W('uz')),arAll=deck('ar',LOANWORD_W.filter(isAr)),ruen=deck('ruen',LOANWORD_W.filter(r=>r[1]!=='uz'));
  if(t===0)uzAT(8).forEach(r=>items.push(itA(r,false)));
  else if(t===1)uzAll(8).forEach(r=>items.push(itA(r,true)));
  else if(t===2){arAll(4).forEach(r=>items.push(itH(r)));uzAll(2).forEach(r=>items.push(itA(r,true)));ruen(2).forEach(r=>items.push(itB(r)))}
  else{arAll(3).forEach(r=>items.push(itH(r)));const ws=deck('W',LOANWORD_W.filter(isAr))(3);ws.forEach(r=>items.push(itW(r[1],r)));ruen(2).forEach(r=>items.push(itB(r)))}
  return shuffle(items)}
 function intro(){if(!ctx.el.isConnected)return;p.lwFact=((+p.lwFact||0)+1)%LOANWORD_FACTS.length;save();const f=LOANWORD_FACTS[p.lwFact];
  ctx.el.innerHTML=`<div class="lww"><p class="hint" style="text-align:center"${langAttr()}>${esc(T(TX.how))}</p>
  <div class="lwfact"><h3${langAttr()}>🔍 ${esc(T(TX.fact))}</h3><p${langAttr()}>${esc(T(f))}</p>${sayBtn(T(f),f[home]?home:'en',T(TX.hear))}</div>
  <div class="row" style="justify-content:center;margin:12px 0"><button class="btn pri" id="lwgo">${esc(T(TX.start))}</button></div>
  <details class="lwout"><summary${langAttr()}>${esc(T(TX.out))}</summary><p>${LOANWORD_OUT.map(esc).join(' · ')}</p></details></div>`;
  $('#lwgo',ctx.el).onclick=()=>{sfx('tap');quiz()}}
 function quiz(){quizRun(ctx,{items:build(),again:build,key:ctx.runKey,title:'🔍 '+T(TX.title),skill:'word origins',onDone:()=>intro()})}
 if(typeof RUNS!=='undefined'&&RUNS[ctx.runKey]&&!RUNS[ctx.runKey].fin)quiz();else intro();
}});
