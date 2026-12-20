// ---------- Treasure Map: Compass & Grid (g/treasuremap.js, geo-b) ----------
// Oasis grid map (letters west→east, numbers south→north, north at the top), compass walks, directions and scale.
// Qibla compass (ages 12+): great-circle bearing worked out offline, labelled approximate. Uses ib_DIR8/ib_BRG/ib_KM from g/ibnbattuta.js.
// The masjid is only ever a calm correct answer, never a wrong option.
const TM_LM=[['masjid','🕌',{en:'masjid',uz:'masjid',ru:'мечеть',ar:'المسجد'}],['well','💧',{en:'well',uz:'quduq',ru:'колодец',ar:'البئر'}],['palms','🌴',{en:'palm grove',uz:'xurmozor',ru:'пальмовая роща',ar:'بستان النخيل'}],
 ['house','🏠',{en:'house',uz:'uy',ru:'дом',ar:'البيت'}],['tree','🌳',{en:'big tree',uz:'katta daraxt',ru:'большое дерево',ar:'الشجرة الكبيرة'}],['tent','⛺',{en:'tent',uz:'chodir',ru:'шатёр',ar:'الخيمة'}],
 ['market','🏪',{en:'market',uz:'bozor',ru:'рынок',ar:'السوق'}],['library','📚',{en:'library',uz:'kutubxona',ru:'библиотека',ar:'المكتبة'}],['flag','🚩',{en:'flag',uz:'bayroq',ru:'флаг',ar:'الراية'}],
 ['lantern','🏮',{en:'lantern',uz:'fonar',ru:'фонарь',ar:'الفانوس'}],['wall','🧱',{en:'old wall',uz:'eski devor',ru:'старая стена',ar:'السور القديم'}],['gate','🚪',{en:'gate',uz:'darvoza',ru:'ворота',ar:'البوابة'}]];
