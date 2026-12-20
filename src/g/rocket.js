const RK={mLand:{en:'Land',uz:'Qoʻnish',ru:'Посадка',ar:'الهبوط'},mHop:{en:'Hop Rocket',uz:'Sakrash',ru:'Прыжки',ar:'القفزات'},mFuel:{en:'Fuel Cells',uz:'Yoqilgʻi',ru:'Топливо',ar:'خلايا الوقود'},mWhere:{en:'Where did it land?',uz:'Qayerga qoʻndi?',ru:'Где села?',ar:'أين هبط؟'},mZoom:{en:'Zoom Lens',uz:'Lupa',ru:'Лупа',ar:'العدسة'},mAlt:{en:'Altitude',uz:'Balandlik',ru:'Высота',ar:'الارتفاع'},mRound:{en:'Rounding Dock',uz:'Yaxlitlash',ru:'Округление',ar:'التقريب'},
 landOn:{en:a=>`Land on ${a}`,uz:a=>`${a} ga qoʻning`,ru:a=>`Посадите ракету на ${a}`,ar:a=>`اهبط على ${a}`},
 how:{en:'Drag the rocket or tap the line, then press Launch.',uz:'Raketani suring yoki chiziqqa bosing, soʻng «Uchirish»ni bosing.',ru:'Перетащите ракету или нажмите на линию, затем «Пуск».',ar:'اسحب الصاروخ أو اضغط على الخط، ثم اضغط انطلق.'},
 launch:{en:'Launch',uz:'Uchirish',ru:'Пуск',ar:'انطلق'},newT:{en:'New target',uz:'Yangi nishon',ru:'Новая цель',ar:'هدف جديد'},nextB:{en:'Next',uz:'Keyingi',ru:'Дальше',ar:'التالي'},
 right:{en:'Go further right.',uz:'Koʻproq oʻngga.',ru:'Дальше вправо.',ar:'أبعد إلى اليمين.'},left:{en:'Go further left.',uz:'Koʻproq chapga.',ru:'Дальше влево.',ar:'أبعد إلى اليسار.'},
 up:{en:'Go higher.',uz:'Yuqoriroq.',ru:'Выше.',ar:'أعلى.'},down:{en:'Go lower.',uz:'Pastroq.',ru:'Ниже.',ar:'أدنى.'},
 at:{en:a=>`You landed at ${a}.`,uz:a=>`Siz ${a} ga qoʻndingiz.`,ru:a=>`Вы сели на ${a}.`,ar:a=>`هبطتَ عند ${a}.`},
 warm:{en:'Warmer!',uz:'Iliqroq!',ru:'Теплее!',ar:'أدفأ!'},cold:{en:'Colder.',uz:'Sovuqroq.',ru:'Холоднее.',ar:'أبرد.'},
 gap:{en:'The target is in the bright gap.',uz:'Nishon yorqin oraliqda.',ru:'Цель в светлом промежутке.',ar:'الهدف في الفجوة المضيئة.'},
 marker:{en:'The gold marker shows the spot. Now try a new target!',uz:'Oltin belgi joyni koʻrsatadi. Endi yangi nishon!',ru:'Золотая метка показывает место. Теперь новая цель!',ar:'العلامة الذهبية تبيّن المكان. والآن هدف جديد!'},
 perfect:{en:'Perfect landing!',uz:'Ajoyib qoʻnish!',ru:'Идеальная посадка!',ar:'هبوط مثالي!'},
 abs:{en:'the absolute value of',uz:'modul',ru:'модуль числа',ar:'القيمة المطلقة لـ'},
 hopQ:{en:(s,n)=>`Start at ${s}. Fly ${n}. Where will it land?`,uz:(s,n)=>`${s} dan boshlang. ${n} uching. Qayerga qoʻnadi?`,ru:(s,n)=>`Старт с ${s}. Лети ${n}. Где ракета сядет?`,ar:(s,n)=>`ابدأ من ${s}. طِر ${n}. أين سيهبط؟`},
 fwd:{en:'forward',uz:'oldinga',ru:'вперёд на',ar:'إلى الأمام'},back:{en:'back',uz:'orqaga',ru:'назад на',ar:'إلى الخلف'},then:{en:'then',uz:'keyin',ru:'потом',ar:'ثم'},
 landedAt:{en:a=>`It landed at ${a}.`,uz:a=>`U ${a} ga qoʻndi.`,ru:a=>`Ракета села на ${a}.`,ar:a=>`هبط عند ${a}.`},
 s3w:{en:c=>`${c}/3 right. Well done!`,uz:c=>`${c}/3 toʻgʻri. Barakalla!`,ru:c=>`${c}/3 верно. Молодец!`,ar:c=>`${c}/3 صحيحة. أحسنت!`},
 s3l:{en:c=>`${c}/3 right. Let’s try again!`,uz:c=>`${c}/3 toʻgʻri. Yana urinib koʻramiz!`,ru:c=>`${c}/3 верно. Попробуем ещё!`,ar:c=>`${c}/3 صحيحة. لنحاول مجددًا!`},
 fuelQ:{en:t=>`Reach ${t} with the fewest fuel cells.`,uz:t=>`Eng kam yoqilgʻi bilan ${t} ga yeting.`,ru:t=>`Долетите до ${t}, потратив меньше всего топлива.`,ar:t=>`صِل إلى ${t} بأقل عدد من خلايا الوقود.`},
 used:{en:(u,m)=>`You used ${u} cells. Can you do it with ${m}?`,uz:(u,m)=>`Siz ${u} ta ishlatdingiz. ${m} ta bilan qila olasizmi?`,ru:(u,m)=>`Потрачено: ${u}. Сможете за ${m}?`,ar:(u,m)=>`استخدمتَ ${u}. هل تستطيع بـ ${m}؟`},
 fuelWin:{en:m=>`Reached with only ${m} cells!`,uz:m=>`Atigi ${m} ta bilan yetdingiz!`,ru:m=>`Всего ${m} ячеек топлива!`,ar:m=>`وصلتَ بـ ${m} خلايا فقط!`},
 undo:{en:'Undo',uz:'Bekor',ru:'Отменить',ar:'تراجع'},reset:{en:'Start over',uz:'Qaytadan',ru:'Сначала',ar:'من جديد'},
 whereQ:{en:'Where did the rocket land?',uz:'Raketa qayerga qoʻndi?',ru:'Где села ракета?',ar:'أين هبط الصاروخ؟'},whereW:{en:'Good reading!',uz:'Toʻgʻri oʻqidingiz!',ru:'Верно!',ar:'قراءة صحيحة!'},
 zoomQ:{en:a=>`Find ${a}. Tap the gap it is in to zoom in.`,uz:a=>`${a} ni toping. U turgan oraliqni bosib kattalashtiring.`,ru:a=>`Найдите ${a}. Нажмите на промежуток, где оно, чтобы увеличить.`,ar:a=>`جد ${a}. اضغط على الفجوة التي فيها لتكبّرها.`},
 zoomLast:{en:a=>`Now tap exactly ${a}.`,uz:a=>`Endi aynan ${a} ni bosing.`,ru:a=>`Теперь нажмите точно на ${a}.`,ar:a=>`الآن اضغط على ${a} بالضبط.`},
 between:{en:(a,b)=>`It is between ${a} and ${b}.`,uz:(a,b)=>`U ${a} va ${b} orasida.`,ru:(a,b)=>`Оно между ${a} и ${b}.`,ar:(a,b)=>`إنه بين ${a} و${b}.`},
 zoomW:{en:'Sharp eyes!',uz:'Oʻtkir koʻz!',ru:'Зоркий глаз!',ar:'عين حادة!'},
 altQ:{en:a=>`Put the rocket at ${a}.`,uz:a=>`Raketani ${a} ga qoʻying.`,ru:a=>`Поставьте ракету: ${a}.`,ar:a=>`ضع الصاروخ عند ${a}.`},
 m:{en:'metres',uz:'metr',ru:'метров',ar:'متر'},deg:{en:'degrees',uz:'daraja',ru:'градусов',ar:'درجة'},
 sea:{en:'sea level',uz:'dengiz sathi',ru:'уровень моря',ar:'مستوى سطح البحر'},below:{en:'below sea level',uz:'dengiz sathidan past',ru:'ниже уровня моря',ar:'تحت مستوى سطح البحر'},above:{en:'above sea level',uz:'dengiz sathidan baland',ru:'выше уровня моря',ar:'فوق مستوى سطح البحر'},
 bz:{en:'below zero',uz:'noldan past',ru:'ниже нуля',ar:'تحت الصفر'},
 roundQ:{en:(v,u)=>`Dock ${v} at the nearest ${u}.`,uz:(v,u)=>`${v} ni eng yaqin ${u}ga yaxlitlang.`,ru:(v,u)=>`Округлите ${v} до ${u}.`,ar:(v,u)=>`قرّب ${v} إلى أقرب ${u}.`},
 u1:{en:'whole number',uz:'butun son',ru:'целого',ar:'عدد صحيح'},u10:{en:'ten',uz:'oʻnlik',ru:'десятков',ar:'عشرة'},u100:{en:'hundred',uz:'yuzlik',ru:'сотен',ar:'مئة'},u1000:{en:'thousand',uz:'minglik',ru:'тысяч',ar:'ألف'},
 half:{en:'Exactly halfway rounds up.',uz:'Aynan oʻrtasi yuqoriga yaxlitlanadi.',ru:'Ровно посередине — округляем вверх.',ar:'عند المنتصف تمامًا نقرّب إلى الأعلى.'},
 closer:{en:a=>`${a} is the closer dock.`,uz:a=>`${a} yaqinroq.`,ru:a=>`${a} ближе.`,ar:a=>`${a} هو الأقرب.`}};
