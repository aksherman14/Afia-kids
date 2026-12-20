// ---- shared fraction/number words + multiple-choice helper (used by Bakery and Rocket) ----
const FRW={en:{2:['half','halves'],3:['third','thirds'],4:['quarter','quarters'],5:['fifth','fifths'],6:['sixth','sixths'],7:['seventh','sevenths'],8:['eighth','eighths'],9:['ninth','ninths'],10:['tenth','tenths'],12:['twelfth','twelfths'],100:['hundredth','hundredths']},
 ru1:{2:'вторая',3:'третья',4:'четвёртая',5:'пятая',6:'шестая',7:'седьмая',8:'восьмая',9:'девятая',10:'десятая',12:'двенадцатая',100:'сотая'},
 ru2:{2:'вторых',3:'третьих',4:'четвёртых',5:'пятых',6:'шестых',7:'седьмых',8:'восьмых',9:'девятых',10:'десятых',12:'двенадцатых',100:'сотых'},
 ar1:{2:'نصف',3:'ثلث',4:'ربع',5:'خمس',6:'سدس',7:'سبع',8:'ثمن',9:'تسع',10:'عشر'},arP:{3:'أثلاث',4:'أرباع',5:'أخماس',6:'أسداس',7:'أسباع',8:'أثمان',9:'أتساع',10:'أعشار'}};
const MINUSW={en:'minus',uz:'minus',ru:'минус',ar:'سالب'};
function fracSay(n,d,lang=curLang()){const neg=n<0;n=Math.abs(n);let s;
 if(d===1)s=String(n);
 else if(lang==='uz')s=n===1&&d===2?'yarim':`${d} dan ${n}`;
 else if(lang==='ru'){const a=FRW.ru1[d],b=FRW.ru2[d];s=!a?`${n} из ${d}`:n===1?'одна '+a:n===2?'две '+b:n+' '+b}
 else if(lang==='ar'){const a=FRW.ar1[d],pl=FRW.arP[d];s=!a||n>10?`${n} من ${d}`:n===1?a:n===2?a+'ان':pl?`${n} ${pl}`:`${n} من ${d}`}
 else{const w=FRW.en[d];s=w?(n===1?'one '+w[0]:n+' '+w[1]):`${n} over ${d}`}
 return (neg?MINUSW[lang]+' ':'')+s}
function mixSay(w,n,d,lang=curLang()){const f=fracSay(n,d,lang);return lang==='uz'?`${w} butun ${f}`:lang==='ru'?`${w} и ${f}`:lang==='ar'?`${w} و${f}`:`${w} and ${f}`}
function numSay(v,lang=curLang()){const s=String(v).replace('−','-');const neg=s.startsWith('-');let t=neg?s.slice(1):s;if(lang==='ru'||lang==='uz')t=t.replace('.',',');return (neg?MINUSW[lang]+' ':'')+t}
const FH=(n,d)=>`<span class="frac"><span>${n}</span><span>${d}</span></span>`;
const FHm=(w,n,d)=>`<span class="mixn">${w}${FH(n,d)}</span>`;
const lcmN=(a,b)=>a/gcd(a,b)*b;
const MCW={listen:{en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'},check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'}};
function mcCss(){css('mccss',`.frac{display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;vertical-align:middle;font-weight:800;margin:0 2px}.frac>span+span{border-top:2px solid;padding-top:2px}.mixn{display:inline-flex;align-items:center;gap:2px;font-weight:800}
 .mco{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:12px 0}.mcb{min-height:72px;min-width:96px;font-size:20px}.mcb.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}`)}
function mcPick(host,{q,qs,o,r,done}){const lang=curLang(),DIR=lang==='ar'?' dir="rtl" lang="ar"':'';mcCss();
 host.innerHTML=`<div${DIR} style="text-align:center"><div class="prompt">${q}</div>${sayBtn(qs,lang,L4(MCW.listen))}</div><div class="mco">${o.map((x,i)=>`<button class="btn mcb" data-i="${i}">${x.h}</button>`).join('')}</div>
 <div class="row" style="justify-content:center"><button class="btn pri mck" disabled>${L4(MCW.check)}</button></div><div class="fb"${DIR} style="text-align:center"></div>`;
 let sel=-1;const ck=$('.mck',host);
 $$('.mcb',host).forEach(b=>b.onclick=()=>{sel=+b.dataset.i;$$('.mcb',host).forEach(x=>x.classList.toggle('on',x===b));ck.disabled=false;sfx('tap');say(o[sel].s,lang)});
 ck.onclick=()=>{if(sel<0)return;ck.disabled=true;$$('.mcb',host).forEach(x=>x.disabled=true);sfx(sel===r?'good':'bad');done(sel===r,sel)};
 if(isPreReader(P()))say(qs,lang)}

