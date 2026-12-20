// ---------- shared word bank (Memory + Spelling) ----------
// Reads VOCAB (data.js), WORDS (content/*.js, if present) and IWORDS-style rows, in any of the shapes {p,en,uz,ru,ar}, {p,w:{en..}}, [emoji,{en..}].
// MW_EXTRA: extra sticker words from the Memory/Spelling reviews (UZ/RU/AR need a native-speaker check).
const MW_EXTRA=[['🐝','bee','ari','пчела','نحلة','farm'],['🐄','cow','sigir','корова','بقرة','farm'],['🥚','egg','tuxum','яйцо','بيضة','food'],['🐔','hen','tovuq','курица','دجاجة','farm'],['🦊','fox','tulki','лиса','ثعلب','wild'],['📦','box','quti','коробка','صندوق','home'],['⚽','ball','toʻp','мяч','كرة','home'],['🥛','milk','sut','молоко','حليب','food'],['🦁','lion','sher','лев','أسد','wild'],['🐸','frog','qurbaqa','лягушка','ضفدع','wild'],['✋','hand','qoʻl','рука','يد','body'],['👁','eye','koʻz','глаз','عين','body'],['👃','nose','burun','нос','أنف','body'],['🚪','door','eshik','дверь','باب','home'],['🎂','cake','tort','торт','كعكة','food'],['🧂','salt','tuz','соль','ملح','food'],['🌹','rose','atirgul','роза','وردة','nature'],['🐻','bear','ayiq','медведь','دب','wild'],['🐺','wolf','boʻri','волк','ذئب','wild'],['🐑','sheep','qoʻy','овца','خروف','farm'],['🍯','honey','asal','мёд','عسل','food'],['🍋','lemon','limon','лимон','ليمون','food'],['🌴','dates','xurmo','финики','تمر','food'],['🐇','rabbit','quyon','кролик','أرنب','farm'],['🐘','elephant','fil','слон','فيل','wild'],['🚆','train','poyezd','поезд','قطار','travel'],['🎁','gift','sovgʻa','подарок','هدية','home'],['🍌','banana','banan','банан','موز','food'],['☁','cloud','bulut','облако','سحابة','nature'],['🍊','orange','apelsin','апельсин','برتقال','food'],['🍉','watermelon','tarvuz','арбуз','بطيخ','food'],['🧀','cheese','pishloq','сыр','جبن','food'],['🧃','juice','sharbat','сок','عصير','food'],['🐒','monkey','maymun','обезьяна','قرد','wild'],['🦒','giraffe','jirafa','жираф','زرافة','wild'],['🦔','hedgehog','tipratikan','ёж','قنفذ','wild'],['🦅','falcon','lochin','сокол','صقر','wild'],['🐤','chick','joʻja','цыплёнок','كتكوت','farm'],['🐓','rooster','xoʻroz','петух','ديك','farm'],['☂','umbrella','soyabon','зонт','مظلة','home'],['✉','envelope','konvert','конверт','ظرف','home'],['🍴','fork','sanchqi','вилка','شوكة','home'],['👑','crown','toj','корона','تاج','home'],['🚩','flag','bayroq','флаг','علم','home'],['✈','plane','samolyot','самолёт','طائرة','travel'],['🍄','mushroom','qoʻziqorin','гриб','فطر','nature'],['🧱','brick','gʻisht','кирпич','طوب','home'],['👩','mother','ona','мама','أم','family'],['👨','father','ota','папа','أب','family'],['👵','grandma','buvi','бабушка','جدة','family'],['👴','grandpa','bobo','дедушка','جد','family'],['👶','baby','chaqaloq','малыш','طفل','family'],['🎈','balloon','shar','шарик','بالون','home'],['👛','purse','hamyon','кошелёк','محفظة','home'],['🏢','building','bino','здание','مبنى','home'],['🌽','corn','makkajoʻxori','кукуруза','ذرة','food'],
 ['🕌','masjid','masjid','мечеть','مسجد','islamic'],['🏮','lantern','fonus','фонарь','فانوس','islamic'],['📚','books','kitoblar','книги','كتب','home']];
