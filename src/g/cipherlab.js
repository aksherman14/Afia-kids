// Al-Kindi's Cipher Lab — Caesar wheel (lvl 1–10) → substitution with hints (11–20) → frequency analysis like al-Kindi (21–30).
// Messages are everyday sentences, proverbs and history facts only: never ayat, hadith, Allah's names or other sacred names/words.
// The cipher uses the 26-letter A–Z alphabet, so messages are in English for every interface language.
const CIPHERLAB_A=['MEET ME AT THE OLD GATE','THE DATES ARE SWEET','BRING WATER FOR THE CAMELS','THE CARAVAN LEAVES AT DAWN','PAPER CAME FROM SAMARKAND','READ ONE MORE PAGE','THE LIBRARY OPENS AT NINE','SHARE YOUR BREAD','PLANT A TREE TODAY','STARS GUIDE SAILORS AT NIGHT','KEEP YOUR PROMISE','WASH YOUR HANDS','HELP YOUR LITTLE SISTER','LOOK BEHIND THE BLUE DOOR','CODE IS LIKE A RECIPE','ASK BEFORE YOU BORROW','THANK THE BAKER','THE WELL IS FULL','SAY KIND WORDS','TIDY YOUR ROOM','THE MAP IS IN THE BOX','RIDE TO THE OASIS','FIND THE GREEN LANTERN','GOOD FRIENDS HELP EACH OTHER','PRACTICE MAKES PROGRESS','THE SUN SETS IN THE WEST','LEARN SOMETHING NEW','VISIT YOUR GRANDPARENTS','THE MARKET IS BUSY TODAY','COUNT THE STARS TONIGHT','FEED THE BIRDS','CLOSE THE GATE GENTLY','THE BREAD IS STILL WARM','MEET AT THE FOUNTAIN','BRING YOUR NOTEBOOK','THE RIVER IS COLD','PACK THE TENT','TURN LEFT AT THE TOWER','SAVE A LITTLE EVERY WEEK','WATER THE MINT PLANT'];
const CIPHERLAB_B=['PATIENCE IS THE KEY TO SOLVING ANY HARD PUZZLE','KNOWLEDGE GROWS WHEN YOU SHARE IT WITH OTHERS','THE HOUSE OF WISDOM IN BAGHDAD WAS FULL OF TRANSLATORS','AL KHWARIZMI GAVE HIS NAME TO THE WORD ALGORITHM','IBN AL HAYTHAM STUDIED HOW LIGHT ENTERS THE EYE','THE ASTROLABE HELPED TRAVELLERS FIND THE TIME BY THE STARS','A SMALL STEP EVERY DAY BUILDS A LONG ROAD','A DATE PALM CAN TAKE FIVE YEARS TO GIVE FRUIT','CHECK YOUR WORK BEFORE YOU HAND IT IN','THE BEST WAY TO LEARN CODE IS TO WRITE CODE','COMPUTERS FOLLOW INSTRUCTIONS EXACTLY AS THEY ARE WRITTEN','THE SILK ROAD LINKED CHINA WITH THE MEDITERRANEAN SEA','CAMELS CAN WALK FOR MANY DAYS WITHOUT DRINKING WATER','PAPER MAKING REACHED BAGHDAD FROM SAMARKAND','IBN BATTUTA TRAVELLED FOR ABOUT THIRTY YEARS','AL JAZARI DESIGNED CLEVER MACHINES AND WATER CLOCKS','MARYAM AL IJLIYA MADE ASTROLABES IN ALEPPO','A SECRET IS SAFE ONLY IF THE KEY IS SAFE','GOOD MANNERS COST NOTHING','AN HOUR OF PRACTICE BEATS A DAY OF WISHING','DO NOT LEAVE FOR TOMORROW WHAT YOU CAN DO TODAY','THE TEACHER OPENS THE DOOR BUT YOU MUST WALK THROUGH IT','STRONG PASSWORDS ARE LONG AND HARD TO GUESS','NEVER SHARE YOUR PASSWORD WITH STRANGERS ONLINE','THE NUMBER ZERO MADE BIG SUMS MUCH EASIER','SAMARKAND AND BUKHARA WERE GREAT CITIES OF LEARNING','ULUGH BEG BUILT AN OBSERVATORY IN SAMARKAND','AL BIRUNI MEASURED THE SIZE OF THE EARTH','IBN SINA WROTE A FAMOUS BOOK OF MEDICINE','A BUSY MARKET NEEDS HONEST SCALES'];
const CIPHERLAB_C=['AL KINDI LIVED IN BAGHDAD MORE THAN ONE THOUSAND YEARS AGO. HE WROTE THE EARLIEST KNOWN DESCRIPTION OF FREQUENCY ANALYSIS. HE NOTICED THAT IN ANY LONG TEXT SOME LETTERS APPEAR MUCH MORE OFTEN THAN OTHERS, SO A CODE BREAKER CAN COUNT THEM.',
 'THE HOUSE OF WISDOM IN BAGHDAD WAS A GREAT CENTRE OF LEARNING. SCHOLARS THERE TRANSLATED BOOKS FROM GREEK, PERSIAN AND INDIAN SOURCES INTO ARABIC, AND THEN WROTE NEW BOOKS ON MATHS, MEDICINE AND THE STARS.',
 'AL KHWARIZMI WAS A MATHEMATICIAN FROM KHWAREZM IN CENTRAL ASIA. HIS BOOK ON SOLVING EQUATIONS GAVE US THE WORD ALGEBRA, AND HIS NAME GAVE US THE WORD ALGORITHM, WHICH MEANS A CLEAR LIST OF STEPS.',
 'PAPER MAKING SPREAD FROM CHINA TO SAMARKAND AND THEN TO BAGHDAD. PAPER WAS CHEAPER THAN PARCHMENT, SO BOOKS BECAME EASIER TO COPY AND LIBRARIES GREW QUICKLY ACROSS THE MUSLIM WORLD.',
 'A CARAVAN COULD HAVE HUNDREDS OF CAMELS. TRADERS CARRIED SILK, SPICES, PAPER AND GLASS ALONG THE SILK ROAD AND RESTED AT INNS CALLED CARAVANSERAIS, WHERE TRAVELLERS AND ANIMALS COULD FIND WATER AND SHELTER.',
 'IBN AL HAYTHAM TESTED HIS IDEAS ABOUT LIGHT WITH CAREFUL EXPERIMENTS. HE SHOWED THAT WE SEE BECAUSE LIGHT TRAVELS FROM OBJECTS INTO OUR EYES. MANY PEOPLE CALL HIM A PIONEER OF THE SCIENTIFIC METHOD.',
 'ULUGH BEG WAS A RULER AND ASTRONOMER IN SAMARKAND. HE BUILT A GREAT OBSERVATORY THERE, AND HIS TEAM MEASURED THE POSITIONS OF ABOUT ONE THOUSAND STARS WITH AMAZING CARE.',
 'A GOOD PASSWORD IS LONG, EASY FOR YOU TO REMEMBER AND HARD FOR OTHERS TO GUESS. NEVER SHARE IT WITH ANYONE ONLINE, AND ASK A PARENT BEFORE YOU SIGN UP FOR ANY NEW WEBSITE OR GAME.',
 'TO BREAK A SUBSTITUTION CIPHER, COUNT EVERY LETTER IN THE MESSAGE. IN ENGLISH THE MOST COMMON LETTER IS USUALLY E, THEN T AND A. SHORT WORDS LIKE THE AND AND ALSO GIVE STRONG CLUES.',
 'AL JAZARI WAS AN ENGINEER WHO WROTE A FAMOUS BOOK OF INGENIOUS MACHINES. HE DESCRIBED WATER CLOCKS, PUMPS AND LOCKS, AND HE DREW CAREFUL PLANS SO THAT OTHERS COULD BUILD THEM TOO.',
 'AL BIRUNI WAS BORN IN KHWAREZM AND STUDIED MANY SUBJECTS. HE USED A MOUNTAIN AND THE HORIZON TO ESTIMATE THE SIZE OF THE EARTH, AND HIS ANSWER WAS VERY CLOSE TO THE TRUE VALUE.',
 'A PROGRAM IS A LIST OF INSTRUCTIONS FOR A COMPUTER. THE COMPUTER DOES EXACTLY WHAT THE PROGRAM SAYS, SO PROGRAMMERS TEST THEIR WORK OFTEN AND FIX EACH MISTAKE THEY FIND. THIS IS CALLED DEBUGGING.',
 'IBN BATTUTA LEFT TANGIER IN MOROCCO WHEN HE WAS TWENTY ONE. OVER ABOUT THIRTY YEARS HE TRAVELLED ACROSS AFRICA, ASIA AND EUROPE, AND LATER HE TOLD HIS STORY IN A FAMOUS BOOK OF TRAVELS.',
 'IBN SINA WAS BORN NEAR BUKHARA. AS A YOUNG MAN HE READ EVERY BOOK HE COULD FIND, AND HIS GREAT BOOK OF MEDICINE WAS STUDIED BY DOCTORS IN MANY COUNTRIES FOR HUNDREDS OF YEARS.',
 'THE ASTROLABE WAS A BRASS INSTRUMENT THAT MODELLED THE SKY. WITH IT A TRAVELLER COULD TELL THE TIME, MEASURE THE HEIGHT OF A STAR AND FIND DIRECTIONS. MUSLIM ASTRONOMERS IMPROVED IT AND WROTE MANY BOOKS ON HOW TO USE IT.',
 'FATIMA AL FIHRI FOUNDED A MOSQUE AND SCHOOL IN FEZ, MOROCCO, MORE THAN ONE THOUSAND ONE HUNDRED YEARS AGO. IT GREW INTO THE UNIVERSITY OF AL QARAWIYYIN, WHICH MANY CALL THE OLDEST UNIVERSITY STILL OPEN TODAY.',
 'AL ZAHRAWI WAS A SURGEON IN CORDOBA. HE WROTE A LARGE BOOK ON MEDICINE AND DREW MORE THAN TWO HUNDRED SURGICAL TOOLS, MANY OF WHICH HE DESIGNED HIMSELF, SO THAT OTHER DOCTORS COULD MAKE AND USE THEM.',
 'THE DIGITS WE USE TODAY CAME FROM INDIA AND SPREAD WEST THROUGH BOOKS WRITTEN IN ARABIC. A BOOK BY AL KHWARIZMI ON INDIAN NUMBERS HELPED PEOPLE IN EUROPE LEARN TO WRITE ANY NUMBER WITH JUST TEN DIGITS, INCLUDING ZERO.',
 'BINARY USES ONLY TWO DIGITS, ZERO AND ONE. EVERY PHOTO, BOOK AND MESSAGE ON A COMPUTER IS STORED AS A VERY LONG LIST OF ZEROS AND ONES. EIGHT OF THESE BITS TOGETHER ARE CALLED ONE BYTE.',
 'A NORIA IS A GREAT WOODEN WATER WHEEL. THE RIVER TURNS THE WHEEL, AND BUCKETS ON ITS RIM LIFT WATER UP INTO CHANNELS FOR TOWNS AND FIELDS. THE NORIAS OF HAMA IN SYRIA HAVE TURNED FOR HUNDREDS OF YEARS.',
 'QANATS ARE TUNNELS DUG UNDER THE GROUND TO CARRY WATER FROM THE HILLS TO TOWNS AND FARMS. UNDER THE GROUND THE WATER STAYS COOL AND DOES NOT DRY UP IN THE HOT SUN. SOME OLD QANATS IN IRAN ARE STILL USED TODAY.',
 'AL IDRISI MADE A FAMOUS MAP OF THE WORLD FOR A KING IN SICILY. HE COLLECTED REPORTS FROM MANY TRAVELLERS AND MERCHANTS, AND HE DREW HIS MAP WITH SOUTH AT THE TOP, AS MANY MAPMAKERS OF HIS TIME DID.',
 'A RECIPE AND A PROGRAM ARE ALIKE. BOTH LIST STEPS IN ORDER, BOTH CAN REPEAT A STEP MANY TIMES, AND BOTH CAN SAY WHAT TO DO WHEN SOMETHING HAPPENS, LIKE ADDING A LITTLE WATER IF THE DOUGH IS TOO DRY.',
 'TO KEEP AN ACCOUNT SAFE, USE A DIFFERENT PASSWORD FOR EACH WEBSITE AND ASK A PARENT TO TURN ON A SECOND CHECK. IF A MESSAGE ASKS FOR YOUR PASSWORD, DO NOT ANSWER IT. TELL AN ADULT YOU TRUST STRAIGHT AWAY.'];
