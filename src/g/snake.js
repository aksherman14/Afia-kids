// ===== shared helpers for Snake + Fruit Merge (merge.js uses smArena/smT/smSet/smImg/smStk/smDay) =====
const SM_T={score:{en:'Score',uz:'Ochko',ru:'Очки',ar:'النقاط'},best:{en:'Best',uz:'Rekord',ru:'Рекорд',ar:'الأفضل'},
 pause:{en:'Pause',uz:'Pauza',ru:'Пауза',ar:'إيقاف مؤقت'},resume:{en:'Resume',uz:'Davom etish',ru:'Продолжить',ar:'متابعة'},paused:{en:'Paused',uz:'Pauza',ru:'Пауза',ar:'متوقف مؤقتًا'},
 sndOn:{en:'Sound on',uz:'Ovoz yoniq',ru:'Звук вкл.',ar:'الصوت مفعّل'},sndOff:{en:'Sound off',uz:'Ovoz oʻchiq',ru:'Звук выкл.',ar:'الصوت مغلق'},
 menu:{en:'Menu',uz:'Menyu',ru:'Меню',ar:'القائمة'},start:{en:'Start',uz:'Boshlash',ru:'Начать',ar:'ابدأ'},again:{en:'Play again',uz:'Yana oʻynash',ru:'Сыграть ещё',ar:'العب مجددًا'},
 level:{en:'Level',uz:'Daraja',ru:'Уровень',ar:'المستوى'},daily:{en:'Daily challenge',uz:'Kunlik sinov',ru:'Задание дня',ar:'تحدي اليوم'},
 dailyDone:{en:'Done today ✓ Come back tomorrow!',uz:'Bugun bajarildi ✓ Ertaga qayting!',ru:'Сегодня выполнено ✓ Приходи завтра!',ar:'أنجزته اليوم ✓ عد غدًا!'},
 dailyAgain:{en:'Well done again! Today’s star is already yours.',uz:'Yana barakalla! Bugungi yulduz allaqachon sizniki.',ru:'Снова молодец! Звезда за сегодня уже твоя.',ar:'أحسنت مجددًا! نجمة اليوم لك بالفعل.'},
 mode:{en:'Game',uz:'Oʻyin',ru:'Игра',ar:'اللعبة'},soft:{en:'Well played!',uz:'Yaxshi oʻynadingiz!',ru:'Хорошо сыграно!',ar:'لعب جميل!'},
 ready:{en:'Ready…',uz:'Tayyor…',ru:'Готов…',ar:'استعد…'},back:{en:'Back',uz:'Orqaga',ru:'Назад',ar:'رجوع'},play:{en:'Play',uz:'Oʻynash',ru:'Играть',ar:'العب'},
 right:{en:'Correct!',uz:'Toʻgʻri!',ru:'Верно!',ar:'صحيح!'},tryOther:{en:'Try another one',uz:'Boshqasini sinab koʻring',ru:'Попробуй другой',ar:'جرّب غيره'},
 newBest:{en:'New best!',uz:'Yangi rekord!',ru:'Новый рекорд!',ar:'رقم قياسي جديد!'}};
const smT=k=>L4(SM_T[k]||{en:k});
const smDay=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const smDayN=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const smRng=s=>{s=(Math.abs(s|0)%2147483646)+1;return()=>(s=s*16807%2147483647)/2147483647};
const SM_IMG={};
const smImg=src=>{let i=SM_IMG[src];if(!i){i=new Image();i.src=src;SM_IMG[src]=i}return i.complete&&i.naturalWidth?i:null};
const smStk=e=>{const n=ART[String(e).replace(/️/g,'')];return n?smImg('art/stk-'+n+'.webp'):null};
const smSet=(p,id)=>{p.smset=p.smset||{};return p.smset[id]=p.smset[id]||{}};
const smFill=(s,o)=>s.replace(/\{(\w+)\}/g,(m,k)=>o[k]!=null?o[k]:m);
css('smcss',`.smw [hidden]{display:none!important}
.smmenu{max-width:560px;margin:0 auto;display:grid;gap:10px}.smmenu h3{margin:6px 0 0;font-size:16px}
.smchips{display:flex;flex-wrap:wrap;gap:8px}
.smchips button{border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:14px;padding:8px 14px;font:inherit;font-weight:700;min-height:48px;cursor:pointer}
.smchips button.on{border-color:var(--pri);background:var(--pri);color:var(--onpri)}.smchips button[disabled]{opacity:.45;cursor:default}
.smbig .smchips button,.smbig .btn{min-height:76px;min-width:76px;font-size:18px}
.smcard{border:2px dashed var(--brass,var(--pri));border-radius:16px;padding:12px;display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.smprm{text-align:center;font-weight:800;font-size:20px;margin:0 0 8px;min-height:30px;display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap}.smprm img.pic{width:40px;height:40px}
.smrow{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:8px}
.dpad.dbig{grid-template-columns:repeat(3,80px);grid-template-rows:repeat(2,74px)}.dpad.p2 button{background:var(--brass,#9C7B45)}
.smh{width:20px;height:20px;vertical-align:-4px}
.smbook{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.smbook>div{border:1px solid var(--line);border-radius:14px;padding:10px;text-align:center;background:var(--card)}.smbook .lock{opacity:.45}

.smmore{border:1px solid var(--line);border-radius:14px;padding:8px 12px}.smmore summary{cursor:pointer;font-weight:800;min-height:32px;display:flex;align-items:center}
.smbook .big{font-size:40px;line-height:56px;height:56px}.smbook img{width:56px;height:56px}.smbook p{margin:4px 0;font-size:13px}`);
function smArena(ctx,{W,H,mw=460}){
 const p=ctx.p,ar=curLang()==='ar';p.best=p.best||{};
 ctx.el.innerHTML=`<div class="smw"${ar?' dir="rtl" lang="ar"':''}><div id="smenu"></div><div id="sgame" hidden><div class="hud"><span class="pill">${smT('score')} <b id="sc">0</b></span><span class="pill">${smT('best')} <b id="bs">${p.best[ctx.id]||0}</b></span><span class="pill small" id="goalp"></span><button class="btn sm" id="pz">${smT('pause')}</button><button class="btn sm" id="snd">${p.sfxOff?smT('sndOff'):smT('sndOn')}</button></div>
 <div class="smprm" id="prm" hidden></div><div id="extra0"></div><div class="arena" style="--mw:${mw}px"><canvas></canvas><div class="ov" id="ov" style="display:none"></div></div><div id="extra"></div></div></div>`;
 const cv=$('canvas',ctx.el),g=cv.getContext('2d'),ov=$('#ov',ctx.el);
 const fit=()=>{const dpr=Math.min(3,window.devicePixelRatio||1);const w=cv.clientWidth||W;cv.width=Math.round(w*dpr);cv.height=Math.round(w*H/W*dpr);cv.style.height=(w*H/W)+'px';g.setTransform(cv.width/W,0,0,cv.height/H,0,0)};
 const ro=new ResizeObserver(fit);ro.observe(cv);
 const A={cv,g,W,H,running:false,paused:false,onMenu:null,
  snd(k){sfx(k)},
  vib(ms=15){if((p.sfxOff||p.muted)&&navigator.vibrate)try{navigator.vibrate(ms)}catch(e){}},
  say(t,l){if(!p.muted&&t)try{say(String(t),l||curLang())}catch(e){}},
  setScore(s){$('#sc',ctx.el).textContent=s},
  setBest(s){const nb=s>(p.best[ctx.id]||0);if(nb){p.best[ctx.id]=s;$('#bs',ctx.el).textContent=s;save()}return nb},
  goal(h){$('#goalp',ctx.el).innerHTML=h},
  prompt(h,speak){const e=$('#prm',ctx.el);e.hidden=!h;e.innerHTML=h||'';if(speak&&isPreReader(p))A.say(speak)},
  pos(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H}},
  menu(html){A.running=false;A.paused=false;ov.style.display='none';$('#sgame',ctx.el).hidden=true;const m=$('#smenu',ctx.el);m.hidden=false;m.innerHTML=html;return m},
  show(){$('#smenu',ctx.el).hidden=true;$('#sgame',ctx.el).hidden=false;fit();A.running=true;A.paused=false;ov.style.display='none'},
  box(html){ov.style.display='';ov.onclick=null;ov.innerHTML=`<div class="winbox">${html}</div>`;return ov},
  hideBox(){ov.style.display='none'},
  pause(on){if(!A.running||ctx.busy)return;A.paused=on;if(on){A.box(`<p class="wt">${smT('paused')}</p><div class="smrow"><button class="btn pri" data-r>${smT('resume')}</button><button class="btn" data-m>${smT('menu')}</button></div>`);$('[data-r]',ov).onclick=()=>A.pause(false);$('[data-m]',ov).onclick=()=>{A.running=false;A.paused=false;A.onMenu&&A.onMenu()};$('[data-r]',ov).focus()}else A.hideBox();$('#pz',ctx.el).textContent=on?smT('resume'):smT('pause')},
  loop(step,draw){let last=performance.now();const f=t=>{if(!cv.isConnected){ro.disconnect();return}const dt=Math.min(.04,(t-last)/1000);last=t;const live=A.running&&!A.paused&&!document.hidden&&!ctx.busy;if(live)step(dt);draw(live?dt:0);requestAnimationFrame(f)};requestAnimationFrame(f)}};
 $('#pz',ctx.el).onclick=()=>A.pause(!A.paused);
 $('#snd',ctx.el).onclick=()=>{p.sfxOff=!p.sfxOff;save();$('#snd',ctx.el).textContent=p.sfxOff?smT('sndOff'):smT('sndOn')};
 const blur=()=>{if(!cv.isConnected){removeEventListener('blur',blur);return}if(A.running&&!A.paused)A.pause(true)};addEventListener('blur',blur);
 return A}
