// ===== Caravan Gate Runner (Action, 6–14) — steer the caravan through the gate with the right answer =====
// Math facts by grade band (ctx.L) and level (tier), or a Words mode (picture → first letter / word, 4 languages).
// A wrong gate never ends the run: it shows the right answer (and drops one camel unless Gentle).
// Art: horse + camel stickers (closed eyes) via ART; gates are drawn horseshoe arches. Sound: sfx() only.
const GATERUNNER_IMG={};
const gaterunner_img=n=>{let i=GATERUNNER_IMG[n];if(!i){i=new Image();i.src='art/stk-'+n+'.webp';GATERUNNER_IMG[n]=i}return i.complete&&i.naturalWidth?i:null};
const gaterunner_R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const gaterunner_f=n=>n<0?'−'+(-n):String(n);
const GATERUNNER_CITY=[
 {en:'Bukhara',uz:'Buxoro',ru:'Бухара',ar:'بخارى'},{en:'Samarkand',uz:'Samarqand',ru:'Самарканд',ar:'سمرقند'},
 {en:'Merv',uz:'Marv',ru:'Мерв',ar:'مرو'},{en:'Baghdad',uz:'Bagʻdod',ru:'Багдад',ar:'بغداد'},{en:'Cordoba',uz:'Kordova',ru:'Кордова',ar:'قرطبة'}];