const MW_SAC=new Set(['🕋','📗','🕌']);// sacred stickers: only ever calm correct answers, only in the Islamic Words mode
const MW_SACW=/^(allah|alloh|аллах|الله|quran|qurʼon|коран|قرآن|kaaba|kaʼba|кааба|كعبة|masjid|мечеть|مسجد|ramadan|ramazon|рамадан|رمضان)$/i;
const mwUz=s=>String(s||'').replace(/([oOgG])['‘’`ʼ]/g,'$1ʻ').replace(/['’`]/g,'ʼ');
const mwKey=e=>String(e||'').replace(/️/g,'');
const mwArt=e=>!!ART[mwKey(e)];
const mwPicOK=(w,age)=>mwArt(w.p)&&!w.nopic&&(!age||!w.age||w.age<=age+1);// same rule as vocabPick({pic:true}), plus the child's age
function mwE(o){try{if(!o)return null;if(Array.isArray(o))o=typeof o[1]==='object'?{p:o[0],...o[1]}:{p:o[0],en:o[1],uz:o[2],ru:o[3],ar:o[4],th:o[5]};
 const w=(o.w&&typeof o.w==='object')?o.w:(o.t4&&typeof o.t4==='object')?o.t4:(o.t&&typeof o.t==='object')?o.t:o;
 const r={p:String(o.p||o.e||o.emoji||o.pic||''),en:w.en,uz:mwUz(w.uz),ru:w.ru,ar:w.ar,th:String(o.th||o.theme||o.tag||o.pack||(typeof o.t==='string'?o.t:'')||''),age:+(o.age||o.tier||0)||0,arv:w.arv||o.arv||'',sacred:!!o.sacred,nopic:o.img===null||o.pic===false};
 return ['en','uz','ru','ar'].every(k=>typeof r[k]==='string'&&r[k].trim())?r:null}catch(e){return null}}
const mwSacred=w=>w.sacred||MW_SAC.has(mwKey(w.p))||/islam|deen/i.test(w.th)||['en','uz','ru','ar'].some(k=>MW_SACW.test(String(w[k]).trim()));
let MW_CACHE=null,MW_N=-1;
function mwBank(){let src=[];try{if(typeof WORDS!=='undefined'&&Array.isArray(WORDS))src=src.concat(WORDS)}catch(e){}try{if(typeof VOCAB!=='undefined'&&Array.isArray(VOCAB))src=src.concat(VOCAB)}catch(e){}
 if(MW_CACHE&&MW_N===src.length)return MW_CACHE;const seen=new Set(),seenP=new Set(),out=[];
 // one entry per sticker (mama/mother, grandpa/grandfather would otherwise make two identical cards)
 src.concat(MW_EXTRA).forEach(o=>{const w=mwE(o);if(!w)return;const k=w.en.toLowerCase().trim(),pk=mwKey(w.p);if(seen.has(k)||(mwArt(w.p)&&seenP.has(pk)))return;seen.add(k);if(mwArt(w.p))seenP.add(pk);out.push(w)});
 MW_N=src.length;return MW_CACHE=out}
// Islamic words: IWORDS (tiny.js) when available, else the bank's islamic theme. Allah's name never appears.
function mwIslamic(){let a=[];try{if(typeof VOCAB_SACRED!=='undefined'&&Array.isArray(VOCAB_SACRED))a=a.concat(VOCAB_SACRED.map(mwE).filter(Boolean))}catch(e){}try{if(typeof vocabPick==='function')a=a.concat(vocabPick({th:'deen',pic:true}).map(mwE).filter(Boolean))}catch(e){}try{if(typeof IWORDS!=='undefined'&&Array.isArray(IWORDS))a=a.concat(IWORDS.map(mwE).filter(Boolean))}catch(e){}
 if(a.length<4)a=a.concat(mwBank().filter(w=>/islam/i.test(w.th)||MW_SAC.has(mwKey(w.p))));
 const seen=new Set();return a.filter(w=>{const k=w.en.toLowerCase();if(seen.has(k)||/allah/i.test(k))return false;seen.add(k);return mwArt(w.p)&&!w.nopic})}
// No-repeat bag per profile: works through a shuffled pool before anything repeats.
const MW_BAG={};
function mwDraw(key,pool,n,idOf=x=>x.en){const b=MW_BAG[key]=MW_BAG[key]||{q:[],last:[]};const ids=new Set(pool.map(idOf));b.q=b.q.filter(id=>ids.has(id));
 const out=[];let guard=0;while(out.length<Math.min(n,pool.length)&&guard++<pool.length*3){if(!b.q.length)b.q=shuffle(pool.map(idOf).filter(id=>!b.last.includes(id)||pool.length<=b.last.length+n));if(!b.q.length)b.q=shuffle(pool.map(idOf));const id=b.q.shift();if(out.some(x=>idOf(x)===id))continue;const it=pool.find(x=>idOf(x)===id);if(it)out.push(it)}
 b.last=out.map(idOf).concat(b.last).slice(0,Math.max(5,n));return out}
const MW_LN={en:'English',uz:'Oʻzbekcha',ru:'Русский',ar:'العربية'};

G('memory',{title:'Memory',subj:'Language',desc:'Flip cards and find the matching pairs.',langs:'EN · UZ · RU · AR',run(ctx){
 css('memcss',`.mb{display:grid;gap:8px;margin:0 auto;justify-content:center}
 .mc{width:var(--cw,80px);height:calc(var(--cw,80px)*1.25);border:0;background:none;padding:0;perspective:600px}
 .mc .in{position:relative;display:block;width:100%;height:100%;transition:transform .35s;transform-style:preserve-3d}
 .mc.up .in,.mc.got .in{transform:rotateY(180deg)}
 .mc .fc,.mc .bc{position:absolute;inset:0;border-radius:14px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:grid;place-items:center;align-content:center;gap:2px;padding:4px;box-shadow:0 4px 10px rgb(0 0 0/.12);overflow:hidden}
 .mc .bc{background:#313B33 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'%3E%3Cpath d='M14 3l3 6 6-3-3 6 6 3-6 3 3 6-6-3-3 6-3-6-6 3 3-6-6-3 6-3-3-6 6 3z' fill='none' stroke='%23C9A86A' stroke-width='1.2' opacity='.6'/%3E%3C/svg%3E");border:3px solid #C9A86A}
 .mc .fc{transform:rotateY(180deg);background:#FFFBF2;color:#313B33;border:2px solid #E2DACA;font-weight:800;font-size:calc(var(--cw,80px)*.19);line-height:1.15;word-break:break-word;text-align:center}
 .mc .fc .ar{font-size:1.25em}.mc .fc small{display:block;font-size:.6em;color:#7C8A6E}
 .mc.got .fc{background:#E4EFDF;border-color:#3F7346}.mc.tw .bc{outline:3px solid #C9A86A;outline-offset:2px}
 .mc .em{display:grid;place-items:center;font-size:calc(var(--cw,80px)*.5);line-height:1}.mc .em img.pic{width:calc(var(--cw,80px)*.72);height:calc(var(--cw,80px)*.72);object-fit:contain}
 .mc .rw img.pic{width:calc(var(--cw,80px)*.42);height:calc(var(--cw,80px)*.42);object-fit:contain}.mc .rw{display:none}.mc.got .rw{display:block}
 .mc .spk svg{width:calc(var(--cw,80px)*.42);height:calc(var(--cw,80px)*.42);color:#9C7B45}
 .mmodes{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center;padding:2px 0 8px;margin:0 0 4px}.mmodes .ml2{font-size:14px;font-weight:700;color:var(--mut)}.mmodes button{flex:none;min-height:44px;padding:0 12px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:800;font-size:14px;display:inline-flex;align-items:center;gap:6px}
 .mmodes svg{width:22px;height:22px}.mmodes button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}.mmodes img.pic{width:24px;height:24px}
 .mtop{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.mtop .prompt{margin:2px 0 8px}`);
 const p=ctx.p,lg=ctx.lang||'en',age=p.age||(ctx.grade+6),pre=isPreReader(p),L=ctx.L;
 const T=o=>L4(o);
 const MODES=[
  {id:'twin',ic:'🍎',min:2,max:7,n:{en:'Twin Pictures',uz:'Juft rasmlar',ru:'Одинаковые картинки',ar:'صور متشابهة'}},
  {id:'pw',ic:'📖',min:4,max:99,n:{en:'Picture ↔ Word',uz:'Rasm ↔ soʻz',ru:'Картинка ↔ слово',ar:'صورة ↔ كلمة'}},
  {id:'two',ic:'✉',min:7,max:99,n:{en:'Two Languages',uz:'Ikki til',ru:'Два языка',ar:'لغتان'}},
  {id:'listen',ic:'👂',min:5,max:99,n:{en:'Listen Memory',uz:'Tingla va top',ru:'Слушай и найди',ar:'استمع وطابق'}},
  {id:'from',ic:'🐝',min:3,max:10,n:{en:'What Comes From What',uz:'Nima nimadan',ru:'Что из чего',ar:'ماذا يأتي من ماذا'}},
  {id:'arl',ic:'ب',min:5,max:99,n:{en:'Arabic Letters',uz:'Arab harflari',ru:'Арабские буквы',ar:'الحروف العربية'}},
  {id:'isl',ic:'🏮',min:4,max:99,n:{en:'Islamic Words',uz:'Islomiy soʻzlar',ru:'Исламские слова',ar:'كلمات إسلامية'}},
  {id:'num',ic:'✏',min:10,max:99,n:{en:'Number Facts',uz:'Sonlar',ru:'Числа',ar:'حقائق الأعداد'}}];
 const ico=e=>e==='👂'?SPK:e==='ب'?'<b class="ar" lang="ar">ب</b>':pic(e);
 const MD={twin:{en:'Find two cards with the same picture.',uz:'Bir xil rasmli ikkita kartani top.',ru:'Найди две карточки с одинаковой картинкой.',ar:'ابحث عن بطاقتين عليهما الصورة نفسها.'},
  pw:{en:'Match each picture with its written word.',uz:'Har bir rasmni yozilgan soʻzi bilan juftla.',ru:'Соедини каждую картинку с её словом.',ar:'طابق كل صورة مع كلمتها المكتوبة.'},
  two:{en:'Match a word with the same word in another language.',uz:'Soʻzni boshqa tildagi xuddi shu soʻz bilan juftla.',ru:'Соедини слово с таким же словом на другом языке.',ar:'طابق الكلمة مع الكلمة نفسها بلغة أخرى.'},
  listen:{en:'A speaker card says a word. Find its picture.',uz:'Karnay kartasi soʻzni aytadi. Uning rasmini top.',ru:'Карточка с динамиком говорит слово. Найди его картинку.',ar:'بطاقة السماعة تقول كلمة. ابحث عن صورتها.'},
  from:{en:'Match things that come from each other: bee and honey.',uz:'Biri ikkinchisidan chiqadigan narsalarni juftla: ari va asal.',ru:'Соедини то, что получается одно из другого: пчела и мёд.',ar:'طابق الأشياء التي يأتي أحدها من الآخر: النحلة والعسل.'},
  arl:{en:'Match each Arabic letter with its name.',uz:'Har bir arab harfini nomi bilan juftla.',ru:'Соедини каждую арабскую букву с её названием.',ar:'طابق كل حرف عربي مع اسمه.'},
  isl:{en:'Match Islamic pictures with their words.',uz:'Islomiy rasmlarni soʻzlari bilan juftla.',ru:'Соедини исламские картинки со словами.',ar:'طابق الصور الإسلامية مع كلماتها.'},
  num:{en:'Match a sum with its answer: 3 × 4 and 12.',uz:'Misolni javobi bilan juftla: 3 × 4 va 12.',ru:'Соедини пример с ответом: 3 × 4 и 12.',ar:'طابق المسألة مع جوابها: 3 × 4 و12.'}};
 // age order: the modes that fit the child best come first; the rest wait behind "More games"
 const ORD=age<=6?['twin','pw','from','listen','isl','arl']:age<=9?['pw','two','listen','from','isl','arl','twin']:['pw','two','num','listen','isl','arl','from'];
 const avail=MODES.filter(m=>age>=m.min&&age<=m.max).sort((a,b)=>(ORD.indexOf(a.id)+99)%99-(ORD.indexOf(b.id)+99)%99).map(m=>({...m,d:MD[m.id],ic:ico(m.ic)}));
 let mode=avail.find(m=>m.id===p.memMode)?p.memMode:(avail[0]||MODES[1]).id;
 const others=['en','uz','ru','ar'].filter(x=>x!==lg);
 let l2=others.includes(p.memL2)?p.memL2:(lg==='en'?'ar':'en');
 // pair count from the level (1–30), capped by age
 const pairN=()=>{const lv=ctx.lvl||1;let n=lv<=5?3:lv<=10?4:lv<=18?6:lv<=25?8:10;if(age<=3)n=lv<=5?2:lv<=15?3:4;else if(age<=6)n=Math.min(n,6);else if(L<=1)n=Math.min(n,8);return n};
 const W=(w,l)=>`<span class="${l==='ar'?'ar':''}" lang="${l}"${l==='ar'?' dir="rtl"':''}>${esc(l==='ar'&&w.arv?w.arv:w[l])}</span>`;
 const PIC=e=>`<span class="em">${pic(e)}</span>`;
 const FROM=[['🐝','🍯',{en:'Honey comes from the bee.',uz:'Asalni ari beradi.',ru:'Мёд даёт пчела.',ar:'العسل من النحلة.'}],
  ['🐄','🥛',{en:'Milk comes from the cow.',uz:'Sutni sigir beradi.',ru:'Молоко даёт корова.',ar:'الحليب من البقرة.'}],
  ['🐔','🥚',{en:'The egg comes from the hen.',uz:'Tuxumni tovuq qoʻyadi.',ru:'Яйцо несёт курица.',ar:'البيضة من الدجاجة.'}],
  ['🥚','🐤',{en:'The chick comes from the egg.',uz:'Joʻja tuxumdan chiqadi.',ru:'Цыплёнок выходит из яйца.',ar:'الكتكوت يخرج من البيضة.'}],
  ['☁','💧',{en:'Rain drops come from the cloud.',uz:'Yomgʻir tomchilari bulutdan tushadi.',ru:'Капли дождя падают из облака.',ar:'قطرات المطر تنزل من السحاب.'}],
  ['🌳','🍎',{en:'The apple grows on the tree.',uz:'Olma daraxtda oʻsadi.',ru:'Яблоко растёт на дереве.',ar:'التفاحة تنمو على الشجرة.'}],
  ['🍊','🧃',{en:'Juice is made from oranges.',uz:'Sharbat apelsindan tayyorlanadi.',ru:'Сок делают из апельсинов.',ar:'العصير يُصنع من البرتقال.'}],
  ['🥛','🧀',{en:'Cheese is made from milk.',uz:'Pishloq sutdan tayyorlanadi.',ru:'Сыр делают из молока.',ar:'الجبن يُصنع من الحليب.'}],
  ['🧱','🏠',{en:'A house is built from bricks.',uz:'Uy gʻishtdan quriladi.',ru:'Дом строят из кирпичей.',ar:'البيت يُبنى من الطوب.'}]].filter(f=>mwArt(f[0])&&mwArt(f[1]));
 const abt=()=>{try{if(typeof ABT!=='undefined'&&Array.isArray(ABT)&&ABT.length)return ABT}catch(e){}return [['ا','ألف','alif'],['ب','باء','ba'],['ت','تاء','ta'],['ث','ثاء','tha'],['ج','جيم','jim'],['د','دال','dal'],['س','سين','sin'],['م','ميم','mim'],['ن','نون','nun'],['ل','لام','lam']]};
 // Number Facts: generated, every card face unique in a round
 function facts(n){const t=tier(ctx,4),out=[],used=new Set();const add=(a,b)=>{if(used.has(a)||used.has(b))return false;used.add(a);used.add(b);out.push([a,b]);return true};let g=0;
  const FP=[['1/2','50%'],['1/4','25%'],['3/4','75%'],['1/5','20%'],['2/5','40%'],['3/5','60%'],['4/5','80%'],['1/8','12.5%'],['3/8','37.5%'],['5/8','62.5%'],['7/8','87.5%'],['1/10','10%'],['3/10','30%'],['7/10','70%'],['9/10','90%'],['1/20','5%'],['7/20','35%'],['1/3','33⅓%'],['2/3','66⅔%']];
  while(out.length<n&&g++<500){const k=t===3?rnd(0,2):t;
   if(k<=1){const hi=k===0?9:12;const a=rnd(2,hi),b=rnd(2,hi);add(`${a} × ${b}`,String(a*b))}
   else if(k===2){const x=rnd(2,15);rnd(0,1)?add(`${x}²`,String(x*x)):add(`√${x*x}`,String(x))}
   else {const f=pick(FP);add(f[0],f[1])}}
  return out.map(([a,b])=>({a:{h:esc(a),say:a.replace('×','x'),l:'en'},b:{h:esc(b),say:b,l:'en'},key:a}))}
 function build(n){const bank=mwBank().filter(w=>!mwSacred(w));const art=bank.filter(w=>mwPicOK(w,age));const key=p.id+':mem:'+mode;
  if(mode==='twin')return mwDraw(key,art,n).map(w=>({a:{h:PIC(w.p),say:w[lg],l:lg,lab:w[lg]},b:{h:PIC(w.p),say:w[lg],l:lg,lab:w[lg]},key:w.en}));
  if(mode==='pw')return mwDraw(key,art,n).map(w=>({a:{h:PIC(w.p),say:w[lg],l:lg,lab:w[lg]},b:{h:W(w,lg),say:w[lg],l:lg,lab:w[lg]},key:w.en,w}));
  if(mode==='listen')return mwDraw(key,art,n).map(w=>({a:{h:`<span class="spk">${SPK}</span>`,say:w[lg],l:lg,lab:T({en:'sound',uz:'ovoz',ru:'звук',ar:'صوت'})},b:{h:PIC(w.p),say:'',l:lg,lab:w[lg]},key:w.en,w}));
  if(mode==='two'){const pool=bank.filter(w=>w[lg]!==w[l2]);return mwDraw(key+l2,pool,n).map(w=>({a:{h:W(w,lg)+(mwArt(w.p)?`<span class="rw">${pic(w.p)}</span>`:''),say:w[lg],l:lg,lab:w[lg]},b:{h:W(w,l2)+(mwArt(w.p)?`<span class="rw">${pic(w.p)}</span>`:''),say:w[l2],l:l2,lab:w[l2]},key:w.en,w,two:1}))}
  if(mode==='from'){const sel=[],used=new Set();shuffle(FROM).forEach(f=>{if(sel.length<n&&!used.has(f[0])&&!used.has(f[1])){used.add(f[0]);used.add(f[1]);sel.push(f)}});
   return sel.map(f=>({a:{h:PIC(f[0]),say:'',l:lg},b:{h:PIC(f[1]),say:'',l:lg},key:f[0]+f[1],sent:T(f[2])}))}
  if(mode==='arl'){const forms=tier(ctx,3)>=1,nc='اأدذرزو';let pool=abt().filter(x=>!forms||!nc.includes(x[0]));const seen=new Set();pool=shuffle(pool).filter(x=>{if(seen.has(x[2]))return false;seen.add(x[2]);return true});
   return mwDraw(key+forms,pool,n,x=>x[0]).map(x=>({a:{h:`<span class="ar" lang="ar" style="font-size:2.2em">${x[0]}</span>`,say:x[1],l:'ar',lab:x[2]},b:forms&&tier(ctx,3)===2?{h:`<span class="ar" lang="ar" style="font-size:2.2em">${x[0]}ـ</span>`,say:x[1],l:'ar',lab:x[2]}:{h:`<span class="ar" lang="ar" dir="rtl">${x[1]}</span><small>${esc(x[2])}</small>`,say:x[1],l:'ar',lab:x[2]},key:x[0]}))}
  if(mode==='isl'){const pool=mwIslamic();return mwDraw(key,pool,n).map(w=>({a:{h:PIC(w.p),say:w[lg],l:lg,lab:w[lg]},b:{h:W(w,lg),say:w[lg],l:lg,lab:w[lg]},key:w.en,w}))}
  return facts(n)}
 let flips,wrong,open,got,pairs,cards,turns;
 function fit(){const b=$('.mb',ctx.el);if(!b||!b.isConnected)return;const N=cards.length,gap=8;const top=b.getBoundingClientRect().top;
  const nav=$('#nav');const nr=nav&&!nav.hidden&&nav.offsetParent!==null?nav.getBoundingClientRect():null;const bottom=Math.min(innerHeight,nr&&nr.height?nr.top-6:innerHeight)-40;
  const Wd=b.parentElement.clientWidth,H=Math.max(160,bottom-top);let best=[4,60];
  for(let c=2;c<=Math.min(8,N);c++){const r=Math.ceil(N/c);const w=Math.floor(Math.min((Wd-(c-1)*gap)/c,((H-(r-1)*gap)/r)/1.25,170));if(w>best[1]||(w===best[1]&&c<best[0]))best=[c,w]}
  b.style.gridTemplateColumns=`repeat(${best[0]},var(--cw))`;b.style.setProperty('--cw',Math.max(56,best[1])+'px')}
 const onR=()=>{if(!ctx.el.isConnected){removeEventListener('resize',onR);return}fit()};addEventListener('resize',onR);
 const logWord=(w)=>{try{if(!w)return;const r=rec(p);r.vocab=r.vocab||{};const ls=mode==='two'?[lg,l2]:[lg];ls.forEach(l=>{const a=r.vocab[l]=r.vocab[l]||[];if(!a.includes(w[l])&&a.length<300)a.push(w[l])})}catch(e){}};
 function round(){flips=0;wrong=0;turns=0;open=[];got=0;const n=pairN();pairs=build(n);if(!pairs.length){ctx.el.innerHTML='<p class="fb bad">'+T({en:'No cards for this mode yet.',uz:'Bu rejim uchun kartalar hali yoʻq.',ru:'Для этого режима пока нет карточек.',ar:'لا توجد بطاقات لهذا النمط بعد.'})+'</p>';return}
  cards=shuffle(pairs.flatMap((pr,i)=>[{...pr.a,i},{...pr.b,i}]));
  const prompts={twin:{en:'Find the two same pictures',uz:'Ikkita bir xil rasmni top',ru:'Найди две одинаковые картинки',ar:'ابحث عن صورتين متشابهتين'},pw:{en:'Match each picture to its word',uz:'Har bir rasmni soʻzi bilan juftla',ru:'Соедини картинку со словом',ar:'طابق كل صورة مع كلمتها'},
   two:{en:`Match ${MW_LN[lg]} and ${MW_LN[l2]} words`,uz:`${MW_LN[lg]} va ${MW_LN[l2]} soʻzlarini juftla`,ru:`Соедини слова: ${MW_LN[lg]} и ${MW_LN[l2]}`,ar:`طابق كلمات ${MW_LN[lg]} و${MW_LN[l2]}`},
   listen:{en:'Listen, then find the matching picture',uz:'Tingla va mos rasmni top',ru:'Послушай и найди картинку',ar:'استمع ثم ابحث عن الصورة'},
   from:{en:'What comes from what? Match them',uz:'Nima nimadan? Juftla',ru:'Что из чего? Соедини',ar:'ماذا يأتي من ماذا؟ طابق'},
   arl:{en:tier(ctx,3)===2?'Match each letter to its joined form':'Match each letter to its name',uz:'Harfni nomi bilan juftla',ru:'Соедини букву с её названием',ar:'طابق الحرف مع اسمه'},
   isl:{en:'Match each picture to its word',uz:'Har bir rasmni soʻzi bilan juftla',ru:'Соедини картинку со словом',ar:'طابق كل صورة مع كلمتها'},
   num:{en:'Match each question to its answer',uz:'Misolni javobi bilan juftla',ru:'Соедини пример с ответом',ar:'طابق كل سؤال مع جوابه'}};
  const pr=T(['two','arl'].includes(mode)?prompts[mode]:MD[mode]||prompts[mode]);// the prompt is the mode's one-line explanation
  ctx.el.innerHTML=`${wgModes('memory',avail,mode,{desc:false})}
  ${mode==='two'?`<div class="mmodes" role="tablist"><span class="ml2"${langAttr()}>${esc(T({en:'Second language:',uz:'Ikkinchi til:',ru:'Второй язык:',ar:'اللغة الثانية:'}))}</span>${others.map(x=>`<button data-l2="${x}" class="${x===l2?'on':''}" role="tab" aria-selected="${x===l2}">${esc(MW_LN[x])}</button>`).join('')}</div>`:''}
  <div class="mtop"><p class="prompt">${esc(pr)}</p>${sayBtn(pr,lg,T({en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'}))}</div>
  <div class="mb">${cards.map((c,j)=>`<button class="mc" data-j="${j}" aria-label="${esc(T({en:'card',uz:'karta',ru:'карточка',ar:'بطاقة'}))} ${j+1}"><span class="in"><span class="bc"></span><span class="fc">${c.h}</span></span></button>`).join('')}</div>
  <p class="hint" id="fl">${esc(T({en:'Turns',uz:'Yurishlar',ru:'Ходы',ar:'المحاولات'}))}: 0</p>`;
  wgBind(ctx.el,'memory',mode,m=>{mode=m;p.memMode=mode;save();round()});
  $$('[data-l2]',ctx.el).forEach(b=>b.onclick=()=>{l2=b.dataset.l2;p.memL2=l2;save();sfx('tap');round()});
  fit();requestAnimationFrame(fit);
  if(pre)say(pr,lg);
  // Peek start for little ones (levels 1–5): all cards face-up for 3 s
  const btns=$$('.mc',ctx.el);let lock=false;
  if((ctx.lvl||1)<=5&&age<=7){lock=true;btns.forEach(b=>b.classList.add('up'));setTimeout(()=>{btns.forEach(b=>{if(!b.classList.contains('got'))b.classList.remove('up')});lock=false},3000)}
  const delay=L===0||age<=7?1300:900;
  btns.forEach(b=>b.onclick=()=>{if(lock||ctx.busy||open.length>=2||b.classList.contains('up')||b.classList.contains('got'))return;const c=cards[b.dataset.j];b.classList.add('up');b.setAttribute('aria-label',c.lab||plain(c.h));sfx('tap');if(c.say)say(c.say,c.l);open.push(b);
   if(open.length<2)return;flips++;turns++;$('#fl').textContent=T({en:'Turns',uz:'Yurishlar',ru:'Ходы',ar:'المحاولات'})+': '+flips;const[a,d]=open;
   if(cards[a.dataset.j].i===cards[d.dataset.j].i){const P0=pairs[c.i];setTimeout(()=>{a.classList.add('got');d.classList.add('got');sfx('good');open=[];got++;
     if(P0.sent)say(P0.sent,lg);else if(P0.w)say(P0.w[lg],lg);else if(c.say&&mode!=='num')say(c.say,c.l);logWord(P0.w);
     if(P0.sent){const h=$('#fl');if(h)h.textContent=P0.sent}
     if(got===pairs.length){const lim=pairs.length*(L===0?2.2:L===1?1.8:1.5);const perfect=wrong===0&&pairs.length>=4;
      ctx.win(perfect?T({en:'Perfect memory!',uz:'Ajoyib xotira!',ru:'Отличная память!',ar:'ذاكرة ممتازة!'}):T({en:'All pairs found!',uz:'Hamma juftlar topildi!',ru:'Все пары найдены!',ar:'وجدت كل الأزواج!'}),flips<=lim,round,mode==='num'?'number facts':mode==='arl'?'arabic letters':'memory and vocabulary')}},250)}
   else{wrong++;setTimeout(()=>{open.forEach(x=>{x.classList.remove('up');x.setAttribute('aria-label',T({en:'card',uz:'karta',ru:'карточка',ar:'بطاقة'}))});open=[];
     // Shuffle twist for teens at level 26+: two face-down cards swap places every 5 turns
     if((ctx.lvl||1)>=26&&age>=13&&turns%5===0){const free=btns.filter(x=>!x.classList.contains('got')&&!x.classList.contains('up'));if(free.length>=4){const[x,y]=shuffle(free);const jx=+x.dataset.j,jy=+y.dataset.j;[cards[jx],cards[jy]]=[cards[jy],cards[jx]];const fx=$('.fc',x),fy=$('.fc',y);[fx.innerHTML,fy.innerHTML]=[fy.innerHTML,fx.innerHTML];[x,y].forEach(z=>{z.classList.add('tw');setTimeout(()=>z.classList.remove('tw'),900)});sfx('whoosh')}}},delay)}})
 }
 round();
}});
