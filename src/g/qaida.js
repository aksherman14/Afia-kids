// ================= NOORANI QAIDA (Arabic room, ages 5–18) — data and lesson text in src/content/qaida.js =================
// Owner's rules (Dec 22 2026): no microphone; the app is a source for the child and teacher, never a replacement for a teacher;
// audio ONLY from approved clips in QD_REC (made with Azure's voice, checked by the scholar), never the phone's own voice; letters must look exactly right
// (Madinah-script font, checked by qa/qaida_render_check.py); no quiz or game is built from Quran text (quizzes use our own
// letter drills); everything waits for scholar and reciter sign-off (QD_REVIEW) before children can see it.
// Progress: p.qd = {done:{lessonNo:true}, at:lessonNo}.
const QD_FONT="'AfiaQaida','Amiri',serif";
const QD_V={a:'\u064E',i:'\u0650',u:'\u064F',an:'\u064B',in:'\u064D',un:'\u064C',k:'\u0652',d:'\u0651',sa:'\u0670',T:'\u0640'};
const qdReady=()=>!!(QD_REVIEW.scholar&&QD_REVIEW.reciter);
const qdAdult=()=>{try{const p=P();return !!(SES.parent||(p&&p.role==='parent'))}catch(e){return false}};
// clip ids (stable, content-based): letter names, our drill syllables, Quran words, opening letters
const qdHex=s=>[...s].map(c=>c.codePointAt(0).toString(16)).join('-');
const qdId={n:l=>'qd-n-'+qdHex(l),s:x=>'qd-s-'+qdHex(x),w:w=>`qd-w-${w[1]}-${w[2]}-${w[3]}`,m:m=>`qd-m-${m[1]}-${m[2]}`};
// our own drill syllables (never Quran text). Letters that take a vowel: all but alif and hamzah.
const QD_DL=QD_LET.filter(x=>x[0]!=='ا'&&x[0]!=='ء');
const qdSyl={
 h:l=>[[l+QD_V.a,'a'],[l+QD_V.i,'i'],[l+QD_V.u,'u']],
 t:l=>[[l+QD_V.an+'ا','an'],[l+QD_V.in,'in'],[l+QD_V.un,'un']],
 s:l=>[[l+QD_V.a+QD_V.sa,'ā']],
 m:l=>[[l+QD_V.a+'ا','ā'],[l+QD_V.u+'و','ū'],[l+QD_V.i+'ي','ī'],[l+QD_V.a+'ي'+QD_V.k,'ay'],[l+QD_V.a+'و'+QD_V.k,'aw']],
 k:l=>'وي'.includes(l)?[]:[['أ'+QD_V.a+l+QD_V.k,'a·'],['إ'+QD_V.i+l+QD_V.k,'i·'],['أ'+QD_V.u+l+QD_V.k,'u·']],
 d:l=>'وي'.includes(l)?[]:[['أ'+QD_V.a+l+QD_V.d+QD_V.a,'a··a'],['إ'+QD_V.i+l+QD_V.d+QD_V.i,'i··i'],['أ'+QD_V.u+l+QD_V.d+QD_V.u,'u··u']]};