// Caravanserai fact cards (3 per city), read by the child. Checked facts only; dates CE.
const GATERUNNER_FACTS=[
 [{en:'Bukhara was a great city of learning. Imam al-Bukhari, who gathered the hadith book Sahih al-Bukhari, was born here in 810 CE.',uz:'Buxoro buyuk ilm shahri edi. «Sahihi Buxoriy» hadis kitobini toʻplagan Imom Buxoriy shu yerda 810-yilda tugʻilgan.',ru:'Бухара была великим городом знаний. Имам аль-Бухари, собравший книгу хадисов «Сахих аль-Бухари», родился здесь в 810 году.',ar:'كانت بخارى مدينة علم عظيمة. وُلد فيها الإمام البخاري، جامع كتاب «صحيح البخاري»، سنة 810م.'},
  {en:'Caravans rested at a caravanserai: an inn with a big courtyard where travellers, camels and goods were safe for the night.',uz:'Karvonlar karvonsaroyda dam olardi: bu katta hovlili mehmonxona boʻlib, unda yoʻlovchilar, tuyalar va yuklar tunda xavfsiz turardi.',ru:'Караваны отдыхали в караван-сарае — постоялом дворе с большим двором, где путники, верблюды и товары были ночью в безопасности.',ar:'كانت القوافل تستريح في الخان: نُزُل له فناء كبير يأمن فيه المسافرون والجمال والبضائع ليلًا.'},
  {en:'The Kalon Minaret in Bukhara was built in 1127. It is about 46 metres tall, so travellers could see it from far away.',uz:'Buxorodagi Minorai Kalon 1127-yilda qurilgan. Uning balandligi 46 metrga yaqin, shuning uchun yoʻlovchilar uni uzoqdan koʻrardi.',ru:'Минарет Калян в Бухаре построен в 1127 году. Его высота около 46 метров, и путники видели его издалека.',ar:'بُنيت منارة كَلان في بخارى سنة 1127م. طولها نحو 46 مترًا، فكان المسافرون يرونها من بعيد.'}],
 [{en:'In Samarkand, Ulugh Beg built a great observatory in the 1420s. His star table listed about 1,000 stars.',uz:'Ulugʻbek 1420-yillarda Samarqandda katta rasadxona qurdi. Uning yulduzlar jadvalida 1000 ga yaqin yulduz bor edi.',ru:'В 1420-х годах Улугбек построил в Самарканде большую обсерваторию. В его звёздной таблице было около 1000 звёзд.',ar:'بنى أُلُغ بيك مرصدًا كبيرًا في سمرقند في عشرينيات القرن الخامس عشر. وضمّ جدوله نحو 1000 نجم.'},
  {en:'Samarkand was famous for its paper. Paper-making spread from Samarkand to Baghdad, and from there to many other lands.',uz:'Samarqand qogʻozi bilan mashhur edi. Qogʻoz yasash Samarqanddan Bagʻdodga, undan esa boshqa koʻp yurtlarga tarqaldi.',ru:'Самарканд славился бумагой. Изготовление бумаги пришло из Самарканда в Багдад, а оттуда во многие другие страны.',ar:'اشتهرت سمرقند بالورق. وانتقلت صناعة الورق منها إلى بغداد، ومن بغداد إلى بلاد كثيرة.'},
  {en:'The Registan square in Samarkand has three madrasas. In the Ulugh Beg Madrasa, students learned maths and astronomy.',uz:'Samarqanddagi Registon maydonida uchta madrasa bor. Ulugʻbek madrasasida talabalar matematika va astronomiyani oʻrganishgan.',ru:'На площади Регистан в Самарканде три медресе. В медресе Улугбека ученики изучали математику и астрономию.',ar:'في ساحة ريجستان بسمرقند ثلاث مدارس. وفي مدرسة أُلُغ بيك تعلّم الطلاب الرياضيات وعلم الفلك.'}],
 [{en:'Merv, in today’s Turkmenistan, was one of the largest cities in the world in the 1100s.',uz:'Hozirgi Turkmanistondagi Marv 1100-yillarda dunyodagi eng katta shaharlardan biri edi.',ru:'Мерв, на территории нынешнего Туркменистана, в XII веке был одним из крупнейших городов мира.',ar:'كانت مرو، في تركمانستان اليوم، من أكبر مدن العالم في القرن الثاني عشر.'},
  {en:'The geographer Yaqut al-Hamawi studied in Merv’s libraries. He wrote that the city had ten large libraries.',uz:'Geograf Yoqut al-Hamaviy Marv kutubxonalarida oʻqigan. U shaharda oʻnta katta kutubxona borligini yozgan.',ru:'Географ Якут аль-Хамави занимался в библиотеках Мерва. Он писал, что в городе было десять больших библиотек.',ar:'درس الجغرافي ياقوت الحموي في مكتبات مرو، وكتب أن في المدينة عشر مكتبات كبيرة.'},
  {en:'A camel caravan walked about 30 to 40 km a day, so caravanserais were often built about one day’s walk apart.',uz:'Tuya karvoni kuniga 30–40 km yoʻl yurardi, shuning uchun karvonsaroylar koʻpincha bir kunlik yoʻl oraligʻida qurilgan.',ru:'Караван верблюдов проходил за день около 30–40 км, поэтому караван-сараи часто строили на расстоянии одного дня пути.',ar:'كانت قافلة الجمال تقطع نحو 30 إلى 40 كم في اليوم، لذلك بُنيت الخانات غالبًا على مسافة يوم من السير.'}],
 [{en:'Baghdad was founded in 762 CE by the caliph al-Mansur. It was built as a round city with four gates.',uz:'Bagʻdodni 762-yilda xalifa al-Mansur asos solgan. U toʻrt darvozali dumaloq shahar qilib qurilgan.',ru:'Багдад основал халиф аль-Мансур в 762 году. Его построили как круглый город с четырьмя воротами.',ar:'أسّس الخليفة المنصور بغداد سنة 762م، وبناها مدينة مدوّرة لها أربعة أبواب.'},
  {en:'In Baghdad, al-Khwarizmi wrote a book on solving equations. The word “algebra” comes from “al-jabr” in its title.',uz:'Al-Xorazmiy Bagʻdodda tenglamalarni yechish haqida kitob yozdi. «Algebra» soʻzi uning nomidagi «al-jabr» soʻzidan kelib chiqqan.',ru:'В Багдаде аль-Хорезми написал книгу о решении уравнений. Слово «алгебра» происходит от «аль-джабр» в её названии.',ar:'ألّف الخوارزمي في بغداد كتابًا في حل المعادلات، ومن كلمة «الجبر» في عنوانه جاءت كلمة «algebra».'},
  {en:'Scholars in Baghdad translated books on medicine, maths and astronomy into Arabic, and wrote many new ones.',uz:'Bagʻdod olimlari tibbiyot, matematika va astronomiyaga oid kitoblarni arab tiliga tarjima qilishdi va koʻplab yangi kitoblar yozishdi.',ru:'Учёные Багдада переводили на арабский книги по медицине, математике и астрономии и написали много новых.',ar:'ترجم علماء بغداد كتب الطب والرياضيات والفلك إلى العربية، وألّفوا كتبًا جديدة كثيرة.'}],
 [{en:'Cordoba, in al-Andalus (today’s Spain), has the Great Mosque, which was begun in 785 CE.',uz:'Andalusdagi (hozirgi Ispaniya) Kordovada Katta masjid bor, uning qurilishi 785-yilda boshlangan.',ru:'В Кордове, в аль-Андалусе (нынешняя Испания), стоит Большая мечеть, строительство которой началось в 785 году.',ar:'في قرطبة بالأندلس (إسبانيا اليوم) المسجد الجامع الذي بدأ بناؤه سنة 785م.'},
  {en:'Cordoba had many libraries. The library of the caliph al-Hakam II was said to hold hundreds of thousands of books.',uz:'Kordovada koʻp kutubxonalar bor edi. Aytishlaricha, xalifa al-Hakam II kutubxonasida yuz minglab kitob boʻlgan.',ru:'В Кордове было много библиотек. Говорят, в библиотеке халифа аль-Хакама II хранились сотни тысяч книг.',ar:'كان في قرطبة مكتبات كثيرة، ويُقال إن مكتبة الخليفة الحكم الثاني ضمّت مئات الآلاف من الكتب.'},
  {en:'From Bukhara to Cordoba is nearly 6,000 km in a straight line, and the road was much longer. The journey took many months.',uz:'Buxorodan Kordovagacha toʻgʻri chiziqda qariyb 6000 km, yoʻl esa ancha uzunroq edi. Bu safar koʻp oylar davom etardi.',ru:'От Бухары до Кордовы почти 6000 км по прямой, а дорога была намного длиннее. Путь занимал много месяцев.',ar:'المسافة من بخارى إلى قرطبة نحو 6000 كم في خط مستقيم، والطريق أطول بكثير. وكانت الرحلة تستغرق شهورًا.'}]];