const BK={mOrders:{en:'Orders',uz:'Buyurtmalar',ru:'Заказы',ar:'الطلبات'},mSame:{en:'Which is more?',uz:'Qaysi koʻproq?',ru:'Что больше?',ar:'أيّهما أكثر؟'},mShare:{en:'Fair Share',uz:'Teng ulush',ru:'Делим поровну',ar:'قسمة عادلة'},mTray:{en:'Part of a part ×',uz:'Qismning qismi ×',ru:'Часть от части ×',ar:'جزء من جزء ×'},mIftar:{en:'Iftar Rush',uz:'Iftorga tayyor',ru:'К ифтару',ar:'قبل الإفطار'},
 serve:{en:(a,i)=>`Serve ${a} of the ${i}.`,uz:(a,i)=>`${i}ning ${a} qismini bering.`,ru:(a,i)=>`Подайте ${a} ${i}.`,ar:(a,i)=>`قدّم ${a} من ${i}.`},
 stuck:{en:(c,a,i)=>`The cutter only cuts ${c} slices. Serve ${a} of the ${i}.`,uz:(c,a,i)=>`Pichoq faqat ${c} boʻlakka kesadi. ${i}ning ${a} qismini bering.`,ru:(c,a,i)=>`Нож режет только на ${c} частей. Подайте ${a} ${i}.`,ar:(c,a,i)=>`السكين تقطع ${c} قطع فقط. قدّم ${a} من ${i}.`},
 big:{en:a=>`Serve ${a} pies.`,uz:a=>`${a} pirog bering.`,ru:a=>`Подайте ${a} пирога.`,ar:a=>`قدّم ${a} فطيرة.`},
 add:{en:(a,b,i)=>`A guest wants ${a} of the ${i}, then ${b} more. Serve it all together.`,uz:(a,b,i)=>`Mehmon ${i}ning ${a} qismini, keyin yana ${b} qismini xohlaydi. Hammasini birga bering.`,ru:(a,b,i)=>`Гость хочет ${a} ${i} и ещё ${b}. Подайте всё вместе.`,ar:(a,b,i)=>`يريد ضيف ${a} من ${i} ثم ${b} أخرى. قدّم الكل معًا.`},
 sub:{en:(a,b,i)=>`There was ${a} of the ${i} left. A guest took ${b}. Serve what is left.`,uz:(a,b,i)=>`${i}ning ${a} qismi qolgan edi. Mehmon ${b} qismini oldi. Qolganini bering.`,ru:(a,b,i)=>`Оставалось ${a} ${i}. Гость взял ${b}. Подайте, что осталось.`,ar:(a,b,i)=>`بقي ${a} من ${i}. أخذ ضيف ${b}. قدّم ما بقي.`},
 sad:{en:(a,i)=>`Sadaqah box: put ${a} of the ${i} in the box for a neighbour.`,uz:(a,i)=>`Sadaqa qutisi: ${i}ning ${a} qismini qoʻshni uchun qutiga soling.`,ru:(a,i)=>`Коробка садака: положите ${a} ${i} для соседа.`,ar:(a,i)=>`صندوق الصدقة: ضع ${a} من ${i} في الصندوق لجارك.`},
 price:{en:(i,p,x)=>`The ${i} costs $${p}. Today it is ${x}% off. What is the new price?`,uz:(i,p,x)=>`${i} narxi $${p}. Bugun ${x}% chegirma. Yangi narx qancha?`,ru:(i,p,x)=>`Цена ${i} — $${p}. Сегодня скидка ${x}%. Какая новая цена?`,ar:(i,p,x)=>`ثمن ${i} ${p}$. اليوم خصم ${x}%. ما السعر الجديد؟`},
 how:{en:'Pick a cutter, then tap the parts to fill the order.',uz:'Pichoqni tanlang, soʻng boʻlaklarni bosib buyurtmani toʻldiring.',ru:'Выберите нож, затем нажимайте на части.',ar:'اختر السكين، ثم اضغط على القطع لتملأ الطلب.'},
 filled:{en:'Filled',uz:'Tanlandi',ru:'Выбрано',ar:'المختار'},serveB:{en:'Serve',uz:'Berish',ru:'Подать',ar:'قدّم'},nextB:{en:'Next order',uz:'Keyingi buyurtma',ru:'Следующий заказ',ar:'الطلب التالي'},
 slices:{en:c=>`${c} slices`,uz:c=>`${c} boʻlak`,ru:c=>`${c} частей`,ar:c=>`${c} قطع`},
 notSame:{en:'Not the same amount as the order yet.',uz:'Hali buyurtmaga teng emas.',ru:'Пока не столько, сколько в заказе.',ar:'ليست الكمية نفسها بعد.'},
 much:{en:'Too much.',uz:'Koʻp.',ru:'Слишком много.',ar:'أكثر من اللازم.'},little:{en:'Too little.',uz:'Kam.',ru:'Слишком мало.',ar:'أقل من اللازم.'},
 dash:{en:c=>`The dashed line shows the order. Try the ${c} cutter.`,uz:c=>`Uzuq chiziq buyurtmani koʻrsatadi. ${c} pichogʻini sinang.`,ru:c=>`Пунктир показывает заказ. Попробуйте нож «${c}».`,ar:c=>`الخط المتقطع يبيّن الطلب. جرّب سكين ${c}.`},
 dashOnly:{en:'The dashed line shows the order.',uz:'Uzuq chiziq buyurtmani koʻrsatadi.',ru:'Пунктир показывает заказ.',ar:'الخط المتقطع يبيّن الطلب.'},
 together:{en:'Let’s do it together:',uz:'Keling, birga qilamiz:',ru:'Давай сделаем вместе:',ar:'لنفعلها معًا:'},
 served:{en:'Order served!',uz:'Buyurtma berildi!',ru:'Заказ подан!',ar:'تم تقديم الطلب!'},
 shared:{en:'You shared with a neighbour. Beautiful!',uz:'Qoʻshningiz bilan boʻlishdingiz. Ajoyib!',ru:'Вы поделились с соседом. Прекрасно!',ar:'شاركتَ جارك. أحسنت!'},
 box:{en:'Sadaqah box',uz:'Sadaqa qutisi',ru:'Коробка садака',ar:'صندوق الصدقة'},
 which:{en:'Which is more?',uz:'Qaysi biri koʻproq?',ru:'Чего больше?',ar:'أيّهما أكثر؟'},same:{en:'Same amount',uz:'Bir xil',ru:'Поровну',ar:'الكمية نفسها'},
 goodCmp:{en:'Well compared!',uz:'Yaxshi taqqosladingiz!',ru:'Отлично сравнили!',ar:'مقارنة رائعة!'},look:{en:'Look again:',uz:'Yana qarang:',ru:'Посмотри ещё раз:',ar:'انظر مرة أخرى:'},
 shareQ:{en:(a,b)=>`${a} pies are shared fairly by ${b} friends. How much does each friend get?`,uz:(a,b)=>`${a} ta pirog ${b} doʻst oʻrtasida teng boʻlinadi. Har biriga qancha tegadi?`,ru:(a,b)=>`Пирогов: ${a}. Друзей: ${b}. Делим поровну. Сколько получит каждый?`,ar:(a,b)=>`عدد الفطائر ${a}، وعدد الأصدقاء ${b}. نقسمها بالتساوي. كم يأخذ كل صديق؟`},
 shareEx:{en:'Each friend gets one slice from every pie.',uz:'Har bir doʻst har bir pirogdan bitta boʻlak oladi.',ru:'Каждый друг получает по куску от каждого пирога.',ar:'يأخذ كل صديق قطعة من كل فطيرة.'},
 fair:{en:'Fair share!',uz:'Adolatli ulush!',ru:'Честно поделили!',ar:'قسمة عادلة!'},
 trayQ:{en:(a,b)=>`${a} of the tray is left. Serve ${b} of what is left.`,uz:(a,b)=>`Patnisning ${a} qismi qolgan. Qolganining ${b} qismini bering.`,ru:(a,b)=>`Осталось ${a} противня. Подайте ${b} от остатка.`,ar:(a,b)=>`بقي ${a} من الصينية. قدّم ${b} مما بقي.`},
 trayHow:{en:'Tap pieces in the light part that is left.',uz:'Qolgan och qismdagi boʻlaklarni bosing.',ru:'Нажимайте на кусочки в светлой части.',ar:'اضغط على القطع في الجزء الفاتح المتبقي.'},
 rows:{en:a=>`Each row of the light part is ${a} of it.`,uz:a=>`Och qismning har bir qatori uning ${a} qismi.`,ru:a=>`Каждый ряд светлой части — это ${a} её.`,ar:a=>`كل صف من الجزء الفاتح هو ${a} منه.`},
 rush:{en:'Serve 6 orders before Maghrib. Take your time: get 5 right on the first try for a star.',uz:'Shomgacha 6 ta buyurtma bering. Shoshilmang: 5 tasini birinchi urinishda toʻgʻri qilsangiz, yulduz olasiz.',ru:'Подайте 6 заказов до магриба. Не спешите: 5 верных с первой попытки — звезда.',ar:'قدّم 6 طلبات قبل المغرب. على مهلك: 5 صحيحة من أول محاولة تعطيك نجمة.'},
 tOn:{en:'Timer: on',uz:'Taymer: yoqiq',ru:'Таймер: вкл',ar:'المؤقت: يعمل'},tOff:{en:'Timer: off',uz:'Taymer: oʻchiq',ru:'Таймер: выкл',ar:'المؤقت: متوقف'},start:{en:'Start',uz:'Boshlash',ru:'Начать',ar:'ابدأ'},
 ready:{en:c=>`Iftar is ready! ${c}/6 right on the first try.`,uz:c=>`Iftor tayyor! ${c}/6 birinchi urinishda toʻgʻri.`,ru:c=>`Ифтар готов! ${c}/6 с первой попытки.`,ar:c=>`الإفطار جاهز! ${c}/6 صحيحة من أول مرة.`},
 again:{en:c=>`${c}/6 right on the first try. Let’s try again calmly.`,uz:c=>`${c}/6 birinchi urinishda toʻgʻri. Keling, yana xotirjam urinib koʻramiz.`,ru:c=>`${c}/6 с первой попытки. Попробуем ещё раз спокойно.`,ar:c=>`${c}/6 صحيحة من أول مرة. لنحاول مرة أخرى بهدوء.`},
 maghrib:{en:'Maghrib time! ',uz:'Shom vaqti! ',ru:'Время магриба! ',ar:'حان المغرب! '},
 newP:{en:'New price',uz:'Yangi narx',ru:'Новая цена',ar:'السعر الجديد'}};