const CIPHERLAB_EN={E:12.7,T:9.1,A:8.2,O:7.5,I:7.0,N:6.7,S:6.3,H:6.1,R:6.0,D:4.3,L:4.0,C:2.8,U:2.8,M:2.4,W:2.4,F:2.2,G:2.0,Y:2.0,P:1.9,B:1.5,V:1.0,K:.8,J:.15,X:.15,Q:.1,Z:.07};
const CIPHERLAB_AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const cipherlab_shift=(s,k)=>s.replace(/[A-Z]/g,c=>CIPHERLAB_AZ[(c.charCodeAt(0)-65+k+260)%26]);
G('cipherlab',{title:"Al-Kindi's Cipher Lab",subj:'Coding',ages:[8,18],
 desc:'Turn the Caesar wheel, crack substitution codes and break ciphers with letter counts, as al-Kindi did in Baghdad.',
 t4:{en:"Al-Kindi's Cipher Lab",uz:'Al-Kindiyning shifr laboratoriyasi',ru:'Шифровальная лаборатория аль-Кинди',ar:'مختبر الكندي للتشفير'},
 d4:{en:'Turn the Caesar wheel, crack substitution codes and break ciphers with letter counts, as al-Kindi did in Baghdad.',uz:'Sezar gʻildiragini aylantiring, almashtirish shifrlarini oching va harflarni sanab shifrni buzing — al-Kindiy Bagʻdodda qilganidek.',ru:'Крути колесо Цезаря, разгадывай шифры замены и взламывай их подсчётом букв, как аль-Кинди в Багдаде.',ar:'أدر عجلة قيصر، وحلّ شيفرات الاستبدال، واكسرها بعدّ الحروف كما فعل الكندي في بغداد.'},
 run(ctx){
 css('ckcss',`.ck{max-width:980px;margin:0 auto}.ck .tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:8px}.ck .tabs .on{background:var(--pri);color:var(--onpri)}
 .ck .lay{display:grid;gap:12px}@media(min-width:760px){.ck .lay.two{grid-template-columns:minmax(260px,360px) 1fr;align-items:start}}
 .ck .wheel{width:100%;max-width:340px;display:block;margin:0 auto;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}
 .ck .msg{font:800 clamp(18px,4.6vw,26px)/1.5 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.12em;text-align:center;direction:ltr;padding:12px;border-radius:14px;background:#22302B;color:#F3E3B5;word-break:break-word}
 .ck .msg.pl{background:var(--soft);color:var(--ink)}.ck .msg i{font-style:normal;opacity:.45}
 .ck .ans{width:100%;box-sizing:border-box;min-height:52px;font:800 18px ui-monospace,Menlo,monospace;letter-spacing:.1em;text-transform:uppercase;text-align:center;border-radius:14px;border:2px solid var(--line);direction:ltr}
 .ck .crypt{display:flex;flex-wrap:wrap;gap:12px 16px;direction:ltr;justify-content:center;padding:10px;border-radius:14px;background:var(--card);border:2px solid var(--line)}
 .ck .wd{display:flex;gap:2px}.ck .cl{display:flex;flex-direction:column;align-items:center;gap:2px;width:30px}.ck .cl b{font:800 15px ui-monospace,Menlo,monospace;color:var(--brass)}
 .ck .cl input{width:30px;height:38px;padding:0;text-align:center;font:800 18px ui-monospace,Menlo,monospace;text-transform:uppercase;border:0;border-bottom:3px solid var(--pri);background:var(--soft);border-radius:6px 6px 0 0;color:var(--ink)}
 .ck .cl input.hl{background:#F6E6B8}.ck .cl input.lk{background:var(--okbg);color:var(--ok);border-color:var(--ok)}.ck .cl input.no{background:var(--badbg);border-color:var(--bad)}.ck .cl input.dup{border-color:#D08A1E;background:#FBE9CF}
 .ck .cl.pn{width:auto;justify-content:flex-end;font:800 18px ui-monospace,monospace;padding-bottom:6px}
 .ck .freq{display:flex;align-items:flex-end;gap:2px;height:120px;padding:6px 4px 0;direction:ltr;border-radius:12px;background:var(--soft);overflow-x:auto}
 .ck .freq div{flex:1;min-width:16px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;font:700 11px ui-monospace,monospace}
 .ck .freq span{display:block;width:100%;background:var(--pri);border-radius:4px 4px 0 0}.ck .freq.en span{background:var(--brass)}.ck .freq div.hl span{background:#D08A1E}
 .ck .kind{padding:10px 12px;border-radius:14px;background:var(--soft);font-size:15px}.ck .note{font-size:13px;color:var(--mut);text-align:center}
 .ck .spin{display:flex;gap:10px;justify-content:center;align-items:center;margin:6px 0}.ck .spin b{font-size:22px;min-width:110px;text-align:center}.ck .spin .btn{min-width:56px;min-height:52px;font-size:22px}`);
 const T=(en,uz,ru,ar)=>L4({en,uz,ru,ar}),lg=curLang(),AR=lg==='ar',p=ctx.p,age=+p.age||0;
 const listen=t=>sayBtn(String(t).replace(/<[^>]+>/g,''),lg,T('Listen','Tinglash','Слушать','استمع'));
 const TR=tier(ctx,3);
 const KINDI=T('Al-Kindi (about 801–873) was a scholar of Baghdad. His book on deciphering secret messages has the earliest known description of frequency analysis: count the letters, then match the most common ones to the most common letters of the language.',
  'Al-Kindiy (taxm. 801–873) Bagʻdod olimi edi. Uning maxfiy xabarlarni ochish haqidagi kitobida chastota tahlilining eng qadimgi maʼlum tavsifi bor: harflarni sanang, keyin eng koʻp uchraydiganlarini tildagi eng koʻp uchraydigan harflarga moslang.',
  'Аль-Кинди (около 801–873) — учёный из Багдада. В его книге о разгадке тайных посланий — самое раннее известное описание частотного анализа: посчитай буквы и сопоставь самые частые с самыми частыми буквами языка.',
  'الكندي (نحو 801–873م) عالم من بغداد. في رسالته في استخراج المعمّى أقدم وصف معروف لتحليل التكرار: عُدّ الحروف ثم طابق أكثرها تكرارًا مع أكثر حروف اللغة شيوعًا.');
 const ENNOTE=lg!=='en'?`<p class="note">${T('','Xabarlar ingliz tilida — shifr A–Z alifbosidan foydalanadi.','Сообщения на английском — шифр использует алфавит A–Z.','الرسائل بالإنجليزية لأن الشيفرة تستخدم الأبجدية A–Z.')}</p>`:'';
 let mode='play',stage,task,attempts=0,hints=0,shift=0,typed='',map={},locked=new Set(),key=null,msg='',cipher='',sel=null,sbKey=3,sbText='';
 const ac=new AbortController();const alive=()=>{if(!ctx.el.isConnected){ac.abort();return false}return true};
 const bank=(arr,tag)=>{const s=p.ckSeen=p.ckSeen||{};s[tag]=((s[tag]||0)+1+Math.floor(Math.random()*3))%arr.length;return arr[s[tag]]};
 function setup(){stage=mode==='play'?TR:mode==='free'?-1:+mode.slice(1);attempts=0;hints=0;typed='';map={};locked=new Set();sel=null;
  const lv=Math.max(1,Math.min(30,ctx.lvl||1));
  if(stage===0){const sub=mode==='play'?Math.min(2,Math.floor((lv-1)/3.34)):2;task=sub;
   const words=bank(CIPHERLAB_A,'a');const ws=words.split(' ').filter(w=>w.length>=3&&w.length<=7);msg=sub===1?(lv>=5&&words.length<=16?words:(ws.length?ws.sort((a,b)=>b.length-a.length)[0]:words)):words;
   key=rnd(1,25);if(lv<=2&&mode==='play')key=rnd(1,5);cipher=cipherlab_shift(msg,key);shift=sub===2?0:key}
  else if(stage>=1){msg=stage===1?bank(CIPHERLAB_B,'b'):bank(CIPHERLAB_C,'c');
   let perm;do{perm=shuffle(CIPHERLAB_AZ.split(''))}while(perm.some((c,i)=>c===CIPHERLAB_AZ[i]));key={};CIPHERLAB_AZ.split('').forEach((c,i)=>key[c]=perm[i]);
   cipher=msg.replace(/[A-Z]/g,c=>key[c]);
   const inv={};Object.entries(key).forEach(([a,b])=>inv[b]=a);key.inv=inv;
   const used=[...new Set(cipher.replace(/[^A-Z]/g,''))];
   const lvIn=mode==='play'?(lv-1)%10:5;// 0..9 inside the tier
   let nh=stage===1?Math.max(3,8-Math.floor(lvIn/2)):Math.max(0,3-Math.floor(lvIn/3));if(stage===2&&age<13)nh=Math.max(nh,2);
   const freq={};for(const c of cipher)if(/[A-Z]/.test(c))freq[c]=(freq[c]||0)+1;
   const order=used.sort((a,b)=>freq[a]-freq[b]);// reveal the rarer letters first: the child still does the real work
   const pickH=stage===1?shuffle(order.slice()).slice(0,nh):order.slice(0,nh);pickH.forEach(c=>{map[c]=inv[c];locked.add(c)})}
  draw()}
 const tabs=()=>{const t=[['play',T('Next code','Keyingi shifr','Следующий шифр','الشيفرة التالية')]];if(TR>=1)t.push(['s0',T('Caesar wheel','Sezar gʻildiragi','Колесо Цезаря','عجلة قيصر')]);if(TR>=2)t.push(['s1',T('Substitution','Almashtirish','Замена','الاستبدال')]);t.push(['free',T('Make a secret','Sir yaratish','Создай шифр','اصنع سرًّا')]);
  const MD={play:T('A new secret message at your level.','Darajangizga mos yangi maxfiy xabar.','Новое тайное послание по твоему уровню.','رسالة سرية جديدة تناسب مستواك.'),s0:T('Practise the Caesar wheel: every letter moves by the same key.','Sezar gʻildiragini mashq qiling: har bir harf bir xil kalitga siljiydi.','Тренируй колесо Цезаря: каждая буква сдвигается на один и тот же ключ.','تدرّب على عجلة قيصر: كل حرف يتحرك بالمفتاح نفسه.'),s1:T('Each letter is swapped for a different one. Use the clues to find them.','Har bir harf boshqasiga almashtirilgan. Ishoralar yordamida toping.','Каждая буква заменена другой. Найди их по подсказкам.','كل حرف استُبدل بحرف آخر. استخدم الأدلة لتجدها.'),free:T('Write your own message and turn it into a secret code.','Oʻz xabaringizni yozing va uni maxfiy kodga aylantiring.','Напиши своё послание и преврати его в шифр.','اكتب رسالتك وحوّلها إلى شيفرة سرية.')};
  return `<div class="tabs">${t.map(([k,l])=>`<button class="btn sm ${mode===k?'on':''}" data-mode="${k}" aria-pressed="${mode===k}">${l}</button>`).join('')}</div>${MD[mode]?`<p class="cpmd" style="text-align:center;font-size:14px;color:var(--mut);margin:0 auto 6px;max-width:520px">${MD[mode]}</p>`:''}`};
 // ---------- Caesar wheel (SVG): outer ring = plain letters, inner ring = secret letters, turned by the key ----------
 function wheel(k){const R1=150,R2=112,cx=170,cy=170;let s=`<svg class="wheel" id="wh" viewBox="0 0 340 340" role="img" aria-label="${T('Caesar wheel, key','Sezar gʻildiragi, kalit','Колесо Цезаря, ключ','عجلة قيصر، المفتاح')} ${k}">
  <circle cx="${cx}" cy="${cy}" r="168" fill="#F3E3B5" stroke="#B8924A" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="131" fill="#22302B"/><circle cx="${cx}" cy="${cy}" r="88" fill="#2E4A40" stroke="#B8924A" stroke-width="2"/>`;
  for(let i=0;i<26;i++){const a=(i/26)*2*Math.PI-Math.PI/2,x=cx+Math.cos(a)*R1,y=cy+Math.sin(a)*R1,x2=cx+Math.cos(a)*R2,y2=cy+Math.sin(a)*R2,rot=i*360/26;
   s+=`<text x="${x}" y="${y}" transform="rotate(${rot} ${x} ${y})" text-anchor="middle" dominant-baseline="central" font-size="19" font-weight="800" fill="#22302B" font-family="ui-monospace,Menlo,monospace">${CIPHERLAB_AZ[i]}</text>
   <text x="${x2}" y="${y2}" transform="rotate(${rot} ${x2} ${y2})" text-anchor="middle" dominant-baseline="central" font-size="18" font-weight="800" fill="#F3E3B5" font-family="ui-monospace,Menlo,monospace">${CIPHERLAB_AZ[(i+k)%26]}</text>`;
   s+=`<line x1="${cx+Math.cos(a+Math.PI/26)*168}" y1="${cy+Math.sin(a+Math.PI/26)*168}" x2="${cx+Math.cos(a+Math.PI/26)*131}" y2="${cy+Math.sin(a+Math.PI/26)*131}" stroke="#B8924A" stroke-width="1"/>`}
  // eight-point star in the hub (geometric only)
  const st=[];for(let i=0;i<16;i++){const r=i%2?30:56,a=i*Math.PI/8-Math.PI/2;st.push(`${cx+Math.cos(a)*r},${cy+Math.sin(a)*r}`)}
  s+=`<polygon points="${st.join(' ')}" fill="#B8924A" opacity=".9"/><text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central" font-size="30" font-weight="900" fill="#22302B">${k}</text></svg>`;return s}
 function bindWheel(onTurn){const w=$('#wh',ctx.el);if(!w)return;let a0=null,k0=0;
  const ang=e=>{const r=w.getBoundingClientRect();return Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))};
  w.onpointerdown=e=>{a0=ang(e);k0=shift;w.setPointerCapture(e.pointerId)};
  w.onpointermove=e=>{if(a0==null)return;let d=ang(e)-a0;const k=((k0-Math.round(d/(2*Math.PI/26)))%26+26)%26;if(k!==shift){shift=k;sfx('tap');onTurn()}};
  w.onpointerup=w.onpointercancel=()=>{a0=null}}
 const fb=(t,ok)=>{const f=$('#fb',ctx.el);if(f){f.className='fb '+(ok?'ok':'bad');f.textContent=t}};
 const clean=s=>String(s||'').toUpperCase().replace(/[^A-Z]/g,'');
 function draw(){if(mode==='free')return drawFree();if(stage===0)return drawCaesar();drawSub()}
 function drawCaesar(){
  const pr=task===0?T(`The key is ${key}. Find each secret letter on the dark inner ring and read the letter above it. Type the message.`,`Kalit — ${key}. Har bir maxfiy harfni ichki qora halqadan toping va ustidagi harfni oʻqing. Xabarni yozing.`,`Ключ — ${key}. Найди каждую тайную букву на тёмном внутреннем кольце и прочитай букву над ней. Напиши сообщение.`,`المفتاح ${key}. ابحث عن كل حرف سري في الحلقة الداخلية الداكنة واقرأ الحرف الذي فوقه، ثم اكتب الرسالة.`)
   :task===1?T(`Make a secret! With key ${key}, find each letter on the outer ring and write the letter under it.`,`Sir yarating! ${key}-kalit bilan har bir harfni tashqi halqadan toping va ostidagi harfni yozing.`,`Создай тайну! С ключом ${key} найди каждую букву на внешнем кольце и напиши букву под ней.`,`اصنع سرًّا! بالمفتاح ${key} ابحث عن كل حرف في الحلقة الخارجية واكتب الحرف الذي تحته.`)
   :T('Nobody told you the key! Turn the wheel until the message makes sense, then press Submit.','Kalitni hech kim aytmadi! Xabar maʼnoli boʻlguncha gʻildirakni aylantiring, soʻng Javob berishni bosing.','Ключ никто не сказал! Крути колесо, пока сообщение не станет понятным, затем нажми «Ответить».','لم يخبرك أحد بالمفتاح! أدر العجلة حتى تصبح الرسالة مفهومة ثم اضغط إرسال.');
  const shown=task===1?msg:cipher;
  ctx.el.innerHTML=`<div class="ck" ${AR?'dir="rtl" lang="ar"':''}>${tabs()}<p class="prompt" style="font-size:16px">${pr} ${listen(pr)}</p>${ENNOTE}
  <div class="lay two"><div>${wheel(shift)}<div class="spin"><button class="btn" id="kl" aria-label="${T('Turn back','Orqaga aylantirish','Повернуть назад','أدر للخلف')}">◀</button><b>${T('Key','Kalit','Ключ','المفتاح')} ${shift}</b><button class="btn" id="kr" aria-label="${T('Turn forward','Oldinga aylantirish','Повернуть вперёд','أدر للأمام')}">▶</button></div>
   <p class="note">${T('Drag the wheel or use the arrows.','Gʻildirakni suring yoki strelkalardan foydalaning.','Крути колесо пальцем или стрелками.','اسحب العجلة أو استخدم الأسهم.')}</p></div>
  <div><p class="hint">${task===1?T('Message','Xabar','Сообщение','الرسالة'):T('Secret message','Maxfiy xabar','Тайное сообщение','الرسالة السرية')}</p><div class="msg ${task===1?'pl':''}">${esc(shown)}</div>
   ${task===2?`<p class="hint">${T('With this key it reads:','Bu kalit bilan shunday oʻqiladi:','С этим ключом получается:','بهذا المفتاح تُقرأ:')}</p><div class="msg pl" id="pv">${esc(cipherlab_shift(cipher,-shift))}</div>`
    :`<p class="hint">${task===1?T('Your secret code','Sizning maxfiy kodingiz','Твой тайный код','شيفرتك السرية'):T('Your answer','Javobingiz','Твой ответ','جوابك')}</p><input class="ans" id="an" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(typed)}">`}
   <div class="row" style="justify-content:center;margin-top:10px"><button class="btn pri" id="sub">${T('Submit','Javob berish','Ответить','إرسال')}</button></div><div class="fb" id="fb" style="text-align:center" aria-live="polite"></div>
   <div class="kind">🔐 ${T('Julius Caesar shifted every letter by the same number. That number is the key.','Yuliy Sezar har bir harfni bir xil songa siljitgan. Oʻsha son — kalit.','Юлий Цезарь сдвигал каждую букву на одно и то же число. Это число и есть ключ.','كان يوليوس قيصر يزيح كل حرف بالعدد نفسه، وهذا العدد هو المفتاح.')}</div></div></div></div>`;
  const turn=()=>{const w=$('#wh',ctx.el);if(w)w.outerHTML=wheel(shift);bindWheel(turn);const b=$('.spin b',ctx.el);if(b)b.textContent=`${T('Key','Kalit','Ключ','المفتاح')} ${shift}`;const pv=$('#pv',ctx.el);if(pv)pv.textContent=cipherlab_shift(cipher,-shift)};
  bindWheel(turn);$('#kl',ctx.el).onclick=()=>{shift=(shift+25)%26;sfx('tap');turn()};$('#kr',ctx.el).onclick=()=>{shift=(shift+1)%26;sfx('tap');turn()};
  const an=$('#an',ctx.el);if(an)an.oninput=()=>{typed=an.value};
  bindTabs();
  $('#sub',ctx.el).onclick=()=>{attempts++;let ok;
   if(task===2)ok=shift===key;else{const want=clean(task===1?cipher:msg);if(!clean(typed))return fb(T('Type your answer first.','Avval javobni yozing.','Сначала напиши ответ.','اكتب جوابك أولًا.'));ok=clean(typed)===want}
   if(ok){sfx('win');solved(task===1?T(`Secret made: ${cipher}`,`Sir tayyor: ${cipher}`,`Шифр готов: ${cipher}`,`السر جاهز: ${cipher}`):T('Message decoded!','Xabar ochildi!','Сообщение расшифровано!','فُكّت الرسالة!'),'caesar');return}
   sfx('bad');if(task===2)return fb(T('That key still gives nonsense. Keep turning.','Bu kalit hali maʼnosiz matn beradi. Aylantirishda davom eting.','С этим ключом пока бессмыслица. Крути дальше.','هذا المفتاح ما زال يعطي كلامًا بلا معنى. واصل الإدارة.'));
   const want=clean(task===1?cipher:msg),got=clean(typed);let right=0;for(let i=0;i<want.length;i++)if(got[i]===want[i])right++;
   fb(T(`${right} of ${want.length} letters are right. Check the others on the wheel.`,`${want.length} tadan ${right} ta harf toʻgʻri. Qolganlarini gʻildirakda tekshiring.`,`Верно ${right} из ${want.length} букв. Проверь остальные по колесу.`,`${right} من ${want.length} حروف صحيحة. راجع الباقي على العجلة.`))}}
 function bindTabs(){$$('[data-mode]',ctx.el).forEach(b=>b.onclick=()=>{if(b.dataset.mode===mode)return;mode=b.dataset.mode;sfx('tap');setup()})}
 // ---------- substitution / frequency ----------
 function drawSub(){const freq={};let total=0;for(const c of cipher)if(/[A-Z]/.test(c)){freq[c]=(freq[c]||0)+1;total++}
  const pr=stage===1?T('Each secret letter always stands for the same real letter. Some are given. Type a letter under a secret letter and it fills in everywhere.','Har bir maxfiy harf doim bir xil haqiqiy harfni bildiradi. Baʼzilari berilgan. Maxfiy harf ostiga harf yozing — u hamma joyda toʻladi.','Каждая тайная буква всегда означает одну и ту же настоящую букву. Некоторые уже даны. Впиши букву под тайной — она заполнится везде.','كل حرف سري يرمز دائمًا إلى الحرف الحقيقي نفسه، وبعضها معطى. اكتب حرفًا تحت الحرف السري فيمتلئ في كل مكان.')
   :T('Break the code like al-Kindi: the bar chart counts every secret letter. The most common ones are probably E, T, A, O. Short words help too.','Al-Kindiy kabi shifrni buzing: diagramma har bir maxfiy harfni sanaydi. Eng koʻp uchraydiganlari ehtimol E, T, A, O. Qisqa soʻzlar ham yordam beradi.','Взломай шифр как аль-Кинди: диаграмма считает каждую тайную букву. Самые частые — скорее всего E, T, A, O. Короткие слова тоже помогут.','اكسر الشيفرة مثل الكندي: يعدّ المخطط كل حرف سري. الأكثر تكرارًا غالبًا E وT وA وO، والكلمات القصيرة تساعد أيضًا.');
  const used=new Set(cipher.replace(/[^A-Z]/g,''));const dup={};Object.entries(map).forEach(([c,v])=>{if(v&&used.has(c))(dup[v]=dup[v]||[]).push(c)});
  const words=cipher.split(' ');
  const cr=words.map(w=>`<div class="wd">${[...w].map(c=>/[A-Z]/.test(c)?`<div class="cl"><input data-c="${c}" maxlength="1" value="${esc(map[c]||'')}" class="${locked.has(c)?'lk':''} ${sel===c?'hl':''} ${map[c]&&dup[map[c]]&&dup[map[c]].length>1?'dup':''}" ${locked.has(c)?'readonly':''} aria-label="${T('Secret letter','Maxfiy harf','Тайная буква','الحرف السري')} ${c}" autocomplete="off" autocapitalize="characters"><b>${c}</b></div>`:`<div class="cl pn">${esc(c)}</div>`).join('')}</div>`).join('');
  const bars=stage!==2?'':`<p class="hint">${T('Letter counts in the secret message','Maxfiy xabardagi harflar soni','Сколько раз встречается каждая тайная буква','عدد مرات ظهور كل حرف سري')}</p>
   <div class="freq" aria-hidden="true">${Object.keys(freq).sort((a,b)=>freq[b]-freq[a]).map(c=>`<div class="${sel===c?'hl':''}" data-f="${c}"><small>${freq[c]}</small><span style="height:${Math.round(freq[c]/Math.max(...Object.values(freq))*80)}px"></span>${c}${map[c]?`<small style="color:var(--ok)">${map[c]}</small>`:''}</div>`).join('')}</div>
   <p class="hint">${T('Most common letters in English','Ingliz tilida eng koʻp uchraydigan harflar','Самые частые буквы в английском','أكثر الحروف شيوعًا في الإنجليزية')}</p>
   <div class="freq en" aria-hidden="true" style="height:80px">${Object.entries(CIPHERLAB_EN).slice(0,14).map(([c,v])=>`<div><span style="height:${Math.round(v/12.7*50)}px"></span>${c}</div>`).join('')}</div>
   <div class="kind" style="margin-top:8px">📜 ${KINDI}</div>`;
  ctx.el.innerHTML=`<div class="ck" ${AR?'dir="rtl" lang="ar"':''}>${tabs()}<p class="prompt" style="font-size:16px">${pr} ${listen(pr)}</p>${ENNOTE}
   ${stage===2?bars:''}<div class="crypt" id="cr" style="margin-top:8px">${cr}</div>
   <div class="row" style="justify-content:center;margin-top:10px"><button class="btn" id="hn">💡 ${T('Reveal a letter','Bitta harfni ochish','Открыть букву','اكشف حرفًا')}</button><button class="btn" id="cl">${T('Clear','Tozalash','Очистить','امسح')}</button><button class="btn pri" id="sub">${T('Check','Tekshirish','Проверить','تحقّق')}</button></div>
   <div class="fb" id="fb" style="text-align:center" aria-live="polite"></div>
   <p class="note">${T('An orange box means you used the same letter twice — each real letter has only one secret letter.','Toʻq sariq katak — bir harfni ikki marta ishlatgansiz; har bir haqiqiy harfning faqat bitta maxfiy harfi bor.','Оранжевая клетка — ты использовал одну букву дважды; у каждой настоящей буквы только одна тайная.','المربع البرتقالي يعني أنك استخدمت الحرف نفسه مرتين؛ لكل حرف حقيقي حرف سري واحد فقط.')}</p></div>`;
  bindTabs();
  $$('#cr input',ctx.el).forEach(inp=>{const c=inp.dataset.c;
   inp.onfocus=()=>{if(sel!==c){sel=c;$$('#cr input',ctx.el).forEach(x=>x.classList.toggle('hl',x.dataset.c===c));$$('.freq [data-f]',ctx.el).forEach(x=>x.classList.toggle('hl',x.dataset.f===c))}};
   inp.oninput=()=>{if(locked.has(c))return;const v=clean(inp.value).slice(-1);map[c]=v;sfx('tap');
    const all=$$('#cr input',ctx.el);all.forEach(x=>{if(x.dataset.c===c)x.value=v;x.classList.remove('no')});
    const u=new Set(cipher.replace(/[^A-Z]/g,'')),dd={};Object.entries(map).forEach(([k,w])=>{if(w&&u.has(k))(dd[w]=dd[w]||[]).push(k)});all.forEach(x=>x.classList.toggle('dup',!!(map[x.dataset.c]&&dd[map[x.dataset.c]].length>1)));
    if(v){const i=all.indexOf(inp);const nx=all.slice(i+1).concat(all.slice(0,i)).find(x=>!x.value&&!locked.has(x.dataset.c));if(nx)nx.focus()}
    const fr=$(`.freq [data-f="${c}"]`,ctx.el);if(fr){const sm=fr.querySelectorAll('small');if(sm[1])sm[1].textContent=v;else if(v)fr.insertAdjacentHTML('beforeend',`<small style="color:var(--ok)">${v}</small>`)}}});
  $('#hn',ctx.el).onclick=()=>{const left=[...new Set(cipher.replace(/[^A-Z]/g,''))].filter(c=>map[c]!==key.inv[c]);if(!left.length)return;
   const freqL=left.sort((a,b)=>(freq[b]||0)-(freq[a]||0));const c=freqL[0];map[c]=key.inv[c];locked.add(c);hints++;sfx('pop');drawSub()};
  $('#cl',ctx.el).onclick=()=>{Object.keys(map).forEach(c=>{if(!locked.has(c))delete map[c]});sfx('whoosh');drawSub()};
  $('#sub',ctx.el).onclick=()=>{const u=[...new Set(cipher.replace(/[^A-Z]/g,''))];if(u.some(c=>!map[c]))return fb(T('Fill in every letter first.','Avval hamma harflarni toʻldiring.','Сначала заполни все буквы.','املأ كل الحروف أولًا.'));
   attempts++;const bad=u.filter(c=>map[c]!==key.inv[c]);
   if(!bad.length){sfx('win');$$('#cr input',ctx.el).forEach(x=>x.classList.add('lk'));return solved(stage===1?T('Code cracked!','Shifr ochildi!','Шифр взломан!','كُسرت الشيفرة!'):T('You broke the cipher, just as al-Kindi taught!','Al-Kindiy oʻrgatganidek, shifrni buzdingiz!','Ты взломал шифр, как учил аль-Кинди!','كسرت الشيفرة كما علّم الكندي!'),stage===1?'substitution':'frequency')}
   sfx('bad');$$('#cr input',ctx.el).forEach(x=>x.classList.toggle('no',bad.includes(x.dataset.c)));
   fb(T(`${u.length-bad.length} of ${u.length} letters are right. The red ones need another look.`,`${u.length} tadan ${u.length-bad.length} ta harf toʻgʻri. Qizillarini qayta koʻring.`,`Верно ${u.length-bad.length} из ${u.length} букв. Красные проверь ещё раз.`,`${u.length-bad.length} من ${u.length} حروف صحيحة. أعد النظر في الحمراء.`))}}
 function solved(title,skill){const tail=`<div class="msg pl" style="margin-top:8px">${esc(msg)}</div><div class="row" style="justify-content:center">${sayBtn(msg.toLowerCase(),'en',T('Read it to me','Menga oʻqib ber','Прочитай мне','اقرأها لي'))}</div>`;
  const f=$('#fb',ctx.el);if(f){f.className='fb ok';f.textContent=title;f.insertAdjacentHTML('afterend',tail)}
  const first=attempts===1&&hints===0;
  if(mode!=='play'){ctx.play(skill);setTimeout(()=>{if(!alive())return;const b=document.createElement('div');b.className='row';b.style.justifyContent='center';b.innerHTML=`<button class="btn pri">${T('Next code','Keyingi shifr','Следующий шифр','الشيفرة التالية')}</button>`;b.firstChild.onclick=setup;const fb2=$('#fb',ctx.el);fb2&&fb2.parentNode.insertBefore(b,fb2.nextSibling.nextSibling)},300);return}
  setTimeout(()=>{if(alive())ctx.win(title+' — '+msg.slice(0,60)+(msg.length>60?'…':''),first,setup,skill)},1400)}
 // ---------- sandbox: make your own Caesar secret ----------
 function drawFree(){ctx.el.innerHTML=`<div class="ck" ${AR?'dir="rtl" lang="ar"':''}>${tabs()}
  <p class="prompt" style="font-size:16px">${T('Write a message for a friend, choose a key, and share the secret code. Use everyday messages — not ayat or the names of Allah.','Doʻstingizga xabar yozing, kalit tanlang va maxfiy kodni ulashing. Oddiy xabarlardan foydalaning — oyatlar yoki Allohning ismlaridan emas.','Напиши сообщение другу, выбери ключ и поделись шифром. Используй обычные фразы — не аяты и не имена Аллаха.','اكتب رسالة لصديقك واختر مفتاحًا وشارك الشيفرة. استخدم رسائل يومية — لا آيات ولا أسماء الله.')}</p>
  <div class="lay two"><div>${wheel(sbKey)}<div class="spin"><button class="btn" id="kl">◀</button><b>${T('Key','Kalit','Ключ','المفتاح')} ${sbKey}</b><button class="btn" id="kr">▶</button></div></div>
  <div><input class="ans" id="fm" maxlength="80" placeholder="MEET ME AT THE PARK" value="${esc(sbText)}" autocomplete="off"><p class="hint">${T('Secret code','Maxfiy kod','Тайный код','الشيفرة السرية')}</p><div class="msg" id="fo">${esc(cipherlab_shift(sbText.toUpperCase(),sbKey))||'&nbsp;'}</div>
  <p class="note">${T('Your friend turns their wheel back by the same key to read it.','Doʻstingiz oʻqish uchun gʻildiragini shu kalitga teskari aylantiradi.','Друг повернёт своё колесо назад на тот же ключ, чтобы прочитать.','يدير صديقك عجلته للخلف بالمفتاح نفسه ليقرأها.')}</p></div></div></div>`;
  bindTabs();shift=sbKey;const upd=()=>{sbKey=shift;$('#fo',ctx.el).textContent=cipherlab_shift(sbText.toUpperCase(),sbKey);const w=$('#wh',ctx.el);if(w)w.outerHTML=wheel(sbKey);bindWheel(upd);$('.spin b',ctx.el).textContent=`${T('Key','Kalit','Ключ','المفتاح')} ${sbKey}`};
  bindWheel(upd);$('#kl',ctx.el).onclick=()=>{shift=(shift+25)%26;sfx('tap');upd()};$('#kr',ctx.el).onclick=()=>{shift=(shift+1)%26;sfx('tap');upd()};
  let logged=false;$('#fm',ctx.el).oninput=e=>{sbText=e.target.value;$('#fo',ctx.el).textContent=cipherlab_shift(sbText.toUpperCase(),sbKey);if(!logged&&sbText.length>8){logged=true;ctx.play('caesar')}}}
 setup();
}});