const GATERUNNER_T={
 math:{en:'Math',uz:'Matematika',ru:'Математика',ar:'رياضيات'},words:{en:'Words',uz:'Soʻzlar',ru:'Слова',ar:'كلمات'},
 d_math:{en:'Solve the sum on the sign, then steer into the gate with that answer.',uz:'Belgidagi misolni yeching va oʻsha javobli darvozaga kiring.',ru:'Реши пример на табличке и въезжай в ворота с этим ответом.',ar:'حُلّ المسألة على اللوحة ثم ادخل البوابة التي عليها الجواب.'},
 d_words:{en:'See a picture, then steer into the gate with its word or first letter.',uz:'Rasmni koʻring va uning soʻzi yoki birinchi harfi yozilgan darvozaga kiring.',ru:'Смотри на картинку и въезжай в ворота с её словом или первой буквой.',ar:'انظر إلى الصورة ثم ادخل البوابة التي عليها كلمتها أو حرفها الأول.'},
 read:{en:'Read it to me',uz:'Menga oʻqib ber',ru:'Прочитай мне',ar:'اقرأ لي'},
 road:{en:'Road to',uz:'Yoʻl:',ru:'Путь в',ar:'الطريق إلى'},
 how:{en:'Swipe or tap a lane to steer into the gate with the right answer.',uz:'Toʻgʻri javobli darvozaga kirish uchun suring yoki yoʻlakni bosing.',ru:'Проведи пальцем или нажми на дорожку, чтобы въехать в ворота с верным ответом.',ar:'اسحب أو اضغط على المسار لتدخل البوابة ذات الجواب الصحيح.'},
 first:{en:'Starts with?',uz:'Qaysi harfdan boshlanadi?',ru:'С какой буквы?',ar:'بأي حرف تبدأ؟'},
 which:{en:'Which word?',uz:'Qaysi soʻz?',ru:'Какое слово?',ar:'أي كلمة؟'},
 lang:{en:'Word language',uz:'Soʻzlar tili',ru:'Язык слов',ar:'لغة الكلمات'},
 stop:{en:'Caravanserai stop',uz:'Karvonsaroyda dam',ru:'Привал в караван-сарае',ar:'استراحة في الخان'},
 camels:{en:'camels',uz:'tuya',ru:'верблюдов',ar:'جمال'},gates:{en:'gates',uz:'darvoza',ru:'ворот',ar:'بوابات'},
 of:{en:'{p} of {n}',uz:'{n} ning {p}',ru:'{p} от {n}',ar:'{p} من {n}'},
 simp:{en:'Simplest form of {f}',uz:'{f} ni qisqartiring',ru:'Сократи {f}',ar:'بسّط {f}'}};