// how a drill syllable sounds, in Latin letters ("·" = the letter's own sound)
function qdSay(l,pat){const c=QD_SND[l]||'';if(pat.includes('·'))return pat.replace('··',c+c).replace('·',c);return c+pat}
G('qaida',{title:'Noorani Qaida',subj:'World languages',langs:'AR',ages:[5,18],noLevel:true,
 desc:'Learn to read the Quran step by step: letters, joined letters, vowels, tanween, madd, sukūn and shaddah, with practice words from Juz ʿAmma.',
 t4:{en:'Noorani Qaida',uz:'Nuroniy qoida',ru:'Нурания каида',ar:'القاعدة النورانية'},
 d4:{en:'Learn to read the Quran step by step: letters, joined letters, vowels, tanween, madd, sukūn and shaddah, with practice words from Juz ʿAmma.',uz:'Qurʼonni bosqichma-bosqich oʻqishni oʻrganing: harflar, qoʻshilgan harflar, harakatlar, tanvin, madd, sukun va shadda, Amma pora soʻzlari bilan mashq.',ru:'Учись читать Коран шаг за шагом: буквы, соединения, огласовки, танвин, мадд, сукун и шадда, со словами для практики из джуза ‘Амма.',ar:'تعلّم قراءة القرآن خطوة خطوة: الحروف والتركيب والحركات والتنوين والمد والسكون والشدة، مع كلمات للتدريب من جزء عمّ.'},
 // content standard: section, ages, sources and the scholar flag travel with the activity
 meta:{section:'Languages › Arabic room',islamic:true,scholar:'pending',audio:'Azure voice, pending scholar check',sources:'sources/qaida-sources.json',recordings:'reviews/qaida/recordings.md'},
 run(ctx){
  const T=o=>L4(o),p=ctx.p,el=ctx.el;
  p.qd=p.qd||{done:{}};const Q=p.qd;
  css('qdfont',`@font-face{font-family:'AfiaQaida';src:url(fonts/KFGQPC-Uthmanic-Script-HAFS.otf) format('opentype');font-display:block}`);
  css('qdcss',`.qd{max-width:820px;margin:0 auto}.qd .ar{font-family:${QD_FONT};direction:rtl;line-height:2.3;font-weight:400}
  .qd-note{background:#FFF6E0;border:1px solid #E7C873;border-radius:14px;padding:8px 12px;font-size:14px;margin:0 0 10px}
  .qd-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:8px}
  .qd-l{display:flex;gap:10px;align-items:center;text-align:start;min-height:64px;padding:8px 12px;border-radius:16px;border:2px solid #CFE0D8;background:#F4FAF7;color:#1E3B30;font-weight:800}
  .qd-l .no{flex:none;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:#fff;border:2px solid #9CC3B1;font-weight:900}
  .qd-l.done .no{background:#2F7D5B;color:#fff;border-color:#2F7D5B}.qd-l.next{border-color:#2F7D5B;box-shadow:0 0 0 3px #CFE9DD}
  .qd-l small{display:block;font-weight:600;opacity:.75}
  .qd-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(72px,1fr));gap:6px;direction:rtl}
  .qd-c{background:#fff;border:2px solid #DCE7E1;border-radius:14px;padding:2px 4px 4px;text-align:center;color:#13261F}
  .qd-c .ar{font-size:clamp(34px,9vw,46px);display:block;line-height:1.9}.qd-c small{display:block;direction:ltr;font-weight:700;opacity:.8;font-size:12px}
  .qd-c button.qd-snd{margin:2px auto 0}
  .qd-rows{display:grid;gap:6px}.qd-row{display:flex;flex-wrap:wrap;gap:6px;direction:rtl;align-items:stretch}.qd-row .qd-c{flex:1 1 70px}
  .qd-words{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
  .qd-w{background:#FBF8F1;border:2px solid #E6DCC3;border-radius:16px;padding:4px 8px 8px;text-align:center}
  .qd-w .ar{font-size:clamp(34px,9vw,44px);display:block}.qd-w small{display:block;opacity:.75;font-size:12px}
  .qd-muq .ar{font-size:clamp(36px,10vw,52px)}
  .qd-mk{border:2px solid #DCE7E1;border-radius:16px;padding:8px 12px;margin:6px 0;background:#fff}.qd-mk .ar{font-size:32px;display:block;letter-spacing:.08em}
  .qd-big{text-align:center;margin:6px 0 10px}.qd-big .ar{font-size:clamp(64px,18vw,96px);line-height:2}
  .qd-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(46%,140px),1fr));gap:8px}
  .qd-o{min-height:64px;border-radius:16px;border:2px solid var(--line);background:var(--card);font-weight:800;font-size:18px;padding:4px 8px}
  .qd-o .ar{font-size:38px;line-height:1.8}.qd-o.ok{border-color:var(--ok);background:#E7F6EE}.qd-o.bad{border-color:var(--bad);background:#FBECEC}
  .qd-bar{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:12px 0}.qd-bar .btn{min-height:52px;min-width:160px}
  .qd h3{margin:14px 0 6px}.qd .qd-ya{font-family:'Amiri','Noto Naskh Arabic',serif}`);
  const ar=(s,cls='')=>`<span class="ar ${cls}" lang="ar" dir="rtl">${esc(s)}</span>`;
  // owner's choice (Dec 22): a letter shown on its own uses Yā WITH dots (ي). The Madinah font always prints a lone or final
  // Yā without dots, so that one letter is drawn in Amiri. Quran words keep the Mushaf's own spelling.
  const arL=l=>l==='ي'?`<span class="ar qd-ya" lang="ar" dir="rtl">${esc(l)}</span>`:ar(l);
  const arLs=s=>`<span class="ar" lang="ar" dir="rtl">${s.split(' ').map(l=>l==='ي'?`<span class="qd-ya">ي</span>`:esc(l)).join(' ')}</span>`;
  const yaNote=()=>`<p class="small muted"${langAttr()}>${esc(T({en:'In the Quran (the Madinah Mushaf), Yā at the end of a word is often written without its dots:',uz:'Qurʼonda (Madina mushafida) soʻz oxiridagi yo koʻpincha nuqtasiz yoziladi:',ru:'В Коране (Мединском мусхафе) йа в конце слова часто пишется без точек:',ar:'في المصحف (مصحف المدينة) تُكتب الياء في آخر الكلمة غالبًا بلا نقط:'}))} ${ar('ى')}</p>`;
  // a speaker button only where an approved clip exists; otherwise nothing (never the phone's own voice)
  const snd=id=>QD_REC.has(id)&&!p.muted?`<button class="say qd-snd" data-qd="${id}" aria-label="${esc(T({en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'}))}">${SPK}</button>`:'';
  let AUDIO=null;
  function bindSnd(){$$('[data-qd]',el).forEach(b=>b.onclick=e=>{e.stopPropagation();const id=b.dataset.qd;if(!QD_REC.has(id)||p.muted)return;
   try{if(AUDIO){AUDIO.pause();AUDIO=null}const a=new Audio('audio/'+id+'.mp3');AUDIO=a;a.play().catch(()=>{})}catch(err){}})}
  const anyRec=ids=>ids.some(id=>QD_REC.has(id));
  const recNote=ids=>anyRec(ids)?'':`<p class="small muted"${langAttr()}>${esc(T({en:'Audio is on the way. Until then, read these with your teacher.',uz:'Ovozli yozuvlar tayyorlanmoqda. Ungacha bularni ustozingiz bilan oʻqing.',ru:'Аудио готовится. Пока читай это с учителем.',ar:'التسجيلات الصوتية قادمة قريبًا، وإلى ذلك الحين اقرأها مع معلّمك.'}))}</p>`;
  const preview=()=>qdReady()?'':`<div class="qd-note"${langAttr()}>${esc(T({en:'Preview for parents and teachers. This path is waiting for a scholar to check its lessons and audio. Children will see it after that.',uz:'Ota-onalar va ustozlar uchun koʻrinish. Bu yoʻl darslari va ovozini olim tekshirishini kutmoqda. Bolalar uni shundan keyin koʻradi.',ru:'Просмотр для родителей и учителей. Этот курс ждёт, пока учёный проверит уроки и аудио. Дети увидят его после этого.',ar:'معاينة للوالدين والمعلّمين. هذا المسار ينتظر مراجعة عالم لدروسه وتسجيلاته، وسيراه الأطفال بعد ذلك.'}))}</div>`;
  const nextNo=()=>{for(const L of QD_L)if(!Q.done[L.n])return L.n;return 18};
  const loc=(s,a)=>`${QD_SURAH[s]||''} ${s}:${a}`;
  // ---------- lesson list ----------
  function home(){const nx=nextNo();
   el.innerHTML=`<div class="qd">${preview()}<p class="small"${langAttr()}>${esc(T({en:'Eighteen steps, from the letters to reading Quran words. Go at your own pace, with your teacher.',uz:'Harflardan Qurʼon soʻzlarini oʻqishgacha oʻn sakkiz qadam. Ustozingiz bilan oʻz surʼatingizda boring.',ru:'Восемнадцать шагов — от букв до чтения слов Корана. Иди в своём темпе, вместе с учителем.',ar:'ثمانية عشر درسًا من الحروف إلى قراءة كلمات القرآن، بالسرعة التي تناسبك ومع معلّمك.'}))}</p>
   <div class="qd-list">${QD_L.map(L=>`<button class="qd-l ${Q.done[L.n]?'done':''} ${L.n===nx?'next':''}" data-l="${L.n}"><span class="no">${L.n}</span><span${langAttr()}>${esc(T(L.t))}<small>${Q.done[L.n]?esc(T({en:'Done',uz:'Bajarildi',ru:'Пройдено',ar:'تمّ'})):L.n===nx?esc(T({en:'Next',uz:'Keyingisi',ru:'Следующий',ar:'التالي'})):''}</small></span></button>`).join('')}</div></div>`;
   $$('[data-l]',el).forEach(b=>b.onclick=()=>{sfx('tap');lesson(+b.dataset.l)})}
  // ---------- one lesson ----------
  function lesson(n){const L=QD_L[n-1];Q.at=n;save();let h=`<div class="qd">${preview()}<div class="row" style="justify-content:space-between;align-items:center"><button class="btn sm" id="qdh">‹ ${esc(T({en:'All lessons',uz:'Barcha darslar',ru:'Все уроки',ar:'كل الدروس'}))}</button><span class="pill">${n} / 18</span></div>
   <h2${langAttr()}>${esc(T(L.t))}</h2><p${langAttr()}>${esc(T(L.d))}</p>`;
   if(L.k.includes('letters')){const ids=QD_LET.map(x=>qdId.n(x[0]));h+=recNote(ids)+`<div class="qd-grid">${QD_LET.map(x=>`<div class="qd-c">${arL(x[0])}<small>${esc(x[1])}</small>${snd(qdId.n(x[0]))}</div>`).join('')}</div>`+yaNote()}
   if(L.k.includes('forms')){h+=`<div class="qd-rows">${QD_LET.map(x=>{const l=x[0],f=l==='ء'?[[l,'']]:x[2]?[[l,'·'],[l+QD_V.T,'1'],[QD_V.T+l+QD_V.T,'2'],[QD_V.T+l,'3']]:[[l,'·'],[QD_V.T+l,'3']];
     return `<div class="qd-row">${f.map(([s,k])=>`<div class="qd-c">${k==='·'?arL(s):ar(s)}<small>${esc(k==='·'?x[1]:k==='1'?T({en:'start',uz:'boshi',ru:'начало',ar:'أول'}):k==='2'?T({en:'middle',uz:'oʻrtasi',ru:'середина',ar:'وسط'}):k==='3'?T({en:'end',uz:'oxiri',ru:'конец',ar:'آخر'}):x[1])}</small></div>`).join('')}</div>`}).join('')}</div>`+yaNote()}
   if(L.k.includes('muq')){const ids=QD_MUQ.map(qdId.m);h+=recNote(ids)+`<div class="qd-words qd-muq">${QD_MUQ.map(m=>`<div class="qd-w">${ar(m[0])}<small>${esc(loc(m[1],m[2]))}</small>${snd(qdId.m(m))}</div>`).join('')}</div>
    <h3${langAttr()}>${esc(T({en:'The 14 letters',uz:'14 ta harf',ru:'14 букв',ar:'الحروف الأربعة عشر'}))}</h3><div class="qd-grid">${QD_MUQL.map(l=>`<div class="qd-c">${arL(l)}<small>${esc(QD_LET.find(x=>x[0]===l)[1])}</small></div>`).join('')}</div>`}
   if(L.k.includes('drill')&&L.dr){const rows=QD_DL.map(x=>[x[0],[...L.dr].flatMap(k=>qdSyl[k](x[0]))]).filter(r=>r[1].length);const ids=rows.flatMap(r=>r[1].map(s=>qdId.s(s[0])));
    h+=`<h3${langAttr()}>${esc(T({en:'Drill',uz:'Mashq',ru:'Тренировка',ar:'تمرين'}))}</h3>`+recNote(ids)+(L.dr.includes('s')?`<p class="small"${langAttr()}>${esc(T({en:'Small yā and small wāw come after the letter hā, as in',uz:'Kichik yo va kichik vov ha harfidan keyin keladi, masalan',ru:'Маленькие йа и вав стоят после буквы ха, например',ar:'الياء الصغيرة والواو الصغيرة تأتيان بعد الهاء، مثل'}))} ${ar('هِۦ')} ${ar('هُۥ')}</p>`:'')
     +`<div class="qd-rows">${rows.map(([l,ss])=>`<div class="qd-row">${ss.map(([s,pat])=>`<div class="qd-c">${ar(s)}<small>${esc(qdSay(l,pat))}</small>${snd(qdId.s(s))}</div>`).join('')}</div>`).join('')}</div>`}
   if(L.k.includes('words')){const ws=QD_WORDS[n]||[];h+=`<h3${langAttr()}>${esc(T({en:'Words from the Quran',uz:'Qurʼondan soʻzlar',ru:'Слова из Корана',ar:'كلمات من القرآن'}))}</h3>`;
    if(p.role==='child'&&!p.quranOK)h+=`<p class="small muted"${langAttr()}>${esc(T({en:'These appear when a parent turns on Quran activities.',uz:'Bular ota-ona Qurʼon mashgʻulotlarini yoqqanda koʻrinadi.',ru:'Они появятся, когда родитель включит занятия по Корану.',ar:'تظهر عندما يفعّل أحد الوالدين أنشطة القرآن.'}))}</p>`;
    else h+=`<p class="small"${langAttr()}>${esc(T({en:'Single words from Juz ʿAmma, for reading practice only. Read each one to your teacher.',uz:'Amma poradan alohida soʻzlar, faqat oʻqish mashqi uchun. Har birini ustozingizga oʻqib bering.',ru:'Отдельные слова из джуза ‘Амма, только для практики чтения. Прочитай каждое учителю.',ar:'كلمات مفردة من جزء عمّ للتدرّب على القراءة فقط، فاقرأ كل كلمة على معلّمك.'}))}</p>`+recNote(ws.map(qdId.w))
     +`<div class="qd-words">${ws.map(w=>`<div class="qd-w">${ar(w[0])}<small>${esc(loc(w[1],w[2]))}</small>${snd(qdId.w(w))}</div>`).join('')}</div>`}
   if(L.k.includes('makh'))h+=QD_MAKH.map(([id,ls])=>`<div class="qd-mk"><b${langAttr()}>${esc(T(QD_MAKH_N[id]))}</b>${arLs(ls)}<p class="small" style="margin:2px 0"${langAttr()}>${esc(T(QD_MAKH_D[id]))}</p></div>`).join('');
   h+=`<p class="small muted"${langAttr()}>${esc(T({en:'Waiting for scholar review.',uz:'Olim tekshiruvi kutilmoqda.',ru:'Ожидает проверки учёного.',ar:'بانتظار مراجعة عالم.'}))}</p>
   <div class="qd-bar">${n>1?`<button class="btn" id="qdp">‹ ${esc(T({en:'Lesson',uz:'Dars',ru:'Урок',ar:'الدرس'}))} ${n-1}</button>`:''}<button class="btn pri" id="qdq"${langAttr()}>${esc(T({en:'Check yourself: 6 questions',uz:'Oʻzingizni tekshiring: 6 savol',ru:'Проверь себя: 6 вопросов',ar:'اختبر نفسك: 6 أسئلة'}))}</button>${n<18?`<button class="btn" id="qdn">${esc(T({en:'Lesson',uz:'Dars',ru:'Урок',ar:'الدرس'}))} ${n+1} ›</button>`:''}</div></div>`;
   el.innerHTML=h;bindSnd();$('#qdh',el).onclick=home;if($('#qdp',el))$('#qdp',el).onclick=()=>lesson(n-1);if($('#qdn',el))$('#qdn',el).onclick=()=>lesson(n+1);
   $('#qdq',el).onclick=()=>{sfx('whoosh');quiz(n)};try{el.scrollIntoView({block:'start'})}catch(e){}}
  // ---------- quiz: our own drills only, never Quran text ----------
  const nameOf=l=>QD_LET.find(x=>x[0]===l)[1];
  function looks(l,pool){const g=QD_LOOK.find(s=>s.includes(l))||'';const a=shuffle([...g].filter(c=>c!==l&&pool.includes(c)));return [...a,...shuffle(pool.filter(c=>c!==l&&!a.includes(c)))]}
  function itName(pool){const l=pick(pool),o=shuffle([l,...looks(l,pool).slice(0,3)]);return{q:T({en:'What is this letter’s name?',uz:'Bu harfning nomi nima?',ru:'Как называется эта буква?',ar:'ما اسم هذا الحرف؟'}),big:l,o:o.map(nameOf),r:o.indexOf(l),ex:`${l} = ${nameOf(l)}`}}
  function itForm(){const x=pick(QD_LET.filter(y=>y[2])),k=pick([1,2,3]),l=x[0],f=k===1?l+QD_V.T:k===2?QD_V.T+l+QD_V.T:QD_V.T+l;const pool=QD_LET.filter(y=>y[2]).map(y=>y[0]);const o=shuffle([l,...looks(l,pool).slice(0,3)]);
   return{q:T({en:'Which letter is this?',uz:'Bu qaysi harf?',ru:'Какая это буква?',ar:'ما هذا الحرف؟'}),big:f,o:o.map(c=>c),oar:true,r:o.indexOf(l),ex:`${f} → ${l} (${nameOf(l)})`}}
  function itSyl(kinds){const k=pick([...kinds]),x=pick(QD_DL.filter(y=>qdSyl[k](y[0]).length)),l=x[0],set=qdSyl[k](l);const [s,pat]=pick(set);const say=qdSay(l,pat);
   // wrong options: the same letter with other marks we have taught so far
   const others=[...new Set([...kinds,'h'])].flatMap(kk=>qdSyl[kk](l)).filter(z=>z[0]!==s&&qdSay(l,z[1])!==say);const o=shuffle([[s,pat],...shuffle(others).slice(0,3)]);
   return{q:T({en:`Which one says “${say}”?`,uz:`Qaysi biri «${say}» deb oʻqiladi?`,ru:`Где написано «${say}»?`,ar:`أيّها تُقرأ «${say}»؟`}),o:o.map(z=>z[0]),oar:true,r:o.findIndex(z=>z[0]===s),ex:o.map(z=>`${z[0]} = ${qdSay(l,z[1])}`).join(' · ')}}
  const CONCEPT={
   s:()=>({q:T({en:'What does a small standing alif above a letter do?',uz:'Harf ustidagi kichik tik alif nima qiladi?',ru:'Что делает маленький стоящий алиф над буквой?',ar:'ماذا تفعل الألف الصغيرة فوق الحرف؟'}),o:[T({en:'Makes the fatha long',uz:'Fathani choʻziq qiladi',ru:'Делает фатху долгой',ar:'تمدّ الفتحة'}),T({en:'Makes the letter silent',uz:'Harfni oʻqilmaydigan qiladi',ru:'Делает букву немой',ar:'تجعل الحرف لا يُقرأ'}),T({en:'Adds an “n” sound',uz:'«n» tovushini qoʻshadi',ru:'Добавляет звук «н»',ar:'تضيف صوت نون'})],r:0}),
   d:()=>({q:T({en:'A letter with a shaddah is said how many times?',uz:'Shaddali harf necha marta aytiladi?',ru:'Сколько раз произносится буква с шаддой?',ar:'كم مرة يُنطق الحرف المشدّد؟'}),o:['1','2','3'],r:1}),
   k:()=>({q:T({en:'A letter with a sukūn has…',uz:'Sukunli harfda…',ru:'У буквы с сукуном…',ar:'الحرف الساكن…'}),o:[T({en:'no vowel',uz:'harakat yoʻq',ru:'нет гласной',ar:'ليس عليه حركة'}),T({en:'a long vowel',uz:'choʻziq harakat bor',ru:'долгая гласная',ar:'عليه مد'}),T({en:'two vowels',uz:'ikki harakat bor',ru:'две гласные',ar:'عليه حركتان'})],r:0}),
   m:()=>({q:T({en:'How long is a madd letter read?',uz:'Madd harfi qancha choʻziladi?',ru:'Насколько тянется буква мадда?',ar:'كم يُمدّ حرف المد؟'}),o:[T({en:'Two counts',uz:'Ikki harakat',ru:'Два счёта',ar:'حركتين'}),T({en:'Not at all',uz:'Umuman choʻzilmaydi',ru:'Совсем не тянется',ar:'لا يُمدّ'}),T({en:'Ten counts',uz:'Oʻn harakat',ru:'Десять счётов',ar:'عشر حركات'})],r:0})};
  function itConcept(k){const c=CONCEPT[k]();const o=shuffle(c.o.map((t,i)=>[t,i]));return{q:c.q,o:o.map(z=>z[0]),r:o.findIndex(z=>z[1]===c.r)}}
  function itMakh(){const opts=['jawf','halq','lisan','shafa','khay'];let l,ans;const r=Math.random();
   if(r<.15){l=null;ans='jawf'}else if(r<.25){l=null;ans='khay'}else{ans=pick(['halq','halq','lisan','shafa']);l=pick({halq:'ءهعحغخ',lisan:'قكجشضلرطدتصزسظذث',shafa:'فبم'}[ans].split(''))}
   const q=l?T({en:'Where does this letter come from?',uz:'Bu harf qayerdan chiqadi?',ru:'Откуда выходит эта буква?',ar:'من أين يخرج هذا الحرف؟'}):ans==='jawf'?T({en:'Where do the three madd letters come from?',uz:'Uchta madd harfi qayerdan chiqadi?',ru:'Откуда выходят три буквы мадда?',ar:'من أين تخرج حروف المد الثلاثة؟'}):T({en:'Where does the ghunnah (humming sound) come from?',uz:'Gʻunna (dimogʻ ovozi) qayerdan chiqadi?',ru:'Откуда выходит гунна (носовой звук)?',ar:'من أين تخرج الغنّة؟'});
   const o=shuffle([ans,...shuffle(opts.filter(x=>x!==ans)).slice(0,3)]);return{q,big:l||'',o:o.map(x=>T(QD_MAKH_N[x])),r:o.indexOf(ans),ex:l?`${l}: ${T(QD_MAKH_N[ans])}`:T(QD_MAKH_N[ans])}}
  function build(n){const out=[];const add=f=>{for(let t=0;t<30&&out.length<6;t++){const it=f();if(!out.some(x=>x.q===it.q&&x.big===it.big&&x.o.join()===it.o.join())){out.push(it);return}}};
   const KIND={4:'h',5:'t',6:'ht',7:'s',8:'m',9:'sm',10:'k',11:'k',12:'d',13:'d',14:'kd',15:'d',16:'kdm',17:'htsmkd'};
   for(let i=0;i<6;i++){
    if(n===1)add(()=>itName(QD_LET.map(x=>x[0])));
    else if(n===2)add(i<3?itForm:()=>itName(QD_LET.map(x=>x[0])));
    else if(n===3)add(()=>itName(QD_MUQL));
    else if(n===18)add(itMakh);
    else{const k=KIND[n];const cz=[...k].filter(c=>CONCEPT[c]);if(i===5&&cz.length)add(()=>itConcept(pick(cz)));else add(()=>itSyl(k))}}
   return out}
  function quiz(n){const items=build(n);let i=0,right=0,first=true;
   function draw(){const it=items[i];
    el.innerHTML=`<div class="qd"><div class="row" style="justify-content:space-between;align-items:center"><b${langAttr()}>${esc(T(QD_L[n-1].t))}</b><span class="pill">${i+1} / ${items.length}</span></div>
     <p class="qd-q" style="font-weight:800;font-size:20px;text-align:center"${langAttr()}>${esc(it.q)}</p>${it.big?`<div class="qd-big">${it.big.length===1?arL(it.big):ar(it.big)}</div>`:''}
     <div class="qd-opts">${it.o.map((t,k)=>`<button class="qd-o" data-k="${k}">${it.oar?(t.length===1?arL(t):ar(t)):`<span${langAttr()}>${esc(t)}</span>`}</button>`).join('')}</div><div id="qdfb"></div></div>`;
    $$('.qd-o',el).forEach(b=>b.onclick=()=>{const k=+b.dataset.k,ok=k===it.r;if($('.qd-o.ok',el))return;
     if(ok){b.classList.add('ok');sfx('good');if(first)right++;
      $('#qdfb',el).innerHTML=`${it.ex?`<p class="small" style="text-align:center"><span lang="ar" dir="rtl" style="font-family:${QD_FONT}">${esc(it.ex).replace(/(^|\s)ي(?=\s|$)/g,'$1<span class="qd-ya">ي</span>')}</span></p>`:''}<div class="qd-bar"><button class="btn pri" id="qdnx"${langAttr()}>${esc(T({en:'Next',uz:'Keyingisi',ru:'Дальше',ar:'التالي'}))}</button></div>`;
      $('#qdnx',el).onclick=()=>{i++;first=true;if(i<items.length)draw();else done()}}
     else{b.classList.add('bad');b.disabled=true;sfx('bad');first=false}})}
   function done(){const n6=items.length,pass=right>=n6-1;if(pass){Q.done[n]=true;Q.at=Math.min(18,n+1)}save();
    const msg=T(pass?{en:`${right} of ${n6} right on the first try. Lesson ${n} is done.`,uz:`${n6} tadan ${right} tasi birinchi urinishda toʻgʻri. ${n}-dars bajarildi.`,ru:`С первой попытки верно ${right} из ${n6}. Урок ${n} пройден.`,ar:`${right} من ${n6} صحيحة من أول محاولة. تمّ الدرس ${n}.`}
     :{en:`${right} of ${n6} right on the first try. Look at the lesson again with your teacher, then try once more.`,uz:`${n6} tadan ${right} tasi birinchi urinishda toʻgʻri. Darsni ustozingiz bilan yana koʻring va yana urinib koʻring.`,ru:`С первой попытки верно ${right} из ${n6}. Посмотри урок ещё раз с учителем и попробуй снова.`,ar:`${right} من ${n6} صحيحة من أول محاولة. راجع الدرس مع معلّمك ثم حاول مرة أخرى.`});
    if(pass)ctx.win(msg,right===n6,()=>lesson(Math.min(18,n+1)),'Noorani Qaida',{stars:right===n6?3:2});else ctx.lose(msg,()=>lesson(n))}
   draw()}
  if(window.__llcTest)window.__llcTest.qaida={build,home,lesson};
  if(Q.at&&Q.at>1)lesson(Q.at);else home()}});
// Children see the path only after both sign-offs (QD_REVIEW); parents and teachers can preview it in the Arabic room.
Object.defineProperty(ACT.qaida,'hidden',{get(){return !qdReady()&&!qdAdult()},enumerable:true,configurable:true});
