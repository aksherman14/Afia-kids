// ================= ARCHERY (g/archery.js) =================
// Shared mini-arena for Archery + Tower Stack: own HUD (4 languages), mode tabs, pause, per-profile sound,
// no auto-logging — rounds end through ctx.win / ctx.lose / ctx.play (see reviews/BUILD.md).
const SKT={best:{en:'Best',uz:'Rekord',ru:'Рекорд',ar:'الأفضل'},pause:{en:'Pause',uz:'Pauza',ru:'Пауза',ar:'إيقاف مؤقت'},paused:{en:'Paused',uz:'Pauza',ru:'Пауза',ar:'متوقف'},
 resume:{en:'Tap to continue',uz:'Davom etish uchun bosing',ru:'Нажми, чтобы продолжить',ar:'اضغط للمتابعة'},son:{en:'Sound on',uz:'Ovoz yoniq',ru:'Звук вкл.',ar:'الصوت يعمل'},soff:{en:'Sound off',uz:'Ovoz oʻchiq',ru:'Звук выкл.',ar:'الصوت مطفأ'},
 start:{en:'Tap to start',uz:'Boshlash uchun bosing',ru:'Нажми, чтобы начать',ar:'اضغط للبدء'},again:{en:'Play again',uz:'Yana oʻynash',ru:'Играть ещё',ar:'العب مرة أخرى'},
 good:{en:'Good try! Let’s go again.',uz:'Yaxshi urinish! Yana bir bor.',ru:'Хорошая попытка! Давай ещё раз.',ar:'محاولة جيدة! هيا مرة أخرى.'},nb:{en:'New best!',uz:'Yangi rekord!',ru:'Новый рекорд!',ar:'رقم قياسي جديد!'},
 listen:{en:'Read it to me',uz:'Menga oʻqib ber',ru:'Прочитай мне',ar:'اقرأه لي'},submit:{en:'Submit',uz:'Javob berish',ru:'Ответить',ar:'أرسل'},right:{en:'Right!',uz:'Toʻgʻri!',ru:'Верно!',ar:'صحيح!'},
 ans:{en:'The answer is',uz:'Toʻgʻri javob',ru:'Правильный ответ',ar:'الجواب الصحيح'},next:{en:'Next',uz:'Keyingi',ru:'Дальше',ar:'التالي'},star:{en:'Star at',uz:'Yulduz:',ru:'Звезда за',ar:'نجمة عند'},
 practice:{en:'Practice round (no star)',uz:'Mashq raundi (yulduzsiz)',ru:'Тренировка (без звезды)',ar:'جولة تدريب (بلا نجمة)'}};
const skAr=()=>curLang()==='ar'?' dir="rtl" lang="ar"':'';
const skSay=(ctx,o)=>{try{if(isPreReader(ctx.p))say(typeof o==='string'?o:L4(o),curLang())}catch(e){}};
function skArena(ctx,{W,H,mw,modes,mode,onMode,key}){
 const p=ctx.p,el=ctx.el,pre=isPreReader(p);p.best=p.best||{};SFX.on=p.gsnd!==false;ctx.busy=false;
 el.innerHTML=`${modes.length>1?`<div class="skm"${skAr()}>${actModes({modes,cur:mode,big:pre})}</div>`:''}
 <div class="hud"${skAr()}><span class="pill"><span id="scl"></span> <b id="sc">0</b></span><span class="pill">${esc(L4(SKT.best))} <b id="bs">${p.best[key]||0}</b></span><span class="small muted" id="gl"></span><span style="display:flex;gap:6px"><button class="btn sm" id="pz">${esc(L4(SKT.pause))}</button>${p.muted?'':'<button class="btn sm" id="snd"></button>'}</span></div>
 <div id="tsk"${skAr()}></div><div class="arena" style="--mw:${mw}px"><canvas></canvas><div class="ov" id="ov"></div></div><div id="extra" style="margin-top:10px"${skAr()}></div>`;
 actModesBind(el,{modes,instant:true,onPick:id=>{if(id!==mode)onMode(id)}});
 const snd=$('#snd',el),sl=()=>{if(snd)snd.textContent=L4(SFX.on?SKT.son:SKT.soff)};sl();
 if(snd)snd.onclick=()=>{SFX.on=!SFX.on;p.gsnd=SFX.on;save();sl()};
 const cv=$('canvas',el),g=cv.getContext('2d');let timers=[],keyF=null;
 const fit=()=>{const dpr=Math.min(3,window.devicePixelRatio||1);const w=cv.clientWidth||W;cv.width=Math.round(w*dpr);cv.height=Math.round(w*H/W*dpr);cv.style.height=(w*H/W)+'px';g.setTransform(cv.width/W,0,0,cv.height/H,0,0)};
 fit();const ro=new ResizeObserver(fit);ro.observe(cv);
 const vis=()=>{if(document.hidden&&A.running&&!A.paused)A.pause(true)};document.addEventListener('visibilitychange',vis);
 const keyH=e=>{if(!cv.isConnected){gone();return}if(keyF)keyF(e)};addEventListener('keydown',keyH);
 const gone=()=>{ro.disconnect();document.removeEventListener('visibilitychange',vis);removeEventListener('keydown',keyH);timers.forEach(clearTimeout);timers=[]};
 const A={cv,g,W,H,running:false,paused:false,failed:false,pre,
  setScore(s,lbl){$('#sc',el).textContent=s;if(lbl!=null)$('#scl',el).textContent=lbl},
  goal(t){$('#gl',el).textContent=t},
  task(html){$('#tsk',el).innerHTML=html},
  extra(html){$('#extra',el).innerHTML=html},
  best(v){const b=p.best[key]||0;if(v>b){p.best[key]=v;$('#bs',el).textContent=v;return b>0}return false},
  pos(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H}},
  live(){return A.running&&!A.paused},
  key(f){keyF=f},
  after(ms,f){const t=setTimeout(()=>{timers=timers.filter(x=>x!==t);if(cv.isConnected)f()},ms);timers.push(t);return t},
  clear(){timers.forEach(clearTimeout);timers=[]},
  ov(html,onTap){const o=$('#ov',el);o.style.display='';o.innerHTML=`<div class="winbox"${skAr()}>${html}</div>`;o.onclick=onTap?e=>{if(e.target.closest('button,input,label,select'))return;onTap()}:null;return o},
  hide(){const o=$('#ov',el);o.style.display='none';o.onclick=null},
  open(hint,fn){A.running=false;A.ov(`<h3>${esc(L4(SKT.start))}</h3><p class="muted small" style="margin:0">${esc(L4(hint))}</p>`,()=>{A.hide();A.running=true;sfx('tap');fn&&fn()});skSay(ctx,hint)},
  pause(on){if(on===A.paused||!A.running&&on)return;A.paused=on;$('#pz',el).textContent=L4(on?SKT.paused:SKT.pause);if(on)A.ov(`<h3>${esc(L4(SKT.paused))}</h3><p class="muted small" style="margin:0">${esc(L4(SKT.resume))}</p>`,()=>A.pause(false));else A.hide()},
  loop(step){let last=performance.now();const f=t=>{if(!cv.isConnected){gone();return}const dt=Math.min(.04,(t-last)/1000);last=t;if(!document.hidden)step(dt);requestAnimationFrame(f)};requestAnimationFrame(f)},
  // end of a round: graded success → ctx.win; graded miss → ctx.lose (pre-readers get a soft box instead); free play → ctx.play
  finish({ok,graded=true,msg,skill,next,extra=''}){A.running=false;A.clear();const nx=()=>{A.running=true;next()};
   if(graded&&ok){ctx.win(msg,!A.failed,()=>{A.failed=false;nx()},skill);return}
   if(graded&&!pre){A.failed=true;ctx.lose(msg,nx);return}
   ctx.play(skill);const o=A.ov(`<p class="wt">${esc(graded?L4(SKT.good):msg)}</p>${graded?`<p class="muted small">${esc(msg)}</p>`:''}${extra}<button class="btn pri" style="min-height:${pre?72:44}px;margin-top:6px">${esc(L4(SKT.again))}</button>`,null);
   if(graded)skSay(ctx,SKT.good);$('button.pri',o).onclick=e=>{e.stopPropagation();A.hide();A.running=true;next()}}};
 $('#pz',el).onclick=()=>{if(A.running)A.pause(!A.paused)};
 return A;
}
// A tiny question card that follows the test rules: read-it-to-me, tap = speak + select, Submit grades.
function skAsk(A,{q,opts,r,ex,onDone}){
 const lang=curLang();let sel=-1;
 A.task(`<div class="card" style="margin:0 0 10px;padding:12px"><p style="margin:0 0 8px;font-weight:800">${esc(q)} ${sayBtn(q,lang,L4(SKT.listen))}</p>
 <div class="skopts" style="display:flex;flex-wrap:wrap;gap:8px">${opts.map((o,i)=>`<button class="btn" data-o="${i}" style="min-height:${A.pre?72:52}px;min-width:72px;font-size:18px">${esc(o)}</button>`).join('')}</div>
 <div class="row" style="margin-top:8px;gap:8px;align-items:center"><button class="btn pri" id="sksub" disabled>${esc(L4(SKT.submit))}</button><span id="skfb" class="small"></span></div></div>`);
 const box=$('#tsk',A.cv.closest('.stage')||document);
 $$('[data-o]',box).forEach(b=>b.onclick=()=>{sel=+b.dataset.o;say(opts[sel],lang);$$('[data-o]',box).forEach(x=>x.classList.toggle('pri',x===b));$('#sksub',box).disabled=false});
 $('#sksub',box).onclick=()=>{if(sel<0)return;const ok=sel===r;sfx(ok?'good':'bad');$$('[data-o]',box).forEach(x=>x.disabled=true);
  $('#skfb',box).innerHTML=`<b>${esc(ok?L4(SKT.right):L4(SKT.ans)+': '+opts[r])}</b>${ex?' — '+esc(ex):''}`;
  const sb=$('#sksub',box);sb.textContent=L4(SKT.next);sb.onclick=()=>onDone(ok,true);onDone(ok,false)}}

