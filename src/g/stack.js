// ================= TOWER STACK (g/stack.js) — uses skArena/skAsk from g/archery.js =================
const STK={mode:{little:{en:'Little Builder',uz:'Kichik quruvchi',ru:'Юный строитель',ar:'البنّاء الصغير'},classic:{en:'Tower',uz:'Minora',ru:'Башня',ar:'البرج'},minaret:{en:'Minaret Builder',uz:'Minora quruvchi',ru:'Строитель минаретов',ar:'بنّاء المآذن'},
  skip:{en:'Skip-Count Tower',uz:'Sanash minorasi',ru:'Башня счёта',ar:'برج العدّ بالقفز'},fraction:{en:'Fraction Keeper',uz:'Kasr qoʻriqchisi',ru:'Хранитель дробей',ar:'حارس الكسور'},daily:{en:'Daily Tower',uz:'Kunlik minora',ru:'Башня дня',ar:'برج اليوم'},calm:{en:'Calm mode',uz:'Sokin rejim',ru:'Спокойный режим',ar:'الوضع الهادئ'}},
 md:{little:{en:'Big slow blocks. Build a tower of 10.',uz:'Katta, sekin bloklar. 10 ta blokli minora quring.',ru:'Большие медленные блоки. Построй башню из 10.',ar:'قطع كبيرة وبطيئة. ابنِ برجًا من ١٠ قطع.'},
  classic:{en:'Drop blocks and reach the goal height. Edges that stick out fall off.',uz:'Bloklarni tushiring va maqsad balandligiga yeting. Chiqib turgan qirralar tushib ketadi.',ru:'Роняй блоки и дострой до цели. Лишние края отпадают.',ar:'أسقط القطع واصل إلى الارتفاع المطلوب. الحواف الزائدة تسقط.'},
  minaret:{en:'Build famous minarets, world by world, and learn a fact about each.',uz:'Mashhur minoralarni dunyoma-dunyo quring va har biri haqida bilib oling.',ru:'Строй знаменитые минареты, мир за миром, и узнай факт о каждом.',ar:'ابنِ مآذن مشهورة عالمًا بعد عالم، وتعرّف على معلومة عن كل منها.'},
  skip:{en:'Blocks count by 2s, 5s or 10s. Every 5th block, pick the next number.',uz:'Bloklar 2, 5 yoki 10 talab sanaydi. Har 5-blokda keyingi sonni tanlang.',ru:'Блоки считают по 2, 5 или 10. На каждом 5-м выбери следующее число.',ar:'القطع تعدّ بخطوة ٢ أو ٥ أو ١٠. عند كل قطعة خامسة اختر العدد التالي.'},
  fraction:{en:'Each block shows how much you kept (like ¾). Stay wider than ½.',uz:'Har bir blok qancha qismi qolganini koʻrsatadi (masalan ¾). ½ dan keng qoling.',ru:'Блок показывает, какую часть ты сохранил (например ¾). Держись шире ½.',ar:'كل قطعة تُظهر كم احتفظت منها (مثل ¾). ابقَ أعرض من النصف.'},
  daily:{en:'One tower for everyone today. Only your first try counts.',uz:'Bugun hamma uchun bitta minora. Faqat birinchi urinish hisoblanadi.',ru:'Одна башня для всех сегодня. Считается только первая попытка.',ar:'برج واحد للجميع اليوم. تُحسب محاولتك الأولى فقط.'},
  calm:{en:'No rush: stop the block, nudge it with arrows, then press Drop.',uz:'Shoshilmang: blokni toʻxtating, strelkalar bilan suring, keyin “Tushirish”.',ru:'Без спешки: останови блок, подвинь стрелками и нажми «Опустить».',ar:'بلا عجلة: أوقف القطعة، حرّكها بالأسهم، ثم اضغط «أسقِط».'}},
 hint:{little:{en:'Tap to drop the block. Build 10 blocks!',uz:'Blokni tushirish uchun bosing. 10 ta blok quring!',ru:'Нажми, чтобы уронить блок. Построй 10 блоков!',ar:'اضغط لإسقاط القطعة. ابنِ ١٠ قطع!'},
  classic:{en:'Tap anywhere (or press Space) to drop the moving block. Reach the goal height.',uz:'Harakatlanayotgan blokni tushirish uchun istalgan joyga bosing (yoki Probel). Maqsad balandligiga yeting.',ru:'Нажми в любом месте (или Пробел), чтобы уронить блок. Дострой до цели.',ar:'اضغط في أي مكان (أو المسافة) لإسقاط القطعة المتحركة. اصل إلى الارتفاع المطلوب.'},
  minaret:{en:'Build the minaret up to its target height. Line the blocks up to keep it wide.',uz:'Minorani maqsad balandligigacha quring. Keng qolishi uchun bloklarni tekis qoʻying.',ru:'Построй минарет до нужной высоты. Ставь блоки ровно, чтобы он оставался широким.',ar:'ابنِ المئذنة حتى ارتفاعها المطلوب. رصّ القطع بدقة لتبقى عريضة.'},
  skip:{en:'Every block has a number. Every 5th block, say which number comes next!',uz:'Har bir blokda son bor. Har 5-blokda keyingi sonni toping!',ru:'На каждом блоке число. На каждом 5-м блоке назови следующее число!',ar:'على كل قطعة عدد. عند كل قطعة خامسة، اختر العدد التالي!'},
  fraction:{en:'See how much of each block you keep. Keep the tower at least ½ wide for 20 blocks.',uz:'Har bir blokning qancha qismi qolishini koʻring. 20 ta blok davomida minorani kamida ½ kenglikda saqlang.',ru:'Смотри, какую часть блока ты сохраняешь. Держи башню шириной не меньше ½ на 20 блоков.',ar:'شاهد كم تحتفظ من كل قطعة. حافظ على عرض البرج نصفًا على الأقل لعشرين قطعة.'},
  daily:{en:'Same tower for everyone today. Your first try counts; after that it is practice.',uz:'Bugun hamma uchun bir xil minora. Birinchi urinish hisoblanadi, keyingilari — mashq.',ru:'Сегодня у всех одна и та же башня. Считается первая попытка, дальше — тренировка.',ar:'برج واحد للجميع اليوم. تُحسب محاولتك الأولى، وما بعدها تدريب.'},
  calm:{en:'No rush: tap to stop the block, nudge it with the arrows, then tap Drop.',uz:'Shoshilmang: blokni toʻxtatish uchun bosing, strelkalar bilan suring, keyin “Tushirish”ni bosing.',ru:'Без спешки: нажми, чтобы остановить блок, подвинь стрелками и нажми «Опустить».',ar:'بلا عجلة: اضغط لإيقاف القطعة، حرّكها بالأسهم، ثم اضغط «أسقِط».'}},
 blocks:{en:'Blocks',uz:'Bloklar',ru:'Блоки',ar:'القطع'},goal:{en:'Goal',uz:'Maqsad',ru:'Цель',ar:'الهدف'},lives:{en:'Lives',uz:'Imkoniyat',ru:'Жизни',ar:'المحاولات'},
 perfect:{en:'Perfect',uz:'Aʼlo',ru:'Идеально',ar:'ممتاز'},close:{en:'Close!',uz:'Juda yaqin!',ru:'Почти!',ar:'قريب جدًا!'},built:{en:'Tower built!',uz:'Minora qurildi!',ru:'Башня построена!',ar:'اكتمل البرج!'},
 fell:{en:'The tower stopped at',uz:'Minora toʻxtadi:',ru:'Башня остановилась на',ar:'توقف البرج عند'},drop:{en:'Drop',uz:'Tushirish',ru:'Опустить',ar:'أسقِط'},finish:{en:'Finish',uz:'Tugatish',ru:'Закончить',ar:'إنهاء'},
 medals:{p5:{en:'5 perfects',uz:'5 ta aʼlo',ru:'5 идеальных',ar:'٥ مرات ممتاز'},wide:{en:'wide top',uz:'keng tepa',ru:'широкий верх',ar:'قمة عريضة'}},
 nextQ:s=>({en:`What number comes next? ${s}, ?`,uz:`Keyingi son qaysi? ${s}, ?`,ru:`Какое число дальше? ${s}, ?`,ar:`ما العدد التالي؟ ${s}، ؟`}),bonus:{en:'+ wider block!',uz:'+ kengroq blok!',ru:'+ блок шире!',ar:'+ قطعة أعرض!'},
 kept:{en:'Total kept',uz:'Jami saqlangan',ru:'Всего сохранено',ar:'مجموع ما احتفظت به'},of:{en:'of',uz:'dan',ru:'из',ar:'من'},tooThin:{en:'The tower got thinner than ½.',uz:'Minora ½ dan ingichka boʻlib qoldi.',ru:'Башня стала уже ½.',ar:'صار البرج أنحف من النصف.'},
 dailyDone:{en:'Today’s counted try is done — practice now.',uz:'Bugungi hisobli urinish bajarildi — endi mashq.',ru:'Зачётная попытка на сегодня сделана — теперь тренировка.',ar:'انتهت محاولة اليوم المحسوبة — الآن تدريب.'},todayScore:{en:'Today',uz:'Bugun',ru:'Сегодня',ar:'اليوم'},
 marks:[[6,{en:'House 6 m',uz:'Uy 6 m',ru:'Дом 6 м',ar:'بيت ٦ م'}],[15,{en:'Tree 15 m',uz:'Daraxt 15 m',ru:'Дерево 15 м',ar:'شجرة ١٥ م'}],[46,{en:'Kalyan Minaret 46 m',uz:'Kalon minorasi 46 m',ru:'Минарет Калян 46 м',ar:'منارة كاليان ٤٦ م'}],[77,{en:'Koutoubia 77 m',uz:'Kutubiya 77 m',ru:'Кутубия 77 м',ar:'الكتبية ٧٧ م'}]],
 m1:{en:'Each block = 1 metre',uz:'Har bir blok = 1 metr',ru:'Каждый блок = 1 метр',ar:'كل قطعة = متر واحد'},
 build:[{en:'House',uz:'Uy',ru:'Дом',ar:'بيت'},{en:'Well',uz:'Quduq',ru:'Колодец',ar:'بئر'},{en:'Small masjid',uz:'Kichik masjid',ru:'Маленькая мечеть',ar:'مسجد صغير'}],
 nums:{en:['one','two','three','four','five','six','seven','eight','nine','ten'],uz:['bir','ikki','uch','toʻrt','besh','olti','yetti','sakkiz','toʻqqiz','oʻn'],ru:['один','два','три','четыре','пять','шесть','семь','восемь','девять','десять'],ar:['واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة']},
 // Minaret Builder: 6 worlds × 5 levels. Architecture facts only (to be fact-checked before release).
 worlds:[{n:{en:'Kalyan Minaret, Bukhara',uz:'Kalon minorasi, Buxoro',ru:'Минарет Калян, Бухара',ar:'منارة كاليان، بخارى'},h:[8,16],c:[32,45,62],f:{en:'The Kalyan Minaret in Bukhara was built in 1127. It is about 46 metres tall and made of fired brick laid in beautiful patterns.',uz:'Buxorodagi Kalon minorasi 1127-yilda qurilgan. Uning balandligi taxminan 46 metr, pishgan gʻishtdan chiroyli naqshlar bilan terilgan.',ru:'Минарет Калян в Бухаре построен в 1127 году. Его высота около 46 метров, он сложен из обожжённого кирпича красивыми узорами.',ar:'بُنيت منارة كاليان في بخارى سنة ١١٢٧م. يبلغ ارتفاعها نحو ٤٦ مترًا، وهي من الآجرّ المشويّ المرصوف بزخارف جميلة.'}},
  {n:{en:'Koutoubia, Marrakesh',uz:'Kutubiya, Marrakash',ru:'Кутубия, Марракеш',ar:'الكتبية، مراكش'},h:[12,20],c:[12,38,62],f:{en:'The Koutoubia minaret in Marrakesh was finished in the late 1100s. It is about 77 metres tall, and inside a ramp winds up instead of stairs.',uz:'Marrakashdagi Kutubiya minorasi 1100-yillar oxirida qurib bitkazilgan. Balandligi taxminan 77 metr, ichida zinapoya oʻrniga aylanma yoʻlak bor.',ru:'Минарет Кутубия в Марракеше достроили в конце XII века. Его высота около 77 метров, а внутри вместо лестницы — пандус.',ar:'اكتمل بناء مئذنة الكتبية في مراكش في أواخر القرن السادس الهجري (أواخر القرن الثاني عشر الميلادي). ارتفاعها نحو ٧٧ مترًا، وفي داخلها منحدر بدل الدرج.'}},
  {n:{en:'Malwiya, Samarra',uz:'Malviya, Samarra',ru:'Мальвия, Самарра',ar:'الملوية، سامراء'},h:[15,24],c:[38,18,64],sp:1,f:{en:'The Malwiya minaret in Samarra, Iraq, was built in the 800s. A ramp spirals around the outside all the way to the top, about 52 metres up.',uz:'Iroqning Samarra shahridagi Malviya minorasi 800-yillarda qurilgan. Tashqarisidan aylanma yoʻlak taxminan 52 metr balandlikdagi tepasigacha koʻtariladi.',ru:'Минарет Мальвия в Самарре (Ирак) построен в IX веке. Снаружи по спирали до самой вершины, примерно на 52 метра, поднимается пандус.',ar:'بُنيت مئذنة الملوية في سامراء بالعراق في القرن الثالث الهجري (التاسع الميلادي). يلتفّ حولها من الخارج منحدر حلزوني حتى قمتها على ارتفاع نحو ٥٢ مترًا.'}},
  {n:{en:'Minaret of Jam, Afghanistan',uz:'Jom minorasi, Afgʻoniston',ru:'Минарет Джам, Афганистан',ar:'منارة جام، أفغانستان'},h:[18,28],c:[30,40,58],tq:1,f:{en:'The Minaret of Jam stands in a far-away valley in Afghanistan. Built in the late 1100s, it is about 65 metres tall and covered in brick patterns with a band of turquoise tiles.',uz:'Jom minorasi Afgʻonistonning olis vodiysida joylashgan. 1100-yillar oxirida qurilgan, balandligi taxminan 65 metr, gʻisht naqshlari va feruza koshinli kamar bilan qoplangan.',ru:'Минарет Джам стоит в далёкой долине Афганистана. Он построен в конце XII века, его высота около 65 метров, он покрыт кирпичными узорами и поясом бирюзовой плитки.',ar:'تقع منارة جام في وادٍ بعيد في أفغانستان. بُنيت في أواخر القرن الثاني عشر الميلادي، ويبلغ ارتفاعها نحو ٦٥ مترًا، وتكسوها زخارف الآجرّ وحزام من البلاط الفيروزي.'}},
  {n:{en:'Registan, Samarkand',uz:'Registon, Samarqand',ru:'Регистан, Самарканд',ar:'ريجستان، سمرقند'},h:[20,32],c:[208,55,54],tile:1,f:{en:'The Registan in Samarkand has three madrasas around one square. The first was built by Ulugh Beg in the 1400s. Blue tiles cover their walls and minarets.',uz:'Samarqanddagi Registonda bir maydon atrofida uchta madrasa bor. Birinchisini 1400-yillarda Mirzo Ulugʻbek qurdirgan. Ularning devorlari va minoralari moviy koshinlar bilan qoplangan.',ru:'На Регистане в Самарканде вокруг одной площади стоят три медресе. Первое построил Улугбек в XV веке. Их стены и минареты покрыты голубой плиткой.',ar:'في ساحة ريجستان بسمرقند ثلاث مدارس حول ميدان واحد. بنى أولاها أولوغ بيك في القرن الخامس عشر الميلادي، ويكسو البلاط الأزرق جدرانها ومآذنها.'}},
  {n:{en:'Hassan II Mosque, Casablanca',uz:'Hasan II masjidi, Kasablanka',ru:'Мечеть Хасана II, Касабланка',ar:'مسجد الحسن الثاني، الدار البيضاء'},h:[25,40],c:[150,38,44],tile:1,f:{en:'The Hassan II Mosque in Casablanca was finished in 1993. Its minaret is about 210 metres tall and decorated with green zellige tiles.',uz:'Kasablankadagi Hasan II masjidi 1993-yilda qurib bitkazilgan. Uning minorasi taxminan 210 metr baland va yashil zellij koshinlari bilan bezatilgan.',ru:'Мечеть Хасана II в Касабланке достроили в 1993 году. Её минарет высотой около 210 метров украшен зелёной плиткой зеллидж.',ar:'اكتمل مسجد الحسن الثاني في الدار البيضاء سنة ١٩٩٣م. ترتفع مئذنته نحو ٢١٠ أمتار وتزيّنها بلاطات الزليج الخضراء.'}}]};
