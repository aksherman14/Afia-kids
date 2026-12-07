// ================= SINK OR FLOAT (Science, ages 2–6) — wave 2 (science-a) =================
// Predict → drop → observe → explain (L11+). Objects: ART stickers via pic()/sfImg or neutral object emoji. No animals, no faces, no haram food.
// Uses tl4/la4/labDir/labAsk from g/circuit.js. Tiers: 0 tap-only (3 objects) · 1 + "Why?" (4 objects, trickier) · 2 + experiments (salty egg, clay boat), density words.
// d = density compared with water (below 1 floats). w = reason: air | light | heavy. t = first tier it appears.
const SF_OBJ=[
 {k:'rock',e:'🪨',d:2.6,w:'heavy',t:0,n:['rock','tosh','камень','حجر']},
 {k:'leaf',e:'🍃',d:.6,w:'light',t:0,n:['leaf','barg','лист','ورقة شجر']},
 {k:'key',e:'🔑',d:8,w:'heavy',t:0,n:['key','kalit','ключ','مفتاح']},
 {k:'coin',e:'🪙',d:8,w:'heavy',t:0,n:['coin','tanga','монета','عملة معدنية']},
 {k:'ball',e:'⚽',d:.15,w:'air',t:0,n:['ball','toʻp','мяч','كرة']},
 {k:'wood',e:'🪵',d:.6,w:'light',t:0,n:['wooden block','yogʻoch boʻlagi','деревянный брусок','قطعة خشب']},
 {k:'spoon',e:'🥄',d:7.8,w:'heavy',t:0,n:['metal spoon','temir qoshiq','металлическая ложка','ملعقة معدنية']},
 {k:'feather',e:'🪶',d:.2,w:'light',t:0,n:['feather','pat','пёрышко','ريشة']},
 {k:'brick',e:'🧱',d:1.9,w:'heavy',t:0,n:['brick','gʻisht','кирпич','طوبة']},
 {k:'balloon',e:'🎈',d:.05,w:'air',t:0,n:['balloon','havo shari','воздушный шарик','بالون']},
 {k:'boat',e:'⛵',d:.3,w:'air',t:0,n:['toy boat','oʻyinchoq qayiq','игрушечная лодка','قارب لعبة']},
 {k:'apple',e:'🍎',d:.8,w:'air',t:0,n:['apple','olma','яблоко','تفاحة'],x:['An apple is about one quarter air!','Olmaning taxminan chorak qismi havo!','Яблоко примерно на четверть состоит из воздуха!','نحو ربع التفاحة هواء!']},
 {k:'ice',e:'🧊',d:.92,w:'light',t:1,n:['ice cube','muz boʻlagi','кубик льда','مكعب ثلج'],x:['Water spreads out when it freezes, so ice is lighter than the same amount of water.','Suv muzlaganda kengayadi, shuning uchun muz shuncha suvdan yengilroq.','Замерзая, вода расширяется, поэтому лёд легче такого же объёма воды.','يتمدّد الماء عندما يتجمّد، فيكون الثلج أخفّ من الكمية نفسها من الماء.']},
 {k:'orange',e:'🍊',d:.85,w:'air',t:1,n:['orange','apelsin','апельсин','برتقالة'],x:['The peel is full of tiny air pockets. A peeled orange sinks!','Poʻstida mayda havo pufakchalari bor. Archilgan apelsin choʻkadi!','В кожуре много крошечных пузырьков воздуха. Очищенный апельсин тонет!','القشرة مليئة بجيوب هواء صغيرة. البرتقالة المقشّرة تغرق!']},
 {k:'lemon',e:'🍋',d:.9,w:'air',t:1,n:['lemon','limon','лимон','ليمونة']},
 {k:'grapes',e:'🍇',d:1.1,w:'heavy',t:1,n:['grapes','uzum','виноград','عنب'],x:['Grapes are full of sweet juice and have no air pockets, so they sink.','Uzum shirin sharbatga toʻla, havo boʻshligʻi yoʻq, shuning uchun choʻkadi.','Виноград полон сладкого сока и без воздуха внутри, поэтому тонет.','العنب مليء بالعصير الحلو ولا هواء فيه، فيغرق.']},
 {k:'coconut',e:'🥥',d:.6,w:'air',t:1,n:['coconut','kokos yongʻogʻi','кокос','جوزة هند'],x:['The hairy husk traps air. Coconuts can float across seas to new islands!','Tukli poʻsti havoni ushlab turadi. Kokoslar dengizlar osha yangi orollarga suzib borishi mumkin!','Волокнистая оболочка держит воздух. Кокосы могут переплывать моря к новым островам!','يحبس الغلاف الليفي الهواء، ويمكن لجوز الهند أن يطفو عبر البحار إلى جزر جديدة!']},
 {k:'pencil',e:'✏',d:.6,w:'light',t:1,n:['wooden pencil','yogʻoch qalam','деревянный карандаш','قلم رصاص خشبي']},
 {k:'egg',e:'🥚',d:1.03,w:'heavy',t:1,n:['egg','tuxum','яйцо','بيضة'],x:['A fresh egg sinks in plain water. In very salty water it floats!','Yangi tuxum oddiy suvda choʻkadi. Juda shoʻr suvda esa suzadi!','Свежее яйцо тонет в обычной воде. А в очень солёной — плавает!','البيضة الطازجة تغرق في الماء العادي، وتطفو في الماء المالح جدًا!']},
 {k:'ring',e:'💍',d:10,w:'heavy',t:1,n:['metal ring','metall uzuk','металлическое кольцо','خاتم معدني']},
 {k:'sponge',e:'🧽',d:.2,w:'air',t:1,n:['sponge','gubka','губка','إسفنجة']},
 {k:'banana',e:'🍌',d:.95,w:'light',t:1,n:['banana','banan','банан','موزة']},
 {k:'potato',e:'🥔',d:1.08,w:'heavy',t:2,n:['potato','kartoshka','картофель','بطاطا'],x:['A potato feels light, but for its size it is a bit heavier than water.','Kartoshka yengil tuyuladi, lekin oʻz kattaligiga nisbatan suvdan biroz ogʻir.','Картофель кажется лёгким, но для своего размера он чуть тяжелее воды.','تبدو البطاطا خفيفة، لكنها بالنسبة لحجمها أثقل قليلًا من الماء.']},
 {k:'carrot',e:'🥕',d:1.04,w:'heavy',t:2,n:['carrot','sabzi','морковь','جزرة']},
 {k:'watermelon',e:'🍉',d:.95,w:'light',t:2,n:['watermelon','tarvuz','арбуз','بطيخة'],x:['Even a huge watermelon floats: big does not mean it will sink!','Hatto katta tarvuz ham suzadi: katta boʻlish choʻkish degani emas!','Даже огромный арбуз плавает: большой не значит тонущий!','حتى البطيخة الكبيرة تطفو: الكبير لا يعني أنه سيغرق!']},
 {k:'paperclip',e:'📎',d:7.8,w:'heavy',t:2,n:['paper clip','qogʻoz qisqich','скрепка','مشبك ورق'],x:['Even a tiny paper clip sinks: small does not mean it will float!','Hatto kichkina qisqich ham choʻkadi: kichik boʻlish suzish degani emas!','Даже маленькая скрепка тонет: маленький не значит плавающий!','حتى المشبك الصغير يغرق: الصغير لا يعني أنه سيطفو!']},
 {k:'bolt',e:'🔩',d:7.8,w:'heavy',t:2,n:['metal bolt','temir bolt','металлический болт','مسمار ملولب معدني']},
 {k:'bottle',e:'🧴',d:.1,w:'air',t:2,n:['closed empty bottle','yopiq boʻsh idish','закрытая пустая бутылка','قارورة فارغة مغلقة']},
 {k:'bread',e:'🍞',d:.3,w:'air',t:2,n:['bread','non','хлеб','خبز']},
 {k:'candle',e:'🕯',d:.9,w:'light',t:2,n:['candle','sham','свеча','شمعة']},
 {k:'battery',e:'🔋',d:2.5,w:'heavy',t:2,n:['battery','batareya','батарейка','بطارية']},
 {k:'peanut',e:'🥜',d:.5,w:'air',t:2,n:['peanut in its shell','poʻchoqli yeryongʻoq','арахис в скорлупе','فول سوداني بقشره']},
 {k:'magnet',e:'🧲',d:5,w:'heavy',t:2,n:['magnet','magnit','магнит','مغناطيس']}];