const ARC={
 mode:{little:{en:'Little Archer',uz:'Kichik kamonchi',ru:'Юный лучник',ar:'الرامي الصغير'},range:{en:'Range Path',uz:'Mashq yoʻli',ru:'Путь стрелка',ar:'مسار الرماية'},
  number:{en:'Number Target',uz:'Raqamli nishon',ru:'Числовая мишень',ar:'هدف الأرقام'},angle:{en:'Angle Lab',uz:'Burchak laboratoriyasi',ru:'Лаборатория углов',ar:'مختبر الزوايا'},
  lantern:{en:'Lantern Pop',uz:'Fonuslar',ru:'Фонарики',ar:'فرقعة الفوانيس'},flight:{en:'Flight Shot',uz:'Uzoqqa otish',ru:'Дальний выстрел',ar:'الرمي البعيد'},family:{en:'Family Match',uz:'Oilaviy bellashuv',ru:'Семейный матч',ar:'مباراة العائلة'}},
 md:{little:{en:'Easy: just tap when the green sight is on the gold.',uz:'Oson: yashil nishoncha oltin markazda boʻlganda bosing.',ru:'Легко: нажми, когда зелёный прицел на золотом центре.',ar:'سهل: اضغط عندما يكون المؤشّر الأخضر على المركز الذهبي.'},
  range:{en:'Shoot 6 arrows at the target. Score points to earn a star.',uz:'Nishonga 6 ta oʻq oting. Yulduz uchun ochko toʻplang.',ru:'6 стрел в мишень. Набери очки на звезду.',ar:'ارمِ ٦ أسهم على الهدف واجمع النقاط لتربح نجمة.'},
  number:{en:'The rings have numbers. Hit the ones the task asks for.',uz:'Halqalarda sonlar bor. Topshiriq soʻragan songa tegizing.',ru:'На кольцах числа. Попадай в те, что просит задание.',ar:'على الحلقات أعداد. أصب العدد الذي تطلبه المهمة.'},
  angle:{en:'Science: pick an angle and power, guess where the arrow lands.',uz:'Fan: burchak va kuchni tanlang, oʻq qayerga tushishini taxmin qiling.',ru:'Наука: выбери угол и силу, угадай, куда упадёт стрела.',ar:'علوم: اختر الزاوية والقوة وتوقّع أين يسقط السهم.'},
  lantern:{en:'Pop 5 swinging lanterns with 8 arrows before time runs out.',uz:'Vaqt tugaguncha 8 ta oʻq bilan 5 ta tebranuvchi fonusni yoring.',ru:'Лопни 5 качающихся фонариков 8 стрелами, пока идёт время.',ar:'افرقع ٥ فوانيس متأرجحة بثمانية أسهم قبل انتهاء الوقت.'},
  flight:{en:'No target: 3 arrows, shoot as far as you can.',uz:'Nishonsiz: 3 ta oʻq, iloji boricha uzoqqa oting.',ru:'Без мишени: 3 стрелы, стреляй как можно дальше.',ar:'بلا هدف: ٣ أسهم، ارمِ أبعد ما تستطيع.'},
  family:{en:'2–4 players take turns on one device. Same target, same wind.',uz:'2–4 oʻyinchi bitta qurilmada navbat bilan otadi. Nishon va shamol bir xil.',ru:'2–4 игрока по очереди на одном устройстве. Мишень и ветер одинаковые.',ar:'من ٢ إلى ٤ لاعبين يتناوبون على جهاز واحد. الهدف والريح نفسهما.'}},
 hint:{little:{en:'Watch the green sight. Tap when it is on the gold!',uz:'Yashil nishonchaga qarang. U oltin markazda boʻlganda bosing!',ru:'Следи за зелёным прицелом. Нажми, когда он на золотом центре!',ar:'راقب المؤشّر الأخضر. اضغط عندما يكون على المركز الذهبي!'},
  range:{en:'Drag back anywhere to pull the bow, then let go. All 6 arrows stay in the target.',uz:'Kamonni tortish uchun orqaga suring, keyin qoʻyib yuboring. 6 ta oʻq ham nishonda qoladi.',ru:'Потяни назад, чтобы натянуть лук, и отпусти. Все 6 стрел остаются в мишени.',ar:'اسحب للخلف لشدّ القوس ثم اترك. تبقى الأسهم الستة في الهدف.'},
  number:{en:'Read the task, then aim for the right numbers.',uz:'Topshiriqni oʻqing, keyin kerakli sonlarni nishonga oling.',ru:'Прочитай задание и целься в нужные числа.',ar:'اقرأ المهمة ثم صوّب نحو الأعداد الصحيحة.'},
  angle:{en:'Choose an angle and power, guess where the arrow lands, then watch it fly.',uz:'Burchak va kuchni tanlang, oʻq qayerga tushishini taxmin qiling va kuzating.',ru:'Выбери угол и силу, угадай, куда упадёт стрела, и посмотри.',ar:'اختر الزاوية والقوة، وتوقّع أين يسقط السهم، ثم شاهد.'},
  lantern:{en:'Pop all 5 lanterns with 8 arrows before the time runs out.',uz:'Vaqt tugaguncha 8 ta oʻq bilan 5 ta fonusni yorib yuboring.',ru:'Лопни все 5 фонариков восемью стрелами, пока не кончилось время.',ar:'افرقع الفوانيس الخمسة بثمانية أسهم قبل انتهاء الوقت.'},
  flight:{en:'No target — shoot as far as you can. You have 3 arrows.',uz:'Nishon yoʻq — iloji boricha uzoqqa oting. 3 ta oʻqingiz bor.',ru:'Без мишени — стреляй как можно дальше. У тебя 3 стрелы.',ar:'لا هدف — ارمِ أبعد ما تستطيع. لديك ٣ أسهم.'},
  family:{en:'Pass the device: each player shoots 6 arrows at the same target in the same wind.',uz:'Qurilmani uzating: har bir oʻyinchi bir xil shamolda bitta nishonga 6 ta oʻq otadi.',ru:'Передавайте устройство: каждый стреляет 6 стрел в ту же мишень при том же ветре.',ar:'مرّروا الجهاز: يرمي كل لاعب ٦ أسهم على الهدف نفسه وفي الريح نفسها.'}},
 ranges:[{en:'Garden Butts',uz:'Bogʻ nishoni',ru:'Садовое стрельбище',ar:'ميدان الحديقة'},{en:'Orchard',uz:'Mevali bogʻ',ru:'Фруктовый сад',ar:'البستان'},{en:'Windy Hills',uz:'Shamolli tepaliklar',ru:'Ветреные холмы',ar:'التلال العاصفة'},{en:'Moving Mark',uz:'Harakatlanuvchi nishon',ru:'Движущаяся мишень',ar:'الهدف المتحرك'},{en:'Desert Long Range',uz:'Choʻldagi uzoq masofa',ru:'Пустынная дальняя дистанция',ar:'المدى البعيد في الصحراء'}],
 badges:[{en:'Bronze',uz:'Bronza',ru:'Бронза',ar:'برونزي'},{en:'Silver',uz:'Kumush',ru:'Серебро',ar:'فضي'},{en:'Gold',uz:'Oltin',ru:'Золото',ar:'ذهبي'},{en:'Brass Bow',uz:'Jez kamon',ru:'Латунный лук',ar:'القوس النحاسي'},{en:'Master',uz:'Usta',ru:'Мастер',ar:'المتمكّن'}],
 pts:{en:'Points',uz:'Ochko',ru:'Очки',ar:'النقاط'},arrow:{en:'Arrow',uz:'Oʻq',ru:'Стрела',ar:'السهم'},miss:{en:'Miss',uz:'Tegmadi',ru:'Мимо',ar:'أخطأ'},bull:{en:'BULLSEYE',uz:'MARKAZ',ru:'В ЯБЛОЧКО',ar:'في المركز'},
 pull:{en:'Pull further!',uz:'Koʻproq torting!',ru:'Тяни сильнее!',ar:'اسحب أكثر!'},wind:{en:'Wind',uz:'Shamol',ru:'Ветер',ar:'الريح'},calm:{en:'No wind',uz:'Shamol yoʻq',ru:'Без ветра',ar:'لا ريح'},
 need:{en:'Points for a star:',uz:'Yulduz uchun ochko:',ru:'Очков для звезды:',ar:'نقاط النجمة:'},great:{en:'Great shooting!',uz:'Ajoyib otish!',ru:'Отличная стрельба!',ar:'رمي رائع!'},
 learn:{en:'Learn about archery',uz:'Kamondan otish haqida',ru:'Узнать о стрельбе из лука',ar:'تعرّف على الرماية'},
 today:{en:'Today’s challenge',uz:'Bugungi sinov',ru:'Задание дня',ar:'تحدّي اليوم'},done:{en:'done!',uz:'bajarildi!',ru:'выполнено!',ar:'أُنجز!'},
 ch:[{en:'3 golds (9 or 10) in a row',uz:'Ketma-ket 3 ta oltin (9 yoki 10)',ru:'3 «золота» (9 или 10) подряд',ar:'٣ إصابات ذهبية (٩ أو ١٠) متتالية'},{en:'Hit with all 6 arrows — no misses',uz:'6 ta oʻqning hammasi tegsin — xatosiz',ru:'Попади всеми 6 стрелами — без промахов',ar:'أصب بالأسهم الستة — بلا خطأ'},
  {en:'Score exactly 40',uz:'Roppa-rosa 40 ochko toʻplang',ru:'Набери ровно 40',ar:'احصل على ٤٠ بالضبط'},{en:'Low arc: hit 4 times with the bow under 20°',uz:'Past yoy: 20° dan past burchakda 4 marta tegizing',ru:'Низкая дуга: 4 попадания с углом меньше 20°',ar:'قوس منخفض: أصب ٤ مرات بزاوية أقل من ٢٠°'}],
 tasks:{even:{en:'Hit an even number',uz:'Juft songa tegizing',ru:'Попади в чётное число',ar:'أصب عددًا زوجيًا'},odd:{en:'Hit an odd number',uz:'Toq songa tegizing',ru:'Попади в нечётное число',ar:'أصب عددًا فرديًا'},
  big:n=>({en:`Hit a number bigger than ${n}`,uz:`${n} dan katta songa tegizing`,ru:`Попади в число больше ${n}`,ar:`أصب عددًا أكبر من ${n}`}),
  sum:n=>({en:`Make ${n} with 2 arrows (add them)`,uz:`2 ta oʻq bilan ${n} hosil qiling (qoʻshing)`,ru:`Набери ${n} двумя стрелами (сложи)`,ar:`كوّن ${n} بسهمين (بالجمع)`}),
  mul:n=>({en:`Make ${n}: first arrow × second arrow`,uz:`${n} hosil qiling: birinchi oʻq × ikkinchi oʻq`,ru:`Набери ${n}: первая стрела × вторая`,ar:`كوّن ${n}: السهم الأول × السهم الثاني`})},
 taskN:{en:'Task',uz:'Topshiriq',ru:'Задание',ar:'المهمة'},solved:{en:'tasks solved',uz:'ta topshiriq bajarildi',ru:'заданий решено',ar:'مهام مُنجزة'},
 lanterns:{en:'Lanterns',uz:'Fonuslar',ru:'Фонарики',ar:'الفوانيس'},time:{en:'Time',uz:'Vaqt',ru:'Время',ar:'الوقت'},arrowsLeft:{en:'arrows left',uz:'ta oʻq qoldi',ru:'стрел осталось',ar:'أسهم متبقية'},
 allPopped:{en:'All lanterns popped!',uz:'Hamma fonuslar yorildi!',ru:'Все фонарики лопнули!',ar:'فرقعت كل الفوانيس!'},somePopped:{en:'lanterns popped',uz:'ta fonus yorildi',ru:'фонариков лопнуло',ar:'فوانيس فُرقعت'},
 far:{en:'Longest shot',uz:'Eng uzoq otish',ru:'Самый дальний выстрел',ar:'أبعد رمية'},goalD:{en:'Star at',uz:'Yulduz:',ru:'Звезда за',ar:'نجمة عند'},
 okm:{en:'In Istanbul, Ottoman archers trained at Okmeydanı, “the Arrow Field”. Stone markers were set up there to remember the longest shots.',uz:'Istanbulda usmonli kamonchilar Okmeydanı — “Oʻq maydoni”da mashq qilishgan. U yerda eng uzoq otishlarni eslab qolish uchun tosh belgilar qoʻyilgan.',ru:'В Стамбуле османские лучники тренировались на Окмейданы — «Поле стрел». Там ставили каменные знаки в память о самых дальних выстрелах.',ar:'في إسطنبول تدرّب الرماة العثمانيون في «أوق ميداني» أي ميدان السهام، ونُصبت فيه علامات حجرية لتخليد أبعد الرميات.'},
 angleQ:(a,pw)=>({en:`Angle ${a}°, power ${pw}%. Where will the arrow land?`,uz:`Burchak ${a}°, kuch ${pw}%. Oʻq qayerga tushadi?`,ru:`Угол ${a}°, сила ${pw}%. Куда упадёт стрела?`,ar:`الزاوية ${a}°، القوة ${pw}%. أين سيسقط السهم؟`}),
 bestQ:{en:'Same power, no wind. Which angle sends the arrow farthest?',uz:'Kuch bir xil, shamol yoʻq. Qaysi burchakda oʻq eng uzoqqa uchadi?',ru:'Сила одинаковая, ветра нет. При каком угле стрела улетит дальше всего?',ar:'القوة نفسها ولا ريح. أي زاوية ترسل السهم أبعد؟'},
 bestEx:{en:'45° goes farthest. 30° and 60° land at the same place!',uz:'45° eng uzoqqa uchiradi. 30° va 60° bir joyga tushadi!',ru:'Дальше всего — 45°. А 30° и 60° падают в одно место!',ar:'٤٥° هي الأبعد. و٣٠° و٦٠° تسقطان في المكان نفسه!'},
 pickA:{en:'Angle',uz:'Burchak',ru:'Угол',ar:'الزاوية'},pickP:{en:'Power',uz:'Kuch',ru:'Сила',ar:'القوة'},landed:{en:'It landed at',uz:'Oʻq tushgan joy:',ru:'Стрела упала на',ar:'سقط السهم عند'},
 formula:{en:'Distance = v² × sin(2 × angle) ÷ g',uz:'Masofa = v² × sin(2 × burchak) ÷ g',ru:'Дальность = v² × sin(2 × угол) ÷ g',ar:'المسافة = v² × جا(٢ × الزاوية) ÷ g'},
 right:{en:'right predictions',uz:'ta toʻgʻri taxmin',ru:'верных прогнозов',ar:'توقعات صحيحة'},
 players:{en:'How many players?',uz:'Necha oʻyinchi?',ru:'Сколько игроков?',ar:'كم عدد اللاعبين؟'},player:{en:'Player',uz:'Oʻyinchi',ru:'Игрок',ar:'اللاعب'},
 turn:{en:'your turn! Pass the device and tap to start.',uz:'sizning navbatingiz! Qurilmani uzating va boshlash uchun bosing.',ru:'твой ход! Передай устройство и нажми, чтобы начать.',ar:'دورك! مرّر الجهاز واضغط للبدء.'},
 top:{en:'Top score',uz:'Eng yuqori ochko',ru:'Лучший результат',ar:'أعلى نتيجة'},well:{en:'Masha’Allah — everyone shot well!',uz:'Mashaalloh — hamma yaxshi otdi!',ru:'Машааллах — все стреляли отлично!',ar:'ما شاء الله — الجميع رمى جيدًا!'},
 facts:[{en:'The Prophet ﷺ said: “Indeed, strength is in shooting.” (Sahih Muslim 1917)',uz:'Paygʻambarimiz ﷺ: “Bilingki, kuch — otishdadir”, dedilar. (Sahih Muslim, 1917)',ru:'Пророк ﷺ сказал: «Поистине, сила — в стрельбе». (Сахих Муслим, 1917)',ar:'قال النبي ﷺ: «أَلَا إِنَّ الْقُوَّةَ الرَّمْيُ» (صحيح مسلم ١٩١٧)'},
  {en:'The Prophet ﷺ said: “Shoot, O children of Ismaʻil, for your father was an archer.” (Sahih al-Bukhari 2899)',uz:'Paygʻambarimiz ﷺ: “Ey Ismoil avlodlari, otinglar, chunki otangiz kamonchi edi”, dedilar. (Sahih al-Buxoriy, 2899)',ru:'Пророк ﷺ сказал: «Стреляйте, сыны Исмаила, ведь ваш отец был стрелком». (Сахих аль-Бухари, 2899)',ar:'قال النبي ﷺ: «ارْمُوا بَنِي إِسْمَاعِيلَ، فَإِنَّ أَبَاكُمْ كَانَ رَامِيًا» (صحيح البخاري ٢٨٩٩)'},
  {en:'Saʻd ibn Abi Waqqas (may Allah be pleased with him) was one of the most famous archers among the Companions.',uz:'Saʼd ibn Abu Vaqqos (roziyallohu anhu) sahobalar orasida eng mashhur kamonchilardan biri edi.',ru:'Саад ибн Абу Ваккас (да будет доволен им Аллах) был одним из самых известных лучников среди сподвижников.',ar:'كان سعد بن أبي وقاص رضي الله عنه من أشهر الرماة بين الصحابة.'},
  {en:'Archers learn to stay calm and breathe out slowly before they let the arrow go.',uz:'Kamonchilar oʻqni qoʻyib yuborishdan oldin xotirjam boʻlib, sekin nafas chiqarishni oʻrganadilar.',ru:'Лучники учатся сохранять спокойствие и медленно выдыхать перед выстрелом.',ar:'يتعلّم الرماة الهدوء والزفير ببطء قبل إطلاق السهم.'},
  {en:'Archers only shoot at targets — never at living things.',uz:'Kamonchilar faqat nishonga otadi — hech qachon tirik jonga emas.',ru:'Лучники стреляют только по мишеням — никогда по живым существам.',ar:'الرماة يرمون الأهداف فقط — لا يرمون كائنًا حيًّا أبدًا.'}]};
