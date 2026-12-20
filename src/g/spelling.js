// Spelling — word bank comes from mwBank() (g/memory.js: VOCAB + WORDS + review sticker words). Islamic terms are kept out of graded spelling (several accepted spellings).
// Definition words in 4 languages (UZ/RU/AR need a native-speaker check).
const SP_DEF={uz:[['kutubxona','Kitoblar saqlanadigan va oʻqiladigan joy'],['oʻqituvchi','Maktabda bolalarga dars beradigan kishi'],['kamalak','Yomgʻirdan keyin osmonda koʻrinadigan rangli yoy'],['dengiz','Juda katta shoʻr suv'],['daryo','Oqib turadigan katta suv'],['qishloq','Shahardan kichik, dalalar yonidagi joy'],['chumoli','Juda mehnatkash kichik hasharot'],['kelajak','Hali kelmagan vaqt'],['mehnat','Foydali ish qilish'],['shamol','Harakatlanayotgan havo']],
 ru:[['библиотека','Место, где хранят книги и дают их читать'],['учитель','Человек, который учит детей в школе'],['радуга','Цветная дуга в небе после дождя'],['огород','Место, где растут овощи'],['вокзал','Здание, откуда уходят поезда'],['одежда','То, что мы надеваем на себя'],['посуда','Тарелки, чашки и ложки'],['мороз','Сильный холод зимой'],['ягода','Маленький сочный плод на кусте'],['завтра','День, который будет после сегодня']],
 ar:[['مدرسة','مكان يتعلم فيه الأطفال'],['معلم','شخص يعلّم التلاميذ'],['مفتاح','نفتح به الباب'],['نافذة','فتحة في الجدار يدخل منها الضوء'],['حديقة','مكان فيه أشجار وزهور'],['جبل','أرض عالية جدا'],['بحر','ماء مالح كثير'],['نهر','ماء عذب يجري'],['مطر','ماء ينزل من السحاب'],['مستشفى','مكان يُعالج فيه المرضى']]};
// School word lists by age tier: [6–7, 8–9, 10–12]
const SP_LST={en:[['play','jump','rain','snow','kind','share','happy','green','school','friend','sister','brother','family','light','night'],['because','different','through','thought','enough','believe','beautiful','breakfast','calendar','caught','neighbor','February'],['necessary','separate','rhythm','knowledge','environment','government','temperature','vegetable','Wednesday','conscience','pilgrimage','astronomy','charity']],
 ru:[['заяц','мороз','ягода','завтра','огород','посуда','одежда'],['сорока','ворона','капуста','морковь','берёза','карандаш','тетрадь','учитель','ученик','девочка','мальчик','ребята','вокзал'],['спасибо','пожалуйста','здравствуйте','солнце','праздник','чувство','сердце','лестница']],
 uz:[['maktab','shamol','dengiz','daryo','xursand','bodring'],['oʻqituvchi','gʻisht','choʻl','togʻ','oʻrmon','chumoli','kamalak','qishloq','Vatan'],['qaldirgʻoch','kutubxona','kelajak','mehnat','sanʼat','taʼlim','maʼno']],
 ar:[['مطر','جبل','بحر','نهر'],['مدرسة','معلم','مفتاح','طاولة','كرسي','حديقة'],['نافذة','سيارة','سماء','صحراء','مستشفى']]};
const SP_TRICK={en:[[{en:'Silent letters: written but not said',uz:'Oʻqilmaydigan harflar',ru:'Немые буквы: пишутся, но не слышны',ar:'حروف تُكتب ولا تُنطق'},['knight','write','lamb','island','honest','knife','thumb','listen'],'kwbgh'],
  [{en:'-tion says "shun"',uz:'-tion "shun" deb oʻqiladi',ru:'-tion читается как «шн»',ar:'‎-tion تُنطق «شن»'},['station','nation','action','mention','motion','lotion'],'shc'],
  [{en:'Double letters',uz:'Qoʻsh harflar',ru:'Двойные буквы',ar:'حروف مضاعفة'},['rabbit','necessary','letter','happy','address','carrot'],'bcrspt']],
 ru:[[{en:'Silent consonants',uz:'Talaffuz qilinmaydigan undoshlar',ru:'Непроизносимые согласные',ar:'حروف ساكنة لا تُنطق'},['солнце','праздник','чувство','сердце','лестница','здравствуйте'],'длтв'],
  [{en:'Unstressed o and a',uz:'Urgʻusiz o va a',ru:'Безударные о и а',ar:'حرفا o وa غير المشددين'},['сорока','ворона','капуста','морковь','карандаш','собака'],'оа']],
 uz:[[{en:'The ʼ sign',uz:'Tutuq belgisi (ʼ)',ru:'Знак ʼ',ar:'علامة ʼ'},['sanʼat','taʼlim','maʼno','sheʼr','maʼlumot'],'ʼʻ'],
  [{en:'oʻ and gʻ',uz:'oʻ va gʻ harflari',ru:'Буквы oʻ и gʻ',ar:'الحرفان oʻ وgʻ'},['oʻqituvchi','qaldirgʻoch','togʻ','oʻrmon','gʻisht','oʻrdak'],'og']],
 ar:[[{en:'ة or ه at the end',uz:'Oxirida ة yoki ه',ru:'ة или ه в конце',ar:'التاء المربوطة أم الهاء'},['مدرسة','نافذة','حديقة','طاولة','سيارة'],'هت'],
  [{en:'Hamza and alif maqsura',uz:'Hamza va alif maqsura',ru:'Хамза и алиф максура',ar:'الهمزة والألف المقصورة'},['سماء','صحراء','هواء','مستشفى','مبنى'],'اي']]};