const SF_T={
 how:['Will it float or sink? Tap your guess, then drop it in the water.','U suzadimi yoki choʻkadimi? Taxminingizni bosing, keyin suvga tashlang.','Поплывёт или утонет? Выбери ответ и брось предмет в воду.','هل يطفو أم يغرق؟ اضغط توقّعك، ثم أسقطه في الماء.'],
 q:n=>[`Will the ${n} float or sink?`,`${n} suzadimi yoki choʻkadimi?`,`Этот предмет (${n}) поплывёт или утонет?`,`هل يطفو هذا الشيء (${n}) أم يغرق؟`],
 fl:['Float','Suzadi','Плавает','يطفو'],sk:['Sink','Choʻkadi','Тонет','يغرق'],drop:['Drop it in!','Suvga tashla!','Бросай в воду!','أسقطه في الماء!'],
 isF:['It floats!','U suzadi!','Плавает!','إنه يطفو!'],isS:['It sinks!','U choʻkadi!','Тонет!','إنه يغرق!'],
 ok:['You guessed right!','Toʻgʻri taxmin qildingiz!','Твоя догадка верна!','توقّعك صحيح!'],
 sur:['A surprise! Scientists learn from surprises.','Kutilmagan natija! Olimlar kutilmagan narsalardan oʻrganadi.','Сюрприз! Учёные учатся на сюрпризах.','مفاجأة! العلماء يتعلّمون من المفاجآت.'],
 why:(n,f)=>f?[`Why did the ${n} float?`,`${n} nega suzdi?`,`Почему этот предмет (${n}) плавает?`,`لماذا طفا هذا الشيء (${n})؟`]:[`Why did the ${n} sink?`,`${n} nega choʻkdi?`,`Почему этот предмет (${n}) утонул?`,`لماذا غرق هذا الشيء (${n})؟`],
 light:['It is light for its size','U oʻz kattaligiga nisbatan yengil','Он лёгкий для своего размера','إنه خفيف بالنسبة لحجمه'],
 air:['It has air inside','Ichida havo bor','Внутри есть воздух','في داخله هواء'],
 heavy:['It is heavy for its size','U oʻz kattaligiga nisbatan ogʻir','Он тяжёлый для своего размера','إنه ثقيل بالنسبة لحجمه'],
 lightD:['It is less dense than water','Uning zichligi suvnikidan kam','Его плотность меньше, чем у воды','كثافته أقل من كثافة الماء'],
 airD:['It traps air, so overall it is less dense than water','Ichida havo bor, shuning uchun umuman suvdan kam zich','Внутри воздух, поэтому в целом он менее плотный, чем вода','يحبس الهواء، فتكون كثافته الكلية أقل من الماء'],
 heavyD:['It is denser than water','Uning zichligi suvnikidan katta','Он плотнее воды','كثافته أكبر من كثافة الماء'],
 col:['Because of its colour','Rangi tufayli','Из-за своего цвета','بسبب لونه'],big:['Because it is big','Katta boʻlgani uchun','Потому что он большой','لأنه كبير'],small:['Because it is small','Kichik boʻlgani uchun','Потому что он маленький','لأنه صغير'],
 rOk:['Yes, that is the reason.','Ha, sababi shu.','Да, причина в этом.','نعم، هذا هو السبب.'],rNo:['The reason is:','Sababi:','Причина:','السبب:'],
 next:['Next','Keyingisi','Дальше','التالي'],res:['See results','Natijalar','Результаты','النتائج'],fin:['Finish','Tugatish','Завершить','إنهاء'],
 score:(a,b)=>[`${a} of ${b} guesses right`,`${b} tadan ${a} ta taxmin toʻgʻri`,`Верных догадок: ${a} из ${b}`,`${a} من ${b} توقّعات صحيحة`],
 win:['Great experimenting!','Ajoyib tajriba!','Отличные опыты!','تجارب رائعة!'],lose:['Good try! Let’s test some more.','Yaxshi urinish! Yana sinab koʻramiz.','Хорошая попытка! Проверим ещё.','محاولة جيدة! لنجرّب المزيد.'],
 fact:['About 1,000 years ago, the scholar al-Biruni compared how heavy metals and gems are with the same amount of water, using a special flask with a spout. Scientists today call this density.','Taxminan 1000 yil oldin olim Abu Rayhon Beruniy maxsus jumrakli idish yordamida metall va qimmatbaho toshlarning ogʻirligini shuncha suv bilan solishtirgan. Bugun olimlar buni zichlik deb ataydi.','Около 1000 лет назад учёный аль-Бируни с помощью особого сосуда с носиком сравнивал, насколько металлы и камни тяжелее такого же объёма воды. Сегодня учёные называют это плотностью.','قبل نحو ألف سنة قارن العالِم البيروني ثِقَل المعادن والأحجار الكريمة بالكمية نفسها من الماء، مستخدمًا وعاءً خاصًا له مصبّ. ويسمّي العلماء ذلك اليوم الكثافة.'],
 // experiments
 eggQ:['This egg sinks in plain water. If we stir in lots of salt, will it float or sink?','Bu tuxum oddiy suvda choʻkadi. Suvga koʻp tuz aralashtirsak, suzadimi yoki choʻkadimi?','Это яйцо тонет в обычной воде. Если размешать много соли, оно поплывёт или утонет?','هذه البيضة تغرق في الماء العادي. إذا ذوّبنا ملحًا كثيرًا، هل تطفو أم تغرق؟'],
 salt:['Add a spoon of salt','Bir qoshiq tuz qoʻsh','Добавить ложку соли','أضف ملعقة ملح'],spoons:n=>[`Salt: ${n} spoons`,`Tuz: ${n} qoshiq`,`Соль: ${n} ложек`,`الملح: ${n} ملاعق`],
 eggW:['Salty water is heavier for its size (denser), so it pushes up harder. The egg floats! That is why swimmers float easily in very salty seas.','Shoʻr suv oʻz hajmiga nisbatan ogʻirroq (zichroq), shuning uchun kuchliroq itaradi. Tuxum suzadi! Shu sababli juda shoʻr dengizlarda odam oson suzadi.','Солёная вода тяжелее для своего объёма (плотнее) и сильнее выталкивает. Яйцо всплывает! Поэтому в очень солёных морях легко держаться на воде.','الماء المالح أثقل بالنسبة لحجمه (أكثف)، فيدفع إلى الأعلى بقوة أكبر. تطفو البيضة! ولهذا يطفو السبّاحون بسهولة في البحار شديدة الملوحة.'],
 clayQ:['A ball of clay sinks. If we press the same clay into a boat shape, will it float or sink?','Loy toʻpi choʻkadi. Xuddi shu loydan qayiq yasasak, suzadimi yoki choʻkadimi?','Комок пластилина тонет. Если сделать из него лодочку, она поплывёт или утонет?','كرة الطين تغرق. إذا شكّلنا الطين نفسه على هيئة قارب، هل يطفو أم يغرق؟'],
 shape:['Shape it into a boat','Qayiq shakliga keltir','Сделать лодочку','شكّله قاربًا'],
 clayW:['The boat shape holds air and pushes lots of water aside, so the water holds it up. That is how huge steel ships float!','Qayiq shakli havoni ushlaydi va koʻp suvni siqib chiqaradi, suv uni koʻtarib turadi. Ulkan poʻlat kemalar ham shunday suzadi!','Лодочка держит воздух и раздвигает много воды, и вода её поддерживает. Так плавают огромные стальные корабли!','يحبس شكل القارب الهواء ويزيح كثيرًا من الماء، فيحمله الماء. هكذا تطفو السفن الفولاذية الضخمة!'],
 clay:['clay','loy','пластилин','طين'],egg2:['egg in salty water','shoʻr suvdagi tuxum','яйцо в солёной воде','بيضة في ماء مالح'],
 try:['Do the experiment!','Tajribani bajaring!','Проведи опыт!','نفّذ التجربة!']};