const RKSCI=[{en:'Al-Battani measured the length of the solar year very precisely.',uz:'Al-Battoniy quyosh yilining uzunligini juda aniq oʻlchagan.',ru:'Аль-Баттани очень точно измерил длину солнечного года.',ar:'قاس البتّاني طول السنة الشمسية بدقة كبيرة.'},{en:'Al-Biruni estimated the radius of the Earth.',uz:'Beruniy Yer radiusini hisoblab chiqqan.',ru:'Аль-Бируни вычислил радиус Земли.',ar:'قدّر البيروني نصف قطر الأرض.'},{en:'Al-Khwarizmi’s name gave us the word “algorithm”, and his book gave us “algebra”.',uz:'Al-Xorazmiy nomidan “algoritm” soʻzi, kitobidan esa “algebra” kelib chiqqan.',ru:'От имени аль-Хорезми произошло слово «алгоритм», а от его книги — «алгебра».',ar:'من اسم الخوارزمي جاءت كلمة «خوارزمية»، ومن كتابه جاء «الجبر».'},{en:'Ulugh Beg’s observatory in Samarkand made a catalogue of more than a thousand stars.',uz:'Ulugʻbekning Samarqanddagi rasadxonasida mingdan ortiq yulduz katalogi tuzilgan.',ru:'В обсерватории Улугбека в Самарканде составили каталог более чем из тысячи звёзд.',ar:'في مرصد أولوغ بيك في سمرقند وُضع فهرس لأكثر من ألف نجم.'},{en:'Jamshid al-Kashi worked out π correct to 16 decimal places.',uz:'Jamshid al-Koshiy π sonini 16 xona aniqlikda hisoblagan.',ru:'Джамшид аль-Каши вычислил число π с точностью до 16 знаков после запятой.',ar:'حسب جمشيد الكاشي العدد π بدقة ستّ عشرة منزلة عشرية.'},{en:'Ibn al-Haytham tested his ideas about light with careful experiments.',uz:'Ibn al-Haysam yorugʻlik haqidagi gʻoyalarini puxta tajribalar bilan sinab koʻrgan.',ru:'Ибн аль-Хайсам проверял свои идеи о свете точными опытами.',ar:'اختبر ابن الهيثم أفكاره عن الضوء بتجارب دقيقة.'}];
const RKPL=[{v:-430,en:'the Dead Sea shore',uz:'Oʻlik dengiz sohili',ru:'берег Мёртвого моря',ar:'شاطئ البحر الميت',s:0},{v:-86,en:'Death Valley (USA)',uz:'Oʻlim vodiysi (AQSh)',ru:'Долина Смерти (США)',ar:'وادي الموت (أمريكا)',s:0},{v:-155,en:'Lake Assal (Djibouti)',uz:'Assal koʻli (Jibuti)',ru:'озеро Ассаль (Джибути)',ar:'بحيرة عسل (جيبوتي)',s:0},{v:-28,en:'the Caspian Sea surface',uz:'Kaspiy dengizi sathi',ru:'уровень Каспийского моря',ar:'سطح بحر قزوين',s:0},{v:-133,en:'the Qattara Depression (Egypt)',uz:'Qattara botigʻi (Misr)',ru:'впадина Каттара (Египет)',ar:'منخفض القطارة (مصر)',s:0},{v:455,en:'Tashkent',uz:'Toshkent',ru:'Ташкент',ar:'طشقند',s:0},{v:640,en:'Jabal al-Nour (Makkah)',uz:'Nur togʻi (Makka)',ru:'гора Нур (Мекка)',ar:'جبل النور (مكة)',s:0},
 {v:8849,en:'the top of Mount Everest',uz:'Everest choʻqqisi',ru:'вершина Эвереста',ar:'قمة إيفرست',s:1},{v:5895,en:'the top of Kilimanjaro',uz:'Kilimanjaro choʻqqisi',ru:'вершина Килиманджаро',ar:'قمة كليمنجارو',s:1},{v:5642,en:'the top of Elbrus',uz:'Elbrus choʻqqisi',ru:'вершина Эльбруса',ar:'قمة إلبروس',s:1},{v:-10935,en:'the Mariana Trench (deepest point)',uz:'Mariana botigʻi (eng chuqur joyi)',ru:'Марианская впадина (самая глубокая точка)',ar:'خندق ماريانا (أعمق نقطة)',s:1},{v:-3800,en:'the Titanic wreck on the sea floor',uz:'dengiz tubidagi «Titanik»',ru:'«Титаник» на дне океана',ar:'حطام تيتانيك في قاع البحر',s:1},{v:-430,en:'the Dead Sea shore',uz:'Oʻlik dengiz sohili',ru:'берег Мёртвого моря',ar:'شاطئ البحر الميت',s:1},{v:455,en:'Tashkent',uz:'Toshkent',ru:'Ташкент',ar:'طشقند',s:1}];