const TM_AB={en:['N','NE','E','SE','S','SW','W','NW'],uz:['Shm','Shm-Shq','Shq','J-Shq','J','J-Gʻ','Gʻ','Shm-Gʻ'],ru:['С','СВ','В','ЮВ','Ю','ЮЗ','З','СЗ'],ar:['ش','ش ق','ق','ج ق','ج','ج غ','غ','ش غ']};
const TM_COMP={en:['N','E','S','W'],uz:['Shm','Shq','J','Gʻ'],ru:['С','В','Ю','З'],ar:['ش','ق','ج','غ']};
const TMT={
 map:{en:'Treasure map',uz:'Xazina xaritasi',ru:'Карта сокровищ',ar:'خريطة الكنز'},qibla:{en:'Qibla compass',uz:'Qibla kompasi',ru:'Компас киблы',ar:'بوصلة القبلة'},
 how:{en:'North is at the top. A square is named by its letter, then its number: B3.',uz:'Shimol tepada. Katak avval harfi, keyin raqami bilan ataladi: B3.',ru:'Север — вверху. Клетка называется буквой, потом цифрой: B3.',ar:'الشمال في الأعلى. يُسمّى المربع بحرفه ثم رقمه: B3.'},
 find:{en:'Tap the {0}.',uz:'Bosing: {0}.',ru:'Нажми: {0}.',ar:'اضغط على {0}.'},
 what:{en:'What is in square {0}?',uz:'{0} katakda nima bor?',ru:'Что в клетке {0}?',ar:'ماذا يوجد في المربع {0}؟'},
 goto:{en:'Tap square {0}.',uz:'{0} katakni bosing.',ru:'Нажми клетку {0}.',ar:'اضغط المربع {0}.'},
 where:{en:'Which square is the {0} in?',uz:'{0} qaysi katakda?',ru:'В какой клетке {0}?',ar:'في أيّ مربع {0}؟'},
 walk:{en:'Start at the camel. {0} Tap where you stop.',uz:'Tuyadan boshlang. {0} Toʻxtagan joyingizni bosing.',ru:'Начни от верблюда. {0} Нажми, где остановишься.',ar:'ابدأ من الجمل. {0} اضغط حيث تتوقف.'},
 hunt:{en:'Treasure hunt! Start at the camel. {0} Tap the square to dig.',uz:'Xazina ovi! Tuyadan boshlang. {0} Qazish uchun katakni bosing.',ru:'Поиск клада! Начни от верблюда. {0} Нажми клетку, чтобы копать.',ar:'البحث عن الكنز! ابدأ من الجمل. {0} اضغط المربع لتحفر.'},
 then:{en:'Then',uz:'Keyin',ru:'Потом',ar:'ثم'},
 found:{en:'You found the {0}!',uz:'Topdingiz: {0}!',ru:'Ты нашёл: {0}!',ar:'وجدتَ {0}!'},
 chest:{en:'You dug up the treasure chest!',uz:'Xazina sandigʻini qazib oldingiz!',ru:'Ты выкопал сундук с кладом!',ar:'استخرجتَ صندوق الكنز!'},
 notHere:{en:'Not there.',uz:'U yerda emas.',ru:'Не там.',ar:'ليس هناك.'},
 count:{en:'Count the squares again, one step at a time.',uz:'Kataklarni yana bittalab sanang.',ru:'Посчитай клетки ещё раз, по одному шагу.',ar:'عُدّ المربعات مرة أخرى خطوة خطوة.'},
 look:{en:'Find letter {0} along the bottom, then number {1} up the side.',uz:'Pastdan {0} harfini, keyin yondan {1} raqamini toping.',ru:'Найди букву {0} внизу, потом цифру {1} сбоку.',ar:'ابحث عن الحرف {0} في الأسفل، ثم الرقم {1} على الجانب.'},
 glow:{en:'Follow the glowing squares.',uz:'Yorqin kataklardan yuring.',ru:'Иди по светящимся клеткам.',ar:'اتّبع المربعات المضيئة.'},
 check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'},
 again:{en:'Not quite — try again.',uz:'Unchalik emas — yana urinib koʻring.',ru:'Не совсем — попробуй ещё.',ar:'ليس تمامًا — حاول مرة أخرى.'},
 yes:{en:'Yes!',uz:'Ha!',ru:'Да!',ar:'نعم!'},
 win:{en:'Map master! All {0} tasks done.',uz:'Xarita ustasi! {0} ta topshiriq bajarildi.',ru:'Мастер карт! Все задания ({0}) выполнены.',ar:'خبير الخرائط! أنجزتَ كل المهام ({0}).'},
 task:{en:'Task {0} of {1}',uz:'{0}/{1}-topshiriq',ru:'Задание {0} из {1}',ar:'المهمة {0} من {1}'},
 scaleL:{en:'1 square = {0}',uz:'1 katak = {0}',ru:'1 клетка = {0}',ar:'مربع واحد = {0}'},
 listen:{en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'},next:{en:'Next',uz:'Keyingi',ru:'Дальше',ar:'التالي'},
 qq:{en:'From {0}, which way is the Qibla?',uz:'{0}dan Qibla qaysi tomonda?',ru:'Из города {0} — в какой стороне кибла?',ar:'من {0}، في أيّ اتجاه القبلة؟'},
 qn:{en:'Approximate: a great-circle direction from the city centre. For prayer, follow your local masjid.',uz:'Taxminiy: shahar markazidan katta doira boʻyicha yoʻnalish. Namozda mahallangiz masjidiga amal qiling.',ru:'Приблизительно: направление по дуге большого круга от центра города. Для намаза следуй своей местной мечети.',ar:'تقريبي: اتجاه على الدائرة العظمى من وسط المدينة. في الصلاة اتّبع مسجدك المحلي.'},
 qa:{en:'{0}: about {1}° from north. Makkah is about {2} km away.',uz:'{0}: shimoldan taxminan {1}°. Makkagacha taxminan {2} km.',ru:'{0}: примерно {1}° от севера. До Мекки около {2} км.',ar:'{0}: نحو {1}° من الشمال. تبعد مكة نحو {2} كم.'},
 qwhy:{en:'On a globe the shortest path is a curve, so the Qibla can point differently from a flat map.',uz:'Globusda eng qisqa yoʻl egri boʻladi, shuning uchun Qibla tekis xaritadagidan boshqacha chiqishi mumkin.',ru:'На глобусе кратчайший путь — дуга, поэтому кибла может отличаться от направления на плоской карте.',ar:'على الكرة الأرضية يكون أقصر طريق قوسًا، لذلك قد تختلف القبلة عمّا تُظهره الخريطة المسطحة.'},
 qscore:{en:'{0} of {1} right.',uz:'{1} tadan {0} tasi toʻgʻri.',ru:'Верно {0} из {1}.',ar:'{0} صحيحة من {1}.'},
 qtry:{en:'Try again with new cities!',uz:'Yangi shaharlar bilan yana urinib koʻring!',ru:'Попробуй ещё раз с новыми городами!',ar:'حاول مرة أخرى بمدن جديدة!'}
};
const TM_CITY=[[{en:'Washington, D.C.',uz:'Vashington',ru:'Вашингтон',ar:'واشنطن'},38.9,-77.04],[{en:'New York',uz:'Nyu-York',ru:'Нью-Йорк',ar:'نيويورك'},40.71,-74.0],[{en:'Toronto',uz:'Toronto',ru:'Торонто',ar:'تورنتو'},43.65,-79.38],
 [{en:'Los Angeles',uz:'Los-Anjeles',ru:'Лос-Анджелес',ar:'لوس أنجلوس'},34.05,-118.24],[{en:'Mexico City',uz:'Mexiko',ru:'Мехико',ar:'مكسيكو سيتي'},19.43,-99.13],[{en:'Rio de Janeiro',uz:'Rio-de-Janeyro',ru:'Рио-де-Жанейро',ar:'ريو دي جانيرو'},-22.91,-43.17],
 [{en:'London',uz:'London',ru:'Лондон',ar:'لندن'},51.51,-0.13],[{en:'Paris',uz:'Parij',ru:'Париж',ar:'باريس'},48.86,2.35],[{en:'Madrid',uz:'Madrid',ru:'Мадрид',ar:'مدريد'},40.42,-3.7],[{en:'Berlin',uz:'Berlin',ru:'Берлин',ar:'برلين'},52.52,13.4],
 [{en:'Moscow',uz:'Moskva',ru:'Москва',ar:'موسكو'},55.76,37.62],[{en:'Kazan',uz:'Qozon',ru:'Казань',ar:'قازان'},55.79,49.12],[{en:'Istanbul',uz:'Istanbul',ru:'Стамбул',ar:'إسطنبول'},41.01,28.98],
 [{en:'Cairo',uz:'Qohira',ru:'Каир',ar:'القاهرة'},30.04,31.24],[{en:'Lagos',uz:'Lagos',ru:'Лагос',ar:'لاغوس'},6.52,3.38],[{en:'Nairobi',uz:'Nayrobi',ru:'Найроби',ar:'نيروبي'},-1.29,36.82],[{en:'Cape Town',uz:'Keyptaun',ru:'Кейптаун',ar:'كيب تاون'},-33.92,18.42],
 [{en:'Riyadh',uz:'Ar-Riyod',ru:'Эр-Рияд',ar:'الرياض'},24.71,46.68],[{en:'Tehran',uz:'Tehron',ru:'Тегеран',ar:'طهران'},35.69,51.39],[{en:'Tashkent',uz:'Toshkent',ru:'Ташкент',ar:'طشقند'},41.3,69.24],[{en:'Samarkand',uz:'Samarqand',ru:'Самарканд',ar:'سمرقند'},39.65,66.96],
 [{en:'Almaty',uz:'Olmaota',ru:'Алматы',ar:'ألماتي'},43.24,76.89],[{en:'Karachi',uz:'Karachi',ru:'Карачи',ar:'كراتشي'},24.86,67.0],[{en:'Delhi',uz:'Dehli',ru:'Дели',ar:'دلهي'},28.61,77.21],[{en:'Dhaka',uz:'Dakka',ru:'Дакка',ar:'دكا'},23.81,90.41],
 [{en:'Kuala Lumpur',uz:'Kuala-Lumpur',ru:'Куала-Лумпур',ar:'كوالالمبور'},3.14,101.69],[{en:'Jakarta',uz:'Jakarta',ru:'Джакарта',ar:'جاكرتا'},-6.2,106.85],[{en:'Beijing',uz:'Pekin',ru:'Пекин',ar:'بكين'},39.9,116.4],
 [{en:'Tokyo',uz:'Tokio',ru:'Токио',ar:'طوكيو'},35.68,139.69],[{en:'Sydney',uz:'Sidney',ru:'Сидней',ar:'سيدني'},-33.87,151.21]];
const tm_F=(o,...a)=>L4(o).replace(/\{(\d)\}/g,(m,i)=>a[i]);
const tm_cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const tm_uzDat=w=>/q$/.test(w)?w+'qa':/k$/.test(w)?w+'ka':w+'ga';
const tm_sq=n=>{const l=curLang();if(l==='ru')return n+' '+(n%10===1&&n%100!==11?'клетку':n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?'клетки':'клеток');if(l==='uz')return n+' katak';if(l==='ar')return n===1?'مربعًا واحدًا':n===2?'مربعين':n<=10?n+' مربعات':n+' مربعًا';return n+(n===1?' square':' squares')};
// cardinal index 0 N,2 E,4 S,6 W → one walking step sentence
const tm_step=(k,amt)=>{const l=curLang(),dn=L4(ib_DIR8[k]),d=l==='ar'?dn:dn.toLowerCase();
 return l==='uz'?`${tm_cap(tm_uzDat(d))} ${amt} yuring.`:l==='ru'?`Пройди ${amt} на ${d}.`:l==='ar'?`امشِ ${amt} نحو ${d}.`:`Walk ${amt} ${d}.`};
G('treasuremap',{title:'Treasure Map: Compass & Grid',subj:'Geography',ages:[5,14],
 desc:'Read grid squares, walk with a compass and use a map scale to find the treasure.',
 t4:{en:'Treasure Map: Compass & Grid',uz:'Xazina xaritasi: kompas va katak',ru:'Карта сокровищ: компас и сетка',ar:'خريطة الكنز: البوصلة والشبكة'},
 d4:{en:'Read grid squares, walk with a compass and use a map scale to find the treasure.',uz:'Kataklarni oʻqing, kompas bilan yuring va masshtab yordamida xazinani toping.',ru:'Читай клетки сетки, ходи по компасу и используй масштаб, чтобы найти клад.',ar:'اقرأ مربعات الشبكة، وامشِ بالبوصلة، واستعمل مقياس الرسم لتجد الكنز.'},
 run(ctx){
 css('tmcss',`.tmw{max-width:500px;margin:0 auto}.tmzb{display:grid;grid-template-columns:24px 1fr;gap:4px}.tmrows{display:grid;gap:0}.tmrows span,.tmcols span{display:grid;place-items:center;font-weight:900;color:var(--brass);font-size:14px}
 .tmcols{display:grid;grid-column:2}.tmg{position:relative;display:grid;border-radius:14px;overflow:hidden;border:3px solid #B9935A;background:radial-gradient(circle at 30% 20%,#F6E4BE,#EBCF97 60%,#E2C185)}
 .tmc{position:relative;aspect-ratio:1;border:0;border-right:1px dashed rgb(120 90 40/.35);border-bottom:1px dashed rgb(120 90 40/.35);background:transparent;padding:0;display:grid;place-items:center;font-size:clamp(22px,7vw,40px);cursor:pointer}
 .tmc .pic{width:72%;height:72%}.tmc .tmwell{width:64%;height:64%}.tmc .tmlb{position:absolute;bottom:2px;left:0;right:0;font-size:11px;font-weight:800;line-height:1.1;color:#5C4A2A;text-align:center;pointer-events:none}.tmc:active{background:rgb(255 255 255/.25)}.tmc.tm-ok{background:rgb(91 154 87/.45)}.tmc.tm-bad{background:rgb(201 102 90/.4)}.tmc.tm-hl{background:rgb(242 193 78/.6);animation:tmp 1s infinite}.tmc.tm-on{outline:3px solid var(--pri);outline-offset:-3px}@keyframes tmp{50%{background:rgb(242 193 78/.25)}}
 .tmc .tm-cam{position:absolute;inset:8%;display:grid;place-items:center}.tmc .tm-cam .pic{width:100%;height:100%}.tmc.tm-dug::after{content:"";position:absolute;inset:30%;border-radius:50%;background:rgb(110 80 40/.35)}
 .tmsv{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.tmsv polyline{fill:none;stroke:#9C3D2E;stroke-width:.09;stroke-dasharray:.18 .14;stroke-linecap:round;stroke-linejoin:round}
 .tmtop{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px}.tmrose{width:64px;height:64px;flex:none}.tmscale{font-weight:800;font-size:14px;display:flex;align-items:center;gap:6px}.tmscale i{display:inline-block;height:8px;border:2px solid #313B33;border-top:0;width:40px}
 .tmo{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}.tmo button{min-width:96px;min-height:64px;border-radius:16px;border:2px solid var(--line);background:var(--card);font-weight:800;font-size:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 10px}
 .tmo button .pic{width:44px;height:44px}.tmo button.tm-on{border-color:var(--pri);box-shadow:0 0 0 3px var(--soft)}.tmo button.tm-ok{border-color:var(--ok);background:var(--okbg)}.tmo button.tm-no{border-color:var(--bad);opacity:.6}
 .tmo.tm-rose{display:grid;grid-template-columns:repeat(3,minmax(84px,110px));grid-template-rows:repeat(3,72px);justify-content:center}.tmo.tm-rose button{min-width:0;font-size:14px}.tmo.tm-rose .tm-mid{display:grid;place-items:center}
 .tmdots{display:flex;gap:5px}.tmdots i{width:10px;height:10px;border-radius:50%;background:var(--line)}.tmdots i.tm-f{background:var(--pri)}
 .qbw{display:grid;place-items:center;margin:6px 0}.qbw svg{width:min(300px,80vw);height:auto;touch-action:manipulation}.qbw .tm-qd{cursor:pointer}.qbw .tm-qd circle{fill:var(--card);stroke:var(--line);stroke-width:2}.qbw .tm-qd.tm-on circle{fill:var(--pri)}.qbw .tm-qd.tm-on text{fill:var(--onpri)}.qbw .tm-qd.tm-ok circle{fill:#5B9A57}.qbw .tm-qd.tm-no circle{fill:#C9665A}.qbw text{font-weight:800;fill:currentColor}`);
 const p=ctx.p,lang=curLang(),pre=isPreReader(p),age=p.age!=null?p.age:8,sea=langAttr();
 const modes=[['map',TMT.map]];if(age>=12)modes.push(['qibla',TMT.qibla]);
 let mode=(p.gm&&p.gm.treasuremap)||'map';if(!modes.some(m=>m[0]===mode))mode='map';
 const dd=Math.min(4,tier(ctx,5)+(age>=8?1:0)+(age>=11?1:0));
 const N=dd===0?4:dd===1?5:6,LET='ABCDEF';const ref=(c,r)=>LET[c]+(r+1);
 const lmName=k=>L4(TM_LM.find(x=>x[0]===k)[2]),lmEmo=k=>TM_LM.find(x=>x[0]===k)[1];
 // a drawn well (stone ring, roof, bucket): the water-drop emoji did not look like a well
 const tmIco=k=>k==='well'?'<svg class="tmwell" viewBox="0 0 40 40" aria-hidden="true"><path d="M6 14L20 5 34 14z" fill="#A0522D"/><rect x="9" y="14" width="3" height="14" fill="#7A5230"/><rect x="28" y="14" width="3" height="14" fill="#7A5230"/><line x1="20" y1="14" x2="20" y2="21" stroke="#555" stroke-width="1.5"/><rect x="17" y="21" width="6" height="5" rx="1" fill="#6B8FB5"/><rect x="6" y="26" width="28" height="11" rx="3" fill="#B9A98E" stroke="#8C7B60" stroke-width="1.5"/><path d="M6 31h28M15 26v5M25 26v5M11 31v6M20 31v6M29 31v6" stroke="#8C7B60" stroke-width="1.2"/></svg>':pic(lmEmo(k));
 const rose=()=>{const t=TM_COMP[lang]||TM_COMP.en;return `<svg class="tmrose" viewBox="-34 -34 68 68" aria-hidden="true"><circle r="22" fill="#FFFBF2" stroke="#B9935A" stroke-width="2"/><path d="M0-21L5 0 0 21-5 0Z" fill="#9C3D2E"/><path d="M0-21L5 0H-5Z" fill="#B0413E"/><path d="M-21 0L0-4 21 0 0 4Z" fill="#7A6A55" opacity=".7"/><g font-size="10" font-weight="900" text-anchor="middle" fill="#313B33"><text y="-25">${t[0]}</text><text x="28" y="4">${t[1]}</text><text y="32">${t[2]}</text><text x="-28" y="4">${t[3]}</text></g></svg>`};
 const TM_MD={map:{en:'Find squares like B3 and follow compass steps to the treasure.',uz:'B3 kabi kataklarni toping va kompas qadamlari bilan xazinaga boring.',ru:'Находи клетки вроде B3 и иди по компасу к сокровищу.',ar:'جِد مربعات مثل B3 واتبع خطوات البوصلة إلى الكنز.'},qibla:{en:'Which way is Makkah from a city? Pick the compass direction.',uz:'Shahardan Makka qaysi tomonda? Kompas yoʻnalishini tanlang.',ru:'В какой стороне Мекка от города? Выбери направление по компасу.',ar:'في أي اتجاه تقع مكة من المدينة؟ اختر اتجاه البوصلة.'}};
 const head=()=>modes.length<2?'':pickModes(modes.map(([id,n])=>({id,n,d:TM_MD[id]})),mode,{attr:'tm'});
 const bindHead=()=>$$('[data-tm]',ctx.el).forEach(b=>b.onclick=()=>{sfx('tap');p.gm=p.gm||{};p.gm.treasuremap=mode=b.dataset.tm;save();round()});
 let world,tasks,ti,miss;
 function newWorld(){const cells=[];for(let c=0;c<N;c++)for(let r=0;r<N;r++)cells.push([c,r]);const lm={};const kinds=['masjid','well',...shuffle(TM_LM.slice(2).map(x=>x[0]))].slice(0,N===4?5:N===5?7:9);
  shuffle(cells).slice(0,kinds.length).forEach(([c,r],i)=>lm[c+','+r]=kinds[i]);return{lm,camel:null,chest:null}}
 const at=(c,r)=>world.lm[c+','+r];
 const free=()=>{const f=[];for(let c=0;c<N;c++)for(let r=0;r<N;r++)if(!at(c,r))f.push([c,r]);return f};
 const lmList=()=>Object.entries(world.lm).map(([k,v])=>{const[c,r]=k.split(',').map(Number);return{c,r,k:v}});
 // ---- task generators ----
 const DV={0:[0,1],2:[1,0],4:[0,-1],6:[-1,0]};
 function walkTo(legsN,tgtCell,unit){// legs from a free camel cell to tgtCell, each leg cardinal
  for(let g=0;g<200;g++){const[c0,r0]=pick(free());const dx=tgtCell[0]-c0,dy=tgtCell[1]-r0;if(!dx&&!dy)continue;
   if(legsN===1&&dx&&dy)continue;if(legsN===2&&(!dx||!dy))continue;
   const legs=[];if(dy)legs.push([dy>0?0:4,Math.abs(dy)]);if(dx)legs.push([dx>0?2:6,Math.abs(dx)]);if(rnd(0,1))legs.reverse();return{cam:[c0,r0],legs}}return null}
 function huntPath(nLegs){for(let g=0;g<400;g++){const[c0,r0]=pick(free());let c=c0,r=r0,legs=[],ok=true;const cells=[[c,r]];
   for(let i=0;i<nLegs;i++){const opts=[0,2,4,6].filter(k=>!legs.length||(k!==legs[legs.length-1][0]&&k!==(legs[legs.length-1][0]+4)%8));const k=pick(opts),[vx,vy]=DV[k];const max=vx?(vx>0?N-1-c:c):(vy>0?N-1-r:r);if(max<1){ok=false;break}const n=rnd(1,Math.min(3,max));for(let s=0;s<n;s++){c+=vx;r+=vy;cells.push([c,r])}legs.push([k,n])}
   if(ok&&!at(c,r)&&!(c===c0&&r===r0))return{cam:[c0,r0],legs,end:[c,r],cells}}return null}
 const legText=(legs,unit)=>legs.map(([k,n],i)=>(i?L4(TMT.then)+' ':'')+(()=>{const s=tm_step(k,unit?unit(n):tm_sq(n));return i&&lang!=='ar'?s[0].toLowerCase()+s.slice(1):s})()).join(' ');
 const SCALES=[[1000,'1 km'],[500,'500 m'],[2000,'2 km'],[100,'100 m']];
 const fmtM=m=>m>=1000?(m/1000).toLocaleString(lang==='ar'?'ar':lang==='en'?'en':'ru')+' km':m+' m';
 function gen(type){const L=lmList();
  if(type==='find'){const t=pick(L);return{kind:'tap',say:tm_F(TMT.find,lmName(t.k)),cell:[t.c,t.r],found:t.k}}
  if(type==='goto'){const[c,r]=[rnd(0,N-1),rnd(0,N-1)];return{kind:'tap',say:tm_F(TMT.goto,ref(c,r)),cell:[c,r],look:[c,r]}}
  if(type==='what'){const t=pick(L);const wrong=shuffle(L.filter(x=>x.k!==t.k&&x.k!=='masjid').map(x=>x.k)).slice(0,2);const o=shuffle([t.k,...wrong]);
   return{kind:'choice',mark:true,say:tm_F(TMT.what,ref(t.c,t.r)),opts:o.map(k=>({h:`${pic(lmEmo(k))}<span>${esc(tm_cap(lmName(k)))}</span>`,s:tm_cap(lmName(k))})),r:o.indexOf(t.k),show:[t.c,t.r]}}
  if(type==='where'){const t=pick(L);const R=ref(t.c,t.r),set=new Set([R]);const cand=[ref(t.r<N?t.r:0,t.c)].concat([[t.c+1,t.r],[t.c-1,t.r],[t.c,t.r+1],[t.c,t.r-1],[t.r,t.c]].filter(([c,r])=>c>=0&&r>=0&&c<N&&r<N).map(([c,r])=>ref(c,r)));
   shuffle(cand).forEach(x=>{if(set.size<4)set.add(x)});while(set.size<4)set.add(ref(rnd(0,N-1),rnd(0,N-1)));const o=shuffle([...set]);
   return{kind:'choice',say:tm_F(TMT.where,lmName(t.k)),sayU:tm_cap(tm_F(TMT.where,lmName(t.k))),opts:o.map(x=>({h:esc(x),s:x})),r:o.indexOf(R),show:[t.c,t.r]}}
  if(type==='walk1'||type==='walk2'){const n=type==='walk1'?1:2;for(let g=0;g<40;g++){const t=pick(L);const w=walkTo(n,[t.c,t.r]);if(w)return{kind:'tap',say:tm_F(TMT.walk,legText(w.legs)),cell:[t.c,t.r],found:t.k,cam:w.cam,legs:w.legs}}return gen('find')}
  if(type==='hunt'||type==='huntkm'){const h=huntPath(type==='hunt'?3:2);if(!h)return gen('walk2');let unit=null,sc=null;if(type==='huntkm'){sc=pick(SCALES.slice(0,3));unit=n=>fmtM(n*sc[0])}
   return{kind:'tap',say:tm_F(TMT.hunt,legText(h.legs,unit)),cell:h.end,chest:true,cam:h.cam,legs:h.legs,scale:sc}}
  if(type==='dir4'||type==='dir8'){const pairs=[];L.forEach(a=>L.forEach(b=>{if(a===b)return;const dx=a.c-b.c,dy=a.r-b.r;if(type==='dir4'?(!dx||!dy):(!dx||!dy||Math.abs(dx)===Math.abs(dy)))pairs.push([a,b])}));
   if(!pairs.length)return gen('where');const diag=pairs.filter(([a,b])=>a.c!==b.c&&a.r!==b.r);const pr=type==='dir8'&&diag.length&&rnd(0,1)?pick(diag):pick(pairs);
   const[a,b]=pr,ang=(Math.atan2(a.c-b.c,a.r-b.r)*180/Math.PI+360)%360,k=Math.round(ang/45)%8;
   const A=lmName(a.k),B=lmName(b.k);const q={en:`Which way do you walk from the ${B} to the ${A}?`,uz:`${tm_cap(B)}dan ${tm_uzDat(A)} borish uchun qaysi tomonga yurasiz?`,ru:`В какую сторону идти от «${B}» к «${A}»?`,ar:`في أيّ اتجاه تمشي من ${B} إلى ${A}؟`};
   const dirs=type==='dir4'?[0,2,4,6]:[0,1,2,3,4,5,6,7];return{kind:'rose',say:L4(q),dirs,r:k,pair:[[a.c,a.r],[b.c,b.r]]}}
  if(type==='scale'){const pairs=[];L.forEach(a=>L.forEach(b=>{if(a!==b&&(a.c===b.c||a.r===b.r))pairs.push([a,b])}));if(!pairs.length)return gen('dir4');const[a,b]=pick(pairs);const n=Math.abs(a.c-b.c)+Math.abs(a.r-b.r);
   const sc=pick(dd>=4?SCALES:SCALES.slice(0,1));const ans=n*sc[0];const set=new Set([ans]);[ (n+1)*sc[0],Math.max(1,n-1)*sc[0],n*sc[0]*2,(n+2)*sc[0],n*sc[0]/2].forEach(v=>{if(set.size<4&&v>0&&v!==ans)set.add(v)});const o=shuffle([...set]);
   const A=lmName(a.k),B=lmName(b.k);const q={en:`Each square is ${sc[1]}. How far is it from the ${B} to the ${A} in a straight line?`,uz:`Har bir katak — ${sc[1]}. ${tm_cap(B)}dan ${A}gacha toʻgʻri chiziq boʻyicha qancha masofa?`,ru:`Одна клетка — ${sc[1]}. Какое расстояние по прямой от «${B}» до «${A}»?`,ar:`كل مربع = ${sc[1]}. كم المسافة في خط مستقيم من ${B} إلى ${A}؟`};
   return{kind:'choice',say:L4(q),opts:o.map(v=>({h:esc(fmtM(v)),s:fmtM(v)})),r:o.indexOf(ans),scale:sc,pair:[[a.c,a.r],[b.c,b.r]]}}
  return gen('find')}
 const PLAN=[['find','what','find'],['goto','where','walk1'],['walk1','dir4','walk2'],['walk2','dir8','scale'],['hunt','dir8','huntkm','scale']];
 function round(){if(!ctx.el.isConnected)return;if(mode==='qibla')return qibla();world=newWorld();const plan=PLAN[dd];tasks=plan.map(gen);ti=0;miss=0;task()}
 function grid(t){const rows=[...Array(N)].map((_,i)=>N-1-i);
  return `<div class="tmzb"><div class="tmrows" style="grid-template-rows:repeat(${N},1fr)">${rows.map(r=>`<span>${r+1}</span>`).join('')}</div>
  <div class="tmg" style="grid-template-columns:repeat(${N},1fr)">${rows.map(r=>[...Array(N)].map((_,c)=>{const k=at(c,r),cam=t.cam&&t.cam[0]===c&&t.cam[1]===r;return `<button class="tmc" data-c="${c}" data-r="${r}" aria-label="${ref(c,r)}${k?' '+esc(lmName(k)):''}">${k?tmIco(k):''}${k&&N===4?`<small class="tmlb"${langAttr()}>${esc(lmName(k))}</small>`:''}${cam?`<span class="tm-cam">${pic('🐫')}</span>`:''}</button>`}).join('')).join('')}<svg class="tmsv" viewBox="0 0 ${N} ${N}" preserveAspectRatio="none"></svg></div>
  <span></span><div class="tmcols" style="grid-template-columns:repeat(${N},1fr)">${[...Array(N)].map((_,c)=>`<span>${LET[c]}</span>`).join('')}</div></div>`}
 const cellEl=(c,r)=>$(`.tmc[data-c="${c}"][data-r="${r}"]`,ctx.el);
 function drawPath(t){if(!t.legs)return;const sv=$('.tmsv',ctx.el);let[c,r]=t.cam;const pts=[[c,r]];t.legs.forEach(([k,n])=>{const[vx,vy]=DV[k];c+=vx*n;r+=vy*n;pts.push([c,r])});sv.innerHTML=`<polyline points="${pts.map(([c,r])=>`${c+.5},${N-1-r+.5}`).join(' ')}"/>`}
 function glowPath(t){if(!t.legs){const e=cellEl(...t.cell);e&&e.classList.add('tm-hl');return}let[c,r]=t.cam;t.legs.forEach(([k,n])=>{const[vx,vy]=DV[k];for(let s=0;s<n;s++){c+=vx;r+=vy;const e=cellEl(c,r);e&&e.classList.add('tm-hl')}})}
 function task(){const t=tasks[ti];const prompt=t.sayU||tm_cap(t.say);
  ctx.el.innerHTML=`${head()}<div class="tmw"><div class="tmtop">${rose()}<div style="flex:1;min-width:180px"><p class="prompt" style="margin:0"${sea}>${esc(prompt)}</p><div class="row" style="gap:8px;align-items:center;margin-top:4px">${sayBtn(prompt,lang,L4(TMT.listen))}<span class="tmdots">${tasks.map((_,i)=>`<i class="${i<ti?'tm-f':''}"></i>`).join('')}</span></div></div></div>
  ${t.scale?`<div class="tmscale"><i></i>${esc(tm_F(TMT.scaleL,t.scale[1]))}</div>`:''}${grid(t)}
  ${t.kind==='choice'?`<div class="tmo">${t.opts.map((o,i)=>`<button data-o="${i}">${o.h}</button>`).join('')}</div><div class="row" style="justify-content:center"><button class="btn pri" id="tmck" disabled>${esc(L4(TMT.check))}</button></div>`:''}
  ${t.kind==='rose'?roseOpts(t):''}
  <p class="hint"${sea}>${esc(L4(TMT.how))}</p><div class="fb" id="fb" aria-live="polite"></div></div>`;
  bindHead();if(pre)autoSay(prompt);
  if(t.mark){const e=cellEl(...t.show);e&&e.classList.add('tm-on')}
  if(t.pair)t.pair.forEach(([c,r])=>{const e=cellEl(c,r);e&&e.classList.add('tm-on')});
  const fb=$('#fb',ctx.el);const bad=m=>{miss++;sfx('bad');fb.className='fb bad';fb.innerHTML=`<span${sea}>${esc(m)}</span>`;if(pre)say(m,lang)};
  $$('.tmc',ctx.el).forEach(b=>b.onclick=()=>{const c=+b.dataset.c,r=+b.dataset.r,k=at(c,r);if(pre&&k)say(tm_cap(lmName(k)),lang);
   if(t.kind!=='tap'||ctx.busy||b.classList.contains('tm-ok'))return;
   if(c===t.cell[0]&&r===t.cell[1]){b.classList.add('tm-ok');if(t.chest){b.classList.add('tm-dug');b.innerHTML=pic('📦')}drawPath(t);sfx('good');const m=t.chest?L4(TMT.chest):t.found?tm_F(TMT.found,lmName(t.found)):L4(TMT.yes);fb.className='fb ok';fb.innerHTML=`<span${sea}>${esc(tm_cap(m))}</span>`;if(pre)say(m,lang);setTimeout(next,1100);return}
   b.classList.add('tm-bad');setTimeout(()=>b.classList.remove('tm-bad'),700);
   let m=L4(TMT.notHere)+' ';t.tries=(t.tries||0)+1;
   if(t.look)m+=tm_F(TMT.look,LET[t.cell[0]],t.cell[1]+1);else if(t.legs)m+=L4(TMT.count);else m+=L4(TMT.again);
   if(t.tries>=2){glowPath(t);if(t.legs)m+=' '+L4(TMT.glow)}bad(m)});
  if(t.kind==='choice'||t.kind==='rose'){let sel=-1;const opts=$$('[data-o]',ctx.el),ck=$('#tmck',ctx.el);
   opts.forEach(b=>b.onclick=()=>{if(b.classList.contains('tm-no')||ctx.busy)return;sel=+b.dataset.o;opts.forEach(x=>x.classList.toggle('tm-on',x===b));ck.disabled=false;sfx('tap');say(t.kind==='rose'?L4(ib_DIR8[sel]):t.opts[sel].s,lang)});
   ck.onclick=()=>{if(sel<0||ctx.busy)return;if(sel===t.r){const b=$(`[data-o="${sel}"]`,ctx.el);b.classList.add('tm-ok');sfx('good');fb.className='fb ok';fb.innerHTML=`<span${sea}>${esc(L4(TMT.yes))}</span>`;ck.disabled=true;if(t.show){const e=cellEl(...t.show);e&&e.classList.add('tm-ok')}setTimeout(next,900)}
    else{const b=$(`[data-o="${sel}"]`,ctx.el);b.classList.add('tm-no');b.classList.remove('tm-on');sel=-1;ck.disabled=true;let m=L4(TMT.again);if(t.show){const e=cellEl(...t.show);e&&e.classList.add('tm-hl')}bad(m)}}}}
 function roseOpts(t){const pos={0:[1,2],1:[1,3],2:[2,3],3:[3,3],4:[3,2],5:[3,1],6:[2,1],7:[1,1]};
  return `<div class="tmo tm-rose">${t.dirs.map(k=>`<button data-o="${k}" style="grid-row:${pos[k][0]};grid-column:${pos[k][1]}">${esc(L4(ib_DIR8[k]))}</button>`).join('')}<div class="tm-mid" style="grid-row:2;grid-column:2">${rose()}</div></div><div class="row" style="justify-content:center"><button class="btn pri" id="tmck" disabled>${esc(L4(TMT.check))}</button></div>`}
 function next(){if(!ctx.el.isConnected)return;ti++;if(ti<tasks.length)return task();ctx.win(tm_F(TMT.win,tasks.length),miss===0,round,'geography:map skills')}
 // ---- Qibla compass (12+) ----
 function qibla(){const mk=[21.4225,39.8262];const all=TM_CITY.map(([n,la,lo])=>{const b=ib_BRG([la,lo],mk);return{n,b,lo,km:ib_KM([la,lo],mk)}}).filter(x=>{const m=x.b%45;return Math.abs(m-22.5)>5});
  const qs=shuffle(all).slice(0,6);let qi=0,right=0;
  const one=()=>{if(!ctx.el.isConnected)return;if(qi>=qs.length){const m=tm_F(TMT.qscore,right,qs.length);return right>=4?ctx.win(m,right===qs.length,qibla,'geography:qibla'):ctx.lose(m+' '+L4(TMT.qtry),qibla)}
   const q=qs[qi],k=Math.round(q.b/45)%8,name=L4(q.n),prompt=tm_F(TMT.qq,name);let sel=-1;
   const R=96,pts=[...Array(8)].map((_,i)=>[Math.sin(i*Math.PI/4)*R,-Math.cos(i*Math.PI/4)*R]);
   ctx.el.innerHTML=`${head()}<div class="tmw"><div class="row" style="justify-content:space-between;align-items:center"><p class="prompt" style="margin:0"${sea}>${esc(prompt)}</p><span class="pill">${qi+1}/${qs.length}</span></div><div style="margin:4px 0">${sayBtn(prompt,lang,L4(TMT.listen))}</div>
   <div class="qbw"><svg viewBox="-130 -130 260 260"><circle r="56" fill="#FFFBF2" stroke="#B9935A" stroke-width="3"/><g id="qarr"></g><text y="-38" text-anchor="middle" font-size="16" fill="#9C3D2E">${esc((TM_COMP[lang]||TM_COMP.en)[0])}</text>
   ${pts.map(([x,y],i)=>`<g class="tm-qd" data-o="${i}"><circle cx="${x}" cy="${y}" r="27"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="${lang==='uz'&&i%2?10:15}">${esc((TM_AB[lang]||TM_AB.en)[i])}</text></g>`).join('')}</svg></div>
   <div class="row" style="justify-content:center"><button class="btn pri" id="tmck" disabled>${esc(L4(TMT.check))}</button></div><p class="small muted"${sea}>${esc(L4(TMT.qn))}</p><div class="fb" id="fb" aria-live="polite"></div></div>`;
   bindHead();
   $$('.tm-qd',ctx.el).forEach(g=>{const i=+g.dataset.o;g.setAttribute('aria-label',L4(ib_DIR8[i]));g.onclick=()=>{if(ctx.busy||$('#tmck',ctx.el).dataset.done)return;sel=i;$$('.tm-qd',ctx.el).forEach(x=>x.classList.toggle('tm-on',x===g));$('#tmck',ctx.el).disabled=false;sfx('tap');say(L4(ib_DIR8[i]),lang)}});
   $('#tmck',ctx.el).onclick=()=>{const ck=$('#tmck',ctx.el);if(sel<0)return;if(ck.dataset.done){qi++;return one()}ck.dataset.done='1';const ok=sel===k;if(ok)right++;sfx(ok?'good':'bad');
    $(`.tm-qd[data-o="${k}"]`,ctx.el).classList.add('tm-ok');if(!ok)$(`.tm-qd[data-o="${sel}"]`,ctx.el).classList.add('tm-no');
    const a=q.b*Math.PI/180;$('#qarr',ctx.el).innerHTML=`<line x1="0" y1="0" x2="${Math.sin(a)*50}" y2="${-Math.cos(a)*50}" stroke="#1F8A87" stroke-width="5" stroke-linecap="round"/><circle r="6" fill="#1F8A87"/>`;
    const m=(ok?L4(TMT.yes)+' ':'')+tm_F(TMT.qa,L4(ib_DIR8[k]),Math.round(q.b),(Math.round(q.km/100)*100).toLocaleString(lang==='ar'?'ar':lang==='en'?'en':'ru'));
    const fb=$('#fb',ctx.el);fb.className='fb '+(ok?'ok':'bad');fb.innerHTML=`<span${sea}>${esc(m)}</span>${q.lo<-30?`<p class="hint"${sea}>${esc(L4(TMT.qwhy))}</p>`:''}`;ck.textContent=L4(TMT.next)}};
  one()}
 round();
}});
