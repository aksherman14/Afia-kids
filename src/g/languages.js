// Language Explorer (World languages) — 10 languages (content/worldlangs.js): alphabets/script units, ~46 words, 17 phrases.
// Methods by age: 2–5 listen & tap / greetings / count with me (all spoken, no reading, no fail screens, 2→4 choices);
// 6–9 letter grid with sounds + example words, tracing (coverage of the glyph), word↔picture (quizRun), Leitner review;
// 10–18 read the script (sound↔letter decoding, word reading), listen & choose, phrase builder, spelling (Latin/Cyrillic), review.
// Audio first: every letter, word and phrase is spoken with say(text, langCode) — recorded native clips (voice/clips-wl.json).
G('languages',{title:'Language Explorer',subj:'World languages',ages:[2,18],langs:'10 languages',
 desc:'Explore 10 world languages: letters, words and greetings, all spoken by native voices.',
 t4:{en:'Language Explorer',uz:'Tillar sayohati',ru:'Исследуй языки',ar:'مستكشف اللغات'},
 d4:{en:'Explore 10 world languages: letters, words and greetings, all spoken by native voices.',uz:'10 ta jahon tili: harflar, soʻzlar va salomlashish — barchasi ona tilida soʻzlashuvchi ovozida.',ru:'10 языков мира: буквы, слова и приветствия — всё озвучено носителями языка.',ar:'استكشف 10 لغات عالمية: الحروف والكلمات والتحيات، بأصوات ناطقين أصليين.'},
 run(ctx){
 css('wlcss',`.wlw{max-width:880px;margin:0 auto;text-align:center}
 .wlh{display:flex;align-items:center;gap:8px;justify-content:space-between;flex-wrap:wrap;margin:0 0 8px}.wlh b{font-size:18px}
 .wlb{min-height:44px;padding:0 14px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:800;cursor:pointer}
 .wlb.pri{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .wlhow{color:var(--mut);margin:2px 0 10px}
 .wllg{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;max-width:640px;margin:8px auto}@media(min-width:700px){.wllg{grid-template-columns:repeat(5,1fr);max-width:none}}
 .wllg button{min-height:92px;border-radius:20px;border:3px solid var(--line);background:var(--card);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:8px}
 .wllg button b{font-size:24px}.wllg button small{color:var(--mut);font-weight:700}.wllg button.on{border-color:var(--pri);background:var(--soft,#F3EFE4)}
 .wlm{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;max-width:640px;margin:8px auto}@media(min-width:700px){.wlm{grid-template-columns:repeat(3,1fr)}}
 .wlm button{min-height:110px;border-radius:22px;border:3px solid var(--line);background:var(--card);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-weight:800;font-size:16px;padding:10px}
 .wlm button svg{width:44px;height:44px;color:var(--pri)}.wlm.pre button{min-height:140px}.wlm.pre button svg{width:64px;height:64px}
 .wlm button .wlmd{font-weight:600;font-size:13px;color:var(--mut);line-height:1.25;max-width:240px}
 .wlm button .due{font-size:12px;background:var(--brass,#C9A227);color:#fff;border-radius:10px;padding:1px 8px}
 .wlspk{width:96px;height:96px;border-radius:50%;border:0;background:var(--pri);color:var(--onpri);display:inline-flex;align-items:center;justify-content:center;box-shadow:0 6px 0 rgb(0 0 0/.15);margin:2px auto 8px;cursor:pointer}
 .wlspk svg{width:50px;height:50px}.wlspk.on{animation:wlp 1s ease-in-out infinite}@keyframes wlp{50%{transform:scale(1.08)}}
 .wldots{display:flex;gap:6px;justify-content:center;margin:2px 0 10px}.wldots i{width:14px;height:14px;border-radius:50%;background:var(--line)}.wldots i.f{background:var(--ok)}
 .wlg{display:grid;gap:12px;justify-content:center;margin:6px auto;max-width:760px}
 .wlg.n2{grid-template-columns:repeat(2,minmax(120px,220px))}.wlg.n3{grid-template-columns:repeat(3,minmax(96px,200px))}.wlg.n4{grid-template-columns:repeat(2,minmax(110px,200px))}
 .wlg.n5,.wlg.n6{grid-template-columns:repeat(3,minmax(92px,180px))}@media(min-width:700px){.wlg.n4{grid-template-columns:repeat(4,minmax(110px,180px))}}
 .wlc{aspect-ratio:1;min-width:84px;border-radius:24px;border:3px solid var(--line);background:var(--card);display:flex;align-items:center;justify-content:center;font-size:60px;cursor:pointer;touch-action:manipulation;transition:transform .15s,opacity .3s;box-shadow:0 5px 0 rgb(0 0 0/.08);padding:0}
 .wlc img.pic{width:78%;height:78%;object-fit:contain;pointer-events:none}.wlc.ok{border-color:var(--ok);background:#E8F4EA;transform:scale(1.06)}.wlc.no{opacity:.28}
 .wlsw{width:66%;height:66%;border-radius:50%;border:3px solid rgb(0 0 0/.15)}
 .wlnd{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;width:76%}.wlnd i{aspect-ratio:1;border-radius:50%;background:var(--pri)}
 .wlqp{display:flex;justify-content:center;margin:4px 0}.wlqp .wlc{width:150px;cursor:default}
 .wlabc{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:8px;margin:8px 0}
 .wlabc button{min-height:64px;border-radius:16px;border:2px solid var(--line);background:var(--card);font-size:28px;font-weight:800;cursor:pointer;padding:4px}.wlabc button.h{border-color:var(--ok);background:#E8F4EA}
 .wlabc button small{display:block;font-size:11px;color:var(--mut);font-weight:700}
 .wlcard{border:2px solid var(--line);border-radius:22px;background:var(--card);padding:12px;margin:8px auto;max-width:520px;display:flex;gap:14px;align-items:center;justify-content:center;flex-wrap:wrap}
 .wlcard .gl{font-size:64px;font-weight:800;line-height:1.1;min-width:90px}.wlcard .ex{display:flex;align-items:center;gap:8px;font-size:24px;font-weight:800}.wlcard .ex img.pic{width:64px;height:64px}
 .wlforms{font-size:26px;letter-spacing:2px;color:var(--mut)}.wlforms span{margin:0 6px}
 .wlt{font-weight:800}.wlpy{display:block;font-size:13px;color:var(--mut);font-weight:700}
 .wltr{position:relative;width:min(340px,86vw);aspect-ratio:1;margin:6px auto;touch-action:none;border:3px dashed var(--line);border-radius:24px;background:var(--card)}
 .wltr canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
 .wlbar{height:10px;border-radius:6px;background:var(--line);max-width:340px;margin:6px auto;overflow:hidden}.wlbar i{display:block;height:100%;background:var(--ok);width:0;transition:width .2s}
 .wlph{display:grid;gap:10px;max-width:640px;margin:8px auto}@media(min-width:700px){.wlph{grid-template-columns:repeat(2,1fr)}}
 .wlph button{min-height:76px;border-radius:18px;border:3px solid var(--line);background:var(--card);cursor:pointer;padding:8px 12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px}
 .wlph button b{font-size:22px}.wlph button small{color:var(--mut)}.wlph button.h{border-color:var(--ok)}
 .wlcount{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;max-width:620px;margin:8px auto}
 .wlcount button{width:92px;height:92px;border-radius:20px;border:3px solid var(--line);background:var(--card);cursor:pointer;padding:6px;position:relative}.wlcount button img.pic{width:100%;height:100%;object-fit:contain;pointer-events:none}
 .wlcount button.h{border-color:var(--ok);background:#E8F4EA}.wlcount button span{position:absolute;top:-10px;right:-8px;background:var(--ok);color:#fff;border-radius:14px;min-width:28px;height:28px;line-height:28px;font-weight:900}
 .wlbig{font-size:52px;font-weight:900;color:var(--pri);margin:4px 0}
 .wlans{min-height:62px;border:2px dashed var(--line);border-radius:16px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;padding:8px;margin:8px auto;max-width:640px}
 .wltiles{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:640px;margin:8px auto}
 .wltiles button,.wlans button{min-height:52px;min-width:52px;padding:0 14px;border-radius:14px;border:2px solid var(--line);background:var(--card);font-size:22px;font-weight:800;cursor:pointer}
 .wlans button{background:#EEF4FF;border-color:var(--pri)}.wltiles button[disabled]{opacity:.25}.wlans.bad{border-color:var(--bad);animation:wlsh .35s}.wlans.ok{border-color:var(--ok);background:#E8F4EA}
 .wlslots{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0}.wlslots i{min-width:40px;height:52px;border-bottom:4px solid var(--line);font-style:normal;font-size:30px;font-weight:900;line-height:52px}.wlslots i.f{border-color:var(--ok)}
 .wltiles button.no{animation:wlsh .35s;border-color:var(--bad)}@keyframes wlsh{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
 [dir=rtl].wlans,[dir=rtl].wltiles{direction:rtl}`);
 const p=ctx.p,pre=isPreReader(p),el=ctx.el,T=L4;
 const age=p.age!=null?+p.age:(p.grade!=null?+p.grade+6:8);
 const band=pre?0:age<=9?1:2;
 const ui=curLang();
 const MORE=WL_LANGS.map(x=>x.id).filter(x=>!['ar','en','uz','ru'].includes(x));
 const LG=ctx.room==='more'?MORE:ctx.tgt?[ctx.tgt]:WL_LANGS.map(x=>x.id);
 const lock=!!ctx.tgt&&LG.length===1;
 let lg=lock?ctx.tgt:LG.includes(p.wlLang)?p.wlLang:null;
 const TX={choose:{en:'Choose a language',uz:'Tilni tanlang',ru:'Выбери язык',ar:'اختر لغة'},
  change:{en:'Languages',uz:'Tillar',ru:'Языки',ar:'اللغات'},menu:{en:'Menu',uz:'Menyu',ru:'Меню',ar:'القائمة'},
  tap:{en:'Listen & tap',uz:'Tingla va bos',ru:'Слушай и нажимай',ar:'استمع واضغط'},
  hello:{en:'Greetings',uz:'Salomlashish',ru:'Приветствия',ar:'التحيات'},
  count:{en:'Count with me',uz:'Men bilan sana',ru:'Считай со мной',ar:'عُدّ معي'},
  abc:{en:'Letters',uz:'Harflar',ru:'Буквы',ar:'الحروف'},abczh:{en:'Pinyin & characters',uz:'Pinyin va ierogliflar',ru:'Пиньинь и иероглифы',ar:'البينيين والرموز'},
  trace:{en:'Trace',uz:'Chizib chiq',ru:'Обведи',ar:'تتبّع'},
  match:{en:'Word & picture',uz:'Soʻz va rasm',ru:'Слово и картинка',ar:'الكلمة والصورة'},
  read:{en:'Read it',uz:'Oʻqib koʻr',ru:'Прочитай',ar:'اقرأ'},
  hear:{en:'Listen & choose',uz:'Tingla va tanla',ru:'Слушай и выбирай',ar:'استمع واختر'},
  build:{en:'Phrase builder',uz:'Ibora tuz',ru:'Собери фразу',ar:'ركّب العبارة'},
  spell:{en:'Spell it',uz:'Harflab yoz',ru:'Напиши по буквам',ar:'تهجَّ الكلمة'},
  review:{en:'Review',uz:'Takrorlash',ru:'Повторение',ar:'مراجعة'},
  hTap:{en:'Listen, then tap the picture.',uz:'Tingla, keyin rasmni bos.',ru:'Послушай и нажми на картинку.',ar:'استمع ثم اضغط على الصورة.'},
  hHello:{en:'Tap a card, listen, and say it out loud.',uz:'Kartani bos, tingla va ovoz chiqarib ayt.',ru:'Нажми на карточку, послушай и повтори вслух.',ar:'اضغط على البطاقة، استمع، وردّدها بصوت عالٍ.'},
  hCount:{en:'Tap each one and count together.',uz:'Har birini bosib, birga sanaymiz.',ru:'Нажимай на каждый и считай вместе.',ar:'اضغط على كل واحد ولنعُدّ معًا.'},
  hAbc:{en:'Tap every letter to hear its name and a word.',uz:'Har bir harfni bosib, nomini va soʻzni tingla.',ru:'Нажми на каждую букву: услышишь её название и слово.',ar:'اضغط على كل حرف لتسمع اسمه وكلمة.'},
  hTrace:{en:'Trace over the letter with your finger.',uz:'Harf ustidan barmogʻing bilan yurib chiq.',ru:'Обведи букву пальцем.',ar:'تتبّع الحرف بإصبعك.'},
  hBuild:{en:'Listen, then tap the words in the right order.',uz:'Tingla, keyin soʻzlarni toʻgʻri tartibda bos.',ru:'Послушай и нажимай слова по порядку.',ar:'استمع ثم اضغط على الكلمات بالترتيب الصحيح.'},
  hSpell:{en:'Listen, then tap the letters in order.',uz:'Tingla, keyin harflarni tartib bilan bos.',ru:'Послушай и нажимай буквы по порядку.',ar:'استمع ثم اضغط على الحروف بالترتيب.'},
  qMatch:{en:'Which word is this? Tap to listen.',uz:'Bu qaysi soʻz? Bosib tingla.',ru:'Какое это слово? Нажми, чтобы послушать.',ar:'ما هذه الكلمة؟ اضغط لتستمع.'},
  qHear:{en:'Listen. What does it mean?',uz:'Tingla. Bu nimani anglatadi?',ru:'Послушай. Что это значит?',ar:'استمع. ماذا تعني؟'},
  qSound:{en:'How do you say this letter? Tap to listen.',uz:'Bu harf qanday aytiladi? Bosib tingla.',ru:'Как называется эта буква? Нажми, чтобы послушать.',ar:'كيف يُنطق هذا الحرف؟ اضغط لتستمع.'},
  qPy:{en:'How do you say this character? Tap to listen.',uz:'Bu belgi qanday oʻqiladi? Bosib tingla.',ru:'Как читается этот иероглиф? Нажми, чтобы послушать.',ar:'كيف يُقرأ هذا الرمز؟ اضغط لتستمع.'},
  qMean:{en:'What does this mean?',uz:'Bu nimani anglatadi?',ru:'Что это значит?',ar:'ماذا يعني هذا؟'},
  check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'},clear:{en:'Clear',uz:'Tozalash',ru:'Стереть',ar:'امسح'},
  none:{en:'Nothing to review today. Come back tomorrow!',uz:'Bugun takrorlash yoʻq. Ertaga qayting!',ru:'Сегодня нечего повторять. Приходи завтра!',ar:'لا شيء للمراجعة اليوم. عُد غدًا!'},
  due:{en:'to review',uz:'takrorlash',ru:'повторить',ar:'للمراجعة'},
  forms:{en:'alone · start · middle · end',uz:'alohida · boshida · oʻrtada · oxirida',ru:'отдельно · начало · середина · конец',ar:'منفصل · أول · وسط · آخر'},
  win:{en:'Well done!',uz:'Barakalla!',ru:'Молодец!',ar:'أحسنت!'},
  winL:{en:'Great listening!',uz:'Zoʻr tingladingiz!',ru:'Ты отлично слушаешь!',ar:'استماع رائع!'},
  lose:{en:'Good try! Let’s practise again.',uz:'Yaxshi urinish! Yana mashq qilamiz.',ru:'Хорошая попытка! Потренируемся ещё.',ar:'محاولة جيدة! لنتدرّب مرة أخرى.'}};
 const ICON={tap:'<path d="M6 12h4l6-5v18l-6-5H6z"/><path d="M21 11c1.5 1.5 1.5 8.5 0 10M24.5 8c3.5 3.5 3.5 12.5 0 16"/>',
  hello:'<path d="M5 6h22v14H13l-6 5v-5H5z"/><path d="M11 13h10"/>',count:'<circle cx="9" cy="10" r="3"/><circle cx="23" cy="10" r="3"/><circle cx="9" cy="22" r="3"/><circle cx="23" cy="22" r="3"/><circle cx="16" cy="16" r="3"/>',
  abc:'<path d="M4 25l6-17 6 17M6.5 19h7"/><circle cx="23" cy="21" r="4"/><path d="M27 17v8"/>',trace:'<path d="M6 26l2-5L21 8l3 3L11 24zM18 11l3 3"/><path d="M4 29h24" stroke-dasharray="2 3"/>',
  match:'<path d="M4 7h11v11H4zM17 14h11v11H17z"/><path d="M15 12.5h2M9.5 18v3.5h7.5"/>',read:'<path d="M16 8c-3-2-7-2.5-11-2v18c4-.5 8 0 11 2 3-2 7-2.5 11-2V6c-4-.5-8 0-11 2zM16 8v18"/>',
  hear:'<path d="M9 21c0 3 2 5 5 5s4-2 4-4c0-3 5-4 5-10a7 7 0 0 0-14 0"/><path d="M13 12a3 3 0 0 1 6 0"/>',build:'<path d="M3 12h7.5v8.5H3zM12.3 12h7.5v8.5h-7.5zM21.5 12H29v8.5h-7.5z"/>',
  spell:'<path d="M4 8h24v16H4z"/><path d="M8 13h2M13 13h2M18 13h2M23 13h1M9 19h14"/>',review:'<path d="M26 16a10 10 0 1 1-3-7.1"/><path d="M26 5v5h-5"/>'};
 const ico=k=>`<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;
 const SPK0='<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12h4l6-5v18l-6-5H6z"/><path d="M21 11c1.5 1.5 1.5 8.5 0 10M24.5 8c3.5 3.5 3.5 12.5 0 16"/></svg>';
 // ---------- helpers ----------
 const timers=[];const later=(f,ms)=>timers.push(setTimeout(()=>{if(el.isConnected)f()},ms));
 let obs=null;const clear=()=>{timers.forEach(clearTimeout);timers.length=0;if(obs){obs.disconnect();obs=null}};
 const onPause=()=>{if(!el.isConnected){window.removeEventListener('llc-pause',onPause);return}clear()};window.addEventListener('llc-pause',onPause);
 const LI=id=>WL_LANGS.find(x=>x.id===id);
 const D=l=>LI(l)&&LI(l).dir==='rtl'?` dir="rtl" lang="${l}"`:` lang="${l}"`;
 const M=()=>WL(lg);
 const speak=(t,l)=>{try{say(t,l||lg)}catch(e){}};
 const tx=(t,l,py)=>`<span class="wlt"${D(l||lg)}>${esc(t)}</span>${py?`<span class="wlpy">${esc(py)}</span>`:''}`;
 const today=()=>{try{return dayNo(p)}catch(e){return Math.floor(Date.now()/864e5)}};
 const INT=[1,3,7,14,30,60];
 // Leitner store per language: p.wlR[lg][key]={b:box,d:dueDay}
 const LS=()=>{p.wlR=p.wlR||{};return p.wlR[lg]=p.wlR[lg]||{}};
 function lt(key,ok){const s=LS(),r=s[key]||{b:-1,d:0};r.b=ok?Math.min(INT.length-1,r.b+1):0;r.d=today()+INT[Math.max(0,r.b)];s[key]=r}
 const dueKeys=()=>{const s=LS(),t=today();return Object.keys(s).filter(k=>s[k].d<=t)};
 // meaning of a word/phrase in the child's UI language (English when learning the UI language itself)
 const ml=()=>ui===lg?(ui==='en'?'ar':'en'):ui;
 const wMean=w=>WL(ml()).words[w.i].t;
 const pMean=ph=>(WL_PM[ph.k]||{})[ml()]||(WL_PM[ph.k]||{}).en||'';
 const visual=w=>w.e?pic(w.e):w.col?`<i class="wlsw" style="background:${w.col}"></i>`:w.n?`<span class="wlnd">${'<i></i>'.repeat(w.n)}</span>`:'';
 // word pool grows with the level: t0 food/animals/1–5 · t1 +family/nature · t2 +colours/home/6–10 · t3+ everything
 function wordPool(){const t=tier(ctx,5),th={food:0,ani:0,num:0,fam:1,nat:1,col:2,home:2};
  return M().words.filter(w=>(th[w.th]??0)<=t&&(w.th!=='num'||w.n<=(band===0||t<2?5:10)))}
 // letters introduced so far (whole set by the top step); zh: pinyin units for letters, characters for tracing/reading
 function letterSet(kind){let L=M().letters;if(lg==='zh')L=L.filter(l=>kind==='chr'?l.grp==='chr':l.grp!=='chr');
  const t=tier(ctx,6),n=Math.min(L.length,Math.max(6,Math.ceil(L.length*(t+1)/6)));return L.slice(0,n)}
 // prefer due, then unseen, then the rest (Leitner-driven choice of what to practise)
 function prio(arr,key,n){const s=LS(),t=today();const due=arr.filter(x=>s[key(x)]&&s[key(x)].d<=t),un=arr.filter(x=>!s[key(x)]),rest=arr.filter(x=>s[key(x)]&&s[key(x)].d>t);
  return [...shuffle(due),...shuffle(un),...shuffle(rest)].slice(0,n)}
 const head=(mode)=>`<div class="wlh"><button class="wlb" data-menu>‹ ${esc(T(TX.menu))}</button><b>${esc(T(TX[mode]||TX.tap))}</b><span class="wlb" style="border:0;background:none"${D(lg)}>${esc(LI(lg).self)}</span></div>`;
 const bindHead=()=>{const b=$('[data-menu]',el);if(b)b.onclick=()=>{sfx('tap');stopSpeak();menu()}};
 const winMsg=k=>T(TX[k]||TX.win);
 // ---------- language picker ----------
 function picker(){clear();el.innerHTML=`<div class="wlw"><h2 style="margin:4px 0">${esc(T(TX.choose))}</h2>
  <div class="wllg">${WL_LANGS.filter(L=>LG.includes(L.id)).map(L=>`<button data-l="${L.id}" class="${L.id===lg?'on':''}"><b${D(L.id)}>${esc(L.self)}</b><small>${esc(L.en)}${ui!=='en'?' · '+esc(T(WL_SELF4[L.id])):''}</small></button>`).join('')}</div></div>`;
  autoSay(T(TX.choose));
  $$('[data-l]',el).forEach(b=>b.onclick=()=>{sfx('tap');lg=b.dataset.l;p.wlLang=lg;save();$$('[data-l]',el).forEach(x=>x.classList.toggle('on',x===b));speak(LI(lg).self,lg);later(menu,pre?1300:500)})}
 // ---------- menu ----------
 // at most 4 activities at once (best fit for the age first), the rest behind "More activities".
 // In a language room, an activity that has its own game in the same room (Listen & Tap, Phrase Builder, Letters & tracing) is left out here, so nothing shows twice.
 // Review shows only when something is due (no empty "nothing to review" screen).
 const inRm=id=>{try{return !!ctx.room&&typeof roomItems==='function'&&roomItems(p,ctx.room).some(([x])=>x===id)}catch(e){return false}};
 function modes(){const cyrLat=['latin','cyr'].includes(LI(lg).type);let L;
  if(band===0)L=['tap','hello','count'];
  else if(band===1)L=['abc','match','hello','tap','trace','count'];
  else L=['read','hear','build',...(cyrLat?['spell']:[]),'abc','match','trace'];
  if(inRm('listentap'))L=L.filter(m=>m!=='tap');if(inRm('phrasebuilder'))L=L.filter(m=>m!=='build');if(inRm('letters'))L=L.filter(m=>m!=='trace');
  if(dueKeys().length)L.splice(Math.min(3,L.length),0,'review');
  return L}
 const MD={tap:{en:'Hear a word, then tap its picture.',uz:'Soʻzni eshit, keyin rasmini bos.',ru:'Послушай слово и нажми на картинку.',ar:'استمع إلى الكلمة ثم اضغط على صورتها.'},
  hello:{en:'Tap a greeting, listen and say it aloud.',uz:'Salomlashuvni bos, tingla va ovoz chiqarib ayt.',ru:'Нажми на приветствие, послушай и повтори вслух.',ar:'اضغط على التحية واستمع وردّدها بصوت عالٍ.'},
  count:{en:'Tap each thing and count out loud.',uz:'Har birini bos va ovoz chiqarib sana.',ru:'Нажимай на каждый предмет и считай вслух.',ar:'اضغط على كل شيء وعُدّ بصوت عالٍ.'},
  abc:{en:'Tap a letter to hear its name and a word.',uz:'Harfni bos: nomini va bir soʻzni eshitasan.',ru:'Нажми на букву: услышишь её название и слово.',ar:'اضغط على حرف لتسمع اسمه وكلمة.'},
  abczh:{en:'Tap a sound or character to hear it.',uz:'Tovush yoki belgini bosib tingla.',ru:'Нажми на звук или иероглиф, чтобы услышать.',ar:'اضغط على صوت أو رمز لتسمعه.'},
  trace:{en:'Trace a letter with your finger.',uz:'Harfni barmogʻing bilan chizib chiq.',ru:'Обведи букву пальцем.',ar:'تتبّع الحرف بإصبعك.'},
  match:{en:'Learn new words, then match word and picture.',uz:'Yangi soʻzlarni oʻrgan, keyin soʻz va rasmni moslashtir.',ru:'Выучи новые слова, потом соедини слово и картинку.',ar:'تعلّم كلمات جديدة ثم طابق الكلمة بالصورة.'},
  read:{en:'See a letter or word and pick its sound or meaning.',uz:'Harf yoki soʻzni koʻr, uning tovushi yoki maʼnosini tanla.',ru:'Посмотри на букву или слово и выбери звук или значение.',ar:'انظر إلى حرف أو كلمة واختر صوتها أو معناها.'},
  hear:{en:'Hear a word or phrase and pick what it means.',uz:'Soʻz yoki iborani eshit va maʼnosini tanla.',ru:'Послушай слово или фразу и выбери, что это значит.',ar:'استمع إلى كلمة أو عبارة واختر معناها.'},
  build:{en:'Put word tiles in order to make a phrase.',uz:'Soʻzlarni tartib bilan qoʻyib ibora tuz.',ru:'Расставь слова по порядку и собери фразу.',ar:'رتّب الكلمات لتصنع عبارة.'},
  spell:{en:'Hear a word, then tap its letters in order.',uz:'Soʻzni eshit, keyin harflarini tartib bilan bos.',ru:'Послушай слово и нажимай его буквы по порядку.',ar:'استمع إلى الكلمة ثم اضغط حروفها بالترتيب.'},
  review:{en:'Words you met before that are due today.',uz:'Avval koʻrgan, bugun takrorlanadigan soʻzlar.',ru:'Слова, которые пора повторить сегодня.',ar:'كلمات تعرّفت عليها وحان وقت مراجعتها اليوم.'}};
 const MOREL={en:'More activities',uz:'Yana mashgʻulotlar',ru:'Ещё занятия',ar:'أنشطة أخرى'},LESS={en:'Show fewer',uz:'Kamroq koʻrsatish',ru:'Показать меньше',ar:'أظهر أقل'};
 let showAll=false;
 function menu(){clear();stopSpeak();const nd=dueKeys().length;const L=modes(),main=L.slice(0,4),rest=L.slice(4);
  const tile=m=>{const zh=m==='abc'&&lg==='zh';return `<button data-m="${m}">${ico(m)}<span>${esc(T(zh?TX.abczh:TX[m]))}</span>${pre?'':`<small class="wlmd"${langAttr()}>${esc(T(zh?MD.abczh:MD[m]))}</small>`}${m==='review'&&nd?`<span class="due">${nd} ${esc(T(TX.due))}</span>`:''}</button>`};
  el.innerHTML=`<div class="wlw"><div class="wlh">${lock?'<span></span>':`<button class="wlb" data-chg>‹ ${esc(T(TX.change))}</button>`}<b${D(lg)} style="font-size:26px">${esc(LI(lg).self)}</b><span></span></div>
  <div class="wlm ${pre?'pre':''}">${main.map(tile).join('')}${showAll?rest.map(tile).join(''):''}</div>
  ${rest.length?`<button class="wlb" id="wlmore" style="margin-top:6px"${langAttr()}>${esc(T(showAll?LESS:MOREL))}${showAll?'':' ('+rest.length+')'}</button>`:''}</div>`;
  if($('[data-chg]',el))$('[data-chg]',el).onclick=()=>{sfx('tap');picker()};
  const mb=$('#wlmore',el);if(mb)mb.onclick=()=>{sfx('tap');showAll=!showAll;menu()};
  $$('[data-m]',el).forEach(b=>b.onclick=()=>{sfx('tap');const m=b.dataset.m;if(pre)autoSay(T(TX[m]));later(()=>MODES[m](),pre?600:0)})}
 // ---------- 1. Listen & tap (all ages; no fail screen) ----------
 function mTap(){clear();const t=tier(ctx,5),n=band===0?[2,3,3,4,4][t]:[3,4,4,5,6][t],len=band===0?4:5;
  const P=wordPool();const targets=prio(P,w=>'w'+w.k,len);
  const R={i:0,miss:0,items:targets.map(w=>{const others=P.filter(v=>v.k!==w.k&&(v.e?v.e!==w.e:true));const same=others.filter(v=>v.th===w.th),diff=others.filter(v=>v.th!==w.th);
   const picks=(t>=3?[...shuffle(same),...shuffle(diff)]:shuffle(others)).slice(0,n-1);return{w,opts:shuffle([w,...picks]),first:true}})};
  function draw(){const it=R.items[R.i];
   el.innerHTML=`<div class="wlw">${head('tap')}<p class="wlhow">${esc(T(TX.hTap))}</p><div class="wldots">${R.items.map((_,i)=>`<i class="${i<R.i?'f':''}"></i>`).join('')}</div>
   <button class="wlspk" id="wlspk" aria-label="Listen">${SPK0}</button>${band>=1?`<div class="wlbig" style="font-size:30px">${tx(it.w.t,lg,it.w.py)}</div>`:''}
   <div class="wlg n${n}">${it.opts.map((o,j)=>`<button class="wlc" data-j="${j}">${visual(o)}</button>`).join('')}</div></div>`;bindHead();
   const play=()=>{speak(it.w.t);const b=$('#wlspk',el);if(b){b.classList.add('on');later(()=>b.classList.remove('on'),1000)}};
   $('#wlspk',el).onclick=play;later(play,350);
   $$('.wlc',el).forEach(b=>b.onclick=()=>{if(b.disabled)return;const o=it.opts[+b.dataset.j];
    if(o.k===it.w.k){b.classList.add('ok');$$('.wlc',el).forEach(x=>x.disabled=true);sfx('good');speak(it.w.t);lt('w'+it.w.k,it.first);R.i++;
     later(()=>{if(R.i>=R.items.length){save();ctx.win(winMsg('winL'),R.miss===0,mTap,'listening')}else draw()},1100)}
    else{b.classList.add('no');b.disabled=true;it.first=false;R.miss++;sfx(pre?'tap':'bad');later(play,400)}})}
  draw()}
 // ---------- 2. Greetings: listen and say it aloud ----------
 function mHello(){clear();const ks=band===0?['hello','salam','reply','thanks','goodbye','yes','no']:['hello','salam','reply','thanks','please','sorry','goodbye','morning','howareyou','fine','myname','whatname'];
  const t=tier(ctx,5),all=M().phrases.filter(x=>ks.includes(x.k));const n=Math.min(all.length,band===0?3+t:5+t*2);const set=all.slice(0,n);const heard=new Set();
  el.innerHTML=`<div class="wlw">${head('hello')}<p class="wlhow">${esc(T(TX.hHello))}</p><div class="wldots" id="wld">${set.map(()=>'<i></i>').join('')}</div>
  <div class="wlph">${set.map((x,j)=>`<button data-j="${j}"><b${D(lg)}>${esc(x.t)}</b>${x.py?`<span class="wlpy">${esc(x.py)}</span>`:''}<small${langAttr()}>${esc(pMean(x))}</small></button>`).join('')}</div></div>`;bindHead();
  autoSay(T(TX.hHello));
  $$('.wlph button',el).forEach(b=>b.onclick=()=>{const x=set[+b.dataset.j];speak(x.t);b.classList.add('h');heard.add(x.k);lt('p'+x.k,true);
   $$('#wld i',el).forEach((d,i)=>d.classList.toggle('f',i<heard.size));
   if(heard.size===set.length){save();later(()=>ctx.win(winMsg('win'),true,mHello,'speaking'),1800)}})}
 // ---------- 3. Count with me ----------
 function mCount(){clear();const t=tier(ctx,5),maxN=band===0?[3,4,5,5,5][t]:[5,6,8,10,10][t];
  const nums=M().words.filter(w=>w.th==='num');const objs=['🍎','🍊','🍌','⭐','🌸','🎈','⚽','🐟','🐦','🌳'];let round=0;
  function draw(){const n=Math.max(2,maxN-(round===0?1:0)-(round===1?0:Math.floor(Math.random()*2))),e=objs[(round*3+t+n)%objs.length];let c=0;
   el.innerHTML=`<div class="wlw">${head('count')}<p class="wlhow">${esc(T(TX.hCount))}</p><div class="wldots">${[0,1,2].map(i=>`<i class="${i<round?'f':''}"></i>`).join('')}</div>
   <div class="wlbig" id="wln">&nbsp;</div><div class="wlcount">${Array.from({length:n},(_,j)=>`<button data-j="${j}">${pic(e)}</button>`).join('')}</div></div>`;bindHead();
   autoSay(T(TX.hCount));
   $$('.wlcount button',el).forEach(b=>b.onclick=()=>{if(b.classList.contains('h'))return;c++;b.classList.add('h');b.insertAdjacentHTML('beforeend',`<span>${c}</span>`);const w=nums[c-1];
    $('#wln',el).innerHTML=tx(w.t,lg,w.py);speak(w.t);sfx('pop');
    if(c===n){lt('w'+w.k,true);round++;later(()=>{if(round>=3){save();ctx.win(winMsg('win'),true,mCount,'counting')}else draw()},1400)}})}
  draw()}
 // ---------- 4. Letters: tap-to-hear grid (name, then example word) ----------
 function letterCard(l){const ab=LI(lg).type==='abjad',lat=['latin','cyr'].includes(LI(lg).type);
  const NJ='اأإآدذرزوؤڈڑژے';const forms=ab?(NJ.includes(l.g)?[l.g,l.g,'ـ'+l.g,'ـ'+l.g]:[l.g,l.g+'ـ','ـ'+l.g+'ـ','ـ'+l.g]):null;
  return `<div class="wlcard"><div><div class="gl"${D(lg)}>${esc(l.g)}${lat&&l.g.toLowerCase()!==l.g?' '+esc(l.g.toLowerCase()):''}</div>
  ${lg==='zh'&&l.grp!=='chr'?`<span class="wlpy">${esc(l.say)} ${esc(l.rn)}</span>`:band>=1?`<span class="wlpy">${esc(l.rn)}</span>`:''}</div>
  <div class="ex">${l.e?pic(l.e):''}<span>${tx(l.w,lg,l.py)}<small class="wlpy">${esc(l.m)}</small></span></div>
  ${forms?`<div style="width:100%"><div class="wlforms" lang="${lg}" dir="${ui==='ar'?'rtl':'ltr'}">${forms.map(f=>`<span>${f}</span>`).join('')}</div><small class="wlpy"${langAttr()}>${esc(T(TX.forms))}</small></div>`:''}</div>`}
 function sayLetter(l){speak(l.say);if(l.w&&l.w!==l.say)later(()=>speak(l.w),1100)}
 function mAbc(){clear();const L=letterSet('abc');const goal=Math.min(L.length,8+tier(ctx,5)*2);const h=new Set();let cur=L[L.length-1];
  function draw(){el.innerHTML=`<div class="wlw">${head(lg==='zh'?'abczh':'abc')}<p class="wlhow">${esc(T(TX.hAbc))}</p><div class="wlbar"><i id="wlpb" style="width:${Math.round(100*h.size/goal)}%"></i></div>
   <div id="wlcd">${letterCard(cur)}</div><div class="wlabc"${D(lg)}>${L.map(l=>`<button data-i="${l.i}" class="${h.has(l.i)?'h':''}">${esc(l.g)}${lg==='zh'&&l.grp!=='chr'?`<small>${esc(l.say)}</small>`:''}</button>`).join('')}</div></div>`;bindHead();
   $$('.wlabc button',el).forEach(b=>b.onclick=()=>{const l=M().letters[+b.dataset.i];cur=l;h.add(l.i);b.classList.add('h');lt('l'+l.i,true);$('#wlcd',el).innerHTML=letterCard(l);$('#wlpb',el).style.width=Math.round(100*Math.min(1,h.size/goal))+'%';sayLetter(l);
    if(h.size===goal){save();later(()=>ctx.win(winMsg('win'),true,mAbc,'letters'),2300)}})}
  draw()}
 // ---------- 5. Trace: cover the faint glyph with your finger (coverage of its pixels) ----------
 function mTrace(){clear();let L=lg==='zh'?letterSet('chr'):letterSet('abc');const t=tier(ctx,5);const lat=['latin','cyr'].includes(LI(lg).type);
  const picks=prio(L.slice(-Math.max(6,Math.ceil(L.length/2))),l=>'l'+l.i,3);let k=0,first=true;
  const FONT={ar:'"Noto Naskh Arabic","Geeza Pro","Arial"',ur:'"Noto Nastaliq Urdu","Noto Naskh Arabic","Geeza Pro","Arial"',zh:'"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif',hi:'"Noto Sans Devanagari","Kohinoor Devanagari",sans-serif'}[lg]||'system-ui,"Segoe UI",Roboto,sans-serif';
  function draw(){const l=picks[k];const glyph=lat&&t>=3?l.g.toLowerCase():l.g;
   el.innerHTML=`<div class="wlw">${head('trace')}<p class="wlhow">${esc(T(TX.hTrace))}</p><div class="wldots">${picks.map((_,i)=>`<i class="${i<k?'f':''}"></i>`).join('')}</div>
   <div class="wltr" id="wltr"><canvas id="wlg"></canvas><canvas id="wli"></canvas></div><div class="wlbar"><i id="wlpb"></i></div>
   <div class="row" style="justify-content:center;gap:8px"><button class="wlb" id="wlhear">${SPK0.replace('<svg','<svg width="20" height="20"')} ${esc(l.g)}</button><button class="wlb" id="wlclr">${esc(T(TX.clear))}</button></div></div>`;bindHead();
   const box=$('#wltr',el),cg=$('#wlg',el),ci=$('#wli',el);const S=Math.round(box.clientWidth*(window.devicePixelRatio>1?2:1))||340;[cg,ci].forEach(c=>{c.width=S;c.height=S});
   const g=cg.getContext('2d'),ink=ci.getContext('2d');let fs=S*.7;g.font=`800 ${fs}px ${FONT}`;const w0=g.measureText(glyph).width;if(w0>S*.82){fs=fs*S*.82/w0}
   g.font=`800 ${fs}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#D9D3C3';g.fillText(glyph,S/2,S*.53);
   const md=g.getImageData(0,0,S,S).data;const step=4;let tot=0;const mask=[];for(let y=0;y<S;y+=step)for(let x=0;x<S;x+=step){const a=md[(y*S+x)*4+3]>40;mask.push(a);if(a)tot++}
   const lw=Math.max(14,fs*.13);
   // 'near' = the glyph widened by the finger line, so ink just beside a thin stroke is not counted as outside
   const nc=document.createElement('canvas');nc.width=nc.height=S;const ng=nc.getContext('2d');ng.font=g.font;ng.textAlign='center';ng.textBaseline='middle';ng.lineWidth=lw*1.6;ng.lineJoin='round';
   ng.fillText(glyph,S/2,S*.53);ng.strokeText(glyph,S/2,S*.53);const nd=ng.getImageData(0,0,S,S).data;const near=[];for(let y=0;y<S;y+=step)for(let x=0;x<S;x+=step)near.push(nd[(y*S+x)*4+3]>40);ink.lineCap='round';ink.lineJoin='round';ink.strokeStyle='rgba(46,111,214,.85)';ink.lineWidth=lw;
   let down=false,last=null,done=false;const pos=e=>{const r=ci.getBoundingClientRect();return[(e.clientX-r.left)*S/r.width,(e.clientY-r.top)*S/r.height]};
   function score(){const d=ink.getImageData(0,0,S,S).data;let cov=0,out=0,inkN=0,j=0;for(let y=0;y<S;y+=step)for(let x=0;x<S;x+=step){const a=d[(y*S+x)*4+3]>40;if(a){inkN++;if(!near[j])out++}if(a&&mask[j])cov++;j++}
    return{c:tot?cov/tot:0,o:inkN?out/inkN:0}}
   ci.onpointerdown=e=>{if(done)return;down=true;last=pos(e);try{ci.setPointerCapture(e.pointerId)}catch(x){}ink.beginPath();ink.arc(last[0],last[1],lw/2,0,7);ink.fillStyle=ink.strokeStyle;ink.fill()};
   ci.onpointermove=e=>{if(!down||done)return;const q=pos(e);ink.beginPath();ink.moveTo(last[0],last[1]);ink.lineTo(q[0],q[1]);ink.stroke();last=q};
   ci.onpointerup=ci.onpointercancel=()=>{if(!down||done)return;down=false;const s=score();$('#wlpb',el).style.width=Math.min(100,Math.round(s.c/.7*100))+'%';
    if(s.c>=.7&&s.o<.5){done=true;sfx('good');lt('l'+l.i,first);sayLetter(l);k++;later(()=>{if(k>=picks.length){save();ctx.win(winMsg('win'),first,mTrace,'writing')}else draw()},1600)}
    else if(s.o>=.6&&s.c<.7){first=false}};
   $('#wlhear',el).onclick=()=>sayLetter(l);$('#wlclr',el).onclick=()=>{ink.clearRect(0,0,S,S);$('#wlpb',el).style.width='0'};
   later(()=>sayLetter(l),300)}
  draw()}
 // ---------- quizRun wrapper: audio first (plays the prompt clip once per new question), Leitner update, win/lose ----------
 function quiz(mode,items,again,audio){clear();if(!items.length){el.innerHTML=`<div class="wlw">${head(mode)}<p class="wlbig" style="font-size:22px"${langAttr()}>${esc(T(TX.none))}</p></div>`;bindHead();return}
  const wrap=document.createElement('div');el.innerHTML=`<div class="wlw">${head(mode)}</div>`;$('.wlw',el).appendChild(wrap);bindHead();
  const sub={...ctx,el:wrap};
  if(audio){let lastKey='';obs=new MutationObserver(()=>{const b=$('.qtools [data-say]',wrap),s=$('#qsub',wrap),pl=$('.pill',wrap);if(!b||!s)return;const key=(pl?pl.textContent:'')+b.dataset.say;
    if(key!==lastKey){lastKey=key;later(()=>speak(b.dataset.say,b.dataset.lang),250)}});obs.observe(wrap,{childList:true,subtree:true})}
  quizRun(sub,{items,title:'',skill:'world languages',stars:false,onDone:res=>{if(obs){obs.disconnect();obs=null}const miss=new Set(res.missed||[]);items.forEach(it=>it.wk&&lt(it.wk,!miss.has(it)));save();
   if(res.right>=Math.ceil(res.total*.6))ctx.win(winMsg(audio?'winL':'win'),res.right===res.total,again,'world languages');else ctx.lose(T(TX.lose),again)}})}
 const nOpt=()=>[3,3,4,4,5][tier(ctx,5)];
 const uniqT=(arr,f)=>{const s=new Set();return arr.filter(x=>{const k=f(x);if(s.has(k))return false;s.add(k);return true})};
 // word → picture → choose the written word (options spoken in the target language)
 function itMatch(w){const P=uniqT(wordPool().filter(v=>v.k!==w.k&&v.t!==w.t&&(!v.e||v.e!==w.e)),v=>v.t);const same=P.filter(v=>v.th===w.th);
  const o=shuffle([w,...(tier(ctx,5)>=2?[...shuffle(same),...shuffle(P)]:shuffle(P)).filter((v,i,a)=>a.indexOf(v)===i).slice(0,nOpt()-1)]);
  return{q:T(TX.qMatch),lang:ui,pre:`<div class="wlqp"><div class="wlc">${visual(w)}</div></div>`,o:o.map(v=>v.t),oh:o.map(v=>tx(v.t,lg,v.py)),os:o.map(v=>v.t),olang:lg,r:o.indexOf(w),wk:'w'+w.k,big:band===1}}
 // hear the target word/phrase → choose its meaning in the child's language
 function itHear(x,isP){const pool=isP?M().phrases.filter(v=>!v.sacred&&v.k!==x.k&&pMean(v)!==pMean(x)):wordPool().filter(v=>v.k!==x.k&&wMean(v)!==wMean(x));
  const mean=v=>isP?pMean(v):wMean(v);const o=shuffle([x,...uniqT(shuffle(pool),mean).slice(0,nOpt()-1)]);
  return{q:'🔊',say:x.t,lang:lg,pre:`<p class="wlhow"${langAttr()}>${esc(T(TX.qHear))}</p>`,o:o.map(mean),olang:ml(),r:o.indexOf(x),wk:(isP?'p':'w')+x.k}}
 // see a letter/character → choose how it sounds (each option speaks its letter)
 function itSound(l,L){const zc=l.grp==='chr';const P=uniqT(shuffle(L.filter(v=>v.i!==l.i&&v.rn!==l.rn&&v.say!==l.say)),v=>v.rn);const o=shuffle([l,...P.slice(0,nOpt()-1)]);
  return{q:T(zc?TX.qPy:TX.qSound),lang:ui,pre:`<div class="wlbig" style="font-size:84px"${D(lg)}>${esc(l.g)}</div>`,o:o.map(v=>v.rn),os:o.map(v=>v.say),olang:lg,r:o.indexOf(l),wk:'l'+l.i}}
 // read a written word → choose its meaning
 function itRead(w){const P=uniqT(shuffle(wordPool().filter(v=>v.k!==w.k&&wMean(v)!==wMean(w))),wMean);const o=shuffle([w,...P.slice(0,nOpt()-1)]);
  return{q:T(TX.qMean),lang:lg,say:w.t,pre:`<div class="wlbig" style="font-size:44px"${D(lg)}>${esc(w.t)}</div>`,o:o.map(wMean),olang:ml(),r:o.indexOf(w),wk:'w'+w.k}}
 function mMatch(){quiz('match',prio(wordPool(),w=>'w'+w.k,6).map(itMatch),mMatch,false)}
 function mHear(){const t=tier(ctx,5),ws=prio(wordPool(),w=>'w'+w.k,t>=1?4:6).map(w=>itHear(w,false));
  const ps=t>=1?prio(M().phrases.filter(x=>!x.sacred),x=>'p'+x.k,2+Math.min(2,t-1)).map(x=>itHear(x,true)):[];quiz('hear',shuffle([...ws,...ps]),mHear,true)}
 function mRead(){const typ=LI(lg).type,t=tier(ctx,5);let items;
  if(typ==='latin')items=prio(wordPool(),w=>'w'+w.k,6).map(itRead);
  else{const L=lg==='zh'?[...letterSet('abc'),...letterSet('chr')].filter(l=>t>=2||l.grp==='chr'):letterSet('abc');const lets=prio(L,l=>'l'+l.i,4).map(l=>itSound(l,L));
   items=shuffle([...lets,...prio(wordPool(),w=>'w'+w.k,2).map(itRead)])}
  quiz('read',items,mRead,false)}
 function mReview(){const s=LS(),t=today();const keys=shuffle(dueKeys()).slice(0,8);const m=M();
  const items=keys.map(k=>{const id=k.slice(1);if(k[0]==='w'){const w=m.words.find(x=>x.k===id);return w&&(band===1?itMatch(w):itHear(w,false))}
   if(k[0]==='p'){const x=m.phrases.find(y=>y.k===id);return x&&itHear(x,true)}
   const l=m.letters[+id];if(!l)return null;const L=m.letters.filter(v=>v.grp===l.grp);return itSound(l,L)}).filter(Boolean);
  quiz('review',items,mReview,true)}
 // ---------- 6. Phrase builder ----------
 function mBuild(){clear();const t=tier(ctx,5);const P=M().phrases.filter(x=>!x.sacred&&x.tiles.length>=2&&(t>=2||x.tiles.length<=3));
  const set=prio(P.length?P:M().phrases.filter(x=>!x.sacred),x=>'p'+x.k,4);let k=0,first=true,tries=0;const rtl=LI(lg).dir==='rtl';
  function draw(){const x=set[k];let extra=[];if(t>=3){const o=shuffle(M().phrases.filter(y=>!y.sacred&&y.k!==x.k).flatMap(y=>y.tiles)).filter(w=>!x.tiles.includes(w));extra=o.slice(0,t>=4?2:1)}
   const tiles=shuffle([...x.tiles.map((w,i)=>({w,i})),...extra.map((w,i)=>({w,i:100+i}))]);const ans=[];tries=0;
   el.innerHTML=`<div class="wlw">${head('build')}<p class="wlhow">${esc(T(TX.hBuild))}</p><div class="wldots">${set.map((_,i)=>`<i class="${i<k?'f':''}"></i>`).join('')}</div>
   <button class="wlspk" id="wlspk">${SPK0}</button><p style="font-weight:800;font-size:18px"${langAttr(ml())}>${esc(pMean(x))}</p>
   <div class="wlans" id="wlans"${rtl?` dir="rtl"`:''}></div><div class="wltiles"${rtl?` dir="rtl"`:''}>${tiles.map((o,j)=>`<button data-j="${j}"${D(lg)}>${esc(o.w)}</button>`).join('')}</div>
   ${x.py&&t<3?`<p class="wlpy">${esc(x.py)}</p>`:''}<button class="wlb pri" id="wlck" disabled>${esc(T(TX.check))}</button></div>`;bindHead();
   const play=()=>{speak(x.t);const b=$('#wlspk',el);if(b){b.classList.add('on');later(()=>b.classList.remove('on'),1200)}};$('#wlspk',el).onclick=play;later(play,300);
   const A=$('#wlans',el);const sync=()=>{A.innerHTML=ans.map((j,n)=>`<button data-n="${n}"${D(lg)}>${esc(tiles[j].w)}</button>`).join('');A.className='wlans';
    $$('.wltiles button',el).forEach(b=>b.disabled=ans.includes(+b.dataset.j));$('#wlck',el).disabled=!ans.length;
    $$('button',A).forEach(b=>b.onclick=()=>{sfx('tap');ans.splice(+b.dataset.n,1);sync()})};
   $$('.wltiles button',el).forEach(b=>b.onclick=()=>{if(b.disabled)return;sfx('tap');ans.push(+b.dataset.j);sync()});
   $('#wlck',el).onclick=()=>{const got=ans.map(j=>tiles[j].w).join('|');
    if(got===x.tiles.join('|')){A.className='wlans ok';sfx('good');speak(x.t);lt('p'+x.k,tries===0);k++;$$('button',el).forEach(b=>{if(!b.dataset.menu)b.disabled=true});
     later(()=>{if(k>=set.length){save();ctx.win(winMsg('win'),first,mBuild,'phrases')}else draw()},1700)}
    else{tries++;first=false;A.className='wlans bad';sfx('bad');
     if(tries>=2){ans.length=0;x.tiles.forEach(w=>{const j=tiles.findIndex((o,jj)=>o.w===w&&!ans.includes(jj));if(j>=0)ans.push(j)});sync();A.className='wlans';play()}}};
   sync()}
  draw()}
 // ---------- 7. Spell it (Latin/Cyrillic): hear the word, tap its letters in order ----------
 const units=s=>{const out=[];for(const ch of s.toLowerCase()){if(ch==='ʻ'&&out.length)out[out.length-1]+=ch;else out.push(ch)}return out};
 function mSpell(){clear();const t=tier(ctx,5);const P=wordPool().filter(w=>!/[\s-]/.test(w.t)&&units(w.t).length<=(t>=2?9:6));const set=prio(P,w=>'w'+w.k,4);let k=0,first=true;
  const abc=uniqT(M().letters.flatMap(l=>units(l.g)),x=>x).filter(x=>x.length<=2);
  function draw(){const w=set[k],U=units(w.t);const ex=shuffle(abc.filter(a=>!U.includes(a))).slice(0,[1,2,3,4,5][t]);const tiles=shuffle([...U,...ex]);let pos=0;
   el.innerHTML=`<div class="wlw">${head('spell')}<p class="wlhow">${esc(T(TX.hSpell))}</p><div class="wldots">${set.map((_,i)=>`<i class="${i<k?'f':''}"></i>`).join('')}</div>
   <div class="wlqp"><button class="wlc" id="wlspk" style="cursor:pointer">${visual(w)}</button></div>
   <div class="wlslots"${D(lg)}>${U.map(()=>'<i></i>').join('')}</div><div class="wltiles">${tiles.map((c,j)=>`<button data-j="${j}"${D(lg)}>${esc(c)}</button>`).join('')}</div></div>`;bindHead();
   const play=()=>speak(w.t);$('#wlspk',el).onclick=play;later(play,300);let miss=0;
   $$('.wltiles button',el).forEach(b=>b.onclick=()=>{if(b.disabled)return;const c=tiles[+b.dataset.j];
    if(c===U[pos]){sfx('tap');b.disabled=true;const s=$$('.wlslots i',el)[pos];s.textContent=c;s.classList.add('f');pos++;
     if(pos>=U.length){sfx('good');play();lt('w'+w.k,miss===0);k++;later(()=>{if(k>=set.length){save();ctx.win(winMsg('win'),first,mSpell,'spelling')}else draw()},1500)}}
    else{miss++;first=false;sfx('bad');b.classList.remove('no');void b.offsetWidth;b.classList.add('no');if(miss%2===0)play()}})}
  draw()}
 const MODES={tap:mTap,hello:mHello,count:mCount,abc:mAbc,trace:mTrace,match:mMatch,read:mRead,hear:mHear,build:mBuild,spell:mSpell,review:mReview};
 if(lg)menu();else picker();
 }});