const BKI=[{e:'🍎',c:'#C9733A',en:'apple pie',uz:'olma pirogi',ru:'яблочного пирога',ar:'فطيرة التفاح'},{e:'🌴',c:'#7A4A2A',en:'date pie',uz:'xurmo pirogi',ru:'финикового пирога',ar:'فطيرة التمر'},{e:'🍞',c:'#C98B45',en:'round non bread',uz:'non',ru:'лепёшки',ar:'خبز النان'},{e:'🧀',c:'#C2452D',en:'vegetable pizza',uz:'sabzavotli pitsa',ru:'овощной пиццы',ar:'بيتزا الخضار'},{e:'🎂',c:'#B5562F',en:'cake',uz:'tort',ru:'торта',ar:'الكعكة'}];
const BKT=[{e:'🍯',c:'#B9812C',en:'tray of baklava',uz:'paxlava patnisi',ru:'противня пахлавы',ar:'صينية البقلاوة'},{e:'🌴',c:'#8A5A33',en:'tray of date bars',uz:'xurmoli pishiriq patnisi',ru:'противня финиковых батончиков',ar:'صينية حلوى التمر'}];
const BKLAY={1:[1,1],2:[1,2],3:[1,3],4:[2,2],5:[1,5],6:[2,3],8:[2,4],9:[3,3],10:[2,5],12:[3,4],15:[3,5],16:[4,4],20:[4,5]};

