// ================= LESSONS & QUIZZES =================
// quizRun() is the standard test flow for the whole app: question + "Read it to me" (any language/characters),
// tap an option = hear it + select it, Submit = grade, explanation, Next, end-of-quiz review.
// Math generator: Kindergarten–Grade 12 tracks (+ adult mix). ctx.lvl (1–30) raises difficulty inside a grade.
css('qz-css',`.opt.sel{border-color:var(--brass);background:color-mix(in srgb,var(--brass) 14%,var(--card));box-shadow:0 0 0 3px color-mix(in srgb,var(--brass) 35%,transparent)}
.qtools{display:flex;gap:8px;flex-wrap:wrap;margin:-4px 0 12px}.qsub{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:14px}.qsub .btn{min-height:52px;min-width:140px;font-size:18px}
.qopts.big .opt{min-height:76px;font-size:26px;text-align:center}.qopts.pics{grid-template-columns:repeat(auto-fit,minmax(96px,1fr))}.qopts.pics .opt{text-align:center;font-size:52px;min-height:96px}.qopts.pics .opt .pic{width:1.3em;height:1.3em}
.qdots{display:flex;gap:6px}.qdots i{width:12px;height:12px;border-radius:50%;background:var(--soft);border:1px solid var(--line)}.qdots i.f{background:var(--brass)}
.mcount{display:grid;grid-template-columns:repeat(5,auto);gap:6px 10px;justify-content:center;font-size:44px;margin:4px 0 10px}
.mbar{display:flex;max-width:340px;height:40px;border:2px solid var(--ink);border-radius:8px;overflow:hidden;margin:6px auto 12px}.mbar i{flex:1;border-right:2px solid var(--ink)}.mbar i:last-child{border-right:0}.mbar i.on{background:var(--brass)}
.mblk{display:flex;flex-wrap:wrap;gap:4px;max-width:330px;margin:6px 0}.mblk i{width:26px;height:26px;border-radius:5px;background:var(--brass)}.mblk i.b{background:#7C8A6E}.mblk i.x{background:transparent;border:2px dashed var(--bad)}
.marr{display:grid;gap:5px;justify-content:start;margin:6px 0}.marr i{width:16px;height:16px;border-radius:50%;background:var(--brass)}
.mgrid{display:grid;gap:2px;justify-content:center;margin:6px 0 12px}.mgrid i{width:24px;height:24px;background:color-mix(in srgb,var(--brass) 45%,var(--card));border:1px solid var(--ink)}
.kpad{display:grid;grid-template-columns:repeat(4,minmax(56px,76px));gap:8px;margin-top:10px}.kpad button{min-height:58px;border-radius:14px;border:2px solid var(--line);background:var(--card);font-size:24px;font-weight:800;box-shadow:0 3px 0 var(--line)}
.kdisp{min-width:200px;max-width:320px;min-height:56px;font-size:28px;font-weight:800;text-align:center;border:2px solid var(--line);border-radius:14px;padding:6px 12px;background:var(--card)}
.qrev{box-shadow:none;margin-bottom:8px}.passage{box-shadow:none;margin:6px 0 14px}.passage p{font-size:18px;line-height:1.7;margin:0}
.whbar{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}.whbar .chip.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}.whbar .chip{max-width:none}.whbar .chip[hidden]{display:none}.whbar .whmore{color:var(--brass);font-weight:800}`);

// ---------- UI strings (en/uz/ru/ar) ----------
const QT={fixed:{en:'You fixed it! It will come back soon.',uz:'Tuzatding! U tez orada yana keladi.',ru:'Исправил! Этот вопрос скоро вернётся.',ar:'أصلحتَها! سيعود هذا السؤال قريبًا.'},
 comeback:{en:'This one came back — try it again.',uz:'Bu savol qaytdi — yana urinib koʻring.',ru:'Этот вопрос вернулся — попробуй ещё раз.',ar:'عاد هذا السؤال — جرّبه مرة أخرى.'},
 first1:{en:'Right first time!',uz:'Birinchi urinishda toʻgʻri!',ru:'Верно с первого раза!',ar:'صحيح من أول مرة!'},
 read:{en:'Read it to me',uz:'Menga oʻqib ber',ru:'Прочитай мне',ar:'اقرأ لي'},submit:{en:'Submit',uz:'Javob berish',ru:'Ответить',ar:'إرسال'},
 next:{en:'Next question',uz:'Keyingi savol',ru:'Следующий вопрос',ar:'السؤال التالي'},res:{en:'See results',uz:'Natijalar',ru:'Результаты',ar:'النتائج'},
 qof:{en:'Question {i} of {n}',uz:'{i}/{n}-savol',ru:'Вопрос {i} из {n}',ar:'السؤال {i} من {n}'},ok:{en:'Correct!',uz:'Toʻgʻri!',ru:'Верно!',ar:'صحيح!'},
 star:{en:'+1 star',uz:'+1 yulduz',ru:'+1 звезда',ar:'+1 نجمة'},seen:{en:'(you passed this one before — no new star)',uz:'(buni avval topgansiz — yangi yulduz yoʻq)',ru:'(это уже было — без новой звезды)',ar:'(أجبت عنه من قبل — لا نجمة جديدة)'},
 ans:{en:'The answer is:',uz:'Toʻgʻri javob:',ru:'Правильный ответ:',ar:'الجواب الصحيح:'},again:{en:'Not yet — try again.',uz:'Hali emas — yana urinib koʻr.',ru:'Пока нет — попробуй ещё.',ar:'ليس بعد — حاول مرة أخرى.'},
 hint:{en:'Hint:',uz:'Maslahat:',ru:'Подсказка:',ar:'تلميح:'},show:{en:'Show me',uz:'Koʻrsat',ru:'Покажи',ar:'أرني'},check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقق'},
 score:{en:'{r} of {n} correct',uz:'{n} tadan {r} tasi toʻgʻri',ru:'{r} из {n} верно',ar:'{r} من {n} صحيحة'},earned:{en:'Stars earned: {s}',uz:'Olingan yulduzlar: {s}',ru:'Получено звёзд: {s}',ar:'النجوم: {s}'},
 missed:{en:'Review what you missed',uz:'Xatolarni koʻrib chiqing',ru:'Разбор ошибок',ar:'راجع ما فاتك'},yours:{en:'Your answer:',uz:'Sizning javobingiz:',ru:'Твой ответ:',ar:'إجابتك:'},right:{en:'Correct:',uz:'Toʻgʻrisi:',ru:'Верно:',ar:'الصحيح:'},
 prm:{en:'Practice the missed ones',uz:'Xatolarni mashq qilish',ru:'Потренировать ошибки',ar:'تدرّب على الأخطاء'},newq:{en:'New quiz',uz:'Yangi test',ru:'Новый тест',ar:'اختبار جديد'},done:{en:'Continue',uz:'Davom etish',ru:'Продолжить',ar:'متابعة'},
 prnote:{en:'Practice rounds don’t change your score or add stars. Missed questions come back in Daily Review.',uz:'Mashq natijaga taʼsir qilmaydi. Xato savollar Kunlik takrorlashda qaytadi.',ru:'Тренировка не меняет счёт. Ошибки вернутся в «Ежедневном повторении».',ar:'التدريب لا يغيّر النتيجة. الأسئلة الخاطئة تعود في المراجعة اليومية.'},
 perfect:{en:'Perfect score — Masha’Allah!',uz:'Aʼlo natija — Mashaalloh!',ru:'Отлично — Машаллах!',ar:'علامة كاملة — ما شاء الله!'},prdone:{en:'Practice done',uz:'Mashq tugadi',ru:'Тренировка окончена',ar:'انتهى التدريب'},
 back:{en:'Back to results',uz:'Natijalarga qaytish',ru:'К результатам',ar:'العودة إلى النتائج'},prac:{en:'Practice {i} of {n}',uz:'Mashq {i}/{n}',ru:'Тренировка {i} из {n}',ar:'تدريب {i} من {n}'},
 none:{en:'Nothing to review today. Questions you miss in quizzes come back here on the right day.',uz:'Bugun takrorlash yoʻq. Testdagi xatolar shu yerga oʻz kunida qaytadi.',ru:'Сегодня повторять нечего. Ошибки из тестов вернутся сюда в нужный день.',ar:'لا مراجعة اليوم. الأسئلة التي تخطئ فيها تعود هنا في يومها.'},
 nrev:{en:'{n} questions are waiting for review today.',uz:'Bugun {n} ta savol takrorlashni kutmoqda.',ru:'Сегодня ждут повторения: {n}.',ar:'{n} أسئلة تنتظر المراجعة اليوم.'},start:{en:'Start',uz:'Boshlash',ru:'Начать',ar:'ابدأ'},
 mPrac:{en:'Practice',uz:'Mashq',ru:'Практика',ar:'تدريب'},mMix:{en:'Mixed',uz:'Aralash',ru:'Смешанные',ar:'مختلط'},mQuiz:{en:'Quiz',uz:'Test',ru:'Тест',ar:'اختبار'},
 all:{en:'All',uz:'Hammasi',ru:'Все',ar:'الكل'},
 qhow:{en:'Tap an answer, then Submit. Only your first answer counts.',uz:'Javobni bosing, soʻng “Javob berish”ni bosing. Faqat birinchi javob hisoblanadi.',ru:'Нажми ответ, потом «Ответить». Считается только первый ответ.',ar:'اضغط على إجابة ثم «إرسال». تُحسب إجابتك الأولى فقط.'},
 dPrac:{en:'One question at a time from your grade. Wrong? You get a hint and another try.',uz:'Sinfingizdan bittadan savol. Xato boʻlsa — maslahat va yana urinish.',ru:'По одному вопросу твоего класса. Ошибся — будет подсказка и ещё попытка.',ar:'سؤال واحد كل مرة من صفك. إن أخطأت تحصل على تلميح ومحاولة أخرى.'},
 dMix:{en:'Questions from your grade and the grades before, mixed together.',uz:'Sizning va oldingi sinflardan aralash savollar.',ru:'Вопросы твоего и прошлых классов вперемешку.',ar:'أسئلة من صفك والصفوف السابقة ممزوجة معًا.'},
 dQuiz:{en:'8 questions, one try each. See your score and what to practise at the end.',uz:'8 ta savol, har biriga bitta urinish. Oxirida natija va xatolar.',ru:'8 вопросов, по одной попытке. В конце — счёт и разбор ошибок.',ar:'٨ أسئلة، محاولة واحدة لكل سؤال. في النهاية ترى نتيجتك وما تحتاج إلى تدريبه.'},
 moreT:{en:'More topics ▾',uz:'Boshqa mavzular ▾',ru:'Ещё темы ▾',ar:'مواضيع أخرى ▾'},
 whHow:{en:'Pick a topic (or All), then answer. Each right answer on the first try earns a star.',uz:'Mavzuni tanlang (yoki Hammasi), soʻng javob bering. Birinchi urinishdagi har toʻgʻri javob — yulduz.',ru:'Выбери тему (или «Все») и отвечай. За верный ответ с первой попытки — звезда.',ar:'اختر موضوعًا (أو الكل) ثم أجب. كل إجابة صحيحة من أول محاولة تمنحك نجمة.'},
 rvHow:{en:'When you miss a quiz question, it comes back here 1, 3, 7, 14, 30 and 60 days later, until you know it.',uz:'Testda xato qilgan savolingiz bu yerga 1, 3, 7, 14, 30 va 60 kundan keyin qaytadi.',ru:'Вопрос с ошибкой возвращается сюда через 1, 3, 7, 14, 30 и 60 дней, пока ты его не выучишь.',ar:'السؤال الذي تخطئ فيه يعود هنا بعد ١ و٣ و٧ و١٤ و٣٠ و٦٠ يومًا حتى تتقنه.'},
 rvTry:{en:'Try a quiz now:',uz:'Hozir test yechib koʻring:',ru:'Пройди тест сейчас:',ar:'جرّب اختبارًا الآن:'},
 scHow:{en:'Read the story first in Stories. Then pick it here and answer a few questions about it.',uz:'Avval hikoyani “Hikoyalar”da oʻqing. Soʻng shu yerda tanlab, savollarga javob bering.',ru:'Сначала прочитай историю в разделе «Истории». Потом выбери её здесь и ответь на вопросы.',ar:'اقرأ القصة أولًا في قسم القصص، ثم اخترها هنا وأجب عن بعض الأسئلة.'},
 scPeople:{en:'Heroes & companions',uz:'Qahramonlar va sahobalar',ru:'Герои и сподвижники',ar:'أبطال وصحابة'},scProph:{en:'Prophets',uz:'Paygʻambarlar',ru:'Пророки',ar:'الأنبياء'},words:{en:'Words',uz:'Soʻzlar',ru:'Слова',ar:'كلمات'},bridge:{en:'Bridge',uz:'Koʻprik',ru:'Мост',ar:'جسر'},
 pickPic:{en:'Which picture is it?',uz:'Qaysi rasm?',ru:'Какая картинка?',ar:'أي صورة هي؟'},pickWord:{en:'Which word matches the picture?',uz:'Rasmga mos soʻzni top',ru:'Найди слово к картинке',ar:'اختر الكلمة المناسبة للصورة'},
 findPic:{en:'Find the picture for: {w}',uz:'Rasmini top: {w}',ru:'Найди картинку: {w}',ar:'اعثر على صورة: {w}'},sayIn:{en:'How do you say “{w}” in {L}?',uz:'“{w}” {L} tilida qanday?',ru:'Как сказать «{w}» на {L} языке?',ar:'كيف نقول «{w}» باللغة {L}؟'},
 mean:{en:'What does “{w}” mean?',uz:'“{w}” nimani anglatadi?',ru:'Что значит «{w}»?',ar:'ماذا تعني «{w}»؟'},listenTap:{en:'Listen, then tap the picture.',uz:'Tingla va rasmni bos.',ru:'Послушай и нажми на картинку.',ar:'استمع ثم اضغط على الصورة.'},
 hear:{en:'Hear the word',uz:'Soʻzni eshit',ru:'Послушать слово',ar:'استمع إلى الكلمة'},pickStory:{en:'Pick a story you have read:',uz:'Oʻqigan hikoyangizni tanlang:',ru:'Выбери прочитанную историю:',ar:'اختر قصة قرأتها:'},
 noStory:{en:'No story questions for your reading level yet.',uz:'Sizning darajangiz uchun hali savollar yoʻq.',ru:'Для твоего уровня вопросов пока нет.',ar:'لا أسئلة لمستواك بعد.'},checked:{en:'done',uz:'bajarildi',ru:'пройдено',ar:'تم'}};