// English words that came into English through Arabic. Editor/scholar check pending: wording kept to the source word only, no history claims.
const SP_ARW=[['algebra','الجبر','al-jabr'],['zero','صفر','sifr'],['cotton','قطن','qutn'],['sugar','سكر','sukkar'],['lemon','ليمون','laymun'],['giraffe','زرافة','zarafa'],['sofa','صفة','suffa'],['magazine','مخازن','makhazin'],['admiral','أمير','amir'],['coffee','قهوة','qahwa'],['safari','سفر','safar'],['candy','قندي','qandi'],['mattress','مطرح','matrah'],['monsoon','موسم','mawsim'],['tariff','تعريف','tarif']];
const SP_LAD={en:[[['cat'],['cot','a small bed for a baby'],['dot','a tiny round spot'],['dog','an animal that barks']],[['cold'],['cord','a thin rope'],['word','letters that mean something'],['ward','a room in a hospital'],['warm','a little bit hot']],
  [['bed'],['bad','not good'],['bag','you carry things in it'],['big','not small'],['bit','a small piece']],[['hen'],['pen','you write with it'],['pin','a thin sharp needle'],['pan','you cook in it'],['man','a grown-up boy']],
  [['sun'],['fun','something you enjoy'],['fan','it blows air'],['fat','not thin'],['hat','you wear it on your head']],[['book'],['look','use your eyes'],['lock','it keeps a door shut'],['rock','a big stone'],['sock','it goes on your foot']],
  [['lamp'],['camp','sleep in tents outdoors'],['came','arrived'],['cake','a sweet baked food'],['lake','water with land all around']],[['fish'],['dish','a plate for food'],['wish','to hope for something'],['wash','to clean with water'],['cash','money in coins and notes']],
  [['rain'],['pain','it hurts'],['pail','a bucket'],['mail','letters sent to you'],['main','the most important']],[['milk'],['mild','gentle, not strong'],['mind','you think with it'],['kind','nice to others'],['king','a ruler of a land']]],
 ru:[[['кот'],['код','тайный набор цифр'],['год','двенадцать месяцев'],['гол','мяч в воротах']],[['сон'],['сом','большая речная рыба'],['дом','здесь живёт семья'],['дым','идёт от костра']],[['мак'],['бак','большая ёмкость для воды'],['бок','сторона тела'],['сок','его пьют из фруктов']],[['река'],['рука','ей держат ложку'],['мука','из неё пекут хлеб'],['муха','насекомое, которое жужжит']],[['лук'],['лак','им покрывают дерево, чтобы оно блестело'],['мак','красный полевой цветок'],['рак','живёт в реке и пятится назад']],[['жар'],['пар','облачко над горячим чайником'],['пир','большой праздничный обед'],['мир','жизнь без ссор и войны']],[['точка'],['дочка','так ласково называют дочь'],['бочка','большая деревянная ёмкость'],['почка','из неё весной появляется лист']]],
 uz:[[['tosh'],['bosh','tananing yuqori qismi'],['qosh','koʻz ustida boʻladi']],[['non'],['nom','har kimning ismi'],['tom','uyning ustki qismi']],[['suv'],['sut','sigir beradi'],['tut','daraxt mevasi']],[['kun'],['tun','kechasi'],['tuz','ovqatga solinadi']],[['kul'],['gul','chiroyli oʻsimlik'],['pul','narsa sotib olish uchun kerak'],['pol','xonaning yeri']],[['bosh'],['tosh','qattiq va ogʻir'],['tush','kunning oʻrtasi'],['qush','qanoti bor, uchadi']]],
 ar:[[['جمل'],['جبل','أرض عالية جدا'],['حبل','نربط به الأشياء']],[['قمر'],['تمر','ثمر النخلة'],['ثمر','ما تعطيه الشجرة']],[['نور'],['سور','جدار حول المدينة'],['سوق','نشتري منه الأشياء']],[['كلب'],['قلب','يضخ الدم في الجسم'],['قلم','نكتب به'],['علم','قطعة قماش ترمز إلى الوطن']],[['باب'],['ناب','سن حادة طويلة'],['نار','تحرق وتدفئ'],['دار','بيت']]]};
const SP_LOOK={en:{b:'dp',d:'b',p:'qb',q:'p',m:'n',n:'mu',u:'nv',v:'uf',i:'lj',l:'i',e:'a',a:'oe',o:'a',c:'ks',k:'c',s:'cz',f:'v',g:'j',j:'g',t:'d'},
 ru:{ш:'щж',щ:'ш',и:'йы',й:'и',е:'ёэ',ё:'е',э:'е',о:'а',а:'о',б:'п',п:'б',д:'т',т:'д',з:'с',с:'з',ж:'ш',г:'к',к:'г',в:'ф',ф:'в',ь:'ъ',ъ:'ь',ы:'и'},
 ar:{ح:'خج',خ:'حج',ج:'حخ',س:'شص',ش:'س',ص:'سض',ض:'صد',ة:'هت',ه:'ة',ت:'ةطث',ط:'تظ',ظ:'طذ',ذ:'زد',د:'ذ',ز:'ذر',ر:'ز',ى:'ي',ي:'ى',ع:'غ',غ:'ع',ق:'كف',ك:'ق',أ:'اإ',إ:'اأ',ا:'أى',ء:'أ',ب:'تن',ن:'ب',ث:'ت'},
 uz:{s:['sh'],sh:['s','ch'],ch:['sh'],o:['oʻ'],'oʻ':['o','u'],u:['oʻ'],g:['gʻ'],'gʻ':['g','q'],q:['k','gʻ'],k:['q'],x:['h'],h:['x'],n:['ng'],ng:['n'],i:['e'],e:['i'],'ʼ':['ʻ']}};

