// ================= IBRAHIM'S JOURNEY — platformer, 99 levels =================
// A fictional, faceless boy named Ibrahim. No enemies are hurt: run, jump, ride wind gliders (kite-wing planks),
// dodge rolling barrels and thorns, time wind gusts, open switch-gates, rise on updrafts, carry lantern-light that
// reveals hidden platforms, collect dates and the three golden stars, reach the gate. No magic imagery.
const UIMG={};function uimg(n){let i=UIMG[n];if(!i){i=UIMG[n]=new Image();i.src='art/'+n+'.webp'}return i.complete&&i.naturalWidth?i:null}
// Hero sprites: faceless set only. art/ib-<pose>-v2.webp is tried first. The old ib-*.webp had faces and are retired;
// set UIB_FACELESS=true once the faceless set has been regenerated under the old names, to load those as a second choice.
const UIB_FACELESS=false;// the old face-showing ib-*.webp files were deleted (Dec 2026); only the faceless -v2 set ships
const UPOSE_FB={run2:'run',fall:'jump',glide:'jump',climb:'stand',cheer:'stand'};
function heroImg(pose){const one=n=>uimg('ib-'+n+'-v2')||(UIB_FACELESS?uimg('ib-'+n):null);return one(pose)||(UPOSE_FB[pose]?one(UPOSE_FB[pose]):null)}
const UANIMAL=/[\u{1F400}-\u{1F43F}\u{1F54A}\u{1F980}-\u{1F9AE}\u{1FAB0}-\u{1FABF}]/u;
const upic=e=>{const n=typeof ART!=='undefined'&&ART[String(e).replace(/️/g,'')];return n?pic(e):UANIMAL.test(String(e))?'📖':e};
const UT={
 sub:{en:'A journey with a boy named Ibrahim',uz:'Ibrohim ismli bola bilan sayohat',ru:'Путешествие с мальчиком по имени Ибрагим',ar:'رحلة مع ولد اسمه إبراهيم'},
 choose:{en:'Or choose a level',uz:'Yoki bosqichni tanlang',ru:'Или выбери уровень',ar:'أو اختر مرحلة'},
 playL:{en:'Play level',uz:'Oʻynash: bosqich',ru:'Играть: уровень',ar:'العب المرحلة'},jumpB:{en:'JUMP',uz:'SAKRA',ru:'ПРЫЖОК',ar:'اقفز'},heartsH:{en:'How hearts work',uz:'Yuraklar qanday ishlaydi',ru:'Как работают сердца',ar:'كيف تعمل القلوب'},
 hint1:{en:'Each fall or bump costs a heart. Hearts come back after a short rest — or reach a wisdom lamp and answer its question to earn one.',uz:'Har bir yiqilish yoki urilish bitta yurakni oladi. Yuraklar qisqa dam olishdan keyin qaytadi — yoki hikmat chirogʻiga yetib, savolga javob bering.',ru:'Каждое падение или удар стоит одно сердце. Сердца возвращаются после короткого отдыха — или доберись до фонаря мудрости и ответь на вопрос.',ar:'كل سقطة أو اصطدام تكلّف قلبًا. تعود القلوب بعد استراحة قصيرة، أو صِل إلى فانوس الحكمة وأجب عن سؤاله.'},
 hint2:{en:'Collect dates and the three golden stars, then reach the gate. No one gets hurt — just jump, dodge and explore!',uz:'Xurmolar va uchta oltin yulduzni yigʻing, soʻng darvozaga yeting. Hech kim jabr koʻrmaydi — sakrang, chetlang va kashf eting!',ru:'Собирай финики и три золотые звезды, потом дойди до ворот. Никто не пострадает — прыгай, уворачивайся и исследуй!',ar:'اجمع التمر والنجوم الذهبية الثلاث، ثم صِل إلى البوابة. لا أحد يتأذّى، فقط اقفز وتفادَ واستكشف!'},
 world:{en:'World',uz:'Olam',ru:'Мир',ar:'العالم'},levels:{en:'Levels',uz:'Bosqichlar',ru:'Уровни',ar:'المراحل'},level:{en:'Level',uz:'Bosqich',ru:'Уровень',ar:'المرحلة'},
 restart:{en:'Restart',uz:'Qaytadan',ru:'Заново',ar:'من البداية'},fs:{en:'⛶ Full screen',uz:'⛶ Toʻliq ekran',ru:'⛶ Во весь экран',ar:'⛶ ملء الشاشة'},
 pause:{en:'Pause',uz:'Pauza',ru:'Пауза',ar:'إيقاف مؤقت'},paused:{en:'Paused',uz:'Pauza',ru:'Пауза',ar:'متوقف مؤقتًا'},cont:{en:'Continue',uz:'Davom etish',ru:'Продолжить',ar:'متابعة'},
 nexth:{en:'next heart in',uz:'keyingi yurak',ru:'новое сердце через',ar:'القلب التالي بعد'},
 noh:{en:'No hearts left — rest a moment, one comes back soon',uz:'Yurak qolmadi — biroz dam oling, tez orada qaytadi',ru:'Сердца закончились — отдохни, скоро одно вернётся',ar:'لا قلوب متبقية، استرح قليلًا وسيعود قلب قريبًا'},
 instant:{en:'Parent setting: hearts refill instantly',uz:'Ota-ona sozlamasi: yuraklar darhol toʻladi',ru:'Настройка родителя: сердца сразу восстанавливаются',ar:'إعداد الوالدين: تمتلئ القلوب فورًا'},
 lamp:{en:'Wisdom lamp',uz:'Hikmat chirogʻi',ru:'Фонарь мудрости',ar:'فانوس الحكمة'},lampsub:{en:'Answer correctly to earn a heart ♥',uz:'Toʻgʻri javob bering va yurak oling ♥',ru:'Ответь верно и получи сердце ♥',ar:'أجب إجابة صحيحة لتربح قلبًا ♥'},
 read:{en:'Read it to me',uz:'Menga oʻqib bering',ru:'Прочитай мне',ar:'اقرأه لي'},check:{en:'Check answer',uz:'Javobni tekshirish',ru:'Проверить',ar:'تحقّق'},
 pick:{en:'Tap an answer to hear it, then press Check.',uz:'Javobni eshitish uchun bosing, soʻng «Tekshirish»ni bosing.',ru:'Нажми на ответ, чтобы услышать его, потом нажми «Проверить».',ar:'اضغط على إجابة لتسمعها، ثم اضغط تحقّق.'},
 plus:{en:'Correct! +1 heart ♥',uz:'Toʻgʻri! +1 yurak ♥',ru:'Верно! +1 сердце ♥',ar:'صحيح! +1 قلب ♥'},full:{en:'Correct! Your hearts are full.',uz:'Toʻgʻri! Yuraklaringiz toʻla.',ru:'Верно! Все сердца на месте.',ar:'صحيح! قلوبك ممتلئة.'},
 notthis:{en:'Not this time.',uz:'Bu safar emas.',ru:'В этот раз нет.',ar:'ليس هذه المرة.'},keep:{en:'Keep going',uz:'Davom etamiz',ru:'Дальше',ar:'تابع'},
 outh:{en:'Out of hearts',uz:'Yuraklar tugadi',ru:'Сердца закончились',ar:'نفدت القلوب'},
 rest:{en:'Take a short rest — a heart comes back soon. Then carry on from your last lantern.',uz:'Biroz dam oling — yurak tez orada qaytadi. Soʻng oxirgi fonusdan davom eting.',ru:'Немного отдохни — сердце скоро вернётся. Потом продолжай от последнего фонаря.',ar:'استرح قليلًا، سيعود قلب قريبًا. ثم تابع من آخر فانوس.'},
 cp:{en:'Checkpoint!',uz:'Nazorat nuqtasi!',ru:'Контрольная точка!',ar:'نقطة حفظ!'},
 light:{en:'The lantern light shows the hidden path!',uz:'Fonus nuri yashirin yoʻlni koʻrsatdi!',ru:'Свет фонаря показал скрытый путь!',ar:'نور الفانوس أظهر الطريق الخفي!'},
 keys:{en:'Keyboard: arrows or A/D to move, Space or ↑ to jump. Hold jump to go higher. P pauses. Esc leaves full screen.',uz:'Klaviatura: yurish uchun strelkalar yoki A/D, sakrash uchun Probel yoki ↑. P — pauza. Esc — toʻliq ekrandan chiqish.',ru:'Клавиатура: стрелки или A/D — идти, пробел или ↑ — прыжок. P — пауза. Esc — выйти из полного экрана.',ar:'لوحة المفاتيح: الأسهم أو A/D للحركة، والمسافة أو ↑ للقفز. P للإيقاف. Esc للخروج من ملء الشاشة.'},
 rot:{en:'Turn your phone sideways for a bigger view',uz:'Kattaroq koʻrish uchun telefonni yonboshlating',ru:'Поверни телефон боком, чтобы было больше',ar:'أدر هاتفك أفقيًا لرؤية أكبر'},
 done:{en:'complete!',uz:'tugadi!',ru:'пройден!',ar:'اكتملت!'},journey:{en:'Journey complete!',uz:'Sayohat yakunlandi!',ru:'Путешествие завершено!',ar:'اكتملت الرحلة!'},
 next:{en:'Next level',uz:'Keyingi bosqich',ru:'Следующий уровень',ar:'المرحلة التالية'},again:{en:'Play again',uz:'Yana oʻynash',ru:'Ещё раз',ar:'العب مرة أخرى'},
 fact:{en:'fact',uz:'qiziq fakt',ru:'факт',ar:'معلومة'},dates:{en:'dates',uz:'xurmo',ru:'фиников',ar:'تمرات'},retries:{en:'retries',uz:'qayta urinish',ru:'повторов',ar:'محاولات'},noretry:{en:'no retries!',uz:'xatosiz!',ru:'без повторов!',ar:'بلا إعادة!'},star1:{en:'+1 star',uz:'+1 yulduz',ru:'+1 звезда',ar:'+1 نجمة'},
 found:{en:'You found every letter!',uz:'Hamma harflarni topdingiz!',ru:'Ты нашёл все буквы!',ar:'وجدت كل الحروف!'},order:{en:'Tap them in the right order to spell the word.',uz:'Soʻzni yozish uchun ularni toʻgʻri tartibda bosing.',ru:'Нажимай их по порядку, чтобы сложить слово.',ar:'اضغطها بالترتيب الصحيح لتكتب الكلمة.'},
 listen:{en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'}};
const ut=k=>L4(UT[k]);
const UW=[
 {n:'Oasis Gardens',nm:{en:'Oasis Gardens',uz:'Voha bogʻlari',ru:'Сады оазиса',ar:'حدائق الواحة'},from:1,to:16,sky:['#9FD3E6','#F4E9D2'],sun:'#FFE6A3',far:'#B9C9B4',mid:'#7FA27A',top:'#7DAF5E',fill:'#C9A56E',fill2:'#B48E58',plat:'#D9B87A',acc:'#2E7D6B',night:false,style:'oasis'},
 {n:'Old City Rooftops',nm:{en:'Old City Rooftops',uz:'Eski shahar tomlari',ru:'Крыши старого города',ar:'أسطح المدينة القديمة'},from:17,to:33,sky:['#F2B279','#F8E3C6'],sun:'#FFD08A',far:'#D7A982',mid:'#B98563',top:'#E9D8B6',fill:'#D3B48A',fill2:'#BE9B6E',plat:'#E8CFA2',acc:'#B5543A',night:false,style:'city'},
 {n:'Golden Dunes',nm:{en:'Golden Dunes',uz:'Oltin barxanlar',ru:'Золотые дюны',ar:'الكثبان الذهبية'},from:34,to:50,sky:['#F6C77E','#FBEFD8'],sun:'#FFF1B8',far:'#E9C48A',mid:'#D9A866',top:'#F0CF8C',fill:'#DDB06C',fill2:'#C99A55',plat:'#B98B57',acc:'#8A5A12',night:false,style:'dunes'},
 {n:'Night Bazaar',nm:{en:'Night Bazaar',uz:'Tungi bozor',ru:'Ночной базар',ar:'السوق الليلي'},from:51,to:66,sky:['#1C2340','#43406B'],sun:'#F4EBD0',far:'#2C3156',mid:'#3B3E68',top:'#8C6B9E',fill:'#4D4472',fill2:'#43395F',plat:'#A47FB2',acc:'#E8B04A',night:true,style:'bazaar'},
 {n:'Mountain Fort',nm:{en:'Mountain Fort',uz:'Togʻ qalʼasi',ru:'Горная крепость',ar:'حصن الجبل'},from:67,to:83,sky:['#7FA3C2','#DCE6EC'],sun:'#FFFFFF',far:'#8FA2B3',mid:'#6E8296',top:'#A7B3A0',fill:'#8A8F86',fill2:'#777C73',plat:'#B7A27E',acc:'#B0413E',night:false,style:'fort'},
 {n:'Sky City',nm:{en:'Sky City',uz:'Osmon shahri',ru:'Небесный город',ar:'مدينة السماء'},from:84,to:99,sky:['#5B7BD6','#C9D8F7'],sun:'#FFF6D8',far:'#93A9E3',mid:'#6F87C9',top:'#E7EEF9',fill:'#B9C6E2',fill2:'#A7B6D8',plat:'#9FE3E0',acc:'#13A3A0',night:false,style:'sky'}];
const worldOf=l=>UW.find(w=>l>=w.from&&l<=w.to);
const UWORDS=[['tree','water','flower','bird','fish','duck','grapes','apple'],['house','book','tea','bread','cat','pencil'],['camel','sun','star','horse','water'],['tea','bread','grapes','apple','star','book'],['horse','dog','bird','sun','tree'],['car','book','pencil','star','house']];
const UFACTS=[['An oasis is a green place in the desert where water comes up from under the ground.','Date palms can live for more than 100 years and give dates every year.','Al-Ahsa in Saudi Arabia is one of the biggest oases in the world, with millions of palm trees.'],
 ['Fez in Morocco has one of the largest car-free old cities in the world.','Bukhara’s Kalon Minaret was built in 1127 and still stands about 46 metres tall.','In many old desert cities, families used flat roofs to dry fruit and to sleep on hot nights.'],
 ['The Rub‘ al Khali, the Empty Quarter, is the largest continuous sand desert in the world.','Camels can go for days without drinking water.','Some sand dunes “sing” — they hum when sand slides down them.'],
 ['The Grand Bazaar in Istanbul is one of the oldest and largest covered markets in the world.','Tashkent’s Chorsu Bazaar sits under a huge blue dome.','Spices like cinnamon and saffron travelled along the Silk Road through busy bazaars.'],
 ['The Citadel of Aleppo is one of the oldest and largest castles in the world.','The Ark of Bukhara was a fortress-city with its own palaces and mosque.','Forts were often built on hills so guards could see far away.'],
 ['The Burj Khalifa in Dubai has been the world’s tallest building since 2010.','The Museum of Islamic Art in Doha was designed by I. M. Pei, inspired by old Islamic buildings.','Modern towers use special glass that reflects the hot desert sun.']];
// The word grows with the level: 3 letters in level 1, then 4, 5, 6 … up to 9 by level 99 (Arabic: 2 → 6). World-theme words are used when they fit.
function levelWord(L,lang){const R=mulberry(L*131+7),wi=UW.indexOf(worldOf(L));
 const okV=v=>{const w=v[lang]||v.en;return w&&!/[\s\-]/.test(w)&&(!UANIMAL.test(String(v.p))||(typeof ART!=='undefined'&&ART[String(v.p).replace(/️/g,'')]))};
 const fit=lenGate(VOCAB.filter(okV),null,v=>v[lang]||v.en,{lang,lv:L,levels:99,hi:lang==='ar'?6:9,need:4});const th=fit.filter(v=>UWORDS[wi].includes(v.en));const P=th.length>=3?th:fit;
 const v=P[Math.floor(R()*P.length)];const w=v[lang]||v.en;
 const t=[];if(lang==='uz'){for(let i=0;i<w.length;){const d=UZ_DIGRAPHS.find(x=>w.startsWith(x,i));if(d){t.push(d);i+=d.length}else{t.push(w[i]);i++}}}else t.push(...Array.from(w));return{v,word:w,toks:t,lang,fact:UFACTS[wi][L%3]}}
const TS=30,ROWS=11;
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// ---------- level generator ----------
// tiles: 1 ground, 2 platform, 3 thorns, 4 crumble, 5 switch-gate bars (solid until its plate is pressed), 6 hidden platform (solid once its lantern-light is collected)
// Each world adds mechanics (tier = world index): W1 basics · W2 thorns, springs · W3 gliders, barrels · W4 crumble, lifts · W5 wind gusts, switch-gates · W6 updrafts, lantern-light paths
const UMECH=[['flat',0],['step',0],['gap',0],['islands',0],['spikes',1],['spring',1],['glider',2],['barrel',2],['crumble',3],['lift',3],['gust',4],['switch',4],['updraft',5],['light',5]];
function genLevelSeed(L,toks,K){
 const R=mulberry(L*7919+13+K*104729),ri=(a,b)=>a+Math.floor(R()*(b-a+1)),pk=a=>a[Math.floor(R()*a.length)];
 const W=worldOf(L),ch=UW.indexOf(W),d=(L-1)/98;
 const cols=[],ents={movers:[],barrels:[],springs:[],dates:[],stars:[],crumbles:[],letters:[],lamp:null,links:[],plates:[],gates:[],gusts:[],drafts:[],lights:[]},cps=[];
 let x=0,h=8;const col=(len,top,type=1)=>{for(let i=0;i<len;i++){const c=Array(ROWS).fill(0);if(top!=null)for(let y=top;y<ROWS;y++)c[y]=type;cols[x+i]=c}x+=len};
 const pit=len=>{for(let i=0;i<len;i++)cols[x+i]=Array(ROWS).fill(0);x+=len};
 const dateRow=(x0,len,row)=>{for(let i=0;i<len;i++)ents.dates.push({x:(x0+i)*TS+TS/2,y:row*TS+TS/2})};
 const dateArc=(x0,x1,row)=>{const n=Math.max(2,x1-x0);for(let i=0;i<=n;i++){const t=i/n;ents.dates.push({x:(x0+(x1-x0)*t)*TS+TS/2,y:(row-1.6*Math.sin(Math.PI*t))*TS})}};
 col(7,h);dateRow(3,3,h-1);
 const pool=UMECH.filter(s=>s[1]<=ch),newest=pool.filter(s=>s[1]===ch).map(s=>s[0]);
 // skill, not length: segment count is capped
 const nSeg=Math.min(24,7+Math.floor(L*.27));let last='';const starSegs=new Set();while(starSegs.size<3)starSegs.add(ri(1,nSeg-1));
 // every newest mechanic of this world appears at least once per level
 const force={};if(ch>0)newest.forEach((k,i)=>force[1+Math.floor(i*(nSeg-2)/newest.length)]=k);
 const cpEvery=nSeg<12?Math.ceil(nSeg/2):8;
 for(let s=0;s<nSeg;s++){
  let kind=pk(pool)[0];if(kind===last&&R()<.6)kind=pk(pool)[0];
  if(ch>0&&R()<.25)kind=pk(newest);// newest mechanics show up more (random among them)
  if(force[s])kind=force[s];last=kind;
  const star=starSegs.has(s);const x0=x;
  if(kind==='flat'){const n=ri(3,6);col(n,h);dateRow(x0+1,n-2,h-1)}
  else if(kind==='step'){const nh=Math.max(4,Math.min(9,h+pk([-2,-1,1,2])));const n=ri(3,5);h=nh;col(n,h);dateRow(x0,2,h-1)}
  else if(kind==='gap'){const w=Math.min(3,1+Math.floor(R()*(1+d*2.6)));pit(w);const n=ri(2,4);col(n,h);dateArc(x0-.5,x0+w+.5,h-1)}
  else if(kind==='islands'){const k=ri(1,1+Math.floor(d*3));let ph=h;pit(1);for(let i=0;i<k;i++){ph=Math.max(4,Math.min(9,ph+pk([-1,0,0,1])));const pw=Math.max(1,ri(2,3)-(d>.6&&R()<.4?1:0));for(let j=0;j<pw;j++){const c=Array(ROWS).fill(0);c[ph]=2;cols[x+j]=c}dateRow(x,pw,ph-1);x+=pw;pit(ri(1,Math.min(3,1+Math.floor(d*3))))}h=Math.max(4,Math.min(9,ph+pk([0,1])));col(ri(2,3),h)}
  else if(kind==='spikes'){const n=ri(6,8);col(n,h);const k=Math.min(3,1+Math.floor(R()*(1+d*2.2)));const at=x0+2;for(let i=0;i<k;i++)cols[at+i][h-1]=3;dateArc(at-1,at+k,h-1)}
  else if(kind==='spring'){h=Math.max(h,5);col(3,h);ents.springs.push({x:(x0+1)*TS,y:h*TS});const up=Math.min(h-3,ri(3,4));h=h-up;col(ri(3,4),h);dateRow(x0+1,1,h-2)}
  else if(kind==='glider'){const w=ri(5,Math.round(6+d*4));const y=h;ents.links.push([[x0-1,h],[x0+w,h]]);pit(w);ents.movers.push({kind:'glider',x:(x0)*TS+2,y:y*TS,w:TS*2.6,h:12,ax:x0*TS+2,bx:(x0+w)*TS-TS*2.6-2,ay:y*TS,by:y*TS,sp:50,t:R()*6});col(ri(2,3),h);dateRow(x0+1,w-2,h-2)}
  else if(kind==='barrel'){const n=ri(9,12);col(n,h);ents.barrels.push({x:(x0+n-2)*TS,y:h*TS-11,r:11,vx:-62,min:(x0+1)*TS,max:(x0+n-1)*TS,rot:0});dateRow(x0+2,n-4,h-3)}
  else if(kind==='crumble'){const w=ri(4,Math.round(5+d*3));for(let i=0;i<w;i++){const c=Array(ROWS).fill(0);c[h]=4;cols[x+i]=c;ents.crumbles.push({tx:x+i,ty:h,t:-1,gone:0})}x+=w;col(ri(2,3),h);dateRow(x0,w,h-1)}
  else if(kind==='lift'){h=Math.max(h,6);col(2,h);const up=Math.min(h-3,ri(3,5));const lx=x;ents.links.push([[lx-1,h],[lx+2,h-up]]);pit(2);ents.movers.push({kind:'lift',x:lx*TS+4,y:h*TS,w:TS*2-8,h:12,ax:lx*TS+4,bx:lx*TS+4,ay:(h-up)*TS,by:h*TS,sp:44,t:R()*6});h=h-up;col(ri(3,4),h);dateRow(lx+2,2,h-1)}
  // W5 — wind gusts: a headwind on a visible 3.2 s cycle (flag warns first). Only pushes while in the air, so standing is always safe.
  else if(kind==='gust'){col(3,h);const w=ri(2,3);const gx=x;pit(w);col(ri(3,4),h);ents.gusts.push({x0:(gx-2)*TS,x1:(gx+w+1)*TS,y0:(h-5)*TS,y1:h*TS,ph:R()*3.2});dateArc(gx-.5,gx+w+.5,h-1)}
  // W5 — switch-gate: step on the plate to raise the gate bars ahead (sometimes the plate sits on a ledge)
  else if(kind==='switch'){col(2,h);let ph=h;if(R()<.5&&h>5){ph=h-2;col(2,ph)}else col(2,h);ents.plates.push({x:(x-1)*TS,y:ph*TS,on:false,gi:ents.gates.length});col(2,h);const gx=x;col(1,h);for(let y=0;y<h;y++)cols[gx][y]=5;ents.gates.push({tx:gx,h,open:false,lift:0});col(3,h);dateRow(gx+1,2,h-1)}
  // W6 — updraft: warm air over a pit lifts Ibrahim up to a high ledge
  else if(kind==='updraft'){h=Math.max(h,6);col(2,h);const w=2,up=Math.max(2,Math.min(h-4,ri(4,5)));const dx=x;ents.links.push([[dx-1,h],[dx+w,h-up]]);pit(w);ents.drafts.push({x0:dx*TS,x1:(dx+w)*TS,top:(h-up)*TS-TS*1.3});h=h-up;col(ri(3,4),h);dateRow(dx,w,h-2)}
  // W6 — lantern-light: collect the light to reveal the hidden platforms across a wide gap
  else if(kind==='light'){col(4,h);const w=ri(5,6);const a=x;pit(w);for(let j=0;j<w;j++)if(j%3!==0)cols[a+j][h]=6;ents.lights.push({x:(x0+2)*TS+TS/2,y:(h-.8)*TS,a,b:a+w-1,got:false});dateRow(a+1,2,h-1);col(ri(2,3),h)}
  if(star){const sx=x0+Math.max(1,Math.floor((x-x0)/2));let top=ROWS;for(let y=0;y<ROWS;y++)if(cols[sx]&&cols[sx][y]&&cols[sx][y]!==5){top=y;break}ents.stars.push({x:sx*TS+TS/2,y:Math.max(1.2,Math.min(top,h)-2.6)*TS,got:false})}
  if((s+1)%cpEvery===0&&s<nSeg-2){col(3,h);cps.push({x:(x-2)*TS,y:h*TS,on:false})}
  if(s===Math.max(1,Math.floor(nSeg/3))&&!ents.lamp){
   h=Math.max(h,5);col(2,h);const steps=Math.max(1,Math.min(3,Math.floor((h-3)/2)));let ph=h;const px=x;col(6,h);for(let k=1;k<=steps;k++){ph=h-2*k;const c0=px+(k-1)*2;for(let j=0;j<2;j++)cols[c0+j][ph]=2}
   ents.lamp={x:(px+(steps-1)*2+1)*TS,y:(ph-1.7)*TS,got:false}}
 }
 col(4,h);const gate={x:(x-2)*TS,y:h*TS};col(6,h);
 if(toks.length){const ds=ents.dates;const n=toks.length;for(let i=0;i<n;i++){const k=Math.floor((i+.5)*ds.length/n);const d=ds[k];if(d){ents.letters.push({x:d.x,y:d.y,ch:toks[i],i,got:false});d.skip=true}}ents.dates=ds.filter(d=>!d.skip)}
 return{L,W,cols,len:x,ents,cps,gate,start:{x:2*TS,y:6*TS}};
}
// Every level is checked against Ibrahim's real jump physics; a level that can't be finished is rebuilt.
// Gates count as open and hidden platforms as lit (their plate/light always sits on the path before them).
function levelOK(lv){const C=lv.cols,N=lv.len;const solid=(x,y)=>{const c=C[x];return c&&(c[y]===1||c[y]===2||c[y]===4||c[y]===6)};const spike=(x,y)=>C[x]&&C[x][y]===3;
 const nodes=new Map();for(let x=0;x<N;x++)for(let y=1;y<ROWS;y++)if(solid(x,y)&&!solid(x,y-1)&&!spike(x,y-1))nodes.set(x+','+y,[x,y]);
 const springs=new Set(lv.ents.springs.map(s=>Math.round(s.x/TS)));
 const reach=(dy,boost)=>{const v=600*(boost?1.42:1),g=1650,peak=v*v/2/g;const rise=dy*TS;if(rise>peak-6)return -1;const t=v/g+Math.sqrt(2*(peak-rise)/g);return Math.floor((150*t+8)/TS)};
 const key=(x,y)=>x+','+y;const adj=(a)=>{const[x,y]=a,out=[];for(const[k,b]of nodes){const dx=Math.abs(b[0]-x),dy=y-b[1];if(dx===0)continue;if(dx===1&&dy<=0){out.push(k);continue}const g=reach(dy,springs.has(x));if(g>=0&&dx-1<=g){const lo=Math.min(x,b[0]),hi=Math.max(x,b[0]),top=Math.min(y,b[1]);let clear=true;for(let cx=lo+1;cx<hi&&clear;cx++)for(let cy=Math.max(0,top-3);cy<top;cy++)if(solid(cx,cy)){clear=false;break}if(clear)out.push(k)}}
  for(const[p,q]of lv.ents.links){if(p[0]===x&&p[1]===y)out.push(key(q[0],q[1]));if(q[0]===x&&q[1]===y)out.push(key(p[0],p[1]))}return out};
 let sy=1;while(sy<ROWS&&!solid(2,sy))sy++;const start=key(2,sy);if(!nodes.has(start))return false;
 const gx=Math.round(lv.gate.x/TS),gy=Math.round(lv.gate.y/TS);const goal=key(gx,gy);
 const seen=new Set([start]),q=[start];while(q.length){const k=q.shift();if(k===goal)return true;const a=nodes.get(k);if(!a)continue;for(const n of adj(a))if(!seen.has(n)&&nodes.has(n)){seen.add(n);q.push(n)}}return false}
function genLevel(L,toks=[]){let lv;for(let K=0;K<40;K++){lv=genLevelSeed(L,toks,K);if(levelOK(lv)){lv.K=K;return lv}}lv.K=-1;return lv}
// ---------- pre-rendered tile art ----------
const TILE_CACHE={};
function tileArt(W){if(TILE_CACHE[W.n])return TILE_CACHE[W.n];const mk=(fn)=>{const c=document.createElement('canvas');c.width=c.height=TS*2;const g=c.getContext('2d');g.scale(2,2);fn(g);return c};
 const star8=(g,cx,cy,r,col)=>{g.save();g.translate(cx,cy);g.fillStyle=col;for(let k=0;k<2;k++){g.save();g.rotate(k*Math.PI/4);g.fillRect(-r*.7,-r*.7,r*1.4,r*1.4);g.restore()}g.restore()};
 const fill=mk(g=>{g.fillStyle=W.fill;g.fillRect(0,0,TS,TS);star8(g,TS/2,TS/2,7,W.fill2);g.fillStyle=W.fill;g.beginPath();g.arc(TS/2,TS/2,3,0,7);g.fill();g.fillStyle='rgba(0,0,0,.06)';g.fillRect(0,TS-2,TS,2);g.fillRect(TS-2,0,2,TS)});
 const top=mk(g=>{g.drawImage(fill,0,0,TS,TS);const gr=g.createLinearGradient(0,0,0,9);gr.addColorStop(0,W.top);gr.addColorStop(1,W.top);g.fillStyle=gr;g.fillRect(0,0,TS,8);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(0,0,TS,2);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(0,8,TS,2);
  if(W.style==='oasis'){g.fillStyle='#6A9B4E';for(let i=0;i<5;i++){g.beginPath();g.moveTo(i*7+1,1);g.lineTo(i*7+3,-3);g.lineTo(i*7+5,1);g.fill()}}});
 const plat=mk(g=>{const gr=g.createLinearGradient(0,0,0,TS*.55);gr.addColorStop(0,W.plat);gr.addColorStop(1,W.fill2);g.fillStyle=gr;g.beginPath();g.roundRect?g.roundRect(0,2,TS,TS*.5,4):g.rect(0,2,TS,TS*.5);g.fill();g.fillStyle=W.acc;g.fillRect(0,TS*.5-2,TS,3);star8(g,TS/2,TS*.27,4,'rgba(255,255,255,.35)')});
 const crum=mk(g=>{g.drawImage(plat,0,0,TS,TS);g.strokeStyle='rgba(60,30,10,.55)';g.lineWidth=1.3;g.beginPath();g.moveTo(6,4);g.lineTo(11,10);g.lineTo(8,15);g.moveTo(20,3);g.lineTo(17,9);g.lineTo(23,14);g.stroke()});
 return TILE_CACHE[W.n]={fill,top,plat,crum}}
// ---------- the game ----------
AG('umar',{noLevel:true,title:'Ibrahim’s Journey',desc:'A journey with a boy named Ibrahim: run and jump through 99 levels of gardens, rooftops, dunes, bazaars, forts and a sky city.',run(ctx){
 const p=ctx.p;p.umar=p.umar||{best:{},unlocked:1};const U=p.umar;if(U.hearts==null){U.hearts=5;U.next=null;U.k=0}
 // Hearts: gentle refill for under-8s (about 2 min from empty to full), at most 6 min for older kids; a parent can make them refill instantly.
 const young=()=>(p.age!=null&&p.age<8)||bandOf(p.grade)===0;
 const HD=()=>young()?[20,20,30,30,30]:[30,45,60,90,120];
 const tickHearts=()=>{const now=Date.now();let ch=false;if(U.instant&&U.hearts<5){U.hearts=5;U.next=null;U.k=0;save();return 5}
  if(U.next&&U.next-now>HD()[4]*1000){U.next=now+HD()[Math.min(U.k,4)]*1000;ch=true}// shorten old long waits
  while(U.hearts<5&&U.next&&now>=U.next){U.hearts++;U.k++;ch=true;U.next=U.hearts<5?U.next+HD()[Math.min(U.k,4)]*1000:null}if(U.hearts>=5){U.next=null;U.k=0}if(U.hearts<5&&!U.next){U.next=now+HD()[Math.min(U.k,4)]*1000;ch=true}if(ch)save();return U.hearts};
 const loseHeart=()=>{tickHearts();U.hearts=Math.max(0,U.hearts-1);if(!U.next)U.next=Date.now()+HD()[Math.min(U.k,4)]*1000;save();tickHearts()};
 const gainHeart=()=>{U.hearts=Math.min(5,U.hearts+1);if(U.hearts>=5){U.next=null;U.k=0}save()};
 const mmss=ms=>{const t=Math.max(0,Math.ceil(ms/1000));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
 const cdText=()=>U.hearts<5&&U.next?ut('nexth')+' '+mmss(U.next-Date.now()):'';
 const heartsHTML=()=>{tickHearts();return `<span class="uhearts" aria-label="${U.hearts} / 5 ♥">${'<b class="hf">♥</b>'.repeat(U.hearts)}${'<b class="he">♥</b>'.repeat(5-U.hearts)}</span> <span class="small muted" data-hcd>${cdText()}</span>`};
 const hIv=setInterval(()=>{if(!ctx.el.isConnected)return clearInterval(hIv);const before=U.hearts;tickHearts();$$('[data-hcd]',ctx.el).forEach(e=>e.textContent=cdText());if(U.hearts!==before){$$('.uhw',ctx.el).forEach(e=>e.innerHTML=heartsHTML());const hh=$('#uhh',ctx.el);if(hh)hh.textContent='♥ '+U.hearts;const oc=$('#ocont',ctx.el);if(oc&&U.hearts>0)oc.disabled=false}},1000);
 css('ucss',`.umap .wld{margin:18px 0 8px;display:flex;align-items:center;gap:10px}.umap .wld i{width:14px;height:14px;border-radius:4px;flex:none}
 .usub{font-weight:800;color:var(--muted,#6b6b6b);margin:0 0 6px}.upar{display:flex;gap:8px;align-items:center;font-size:14px;margin:6px 0}
 .ugrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(54px,1fr));gap:8px}.ulv{aspect-ratio:1;border-radius:14px;border:0;font-weight:900;font-size:17px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;box-shadow:0 3px 0 rgb(0 0 0/.18)}
 .ulv small{font-size:9px;letter-spacing:1px;color:#FFE08A}.ulv.lock{opacity:.35}.ulv.cur{outline:3px solid var(--brass);outline-offset:2px}
 .uwrap{position:relative;user-select:none;-webkit-user-select:none;touch-action:none}.uwrap canvas{display:block;width:100%;border-radius:18px;background:#9FD3E6}
 .uctl{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:10px;direction:ltr}.uctl .pad{display:flex;gap:10px}
 .ub{width:76px;height:68px;border-radius:20px;border:0;background:var(--pri);color:var(--onpri);font-size:28px;font-weight:900;box-shadow:0 4px 0 rgb(0 0 0/.25);touch-action:none}.ub:active,.ub.on{transform:translateY(3px);box-shadow:0 1px 0 rgb(0 0 0/.25)}
 .ub.jump{width:96px;background:var(--brass);color:#fff;font-size:17px;padding:0 4px;line-height:1.1;display:grid;place-items:center}
 .ubar{justify-content:center;margin-top:8px;flex-wrap:wrap}@media (hover:none){.ukeys{display:none}}
 .uhud{position:absolute;top:8px;left:8px;right:8px;display:flex;gap:6px;justify-content:space-between;align-items:center;pointer-events:none}.uhud>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;background:rgb(20 24 30/.55);color:#fff;font-weight:800;font-size:13px;padding:5px 10px;border-radius:14px;backdrop-filter:blur(4px)}
 .uhud .upz{pointer-events:auto;width:40px;height:40px;border-radius:50%;border:0;background:rgb(20 24 30/.55);color:#fff;font-size:16px;font-weight:900;flex:none}
 .uov{position:fixed;inset:0;display:grid;place-items:center;background:rgb(20 24 30/.55);z-index:400;padding:16px;overflow:auto}.uov .winbox{margin:auto;max-height:calc(100vh - 32px);overflow:auto}
 .ux,.urot{display:none}
 .uhearts{font-size:20px;letter-spacing:2px}.uhearts .hf{color:#D9534F}.uhearts .he{color:var(--line)}
 .uword{position:absolute;top:54px;left:8px;display:flex;gap:4px;pointer-events:none;z-index:2}.uword i{font-style:normal;min-width:24px;height:28px;padding:0 4px;border-radius:8px;display:grid;place-items:center;background:rgb(20 24 30/.35);color:rgb(255 255 255/.35);font-weight:900;font-size:15px}.uword i.got{background:#5BC0BE;color:#fff}
 .uwrap.ufs .uword{top:calc(max(12px,env(safe-area-inset-top)) + 50px)}
 .uwin{max-width:420px}.ucard{display:flex;gap:14px;align-items:center;text-align:left;background:var(--soft);border-radius:16px;padding:10px 14px;margin:8px 0}.ufact{font-size:14px;text-align:left;margin:6px 0 10px}
 .uq{max-width:440px}.uq .opt{text-align:center}.uq .opt.sel{border-color:var(--pri);box-shadow:inset 0 0 0 3px var(--pri)}.uq .ti{min-width:44px;height:50px;padding:0 10px;border-radius:12px;border:0;font-size:22px;font-weight:900;background:linear-gradient(#FFF8EA,#EBDDC4);color:#313B33;box-shadow:0 4px 0 #C2AA7E}.uslot{min-width:40px;height:46px;border-radius:10px;border:2px dashed var(--line);display:grid;place-items:center;font-size:22px;font-weight:900;padding:0 6px}.uslot.f{border:0;background:linear-gradient(#FFF8EA,#EBDDC4);color:#313B33}
 .uq #wsub{margin-top:10px}
 .uwrap.ufs{position:fixed;inset:0;z-index:300;background:#10151B;border-radius:0;display:flex;align-items:center;justify-content:center}.uwrap.ufs canvas{border-radius:0}
 .uwrap.ufs .uctl{position:absolute;left:0;right:0;bottom:max(12px,env(safe-area-inset-bottom));padding:0 max(14px,env(safe-area-inset-left)) 0 max(14px,env(safe-area-inset-right));margin:0;pointer-events:none}
 .uwrap.ufs .uctl>*{pointer-events:auto}.uwrap.ufs .ub{background:rgb(20 24 30/.42);color:#fff;backdrop-filter:blur(4px);box-shadow:none;border:2px solid rgb(255 255 255/.35)}.uwrap.ufs .ub.jump{background:rgb(217 164 65/.6)}
 .uwrap.ufs .ubar{display:none}.uwrap.ufs .ux{display:grid;place-items:center;position:absolute;top:max(10px,env(safe-area-inset-top));right:max(10px,env(safe-area-inset-right));width:46px;height:46px;border-radius:50%;border:0;background:rgb(20 24 30/.55);color:#fff;font-size:20px;z-index:5}
 .uwrap.ufs .uhud{top:max(12px,env(safe-area-inset-top));right:66px}
 @media (orientation:portrait){.uwrap.ufs .urot{display:block;position:absolute;top:100px;left:50%;transform:translateX(-50%);background:rgb(20 24 30/.6);color:#fff;font-size:13px;font-weight:700;padding:6px 12px;border-radius:12px;white-space:nowrap}}
 body.ufsb{overflow:hidden}body.ufsb .top{display:none}`);
 let view='map',lvl=Math.min(U.unlocked,99),played=false;
 function map(){view='map';stopLoop();document.body.classList.remove('gaming','ufsb');SES.ufs=false;try{document.fullscreenElement&&document.exitFullscreen()}catch(e){}
  // review fix: no repeated subtitle; one big "Play level N" button; worlds not reached yet are one locked line each (not 80 lock tiles)
  ctx.el.innerHTML=`<div class="umap"><div class="row" style="justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><button class="btn pri" id="ugo" style="min-height:56px;font-size:18px;padding:0 22px">▶ ${esc(ut('playL'))} ${lvl}</button><span class="uhw">${heartsHTML()}</span></div>
  <p class="hint" style="margin:10px 0 4px">${esc(ut('hint2'))}</p><details class="small" style="margin:0 0 10px"><summary style="cursor:pointer;font-weight:700;min-height:32px">${esc(ut('heartsH'))}</summary><p class="hint" style="margin:4px 0 0">${esc(ut('hint1'))}</p></details>
  ${SES.parent?`<label class="upar"><input type="checkbox" id="uinst" ${U.instant?'checked':''}> ${esc(ut('instant'))}</label>`:''}
  <p class="prompt" style="margin:6px 0 0">${esc(ut('choose'))}</p>
  ${UW.map((w,wi)=>w.from>U.unlocked?`<div class="wld" style="opacity:.6"><i style="background:${w.acc}"></i><b>🔒 ${esc(ut('world'))} ${wi+1}: ${esc(L4(w.nm))}</b><span class="small muted">${esc(ut('levels'))} ${w.from}–${w.to}</span></div>`:`<div class="wld"><i style="background:${w.acc}"></i><b>${esc(ut('world'))} ${wi+1}: ${esc(L4(w.nm))}</b><span class="small muted">${esc(ut('levels'))} ${w.from}–${w.to}</span></div><div class="ugrid">${Array.from({length:w.to-w.from+1},(_,i)=>{const n=w.from+i,lock=n>U.unlocked,b=U.best[n];return `<button class="ulv ${lock?'lock':''} ${n===lvl?'cur':''}" data-l="${n}" style="background:linear-gradient(160deg,${w.acc},${w.mid})" ${lock?'disabled aria-label="locked"':''}>${lock?'🔒':n}${b!=null?`<small>${'★'.repeat(b)}${'☆'.repeat(3-b)}</small>`:''}</button>`}).join('')}</div>`).join('')}</div>`;
  if($('#uinst',ctx.el))$('#uinst',ctx.el).onchange=e=>{U.instant=e.target.checked;tickHearts();save();$$('.uhw',ctx.el).forEach(x=>x.innerHTML=heartsHTML())};
  $$('.ulv',ctx.el).forEach(b=>b.onclick=()=>{lvl=+b.dataset.l;if(tickHearts()<1){toast(ut('noh'));return}sfx('tap');play()});
  $('#ugo',ctx.el).onclick=()=>{if(tickHearts()<1){toast(ut('noh'));return}sfx('tap');play()};
  const cur=$('.ulv.cur',ctx.el);if(cur&&U.unlocked>8)setTimeout(()=>cur.scrollIntoView({block:'center'}),50)}
 // ----- runtime -----
 let G,raf=0,cv,g,LW=440,LH=ROWS*TS,keys={l:0,r:0,j:0},fitFn=null;
 const onResize=()=>{if(cv&&cv.isConnected&&fitFn)fitFn();else if(!ctx.el.isConnected)stopLoop()};
 const onBlur=()=>{if(!cv||!cv.isConnected||!ctx.el.isConnected){stopLoop();return}pauseGame()};
 const onVis=()=>{if(document.hidden)onBlur()};
 function stopLoop(){cancelAnimationFrame(raf);raf=0;removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('resize',onResize);removeEventListener('blur',onBlur);document.removeEventListener('visibilitychange',onVis)}
 const kd=e=>{if(!cv||!cv.isConnected)return stopLoop();const k=e.key;if(k==='Escape'&&$('#uw')&&$('#uw').classList.contains('ufs')){$('#ux').click();return}if(k==='p'||k==='P'){if(G&&G.pov)resumeGame();else pauseGame();e.preventDefault();return}if(['ArrowLeft','a','A'].includes(k))keys.l=1;else if(['ArrowRight','d','D'].includes(k))keys.r=1;else if([' ','ArrowUp','w','W'].includes(k)){if(!keys.j)G&&(G.P.buf=.12);keys.j=1}else return;e.preventDefault()};
 const ku=e=>{const k=e.key;if(['ArrowLeft','a','A'].includes(k))keys.l=0;else if(['ArrowRight','d','D'].includes(k))keys.r=0;else if([' ','ArrowUp','w','W'].includes(k))keys.j=0};
 function play(){stopLoop();view='play';document.body.classList.add('gaming');if(!played){played=true;try{ctx.play('platform')}catch(e){}}
  const LWd=levelWord(lvl,p.lang||'en');const lv=genLevel(lvl,LWd.toks);const W=lv.W;const rtl=LWd.lang==='ar';
  ctx.el.innerHTML=`<div class="uwrap" id="uw"><canvas></canvas><div class="uhud"><button class="upz" id="upz" aria-label="${esc(ut('pause'))}">❚❚</button><span id="ulv">${esc(ut('level'))} ${lvl}</span><span><span id="uhh">♥ ${U.hearts}</span> · <span id="ust">★ 0/3 · 0</span></span></div><div class="uword ${rtl?'ar':''}" id="uwd" ${rtl?'dir="rtl" lang="ar"':''}>${LWd.toks.map((t,i)=>`<i data-wi="${i}">${esc(t)}</i>`).join('')}</div>
  <button class="ux" id="ux" aria-label="Exit full screen">✕</button><div class="urot">${esc(ut('rot'))}</div>
  <div class="uctl"><div class="pad"><button class="ub" id="bl" aria-label="Left">◀</button><button class="ub" id="br" aria-label="Right">▶</button></div>
  <button class="ub jump" id="bj" aria-label="Jump">${esc(ut('jumpB'))}</button></div>
  <div class="row ubar" style="gap:6px"><button class="btn sm" id="um">${esc(ut('levels'))}</button><button class="btn sm" id="ur">${esc(ut('restart'))}</button><button class="btn sm" id="uf">${esc(ut('fs'))}</button></div></div><p class="hint ukeys" style="text-align:center">${esc(ut('keys'))}</p>`;
  cv=$('canvas',ctx.el);g=cv.getContext('2d');
  const fit=()=>{const fs=$('#uw')&&$('#uw').classList.contains('ufs');const w=fs?innerWidth:(cv.clientWidth||400);const h=fs?Math.min(innerHeight,Math.round(innerWidth/1.15)):Math.round(Math.min(innerHeight*.62,Math.max(w*.62,250)));cv.style.width=fs?w+'px':'';cv.style.height=h+'px';const dpr=Math.min(2.5,devicePixelRatio||1);cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);LW=LH*w/h;g.setTransform(cv.width/LW,0,0,cv.height/LH,0,0);g.imageSmoothingEnabled=true};
  fitFn=fit;fit();const ro=new ResizeObserver(fit);ro.observe(cv);
  const hold=(id,k)=>{const b=$('#'+id,ctx.el);const on=e=>{e.preventDefault();b.setPointerCapture&&b.setPointerCapture(e.pointerId);if(k==='j'){G.P.buf=.12}keys[k]=1;b.classList.add('on')},off=e=>{keys[k]=0;b.classList.remove('on')};b.onpointerdown=on;b.onpointerup=off;b.onpointercancel=off;b.onlostpointercapture=off};
  hold('bl','l');hold('br','r');hold('bj','j');
  $('#um').onclick=()=>{ro.disconnect();map()};$('#ur').onclick=()=>{reset(true)};$('#upz').onclick=()=>{G&&G.pov?resumeGame():pauseGame()};
  const setFS=async on=>{const el=$('#uw');if(!el)return;el.classList.toggle('ufs',on);document.body.classList.toggle('ufsb',on);
   try{if(on&&!document.fullscreenElement&&el.requestFullscreen)await el.requestFullscreen({navigationUI:'hide'});if(!on&&document.fullscreenElement)await document.exitFullscreen()}catch(e){}
   try{if(on&&screen.orientation&&screen.orientation.lock)await screen.orientation.lock('landscape')}catch(e){}
   setTimeout(fit,60);setTimeout(fit,400)};
  $('#uf').onclick=()=>setFS(true);$('#ux').onclick=()=>setFS(false);
  document.onfullscreenchange=()=>{if(!document.fullscreenElement&&$('#uw')&&$('#uw').classList.contains('ufs')&&!window.__keepFS)setFS(false)};
  addEventListener('resize',onResize);addEventListener('blur',onBlur);document.addEventListener('visibilitychange',onVis);
  if(SES.ufs)setFS(true);
  addEventListener('keydown',kd);addEventListener('keyup',ku);
  G={lv,W,art:tileArt(W),cam:0,parts:[],dates:0,stars:0,t:0,deaths:0,won:false,cheer:0,flash:0,crumbles:lv.ents.crumbles,P:null,paused:false,pov:null,inDraft:false,word:LWd,letters:0};const myCv=cv;
  reset(true);let last=performance.now(),acc=0;
  const frame=t=>{if(cv!==myCv||!myCv.isConnected){ro.disconnect();return}const dt=Math.min(.05,(t-last)/1000);last=t;if(!document.hidden&&!G.won&&!G.paused){acc+=dt;while(acc>=1/120){step(1/120);acc-=1/120}}if(G.cheer>0)G.cheer-=dt;draw(dt);raf=requestAnimationFrame(frame)};
  raf=requestAnimationFrame(frame);
 }
 // ----- pause (button, P key, and automatically when the window loses focus or is hidden) -----
 function pauseGame(){if(view!=='play'||!G||G.won||G.paused||!$('#uw'))return;G.paused=true;keys.l=keys.r=keys.j=0;const ov=document.createElement('div');ov.className='uov';G.pov=ov;
  ov.innerHTML=`<div class="winbox"><p class="wt">${esc(ut('paused'))}</p><div class="row" style="justify-content:center"><button class="btn pri" id="pcont">${esc(ut('cont'))}</button><button class="btn" id="pmap">${esc(ut('levels'))}</button></div></div>`;
  $('#uw').appendChild(ov);$('#pcont',ov).onclick=resumeGame;$('#pmap',ov).onclick=()=>map();setTimeout(()=>{const b=$('#pcont',ov);b&&b.focus()},30)}
 function resumeGame(){if(!G||!G.pov)return;G.pov.remove();G.pov=null;G.paused=false}
 function reset(full){const lv=G.lv;const cp=[...lv.cps].reverse().find(c=>c.on);const at=!full&&cp?{x:cp.x+TS*.5,y:cp.y-40}:{x:lv.start.x,y:lv.start.y};
  G.P={x:at.x,y:at.y,w:18,h:28,vx:0,vy:0,ground:false,coy:0,buf:0,face:1,run:0,on:null,cut:false,squash:0};G.inDraft=false;
  if(full){G.dates=0;G.stars=0;G.letters=0;const E=lv.ents;E.dates.forEach(d=>d.got=false);E.stars.forEach(s=>s.got=false);E.letters.forEach(l=>l.got=false);
   // the wisdom lamp works once per level per day — restarting does not bring it back
   if(E.lamp)E.lamp.got=lampUsed();E.plates.forEach(x=>x.on=false);E.gates.forEach(x=>{x.open=false;x.lift=0});E.lights.forEach(x=>x.got=false);
   $$('#uwd i',ctx.el).forEach(e=>e.classList.remove('got'));lv.cps.forEach(c=>c.on=false);G.deaths=0;G.t=0}
  G.crumbles.forEach(c=>{c.t=-1;c.gone=0});G.cam=Math.max(0,G.P.x-LW*.35);hud()}
 const lampUsed=()=>{const r=rec(p);return !!(r.ulamp&&r.ulamp.includes(lvl))};
 const hud=()=>{const s=$('#ust',ctx.el);if(s)s.textContent=`★ ${G.stars}/3 · ${G.dates}`};
 const GRAV=1650,JUMP=600,SPD=150,ACC=1300;
 const gateOpen=tx=>{const gt=G.lv.ents.gates.find(k=>k.tx===tx);return !gt||gt.open};
 function tileAt(tx,ty){if(tx<0)return 1;const c=G.lv.cols[tx];if(!c)return 0;if(ty<0)return c[0]===5&&!gateOpen(tx)?5:0;if(ty>=ROWS)return 0;const t=c[ty];
  if(t===4){const cr=G.crumbles.find(k=>k.tx===tx&&k.ty===ty);if(cr&&cr.gone>0)return 0}
  if(t===5)return gateOpen(tx)?0:5;
  if(t===6){const l=G.lv.ents.lights.find(k=>tx>=k.a&&tx<=k.b);return l&&l.got?2:0}
  return t}
 const solid=t=>t===1||t===2||t===4||t===5;
 const gustPh=gu=>(G.t+gu.ph)%3.2,gustOn=gu=>gustPh(gu)>1.9,gustWarn=gu=>gustPh(gu)>1.4;
 function step(dt){const P=G.P,lv=G.lv;G.t+=dt;
  // movers
  for(const m of lv.ents.movers){m.t+=dt;const ph=(Math.sin(m.t*m.sp/60)+1)/2;const nx=m.ax+(m.bx-m.ax)*ph,ny=m.ay+(m.by-m.ay)*ph;m.dx=nx-m.x;m.dy=ny-m.y;m.x=nx;m.y=ny;if(P.on===m){P.x+=m.dx;P.y+=m.dy}}
  for(const b of lv.ents.barrels){b.x+=b.vx*dt;b.rot+=b.vx*dt/b.r;if(b.x<b.min){b.x=b.min;b.vx*=-1}if(b.x>b.max){b.x=b.max;b.vx*=-1}}
  for(const c of G.crumbles){if(c.t>=0&&!c.gone){c.t+=dt;if(c.t>.55){c.gone=3.2;burst(G.parts,c.tx*TS+TS/2,c.ty*TS+8,G.W.plat,10,120);sfx('pop')}}else if(c.gone>0){c.gone-=dt;if(c.gone<=0){c.gone=0;c.t=-1}}}
  // input
  const dir=(keys.r?1:0)-(keys.l?1:0);const target=dir*SPD;P.vx+=Math.sign(target-P.vx)*Math.min(Math.abs(target-P.vx),ACC*dt*(P.ground?1:.75));if(dir)P.face=dir;
  P.buf=Math.max(0,P.buf-dt);P.coy=P.ground?.1:Math.max(0,P.coy-dt);
  if(P.buf>0&&P.coy>0){P.vy=-JUMP;P.buf=0;P.coy=0;P.ground=false;P.on=null;P.cut=false;sfx('tap');burst(G.parts,P.x+P.w/2,P.y+P.h,'rgba(255,255,255,.8)',6,70)}
  if(!keys.j&&P.vy<-260&&!P.cut){P.vy*=.5;P.cut=true}
  // updrafts lift; gusts push back only while in the air
  let inD=false;for(const d of lv.ents.drafts){const cx=P.x+P.w/2;if(cx>d.x0&&cx<d.x1&&P.y+P.h>d.top){P.vy=Math.max(-260,P.vy-4200*dt);P.cut=true;inD=true;if(Math.random()<dt*30)G.parts.push({x:d.x0+Math.random()*(d.x1-d.x0),y:P.y+P.h+10,vx:0,vy:-120,r:1.6,col:'rgba(255,255,255,.7)',life:.5})}}G.inDraft=inD;
  let wind=0;if(!P.ground)for(const gu of lv.ents.gusts)if(gustOn(gu)&&P.x+P.w>gu.x0&&P.x<gu.x1&&P.y+P.h>gu.y0)wind=-95;
  P.vy=Math.min(900,P.vy+GRAV*dt);
  // X
  const mv=P.vx+wind;P.x+=mv*dt;if(P.x<0){P.x=0;P.vx=0}
  {const y0=Math.floor((P.y+2)/TS),y1=Math.floor((P.y+P.h-2)/TS);if(mv>0){const tx=Math.floor((P.x+P.w)/TS);for(let ty=y0;ty<=y1;ty++)if(solid(tileAt(tx,ty))){P.x=tx*TS-P.w-.01;P.vx=0;break}}else if(mv<0){const tx=Math.floor(P.x/TS);for(let ty=y0;ty<=y1;ty++)if(solid(tileAt(tx,ty))){P.x=(tx+1)*TS+.01;P.vx=0;break}}}
  // Y
  const prevB=P.y+P.h;P.y+=P.vy*dt;const wasG=P.ground;P.ground=false;P.on=null;
  {const x0=Math.floor((P.x+2)/TS),x1=Math.floor((P.x+P.w-2)/TS);
   if(P.vy>=0){const ty=Math.floor((P.y+P.h)/TS);for(let tx=x0;tx<=x1;tx++){const t=tileAt(tx,ty);if(solid(t)&&prevB<=ty*TS+6){P.y=ty*TS-P.h;if(!wasG&&P.vy>300)P.squash=.12;P.vy=0;P.ground=true;if(t===4){const cr=G.crumbles.find(k=>k.tx===tx&&k.ty===ty);if(cr&&cr.t<0)cr.t=0}break}}}
   else{const ty=Math.floor(P.y/TS);for(let tx=x0;tx<=x1;tx++)if(solid(tileAt(tx,ty))){P.y=(ty+1)*TS;P.vy=0;break}}}
  for(const m of lv.ents.movers){if(P.vy>=0&&P.x+P.w>m.x+2&&P.x<m.x+m.w-2&&prevB<=m.y+8&&P.y+P.h>=m.y-1&&P.y+P.h<=m.y+m.h+10){P.y=m.y-P.h;P.vy=0;P.ground=true;P.on=m}}
  for(const s of lv.ents.springs){if(P.vy>=0&&P.x+P.w>s.x+4&&P.x<s.x+TS-4&&P.y+P.h>=s.y-12&&P.y+P.h<=s.y+2){P.vy=-JUMP*1.42;P.ground=false;P.cut=true;s.boing=.25;sfx('whoosh')}}
  for(const pl of lv.ents.plates){if(!pl.on&&P.ground&&P.x+P.w>pl.x+3&&P.x<pl.x+TS-3&&Math.abs(P.y+P.h-pl.y)<3){pl.on=true;const gt=lv.ents.gates[pl.gi];if(gt)gt.open=true;sfx('whoosh');burst(G.parts,pl.x+TS/2,pl.y-2,'#5BC0BE',10,90)}}
  if(P.squash>0)P.squash-=dt;P.run+=Math.abs(P.vx)*dt*.06;
  // hazards
  const hx0=Math.floor((P.x+4)/TS),hx1=Math.floor((P.x+P.w-4)/TS),hy0=Math.floor((P.y+6)/TS),hy1=Math.floor((P.y+P.h-1)/TS);
  for(let tx=hx0;tx<=hx1;tx++)for(let ty=hy0;ty<=hy1;ty++)if(tileAt(tx,ty)===3&&P.y+P.h>ty*TS+TS*.45)return oops();
  for(const b of lv.ents.barrels){const cx=Math.max(P.x,Math.min(b.x,P.x+P.w)),cy=Math.max(P.y,Math.min(b.y,P.y+P.h));if((cx-b.x)**2+(cy-b.y)**2<(b.r-2)**2)return oops()}
  if(P.y>LH+40)return oops();
  // pickups
  const pc=(x,y,r)=>x>P.x-r&&x<P.x+P.w+r&&y>P.y-r&&y<P.y+P.h+r;
  for(const d of lv.ents.dates)if(!d.got&&pc(d.x,d.y,8)){d.got=true;G.dates++;burst(G.parts,d.x,d.y,'#E8B04A',6,90);sfx('pop');hud()}
  for(const s of lv.ents.stars)if(!s.got&&pc(s.x,s.y,12)){s.got=true;G.stars++;burst(G.parts,s.x,s.y,'#FFD45C',24,180);sfx('good');hud()}
  for(const l of lv.ents.letters)if(!l.got&&pc(l.x,l.y,10)){l.got=true;G.letters++;burst(G.parts,l.x,l.y,'#5BC0BE',12,120);sfx('pop');const e=$(`#uwd [data-wi="${l.i}"]`,ctx.el);if(e)e.classList.add('got')}
  for(const l of lv.ents.lights)if(!l.got&&pc(l.x,l.y,12)){l.got=true;burst(G.parts,l.x,l.y,'#FFE9A8',30,160);sfx('good');toast(ut('light'))}
  const lp=lv.ents.lamp;if(lp&&!lp.got&&pc(lp.x,lp.y,14)){lp.got=true;const r=rec(p);r.ulamp=r.ulamp||[];if(!r.ulamp.includes(lvl))r.ulamp.push(lvl);save();askWisdom();return}
  for(const c of lv.cps)if(!c.on&&P.x>c.x){c.on=true;sfx('good');toast(ut('cp'))}
  if(P.x+P.w>lv.gate.x+8&&P.x<lv.gate.x+TS*1.6)win();
  G.cam+=((P.x-LW*.38)-G.cam)*Math.min(1,dt*6);G.cam=Math.max(0,Math.min(G.cam,lv.len*TS-LW));
 }
 function oops(){G.deaths++;
  // pre-readers never lose hearts in World 1
  if(!(isPreReader(p)&&UW.indexOf(G.W)===0))loseHeart();
  const hh=$('#uhh',ctx.el);if(hh)hh.textContent='♥ '+U.hearts;if(U.hearts<1){outOfHearts();return}G.flash=.35;sfx('bad');burst(G.parts,G.P.x+9,Math.min(G.P.y+14,LH-10),'#ffffff',14,140);reset(false)}
 function win(){if(G.won)return;G.won=true;G.cheer=.8;keys.l=keys.r=keys.j=0;sfx('win');const myG=G;setTimeout(()=>{if(G===myG&&cv&&cv.isConnected)spellThenCard()},800)}
 function finish(){const s=G.stars,first=U.best[lvl]==null;U.best[lvl]=Math.max(U.best[lvl]||0,s);U.unlocked=Math.max(U.unlocked,Math.min(99,lvl+1));
  // star for each newly completed level (core applies the daily cap); replays don't earn stars
  if(first)ctx.task(G.deaths===0,'platform');else save();celebrate(ctx.el);
  const ov=document.createElement('div');ov.className='uov';const v=G.word.v;const ar=l=>l==='ar'?'class="ar" dir="rtl" lang="ar"':'';ov.innerHTML=`<div class="winbox uwin"><p class="wt">${lvl===99?esc(ut('journey')):esc(ut('level'))+' '+lvl+' '+esc(ut('done'))}</p>
  <div class="ucard"><span style="font-size:44px">${upic(v.p)}</span><div><b ${ar(G.word.lang)} style="font-size:26px">${esc(G.word.word)}</b><p class="small" style="margin:2px 0">${['en','uz','ru','ar'].filter(l=>l!==G.word.lang).map(l=>`<span ${ar(l)}>${esc(v[l])}</span>`).join(' · ')}</p>${sayBtn(G.word.word,G.word.lang,ut('listen'))}</div></div>
  ${isPreReader(p)?'':`<p class="ufact"><b>${esc(L4(G.W.nm))} ${esc(ut('fact'))}:</b> ${esc(G.word.fact)}</p>`}<p style="font-size:30px;margin:4px 0;color:#D9A441;letter-spacing:4px">${'★'.repeat(s)}<span style="opacity:.3">${'★'.repeat(3-s)}</span></p><p class="muted small">${G.dates} ${esc(ut('dates'))} · ${G.deaths?G.deaths+' '+esc(ut('retries')):esc(ut('noretry'))}${first?' · '+esc(ut('star1')):''}</p><div class="row" style="justify-content:center">${lvl<99?`<button class="btn pri" id="nx">${esc(ut('next'))}</button>`:''}<button class="btn" id="ag">${esc(ut('again'))}</button><button class="btn" id="mp">${esc(ut('levels'))}</button></div></div>`;
  SES.ufs=$('#uw').classList.contains('ufs');window.__keepFS=true;setTimeout(()=>window.__keepFS=false,800);$('#uw').appendChild(ov);if($('#nx'))$('#nx').onclick=()=>{lvl++;play()};$('#ag').onclick=()=>play();$('#mp').onclick=()=>map()}
 // ----- wisdom lamp: shared test flow (read-aloud, tap = speak + select, Check grades) -----
 function wisdomQ(){const L=bandOf(p.grade),kinds=['math','sci','sci','lang'];if(p.quranOK)kinds.push('quran');const k=pick(kinds);
  U.seenQ=U.seenQ||[];const fresh=a=>{const f=a.filter(x=>!U.seenQ.includes(x.q));return f.length?f:a};const mark=q=>{U.seenQ.push(q);if(U.seenQ.length>80)U.seenQ.shift()};
  if(k==='math'){const q=mathChoices(genMath(p.grade,Math.max(1,(p.prog&&p.prog.mathpractice||{}).lvl||1)));return{q:q.q,o:q.o,r:q.r,ex:q.ex,pre:q.pre,say:q.say,lang:'en'}}
  if(k==='sci'||k==='quran'){const B=k==='sci'?SCIENCE:QURANQ;const bank=[].concat(B[L]||[],L>0?B[L-1]||[]:[]);const x=pick(fresh(bank));mark(x.q);const o=shuffle(x.a);return{q:x.q,o,r:o.indexOf(x.a[0]),ex:x.ex,lang:'en'}}
  const my=p.lang||'en',v=pick(VOCAB),tl=pick(['en','uz','ru','ar'].filter(l=>l!==my));const o=shuffle(shuffle(VOCAB).filter(x=>x!==v&&x[tl]!==v[tl]).slice(0,2).concat([v]));const w=v[my]||v.en,n=LANGS[tl];
  const qt={en:`How do you say “${w}” in ${n}?`,uz:`“${w}” ${n} tilida qanday aytiladi?`,ru:`Как сказать «${w}» на языке: ${n}?`,ar:`كيف تقول «${w}» باللغة ${n}؟`};
  return{q:qt[my]||qt.en,o:o.map(x=>x[tl]),r:o.indexOf(v),lang:my,olang:tl}}
 const spoken=s=>String(s).replace(/ﷺ/g,' sallallahu alayhi wa sallam ');
 function lampQuiz(host,q,cb){let sel=-1;const ql=q.lang||'en',ol=q.olang||ql;const ard=l=>l==='ar'?'dir="rtl" lang="ar"':'';
  host.innerHTML=`${q.pre||''}<p style="font-weight:800;font-size:18px;margin-bottom:6px" ${ard(ql)}>${esc(q.q)}</p><div style="margin:0 0 8px"><button class="say" id="wsay">${typeof SPK!=='undefined'?SPK:'🔊'}<span class="lbl">${esc(ut('read'))}</span></button></div>
  <div class="opts">${q.o.map((o,i)=>`<button class="opt" data-i="${i}" ${ard(ol)}>${esc(o)}</button>`).join('')}</div><p class="small muted" id="whelp" style="margin:6px 0 0">${esc(ut('pick'))}</p><button class="btn pri" id="wsub" disabled>${esc(ut('check'))}</button><p class="small" id="wex"></p>`;
  $('#wsay',host).onclick=e=>{e.stopPropagation();say(spoken(q.q),ql,$('#wsay',host))};
  const opts=$$('.opt',host);opts.forEach(b=>b.onclick=()=>{sel=+b.dataset.i;opts.forEach(x=>x.classList.toggle('sel',x===b));$('#wsub',host).disabled=false;say(spoken(q.o[sel]),ol)});
  $('#wsub',host).onclick=()=>{if(sel<0)return;const ok=sel===q.r;opts.forEach(x=>{x.disabled=true;x.classList.remove('sel')});opts[sel].classList.add(ok?'ok':'bad');opts[q.r].classList.add('ok');$('#wsub',host).remove();$('#whelp',host).remove();
   if(!ok&&q.ex)$('#wex',host).textContent=q.ex;
   logQ(p,{act:'umar',q:'Wisdom lamp: '+q.q,given:q.o[sel],correct:q.o[q.r],ok,first:true,quiz:true});cb(ok)};
  if(isPreReader(p))say(spoken(q.q),ql)}
 function askWisdom(){G.paused=true;keys.l=keys.r=keys.j=0;const q=wisdomQ();save();const ov=document.createElement('div');ov.className='uov';
  ov.innerHTML=`<div class="winbox uq"><p class="wt" style="font-size:24px">${esc(ut('lamp'))}</p><p class="muted small" style="margin:0 0 8px">${esc(ut('lampsub'))}</p><div id="wq"></div><div id="wend"></div></div>`;
  $('#uw').appendChild(ov);let fired=false;
  const after=ok=>{if(fired)return;fired=true;if(ok){gainHeart();sfx('good');const hh=$('#uhh',ctx.el);if(hh)hh.textContent='♥ '+U.hearts}else sfx('bad');
   $('#wend',ov).innerHTML=`<p class="fb ${ok?'ok':'bad'}">${esc(ok?(U.hearts>=5?ut('full'):ut('plus')):ut('notthis'))}</p><button class="btn pri" id="wgo">${esc(ut('keep'))}</button>`;
   $('#wgo',ov).onclick=()=>{ov.remove();G.paused=false};$('#wgo',ov).focus()};
  const host=$('#wq',ov);
  if(typeof quizRun==='function'){let res=null;
   const sub=Object.assign({},ctx,{el:host,busy:false,lvl:1,
    win:(m,f,next)=>{res=true;next&&next()},lose:(m,next)=>{res=false;next&&next()},task:()=>{},play:()=>{}});
   try{quizRun(sub,{items:[q],title:'',skill:'wisdom',stars:false,single:true,onDone:r=>{let ok=res;
     if(typeof r==='number')ok=r>0;else if(typeof r==='boolean')ok=r;else if(r&&typeof r==='object'){const c=r.ok??r.correct??r.right??r.score;ok=typeof c==='boolean'?c:c>0}
     after(!!ok)}});return}catch(e){console.warn('quizRun failed, using local lamp quiz',e);host.innerHTML=''}}
  lampQuiz(host,q,after)}
 function outOfHearts(){G.paused=true;keys.l=keys.r=keys.j=0;const ov=document.createElement('div');ov.className='uov';
  ov.innerHTML=`<div class="winbox"><p class="wt">${esc(ut('outh'))}</p><p class="uhw" style="margin:4px 0">${heartsHTML()}</p><p class="muted small">${esc(ut('rest'))}</p><div class="row" style="justify-content:center"><button class="btn pri" id="ocont" ${U.hearts>0?'':'disabled'}>${esc(ut('cont'))}</button><button class="btn" id="omap">${esc(ut('levels'))}</button></div></div>`;
  $('#uw').appendChild(ov);$('#ocont',ov).onclick=()=>{if(tickHearts()<1)return;ov.remove();reset(false);G.paused=false};$('#omap',ov).onclick=()=>map()}
 function spellThenCard(){const t=G.word.toks;if(G.letters<t.length){finish();return}
  const ov=document.createElement('div');ov.className='uov';let n=0;const order=shuffle(t.map((c,i)=>({c,i})));const rtl=G.word.lang==='ar';
  ov.innerHTML=`<div class="winbox uq"><p class="wt" style="font-size:24px">${esc(ut('found'))}</p><p class="muted small">${esc(ut('order'))}</p><div style="font-size:48px">${upic(G.word.v.p)}</div><div class="row ${rtl?'ar':''}" id="sp" dir="${rtl?'rtl':'ltr'}" ${rtl?'lang="ar"':''} style="justify-content:center;min-height:48px;margin:6px 0">${t.map(()=>'<span class="uslot"></span>').join('')}</div><div class="row ${rtl?'ar':''}" ${rtl?'dir="rtl" lang="ar"':''} style="justify-content:center">${order.map((o,j)=>`<button class="ti" data-j="${j}">${esc(o.c)}</button>`).join('')}</div></div>`;
  $('#uw').appendChild(ov);
  $$('.ti',ov).forEach(b=>b.onclick=()=>{const o=order[b.dataset.j];if(o.c===t[n]){$$('.uslot',ov)[n].textContent=o.c;$$('.uslot',ov)[n].classList.add('f');b.style.visibility='hidden';n++;sfx('tap');if(n===t.length){say(G.word.word,G.word.lang);setTimeout(()=>{ov.remove();finish()},900)}}else{b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400)}})}
 // ----- drawing -----
 function skyline(W,par,y0,col,seed,kind){const off=-(G.cam*par)%600;g.fillStyle=col;
  for(let rep=-1;rep<Math.ceil(LW/600)+1;rep++){const bx=off+rep*600;const R2=mulberry(seed);for(let i=0;i<9;i++){const x=bx+i*68+R2()*20,w=34+R2()*30,h=40+R2()*70;
   if(kind==='sky'){g.fillRect(x,y0-h*1.6,w*.7,h*1.6+2);g.fillStyle='rgba(255,255,255,.35)';for(let k=0;k<6;k++)g.fillRect(x+4,y0-h*1.6+8+k*14,w*.7-8,3);g.fillStyle=col}
   else if(kind==='dunes'){g.beginPath();g.ellipse(x+w,y0+10,w*1.6,h*.55,0,Math.PI,0);g.fill()}
   else if(kind==='fort'){g.beginPath();g.moveTo(x-40,y0+40);g.lineTo(x+w*.6,y0-h*1.2);g.lineTo(x+w*1.8,y0+40);g.fill()}
   else{g.fillRect(x,y0-h,w,h+2);if(R2()<.6){g.beginPath();g.arc(x+w/2,y0-h,w/2,Math.PI,0);g.fill();g.fillRect(x+w/2-1.5,y0-h-w/2-8,3,9)}if(R2()<.35){g.fillRect(x+w+4,y0-h-38,7,h+40);g.beginPath();g.arc(x+w+7.5,y0-h-38,5,Math.PI,0);g.fill()}}}}}
 function palm(x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=col;g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(6,-30,2,-62);g.stroke();g.fillStyle=col;for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.55;g.beginPath();g.ellipse(2+Math.cos(a)*16,-62+Math.sin(a)*8,18,4,a,0,7);g.fill()}g.restore()}
 // Ibrahim: faceless. Poses: stand, run, run2, jump, fall, glide (updraft), cheer (win), climb (reserved).
 function drawUmar(P){const run=P.ground&&Math.abs(P.vx)>20;const sw=run?Math.sin(P.run*2.2):0;const sq=P.squash>0?1-P.squash*1.5:1;
  const pose=G.won||G.cheer>0?'cheer':G.inDraft?'glide':!P.ground?(P.vy>150?'fall':'jump'):run?(sw>0?'run':'run2'):'stand';
  const SP=heroImg(pose);if(SP){const h=50,w=SP.naturalWidth*h/SP.naturalHeight;g.save();g.translate(P.x-G.cam+P.w/2,P.y+P.h);g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(0,0,11,3,0,0,7);g.fill();g.scale((P.face<0?-1:1)*(2-sq),sq);g.drawImage(SP,-w/2,-h+1,w,h);g.restore();return}
  const x=P.x-G.cam,y=P.y,air=!P.ground,up=pose==='cheer'||pose==='glide'||(air&&P.vy<0);
  g.save();g.translate(x+P.w/2,y+P.h);g.scale(P.face*(2-sq),sq);
  g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(0,0,10,3,0,0,7);g.fill();
  // legs
  g.strokeStyle='#2B3442';g.lineWidth=4.5;g.lineCap='round';g.beginPath();if(air){g.moveTo(-3,-11);g.lineTo(-6,-4);g.moveTo(3,-11);g.lineTo(6,-6)}else{g.moveTo(-2,-11);g.lineTo(-2+sw*5,-1);g.moveTo(2,-11);g.lineTo(2-sw*5,-1)}g.stroke();
  g.fillStyle='#F2F2F2';g.beginPath();g.ellipse(air?-6:-2+sw*5,-1,3.5,2,0,0,7);g.ellipse(air?6:2-sw*5,-1,3.5,2,0,0,7);g.fill();
  // body: teal hoodie + satchel strap
  const bg=g.createLinearGradient(0,-26,0,-10);bg.addColorStop(0,'#1F9C91');bg.addColorStop(1,'#137A71');g.fillStyle=bg;g.beginPath();g.roundRect?g.roundRect(-7,-24,14,15,5):g.rect(-7,-24,14,15);g.fill();
  g.fillStyle='#E8B04A';g.fillRect(-7,-15,14,2);g.strokeStyle='#8A5A2B';g.lineWidth=1.6;g.beginPath();g.moveTo(-5,-23);g.lineTo(5,-12);g.stroke();
  // arms
  g.strokeStyle='#1F9C91';g.lineWidth=4;g.beginPath();g.moveTo(-5,-21);g.lineTo(-7-sw*4,up?-31:air?-27:-14);g.moveTo(5,-21);g.lineTo(7+sw*4,up?-31:air?-27:-14);g.stroke();
  // head — no facial features
  g.fillStyle='#C98F62';g.beginPath();g.arc(0,-30,7.5,0,7);g.fill();
  g.fillStyle='#fff';g.beginPath();g.ellipse(0,-34.5,8,4.2,0,Math.PI,0);g.fill();g.fillRect(-8,-35,16,2.2);// white kufi
  g.fillStyle='#E8E2D6';g.fillRect(-6,-36.4,12,1);
  g.restore()}
 function draw(dt){if(!G)return;const W=G.W,lv=G.lv,cam=G.cam;
  const sky=g.createLinearGradient(0,0,0,LH);sky.addColorStop(0,W.sky[0]);sky.addColorStop(1,W.sky[1]);g.fillStyle=sky;g.fillRect(0,0,LW,LH);
  const BG=uimg('bg-world'+(UW.indexOf(W)+1));
  if(BG){const h=LH,w=BG.naturalWidth*h/BG.naturalHeight,px=cam*.25,k0=Math.floor(px/w);for(let k=k0;k<k0+Math.ceil(LW/w)+2;k++){const x=k*w-px;if(k%2){g.save();g.translate(x+w,0);g.scale(-1,1);g.drawImage(BG,0,0,w,h);g.restore()}else g.drawImage(BG,x,0,w,h)}g.fillStyle=W.night?'rgba(20,24,50,.18)':'rgba(248,245,238,.2)';g.fillRect(0,0,LW,LH)}else{
  // sun / moon (full circle, no crescent)
  g.fillStyle=W.sun;g.globalAlpha=W.night?.95:.9;g.beginPath();g.arc(LW*.78-cam*.03,70,W.night?18:28,0,7);g.fill();g.globalAlpha=.18;g.beginPath();g.arc(LW*.78-cam*.03,70,W.night?34:52,0,7);g.fill();g.globalAlpha=1;
  if(W.night){g.fillStyle='rgba(255,255,255,.8)';const R=mulberry(7);for(let i=0;i<60;i++){const x=(R()*LW*2-cam*.05)%LW,y=R()*LH*.5;g.fillRect(x<0?x+LW:x,y,1.3,1.3)}}
  skyline(W,.15,LH*.62,W.far,11,W.style==='dunes'?'dunes':W.style==='fort'?'fort':W.style==='sky'?'sky':'city');
  skyline(W,.35,LH*.74,W.mid,23,W.style==='dunes'?'dunes':W.style==='sky'?'sky':'city');
  {const hy=LH*.74;g.fillStyle=W.mid;g.fillRect(0,hy,LW,LH-hy);const hz=g.createLinearGradient(0,hy,0,LH);hz.addColorStop(0,'rgba(255,255,255,.12)');hz.addColorStop(1,'rgba(10,14,20,.45)');g.fillStyle=hz;g.fillRect(0,hy,LW,LH-hy)}
  if(W.style==='oasis'||W.style==='dunes'){const off=-(cam*.55)%220;for(let i=-1;i<LW/220+2;i++)palm(off+i*220+60,LH*.86,1,W.style==='oasis'?'#4E7A4C':'#9B7A47')}
  if(W.night){const off=-(cam*.6)%140;for(let i=-1;i<LW/140+2;i++){const x=off+i*140;g.strokeStyle='rgba(232,176,74,.4)';g.lineWidth=1;g.beginPath();g.moveTo(x,20);g.quadraticCurveTo(x+70,50,x+140,20);g.stroke();for(let k=1;k<4;k++){const lx=x+k*35,ly=20+Math.sin(k/4*Math.PI)*30*0.8;g.fillStyle='rgba(232,176,74,.25)';g.beginPath();g.arc(lx,ly+6,10,0,7);g.fill();g.fillStyle=['#E8B04A','#D9534F','#5BC0BE'][k%3];g.beginPath();g.ellipse(lx,ly+6,4,6,0,0,7);g.fill()}}}
  }
  // updraft columns (behind tiles)
  for(const d of lv.ents.drafts){const sx=d.x0-cam,w=d.x1-d.x0;if(sx>LW||sx+w<0)continue;const gr=g.createLinearGradient(0,d.top,0,LH);gr.addColorStop(0,'rgba(255,255,255,.05)');gr.addColorStop(1,'rgba(255,236,190,.5)');g.fillStyle=gr;g.fillRect(sx,d.top,w,LH-d.top);
   g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2;for(let k=0;k<8;k++){const yy=LH-((G.t*110+k*41)%(LH-d.top));const xx=sx+8+(k%4)*(w-16)/3;g.beginPath();g.moveTo(xx,yy+14);g.quadraticCurveTo(xx+4,yy+7,xx,yy);g.stroke()}}
  // tiles
  const a=G.art,tx0=Math.max(0,Math.floor(cam/TS)-1),tx1=Math.min(lv.len,Math.ceil((cam+LW)/TS)+1);
  for(let tx=tx0;tx<tx1;tx++){const c=lv.cols[tx];if(!c)continue;for(let ty=0;ty<ROWS;ty++){const t=c[ty];if(!t)continue;const sx=tx*TS-cam,sy=ty*TS;
   if(t===1){g.drawImage(ty===0||!c[ty-1]||c[ty-1]===3||c[ty-1]===5?a.top:a.fill,sx,sy,TS+.5,TS+.5)}
   else if(t===2)g.drawImage(a.plat,sx,sy,TS,TS);
   else if(t===4){const cr=G.crumbles.find(k=>k.tx===tx&&k.ty===ty);if(cr&&cr.gone>0)continue;const sh=cr&&cr.t>0?(Math.random()-.5)*3:0;g.drawImage(a.crum,sx+sh,sy,TS,TS)}
   else if(t===3){g.fillStyle='#3E4A3A';for(let k=0;k<4;k++){g.beginPath();g.moveTo(sx+k*7.5+1,sy+TS);g.lineTo(sx+k*7.5+4.5,sy+TS*.42);g.lineTo(sx+k*7.5+8,sy+TS);g.fill()}g.fillStyle='#D9534F';for(let k=0;k<4;k++){g.beginPath();g.arc(sx+k*7.5+4.5,sy+TS*.45,1.4,0,7);g.fill()}}
   else if(t===5){const gt=lv.ents.gates.find(k=>k.tx===tx);if(!gt)continue;if(gt.open&&gt.lift<1)gt.lift=Math.min(1,gt.lift+dt*.9);if(gt.lift>=1)continue;const oy=sy-gt.lift*gt.h*TS;g.fillStyle='#5E3D20';g.fillRect(sx+3,oy,TS-6,TS);g.fillStyle='#3A2614';for(let k=0;k<3;k++)g.fillRect(sx+6+k*8,oy,3,TS);if(ty===gt.h-1){g.fillStyle='#3A2614';for(let k=0;k<3;k++){g.beginPath();g.moveTo(sx+5+k*8,oy+TS-4);g.lineTo(sx+7.5+k*8,oy+TS);g.lineTo(sx+10+k*8,oy+TS-4);g.fill()}}g.fillStyle=W.acc;g.fillRect(sx+3,oy+TS/2-2,TS-6,4)}
   else if(t===6){const l=lv.ents.lights.find(k=>tx>=k.a&&tx<=k.b);if(l&&l.got){g.fillStyle='rgba(255,233,168,.35)';g.fillRect(sx-2,sy-4,TS+4,TS*.6);g.drawImage(a.plat,sx,sy,TS,TS)}else{g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=1.2;g.setLineDash([3,3]);g.strokeRect(sx+1,sy+2,TS-2,TS*.5);g.setLineDash([])}}}}
  // gusts: windsock flag + streaks
  for(const gu of lv.ents.gusts){const sx=gu.x0-cam;if(sx>LW+40||gu.x1-cam<-40)continue;const on=gustOn(gu),warn=gustWarn(gu);
   g.fillStyle='#5E4B3C';g.fillRect(sx+6,gu.y1-40,3,40);const fl=on?1:warn?.55+Math.sin(G.t*20)*.15:.15;g.fillStyle=W.acc;g.beginPath();g.moveTo(sx+7,gu.y1-40);g.lineTo(sx+7-22*fl,gu.y1-36+ (1-fl)*10);g.lineTo(sx+7,gu.y1-30);g.fill();
   if(on||warn){g.strokeStyle=on?'rgba(255,255,255,.75)':'rgba(255,255,255,.3)';g.lineWidth=1.6;const span=gu.x1-gu.x0;for(let k=0;k<7;k++){const yy=gu.y0+8+k*((gu.y1-gu.y0-16)/6);const xx=gu.x1-cam-((G.t*(on?260:90)+k*37)%span);g.beginPath();g.moveTo(xx,yy);g.lineTo(xx+18,yy);g.stroke()}}}
  // pressure plates
  for(const pl of lv.ents.plates){const sx=pl.x-cam;if(sx<-TS||sx>LW)continue;g.fillStyle='#5E4B3C';g.fillRect(sx+4,pl.y-3,TS-8,3);g.fillStyle=pl.on?'#5BC0BE':'#B0413E';g.fillRect(sx+6,pl.y-(pl.on?4:7),TS-12,pl.on?2:4)}
  // lantern-light orbs
  for(const l of lv.ents.lights){if(l.got)continue;const sx=l.x-cam,y=l.y+Math.sin(G.t*3)*2;g.fillStyle='rgba(255,233,168,.3)';g.beginPath();g.arc(sx,y,15+Math.sin(G.t*5)*2,0,7);g.fill();g.fillStyle='#FFE9A8';g.beginPath();g.arc(sx,y,6.5,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(sx,y,3,0,7);g.fill()}
  // springs (drums)
  for(const s of lv.ents.springs){const sx=s.x-cam,b=s.boing>0?(s.boing-=dt,4):0;{const I=uimg('g-spring');if(I){const hh=18-b;g.drawImage(I,sx+2,s.y-hh,TS-4,hh);continue}}g.fillStyle='#8A5A2B';g.beginPath();g.moveTo(sx+5,s.y);g.lineTo(sx+TS-5,s.y);g.lineTo(sx+TS-9,s.y-12+b);g.lineTo(sx+9,s.y-12+b);g.fill();g.fillStyle='#F3E6CC';g.beginPath();g.ellipse(sx+TS/2,s.y-12+b,11,3.2,0,0,7);g.fill();g.strokeStyle=G.W.acc;g.lineWidth=2;g.beginPath();g.moveTo(sx+7,s.y-5);g.lineTo(sx+TS-7,s.y-5);g.stroke()}
  // movers: wind gliders (kite wing + rope-hung plank) and lifts
  for(const m of lv.ents.movers){const sx=m.x-cam;if(m.kind==='glider'){const GL=uimg('g-glider');const wv=Math.sin(G.t*3)*1.5;const cx=sx+m.w/2;
    if(GL){const gw=m.w*1.3,gh=GL.naturalHeight*gw/GL.naturalWidth;g.drawImage(GL,cx-gw/2,m.y+10-gh+wv,gw,gh);continue}
    g.fillStyle='#F3E6CC';g.beginPath();g.moveTo(cx-m.w*.62,m.y-28+wv);g.quadraticCurveTo(cx,m.y-54+wv,cx+m.w*.62,m.y-28+wv);g.lineTo(cx,m.y-35+wv);g.closePath();g.fill();
    g.fillStyle=G.W.acc;g.beginPath();g.moveTo(cx,m.y-46+wv);g.lineTo(cx-m.w*.32,m.y-31+wv);g.lineTo(cx,m.y-35+wv);g.closePath();g.fill();
    g.strokeStyle='rgba(90,60,30,.85)';g.lineWidth=1;g.beginPath();g.moveTo(cx-m.w*.52,m.y-29+wv);g.lineTo(sx+3,m.y);g.moveTo(cx+m.w*.52,m.y-29+wv);g.lineTo(sx+m.w-3,m.y);g.moveTo(cx,m.y-35+wv);g.lineTo(cx,m.y);g.stroke();
    g.fillStyle='#9C7B45';g.fillRect(sx,m.y,m.w,7);g.fillStyle='#E8B04A';g.fillRect(sx,m.y,m.w,2)}
   else{g.fillStyle='#9C7B45';g.fillRect(sx,m.y,m.w,m.h);g.fillStyle='#E8B04A';g.fillRect(sx,m.y,m.w,3);g.strokeStyle='rgba(156,123,69,.5)';g.beginPath();g.moveTo(sx+m.w/2,m.y);g.lineTo(sx+m.w/2,0);g.stroke()}}
  // barrels
  for(const b of lv.ents.barrels){const sx=b.x-cam;g.save();g.translate(sx,b.y);g.rotate(b.rot);g.fillStyle='#9B6A3C';g.beginPath();g.arc(0,0,b.r,0,7);g.fill();g.strokeStyle='#5E3D20';g.lineWidth=2;g.beginPath();g.arc(0,0,b.r-3,0,7);g.stroke();g.beginPath();g.moveTo(-b.r,0);g.lineTo(b.r,0);g.moveTo(0,-b.r);g.lineTo(0,b.r);g.stroke();g.restore()}
  // dates & stars
  for(const d of lv.ents.dates){if(d.got)continue;const sx=d.x-cam;if(sx<-10||sx>LW+10)continue;const bob=Math.sin(G.t*3+d.x)*1.5;{const I=uimg('g-date');if(I){g.drawImage(I,sx-9,d.y+bob-9,18,18*I.naturalHeight/I.naturalWidth);continue}}g.fillStyle='#7A3E1D';g.beginPath();g.ellipse(sx,d.y+bob,4.2,6.2,.4,0,7);g.fill();g.fillStyle='rgba(255,220,170,.55)';g.beginPath();g.ellipse(sx-1.3,d.y-2+bob,1.2,2.2,.4,0,7);g.fill()}
  for(const s of lv.ents.stars){if(s.got)continue;const sx=s.x-cam,sp=G.t*1.5;{const I=uimg('g-star');if(I){const y=s.y+Math.sin(G.t*2)*3;g.fillStyle='rgba(255,212,92,.25)';g.beginPath();g.arc(sx,y,17,0,7);g.fill();g.drawImage(I,sx-13,y-13,26,26);continue}}g.save();g.translate(sx,s.y+Math.sin(G.t*2)*3);g.fillStyle='rgba(255,212,92,.25)';g.beginPath();g.arc(0,0,18,0,7);g.fill();g.rotate(sp);g.fillStyle='#F2C14E';for(let k=0;k<2;k++){g.save();g.rotate(k*Math.PI/4);g.fillRect(-8,-8,16,16);g.restore()}g.fillStyle='#FFE9A8';g.beginPath();g.arc(0,0,4,0,7);g.fill();g.restore()}
  for(const l of lv.ents.letters){if(l.got)continue;const sx=l.x-cam;if(sx<-20||sx>LW+20)continue;const bob=Math.sin(G.t*3+l.i)*2;g.fillStyle='rgba(91,192,190,.3)';g.beginPath();g.arc(sx,l.y+bob,14,0,7);g.fill();g.fillStyle='#1F8A87';g.beginPath();g.arc(sx,l.y+bob,10.5,0,7);g.fill();g.fillStyle='#fff';g.font='800 13px "Nunito Sans", Amiri, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(l.ch,sx,l.y+bob+1);g.textBaseline='alphabetic'}
  // wisdom lamp — always a lantern (g-lamp art, or a drawn lantern), never an oil lamp
  {const lp=lv.ents.lamp;if(lp&&!lp.got){const sx=lp.x-cam,y=lp.y+Math.sin(G.t*2)*2;const LI=uimg('g-lamp');g.fillStyle='rgba(242,193,78,.28)';g.beginPath();g.arc(sx,y,23+Math.sin(G.t*4)*2,0,7);g.fill();
   if(LI){const lh=34,lw=LI.naturalWidth*lh/LI.naturalHeight;g.drawImage(LI,sx-lw/2,y-lh/2,lw,lh)}else{g.strokeStyle='#8A6A2E';g.lineWidth=2;g.beginPath();g.arc(sx,y-15,5,Math.PI,0);g.stroke();g.fillStyle='#8A6A2E';g.beginPath();g.moveTo(sx-9,y-11);g.lineTo(sx+9,y-11);g.lineTo(sx+5,y-15);g.lineTo(sx-5,y-15);g.fill();g.fillRect(sx-8,y+10,16,3);
    g.fillStyle='#F2C14E';g.fillRect(sx-7,y-11,14,21);g.fillStyle='#FFF3C4';g.beginPath();g.ellipse(sx,y,3,5.5,0,0,7);g.fill();g.strokeStyle='#8A6A2E';g.lineWidth=1.4;g.strokeRect(sx-7,y-11,14,21);g.beginPath();g.moveTo(sx-7,y-.5);g.lineTo(sx+7,y-.5);g.stroke()}}}
  // checkpoint lanterns
  for(const cp of lv.cps){const sx=cp.x-cam;if(sx<-30||sx>LW+30)continue;g.fillStyle='#5E4B3C';g.fillRect(sx,cp.y-48,3,48);if(cp.on){g.fillStyle='rgba(255,200,80,.35)';g.beginPath();g.arc(sx+10,cp.y-40,16,0,7);g.fill()}g.fillStyle=cp.on?'#F2C14E':'#7D7262';g.beginPath();g.ellipse(sx+10,cp.y-38,6,9,0,0,7);g.fill();g.fillStyle='#5E4B3C';g.fillRect(sx+3,cp.y-49,10,2)}
  // gate
  {const sx=lv.gate.x-cam,y=lv.gate.y,w=TS*1.6,h=TS*2.6;const GI=uimg('g-gate');if(GI){const gh=h+30,gw=GI.naturalWidth*gh/GI.naturalHeight;g.globalAlpha=.25+Math.sin(G.t*3)*.1;g.fillStyle='#FFF';g.beginPath();g.arc(sx+w/2,y-h*.5,34,0,7);g.fill();g.globalAlpha=1;g.drawImage(GI,sx+w/2-gw/2,y-gh,gw,gh)}else{g.fillStyle=G.W.acc;g.beginPath();g.moveTo(sx-6,y);g.lineTo(sx-6,y-h);g.quadraticCurveTo(sx+w/2,y-h-36,sx+w+6,y-h);g.lineTo(sx+w+6,y);g.fill();
   const gl=g.createLinearGradient(0,y-h,0,y);gl.addColorStop(0,'#FFF3C4');gl.addColorStop(1,'#F2C14E');g.fillStyle=gl;g.beginPath();g.moveTo(sx,y);g.lineTo(sx,y-h+6);g.quadraticCurveTo(sx+w/2,y-h-24,sx+w,y-h+6);g.lineTo(sx+w,y);g.fill();
   g.globalAlpha=.25+Math.sin(G.t*3)*.1;g.fillStyle='#FFF';g.beginPath();g.arc(sx+w/2,y-h*.55,30,0,7);g.fill();g.globalAlpha=1}}
  drawUmar(G.P);drawParts(g,G.parts,dt,300);
  if(G.flash>0){G.flash-=dt;g.fillStyle=`rgba(255,255,255,${G.flash})`;g.fillRect(0,0,LW,LH)}
  // progress bar
  const pr=Math.min(1,G.P.x/(lv.gate.x));g.fillStyle='rgba(0,0,0,.25)';g.fillRect(10,LH-8,LW-20,4);g.fillStyle='#F2C14E';g.fillRect(10,LH-8,(LW-20)*pr,4);
 }
 ctx.el._ib={get G(){return G},keys,p,U,askWisdom:()=>askWisdom(),pause:pauseGame,map:()=>map(),save:()=>save(),rec:()=>rec(p)};// test hook (read-only use in QA scripts)
 map();
}});