const smChips=(root,state,on)=>$$('[data-g]',root).forEach(grp=>$$('button',grp).forEach(b=>b.onclick=()=>{if(b.disabled)return;state[grp.dataset.g]=b.dataset.v;$$('button',grp).forEach(x=>x.classList.toggle('on',x===b));sfx('tap');on&&on(grp.dataset.g)}));

// ================= SNAKE =================
const SN_T={
 modes:{classic:{en:'Snake Trails',uz:'Ilon yoʻllari',ru:'Тропы змейки',ar:'مسارات الثعبان'},number:{en:'Number Snake',uz:'Raqamli ilon',ru:'Числовая змейка',ar:'ثعبان الأرقام'},math:{en:'Math Snake',uz:'Matematik ilon',ru:'Змейка-математик',ar:'ثعبان الحساب'},letter:{en:'Letter Snake',uz:'Harfli ilon',ru:'Буквенная змейка',ar:'ثعبان الحروف'},family:{en:'Word Families',uz:'Soʻz oilalari',ru:'Семьи слов',ar:'عائلات الكلمات'},shape:{en:'Shape Snake',uz:'Shakl iloni',ru:'Змейка фигур',ar:'ثعبان الأشكال'},zen:{en:'Relax',uz:'Dam olish',ru:'Отдых',ar:'استرخاء'},duel:{en:'Family Duel',uz:'Oilaviy bellashuv',ru:'Семейная дуэль',ar:'مبارزة العائلة'}},
 speeds:{gentle:{en:'Gentle',uz:'Yumshoq',ru:'Мягко',ar:'هادئ'},normal:{en:'Normal',uz:'Oddiy',ru:'Обычно',ar:'عادي'},swift:{en:'Swift',uz:'Tez',ru:'Быстро',ar:'سريع'}},
 spdesc:{gentle:{en:'Slow. Walls let you through. 3 hearts.',uz:'Sekin. Devorlardan oʻtib ketasiz. 3 ta yurak.',ru:'Медленно. Можно проходить сквозь стены. 3 сердца.',ar:'بطيء. تعبر الجدران. 3 قلوب.'},normal:{en:'Walls bump. 1 heart.',uz:'Devorga urilasiz. 1 ta yurak.',ru:'Стены опасны. 1 сердце.',ar:'الجدران توقفك. قلب واحد.'},swift:{en:'Fast! For big kids and parents.',uz:'Tez! Kattalar va ota-onalar uchun.',ru:'Быстро! Для старших и родителей.',ar:'سريع! للكبار والوالدين.'}},
 pickH:{en:'Choose a game',uz:'Oʻyinni tanlang',ru:'Выбери игру',ar:'اختر لعبة'},moreH:{en:'Colours and daily challenge',uz:'Ranglar va kunlik sinov',ru:'Цвета и задание дня',ar:'الألوان وتحدي اليوم'},
 mdesc:{classic:{en:'Eat the dates to finish each trail. New worlds bring rocks, palms and gates.',uz:'Har bir yoʻlni tugatish uchun xurmolarni yeng. Yangi olamlarda toshlar, palmalar va darvozalar bor.',ru:'Ешь финики, чтобы пройти тропу. В новых мирах — камни, пальмы и ворота.',ar:'كُل التمر لتُكمل كل مسار. العوالم الجديدة فيها صخور ونخيل وبوابات.'},
  number:{en:'Count: eat the next number (1, 2, 3… or by 2s, 5s).',uz:'Sanash: keyingi sonni yeng (1, 2, 3… yoki 2, 5 talab).',ru:'Счёт: съешь следующее число (1, 2, 3… или по 2, по 5).',ar:'العدّ: كُل العدد التالي (١، ٢، ٣… أو بخطوة ٢ أو ٥).'},
  math:{en:'A sum appears at the top. Eat the right answer.',uz:'Tepada misol chiqadi. Toʻgʻri javobni yeng.',ru:'Наверху пример. Съешь правильный ответ.',ar:'تظهر مسألة في الأعلى. كُل الجواب الصحيح.'},
  letter:{en:'See a picture. Eat its letters in order to spell the word.',uz:'Rasmni koʻring. Soʻzni tuzish uchun harflarni tartib bilan yeng.',ru:'Смотри на картинку. Ешь буквы по порядку и собери слово.',ar:'انظر إلى الصورة. كُل حروفها بالترتيب لتتهجّى الكلمة.'},
  family:{en:'Eat only things from one group, like Fruits.',uz:'Faqat bitta guruhdagi narsalarni yeng, masalan Mevalar.',ru:'Ешь только предметы одной группы, например Фрукты.',ar:'كُل فقط ما ينتمي إلى مجموعة واحدة، مثل الفواكه.'},
  shape:{en:'Eat only the shapes or colours you are asked for.',uz:'Faqat soʻralgan shakl yoki rangni yeng.',ru:'Ешь только нужные фигуры или цвета.',ar:'كُل فقط الأشكال أو الألوان المطلوبة.'},
  zen:{en:'No walls, no score race. Just glide and eat dates.',uz:'Devor ham, poyga ham yoʻq. Shunchaki suzib, xurmo yeng.',ru:'Без стен и гонки за очками. Просто скользи и ешь финики.',ar:'بلا جدران ولا سباق نقاط. انزلق وكُل التمر فقط.'},
  duel:{en:'Two players, one screen: most dates in 90 seconds wins.',uz:'Ikki oʻyinchi, bitta ekran: 90 soniyada koʻproq xurmo yegan gʻolib.',ru:'Двое на одном экране: за 90 секунд побеждает тот, кто съест больше.',ar:'لاعبان على شاشة واحدة: يفوز من يأكل تمرًا أكثر في ٩٠ ثانية.'}},
 speedH:{en:'Speed',uz:'Tezlik',ru:'Скорость',ar:'السرعة'},palH:{en:'Colours',uz:'Ranglar',ru:'Цвета',ar:'الألوان'},
 pals:{olive:{en:'Olive',uz:'Zaytun',ru:'Оливковый',ar:'زيتوني'},sand:{en:'Sand',uz:'Qum',ru:'Песок',ar:'رملي'},teal:{en:'Teal',uz:'Feruza',ru:'Бирюза',ar:'فيروزي'},plum:{en:'Plum',uz:'Olxoʻri',ru:'Слива',ar:'برقوقي'},tile:{en:'Tile stars',uz:'Naqsh yulduzlar',ru:'Звёзды-узор',ar:'نجوم الزخرفة'}},
 worlds:[{en:'Garden',uz:'Bogʻ',ru:'Сад',ar:'الحديقة'},{en:'Courtyard',uz:'Hovli',ru:'Двор',ar:'الفناء'},{en:'Oasis',uz:'Voha',ru:'Оазис',ar:'الواحة'},{en:'Market',uz:'Bozor',ru:'Рынок',ar:'السوق'},{en:'Night',uz:'Tun',ru:'Ночь',ar:'الليل'},{en:'Mix',uz:'Aralash',ru:'Микс',ar:'خليط'}],
 eat:{en:'Eat {n} dates',uz:'{n} ta xurmo yeng',ru:'Съешь фиников: {n}',ar:'كُل {n} تمرات'},dates:{en:'Dates',uz:'Xurmo',ru:'Финики',ar:'تمر'},
 count1:{en:'Count up',uz:'Sanang',ru:'Считай по порядку',ar:'عُدّ بالترتيب'},countN:{en:'Count by {s}s',uz:'{s} talab sanang',ru:'Считай по {s}',ar:'عُدّ بخطوة {s}'},
 mathP:{en:'Eat the answer',uz:'Javobni yeng',ru:'Съешь ответ',ar:'كُل الإجابة'},spell:{en:'Spell the word',uz:'Soʻzni tuzing',ru:'Собери слово',ar:'تهجَّ الكلمة'},
 only:{en:'Collect only: {x}',uz:'Faqat: {x}',ru:'Собирай только: {x}',ar:'اجمع فقط: {x}'},
 fam:{fruit:{en:'Fruits',uz:'Mevalar',ru:'Фрукты',ar:'فواكه'},ride:{en:'Things that move',uz:'Transport',ru:'Транспорт',ar:'وسائل النقل'},toy:{en:'Toys',uz:'Oʻyinchoqlar',ru:'Игрушки',ar:'ألعاب'},nature:{en:'Plants',uz:'Oʻsimliklar',ru:'Растения',ar:'نباتات'},home:{en:'Building things',uz:'Qurilish',ru:'Дом и стройка',ar:'البناء'}},
 shp:{circle:{en:'circles',uz:'doiralar',ru:'круги',ar:'الدوائر'},square:{en:'squares',uz:'kvadratlar',ru:'квадраты',ar:'المربعات'},triangle:{en:'triangles',uz:'uchburchaklar',ru:'треугольники',ar:'المثلثات'},star:{en:'stars',uz:'yulduzlar',ru:'звёзды',ar:'النجوم'}},
 col:{red:{en:'red',uz:'qizil',ru:'красные',ar:'الحمراء'},blue:{en:'blue',uz:'koʻk',ru:'синие',ar:'الزرقاء'},gold:{en:'yellow',uz:'sariq',ru:'жёлтые',ar:'الصفراء'},green:{en:'green',uz:'yashil',ru:'зелёные',ar:'الخضراء'}},
 ones:{en:'{c} ones',uz:'{c}lari',ru:'{c}',ar:'{c}'},
 winTrail:{en:'Trail complete!',uz:'Yoʻl yakunlandi!',ru:'Тропа пройдена!',ar:'أكملت المسار!'},winLearn:{en:'Great thinking!',uz:'Zoʻr fikrladingiz!',ru:'Отлично подумал!',ar:'تفكير رائع!'},
 lose:{en:'Bump! You got {a} of {b}.',uz:'Toʻqnashdingiz! {b} tadan {a} ta.',ru:'Бум! {a} из {b}.',ar:'اصطدام! {a} من {b}.'},
 edgeF:{en:'You touched the edge rows!',uz:'Chekka qatorga tegdingiz!',ru:'Ты задел край!',ar:'لمست الصفوف الطرفية!'},timeUp:{en:'Time is up!',uz:'Vaqt tugadi!',ru:'Время вышло!',ar:'انتهى الوقت!'},
 dly:[{en:'Eat 15 dates without touching the edge rows',uz:'Chekka qatorlarga tegmasdan 15 ta xurmo yeng',ru:'Съешь 15 фиников, не касаясь краёв',ar:'كُل 15 تمرة دون لمس الصفوف الطرفية'},{en:'Grow to length 20',uz:'Uzunlikni 20 ga yetkazing',ru:'Вырасти до длины 20',ar:'اكبر حتى طول 20'},{en:'Collect 3 gold stars in one game',uz:'Bir oʻyinda 3 ta oltin yulduz yigʻing',ru:'Собери 3 золотые звезды за игру',ar:'اجمع 3 نجوم ذهبية في لعبة واحدة'},{en:'Eat 10 dates in under 60 seconds',uz:'60 soniyadan kam vaqtda 10 ta xurmo yeng',ru:'Съешь 10 фиников меньше чем за 60 секунд',ar:'كُل 10 تمرات في أقل من 60 ثانية'}],
 green:{en:'Green',uz:'Yashil',ru:'Зелёный',ar:'الأخضر'},goldP:{en:'Gold',uz:'Oltin',ru:'Золотой',ar:'الذهبي'},wins:{en:'{x} wins!',uz:'{x} gʻolib!',ru:'{x} побеждает!',ar:'فاز {x}!'},draw:{en:'It’s a draw!',uz:'Durang!',ru:'Ничья!',ar:'تعادل!'},
 duelH:{en:'Green: bottom pad or WASD. Gold: top pad or arrow keys. Most dates in 90 seconds wins.',uz:'Yashil: pastki tugmalar yoki WASD. Oltin: yuqori tugmalar yoki strelkalar. 90 soniyada koʻproq xurmo yegan gʻolib.',ru:'Зелёный: нижние кнопки или WASD. Золотой: верхние кнопки или стрелки. За 90 секунд побеждает тот, кто съест больше фиников.',ar:'الأخضر: الأزرار السفلية أو WASD. الذهبي: الأزرار العلوية أو الأسهم. يفوز من يأكل تمرًا أكثر في 90 ثانية.'},
 hint:{en:'Swipe, use the arrows below, or the arrow keys.',uz:'Ekranni suring, pastdagi strelkalarni yoki klaviaturani bosing.',ru:'Проведи пальцем, нажимай стрелки внизу или клавиши.',ar:'اسحب أو استخدم الأسهم بالأسفل أو مفاتيح الأسهم.'},
 relaxH:{en:'No bumps, no score race. Wind down slowly.',uz:'Toʻqnashuv ham, poyga ham yoʻq. Sekin dam oling.',ru:'Без столкновений и гонки за очками. Спокойно отдыхай.',ar:'بلا اصطدام ولا سباق نقاط. استرخِ بهدوء.'}};
