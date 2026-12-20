// Word Sorter (wave 2, lang-a) — drop words into labelled baskets in the child's language, then Check once.
// Modes unlock with the level (tier of 5): noun/verb · noun/verb/adjective · one/many (AR: one/two/many) · RU он/она/оно, AR مذكر/مؤنث, UZ kim?/nima?, EN past/present · tenses.
// Nouns come from the shared word bank (vocabPick); verbs, adjectives, plurals, genders and tenses are authored here. UZ/RU/AR: native-speaker check welcome.
const WORDSORTER_V={
 en:['run','jump','eat','pour','read','write','swim','sleep','grow','build','bake','wash','open','carry','climb','draw','listen','speak','buy','think','learn','share','throw','hide','find','give','bring','sit','choose','sweep'],
 uz:['yugurmoq','sakramoq','yemoq','ichmoq','oʻqimoq','yozmoq','suzmoq','uxlamoq','oʻynamoq','qurmoq','pishirmoq','yuvmoq','ochmoq','yopmoq','koʻtarmoq','chizmoq','tinglamoq','gapirmoq','yurmoq','uchmoq','oʻylamoq','oʻrganmoq','ekmoq','tozalamoq','otmoq','ushlamoq','kulmoq','bermoq','olmoq','oʻtirmoq'],
 ru:['бегать','прыгать','есть','пить','читать','писать','плавать','спать','играть','помогать','строить','готовить','мыть','открывать','закрывать','нести','рисовать','слушать','говорить','ходить','летать','думать','учить','сажать','убирать','бросать','ловить','улыбаться','давать','брать'],
 ar:['يجري','يقفز','يأكل','يشرب','يقرأ','يكتب','يسبح','ينام','يلعب','يساعد','يبني','يطبخ','يغسل','يفتح','يغلق','يحمل','يرسم','يستمع','يتكلم','يمشي','يطير','يفكر','يتعلم','يزرع','ينظف','يرمي','يمسك','يبتسم','يعطي','يأخذ']};
const WORDSORTER_A={
 en:['big','small','tiny','happy','tall','hot','cold','soft','heavy','quiet','brave','round','sunny','noisy','gentle','busy','hungry','sleepy','thirsty','beautiful','careful','helpful','polite','honest','young','old','new','long','sweet','red','blue','green','yellow'],
 uz:['katta','kichik','baland','past','issiq','sovuq','yumshoq','qattiq','shirin','toza','mehribon','yangi','eski','uzun','qisqa','tinch','yorugʻ','ogʻir','yengil','quvnoq','jasur','chiroyli','aqlli','xushmuomala','halol','qizil','yashil','sariq','koʻk','oq'],
 ru:['большой','маленький','высокий','низкий','горячий','холодный','быстрый','медленный','мягкий','твёрдый','сладкий','чистый','добрый','новый','старый','длинный','короткий','тихий','светлый','тяжёлый','лёгкий','весёлый','смелый','красивый','умный','вежливый','честный','молодой','круглый','вкусный'],
 ar:['كبير','صغير','طويل','قصير','حار','بارد','سريع','بطيء','ناعم','صلب','حلو','نظيف','لطيف','جديد','قديم','هادئ','ثقيل','خفيف','سعيد','شجاع','جميل','ذكي','مؤدب','صادق','مستدير','لذيذ','نشيط','كريم','أحمر','أخضر']};