const gaterunner_t=k=>L4(GATERUNNER_T[k]);
const GATERUNNER_SP={en:{'+':'plus','−':'minus','×':'times','÷':'divided by','=':'equals','?':'what','%':'percent'},uz:{'+':'qoʻshuv','−':'ayiruv','×':'karra','÷':'boʻlinganda','=':'teng','?':'nechchi','%':'foiz'},ru:{'+':'плюс','−':'минус','×':'умножить на','÷':'разделить на','=':'равно','?':'сколько','%':'процентов'},ar:{'+':'زائد','−':'ناقص','×':'ضرب','÷':'قسمة','=':'يساوي','?':'كم','%':'بالمئة'}};
const gaterunner_spoken=(s,l)=>{const w=GATERUNNER_SP[l]||GATERUNNER_SP.en;return s.replace(/[+−×÷=?%]/g,c=>' '+w[c]+' ').replace(/√/g,' √ ').replace(/\s+/g,' ').trim()};
// numeric distractors: plausible near-misses, distinct, (non-negative when the band never uses negatives)
function gaterunner_opts(ans,extra,neg){const c=[...extra,ans+1,ans-1,ans+2,ans-2,ans+10,ans-10,ans+5].filter(x=>x!==ans&&Number.isFinite(x)&&(neg||x>=0)&&(neg||x!==0||ans<3)&&Number.isInteger(x));
 const out=[];for(const x of c.sort(()=>Math.random()-.5))if(!out.includes(x)&&out.length<2)out.push(x);while(out.length<2){const x=ans+gaterunner_R(3,9)*(out.length?1:-1);if(x!==ans&&!out.includes(x)&&(neg||x>=0))out.push(x);else out.push(ans+11+out.length)}
 const o=[ans,...out].sort(()=>Math.random()-.5);return{o:o.map(gaterunner_f),r:o.indexOf(ans)}}
function gaterunner_math(L,t){const R=gaterunner_R,F=gaterunner_f;let q,ans,ex=[],neg=false,fr=null;
 if(L===0){if(t===0){const a=R(1,9),b=R(1,10-a);q=`${a} + ${b}`;ans=a+b;ex=[a+b+1,Math.abs(a-b)]}
  else if(t===1){if(Math.random()<.5){const a=R(3,12),b=R(2,20-a);q=`${a} + ${b}`;ans=a+b;ex=[Math.abs(a-b)]}else{const a=R(6,20),b=R(2,a-1);q=`${a} − ${b}`;ans=a-b;ex=[a+b]}}
  else{const k=R(0,2);if(k===0){const a=R(2,10),b=R(a+1,20);q=`${a} + ? = ${b}`;ans=b-a;ex=[a+b,b]}else if(k===1){const a=R(3,10);q=`${a} + ${a}`;ans=2*a;ex=[2*a+2,a+1]}else{const a=R(11,20),b=R(3,9);q=`${a} − ${b}`;ans=a-b;ex=[a+b,a-b+10]}}}
 else if(L===1){if(t===0){const a=[2,5,10,3,4][R(0,4)],b=R(1,10);q=`${a} × ${b}`;ans=a*b;ex=[a*(b+1),a*(b-1),a+b]}
  else if(t===1){const a=R(3,10),b=R(3,10);q=`${a} × ${b}`;ans=a*b;ex=[a*(b+1),(a+1)*b,a*b+10]}
  else{const b=R(2,10),a=R(2,10);q=`${a*b} ÷ ${b}`;ans=a;ex=[a+1,b===a?a-1:b,a*2]}}
 else if(L===2){neg=true;if(t===0){const a=R(-15,15),b=R(-12,12)||5;const s=Math.random()<.5;q=`${F(a)} ${s?'+':'−'} ${b<0?'('+F(b)+')':b}`;ans=s?a+b:a-b;ex=[s?a-b:a+b,-ans]}
  else if(t===1){const a=(R(1,9))*(Math.random()<.5?-1:1),b=R(2,9)*(Math.random()<.5?-1:1);q=`${F(a)} × ${b<0?'('+F(b)+')':b}`;ans=a*b;ex=[-ans,ans+a]}
  else{neg=false;if(Math.random()<.5){const p=[10,20,25,50,75][R(0,4)],n=[20,40,60,80,100,120,200][R(0,6)];fr={p:p+'%',n};ans=p*n/100;q=`${p}%`;ex=[n-ans,ans*2,p]}
   else{const[fa,fb]=[[1,2],[1,3],[1,4],[2,3],[3,4],[1,5],[2,5]][R(0,6)],n=fb*R(2,10);fr={p:`${fa}/${fb}`,n};ans=n/fb*fa;q=`${fa}/${fb}`;ex=[n/fb,n-ans,ans+fb]}}}
 else{if(t===0){neg=false;const p=[15,30,40,60,120,5][R(0,5)],n=[20,40,60,80,140,160][R(0,5)];fr={p:p+'%',n};ans=p*n/100;q=`${p}%`;ex=[ans*2,n-ans,ans+n/10]}
  else if(t===1){const g=R(2,5),a=R(1,5),b=R(a+1,9);const A=a/b;const gcd=(x,y)=>y?gcd(y,x%y):x;const k=gcd(a,b),pa=a/k,pb=b/k;const cand=[[pa+1,pb],[pa,pb+1],[pb,pa],[pa*g,pb*g+1],[a+1,b+1]].filter(([x,y])=>y>0&&Math.abs(x/y-A)>1e-9&&!(x===pa&&y===pb));
   const pick2=[];for(const c of cand.sort(()=>Math.random()-.5))if(pick2.length<2&&!pick2.some(d=>d[0]===c[0]&&d[1]===c[1]))pick2.push(c);const o=[[pa,pb],...pick2].sort(()=>Math.random()-.5);
   return{fr:{simp:`${a*g}/${b*g}`},o:o.map(([x,y])=>x+'/'+y),r:o.findIndex(([x,y])=>x===pa&&y===pb),ans:`${pa}/${pb}`}}
  else{const k=R(0,2);if(k===0){const n=R(4,15);q=`√${n*n}`;ans=n;ex=[n+1,n*2,n-1]}else if(k===1){const n=R(11,20);q=`${n}²`;ans=n*n;ex=[n*2,n*n+n,n*n-10]}else{const n=R(3,9);neg=true;q=`(−${n})²`;ans=n*n;ex=[-n*n,2*n,n*n+1]}}}
 const{o,r}=gaterunner_opts(ans,ex,neg);return{q,o,r,fr,ans:gaterunner_f(ans)}}