G('bakery',{title:'Bakery Orders',subj:'Math',desc:'Cut pies and trays into equal parts: fill orders, compare and share fractions.',run(ctx){
 css('bkcss',`.bkm{margin:0 auto 10px}.bkm button,.rkm button{flex:0 0 auto}.bkq{text-align:center}.bkq .prompt{margin:6px 0 8px}
 .cutters{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}.cutters .btn{min-height:48px;min-width:76px}.cutters button.on{background:var(--pri);color:var(--onpri)}
 .bkpies{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;transition:transform .45s,opacity .45s}.bkpies.go{transform:translateY(40px) scale(.6);opacity:0}
 .bkpies .pie{width:min(280px,76vw)}.bkpies.n2 .pie{width:min(200px,44vw)}.bkpies.n3 .pie{width:min(150px,29vw)}.bkpies .tray{width:min(330px,88vw)}
 .sl{fill:#F3E6CC;stroke:var(--card);stroke-width:3;cursor:pointer;transition:fill .15s}.sl.on{fill:var(--bkf,#B5562F)}.sl:focus{outline:none;stroke:var(--pri);stroke-width:5}.sl.gone{fill:#9a9184;opacity:.35;cursor:default}
 .kn{stroke:#4a2f17;stroke-width:3;stroke-dasharray:130;stroke-dashoffset:130;animation:bkn .4s forwards;pointer-events:none}@keyframes bkn{60%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}
 .hl{fill:none;stroke:#1d6b4f;stroke-width:5;stroke-dasharray:12 8;pointer-events:none}.bkbig{font-size:1.25em;color:var(--pri)}
 .bkcmp{display:flex;gap:22px;justify-content:center;align-items:flex-end;margin:6px 0}.bkcmp>div{text-align:center;font-size:26px}.mini{width:min(120px,36vw);display:block;margin:0 auto 4px}
 .bkrow{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}.bkrow .mini{width:64px;margin:0}
 .bkrush{display:flex;align-items:center;gap:10px;margin:0 0 8px}.bkrush .bkbar{flex:1;height:12px;border-radius:6px;background:var(--soft);overflow:hidden}.bkrush .bkbar i{display:block;height:100%;background:#C99A3B;transition:width .4s}.bkrush .pic{width:40px;height:40px}
 .bkbox{display:inline-flex;align-items:center;gap:6px;font-weight:800}.bkbox .pic{width:36px;height:36px}
 @media (prefers-reduced-motion:reduce){.bkpies,.sl,.bkrush .bkbar i{transition:none}.kn{display:none}}`);
 mcCss();
 const p=ctx.p,lang=curLang(),DIR=lang==='ar'?' dir="rtl" lang="ar"':'',W=L4,TF=(k,...a)=>(BK[k][lang]||BK[k].en)(...a);
 const age=p.age!=null?p.age:(ctx.grade!=null?ctx.grade+5:7),gr=ctx.grade!=null?ctx.grade:Math.max(0,age-5);
 const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const MODES=[['orders','mOrders',1],['same','mSame',gr>=2],['share','mShare',gr>=3],['tray','mTray',gr>=5],['iftar','mIftar',1]].filter(m=>m[2]);
 let mode=(p.gm&&p.gm.bakery)||'orders';if(!MODES.some(m=>m[0]===mode))mode='orders';let count=0,timer=null;const recent=[];
 const fresh=k=>{if(recent.includes(k))return false;recent.push(k);if(recent.length>5)recent.shift();return true};
 const host=()=>$('.bkb',ctx.el);
 const stage=()=>Math.min(gr<=1?1:7,[0,1,3,4][ctx.L]+tier(ctx,[3,6,5,4][ctx.L]));
 const autoSay=s=>{if(isPreReader(p)||age<=6)say(s,lang)};
 const BKD={orders:{en:'Serve exactly the fraction of pie that the guest orders.',uz:'Mehmon buyurtma qilgan kasr qismini aynan bering.',ru:'Подай ровно ту долю пирога, которую заказал гость.',ar:'قدّم الكسر الذي يطلبه الضيف من الفطيرة بالضبط.'},
  same:{en:'Two fractions: tap the bigger one, or “Same amount” if they are equal.',uz:'Ikki kasr: kattasini bosing yoki teng boʻlsa “Bir xil” ni bosing.',ru:'Две дроби: нажми большую или «Поровну», если они равны.',ar:'كسران: اضغط الأكبر، أو «الكمية نفسها» إن كانا متساويين.'},
  share:{en:'Share pies fairly between friends. How much does each friend get?',uz:'Piroglarni doʻstlar oʻrtasida teng boʻling. Har biriga qancha tegadi?',ru:'Подели пироги поровну между друзьями. Сколько получит каждый?',ar:'قسّم الفطائر بالعدل بين الأصدقاء. كم يأخذ كل صديق؟'},
  tray:{en:'Take a part of what is left on the tray: this is multiplying fractions.',uz:'Patnisda qolganining bir qismini oling: bu kasrlarni koʻpaytirish.',ru:'Возьми часть от того, что осталось на противне: это умножение дробей.',ar:'خذ جزءًا مما بقي في الصينية: هذا هو ضرب الكسور.'},
  iftar:{en:'6 orders in a row before Maghrib. The timer is off unless you turn it on.',uz:'Shomgacha ketma-ket 6 ta buyurtma. Taymerni yoqmasangiz, u oʻchiq.',ru:'6 заказов подряд до магриба. Таймер выключен, пока ты его не включишь.',ar:'6 طلبات متتالية قبل المغرب. المؤقت متوقف ما لم تشغّله.'}};
 function shell(){clearInterval(timer);ctx.el.innerHTML=`${mxModeBar(MODES.map(m=>[m[0],BK[m[1]],BKD[m[0]]]),mode)}<div class="bkb"></div>`;
  mxBindModes(ctx.el,m=>{if(ctx.busy)return;mode=m;p.gm=p.gm||{};p.gm.bakery=m;save();shell()});next()}
 function next(){clearInterval(timer);({orders:orderRound,same:sameRound,share:shareRound,tray:trayRound,iftar:iftarIntro})[mode]()}

 // ---- order content ----
 const CUTS=[2,3,4,5,6,8,10,12];
 function cutters(d,max=12,n=3){const ok=CUTS.filter(c=>c%d===0&&c<=max);const main=ok[0];const mult=ok.find(c=>c>main);const bad=shuffle(CUTS.filter(c=>c%d&&c<=max));const s=new Set([main]);if(mult&&n>2)s.add(mult);while(s.size<n&&bad.length)s.add(bad.pop());return [...s].sort((a,b)=>a-b)}
 function coprime(d){let n;do n=rnd(1,d-1);while(gcd(n,d)>1);return n}
 function mk(st,kind){const o={k:'serve',pies:1,shape:'pie'};
  if(st>=1&&st!==4&&Math.random()<.35){o.shape='tray';o.item=pick(BKT)}else o.item=pick(BKI);
  if(kind==='sadaqah'){const d=pick(st<1?[2,4]:[2,3,4,6,8]);o.N=coprime(d);o.d=d;o.k='sadaqah';o.cuts=cutters(d,12,st<1?2:3);return o}
  if(st>=1&&st<=6&&Math.random()<.25)st=rnd(0,Math.min(3,st-1));// gentle review
  if(st<=2){const d=pick([[2,4],[2,3,4,6],[3,5,6,8,10,4]][st]);o.d=d;o.N=coprime(d);o.cuts=cutters(d,12,st===0?2:3)}
  else if(st===3){const d=pick([2,3,4,5,6]);o.d=d;o.N=coprime(d);const k=rnd(2,Math.floor(12/d));o.cuts=[k*d];o.forced=k}
  else if(st===4){const d=pick([2,3,4]),w=rnd(1,2);o.d=d;o.N=w*d+coprime(d);o.pies=w+1;o.k='big';o.mixed=Math.random()<.5;o.cuts=cutters(d,8,3)}
  else if(st===5||st===6){let a,b,c,e,N,D,t=0;do{b=pick([2,3,4,6,8,12]);e=pick([2,3,4,6,8,12]);a=rnd(1,b-1);c=rnd(1,e-1);N=st===5?a*e+c*b:a*e-c*b;D=b*e;t++}while((gcd(a,b)>1||gcd(c,e)>1||lcmN(b,e)>12||N<=0||N>=D||(N*12)%D)&&t<200);
   if(t>=200){a=1;b=2;c=1;e=4;N=st===5?6:2;D=8}const g=gcd(N,D);o.N=N/g;o.d=D/g;o.k=st===5?'add':'sub';o.parts=[[a,b],[c,e]];o.cuts=cutters(o.d,12,3)}
  else{if(Math.random()<.33){o.k='price';return o}const pc=Math.random()<.5;const v=pick(pc?[50,25,75,20,40,60,80,10,30,70,90]:[.5,.25,.75,.2,.4,.6,.8,.1,.3,.7,.9]);
   const num=pc?v:Math.round(v*100),g=gcd(num,100);o.N=num/g;o.d=100/g;o.lab=pc?v+'%':String(v);o.k='dec';o.cuts=cutters(o.d,12,3)}
  return o}
 function texts(o){const I=o.item[lang]||o.item.en;const b=h=>{const F2=(n,d)=>h?FH(n,d):fracSay(n,d,lang);
  switch(o.k){case'big':{const w=Math.floor(o.N/o.d),r=o.N%o.d;return TF('big',o.mixed?(h?FHm(w,r,o.d):mixSay(w,r,o.d,lang)):F2(o.N,o.d))}
   case'add':return TF('add',F2(...o.parts[0]),F2(...o.parts[1]),I);case'sub':return TF('sub',F2(...o.parts[0]),F2(...o.parts[1]),I);
   case'dec':return TF('serve',h?`<b class="bkbig">${o.lab}</b>`:numSay(o.lab,lang),I);case'sadaqah':return TF('sad',F2(o.N,o.d),I);
   default:return o.forced?TF('stuck',o.cuts[0],F2(o.N,o.d),I):TF('serve',F2(o.N,o.d),I)}};o.txtH=b(true);o.txtS=b(false);return o}
 function pickOrder(st,kind){let o,t=0;do{o=mk(st,kind);t++}while(t<10&&o.k!=='price'&&!fresh(o.k+o.N+'/'+o.d+(o.parts||'')));return o.k==='price'?o:texts(o)}

 // ---- drawing ----
 const pt=(a,r)=>`${(130+r*Math.cos(a)).toFixed(1)} ${(130+r*Math.sin(a)).toFixed(1)}`;
 function pieSVG(u,cut,on,anim,amt,gone){const R=120;let s=`<circle cx="130" cy="130" r="128" fill="#C08A50"/><circle cx="130" cy="130" r="123" fill="#9E6B38"/>`;
  for(let i=0;i<cut;i++){const k=u+':'+i,sel=on.has(k),a0=-Math.PI/2+i*2*Math.PI/cut,a1=a0+2*Math.PI/cut;
   s+=cut===1?`<circle class="sl${sel?' on':''}" data-k="${k}" cx="130" cy="130" r="${R}" role="button" tabindex="0" aria-pressed="${sel}" aria-label="1/1"/>`:`<path class="sl${sel?' on':''}" data-k="${k}" d="M130 130L${pt(a0,R)}A${R} ${R} 0 0 1 ${pt(a1,R)}Z" role="button" tabindex="0" aria-pressed="${sel}" aria-label="${i+1}/${cut}"/>`}
  if(anim&&cut>1&&!RM)for(let i=0;i<cut;i++)s+=`<line class="kn" x1="130" y1="130" x2="${pt(-Math.PI/2+i*2*Math.PI/cut,R).replace(' ','" y2="')}" style="animation-delay:${i*35}ms"/>`;
  if(amt>0){const r=R-6;if(amt>=1-1e-9)s+=`<circle class="hl" cx="130" cy="130" r="${r}"/>`;else s+=`<path class="hl" d="M130 130L130 ${130-r}A${r} ${r} 0 ${amt>.5?1:0} 1 ${pt(-Math.PI/2+amt*2*Math.PI,r)}Z"/>`}
  return `<svg class="pie" viewBox="0 0 260 260">${s}</svg>`}
 function traySVG(u,rows,cols,on,anim,amt,avail=cols,rowHl=0){const X=12,Y=12,Wd=276,Ht=176,w=Wd/cols,h=Ht/rows;let s=`<rect x="2" y="2" width="296" height="196" rx="14" fill="#9E6B38"/>`;
  for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const k=u+':'+(i*cols+j),sel=on.has(k),g=j>=avail;s+=`<rect class="sl${sel?' on':''}${g?' gone':''}" data-k="${k}" x="${X+j*w}" y="${Y+i*h}" width="${w}" height="${h}" rx="4" ${g?'':`role="button" tabindex="0" aria-pressed="${sel}"`} aria-label="${i+1}-${j+1}"/>`}
  if(anim&&!RM){for(let j=1;j<cols;j++)s+=`<line class="kn" x1="${X+j*w}" y1="${Y}" x2="${X+j*w}" y2="${Y+Ht}"/>`;for(let i=1;i<rows;i++)s+=`<line class="kn" x1="${X}" y1="${Y+i*h}" x2="${X+Wd}" y2="${Y+i*h}"/>`}
  if(amt>0)s+=`<rect class="hl" x="${X+3}" y="${Y+3}" width="${Math.min(1,amt)*Wd-6}" height="${Ht-6}" rx="6"/>`;
  if(rowHl)s+=`<rect class="hl" x="${X+3}" y="${Y+3}" width="${avail*w-6}" height="${rowHl*h-6}" rx="6"/>`;
  return `<svg class="tray" viewBox="0 0 300 200">${s}</svg>`}
 function miniPie(n,d,col='#B5562F',mark){let s=`<circle cx="130" cy="130" r="126" fill="#9E6B38"/>`;for(let i=0;i<d;i++){const a0=-Math.PI/2+i*2*Math.PI/d,a1=a0+2*Math.PI/d,f=(mark?mark(i):i<n)?col:'#F3E6CC';s+=d===1?`<circle cx="130" cy="130" r="120" fill="${f}"/>`:`<path d="M130 130L${pt(a0,120)}A120 120 0 0 1 ${pt(a1,120)}Z" fill="${f}" stroke="#fff" stroke-width="3"/>`}return `<svg class="mini" viewBox="0 0 260 260" aria-hidden="true">${s}</svg>`}

 // ---- the cutting board (orders, sadaqah, iftar) ----
 function board(o,{done,head=''}){const h=host();let cut=o.cuts[0],on=new Set(),tries=0,hintAmt=false,revealed=false,lock=false;
  const tray=o.shape==='tray',cutLab=c=>tray?BKLAY[c].join('×'):TF('slices',c);
  const okCuts=o.cuts.filter(c=>c%o.d===0);
  function units(anim){let s='';for(let u=0;u<o.pies;u++){const amt=hintAmt?Math.max(0,Math.min(1,o.N/o.d-u)):0;s+=tray?traySVG(u,...BKLAY[cut],on,anim,amt):pieSVG(u,cut,on,anim,amt)}return s}
  function render(anim){h.innerHTML=`${head}<div class="bkq"${DIR}><p class="prompt">${o.k==='sadaqah'?`<span class="bkbox">${pic('📦')} ${W(BK.box)}:</span> `:''}${o.txtH}</p>${sayBtn(o.txtS,lang,W(MCW.listen))}</div>
   <p class="hint" style="text-align:center"${DIR}>${W(BK.how)}</p>
   <div class="cutters">${o.cuts.map(c=>`<button class="btn sm ${c===cut?'on':''}" data-c="${c}" aria-pressed="${c===cut}">${cutLab(c)}</button>`).join('')}</div>
   <div class="bkpies n${o.pies}" style="--bkf:${o.item.c}">${units(anim)}</div>
   <p style="text-align:center;font-weight:800">${W(BK.filled)}: <span class="cnt">${on.size}</span> × ${FH(1,cut)}</p>
   <div class="row" style="justify-content:center"><button class="btn pri sv">${revealed?W(BK.nextB):W(BK.serveB)}</button></div><div class="fb"${DIR} style="text-align:center"></div>`;
   $$('.cutters button',h).forEach(b=>b.onclick=()=>{if(revealed)return;cut=+b.dataset.c;on=new Set();sfx('whoosh');render(true)});
   $$('.sl',h).forEach(el=>{const t=()=>{if(revealed)return;const k=el.dataset.k;on.has(k)?on.delete(k):on.add(k);el.classList.toggle('on',on.has(k));el.setAttribute('aria-pressed',on.has(k));$('.cnt',h).textContent=on.size;sfx('tap')};el.onclick=t;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}}});
   $('.sv',h).onclick=serve}
  function serve(){if(ctx.busy||lock)return;if(revealed){lock=true;return done(false,false)}
   const fb=$('.fb',h);if(on.size*o.d===o.N*cut){lock=true;sfx('good');const pz=$('.bkpies',h);pz.classList.add('go');setTimeout(()=>done(true,tries===0,on.size,cut),RM?0:450);return}
   tries++;sfx('bad');fb.className='fb bad';
   if(tries===1)fb.innerHTML=`${W(BK.notSame)} ${on.size*o.d>o.N*cut?W(BK.much):W(BK.little)}`;
   else if(tries===2){hintAmt=true;const keep=new Set(on);render(false);on=keep;const f=$('.fb',h);f.className='fb bad';
    const sug=okCuts.find(c=>c!==cut)||okCuts[0];f.innerHTML=o.forced?`${W(BK.dashOnly)} ${FH(1,o.d)} = ${o.forced} × ${FH(1,cut)}`:sug&&sug!==cut?TF('dash',cutLab(sug)):W(BK.dashOnly)}
   else{revealed=true;hintAmt=true;cut=okCuts[0];const m=o.N*cut/o.d;on=new Set();for(let i=0;i<m;i++)on.add(Math.floor(i/cut)+':'+(i%cut));render(false);const f=$('.fb',h);f.className='fb';f.innerHTML=`${W(BK.together)} ${FH(o.N,o.d)} = ${FH(m,cut)}`}}
  render(false);autoSay(o.txtS)}
 function eqMsg(o,m,c){const r=[`${m}/${c}`];if(o.k==='big'){r.push(`${o.N}/${o.d}`);if(o.N%o.d)r.push(`${Math.floor(o.N/o.d)} ${o.N%o.d}/${o.d}`)}else{if(m!==o.N||c!==o.d)r.push(`${o.N}/${o.d}`);if(o.k==='dec'){const v=+(o.N/o.d).toFixed(2);r.push(String(v),Math.round(v*100)+'%')}}return [...new Set(r)].join(' = ')}
 function orderRound(){count++;const st=stage();const sad=count%5===0;const o=pickOrder(st,sad?'sadaqah':null);
  if(o.k==='price')return priceRound();
  board(o,{done:(ok,first,m,c)=>{if(!ok)return next();ctx.win(`${o.k==='sadaqah'?W(BK.shared):W(BK.served)} ${eqMsg(o,m,c)}`,first,next,o.k==='dec'?'decimals':'fractions')}})}
 function priceRound(){const it=pick(BKI),I=it[lang]||it.en;let P,X,t=0;do{P=pick([8,10,12,16,20,24,40]);X=pick([10,20,25,50,75]);t++}while((P*X)%100&&t<50);if((P*X)%100){P=20;X=25}
  const ans=P-P*X/100,off=P*X/100;const opts=shuffle([...new Set([ans,off,P-X>0&&P-X!==ans?P-X:ans+2,ans+P*X/200])].filter(v=>v>0&&v!==P).slice(0,3));if(!opts.includes(ans))opts[0]=ans;
  const q=TF('price',I,P,X);mcPick(host(),{q:`${pic(it.e)} ${q}`,qs:q,o:opts.map(v=>({h:'$'+v,s:'$'+v})),r:opts.indexOf(ans),done:ok=>{const ex=`$${P} − ${X}% = $${P} − $${off} = $${ans}`;ok?ctx.win(`${W(BK.newP)}: ${ex}`,true,next,'percent'):ctx.lose(`${W(BK.look)} ${ex}`,next)}})}

 // ---- Same Amount? ----
 function sameRound(){const t=Math.min(3,tier(ctx,3)+(gr>=5?1:0));let a,b,k=0;
  do{if(t===0){if(Math.random()<.5){const d=pick([3,4,5,6,8]),n1=rnd(1,d-1);let n2;do n2=rnd(1,d-1);while(n2===n1);a=[n1,d];b=[n2,d]}else{const n=rnd(1,3),d1=rnd(n+1,8);let d2;do d2=rnd(n+1,8);while(d2===d1);a=[n,d1];b=[n,d2]}}
   else{const D=t===1?[2,3,4,6,8]:[2,3,4,5,6,8,10,12];if(Math.random()<.35){const d=pick([2,3,4,5,6]),n=coprime(d),m=pick(d<=4?[2,3]:[2]);a=[n,d];b=[n*m,d*m]}else{const d1=pick(D),d2=pick(D.filter(x=>x!==d1));a=[rnd(1,d1-1),d1];b=[rnd(1,d2-1),d2]}}
   if(Math.random()<.5)[a,b]=[b,a];k++}while(!fresh('c'+a+b)&&k<8);
  const x=a[0]*b[1],y=b[0]*a[1],r=x>y?0:x<y?1:2,pics=t<=1,l=lcmN(a[1],b[1]);
  const side=(f,show,c)=>`<div>${show?miniPie(f[0],f[1],c):''}${FH(...f)}</div>`;
  const q=show=>`<div class="bkcmp">${side(a,show,'#B5562F')}${side(b,show,'#7A4A2A')}</div><p style="margin:4px 0">${W(BK.which)}</p>`;
  const ex=`${a[0]}/${a[1]} = ${a[0]*l/a[1]}/${l}, ${b[0]}/${b[1]} = ${b[0]*l/b[1]}/${l}`;
  mcPick(host(),{q:q(pics),qs:`${fracSay(...a,lang)}; ${fracSay(...b,lang)}. ${W(BK.which)}`,o:[{h:FH(...a),s:fracSay(...a,lang)},{h:FH(...b),s:fracSay(...b,lang)},{h:W(BK.same),s:W(BK.same)}],r,
   done:ok=>{const h=host();$('.prompt',h).innerHTML=q(true);ok?ctx.win(`${W(BK.goodCmp)} ${ex}`,true,next,'fraction compare'):ctx.lose(`${W(BK.look)} ${ex}`,next)}})}

 // ---- Fair Share ----
 function shareRound(){const t=Math.min(2,tier(ctx,3)+(gr>=6?1:0));let a,b,k=0;
  do{if(t===0){b=rnd(2,6);a=rnd(1,b-1)}else if(t===1){b=rnd(2,4);a=rnd(b+1,2*b+1)}else{b=rnd(3,5);a=rnd(b+1,10)}if(a%b===0)a++;k++}while(!fresh('s'+a+'/'+b)&&k<8);
  const w=Math.floor(a/b),g0=gcd(a,b),rr=a%b,ans=w&&(t>=1)?`${FH(a,b)}${g0>1?` = ${FH(a/g0,b/g0)}`:''} = ${FHm(w,rr/g0,b/g0)}`:FH(a,b);
  const cand=[[a,b],[b,a],[1,b],[a+1,b],[a,b+1]].filter((f,i,s)=>s.findIndex(g=>g[0]*f[1]===f[0]*g[1])===i).slice(0,3);
  const ord=shuffle([0,1,2]);const opts=ord.map(i=>cand[i]);
  const pies=Array.from({length:a},()=>miniPie(1,1,'#C9733A')).join(''),plates=Array.from({length:b},()=>`<svg class="mini" viewBox="0 0 260 260" aria-hidden="true"><circle cx="130" cy="130" r="120" fill="#fff" stroke="#9E6B38" stroke-width="10"/><circle cx="130" cy="130" r="80" fill="none" stroke="#D9C9A8" stroke-width="6"/></svg>`).join('');
  const q=TF('shareQ',a,b);
  mcPick(host(),{q:`<div class="bkrow">${pies}</div><div class="bkrow">${plates}</div><p style="margin:4px 0">${q}</p>`,qs:q,o:opts.map(f=>({h:FH(...f),s:fracSay(...f,lang)})),r:ord.indexOf(0),
   done:ok=>{const h=host();const cutp=Array.from({length:a},()=>miniPie(1,b,'#C9733A')).join('');$('.prompt',h).innerHTML=`<div class="bkrow">${cutp}</div><p style="margin:4px 0">${W(BK.shareEx)}<br>${a} × ${FH(1,b)} = ${ans}</p>`;
    const ex=`${a} ÷ ${b} = ${a}/${b}${g0>1?` = ${a/g0}/${b/g0}`:''}${w?` = ${w} ${rr/g0}/${b/g0}`:''}`;ok?ctx.win(`${W(BK.fair)} ${ex}`,true,next,'fraction division'):ctx.lose(`${W(BK.shareEx)} ${ex}`,next)}})}

 // ---- Trays × (fraction of a fraction) ----
 function trayRound(){const t=tier(ctx,3);let p0,q,r,s,k=0;
  do{q=rnd(2,t===2?5:4);s=rnd(2,t===2?5:4);r=rnd(1,s-1);p0=t===0?1:rnd(1,q-1);k++}while((!fresh('t'+[p0,q,r,s])||q*s>20||(t>0&&p0===1&&q>2))&&k<12);
  const h=host(),it=pick(BKT);let on=new Set(),tries=0,rowHl=0,revealed=false,lock=false;const need=p0*r;
  const qt=b=>TF('trayQ',b?FH(r,s):fracSay(r,s,lang),b?FH(p0,q):fracSay(p0,q,lang));
  function render(anim){h.innerHTML=`<div class="bkq"${DIR}><p class="prompt">${pic(it.e)} ${qt(true)}</p>${sayBtn(qt(false),lang,W(MCW.listen))}</div><p class="hint" style="text-align:center"${DIR}>${W(BK.trayHow)}</p>
   <div class="bkpies" style="--bkf:${it.c}">${traySVG(0,q,s,on,anim,0,r,rowHl)}</div><p style="text-align:center;font-weight:800">${W(BK.filled)}: <span class="cnt">${on.size}</span> × ${FH(1,q*s)}</p>
   <div class="row" style="justify-content:center"><button class="btn pri sv">${revealed?W(BK.nextB):W(BK.serveB)}</button></div><div class="fb"${DIR} style="text-align:center"></div>`;
   $$('.sl:not(.gone)',h).forEach(el=>{const tg=()=>{if(revealed)return;const k=el.dataset.k;on.has(k)?on.delete(k):on.add(k);el.classList.toggle('on',on.has(k));$('.cnt',h).textContent=on.size;sfx('tap')};el.onclick=tg;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}}});
   $('.sv',h).onclick=()=>{if(ctx.busy||lock)return;if(revealed){lock=true;return next()}const fb=$('.fb',h);
    if(on.size===need){lock=true;sfx('good');$('.bkpies',h).classList.add('go');const N=need,D=q*s,g=gcd(N,D);setTimeout(()=>ctx.win(`${p0}/${q} × ${r}/${s} = ${N}/${D}${g>1?` = ${N/g}/${D/g}`:''}`,tries===0,next,'fraction multiply'),RM?0:450);return}
    tries++;sfx('bad');fb.className='fb bad';
    if(tries===1)fb.innerHTML=`${W(BK.notSame)} ${on.size>need?W(BK.much):W(BK.little)}`;
    else if(tries===2){rowHl=p0;render(false);const f=$('.fb',h);f.className='fb bad';f.innerHTML=TF('rows',FH(1,q))}
    else{revealed=true;on=new Set();for(let i=0;i<p0;i++)for(let j=0;j<r;j++)on.add('0:'+(i*s+j));render(false);const f=$('.fb',h);f.className='fb';f.innerHTML=`${W(BK.together)} ${FH(p0,q)} × ${FH(r,s)} = ${FH(need,q*s)}`}}}
  render(true);autoSay(qt(false))}

 // ---- Iftar Rush (calm; timer optional, never under 9) ----
 let timerOn=false;
 function iftarIntro(){const h=host();const canT=age>=9;
  h.innerHTML=`<div class="bkq"${DIR} style="margin-top:10px">${pic('🌅')}<p class="prompt">${W(BK.rush)}</p>${sayBtn(W(BK.rush),lang,W(MCW.listen))}</div>
  <div class="row" style="justify-content:center;gap:10px;margin-top:12px">${canT?`<button class="btn tmb" aria-pressed="${timerOn}">${timerOn?W(BK.tOn):W(BK.tOff)}</button>`:''}<button class="btn pri go2">${W(BK.start)}</button></div>`;
  if(canT)$('.tmb',h).onclick=()=>{timerOn=!timerOn;sfx('tap');iftarIntro()};
  $('.go2',h).onclick=()=>{sfx('whoosh');rush(canT&&timerOn)}}
 function rush(useT){let i=0,right=0,left=300,ended=false;const st=Math.min(stage(),3);
  const finish=late=>{if(ended)return;ended=true;clearInterval(timer);(right>=5?()=>ctx.win((late?W(BK.maghrib):'')+TF('ready',right),true,iftarIntro,'fractions'):()=>ctx.lose((late?W(BK.maghrib):'')+TF('again',right),iftarIntro))()};
  const head=()=>`<div class="bkrush">${pic('🌅')}<div class="bkbar"><i style="width:${i/6*100}%"></i></div><b>${Math.min(i+1,6)}/6</b>${useT?`<b class="tm">${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}</b>`:''}</div>`;
  const one=()=>{if(ended)return;if(i>=6)return finish(false);const o=pickOrder(st,null);board(o,{head:head(),done:(ok,first)=>{if(ended)return;if(ok&&first)right++;i++;if(ok){const f=$('.fb',host());if(f){f.className='fb ok';f.textContent='✓'}}setTimeout(one,ok&&!RM?650:0)}})};
  clearInterval(timer);if(useT)timer=setInterval(()=>{const h=host();if(!h||!document.body.contains(h)){clearInterval(timer);return}left--;const tm=$('.tm',h);if(tm)tm.textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;if(left<=0)finish(true)},1000);
  one()}
 shell();
}});