// English bank words that are also verbs/adjectives are left out of the noun basket
const WORDSORTER_ENX=new Set(['orange','milk','salt','rose','purse','picture','box','flag','dress','train','hand','bear','fork','fish','duck','plane','kite','brick','juice','cake','deer','sheep','chick','honey','dates','envelope','umbrella','crown','gift','ball','head','foot','sorry','please','yes','no','school','building','lamp','key','clock','spoon','plate','soap','broom','shoes','scarf','bus','ship','rocket','pen','ruler','scissors','computer','notebook','stone','fire','leaf','snow','rain','wind','moon','sea','river','mountain','door','cloud','light','watch','play','fly','park']);
// one / many pairs
const WORDSORTER_PL={
 en:[['cat','cats'],['box','boxes'],['child','children'],['mouse','mice'],['foot','feet'],['tooth','teeth'],['book','books'],['baby','babies'],['leaf','leaves'],['man','men'],['woman','women'],['tree','trees'],['bus','buses'],['glass','glasses'],['dish','dishes'],['knife','knives'],['apple','apples'],['toy','toys'],['star','stars'],['goose','geese'],['fox','foxes'],['city','cities'],['person','people'],['story','stories']],
 uz:[['kitob','kitoblar'],['olma','olmalar'],['bola','bolalar'],['uy','uylar'],['qush','qushlar'],['daraxt','daraxtlar'],['gul','gullar'],['yulduz','yulduzlar'],['mushuk','mushuklar'],['qalam','qalamlar'],['daftar','daftarlar'],['tuya','tuyalar'],['baliq','baliqlar'],['oʻquvchi','oʻquvchilar'],['tosh','toshlar'],['bulut','bulutlar'],['shahar','shaharlar'],['doʻst','doʻstlar'],['eshik','eshiklar'],['barg','barglar']],
 ru:[['кот','коты'],['книга','книги'],['дом','дома'],['стул','стулья'],['дерево','деревья'],['окно','окна'],['ребёнок','дети'],['человек','люди'],['лист','листья'],['звезда','звёзды'],['город','города'],['яблоко','яблоки'],['друг','друзья'],['птица','птицы'],['брат','братья'],['сестра','сёстры'],['мяч','мячи'],['стол','столы'],['цветок','цветы'],['река','реки']],
 ar:[['كتاب','كتب'],['قلم','أقلام'],['ولد','أولاد'],['بيت','بيوت'],['شجرة','أشجار'],['نجمة','نجوم'],['طائر','طيور'],['باب','أبواب'],['تفاحة','تفاحات'],['معلم','معلمون'],['مدرسة','مدارس'],['جبل','جبال'],['بحر','بحار'],['نهر','أنهار'],['كلب','كلاب'],['قطة','قطط'],['سيارة','سيارات'],['زهرة','زهور'],['كرة','كرات'],['صديق','أصدقاء']]};
// language-specific step 3
const WORDSORTER_G={
 ru:{b:[{en:'he (он)',uz:'u (он)',ru:'он',ar:'مذكر (он)'},{en:'she (она)',uz:'u (она)',ru:'она',ar:'مؤنث (она)'},{en:'it (оно)',uz:'u (оно)',ru:'оно',ar:'محايد (оно)'}],
  w:[['стол','дом','кот','мяч','сок','хлеб','город','лес','папа','дедушка','стул','чай','друг','снег'],['книга','мама','кошка','школа','ручка','река','вода','звезда','ночь','дверь','бабушка','луна','рыба','тетрадь'],['окно','яблоко','солнце','море','дерево','молоко','небо','озеро','облако','поле','место','кресло','письмо','утро']],
  tip:{en:'Tip: папа and дедушка end in -а but are “он”; ночь and дверь are “она”.',uz:'Maslahat: папа va дедушка -а bilan tugaydi, lekin “он”; ночь va дверь — “она”.',ru:'Подсказка: папа и дедушка кончаются на -а, но это «он»; ночь и дверь — «она».',ar:'تلميح: папа وдедушка تنتهيان بـ -а لكنهما «он»؛ ночь وдверь «она».'}},
 ar:{b:[{en:'masculine (مذكر)',uz:'muzakkar (مذكر)',ru:'мужской (مذكر)',ar:'مذكر'},{en:'feminine (مؤنث)',uz:'muannas (مؤنث)',ru:'женский (مؤنث)',ar:'مؤنث'}],
  w:[['كتاب','قلم','بيت','باب','كرسي','جبل','بحر','قمر','ولد','أب','أسد','كلب','نهر','طائر'],['شجرة','مدرسة','سيارة','قطة','زهرة','تفاحة','نافذة','بنت','أم','شمس','أرض','يد','غرفة','نجمة']],
  tip:{en:'Tip: most feminine words end in ة, but شمس, أرض and يد are feminine too.',uz:'Maslahat: muannas soʻzlarning koʻpi ة bilan tugaydi, lekin شمس، أرض va يد ham muannas.',ru:'Подсказка: большинство слов женского рода кончаются на ة, но شمس، أرض и يد тоже женского рода.',ar:'تلميح: أغلب الكلمات المؤنثة تنتهي بالتاء المربوطة، لكن شمس وأرض ويد مؤنثة أيضًا.'}},
 uz:{b:[{en:'kim? (who)',uz:'kim?',ru:'kim? (кто)',ar:'kim? (مَن)'},{en:'nima? (what)',uz:'nima?',ru:'nima? (что)',ar:'nima? (ماذا)'}],
  w:[['ona','ota','buvi','bobo','oʻqituvchi','shifokor','doʻst','bola','dehqon','oshpaz','haydovchi','oʻquvchi','aka','opa'],['kitob','olma','mushuk','it','qush','uy','daraxt','gul','quyosh','stol','qalam','tuya','baliq','suv']],
  tip:{en:'Tip: in Uzbek, people answer “kim?”; animals and things answer “nima?”.',uz:'Maslahat: odamlar “kim?” soʻrogʻiga, hayvonlar va narsalar “nima?” soʻrogʻiga javob beradi.',ru:'Подсказка: в узбекском люди отвечают на «kim?», а животные и предметы — на «nima?».',ar:'تلميح: في الأوزبكية يجيب الناس عن «kim?» والحيوانات والأشياء عن «nima?».'}}};
