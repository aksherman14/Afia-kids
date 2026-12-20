// Phrase Builder (wave 2, wl-a) — order word tiles into polite / everyday phrases in UZ · RU · AR · EN (greetings, adab, asking, shopping, family).
// Tiles are separated by "|". A tile that starts with "*" holds Allah's name (Bismillah, Alhamdulillah, In sha Allah, JazakAllahu khayran):
// it is placed for the child in gold, can't be moved or removed, and is never a decoy. Tap-only tiles (no dragging).
// Steps (tier of 5): 0 two–three tiles · 1 up to four · 2 three–five · 3 four or more · 4 four or more plus one extra tile that does not belong.
// Phrases of 5+ tiles get a Check button; shorter ones are checked as soon as the line is full. Native-speaker check welcome for UZ/RU/AR.
// Row: [picture (object emoji or ART sticker), theme, en, uz, ru, ar]
const PHRASEBUILDER_P=[
 ['👋','greet','As-salamu alaykum!|My|name|is|Laylo.','Assalomu alaykum!|Mening|ismim|Laylo.','Ассаляму алейкум!|Меня|зовут|Лайло.','السلام عليكم!|اسمي|ليلى.'],
 ['🤝','greet','Wa alaykum as-salam!|Nice|to|meet|you.','Va alaykum assalom!|Tanishganimdan|xursandman.','Ва алейкум ассалям!|Рад|познакомиться.','وعليكم السلام!|تشرفت|بمعرفتك.'],
 ['🌄','greet','Good|morning,|Mum!','Xayrli|tong,|onajon!','Доброе|утро,|мама!','صباح|الخير|يا|أمي!'],
 ['👋','greet','Goodbye,|see|you|tomorrow!','Xayr,|ertaga|koʻrishguncha!','До свидания,|до|завтра!','مع السلامة،|أراك|غدا!'],
 ['💬','greet','How|are|you?','Ahvolingiz|qalay?','Как|у|тебя|дела?','كيف|حالك؟'],
 ['💬','greet','*Alhamdulillah,|I|am|fine.','*Alhamdulillah,|yaxshiman.','*Альхамдулиллях,|у|меня|всё|хорошо.','*الحمد لله،|أنا|بخير.'],
 ['🏠','greet','Welcome|to|our|home!','Uyimizga|xush|kelibsiz!','Добро|пожаловать|к|нам|домой!','أهلا|بك|في|بيتنا!'],
 ['🎂','greet','I|am|eight|years|old.','Men|sakkiz|yoshdaman.','Мне|восемь|лет.','عمري|ثماني|سنوات.'],
 ['🏢','greet','I|live|in|Tashkent.','Men|Toshkentda|yashayman.','Я|живу|в|Ташкенте.','أنا|أسكن|في|طشقند.'],
 ['📖','greet','I|speak|a|little|Arabic.','Men|ozgina|arabcha|gapiraman.','Я|немного|говорю|по-арабски.','أتكلم|العربية|قليلا.'],
 ['🙏','adab','Thank|you|very|much!','Katta|rahmat!','Большое|спасибо!','شكرا|جزيلا!'],
 ['🤲','adab','*JazakAllahu khayran|for|your|help.','Yordamingiz|uchun|*Jazakallohu xayran.','*Джазакаллаху хайран|за|помощь.','*جزاك الله خيرا|على|مساعدتك.'],
 ['🍞','adab','I|say|*Bismillah|before|I|eat.','Ovqatdan|oldin|*Bismillah|deyman.','Перед|едой|я|говорю|*«Бисмиллях».','أقول|*بسم الله|قبل|الأكل.'],
 ['🕰️','adab','*In sha Allah,|see|you|tomorrow.','*Insha Alloh,|ertaga|koʻrishamiz.','*Иншаллах,|увидимся|завтра.','*إن شاء الله،|نلتقي|غدا.'],
 ['💛','adab','Sorry,|I|am|late.','Kechirasiz,|men|kechikdim.','Извините,|я|опоздал.','آسف،|لقد|تأخرت.'],
 ['🍞','adab','Please|pass|me|the|bread.','Iltimos,|nonni|uzatib|yuboring.','Передай,|пожалуйста,|хлеб.','من فضلك|أعطني|الخبز.'],
 ['🚪','adab','May|I|come|in?','Kirsam|maylimi?','Можно|войти?','هل|يمكنني|الدخول؟'],
 ['✋','adab','Excuse|me,|may|I|ask|a|question?','Kechirasiz,|bir|savol|bersam|maylimi?','Извините,|можно|задать|вопрос?','عفوا،|هل|يمكنني|أن|أسأل|سؤالا؟'],
 ['👵','adab','Grandma,|let|me|help|you.','Buvijon,|sizga|yordam|beray.','Бабушка,|давай|я|тебе|помогу.','يا|جدتي،|دعيني|أساعدك.'],
 ['🎁','adab','Thank|you|for|the|gift.','Sovgʻa|uchun|rahmat.','Спасибо|за|подарок.','شكرا|على|الهدية.'],
 ['🍵','adab','Please,|have|some|tea.','Marhamat,|choy|iching.','Пожалуйста,|выпейте|чаю.','تفضل،|اشرب|الشاي.'],
 ['💛','adab','Sorry,|it|was|my|mistake.','Kechirasiz,|bu|mening|xatoyim.','Простите,|это|моя|ошибка.','آسف،|هذا|خطئي.'],
 ['💧','ask','Can|I|have|some|water,|please?','Iltimos,|menga|suv|bering.','Дайте,|пожалуйста,|воды.','أريد|ماء|من فضلك.'],
 ['🚪','ask','Where|is|the|bathroom?','Hojatxona|qayerda?','Где|туалет?','أين|الحمام؟'],
 ['🕰️','ask','What|time|is|it?','Soat|necha|boʻldi?','Который|час?','كم|الساعة؟'],
 ['📦','ask','What|is|this|called?','Bu|nima|deb|ataladi?','Как|это|называется?','ما|اسم|هذا؟'],
 ['✋','ask','Can|you|say|it|again,|please?','Iltimos,|yana|bir|marta|ayting.','Повторите,|пожалуйста,|ещё|раз.','أعد|من فضلك|مرة|أخرى.'],
 ['🚐','ask','Where|is|the|bus|stop?','Avtobus|bekati|qayerda?','Где|автобусная|остановка?','أين|موقف|الحافلات؟'],
 ['💬','ask','What|is|your|name?','Ismingiz|nima?','Как|тебя|зовут?','ما|اسمك؟'],
 ['✈️','ask','Where|are|you|from?','Siz|qayerliksiz?','Откуда|ты?','من|أين|أنت؟'],
 ['✋','ask','Can|you|help|me,|please?','Iltimos,|menga|yordam|bera|olasizmi?','Помогите|мне,|пожалуйста.','هل|تستطيع|مساعدتي|من فضلك؟'],
 ['📚','ask','Do|you|speak|English?','Siz|inglizcha|gapirasizmi?','Вы|говорите|по-английски?','هل|تتكلم|الإنجليزية؟'],
 ['🍎','shop','How|much|are|the|apples?','Olma|necha|pul?','Сколько|стоят|яблоки?','بكم|التفاح؟'],
 ['🍞','shop','Two|loaves|of|bread,|please.','Menga|ikkita|non|bering.','Дайте|мне,|пожалуйста,|две|лепёшки.','أريد|رغيفين|من|الخبز.'],
 ['🍉','shop','This|melon|is|very|sweet.','Bu|qovun|juda|shirin.','Эта|дыня|очень|сладкая.','هذا|الشمام|حلو|جدا.'],
 ['👛','shop','Here|is|the|money.','Mana,|pulingiz.','Вот|деньги.','تفضل|النقود.'],
 ['🍞','shop','Do|you|have|fresh|bread?','Yangi|non|bormi?','У|вас|есть|свежий|хлеб?','هل|عندكم|خبز|طازج؟'],
 ['👛','shop','It|is|too|expensive.','Bu|juda|qimmat.','Это|слишком|дорого.','هذا|غال|جدا.'],
 ['👨','family','This|is|my|father.','Bu|mening|otam.','Это|мой|папа.','هذا|أبي.'],
 ['👥','family','I|have|two|sisters|and|one|brother.','Mening|ikkita|opam|va|bitta|akam|bor.','У|меня|две|сестры|и|один|брат.','عندي|أختان|وأخ|واحد.'],
 ['📚','family','I|go|to|school|every|day.','Men|har|kuni|maktabga|boraman.','Я|хожу|в|школу|каждый|день.','أذهب|إلى|المدرسة|كل|يوم.'],
 ['✏️','family','My|favourite|subject|is|maths.','Mening|sevimli|fanim|matematika.','Больше|всего|я|люблю|математику.','مادتي|المفضلة|هي|الرياضيات.'],
 ['🍴','family','Dinner|is|ready,|come|to|the|table!','Kechki|ovqat|tayyor,|dasturxonga|keling!','Ужин|готов,|идите|к|столу!','العشاء|جاهز،|تعالوا|إلى|المائدة!'],
 ['⭐','family','Good|night,|Dad.','Xayrli|tun,|dadajon.','Спокойной|ночи,|папа.','تصبح|على|خير|يا|أبي.'],
 ['👵','family','My|grandmother|lives|in|Samarkand.','Buvim|Samarqandda|yashaydi.','Моя|бабушка|живёт|в|Самарканде.','جدتي|تسكن|في|سمرقند.'],
 ['⚽','family','Let’s|play|together!','Keling,|birga|oʻynaymiz!','Давай|играть|вместе!','هيا|نلعب|معا!']
];
G('phrasebuilder',{title:'Phrase Builder',subj:'World languages',ages:[8,15],langs:'EN · UZ · RU · AR',
 desc:'Put the word tiles in order to make polite, everyday phrases.',
 t4:{en:'Phrase Builder',uz:'Ibora tuz',ru:'Собери фразу',ar:'ركّب العبارة'},
 d4:{en:'Put the word tiles in order to make polite, everyday phrases.',uz:'Soʻzlarni tartib bilan qoʻyib, odobli kundalik iboralar tuzing.',ru:'Расставь слова по порядку и собери вежливые фразы на каждый день.',ar:'رتّب بطاقات الكلمات لتصنع عبارات مهذبة للحياة اليومية.'},
 run(ctx){
 css('phbcss',`.pbw{max-width:780px;margin:0 auto}.pbl{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:0 0 6px}.pbl button{min-height:44px;min-width:52px;padding:0 12px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:800}.pbl button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .pbtop{display:flex;align-items:center;justify-content:center;gap:12px;margin:4px 0}.pbpic{font-size:60px;line-height:1}.pbpic img.pic{width:84px;height:84px;object-fit:contain}
 .pbmean{font-size:20px;font-weight:800;text-align:center;margin:4px 0}.pbtheme{font-size:13px;font-weight:800;color:var(--mut);text-transform:uppercase;letter-spacing:.04em;text-align:center}
 .pbline{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;min-height:72px;padding:10px;border:2px dashed var(--line);border-radius:18px;margin:10px 0;background:var(--soft)}
 .pbslot{min-width:58px;height:52px;border-radius:12px;border:2px dashed var(--line);background:var(--card)}
 .pbt{min-height:52px;padding:0 14px;border-radius:12px;border:0;font-size:21px;font-weight:800;background:linear-gradient(#FFF8EA,#EBDDC4);color:#313B33;box-shadow:0 4px 0 #C2AA7E,0 6px 10px rgb(0 0 0/.1);touch-action:manipulation;cursor:pointer}
 .pbt.ar{font-size:27px}.pbt.used{visibility:hidden}.pbt.ok{outline:3px solid var(--ok);outline-offset:1px}.pbt.no{outline:3px solid var(--bad);outline-offset:1px}
 .pbt.lk{background:linear-gradient(#FFF3C9,#F0D98A);box-shadow:0 4px 0 #C9A646;cursor:default}
 .pbbank{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:10px 0}.pbrow{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;align-items:center;margin:6px 0}`);
 const p=ctx.p,T=L4,home=curLang();
 const LG=['uz','ru','ar','en'],LN={en:'EN',uz:'UZ',ru:'RU',ar:'AR'},VI={en:2,uz:3,ru:4,ar:5};
 let lg=ctx.tgt&&LG.includes(ctx.tgt)?ctx.tgt:LG.includes(p.pbLang)?p.pbLang:(home==='en'?'uz':'en');
 const TH={greet:{en:'Greetings',uz:'Salomlashish',ru:'Приветствия',ar:'التحية'},adab:{en:'Good manners',uz:'Odob',ru:'Вежливость',ar:'الآداب'},ask:{en:'Asking',uz:'Soʻrash',ru:'Вопросы',ar:'السؤال'},shop:{en:'At the market',uz:'Bozorda',ru:'На рынке',ar:'في السوق'},family:{en:'Family & school',uz:'Oila va maktab',ru:'Семья и школа',ar:'العائلة والمدرسة'}};
 const TX={how:{en:'Tap the words in the right order. Tap a word in the line to send it back.',uz:'Soʻzlarni toʻgʻri tartibda bosing. Qaytarish uchun chiziqdagi soʻzni bosing.',ru:'Нажимай на слова в правильном порядке. Нажми на слово в строке, чтобы вернуть его.',ar:'اضغط على الكلمات بالترتيب الصحيح. اضغط على كلمة في السطر لإرجاعها.'},
  gold:{en:'The gold word is already in place.',uz:'Oltin rangli soʻz oʻz joyida turibdi.',ru:'Золотое слово уже на месте.',ar:'الكلمة الذهبية في مكانها.'},
  listen:{en:'Listen, then build the phrase.',uz:'Tinglang, keyin iborani tuzing.',ru:'Послушай и собери фразу.',ar:'استمع ثم ركّب العبارة.'},
  decoy:{en:'One word does not belong.',uz:'Bitta soʻz ortiqcha.',ru:'Одно слово лишнее.',ar:'كلمة واحدة زائدة.'},
  check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقق'},clear:{en:'Clear',uz:'Tozalash',ru:'Стереть',ar:'مسح'},hint:{en:'Hint',uz:'Yordam',ru:'Подсказка',ar:'تلميح'},hear:{en:'Hear it',uz:'Tinglash',ru:'Послушать',ar:'استمع'},
  notq:{en:'Not quite. Green words are in the right place.',uz:'Unchalik emas. Yashil soʻzlar toʻgʻri joyda.',ru:'Почти! Зелёные слова стоят верно.',ar:'ليس تمامًا. الكلمات الخضراء في مكانها الصحيح.'},
  extra:{en:'The extra word is still in your phrase.',uz:'Ortiqcha soʻz hali iborada turibdi.',ru:'Лишнее слово всё ещё во фразе.',ar:'الكلمة الزائدة ما زالت في عبارتك.'},
  ans:{en:'Here is the phrase:',uz:'Mana bu ibora:',ru:'Вот эта фраза:',ar:'هذه هي العبارة:'},
  win:{en:'Well said!',uz:'Barakalla, yaxshi aytdingiz!',ru:'Хорошо сказано!',ar:'أحسنت القول!'},again:{en:'Let’s build it again together.',uz:'Keling, birga qayta tuzamiz.',ru:'Давай соберём её ещё раз.',ar:'لنركّبها معًا مرة أخرى.'}};
 const tilesOf=(r,l)=>r[VI[l]].split('|').map(s=>s.startsWith('*')?{w:s.slice(1),lk:true}:{w:s,lk:false});
 const plainOf=(r,l)=>tilesOf(r,l).map(t=>t.w).join(' ');
 const free=(r,l)=>tilesOf(r,l).filter(t=>!t.lk).length;
 const draw=(key,idx)=>{p.pbDeck=p.pbDeck||{};let d=(p.pbDeck[key]||[]).filter(i=>idx.includes(i));if(!d.length)d=shuffle(idx);const i=d.shift();p.pbDeck[key]=d;save();return i};
 let R,bank,line,tries,hinted,done,msg,marks;
 function make(){const st=tier(ctx,5);const want=[[2,3],[2,4],[3,5],[4,9],[4,9]][st];
  let idx=PHRASEBUILDER_P.map((r,i)=>i).filter(i=>{const n=free(PHRASEBUILDER_P[i],lg);return n>=want[0]&&n<=want[1]});if(idx.length<4)idx=PHRASEBUILDER_P.map((r,i)=>i);
  const r=PHRASEBUILDER_P[draw(lg+st,idx)];const tl=tilesOf(r,lg);let decoy=null;
  if(st>=4){const mine=new Set(tl.map(t=>t.w.toLowerCase()));const others=PHRASEBUILDER_P.filter(x=>x!==r).flatMap(x=>tilesOf(x,lg)).filter(t=>!t.lk&&!mine.has(t.w.toLowerCase())&&!/salam|salom|салам|سلام/i.test(t.w));if(others.length)decoy=pick(others).w}
  return{r,tl,decoy,n:tl.length,st}}
 function round(){if(!ctx.el.isConnected)return;R=make();tries=0;hinted=false;done=false;msg='';marks=null;
  line=R.tl.map(t=>t.lk?{w:t.w,lk:true}:null);
  const words=[...R.tl.filter(t=>!t.lk).map(t=>t.w),...(R.decoy?[R.decoy]:[])];let order,g=0;
  do{order=shuffle(words)}while(g++<20&&words.length>1&&order.every((w,i)=>w===words[i]));
  bank=order.map((w,i)=>({w,i,used:false}));render();
  setTimeout(()=>{if(ctx.el.isConnected&&R.st<=1)try{say(plainOf(R.r,lg),lg)}catch(e){}},350)}
 const meaning=()=>{if(lg===home)return'';return `<p class="pbmean"${langAttr(home)}>${esc(plainOf(R.r,home))}</p>`};
 function render(){if(!ctx.el.isConnected)return;const ar=lg==='ar',big=R.n>=5;
  const full=line.every(Boolean);
  ctx.el.innerHTML=`<div class="pbw">
  <div class="pbl" role="tablist">${LG.map(l=>`<button data-l="${l}" class="${l===lg?'on':''}" role="tab" aria-selected="${l===lg}">${LN[l]}</button>`).join('')}</div>
  <p class="hint" style="text-align:center;margin:2px 0"${langAttr()}>${esc(T(TX.how))}${R.tl.some(t=>t.lk)?' '+esc(T(TX.gold)):''}${R.decoy?' <b>'+esc(T(TX.decoy))+'</b>':''}</p>
  <p class="pbtheme"${langAttr()}>${esc(T(TH[R.r[1]]))}</p>
  <div class="pbtop"><span class="pbpic">${pic(R.r[0])}</span>${R.st<=2||lg===home?sayBtn(plainOf(R.r,lg),lg,T(TX.hear)):''}</div>${meaning()}${lg===home?`<p class="hint" style="text-align:center"${langAttr()}>${esc(T(TX.listen))}</p>`:''}
  <div class="pbline" id="pbline" dir="${ar?'rtl':'ltr'}"${ar?' lang="ar"':` lang="${lg}"`}>${line.map((t,k)=>t?`<button class="pbt ${ar?'ar':''} ${t.lk?'lk':''} ${marks&&!t.lk?marks[k]?'ok':(tries>=2?'no':''):''}" data-s="${k}" ${t.lk?'aria-disabled="true"':''}>${esc(t.w)}</button>`:`<span class="pbslot" aria-hidden="true"></span>`).join('')}</div>
  <div class="pbbank" dir="${ar?'rtl':'ltr'}"${ar?' lang="ar"':` lang="${lg}"`}>${bank.map(t=>`<button class="pbt ${ar?'ar':''} ${t.used?'used':''}" data-t="${t.i}">${esc(t.w)}</button>`).join('')}</div>
  <div class="pbrow">${done?'':`<button class="btn sm" id="pbcl">${esc(T(TX.clear))}</button><button class="btn sm" id="pbhn">${esc(T(TX.hint))}</button>${big?`<button class="btn sm pri" id="pbck" ${full?'':'disabled'}>${esc(T(TX.check))}</button>`:''}`}</div>
  <div class="fb ${msg?'bad':''}" id="fb"${langAttr()}>${esc(msg)}</div></div>`;
  $$('[data-l]',ctx.el).forEach(b=>b.onclick=()=>{if(b.dataset.l===lg)return;lg=b.dataset.l;p.pbLang=lg;save();sfx('tap');round()});
  $$('.pbbank .pbt',ctx.el).forEach(b=>b.onclick=()=>place(+b.dataset.t));
  $$('.pbline .pbt',ctx.el).forEach(b=>b.onclick=()=>{const k=+b.dataset.s;const t=line[k];if(done||!t||t.lk)return;bank[t.bi].used=false;line[k]=null;marks=null;msg='';sfx('tap');render()});
  const on=(id,f)=>{const b=$('#'+id,ctx.el);if(b)b.onclick=f};
  on('pbcl',()=>{line=line.map(t=>{if(t&&!t.lk){bank[t.bi].used=false;return null}return t});marks=null;msg='';render()});
  on('pbhn',hint);on('pbck',check)}
 function place(bi){if(done||bank[bi].used)return;const k=line.findIndex(x=>!x);if(k<0)return;bank[bi].used=true;line[k]={w:bank[bi].w,bi};marks=null;msg='';sfx('tap');
  try{say(bank[bi].w.replace(/[.,!?؟،«»]/g,''),lg)}catch(e){}render();if(R.n<5&&line.every(Boolean))setTimeout(check,250)}
 function hint(){if(done)return;hinted=true;// clear from the first wrong tile, then place the next right one
  let k=line.findIndex((t,j)=>!t||t.w!==R.tl[j].w);if(k<0)return;
  for(let j=k;j<line.length;j++){const t=line[j];if(t&&!t.lk){bank[t.bi].used=false;line[j]=null}}
  const need=R.tl[k];const b=bank.find(x=>!x.used&&x.w===need.w);if(b&&!line[k]){b.used=true;line[k]={w:b.w,bi:b.i}}sfx('tap');msg='';render();if(R.n<5&&line.every(Boolean))setTimeout(check,250)}
 function check(){if(done||!line.every(Boolean)||!ctx.el.isConnected)return;const got=line.map(t=>t.w),want=R.tl.map(t=>t.w);
  const ok=got.every((w,i)=>w===want[i]);const text=want.join(' ');
  if(ok){done=true;marks=got.map(()=>true);render();sfx('good');try{logQ(p,{act:ctx.id,q:text,given:got.join(' '),correct:text,ok:true,first:tries===0&&!hinted,tries})}catch(e){}
   try{say(text,lg)}catch(e){}setTimeout(()=>ctx.win(T(TX.win),tries===0&&!hinted,round,'phrases'),1000);return}
  tries++;sfx('bad');marks=got.map((w,i)=>w===want[i]);msg=R.decoy&&got.includes(R.decoy)?T(TX.extra):T(TX.notq);
  if(tries===1)try{logQ(p,{act:ctx.id,q:text,given:got.join(' '),correct:text,ok:false,first:false,tries})}catch(e){}
  if(tries>=3){done=true;bank.forEach(b=>b.used=false);line=R.tl.map(t=>{if(t.lk)return{w:t.w,lk:true};const b=bank.find(x=>!x.used&&x.w===t.w);b.used=true;return{w:t.w,bi:b.i}});marks=line.map(()=>true);msg=T(TX.ans)+' '+text;render();try{say(text,lg)}catch(e){}
   setTimeout(()=>{if(!ctx.el.isConnected)return;if(ctx.gentle){const b=document.createElement('div');b.className='pbrow';b.innerHTML=`<button class="btn pri" id="pbnx">${esc(T({en:'Next',uz:'Keyingi',ru:'Дальше',ar:'التالي'}))}</button>`;$('.pbw',ctx.el).appendChild(b);$('#pbnx',ctx.el).onclick=round}else ctx.lose(T(TX.again),round)},1800);return}
  render()}
 round();
}});