AG('archery',{title:'Archery',desc:'Pull back, aim for the gold and mind the wind.',run(ctx){
 const p=ctx.p,age=p.age!=null?p.age:30,pre=isPreReader(p),lv=ctx.lvl||1,lang=curLang();
 const MODES=[['little',age<=7||pre],['range',!pre],['number',age>=6&&age<=11],['lantern',age>=5],['angle',age>=10||ctx.L>=2],['flight',age>=6],['family',true]].filter(m=>m[1]).map(([id])=>({id,t:ARC.mode[id],d:ARC.md[id]}));
 let mode=MODES.find(m=>m.id===p.arcMode)?p.arcMode:(pre||age<6?'little':'range');if(!MODES.find(m=>m.id===mode))mode=MODES[0].id;
 const W=480,H=320,key='archery:'+mode,A=skArena(ctx,{W,H,mw:620,modes:MODES,mode,key,onMode:id=>{p.arcMode=id;save();ACT.archery.run(ctx)}});const g=A.g;
 const BX=62,BY=208,GR=262,GRAV=420,rI=tier(ctx,5),f=(lv-1)/29;
 const PR=mode==='little'?{x:300,r:64,wmax:0,move:lv<10?0:rI<3?8:14,dots:26,goal:24,n:6}:mode==='number'?{x:310,r:90,wmax:0,move:0,dots:20,n:2}:mode==='family'?{x:340,r:40,wmax:Math.min(2,rI),move:0,dots:8,n:6}
  :mode==='lantern'?{wmax:rI>=2?1:0,dots:Math.max(4,16-rI*3),n:8,lr:Math.round(18-f*6),time:Math.round(60-f*25),swing:rI>=1}:mode==='flight'?{wmax:Math.min(3,Math.floor(lv/10)),dots:6,n:3,goal:Math.round(220+f*150)}
  :mode==='angle'?{n:5}:{x:Math.round(260+f*180),r:Math.round(44-f*20),wmax:lv<6?0:rI<2?1:rI<4?2:3,move:lv<10?0:rI<3?10:Math.round(18+(lv-19)*2.5),dots:Math.max(0,Math.round(20*(25-lv)/24)),goal:Math.round(30+f*18),n:6,windEach:rI>=4};
 const Z=(W-BX-24)/1200,MPX=.35;// flight shot: world zoom and metres per world pixel
 let R,parts=[],aim=null,arrow=null,stuck=[],pops=[],hitR=[],clouds=[...Array(4)].map(()=>({x:rnd(0,W),y:rnd(20,90),s:.6+Math.random()*.8}));
 const pickWind=()=>PR.wmax?(Math.random()<.5?-1:1)*rnd(1,PR.wmax):0;
 const pop=(x,y,s,gold)=>pops.push({x,y,t:1,s,gold});
 function newTarget(){const r=PR.r,y=rnd(Math.max(100,r+30),Math.min(200,GR-r-8));R.t={x:PR.x,y,r,base:y,ph:Math.random()*6,move:PR.move}}
 function scoreLine(){if(mode==='lantern')A.setScore(R.lant.filter(l=>l.pop).length,L4(ARC.lanterns));else if(mode==='number')A.setScore(R.right,L4(ARC.taskN)+' '+Math.min(R.ti+1,5)+'/5 ·');else if(mode==='flight')A.setScore(R.far+' m',L4(ARC.far));else if(mode==='angle')A.setScore(R.right,'✓');else A.setScore(R.score,`${L4(ARC.arrow)} ${Math.min(R.n+1,PR.n)}/${PR.n} · ${L4(ARC.pts)}`)}
 // ---------- round setup per mode ----------
 function reset(){A.clear();A.task('');R={n:0,score:0,shots:[],angs:[],over:false,ready:true,w:pickWind(),slow:0,right:0,ti:0,far:0};newAim();stuck=[];arrow=null;aim=null;pops=[];
  if(['range','little','family','number'].includes(mode))newTarget();
  if(mode==='number')setupNumber();
  if(mode==='lantern'){R.lant=[...Array(5)].map((_,i)=>{const len=rnd(30,140);return{ax:250+i*48+rnd(-8,8),len,r:PR.lr,ph:Math.random()*6,sw:PR.swing?.18+rI*.05:0,pop:false}});R.time=PR.time;R.sec=-1}
  if(mode==='angle'){R.marks=[];nextAngle()}
  if(mode==='family'&&R.fam==null&&FAM)R.fam=FAM;
  scoreLine();goalLine()}
 let FAM=null;
 function goalLine(){const s=L4(SKT.star);
  if(mode==='range')A.goal(`${L4(ARC.ranges[rI])} · ${L4(ARC.badges[rI])} · ${s} ${PR.goal}`);
  else if(mode==='little')A.goal(pre?'':`${s} ${PR.goal}`);else if(mode==='number')A.goal(`${s} 4/5`);else if(mode==='angle')A.goal(`${s} 4/5`);
  else if(mode==='lantern')A.goal(`${L4(ARC.time)} ${Math.max(0,Math.ceil(R.time))} s · ${PR.n-R.n} ${L4(ARC.arrowsLeft)}`);else if(mode==='flight')A.goal(`${L4(ARC.goalD)} ${PR.goal} m`);else A.goal(L4(SKT.practice))}
 // ---------- Number Target ----------
 function setupNumber(){const nt=Math.min(2,tier(ctx,3)+(ctx.L>=2?1:0));R.nt=nt;
  R.vals=nt===0?[1,2,3,4,5]:shuffle([...Array(nt===1?9:8)].map((_,i)=>i+(nt===1?1:2))).slice(0,5);// outer → inner
  const two=()=>{const a=pick(R.vals),b=pick(R.vals);return[a,b]};
  R.tasks=[...Array(5)].map((_,i)=>{if(nt===2&&i%2===0){const[a,b]=two();return{k:'mul',n:a*b,ar:2}}
   if(i===1&&nt===0)return{k:R.vals.some(v=>v%2===0)?'even':'odd',ar:1};if(i===3&&nt===0)return{k:'odd',ar:1};
   if(i===3&&nt>=1){const s=[...R.vals].sort((a,b)=>a-b);return{k:'big',n:s[2],ar:1}}const[a,b]=two();return{k:'sum',n:a+b,ar:2}});
  R.ti=0;R.tv=[];showTask()}
 function taskText(t){return L4(t.k==='even'||t.k==='odd'?ARC.tasks[t.k]:ARC.tasks[t.k](t.n))}
 function showTask(){const t=R.tasks[R.ti];if(!t)return;const q=taskText(t);A.task(`<div class="card" style="margin:0 0 10px;padding:10px 12px;display:flex;gap:10px;align-items:center;flex-wrap:wrap"><b style="font-size:18px">${esc(L4(ARC.taskN))} ${R.ti+1}/5: ${esc(q)}</b>${sayBtn(q,lang,L4(SKT.listen))}</div>`);scoreLine()}
 function numberShot(val){R.tv.push(val);const t=R.tasks[R.ti];if(R.tv.length<t.ar){A.after(600,()=>R.ready=true);return}
  const v=R.tv,ok=t.k==='even'?v[0]>0&&v[0]%2===0:t.k==='odd'?v[0]%2===1:t.k==='big'?v[0]>t.n:t.k==='sum'?v[0]+v[1]===t.n:v[0]*v[1]===t.n;
  const expr=t.k==='sum'?`${v[0]}+${v[1]}=${v[0]+v[1]}`:t.k==='mul'?`${v[0]}×${v[1]}=${v[0]*v[1]}`:String(v[0]);
  if(ok)R.right++;sfx(ok?'good':'bad');pop(W/2,70,(ok?'✓ ':'✗ ')+expr,ok);
  A.after(1300,()=>{R.ti++;R.tv=[];stuck=[];if(R.ti>=5){endRound();return}newTarget();showTask();R.ready=true})}
 // ---------- Angle Lab (no canvas aiming; DOM controls + test rules) ----------
 function nextAngle(){const t=Math.min(2,tier(ctx,3)+(ctx.L>=3?1:0));R.at=t;const q=R.ti;scoreLine();
  if(q===2){skAsk(A,{q:L4(ARC.bestQ),opts:['30°','45°','60°'],r:1,ex:L4(ARC.bestEx),onDone:(ok,nx)=>{if(!nx){if(ok)R.right++;scoreLine();[30,45,60].forEach((a,i)=>A.after(i*350,()=>flyLab(a,90,['#B0413E','#2F6B3A','#3F73B5'][i])));return}R.ti++;R.ti>=5?endRound():nextAngle()}});return}
  const angs=t===0?[30,45,60]:[15,30,45,60,75],pws=[60,80,100];R.sa=R.sa||45;R.sp=R.sp||80;
  const draw=()=>{A.task(`<div class="card" style="margin:0 0 10px;padding:10px 12px"><div class="row" style="gap:6px;flex-wrap:wrap;align-items:center"><b>${esc(L4(ARC.pickA))}:</b>${angs.map(a=>`<button class="btn sm ${a===R.sa?'pri':''}" data-a="${a}">${a}°</button>`).join('')}</div>
   <div class="row" style="gap:6px;flex-wrap:wrap;align-items:center;margin-top:6px"><b>${esc(L4(ARC.pickP))}:</b>${pws.map(a=>`<button class="btn sm ${a===R.sp?'pri':''}" data-p="${a}">${a}%</button>`).join('')}<button class="btn" id="alok" style="margin-inline-start:auto">${esc(L4(SKT.next))} →</button></div></div>`);
   const box=A.cv.closest('.stage');$$('[data-a]',box).forEach(b=>b.onclick=()=>{R.sa=+b.dataset.a;sfx('tap');draw()});$$('[data-p]',box).forEach(b=>b.onclick=()=>{R.sp=+b.dataset.p;sfx('tap');draw()});$('#alok',box).onclick=ask};
  const ask=()=>{const d=labDist(R.sa,R.sp);let opts,r;
   if(t===0){opts=['0–100 m','100–200 m','200–300 m','300 m +'];r=Math.min(3,Math.floor(d/100))}
   else if(t===1){const b=Math.min(8,Math.floor(d/50)),s=Math.max(0,Math.min(5,b-rnd(0,3)));opts=[0,1,2,3].map(i=>`${(s+i)*50}–${(s+i+1)*50} m`);r=b-s}
   else{const c=Math.round(d/10)*10,set=new Set([c]);while(set.size<4){const x=c+pick([-80,-60,-40,-20,20,40,60,80]);if(x>0)set.add(x)}opts=shuffle([...set]).map(x=>x+' m');r=opts.indexOf(c+' m')}
   skAsk(A,{q:L4(ARC.angleQ(R.sa,R.sp)),opts,r,ex:`${L4(ARC.landed)} ${Math.round(d)} m${t===2?' · '+L4(ARC.formula):''}`,onDone:(ok,nx)=>{if(!nx){if(ok)R.right++;scoreLine();flyLab(R.sa,R.sp,'#2F6B3A');return}R.ti++;R.ti>=5?endRound():nextAngle()}})};
  draw()}
 const LV=410,labDist=(a,pw)=>{const v=LV*pw/100;return v*v*Math.sin(2*a*Math.PI/180)/GRAV};
 function flyLab(a,pw,col){const v=LV*pw/100,r=a*Math.PI/180;R.fly=R.fly||[];R.fly.push({vx:Math.cos(r)*v,vy:Math.sin(r)*v,t:0,col,d:labDist(a,pw),a});sfx('whoosh')}
 // ---------- Lantern Pop ----------
 const lanPos=l=>{const a=Math.sin(l.ph)*l.sw;return{x:l.ax+Math.sin(a)*l.len,y:40+Math.cos(a)*l.len}};
 // ---------- Family Match ----------
 function famPick(){A.running=false;const o=A.ov(`<h3>${esc(L4(ARC.players))}</h3><div class="row" style="gap:10px;justify-content:center">${[2,3,4].map(n=>`<button class="btn pri" data-n="${n}" style="min-width:72px;min-height:72px;font-size:24px">${n}</button>`).join('')}</div><p class="muted small">${esc(L4(ARC.hint.family))}</p>`,null);
  $$('[data-n]',o).forEach(b=>b.onclick=e=>{e.stopPropagation();FAM={n:+b.dataset.n,cur:0,scores:[],w:pickWind(),t:null};reset();FAM.t={...R.t};R.w=FAM.w;famTurn()})}
 function famTurn(){R.fam=FAM;R.t={...FAM.t};R.w=FAM.w;stuck=[];R.n=0;R.score=0;R.shots=[];R.over=false;R.ready=true;scoreLine();A.running=false;
  A.ov(`<h3>${esc(L4(ARC.player))} ${FAM.cur+1}</h3><p class="muted small" style="margin:0">${esc(L4(ARC.turn))}</p>`,()=>{A.hide();A.running=true;sfx('tap')})}
 // ---------- shooting ----------
 // owner fix: no free bullseye. Little mode: a sight bobs over the target from a random start and the tap fires at it.
 // Drag modes: the bow sways a little (more at higher levels) from a random resting angle, so the child must aim and time the release.
 function newAim(){R.sight={ph:Math.random()*Math.PI*2,spd:1.5+rI*.45+(lv-1)*.015};R.swP=Math.random()*Math.PI*2;R.swA=.012+.04*f+(rI>=3?.01:0);R.swW=2.2+f*1.6;R.rest=.05+Math.random()*.45}
 const sway=()=>mode==='little'||!R||!R.swA?0:R.swA*Math.sin(performance.now()/1000*R.swW+R.swP);
 const sightY=()=>R.t.y+Math.sin(R.sight.ph)*R.t.r*(1+.05*rI);
 const aimVals=()=>{const dx=aim.s.x-aim.c.x,dy=aim.s.y-aim.c.y;let ang=Math.atan2(-dy,dx)+sway();ang=Math.max(-.6,Math.min(1.35,ang));return{ang,pow:Math.min(1,Math.hypot(dx,dy)/140)}};
 function fire(ang,v){arrow={x:BX,y:BY,vx:Math.cos(ang)*v,vy:-Math.sin(ang)*v,trail:[],ang};R.ready=false;sfx('whoosh');newAim()}
 function autoShot(){const t=R.t,v=560*(1+(Math.random()*2-1)*.03),dx=t.x-4-BX,dy=BY-sightY(),k=GRAV*dx*dx/(2*v*v),disc=dx*dx-4*k*(dy+k);fire(Math.atan((dx-Math.sqrt(Math.max(0,disc)))/(2*k)),v)}
 A.cv.onpointerdown=e=>{if(!A.live()||arrow||!R.ready||R.over||mode==='angle')return;if(mode==='little'){autoShot();return}try{A.cv.setPointerCapture(e.pointerId)}catch(_){}aim={s:A.pos(e),c:A.pos(e)}};
 A.cv.onpointermove=e=>{if(aim)aim.c=A.pos(e)};
 A.cv.onpointercancel=()=>{aim=null};
 A.cv.onpointerup=()=>{if(!aim)return;const{ang,pow}=aimVals();aim=null;if(!A.live()||!R.ready)return;if(pow<.12){pop(BX+60,BY-60,L4(ARC.pull));return}fire(ang,270+pow*430)};
 function shotDone(pts,hit){R.n++;
  if(mode==='number'){numberShot(pts);return}
  if(mode==='lantern'){scoreLine();goalLine();if(R.lant.every(l=>l.pop)){R.over=true;A.after(700,endRound)}else if(R.n>=PR.n){R.over=true;A.after(700,endRound)}else A.after(450,()=>R.ready=true);return}
  if(mode==='flight'){R.far=Math.max(R.far,pts);scoreLine();if(R.n>=PR.n){R.over=true;A.after(900,endRound)}else A.after(700,()=>{R.ready=true;R.w=pickWind()});return}
  R.shots.push(pts);R.score+=pts;scoreLine();if(R.n>=PR.n){R.over=true;A.after(1000,endRound)}else A.after(650,()=>{R.ready=true;if(PR.windEach)R.w=pickWind()})}
 function challenge(){const i=Math.floor(Date.now()/864e5)%ARC.ch.length;return i}
 function checkCh(){const i=challenge(),s=R.shots,dk=dayKey(p);if(p.arcCh===dk)return;
  const ok=i===0?s.some((x,k)=>k>=2&&s[k-2]>=9&&s[k-1]>=9&&x>=9):i===1?s.every(x=>x>0):i===2?R.score===40:R.angs.filter(a=>a<.35).length>=4;
  if(ok){p.arcCh=dk;save();toast(L4(ARC.today)+': '+L4(ARC.done));showExtra()}}
 function endRound(){const card=R.shots.join('+')+' = '+R.score;
  if(mode==='range'){checkCh();const nb=A.best(R.score);const ok=R.score>=PR.goal;
   A.finish({ok,msg:`${card}${nb?' · '+L4(SKT.nb):''} · ${ok?L4(ARC.great):L4(ARC.need)+' '+PR.goal}`,skill:'aim',next:reset})}
  else if(mode==='little'){A.best(R.score);A.finish({ok:R.score>=PR.goal,msg:card,skill:'aim',next:reset})}
  else if(mode==='number'){A.best(R.right);A.finish({ok:R.right>=4,msg:`${R.right}/5 ${L4(ARC.solved)}`,skill:'addition',next:reset})}
  else if(mode==='angle'){A.best(R.right);A.finish({ok:R.right>=4,msg:`${R.right}/5 ${L4(ARC.right)}`,skill:'physics',next:reset})}
  else if(mode==='lantern'){const k=R.lant.filter(l=>l.pop).length;A.best(k);A.finish({ok:k===5,msg:k===5?L4(ARC.allPopped):`${k}/5 ${L4(ARC.somePopped)}`,skill:'aim',next:reset})}
  else if(mode==='flight'){A.best(R.far);A.finish({ok:R.far>=PR.goal,msg:`${L4(ARC.far)}: ${R.far} m`,skill:'aim',next:reset})}
  else if(mode==='family'){FAM.scores.push({card,s:R.score});FAM.cur++;if(FAM.cur<FAM.n){famTurn();return}
   const top=Math.max(...FAM.scores.map(x=>x.s));const rows=FAM.scores.map((x,i)=>`<div style="margin:3px 0;${x.s===top?'font-weight:800':''}">${esc(L4(ARC.player))} ${i+1}: ${esc(x.card)}${x.s===top?' · '+esc(L4(ARC.top)):''}</div>`).join('');
   A.finish({graded:false,msg:L4(ARC.well),extra:`<div class="small" style="margin:6px 0">${rows}</div>`,skill:'aim',next:()=>{FAM=null;reset();famPick()}})}}
 // ---------- update ----------
 function update(dt){if(R.slow>0){R.slow-=dt;dt*=.35}
  if(mode==='lantern'&&A.live()&&!R.over){R.time-=dt;const s=Math.ceil(R.time);if(s!==R.sec){R.sec=s;goalLine()}if(R.time<=0&&!arrow){R.over=true;endRound();return}R.lant.forEach(l=>l.ph+=dt*1.3)}
  const t=R.t;if(t&&t.move){t.ph+=dt*1.6;t.y=t.base+Math.sin(t.ph)*t.move}
  if(mode==='little'&&R.sight&&!arrow)R.sight.ph+=dt*R.sight.spd;
  clouds.forEach(c=>{c.x+=(8+R.w*12)*c.s*dt;if(c.x>W+60)c.x=-60;if(c.x<-60)c.x=W+60});
  if(R.fly)R.fly.forEach(q=>{q.t=Math.min(q.t+dt*1.2,2*q.vy/GRAV)});
  if(!arrow)return;const a=arrow;a.trail.push([a.x,a.y]);if(a.trail.length>12)a.trail.shift();a.vy+=GRAV*dt;a.vx+=R.w*35*dt;const nx=a.x+a.vx*dt,ny=a.y+a.vy*dt;
  if(t&&mode!=='flight'&&a.x<t.x-4&&nx>=t.x-4){const k=(t.x-4-a.x)/(nx-a.x),hy=a.y+(ny-a.y)*k,d=Math.abs(hy-t.y);
   if(d<=t.r){const ang=Math.atan2(a.vy,a.vx);stuck.push({dy:hy-t.y,ang,wob:.4});arrow=null;R.angs.push(a.ang);hitR.push({x:t.x,y:hy,t:.5});
    if(mode==='number'){const z=4-Math.min(4,Math.floor(d/t.r*5)),v=R.vals[z];pop(t.x,hy-16,String(v),true);burst(parts,t.x,hy,'#fff',12);sfx('good');shotDone(v,true);return}
    const ring=Math.max(1,10-Math.floor(d/t.r*10));pop(t.x,hy-14,ring===10?L4(ARC.bull)+' +10':'+'+ring,ring>=9);burst(parts,t.x,hy,ring>=9?'#D9A441':'#fff',ring>=9?26:12);if(ring===10)R.slow=.45;sfx(ring>=9?'win':'good');shotDone(ring,true);return}}
  if(mode==='lantern')R.lant.forEach(l=>{if(l.pop)return;const q=lanPos(l);if(Math.hypot(nx-q.x,ny-(q.y+l.r))<l.r+3){l.pop=true;burst(parts,q.x,q.y+l.r,'#E2B33C',22);burst(parts,q.x,q.y+l.r,'#C0392B',10);sfx('pop');scoreLine()}});
  a.x=nx;a.y=ny;
  if(mode==='flight'){const gy=BY+(GR-BY)/Z;if(a.y>gy){const m=Math.round((a.x-BX)*MPX);stuck.push({ground:true,x:BX+(a.x-BX)*Z,ang:Math.atan2(a.vy,a.vx)});pop(Math.min(W-40,BX+(a.x-BX)*Z),GR-24,m+' m',true);arrow=null;sfx('tap');shotDone(m,true)}else if(a.x<BX-200){arrow=null;shotDone(0)}return}
  if(a.y>GR||a.x>W+30||a.x<-30||a.y<-400){if(a.y>GR){stuck.push({ground:true,x:a.x,ang:Math.atan2(a.vy,a.vx)});burst(parts,a.x,GR,'#A8874F',8,80)}
   if(mode!=='lantern'){pop(Math.min(W-40,Math.max(40,a.x)),Math.min(GR-20,Math.max(40,a.y)),L4(ARC.miss));sfx(pre?'tap':'bad')}arrow=null;shotDone(0,false)}}
 // ---------- drawing ----------
 function drawArrow(x,y,ang,len=46){g.save();g.translate(x,y);g.rotate(ang);g.strokeStyle='#6B4A2B';g.lineWidth=3;g.beginPath();g.moveTo(-len,0);g.lineTo(0,0);g.stroke();g.fillStyle='#4A4F55';g.beginPath();g.moveTo(4,0);g.lineTo(-6,-4);g.lineTo(-6,4);g.fill();g.fillStyle='#B0413E';g.beginPath();g.moveTo(-len,0);g.lineTo(-len-8,-6);g.lineTo(-len+6,0);g.lineTo(-len-8,6);g.fill();g.restore()}
 function scenery(){const th=mode==='range'?rI:mode==='flight'?4:mode==='lantern'?3:0;
  const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,th===4?'#EAD9B8':th===3?'#D8E4EC':'#DCE7E4');sky.addColorStop(1,'#F6EFE0');g.fillStyle=sky;g.fillRect(0,0,W,H);
  g.fillStyle='rgba(255,255,255,.85)';clouds.forEach(c=>{g.beginPath();g.ellipse(c.x,c.y,34*c.s,12*c.s,0,0,7);g.ellipse(c.x+18*c.s,c.y-8*c.s,20*c.s,12*c.s,0,0,7);g.fill()});
  if(th===3){g.fillStyle='#9FB7C6';[[150,60,46],[250,80,40],[360,70,52]].forEach(([x,w,h])=>{g.fillRect(x-w/2,GR-h-30,w,h+30);g.fillStyle='#3E8E9A';g.beginPath();g.ellipse(x,GR-h-30,w*.42,w*.42,0,Math.PI,0);g.fill();g.fillStyle='#9FB7C6'})}// turquoise domes (Samarkand)
  else if(th===4){g.fillStyle='#D9BF8C';g.beginPath();g.moveTo(0,GR);for(let x=0;x<=W;x+=16)g.lineTo(x,GR-24-Math.sin(x/90)*16);g.lineTo(W,GR);g.fill()}
  else{g.fillStyle='#B9C4AE';g.beginPath();g.moveTo(0,GR);for(let x=0;x<=W;x+=20)g.lineTo(x,GR-(th===2?52:34)-Math.sin(x/70)*18-Math.sin(x/23)*6);g.lineTo(W,GR);g.fill()}
  if(th===1)[120,200,450].forEach(x=>{g.strokeStyle='#7A5C3A';g.lineWidth=5;g.beginPath();g.moveTo(x,GR);g.quadraticCurveTo(x+6,GR-50,x+2,GR-90);g.stroke();g.strokeStyle='#5E7B4F';g.lineWidth=4;for(let k=0;k<6;k++){const a=k/6*Math.PI*2;g.beginPath();g.moveTo(x+2,GR-90);g.quadraticCurveTo(x+2+Math.cos(a)*18,GR-100,x+2+Math.cos(a)*30,GR-84+Math.abs(Math.sin(a))*8);g.stroke()}});// palm grove
  if(th===0){g.fillStyle='#8FA37F';[90,170,440].forEach(x=>{g.beginPath();g.ellipse(x,GR-8,26,16,0,Math.PI,0);g.fill()})}// garden hedges
  g.fillStyle=th===4?'#C9A56B':'#7C8A6E';g.fillRect(0,GR,W,H-GR);g.fillStyle=th===4?'#BD9860':'#6E7C61';for(let x=0;x<W;x+=14)g.fillRect(x,GR,6,3)}
 function target(t){g.strokeStyle='#6B4A2B';g.lineWidth=5;g.beginPath();g.moveTo(t.x-14,GR);g.lineTo(t.x,t.y+10);g.lineTo(t.x+14,GR);g.stroke();
  if(mode==='number'){const cols=['#F3F0E8','#2B2F33','#3F73B5','#C0392B','#E2B33C'];for(let i=0;i<5;i++){g.fillStyle=cols[i];g.beginPath();g.ellipse(t.x,t.y,t.r*(1-i/5)*.38,t.r*(1-i/5),0,0,7);g.fill()}
   g.font='900 14px Nunito Sans, sans-serif';g.textAlign='center';g.textBaseline='middle';for(let i=0;i<5;i++){const y=t.y-t.r*(4.5-i)/5,ly=Math.max(14,t.y-t.r-6)+i*24,lx=t.x+70;g.strokeStyle='rgba(49,59,51,.5)';g.lineWidth=1.2;g.beginPath();g.moveTo(t.x,y);g.lineTo(t.x+40,y);g.lineTo(lx-12,ly);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(lx,ly,11,0,7);g.fill();g.fillStyle='#313B33';g.fillText(R.vals[i],lx,ly+1)}g.textBaseline='alphabetic'}
  else{const rings=['#F3F0E8','#F3F0E8','#2B2F33','#2B2F33','#3F73B5','#3F73B5','#C0392B','#C0392B','#E2B33C','#E2B33C'];for(let i=0;i<10;i++){g.fillStyle=rings[i];g.beginPath();g.ellipse(t.x,t.y,t.r*(1-i/10)*.38,t.r*(1-i/10),0,0,7);g.fill()}}
  g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;g.beginPath();g.ellipse(t.x,t.y,t.r*.38,t.r,0,0,7);g.stroke()}
 function lantern(l){const q=lanPos(l);g.strokeStyle='#6B4A2B';g.lineWidth=1.5;g.beginPath();g.moveTo(l.ax,40);g.lineTo(q.x,q.y);g.stroke();if(l.pop)return;const r=l.r;
  g.fillStyle='#C0392B';g.beginPath();g.ellipse(q.x,q.y+r,r*.85,r,0,0,7);g.fill();g.strokeStyle='rgba(255,220,150,.7)';g.lineWidth=1.2;[-.45,0,.45].forEach(k=>{g.beginPath();g.ellipse(q.x,q.y+r,Math.abs(k)*r*.85+.5,r,0,0,7);g.stroke()});
  g.fillStyle='#D9A441';g.fillRect(q.x-r*.45,q.y-2,r*.9,4);g.fillRect(q.x-r*.45,q.y+2*r-2,r*.9,4);g.strokeStyle='#D9A441';g.beginPath();g.moveTo(q.x,q.y+2*r+2);g.lineTo(q.x,q.y+2*r+10);g.stroke()}
 function windFlag(){const x=W-70,y=14;g.fillStyle='rgba(27,32,28,.72)';g.beginPath();g.roundRect?g.roundRect(x-10,y-4,74,40,14):g.rect(x-10,y-4,74,40);g.fill();
  if(R.w){g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(x+26,y+2);g.lineTo(x+26,y+32);g.stroke()}
  if(!R.w){g.fillStyle='#fff';g.font='800 10px Nunito Sans, sans-serif';g.textAlign='center';g.fillText(L4(ARC.calm),x+27,y+22);return}
  const d=R.w>0?1:-1,s=Math.abs(R.w),wave=Math.sin(performance.now()/180)*3;g.fillStyle='#E2B33C';g.beginPath();g.moveTo(x+26,y+3);g.lineTo(x+26+d*(12+s*7),y+8+wave*.5);g.lineTo(x+26,y+14);g.fill();
  g.fillStyle='#fff';for(let i=0;i<3;i++){g.globalAlpha=i<s?1:.25;g.beginPath();g.arc(x+12+i*14,y+26,3.5,0,7);g.fill()}g.globalAlpha=1}
 function draw(dt){scenery();
  if(mode==='lantern'){g.strokeStyle='#6B4A2B';g.lineWidth=4;[232,472].forEach(x=>{g.beginPath();g.moveTo(x,GR);g.lineTo(x,36);g.stroke()});g.lineWidth=2;g.beginPath();g.moveTo(232,40);g.lineTo(472,40);g.stroke();R.lant.forEach(lantern)}
  if(mode==='flight'||mode==='angle'){g.font='800 11px Nunito Sans, sans-serif';g.textAlign='center';[100,200,300,400].forEach(m=>{const x=mode==='flight'?BX+m/MPX*Z:BX+m;if(x>W-4)return;g.fillStyle='#F3F0E8';g.fillRect(x-1.5,GR-22,3,22);g.fillStyle='#B0413E';g.fillRect(x+1.5,GR-22,12,8);g.fillStyle='#313B33';g.fillText(m+' m',x,GR+16)})}
  if(R.t&&mode!=='angle'&&mode!=='flight'&&mode!=='lantern'){const t=R.t;target(t);if(mode==='little'&&R.sight&&!arrow&&R.ready&&!R.over){const sy=sightY();g.save();g.strokeStyle='#1F8A87';g.lineWidth=3;g.beginPath();g.arc(t.x,sy,11,0,7);g.moveTo(t.x-18,sy);g.lineTo(t.x+18,sy);g.moveTo(t.x,sy-18);g.lineTo(t.x,sy+18);g.stroke();g.restore()}stuck.forEach(s=>{if(s.ground)return;s.wob=Math.max(0,s.wob-dt);drawArrow(t.x-2,t.y+s.dy,s.ang+Math.sin(performance.now()/40)*s.wob*.25,40)})}
  stuck.forEach(s=>{if(s.ground)drawArrow(s.x,GR+2,s.ang,mode==='flight'?20:40)});
  for(let i=hitR.length-1;i>=0;i--){const h=hitR[i];h.t-=dt;if(h.t<=0){hitR.splice(i,1);continue}g.strokeStyle=`rgba(255,255,255,${h.t*1.6})`;g.lineWidth=3;g.beginPath();g.ellipse(h.x,h.y,(.5-h.t)*40*.4+4,(.5-h.t)*40+6,0,0,7);g.stroke()}
  if(mode==='angle'){g.save();g.strokeStyle='#6B4A2B';g.lineWidth=4;g.beginPath();g.arc(BX,GR-4,22,Math.PI*1.1,Math.PI*1.9);g.stroke();g.restore();
   (R.fly||[]).forEach(q=>{g.strokeStyle=q.col;g.lineWidth=2;g.setLineDash([4,4]);g.beginPath();for(let s=0;s<=q.t;s+=.02){const x=BX+q.vx*s,y=GR-4-(q.vy*s-GRAV*s*s/2);s?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.setLineDash([]);
    const x=BX+q.vx*q.t,y=GR-4-(q.vy*q.t-GRAV*q.t*q.t/2),vy=q.vy-GRAV*q.t;drawArrow(Math.min(x,W+40),y,Math.atan2(-vy,q.vx),30);if(q.t>=2*q.vy/GRAV-1e-6){g.fillStyle=q.col;g.font='900 13px Nunito Sans, sans-serif';g.textAlign='center';g.fillText(Math.round(q.d)+' m · '+q.a+'°',Math.min(W-40,x),GR-30-(R.fly.indexOf(q)%3)*14)}})}
  else{// bow & aim
   let ang=(R&&R.rest!=null?R.rest:.25)+sway(),pow=0;if(aim)({ang,pow}=aimVals());
   if(aim&&PR.dots){const v=270+pow*430;let x=BX,y=BY,vx=Math.cos(ang)*v,vy=-Math.sin(ang)*v;g.fillStyle='rgba(49,59,51,.45)';const zz=mode==='flight'?Z:1;
    for(let i=0;i<PR.dots;i++){for(let k=0;k<4;k++){vy+=GRAV/240;vx+=R.w*35/240;x+=vx/240;y+=vy/240}g.beginPath();g.arc(BX+(x-BX)*zz,BY+(y-BY)*zz,Math.max(1,3-i*.1),0,7);g.fill()}}
   if(pow>=1){g.fillStyle='rgba(226,179,60,.28)';g.beginPath();g.arc(BX,BY,44,0,7);g.fill()}
   g.save();g.translate(BX,BY);g.rotate(-ang);g.strokeStyle='#6B4A2B';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(0,0,34,-1.25,1.25);g.stroke();
   const pull=-pow*26;g.strokeStyle='#ddd';g.lineWidth=1.5;g.beginPath();g.moveTo(Math.cos(-1.25)*34,Math.sin(-1.25)*34);g.lineTo(pull,0);g.lineTo(Math.cos(1.25)*34,Math.sin(1.25)*34);g.stroke();g.restore();
   if(!arrow&&!R.over&&R.ready)drawArrow(BX+Math.cos(ang)*(14+pow*-26),BY-Math.sin(ang)*(14+pow*-26),-ang,46);
   if(arrow){const zz=mode==='flight'?Z:1,sx=x=>BX+(x-BX)*zz,sy=y=>BY+(y-BY)*zz;g.lineCap='round';[['rgba(49,59,51,.35)',4],['rgba(255,255,255,.9)',2]].forEach(([c,w])=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();arrow.trail.forEach((q,i)=>i?g.lineTo(sx(q[0]),sy(q[1])):g.moveTo(sx(q[0]),sy(q[1])));g.stroke()});drawArrow(sx(arrow.x),sy(arrow.y),Math.atan2(arrow.vy,arrow.vx),mode==='flight'?24:46)}
   // arrows left (icons, no text)
   if(PR.n&&mode!=='number'){for(let i=0;i<PR.n-R.n;i++){g.save();g.translate(18+i*9,16);g.rotate(Math.PI/2);g.strokeStyle='#6B4A2B';g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(22,0);g.stroke();g.fillStyle='#4A4F55';g.beginPath();g.moveTo(25,0);g.lineTo(19,-3);g.lineTo(19,3);g.fill();g.restore()}}
   if(PR.wmax||mode==='range')windFlag()}
  drawParts(g,parts,dt,260);
  for(let i=pops.length-1;i>=0;i--){const q=pops[i];q.t-=dt;if(q.t<=0){pops.splice(i,1);continue}g.globalAlpha=Math.min(1,q.t*2);g.font='900 20px Nunito Sans, sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='rgba(255,255,255,.8)';g.strokeText(q.s,q.x,q.y-(1-q.t)*26);g.fillStyle=q.gold?'#B07A12':'#313B33';g.fillText(q.s,q.x,q.y-(1-q.t)*26);g.globalAlpha=1}}
 function showExtra(){const fi=(Object.keys(p.prog||{}).length+Math.floor(Date.now()/36e5))%ARC.facts.length,dk=dayKey(p);
  A.extra(`${mode==='range'?`<p class="small" style="margin:0 0 6px"><b>${esc(L4(ARC.today))}:</b> ${esc(L4(ARC.ch[challenge()]))}${p.arcCh===dk?' ✓ '+esc(L4(ARC.done)):''}</p>`:''}
   ${pre?'':`<p class="small muted" style="margin:0 0 6px">${esc(L4(mode==='flight'?ARC.okm:ARC.facts[fi]))}</p>`}<button class="btn sm" id="arlearn">${esc(L4(ARC.learn))}</button>`);
  const b=$('#arlearn',ctx.el);if(b)b.onclick=()=>{SES.ui.sp={open:'archery'};go('sports',{})}}
 A.cv._st=()=>R;reset();showExtra();A.loop(dt=>{if(A.live())update(dt);draw(dt)});
 if(mode==='family')famPick();else A.open(ARC.hint[mode],()=>{if(mode==='number'){const t=R.tasks[R.ti];skSay(ctx,taskText(t))}});
}});