const GATERUNNER_UZD=['sh','ch','oʻ','gʻ','ng'];
const gaterunner_toks=(w,l)=>{const t=[];if(l==='uz'){for(let i=0;i<w.length;){const d=GATERUNNER_UZD.find(x=>w.startsWith(x,i));if(d){t.push(d);i+=d.length}else{t.push(w[i]);i++}}}else t.push(...Array.from(w));return t};
function gaterunner_words(t,lang,age,lv){const pool=VOCAB.filter(v=>v.img&&v[lang]&&!/\s/.test(v[lang])&&(v.age||3)<=Math.max(5,age+1));const v=pick(lenGate(pool,{lvl:lv},x=>x[lang],{lang,hi:lang==='ar'?6:8}));
 if(t===0){const f=gaterunner_toks(v[lang],lang)[0];const others=[...new Set(pool.map(x=>gaterunner_toks(x[lang],lang)[0]))].filter(x=>x!==f).sort(()=>Math.random()-.5).slice(0,2);const o=[f,...others].sort(()=>Math.random()-.5);return{img:v.img,kind:'first',o,r:o.indexOf(f),ans:v[lang],word:v[lang]}}
 let others=pool.filter(x=>x!==v&&x[lang]!==v[lang]);if(t>=2){const near=others.filter(x=>x.th===v.th||Math.abs(x[lang].length-v[lang].length)<=1||gaterunner_toks(x[lang],lang)[0]===gaterunner_toks(v[lang],lang)[0]);if(near.length>=2)others=near}
 others=others.sort(()=>Math.random()-.5).slice(0,2).map(x=>x[lang]);const o=[v[lang],...others].sort(()=>Math.random()-.5);return{img:v.img,kind:'which',o,r:o.indexOf(v[lang]),ans:v[lang],word:v[lang]}}