const SF_IMG={};
function sfImg(e){const n=ART[String(e).replace(/️/g,'')];if(!n)return null;if(!SF_IMG[n]){const im=new Image();im.src='art/stk-'+n+'.webp';SF_IMG[n]=im}return SF_IMG[n]}
// float/sink icons (drawn, no faces)
const SF_ICO={f:`<svg width="40" height="34" viewBox="0 0 40 34" aria-hidden="true"><circle cx="20" cy="13" r="8" fill="#E8A33D"/><path d="M2 20q4.5-4 9 0t9 0 9 0 9 0" fill="none" stroke="#3B82C4" stroke-width="3" stroke-linecap="round"/><path d="M2 28q4.5-4 9 0t9 0 9 0 9 0" fill="none" stroke="#3B82C4" stroke-width="3" stroke-linecap="round" opacity=".5"/></svg>`,
 s:`<svg width="40" height="34" viewBox="0 0 40 34" aria-hidden="true"><path d="M2 6q4.5-4 9 0t9 0 9 0 9 0" fill="none" stroke="#3B82C4" stroke-width="3" stroke-linecap="round"/><path d="M20 10v10m-5-4 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="27" r="6" fill="#7A6E62"/><path d="M4 33h32" stroke="#B8A58A" stroke-width="2"/></svg>`};