const qt=(k,v={})=>L4(QT[k]).replace(/\{(\w)\}/g,(_,x)=>v[x]??'');
const LNAME={en:{en:'English',uz:'Uzbek',ru:'Russian',ar:'Arabic'},uz:{en:'ingliz',uz:'oʻzbek',ru:'rus',ar:'arab'},ru:{en:'английском',uz:'узбекском',ru:'русском',ar:'арабском'},ar:{en:'الإنجليزية',uz:'الأوزبكية',ru:'الروسية',ar:'العربية'}};

// ---------- speech: any language / characters ----------
const PBUH={en:'peace be upon him',uz:'sollallohu alayhi va sallam',ru:'саллаллаху алейхи ва саллям',ar:'صلى الله عليه وسلم'};
const SYMW={en:{'−':'minus','×':'times','÷':'divided by','=':'equals','<':'is less than','>':'is greater than','≤':'is less than or equal to','≥':'is greater than or equal to','√':'square root of','π':'pi','°':'degrees','≈':'is about'},
 uz:{'−':'minus','×':'karra','÷':'boʻlingan','=':'teng','<':'kichik','>':'katta','√':'kvadrat ildiz','π':'pi','°':'gradus'},
 ru:{'−':'минус','×':'умножить на','÷':'разделить на','=':'равно','<':'меньше','>':'больше','√':'корень из','π':'пи','°':'градусов'},
 ar:{'−':'ناقص','×':'ضرب','÷':'قسمة','=':'يساوي','<':'أصغر من','>':'أكبر من','√':'الجذر التربيعي لـ','π':'باي','°':'درجة'}};
function speakable(t,lang='en'){let s=String(t??'');if(/[<&]/.test(s)&&/<\w|&\w+;/.test(s))s=txtOf(s);
 const W=SYMW[lang]||SYMW.en,en=lang==='en';
 s=s.replace(/ﷺ/g,' '+(PBUH[lang]||PBUH.en)+' ').replace(/\p{Extended_Pictographic}️?/gu,' ').replace(/[‍️]/g,'');
 if(en)s=s.replace(/log₂/g,'log base 2 of ').replace(/log₁₀/g,'log base 10 of ').replace(/cm³/g,' cubic centimetres').replace(/cm²/g,' square centimetres').replace(/m²/g,' square metres').replace(/(\S)²/g,'$1 squared').replace(/(\S)³/g,'$1 cubed').replace(/\^(\d+)/g,' to the power of $1').replace(/=\s*\?/g,' equals what?').replace(/(\d)\s*\/\s*(\d)/g,'$1 over $2').replace(/\b(\d{1,2}):(\d)\b/g,'$1 to $2');
 else s=s.replace(/(\d)\s*\/\s*(\d)/g,'$1 / $2');
 s=s.replace(/(^|[\s(])-(?=\d)/g,'$1'+W['−']+' ');
 s=s.replace(/[−×÷=≤≥√π°≈<>]/g,c=>' '+(W[c]||SYMW.en[c])+' ');
 return s.replace(/\s+/g,' ').trim()}
const txtOf=h=>{const d=document.createElement('div');d.innerHTML=String(h??'');return (d.textContent||'').trim()};
const qSay=(t,lang='en')=>`<div class="qtools">${sayBtn(speakable(t,lang),lang,qt('read'))}</div>`;
const isAr=l=>l==='ar'?' dir="rtl" lang="ar"':'';
const loc=v=>{if(v&&typeof v==='object'&&!Array.isArray(v)){const l=curLang();return v[l]?[v[l],l]:[v.en,'en']}return[v,'en']};

// ---------- star guard + Daily Review (Leitner 1/3/7/14/30/60 days) ----------
const RV_INT=[1,3,7,14,30,60];
const dayNo=p=>{const[y,m,d]=dayKey(p).split('-').map(Number);return Math.floor(Date.UTC(y,m-1,d)/864e5)};
const qKey=it=>it.id||clipId('q',String(it.q)+'|'+(it.o?it.o[it.r]:it.ans));
function freshPass(p,it){if(it.gen)return true;p.qpass=p.qpass||{};const k=qKey(it);if(p.qpass[k]!=null)return false;p.qpass[k]=dayNo(p);
 const ks=Object.keys(p.qpass);if(ks.length>1500){ks.sort((a,b)=>p.qpass[a]-p.qpass[b]).slice(0,ks.length-1500).forEach(k2=>delete p.qpass[k2])}return true}
function rvStore(it){const x={q:it.q,o:it.o,r:it.r,lang:it.lang,olang:it.olang,skill:it.skill,subj:it.subj};['ex','os','oh','pt','id'].forEach(k=>{if(it[k]!=null)x[k]=it[k]});if(it.pre&&it.pre.length<700&&!it.pt)x.pre=it.pre;return x}
// what the child got right first try also comes back later (spaced retrieval), starting at the 3-day box; a miss always resets to box 0
function reviewLearned(p,it,from){if(!it||!it.o)return;p.review=p.review||[];const k=qKey(it);if(p.review.find(x=>x.k===k))return;p.review.push({k,box:1,due:dayNo(p)+RV_INT[1],from,it:rvStore(it)});if(p.review.length>120){const drop=[...p.review].sort((a,b)=>b.box-a.box||a.due-b.due).slice(0,p.review.length-120);p.review=p.review.filter(x=>!drop.includes(x))}}
function reviewAdd(p,it,from){if(!it||!it.o)return;p.review=p.review||[];const k=qKey(it);const cur=p.review.find(x=>x.k===k);const due=dayNo(p)+RV_INT[0];
 if(cur){cur.box=0;cur.due=due;return}p.review.push({k,box:0,due,from,it:rvStore(it)});if(p.review.length>120){const drop=[...p.review].sort((a,b)=>b.box-a.box||a.due-b.due).slice(0,p.review.length-120);p.review=p.review.filter(x=>!drop.includes(x))}}
// shuffle a stored multiple-choice item's options (keeps o/oh/os aligned and moves r)
function rvShuffle(it){if(!it.o||it.o.length<2)return it;const ix=shuffle(it.o.map((_,i)=>i));const m=a=>Array.isArray(a)&&a.length===it.o.length?ix.map(i=>a[i]):a;const r=ix.indexOf(it.r==null?0:it.r);return{...it,o:m(it.o),oh:m(it.oh),os:m(it.os),r}}
function reviewMark(p,k,ok){const x=(p.review||[]).find(y=>y.k===k);if(!x)return;if(!ok){x.box=0;x.due=dayNo(p)+RV_INT[0];return}x.box++;if(x.box>=RV_INT.length)p.review=p.review.filter(y=>y!==x);else x.due=dayNo(p)+RV_INT[x.box]}
const reviewDue=p=>(p.review||[]).filter(x=>x.due<=dayNo(p));
function passageByTitle(t){const banks=[typeof READING_QUIZ!=='undefined'?READING_QUIZ:null,typeof READING_PRACTICE!=='undefined'?READING_PRACTICE:null,READING].filter(Boolean);for(const b of banks)for(const L in b)for(const P of b[L])if(P.t===t)return P;return null}
const passageCard=P=>`<div class="card passage"><h3>${esc(P.t)}</h3><p>${esc(P.p)}</p></div>`;

// ---------- one question: render + bind (tap = hear + select, Submit = grade) ----------
// it: {q, o:[text], r, oh?:[html], os?:[spoken], lang?, olang?, pre?, say?, ex?, hint?, model?} or typed: {q, ans, frac?, pad?}
function optSpoken(it,i){if(it.os)return it.os[i];const o=it.oh?txtOf(it.oh[i]):String(it.o[i]);return speakable(o,it.olang||it.lang||'en')}
function qHTML(it,{sel=-1,graded=null,big=false,locked=[]}={}){const lang=it.lang||'en',ol=it.olang||lang;
 const pics=it.oh&&it.pics;
 const opts=it.o?`<div class="opts qopts ${big?'big':''} ${pics?'pics':''}">${it.o.map((x,i)=>{let c='';if(graded){if(i===it.r)c='ok';else if(i===graded.pick)c='bad'}else if(i===sel)c='sel';if(locked.includes(i))c='bad';
   return `<button class="opt ${c} ${ol==='ar'?'ar':''}" data-i="${i}"${isAr(ol)} ${graded||locked.includes(i)?'disabled':''} aria-pressed="${i===sel}">${it.oh?it.oh[i]:esc(x)}</button>`}).join('')}</div>`
  :`<input class="kdisp" id="kin" inputmode="none" autocomplete="off" aria-label="Your answer" placeholder="?"><div class="kpad">${['7','8','9','⌫','4','5','6','−','1','2','3','.','0',it.frac?'/':it.ratio?':':' ',' ',' '].map(k=>k===' '?'<span></span>':`<button type="button" data-k="${k}">${k}</button>`).join('')}</div>`;
 return `${it.pre||''}<p class="prompt ${lang==='ar'?'ar':''}"${isAr(lang)}>${esc(it.q)}</p>${qSay(it.say||it.q,lang)}${opts}`}
function bindQ(root,it,{onSelect,onSubmit}){let sel=-1;const sub=$('#qsub',root);if(sub)sub.disabled=!!it.o;
 if(it.o)$$('.qopts .opt',root).forEach(b=>b.onclick=()=>{if(b.disabled)return;sel=+b.dataset.i;$$('.qopts .opt',root).forEach(x=>{if(!x.disabled){x.classList.toggle('sel',x===b);x.setAttribute('aria-pressed',x===b)}});sfx('tap');say(optSpoken(it,sel),it.olang||it.lang||'en');if(sub)sub.disabled=false;onSelect&&onSelect(sel)});
 else{const inp=$('#kin',root);setTimeout(()=>inp&&inp.focus(),60);$$('.kpad [data-k]',root).forEach(b=>b.onclick=()=>{const k=b.dataset.k;sfx('tap');if(k==='⌫')inp.value=inp.value.slice(0,-1);else inp.value+=k==='−'?'-':k;inp.focus()});
  inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();sub&&sub.click()}}}
 if(sub)sub.onclick=()=>{if(it.o){if(sel<0)return;onSubmit(sel,sel===it.r)}else{const v=$('#kin',root).value;if(!v.trim())return;onSubmit(v,checkAns(it,v))}}}

// ---------- concrete → picture models (bar/blocks/arrays drawn with divs) ----------
function modelHTML(m){if(!m)return'';const R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 if(m.k==='add'&&m.a+m.b<=20)return `<div class="mblk">${R(m.a,()=>'<i></i>')}${R(m.b,()=>'<i class="b"></i>')}</div>`;
 if(m.k==='sub'&&m.a<=20)return `<div class="mblk">${R(m.a,i=>`<i class="${i>=m.a-m.b?'x':''}"></i>`)}</div>`;
 if(m.k==='mul'&&m.a<=10&&m.b<=12)return `<div class="marr" style="grid-template-columns:repeat(${m.b},16px)">${R(m.a*m.b,()=>'<i></i>')}</div>`;
 if(m.k==='div'&&m.a<=60)return `<div class="row" style="gap:12px">${R(m.b,()=>`<div class="mblk" style="max-width:${Math.ceil(Math.sqrt(m.a/m.b))*30+6}px;padding:4px;border:2px dashed var(--line);border-radius:8px">${R(m.a/m.b,()=>'<i></i>')}</div>`)}</div>`;
 if(m.k==='frac')return `<div class="mbar">${R(m.d,i=>`<i class="${i<m.n?'on':''}"></i>`)}</div>`;
 if(m.k==='frac2')return `<div class="mbar">${R(m.d1,i=>`<i class="${i<m.n1?'on':''}"></i>`)}</div><div class="mbar">${R(m.d2,i=>`<i class="${i<m.n2?'on':''}"></i>`)}</div>`;
 return''}

// ---------- Learn first: teaching cards before any test ----------
// learnCards(ctx,cards,onDone): one card at a time (picture/visual, text, Listen), Back/Next, then "Start".
// card = {h: visual html, t: main text, a: answer/fact line, x: explanation, say, lang}
const LRNT={learn:{en:'Learn first',uz:'Avval oʻrganamiz',ru:'Сначала учимся',ar:'تعلّم أولًا'},ex:{en:'Worked example',uz:'Yechilgan misol',ru:'Разобранный пример',ar:'مثال محلول'},
 ans:{en:'Answer:',uz:'Javob:',ru:'Ответ:',ar:'الإجابة:'},next:{en:'Next',uz:'Keyingi',ru:'Далее',ar:'التالي'},back:{en:'Back',uz:'Orqaga',ru:'Назад',ar:'رجوع'},
 go:{en:'I’m ready — start!',uz:'Tayyorman — boshlaymiz!',ru:'Я готов — начинаем!',ar:'أنا مستعد — لنبدأ!'},skip:{en:'I know these — skip',uz:'Bilaman — oʻtkazib yuborish',ru:'Я это знаю — пропустить',ar:'أعرف هذا — تخطَّ'},
 your:{en:'Now you try!',uz:'Endi sen sinab koʻr!',ru:'Теперь попробуй сам!',ar:'الآن جرّب أنت!'},review:{en:'Review first',uz:'Avval takrorlash',ru:'Сначала повторить',ar:'راجع أولًا'}};
const lt=k=>L4(LRNT[k]);
// items shown on a learn card this session: answering them right away earns no star / first-try / level step, and they go to Daily Review for real spaced recall
const PREVIEWED=new Set();const wasPreviewed=it=>PREVIEWED.has(qKey(it));
function learnSeen(p){return p.learn=p.learn&&typeof p.learn==='object'?p.learn:{}}
// Reading-comprehension, detective and case activities must NOT preview their answers: they teach a strategy in their own flow instead.
const LEARN_NO=new Set(['quizreading','readpractice','storycheck','speedladder','historydetective','loanword','surahdetective','whoami','conversationcorner','datadetective','quranicwords','thennow','wordroots','evidencehunter','cluedetective','gapreader']);
// Guess first (pretesting): for meaningful science facts, children 7+ answer first and then see the answer and why; misses go to Daily Review.
// Little ones, letters, language word pairs and Islamic content keep learn-first.
const GUESS_FIRST=new Set(['quizscience','plantlab','bodybuilder','foodchain','watercycle','sinkfloat']);
function itemCard(it,worked){const ans=it.o?((it.oh?txtOf(it.oh[it.r]):'')||String(it.o[it.r]).replace(/^·$/,'')):String(it.ans);const lang=it.lang||'en';
 const vis=(it.pre||'')+(it.o&&it.oh&&it.pics?`<div class="opts qopts pics" style="pointer-events:none"><button class="opt ok" disabled>${it.oh[it.r]}</button></div>`:'')+(worked&&it.model&&typeof modelHTML==='function'?modelHTML(it.model):'');
 return {k:worked?null:qKey(it),h:vis,t:it.q,a:ans,x:it.ex||it.hint||'',say:speakable((it.say||it.q)+'. '+ans+(it.ex?'. '+it.ex:''),lang),lang,ol:it.olang||lang,worked}}