css('gaterunnercss',`.grx{display:grid;gap:8px;margin-top:10px}.grx .smr{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center}
.grx .gc{border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:14px;padding:6px 14px;font:inherit;font-weight:700;min-height:48px;cursor:pointer}.grx .gc.on{border-color:var(--pri);background:var(--pri);color:var(--onpri)}
.grx .fact{border:2px dashed var(--brass,#9C7B45);border-radius:16px;padding:12px 14px;background:var(--card)}.grx .fact b{display:block;margin-bottom:4px}.grx .fact p{margin:0;line-height:1.5}
.pre .grx .gc{min-height:76px;min-width:76px}`);
AG('gaterunner',{title:'Caravan Gate Runner',desc:'Lead the caravan along the Silk Road: steer into the gate with the right answer. Math facts for your grade, or words.',
 t4:{uz:'Karvon darvozalari',ru:'Караван и ворота',ar:'بوابات القافلة'},
 d4:{uz:'Karvonni Ipak yoʻli boʻylab boshqaring: toʻgʻri javobli darvozaga kiring. Sinfingizga mos misollar yoki soʻzlar.',ru:'Веди караван по Шёлковому пути: въезжай в ворота с верным ответом. Примеры для твоего класса или слова.',ar:'قُد القافلة على طريق الحرير وادخل البوابة ذات الجواب الصحيح. مسائل حسب صفك أو كلمات.'},
 ages:[6,14],run(ctx){
 const p=ctx.p,st=(p.grset=p.grset||{}),W=420,H=560,LANE=W/3,HY=410,N=12,gentle=!!ctx.gentle;
 st.mode=st.mode||'math';st.wl=st.wl||curLang();if(ctx.fixed)st.wl=ctx.lang;
 const goal=gentle?8:9;
 const A=arena(ctx,{W,H,mw:480,goal,unit:gaterunner_t('gates'),hint:L4h(GATERUNNER_T.how)});const g=A.g; {const MW=480,ar=$('.arena',ctx.el),fh=()=>{if(ar)ar.style.setProperty('--mw',Math.round(Math.max(300,Math.min(MW,(innerHeight-250)*W/H)))+'px')};fh();addEventListener('resize',function rz(){if(!ctx.el.isConnected||!ar.isConnected){removeEventListener('resize',rz);return}fh()})}
 A.cv.style.direction='ltr';// sums read left-to-right on the sign, also in Arabic
 const ex=$('#extra',ctx.el);
 const GM=['math','words'].map(id=>({id,t:GATERUNNER_T[id],d:GATERUNNER_T['d_'+id]}));
 {const top=document.createElement('div');top.innerHTML=actModes({modes:GM,cur:st.mode,big:!!ctx.pre});ctx.el.prepend(top);
  actModesBind(top,{modes:GM,onPick:id=>{st.mode=id;save();chips();if(A.running)nextQ(true)}})}
 const chips=()=>{ex.innerHTML=`<div class="grx"><div class="smr"><button class="say" id="grsay">${typeof SPK!=='undefined'?SPK:''}<span class="lbl">${esc(gaterunner_t('read'))}</span></button></div>
  ${st.mode==='words'&&!ctx.fixed?`<div class="smr"><span class="small muted">${esc(gaterunner_t('lang'))}</span>${Object.keys(LANGS).map(l=>`<button class="gc ${st.wl===l?'on':''}" data-l="${l}"${l==='ar'?' lang="ar"':''}>${esc(LANGS[l])}</button>`).join('')}</div>`:''}<div id="grfact"></div></div>`;
  $$('[data-l]',ex).forEach(b=>b.onclick=()=>{st.wl=b.dataset.l;save();chips();if(A.running)nextQ(true)});
  $('#grsay',ex).onclick=()=>{if(S.q)say(S.q.sp,S.q.sl)}};
 chips();
 const S={lane:1,dl:1,q:null,gy:-80,n:0,ok:0,camels:3,parts:[],msg:null,wait:0,t:0,trail:[1,1,1,1,1]};
 const leg=()=>Math.min(4,Math.floor((ctx.lvl-1)/6));
 const speed=()=>{const T=tier(ctx,5);let v=[80,92,105,118,132][T]+(ctx.lvl-1)%6*2;if(st.mode==='math'&&ctx.L>=2)v*=.9;if(gentle)v*=.85;return v};
 function nextQ(now){const T=tier(ctx,3),l=curLang();let q;
  if(st.mode==='words'){const w=gaterunner_words(T,st.wl,p.age||8,ctx.lvl);q={...w,sl:st.wl,sp:w.word,disp:L4(GATERUNNER_T[w.kind==='first'?'first':'which']),full:(w.kind==='first'?w.o[w.r]+' · ':'')+w.word}}
  else{const m=gaterunner_math(Math.min(3,ctx.L||0),T);let disp=m.q;if(m.fr&&m.fr.simp)disp=L4(GATERUNNER_T.simp).replace('{f}',m.fr.simp);else if(m.fr)disp=L4(GATERUNNER_T.of).replace('{p}',m.fr.p).replace('{n}',m.fr.n)+' = ?';else if(!/=/.test(disp))disp+=' = ?';
   q={...m,disp,sl:l,sp:gaterunner_spoken(disp,l),full:disp.includes('?')?disp.replace('?',m.ans):disp+' = '+m.ans}}
  S.q=q;S.gy=now?-60:-90;S.wait=0;if(ctx.pre)autoSay(q.sp,q.sl)}
 function reset(){Object.assign(S,{lane:1,dl:1,n:0,ok:0,camels:3,parts:[],msg:null,trail:[1,1,1,1,1]});$('#grfact',ex)&&($('#grfact',ex).innerHTML='');A.setScore(0);nextQ()}
 function resolve(){const q=S.q,right=S.lane===q.r;S.n++;const x=S.lane*LANE+LANE/2;
  if(right){S.ok++;S.camels++;sfx('good');burst(S.parts,x,HY-20,'#C9A227',16);S.msg={t:'✓ '+q.o[q.r],c:'#2E7D4F',life:1.1}}
  else{if(!gentle&&S.camels>0)S.camels--;sfx(gentle?'pop':'bad');S.msg={t:'→ '+q.full,c:'#A5482E',life:2.2};if(st.mode==='words')say(q.word,q.sl)}
  A.setScore(S.ok);S.q=null;S.wait=right?.45:1.3;
  if(S.n>=N){S.wait=0;setTimeout(()=>{if(!ctx.el.isConnected)return;const got=S.ok>=goal;A.end(S.ok,reset);if(got)showFact()},500)}}
 function showFact(){const L=leg(),fs=GATERUNNER_FACTS[L],k=(p.grfact=(p.grfact||0)+1);save();const f=fs[k%fs.length];const el=$('#grfact',ex);if(!el)return;
  el.innerHTML=`<div class="fact"${langAttr()}><b>${esc(gaterunner_t('stop'))} · ${esc(L4(GATERUNNER_CITY[L]))}</b><p>${esc(L4(f))}</p></div>`}
 // input: tap a lane, swipe, or keys
 let sx=null;A.cv.addEventListener('pointerdown',e=>{sx=A.pos(e).x});
 A.cv.addEventListener('pointerup',e=>{if(!A.running||A.paused||sx==null)return;const x=A.pos(e).x,dx=x-sx;sx=null;const old=S.lane;if(Math.abs(dx)>30)S.lane=Math.max(0,Math.min(2,S.lane+(dx>0?1:-1)));else S.lane=Math.max(0,Math.min(2,Math.floor(x/LANE)));if(S.lane!==old)sfx('tap')});
 const kd=e=>{if(!A.cv.isConnected){removeEventListener('keydown',kd);return}if(!A.running||A.paused)return;const k=e.key;let d=0;if(k==='ArrowLeft'||k==='a')d=-1;else if(k==='ArrowRight'||k==='d')d=1;else if(k>='1'&&k<='3'){S.lane=+k-1;sfx('tap');e.preventDefault();return}if(d){e.preventDefault();S.lane=Math.max(0,Math.min(2,S.lane+d));sfx('tap')}};addEventListener('keydown',kd);
 const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
 const fitText=(s,max,size)=>{let f=size;g.font=`800 ${f}px system-ui,sans-serif`;while(g.measureText(s).width>max&&f>12){f-=2;g.font=`800 ${f}px system-ui,sans-serif`}};
 function gate(cx,y,label,i){const w=LANE-18,h=92,x=cx-w/2;
  g.fillStyle='#8B5E34';g.fillRect(x,y-h,12,h);g.fillRect(x+w-12,y-h,12,h);
  g.strokeStyle='#C9A227';g.lineWidth=10;g.beginPath();g.ellipse(cx,y-h+6,w/2-6,34,0,Math.PI,0);g.stroke();
  g.fillStyle='#FFF8E8';rr(x+14,y-h+22,w-28,44,12);g.fill();g.strokeStyle='#8B5E34';g.lineWidth=2;g.stroke();
  g.fillStyle='#2B2B2B';g.textAlign='center';g.textBaseline='middle';fitText(label,w-36,26);g.fillText(label,cx,y-h+45)}
 function draw(dt){S.t+=dt;
  const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#F3E3BF');sky.addColorStop(1,'#E2C58E');g.fillStyle=sky;g.fillRect(0,0,W,H);
  const off=(S.t*speed())%60;g.strokeStyle='rgba(139,94,52,.16)';g.lineWidth=2;for(let y=-60+off;y<H;y+=60){g.beginPath();for(let x=0;x<=W;x+=20)g.lineTo(x,y+Math.sin(x/40+y/90)*5);g.stroke()}
  g.strokeStyle='rgba(139,94,52,.35)';g.setLineDash([16,14]);g.lineDashOffset=-off;g.lineWidth=3;for(const x of[LANE,2*LANE]){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}g.setLineDash([]);
  // gates
  if(S.q){for(let i=0;i<3;i++)gate(i*LANE+LANE/2,S.gy,S.q.o[i],i)}
  // caravan: horse in lane, camels trail behind (lagging lanes)
  S.dl+=(S.lane-S.dl)*Math.min(1,dt*10);S.trail.unshift(S.dl);S.trail.length=40;
  const hx=S.dl*LANE+LANE/2,hi=gaterunner_img('horse'),ci=gaterunner_img('camel'),bob=Math.sin(S.t*10)*2;
  const nC=Math.min(4,S.camels);for(let k=nC;k>=1;k--){const lx=(S.trail[Math.min(39,k*7)]??S.dl)*LANE+LANE/2,y=HY+14+k*36+Math.sin(S.t*9+k)*2;if(ci)g.drawImage(ci,lx-24,y-24,48,48);else{g.fillStyle='#B88A4F';g.beginPath();g.ellipse(lx,y,20,13,0,0,7);g.fill()}}
  if(S.camels>4){g.fillStyle='#6B5532';g.font='800 14px system-ui,sans-serif';g.textAlign='center';g.fillText('+'+(S.camels-4),hx+46,HY+40)}
  if(hi)g.drawImage(hi,hx-34,HY-34+bob,68,68);else{g.fillStyle='#7A4E2D';g.beginPath();g.ellipse(hx,HY+bob,24,16,0,0,7);g.fill()}
  g.fillStyle='rgba(255,252,243,.9)';rr(W-104,H-40,94,30,15);g.fill();g.fillStyle='#6B5532';g.font='800 14px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(S.camels+' '+gaterunner_t('camels'),W-57,H-25);
  // header: question + leg + progress
  g.fillStyle='rgba(255,252,243,.94)';rr(10,10,W-20,84,16);g.fill();
  g.fillStyle='#6B5532';g.font='700 13px system-ui,sans-serif';g.textAlign='left';g.textBaseline='top';g.fillText(gaterunner_t('road')+' '+L4(GATERUNNER_CITY[leg()]),22,18);
  g.textAlign='right';g.fillText(`${Math.min(S.n+1,N)}/${N}`,W-22,18);
  g.fillStyle='rgba(139,94,52,.2)';rr(22,36,W-44,6,3);g.fill();g.fillStyle='#C9A227';rr(22,36,(W-44)*S.n/N,6,3);g.fill();
  if(S.q){const q=S.q;g.fillStyle='#2B2B2B';g.textAlign='center';g.textBaseline='middle';
   if(q.img){const im=gaterunner_img(q.img);if(im)g.drawImage(im,W/2-110,46,44,44);fitText(q.disp,W-200,22);g.fillText(q.disp,W/2+30,68)}else{fitText(q.disp,W-50,30);g.fillText(q.disp,W/2,68)}}
  drawParts(g,S.parts,dt,240);
  if(S.msg){S.msg.life-=dt;if(S.msg.life<=0)S.msg=null;else{g.globalAlpha=Math.min(1,S.msg.life*2);g.fillStyle='rgba(255,252,243,.95)';fitText(S.msg.t,W-60,24);const w=Math.min(W-30,g.measureText(S.msg.t).width+36);rr(W/2-w/2,HY-130,w,44,14);g.fill();g.fillStyle=S.msg.c;g.textAlign='center';g.textBaseline='middle';g.fillText(S.msg.t,W/2,HY-108);g.globalAlpha=1}}}
 function step(dt){if(A.running){if(S.q){S.gy+=speed()*dt;if(S.gy>=HY+6)resolve()}else if(S.n<N){S.wait-=dt;if(S.wait<=0)nextQ()}}draw(dt)}
 A.cv._st=S;nextQ();A.loop(step);A.start(()=>{reset()});
}});
