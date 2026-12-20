// Sign Language (World languages, ages 2–18) — American Sign Language (ASL). Content + licences: content/signs.js; images: art-signs/.
// 2–5: everyday "baby signs" (see the sign, hear the word, do it with me, gentle 2-choice "which one is this sign?"), count 1–5 on fingers.
// 6–9: fingerspelling A–Z (tap-to-hear grid), numbers 1–10, spell your name, sign↔letter quizzes, 3-letter words, everyday signs, Leitner review.
// 10–18: read fingerspelled words flashed at speed (tier = faster + longer), 31 common signs/phrases, Deaf culture & etiquette, review.
// Every word, letter, number and instruction is spoken with say(text,'en'). Movement signs are taught in words, never with invented drawings.
G('signs',{title:'Sign Language',subj:'World languages',ages:[2,18],langs:'ASL',
 desc:'Learn American Sign Language: everyday signs, the finger alphabet, numbers and Deaf culture.',
 t4:{en:'Sign Language',uz:'Imo-ishora tili',ru:'Язык жестов',ar:'لغة الإشارة'},
 d4:{en:'Learn American Sign Language: everyday signs, the finger alphabet, numbers and Deaf culture.',uz:'Amerika imo-ishora tilini oʻrgan: kundalik ishoralar, barmoq alifbosi, raqamlar va karlar madaniyati.',ru:'Изучай американский язык жестов: повседневные жесты, дактильную азбуку, числа и культуру глухих.',ar:'تعلّم لغة الإشارة الأمريكية: إشارات يومية، والأبجدية بالأصابع، والأرقام، وثقافة الصُّم.'},
 run(ctx){
 css('sgcss',`.sgw{max-width:880px;margin:0 auto;text-align:center}.sgw [hidden]{display:none!important}
 .sgh{display:flex;align-items:center;gap:8px;justify-content:space-between;flex-wrap:wrap;margin:0 0 8px}.sgh b{font-size:18px}
 .sgb{min-height:48px;padding:0 16px;border-radius:24px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-weight:800;cursor:pointer;font-size:16px}
 .sgb.pri{background:var(--pri);color:var(--onpri);border-color:var(--pri)}.sgb[disabled]{opacity:.4}
 .sghow{color:var(--mut);margin:2px 0 10px}.sgcr{color:var(--mut);font-size:11px;margin:14px auto 0;max-width:640px}
 .sgm{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;max-width:640px;margin:8px auto}@media(min-width:700px){.sgm{grid-template-columns:repeat(3,1fr)}}
 .sgm button{min-height:110px;border-radius:22px;border:3px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-weight:800;font-size:16px;padding:10px}
 .sgm button img{width:54px;height:54px;object-fit:contain;background:#fff;border-radius:12px;padding:3px}.sgm.pre button{min-height:150px}.sgm.pre button img{width:80px;height:80px}
 .sgm button .sgmd{font-weight:600;font-size:13px;color:var(--mut);line-height:1.25;max-width:240px}
 .sgm button .due{font-size:12px;background:var(--brass);color:#fff;border-radius:10px;padding:1px 8px}
 .sgimg{background:#fff;border-radius:18px;object-fit:contain;display:block}
 .sgdots{display:flex;gap:6px;justify-content:center;margin:2px 0 10px}.sgdots i{width:14px;height:14px;border-radius:50%;background:var(--line)}.sgdots i.f{background:var(--ok)}.sgdots i.c{background:var(--brass)}
 .sgcard{border:3px solid var(--line);border-radius:26px;background:var(--card);padding:14px;margin:8px auto;max-width:560px;display:flex;gap:16px;align-items:center;justify-content:center;flex-wrap:wrap}
 .sgcard .ref{font-size:84px;line-height:1;width:120px;height:120px;display:flex;align-items:center;justify-content:center}.sgcard .ref img.pic{width:100%;height:100%;object-fit:contain}
 .sgcard .sgimg{width:150px;height:150px;padding:6px}.sgcard .hsl{display:block;font-size:12px;color:var(--mut);font-weight:700;margin-top:3px}
 .sgword{font-size:40px;font-weight:900;color:var(--pri);margin:4px 0;text-transform:capitalize}
 .sgstep{font-size:20px;font-weight:700;max-width:560px;margin:6px auto;line-height:1.35}
 .sgspk{width:84px;height:84px;border-radius:50%;border:0;background:var(--pri);color:var(--onpri);display:inline-flex;align-items:center;justify-content:center;box-shadow:0 6px 0 rgb(0 0 0/.15);margin:2px 6px 8px;cursor:pointer}.sgspk svg{width:44px;height:44px}
 .sgdid{min-height:80px;min-width:200px;border-radius:40px;border:0;background:var(--ok);color:#fff;font-size:22px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;gap:10px;justify-content:center;padding:0 24px;box-shadow:0 6px 0 rgb(0 0 0/.15)}
 .sgdid img.pic{width:48px;height:48px}
 .sgg{display:grid;gap:14px;justify-content:center;margin:8px auto;max-width:620px}.sgg.n2{grid-template-columns:repeat(2,minmax(130px,230px))}.sgg.n3{grid-template-columns:repeat(3,minmax(96px,190px))}
 .sgc{aspect-ratio:1;min-width:96px;border-radius:24px;border:3px solid var(--line);background:var(--card);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:72px;cursor:pointer;touch-action:manipulation;transition:transform .15s,opacity .3s;box-shadow:0 5px 0 rgb(0 0 0/.08);padding:6px;color:var(--ink)}
 .sgc img.pic{width:72%;height:72%;object-fit:contain;pointer-events:none}.sgc small{font-size:16px;font-weight:800}.sgc.ok{border-color:var(--ok);background:var(--okbg);transform:scale(1.05)}.sgc.no{opacity:.25}
 .sgabc{display:grid;grid-template-columns:repeat(auto-fill,minmax(66px,1fr));gap:8px;margin:10px 0}
 .sgabc button{min-height:74px;border-radius:16px;border:2px solid var(--line);background:var(--card);color:var(--ink);font-size:26px;font-weight:900;cursor:pointer;padding:4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
 .sgabc button img{width:40px;height:40px;object-fit:contain;background:#fff;border-radius:8px}.sgabc button.h{border-color:var(--ok);background:var(--okbg)}
 .sgabc.nums button{font-size:30px}
 .sgbar{height:10px;border-radius:6px;background:var(--line);max-width:340px;margin:6px auto;overflow:hidden}.sgbar i{display:block;height:100%;background:var(--ok);width:0;transition:width .2s}
 .sgrow{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px auto;max-width:760px}
 .sgrow figure{margin:0;border:3px solid var(--line);border-radius:16px;background:var(--card);padding:4px;width:84px;transition:border-color .2s,transform .2s}
 .sgrow figure img{width:100%;aspect-ratio:1;object-fit:contain;background:#fff;border-radius:10px;display:block}.sgrow figure figcaption{font-weight:900;font-size:20px}
 .sgrow figure.c{border-color:var(--brass);transform:scale(1.08)}.sgrow figure.f{border-color:var(--ok)}
 .sgfl{width:min(220px,60vw);aspect-ratio:1;margin:6px auto;border:3px solid var(--line);border-radius:22px;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden}
 .sgfl img{width:88%;height:88%;object-fit:contain}.sgfl.gap img{opacity:0}
 .sgfr{display:flex;gap:4px;justify-content:center;flex-wrap:wrap;margin:6px 0}.sgfr img{width:56px;height:56px;object-fit:contain;background:#fff;border-radius:8px;border:1px solid var(--line)}
 .sgph{display:grid;gap:10px;max-width:760px;margin:8px auto}@media(min-width:700px){.sgph{grid-template-columns:repeat(2,1fr)}}
 .sgph button{min-height:72px;border-radius:18px;border:3px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;padding:10px 12px;display:flex;align-items:center;gap:10px;text-align:left}
 .sgph button b{font-size:20px;text-transform:capitalize}.sgph button small{display:block;color:var(--mut);font-size:14px;line-height:1.3}.sgph button.h{border-color:var(--ok)}
 .sgph button img{width:54px;height:54px;flex:none;object-fit:contain;background:#fff;border-radius:10px}
 .sgqi{display:flex;justify-content:center;margin:4px 0}.sgqi .sgimg{width:170px;height:170px;padding:6px;border:3px solid var(--line)}
 .sgqd{font-size:18px;font-weight:700;max-width:560px;margin:6px auto;line-height:1.35}
 .qopts.pics .opt img.sgimg{width:96px;height:96px;margin:0 auto;padding:4px}`);
 const p=ctx.p,pre=isPreReader(p),el=ctx.el,T=L4,SAY=SIGN_SAY;
 const age=p.age!=null?+p.age:(p.grade!=null?+p.grade+6:8);
 const band=pre?0:age<=9?1:2;
 const TX={menu:{en:'Menu',uz:'Menyu',ru:'Меню',ar:'القائمة'},
  learn:{en:'Everyday signs',uz:'Kundalik ishoralar',ru:'Повседневные жесты',ar:'إشارات يومية'},
  count:{en:'Count on fingers',uz:'Barmoqda sanash',ru:'Считаем на пальцах',ar:'العدّ بالأصابع'},
  abc:{en:'Finger alphabet',uz:'Barmoq alifbosi',ru:'Дактильная азбука',ar:'الأبجدية بالأصابع'},
  nums:{en:'Numbers 1–10',uz:'Raqamlar 1–10',ru:'Числа 1–10',ar:'الأرقام 1–10'},
  name:{en:'Spell your name',uz:'Ismingni harflab koʻrsat',ru:'Покажи своё имя',ar:'تهجَّ اسمك'},
  match:{en:'Sign & letter',uz:'Ishora va harf',ru:'Жест и буква',ar:'الإشارة والحرف'},
  words:{en:'Fingerspelled words',uz:'Barmoqda yozilgan soʻzlar',ru:'Слова по буквам',ar:'كلمات بالأصابع'},
  read:{en:'Read fingerspelling',uz:'Barmoq harflarini oʻqi',ru:'Читай дактиль',ar:'اقرأ التهجئة بالأصابع'},
  phr:{en:'Signs & phrases',uz:'Ishoralar va iboralar',ru:'Жесты и фразы',ar:'إشارات وعبارات'},
  cul:{en:'Deaf culture',uz:'Karlar madaniyati',ru:'Культура глухих',ar:'ثقافة الصُّم'},
  review:{en:'Review',uz:'Takrorlash',ru:'Повторение',ar:'مراجعة'},
  due:{en:'to review',uz:'takrorlash',ru:'повторить',ar:'للمراجعة'},
  hLearn:{en:'Watch, listen and do the sign with me.',uz:'Qara, tingla va ishorani men bilan birga qil.',ru:'Смотри, слушай и повторяй жест вместе со мной.',ar:'شاهد واستمع وقم بالإشارة معي.'},
  hAbc:{en:'Tap a letter to see and hear its hand shape.',uz:'Harfni bosib, qoʻl shaklini koʻr va tingla.',ru:'Нажми на букву, чтобы увидеть и услышать, как её показать.',ar:'اضغط على حرف لترى شكل اليد وتسمعه.'},
  hNums:{en:'Tap a number to see how to sign it.',uz:'Raqamni bosib, uni qanday koʻrsatishni bil.',ru:'Нажми на число, чтобы узнать, как его показать.',ar:'اضغط على رقم لترى كيف تشير إليه.'},
  hCount:{en:'Tap each hand and count with me.',uz:'Har bir qoʻlni bos va men bilan sana.',ru:'Нажимай на каждую руку и считай со мной.',ar:'اضغط على كل يد وعُدّ معي.'},
  hName:{en:'Copy each hand shape, then tap Next.',uz:'Har bir qoʻl shaklini takrorla va «Keyingi»ni bos.',ru:'Повтори каждую форму руки и нажми «Дальше».',ar:'قلّد كل شكل لليد ثم اضغط «التالي».'},
  hNameNow:{en:'Now find each letter of your name.',uz:'Endi ismingning har bir harfini top.',ru:'Теперь найди каждую букву своего имени.',ar:'الآن ابحث عن كل حرف من اسمك.'},
  hPhr:{en:'Tap each sign to hear how to make it. Then take the quiz.',uz:'Har bir ishorani bosib, qanday qilinishini tingla. Keyin testni yech.',ru:'Нажми на каждый жест, чтобы услышать, как его делать. Потом пройди тест.',ar:'اضغط على كل إشارة لتسمع كيف تُؤدّى، ثم ابدأ الاختبار.'},
  hCul:{en:'Tap each card to read and listen. Then take the quiz.',uz:'Har bir kartani bosib oʻqi va tingla. Keyin testni yech.',ru:'Нажми на каждую карточку, прочитай и послушай. Потом пройди тест.',ar:'اضغط على كل بطاقة لتقرأ وتستمع، ثم ابدأ الاختبار.'},
  hs:{en:'hand shape',uz:'qoʻl shakli',ru:'форма руки',ar:'شكل اليد'},
  did:{en:'I did it!',uz:'Qildim!',ru:'Получилось!',ar:'فعلتها!'},next:{en:'Next',uz:'Keyingi',ru:'Дальше',ar:'التالي'},
  quiz:{en:'Quiz',uz:'Test',ru:'Тест',ar:'اختبار'},again:{en:'Watch again',uz:'Yana koʻrish',ru:'Посмотреть ещё',ar:'شاهد مرة أخرى'},
  qMatch:{en:'Which letter is this sign?',uz:'Bu ishora qaysi harf?',ru:'Какая это буква?',ar:'أي حرف هذه الإشارة؟'},
  qMatchR:{en:'Which hand shows this letter?',uz:'Qaysi qoʻl shu harfni koʻrsatyapti?',ru:'Какая рука показывает эту букву?',ar:'أي يد تُظهر هذا الحرف؟'},
  qNum:{en:'Which number is this sign?',uz:'Bu ishora qaysi raqam?',ru:'Какое это число?',ar:'أي رقم هذه الإشارة؟'},
  qWord:{en:'Watch the fingerspelling. Which word is it?',uz:'Barmoq harflariga qara. Bu qaysi soʻz?',ru:'Смотри на дактиль. Какое это слово?',ar:'شاهد التهجئة بالأصابع. ما هذه الكلمة؟'},
  qPhr:{en:'Which sign is this?',uz:'Bu qaysi ishora?',ru:'Какой это жест?',ar:'ما هذه الإشارة؟'},
  none:{en:'Nothing to review today. Come back tomorrow!',uz:'Bugun takrorlash yoʻq. Ertaga qayting!',ru:'Сегодня нечего повторять. Приходи завтра!',ar:'لا شيء للمراجعة اليوم. عُد غدًا!'},
  noName:{en:'Your name has letters outside the English alphabet, so let’s spell SALAM.',uz:'Ismingizda ingliz alifbosida yoʻq harflar bor, shuning uchun SALAM soʻzini harflaymiz.',ru:'В твоём имени есть буквы не из английского алфавита, поэтому покажем слово SALAM.',ar:'في اسمك حروف ليست من الأبجدية الإنجليزية، لذلك لنتهجَّ كلمة SALAM.'},
  win:{en:'Great signing!',uz:'Zoʻr ishora qilding!',ru:'Отличные жесты!',ar:'إشارات رائعة!'},
  lose:{en:'Good try! Let’s practise again.',uz:'Yaxshi urinish! Yana mashq qilamiz.',ru:'Хорошая попытка! Потренируемся ещё.',ar:'محاولة جيدة! لنتدرّب مرة أخرى.'}};
 const SPK0='<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12h4l6-5v18l-6-5H6z"/><path d="M21 11c1.5 1.5 1.5 8.5 0 10M24.5 8c3.5 3.5 3.5 12.5 0 16"/></svg>';
 // ---------- helpers ----------
 const timers=[];const later=(f,ms)=>timers.push(setTimeout(()=>{if(el.isConnected)f()},ms));
 let obs=null;const clear=()=>{timers.forEach(clearTimeout);timers.length=0;if(obs){obs.disconnect();obs=null}};
 const onPause=()=>{if(!el.isConnected){window.removeEventListener('llc-pause',onPause);return}timers.forEach(clearTimeout);timers.length=0};window.addEventListener('llc-pause',onPause);
 const speak=t=>{try{say(t,'en')}catch(e){}};
 // speak several clips one after another (rough clip length from the text; say() stops the previous clip)
 const seq=(arr,gap=350)=>{let t=0;arr.filter(Boolean).forEach(s=>{later(()=>speak(s),t);t+=gap+Math.max(700,String(s).length*62)})};
 const LT=l=>SIGN_LETTERS.find(x=>x.l===l);
 const NUM=n=>SIGN_NUMS.find(x=>x.n===n);
 const hsImg=hs=>!hs?null:/^\d+$/.test(hs)?(NUM(+hs)||{}).img:(LT(hs)||{}).img;
 const img=(src,cls='sgimg',alt='')=>src?`<img class="${cls}" src="${src}" alt="${esc(alt)}" draggable="false">`:'';
 const today=()=>{try{return dayNo(p)}catch(e){return Math.floor(Date.now()/864e5)}};
 const INT=[1,3,7,14,30,60];
 const LS=()=>p.sgR=p.sgR||{};
 function lt(key,ok){const s=LS(),r=s[key]||{b:-1,d:0};r.b=ok?Math.min(INT.length-1,r.b+1):0;r.d=today()+INT[Math.max(0,r.b)];s[key]=r}
 const dueKeys=()=>{const s=LS(),t=today();return Object.keys(s).filter(k=>s[k].d<=t&&(band>=1||k[0]==='B'))};
 function prio(arr,key,n){const s=LS(),t=today();const due=arr.filter(x=>s[key(x)]&&s[key(x)].d<=t),un=arr.filter(x=>!s[key(x)]),rest=arr.filter(x=>s[key(x)]&&s[key(x)].d>t);
  return [...shuffle(due),...shuffle(un),...shuffle(rest)].slice(0,n)}
 const head=m=>`<div class="sgh"><button class="sgb" data-menu>‹ ${esc(T(TX.menu))}</button><b>${esc(T(TX[m]))}</b><span style="width:60px"></span></div>`;
 const bindHead=()=>{const b=$('[data-menu]',el);if(b)b.onclick=()=>{sfx('tap');try{stopSpeak()}catch(e){}menu()}};
 const credit=()=>`<p class="sgcr"${langAttr()}>${esc(T(SIGN_CREDIT))}</p>`;
 const fin=(first,next,skill)=>{save();ctx.win(T(TX.win),first,next,skill||'sign language')};
 // ---------- menu ----------
 // menu: at most 4 activities at once (the best fit for the age first); the rest sit behind "More activities". Review shows only when something is due.
 const MODES_BY=[['learn','count'],['abc','nums','learn','name','match','words'],['phr','abc','read','cul','nums','name']];
 const MICON={learn:hsImg('B'),count:hsImg('5'),abc:hsImg('A'),nums:hsImg('3'),name:hsImg('L'),match:hsImg('C'),words:hsImg('W'),read:hsImg('R'),phr:hsImg('Y'),cul:hsImg('F'),review:hsImg('O')};
 const MD={learn:{en:'See a sign, hear the word, then do it with me.',uz:'Ishorani koʻr, soʻzni eshit va men bilan birga qil.',ru:'Посмотри жест, послушай слово и повтори со мной.',ar:'شاهد الإشارة واسمع الكلمة ثم قلّدها معي.'},
  count:{en:'Count 1 to 5 on your fingers.',uz:'Barmoqlaringda 1 dan 5 gacha sana.',ru:'Считай на пальцах от 1 до 5.',ar:'عُدّ من 1 إلى 5 بأصابعك.'},
  abc:{en:'Tap a letter to see its hand shape.',uz:'Harfni bos va uning qoʻl shaklini koʻr.',ru:'Нажми на букву и посмотри, как её показать.',ar:'اضغط على حرف لترى شكل اليد.'},
  nums:{en:'Tap a number to see how to sign it.',uz:'Raqamni bos va uni qanday koʻrsatishni bil.',ru:'Нажми на число и узнай, как его показать.',ar:'اضغط على رقم لترى كيف تشير إليه.'},
  name:{en:'Make each letter of your name with your hand.',uz:'Ismingning har bir harfini qoʻling bilan koʻrsat.',ru:'Покажи рукой каждую букву своего имени.',ar:'اصنع كل حرف من اسمك بيدك.'},
  match:{en:'Quiz: which letter does this hand show?',uz:'Test: bu qoʻl qaysi harfni koʻrsatyapti?',ru:'Тест: какую букву показывает рука?',ar:'اختبار: أي حرف تُظهره هذه اليد؟'},
  words:{en:'Quiz: watch a short word spelled out and pick it.',uz:'Test: harflab koʻrsatilgan qisqa soʻzni top.',ru:'Тест: посмотри короткое слово по буквам и выбери его.',ar:'اختبار: شاهد كلمة قصيرة مُتهجّاة واخترها.'},
  read:{en:'Words flash letter by letter. Read them fast!',uz:'Soʻzlar harfma-harf tez koʻrinadi. Tez oʻqi!',ru:'Слова мелькают по буквам. Читай быстро!',ar:'تظهر الكلمات حرفًا حرفًا بسرعة. اقرأها!'},
  phr:{en:'Learn common signs like “thank you”, then a quiz.',uz:'«Rahmat» kabi koʻp ishlatiladigan ishoralarni oʻrgan, keyin test.',ru:'Выучи частые жесты, например «спасибо», потом тест.',ar:'تعلّم إشارات شائعة مثل «شكرًا» ثم اختبار.'},
  cul:{en:'How Deaf people talk, meet and get attention.',uz:'Karlar qanday gaplashadi, tanishadi va eʼtiborni tortadi.',ru:'Как глухие общаются, знакомятся и привлекают внимание.',ar:'كيف يتحدث الصمّ ويتعارفون ويلفتون الانتباه.'},
  review:{en:'Signs you learned before that are due today.',uz:'Avval oʻrgangan, bugun takrorlanadigan ishoralar.',ru:'Жесты, которые ты учил(а) и пора повторить сегодня.',ar:'إشارات تعلّمتها من قبل وحان وقت مراجعتها اليوم.'}};
 const MORE={en:'More activities',uz:'Yana mashgʻulotlar',ru:'Ещё занятия',ar:'أنشطة أخرى'},LESS={en:'Show fewer',uz:'Kamroq koʻrsatish',ru:'Показать меньше',ar:'أظهر أقل'};
 let showAll=false;
 function menu(){clear();const nd=dueKeys().length;let L=MODES_BY[band].slice();if(nd)L.splice(Math.min(3,L.length),0,'review');
  const main=L.slice(0,4),rest=L.slice(4);
  const tile=m=>`<button data-m="${m}">${img(MICON[m],'','')}<span>${esc(T(TX[m]))}</span>${pre?'':`<small class="sgmd"${langAttr()}>${esc(T(MD[m]))}</small>`}${m==='review'&&nd?`<span class="due">${nd} ${esc(T(TX.due))}</span>`:''}</button>`;
  el.innerHTML=`<div class="sgw"><div class="sgm ${pre?'pre':''}">${main.map(tile).join('')}${showAll?rest.map(tile).join(''):''}</div>
  ${rest.length?`<button class="sgb" id="sgmore" style="margin-top:6px"${langAttr()}>${esc(T(showAll?LESS:MORE))}${showAll?'':' ('+rest.length+')'}</button>`:''}${credit()}</div>`;
  $$('[data-m]',el).forEach(b=>b.onclick=()=>{sfx('tap');const m=b.dataset.m;if(pre)autoSay(T(TX[m]));later(()=>MODES[m](),pre?500:0)});
  const mb=$('#sgmore',el);if(mb)mb.onclick=()=>{sfx('tap');showAll=!showAll;menu()}}
 // ---------- 1. Everyday signs (2–9): card → do it with me → "which one is this sign?" (no fail screen) ----------
 function mLearn(){clear();const t=tier(ctx,5),n=band===0?[3,3,4,4,5][t]:[4,5,5,6,6][t],nOpt=band===0?2:[2,3,3,3,3][t];
  const set=prio(SIGN_BABY,b=>'B'+b.k,n);let i=0,phase='learn',order=[],miss=0;
  function card(b){const h=hsImg(b.hs);return `<div class="sgcard"><div class="ref">${pic(b.e)}</div>${h?`<div>${img(h)}<span class="hsl"${langAttr()}>${esc(T(TX.hs))}</span></div>`:''}</div>`}
  function drawLearn(){const b=set[i];
   el.innerHTML=`<div class="sgw">${head('learn')}<p class="sghow"${langAttr()}>${esc(T(TX.hLearn))}</p><div class="sgdots">${set.map((_,k)=>`<i class="${k<i?'f':k===i?'c':''}"></i>`).join('')}</div>
   ${card(b)}<div class="sgword">${esc(b.w)}</div>${band>=1?`<p class="sgstep">${esc(b.s)}</p>`:''}
   <div><button class="sgspk" id="sgspk" aria-label="${esc(T(TX.again))}">${SPK0}</button></div><button class="sgdid" id="sgdid">${pic('✋')}<span${langAttr()}>${esc(T(TX.did))}</span></button></div>`;bindHead();
   const play=()=>seq([b.w,SAY.doit,b.s]);$('#sgspk',el).onclick=()=>{sfx('tap');play()};later(play,300);
   $('#sgdid',el).onclick=()=>{sfx('good');lt('B'+b.k,true);i++;if(i<set.length)drawLearn();else{phase='check';order=shuffle(set);i=0;drawCheck()}}}
  function drawCheck(){const b=order[i];const others=shuffle(SIGN_BABY.filter(x=>x.k!==b.k&&x.e!==b.e)).slice(0,nOpt-1);const opts=shuffle([b,...others]);const h=hsImg(b.hs);let first=true;
   el.innerHTML=`<div class="sgw">${head('learn')}<div class="sgdots">${order.map((_,k)=>`<i class="${k<i?'f':k===i?'c':''}"></i>`).join('')}</div>
   ${h?`<div class="sgqi">${img(h)}</div>`:''}<p class="sgstep">${esc(b.s)}</p><button class="sgspk" id="sgspk">${SPK0}</button>
   <div class="sgg n${opts.length}">${opts.map((o,k)=>`<button class="sgc" data-k="${k}" aria-label="${esc(o.w)}">${pic(o.e)}${band>=1?`<small>${esc(o.w)}</small>`:''}</button>`).join('')}</div></div>`;bindHead();
   const play=()=>seq([b.s,SAY.which]);$('#sgspk',el).onclick=()=>{sfx('tap');play()};later(play,300);
   $$('.sgc',el).forEach(c=>c.onclick=()=>{if(c.disabled)return;const o=opts[+c.dataset.k];
    if(o.k===b.k){$$('.sgc',el).forEach(x=>x.disabled=true);c.classList.add('ok');sfx('good');speak(b.w);lt('B'+b.k,first);i++;
     later(()=>{if(i<order.length)drawCheck();else fin(miss===0,mLearn,'signs')},1300)}
    else{c.classList.add('no');c.disabled=true;first=false;miss++;sfx(pre?'tap':'bad');speak(o.w)}})}
  drawLearn()}
 // ---------- 2. Count on fingers (2–5): photos of 1–5 ----------
 function mCount(){clear();const t=tier(ctx,5),maxN=[3,4,5,5,5][t];const set=SIGN_NUMS.slice(0,maxN);const h=new Set();
  el.innerHTML=`<div class="sgw">${head('count')}<p class="sghow"${langAttr()}>${esc(T(TX.hCount))}</p><div class="sgword" id="sgn">&nbsp;</div>
  <div class="sgg ${maxN<=3?'n3':'n3'}">${set.map(x=>`<button class="sgc" data-n="${x.n}" aria-label="${x.n}">${img(x.img,'sgimg',String(x.n))}</button>`).join('')}</div><p class="sgstep" id="sgd"></p>${credit()}</div>`;bindHead();
  autoSay(SAY.count);
  $$('.sgc',el).forEach(c=>{c.querySelector('img').style.cssText='width:100%;height:100%';c.onclick=()=>{const x=NUM(+c.dataset.n);h.add(x.n);c.classList.add('ok');sfx('pop');$('#sgn',el).textContent=x.n;$('#sgd',el).textContent=x.d;seq([x.w,x.d]);lt('N'+x.n,true);
   if(h.size===set.length)later(()=>fin(true,mCount,'counting'),2600)}})}
 // ---------- 3. Finger alphabet grid (6–18) ----------
 function letterCard(L){return `<div class="sgcard">${img(L.img,'sgimg','ASL '+L.l)}<div><div class="sgword" style="font-size:64px;text-transform:none">${L.l} <small style="font-size:32px">${L.l.toLowerCase()}</small></div></div></div><p class="sgstep">${esc(L.d)}</p>`}
 function mAbc(){clear();const goal=Math.min(26,8+tier(ctx,5)*4+(band===2?4:0));const h=new Set();let cur=SIGN_LETTERS[0];
  el.innerHTML=`<div class="sgw">${head('abc')}<p class="sghow"${langAttr()}>${esc(T(TX.hAbc))}</p><div class="sgbar"><i id="sgpb"></i></div><div id="sgcd">${letterCard(cur)}</div>
  <div class="sgabc">${SIGN_LETTERS.map(L=>`<button data-l="${L.l}">${img(L.img,'','')}${L.l}</button>`).join('')}</div>${credit()}</div>`;bindHead();
  $$('.sgabc button',el).forEach(b=>b.onclick=()=>{const L=LT(b.dataset.l);cur=L;h.add(L.l);b.classList.add('h');lt('L'+L.l,true);$('#sgcd',el).innerHTML=letterCard(L);$('#sgpb',el).style.width=Math.round(100*Math.min(1,h.size/goal))+'%';seq([L.l,L.d]);
   if(h.size===goal)later(()=>fin(true,mAbc,'fingerspelling'),3500)})}
 // ---------- 4. Numbers 1–10 ----------
 function numCard(x){return `<div class="sgcard">${x.img?img(x.img,'sgimg','ASL '+x.n):''}<div class="sgword" style="font-size:64px">${x.n}</div></div><p class="sgstep">${esc(x.d)}</p>`}
 function mNums(){clear();const goal=tier(ctx,5)===0&&band===1?5:10;const set=SIGN_NUMS.slice(0,goal);const h=new Set();
  el.innerHTML=`<div class="sgw">${head('nums')}<p class="sghow"${langAttr()}>${esc(T(TX.hNums))}</p><div class="sgbar"><i id="sgpb"></i></div><div id="sgcd">${numCard(set[0])}</div>
  <div class="sgabc nums">${set.map(x=>`<button data-n="${x.n}">${x.img?img(x.img,'',''):''}${x.n}</button>`).join('')}</div><p class="sghow">${esc(SIGN_NUM_TIP)}</p>${credit()}</div>`;bindHead();
  $$('.sgabc button',el).forEach(b=>b.onclick=()=>{const x=NUM(+b.dataset.n);h.add(x.n);b.classList.add('h');lt('N'+x.n,true);$('#sgcd',el).innerHTML=numCard(x);$('#sgpb',el).style.width=Math.round(100*h.size/goal)+'%';seq([x.w,x.d]);
   if(h.size===goal)later(()=>{seq([SIGN_NUM_TIP]);later(()=>fin(true,mNums,'numbers'),3200)},3200)})}
 // ---------- 5. Spell your name: copy each letter; from tier 2 also recall each letter's sign from 3 ----------
 function mName(){clear();const raw=String(p.name||'').split(/[\s(]/)[0]||'';let nm=raw.toUpperCase().replace(/[^A-Z]/g,'');let fall=false;
  if(nm.length<2||nm.length!==raw.length){nm='SALAM';fall=true}nm=nm.slice(0,10);const Ls=[...nm].map(LT);let i=0;const t=tier(ctx,5);
  const row=(cur,hide)=>`<div class="sgrow">${Ls.map((L,k)=>`<figure class="${k<cur?'f':k===cur?'c':''}">${hide&&k>=cur?`<div style="aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:30px;color:var(--mut)">?</div>`:img(L.img,'','')}<figcaption>${L.l}</figcaption></figure>`).join('')}</div>`;
  function copy(){const L=Ls[i];
   el.innerHTML=`<div class="sgw">${head('name')}<p class="sghow"${langAttr()}>${esc(T(fall?TX.noName:TX.hName))}</p>${row(i)}${letterCard(L)}
   <div class="row" style="justify-content:center;gap:10px"><button class="sgb" id="sghear">${SPK0.replace('<svg','<svg width="20" height="20"')} ${L.l}</button><button class="sgb pri" id="sgnx">${esc(T(TX.next))} ›</button></div></div>`;bindHead();
   const play=()=>seq(i===0?[SAY.name,L.l,L.d]:[L.l,L.d]);later(play,250);$('#sghear',el).onclick=()=>seq([L.l,L.d]);
   $('#sgnx',el).onclick=()=>{sfx('good');lt('L'+L.l,true);i++;if(i<Ls.length)copy();else{seq([...nm]);if(t>=2){i=0;later(recall,400+nm.length*700)}else later(()=>fin(true,mName,'fingerspelling'),900+nm.length*700)}}}
  let miss=0;
  function recall(){const L=Ls[i];const oth=shuffle(SIGN_LETTERS.filter(x=>x.l!==L.l)).slice(0,2);const opts=shuffle([L,...oth]);
   el.innerHTML=`<div class="sgw">${head('name')}<p class="sghow"${langAttr()}>${esc(T(TX.hNameNow))}</p>${row(i,true)}<div class="sgword" style="font-size:56px">${L.l}</div>
   <div class="sgg n3">${opts.map((o,k)=>`<button class="sgc" data-k="${k}" aria-label="${o.l}">${img(o.img,'sgimg','')}</button>`).join('')}</div></div>`;bindHead();
   later(()=>seq(i===0?[SAY.nameNow,L.l]:[L.l]),250);
   $$('.sgc',el).forEach(c=>{c.querySelector('img').style.cssText='width:100%;height:100%';c.onclick=()=>{if(c.disabled)return;const o=opts[+c.dataset.k];
    if(o.l===L.l){$$('.sgc',el).forEach(x=>x.disabled=true);c.classList.add('ok');sfx('good');speak(L.l);i++;later(()=>{if(i<Ls.length)recall();else{seq([...nm]);later(()=>fin(miss===0,mName,'fingerspelling'),600+nm.length*700)}},900)}
    else{c.classList.add('no');c.disabled=true;miss++;lt('L'+L.l,false);sfx('bad');speak(o.l)}}})}
  copy()}
 // ---------- quizRun wrapper (Leitner update + win/lose; flashes fingerspelling inside .sgfl) ----------
 function quiz(mode,items,again){clear();if(!items.length){el.innerHTML=`<div class="sgw">${head(mode)}<p class="sgword" style="font-size:22px"${langAttr()}>${esc(T(TX.none))}</p></div>`;bindHead();speak(SAY.none);return}
  const wrap=document.createElement('div');el.innerHTML=`<div class="sgw">${head(mode)}</div>`;$('.sgw',el).appendChild(wrap);bindHead();
  const sub={...ctx,el:wrap};let lastKey='';
  obs=new MutationObserver(()=>{const f=$('.sgfl',wrap);const graded=!!$('#nx',wrap);const pl=$('.pill',wrap);const key=(pl?pl.textContent:'')+(f?f.dataset.w:'')+graded;
   if(key===lastKey)return;lastKey=key;
   if(f&&!graded)later(()=>flash(f),500);
   if(f&&graded){const fr=$('.sgfr',wrap);if(fr)fr.hidden=false;f.hidden=true}
   // speak the question for every new item (English prompt clips)
   const s=$('.qtools [data-say]',wrap);if(s&&!graded&&!pre)later(()=>speak(s.dataset.say),250)});
  obs.observe(wrap,{childList:true,subtree:true});
  wrap.addEventListener('click',e=>{const b=e.target.closest('.sgrep');if(b){sfx('tap');const f=$('.sgfl',wrap);if(f&&!f.dataset.busy)flash(f)}});
  quizRun(sub,{items,title:'',skill:'sign language',stars:true,onDone:res=>{if(obs){obs.disconnect();obs=null}const miss=new Set(res.missed||[]);items.forEach(it=>it.wk&&lt(it.wk,!miss.has(it)));save();
   if(res.right>=Math.ceil(res.total*.6))ctx.win(T(TX.win),res.right===res.total,again,'sign language');else ctx.lose(T(TX.lose),again)}})}
 // show the word's letters one at a time (blank gap between double letters so they can be seen)
 function flash(f){if(f.dataset.busy)return;f.dataset.busy='1';const w=f.dataset.w.toUpperCase(),ms=+f.dataset.ms||900;const im=f.querySelector('img');let k=0;
  const step=()=>{if(!el.isConnected||!f.isConnected)return;if(k>=w.length){f.classList.add('gap');delete f.dataset.busy;return}
   f.classList.add('gap');later(()=>{im.src=LT(w[k]).img;f.classList.remove('gap');k++;later(step,ms)},90)};step()}
 const nOpt=()=>[3,3,4,4,4][tier(ctx,5)];
 // look-alike letters for harder distractors
 const LOOK=['AESTMN','UVRK','GHPQ','DF','IYJ','CO','XZ','BW'];
 const pool=()=>SIGN_LETTERS.slice(0,[8,13,18,23,26][tier(ctx,5)]);
 function distract(L,n){const lk=(LOOK.find(g=>g.includes(L.l))||'').split('').filter(x=>x!==L.l).map(LT);const P=pool().filter(x=>x.l!==L.l);
  const c=tier(ctx,5)>=2?[...shuffle(lk),...shuffle(P)]:shuffle(P);return c.filter((x,i,a)=>a.indexOf(x)===i).slice(0,n)}
 function itSign(L){const o=shuffle([L,...distract(L,nOpt()-1)]);return{q:T(TX.qMatch),say:SAY.match,lang:'en',pre:`<div class="sgqi">${img(L.img,'sgimg','')}</div>`,o:o.map(x=>x.l),r:o.indexOf(L),wk:'L'+L.l,big:true}}
 function itSignR(L){const o=shuffle([L,...distract(L,nOpt()-1)]);return{q:T(TX.qMatchR),say:'Which hand shows the letter '+L.l+'?',lang:'en',pre:`<div class="sgword" style="font-size:72px;text-transform:none">${L.l}</div>`,o:o.map(x=>x.l),oh:o.map(x=>img(x.img,'sgimg','')),pics:true,os:o.map(()=>SAY.this),r:o.indexOf(L),wk:'L'+L.l}}
 function itNum(x){const P=shuffle(SIGN_NUMS.filter(y=>y.img&&y.n!==x.n)).slice(0,nOpt()-1);const o=shuffle([x,...P]);return{q:T(TX.qNum),say:SAY.num,lang:'en',pre:`<div class="sgqi">${img(x.img,'sgimg','')}</div>`,o:o.map(y=>String(y.n)),os:o.map(y=>y.w),r:o.indexOf(x),wk:'N'+x.n,big:true}}
 function mMatch(){const t=tier(ctx,5);const Ls=prio(pool(),L=>'L'+L.l,6);const its=Ls.map((L,k)=>t>=1&&k%2?itSignR(L):itSign(L));
  if(t>=2)its.push(itNum(prio(SIGN_NUMS.filter(x=>x.img),x=>'N'+x.n,1)[0]));quiz('match',shuffle(its),mMatch)}
 // fingerspelled word → choose the word (6–9: whole row shown at tier 0–1, then flashed slowly; 10–18: flashed, faster each tier)
 function itWord(w,list,ms,show){const same=list.filter(x=>x!==w&&x.length===w.length);const near=same.filter(x=>x[0]===w[0]||x.slice(-1)===w.slice(-1));
  const o=shuffle([w,...[...shuffle(near),...shuffle(same),...shuffle(list.filter(x=>x!==w))].filter((x,i,a)=>a.indexOf(x)===i).slice(0,3)]);
  const fr=`<div class="sgfr"${show?'':' hidden'}>${[...w.toUpperCase()].map(c=>img(LT(c).img,'','')).join('')}</div>`;
  return{q:T(TX.qWord),say:SAY.read,lang:'en',pre:show?fr:`<div class="sgfl gap" data-w="${w}" data-ms="${ms}"><img alt="" src="${LT(w[0].toUpperCase()).img}"></div>${fr}<button class="sgb sgrep">↻ ${esc(T(TX.again))}</button>`,o,r:o.indexOf(w),wk:'W'+w}}
 function mWords(){const t=tier(ctx,5);const list=SIGN_W3.map(x=>x[0]);const ws=prio(list,w=>'W'+w,6);quiz('words',ws.map(w=>itWord(w,list,[0,0,1300,1100,950][t],t<=1)),mWords)}
 function mRead(){const t=tier(ctx,5);const list=SIGN_WORDS[t];const ws=prio(list,w=>'W'+w,6);quiz('read',ws.map(w=>itWord(w,list,[900,700,550,420,320][t],false)),mRead)}
 // ---------- 6. Signs & phrases (10–18): learn cards then quiz ----------
 function phrQ(x){const P=shuffle(SIGN_PHRASES.filter(y=>y.k!==x.k&&y.w!==x.w)).slice(0,nOpt()-1);const o=shuffle([x,...P]);const h=hsImg(x.hs);
  return{q:T(TX.qPhr),say:x.d,lang:'en',pre:`${h?`<div class="sgqi">${img(h)}</div>`:''}<p class="sgqd">${esc(x.d)}</p>`,o:o.map(y=>y.w),r:o.indexOf(x),wk:'P'+x.k}}
 const phrOK=x=>!new RegExp('\\b'+x.w.split(' ')[0]+'\\b','i').test(x.d);// quiz only signs whose description doesn't name the word
 function mPhr(){clear();const t=tier(ctx,5),n=[6,7,8,9,10][t];const set=prio(SIGN_PHRASES,x=>'P'+x.k,n);const h=new Set();
  el.innerHTML=`<div class="sgw">${head('phr')}<p class="sghow"${langAttr()}>${esc(T(TX.hPhr))}</p><div class="sgbar"><i id="sgpb"></i></div>
  <div class="sgph">${set.map((x,j)=>`<button data-j="${j}">${img(hsImg(x.hs),'','')}<span><b>${esc(x.w)}</b><small>${esc(x.d)}</small></span></button>`).join('')}</div>
  <button class="sgb pri" id="sgq" disabled>${esc(T(TX.quiz))} ›</button>${credit()}</div>`;bindHead();autoSay(SAY.phr);
  $$('.sgph button',el).forEach(b=>b.onclick=()=>{const x=set[+b.dataset.j];h.add(x.k);b.classList.add('h');seq([x.w,x.d]);$('#sgpb',el).style.width=Math.round(100*h.size/set.length)+'%';if(h.size>=Math.min(set.length,4))$('#sgq',el).disabled=false});
  $('#sgq',el).onclick=()=>{sfx('tap');const qs=set.filter(phrOK);const more=prio(SIGN_PHRASES.filter(x=>phrOK(x)&&!qs.includes(x)&&LS()['P'+x.k]),x=>'P'+x.k,6);quiz('phr',shuffle([...qs,...more].slice(0,6)).map(phrQ),mPhr)}}
 // ---------- 7. Deaf culture & etiquette (10–18) ----------
 function culQ(c){const o=shuffle(c.a);return{q:c.q,lang:'en',o,r:o.indexOf(c.a[0]),ex:c.t,wk:'C'+SIGN_CULTURE.indexOf(c)}}
 function mCul(){clear();const t=tier(ctx,5),n=Math.min(SIGN_CULTURE.length,4+t);const set=prio(SIGN_CULTURE,c=>'C'+SIGN_CULTURE.indexOf(c),n);const h=new Set();
  el.innerHTML=`<div class="sgw">${head('cul')}<p class="sghow"${langAttr()}>${esc(T(TX.hCul))}</p>
  <div class="sgph">${set.map((c,j)=>`<button data-j="${j}"><span><small style="font-size:16px;color:var(--ink)">${esc(c.t)}</small></span></button>`).join('')}</div>
  <button class="sgb pri" id="sgq" disabled>${esc(T(TX.quiz))} ›</button></div>`;bindHead();
  $$('.sgph button',el).forEach(b=>b.onclick=()=>{const c=set[+b.dataset.j];h.add(c.t);b.classList.add('h');speak(c.t);if(h.size>=Math.min(set.length,3))$('#sgq',el).disabled=false});
  $('#sgq',el).onclick=()=>{sfx('tap');quiz('cul',set.map(culQ),mCul)}}
 // ---------- 8. Review (Leitner 1/3/7/14/30/60 days) ----------
 function mReview(){const keys=shuffle(dueKeys()).slice(0,8);
  const items=keys.map(k=>{const id=k.slice(1);
   if(k[0]==='L'){const L=LT(id);return L&&itSign(L)}
   if(k[0]==='N'){const x=NUM(+id);return x&&x.img&&itNum(x)}
   if(k[0]==='W'){const lists=[SIGN_W3.map(x=>x[0]),...SIGN_WORDS];const list=lists.find(l=>l.includes(id));return list&&itWord(id,list,band===1?1200:[900,700,550,420,320][tier(ctx,5)],false)}
   if(k[0]==='P'){const x=SIGN_PHRASES.find(y=>y.k===id);return x&&phrOK(x)&&phrQ(x)}
   if(k[0]==='C'){const c=SIGN_CULTURE[+id];return c&&culQ(c)}
   if(k[0]==='B'){const b=SIGN_BABY.find(y=>y.k===id);if(!b)return null;const o=shuffle([b,...shuffle(SIGN_BABY.filter(y=>y.k!==b.k)).slice(0,2)]);
    return{q:T(TX.qPhr),say:b.s,lang:'en',pre:`<p class="sgqd">${esc(b.s)}</p>`,o:o.map(y=>y.w),r:o.indexOf(b),wk:'B'+b.k}}
   return null}).filter(Boolean);
  if(items.length)speak(SAY.review);quiz('review',items,mReview)}
 const MODES={learn:mLearn,count:mCount,abc:mAbc,nums:mNums,name:mName,match:mMatch,words:mWords,read:mRead,phr:mPhr,cul:mCul,review:mReview};
 // preload the hand pictures used most, so flashes don't flicker
 SIGN_LETTERS.forEach(L=>{const i=new Image();i.src=L.img});
 menu();
 }});