G('spelling',{title:'Spelling',subj:'Language',desc:'Build the word from letter tiles.',langs:'EN · UZ · RU · AR',run(ctx){
 css('scss',`.slots,.tiles{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0}
 .sl,.ti{min-width:48px;height:56px;padding:0 10px;border-radius:12px;font-size:24px;font-weight:800;display:grid;place-items:center}
 .sl{border:2px dashed var(--line);background:transparent}.sl.f,.sl.fx{border:0;background:linear-gradient(#FFF8EA,#EBDDC4);color:#313B33;box-shadow:0 3px 0 #C2AA7E}.sl.fx{background:#F1ECE1;box-shadow:none;color:#5b6355}
 .sl.cur{border-color:#C9A86A;border-style:solid}.sl.ok{outline:3px solid #3F7346;outline-offset:1px}.sl.sel{outline:3px solid #C9A86A;outline-offset:2px}
 .ti{border:0;background:linear-gradient(#FFF8EA,#EBDDC4);color:#313B33;box-shadow:0 4px 0 #C2AA7E,0 6px 10px rgb(0 0 0/.1);transition:transform .08s}.ti:active{transform:translateY(3px)}.ti.used{visibility:hidden}
 .spre .sl,.spre .ti{min-width:72px;height:72px;font-size:32px}
 .spic{text-align:center;line-height:1.1}.spic img.pic{width:110px;height:110px;object-fit:contain}.model{text-align:center;font-size:28px;letter-spacing:.12em;color:var(--mut);opacity:.55}
 .arprev{text-align:center;font-size:40px;min-height:56px;color:#313B33}.srow{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;align-items:center;margin:6px 0}
 .smodes{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;margin:-4px 0 4px;scrollbar-width:none}.smodes button{flex:none;min-height:44px;padding:0 12px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:800;font-size:14px}.smodes button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .sclue{text-align:center;font-size:19px;font-weight:700;margin:6px 0}.sbig{display:grid;place-items:center;margin:8px auto}.sbig .say{min-height:72px;padding:0 26px;font-size:18px}
 .slots.long{flex-wrap:nowrap;gap:4px}.slots.long .sl{min-width:0;flex:1 1 0;max-width:48px;padding:0;font-size:20px}.sclue2{text-align:center}.sclue2 .say{vertical-align:middle;margin-inline-start:6px}
 .slist textarea{width:100%;min-height:120px;font:inherit;padding:10px;border-radius:12px;border:1px solid var(--line)}`);
 const p=ctx.p,lg0=ctx.lang||'en',age=p.age||(ctx.grade+6),pre=isPreReader(p),L=ctx.L,T=o=>L4(o);
 const MODES=[{id:'build',min:4,max:99,n:{en:'Build the Word',uz:'Soʻz yasa',ru:'Собери слово',ar:'ركّب الكلمة'}},
  {id:'missing',min:4,max:9,n:{en:'Missing Letter',uz:'Tushib qolgan harf',ru:'Пропущенная буква',ar:'الحرف الناقص'}},
  {id:'listen',min:6,max:99,n:{en:'Listen & Spell',uz:'Tingla va yoz',ru:'Слушай и пиши',ar:'استمع واكتب'}},
  {id:'list',min:6,max:99,n:{en:'My Spelling List',uz:'Mening roʻyxatim',ru:'Мой список слов',ar:'قائمتي'}},
  {id:'ladder',min:7,max:99,n:{en:'Word Ladder',uz:'Soʻz zinapoyasi',ru:'Лесенка слов',ar:'سلّم الكلمات'}},
  {id:'tricky',min:8,max:99,n:{en:'Tricky Patterns',uz:'Qiyin soʻzlar',ru:'Трудные слова',ar:'كلمات صعبة'}},
  {id:'arw',min:9,max:99,n:{en:'Words from Arabic',uz:'Arabchadan kelgan soʻzlar',ru:'Слова из арабского',ar:'كلمات من العربية'}}];
 const MD={build:{en:'Spell the word for the picture or clue: tap the letters in order.',uz:'Rasm yoki topishmoqdagi soʻzni yoz: harflarni tartib bilan bos.',ru:'Собери слово к картинке или подсказке: нажимай буквы по порядку.',ar:'اكتب كلمة الصورة أو التلميح: اضغط الحروف بالترتيب.'},
  missing:{en:'One letter is missing. Put it in the gap.',uz:'Bitta harf tushib qolgan. Uni boʻsh joyga qoʻy.',ru:'Одной буквы нет. Вставь её в пропуск.',ar:'حرف واحد ناقص. ضعه في الفراغ.'},
  listen:{en:'Listen to the word (no picture), then spell it.',uz:'Soʻzni tingla (rasmsiz), soʻng uni yoz.',ru:'Послушай слово (без картинки) и напиши его.',ar:'استمع إلى الكلمة (بلا صورة) ثم اكتبها.'},
  list:{en:'Practise the words a parent typed from school.',uz:'Ota-ona maktabdan yozib qoʻygan soʻzlarni mashq qil.',ru:'Учи слова, которые родитель ввёл из школьного списка.',ar:'تدرّب على كلمات المدرسة التي كتبها أحد الوالدين.'},
  ladder:{en:'Change one letter at a time: cat → cot → dot.',uz:'Har safar bitta harfni almashtir: tosh → bosh → qosh.',ru:'Меняй по одной букве: кот → код → год.',ar:'غيّر حرفًا واحدًا كل مرة: جمل ← جبل ← حبل.'},
  tricky:{en:'Hard words with a rule, like silent k in knight.',uz:'Qoidali qiyin soʻzlar, masalan: sanʼat, oʻrmon.',ru:'Трудные слова с правилом, например: солнце, сердце.',ar:'كلمات صعبة لها قاعدة، مثل التاء المربوطة في مدرسة.'},
  arw:{en:'English words that came from Arabic, like sugar (سكر).',uz:'Arab tilidan kelgan inglizcha soʻzlar: sugar (سكر).',ru:'Английские слова из арабского: sugar (سكر).',ar:'كلمات إنجليزية أصلها عربي، مثل sugar (سكر).'}};
 const ORD=age<=9?['build','missing','listen','ladder','tricky','list','arw']:['build','listen','ladder','tricky','arw','list'];
 const avail=MODES.filter(m=>age>=m.min&&age<=m.max&&ORD.includes(m.id)).sort((a,b)=>ORD.indexOf(a.id)-ORD.indexOf(b.id)).map(m=>({...m,d:MD[m.id]}));
 let mode=avail.find(m=>m.id===p.spMode)?p.spMode:'build';
 const TX={hear:{en:'Hear the word',uz:'Soʻzni tinglash',ru:'Послушать слово',ar:'استمع إلى الكلمة'},clue:{en:'Read the clue',uz:'Topishmoqni oʻqish',ru:'Прочитать подсказку',ar:'اقرأ التلميح'},
  clear:{en:'Clear',uz:'Tozalash',ru:'Стереть',ar:'مسح'},hint:{en:'Hint',uz:'Yordam',ru:'Подсказка',ar:'تلميح'},check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقق'},skip:{en:'Skip',uz:'Oʻtkazib yuborish',ru:'Пропустить',ar:'تخطَّ'},next:{en:'Next word',uz:'Keyingi soʻz',ru:'Следующее слово',ar:'الكلمة التالية'},
  notq:{en:'Not quite. Tap a letter to take it back.',uz:'Unchalik emas. Harfni qaytarish uchun ustiga bos.',ru:'Почти! Нажми на букву, чтобы убрать её.',ar:'ليس تمامًا. اضغط على الحرف لإرجاعه.'},
  green:{en:'Green letters are in the right place.',uz:'Yashil harflar toʻgʻri joyda.',ru:'Зелёные буквы стоят верно.',ar:'الحروف الخضراء في مكانها الصحيح.'},
  was:{en:'The word was:',uz:'Soʻz:',ru:'Это слово:',ar:'الكلمة هي:'},win:{en:'Spelled it!',uz:'Barakalla!',ru:'Молодец!',ar:'ممتاز!'},step:{en:'Good! Next step',uz:'Yaxshi! Keyingi qadam',ru:'Хорошо! Дальше',ar:'جيد! الخطوة التالية'}};
 const UZT=(()=>{try{return UZ_DIGRAPHS}catch(e){return ['sh','ch','oʻ','gʻ','ng']}})();
 const norm=(w,lg)=>lg==='uz'?mwUz(w).toLowerCase():lg==='en'?String(w):String(w);
 const toks=(w,lg)=>{if(lg!=='uz')return Array.from(w);w=mwUz(w);const out=[];for(let i=0;i<w.length;){const d=UZT.find(x=>w.toLowerCase().startsWith(x,i));if(d){out.push(w.substr(i,d.length));i+=d.length}else{out.push(w[i]);i++}}return out};
 const ALPH={en:Array.from('abcdefghijklmnopqrstuvwxyz'),uz:[...Array.from('abdefhijklmnopqrstuvxyz'),'g','sh','ch','oʻ','gʻ','ng'],ru:Array.from('абвгдеёжзийклмнопрстуфхцчшщыьэюя'),ar:Array.from('ابتثجحخدذرزسشصضطظعغفقكلمنهويةىءأإآئؤ')};
 const canSay=l=>l==='en'||(typeof VOICES!=='undefined'&&VOICES.some(v=>(v.lang||'').toLowerCase().startsWith(l)));
 const looks=(x,lg)=>{const m=SP_LOOK[lg]||{};const k=lg==='en'?x.toLowerCase():x.toLowerCase();const r=m[k];return r?(Array.isArray(r)?r:Array.from(r)):[]};
 // extra tiles: look-alikes first (from level 11), then random letters from the same alphabet
 const extras=(t,lg,n,look,also='')=>{const out=[];const pool=[...new Set([...(look?t.flatMap(x=>looks(x,lg)):[]),...Array.from(also)])];shuffle(pool).forEach(x=>{if(out.length<n)out.push(x)});
  let g=0;while(out.length<n&&g++<50){const x=pick(ALPH[lg]||ALPH.en);if(!out.includes(x))out.push(x)}return out};
 const stage=()=>{const lv=ctx.lvl||1;return lv<=5?0:lv<=10?1:lv<=20?2:3};
 // Picture words: vocabPick({one:true,lang}) rule (single word) + sticker; deen/sacred words stay out of graded spelling.
 const picPool=lg=>{let ok=null;try{if(typeof vocabPick==='function')ok=new Set(vocabPick({one:true,lang:lg}).map(v=>String(v.en).toLowerCase()))}catch(e){}
  const a=mwBank().filter(w=>!mwSacred(w)&&mwPicOK(w,age)&&!/\s/.test(w[lg])&&(!ok||ok.has(w.en.toLowerCase())||MW_EXTRA.some(x=>x[1]===w.en))).filter(w=>toks(w[lg],lg).length<=(L===0?5:L===1?8:12));return a.length>=4?a:mwBank().filter(w=>!mwSacred(w)&&mwArt(w.p)&&!/\s/.test(w[lg]))};
 const miss=()=>p.spMiss=p.spMiss||{};
 const chooseMissed=(lg,cands)=>{const m=miss();const ks=cands.filter(w=>m[lg+'|'+w]>0);return ks.length&&Math.random()<.3?pick(ks):null};
 const drawOne=(key,arr)=>mwDraw(p.id+':sp:'+key,arr.map(w=>({en:w})),1)[0].en;
 const drawFrom=(key,arr,f)=>{const id=drawOne(key,arr.map(f));return arr.find(x=>f(x)===id)};
 // gradual difficulty: words get one letter longer as the level rises (3 → 4 → 5 …)
 const gW=(arr,lg)=>lenGate(arr,ctx,x=>typeof x==='string'?x:Array.isArray(x)?x[0]:(x[lg]||x.en),{lang:lg});
 const lstFor=lg=>{const a=SP_LST[lg]||SP_LST.en;const t=age<=7?0:age<=9?1:2;return a.slice(0,t+1).flat()};
 const modeBar=()=>wgModes('spelling',avail,mode);
 const bindModes=()=>wgBind(ctx.el,'spelling',mode,m=>{mode=m;p.spMode=mode;save();round()});
 const logResult=(word,lg,given,ok,first,tries)=>{try{logQ(p,{act:ctx.id,q:T({en:'Spell',uz:'Yoz',ru:'Напиши',ar:'اكتب'})+': '+word,given,correct:word,ok,first,tries});const m=miss(),k=lg+'|'+word;if(!ok)m[k]=(m[k]||0)+1;else if(m[k]){m[k]--;if(!m[k])delete m[k]}save()}catch(e){}};

 // ---- tile engine: o={word,lg,clue,model,flash,extra,fixed:Set,submit,auto,def,skill}
 function spell(o){const lg=o.lg,rtl=lg==='ar',t=toks(o.word,lg),fixed=o.fixed||new Set();let tries=0,hinted=false,done=false,showModel=!!(o.model||o.flash),msg='',skipped=false;
  const tiles=shuffle([...t.filter((x,i)=>!fixed.has(i)),...(o.extra||[])]).map((x,i)=>({x,i,used:false}));const slots=t.map(()=>null);
  const val=i=>fixed.has(i)?t[i]:slots[i]==null?'':tiles[slots[i]].x;const built=()=>t.map((_,i)=>val(i)).join('');const full=()=>t.every((_,i)=>fixed.has(i)||slots[i]!=null);
  const place=ti=>{const k=t.findIndex((_,i)=>!fixed.has(i)&&slots[i]==null);if(k<0)return;tiles[ti].used=true;slots[k]=ti};
  const release=i=>{if(fixed.has(i)||slots[i]==null)return;tiles[slots[i]].used=false;slots[i]=null};
  const draw=()=>{if(!ctx.el.isConnected)return;const cur=t.findIndex((_,i)=>!fixed.has(i)&&slots[i]==null);
   ctx.el.innerHTML=`<div class="${pre?'spre':''}">${modeBar()}${o.clue||''}${showModel&&(o.model||o.flash)?`<div class="model ${rtl?'ar':''}" ${rtl?'dir="rtl" lang="ar"':''}>${esc(o.model||o.flash)}</div>`:''}
   <div class="srow">${sayBtn(o.word,lg,T(TX.hear))}</div>
   ${rtl?`<div class="arprev ar" dir="rtl" lang="ar">${esc(built())||'&nbsp;'}</div>`:''}
   <div class="slots ${rtl?'ar':''} ${t.length>6?'long':''}" dir="${rtl?'rtl':'ltr'}" ${rtl?'lang="ar"':''}>${t.map((x,i)=>`<button class="sl ${fixed.has(i)?'fx':slots[i]!=null?'f':''} ${i===cur?'cur':''} ${tries>=2&&!fixed.has(i)&&slots[i]!=null&&val(i)===x?'ok':''}" data-s="${i}" aria-label="${i+1}">${esc(val(i))}</button>`).join('')}</div>
   <div class="tiles ${rtl?'ar':''}" ${rtl?'lang="ar"':''}>${tiles.map(tl=>`<button class="ti ${tl.used?'used':''}" data-t="${tl.i}">${esc(tl.x)}</button>`).join('')}</div>
   <div class="srow">${done?`<button class="btn pri" id="snx">${esc(T(TX.next))}</button>`:`<button class="btn sm" id="scl">${esc(T(TX.clear))}</button><button class="btn sm" id="shn">${esc(T(TX.hint))}</button>${o.submit?`<button class="btn sm pri" id="sck" ${full()?'':'disabled'}>${esc(T(TX.check))}</button>`:''}${tries>=3?`<button class="btn sm" id="ssk">${esc(T(TX.skip))}</button>`:''}`}</div>
   <div class="fb ${msg&&!skipped?'bad':''}" id="fb">${esc(msg)}</div></div>${o.tail||''}`;
   bindModes();if(o.bind)o.bind();
   $$('.ti',ctx.el).forEach(b=>b.onclick=()=>{if(done)return;const tl=tiles[b.dataset.t];sfx('tap');if(canSay(lg))say(tl.x,lg);place(tl.i);msg='';draw();if(!o.submit&&full())check()});
   $$('.sl',ctx.el).forEach(b=>b.onclick=()=>{if(done)return;release(+b.dataset.s);draw()});
   const on=(id,f)=>{const b=$('#'+id,ctx.el);if(b)b.onclick=f};
   on('scl',()=>{t.forEach((_,i)=>release(i));msg='';draw()});
   on('shn',()=>{const i=t.findIndex((x,j)=>!fixed.has(j)&&val(j)!==x);if(i<0)return;hinted=true;release(i);let ti=tiles.find(tl=>!tl.used&&tl.x===t[i]);
    if(!ti){const j=t.findIndex((x,k)=>!fixed.has(k)&&slots[k]!=null&&tiles[slots[k]].x===t[i]&&x!==t[i]);if(j>=0){ti=tiles[slots[j]];release(j)}}
    if(ti){ti.used=true;slots[i]=ti.i}sfx('tap');draw();if(!o.submit&&full())check()});
   on('sck',check);on('ssk',()=>{skipped=true;done=true;msg=T(TX.was)+' '+o.word;logResult(o.word,lg,built(),false,false,tries);t.forEach((_,i)=>{if(!fixed.has(i)){release(i);const ti=tiles.find(tl=>!tl.used&&tl.x===t[i]);if(ti){ti.used=true;slots[i]=ti.i}}});say(o.word,lg);draw()});
   on('snx',()=>round())};
  const check=()=>{if(!full())return;const b=built();if(norm(b,lg)===norm(t.join(''),lg)){done=true;sfx('good');logResult(o.word,lg,b,true,tries===0&&!hinted,tries);if(o.onWin)return o.onWin(tries===0&&!hinted);ctx.win(T(TX.win),tries===0&&!hinted,round,o.skill||'spelling');return}
   tries++;sfx('bad');msg=T(TX.notq)+(tries>=2?' '+T(TX.green):'');if(tries===1)logResult(o.word,lg,b,false,false,tries);draw()};
  draw();if(o.flash)setTimeout(()=>{if(!done&&ctx.el.isConnected){showModel=false;draw()}},2000);
  if(pre||o.speak)setTimeout(()=>{if(ctx.el.isConnected)say(o.word,lg)},350)}

 // ---- word ladder engine
 function ladder(){let lg=SP_LAD[lg0]?lg0:'en';const lt=tier(ctx,3);const chains=SP_LAD[lg];const ch=chains[+drawOne('lad'+lg,chains.map((_,i)=>String(i)))];let step=1,cur=toks(ch[0][0],lg),sel=-1,tries=0,hinted=false,msg='';const rtl=lg==='ar';
  const draw=()=>{const tgt=toks(ch[step][0],lg);const pos=cur.findIndex((x,i)=>x!==tgt[i]);const show=lt===0||hinted;if(show&&sel<0)sel=pos;
   const right=tgt[pos];let opts=[];if(sel>=0){const c=sel===pos?right:null;const cand=[...new Set([...looks(cur[sel],lg),...extras([cur[sel]],lg,6,false)])].filter(x=>x!==cur[sel]&&x!==c);opts=shuffle([...(c?[c]:[]),...cand.slice(0,c?3:4)])}
   ctx.el.innerHTML=`${modeBar()}<p class="prompt">${esc(T({en:'Change one letter to make the new word',uz:'Bitta harfni almashtirib, yangi soʻz yasa',ru:'Замени одну букву и получи новое слово',ar:'غيّر حرفًا واحدًا لتصنع كلمة جديدة'}))}</p>
   <p class="hint" style="text-align:center">${ch.slice(0,step).map(x=>esc(x[0])).join(' → ')} → ?</p>
   <div class="sclue ${rtl?'ar':''}" ${rtl?'dir="rtl" lang="ar"':`lang="${lg}"`}>${esc(ch[step][1])}</div>
   <div class="srow">${sayBtn(ch[step][0],lg,T(TX.hear))}${sayBtn(ch[step][1],lg,T(TX.clue))}</div>
   <div class="slots ${rtl?'ar':''}" dir="${rtl?'rtl':'ltr'}">${cur.map((x,i)=>`<button class="sl f ${i===sel?'sel':''}" data-p="${i}">${esc(x)}</button>`).join('')}</div>
   <div class="tiles ${rtl?'ar':''}">${opts.map(x=>`<button class="ti" data-x="${esc(x)}">${esc(x)}</button>`).join('')}</div>
   <div class="srow"><button class="btn sm" id="lhn">${esc(T(TX.hint))}</button></div><div class="fb bad" id="fb">${esc(msg)}</div>`;
   bindModes();
   $$('[data-p]',ctx.el).forEach(b=>b.onclick=()=>{if(show)return;sel=+b.dataset.p;sfx('tap');draw()});
   $('#lhn',ctx.el).onclick=()=>{hinted=true;sel=-1;draw()};
   $$('[data-x]',ctx.el).forEach(b=>b.onclick=()=>{const nw=[...cur];nw[sel]=b.dataset.x;if(canSay(lg))say(b.dataset.x,lg);
    if(nw.join('')===tgt.join('')){sfx('good');logResult(ch[step][0],lg,nw.join(''),true,tries===0,tries);cur=nw;step++;sel=-1;msg='';
     if(step>=ch.length){ctx.win(T(TX.win),tries===0&&!hinted,round,'spelling');return}if(canSay(lg))say(T(TX.step),curLang());draw()}
    else{tries++;sfx('bad');msg=T({en:'Not that one. Try another letter.',uz:'Bu emas. Boshqa harfni sinab koʻr.',ru:'Не то. Попробуй другую букву.',ar:'ليس هذا. جرّب حرفًا آخر.'});if(tries>=2){hinted=true;sel=-1}draw()}})};
  draw()}

 // ---- parent-entered list
 function listMode(){const sl=p.spList||{lang:lg0,words:[]};const words=(sl.words||[]).filter(Boolean);const lg=sl.lang||lg0;
  const editor=`<details class="slist" style="margin-top:12px"><summary class="small" style="cursor:pointer;font-weight:800;min-height:44px;display:flex;align-items:center">${esc(T({en:'Parent: edit the list',uz:'Ota-ona: roʻyxatni tahrirlash',ru:'Для родителей: изменить список',ar:'للوالدين: تعديل القائمة'}))}</summary>
   <form id="slf"><p class="small muted">${esc(T({en:'One word per line (the school’s weekly list).',uz:'Har qatorda bitta soʻz (maktabning haftalik roʻyxati).',ru:'По одному слову в строке (список из школы).',ar:'كلمة واحدة في كل سطر (قائمة المدرسة الأسبوعية).'}))}</p>
   <textarea id="slw" ${lg==='ar'?'dir="rtl" lang="ar"':''}>${esc(words.join('\n'))}</textarea>
   <div class="srow"><select id="sll">${Object.keys(MW_LN).map(k=>`<option value="${k}" ${k===lg?'selected':''}>${MW_LN[k]}</option>`).join('')}</select><input type="password" inputmode="numeric" id="slp" placeholder="${esc(T({en:'Parent PIN',uz:'Ota-ona PIN kodi',ru:'PIN родителя',ar:'رمز الوالدين'}))}" autocomplete="off" style="max-width:150px"><button class="btn sm pri">${esc(T({en:'Save',uz:'Saqlash',ru:'Сохранить',ar:'حفظ'}))}</button></div><div class="fb bad" id="slm"></div></form></details>`;
  const bindEd=()=>{const f=$('#slf',ctx.el);if(!f)return;f.onsubmit=e=>{e.preventDefault();if($('#slp',ctx.el).value!==S.pin){$('#slm',ctx.el).textContent=T({en:'That PIN didn’t match.',uz:'PIN mos kelmadi.',ru:'PIN не подошёл.',ar:'الرمز غير صحيح.'});$('#slp',ctx.el).value='';return}
   const lgN=$('#sll',ctx.el).value;p.spList={lang:lgN,words:$('#slw',ctx.el).value.split(/[\n,;]+/).map(x=>(lgN==='uz'?mwUz(x):x).trim()).filter(x=>x&&x.length<=24&&!/\s/.test(x)).slice(0,40)};save();toast(T({en:'List saved',uz:'Roʻyxat saqlandi',ru:'Список сохранён',ar:'تم حفظ القائمة'}));round()}};
  if(!words.length){ctx.el.innerHTML=`${modeBar()}<div class="empty">${esc(T({en:'No spelling list yet. A parent can add this week’s school words below.',uz:'Hali roʻyxat yoʻq. Ota-ona maktabning bu haftalik soʻzlarini quyida qoʻshishi mumkin.',ru:'Списка пока нет. Родитель может добавить слова из школы ниже.',ar:'لا توجد قائمة بعد. يمكن للوالدين إضافة كلمات المدرسة لهذا الأسبوع أدناه.'}))}</div>${editor}`;bindModes();bindEd();return}
  const w=drawOne('list'+lg,words);const t=toks(w,lg);const st=stage();
  spell({word:w,lg,submit:true,speak:true,flash:st<=1?w:'',extra:extras(t,lg,st===0?1:st===1?2:3,st>=2),clue:``,skill:'spelling list',tail:editor,bind:bindEd})}

 function round(){if(!ctx.el.isConnected)return;const st=stage();let lg=lg0;
  if(mode==='ladder')return ladder();
  if(mode==='list')return listMode();
  if(mode==='arw'){const it=drawFrom('arw',gW(SP_ARW,'en'),x=>x[0]);const t=toks(it[0],'en');
   return spell({word:it[0],lg:'en',submit:st>=2,speak:true,extra:extras(t,'en',2+tier(ctx,3),st>=2),model:st===0?it[0]:'',flash:st===1?it[0]:'',skill:'spelling',
    clue:`<div class="sclue"><span class="ar" dir="rtl" lang="ar" style="font-size:30px">${it[1]}</span> <span class="muted">(${esc(it[2])})</span></div><p class="hint" style="text-align:center">${esc(T({en:'This word came into English through Arabic.',uz:'Bu soʻz ingliz tiliga arab tili orqali kirgan.',ru:'Это слово пришло в английский через арабский.',ar:'دخلت هذه الكلمة الإنجليزية عن طريق العربية.'}))}</p>`})}
  if(mode==='tricky'){const packs=SP_TRICK[lg]||SP_TRICK.en;if(!SP_TRICK[lg])lg='en';const pk=pick(packs);const w=chooseMissed(lg,pk[1])||drawOne('tr'+lg,pk[1]);const t=toks(w,lg);
   return spell({word:w,lg,submit:true,speak:true,extra:extras(t,lg,2+tier(ctx,3),true,pk[2]),flash:st===0?w:'',skill:'spelling patterns',clue:`<p class="prompt">${esc(T(pk[0]))}</p><div class="sbig">${sayBtn(w,lg,T(TX.hear))}</div>`})}
  if(mode==='missing'){const pool=picPool(lg).filter(w=>toks(w[lg],lg).length>=3);const mw0=chooseMissed(lg,pool.map(v=>v[lg]));const W=(mw0&&pool.find(x=>x[lg]===mw0))||drawFrom('mi'+lg,gW(pool,lg),v=>v.en);
   const w=W[lg],t=toks(w,lg);const gaps=Math.min(t.length-1,st<=1?1:st===2?2:3);const gi=shuffle(t.map((_,i)=>i)).slice(0,gaps);const fixed=new Set(t.map((_,i)=>i).filter(i=>!gi.includes(i)));
   return spell({word:w,lg,fixed,submit:true,extra:extras(gi.map(i=>t[i]),lg,2*gaps,true),skill:'spelling',clue:`<div class="spic">${pic(W.p)}</div>`})}
  if(mode==='listen'){let w,src=L>=1&&Math.random()<.6?lstFor(lg):null;if(src)w=chooseMissed(lg,src)||drawOne('ls'+lg,gW(src,lg));else{const pool=picPool(lg);const W=drawFrom('lp'+lg,gW(pool,lg),v=>v.en);w=W[lg]}
   const t=toks(w,lg);return spell({word:w,lg,submit:true,speak:true,extra:extras(t,lg,2+tier(ctx,3),st>=1),skill:'listening and spelling',clue:`<div class="sbig">${sayBtn(w,lg,T(TX.hear))}</div>`})}
  // build (default): level ladder 1–5 copy + 1 extra · 6–10 flash 2 s · 11–20 look-alike tiles · 21–30 listen only. Grade 6+: definitions and school lists in every language.
  const defs=lg==='en'?(typeof DEFS!=='undefined'?DEFS.map(d=>[d[0],String(d[1]).replace('travellers','travelers')]):[]):(SP_DEF[lg]||[]);
  if(L>=2&&defs.length&&Math.random()<.6){const d=((m=>m&&defs.find(x=>x[0]===m))(chooseMissed(lg,defs.map(x=>x[0])))||drawFrom('df'+lg,gW(defs,lg),x=>x[0]));const t=toks(d[0],lg);
   return spell({word:d[0],lg,def:d[1],flash:st===0?d[0]:'',extra:extras(t,lg,L===2?2+tier(ctx,2):3+tier(ctx,2),st>=2),skill:'spelling',clue:`<p class="prompt sclue2${lg==='ar'?' ar':''}" ${lg==='ar'?'dir="rtl" lang="ar"':`lang="${lg}"`}>${esc(d[1])} ${sayBtn(d[1],lg,T(TX.clue))}</p>`})}
  if(L>=2){const src=lstFor(lg);const w=chooseMissed(lg,src)||drawOne('bl'+lg,gW(src,lg));const t=toks(w,lg);return spell({word:w,lg,speak:true,submit:true,flash:st<=1?w:'',extra:extras(t,lg,3,st>=2),skill:'spelling',clue:`<div class="sbig">${sayBtn(w,lg,T(TX.hear))}</div>`})}
  const pool=picPool(lg);const mw=chooseMissed(lg,pool.map(v=>v[lg]));const W=(mw&&pool.find(x=>x[lg]===mw))||drawFrom('b'+lg,gW(pool,lg),v=>v.en);const w=W[lg],t=toks(w,lg);
  const nx=st===0?1:st===1?(L===0?1:2):L===0?2:3;
  spell({word:w,lg,model:st===0?w:'',flash:st===1?w:'',speak:st===3,extra:extras(t,lg,nx,st>=2),skill:'spelling',
   clue:st===3?`<div class="sbig">${sayBtn(w,lg,T(TX.hear))}</div>`:`<div class="spic">${pic(W.p)}</div>${lg!=='en'&&L>=1&&st<3?`<p class="hint" style="text-align:center">English: ${esc(W.en)}</p>`:''}`})}
 round();
}});