// tenses: en [base, past, 3rd person present] · ru [past (он), present (он), future] · uz [past, present] · ar [past, present]
const WORDSORTER_T={
 en:[['run','ran','runs'],['jump','jumped','jumps'],['eat','ate','eats'],['drink','drank','drinks'],['write','wrote','writes'],['swim','swam','swims'],['sleep','slept','sleeps'],['play','played','plays'],['help','helped','helps'],['build','built','builds'],['cook','cooked','cooks'],['wash','washed','washes'],['open','opened','opens'],['carry','carried','carries'],['climb','climbed','climbs'],['draw','drew','draws'],['walk','walked','walks'],['fly','flew','flies'],['learn','learned','learns'],['plant','planted','plants'],['throw','threw','throws'],['catch','caught','catches'],['give','gave','gives'],['take','took','takes'],['see','saw','sees'],['go','went','goes']],
 ru:[['читал','читает','будет читать'],['писал','пишет','будет писать'],['играл','играет','будет играть'],['рисовал','рисует','будет рисовать'],['бегал','бегает','будет бегать'],['плавал','плавает','будет плавать'],['спал','спит','будет спать'],['помогал','помогает','будет помогать'],['строил','строит','будет строить'],['готовил','готовит','будет готовить'],['мыл','моет','будет мыть'],['гулял','гуляет','будет гулять'],['летал','летает','будет летать'],['учил','учит','будет учить'],['слушал','слушает','будет слушать'],['говорил','говорит','будет говорить'],['думал','думает','будет думать'],['ел','ест','будет есть'],['пил','пьёт','будет пить'],['убирал','убирает','будет убирать']],
 uz:[['oʻqidi','oʻqiyapti'],['yozdi','yozyapti'],['oʻynadi','oʻynayapti'],['chizdi','chizyapti'],['yugurdi','yuguryapti'],['suzdi','suzyapti'],['uxladi','uxlayapti'],['yordam berdi','yordam beryapti'],['qurdi','quryapti'],['pishirdi','pishiryapti'],['yuvdi','yuvyapti'],['yurdi','yuryapti'],['uchdi','uchyapti'],['oʻrgandi','oʻrganyapti'],['tingladi','tinglayapti'],['gapirdi','gapiryapti'],['oʻyladi','oʻylayapti'],['yedi','yeyapti'],['ichdi','ichyapti'],['tozaladi','tozalayapti']],
 ar:[['كتب','يكتب'],['قرأ','يقرأ'],['لعب','يلعب'],['رسم','يرسم'],['أكل','يأكل'],['شرب','يشرب'],['نام','ينام'],['سبح','يسبح'],['ساعد','يساعد'],['بنى','يبني'],['طبخ','يطبخ'],['غسل','يغسل'],['مشى','يمشي'],['طار','يطير'],['تعلم','يتعلم'],['فتح','يفتح'],['زرع','يزرع'],['ركض','يركض'],['جلس','يجلس'],['ذهب','يذهب']]};