AG('snake',{title:'Snake',desc:'Steer the snake to the dates. Learn numbers, sums and letters as you go.',run(ctx){
 const p=ctx.p,W=400,A=smArena(ctx,{W,H:W,mw:460}),g=(A.cv.style.direction='ltr',A.g),st=smSet(p,'snake'),lang=curLang(),pre=isPreReader(p),T=L4;
 const young=pre||(ctx.gentle!=null?!!ctx.gentle:(p.age!=null?p.age<8:(p.grade!=null&&p.grade<=2)));
 const cfg={mode:st.mode||'classic',speed:st.speed||(young?'gentle':'normal'),pal:st.pal||'olive'};
 const PAL={olive:['#26302A','#4E6B52',0],sand:['#5A4426','#C9A86A',15],teal:['#1F3B3A','#3E7F7A',40],plum:['#3A2A35','#7A5A70',70],tile:['#26302A','#4E6B52',100]};
 const LEARN=['number','math','letter','family','shape'];
 const FAM={fruit:['🍎','🍇','🍊','🍋','🍌','🍉'],ride:['🚐','🚆','✈'],toy:['⚽','🪁','🪀','🎈'],nature:['🌳','🌲','🌸','🌹','🍄'],home:['🏠','🚪','🧱','📦']};
 const SHC={red:'#C0453F',blue:'#3D6FB0',gold:'#E0B13C',green:'#4F8A4B'};
 const ABC={en:'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),uz:'A B D E F G H I J K L M N O P Q R S T U V X Y Z Oʻ Gʻ'.split(' '),ru:'АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЫЭЮЯ'.split(''),ar:'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('')};
 const gr=s=>{const a=[];for(const ch of s){if(/[ʻʼ']/.test(ch)&&a.length)a[a.length-1]+=ch;else a.push(ch)}return lang==='ar'?a:a.map(x=>x.toLocaleUpperCase())};
 const WORDS=VOCAB.filter(v=>v.p&&ART[String(v.p).replace(/\uFE0F/g,'')]&&v.p.indexOf('☀')<0&&v[lang]&&!/[\s-]/.test(v[lang])).map(v=>({p:v.p,w:v[lang],l:gr(v[lang])}));
 const SKILL={classic:'reflexes',daily:'reflexes',number:'counting',math:'arithmetic',letter:'spelling',family:'vocabulary',shape:'shapes'};
 let Z=null,parts=[],shake=0;const key=(x,y)=>x+','+y;
 const pk=a=>a[Math.floor(Math.random()*a.length)];
 const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 // ---------- menu ----------
 function menu(){Z=null;const dn=smDayN()%4,done=st.daily===smDay();
  const order=young?['classic','number','shape','letter','family','math','zen','duel']:['classic','math','letter','duel','number','family','shape','zen'];
  const MD=order.map(k=>({id:k,t:SN_T.modes[k],d:k==='duel'?SN_T.duelH:SN_T.mdesc[k]}));
  const m=A.menu(`<div class="smmenu${pre?' smbig':''}"><h3>${T(SN_T.pickH)}</h3>${actModes({modes:MD,cur:cfg.mode,big:pre})}
  <div id="spdw"><h3>${T(SN_T.speedH)}</h3><div class="smchips" data-g="speed">${['gentle','normal','swift'].map(k=>`<button data-v="${k}" class="${cfg.speed===k?'on':''}">${T(SN_T.speeds[k])}</button>`).join('')}</div><p class="small muted" id="spd" style="margin:4px 0 0"></p></div>
  <button class="btn pri" data-go style="min-height:56px">${smT('start')}</button>
  <details class="smmore"><summary>${T(SN_T.moreH)}</summary>
  <h3>${T(SN_T.palH)}</h3><div class="smchips" data-g="pal">${Object.keys(PAL).map(k=>{const lk=(p.stars||0)<PAL[k][2];return`<button data-v="${k}" class="${cfg.pal===k?'on':''}" ${lk?'disabled':''}><span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${PAL[k][1]};vertical-align:-2px"></span> ${T(SN_T.pals[k])}${lk?` 🔒${PAL[k][2]}★`:''}</button>`}).join('')}</div>
  <div class="smcard" style="margin-top:10px"><div><b>${smT('daily')}</b><br><span class="small">${T(SN_T.dly[dn])}</span>${done?`<br><span class="small muted">${smT('dailyDone')}</span>`:''}</div><button class="btn" data-daily>${smT('play')}</button></div></details></div>`);
  const desc=()=>{const nospd=cfg.mode==='zen'||cfg.mode==='duel';$('#spdw',m).hidden=nospd;$('#spd',m).textContent=T(SN_T.spdesc[cfg.speed]);$('[data-go]',m).textContent=smT('start')+(cfg.mode==='classic'?` · ${smT('level')} ${ctx.lvl} · ${T(SN_T.worlds[tier(ctx,6)])}`:'')};
  smChips(m,cfg,desc);actModesBind(m,{modes:MD,onPick:id=>{cfg.mode=id;desc()}});desc();
  $('[data-go]',m).onclick=()=>start(cfg.mode);$('[data-daily]',m).onclick=()=>start('daily')}
 A.onMenu=menu;
 // ---------- round setup ----------
 function mkSnake(y,x0,dir,cols){const body=[0,1,2].map(i=>[x0-dir[0]*i,y]);return{body,prev:body.map(c=>[...c]),dir,q:[],grow:0,stun:0,flash:0,bul:[],cols,pts:0}}
 function start(mode){st.mode=mode==='daily'?st.mode||cfg.mode:mode;st.speed=cfg.speed;st.pal=cfg.pal;save();
  const lv=ctx.lvl||1,w=tier(ctx,6),learn=LEARN.includes(mode),sp=mode==='zen'?'gentle':cfg.speed;
  const N=mode==='duel'||mode==='daily'?16:learn?10:[10,12,12,14,14,16][w];
  Z={m:mode,N,C:W/N,w:mode==='classic'?w:-1,learn,wrap:sp==='gentle'||mode==='zen'||mode==='duel',lives:mode==='zen'||mode==='duel'?99:sp==='gentle'?3:1,
   int:{gentle:.24,normal:.16,swift:.11}[sp]*(1-.015*tier(ctx,10)),min:{gentle:.17,normal:.09,swift:.07}[sp],acc:0,
   sn:[],food:[],gold:null,goldT:0,obs:new Set(),deco:{},water:null,gates:[],gateN:3,dates:0,score:0,goal:0,need:0,prog:0,t:0,hits:0,stars:0,ready:1,over:false,endT:0,eaten:[],pop:[],timer:mode==='duel'?90:0,played:false,dl:smDayN()%4,seq:0,step:1,q:null,famI:0,wi:0,li:0};
  const mid=N>>1;
  if(mode==='duel'){Z.sn=[mkSnake(N-4,4,[1,0],[PAL.olive[0],PAL.olive[1]]),mkSnake(3,N-5,[-1,0],['#5A4426','#D9A441'])]}
  else Z.sn=[mkSnake(mid,4,[1,0],[PAL[cfg.pal][0],PAL[cfg.pal][1]])];
  // obstacles for trail worlds
  if(mode==='classic'&&w>=1){const R=smRng(lv*7919+13),k=3+(lv-1)%5+(w>=5?2:0);
   for(let i=0;i<k*4&&Z.obs.size<k*2;i++){const x=1+Math.floor(R()*(N-2)),y=1+Math.floor(R()*(N-2)),hz=R()<.5,len=w===2||w===4?1:2;
    for(let j=0;j<len;j++){const cx=hz?x+j:x,cy=hz?y:y+j;if(cx<N-1&&cy<N-1&&Math.abs(cy-mid)>1&&!Z.obs.has(key(cx,cy))){Z.obs.add(key(cx,cy));Z.deco[key(cx,cy)]=w===2?'palm':w===4?'lamp':'stone'}}}
   if(w===2||w===5)Z.water={x:1,y:Math.max(1,mid-4),w:3,h:2,vx:1,t:0};
   if(w===3||w===5){const gx=N-3;for(let y=1;y<N-1;y++)if(Math.abs(y-mid)>1&&y%3===0)Z.gates.push([gx,y]);Z.gateN=3}}
  if(mode==='classic'){Z.goal=5+((lv-1)%5)*2+Math.max(0,w)}
  else if(mode==='daily')Z.goal=[15,0,0,10][Z.dl];
  if(learn){const t3=tier(ctx,3);Z.need=mode==='letter'?3+t3:8+t3*2;Z.step=mode==='number'?[1,2,5][Math.min(2,t3+(ctx.L>=2?1:0))]:1;Z.seq=Z.step;Z.famK=shuf(Object.keys(FAM));Z.words=shuf(WORDS.filter(x=>x.l.length<=3+t3*2&&x.l.length>=2)).slice(0,Z.need);if(Z.words.length<Z.need)Z.words=shuf(WORDS.slice()).slice(0,Z.need)}
  A.show();A.setScore(0);parts=[];
  $('#extra0',ctx.el).innerHTML=mode==='duel'?pad('p2'):'';$('#extra',ctx.el).innerHTML=pad('p1');bindPads();
  if(learn)nextQ();else{placeFood();if(mode==='duel')placeFood()}
  hud()}
 const pad=id=>`<div class="dpad ${pre?'dbig':''} ${id}">${id==='p2'?`<span></span><button data-p="1" data-k="0,-1" aria-label="up">↑</button><span></span><button data-p="1" data-k="-1,0" aria-label="left">←</button><button data-p="1" data-k="0,1" aria-label="down">↓</button><button data-p="1" data-k="1,0" aria-label="right">→</button>`:`<span></span><button data-p="0" data-k="0,-1" aria-label="up">↑</button><span></span><button data-p="0" data-k="-1,0" aria-label="left">←</button><button data-p="0" data-k="0,1" aria-label="down">↓</button><button data-p="0" data-k="1,0" aria-label="right">→</button>`}</div>`;
 const bindPads=()=>$$('.dpad button',ctx.el).forEach(b=>b.onpointerdown=e=>{e.preventDefault();turn(+b.dataset.p,b.dataset.k.split(',').map(Number))});
 function hud(){if(!Z)return;const m=Z.m,hearts=Z.lives<9?[...Array(Math.max(0,Z.lives))].map(()=>`<img class="smh" src="art/g-heart.webp" alt="♥">`).join(''):'';
  if(m==='classic')A.goal(`${T(SN_T.dates)} ${Z.dates}/${Z.goal} ${hearts}`);
  else if(m==='daily')A.goal(`${Z.dl===1?Z.sn[0].body.length+'/20':Z.dl===2?'★ '+Z.stars+'/3':Z.dates+'/'+Z.goal}${Z.dl===3?' · '+Math.max(0,60-Z.t|0)+'s':''} ${hearts}`);
  else if(m==='duel')A.goal(`${T(SN_T.green)} ${Z.sn[0].pts} · ${T(SN_T.goldP)} ${Z.sn[1].pts} · ${Math.max(0,Math.ceil(Z.timer))}s`);
  else if(m==='zen')A.goal(`${T(SN_T.dates)} ${Z.dates}`);
  else A.goal(`✓ ${Z.prog}/${Z.need} ${hearts}`);
  if(m==='classic')A.prompt(`${T(SN_T.worlds[Z.w])} · ${smFill(T(SN_T.eat),{n:Z.goal})}`);
  else if(m==='daily')A.prompt(`${smT('daily')}: ${T(SN_T.dly[Z.dl])}`);
  else if(m==='duel'||m==='zen')A.prompt('')}
 // ---------- cells ----------
 const onSnake=(c,skipTail)=>Z.sn.some(s=>s.body.some((b,i)=>b[0]===c[0]&&b[1]===c[1]&&!(skipTail===s&&i===s.body.length-1&&s.grow===0)));
 const gateShut=c=>Z.dates<Z.gateN&&Z.gates.some(q=>q[0]===c[0]&&q[1]===c[1]);
 const blocked=c=>Z.obs.has(key(c[0],c[1]))||gateShut(c);
 const used=c=>onSnake(c)||blocked(c)||Z.food.some(f=>f.c[0]===c[0]&&f.c[1]===c[1])||(Z.gold&&Z.gold.c[0]===c[0]&&Z.gold.c[1]===c[1])||Z.gates.some(q=>q[0]===c[0]&&q[1]===c[1]);
 function free(far){const N=Z.N,h=Z.sn[0].body[0],ok=c=>!used(c)&&(!far||Math.abs(c[0]-h[0])+Math.abs(c[1]-h[1])>2);
  for(let k=0;k<300;k++){const c=[rnd(0,N-1),rnd(0,N-1)];if(ok(c))return c}
  const all=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(ok([x,y]))all.push([x,y]);return all.length?pk(all):null}
 function placeFood(){const c=free(false);if(c)Z.food.push({c,kind:'date',ok:true,a:0})}
 // ---------- learning questions ----------
 function nextQ(){const m=Z.m,t3=tier(ctx,3),k=cfg.speed==='gentle'||young?3:4;let ans,opts=[],txt='',spk='';Z.food=[];
  if(m==='number'){ans=Z.seq;const s=Z.step;const set=new Set([ans]);[ans+1,ans-1,ans+s,ans-s,ans+2*s,ans+s+1].forEach(v=>{if(v>0&&set.size<k)set.add(v)});opts=[...set].map(v=>({v,ok:v===ans,kind:'num'}));
   const seen=[];for(let v=ans-s*3;v<ans;v+=s)if(v>0)seen.push(v);txt=`${s===1?T(SN_T.count1):smFill(T(SN_T.countN),{s})}: <b dir="ltr">${seen.join(', ')}${seen.length?', ':''}?</b>`;spk=s===1?T(SN_T.count1):smFill(T(SN_T.countN),{s})}
  else if(m==='math'){let a,b,op;if(ctx.L===0&&t3<2){a=rnd(1,4+t3*4);b=rnd(1,4+t3*4);ans=a+b;op='+'}else{const hi=[5,9,12][t3];a=rnd(2,hi);b=rnd(1,10);ans=a*b;op='×'}
   const set=new Set([ans]);shuf([ans+1,ans-1,ans+a,ans-a,ans+b,ans-b,ans+2,ans+10]).forEach(v=>{if(v>0&&set.size<k)set.add(v)});opts=[...set].map(v=>({v,ok:v===ans,kind:'num'}));
   txt=`${T(SN_T.mathP)}: <b dir="ltr">${a} ${op} ${b} = ?</b>`;spk=`${a} ${op==='+'?'+':'×'} ${b}`}
  else if(m==='letter'){const wd=Z.words[Z.wi%Z.words.length];ans=wd.l[Z.li];const ab=ABC[lang]||ABC.en;const set=new Set([ans]);shuf(ab.slice()).forEach(v=>{if(set.size<k&&v!==ans)set.add(v)});opts=[...set].map(v=>({v,ok:v===ans,kind:'let'}));
   txt=`${pic(wd.p)} <b ${lang==='ar'?'dir="rtl" lang="ar"':''} style="letter-spacing:4px">${wd.l.map((c,i)=>i<Z.li?esc(c):'_').join(lang==='ar'?'':' ')}</b>`;spk=wd.w;Z.word=wd}
  else if(m==='family'){const fk=Z.famK[Math.floor(Z.prog/4)%Z.famK.length];ans=pk(FAM[fk]);opts=[{v:ans,ok:true,kind:'img'}];const others=shuf(Object.keys(FAM).filter(x=>x!==fk));for(let i=0;opts.length<k;i++)opts.push({v:pk(FAM[others[i%others.length]]),ok:false,kind:'img'});
   txt=smFill(T(SN_T.only),{x:T(SN_T.fam[fk])});spk=txt}
  else if(m==='shape'){const shs=Object.keys(SN_T.shp),cls=Object.keys(SHC),lvl=t3;const ts=pk(shs),tc=pk(cls);
   const good=o=>lvl===0?o.sh===ts:lvl===1?o.cl===tc:o.sh===ts&&o.cl===tc;
   let x;do{x={sh:lvl===1?pk(shs):ts,cl:lvl===0?pk(cls):tc}}while(!good(x));opts=[{...x,ok:true,kind:'shape'}];
   let guard=0;while(opts.length<k&&guard++<200){const o={sh:pk(shs),cl:pk(cls)};if(!good(o))opts.push({...o,ok:false,kind:'shape'})}
   const cw=T(SN_T.col[tc]),sw=T(SN_T.shp[ts]);txt=smFill(T(SN_T.only),{x:lvl===0?sw:lvl===1?smFill(T(SN_T.ones),{c:cw}):(lang==='ar'?sw+' '+cw:cw+' '+sw)});spk=txt}
  Z.q={ans,expr:m==='math'?txt.replace(/<[^>]+>/g,'').split(': ').pop().replace(' = ?',''):''};shuf(opts).forEach(o=>{const c=free(true);if(c)Z.food.push({...o,c,a:0})});
  if(!Z.food.some(f=>f.ok)){const c=free(false);if(c)Z.food.push({...opts.find(o=>o.ok),c,a:0})}
  A.prompt(txt,spk);hud()}
 function eatLearn(sn,f){const m=Z.m;
  if(f.ok){Z.prog++;Z.score++;sn.grow++;sn.bul.push(0);A.setScore(Z.score);A.snd('good');A.vib();Z.pop.push({x:(f.c[0]+.5)*Z.C,y:f.c[1]*Z.C,t:.9,s:smT('right')});
   if(m==='letter'){A.say(f.v,lang);Z.li++;Z.prog--;if(Z.li>=Z.word.l.length){Z.prog++;Z.li=0;Z.wi++;setTimeout(()=>A.say(Z.word.w,lang),500)}}
   else if(m==='number'){Z.seq+=Z.step;if(young)A.say(f.v)}else if(m==='math'&&young)A.say(f.v);
   if(Z.prog>=Z.need){finish(true);return}nextQ()}
  else{Z.food=Z.food.filter(x=>x!==f);Z.pop.push({x:(f.c[0]+.5)*Z.C,y:f.c[1]*Z.C,t:1.6,s:Z.q&&Z.q.expr?`${f.v} ≠ ${Z.q.expr}`:smT('tryOther')});
   if(cfg.speed==='gentle'){A.snd('tap')}else{A.snd('bad');Z.hits++;if(sn.body.length>3){sn.body.pop();sn.prev.pop()}}
   const c=free(true);if(c)Z.food.push({...f,c,a:0});hud()}}
 // ---------- input ----------
 const turn=(i,d)=>{if(!Z||!A.running||A.paused||Z.over)return;const sn=Z.sn[Z.m==='duel'?i:0];if(!sn)return;const last=sn.q.length?sn.q[sn.q.length-1]:sn.dir;if(d[0]===-last[0]&&d[1]===-last[1]||d[0]===last[0]&&d[1]===last[1])return;if(sn.q.length<3)sn.q.push(d)};
 const keyH=e=>{if(!A.cv.isConnected){removeEventListener('keydown',keyH);return}if(!Z||!A.running)return;
  if(e.key==='Escape'||e.key==='p'){e.preventDefault();A.pause(!A.paused);return}
  const ar={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key],ws={w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]}[String(e.key).toLowerCase()];
  if(ar){e.preventDefault();turn(Z.m==='duel'?1:0,ar)}else if(ws){e.preventDefault();turn(0,ws)}};
 addEventListener('keydown',keyH);
 let sw=null;A.cv.onpointerdown=e=>{sw=A.pos(e);sw.i=Z&&Z.m==='duel'&&sw.y<W/2?1:0;try{A.cv.setPointerCapture(e.pointerId)}catch(_){}};
 A.cv.onpointermove=e=>{if(!sw)return;const q=A.pos(e),dx=q.x-sw.x,dy=q.y-sw.y;if(Math.hypot(dx,dy)>22){turn(sw.i,Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)]);sw={...q,i:sw.i}}};
 A.cv.onpointerup=A.cv.onpointercancel=()=>sw=null;
 // ---------- simulation ----------
 function safeDir(sn){const h=sn.body[0],d=sn.dir,opts=[d,[d[1],-d[0]],[-d[1],d[0]]];
  for(const o of opts){let n=[h[0]+o[0],h[1]+o[1]];if(Z.wrap)n=[(n[0]+Z.N)%Z.N,(n[1]+Z.N)%Z.N];if(n[0]>=0&&n[1]>=0&&n[0]<Z.N&&n[1]<Z.N&&!blocked(n)&&!onSnake(n,sn))return o}
  sn.body.reverse();sn.prev=sn.body.map(c=>[...c]);const a=sn.body[0],b=sn.body[1];return[Math.sign(a[0]-b[0])||1,Math.sign(a[1]-b[1])]}
 function hit(sn){const C=Z.C,h=sn.body[0];sn.q=[];burst(parts,(h[0]+.5)*C,(h[1]+.5)*C,'#9A9487',8,110);A.snd('bad');A.vib(40);shake=.15;
  if(Z.m==='duel'){sn.stun=1;sn.flash=1;sn.body=sn.body.slice(0,3);sn.prev=sn.body.map(c=>[...c]);sn.grow=0;sn.dir=safeDir(sn);return}
  Z.hits++;Z.lives--;hud();
  if(Z.lives>0){sn.stun=.9;sn.flash=.9;sn.dir=safeDir(sn);return}
  Z.endT=.7;Z.endMsg=smFill(T(SN_T.lose),{a:Z.learn?Z.prog:Z.m==='daily'&&Z.dl===1?sn.body.length:Z.m==='daily'&&Z.dl===2?Z.stars:Z.dates,b:Z.learn?Z.need:Z.m==='daily'&&Z.dl===1?20:Z.m==='daily'&&Z.dl===2?3:Z.goal})}
 function stepSn(sn){if(sn.stun>0)return;if(sn.q.length)sn.dir=sn.q.shift();const h=sn.body[0];let n=[h[0]+sn.dir[0],h[1]+sn.dir[1]];
  if(Z.wrap)n=[(n[0]+Z.N)%Z.N,(n[1]+Z.N)%Z.N];
  const out=n[0]<0||n[1]<0||n[0]>=Z.N||n[1]>=Z.N;
  if(out||blocked(n)||(Z.m!=='zen'&&onSnake(n,sn))){hit(sn);return}
  sn.prev=sn.body.map(c=>[...c]);sn.body.unshift(n);sn.bul=sn.bul.map(b=>b+1).filter(b=>b<sn.body.length);
  const C=Z.C,fi=Z.food.findIndex(f=>f.c[0]===n[0]&&f.c[1]===n[1]);
  if(fi>=0){const f=Z.food[fi];Z.eaten.push({x:(n[0]+.5)*C,y:(n[1]+.5)*C,t:.25,f});
   if(Z.learn)eatLearn(sn,f);
   else{Z.food.splice(fi,1);Z.dates++;Z.score++;sn.pts++;sn.grow++;sn.bul.push(0);A.setScore(Z.score);A.snd('pop');A.vib();burst(parts,(n[0]+.5)*C,(n[1]+.5)*C,'#8A5A2B',12,140);Z.pop.push({x:(n[0]+.5)*C,y:n[1]*C,t:.8,s:'+1'});
    placeFood();if(Z.m!=='zen'&&Z.m!=='duel')Z.int=Math.max(Z.min,Z.int-.003);
    if(Z.m==='classic'&&Z.dates%4===3&&!Z.gold||Z.m==='daily'&&Z.dl===2&&Z.dates%3===2&&!Z.gold){const c=free(true);if(c)Z.gold={c,t:6}}
    if(Z.m==='zen'&&!Z.played){Z.played=true;ctx.play('reflexes')}hud()}}
  else if(Z.gold&&Z.gold.c[0]===n[0]&&Z.gold.c[1]===n[1]){Z.score+=3;Z.stars++;sn.grow+=2;sn.bul.push(0);A.setScore(Z.score);A.snd('good');burst(parts,(n[0]+.5)*C,(n[1]+.5)*C,'#D9A441',16);Z.pop.push({x:(n[0]+.5)*C,y:n[1]*C,t:.8,s:'+3 ★'});Z.gold=null;hud()}
  if(sn.grow>0)sn.grow--;else sn.body.pop();
  if(sn.prev.length<sn.body.length)sn.prev.push([...sn.prev[sn.prev.length-1]]);
  if(Z.m==='daily'&&Z.dl===0&&(n[0]===0||n[1]===0||n[0]===Z.N-1||n[1]===Z.N-1)){Z.endT=.5;Z.endMsg=T(SN_T.edgeF)}
  checkGoal()}
 function checkGoal(){if(Z.over||Z.endT)return;const m=Z.m;
  if(m==='classic'&&Z.dates>=Z.goal)finish(true);
  else if(m==='daily'&&(Z.dl===0&&Z.dates>=15||Z.dl===1&&Z.sn[0].body.length>=20||Z.dl===2&&Z.stars>=3||Z.dl===3&&Z.dates>=10))finish(true)}
 function update(dt){if(!Z||Z.over)return;Z.t+=dt;
  for(const sn of Z.sn){if(sn.stun>0)sn.stun-=dt;if(sn.flash>0)sn.flash-=dt}
  if(Z.endT){Z.endT-=dt;if(Z.endT<=0){Z.endT=0;finish(false,Z.endMsg)}return}
  if(Z.ready>0){Z.ready-=dt;return}
  if(Z.gold){Z.gold.t-=dt;if(Z.gold.t<=0)Z.gold=null}
  if(Z.water){Z.water.t+=dt;if(Z.water.t>2){Z.water.t=0;Z.water.x+=Z.water.vx;if(Z.water.x<1||Z.water.x+Z.water.w>Z.N-1){Z.water.vx*=-1;Z.water.x+=2*Z.water.vx}}}
  if(Z.m==='duel'){Z.timer-=dt;if(Z.timer<=0){Z.timer=0;finish(true);return}if((Z.t|0)!==((Z.t-dt)|0))hud()}
  if(Z.m==='daily'&&Z.dl===3){if((Z.t|0)!==((Z.t-dt)|0))hud();if(Z.t>=60){Z.endMsg=T(SN_T.timeUp);finish(false,Z.endMsg);return}}
  const h=Z.sn[0].body[0],inW=Z.water&&h[0]>=Z.water.x&&h[0]<Z.water.x+Z.water.w&&h[1]>=Z.water.y&&h[1]<Z.water.y+Z.water.h;
  const iv=Z.int*(inW?1.5:1);Z.acc+=dt;
  while(Z.acc>=iv&&!Z.over&&!Z.endT){Z.acc-=iv;for(const sn of Z.sn)stepSn(sn)}}
 function finish(ok,msg){if(Z.over)return;Z.over=true;const m=Z.m,nb=m!=='duel'&&A.setBest(Z.score),skill=SKILL[m]||'reflexes';
  const replay=`<div class="smrow"><button class="btn pri" data-a>${smT('again')}</button><button class="btn" data-m>${smT('menu')}</button></div>`;
  const bind=ov=>{$('[data-a]',ov).onclick=e=>{e.stopPropagation();start(m)};$('[data-m]',ov).onclick=e=>{e.stopPropagation();menu()}};
  const played=()=>{if(!Z.played){Z.played=true;ctx.play(skill)}};
  if(m==='duel'){const a=Z.sn[0].pts,b=Z.sn[1].pts;played();A.snd('win');bind(A.box(`<p class="wt">${a===b?T(SN_T.draw):smFill(T(SN_T.wins),{x:T(a>b?SN_T.green:SN_T.goldP)})}</p><p style="font-size:20px;font-weight:800;margin:0">${a} – ${b}</p>${replay}`));return}
  if(ok){if(m==='daily'){if(st.daily===smDay()){played();A.snd('win');bind(A.box(`<p class="wt">${smT('dailyAgain')}</p>${replay}`));return}st.daily=smDay();save()}
   A.running=false;ctx.win(`${m==='classic'||m==='daily'?T(SN_T.winTrail):T(SN_T.winLearn)}${nb?' · '+smT('newBest'):''}`,Z.hits===0,()=>start(m),skill);return}
  A.running=false;
  if(pre||m==='zen'){played();bind(A.box(`<p class="wt">${smT('soft')}</p><p style="margin:0;font-weight:800">${smT('score')}: ${Z.score}</p>${replay}`));A.running=true;return}
  ctx.lose(msg||'',()=>start(m))}
 // ---------- drawing ----------
 function star8(x,y,r,col){g.fillStyle=col;g.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,rr=i%2?r*.55:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.fill()}
 function shape(x,y,r,sh,col){g.fillStyle=col;g.beginPath();if(sh==='circle')g.arc(x,y,r,0,7);else if(sh==='square')g.rect(x-r*.85,y-r*.85,r*1.7,r*1.7);else if(sh==='triangle'){g.moveTo(x,y-r);g.lineTo(x+r,y+r*.8);g.lineTo(x-r,y+r*.8)}else{for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}}g.closePath();g.fill()}
 function drawDate(x,y,s){const im=smImg('art/g-date.webp');if(im)g.drawImage(im,x-s/2,y-s/2,s,s);else{g.fillStyle='#7A4A22';g.beginPath();g.ellipse(x,y,s*.28,s*.4,.4,0,7);g.fill();g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.ellipse(x-s*.08,y-s*.12,s*.06,s*.14,.4,0,7);g.fill()}}
 function drawFood(f,sc=1){const C=Z.C,x=(f.c[0]+.5)*C,y=(f.c[1]+.5)*C+Math.sin(performance.now()/220+f.c[0])*1.2;
  if(f.kind==='date'){drawDate(x,y,C*.95*sc);return}
  g.save();g.translate(x,y);g.scale(sc,sc);g.fillStyle='#FBF7EC';g.strokeStyle='#B08D57';g.lineWidth=2;g.beginPath();g.roundRect?g.roundRect(-C*.45,-C*.45,C*.9,C*.9,8):g.rect(-C*.45,-C*.45,C*.9,C*.9);g.fill();g.stroke();
  if(f.kind==='num'||f.kind==='let'){g.fillStyle='#26302A';g.textAlign='center';g.textBaseline='middle';const s=String(f.v);g.font=`900 ${s.length>2?C*.38:C*.5}px Nunito Sans, sans-serif`;g.fillText(s,0,1);g.textBaseline='alphabetic'}
  else if(f.kind==='img'){const im=smStk(f.v);if(im)g.drawImage(im,-C*.4,-C*.4,C*.8,C*.8);else{g.font=`${C*.55}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(f.v,0,2);g.textBaseline='alphabetic'}}
  else if(f.kind==='shape')shape(0,0,C*.32,f.sh,SHC[f.cl]);
  g.restore()}
 function crescent(x,y,r,bg){g.fillStyle='#F3E2A9';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle=bg;g.beginPath();g.arc(x,y-r*.38,r*.86,0,7);g.fill()}// horns point UP
 function drawSnake(sn,t){const C=Z.C,N=Z.N;
  const pts=sn.body.map((c,i)=>{const pv=sn.prev[i]||c;if(Math.abs(pv[0]-c[0])>1||Math.abs(pv[1]-c[1])>1)return[(c[0]+.5)*C,(c[1]+.5)*C];return[(pv[0]+(c[0]-pv[0])*t+.5)*C,(pv[1]+(c[1]-pv[1])*t+.5)*C]});
  if(sn.flash>0&&Math.floor(sn.flash*10)%2)g.globalAlpha=.45;
  const path=()=>{g.beginPath();pts.forEach((q,i)=>{if(!i||Math.hypot(q[0]-pts[i-1][0],q[1]-pts[i-1][1])>C*1.5)g.moveTo(q[0],q[1]);else g.lineTo(q[0],q[1])})};
  g.lineCap='round';g.lineJoin='round';path();g.strokeStyle=sn.cols[0];g.lineWidth=C*.82;g.stroke();g.strokeStyle=sn.cols[1];g.lineWidth=C*.66;g.stroke();
  for(const b of sn.bul){const q=pts[b];if(q){g.fillStyle=sn.cols[1];g.beginPath();g.arc(q[0],q[1],C*.44,0,7);g.fill()}}
  if(cfg.pal==='tile'&&Z.m!=='duel')pts.forEach((q,i)=>{if(i&&i%2===0)star8(q[0],q[1],C*.2,'#D9A441')});
  g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=C*.18;g.beginPath();pts.forEach((q,i)=>{if(!i||Math.hypot(q[0]-pts[i-1][0],q[1]-pts[i-1][1])>C*1.5)g.moveTo(q[0]-2,q[1]-3);else g.lineTo(q[0]-2,q[1]-3)});g.stroke();
  const[hx,hy]=pts[0],d=sn.dir,a=Math.atan2(d[1],d[0]);g.save();g.translate(hx,hy);g.rotate(a);g.fillStyle=sn.cols[1];g.beginPath();g.ellipse(0,0,C*.5,C*.44,0,0,7);g.fill();
  // no face (product rule): a light chevron on the head shows which way the snake is going
  g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=Math.max(1.5,C*.09);g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(-C*.08,-C*.2);g.lineTo(C*.18,0);g.lineTo(-C*.08,C*.2);g.stroke();
  g.restore();g.globalAlpha=1}
 function draw(dt){g.clearRect(0,0,W,W);if(!Z)return;const N=Z.N,C=Z.C,night=Z.w===4,sn0=Z.sn[0];g.save();
  if(shake>0){shake-=dt;g.translate((Math.random()-.5)*8*shake,(Math.random()-.5)*8*shake)}
  if(Z.m!=='duel'&&!Z.endT)g.translate(sn0.dir[0]*1.5,sn0.dir[1]*1.5);
  const c1=night?'#2B3340':'#EEE7D3',c2=night?'#313A48':'#E5DCC3';
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){g.fillStyle=(x+y)%2?c2:c1;g.fillRect(x*C,y*C,C,C)}
  if(night)crescent(W-C*1.1,C*1.1,C*.6,c1);
  if(Z.water){const w=Z.water;g.fillStyle='rgba(80,140,185,.35)';g.fillRect(w.x*C,w.y*C,w.w*C,w.h*C)}
  for(const k of Z.obs){const[x,y]=k.split(',').map(Number),cx=(x+.5)*C,cy=(y+.5)*C,d=Z.deco[k];
   if(d==='palm'){g.fillStyle='#8A6B45';g.fillRect(cx-C*.07,cy-C*.1,C*.14,C*.5);g.fillStyle='#5B8A57';for(let i=0;i<5;i++){g.beginPath();g.ellipse(cx+Math.cos(i*1.25)*C*.18,cy-C*.15+Math.sin(i*1.25)*C*.1,C*.22,C*.08,i*1.25,0,7);g.fill()}}
   else if(d==='lamp'){const im=smImg('art/g-lamp.webp');g.fillStyle='rgba(242,200,90,.18)';g.beginPath();g.arc(cx,cy,C*.9,0,7);g.fill();if(im)g.drawImage(im,cx-C*.45,cy-C*.45,C*.9,C*.9);else{g.fillStyle='#E2B33C';g.fillRect(cx-C*.22,cy-C*.3,C*.44,C*.6)}}
   else{g.fillStyle='#A39579';g.beginPath();g.roundRect?g.roundRect(x*C+2,y*C+2,C-4,C-4,6):g.rect(x*C+2,y*C+2,C-4,C-4);g.fill();g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x*C+5,y*C+5,C-10,4)}}
  for(const q of Z.gates){const shut=Z.dates<Z.gateN,x=q[0]*C,y=q[1]*C;g.strokeStyle=shut?'#7A5A33':'rgba(122,90,51,.3)';g.lineWidth=3;g.strokeRect(x+3,y+3,C-6,C-6);if(shut){g.beginPath();g.moveTo(x+C/2,y+3);g.lineTo(x+C/2,y+C-3);g.stroke()}}
  g.strokeStyle='#B08D57';g.lineWidth=4;g.strokeRect(2,2,W-4,W-4);
  Z.food.forEach(f=>{f.a=Math.min(1,f.a+dt*5);drawFood(f,.4+.6*f.a)});
  for(let i=Z.eaten.length-1;i>=0;i--){const e=Z.eaten[i];e.t-=dt;if(e.t<=0){Z.eaten.splice(i,1);continue}g.globalAlpha=e.t*4;if(e.f.kind==='date')drawDate(e.x,e.y,C*e.t*3.6);g.globalAlpha=1}
  if(Z.gold){const c=Z.gold.c,pul=1+Math.sin(performance.now()/120)*.08,im=smImg('art/g-star.webp');g.save();g.translate((c[0]+.5)*C,(c[1]+.5)*C);g.scale(pul,pul);if(Z.gold.t<1.5)g.globalAlpha=.5+.5*Math.sin(performance.now()/60);
   if(im)g.drawImage(im,-C*.45,-C*.45,C*.9,C*.9);else{g.fillStyle='#D9A441';g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?C*.18:C*.42;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill()}g.restore()}
  const t=Z.endT||Z.over?1:Math.min(1,Z.acc/Z.int);Z.sn.forEach(sn=>drawSnake(sn,sn.stun>0?1:t));
  drawParts(g,parts,dt,200);
  for(let i=Z.pop.length-1;i>=0;i--){const q=Z.pop[i];q.t-=dt;if(q.t<=0){Z.pop.splice(i,1);continue}g.globalAlpha=Math.min(1,q.t*2);g.fillStyle=night?'#F3E2A9':'#313B33';g.font='800 16px Nunito Sans, sans-serif';g.textAlign='center';g.fillText(q.s,Math.max(50,Math.min(W-50,q.x)),Math.max(18,q.y-(1-q.t)*26));g.globalAlpha=1}
  if(Z.ready>0&&!Z.over){g.fillStyle='rgba(27,32,28,.55)';g.font='900 30px Nunito Sans, sans-serif';g.textAlign='center';g.fillText(smT('ready'),W/2,W/2-40)}
  if(Z.m==='duel'){g.fillStyle='rgba(27,32,28,.6)';g.font='900 18px Nunito Sans, sans-serif';g.textAlign='center';g.fillText(Math.ceil(Z.timer)+'s',W/2,22)}
  g.restore()}
 A.loop(update,draw);menu();
}});