G('sinkfloat',{title:'Sink or Float',subj:'Science',ages:[2,6],desc:'Guess, then drop things into the water: does it float or sink? Find out why.',
 t4:{uz:'Choʻkadimi yoki suzadimi?',ru:'Тонет или плавает',ar:'يغرق أم يطفو'},
 d4:{uz:'Taxmin qiling, keyin narsalarni suvga tashlang: suzadimi yoki choʻkadimi? Sababini bilib oling.',ru:'Угадай, потом бросай предметы в воду: плавает или тонет? Узнай почему.',ar:'توقّع، ثم أسقط الأشياء في الماء: هل تطفو أم تغرق؟ واكتشف السبب.'},
 run(ctx){
 css('sfcss',`.sfw{max-width:620px;margin:0 auto}.sfcv{display:block;width:100%;max-width:520px;margin:0 auto;border-radius:20px;background:linear-gradient(#EEF6FB,#F8F4EC);touch-action:manipulation}
 .sfch{display:flex;gap:10px;justify-content:center;margin:12px 0 4px;flex-wrap:wrap}.sfch .btn{min-width:130px;min-height:56px;font-size:18px;gap:8px}.sfch .btn.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .sfbig .sfch .btn{min-height:84px;min-width:150px;font-size:22px}.sfbig .sfgo{min-height:76px;font-size:22px}.sfres{text-align:center;font-weight:800;font-size:20px;margin:8px 0 2px}.sfdots{display:flex;gap:6px;justify-content:center;margin:4px 0 8px}.sfdots i{width:10px;height:10px;border-radius:50%;background:var(--line)}.sfdots i.ok{background:var(--ok)}.sfdots i.no{background:var(--brass)}.sfdots i.cur{outline:2px solid var(--pri)}
 .sfsum{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}.sfsum div{border:2px solid var(--line);border-radius:14px;padding:6px 10px;display:flex;align-items:center;gap:6px;font-weight:700;background:var(--card)}.sfsum div.ok{border-color:var(--ok);background:var(--okbg)}.sfsum .pic{width:28px;height:28px}`);
 const pre=ctx.pre,lang=curLang(),T=k=>la4(SF_T[k]);
 const older=()=>(ctx.p.age||0)>=6||ctx.L>=1;
 let seen=[];
 const nm=o=>la4(o.n);const cap=t=>t?t[0].toUpperCase()+t.slice(1):t;
 function pickSet(){const t=tier(ctx,3),n=[3,4,5][t];
  let pool=SF_OBJ.filter(o=>o.t<=t&&!seen.includes(o.k));if(pool.length<n+2){seen=[];pool=SF_OBJ.filter(o=>o.t<=t)}
  for(let tries=0;tries<50;tries++){const s=shuffle(pool).slice(0,n);const f=s.filter(o=>o.d<1).length;if(f&&f<n&&(t===0||s.some(o=>o.t===t))){seen.push(...s.map(o=>o.k));return s}}
  return shuffle(pool).slice(0,n)}
 // ---- physics tub on canvas ----
 function tub(cv){const W=360,H=280,g=cv.getContext('2d'),surf=128,floor=250;let dpr=1;
  const fit=()=>{dpr=Math.min(3,window.devicePixelRatio||1);const w=cv.clientWidth||W;cv.width=Math.round(w*dpr);cv.height=Math.round(w*H/W*dpr);cv.style.height=(w*H/W)+'px';g.setTransform(cv.width/W,0,0,cv.height/H,0,0);draw()};
  const S={x:180,y:52,v:0,R:30,obj:null,shape:null,drop:false,parts:[],rings:[],t:0,sw:0,salt:0,done:null,still:0,inW:false,dFn:null};
  function drawObj(){const o=S.obj;if(!o&&!S.shape)return;g.save();g.translate(S.x,S.y);g.rotate(S.drop?0:Math.sin(S.sw)*.08);
   if(S.shape==='lump'){g.fillStyle='#B5653B';g.beginPath();g.arc(0,0,S.R*.8,0,7);g.fill();g.fillStyle='rgb(255 255 255/.25)';g.beginPath();g.arc(-8,-8,7,0,7);g.fill()}
   else if(S.shape==='boat'){g.fillStyle='#B5653B';g.beginPath();g.moveTo(-S.R*1.3,-S.R*.2);g.quadraticCurveTo(0,S.R*1.4,S.R*1.3,-S.R*.2);g.lineTo(S.R*1.05,-S.R*.2);g.quadraticCurveTo(0,S.R*1.05,-S.R*1.05,-S.R*.2);g.closePath();g.fill()}
   else{const im=sfImg(o.e);if(im&&im.complete&&im.naturalWidth)g.drawImage(im,-S.R,-S.R,S.R*2,S.R*2);else{g.font=`${S.R*1.7}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(o.e,0,2)}}
   g.restore()}
  function draw(){g.clearRect(0,0,W,H);
   // tub glass
   g.fillStyle='#fff';g.strokeStyle='#9BB7C9';g.lineWidth=4;g.beginPath();g.moveTo(40,70);g.lineTo(52,floor+8);g.quadraticCurveTo(180,floor+18,308,floor+8);g.lineTo(320,70);g.stroke();
   drawObj();
   const wob=k=>Math.sin(S.t*3+k/22)*1.6+S.rings.reduce((a,r)=>a+Math.max(0,r.a)*Math.sin((k-r.x)/9-r.t*12)*Math.exp(-Math.abs(k-r.x)/60),0);
   const sa=Math.min(1,S.salt/6);g.fillStyle=`rgba(${70+sa*60},${150+sa*40},${205+sa*20},.55)`;g.beginPath();g.moveTo(43,surf+wob(43));for(let k=43;k<=317;k+=6)g.lineTo(k,surf+wob(k));g.lineTo(308,floor+8);g.quadraticCurveTo(180,floor+18,52,floor+8);g.closePath();g.fill();
   g.strokeStyle='rgba(40,110,170,.6)';g.lineWidth=2;g.beginPath();for(let k=43;k<=317;k+=6){k===43?g.moveTo(k,surf+wob(k)):g.lineTo(k,surf+wob(k))}g.stroke();
   if(S.salt){g.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<S.salt*6;i++){const px=60+((i*53)%240),py=surf+12+((i*37)%110);g.fillRect(px,py,2,2)}}
   for(const q of S.parts){g.globalAlpha=Math.max(0,Math.min(1,q.life*2));g.fillStyle=q.b?'rgba(255,255,255,.85)':'#5DA9DD';if(q.b){g.strokeStyle='rgba(60,130,190,.8)';g.lineWidth=1;g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.stroke()}else{g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill()}}g.globalAlpha=1;
   g.fillStyle='#E7DCC8';g.fillRect(56,floor+4,248,4)}
  let raf=0,last=0;const dens=()=>{const d=S.dFn?S.dFn():S.obj.d;return d<1?Math.max(.2,Math.min(d,.8)):Math.max(d,1.5)};// motion uses a clamped density so near-1 objects still move clearly
  function step(t){if(!cv.isConnected){cancelAnimationFrame(raf);ro.disconnect();return}const dt=Math.min(.033,(t-(last||t))/1000);last=t;S.t+=dt;S.sw+=dt*2.2;
   if(S.drop){const d=dens(),R=S.R,s=Math.max(0,Math.min(1,(S.y+R-surf)/(2*R)));const wasIn=S.inW;S.inW=s>0;
    if(S.inW&&!wasIn&&S.v>120){for(let i=0;i<16;i++)S.parts.push({x:S.x+(Math.random()-.5)*40,y:surf,vx:(Math.random()-.5)*160,vy:-120-Math.random()*160,r:2+Math.random()*3,life:.8});S.rings.push({x:S.x,a:6,t:0});sfx('pop')}
    const a=900*(1-s/d)-(d<1?4.5:2.2)*S.v*s;S.v+=a*dt;S.y+=S.v*dt;
    if(S.y+R>floor){S.y=floor-R;S.v=-S.v*.15;if(Math.abs(S.v)<20)S.v=0}
    if(S.inW&&d>1&&Math.abs(S.v)>15&&Math.random()<.35)S.parts.push({x:S.x+(Math.random()-.5)*20,y:S.y-R*.5,vx:(Math.random()-.5)*10,vy:-60,r:2+Math.random()*3,life:1.4,b:1});
    S.still=Math.abs(S.v)<6?S.still+dt:0;if(S.done&&S.still>.6){const f=S.done;S.done=null;f(S.y+R<floor-2)}}
   for(let i=S.parts.length-1;i>=0;i--){const q=S.parts[i];q.life-=dt;if(q.life<=0||(q.b&&q.y<surf)){S.parts.splice(i,1);continue}if(!q.b)q.vy+=600*dt;q.x+=q.vx*dt;q.y+=q.vy*dt}
   for(let i=S.rings.length-1;i>=0;i--){const r=S.rings[i];r.t+=dt;r.a-=dt*4;if(r.a<=0)S.rings.splice(i,1)}
   draw();raf=requestAnimationFrame(step)}
  const ro=new ResizeObserver(fit);ro.observe(cv);fit();raf=requestAnimationFrame(step);
  return{S,hold(o,shape){S.obj=o;S.shape=shape||null;S.x=180;S.y=52;S.v=0;S.drop=false;S.still=0;S.inW=false;S.dFn=null},
   drop(cb){S.drop=true;S.v=40;S.done=cb;sfx('whoosh')},
   reset(){S.salt=0;S.dFn=null}}}
 // ---- one round ----
 let set,i,res,why,T0;
 function round(){set=pickSet();i=0;res=[];why=[];T0=tier(ctx,3);item()}
 function dots(){return `<div class="sfdots" aria-hidden="true">${set.map((_,k)=>`<i class="${k<res.length?(res[k]?'ok':'no'):''} ${k===i?'cur':''}"></i>`).join('')}${T0===2?`<i class="${res.length>set.length?(res[set.length]?'ok':'no'):''} ${i===set.length?'cur':''}"></i>`:''}</div>`}
 function shell(q,extra=''){ctx.el.innerHTML=`<div class="sfw ${pre?'sfbig labbig':''}"${labDir()}>${dots()}<p class="prompt" style="text-align:center">${esc(q)} ${sayBtn(q,lang,tl4('Read it to me','Oʻqib ber','Прочитай мне','اقرأ لي'))}</p><p class="hint" style="text-align:center;margin-top:-6px">${esc(T('how'))}</p><canvas class="sfcv" aria-label="${esc(tl4('Water tub','Suv toʻla idish','Ёмкость с водой','حوض ماء'))}"></canvas>${extra}<div id="sfa"></div></div>`;
  if(pre)say(q,lang);return tub($('canvas',ctx.el))}
 function choose(box,onGo,labels){let sel=null;
  box.innerHTML=`<div class="sfch">${['f','s'].map(c=>`<button class="btn sfo" data-c="${c}" aria-pressed="false">${SF_ICO[c]}<span>${esc(labels?labels[c]:T(c==='f'?'fl':'sk'))}</span></button>`).join('')}</div><div class="row" style="justify-content:center"><button class="btn pri sfgo" disabled>${esc(T('drop'))}</button></div>`;
  $$('.sfo',box).forEach(b=>b.onclick=()=>{sel=b.dataset.c;sfx('tap');say(b.textContent.trim(),lang);$$('.sfo',box).forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});$('.sfgo',box).disabled=false});
  $('.sfgo',box).onclick=()=>{if(!sel)return;$$('button',box).forEach(x=>x.disabled=true);onGo(sel==='f')}}
 function reasons(o){const f=o.d<1,D=older()&&T0>=1;const key=w=>T(D?w+'D':w);const right=key(o.w);
  const other=f?(o.w==='air'?key('light'):key('air')):key('light');
  const dis=T(pick(f?['col','big']:['col','small']));
  // floats: right + heavy (opposite) + distractor · sinks: heavy + light + distractor
  const opts=shuffle(f?[right,key('heavy'),dis]:[right,other,dis]);return{opts,r:opts.indexOf(right),right}}
 function after(o,ok,floated){const box=$('#sfa',ctx.el);const head=`<p class="sfres">${esc(T(floated?'isF':'isS'))} ${esc(T(ok?'ok':'sur'))}</p>`;const note=o.x?`<p class="labcard small">${esc(la4(o.x))}</p>`:'';
  say(T(floated?'isF':'isS')+' '+T(ok?'ok':'sur'),lang);ok?sfx('good'):(!ctx.gentle&&!pre&&sfx('bad'));
  const nextBtn=()=>`<div class="row" style="justify-content:center;margin-top:10px"><button class="btn pri" id="sfn">${esc(i+1<set.length||T0===2&&i<set.length?T('next'):T('res'))}</button></div>`;
  const go=()=>{$('#sfn',ctx.el).onclick=()=>{i++;i<set.length?item():T0===2&&i===set.length?experiment():summary()}};
  if(T0>=1&&!pre){box.innerHTML=head+'<div id="sfw2"></div>';const R=reasons(o);
   setTimeout(()=>labAsk($('#sfw2',box),{q:cap(la4(SF_T.why(nm(o),floated))),opts:R.opts.map(t=>({t})),onSubmit:k=>{const good=k===R.r;why.push(good);good?sfx('good'):(!ctx.gentle&&sfx('bad'));
    $('#sfw2',box).insertAdjacentHTML('beforeend',`<div class="fb ${good?'ok':'bad'}">${esc(good?T('rOk'):T('rNo')+' '+R.right)}</div>${note}${nextBtn()}`);go()}}),pre?0:900)}
  else{box.innerHTML=head+note+nextBtn();go()}}
 function item(){const o=set[i];const q=cap(la4(SF_T.q(nm(o))));const tb=shell(q);tb.hold(o);
  choose($('#sfa',ctx.el),guess=>{tb.drop(floated=>{const ok=guess===floated;res.push(ok);after(o,ok,floated)})})}
 function experiment(){const egg=(ctx.p.sfExp=(ctx.p.sfExp||0)+1)%2===1;save();
  const q=T(egg?'eggQ':'clayQ');const tb=shell(q);const S=tb.S;
  if(egg){const o=SF_OBJ.find(x=>x.k==='egg');tb.hold(o);S.dFn=()=>1.03/(1+.009*S.salt);tb.drop(()=>{})}else{tb.hold({e:'',d:1.8},'lump');S.R=28;tb.drop(()=>{})}
  const box=$('#sfa',ctx.el);
  choose(box,guess=>{box.innerHTML=`<p class="hint" style="text-align:center">${esc(T('try'))}</p><div class="row" style="justify-content:center"><button class="btn pri" id="sfdo">${esc(T(egg?'salt':'shape'))}</button></div><p class="small muted" id="sfsp" style="text-align:center"></p>`;
   const fin=()=>{const ok=guess===true;res.push(ok);const w=T(egg?'eggW':'clayW');$('#sfdo',ctx.el).disabled=true;
    box.insertAdjacentHTML('beforeend',`<p class="sfres">${esc(T('isF'))} ${esc(T(ok?'ok':'sur'))}</p><p class="labcard small">${esc(w)} ${sayBtn(w,lang,tl4('Read it to me','Oʻqib ber','Прочитай мне','اقرأ لي'))}</p><div class="row" style="justify-content:center"><button class="btn pri" id="sfn">${esc(T('res'))}</button></div>`);
    ok?sfx('good'):0;say(T('isF'),lang);$('#sfn',ctx.el).onclick=summary};
   $('#sfdo',ctx.el).onclick=()=>{if(egg){if(S.salt>=6)return;S.salt++;sfx('pop');S.drop=true;S.still=0;$('#sfsp',ctx.el).textContent=la4(SF_T.spoons(S.salt));if(1.03/(1+.009*S.salt)<1&&!S.fin){S.fin=1;S.still=0;S.done=()=>fin()}}
    else{if(S.fin)return;S.fin=1;sfx('whoosh');S.shape='boat';S.y=Math.min(S.y,100);S.v=0;S.dFn=()=>.35;S.still=0;S.done=()=>fin()}}},{f:T('fl'),s:T('sk')})}
 function summary(){const n=res.length,ok=res.filter(Boolean).length,wy=why.filter(Boolean).length;
  const all=[...set.map(o=>({e:o.e,t:nm(o)})),...(res.length>set.length?[{e:'🧪',t:''}]:[])];
  ctx.el.innerHTML=`<div class="sfw"${labDir()}><h2 style="text-align:center">${esc(la4(SF_T.score(ok,n)))}</h2><div class="sfsum">${all.map((x,k)=>`<div class="${res[k]?'ok':''}">${pic(x.e)}<span>${esc(x.t)}</span><span aria-hidden="true">${res[k]?'✓':'·'}</span></div>`).join('')}</div>
  ${T0>=1&&!pre?`<p class="labcard small">${esc(T('fact'))} ${sayBtn(T('fact'),lang,tl4('Read it to me','Oʻqib ber','Прочитай мне','اقرأ لي'))}</p>`:''}<div class="row" style="justify-content:center"><button class="btn pri" id="sfd">${esc(T('fin'))}</button></div></div>`;
  $('#sfd',ctx.el).onclick=()=>{const good=pre||ctx.gentle||ok*2>=n;const first=ok===n&&wy===why.length;
   good?ctx.win(T('win'),first,round,'science'):ctx.lose(T('lose'),round)}}
 round();
}});