G('wordsorter',{title:'Word Sorter',subj:'Language',ages:[7,13],langs:'EN · UZ · RU · AR',
 desc:'Sort words into the right baskets: nouns, verbs, adjectives and more.',
 t4:{en:'Word Sorter',uz:'Soʻz saralash',ru:'Сортировка слов',ar:'فرز الكلمات'},
 d4:{en:'Sort words into the right baskets: nouns, verbs, adjectives and more.',uz:'Soʻzlarni savatlarga ajrat: ot, feʼl, sifat va boshqalar.',ru:'Разложи слова по корзинам: существительные, глаголы, прилагательные и другое.',ar:'ضع الكلمات في السلال الصحيحة: أسماء وأفعال وصفات وغيرها.'},
 run(ctx){
 css('wscss',`.wsw{max-width:820px;margin:0 auto}.wsm{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;scrollbar-width:none}.wsm button{flex:none;min-height:44px;padding:0 12px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:800;font-size:14px}.wsm button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .wspool{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;min-height:64px;padding:10px;margin:8px 0;border-radius:18px;background:var(--soft)}
 .wsc{min-height:52px;padding:0 16px;border-radius:14px;border:0;font-size:20px;font-weight:800;background:linear-gradient(#FFF8EA,#EBDDC4);color:#313B33;box-shadow:0 4px 0 #C2AA7E;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}
 .wsc.ar{font-size:26px}.wsc.sel{outline:3px solid var(--brass);outline-offset:2px}.wsc.ok{outline:3px solid var(--ok);background:var(--okbg)}.wsc.no{outline:3px solid var(--bad)}.wsc.fly{position:fixed;z-index:50;pointer-events:none;box-shadow:0 14px 30px rgb(0 0 0/.25)}
 .wsb{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:10px 0}
 .wsk{min-height:150px;border:2px solid var(--line);border-radius:20px;padding:8px;background:var(--card);display:flex;flex-direction:column;gap:8px;align-items:center;transition:border-color .15s,background .15s}
 .wsk.hot{border-color:var(--brass);background:var(--soft)}.wsk h3{margin:0;width:100%;min-height:44px;border:0;border-radius:14px;background:var(--pri);color:var(--onpri);font-size:17px;font-weight:900;display:flex;align-items:center;justify-content:center;padding:4px 8px;text-align:center}
 .wsk .wsin{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.wsk .wsc{min-height:44px;font-size:17px;padding:0 10px}.wsk .wsc.ar{font-size:22px}
 .wsrow{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;align-items:center;margin:6px 0}.wstip{text-align:center;font-size:14px;color:var(--mut);margin:4px 0}
 .wspre .wsc{min-height:72px;font-size:24px}`);
 const p=ctx.p,age=+p.age||(ctx.grade+6),pre=isPreReader(p),T=o=>L4(o);
 const lg=['en','uz','ru','ar'].includes(ctx.lang)?ctx.lang:'en',ar=lg==='ar';
 const LBL={noun:{en:'Noun',uz:'Ot',ru:'Существительное',ar:'اسم'},verb:{en:'Verb',uz:'Feʼl',ru:'Глагол',ar:'فعل'},adj:{en:'Adjective',uz:'Sifat',ru:'Прилагательное',ar:'صفة'},
  one:{en:'One',uz:'Birlik',ru:'Один',ar:'مفرد'},two:{en:'Two',uz:'Ikkilik',ru:'Два',ar:'مثنى'},many:{en:'Many',uz:'Koʻplik',ru:'Много',ar:'جمع'},
  past:{en:'Past',uz:'Oʻtgan zamon',ru:'Прошедшее',ar:'الماضي'},pres:{en:'Present',uz:'Hozirgi zamon',ru:'Настоящее',ar:'المضارع'},fut:{en:'Future',uz:'Kelasi zamon',ru:'Будущее',ar:'المستقبل'}};
 const MODES=[{id:'nv',n:{en:'Noun or verb',uz:'Ot yoki feʼl',ru:'Существительное или глагол',ar:'اسم أم فعل'}},
  {id:'nva',n:{en:'Noun, verb, adjective',uz:'Ot, feʼl, sifat',ru:'Сущ., глагол, прил.',ar:'اسم، فعل، صفة'}},
  {id:'pl',n:{en:'One or many',uz:'Birlik yoki koʻplik',ru:'Один или много',ar:'مفرد، مثنى، جمع'}},
  {id:'sp',n:lg==='ru'?{en:'он / она / оно',uz:'он / она / оно',ru:'Он, она, оно',ar:'он / она / оно'}:lg==='ar'?{en:'Masculine or feminine',uz:'Muzakkar yoki muannas',ru:'Мужской или женский',ar:'مذكر أم مؤنث'}:lg==='uz'?{en:'kim? or nima?',uz:'Kim? yoki nima?',ru:'kim? или nima?',ar:'kim? أم nima?'}:{en:'Past or present',uz:'Oʻtgan yoki hozirgi',ru:'Прошлое или настоящее',ar:'ماضٍ أم حاضر'}},
  {id:'tn',n:{en:'Tenses',uz:'Zamonlar',ru:'Времена',ar:'الأزمنة'}}];
 const WSD={nv:{en:'Noun = a thing (book). Verb = an action (run).',uz:'Ot — narsa (kitob). Feʼl — harakat (yugurmoq).',ru:'Существительное — предмет (книга). Глагол — действие (бежать).',ar:'الاسم شيء (كتاب). الفعل عمل (يجري).'},
  nva:{en:'Noun = thing (cat), verb = action (jump), adjective = describes (big).',uz:'Ot — narsa (mushuk), feʼl — harakat (sakramoq), sifat — belgi (katta).',ru:'Сущ. — предмет (кот), глагол — действие (прыгать), прил. — признак (большой).',ar:'اسم: شيء (قطة)، فعل: عمل (يقفز)، صفة: تصف (كبير).'},
  pl:{en:'Is it one thing or many? cat / cats',uz:'Bitta narsami yoki koʻpmi? kitob / kitoblar',ru:'Один предмет или много? кот / коты',ar:'شيء واحد أم أكثر؟ كتاب / كتابان / كتب'},
  sp:lg==='ru'?{en:'Sort Russian nouns: он (стол), она (книга), оно (окно).',uz:'Ruscha otlarni ajrat: он (стол), она (книга), оно (окно).',ru:'Разложи слова: он (стол), она (книга), оно (окно).',ar:'صنّف الأسماء الروسية: он (стол)، она (книга)، оно (окно).'}
   :lg==='ar'?{en:'Is the word masculine or feminine? قلم / شجرة',uz:'Soʻz muzakkarmi yoki muannasmi? قلم / شجرة',ru:'Слово мужского или женского рода? قلم / شجرة',ar:'هل الكلمة مذكر أم مؤنث؟ قلم / شجرة'}
   :lg==='uz'?{en:'Sort the words: kim? (a person) or nima? (a thing).',uz:'Soʻzlarni ajrat: kim? (odam) yoki nima? (narsa).',ru:'Разложи слова: kim? (человек) или nima? (предмет).',ar:'صنّف الكلمات: kim؟ (شخص) أم nima؟ (شيء).'}
   :{en:'Did it happen before, or is it now? I jumped / I jump',uz:'Oldin boʻlganmi yoki hozirmi? I jumped / I jump',ru:'Это было раньше или сейчас? I jumped / I jump',ar:'هل حدث من قبل أم الآن؟ I jumped / I jump'},
  tn:{en:'Past, present or future: I ran / I run / I will run',uz:'Oʻtgan, hozirgi yoki kelasi zamon: yozdi / yozadi / yozajak',ru:'Прошлое, настоящее, будущее: читал / читаю / буду читать',ar:'ماضٍ، مضارع، مستقبل: كتب / يكتب / سيكتب'}};
 MODES.forEach(m=>m.d=WSD[m.id]);
 const unlocked=()=>{const t=tier(ctx,5);let n=t+1;if(age>=10)n=Math.max(n,2);return MODES.slice(0,Math.min(5,n))};
 let mode=(unlocked().find(m=>m.id===p.wsMode)||unlocked().slice(-1)[0]).id;
 const draw=(key,arr,n)=>{p.wsDeck=p.wsDeck||{};let d=(p.wsDeck[key]||[]).filter(i=>i<arr.length);const out=[];let g=0;while(out.length<n&&g++<500){if(!d.length)d=shuffle([...arr.keys()]);const i=d.shift();if(!out.includes(arr[i]))out.push(arr[i])}p.wsDeck[key]=d;save();return out};
 const nouns=()=>{let v=[];try{v=vocabPick({one:true,lang:lg,age:Math.max(age,7)})}catch(e){v=VOCAB}
  return [...new Set(v.filter(x=>!['deen','numbers','colours','polite'].includes(x.th)&&!x.sacred&&x[lg]&&!/\s/.test(x[lg])&&!WORDSORTER_V.en.includes(String(x.en).toLowerCase())&&!['more','yes','no'].includes(String(x.en).toLowerCase())&&!(lg==='en'&&WORDSORTER_ENX.has(String(x.en).toLowerCase()))).map(x=>lg==='ar'?x.ar:x[lg]))]};
 const N=()=>{const t=tier(ctx,5);return pre?6:t<1?6:t<3?8:t<4?9:10};
 // build one round: {baskets:[{k,label}], words:[{w,k}], tip}
 function build(){const n=N();let B=[],W=[],tip=null;
  const take=(key,arr,k,m)=>draw(lg+key,arr,m).forEach(w=>W.push({w,k}));
  if(mode==='nv'||mode==='nva'){const ks=mode==='nv'?['noun','verb']:['noun','verb','adj'];B=ks.map(k=>({k,label:T(LBL[k])}));const per=Math.ceil(n/ks.length);
   take('n',nouns(),'noun',per);take('v',WORDSORTER_V[lg],'verb',per);if(ks.includes('adj'))take('a',WORDSORTER_A[lg],'adj',per)}
  else if(mode==='pl'){const ks=ar?['one','two','many']:['one','many'];B=ks.map(k=>({k,label:T(LBL[k])}));const pairs=draw(lg+'pl',WORDSORTER_PL[lg],n);
   pairs.forEach((pr,i)=>{const k=ks[i%ks.length];const w=k==='one'?pr[0]:k==='many'?pr[1]:(pr[0].endsWith('ة')?pr[0].slice(0,-1)+'تان':pr[0]+'ان');W.push({w,k})})}
  else if(mode==='sp'&&WORDSORTER_G[lg]){const g=WORDSORTER_G[lg];B=g.b.map((l,i)=>({k:'g'+i,label:T(l)}));tip=g.tip;const per=Math.ceil(n/g.b.length);g.w.forEach((ws,i)=>take('g'+i,ws,'g'+i,per))}
  else{// tenses (en 'sp' = past/present; 'tn' = past/present/future; uz has two tenses)
   const three=mode==='tn'&&lg!=='uz';const ks=three?['past','pres','fut']:['past','pres'];B=ks.map(k=>({k,label:T(LBL[k])}));
   const rows=draw(lg+'t',WORDSORTER_T[lg],n);const PR={en:['I','we','they','he','she'],ru:['он','она'],uz:['u'],ar:['']}[lg];
   rows.forEach((r,i)=>{const k=ks[i%ks.length];const pr=pick(PR);let w;
    if(lg==='en'){w=k==='past'?pr+' '+r[1]:k==='fut'?pr+' will '+r[0]:pr+' '+(pr==='he'||pr==='she'?r[2]:r[0])}
    else if(lg==='ru'){w=k==='past'?pr+' '+(pr==='она'?r[0]+'а':r[0]):k==='fut'?pr+' '+r[2]:pr+' '+r[1]}
    else if(lg==='uz'){w='u '+(k==='past'?r[0]:r[1])}
    else{w=k==='past'?r[0]:k==='fut'?'س'+r[1]:r[1]}
    W.push({w,k})})}
  W=W.slice(0,Math.max(n,B.length*2));return {B,W:shuffle(W).map((x,i)=>({...x,i,at:null})),tip}}
 let R,sel=-1,checks=0,done=false,msg='',marks={};
 function round(){if(!ctx.el.isConnected)return;R=build();sel=-1;checks=0;done=false;msg='';marks={};render();
  if(pre)setTimeout(()=>{if(ctx.el.isConnected)say(R.B.map(b=>b.label).join(', '),curLang())},300)}
 function render(){if(!ctx.el.isConnected)return;const un=unlocked();const la=ar?' dir="rtl" lang="ar"':` lang="${lg}"`;
  const card=x=>`<button class="wsc ${ar?'ar':''} ${sel===x.i?'sel':''} ${marks[x.i]===true?'ok':marks[x.i]===false?'no':''}" data-c="${x.i}"${la}>${esc(x.w)}</button>`;
  const pool=R.W.filter(x=>x.at==null);
  ctx.el.innerHTML=`<div class="wsw ${pre?'wspre':''}">${wgModes('wordsorter',un,mode)}
  <p class="hint" style="text-align:center;margin:2px 0"${langAttr()}>${esc(T({en:'Tap a word (it is read aloud), then tap its basket, or drag it. Press Check when all words are sorted.',uz:'Soʻzni bosing (u oʻqiladi), keyin savatini bosing yoki suring. Hammasi joylashgach, Tekshirishni bosing.',ru:'Нажми на слово (его прочитают), потом на корзину, или перетащи. Когда всё разложено, нажми «Проверить».',ar:'اضغط على كلمة (ستُقرأ)، ثم اضغط على سلّتها أو اسحبها. عندما ترتّب كل الكلمات اضغط «تحقق».'}))}</p>
  ${R.tip&&checks>0?`<p class="wstip"${langAttr()}>${esc(T(R.tip))}</p>`:''}
  <div class="wspool" id="wspool">${pool.length?pool.map(card).join(''):`<span class="hint"${langAttr()}>${esc(T({en:'All sorted!',uz:'Hammasi joyida!',ru:'Всё разложено!',ar:'رُتّبت كلها!'}))}</span>`}</div>
  <div class="wsb">${R.B.map(b=>`<div class="wsk" data-k="${b.k}"><h3${langAttr()}>${esc(b.label)}</h3><div class="wsin">${R.W.filter(x=>x.at===b.k).map(card).join('')}</div></div>`).join('')}</div>
  <div class="wsrow">${done?'':`<button class="btn pri" id="wsck" ${pool.length?'disabled':''}>${esc(T({en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقق'}))}</button>`}</div>
  <div class="fb ${msg?'bad':''}"${langAttr()}>${esc(msg)}</div></div>`;
  wgBind(ctx.el,'wordsorter',mode,m=>{mode=m;p.wsMode=mode;save();round()});
  $$('.wsc',ctx.el).forEach(b=>b.onpointerdown=e=>grab(e,b,+b.dataset.c));
  $$('.wsk',ctx.el).forEach(k=>k.onclick=e=>{if(e.target.closest('.wsc'))return;if(sel>=0)drop(sel,k.dataset.k)});
  const ck=$('#wsck',ctx.el);if(ck)ck.onclick=check}
 function drop(i,k){if(done)return;const x=R.W[i];if(marks[i]===true)return;x.at=k;delete marks[i];sel=-1;msg='';sfx('pop');render()}
 function tapCard(i){if(done)return;const x=R.W[i];if(marks[i]===true)return;try{say(x.w,lg)}catch(e){}
  if(x.at!=null){x.at=null;delete marks[i];sel=i;sfx('tap');render();return}sel=sel===i?-1:i;sfx('tap');render()}
 function grab(e,b,i){if(done||marks[i]===true){return}e.preventDefault();const x0=e.clientX,y0=e.clientY,r=b.getBoundingClientRect();let fly=null,hot=null;
  const under=ev=>{const el=document.elementsFromPoint(ev.clientX,ev.clientY).find(n=>n.classList&&n.classList.contains('wsk'));return el||null};
  const mv=ev=>{const dx=ev.clientX-x0,dy=ev.clientY-y0;if(!fly&&Math.hypot(dx,dy)<8)return;if(!fly){fly=b.cloneNode(true);fly.classList.add('fly');fly.style.width=r.width+'px';document.body.appendChild(fly);b.style.visibility='hidden'}
   fly.style.left=(r.left+dx)+'px';fly.style.top=(r.top+dy)+'px';const u=under(ev);if(u!==hot){if(hot)hot.classList.remove('hot');hot=u;if(hot)hot.classList.add('hot')}};
  const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
   if(fly){fly.remove();b.style.visibility='';if(hot)hot.classList.remove('hot');const u=under(ev);if(u){try{say(R.W[i].w,lg)}catch(e){}drop(i,u.dataset.k)}else render()}else tapCard(i)};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)}
 function check(){if(done||R.W.some(x=>x.at==null))return;checks++;let bad=0;
  R.W.forEach(x=>{if(x.at===x.k)marks[x.i]=true;else{marks[x.i]=false;bad++}});
  try{logQ(p,{act:ctx.id,q:T(MODES.find(m=>m.id===mode).n),given:`${R.W.length-bad}/${R.W.length}`,correct:`${R.W.length}/${R.W.length}`,ok:!bad,first:checks===1&&!bad,tries:checks})}catch(e){}
  if(!bad){done=true;sfx('good');render();setTimeout(()=>ctx.win(T({en:'All sorted!',uz:'Hammasi toʻgʻri!',ru:'Всё верно!',ar:'كلها صحيحة!'}),checks===1,round,'grammar'),700);return}
  sfx('bad');
  if(checks>=3){done=true;R.W.forEach(x=>{x.at=x.k;marks[x.i]=true});msg=T({en:'Here is where each word goes.',uz:'Mana har bir soʻzning joyi.',ru:'Вот куда идёт каждое слово.',ar:'هذا مكان كل كلمة.'});render();
   setTimeout(()=>{if(!ctx.el.isConnected)return;if(pre||ctx.gentle){const b=document.createElement('div');b.className='wsrow';b.innerHTML=`<button class="btn pri" id="wsnx">${esc(T({en:'Next',uz:'Keyingi',ru:'Дальше',ar:'التالي'}))}</button>`;$('.wsw',ctx.el).appendChild(b);$('#wsnx',ctx.el).onclick=round}else ctx.lose(T({en:'Good effort! Let’s sort a new set.',uz:'Yaxshi harakat! Yangi toʻplamni saralaymiz.',ru:'Хорошая попытка! Разложим новый набор.',ar:'محاولة جيدة! لنرتّب مجموعة جديدة.'}),round)},2200);return}
  // wrong cards go back to the pool (marked red) so the child can try them again
  R.W.forEach(x=>{if(marks[x.i]===false)x.at=null});
  msg=T({en:`${R.W.length-bad} of ${R.W.length} are right. Try the red ones again.`,uz:`${R.W.length} tadan ${R.W.length-bad} tasi toʻgʻri. Qizillarini qayta joylang.`,ru:`Верно ${R.W.length-bad} из ${R.W.length}. Попробуй ещё раз красные.`,ar:`${R.W.length-bad} من ${R.W.length} صحيحة. جرّب الحمراء مرة أخرى.`});render()}
 round();
}});