const RKSVG='<svg viewBox="0 0 40 56" aria-hidden="true"><path d="M20 3c8 7 10 18 7 31H13C10 21 12 10 20 3z" fill="#E9D7A8" stroke="#8A6A2B" stroke-width="2"/><path d="M13 33l-6 10 7-2M27 33l6 10-7-2" fill="#C99A3B" stroke="#8A6A2B" stroke-width="2" stroke-linejoin="round"/><path d="M16 37h8l-1.5 7h-5z" fill="#C2452D"/><path d="M14.5 15h11M14 21h12" stroke="#8A6A2B" stroke-width="2"/></svg>';

G('rocket',{title:'Number Line Rocket',subj:'Math',desc:'Fly a rocket along the number line: whole numbers, fractions, decimals and negatives.',run(ctx){
 mcCss();
 css('rkcss',`.rkt{background:radial-gradient(circle at 20% 20%,rgb(255 255 255/.5) 1px,transparent 2px) 0 0/38px 38px,radial-gradient(circle at 70% 60%,rgb(255 255 255/.35) 1px,transparent 2px) 0 0/53px 53px,linear-gradient(#1C2340,#3B3E68);border-radius:20px;padding:14px 10px 8px;color:#fff}
 .rkt .prompt{color:#fff;margin:4px 0 8px}.rkt .say{color:var(--ink)}.rkq{text-align:center}.rkt .hint{color:#d9dcf0;text-align:center;margin:2px 0}.rkt .rkbig{color:#F2C14E;font-size:1.35em}
 .nl{position:relative;height:124px;margin:14px 16px 6px;touch-action:none;cursor:pointer;user-select:none;-webkit-user-select:none}
 .nl .ln{position:absolute;left:0;right:0;top:80px;height:4px;background:#F2E7CF;border-radius:2px}
 .nl .tk{position:absolute;top:72px;width:2px;height:20px;background:#F2E7CF;transform:translateX(-1px)}.nl .tk.mi{top:76px;height:12px;opacity:.6}
 .nl .tk span{position:absolute;top:22px;left:50%;transform:translateX(-50%);font-size:13px;font-weight:700;white-space:nowrap;color:#fff}
 .nl .rk{position:absolute;top:24px;width:34px;height:48px;transform:translateX(-50%);outline:none;z-index:2}.nl .rk svg{width:100%;height:100%;display:block}.nl .rk:focus-visible{outline:2px dashed #F2C14E;outline-offset:3px}
 .nl.drag .rk{transition:none}.nl .rk.sm{transition:left .3s}
 .nl .tg{position:absolute;top:66px;width:14px;height:32px;border-radius:7px;background:#F2C14E;transform:translateX(-50%)}
 .nl .gp{position:absolute;top:70px;height:24px;background:rgb(242 193 78/.45);border-radius:6px}
 .nl .pad{position:absolute;top:74px;width:46px;height:10px;border-radius:5px;transform:translateX(-50%);background:#57c98a;box-shadow:0 0 18px 6px #57c98a}
 .nl .dust{position:absolute;top:66px;width:44px;height:22px;border-radius:50%;transform:translateX(-50%);background:radial-gradient(#d8cfb8,transparent 70%);animation:rkd .9s forwards}@keyframes rkd{from{opacity:1;transform:translateX(-50%) scale(.6)}to{opacity:0;transform:translateX(-50%) scale(1.6)}}
 .nl .dl{position:absolute;top:2px;transform:translateX(-50%);font-size:13px;font-weight:800;color:#F2C14E;white-space:nowrap}
 .nl.v{height:min(320px,46vh);width:200px;margin:10px auto}.nl.v .ln{left:70px;right:auto;top:0;bottom:0;width:4px;height:auto}
 .nl.v .tk{left:62px;top:auto;width:20px;height:2px;transform:translateY(1px)}.nl.v .tk.mi{left:66px;width:12px}.nl.v .tk span{top:50%;left:26px;transform:translateY(-50%)}
 .nl.v .rk{left:4px;top:auto;transform:translateY(50%)}.nl.v .tg{left:65px;top:auto;width:14px;height:14px;transform:translateY(50%)}.nl.v .gp{left:58px;width:28px;top:auto}
 .nl.v .pad,.nl.v .dust{left:72px;top:auto;transform:translateY(50%)}.nl.v .dl{left:96px;top:auto;transform:translateY(50%)}
 input[type=range].rng{width:100%;height:44px;accent-color:#C99A3B}
 .rkmeter{height:10px;border-radius:5px;background:rgb(255 255 255/.15);margin:6px 16px;overflow:hidden}.rkmeter i{display:block;height:100%;background:linear-gradient(90deg,#5b8def,#F2C14E,#e0603a);transition:width .4s}
 .rkcells{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:10px 0}.rkcells .btn{min-height:64px;min-width:72px;font-size:20px}
 .rkused{text-align:center;min-height:24px;font-weight:800;color:#F2C14E}
 .zl{position:relative;height:96px;margin:10px 16px;transition:transform .4s,opacity .4s}.zl.zm{opacity:0}.zl .ln{position:absolute;left:0;right:0;top:46px;height:4px;background:#F2E7CF}
 .zl .zg{position:absolute;top:18px;height:60px;border:0;background:transparent;border-radius:8px;cursor:pointer}.zl .zg:hover,.zl .zg:focus-visible{background:rgb(242 193 78/.25)}.zl .zg.bad{background:rgb(224 96 58/.35)}
 .zl .zt{position:absolute;top:40px;width:2px;height:16px;background:#F2E7CF;transform:translateX(-1px)}.zl .zt span{position:absolute;top:20px;left:50%;transform:translateX(-50%);font-size:12px;font-weight:700;color:#fff;white-space:nowrap}
 .zl .zb{position:absolute;top:30px;width:28px;height:48px;transform:translateX(-50%);border:0;border-radius:8px;background:transparent;cursor:pointer}.zl .zb:hover,.zl .zb:focus-visible{background:rgb(242 193 78/.3)}.zl .zb.bad{background:rgb(224 96 58/.45)}
 .rkpath{text-align:center;color:#F2C14E;font-weight:800;min-height:22px}
 @media (prefers-reduced-motion:reduce){.zl,.rkmeter i,.nl .rk.sm{transition:none}.nl .dust{animation:none;opacity:0}}`);
 const p=ctx.p,lang=curLang(),DIR=lang==='ar'?' dir="rtl" lang="ar"':'',W=L4,TF=(k,...a)=>(RK[k][lang]||RK[k].en)(...a);
 const age=p.age!=null?p.age:(ctx.grade!=null?ctx.grade+5:7),gr=ctx.grade!=null?ctx.grade:Math.max(0,age-5);
 const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const MODES=[['land','mLand',1],['hop','mHop',gr<=2],['fuel','mFuel',gr>=2&&gr<=5],['where','mWhere',gr>=1],['round','mRound',gr>=3&&gr<=4],['zoom','mZoom',gr>=5],['alt','mAlt',gr>=6]].filter(m=>m[2]);
 let mode=(p.gm&&p.gm.rocket)||'land';if(!MODES.some(m=>m[0]===mode))mode='land';const recent=[];
 const fresh=k=>{k=String(k);if(recent.includes(k))return false;recent.push(k);if(recent.length>5)recent.shift();return true};
 const host=()=>$('.rkb',ctx.el);
 const auto=s=>{if(isPreReader(p)||age<=6)say(s,lang)};
 const RKD={land:{en:'Find where a number lives on the number line, using the marks as clues.',uz:'Belgilarga qarab, son chiziqning qayerida turishini toping.',ru:'Найди, где число стоит на числовой прямой, по меткам-подсказкам.',ar:'اعثر على مكان الرقم على خط الأعداد مستعينًا بالعلامات.'},
  hop:{en:'Start at a number and hop forward or back. Tap where the rocket ends up.',uz:'Bir sondan boshlab oldinga yoki orqaga sakrang. Raketa qayerda toʻxtashini bosing.',ru:'Начни с числа и прыгай вперёд или назад. Нажми, где окажется ракета.',ar:'ابدأ من رقم واقفز للأمام أو للخلف. اضغط حيث يتوقف الصاروخ.'},
  fuel:{en:'Add fuel cells like +10 and +1 to reach the target in as few jumps as you can.',uz:'Nishonga iloji boricha kam sakrashda yetish uchun +10 va +1 kabi yoqilgʻi qoʻshing.',ru:'Добавляй топливо (+10, +1…), чтобы долететь до цели за наименьшее число прыжков.',ar:'أضف خلايا وقود مثل +10 و+1 لتصل إلى الهدف بأقل عدد من القفزات.'},
  where:{en:'The rocket has landed. Read the number line and choose its number.',uz:'Raketa qoʻndi. Sonlar chizigʻini oʻqib, uning sonini tanlang.',ru:'Ракета села. Посмотри на числовую прямую и выбери её число.',ar:'هبط الصاروخ. اقرأ خط الأعداد واختر رقمه.'},
  round:{en:'Dock the number at the nearest ten or hundred (rounding).',uz:'Sonni eng yaqin oʻnlik yoki yuzlikka joylang (yaxlitlash).',ru:'Причаль число к ближайшему десятку или сотне (округление).',ar:'أرسِ الرقم عند أقرب عشرة أو مئة (التقريب).'},
  zoom:{en:'Zoom into the line step by step to find a decimal like 0.37.',uz:'0.37 kabi oʻnli kasrni topish uchun chiziqni bosqichma-bosqich kattalashtiring.',ru:'Приближай прямую шаг за шагом, чтобы найти десятичную дробь, например 0,37.',ar:'كبّر الخط خطوة بخطوة لتجد عددًا عشريًا مثل 0.37.'},
  alt:{en:'A vertical line with negative numbers: temperatures and heights below sea level.',uz:'Manfiy sonli tik chiziq: harorat va dengiz sathidan pastdagi balandliklar.',ru:'Вертикальная прямая с отрицательными числами: температура и высота ниже уровня моря.',ar:'خط عمودي فيه أعداد سالبة: درجات الحرارة والارتفاع تحت سطح البحر.'}};
 function shell(){ctx.el.innerHTML=`${mxModeBar(MODES.map(m=>[m[0],RK[m[1]],RKD[m[0]]]),mode)}<div class="rkb"></div>`;
  mxBindModes(ctx.el,m=>{if(ctx.busy)return;mode=m;p.gm=p.gm||{};p.gm.rocket=m;save();shell()});next()}
 function next(){({land:landRound,hop:hopRound,fuel:fuelRound,where:whereRound,round:roundRound,zoom:zoomRound,alt:altRound})[mode]()}

 // ---- number formatting ----
 const fmtV=v=>{const a=Math.abs(v);let s=String(+a.toFixed(4));if(a>=1000&&Number.isInteger(+a.toFixed(4)))s=Math.round(a).toLocaleString('en-US');return (v<-1e-9?'−':'')+s};
 function lab(T,v){const neg=v<-1e-9,a=Math.abs(v),M=neg?'−':'';
  if(T.kind==='frac'){const n=Math.round(a*T.d);if(n%T.d===0)return{h:fmtV(v),s:numSay(fmtV(v),lang)};const w=Math.floor(n/T.d),r=n%T.d;
   if(T.mixed&&w)return{h:M+FHm(w,r,T.d),s:(neg?MINUSW[lang]+' ':'')+mixSay(w,r,T.d,lang)};return{h:M+FH(n,T.d),s:fracSay(neg?-n:n,T.d,lang)}}
  if(T.kind==='pct'){const t=Math.round(v*100)+'%';return{h:t,s:t}}
  if(T.kind==='dec'){const t=fmtV(+v.toFixed(T.p||2));return{h:t,s:numSay(t,lang)}}
  return{h:fmtV(v),s:numSay(fmtV(v),lang)}}
 function eqOf(T){const v=T.v;if(T.absOf)return `|−${T.absOf}| = ${T.absOf}`;
  const dp=x=>{const p=x.toFixed(4).replace(/0+$/,'').split('.')[1];return p?p.length:0};
  const frac=()=>{const pl=Math.max(dp(v),1),D=10**pl,N=Math.round(Math.abs(v)*D),g=gcd(N,D);return `${v<0?'−':''}${N/g}/${D/g}`};
  if(T.kind==='frac'){const n=Math.round(v*T.d),g=gcd(n,T.d),r=[`${n<0?'−':''}${Math.abs(n)}/${T.d}`];if(g>1)r.push(`${n<0?'−':''}${Math.abs(n)/g}/${T.d/g}`);r.push(fmtV(+v.toFixed(3)));if(v>0&&v<=1)r.push(+(v*100).toFixed(1)+'%');return [...new Set(r)].join(' = ')}
  if(T.kind==='dec'||T.kind==='pct'){if(Number.isInteger(v))return fmtV(v);const r=[T.kind==='pct'?Math.round(v*100)+'%':fmtV(v)];r.push(T.kind==='pct'?fmtV(v):'',frac());if(T.kind==='dec'&&v>0&&v<1)r.push(+(v*100).toFixed(1)+'%');return [...new Set(r.filter(Boolean))].join(' = ')}
  return fmtV(v)}
 // ---- line content ladder (6 stages of 5 levels per band) ----
 function rng(min,max,mi,lb,o={}){const T={min,max,mi,minor:[],major:[],step:mi,tol:0,kind:'int',...o};const n=Math.round((max-min)/mi);
  for(let i=0;i<=n;i++){const v=+(min+i*mi).toFixed(6);T.minor.push(v);const q=(v-min)/lb;if(Math.abs(q-Math.round(q))<1e-6)T.major.push(v)}if(!T.major.includes(max))T.major.push(max);return T}
 const nz=(a,b)=>{let v;do v=rnd(a,b);while(v===0);return v};
 const frac=(T,d,lo,hi,neg)=>{let n;do n=rnd(Math.ceil(lo*d)+1,Math.floor(hi*d)-1);while(n%d===0);T.kind='frac';T.d=d;T.v=(neg?-1:1)*n/d;return T};
 function landTask(L,t){const R=Math.random;let T;
  if(L===0){
   if(t===0)T={...rng(0,10,1,1),v:rnd(1,9)};else if(t===1)T={...rng(0,10,1,5),v:pick([1,2,3,4,6,7,8,9])};
   else if(t===2)T={...rng(0,20,1,5),v:rnd(1,19)};else if(t===3)T={...rng(0,20,1,10),v:nz(1,19)};
   else if(t===4)T=R()<.5?{...rng(0,20,2,10),v:rnd(1,9)*2}:{...rng(0,50,5,10),v:rnd(1,9)*5};
   else T=R()<.5?{...rng(0,20,1,20),v:rnd(1,19)}:{...rng(0,100,10,50,{step:1,tol:2}),v:rnd(3,97)}}
  else if(L===1){
   if(t===0)T={...rng(0,100,5,10,{step:1,tol:2}),v:rnd(3,97)};else if(t===1)T={...rng(0,100,10,50,{step:1,tol:3}),v:rnd(3,97)};
   else if(t===2){const d=pick([2,4,3,8,6]),hi=d<=4&&R()<.5?2:1;T=frac(rng(0,hi,1/d,1,{step:1/d,tol:.001}),d,0,hi)}
   else if(t===3){const hi=pick([1,2]);T={...rng(0,hi,.1,.5,{step:.1,tol:.001}),kind:R()<.3?'frac':'dec',d:10,p:1};let k;do k=rnd(1,hi*10-1);while(k%10===0);T.v=k/10}
   else if(t===4)T={...rng(0,1000,100,R()<.5?100:500,{step:5,tol:15}),v:rnd(1,199)*5};
   else{const c=rnd(0,2);if(c===0){const d=pick([3,4,6,8,5]);T=frac(rng(0,3,1/d,1,{step:1/d,tol:.001,mixed:true}),d,0,3)}else if(c===1)return landTask(1,3);else T={...rng(0,1000,100,1000,{step:5,tol:25}),v:rnd(1,199)*5}}}
  else if(L===2){
   if(t===5)return landTask(2,rnd(0,4));
   if(t===0)T=frac(rng(0,1,.25,.5,{step:.005,tol:.03}),pick([2,3,4,5,6,8,10]),0,1);
   else if(t===1){T={...rng(0,1,.1,.5,{step:.005,tol:.025}),kind:R()<.4?'pct':'dec',p:2};T.v=rnd(5,95)/100;if(T.kind==='pct'&&T.v*100%5)T.v=rnd(1,19)*5/100}
   else if(t===2)T=frac(rng(0,3,.5,1,{step:.01,tol:.06,mixed:R()<.6}),pick([2,3,4,5,8]),0,3);
   else if(t===3)T={...rng(-10,10,1,5),v:R()<.75?rnd(-9,-1):rnd(1,9)};
   else{T=rng(-5,5,1,5,{step:.05,tol:.15,mixed:R()<.5});if(R()<.5)frac(T,pick([2,4]),0,5,R()<.8);else{T.kind='dec';T.p=2;T.v=-pick([.5,1.5,2.5,3.5,4.5,.25,.75,1.25,2.75,3.25,4.75])}}}
  else{
   if(t===5){if(R()<.4){const a=rnd(2,9);T={...rng(-10,10,1,5),v:a,absOf:a};return T}return landTask(3,rnd(0,4))}
   if(t===0){T=rng(-10,10,1,5,{step:.05,tol:.2,mixed:R()<.5});R()<.3?(T.v=nz(-9,9)):frac(T,pick([2,4]),0,10,R()<.75)}
   else if(t===1){T={...rng(-1,1,.1,.5,{step:.005,tol:.03}),kind:'dec',p:2};T.v=-(rnd(1,99)/100)*(R()<.8?1:-1)}
   else if(t===2)T={...rng(-100,100,10,100,{step:1,tol:3}),v:nz(-97,97)};
   else if(t===3)T={...rng(0,1e6,1e5,5e5,{step:1000,tol:20000}),v:rnd(1,99)*10000};
   else{T={...rng(.3,.4,.01,.05,{step:.001,tol:.002}),kind:'dec',p:3};let k;do k=rnd(1,99);while(k%10===0);T.v=+(.3+k/1000).toFixed(3)}}
  return T}
 const stageT=()=>tier(ctx,6);
 function newTask(){let T,k=0;do{T=landTask(ctx.L,stageT());k++}while(!fresh(T.v)&&k<10);T.lab=T.absOf?{h:`|−${T.absOf}|`,s:`${W(RK.abs)} ${MINUSW[lang]} ${T.absOf}`}:lab(T,T.v);return T}

 // ---- generic line (Land + Altitude) ----
 function lineUI(T,{ph,ps,skill,winMsg,tick}){const h=host();let val,tries=0,shown=false,lastD=null,lock=false;const span=T.max-T.min,V=!!T.vert,side=V?'bottom':'left';
  const snap=x=>{const s=T.step;const v=T.min+Math.round((x-T.min)/s)*s;return Math.min(T.max,Math.max(T.min,+v.toFixed(6)))};
  let k=0;do{val=snap(T.min+Math.random()*span);k++}while(Math.abs(val-T.v)<span*.25&&k<60);
  const pc=v=>(v-T.min)/span*100,tl=tick||(v=>fmtV(v));
  h.innerHTML=`<div class="rkt"><div class="rkq"${DIR}><p class="prompt">${ph}</p>${sayBtn(ps,lang,W(MCW.listen))}<p class="hint">${W(RK.how)}</p></div>
  <div class="nl${V?' v':''}"><div class="ln"></div>${T.minor.filter(t=>!T.major.includes(t)).map(t=>`<div class="tk mi" style="${side}:${pc(t)}%"></div>`).join('')}${T.major.map(t=>`<div class="tk" style="${side}:${pc(t)}%"><span>${tl(t)}</span></div>`).join('')}
   <div class="rk sm" role="slider" tabindex="0" aria-valuemin="${T.min}" aria-valuemax="${T.max}" aria-label="${esc(W(RK.mLand))}" style="${side}:${pc(val)}%">${RKSVG}</div></div>
  ${V?'':`<input class="rng" type="range" min="${T.min}" max="${T.max}" step="${T.step}" value="${val}" aria-label="${esc(W(RK.mLand))}">`}<div class="rkmeter" hidden><i></i></div></div>
  <div class="row" style="justify-content:center;margin-top:10px"><button class="btn pri lnb">${W(RK.launch)}</button></div><div class="fb"${DIR} style="text-align:center"></div>`;
  const nl=$('.nl',h),rk=$('.rk',h),rg=$('.rng',h);
  const put=v=>{val=snap(v);rk.style[side]=pc(val)+'%';rk.setAttribute('aria-valuenow',val);rk.setAttribute('aria-valuetext',fmtV(val));if(rg){rg.value=val;rg.setAttribute('aria-valuetext',fmtV(val))}};put(val);
  const fromEv=e=>{const r=$('.ln',h).getBoundingClientRect();const f=V?(r.bottom-e.clientY)/r.height:(e.clientX-r.left)/r.width;return T.min+Math.max(0,Math.min(1,f))*span};
  let drag=false;nl.onpointerdown=e=>{if(lock)return;drag=true;nl.classList.add('drag');rk.classList.remove('sm');try{nl.setPointerCapture(e.pointerId)}catch(_){}put(fromEv(e))};
  nl.onpointermove=e=>{if(drag)put(fromEv(e))};nl.onpointerup=nl.onpointercancel=()=>{if(drag){drag=false;nl.classList.remove('drag');sfx('tap')}};
  if(rg)rg.oninput=()=>{rk.classList.remove('sm');put(+rg.value)};
  rk.onkeydown=e=>{const m={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:10,PageDown:-10}[e.key];if(m){e.preventDefault();put(val+m*T.step)}};
  const add=(cls,v,html='')=>{const d=document.createElement('div');d.className=cls;d.style[side]=pc(v)+'%';d.innerHTML=html;nl.appendChild(d);return d};
  const btn=$('.lnb',h);
  btn.onclick=()=>{if(lock||ctx.busy)return;if(shown){lock=true;return next()}lock=true;sfx('whoosh');$$('.pad,.dust,.dl',nl).forEach(x=>x.remove());
   const svg=$('svg',rk);if(!RM&&svg.animate)svg.animate([{transform:'translateY(0)'},{transform:'translateY(-60px) rotate(8deg)'},{transform:'translateY(0)'}],{duration:650,easing:'ease-in-out'});
   setTimeout(()=>{const d=Math.abs(val-T.v),fb=$('.fb',h);
    if(d<=T.tol+1e-9){add('pad',val);sfx('good');ctx.win(winMsg?winMsg():`${W(RK.perfect)} ${eqOf(T)}`,tries===0,next,skill);return}
    lock=false;tries++;sfx('bad');add('dust',val);add('dl',val,`Δ = ${fmtV(+d.toFixed(4))}`);fb.className='fb bad';
    const dir=V?(val<T.v?W(RK.up):W(RK.down)):val<T.v?W(RK.right):W(RK.left);
    const mt=$('.rkmeter',h);mt.hidden=false;$('i',mt).style.width=Math.max(4,100-d/span*200)+'%';
    let msg=`${TF('at',lab(T,val).h)} ${dir}`,ms=`${TF('at',lab(T,val).s)} ${dir}`;if(lastD!=null){const w=' '+(d<lastD?W(RK.warm):W(RK.cold));msg+=w;ms+=w}lastD=d;
    if(tries===2){let a=T.min,b=T.max;T.minor.forEach(t=>{if(t<=T.v+1e-9&&t>a)a=t;if(t>=T.v-1e-9&&t<b)b=t});if(b-a<1e-9){const i=T.minor.indexOf(a);a=T.minor[Math.max(0,i-1)];b=T.minor[Math.min(T.minor.length-1,i+1)]}
     const g=add('gp',a);g.style[V?'height':'width']=(pc(b)-pc(a))+'%';msg+=' '+W(RK.gap);ms+=' '+W(RK.gap)}
    if(tries>=3){add('tg',T.v);shown=true;msg=`${W(RK.marker)} ${eqOf(T)}`;ms=W(RK.marker);btn.textContent=W(RK.newT)}
    fb.innerHTML=msg;say(ms,lang)},RM?0:650)};
  auto(ps)}
 // Land: the line is drawn left-to-right in every language, so "right" always means bigger
 function landRound(){const T=newTask(),t=stageT();
  lineUI(T,{ph:TF('landOn',`<span class="rkbig">${T.lab.h}</span>`),ps:TF('landOn',T.lab.s),skill:'number line',winMsg:()=>`${W(RK.perfect)} ${eqOf(T)}${t===5&&Math.random()<.5?' · '+W(pick(RKSCI)):''}`})}

 // ---- Altitude Line (vertical; negatives) ----
 function altRound(){const t=Math.min(3,tier(ctx,4)+(gr>=8?1:0));let T,name,nameS,k=0;
  do{if(t<=1){T=t===0?{...rng(-10,10,1,5),v:R0(-9,9)}:{...rng(-30,40,5,10,{step:1,tol:1}),v:R0(-29,39)};T.unit='°C';name=`${fmtV(T.v)} °C`;nameS=`${numSay(fmtV(T.v),lang)} ${W(RK.deg)}`}
   else{const pl=pick(RKPL.filter(x=>x.s===t-2));T=t===2?rng(-500,700,50,100,{step:5,tol:25}):rng(-12000,10000,1000,2000,{step:50,tol:400});T.v=pl.v;T.unit='m';const nm=pl[lang]||pl.en;name=`${nm} (${fmtV(pl.v)} m)`;nameS=`${nm}, ${numSay(fmtV(pl.v),lang)} ${W(RK.m)}`}k++}while(!fresh('a'+T.v)&&k<10);
  T.vert=true;
  const tick=v=>v===0&&T.unit==='m'?`0 · ${W(RK.sea)}`:fmtV(v)+(v===0&&T.unit==='°C'?' °C':'');
  const wm=()=>T.unit==='m'?`${name}: ${Math.abs(T.v).toLocaleString('en-US')} m ${T.v<0?W(RK.below):W(RK.above)}`:`${fmtV(T.v)} °C${T.v<0?` = ${Math.abs(T.v)}° ${W(RK.bz)}`:''}`;
  lineUI(T,{ph:TF('altQ',`<span class="rkbig">${name}</span>`),ps:TF('altQ',nameS),skill:'negative numbers',winMsg:()=>`${W(RK.perfect)} ${wm()}`,tick})}
 function R0(a,b){return Math.random()<.7?rnd(a,-1):nz(a,b)}

 // ---- Where Did It Land? ----
 function whereRound(){const T=newTask();if(T.absOf){T.absOf=0;T.lab=lab(T,T.v)}
  const st=T.kind==='frac'?1/T.d:T.kind==='dec'?(T.p===3?.01:T.p===2?.1:.1):T.kind==='pct'?.1:T.mi;
  const c=[T.v];for(const m of shuffle([1,-1,2,-2,3,-3])){const x=+(T.v+m*st).toFixed(6);if(x>=T.min&&x<=T.max&&!c.some(y=>lab(T,y).h===lab(T,x).h))c.push(x);if(c.length===3)break}
  const ord=shuffle(c.map((_,i)=>i)),pc=v=>(v-T.min)/(T.max-T.min)*100;
  const line=`<div class="rkt"><div class="nl" style="cursor:default"><div class="ln"></div>${T.minor.filter(t=>!T.major.includes(t)).map(t=>`<div class="tk mi" style="left:${pc(t)}%"></div>`).join('')}${T.major.map(t=>`<div class="tk" style="left:${pc(t)}%"><span>${fmtV(t)}</span></div>`).join('')}<div class="rk" style="left:${pc(T.v)}%">${RKSVG}</div><div class="pad" style="left:${pc(T.v)}%"></div></div></div>`;
  mcPick(host(),{q:`${line}<p style="margin:8px 0 0">${W(RK.whereQ)}</p>`,qs:W(RK.whereQ),o:ord.map(i=>({h:lab(T,c[i]).h,s:lab(T,c[i]).s})),r:ord.indexOf(0),
   done:ok=>ok?ctx.win(`${W(RK.whereW)} ${eqOf(T)}`,true,next,'number line'):ctx.lose(`${TF('landedAt',lab(T,T.v).s)} ${eqOf(T)}`,next)})}

 // ---- Hop Rocket (ages 5–8) ----
 function hopRound(){let i=0,right=0;const t=tier(ctx,4);
  const item=()=>{const max=t>=2?20:10;let s,steps,k=0;
   do{if(t===0){const n=rnd(1,4);s=rnd(0,max-n);steps=[n]}else if(t===1){const n=rnd(1,4);s=rnd(n,max);steps=[-n]}else if(t===2){const n=nz(-6,6);s=n>0?rnd(0,max-n):rnd(-n,max);steps=[n]}else{const a=rnd(2,6),b=rnd(1,4);s=rnd(0,max-a);steps=[a,-b]}k++}while(!fresh('h'+s+steps)&&k<10);
   const end=steps.reduce((x,y)=>x+y,s);const T=rng(0,max,1,max>10?2:1);const pc=v=>v/max*100;
   const sh=steps.map(n=>n>0?`+${n}`:`−${-n}`).join(' '),ss=steps.map(n=>`${n>0?W(RK.fwd):W(RK.back)} ${Math.abs(n)}`).join(`, ${W(RK.then)} `);
   const opts=[end];for(const m of shuffle([1,-1,2,-2]))if(end+m>=0&&end+m<=max&&opts.length<3)opts.push(end+m);const ord=shuffle(opts);
   const q=TF('hopQ',`<span class="rkbig">${s}</span>`,`<span class="rkbig">${sh}</span>`),qs=TF('hopQ',s,ss);
   const h=host();h.innerHTML=`<div class="rkt"><div class="rkq"${DIR}><p class="prompt">${q}</p>${sayBtn(qs,lang,W(MCW.listen))}</div>
    <div class="nl" style="cursor:default"><div class="ln"></div>${T.minor.map(v=>`<div class="tk${T.major.includes(v)?'':' mi'}" style="left:${pc(v)}%">${T.major.includes(v)?`<span>${v}</span>`:''}</div>`).join('')}<div class="rk sm" style="left:${pc(s)}%">${RKSVG}</div></div>
    <p class="rkpath">${i+1}/3</p></div><div class="mco">${ord.map(v=>`<button class="btn mcb" data-v="${v}">${v}</button>`).join('')}</div><div class="fb"${DIR} style="text-align:center"></div>`;
   auto(qs);
   $$('.mcb',h).forEach(b=>b.onclick=()=>{if(ctx.busy)return;const pickd=+b.dataset.v;say(String(pickd),lang);$$('.mcb',h).forEach(x=>{x.disabled=true;x.classList.toggle('on',x===b)});
    const path=[];let x=s;steps.forEach(n=>{for(let j=0;j<Math.abs(n);j++){x+=Math.sign(n);path.push(x)}});const rk=$('.rk',h),pth=$('.rkpath',h);let j=0;
    const hop=()=>{if(j>=path.length)return land();rk.style.left=pc(path[j])+'%';const sv=$('svg',rk);if(!RM&&sv.animate)sv.animate([{transform:'translateY(0)'},{transform:'translateY(-22px)'},{transform:'translateY(0)'}],{duration:300});sfx('pop');pth.textContent=`${s} → ${path[j]}`;j++;setTimeout(hop,RM?60:360)};
    const land=()=>{const ok=pickd===end,fb=$('.fb',h);if(ok)right++;fb.className='fb '+(ok?'ok':'bad');fb.innerHTML=(ok?'✓ ':'')+TF('landedAt',end);sfx(ok?'good':'bad');say(fb.textContent.replace('✓',''),lang);
     i++;const nb=document.createElement('div');nb.className='row';nb.style.justifyContent='center';nb.innerHTML=`<button class="btn pri">${W(RK.nextB)}</button>`;h.appendChild(nb);
     $('button',nb).onclick=()=>{if(i<3)return item();if(right>=2)ctx.win(TF('s3w',right),right===3,next,'addition');else if(isPreReader(p)){fb.textContent=TF('s3l',right);say(fb.textContent,lang);i=0;right=0;setTimeout(item,RM?0:1200)}else ctx.lose(TF('s3l',right),next)}};
    setTimeout(hop,200)})};
  item()}

 // ---- Fuel Cells ----
 function fuelRound(){const t=Math.min(3,tier(ctx,4)+(gr>=4?1:0));const cells=[[10,1],[10,5,1],[10,5,1,-2],[25,10,5,-1]][t];let target,max,best,k=0;
  const bfs=(tg,mx)=>{const D=new Map([[0,0]]),Q=[0];while(Q.length){const x=Q.shift();if(x===tg)return D.get(x);for(const c of cells){const y=x+c;if(y<-20||y>mx+30||D.has(y))continue;D.set(y,D.get(x)+1);Q.push(y)}}return 99};
  do{target=t===0?rnd(11,39):t===1?rnd(6,49):t===2?rnd(3,59):rnd(20,120);if(target%10===0)target+=pick([-1,1])*(t>=2?2:1);max=Math.ceil((target+12)/10)*10;best=bfs(target,max);k++}while((!fresh('f'+target)||best>8)&&k<20);
  let pos=0,used=[],clean=true;const lb=max>100?50:10,T=rng(0,max,max>100?10:5,lb),pc=v=>v/max*100;
  const h=host(),q=TF('fuelQ',`<span class="rkbig">${target}</span>`),qs=TF('fuelQ',target);
  h.innerHTML=`<div class="rkt"><div class="rkq"${DIR}><p class="prompt">${q}</p>${sayBtn(qs,lang,W(MCW.listen))}</div>
   <div class="nl" style="cursor:default"><div class="ln"></div>${T.minor.map(v=>`<div class="tk${T.major.includes(v)?'':' mi'}" style="left:${pc(v)}%">${T.major.includes(v)?`<span>${v}</span>`:''}</div>`).join('')}<div class="tg" style="left:${pc(target)}%"></div><div class="rk sm" style="left:0%">${RKSVG}</div></div>
   <p class="rkused"></p></div><div class="rkcells">${cells.map(c=>`<button class="btn" data-c="${c}">${c>0?'+'+c:'−'+(-c)}</button>`).join('')}</div>
   <div class="row" style="justify-content:center"><button class="btn sm un">${W(RK.undo)}</button><button class="btn sm rs">${W(RK.reset)}</button></div><div class="fb"${DIR} style="text-align:center"></div>`;
  auto(qs);const rk=$('.rk',h),fb=$('.fb',h);
  const upd=()=>{rk.style.left=pc(Math.max(0,Math.min(max,pos)))+'%';$('.rkused',h).textContent=used.length?`${used.map(c=>c>0?'+'+c:'−'+(-c)).join(' ')} = ${pos}`:'0'};upd();
  $$('.rkcells .btn',h).forEach(b=>b.onclick=()=>{if(ctx.busy)return;const c=+b.dataset.c;if(pos+c<0||pos+c>max){sfx('bad');return}pos+=c;used.push(c);sfx('pop');fb.textContent='';upd();
   if(pos===target){if(used.length<=best){sfx('good');ctx.win(`${TF('fuelWin',used.length)} ${used.map(c=>c>0?'+'+c:'−'+(-c)).join(' ')} = ${target}`,clean,next,'number sense')}else{clean=false;fb.className='fb bad';fb.textContent=TF('used',used.length,best);say(fb.textContent,lang)}}});
  $('.un',h).onclick=()=>{if(!used.length)return;clean=false;pos-=used.pop();upd();sfx('tap')};
  $('.rs',h).onclick=()=>{clean=false;pos=0;used=[];fb.textContent='';upd();sfx('tap')}}

 // ---- Zoom Lens (decimal place value) ----
 function zoomRound(){const t=Math.min(2,tier(ctx,3)+(gr>=7?1:0));let v,lo,unit,levels,k=0;
  do{if(t===0){v=rnd(1,99)/100;lo=0;unit=1;levels=2}else if(t===1){v=rnd(0,9)+rnd(1,99)/100;lo=0;unit=10;levels=3}else{v=rnd(1,999)/1000;lo=0;unit=1;levels=3}v=+v.toFixed(3);k++}while((!fresh('z'+v)||Math.round(v*1000)%10===0&&t===2||Math.round(v*100)%10===0&&t<2)&&k<20);
  const dps=t===2?3:2;let L=0,tries=0;const crumbs=[];const vs=fmtV(v),vS=numSay(vs,lang);
  const draw=()=>{const span=unit/10**L,step=span/10,last=L===levels-1,h=host(),pc=x=>(x-lo)/span*100;const fx=x=>fmtV(+x.toFixed(dps));
   const q=last?TF('zoomLast',`<span class="rkbig">${vs}</span>`):TF('zoomQ',`<span class="rkbig">${vs}</span>`),qs=last?TF('zoomLast',vS):TF('zoomQ',vS);
   let s='';for(let i=0;i<=10;i++){const x=lo+i*step;s+=`<div class="zt" style="left:${i*10}%"><span>${fx(x)}</span></div>`}
   if(!last)for(let i=0;i<10;i++)s+=`<button class="zg" data-i="${i}" style="left:${i*10}%;width:10%" aria-label="${fx(lo+i*step)}–${fx(lo+(i+1)*step)}"></button>`;else for(let i=0;i<=10;i++)s+=`<button class="zb" data-i="${i}" style="left:${i*10}%" aria-label="${fx(lo+i*step)}"></button>`;
   h.innerHTML=`<div class="rkt"><div class="rkq"${DIR}><p class="prompt">${q}</p>${sayBtn(qs,lang,W(MCW.listen))}</div><p class="rkpath">${crumbs.join(' → ')||'&nbsp;'}</p><div class="zl"><div class="ln"></div>${s}</div></div><div class="fb"${DIR} style="text-align:center"></div>`;
   const zl=$('.zl',h);
   $$(last?'.zb':'.zg',h).forEach(b=>b.onclick=()=>{if(ctx.busy)return;const i=+b.dataset.i;const a=lo+i*step;
    if(!last){if(v>=a-1e-9&&v<a+step-1e-9){sfx('whoosh');crumbs.push(fx(a));zl.style.transformOrigin=`${(i+.5)*10}% 50%`;zl.style.transform='scaleX(4)';zl.classList.add('zm');setTimeout(()=>{lo=+a.toFixed(6);L++;draw()},RM?0:380)}
     else{tries++;sfx('bad');b.classList.add('bad');const g=Math.floor((v-lo)/step+1e-9);const f=$('.fb',h);f.className='fb bad';f.textContent=TF('between',fx(lo+g*step),fx(lo+(g+1)*step))}}
    else{if(Math.abs(a-v)<1e-9){sfx('good');const parts=[];let r=v,pl=1;const iv=Math.floor(v);if(iv)parts.push(String(iv));const ds=vs.split('.')[1]||'';ds.split('').forEach((d,j)=>{if(+d)parts.push('0.'+'0'.repeat(j)+d)});ctx.win(`${W(RK.zoomW)} ${vs} = ${parts.join(' + ')}`,tries===0,next,'decimals')}
     else{tries++;sfx('bad');b.classList.add('bad');const f=$('.fb',h);f.className='fb bad';f.textContent=TF('at',fx(a))+' '+(a<v?W(RK.right):W(RK.left))}}});
   if(L===0)auto(qs)};
  draw()}

 // ---- Rounding Dock (ages 8–10) ----
 function roundRound(){let i=0,right=0;const t=Math.min(3,tier(ctx,4)+(gr>=4?1:0));
  const item=()=>{let v,u,k=0;
   do{if(t===0){u=10;v=rnd(11,99)}else if(t===1){u=10;v=rnd(101,999)}else if(t===2){u=100;v=rnd(101,9999)}else if(Math.random()<.5){u=1;v=rnd(11,99)/10}else{u=1000;v=rnd(1001,99999)}k++}while((!fresh('r'+v)||Math.abs(v/u-Math.round(v/u))<1e-9)&&k<20);
   const lo=+(Math.floor(v/u+1e-9)*u).toFixed(1),hi=+(lo+u).toFixed(1),up=v-lo>=u/2-1e-9,ans=up?hi:lo,pc=x=>(x-lo)/u*100,F=x=>fmtV(x);
   let tk='';for(let j=0;j<=10;j++)tk+=`<div class="tk${j%5?' mi':''}" style="left:${j*10}%">${j===0||j===10?`<span>${F(lo+j*u/10)}</span>`:''}</div>`;
   const line=`<div class="rkt"><div class="nl" style="cursor:default"><div class="ln"></div>${tk}<div class="pad" style="left:0%"></div><div class="pad" style="left:100%"></div><div class="rk" style="left:${pc(v)}%">${RKSVG}</div><div class="dl" style="left:${pc(v)}%">${F(v)}</div></div><p class="rkpath">${i+1}/3</p></div>`;
   const un=W(RK['u'+u]),q=TF('roundQ',`<span class="rkbig">${F(v)}</span>`,un),qs=TF('roundQ',numSay(F(v),lang),un);
   mcPick(host(),{q:`${line}<p style="margin:6px 0 0">${q}</p>`,qs,o:[{h:F(lo),s:numSay(F(lo),lang)},{h:F(hi),s:numSay(F(hi),lang)}],r:up?1:0,done:ok=>{if(ok)right++;i++;const h=host(),fb=$('.fb',h);fb.className='fb '+(ok?'ok':'bad');
    fb.textContent=(ok?'✓ ':'')+TF('closer',F(ans))+(Math.abs(v-lo-u/2)<1e-9?' '+W(RK.half):'');
    const nb=document.createElement('div');nb.className='row';nb.style.justifyContent='center';nb.innerHTML=`<button class="btn pri">${W(RK.nextB)}</button>`;h.appendChild(nb);
    $('button',nb).onclick=()=>{if(i<3)return item();right>=2?ctx.win(TF('s3w',right),right===3,next,'rounding'):ctx.lose(TF('s3l',right),next)}}})};
  item()}
 shell();
}});