AG('stack',{title:'Tower Stack',desc:'Tap to drop each sliding block. Build minarets, count in skips and keep your fractions.',run(ctx){
 const p=ctx.p,age=p.age!=null?p.age:30,pre=isPreReader(p),lv=ctx.lvl||1,lang=curLang(),dk=dayKey(p);
 const MODES=[['little',age<=7||pre],['classic',!pre],['skip',age>=6&&age<=10],['minaret',age>=6&&!pre],['fraction',age>=9&&age<=14],['calm',true],['daily',age>=6]].filter(m=>m[1]).map(([id])=>({id,t:STK.mode[id],d:STK.md[id]}));
 let mode=MODES.find(m=>m.id===p.stkMode)?p.stkMode:(pre||age<=6?'little':'classic');if(!MODES.find(m=>m.id===mode))mode=MODES[0].id;
 const W=400,H=540,key='stack:'+mode,A=skArena(ctx,{W,H,mw:420,modes:MODES,mode,key,onMode:id=>{p.stkMode=id;save();ACT.stack.run(ctx)}});const g=A.g;
 const band=age<=7?0:age<=11?1:2,BP=[{win:14,lo:100,hi:200,lives:3,minW:30},{win:8,lo:140,hi:280,lives:1,minW:0},{win:5,lo:160,hi:360,lives:1,minW:0}][mode==='skip'?Math.min(1,band):band];
 const wI=tier(ctx,6),WD=STK.worlds[wI],RM=matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const CF=mode==='little'?{SZ:150,BH:26,win:22,lo:80,hi:110,lives:0,noOver:1,minW:50,goal:10}:mode==='calm'?{SZ:130,BH:22,win:8,lo:55,hi:70,lives:0,noOver:1,minW:20,goal:0}
  :{SZ:120,BH:20,...BP,goal:mode==='classic'?(band?10+Math.round((lv-1)*20/29):8+Math.round((lv-1)*12/29)):mode==='minaret'?WD.h[0]+Math.round((WD.h[1]-WD.h[0])*((lv-1)%5)/4):band?20:15};
 const daily=mode==='daily',dailyCounts=daily&&!(p.stkDay&&p.stkDay.d===dk);
 let seed=0;for(const ch of 'stack'+dk)seed=Math.imul(seed^ch.charCodeAt(0),2654435761)>>>0;
 const drng=()=>{seed=(seed+0x6D2B79F5)>>>0;let t=seed;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
 const R=()=>daily?drng():Math.random();
 const step=mode==='skip'?(band===0?[2,10,5][tier(ctx,3)]:[3,4,6,7,8,9][tier(ctx,6)]):0;
 const COS=.866,SIN=.5;let T,parts=[],fall=[],rings=[],pops=[];
 function col(i,sh=0){if(mode==='minaret'){let[h,s,l]=WD.c;if(WD.tq&&i%4===3){h=178;s=48;l=48}if(WD.tile&&i%2)l+=6;return`hsl(${h},${s}%,${l+sh}%)`}
  if(mode==='little'){const hs=[[28,70,62],[200,45,60],[95,35,55],[8,55,64]][i%4];return`hsl(${hs[0]},${hs[1]}%,${hs[2]+sh}%)`}
  const h=(38+i*7)%360,hh=h<180?38+h*.55:38+(360-h)*.55;return`hsl(${hh},${30+(i%5)*3}%,${58+sh}%)`}
 const proj=(x,z,y)=>[W/2+(x-z)*COS,330+(x+z)*SIN-y+T.cam+(T.shake>0&&!RM?Math.sin(T.shake*90)*3:0)];
 function scoreLine(){A.setScore(T.score,L4(STK.blocks));const l=CF.noOver||!BP.lives||CF.lives<=1?'':` · ${L4(STK.lives)} ${'♥'.repeat(T.lives)}`;
  A.goal(mode==='calm'?L4(SKT.practice):daily&&!dailyCounts?L4(STK.dailyDone):`${mode==='minaret'?L4(WD.n)+' · ':''}${L4(STK.goal)} ${CF.goal}${l}`)}
 function speed(){let v=CF.lo+(CF.hi-CF.lo)*Math.min(1,T.score/25);v*=1+(lv-1)*.006;if(lv>=10&&mode!=='little'&&mode!=='calm')v*=.85+R()*.3;return v}
 function reset(){A.clear();T={t0:performance.now(),blocks:[{x:0,z:0,w:CF.SZ,d:CF.SZ}],cur:null,axis:'x',dir:1,speed:CF.lo,cam:0,combo:0,perf:0,over:false,done:false,score:0,lives:CF.lives,sum:0,ask:false,wait:false,dropT:0,squash:0,shake:0};
  if(daily){seed=0;for(const ch of 'stack'+dk)seed=Math.imul(seed^ch.charCodeAt(0),2654435761)>>>0}
  fall=[];rings=[];pops=[];spawn();scoreLine();calmBar()}
 function spawn(){const top=T.blocks[T.blocks.length-1];T.axis=T.blocks.length%2?'x':'z';const side=R()<.5?-1:1;T.cur={...top,[T.axis]:side*170};T.dir=-side;T.speed=speed();T.wait=false;T.dropT=0;
  if(mode==='skip'&&(T.score+1)%5===0&&!T.asked){T.ask=true;T.asked=true;askNext()}else T.asked=false}
 function askNext(){const k=T.score+1,ans=k*step,seq=[k-4,k-3,k-2,k-1].filter(x=>x>0).map(x=>x*step).join(', ');
  const opts=shuffle([ans,ans+step,ans-1].filter((v,i,a)=>a.indexOf(v)===i)).map(String);
  skAsk(A,{q:L4(STK.nextQ(seq)),opts,r:opts.indexOf(String(ans)),onDone:(ok,nx)=>{if(!nx){if(ok){const top=T.blocks[T.blocks.length-1];top.w=Math.min(CF.SZ,top.w+14);top.d=Math.min(CF.SZ,top.d+14);T.cur.w=top.w;T.cur.d=top.d;T.cur[T.axis==='x'?'z':'x']=top[T.axis==='x'?'z':'x'];pops.push({s:L4(STK.bonus),t:1.2,gold:1})}return}A.task('');T.ask=false}})}
 function calmBar(){A.task('');if(mode!=='calm')return;
  A.task(`<div class="row" style="gap:8px;margin:0 0 10px;flex-wrap:wrap"><button class="btn" id="cl" style="min-width:64px;min-height:56px;font-size:22px" aria-label="left">◀</button><button class="btn" id="cr" style="min-width:64px;min-height:56px;font-size:22px" aria-label="right">▶</button><button class="btn pri" id="cd" style="min-height:56px">${esc(L4(STK.drop))}</button><button class="btn" id="cf" style="min-height:56px;margin-inline-start:auto">${esc(L4(STK.finish))}</button></div>`);
  const box=A.cv.closest('.stage');const nudge=d=>{if(!A.live()||T.over)return;T.wait=true;T.cur[T.axis]+=d*3;sfx('tap')};
  $('#cl',box).onclick=()=>nudge(-1);$('#cr',box).onclick=()=>nudge(1);$('#cd',box).onclick=()=>{if(A.live()&&!T.dropT){T.wait=true;T.dropT=.001}};
  $('#cf',box).onclick=()=>{if(!T.over){T.over=true;A.best(T.score);A.finish({graded:false,msg:`${T.score} ${L4(STK.blocks).toLowerCase()}`,skill:'reflexes',next:reset})}}}
 function drop(){if(!A.live()||T.over||T.done||T.ask||performance.now()-T.t0<250)return;
  if(mode==='calm'){if(!T.wait){T.wait=true;sfx('tap')}else if(!T.dropT)T.dropT=.001;return}resolve()}
 function resolve(){const top=T.blocks[T.blocks.length-1],c=T.cur,ax=T.axis,sz=ax==='x'?'w':'d',h=T.blocks.length;const delta=c[ax]-top[ax],ov=top[sz]-Math.abs(delta);
  if(ov<=0){fall.push({b:{...c},i:h,y:h*CF.BH,vy:0,a:1,vx:Math.sign(delta||1)*70});sfx('bad');
   if(CF.noOver||T.lives>1){if(!CF.noOver)T.lives--;scoreLine();spawn();return}
   T.over=true;A.after(900,()=>endGame(false));return}
  if(Math.abs(delta)<CF.win){c[ax]=top[ax];T.combo++;T.perf++;rings.push({b:{...c},y:h*CF.BH,t:.6});sfx('good');if(T.combo>=2)pops.push({s:`${L4(STK.perfect)} ×${T.combo}`,t:1,gold:1});if(T.combo>=3&&c[sz]<CF.SZ)c[sz]=Math.min(CF.SZ,c[sz]+8)}
  else{T.combo=0;const keep=Math.max(ov,Math.min(top[sz],CF.minW||0)),nb={...c};nb[sz]=keep;nb[ax]=top[ax]+Math.sign(delta)*(top[sz]-keep)/2;
   const piece={...c};piece[sz]=Math.abs(delta);piece[ax]=delta>0?nb[ax]+keep/2+piece[sz]/2:nb[ax]-keep/2-piece[sz]/2;if(!RM)fall.push({b:piece,i:h,y:h*CF.BH,vy:0,a:1,vx:Math.sign(delta)*50});T.cur=nb;sfx('tap');
   if(Math.abs(delta)/top[sz]<.15){pops.push({s:L4(STK.close),t:.9});T.shake=.25}}
  const kept=T.cur[sz]/top[sz];T.blocks.push({...T.cur});T.score++;T.squash=.12;A.setScore(T.score);
  if(mode==='little'){const n=STK.nums[lang]||STK.nums.en;if(T.score<=10)say(n[T.score-1],lang)}
  if(mode==='fraction'){T.sum+=kept;pops.push({s:fracTxt(kept),t:1.3,gold:kept>.99});const b=T.cur;if(b.w<CF.SZ/2-.01||b.d<CF.SZ/2-.01){T.over=true;A.after(900,()=>endGame(false,L4(STK.tooThin)));return}}
  if(CF.goal&&T.score>=CF.goal){T.done=true;A.after(mode==='minaret'||mode==='little'?1500:700,()=>endGame(true));return}
  spawn()}
 function fracTxt(r){const pc=Math.round(r*100);if(pc>=100)return'1 = 100%';let best=[1,2],e=9;for(let d=2;d<=8;d++){const n=Math.round(r*d);if(n<1||n>=d)continue;const er=Math.abs(r-n/d);if(er<e-1e-9){e=er;best=[n,d]}}return`${e<.005?'':'≈ '}${best[0]}/${best[1]} = ${pc}%`}
 function endGame(ok,why){const s=T.score,nb=A.best(s);
  if(daily){const counted=dailyCounts&&!(p.stkDay&&p.stkDay.d===dk);if(counted){p.stkDay={d:dk,score:s};save()}
   const msg=`${L4(STK.todayScore)}: ${s} ${L4(STK.blocks).toLowerCase()}`;if(!counted){A.finish({graded:false,msg,skill:'reflexes',next:()=>ACT.stack.run(ctx)});return}
   A.finish({ok,msg,skill:'reflexes',next:()=>ACT.stack.run(ctx)});return}
  if(mode==='minaret'){const top=T.blocks[T.blocks.length-1],m=[T.perf>=5?'✓ '+L4(STK.medals.p5):'',top.w*top.d>=CF.SZ*CF.SZ*.5?'✓ '+L4(STK.medals.wide):''].filter(Boolean).join(' · ');
   if(ok)A.extra(`<div class="card" style="padding:12px"><b>${esc(L4(WD.n))}</b><p style="margin:6px 0 0">${esc(L4(WD.f))}</p></div>`);
   A.finish({ok,msg:ok?`${L4(WD.n)} · ${s}/${CF.goal}${m?' · '+m:''}`:`${L4(STK.fell)} ${s}/${CF.goal}`,skill:'measurement',next:reset});return}
  if(mode==='fraction'){const msg=`${why?why+' ':''}${L4(STK.kept)}: ${T.sum.toFixed(1)} ${L4(STK.of)} ${s}`;A.finish({ok,msg,skill:'fractions',next:reset});return}
  if(mode==='little'){A.finish({ok,msg:ok?`${L4(STK.build[(lv-1)%3])} — ${L4(STK.built)}`:`${s}`,skill:'counting',next:reset});return}
  A.finish({ok,msg:ok?`${L4(STK.built)} ${s}${mode==='skip'?'':' m'}${nb?' · '+L4(SKT.nb):''}`:`${L4(STK.fell)} ${s}/${CF.goal}`,skill:mode==='skip'?'skip-counting':'reflexes',next:reset})}
 A.cv.onpointerdown=e=>{e.preventDefault();drop()};
 A.key(e=>{if(e.code==='Space'&&A.live()){e.preventDefault();drop()}});
 function update(dt){T.squash=Math.max(0,T.squash-dt);T.shake=Math.max(0,T.shake-dt);
  if(!T.over&&!T.done&&!T.ask){const c=T.cur;
   if(T.dropT){T.dropT+=dt;if(T.dropT>=.5){T.dropT=0;resolve()}}
   else if(!T.wait){c[T.axis]+=T.dir*T.speed*dt;if(c[T.axis]>170)T.dir=-1;if(c[T.axis]<-170)T.dir=1}}
  const want=Math.max(0,T.blocks.length*CF.BH-140);T.cam+=(want-T.cam)*Math.min(1,dt*4);
  fall.forEach(f=>{f.vy+=900*dt;f.y-=f.vy*dt;f.b.x+=(T.axis==='x'?f.vx:0)*dt;f.b.z+=(T.axis==='z'?f.vx:0)*dt;f.a-=dt*.8});fall=fall.filter(f=>f.a>0)}
 function poly(pts,f,st){g.beginPath();pts.forEach((q,k)=>k?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();if(f){g.fillStyle=f;g.fill()}if(st){g.strokeStyle=st;g.stroke()}}
 function box(b,i,y,alpha=1,hh=CF.BH){const x0=b.x-b.w/2,x1=b.x+b.w/2,z0=b.z-b.d/2,z1=b.z+b.d/2,yt=y+hh;g.globalAlpha=alpha;const P=proj;
  poly([P(x0,z1,yt),P(x1,z1,yt),P(x1,z1,y),P(x0,z1,y)],col(i,-12));poly([P(x1,z0,yt),P(x1,z1,yt),P(x1,z1,y),P(x1,z0,y)],col(i,-22));poly([P(x0,z0,yt),P(x1,z0,yt),P(x1,z1,yt),P(x0,z1,yt)],col(i,6));
  if(mode==='minaret'&&hh<100){g.lineWidth=1;g.strokeStyle='rgba(60,40,20,.28)';const ym=y+hh/2;[[P(x0,z1,ym),P(x1,z1,ym)],[P(x1,z0,ym),P(x1,z1,ym)]].forEach(([a,c])=>{g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(c[0],c[1]);g.stroke()});
   const off=i%2?10:0;for(let u=x0+off+10;u<x1;u+=20){const a=P(u,z1,i%2?ym:y),c=P(u,z1,i%2?yt:ym);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(c[0],c[1]);g.stroke()}
   if(WD.sp){const u=x0+((i*.25)%1)*(x1-x0);g.fillStyle='rgba(60,40,20,.25)';poly([P(u,z1,yt),P(Math.min(x1,u+14),z1,yt),P(Math.min(x1,u+14),z1,y),P(u,z1,y)],'rgba(60,40,20,.22)')}}
  g.globalAlpha=1}
 function crescent(cx,cy,r){// crescent with horns pointing UP (owner rule)
  const d=r*.62,s=Math.sqrt(r*r-d*d/4),th=Math.atan2(-d/2,s),ph=Math.atan2(d/2,s);g.fillStyle='#D9A441';g.beginPath();g.arc(cx,cy,r,th,Math.PI-th,false);g.arc(cx,cy-d,r,Math.PI-ph,ph,true);g.closePath();g.fill()}
 function cap(){const top=T.blocks[T.blocks.length-1],y=T.blocks.length*CF.BH,[cx,cy]=proj(top.x,top.z,y),wpx=Math.min(top.w,top.d)*.7;
  if(mode==='little'&&(lv-1)%3===0){g.fillStyle='#B0413E';g.beginPath();g.moveTo(cx-wpx*1.1,cy+6);g.lineTo(cx,cy-wpx*.8);g.lineTo(cx+wpx*1.1,cy+6);g.fill();return}// house roof
  if(mode==='little'&&(lv-1)%3===1){g.strokeStyle='#6B4A2B';g.lineWidth=4;g.beginPath();g.moveTo(cx-wpx*.6,cy);g.lineTo(cx-wpx*.6,cy-40);g.moveTo(cx+wpx*.6,cy);g.lineTo(cx+wpx*.6,cy-40);g.stroke();g.fillStyle='#8A5A3B';g.beginPath();g.moveTo(cx-wpx*.8,cy-38);g.lineTo(cx,cy-62);g.lineTo(cx+wpx*.8,cy-38);g.fill();return}// well roof
  const dr=Math.max(14,wpx*.45);g.fillStyle=mode==='minaret'?col(T.blocks.length,8):'#3E8E9A';g.fillRect(cx-dr*.8,cy-10,dr*1.6,10);g.beginPath();g.ellipse(cx,cy-10,dr*.8,dr*.8,0,Math.PI,0);g.fill();
  g.strokeStyle='#B08A3A';g.lineWidth=2;g.beginPath();g.moveTo(cx,cy-10-dr*.8);g.lineTo(cx,cy-10-dr*.8-14);g.stroke();crescent(cx,cy-10-dr*.8-20,6)}
 function draw(dt){const h=T.blocks.length;const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,RM?'hsl(40,28%,88%)':`hsl(${(40+h*5)%360},${28+Math.min(20,h)}%,${88-Math.min(18,h*.6)}%)`);bg.addColorStop(1,'#F6EFE0');g.fillStyle=bg;g.fillRect(0,0,W,H);
  if(mode==='classic'||daily){g.font='700 11px Nunito Sans, sans-serif';g.textAlign='left';STK.marks.forEach(([m,t])=>{const y=330-m*CF.BH+T.cam;if(y<10||y>H)return;g.strokeStyle='rgba(49,59,51,.3)';g.setLineDash([4,4]);g.beginPath();g.moveTo(6,y);g.lineTo(90,y);g.stroke();g.setLineDash([]);g.fillStyle='rgba(49,59,51,.7)';g.fillText(L4(t),8,y-4)});
   g.fillStyle='rgba(49,59,51,.55)';g.fillText(L4(STK.m1),8,H-10)}
  box(T.blocks[0],0,-300,1,300);
  const start=Math.max(0,h-40);for(let i=start;i<h;i++){const sq=i===h-1&&T.squash>0&&!RM?1-T.squash*1.2:1;box(T.blocks[i],i,i*CF.BH,1,CF.BH*sq);
   if(mode==='skip'&&i>0){const b=T.blocks[i],[x,y]=proj(b.x,b.z,i*CF.BH+CF.BH);g.fillStyle='rgba(49,59,51,.85)';g.font='900 15px Nunito Sans, sans-serif';g.textAlign='center';g.fillText(i*step,x,y+5)}}
  fall.forEach(f=>box(f.b,f.i,f.y,Math.max(0,f.a)));
  if(T.done&&(mode==='minaret'||mode==='little'))cap();
  if(!T.over&&!T.done){const top=T.blocks[h-1];
   if(band===0||mode==='little'||mode==='calm'){const x0=top.x-top.w/2,x1=top.x+top.w/2,z0=top.z-top.d/2,z1=top.z+top.d/2,y=h*CF.BH+CF.BH;g.setLineDash([5,4]);g.lineWidth=1.5;poly([proj(x0,z0,y),proj(x1,z0,y),proj(x1,z1,y),proj(x0,z1,y)],null,'rgba(49,59,51,.45)');g.setLineDash([])}
   if(T.ask){const[x,y]=proj(top.x,top.z,h*CF.BH+CF.BH+30);g.fillStyle='#313B33';g.font='900 34px Nunito Sans, sans-serif';g.textAlign='center';g.fillText('?',x,y)}
   else box(T.cur,h,h*CF.BH+(T.dropT?(1-T.dropT/.5)*50:mode==='calm'?50:0))}
  rings.forEach(r=>{r.t-=dt;const b=r.b,gr=(.6-r.t)*40,x0=b.x-b.w/2-gr,x1=b.x+b.w/2+gr,z0=b.z-b.d/2-gr,z1=b.z+b.d/2+gr,y=r.y+CF.BH;g.lineWidth=3;poly([[x0,z0],[x1,z0],[x1,z1],[x0,z1]].map(q=>proj(q[0],q[1],y)),null,`rgba(255,255,255,${Math.max(0,r.t*1.6)})`)});rings=rings.filter(r=>r.t>0);
  for(let i=pops.length-1;i>=0;i--){const q=pops[i];q.t-=dt;if(q.t<=0){pops.splice(i,1);continue}g.globalAlpha=Math.min(1,q.t*2);g.font='900 18px Nunito Sans, sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='rgba(255,255,255,.85)';const y=120-(1-q.t)*24;g.strokeText(q.s,W/2,y);g.fillStyle=q.gold?'#9C7B45':'#313B33';g.fillText(q.s,W/2,y);g.globalAlpha=1}}
 reset();A.loop(dt=>{if(A.live())update(dt);draw(dt)});A.open(STK.hint[mode]);
}});