function learnCards(ctx,cards,onDone,{skip=true}={}){const el=ctx.el,pre=isPreReader(ctx.p);let i=0;if(!cards||!cards.length){onDone();return}
 css('learncss','.lrn{max-width:620px;margin:0 auto;text-align:center}.lrn .lhd{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.lrn .lhd b{font-size:15px;color:#6f5617;text-transform:uppercase;letter-spacing:.06em}.lrn .lcard{background:var(--card,#fff);border:2px solid var(--line,#e3e0d8);border-radius:22px;padding:18px 16px;box-shadow:0 4px 0 var(--line,#e3e0d8)}.lrn .lq{font-size:20px;font-weight:800;margin:8px 0}.lrn .la{display:inline-block;font-size:22px;font-weight:900;background:var(--okbg,#E3F1E4);border-radius:14px;padding:8px 16px;margin:6px 0}.lrn .lx{font-size:16px;line-height:1.5;margin:8px 0 0;color:var(--ink)}.lrn .ldots{display:flex;gap:6px;justify-content:center;margin:10px 0}.lrn .ldots i{width:10px;height:10px;border-radius:50%;background:var(--line,#ddd)}.lrn .ldots i.on{background:var(--brass,#c9a24a)}.lrn .lbtns{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px}');
 function draw(){const c=cards[i],last=i===cards.length-1;if(c.k){learnSeen(ctx.p)[c.k]=1;PREVIEWED.add(c.k);save()}const _u=0,LA=c.lang&&c.lang!=='en'?` lang="${c.lang}"${c.lang==='ar'?' dir="rtl"':''}`:(curLang()!=='en'?' lang="en" dir="ltr"':'');const OA=c.ol&&c.ol!=='en'?` lang="${c.ol}"${c.ol==='ar'?' dir="rtl"':''}`:'';
  const rt=curLang()==='ar',na=rt?'←':'→',ba=rt?'→':'←';
  el.innerHTML=`<div class="lrn" dir="${rt?'rtl':'ltr'}"><div class="lhd"><b${langAttr()}>${esc(c.worked?lt('ex'):lt('learn'))}</b><span class="pill">${i+1} / ${cards.length}</span></div>
  <div class="lcard">${c.h||''}${c.t?`<p class="lq ${c.lang==='ar'?'ar':''}"${LA}>${esc(c.t)}</p>`:''}${c.a?`<div><span class="la ${c.ol==='ar'?'ar':''}"${OA}>${c.worked?esc(lt('ans'))+' ':''}${esc(c.a)}</span></div>`:''}${c.x?`<p class="lx">${esc(c.x)}</p>`:''}
  ${ctx.p.muted?'':`<div style="margin-top:8px">${sayBtn(c.say||c.t||'',c.lang||'en',L4({en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'}))}</div>`}</div>
  <div class="ldots">${cards.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</div>
  <div class="lbtns">${i>0?`<button class="btn" id="lbk"${langAttr()}>${ba} ${esc(lt('back'))}</button>`:''}<button class="btn pri" id="lrnx"${langAttr()}>${esc(last?lt('go'):lt('next')+' '+na)}</button>${skip&&!last&&!c.worked&&!pre&&(+ctx.p.age||9)>=8?`<button class="btn" id="lsk"${langAttr()}>${esc(lt('skip'))}</button>`:''}</div>${last&&c.worked?`<p class="muted small"${langAttr()}>${esc(lt('your'))}</p>`:''}</div>`;
  const nx=$('#lrnx',el);nx.onclick=()=>{sfx('tap');if(last)onDone();else{i++;draw()}};if($('#lbk',el))$('#lbk',el).onclick=()=>{i--;draw()};if($('#lsk',el))$('#lsk',el).onclick=()=>onDone();
  if(pre||i===0)setTimeout(()=>{if(el.isConnected&&$('#lrnx',el))say(speakable(c.say||c.t||'',c.lang||'en'),c.lang||'en')},250);nx.focus()}
 draw()}
// which items still need teaching: new facts (bank items never seen) — generated items (math) get one worked example per level instead
function learnPlan(ctx,items,fresh){const p=ctx.p,L=learnSeen(p);if(!items||!items.length||LEARN_NO.has(ctx.id)||(GUESS_FIRST.has(ctx.id)&&(+p.age||0)>=7&&!isPreReader(p)&&!(items||[]).some(x=>x.gen||x.ans!=null&&!x.o))||(typeof localStorage!=='undefined'&&(()=>{try{return localStorage.getItem('llcTestNoLearn')==='1'}catch(e){return false}})()))return[];
 if(items.some(x=>x.gen||x.ans!=null&&!x.o)){const k='ex:'+ctx.id+':'+(ctx.lvl||1);if(L[k])return[];const ex=(fresh&&fresh[0])||items[0];L[k]=1;save();return [itemCard(ex,true)]}
 const nw=items.filter(it=>!L[qKey(it)]).slice(0,isPreReader(p)?3:6);/* little ones: at most 3 cards */return nw.map(it=>itemCard(it,false))}

// ---------- quizRun: the standard test ----------
// opts: {items, title, skill, onDone(res), again()->items, key (resume), mode:'quiz'|'practice'|'review', stars:true,
//        single:true → one question: Submit → feedback → Continue calls onDone({ok,star,pick}); no results screen (Ibrahim's wisdom lamp)}
function quizRun(ctx,{items,title,skill,onDone,again,key,mode='quiz',stars=true,single=false}){
 if(single){items=(items||[]).slice(0,1);key=null}
 const p=ctx.p,el=ctx.el,pre=isPreReader(p);
 let st=key&&RUNS[key];if(!st||!st.items||st.fin){st={items:items||[],i:0,ans:[],mode,practice:null,stars:0};if(key)RUNS[key]=st}
 const N=()=>st.items.length;
 if(!single&&mode==='quiz'&&!st.lrn&&st.i===0&&!st.ans.length){st.lrn=true;const extra=again&&st.items.some(x=>x.gen||x.ans!=null&&!x.o)?(()=>{try{return again()}catch(e){return null}})():null;const cards=learnPlan(ctx,st.items,extra);if(cards.length){if(!cards[0].worked){const ks=new Set(cards.map(c=>c.k));const a=shuffle(st.items.filter(x=>!ks.has(qKey(x)))),b=shuffle(st.items.filter(x=>ks.has(qKey(x))));st.items=[...a,...b]}learnCards(ctx,cards,()=>draw());return}}
 function head(){if(single)return title?`<b>${esc(title)}</b>`:'';return `<div class="row" style="justify-content:space-between;align-items:center">${title?`<b>${esc(title)}</b>`:''}<span class="pill">${qt('qof',{i:st.i+1,n:N()})}</span><span class="qdots" aria-hidden="true">${st.items.map((_,i)=>`<i class="${i<st.i||(i===st.i&&st.ans[i])?'f':''}"></i>`).join('')}</span></div>`}
 function draw(){if(st.practice)return drawPractice();if(st.i>=N())return results();
  const it=st.items[st.i],a=st.ans[st.i];
  el.innerHTML=`${head()}${!single&&!pre&&st.i===0&&!a&&st.mode!=='practice'?`<p class="lsgd" style="margin:4px 0 6px">${qt('qhow')}</p>`:''}${qHTML(it,{graded:a,big:pre||it.big})}
  ${a?`<div class="fb ${a.ok?'ok':'bad'}">${a.ok?qt('ok')+(a.star?' '+qt('star'):(st.mode==='quiz'&&!it.gen&&stars?' '+qt('seen'):'')):qt('ans')+' '+esc(txtOf(it.oh?it.oh[it.r]:it.o[it.r])||it.o[it.r])}</div>${it.ex?`<p class="hint">${esc(it.ex)}</p>${qSay(it.ex,it.lang||'en')}`:''}<div class="qsub"><button class="btn pri" id="nx">${single?qt('done'):st.i+1<N()?qt('next'):qt('res')}</button></div>`
   :`<div class="qsub"><button class="btn pri" id="qsub" disabled>${qt('submit')}</button></div>`}`;
  if(!a){bindQ(el,it,{onSubmit:(pk,ok)=>{const pv=st.mode!=='review'&&wasPreviewed(it);const fresh=ok&&!pv&&stars&&(st.mode==='review'||freshPass(p,it));st.ans[st.i]={pick:pk,ok,star:fresh};if(fresh)st.stars++;
    sfx(ok?'good':'bad');logQ(p,{act:ctx.id,q:txtOf(it.q)||it.q,given:it.o[pk],correct:it.o[it.r],ok,first:true,quiz:true});
    logTask(p,ctx.id,{first:ok&&!pv,graded:true,star:fresh,skill:it.skill||skill,subj:st.mode==='review'?it.subj:undefined});
    if(st.mode==='review')reviewMark(p,it.rk||qKey(it),ok);else if(!ok||pv)reviewAdd(p,it,ctx.id);else reviewLearned(p,it,ctx.id);save();draw();
    if(!ok&&pre)say(speakable(qt('ans')+' '+optSpoken(it,it.r),curLang()),curLang())}});
   if(pre)setTimeout(()=>say(speakable(it.say||it.q,it.lang||'en'),it.lang||'en'),250)}
  else $('#nx').onclick=()=>{if(single){onDone&&onDone({...a});return}st.i++;draw()}}
 function results(){const right=st.ans.filter(x=>x&&x.ok).length,miss=st.items.map((q,i)=>({q,a:st.ans[i]})).filter(x=>x.a&&!x.a.ok);
  if(!st.fin){st.fin=true;st.res={right,total:N(),missed:miss.map(m=>m.q)}}
  el.innerHTML=`<div style="text-align:center">${STAR}<h2>${qt('score',{r:right,n:N()})}</h2><p class="muted">${qt('earned',{s:st.stars})}</p></div>
  ${miss.length?`<h3>${qt('missed')}</h3>${miss.map(m=>{const sh=x=>esc(txtOf(m.q.oh?m.q.oh[x]:m.q.o[x])||m.q.o[x]);return `<div class="card qrev"><b class="${m.q.lang==='ar'?'ar':''}"${isAr(m.q.lang)}>${esc(m.q.q)}</b><p class="small" style="margin:4px 0">${qt('yours')} <span style="color:var(--bad)">${sh(m.a.pick)}</span> · ${qt('right')} <span style="color:var(--ok);font-weight:800">${sh(m.q.r)}</span></p>${m.q.ex?`<p class="hint" style="margin:0">${esc(m.q.ex)}</p>`:''}${qSay((m.q.say||m.q.q)+'. '+qt('right')+' '+optSpoken(m.q,m.q.r)+(m.q.ex?'. '+m.q.ex:''),m.q.lang||'en')}</div>`}).join('')}`:`<p style="text-align:center">${qt('perfect')}</p>`}
  <div class="row" style="justify-content:center;margin-top:12px">${miss.length?`<button class="btn" id="pr">${qt('prm')}</button>`:''}${again?`<button class="btn pri" id="ag">${qt('newq')}</button>`:''}${onDone?`<button class="btn ${again?'':'pri'}" id="dn">${qt('done')}</button>`:''}</div>${miss.length?`<p class="hint" style="text-align:center">${qt('prnote')}</p>`:''}`;
  if(!st.wsfx){st.wsfx=1;sfx('win')}
  if($('#pr',el))$('#pr',el).onclick=()=>{st.practice={qs:miss.map(m=>m.q),i:0,bad:[]};draw()};
  if($('#ag',el))$('#ag',el).onclick=()=>{st={items:again(),i:0,ans:[],mode,practice:null,stars:0};if(key)RUNS[key]=st;draw()};
  if($('#dn',el))$('#dn',el).onclick=()=>{if(key)delete RUNS[key];onDone(st.res)}}
 function drawPractice(){const pr=st.practice;if(pr.i>=pr.qs.length){st.practice=null;el.innerHTML=`<div style="text-align:center">${STAR}<h2>${qt('prdone')}</h2><button class="btn pri" id="bk">${qt('back')}</button></div>`;$('#bk',el).onclick=draw;return}
  const it=pr.qs[pr.i];el.innerHTML=`<span class="pill">${qt('prac',{i:pr.i+1,n:pr.qs.length})}</span>${qHTML(it,{big:pre,locked:pr.bad})}<div class="fb" id="fb"></div><div class="qsub"><button class="btn pri" id="qsub" disabled>${qt('submit')}</button></div>`;
  bindQ(el,it,{onSubmit:(pk,ok)=>{if(ok){sfx('good');const b=$(`.qopts .opt[data-i="${pk}"]`,el);b&&b.classList.add('ok');setTimeout(()=>{pr.i++;pr.bad=[];draw()},700)}else{sfx('bad');pr.bad.push(pk);draw();$('#fb',el).className='fb bad';$('#fb',el).textContent=qt('again')}}})}
 draw();
}
// compatibility wrapper used by older code: quiz(ctx, build, title)
function quiz(ctx,build,title){quizRun(ctx,{items:build(),again:build,key:ctx.runKey,title})}
const drawN=(arr,n=8)=>shuffle(arr).slice(0,n);
// bank items {q, a:[correct,...], ex, skill?, id?} (q/a/ex may be {en,uz,ru,ar})
const fromBank=(bank,skill,n=8)=>drawN(bank||[],n).map(x=>{const[q,lang]=loc(x.q);const a=x.a&&!Array.isArray(x.a)?(x.a[lang]||x.a.en):x.a;const o=shuffle(a);const[ex]=loc(x.ex);
 return{q,o,r:o.indexOf(a[0]),ex,lang,skill:x.skill||skill,id:x.id}});

// ================= MATH =================
function fracStr(n,d){const g=gcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d}return d===1?String(n):n+'/'+d}
const nm=n=>n<0?'−'+(-n):String(n);// display a signed number
const pm=n=>n<0?'− '+(-n):'+ '+n;   // "+ 3" / "− 3" inside an expression
const NAMES=['Amina','Yusuf','Maryam','Bilal','Zaynab','Umar','Aisha','Ibrahim','Khadija','Hamza','Safiya','Ali'];
const COUNTERS=[['🍎','apples'],['⭐','stars'],['🌸','flowers'],['🌴','dates'],['⚽','balls'],['📖','books'],['🎈','balloons'],['🏮','lanterns']];
function clockSvg(h,m){const a=(m*6-90)*Math.PI/180,b=((h%12)*30+m/2-90)*Math.PI/180;let t='';for(let i=0;i<60;i++){const r=i*6*Math.PI/180,L=i%5?3:6;t+=`<line x1="${50+44*Math.cos(r)}" y1="${50+44*Math.sin(r)}" x2="${50+(44-L)*Math.cos(r)}" y2="${50+(44-L)*Math.sin(r)}" stroke="currentColor" stroke-width="${i%5?.7:1.6}"/>`}
 for(let i=1;i<=12;i++){const r=(i*30-90)*Math.PI/180;t+=`<text x="${50+33*Math.cos(r)}" y="${50+33*Math.sin(r)+3.5}" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">${i}</text>`}
 return `<div style="text-align:center;margin:4px 0 10px"><svg viewBox="0 0 100 100" width="180" height="180" role="img" aria-label="clock"><circle cx="50" cy="50" r="47" fill="var(--card)" stroke="currentColor" stroke-width="2.5"/>${t}<line x1="50" y1="50" x2="${50+22*Math.cos(b)}" y2="${50+22*Math.sin(b)}" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="50" y1="50" x2="${50+36*Math.cos(a)}" y2="${50+36*Math.sin(a)}" stroke="var(--brass)" stroke-width="2.5" stroke-linecap="round"/><circle cx="50" cy="50" r="2.5" fill="currentColor"/></svg></div>`}
const tm=(h,m)=>h+':'+String(m).padStart(2,'0');
const fracVal=s=>{const[a,b]=String(s).split('/').map(Number);return b?a/b:a};
const statsOf=a=>{const s=[...a].sort((x,y)=>x-y),n=s.length;return{mean:s.reduce((x,y)=>x+y,0)/n,median:n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2,range:s[n-1]-s[0]}};

function mathQ(g,lvl){const t=Math.max(0,Math.min(2,Math.floor(((lvl||1)-1)/10)));const R=(a,b)=>rnd(Math.round(a),Math.round(Math.max(a,b)));const n0=pick(NAMES);
 const W=(q,ans,extra)=>Object.assign({q,ans,skill:'word problems'},extra||{});const cx=m=>m===1?'':m===-1?'−':nm(m);// coefficient: 1x→x, −1x→−x
 switch(g>=13?rnd(9,12):Math.max(0,g)){
 case 0:{const k=rnd(0,4);
  if(k<=1){const[e,nmw]=pick(COUNTERS);const n=R(1,[5,10,15][t]);return{q:`How many ${nmw}?`,ans:n,skill:'counting',pre:`<div class="mcount">${Array(n).fill(pic(e)).join('')}</div>`}}
  if(k===2){const a=R(1,[5,10,20][t]);let b=R(0,[5,10,20][t]);if(b===a)b=a+1;return{q:`Which number is bigger: ${a} or ${b}?`,ans:Math.max(a,b),skill:'comparing',only:[a,b],kind:'cmp'}}
  if(k===3){const a=R(1,[9,15,19][t]);return Math.random()<.5?{q:`What number comes one after ${a}?`,ans:a+1,skill:'one more, one less'}:{q:`What number comes one before ${a}?`,ans:a-1,skill:'one more, one less'}}
  const[e,nmw]=pick(COUNTERS.slice(0,4));const a=R(1,3),b=R(1,2+t);return{q:`${a} ${nmw} and ${b} more. How many ${nmw} now?`,ans:a+b,skill:'adding within 5',pre:`<div class="mcount">${Array(a).fill(pic(e)).join('')}<span style="font-size:30px;align-self:center">+</span>${Array(b).fill(pic(e)).join('')}</div>`,model:{k:'add',a,b}}}
 case 1:{const k=rnd(0,5),M=[10,15,20][t];
  if(k===0){const a=R(1,M-1),b=R(1,M-a);return{q:`${a} + ${b} = ?`,ans:a+b,skill:'addition',model:{k:'add',a,b},hint:'Start at the bigger number and count on.'}}
  if(k===1){const a=R(2,M),b=R(1,a);return{q:`${a} − ${b} = ?`,ans:a-b,skill:'subtraction',model:{k:'sub',a,b},hint:'Count back, or think: what plus '+b+' makes '+a+'?'}}
  if(k===2){const s=[10,10,20][t],a=R(1,s-1);return{q:`${a} + ? = ${s}`,ans:s-a,skill:'missing addend',model:{k:'add',a,b:s-a},hint:'How many more to make '+s+'?'}}
  if(k===3){const te=R(1,[5,9,9][t]),on=R(0,9);return Math.random()<.5?{q:`${te} tens and ${on} ones is what number?`,ans:te*10+on,skill:'tens and ones',hint:'Each ten is 10.'}:{q:`How many tens are in ${te*10+on}?`,ans:te,skill:'tens and ones',hint:'The left digit counts the tens.'}}
  if(k===4){const a=R(10,[30,60,99][t]);let b=R(10,[30,60,99][t]);if(b===a)b++;return{q:`Which number is bigger: ${a} or ${b}?`,ans:Math.max(a,b),skill:'comparing',only:[a,b],kind:'cmp'}}
  const a=R(2,6+t*3),b=R(1,4+t*2);return pick([W(`${n0} has ${a} dates. Mum gives ${b} more. How many dates does ${n0} have now?`,a+b,{model:{k:'add',a,b}}),W(`There are ${a+b} dates on a plate. The family eats ${b} at iftar. How many are left?`,a,{model:{k:'sub',a:a+b,b}})])}
 case 2:{const k=rnd(0,6);
  if(k===0){let a=R(10,[50,80,99][t]),b=R(5,[40,60,99][t]);if(t===0){a=R(1,5)*10+R(0,4);b=R(1,3)*10+R(0,5)}if(a+b>199)b=199-a;return{q:`${a} + ${b} = ?`,ans:a+b,skill:'addition',hint:'Add the ones, then the tens.'}}
  if(k===1){const a=t===0?R(2,9)*10+R(1,9):R(20,99),b=t===0?R(1,a%10)+R(0,Math.floor(a/10)-1)*10:R(5,a-1);return{q:`${a} − ${b} = ?`,ans:a-b,skill:'subtraction',hint:'Subtract the ones, then the tens. Regroup a ten if you need to.'}}
  if(k===2){const n=R(100,999),d=String(n),i=pick([0,1,2].filter(j=>d[j]!=='0')),pv=[100,10,1][i];return{q:`What is the value of the digit ${d[i]} in ${n}?`,ans:+d[i]*pv,skill:'place value',hint:'Hundreds, tens, ones.',wrong:[+d[i],+d[i]*(pv===100?10:100),+d[i]*(pv===1?10:1)]}}
  if(k===3){const s=pick([2,5,10,100]),st0=s*R(1,5),n=R(4,6);return{q:`Skip count by ${s}: ${[0,1,2].map(i=>st0+i*s).join(', ')}, … What is the ${n}th number?`,ans:st0+(n-1)*s,skill:'skip counting'}}
  if(k===4){const ev=R(1,[20,50,400][t])*2,od=new Set();while(od.size<3)od.add(R(0,[20,50,400][t])*2+1);return{q:'Which number is even?',ans:ev,skill:'even and odd',only:[ev,...od],hint:'Even numbers end in 0, 2, 4, 6 or 8.'}}
  if(k===5){const c=[['quarter',25],['dime',10],['nickel',5],['penny',1]].slice(t===0?1:0);const x=pick(c),y=pick(c.filter(z=>z!==x)),a=R(1,3),b=R(1,4),cn=(n,w)=>n+' '+(n===1?w:w==='penny'?'pennies':w+'s');return{q:`${n0} puts ${cn(a,x[0])} and ${cn(b,y[0])} in the sadaqah jar. How many cents is that?`,ans:a*x[1]+b*y[1],skill:'money',hint:'quarter = 25¢, dime = 10¢, nickel = 5¢, penny = 1¢.'}}
  const a=R(12,40+t*20),b=R(5,30);return pick([W(`${n0} saves ${a} cents for Eid and then ${b} more cents. How many cents altogether?`,a+b),W(`The masjid has ${a+b} chairs. ${b} are put away. How many chairs are left out?`,a),W(`A tray has ${a} dates and another has ${b}. How many dates in all?`,a+b)])}
 case 3:{const k=rnd(0,7);
  if(k===0){const a=R(2,[5,10,12][t]),b=R(2,10);return{q:`${a} × ${b} = ?`,ans:a*b,skill:'multiplication',model:{k:'mul',a,b},hint:`${a} groups of ${b}.`}}
  if(k===1){const a=R(2,[5,10,12][t]),b=R(2,10);return{q:`${a*b} ÷ ${a} = ?`,ans:b,skill:'division',model:{k:'div',a:a*b,b:a},hint:`Share ${a*b} into ${a} equal groups.`}}
  if(k===2){const n=R(101,999),to=t<2?10:pick([10,100]),r=Math.round(n/to)*to,lo=Math.floor(n/to)*to;return{q:`Round ${n} to the nearest ${to}.`,ans:r,skill:'rounding',wrong:[r===lo?lo+to:lo,r+2*to,r-2*to],hint:'Look at the digit to the right: 5 or more rounds up.'}}
  if(k===3){const a=R(100,600),b=R(100,399);return Math.random()<.5?{q:`${a} + ${b} = ?`,ans:a+b,skill:'adding with regrouping'}:{q:`${a+b} − ${b} = ?`,ans:a,skill:'subtracting with regrouping'}}
  if(k===4){const d=pick([2,3,4,6,8].slice(0,3+t)),n=R(1,d-1);return{q:'What fraction of the bar is shaded?',ans:n+'/'+d,frac:true,raw:true,skill:'fractions',pre:modelHTML({k:'frac',n,d}),wrong:[(d-n)+'/'+d,n+'/'+(d+1),d+'/'+n].filter(x=>x!==n+'/'+d),hint:'Count the shaded parts over all the equal parts.'}}
  if(k===5){const l=R(2,[5,7,9][t]),w=R(2,[4,6,8][t]);return{q:`This rectangle is ${l} squares long and ${w} squares wide. What is its area in square units?`,ans:l*w,skill:'area',pre:`<div class="mgrid" style="grid-template-columns:repeat(${l},24px)">${'<i></i>'.repeat(l*w)}</div>`,wrong:[2*(l+w),l*w+l,l+w],hint:'Area = rows × columns.'}}
  if(k===6){const h=R(1,12),m=t===0?pick([0,30]):t===1?R(0,11)*5:R(0,59);const wr=[tm(h,(m+5)%60),tm(h%12+1,m),tm(Math.max(1,Math.round(m/5))||12,(h%12)*5)];return{q:'What time does the clock show?',ans:tm(h,m),skill:'telling time',text:true,pre:clockSvg(h,m),wrong:wr,hint:'The short hand shows the hour; the long hand shows the minutes.'}}
  const a=R(3,[6,9,12][t]),b=R(2,9);return pick([W(`The masjid has ${a} rows with ${b} people in each row. How many people?`,a*b,{model:{k:'mul',a,b}}),W(`${a*b} dates are shared equally by ${a} guests at iftar. How many dates does each guest get?`,b,{model:{k:'div',a:a*b,b:a}})])}
 case 4:{const k=rnd(0,6);
  if(k===0){const a=t===0?R(12,49):t===1?R(101,499):R(12,49),b=t===2?R(11,29):R(3,9);return{q:`${a} × ${b} = ?`,ans:a*b,skill:'multi-digit multiplication',hint:'Multiply each place, then add the parts.'}}
  if(k===1){const b=R(3,9),a=R(11,[30,80,150][t]);return{q:`${a*b} ÷ ${b} = ?`,ans:a,skill:'division',hint:'Divide the hundreds, then tens, then ones.'}}
  if(k===2){const n=R(10000,99999),d=String(n),i=pick([0,1,2,3].filter(j=>d[j]!=='0')),pv=10**(4-i);return{q:`What is the value of the digit ${d[i]} in ${n.toLocaleString('en-US')}?`,ans:+d[i]*pv,skill:'place value',wrong:[+d[i]*pv/10,+d[i]*pv*10,+d[i]]}}
  if(k===3){const l=R(3,[9,15,25][t]),w=R(2,[8,12,20][t]);return Math.random()<.5?{q:`A garden bed is ${l} m long and ${w} m wide. What is its area in m²?`,ans:l*w,skill:'area',wrong:[2*(l+w),l+w,l*w+2],hint:'Area = length × width.'}:{q:`A prayer rug is ${l} dm long and ${w} dm wide. What is its perimeter in dm?`,ans:2*(l+w),skill:'perimeter',wrong:[l*w,l+w,2*l+w],hint:'Perimeter = add all four sides.'}}
  if(k===4){const ds=[2,3,4,5,6,8,10,12];const fs=[];const seen=new Set();while(fs.length<4){const d=pick(ds),n=R(1,d-1),v=n/d;if(!seen.has(v)){seen.add(v);fs.push([n,d])}}const best=fs.reduce((a,b)=>a[0]/a[1]>b[0]/b[1]?a:b);return{q:'Which fraction is the biggest?',ans:best.join('/'),frac:true,raw:true,skill:'comparing fractions',wrong:fs.filter(f=>f!==best).map(f=>f.join('/')),hint:'Use a common denominator, or compare each to 1/2.'}}
  if(k===5){const d=pick([2,3,4,5,6]),n=R(1,d-1),m=R(2,[3,4,6][t]);return{q:`${n}/${d} = ?/${d*m}`,ans:n*m,skill:'equivalent fractions',model:{k:'frac',n,d},hint:`Multiply top and bottom by ${m}.`}}
  const a=R(5,[15,25,40][t]),b=R(3,12);return pick([W(`${n0} saves $${a} each week for Eid gifts. How much is saved after ${b} weeks?`,a*b),W(`A box holds ${b} dates. How many boxes are needed for ${a*b} dates?`,a),W(`A water bottle holds ${b} cups. ${n0} fills ${a} bottles for the masjid. How many cups is that?`,a*b)])}
 case 5:{const k=rnd(0,7);
  if(k===0){const P=[[[2,3],[3,4],[2,5],[2,4]],[[3,4],[4,6],[3,5],[2,7]],[[6,8],[4,10],[3,8],[5,12]]][t];const[a,b]=pick(P);const n1=R(1,a-1),n2=R(1,b-1),A=fracStr(n1*b+n2*a,a*b);return{q:`${n1}/${a} + ${n2}/${b} = ?`,ans:A,frac:true,skill:'fractions with unlike denominators',hint:'Find a common denominator first.',wrong:[`${n1+n2}/${a+b}`,`${n1+n2}/${a*b}`,fracStr(n1*b+n2*a+b,a*b)],model:{k:'frac2',n1,d1:a,n2,d2:b}}}
  if(k===1){const a=R(11,[60,99,250][t])/10,b=R(2,9);return{q:`${a} × ${b} = ?`,ans:+(a*b).toFixed(2),skill:'decimal multiplication',hint:'Multiply as whole numbers, then put back the decimal point.'}}
  if(k===2){const b=R(2,8),q2=R(11,90)/10;return{q:`${+(q2*b).toFixed(2)} ÷ ${b} = ?`,ans:q2,skill:'decimal division'}}
  if(k===3){const a=R(2,9),b=R(2,9),c=R(2,9);const o=pick([{q:`${a} + ${b} × ${c} = ?`,ans:a+b*c,wrong:[(a+b)*c]},{q:`(${a} + ${b}) × ${c} = ?`,ans:(a+b)*c,wrong:[a+b*c]},{q:`${a*c} ÷ ${c} + ${b} = ?`,ans:a+b}]);return Object.assign(o,{skill:'order of operations',hint:'Brackets first, then × and ÷, then + and −.'})}
  if(k===4){const l=R(2,[6,9,12][t]),w=R(2,8),h=R(2,6);return{q:`A box is ${l} cm long, ${w} cm wide and ${h} cm high. What is its volume in cm³?`,ans:l*w*h,skill:'volume',wrong:[l*w+h,2*(l*w+w*h+l*h),l*w*h+l*w],hint:'Volume = length × width × height.'}}
  if(k===5){const a=R(11,[99,499,999][t])/100;let b=R(11,[99,499,999][t])/100;if(b===a)b=+(a+.01).toFixed(2);return Math.random()<.5?{q:`${a} + ${b} = ?`,ans:+(a+b).toFixed(2),skill:'adding decimals',hint:'Line up the decimal points.'}:{q:`Which is bigger: ${a} or ${b}?`,ans:Math.max(a,b),skill:'comparing decimals',only:[a,b],kind:'cmp'}}
  if(k===6){const d=pick([3,4,5,6,8]),n=R(1,d-1),w=d*R(2,6);return{q:`What is ${n}/${d} of ${w}?`,ans:n*w/d,skill:'fraction of a number',hint:`Divide by ${d}, then multiply by ${n}.`}}
  const pr=R(15,[45,95,250][t])/10,q3=R(2,6);return pick([W(`A box of dates costs $${pr.toFixed(2)}. How much do ${q3} boxes cost?`,+(pr*q3).toFixed(2)),W(`${n0} walks ${pr} km to the masjid and back each day. How far in ${q3} days?`,+(pr*q3).toFixed(2))])}
 case 6:{const k=rnd(0,10);
  if(k===0){const kk=R(2,6),a=R(1,5+t*2);let b=R(1,5+t*2);if(b===a)b++;const g2=gcd(a,b),A=a/g2,B=b/g2;return{q:`Simplify the ratio ${a*kk}:${b*kk}.`,say:`Simplify the ratio ${a*kk} to ${b*kk}.`,ans:`${A}:${B}`,ratio:true,text:true,skill:'ratios',wrong:[`${B}:${A}`,kk%2?`${a*kk}:${b*kk}`:`${a*kk/2}:${b*kk/2}`,`${A+1}:${B}`,`${A}:${B+1}`].filter(x=>x!==`${A}:${B}`),hint:'Divide both parts by the same number.'}}
  if(k===1){const p=pick([10,20,25,50,75]),n=R(2,20)*20;return{q:`What is ${p}% of ${n}?`,ans:p*n/100,skill:'percents',hint:`${p}% means ${p} out of 100.`}}
  if(k===2){const a=R(-15,15),b=R(-15,15);return{q:`(${nm(a)}) + (${nm(b)}) = ?`,ans:a+b,skill:'negative numbers',wrong:[a-b,-(a+b)||1,b-a]}}
  if(k===3){const x=R(2,[20,40,90][t]),a=R(2,9);return{q:`${a}x = ${a*x}. What is x?`,ans:x,skill:'one-step equations',hint:`Divide both sides by ${a}.`}}
  if(k===4){const b=R(2,[10,16,30][t])*2,h=R(2,12);return Math.random()<.5?{q:`A triangle has base ${b} cm and height ${h} cm. What is its area in cm²?`,ans:b*h/2,skill:'area of triangles',wrong:[b*h,b+h,b*h/2+h],hint:'Area = base × height ÷ 2.'}:{q:`A parallelogram has base ${b} m and height ${h} m. What is its area in m²?`,ans:b*h,skill:'area of parallelograms',wrong:[b*h/2,2*(b+h),b+h],hint:'Area = base × height.'}}
  if(k===5){const n=pick([3,5,5,4]);let a=Array.from({length:n},()=>R(1,20));const s=statsOf(a);if(Math.random()<.5&&Number.isInteger(s.mean))return{q:`Find the mean of: ${a.join(', ')}`,ans:s.mean,skill:'mean',wrong:[s.median,s.range].filter(v=>v!==s.mean),hint:'Add them up, then divide by how many there are.'};return{q:`Find the median of: ${a.join(', ')}`,ans:s.median,skill:'median',wrong:[+s.mean.toFixed(2),a[Math.floor(n/2)]].filter(v=>v!==s.median),hint:'Put them in order and find the middle.'}}
  if(k===6){const g2=R(2,[6,9,12][t]),a=g2*R(1,6),b=g2*R(1,6);if(a===b)return mathQ(6,lvl);return Math.random()<.5?{q:`What is the greatest common factor (GCF) of ${a} and ${b}?`,ans:gcd(a,b),skill:'GCF',wrong:[a*b/gcd(a,b),gcd(a,b)*2,1].filter(v=>v!==gcd(a,b)),hint:'The biggest number that divides both.'}:{q:`What is the least common multiple (LCM) of ${a} and ${b}?`,ans:a*b/gcd(a,b),skill:'LCM',wrong:[a*b,gcd(a,b),a+b].filter(v=>v!==a*b/gcd(a,b)),hint:'The smallest number both divide into.'}}
  if(k===7){const a=R(1,5),b=R(2,6),c=R(1,5),d=R(2,6);const A=fracStr(a*d,b*c);return{q:`${a}/${b} ÷ ${c}/${d} = ?`,ans:A,frac:true,skill:'dividing fractions',wrong:[fracStr(a*c,b*d),fracStr(b*c,a*d),fracStr(a*d+1,b*c)].filter(x=>x!==A),hint:'Keep, change, flip: multiply by the reciprocal.'}}
  if(k===8){if(Math.random()<.5){let x=R(-9,9)||3,y=R(-9,9)||-2;const Q=x>0?(y>0?'I':'IV'):(y>0?'II':'III');return{q:`In which quadrant is the point (${nm(x)}, ${nm(y)})?`,ans:Q,text:true,skill:'coordinate plane',wrong:['I','II','III','IV'].filter(z=>z!==Q),hint:'Quadrant I is (+,+), II is (−,+), III is (−,−), IV is (+,−).'}}const x=R(-6,6),y1=R(-8,0),y2=R(1,8);return{q:`How far apart are the points (${nm(x)}, ${nm(y1)}) and (${nm(x)}, ${nm(y2)})?`,ans:y2-y1,skill:'coordinate plane',wrong:[y2+y1,Math.abs(y2+y1)+1,y2-y1+2].filter(v=>v>0),hint:'Same x, so subtract the y values.'}}
  if(k===9){const u=R(2,[9,15,25][t]),n=R(2,8);return pick([{q:`${n} boxes of dates cost $${u*n}. What is the cost of 1 box?`,ans:u,skill:'unit rates',wrong:[u*n-n,u+n,u*2]},{q:`A bus travels ${u*n*5} km in ${n} hours. How many km per hour?`,ans:u*5,skill:'unit rates',wrong:[u*5*n,u*5+n,u*5-5]}])}
  const a=R(3,9),b=R(2,6);return W(`${n0} reads ${a} pages of a book every day. How many days to read ${a*b*5} pages?`,b*5)}
 case 7:{const k=rnd(0,7);
  if(k===0){const x=R(-5,[15,20,30][t])||2,a=R(2,9),b=R(1,20);return{q:`${a}x ${pm(b)} = ${nm(a*x+b)}. What is x?`,ans:x,skill:'two-step equations',hint:`Undo the +${b} first, then divide by ${a}.`}}
  if(k===1){const a=R(2,9),b=R(2,9),k2=R(2,6);return{q:`${a}/${b} = x/${b*k2}. What is x?`,ans:a*k2,skill:'proportions',hint:`${b} was multiplied by ${k2}.`}}
  if(k===2){const a=R(-12,12)||-3,b=R(-9,9)||4;return{q:`(${nm(a)}) × (${nm(b)}) = ?`,ans:a*b,skill:'integer multiplication',wrong:[-a*b,a+b,a*b+(a*b>0?1:-1)],hint:'Same signs → positive; different signs → negative.'}}
  if(k===3){const p=pick([10,20,25,50]),n=R(2,30)*4;return Math.random()<.5?{q:`A coat costs $${n}. It is ${p}% off in the sale. What is the sale price?`,ans:+(n*(1-p/100)).toFixed(2),skill:'percent change',wrong:[+(n*p/100).toFixed(2),n-p,+(n*(1+p/100)).toFixed(2)]}:{q:`A shop’s price of $${n} goes up by ${p}%. What is the new price?`,ans:+(n*(1+p/100)).toFixed(2),skill:'percent change',wrong:[n+p,+(n*p/100).toFixed(2),+(n*(1-p/100)).toFixed(2)]}}
  if(k===4){const r=R(1,[5,10,12][t]);return Math.random()<.5?{q:`A circle has radius ${r} cm. What is its area in cm²? (Use π ≈ 3.14)`,ans:+(3.14*r*r).toFixed(2),skill:'circle area',wrong:[+(2*3.14*r).toFixed(2),+(3.14*r).toFixed(2),+(3.14*2*r*2*r).toFixed(2)],hint:'Area = π × r × r.'}:{q:`A circle has radius ${r} m. What is its circumference in m? (Use π ≈ 3.14)`,ans:+(2*3.14*r).toFixed(2),skill:'circumference',wrong:[+(3.14*r*r).toFixed(2),+(3.14*r).toFixed(2),+(2*3.14*r+r).toFixed(2)],hint:'Circumference = 2 × π × r.'}}
  if(k===5){if(Math.random()<.35){return{q:'A fair coin is tossed once. What is the probability of heads?',ans:'1/2',frac:true,skill:'probability',wrong:['1/4','1/3','2/3']}}const cs=[['red',R(1,6)],['blue',R(1,6)],['green',R(1,5)]],c=pick(cs),T=cs.reduce((s,x)=>s+x[1],0);const A=fracStr(c[1],T);return{q:`A bag has ${cs.map(x=>x[1]+' '+x[0]).join(', ')} marbles. You take one without looking. What is the probability it is ${c[0]}?`,ans:A,frac:true,skill:'probability',wrong:[fracStr(T-c[1],T),fracStr(c[1],T-c[1]||1),fracStr(c[1]+1,T+1)].filter(x=>x!==A),hint:'Ways it can happen ÷ all the marbles.'}}
  if(k===6){const a=R(2,9),c=R(-6,12),b=R(1,15),gt=Math.random()<.5,s=gt?'>':'<';return{q:`Solve: x ${pm(b)} ${s} ${nm(c+b)}`,say:`Solve: x ${b<0?'minus':'plus'} ${Math.abs(b)} is ${gt?'greater':'less'} than ${c+b}`,ans:`x ${s} ${nm(c)}`,text:true,skill:'inequalities',wrong:[`x ${gt?'<':'>'} ${nm(c)}`,`x ${s} ${nm(c+2*b)}`,`x ${s} ${nm(c+1)}`],hint:'Solve it like an equation; the sign stays the same when you add or subtract.'}}
  const n=R(2,6)*20,p=pick([10,20,25]);return W(`A class collects ${n} books for a library. ${p}% are storybooks. How many storybooks?`,n*p/100)}
 case 8:{const k=rnd(0,5);
  if(k===0){const x=R(-6,[12,15,20][t]),a=R(3,9),c=R(1,a-1),b=R(-10,10),d=(a-c)*x+b;return{q:`${a}x ${pm(b)} = ${c}x ${pm(d)}. What is x?`,ans:x,skill:'linear equations',hint:'Get the x terms on one side.'}}
  if(k===1){const b=R(2,5),e=R(2,[3,4,5][t]);return{q:`${b}^${e} = ?`,ans:b**e,skill:'exponents',wrong:[b*e,b**(e-1),b**e+b]}}
  if(k===2){const[a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[7,24,25]]);return{q:`A right triangle has legs ${a} and ${b}. How long is the hypotenuse?`,ans:c,skill:'Pythagorean theorem',wrong:[a+b,c+1,c-2],hint:'a² + b² = c².'}}
  if(k===3){const m=R(-4,5)||1,b=R(-5,5),x1=R(-3,3),x2=x1+R(1,4);return{q:`What is the slope of the line through (${nm(x1)}, ${nm(m*x1+b)}) and (${nm(x2)}, ${nm(m*x2+b)})?`,ans:m,skill:'slope',wrong:[-m,m+1,x2-x1,m-1],hint:'Slope = change in y ÷ change in x.'}}
  if(k===4){const r=R(2,[12,15,20][t]);return{q:`√${r*r} = ?`,ans:r,skill:'square roots',wrong:[r*r/2,r+1,r*2]}}
  const m=R(1,9),e=R(2,[5,6,8][t]);return{q:`Write ${m}${'0'.repeat(e)} in scientific notation: ${m} × 10^?`,say:`Write ${m*10**e} in scientific notation: ${m} times 10 to the power of what?`,ans:e,skill:'scientific notation',wrong:[e+1,e-1,e+2]}}
 case 9:{const k=rnd(0,5);
  if(k===0){let r1=R(1,9),r2=R(-9,-1);const B=-(r1+r2),C=r1*r2;return{q:`x²${B?' '+pm(B)+'x':''} ${pm(C)} = 0. What is the positive solution?`,ans:r1,skill:'quadratics',wrong:[-r2===r1?r1+1:-r2,r1+1,Math.abs(C)].filter(v=>v>0&&v!==r1),hint:'Factor: find two numbers that multiply to '+C+' and add to '+B+'.'}}
  if(k===1){const x=R(1,[8,12,20][t]),y=R(1,8);return{q:`x + y = ${x+y} and x − y = ${nm(x-y)}. What is x?`,ans:x,skill:'systems of equations',wrong:[y,x+y,x+1],hint:'Add the two equations.'}}
  if(k===2){const a=R(1,6),b=R(1,7);return{q:`x² + ${a+b}x + ${a*b} = (x + ${a})(x + ?)`,ans:b,skill:'factoring',wrong:[a+b,a*b,b+1].filter(v=>v!==b)}}
  if(k===3){const a=R(2,5),m=R(2,4),n=R(2,4);return{q:`Simplify: (${a}^${m})^${n} = ${a}^?`,ans:m*n,skill:'exponent rules',wrong:[m+n,m**n,m*n+1].filter(v=>v!==m*n),hint:'Power of a power: multiply the exponents.'}}
  if(k===4){const m=R(-5,5)||2,b=R(-9,9);return{q:`What is the y-intercept of y = ${cx(m)}x${b?' '+pm(b):''}?`,ans:b,skill:'slope-intercept form',wrong:[m,-b||1,b+m].filter(v=>v!==b)}}
  const a=R(2,6),c=R(-10,20),b=R(1,10),x0=c;return{q:`Solve: ${a}x ${pm(b)} ≤ ${nm(a*x0+b)}`,ans:`x ≤ ${nm(x0)}`,text:true,skill:'inequalities',wrong:[`x ≥ ${nm(x0)}`,`x ≤ ${nm(x0+b)}`,`x ≤ ${nm(a*x0)}`]}}
 case 10:{const k=rnd(0,5);
  if(k===0){const a=R(20,90),b=R(20,150-a);return{q:`Two angles of a triangle are ${a}° and ${b}°. What is the third angle?`,ans:180-a-b,skill:'triangle angles',wrong:[180-a,180-b,a+b,360-a-b],hint:'Angles in a triangle add to 180°.'}}
  if(k===1){const[a,b,c]=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),f=pick(['sin','cos','tan']),A=f==='sin'?a+'/'+c:f==='cos'?b+'/'+c:a+'/'+b;return{q:`In a right triangle, the side opposite angle θ is ${a}, the adjacent side is ${b} and the hypotenuse is ${c}. What is ${f} θ?`,ans:A,frac:true,raw:true,skill:'trig ratios',wrong:[a+'/'+c,b+'/'+c,a+'/'+b,b+'/'+a,c+'/'+a].filter(x=>x!==A),hint:'SOH CAH TOA.'}}
  if(k===2){const T=[['sin 30°','1/2'],['cos 60°','1/2'],['tan 45°','1'],['sin 90°','1'],['cos 0°','1'],['sin 0°','0'],['cos 90°','0']];const[e,v]=pick(T);return{q:`What is ${e}?`,ans:v,text:true,skill:'special angles',wrong:shuffle(['0','1/2','1','√3/2','√2/2'].filter(x=>x!==v)).slice(0,3)}}
  if(k===3){const s=R(2,5),a=R(2,9);return{q:`Two triangles are similar. A side of ${a} cm in the small one matches a side of ${a*s} cm in the big one. Another side of the small one is ${a+1} cm. How long is the matching big side?`,ans:(a+1)*s,skill:'similar triangles',wrong:[a+1+a*s-a,(a+1)*s+s,a*s],hint:'Every side is multiplied by the same scale factor.'}}
  if(k===4){const r=R(2,12);return{q:`What is the area of a circle with diameter ${2*r}? (Use π ≈ 3.14)`,ans:+(3.14*r*r).toFixed(2),skill:'circle area',wrong:[+(3.14*4*r*r).toFixed(2),+(3.14*2*r).toFixed(2),+(3.14*r).toFixed(2)],hint:'Radius = half the diameter.'}}
  const n=pick([5,6,8,10]);return{q:`What is the sum of the interior angles of a polygon with ${n} sides?`,ans:(n-2)*180,skill:'polygon angles',wrong:[n*180,(n-1)*180,360].filter(v=>v!==(n-2)*180),hint:'(n − 2) × 180°.'}}
 case 11:{const k=rnd(0,5);
  if(k===0){const a=R(-5,6)||2,b=R(-9,9),x=R(-4,6);return{q:`f(x) = ${cx(a)}x${b?' '+pm(b):''}. What is f(${nm(x)})?`,ans:a*x+b,skill:'functions',wrong:[a*x-b,a+x+b,a*(x+b)].filter(v=>v!==a*x+b)}}
  if(k===1){const a=R(1,4),b=R(1,5),x=R(1,4);return{q:`f(x) = x + ${a} and g(x) = ${b}x. What is f(g(${x}))?`,ans:b*x+a,skill:'composition',wrong:[b*(x+a),x+a+b,b*x].filter(v=>v!==b*x+a),hint:'Do g first, then f.'}}
  if(k===2){const a=R(-5,10),d=R(2,9),n=R(6,[12,20,40][t]);return{q:`An arithmetic sequence starts ${a}, ${a+d}, ${a+2*d}, … What is term number ${n}?`,ans:a+(n-1)*d,skill:'arithmetic sequences',wrong:[a+n*d,a*n,a+(n-2)*d],hint:'aₙ = a₁ + (n − 1)d.'}}
  if(k===3){const a=R(1,5),r=pick([2,3]),n=R(4,[6,7,8][t]);return{q:`A geometric sequence starts ${a}, ${a*r}, ${a*r*r}, … What is term number ${n}?`,ans:a*r**(n-1),skill:'geometric sequences',wrong:[a*r**n,a*r*n,a*r**(n-2)],hint:'aₙ = a₁ × r^(n − 1).'}}
  if(k===4){const a=Array.from({length:5},()=>R(1,30)),s=statsOf(a),f=pick(['range','median']);return{q:`For the data ${a.join(', ')}, what is the ${f}?`,ans:s[f],skill:'statistics',wrong:[s.range,s.median,Math.max(...a),Math.min(...a),+s.mean.toFixed(1)].filter(v=>v!==s[f])}}
  const e=R(2,[4,5,6][t]),b=pick([2,3,10]);return{q:`log base ${b} of ${b**e} = ?`,ans:e,skill:'logarithms',wrong:[e+1,b**e/b,e*b].filter(v=>v!==e)}}
 default:{const k=rnd(0,5);
  if(k===0){const p0=pick([50,100,200]),y=pick([2,3,5]),n=R(2,[3,4,5][t]);return{q:`A population of ${p0} plants doubles every ${y} years. How many plants after ${y*n} years?`,ans:p0*2**n,skill:'exponential growth',wrong:[p0*2*n,p0*2**(n+1),p0+p0*n],hint:'Count the doublings.'}}
  if(k===1){const e=R(2,6);return{q:`log₁₀(${10**e}) = ?`,ans:e,skill:'logarithms',wrong:[e+1,e-1,10*e]}}
  if(k===2){const a=R(1,5),x=R(1,5);return{q:`For y = ${a}x², what is the slope of the curve at x = ${x}?`,ans:2*a*x,skill:'rates of change',wrong:[a*x*x,a*x,2*x],hint:'The derivative of ax² is 2ax.'}}
  if(k===3){const a=R(1,9);return{q:`What does (x² − ${a*a}) ÷ (x − ${a}) get closer to as x gets closer to ${a}?`,ans:2*a,skill:'limits',wrong:[a,0,a*a],hint:'Factor: x² − a² = (x − a)(x + a).'}}
  if(k===4){const n=R(2,6),a=R(2,5);const xp=e=>e===1?'x':'x^'+e,A=`${a*n}${xp(n-1)}`;return{q:`What is the derivative of ${a}x^${n}?`,ans:A,text:true,skill:'derivatives',wrong:[`${a}${xp(n-1)}`,`${a*n}x^${n}`,`${a*n}x^${n+1}`],hint:'Bring the power down and subtract one.'}}
  const a=R(1,9),d=R(2,6),n=R(5,[10,15,20][t]);return{q:`Find the sum of the first ${n} terms of ${a}, ${a+d}, ${a+2*d}, …`,ans:n*(2*a+(n-1)*d)/2,skill:'series',wrong:[a+(n-1)*d,n*(a+(n-1)*d),n*(2*a+n*d)/2],hint:'Sum = n × (first + last) ÷ 2.'}}
 }}
function genMath(g,lvl){const q=mathQ(g,lvl);q.g=g;return q}
function checkAns(q,v){v=String(v).trim().replace(/^\$/,'').replace(/−/g,'-');const mix=v.match(/^(-?)(\d+)\s+(\d+)\/(\d+)$/);if(mix)v=mix[1]+(+mix[2]*+mix[4]+ +mix[3])+'/'+mix[4];v=v.replace(/\s+/g,'');if(!v)return false;
 if(q.text)return v===String(q.ans).replace(/\s+/g,'').replace(/−/g,'-');
 const num=s=>{if(/^-?\d+\/-?\d+$/.test(s)){const[a,b]=s.split('/').map(Number);return b?a/b:NaN}return Number(s)};
 const want=typeof q.ans==='string'?num(q.ans):q.ans;return Math.abs(num(v)-want)<1e-6}
// 4 distinct plausible choices; never negative for K–G2; fraction answers get fraction distractors, ratios get ratios
function mathChoices(q){const g=q.g??5,a=q.ans,A=String(a);const d=[];const seen=new Set([A]);
 const noNeg=g<=2||(typeof a==='number'&&a>=0&&!/negative|integer|slope|linear|functions|equations|intercept/.test(q.skill||''));
 const add=v=>{if(v==null||d.length>=3)return;if(typeof v==='number'){if(!isFinite(v))return;v=+v.toFixed(2);if(noNeg&&v<0)return;if(q.frac&&!Number.isInteger(v))return}const s=String(v);if(seen.has(s))return;seen.add(s);d.push(s)};
 if(q.only){const o=shuffle(q.only.map(String));const disp=o.map(x=>x.replace(/^-/,'−'));return{q:q.q,o:disp,r:disp.indexOf(A.replace(/^-/,'−')),ex:q.hint||'',skill:q.skill,pre:q.pre,say:q.say,model:q.model,gen:true}}
 (q.wrong||[]).map(v=>typeof v==='string'&&v.includes('/')&&typeof a==='string'&&a.includes('/')&&Math.abs(fracVal(v)-fracVal(A))<1e-9?null:v).forEach(add);
 if(q.frac||(typeof a==='string'&&a.includes('/'))){const[n,dd]=A.split('/').map(Number);const D=dd||1;[[n+1,D],[n,D+1],[Math.max(1,n-1),D],[D,n],[n*2,D*2+1],[n+2,D+2],[n+1,D+2]].forEach(([x,y])=>{if(y>0&&x>0){const s=q.raw?x+'/'+y:fracStr(x,y);if(Math.abs(fracVal(s)-fracVal(A))>1e-9)add(s)}})}
 else if(q.ratio){const[x,y]=A.split(':').map(Number);[[y,x],[x+1,y],[x,y+1],[x*2,y*2+1]].forEach(([u,w])=>add(u+':'+w))}
 else if(typeof a==='number'){const steps=Number.isInteger(a)?(Math.abs(a)<10?[1,-1,2,-2,3,4,-3,5]:[1,-1,10,-10,2,-2,5,11]):[.1,-.1,1,-1,.5,-.5,.01,2];for(const k of steps)add(a+k);for(let k=6;d.length<3;k++)add(a+k)}
 const disp=shuffle([A,...d.slice(0,3)]).map(x=>typeof a==='number'?x.replace(/^-/,'−'):x);
 return{q:q.q,o:disp,r:disp.indexOf(typeof a==='number'?A.replace(/^-/,'−'):A),ex:q.hint||'',skill:q.skill,pre:q.pre,say:q.say,model:q.model,gen:true,os:q.ratio?disp.map(x=>x.replace(':',' to ')):undefined}}
// interleaving: every 3rd question comes from an earlier grade (or another skill of this grade for K)
const mixGrade=(g,i)=>i%3===2&&g>0?rnd(Math.max(0,g-3),g-1):g;
const mathLvl=ctx=>Math.max(ctx.lvl||1,(ctx.p.prog.mathpractice||{}).lvl||1,(ctx.p.prog.quizmath||{}).lvl||1);
function mathQuizItems(ctx,mixed){const g=ctx.grade,lv=mathLvl(ctx);return Array.from({length:8},(_,i)=>mathChoices(genMath(mixed?rnd(Math.max(0,g-3),g):mixGrade(g,i),lv)))}

// ---------- Leveled practice (retry allowed; ctx.win on each right answer) ----------
// make() returns {q, o|opts(html), r|right, ans?, pre|html, say, lang|sayLang, olang, os, about, skill, hint, model, pics}
function practice(ctx,make,{inputType='num'}={}){
 // Stars and level steps come only from first-try correct answers. A wrong pick is not removed until the answer
 // is shown: the answer appears after 1 miss on 2–3 options, 2 misses on 4+ options, 3 tries on typed answers.
 // A missed item comes back 3–5 questions later and (if multiple choice) goes into Daily Review.
 let it,tries,wrong,bad,shown,cur,count=0;const pre=isPreReader(ctx.p);const again=[];
 const norm=q=>{const x={...q};if(x.opts&&!x.o){x.oh=x.opts;x.o=x.opts.map(h=>txtOf(h)||'·');x.r=x.right}if(x.html&&!x.pre)x.pre=x.html;if(!x.lang)x.lang=x.sayLang||'en';return x};
 const ansText=()=>it.o?txtOf(it.oh?it.oh[it.r]:it.o[it.r])||it.o[it.r]:String(it.ans);
 const lim=()=>it.o?(it.o.length<=3?1:2):3;
 const done=ok=>logQ(ctx.p,{act:ctx.id,q:(it.about?it.about+' — ':'')+(txtOf(it.q)||it.q),given:wrong.length?wrong.join(' · ')+(ok?' → '+ansText():''):ansText(),correct:ansText(),ok,first:tries===0,tries:tries+1});
 const comeBack=()=>{again.push({it:cur,at:count+3+Math.floor(Math.random()*3),miss:true});if(it.o)reviewAdd(ctx.p,it,ctx.id)};
 function next(){count++;tries=0;wrong=[];bad=[];shown=false;const i=again.findIndex(x=>x.at<=count);let back=false;if(i>=0){const g=again.splice(i,1)[0];cur=g.it;back=!!g.miss}else cur=make();it=norm(cur);draw();if(back){const fb=$('#fb',ctx.el);if(fb){fb.className='fb';fb.textContent=qt('comeback')}}}
 function reveal(){shown=true;done(false);comeBack();logTask(ctx.p,ctx.id,{ok:false,first:false,star:false,skill:it.skill});
  if(it.o){$$('.qopts .opt',ctx.el).forEach((b,i)=>{b.disabled=true;if(+b.dataset.i===it.r)b.classList.add('ok')})}else{const k=$('#kin',ctx.el);if(k)k.disabled=true}
  const fb=$('#fb',ctx.el);fb.className='fb bad';fb.textContent=qt('ans')+' '+ansText()+(it.hint?' — '+it.hint:'');
  if(it.model&&modelHTML(it.model))$('#mdl',ctx.el).innerHTML=modelHTML(it.model);
  if(pre||it.o)say(speakable(qt('ans')+' '+ansText(),curLang()),curLang());
  const sub=$('#qsub',ctx.el);if(sub){sub.disabled=false;sub.textContent=qt('next');sub.onclick=e=>{e.preventDefault();e.stopImmediatePropagation();next()}}const sh=$('#shw',ctx.el);if(sh)sh.hidden=true}
 function draw(re){ctx.el.innerHTML=`${qHTML(it,{big:pre||it.big,locked:bad})}<div class="fb" id="fb"></div><div id="mdl"></div><div class="qsub"><button class="btn pri" id="qsub" ${it.o?'disabled':''}>${it.o?qt('submit'):qt('check')}</button>${it.model&&modelHTML(it.model)?`<button class="btn" id="shw" hidden>${qt('show')}</button>`:''}</div>`;
  bindQ(ctx.el,it,{onSubmit:(pk,ok)=>{if(shown)return;if(ok){sfx('good');if(it.o){const b=$(`.qopts .opt[data-i="${pk}"]`,ctx.el);b&&b.classList.add('ok')}done(true);
     if(tries===0&&wasPreviewed(it)){if(it.o)reviewAdd(ctx.p,it,ctx.id);ctx.win(qt('ok'),false,next,it.skill,{star:false,level:false})}else if(tries===0){reviewLearned(ctx.p,it,ctx.id);ctx.win(qt('first1'),true,next,it.skill)}else{comeBack();ctx.win(qt('fixed'),false,next,it.skill,{star:false,level:false})}return}
   tries++;sfx('bad');wrong.push(it.o?txtOf(it.oh?it.oh[pk]:it.o[pk])||it.o[pk]:String(pk).trim());
   if(tries>=lim()){if(it.o){bad.push(pk);const keep=$('#mdl',ctx.el).innerHTML;draw(1);$('#mdl',ctx.el).innerHTML=keep}reveal();return}
   if(it.o){bad.push(pk);const keep=$('#mdl',ctx.el).innerHTML;draw(1);$('#mdl',ctx.el).innerHTML=keep}else{$('#kin',ctx.el).select()}
   const fb=$('#fb',ctx.el);fb.className='fb bad';fb.textContent=qt('again')+(it.hint?' '+qt('hint')+' '+it.hint:'');if(pre)say(qt('again'),curLang());
   const sh=$('#shw',ctx.el);if(sh){sh.hidden=false;sh.onclick=()=>{$('#mdl',ctx.el).innerHTML=modelHTML(it.model);sh.hidden=true}}}});
  if(pre&&!re)setTimeout(()=>say(speakable(it.say||it.q,it.lang||'en'),it.lang||'en'),250)}
 // learn first: a worked example (generated items) or the first new items as teaching cards, which are then asked first
 {let first=[];try{for(let k=0;k<3;k++)first.push(norm(make()))}catch(e){}const gen=first.some(x=>x.gen||x.ans!=null&&!x.o);
  const cards=gen?learnPlan(ctx,first.slice(0,1).map(x=>({...x,gen:true}))):learnPlan(ctx,first);
  if(!gen&&cards.length)shuffle(first.slice()).forEach((x,k)=>again.push({it:x,at:k+4+Math.min(2,k)}));/* taught items come back a few questions later, not straight away */else if(!gen)first.forEach((x,k)=>again.push({it:x,at:k+1}));
  if(cards.length){learnCards(ctx,cards,()=>next());return}}
 next();
}

// ---------- Math: one tile, Practice | Mixed | Quiz ----------
function mathItem(ctx,i,mixed){const g=ctx.grade,lv=ctx.lvl;const q=genMath(mixed?rnd(Math.max(0,g-3),g):mixGrade(g,i),lv);
 // K–G1 answer by tapping big number buttons; non-numeric answers are always multiple choice
 if(g<=1||q.only||q.text||q.ratio||q.raw||q.kind==='cmp'||q.wrong&&typeof q.ans!=='number'){const c=mathChoices(q);return{...c,hint:q.hint,big:g<=1}}
 return{q:q.q,ans:q.ans,frac:q.frac,ratio:q.ratio,text:q.text,pre:q.pre,say:q.say,skill:q.skill,hint:q.hint,model:q.model}}
ACT.mathpractice={kind:'lesson',title:'Math Practice',subj:'Math',langs:'EN',desc:'Grade-based math that grows with you: Practice, Mixed review, or an 8-question Quiz.',run(ctx){
 const ui=SES.ui.math=SES.ui.math||{m:'p'};const host=ctx.el;
 host.innerHTML=`<div id="mseg">${lSeg([['p',qt('mPrac')],['x',qt('mMix')],['q',qt('mQuiz')]],ui.m,'m',{desc:qt({p:'dPrac',x:'dMix',q:'dQuiz'}[ui.m])})}</div><div id="mbody" style="position:relative"></div>`;
 $$('#mseg [data-m]',host).forEach(b=>b.onclick=()=>{ui.m=b.dataset.m;ACT.mathpractice.run(ctx)});
 const body=$('#mbody',host);
 if(ui.m==='q'){const sub={...ctx,el:body,id:'quizmath',runKey:ctx.p.id+':quizmath',lvl:mathLvl(ctx)};quizRun(sub,{items:mathQuizItems(sub),again:()=>mathQuizItems(sub),key:sub.runKey,skill:'math'});return}
 const sub={...ctx,el:body};sub.win=(m,f,n,s,o)=>ctx.win(m,f,n,s,o);let i=0;practice(sub,()=>mathItem(ctx,i++,ui.m==='x'))}};
// kept so saved progress, missions and approvals that use 'quizmath' keep working; hidden from listings (views owner)
ACT.quizmath={kind:'quiz',hidden:true,title:'Math Quiz',subj:'Math',desc:'Eight questions from your grade. First answers count.',run(ctx){quizRun(ctx,{items:mathQuizItems(ctx),again:()=>mathQuizItems(ctx),key:ctx.runKey,skill:'math'})}};

// ================= WORD HUNT (theme packs, Bridge mode, stickers only) =================
// words come from the shared bank (content/vocab.js vocabPick); pictures only from stickers that exist (v.img)
const VPICK=o=>typeof vocabPick==='function'?vocabPick(o):VOCAB.filter(v=>!o.pic||hasArt(v));
const hasArt=v=>v.img!==undefined?!!v.img&&v.pic!==false:!!ART[String(v.p||'').replace(/️/g,'')];
const vpic=v=>v.img?`<img class="pic" src="art/stk-${v.img}.webp" alt="" draggable="false">`:hasArt(v)?pic(v.p):'';
const vshow=(v,l)=>typeof vocabShow==='function'?vocabShow(v,l):v[l];
const vTheme=v=>v.th||v.set||v.theme||'everyday';
const THEME_N={everyday:{en:'Everyday',uz:'Kundalik',ru:'Обиходные',ar:'يومية'},food:{en:'Food',uz:'Taomlar',ru:'Еда',ar:'طعام'},animals:{en:'Animals',uz:'Hayvonlar',ru:'Животные',ar:'حيوانات'},family:{en:'Family',uz:'Oila',ru:'Семья',ar:'العائلة'},masjid:{en:'Masjid',uz:'Masjid',ru:'Мечеть',ar:'المسجد'},nature:{en:'Nature',uz:'Tabiat',ru:'Природа',ar:'الطبيعة'},school:{en:'School',uz:'Maktab',ru:'Школа',ar:'المدرسة'},colours:{en:'Colours',uz:'Ranglar',ru:'Цвета',ar:'الألوان'},numbers:{en:'Numbers',uz:'Sonlar',ru:'Числа',ar:'الأعداد'},phrases:{en:'Phrases',uz:'Iboralar',ru:'Фразы',ar:'عبارات'},home:{en:'Home',uz:'Uy',ru:'Дом',ar:'البيت'},travel:{en:'Travel',uz:'Sayohat',ru:'Поездки',ar:'السفر'}};
const themeName=t=>typeof VOCAB_THEME_NAMES!=='undefined'&&VOCAB_THEME_NAMES[t]?L4(VOCAB_THEME_NAMES[t]):THEME_N[t]?L4(THEME_N[t]):t[0].toUpperCase()+t.slice(1);
// extra English definitions for older Word Hunt players: [word, meaning, band] (band 2 = grades 6–8, band 3 = grades 9+). Joined with DEFS (data.js).
const WH_DEFS=[['ancestor','A person in your family who lived long before you',2],['benefit','Something that helps you or does you good',2],['habitat','The natural home of an animal or plant',2],['volunteer','A person who offers to do work without being paid',2],['transparent','Clear enough to see through',2],['fragile','Easily broken or damaged',2],['estimate','To make a careful guess about an amount',2],['evidence','Facts or signs that show something is true',2],['opinion','What someone thinks or believes, not a proven fact',2],['summary','A short version that gives the main points',2],['ingredient','One of the foods mixed together to make a dish',2],['vertical','Going straight up and down',2],['horizontal','Going flat from side to side',2],['century','A period of one hundred years',2],['decade','A period of ten years',2],['continent','One of the seven very large areas of land on Earth',2],['glacier','A huge, slow-moving river of ice',2],['erosion','The slow wearing away of land by water, wind or ice',2],['harbor','A sheltered place on a coast where ships can stay safely',2],['nutrient','A substance in food that living things need to grow and stay healthy',2],['oxygen','A gas in the air that people and animals need to breathe',2],['persuade','To get someone to agree by giving good reasons',2],['humble','Not proud; not thinking you are better than others',2],['loyal','Staying faithful to a friend, family or promise',2],['courage','Being brave when something is hard or frightening',2],['curious','Wanting to know or learn about something',2],['reliable','Able to be trusted to do what is expected',2],['manuscript','A book or document written by hand',2],['translate','To change words from one language into another',2],['merchant','A person who buys and sells goods',2],['irrigate','To bring water to crops through channels or pipes',2],['minaret','A tall, slender tower of a masjid',2],['astronomer','A scientist who studies stars and planets',2],['navigate','To find and follow the way to a place',2],
 ['ambiguous','Having more than one possible meaning',3],['meticulous','Showing great care with every small detail',3],['benevolent','Kind and wishing to do good for others',3],['resilient','Able to recover quickly from difficulties',3],['diligent','Working hard and steadily at a task',3],['integrity','Being honest and doing what is right even when no one is watching',3],['empathy','Understanding and sharing how someone else feels',3],['hypothesis','An idea that can be tested to see whether it is true',3],['variable','A factor that can change in an experiment',3],['bias','Unfairly favouring one side or view over another',3],['credible','Able to be believed; trustworthy',3],['concise','Saying a lot in few, clear words',3],['inference','A conclusion reached from evidence and reasoning',3],['contradict','To say the opposite of something',3],['scarcity','A situation in which there is not enough of something',3],['sustainable','Able to continue for a long time without using up resources',3],['catalyst','Something that speeds up a change without being used up',3],['precipitation','Rain, snow, sleet or hail that falls from clouds',3],['photosynthesis','The process plants use to make food from sunlight, water and carbon dioxide',3],['democracy','A system in which people choose their leaders by voting',3],['economy','The way a country produces, buys and sells goods and services',3],['infrastructure','Roads, water pipes, power lines and other basic systems a place needs',3],['innovation','A new idea, method or invention',3],['chronological','Arranged in the order in which things happened',3],['anonymous','Written or done by someone whose name is not known',3],['plausible','Seeming reasonable or likely to be true',3],['eloquent','Speaking or writing clearly and powerfully',3],['perseverance','Continuing to try even when something is difficult',3],['consensus','General agreement among a group',3],['endowment','Money or property given to keep supporting a cause',3],['equator','An imaginary line around the middle of the Earth',3]];
ACT.wordhunt={kind:'lesson',title:'Word Hunt',subj:'Language',langs:'EN · UZ · RU · AR',desc:'Match words with pictures and meanings. Pick a topic to start.',run(ctx){
 const ui=SES.ui.wh=SES.ui.wh||{th:'all',m:'w',tl:null};const lg=ctx.lang||'en';const own=ctx.p.lang||'en';const bridgeOK=!!ctx.room&&lg!==own;const others=bridgeOK?[own]:Object.keys(LANGS).filter(l=>l!==lg);if(bridgeOK)ui.tl=own;else if(!ui.tl||ui.tl===lg)ui.tl=others[0];if(ctx.fixed&&!bridgeOK)ui.m='w';
 const ageMax=Math.max(4,(ctx.p.age||8)+1);const themes=[...new Set(VPICK({age:ageMax}).map(vTheme))].filter(t=>VPICK({th:t,age:ageMax}).filter(v=>v[lg]).length>=4);
 const host=ctx.el;const thAll=['all',...themes],thMax=ctx.p.age!=null&&ctx.p.age<7?4:6;let thVis=thAll.slice(0,thMax);if(!thVis.includes(ui.th))thVis[thMax-1]=ui.th;
 host.innerHTML=`<div class="whbar">${thAll.map(t=>`<button class="chip ${ui.th===t?'on':''}" data-th="${t}"${thVis.includes(t)?'':' hidden'}>${t==='all'?qt('all'):esc(themeName(t))}</button>`).join('')}${thVis.length<thAll.length?`<button class="chip whmore" data-lsgmore>${qt('moreT')}</button>`:''}</div><p class="lsgd">${qt('whHow')}</p>
 <div class="row" style="margin-bottom:10px">${ctx.fixed&&!bridgeOK?'':`<div class="seg" id="whm"><button data-m="w" class="${ui.m==='w'?'on':''}">${qt('words')}</button><button data-m="b" class="${ui.m==='b'?'on':''}">${qt('bridge')}</button></div>`}${ui.m==='b'&&!ctx.fixed?`<div class="seg" id="whl">${others.map(l=>`<button data-l="${l}" class="${ui.tl===l?'on':''}">${esc(LANGS[l])}</button>`).join('')}</div>`:''}</div><div id="whb" style="position:relative"></div>`;
 $$('[data-th]',host).forEach(b=>b.onclick=()=>{ui.th=b.dataset.th;ACT.wordhunt.run(ctx)});$$('#whm button',host).forEach(b=>b.onclick=()=>{ui.m=b.dataset.m;ACT.wordhunt.run(ctx)});$$('#whl button',host).forEach(b=>b.onclick=()=>{ui.tl=b.dataset.l;ACT.wordhunt.run(ctx)});
 if(ui.th!=='all'&&!themes.includes(ui.th))ui.th='all';const all=VPICK({th:ui.th==='all'?null:ui.th,age:ageMax}).filter(v=>v[lg]);const last=[];
 const nOpt=()=>ctx.lvl<=5?3:ctx.lvl<=10?4:6;
 const choose=(pool,n)=>{let cand=pool.filter(v=>!last.includes(v));if(!cand.length)cand=pool;const t=pick(lenGate(cand,ctx,v=>v[lg]||v.en,{lang:lg}));last.push(t);if(last.length>5)last.shift();
  let pp=pool.filter(v=>v!==t);if(ctx.lvl>=8&&ui.th==='all'){const same=pp.filter(v=>vTheme(v)===vTheme(t));if(same.length>=n-1)pp=same}return{t,opts:shuffle([t,...shuffle(pp).slice(0,n-1)])}};
 const sub={...ctx,el:$('#whb',host)};sub.win=(m,f,n,s,o)=>ctx.win(m,f,n,s,o);
 practice(sub,()=>{const L=ctx.L,pre=isPreReader(ctx.p);
  if(ui.m==='b'){const tl=ui.tl,pool=all.filter(v=>v[tl]);if(pool.length<3)return{q:'—',o:['OK'],r:0};const{t,opts}=choose(pool,Math.min(nOpt(),pool.length));
   return{q:qt('sayIn',{w:vshow(t,lg),L:LNAME[lg]?LNAME[lg][tl]:LANGS[tl]}),lang:lg,pre:hasArt(t)?`<div style="font-size:84px;text-align:center">${vpic(t)}</div>`:'',o:opts.map(o=>vshow(o,tl)),olang:tl,os:opts.map(o=>o[tl]),r:opts.indexOf(t),about:t.en,skill:'bridge vocabulary'}}
  const picPool=VPICK({pic:true,th:ui.th==='all'?null:ui.th,age:ageMax}).filter(v=>v[lg]);
  if((pre||L===0&&ctx.lvl<=5)&&picPool.length>=3){const{t,opts}=choose(picPool,3);return{q:qt('listenTap'),lang:curLang(),pre:`<div class="qtools">${sayBtn(t[lg],lg,qt('hear'))}</div>`,say:t[lg],o:opts.map(o=>vshow(o,lg)),oh:opts.map(o=>vpic(o)),os:opts.map(o=>o[lg]),olang:lg,pics:true,r:opts.indexOf(t),about:t.en,skill:'vocabulary',big:true}}
  if(L<=1&&picPool.length>=4){if(ctx.lvl%2){const{t,opts}=choose(picPool,Math.min(nOpt(),picPool.length));return{q:qt('findPic',{w:vshow(t,lg)}),lang:lg,o:opts.map(o=>vshow(o,lg)),oh:opts.map(o=>vpic(o)),os:opts.map(o=>o[lg]),olang:lg,pics:true,r:opts.indexOf(t),about:t.en,skill:'vocabulary'}}
   const{t,opts}=choose(picPool,Math.min(nOpt(),picPool.length));return{q:qt('pickWord'),lang:curLang(),pre:`<div style="font-size:84px;text-align:center">${vpic(t)}</div>`,o:opts.map(o=>vshow(o,lg)),olang:lg,r:opts.indexOf(t),about:t.en,skill:'vocabulary'}}
  const dpool=lg==='en'?[...(typeof DEFS!=='undefined'?DEFS:[]),...WH_DEFS.filter(d=>d[2]<=Math.max(2,L)+(ctx.lvl>=20?1:0))]:[];
  if(dpool.length>=4){let fresh=dpool.filter(d=>!last.includes(d));if(fresh.length<1)fresh=dpool;const t=pick(fresh);last.push(t);if(last.length>12)last.shift();const opts=shuffle([t,...shuffle(dpool.filter(d=>d!==t)).slice(0,Math.min(nOpt(),dpool.length)-1)]);return{q:`Which word means: “${t[1]}”?`,o:opts.map(o=>o[0]),r:opts.indexOf(t),skill:'vocabulary'}}
  const pool=all.length>=4?all:VPICK({});const{t,opts}=choose(pool,Math.min(nOpt(),pool.length));const tl=others[0];
  return{q:qt('mean',{w:vshow(t,tl)}),lang:curLang(),say:qt('mean',{w:''}),pre:`<div class="qtools">${sayBtn(t[tl],tl,qt('hear'))}</div>`,o:opts.map(o=>vshow(o,lg)),olang:lg,os:opts.map(o=>o[lg]),r:opts.indexOf(t),about:t.en,skill:'vocabulary'}})}};

// ================= READING =================
const RBANK=(kind)=>kind==='quiz'?(typeof READING_QUIZ!=='undefined'?READING_QUIZ:READING):(typeof READING_PRACTICE!=='undefined'?READING_PRACTICE:READING);
const pItem=(P,x)=>{const o=shuffle(x.a);return{q:x.q,o,r:o.indexOf(x.a[0]),ex:x.ex,skill:x.skill||'comprehension',pre:passageCard(P),pt:P.t,about:P.t,id:x.id}};
ACT.readpractice={kind:'lesson',title:'Reading Practice',subj:'Reading',desc:'Read a short passage first, then answer questions about it.',run(ctx){
 const bank=(typeof readingPool==='function'?readingPool(ctx,'practice'):(RBANK('practice')[ctx.L]||READING[ctx.L]||[])).slice();if(!bank.length){ctx.el.innerHTML='<p class="muted">—</p>';return}
 // level picks easy / mid / stretch passages inside the band (by `lv` tag, else by length)
 const tr=tier(ctx,3),hasLv=bank.some(P=>P.lv!=null);let pool=typeof readingPool==='function'?bank:hasLv?bank.filter(P=>(P.lv||0)===tr):[...bank].sort((a,b)=>a.p.length-b.p.length).filter((_,i,arr)=>Math.min(2,Math.floor(i*3/arr.length))===tr);if(!pool.length)pool=bank;
 let P=pick(pool),qi=0;
 practice(ctx,()=>{if(qi>=P.qs.length){qi=0;const rest=pool.filter(x=>x!==P);P=rest.length?pick(rest):P}return pItem(P,P.qs[qi++])})}};
ACT.quizreading={kind:'quiz',title:'Reading Quiz',subj:'Reading',desc:'Read the passage, then answer. First answers count.',run(ctx){
 const p=ctx.p;const build=()=>{const bank=typeof readingPool==='function'?readingPool(ctx,'quiz'):(RBANK('quiz')[ctx.L]||READING[ctx.L]||[]);p.readDone=p.readDone||{};const fresh=bank.filter(P=>!p.readDone[P.t]);const P=pick(fresh.length?fresh:bank);
  return P.qs.slice(0,8).map(x=>pItem(P,x))};
 quizRun(ctx,{items:build(),again:build,key:ctx.runKey,skill:'comprehension'});
 const it0=(RUNS[ctx.runKey]||{}).items;if(it0&&it0[0]&&it0[0].pt){p.readDone=p.readDone||{};p.readDone[it0[0].pt]=1;save()}}};

// ================= SCIENCE / QURAN =================
const sciBand=ctx=>ctx.grade>=11&&SCIENCE[4]&&SCIENCE[4].length?4:ctx.L;
ACT.quizscience={kind:'quiz',enOnly:true,// question bank is English only for now
title:'Science Quiz',subj:'Science',desc:'Eight questions matched to your grade band.',run(ctx){const b=()=>fromBank(SCIENCE[sciBand(ctx)],'science');quizRun(ctx,{items:b(),again:b,key:ctx.runKey,skill:'science'})}};
ACT.quizquran={kind:'quiz',title:'Quran Questions',subj:'Quran',desc:'Questions about the Quran — its surahs, history and words.',run(ctx){const b=()=>fromBank(QURANQ[ctx.L],'Quran knowledge');quizRun(ctx,{items:b(),again:b,key:ctx.runKey,skill:'Quran knowledge'})}};

// ================= WORLD LANGUAGES (4 levels by age; recorded clips; stickers) =================
ACT.quizlang={kind:'quiz',title:'Language Quiz',subj:'World languages',langs:'EN · UZ · RU · AR',desc:'How do you say it? Hear every word and pick the right one.',run(ctx){
 const lg=ctx.lang||'en',age=ctx.p.age||8;const lv=age<=7?0:age<=10?1:age<=13?2:3;const others=ctx.tgt&&ctx.tgt!==lg?[ctx.tgt]:Object.keys(LANGS).filter(l=>l!==lg);
 const build=()=>{const allw=VPICK({age:Math.max(5,age+1)}),pics=VPICK({pic:true,age:Math.max(5,age+1)});const base=lv<=1?(pics.length>=8?pics:allw):allw;
  return drawN(base,8).map(v=>{const tl=pick(others);const same=base.filter(x=>x!==v&&x[tl]&&x[tl]!==v[tl]&&(lv<2||vTheme(x)===vTheme(v)));const pool=same.length>=3?same:base.filter(x=>x!==v&&x[tl]&&x[tl]!==v[tl]);
   const o=shuffle([v,...shuffle(pool).slice(0,lv===0?2:3)]);const ex=ctx.tgt?`${vshow(v,lg)} · ${vshow(v,tl)}`:`${v.en} · ${v.uz} · ${v.ru} · ${vshow(v,'ar')}`;
   if(lv===0)return{q:qt('pickPic'),lang:curLang(),pre:`<div class="qtools">${sayBtn(v[tl],tl,qt('hear')+' · '+LANGS[tl])}</div><p class="${tl==='ar'?'ar':''}" style="font-size:30px;font-weight:800;text-align:center;margin:4px 0"${isAr(tl)}>${esc(vshow(v,tl))}</p>`,say:v[tl],o:o.map(x=>vshow(x,lg)),oh:o.map(x=>hasArt(x)?vpic(x):esc(vshow(x,lg))),os:o.map(x=>x[tl]),olang:tl,pics:true,r:o.indexOf(v),ex,skill:'translation',big:true};
   if(lv===3)return{q:qt('mean',{w:vshow(v,tl)}),lang:curLang(),say:qt('mean',{w:''}),pre:`<div class="qtools">${sayBtn(v[tl],tl,qt('hear')+' · '+LANGS[tl])}</div>`,o:o.map(x=>vshow(x,lg)),os:o.map(x=>x[lg]),olang:lg,r:o.indexOf(v),ex,skill:'translation'};
   return{q:qt('sayIn',{w:vshow(v,lg),L:LNAME[lg]?LNAME[lg][tl]:LANGS[tl]}),lang:lg,pre:lv===1&&hasArt(v)?`<div style="font-size:72px;text-align:center">${vpic(v)}</div>`:'',o:o.map(x=>vshow(x,tl)),os:o.map(x=>x[tl]),olang:tl,r:o.indexOf(v),ex,skill:'translation'}})};
 quizRun(ctx,{items:build(),again:build,key:ctx.runKey,skill:'translation'})}};

// ================= M1 DAILY REVIEW =================
ACT.review={kind:'quiz',title:'Daily Review',subj:'Reading',noLevel:true,desc:'Questions you missed come back on the right day (1, 3, 7, 14, 30, 60 days).',run(ctx){
 const p=ctx.p;const due=reviewDue(p);
 if(!due.length){const tries=['mathpractice','quizreading','quizscience'].filter(id=>ACT[id]&&(typeof allowed!=='function'||allowed(p,id))&&(typeof fitsAge!=='function'||fitsAge(p,ACT[id])));
  ctx.el.innerHTML=`<div style="text-align:center">${STAR}<p class="prompt">${qt('none')}</p>${tries.length?`<p class="small" style="margin:10px 0 6px;font-weight:800">${qt('rvTry')}</p><div class="row" style="justify-content:center">${tries.map(id=>`<button class="btn" data-rvgo="${id}"${langAttr()}>${esc(aT(id))}</button>`).join('')}</div>`:''}</div>`;
  $$('[data-rvgo]',ctx.el).forEach(b=>b.onclick=()=>openAct(b.dataset.rvgo));return}
 ctx.el.innerHTML=`<p class="prompt">${qt('nrev',{n:due.length})}</p>${qSay(qt('nrev',{n:due.length}),curLang())}<div class="qsub"><button class="btn pri" id="rvs">${qt('start')}</button></div>`;
 $('#rvs',ctx.el).onclick=()=>{const items=shuffle(due).slice(0,8).map(x=>{const it=rvShuffle({...x.it,rk:x.k});it.subj=it.subj||(ACT[x.from]||{}).subj;if(it.pt&&!it.pre){const P=passageByTitle(it.pt);if(P)it.pre=passageCard(P)}if(it.o&&it.r==null)it.r=0;return it});
  quizRun(ctx,{items,mode:'review',skill:'review',onDone:()=>ACT.review.run(ctx)})}}};

// ================= STORY CHECK (needs STORYQ from content/storyq.js) =================
function storyCheckRun(ctx,sid,lv){const p=ctx.p;const set=STORYQ[sid]&&STORYQ[sid][lv];if(!set||!set.length)return false;p.storyChk=p.storyChk||{};const k=sid+':'+lv,first=!p.storyChk[k];
 const items=set.map((x,i)=>{const o=x.o?[...x.o]:[...x.a];const ri=x.o?(x.r||0):0;const sh=shuffle(o.map((t,j)=>[t,j]));return{q:x.q,o:sh.map(y=>y[0]),r:sh.findIndex(y=>y[1]===ri),ex:x.ex,skill:x.skill||'comprehension',id:'sc:'+k+':'+i}});
 quizRun(ctx,{items,stars:first,title:storyName(sid),skill:'comprehension',onDone:()=>{p.storyChk[k]=1;save();back()}});return true}
const storyName=sid=>{const s=[...(typeof STORIES!=='undefined'?STORIES:[]),...(typeof PROPHETS!=='undefined'?PROPHETS:[])].find(x=>x.id===sid);return s?s.name:sid};
if(typeof STORYQ!=='undefined')ACT.storycheck={kind:'quiz',title:'Story Check',subj:'Reading',noLevel:true,desc:'Read a story yourself, then answer questions about it.',run(ctx){
 const p=ctx.p,sc=SES.storyCheck;if(sc){SES.storyCheck=null}const prm={...(sc?{story:sc.id,lv:sc.lv}:{}),...((CUR&&CUR.params)||{})};const lv=prm.lv||(typeof childLevel==='function'?childLevel(p):['little','young','older','older'][ctx.L]);
 if(prm.story&&storyCheckRun(ctx,prm.story,lv))return;
 const ids=Object.keys(STORYQ).filter(id=>STORYQ[id]&&STORYQ[id][lv]&&STORYQ[id][lv].length);
 if(!ids.length){ctx.el.innerHTML=`<p class="prompt">${qt('noStory')}</p>`;return}
 const isPr=id=>typeof PROPHETS!=='undefined'&&PROPHETS.some(x=>x.id===id),btn=id=>`<button class="opt scopt" data-s="${id}">${esc(storyName(id))}${(p.storyChk||{})[id+':'+lv]?` <span class="tag">✓ ${qt('checked')}</span>`:''}</button>`;
 const grp=[[qt('scPeople'),ids.filter(id=>!isPr(id))],[qt('scProph'),ids.filter(isPr)]].filter(g=>g[1].length);
 css('sccss','.scg{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,160px),1fr));gap:8px;margin-bottom:14px}.scg .opt{min-height:52px;font-size:15px;padding:8px 12px}');
 ctx.el.innerHTML=`<p class="prompt">${qt('pickStory')}</p><p class="lsgd">${qt('scHow')}</p>${grp.map(([h,xs])=>`${grp.length>1?`<h3 style="margin:6px 0">${esc(h)}</h3>`:''}<div class="scg">${xs.map(btn).join('')}</div>`).join('')}`;
 $$('[data-s]',ctx.el).forEach(b=>b.onclick=()=>storyCheckRun(ctx,b.dataset.s,lv))}};
