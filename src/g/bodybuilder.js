// ================= BODY BUILDER (wave 2, science-b; reviews/lead-science.md idea 6) =================
// Ages 6–14. Place organs and bones into a clothed, faceless body outline (diagram style; no reproductive system, no gore).
// Modes: Organs · Bones · Journeys (food / air / blood path, L≥tier1 or grade band ≥1) · Quiz (what does it do?).
// Placing: tap a part then tap the body, or drag it. Difficulty: more parts, then no outlines, smaller drop zones.
const bb_t=(en,uz,ru,ar)=>L4({en,uz,ru,ar});
const bb_la=a=>bb_t(a[0],a[1],a[2],a[3]);
const bb_dir=()=>curLang()==='ar'?' dir="rtl" lang="ar"':'';
const BB_BONE='fill="#F4EEDC" stroke="#B8AA88" stroke-width="2"';
const bb_bar=(len,w=7)=>`<path d="M0 ${-len/2}V${len/2}" stroke="#B8AA88" stroke-width="${w+3}" stroke-linecap="round"/><path d="M0 ${-len/2}V${len/2}" stroke="#F4EEDC" stroke-width="${w}" stroke-linecap="round"/><circle cy="${-len/2}" r="${w*.8}" ${BB_BONE}/><circle cy="${len/2}" r="${w*.8}" ${BB_BONE}/>`;
// parts: k, sys org|bone, x,y target in body coords (viewBox 240×440), svg centred at 0,0, n name, j job, w wow fact, q quiz question
const BB_PARTS=[
 {k:'brain',sys:'org',lv:0,x:120,y:40,svg:`<path d="M-24 4C-26-12-12-20 0-18C12-20 26-12 24 4C22 14 10 16 0 14C-10 16-22 14-24 4Z" fill="#EBA9B4" stroke="#B5667A" stroke-width="2"/><path d="M0-17V13M-14-8q6 4 0 9M14-8q-6 4 0 9M-20 2q5-2 8 3M20 2q-5-2-8 3" stroke="#B5667A" stroke-width="1.6" fill="none"/>`,
  n:['Brain','Miya','Мозг','الدماغ'],j:['Thinks, remembers and controls the whole body.','Oʻylaydi, eslab qoladi va butun tanani boshqaradi.','Думает, запоминает и управляет всем телом.','يفكّر ويتذكّر ويتحكّم في الجسم كله.'],
  w:['Your brain sends messages along nerves faster than a racing car.','Miyangiz nervlar orqali poyga mashinasidan ham tezroq xabar yuboradi.','Мозг посылает сигналы по нервам быстрее гоночной машины.','يرسل دماغك الرسائل عبر الأعصاب أسرع من سيارة السباق.'],
  q:['Which part thinks and controls the whole body?','Qaysi aʼzo oʻylaydi va butun tanani boshqaradi?','Какой орган думает и управляет всем телом?','أي عضو يفكّر ويتحكّم في الجسم كله؟']},
 {k:'lungs',sys:'org',lv:0,x:120,y:142,svg:`<path d="M-6-28C-20-30-34-10-32 14C-31 26-18 30-6 24Z" fill="#F2A3A0" stroke="#B85F5F" stroke-width="2"/><path d="M6-28C20-30 34-10 32 14C31 26 18 30 6 24Z" fill="#F2A3A0" stroke="#B85F5F" stroke-width="2"/>`,
  n:['Lungs','Oʻpkalar','Лёгкие','الرئتان'],j:['Breathe in air and pass oxygen into the blood.','Havoni nafasga olib, kislorodni qonga oʻtkazadi.','Вдыхают воздух и передают кислород в кровь.','تتنفّسان الهواء وتنقلان الأكسجين إلى الدم.'],
  w:['Your lungs hold millions of tiny air sacs. Spread out flat, they would cover a classroom floor.','Oʻpkalaringizda millionlab mayda havo pufakchalari bor. Ularni yoysa, sinf xonasining polini qoplaydi.','В лёгких миллионы крошечных воздушных мешочков. Если их расправить, они покроют пол класса.','في رئتيك ملايين الأكياس الهوائية الصغيرة، ولو فُرشت لغطّت أرض فصل دراسي.'],
  q:['Which part takes oxygen from the air into the blood?','Qaysi aʼzo havodagi kislorodni qonga oʻtkazadi?','Какой орган передаёт кислород из воздуха в кровь?','أي عضو ينقل الأكسجين من الهواء إلى الدم؟']},
 {k:'heart',sys:'org',lv:0,x:128,y:152,svg:`<path d="M-10-12C-4-16 8-16 13-8C18 2 10 12 2 16C-6 13-14 6-14-2C-14-7-13-10-10-12Z" fill="#C8344A" stroke="#8A1F30" stroke-width="2"/><path d="M-4-14V-20M4-15l2-6" stroke="#8A1F30" stroke-width="3" stroke-linecap="round"/>`,
  n:['Heart','Yurak','Сердце','القلب'],j:['Pumps blood around the body, day and night.','Kechayu kunduz qonni butun tanaga haydaydi.','Днём и ночью качает кровь по всему телу.','يضخّ الدم في الجسم كله ليلًا ونهارًا.'],
  w:['Your heart beats about 100,000 times a day. The Prophet ﷺ said: “In the body there is a piece of flesh; if it is sound, the whole body is sound… it is the heart.” (Sahih al-Bukhari 52)','Yuragingiz kuniga taxminan 100 000 marta uradi. Paygʻambarimiz ﷺ aytganlar: «Tanada bir parcha goʻsht bor; u soʻgʻlom boʻlsa, butun tana soʻgʻlom boʻladi… u — qalbdir». (Sahih al-Buxoriy 52)','Сердце бьётся около 100 000 раз в день. Пророк ﷺ сказал: «В теле есть кусочек плоти: если он здоров, здорово всё тело… это сердце». (Сахих аль-Бухари 52)','ينبض قلبك نحو 100000 مرة في اليوم. قال النبي ﷺ: «ألا وإنّ في الجسد مضغة إذا صلحت صلح الجسد كله… ألا وهي القلب». (صحيح البخاري 52)'],
  q:['Which part pumps blood around the body?','Qaysi aʼzo qonni butun tanaga haydaydi?','Какой орган качает кровь по телу?','أي عضو يضخّ الدم في الجسم؟']},
 {k:'stomach',sys:'org',lv:0,x:138,y:192,svg:`<path d="M-6-16C-2-20 4-18 4-12C4-6 12-6 14 0C16 10 6 18-6 16C-14 14-16 6-10 4C-4 2-8-8-6-16Z" fill="#E9A66A" stroke="#A86A33" stroke-width="2"/>`,
  n:['Stomach','Oshqozon','Желудок','المعدة'],j:['Mixes food and breaks it down with strong juices.','Ovqatni aralashtiradi va kuchli shiralar bilan parchalaydi.','Перемешивает пищу и расщепляет её сильными соками.','يخلط الطعام ويفتّته بعصارات قوية.'],
  w:['Stomach juice is a strong acid, so the stomach makes a slimy layer to protect itself.','Oshqozon shirasi kuchli kislota, shuning uchun oshqozon oʻzini himoya qiluvchi shilliq qatlam hosil qiladi.','Желудочный сок — сильная кислота, поэтому желудок защищает себя слоем слизи.','عصارة المعدة حمض قوي، لذلك تصنع المعدة طبقة لزجة تحميها.'],
  q:['Which part mixes food with strong juices to break it down?','Qaysi aʼzo ovqatni kuchli shiralar bilan aralashtirib parchalaydi?','Какой орган перемешивает пищу с сильными соками?','أي عضو يخلط الطعام بعصارات قوية ليفتّته؟']},
 {k:'liver',sys:'org',lv:1,x:104,y:188,svg:`<path d="M-28-6C-20-16 10-16 22-10C26-8 24-2 18 0C6 6-14 12-24 8C-30 6-31-2-28-6Z" fill="#9A4434" stroke="#6B2A1F" stroke-width="2"/>`,
  n:['Liver','Jigar','Печень','الكبد'],j:['Cleans the blood, helps digest fat and stores energy.','Qonni tozalaydi, yogʻni hazm qilishga yordam beradi va energiya saqlaydi.','Очищает кровь, помогает переваривать жир и запасает энергию.','ينظّف الدم ويساعد على هضم الدهون ويخزّن الطاقة.'],
  w:['The liver can grow back if part of it is removed.','Jigarning bir qismi olib tashlansa, u yana oʻsib tiklanishi mumkin.','Печень может отрасти, если удалить её часть.','يستطيع الكبد أن ينمو من جديد إذا أُزيل جزء منه.'],
  q:['Which part cleans the blood and stores energy?','Qaysi aʼzo qonni tozalaydi va energiya saqlaydi?','Какой орган очищает кровь и запасает энергию?','أي عضو ينظّف الدم ويخزّن الطاقة؟']},
 {k:'kidneys',sys:'org',lv:1,x:120,y:212,svg:`<path d="M-24-10C-14-16-10-4-14 0C-10 4-14 16-24 10C-30 6-30-6-24-10Z" fill="#A84A4A" stroke="#6E2C2C" stroke-width="2"/><path d="M24-10C14-16 10-4 14 0C10 4 14 16 24 10C30 6 30-6 24-10Z" fill="#A84A4A" stroke="#6E2C2C" stroke-width="2"/>`,
  n:['Kidneys','Buyraklar','Почки','الكليتان'],j:['Filter waste out of the blood and make urine.','Qondagi chiqindilarni suzib, siydik hosil qiladi.','Отфильтровывают отходы из крови и образуют мочу.','تُصفّيان الفضلات من الدم وتصنعان البول.'],
  w:['Your kidneys clean all of your blood many times every day.','Buyraklaringiz har kuni butun qoningizni koʻp marta tozalaydi.','Почки очищают всю кровь много раз за день.','تنظّف كليتاك دمك كله مرات كثيرة كل يوم.'],
  q:['Which part filters waste out of the blood?','Qaysi aʼzo qondagi chiqindilarni suzadi?','Какой орган фильтрует отходы из крови?','أي عضو يصفّي الفضلات من الدم؟']},
 {k:'smallint',sys:'org',lv:1,x:120,y:234,svg:`<rect x="-18" y="-14" width="36" height="28" rx="12" fill="#F2B8A0" stroke="#B87A62" stroke-width="2"/><path d="M-12-6q6-6 12 0t12 0M-12 2q6-6 12 0t12 0M-12 9q6-5 12 0t12 0" stroke="#B87A62" stroke-width="2" fill="none"/>`,
  n:['Small intestine','Ingichka ichak','Тонкая кишка','الأمعاء الدقيقة'],j:['Takes the goodness from food into the blood.','Ovqatdagi foydali moddalarni qonga oʻtkazadi.','Переносит полезные вещества из пищи в кровь.','تنقل فوائد الطعام إلى الدم.'],
  w:['In an adult it is about 6 metres long, folded up inside the belly.','Kattalarda u taxminan 6 metr uzun boʻlib, qorin ichida buklanib turadi.','У взрослого она около 6 метров и сложена в животе.','يبلغ طولها عند البالغ نحو 6 أمتار وهي مطويّة داخل البطن.'],
  q:['Which part takes the goodness from food into the blood?','Qaysi aʼzo ovqatdagi foydali moddalarni qonga oʻtkazadi?','Какой орган переносит полезные вещества из пищи в кровь?','أي عضو ينقل فوائد الطعام إلى الدم؟']},
 {k:'largeint',sys:'org',lv:2,x:120,y:230,svg:`<path d="M-26 20V-14Q-26-22-18-22H18Q26-22 26-14V20" stroke="#B07050" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-26 20V-14Q-26-22-18-22H18Q26-22 26-14V20" stroke="#D99A72" stroke-width="8" fill="none" stroke-linecap="round"/>`,
  n:['Large intestine','Yoʻgʻon ichak','Толстая кишка','الأمعاء الغليظة'],j:['Takes water back from what is left of the food.','Ovqat qoldigʻidan suvni qaytarib oladi.','Забирает воду из остатков пищи.','تستعيد الماء مما تبقّى من الطعام.'],
  w:['It is wider but much shorter than the small intestine — about 1.5 metres.','U ingichka ichakdan kengroq, lekin ancha qisqa — taxminan 1,5 metr.','Она шире, но намного короче тонкой кишки — около 1,5 метра.','هي أعرض لكنها أقصر بكثير من الأمعاء الدقيقة — نحو 1.5 متر.'],
  q:['Which part takes water back from leftover food?','Qaysi aʼzo ovqat qoldigʻidan suvni qaytarib oladi?','Какой орган забирает воду из остатков пищи?','أي عضو يستعيد الماء من بقايا الطعام؟']},
 {k:'skull',sys:'bone',lv:0,x:120,y:42,svg:`<path d="M-24 6C-26-14-12-26 0-26C12-26 26-14 24 6C22 14 14 16 12 22H-12C-14 16-22 14-24 6Z" ${BB_BONE}/><path d="M-12 22H12V28H-12Z" ${BB_BONE}/>`,
  n:['Skull','Bosh suyagi','Череп','الجمجمة'],j:['Protects the brain like a helmet.','Miyani dubulgʻa kabi himoya qiladi.','Защищает мозг, как шлем.','يحمي الدماغ مثل الخوذة.'],
  w:['A baby’s skull has soft spots that close up as the bones grow together.','Chaqaloq bosh suyagida yumshoq joylar bor, suyaklar birikib oʻsgach, ular yopiladi.','У младенца в черепе есть мягкие участки — они закрываются, когда кости срастаются.','في جمجمة الرضيع مناطق ليّنة تنغلق عندما تلتحم العظام.'],
  q:['Which bone protects the brain?','Qaysi suyak miyani himoya qiladi?','Какая кость защищает мозг?','أي عظم يحمي الدماغ؟']},
 {k:'ribs',sys:'bone',lv:0,x:120,y:150,svg:`${[0,1,2,3,4,5].map(i=>`<path d="M-4 ${-28+i*10}C-24 ${-32+i*10} -34 ${-14+i*10} -26 ${-2+i*10}" stroke="#B8AA88" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-4 ${-28+i*10}C-24 ${-32+i*10} -34 ${-14+i*10} -26 ${-2+i*10}" stroke="#F4EEDC" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M4 ${-28+i*10}C24 ${-32+i*10} 34 ${-14+i*10} 26 ${-2+i*10}" stroke="#B8AA88" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M4 ${-28+i*10}C24 ${-32+i*10} 34 ${-14+i*10} 26 ${-2+i*10}" stroke="#F4EEDC" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}<rect x="-5" y="-32" width="10" height="50" rx="4" ${BB_BONE}/>`,
  n:['Rib cage','Qovurgʻalar','Грудная клетка','القفص الصدري'],j:['Protects the heart and lungs.','Yurak va oʻpkalarni himoya qiladi.','Защищает сердце и лёгкие.','يحمي القلب والرئتين.'],
  w:['Most people have 12 pairs of ribs.','Koʻpchilik odamlarda 12 juft qovurgʻa bor.','У большинства людей 12 пар рёбер.','لدى معظم الناس 12 زوجًا من الأضلاع.'],
  q:['Which bones protect the heart and lungs?','Qaysi suyaklar yurak va oʻpkani himoya qiladi?','Какие кости защищают сердце и лёгкие?','أي عظام تحمي القلب والرئتين؟']},
 {k:'spine',sys:'bone',lv:0,x:120,y:178,svg:`${[...Array(13)].map((_,i)=>`<rect x="-6" y="${-72+i*11}" width="12" height="9" rx="3" ${BB_BONE}/>`).join('')}`,
  n:['Spine','Umurtqa pogʻonasi','Позвоночник','العمود الفقري'],j:['Holds you up and protects the spinal cord.','Tanani tik tutadi va orqa miyani himoya qiladi.','Держит тело прямо и защищает спинной мозг.','يُبقيك منتصبًا ويحمي الحبل الشوكي.'],
  w:['Your spine is made of 33 small bones called vertebrae.','Umurtqa pogʻonangiz umurtqalar deb ataladigan 33 ta kichik suyakdan iborat.','Позвоночник состоит из 33 маленьких костей — позвонков.','يتكوّن عمودك الفقري من 33 عظمة صغيرة تسمّى الفقرات.'],
  q:['Which bones hold you up and protect the spinal cord?','Qaysi suyaklar tanani tik tutadi va orqa miyani himoya qiladi?','Какие кости держат тело и защищают спинной мозг?','أي عظام تُبقيك منتصبًا وتحمي الحبل الشوكي؟']},
 {k:'femur',sys:'bone',lv:0,x:96,y:298,svg:`<g transform="rotate(-2)">${bb_bar(74,8)}</g>`,
  n:['Thigh bone (femur)','Son suyagi','Бедренная кость','عظم الفخذ'],j:['The longest and strongest bone in the body.','Tanadagi eng uzun va eng mustahkam suyak.','Самая длинная и прочная кость тела.','أطول عظم في الجسم وأقواه.'],
  w:['It is about a quarter of your height.','U boʻyingizning taxminan toʻrtdan biriga teng.','Её длина — примерно четверть твоего роста.','طوله نحو ربع طولك.'],
  q:['Which is the longest bone in the body?','Tanadagi eng uzun suyak qaysi?','Какая кость самая длинная в теле?','ما أطول عظم في الجسم؟']},
 {k:'pelvis',sys:'bone',lv:2,x:120,y:258,svg:`<path d="M-34-12C-30 8-14 16 0 14C14 16 30 8 34-12C24-6 12-2 0-6C-12-2-24-6-34-12Z" ${BB_BONE}/>`,
  n:['Hip bones (pelvis)','Chanoq suyagi','Тазовые кости','عظام الحوض'],j:['Hold up the upper body and join it to the legs.','Tananing yuqori qismini koʻtarib, oyoqlarga bogʻlaydi.','Держат верх тела и соединяют его с ногами.','تحمل الجزء العلوي من الجسم وتصله بالساقين.'],
  w:['Big leg muscles hold on to the hip bones to help you walk and run.','Oyoqning katta muskullari chanoq suyagiga birikib, yurish va yugurishga yordam beradi.','К тазовым костям крепятся большие мышцы ног — они помогают ходить и бегать.','تتصل عضلات الساقين الكبيرة بعظام الحوض لتساعدك على المشي والجري.'],
  q:['Which bones join the upper body to the legs?','Qaysi suyaklar tananing yuqori qismini oyoqlarga bogʻlaydi?','Какие кости соединяют верх тела с ногами?','أي عظام تصل الجزء العلوي من الجسم بالساقين؟']},
 {k:'collar',sys:'bone',lv:2,x:120,y:104,svg:`<path d="M-40 0Q-20-6-4 2M4 2Q20-6 40 0" stroke="#B8AA88" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-40 0Q-20-6-4 2M4 2Q20-6 40 0" stroke="#F4EEDC" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  n:['Collarbones','Oʻmrov suyaklari','Ключицы','عظما الترقوة'],j:['Join the arms to the body at the shoulders.','Qoʻllarni yelkada tanaga bogʻlaydi.','Соединяют руки с телом у плеч.','تصلان الذراعين بالجسم عند الكتفين.'],
  w:['They are among the bones broken most often, usually by falling onto a hand.','Ular eng koʻp sinadigan suyaklardan biri, odatda qoʻlga yiqilganda.','Это одни из самых часто ломаемых костей — обычно при падении на руку.','من أكثر العظام كسرًا، عادةً عند السقوط على اليد.'],
  q:['Which bones join the arms to the body at the shoulders?','Qaysi suyaklar qoʻllarni yelkada tanaga bogʻlaydi?','Какие кости соединяют руки с телом у плеч?','أي عظام تصل الذراعين بالجسم عند الكتفين؟']},
 {k:'humerus',sys:'bone',lv:2,x:66,y:148,svg:`<g transform="rotate(8)">${bb_bar(62,7)}</g>`,
  n:['Upper arm bone','Yelka suyagi','Плечевая кость','عظم العضد'],j:['Goes from the shoulder to the elbow.','Yelkadan tirsakkacha boradi.','Идёт от плеча до локтя.','يمتد من الكتف إلى المرفق.'],
  w:['The “funny bone” tingle at your elbow is really a nerve, not a bone.','Tirsakdagi «chumoli yugurgandek» sezgi aslida suyak emas, nervdan.','«Ток» в локте при ударе — это нерв, а не кость.','الوخز الذي تشعر به عند ضرب المرفق سببه عصب وليس عظمًا.'],
  q:['Which bone goes from the shoulder to the elbow?','Qaysi suyak yelkadan tirsakkacha boradi?','Какая кость идёт от плеча до локтя?','أي عظم يمتد من الكتف إلى المرفق؟']},
 {k:'kneecap',sys:'bone',lv:3,x:96,y:342,svg:`<ellipse rx="9" ry="8" ${BB_BONE}/>`,
  n:['Kneecap','Tizza qopqogʻi','Надколенник','الرضفة'],j:['Protects the front of the knee.','Tizzaning old qismini himoya qiladi.','Защищает колено спереди.','تحمي مقدّمة الركبة.'],
  w:['Babies’ kneecaps are mostly soft; they harden into bone as children grow.','Chaqaloqlarning tizza qopqogʻi asosan yumshoq; bola oʻsgani sari suyakka aylanadi.','У малышей надколенник почти мягкий и твердеет по мере роста.','رضفة الرضيع ليّنة غالبًا، وتتصلّب عظمًا مع نمو الطفل.'],
  q:['Which bone protects the front of the knee?','Qaysi suyak tizzaning old qismini himoya qiladi?','Какая кость защищает колено спереди?','أي عظم يحمي مقدّمة الركبة؟']},
 {k:'tibia',sys:'bone',lv:3,x:96,y:385,svg:`${bb_bar(66,7)}`,
  n:['Shin bone','Katta boldir suyagi','Большеберцовая кость','عظم الساق'],j:['Carries your weight from the knee to the ankle.','Ogʻirligingizni tizzadan toʻpiqqacha koʻtaradi.','Держит вес тела от колена до лодыжки.','يحمل وزنك من الركبة إلى الكاحل.'],
  w:['It is the second longest bone in the body.','U tanadagi ikkinchi eng uzun suyak.','Это вторая по длине кость тела.','هو ثاني أطول عظم في الجسم.'],
  q:['Which bone carries your weight from knee to ankle?','Qaysi suyak ogʻirlikni tizzadan toʻpiqqacha koʻtaradi?','Какая кость держит вес от колена до лодыжки?','أي عظم يحمل وزنك من الركبة إلى الكاحل؟']}];
// journey stops: label + highlight point on the body
const BB_STOPS={mouth:{x:120,y:62,n:['Mouth','Ogʻiz','Рот','الفم']},nose:{x:120,y:54,n:['Nose','Burun','Нос','الأنف']},
 pipe:{x:122,y:118,n:['Food pipe','Qiziloʻngach','Пищевод','المريء']},wind:{x:116,y:100,n:['Windpipe','Kekirdak','Трахея','القصبة الهوائية']},
 stomach:{x:138,y:192},smallint:{x:120,y:234},largeint:{x:144,y:226},lungs:{x:102,y:142},heart:{x:128,y:152},
 heartR:{x:116,y:156,n:['Heart (right side)','Yurak (oʻng tomoni)','Сердце (правая половина)','القلب (الجانب الأيمن)']},heartL:{x:140,y:148,n:['Heart (left side)','Yurak (chap tomoni)','Сердце (левая половина)','القلب (الجانب الأيسر)']},
 body:{x:188,y:250,n:['Rest of the body','Butun tana','Всё тело','باقي الجسم']},body0:{x:52,y:250,n:['Body (used blood)','Tana (ishlatilgan qon)','Тело (отработанная кровь)','الجسم (الدم المستعمل)']}};
const BB_JOURNEYS=[
 {k:'food',lv:1,n:['Journey of a bite of food','Bir luqma ovqatning yoʻli','Путь кусочка еды','رحلة لقمة الطعام'],steps:['mouth','pipe','stomach','smallint','largeint'],
  ex:['Teeth chew, the food pipe squeezes food down, the stomach mixes it, the small intestine takes in the goodness, and the large intestine takes back water.','Tishlar chaynaydi, qiziloʻngach ovqatni pastga suradi, oshqozon aralashtiradi, ingichka ichak foydali moddalarni oladi, yoʻgʻon ichak esa suvni qaytarib oladi.','Зубы жуют, пищевод проталкивает еду вниз, желудок перемешивает, тонкая кишка всасывает полезное, а толстая забирает воду.','تمضغ الأسنان، ويدفع المريء الطعام إلى الأسفل، وتخلطه المعدة، وتمتص الأمعاء الدقيقة فوائده، وتستعيد الأمعاء الغليظة الماء.']},
 {k:'air',lv:1,n:['Journey of a breath','Nafasning yoʻli','Путь вдоха','رحلة النَّفَس'],steps:['nose','wind','lungs','heart','body'],
  ex:['Air goes in through the nose, down the windpipe into the lungs. Oxygen passes into the blood, and the heart pumps it to the whole body.','Havo burundan kirib, kekirdak orqali oʻpkaga tushadi. Kislorod qonga oʻtadi, yurak esa uni butun tanaga haydaydi.','Воздух входит через нос, по трахее идёт в лёгкие. Кислород переходит в кровь, и сердце гонит её по всему телу.','يدخل الهواء من الأنف وينزل عبر القصبة الهوائية إلى الرئتين، فينتقل الأكسجين إلى الدم ويضخّه القلب إلى الجسم كله.']},
 {k:'blood',lv:2,n:['Journey of blood','Qonning yoʻli','Путь крови','رحلة الدم'],steps:['body0','heartR','lungs','heartL','body'],
  ex:['Used blood comes back from the body to the right side of the heart, which sends it to the lungs for fresh oxygen. It returns to the left side of the heart, which pumps it out to the body.','Ishlatilgan qon tanadan yurakning oʻng tomoniga qaytadi, u qonni yangi kislorod uchun oʻpkaga yuboradi. Qon yurakning chap tomoniga qaytadi va u uni tanaga haydaydi.','Отработанная кровь возвращается в правую половину сердца, оттуда — в лёгкие за кислородом, затем в левую половину сердца, которая гонит её по телу.','يعود الدم المستعمل من الجسم إلى الجانب الأيمن من القلب، فيرسله إلى الرئتين ليأخذ الأكسجين، ثم يعود إلى الجانب الأيسر الذي يضخّه إلى الجسم.']}];
function bb_body(inner,o={}){// clothed, faceless outline: plain head with a cap, long-sleeved top, trousers
 const op=o.xray?.55:1;
 return `<svg viewBox="0 0 240 440" class="bbsvg" role="img" aria-label="${esc(bb_t('Body outline','Tana chizmasi','Контур тела','مخطّط الجسم'))}">
 <g opacity="${op}"><ellipse cx="120" cy="48" rx="28" ry="32" fill="#E6C3A1" stroke="#B48A66" stroke-width="2"/><path d="M92 40C94 18 146 18 148 40C140 32 100 32 92 40Z" fill="#F7F4EC" stroke="#CFC6B2" stroke-width="2"/>
 <rect x="110" y="76" width="20" height="18" fill="#E6C3A1"/>
 <path d="M82 100L62 108L42 240L60 245L86 140Z" fill="#B9D3E6" stroke="#7FA2BD" stroke-width="2"/><path d="M158 100L178 108L198 240L180 245L154 140Z" fill="#B9D3E6" stroke="#7FA2BD" stroke-width="2"/>
 <circle cx="51" cy="252" r="10" fill="#E6C3A1" stroke="#B48A66" stroke-width="2"/><circle cx="189" cy="252" r="10" fill="#E6C3A1" stroke="#B48A66" stroke-width="2"/>
 <path d="M74 250L166 250L162 426L128 426L121 292L119 292L112 426L78 426Z" fill="#8FA6C8" stroke="#61789A" stroke-width="2"/>
 <path d="M78 96Q120 86 162 96L172 252Q120 264 68 252Z" fill="#CFE3F0" stroke="#7FA2BD" stroke-width="2"/>
 <ellipse cx="95" cy="430" rx="20" ry="8" fill="#5A4A3A"/><ellipse cx="145" cy="430" rx="20" ry="8" fill="#5A4A3A"/></g>${inner}</svg>`}
G('bodybuilder',{title:'Body Builder',subj:'Science',ages:[6,14],desc:'Put the organs and bones in the right place and learn what each one does.',
 t4:{en:'Body Builder',uz:'Tanani yigʻ',ru:'Собери тело',ar:'ابنِ الجسم'},
 d4:{en:'Put the organs and bones in the right place and learn what each one does.',uz:'Aʼzolar va suyaklarni toʻgʻri joyga qoʻying va har biri nima qilishini bilib oling.',ru:'Расставь органы и кости по местам и узнай, что делает каждый.',ar:'ضع الأعضاء والعظام في مكانها الصحيح وتعلّم وظيفة كل منها.'},
 run(ctx){
 css('bbcss',`.bbwrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:14px;align-items:start}@media(max-width:700px){.bbwrap{grid-template-columns:minmax(0,1fr)}}
 .bbstage{background:var(--soft);border-radius:20px;padding:6px;display:grid;place-items:center;touch-action:none}.bbsvg{width:100%;max-width:300px;height:auto;max-height:58vh}
 .bbtray{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:4px}@media(max-width:700px){.bbtray{flex-wrap:nowrap;overflow-x:auto;padding:4px 2px 8px;scroll-snap-type:x proximity}.bbpart{flex:0 0 auto}}.bbpart{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:86px;min-height:86px;padding:6px;border-radius:16px;border:2px solid var(--line);background:var(--card);font-weight:800;font-size:13px;touch-action:none;cursor:grab}
 .bbpart svg{width:54px;height:54px;pointer-events:none}.bbpart.on{outline:3px solid var(--pri)}.bbpart.used{opacity:.25;pointer-events:none}.bbbig .bbpart{min-width:110px;min-height:110px;font-size:16px}
 .bbghost{position:fixed;z-index:50;pointer-events:none;width:64px;height:64px;transform:translate(-50%,-50%);opacity:.9}.bbfact{background:var(--soft);border-radius:16px;padding:10px 12px;margin:8px 0}.bbfact b{display:block}
 .bbslot{fill:none;stroke:var(--pri);stroke-dasharray:5 5;stroke-width:2;opacity:.7}.bbsil{opacity:.18}.bbhit{animation:bbpop .35s ease;transform-box:fill-box;transform-origin:center}@keyframes bbpop{50%{transform:scale(1.15)}}
 .bbsteps{display:flex;flex-wrap:wrap;gap:8px}.bbsteps .btn.done{background:var(--okbg);pointer-events:none}`);
 const pre=isPreReader(ctx.p),lang=curLang(),T=tier(ctx,4),adv=T>=1||ctx.L>=1;
 const MODES=[['org',bb_t('Organs','Aʼzolar','Органы','الأعضاء')],['bone',bb_t('Bones','Suyaklar','Кости','العظام')]].concat(adv?[['path',bb_t('Journeys','Sayohatlar','Путешествия','رحلات')],['quiz',bb_t('What does it do?','U nima qiladi?','Что он делает?','ما وظيفته؟')]]:[]);
 const BB_MD={org:['Put the heart, lungs and other organs in their places.','Yurak, oʻpka va boshqa aʼzolarni oʻz joyiga qoʻying.','Поставь сердце, лёгкие и другие органы на свои места.','ضع القلب والرئتين وباقي الأعضاء في أماكنها.'],bone:['Put the bones in their places on the skeleton.','Suyaklarni skeletdagi joyiga qoʻying.','Поставь кости на свои места в скелете.','ضع العظام في أماكنها في الهيكل العظمي.'],path:['Follow food, air or blood through the body: tap the stops in order.','Ovqat, havo yoki qon yoʻlini kuzating: bekatlarni tartib bilan bosing.','Проследи путь еды, воздуха или крови: нажимай остановки по порядку.','تتبّع رحلة الطعام أو الهواء أو الدم: اضغط المحطات بالترتيب.'],quiz:['Questions: what does each body part do?','Savollar: har bir aʼzo nima ish qiladi?','Вопросы: что делает каждая часть тела?','أسئلة: ما وظيفة كل جزء من الجسم؟']};
 let mode=MODES.some(m=>m[0]===ctx.p.bbMode)?ctx.p.bbMode:'org',cleanup=[];
 const gone=setInterval(()=>{if(!document.body.contains(ctx.el)){cleanup.forEach(f=>f());clearInterval(gone)}},2000);
 function shell(){cleanup.forEach(f=>f());cleanup=[];ctx.el.innerHTML=`<div${bb_dir()} class="${pre?'bbbig':''}">${pickModes(MODES.map(([id,n])=>({id,n,d:BB_MD[id]})),mode,{attr:'bbm'})}<div id="bbm"></div></div>`;
  $$('[data-bbm]',ctx.el).forEach(b=>b.onclick=()=>{mode=b.dataset.bbm;ctx.p.bbMode=mode;save();sfx('tap');start()});return $('#bbm',ctx.el)}
 function start(){const box=shell();({org:b=>place(b,'org'),bone:b=>place(b,'bone'),path:journey,quiz})[mode](box)}
 const partSvg=(p,sz=54)=>`<svg viewBox="-42 -42 84 84" width="${sz}" height="${sz}" aria-hidden="true">${p.svg}</svg>`;
 // ---------- placing ----------
 function place(box,sys){
  const lvMax=sys==='org'?(T===0&&!(ctx.L>=2)?0:T<=1?1:2):(T===0?0:T===1?2:3);
  const parts=BB_PARTS.filter(p=>p.sys===sys&&p.lv<=lvMax);
  const outlines=T===0?'sil':T===1?'slot':'none',tol=pre?38:T===0?32:T>=3?20:24;
  let sel=null,placed=[],miss=0,facts=[];
  const prompt=sys==='org'?bb_t('Put each organ in its place in the body. Tap a part, then tap the body — or drag it.','Har bir aʼzoni tanadagi joyiga qoʻying. Qismni bosing, keyin tanani bosing — yoki sudrang.','Поставь каждый орган на место. Нажми на орган, потом на тело — или перетащи.','ضع كل عضو في مكانه في الجسم. اضغط على الجزء ثم على الجسم — أو اسحبه.')
   :bb_t('Build the skeleton: put each bone in its place.','Skeletni yigʻing: har bir suyakni joyiga qoʻying.','Собери скелет: поставь каждую кость на место.','ابنِ الهيكل العظمي: ضع كل عظم في مكانه.');
  box.innerHTML=`<p class="prompt">${esc(prompt)} ${sayBtn(prompt,lang,bb_t('Listen','Tinglash','Слушать','استمع'))}</p>
  <div class="bbtray" id="bbtr">${shuffle(parts).map(p=>`<button class="bbpart" data-k="${p.k}" aria-label="${esc(bb_la(p.n))}">${partSvg(p)}<span>${esc(bb_la(p.n))}</span></button>`).join('')}</div>
  <div class="fb" id="bbfb" aria-live="polite"></div><div class="bbwrap"><div class="bbstage" id="bbst"></div><div id="bbfacts"></div></div>`;
  ctx.say(prompt);
  const draw=()=>{const hints=parts.filter(p=>!placed.includes(p.k)).map(p=>outlines==='sil'?`<g class="bbsil" transform="translate(${p.x} ${p.y})">${p.svg}</g>`:outlines==='slot'?`<circle class="bbslot" cx="${p.x}" cy="${p.y}" r="${Math.min(22,tol)}"/>`:'').join('');
   const order=sys==='org'?['largeint','smallint','kidneys','liver','stomach','lungs','heart','brain']:['spine','ribs','pelvis','collar','skull','humerus','femur','kneecap','tibia'];
   const shown=order.filter(k=>placed.includes(k)).map(k=>{const p=BB_PARTS.find(x=>x.k===k);return `<g transform="translate(${p.x} ${p.y})"><g class="${k===placed[placed.length-1]?'bbhit':''}">${p.svg}</g></g>`}).join('');
   $('#bbst',box).innerHTML=bb_body(hints+shown,{xray:placed.length>0||sys==='bone'})};
  const fact=p=>{facts.unshift(p);$('#bbfacts',box).innerHTML=facts.slice(0,3).map(f=>{const t=`${bb_la(f.n)}: ${bb_la(f.j)}`;return `<div class="bbfact"><b>${esc(bb_la(f.n))}</b>${esc(bb_la(f.j))}${T>=1||!pre?`<div class="small muted">${esc(bb_la(f.w))}</div>`:''} ${sayBtn(t+(T>=1?' '+bb_la(f.w):''),lang,bb_t('Listen','Tinglash','Слушать','استمع'))}</div>`}).join('')};
  const toBody=(cx,cy)=>{const svg=$('.bbsvg',box);if(!svg)return null;const pt=svg.createSVGPoint();pt.x=cx;pt.y=cy;const m=svg.getScreenCTM();if(!m)return null;const r=pt.matrixTransform(m.inverse());return{x:r.x,y:r.y}};
  const tryDrop=(k,cx,cy)=>{const p=parts.find(x=>x.k===k),b=toBody(cx,cy);if(!p||!b)return;
   const fb=$('#bbfb',box);if(b.x<0||b.y<0||b.x>240||b.y>440)return;
   if(Math.hypot(b.x-p.x,b.y-p.y)<=tol){placed.push(k);sel=null;sfx('good');say(bb_la(p.n),lang);fb.className='fb ok';fb.textContent='✓ '+bb_la(p.n);
    const btn=$(`.bbpart[data-k="${k}"]`,box);btn&&btn.classList.add('used');draw();fact(p);
    if(placed.length===parts.length)setTimeout(()=>ctx.win(sys==='org'?bb_t('All the organs are in place!','Barcha aʼzolar joyida!','Все органы на месте!','كل الأعضاء في أماكنها!'):bb_t('The skeleton is complete!','Skelet tayyor!','Скелет собран!','اكتمل الهيكل العظمي!'),miss===0,start,'body'),500)}
   else{miss++;sfx('bad');fb.className='fb bad';const near=parts.find(x=>!placed.includes(x.k)&&Math.hypot(b.x-x.x,b.y-x.y)<=tol);
    fb.textContent=near&&outlines!=='none'?bb_t(`That spot is for the ${bb_la(near.n).toLowerCase()}. Try again!`,`Bu joy ${bb_la(near.n).toLowerCase()} uchun. Yana urinib koʻring!`,`Это место для: ${bb_la(near.n).toLowerCase()}. Попробуй ещё!`,`هذا المكان لـ${bb_la(near.n)}. حاول مرة أخرى!`):bb_t('Not quite — think about where it sits in your own body.','Unchalik emas — u oʻz tanangizda qayerda joylashganini oʻylang.','Не совсем — подумай, где он в твоём теле.','ليس تمامًا — فكّر أين يقع في جسمك.');ctx.say(fb.textContent)}};
  // tap-to-select + drag
  $$('.bbpart',box).forEach(b=>{const k=b.dataset.k;let drag=null;
   b.addEventListener('pointerdown',e=>{if(b.classList.contains('used'))return;e.preventDefault();sel=k;$$('.bbpart',box).forEach(x=>x.classList.toggle('on',x===b));
    drag={x:e.clientX,y:e.clientY,moved:false,g:null};try{b.setPointerCapture(e.pointerId)}catch(_){}});
   b.addEventListener('pointermove',e=>{if(!drag)return;if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>8){drag.moved=true;const g=document.createElement('div');g.className='bbghost';g.innerHTML=partSvg(parts.find(p=>p.k===k),64);document.body.appendChild(g);drag.g=g}
    if(drag.g){drag.g.style.left=e.clientX+'px';drag.g.style.top=e.clientY+'px'}});
   const end=e=>{if(!drag)return;const d=drag;drag=null;if(d.g)d.g.remove();if(d.moved){tryDrop(k,e.clientX,e.clientY)}else{sfx('tap');say(bb_la(parts.find(p=>p.k===k).n),lang)}};
   b.addEventListener('pointerup',end);b.addEventListener('pointercancel',()=>{if(drag&&drag.g)drag.g.remove();drag=null});});
  $('#bbst',box).addEventListener('click',e=>{if(sel&&!placed.includes(sel))tryDrop(sel,e.clientX,e.clientY)});
  cleanup.push(()=>$$('.bbghost').forEach(g=>g.remove()));
  draw()}
 // ---------- journeys: tap the stops in order ----------
 function journey(box){const js=BB_JOURNEYS.filter(j=>j.lv<=Math.max(1,T));const J=js[rnd(0,js.length-1)];let at=0,miss=0;
  const stopN=k=>BB_STOPS[k].n?bb_la(BB_STOPS[k].n):bb_la(BB_PARTS.find(p=>p.k===k).n);
  const prompt=bb_t(`${bb_la(J.n)}: tap the stops in the right order.`,`${bb_la(J.n)}: bekatlarni toʻgʻri tartibda bosing.`,`${bb_la(J.n)}: нажимай остановки по порядку.`,`${bb_la(J.n)}: اضغط المحطات بالترتيب الصحيح.`);
  const orgs=['largeint','smallint','kidneys','liver','stomach','lungs','heart','brain'].map(k=>BB_PARTS.find(p=>p.k===k));
  box.innerHTML=`<p class="prompt">${esc(prompt)} ${sayBtn(prompt,lang,bb_t('Listen','Tinglash','Слушать','استمع'))}</p><div class="bbsteps">${shuffle(J.steps.map((k,i)=>({k,i}))).map(s=>`<button class="btn" data-i="${s.i}">${esc(stopN(s.k))}</button>`).join('')}</div><div class="fb" id="bbfb" aria-live="polite"></div><div class="bbstage" id="bbst"></div>`;
  const draw=()=>{const pts=J.steps.slice(0,at).map(k=>BB_STOPS[k]);const line=pts.length>1?`<polyline points="${pts.map(p=>p.x+','+p.y).join(' ')}" fill="none" stroke="${J.k==='blood'?'#C8344A':J.k==='air'?'#3E7CC9':'#D08A2E'}" stroke-width="4" stroke-dasharray="7 5" stroke-linecap="round"/>`:'';
   const dots=pts.map((p,i)=>`<circle cx="${p.x}" cy="${p.y}" r="9" fill="var(--pri)"/><text x="${p.x}" y="${p.y+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${i+1}</text>`).join('');
   const tubes=(J.k==='food'?`<path d="M122 66V178" stroke="#E2A07A" stroke-width="6" stroke-linecap="round" opacity=".8"/>`:J.k==='air'?`<path d="M118 66V118" stroke="#C9C1B5" stroke-width="7" stroke-linecap="round"/>`:'');
   $('#bbst',box).innerHTML=bb_body(tubes+orgs.map(p=>`<g transform="translate(${p.x} ${p.y})">${p.svg}</g>`).join('')+line+dots,{xray:true})};
  $$('.bbsteps [data-i]',box).forEach(b=>b.onclick=()=>{const fb=$('#bbfb',box);say(b.textContent,lang);
   if(+b.dataset.i===at){at++;b.classList.add('done');sfx('good');fb.className='fb ok';fb.textContent=`${at}. ${b.textContent}`;draw();
    if(at===J.steps.length)setTimeout(()=>ctx.win(bb_la(J.ex),miss===0,start,'body'),500)}
   else{miss++;sfx('bad');fb.className='fb bad';fb.textContent=bb_t('Not yet — what comes next?','Hali emas — keyin nima keladi?','Ещё нет — что идёт дальше?','ليس بعد — ما الذي يأتي بعد ذلك؟');ctx.say(fb.textContent)}});
  ctx.say(prompt);draw()}
 // ---------- quiz ----------
 function quizItems(){const pool=BB_PARTS.filter(p=>p.lv<=Math.max(1,T+1));
  return shuffle(pool).slice(0,8).map(p=>{const same=shuffle(pool.filter(x=>x.sys===p.sys&&x!==p)).slice(0,3);const o=shuffle([p,...same]);
   return{q:bb_la(p.q),o:o.map(x=>bb_la(x.n)),r:o.indexOf(p),ex:`${bb_la(p.n)}: ${bb_la(p.j)}`,lang,skill:'body',id:'bb-'+p.k+'-'+lang}})}
 function quiz(box){quizRun({...ctx,el:box},{items:quizItems(),again:quizItems,title:'',skill:'body',onDone:()=>start()})}
 start()}});
