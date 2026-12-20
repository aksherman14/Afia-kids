// ================= "WHO DO I WANT TO BE?" careers explorer (careers.js) =================
// Ages 6+. Opens like any activity, so parent approval, age limits and screen time all apply.
// Reading level follows age: 6–8 short line · 9–12 a paragraph · 13+ the full picture with path and school subjects.
// Titles, the short line and tool names are in the app language; the longer texts are English and only show when the app is in English.
// Hearts are saved on the profile (p.dreams) and listed as "Dream jobs" on the parent's Reports card.
const JOB_T={
 title:{en:'Who do I want to be?',uz:'Kim boʻlishni xohlayman?',ru:'Кем я хочу стать?',ar:'ماذا أريد أن أكون؟'},
 desc:{en:'Explore 100+ jobs, the tools they use, and heart the ones you love.',uz:'100 dan ortiq kasb va ularning asboblarini oʻrganing.',ru:'Узнай о 100+ профессиях и их инструментах.',ar:'اكتشف أكثر من 100 مهنة وأدواتها.'},
 all:{en:'All',uz:'Hammasi',ru:'Все',ar:'الكل'},
 search:{en:'Search jobs…',uz:'Kasb qidirish…',ru:'Поиск профессий…',ar:'ابحث عن مهنة…'},
 tools:{en:'Tools they use',uz:'Ishlatadigan asboblari',ru:'Инструменты',ar:'الأدوات التي يستخدمها'},
 try:{en:'Try it in Afia Kids',uz:'Afia Kidsda sinab koʻring',ru:'Попробуй в Afia Kids',ar:'جرّبها في Afia Kids'},
 want:{en:'I want to be this!',uz:'Men shu boʻlmoqchiman!',ru:'Хочу стать таким!',ar:'أريد أن أكون هذا!'},
 wanted:{en:'In my dreams ♥',uz:'Orzularimda ♥',ru:'В моих мечтах ♥',ar:'في أحلامي ♥'},
 dreams:{en:'My dreams',uz:'Orzularim',ru:'Мои мечты',ar:'أحلامي'},
 nodreams:{en:'Tap ♡ on a job you love and it will wait for you here.',uz:'Yoqqan kasbingizga ♡ bosing — u shu yerda saqlanadi.',ru:'Нажми ♡ у любимой профессии — она появится здесь.',ar:'اضغط ♡ على مهنة تحبها لتظهر هنا.'},
 quiz:{en:'Help me choose',uz:'Tanlashga yordam ber',ru:'Помоги выбрать',ar:'ساعدني في الاختيار'},
 quizT:{en:'Pick what sounds fun. There are no wrong answers!',uz:'Qiziq tuyulganini tanlang. Notoʻgʻri javob yoʻq!',ru:'Выбери, что звучит интересно. Неправильных ответов нет!',ar:'اختر ما يبدو ممتعًا. لا توجد إجابات خاطئة!'},
 result:{en:'You might love these:',uz:'Sizga bular yoqishi mumkin:',ru:'Тебе могут понравиться:',ar:'قد تحب هذه المهن:'},
 again:{en:'Start again',uz:'Qaytadan',ru:'Заново',ar:'ابدأ من جديد'},
 back:{en:'All jobs',uz:'Barcha kasblar',ru:'Все профессии',ar:'كل المهن'},
 path:{en:'How to get there',uz:'Qanday erishiladi',ru:'Как к этому прийти',ar:'كيف تصل إلى هناك'},
 subj:{en:'School subjects that help',uz:'Yordam beradigan fanlar',ru:'Полезные предметы',ar:'مواد دراسية مفيدة'},
 newj:{en:'New job',uz:'Yangi kasb',ru:'Новая профессия',ar:'مهنة جديدة'},
 grown:{en:'Online jobs have age rules (usually 13+). Always ask a parent before posting or going live.',uz:'Onlayn ishlarda yosh chegarasi bor (odatda 13+). Joylashdan oldin ota-onangizdan soʻrang.',ru:'В онлайн-профессиях есть возрастные правила (обычно 13+). Всегда спрашивай родителей.',ar:'للأعمال على الإنترنت قيود عمرية (عادة 13+). اسأل والديك دائمًا قبل النشر.'},
 none:{en:'No jobs match. Try another word.',uz:'Mos kasb topilmadi.',ru:'Ничего не найдено.',ar:'لا توجد نتائج.'},
 count:{en:'jobs',uz:'kasb',ru:'профессий',ar:'مهنة'},
 listen:{en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'},
 next:{en:'Next',uz:'Keyingi',ru:'Далее',ar:'التالي'},
 intro:{en:'Tap a job to read about it. Tap ♡ to keep the ones you love. Not sure? Tap “Help me choose”.',uz:'Kasb haqida oʻqish uchun uni bosing. Yoqqanini ♡ bilan saqlang. Bilmasangiz — “Tanlashga yordam ber”ni bosing.',ru:'Нажми на профессию, чтобы прочитать о ней. ♡ — сохранить любимые. Не знаешь? Нажми «Помоги выбрать».',ar:'اضغط على مهنة لتقرأ عنها، واضغط ♡ لتحفظ ما تحب. لست متأكدًا؟ اضغط «ساعدني في الاختيار».'},
 more:{en:'Show all {n} jobs',uz:'Barcha {n} kasbni koʻrsatish',ru:'Показать все {n} профессий',ar:'اعرض كل المهن ({n})'}
};
const JOB_LI={en:1,uz:2,ru:3,ar:4};
const jobTier=p=>{const a=+(p&&p.age)||8;return a<=8?0:a<=12?1:2};
const jobTitle=(j,l)=>j.t[(JOB_LI[l]||1)-1]||j.t[0];
const jobLine=(j,l)=>j.y[(JOB_LI[l]||1)-1]||j.y[0];
const jobCat=(c,l)=>{const x=JOB_CATS.find(k=>k[0]===c);return x?x[1+(JOB_LI[l]||1)]:c};
// job pictures: art/job-<id>.webp (faceless object/workplace scenes); the emoji shows if a picture is missing
const jobPic=(j,big)=>`<span class="jpic${big?' big':''}" aria-hidden="true"><img src="art/job-${j.id}.webp" alt="" loading="lazy" decoding="async" onerror="this.parentNode.textContent='${j.e}';this.remove()"></span>`;
const jobTool=(k,l)=>{const t=JOB_TOOLS[k];return t?[t[0],t[JOB_LI[l]||1]]:['🧰',k]};
// interest quiz: each answer adds weight to categories
const JOB_Q=[
 {q:{en:'On a free day I would rather…',uz:'Boʻsh kunimda men…',ru:'В свободный день я лучше…',ar:'في يوم فراغي أفضّل أن…'},o:[
  ['🧩',{en:'build or fix something',uz:'biror narsa yasayman',ru:'что-то построю или починю',ar:'أبني أو أصلح شيئًا'},['build','tech']],
  ['🌳',{en:'be outside with animals',uz:'hayvonlar bilan tashqarida boʻlaman',ru:'буду на природе с животными',ar:'أكون في الخارج مع الحيوانات'},['nature','science']],
  ['✏️',{en:'draw or make a video',uz:'rasm chizaman yoki video qilaman',ru:'рисую или снимаю видео',ar:'أرسم أو أصنع فيديو'},['art','media']],
  ['⚽',{en:'play a sport',uz:'sport bilan shugʻullanaman',ru:'играю в спорт',ar:'ألعب رياضة'},['sport','safety']]]},
 {q:{en:'Which question do you like most?',uz:'Qaysi savol sizga yoqadi?',ru:'Какой вопрос тебе нравится?',ar:'أي سؤال تحبه أكثر؟'},o:[
  ['🔭',{en:'How does it work?',uz:'Bu qanday ishlaydi?',ru:'Как это работает?',ar:'كيف يعمل هذا؟'},['science','tech']],
  ['🤲',{en:'How can I help?',uz:'Qanday yordam bera olaman?',ru:'Как я могу помочь?',ar:'كيف أستطيع المساعدة؟'},['health','faith']],
  ['💰',{en:'How can I sell it?',uz:'Buni qanday sotaman?',ru:'Как это продать?',ar:'كيف أبيعه؟'},['biz','food']],
  ['🗺️',{en:'Where can I go next?',uz:'Keyin qayerga boraman?',ru:'Куда отправиться дальше?',ar:'إلى أين أذهب بعد ذلك؟'},['travel','nature']]]},
 {q:{en:'Pick a tool to hold:',uz:'Bir asbobni tanlang:',ru:'Выбери инструмент:',ar:'اختر أداة تحملها:'},o:[
  ['🩺',{en:'Stethoscope',uz:'Stetoskop',ru:'Стетоскоп',ar:'سماعة الطبيب'},['health']],
  ['💻',{en:'Laptop',uz:'Noutbuk',ru:'Ноутбук',ar:'حاسوب'},['tech','biz']],
  ['🔨',{en:'Hammer',uz:'Bolgʻa',ru:'Молоток',ar:'مطرقة'},['build']],
  ['📖',{en:'Book',uz:'Kitob',ru:'Книга',ar:'كتاب'},['faith','media']]]},
 {q:{en:'In a team I like to…',uz:'Jamoada men…',ru:'В команде я люблю…',ar:'في الفريق أحب أن…'},o:[
  ['📣',{en:'lead the plan',uz:'rejaga boshchilik qilaman',ru:'вести план',ar:'أقود الخطة'},['biz','safety']],
  ['🎨',{en:'make it look great',uz:'chiroyli qilaman',ru:'делать красиво',ar:'أجعله جميلًا'},['art']],
  ['🧪',{en:'test the ideas',uz:'gʻoyalarni sinayman',ru:'проверять идеи',ar:'أختبر الأفكار'},['science','food']],
  ['🤝',{en:'look after everyone',uz:'hammaga gʻamxoʻrlik qilaman',ru:'заботиться обо всех',ar:'أعتني بالجميع'},['health','faith']]]},
 {q:{en:'Which place sounds best?',uz:'Qaysi joy yaxshiroq?',ru:'Какое место лучше?',ar:'أي مكان يبدو أفضل؟'},o:[
  ['🏥',{en:'Hospital',uz:'Shifoxona',ru:'Больница',ar:'مستشفى'},['health']],
  ['🚀',{en:'Space or the sky',uz:'Koinot yoki osmon',ru:'Космос или небо',ar:'الفضاء أو السماء'},['science','travel']],
  ['🍳',{en:'Kitchen or shop',uz:'Oshxona yoki doʻkon',ru:'Кухня или магазин',ar:'مطبخ أو متجر'},['food','biz']],
  ['🏟️',{en:'Stadium',uz:'Stadion',ru:'Стадион',ar:'ملعب'},['sport']]]}
];
G('careers',{title:JOB_T.title.en,t4:{uz:JOB_T.title.uz,ru:JOB_T.title.ru,ar:JOB_T.title.ar},desc:JOB_T.desc.en,d4:{uz:JOB_T.desc.uz,ru:JOB_T.desc.ru,ar:JOB_T.desc.ar},
 subj:'Reading',kind:'game',ages:[6,99],noLevel:true,noGrade:true,noHow:true,
 run(ctx){
  const p=ctx.p,el=ctx.el,l=['en','uz','ru','ar'].includes(ctx.lang)?ctx.lang:'en',T=k=>JOB_T[k][l]||JOB_T[k].en,la=l!=='en'?` lang="${l}"${l==='ar'?' dir="rtl"':''}`:'';
  const rtl=l==='ar';el.setAttribute('dir',rtl?'rtl':'ltr');const AL=rtl?'→':'←',AR=rtl?'←':'→';
  const tier=jobTier(p);p.dreams=Array.isArray(p.dreams)?p.dreams:[];
  const st=RUNS['jobs:'+p.id]=RUNS['jobs:'+p.id]||{c:'',q:'',v:'list'};
  css('careers',`.jb-top{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 10px}.jb-top input{flex:1;min-width:160px;padding:10px 12px;border-radius:12px;border:1px solid var(--line,#ddd);font:inherit}
.jb-chips{display:flex;gap:6px;overflow-x:auto;padding:2px 0 10px;scrollbar-width:none}.jb-chips button{flex:0 0 auto;border:1px solid var(--line,#ddd);background:var(--card,#fff);border-radius:999px;padding:7px 12px;font:inherit;font-size:14px;cursor:pointer}.jb-chips button.on{background:var(--ink,#2b2b2b);color:#fff;border-color:transparent}
.jb-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.jb-card{position:relative;text-align:start;border:1px solid var(--line,#e3e0d8);background:var(--card,#fff);border-radius:16px;padding:12px;cursor:pointer;font:inherit;min-height:120px;display:flex;flex-direction:column;gap:4px}
.jb-card .e{font-size:34px;line-height:1}.jpic{display:block;font-size:40px;line-height:1}.jpic img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;background:#FBF6EC}.jpic.big{width:180px;max-width:46vw;font-size:64px}.jpic.big img{border-radius:20px}.jb-card b{font-size:15px}.jb-card small{color:var(--muted,#6b6b6b);font-size:12.5px;line-height:1.3}.jb-card .h{position:absolute;top:8px;inset-inline-end:10px;font-size:18px;color:#c0392b}.jb-new{display:inline-block;font-size:11px;font-weight:700;background:#FDEBC8;color:#7a4b00;border-radius:6px;padding:1px 6px;width:max-content}
.jb-hero{display:flex;gap:14px;align-items:center;margin:4px 0 10px}.jb-hero .e{font-size:64px;line-height:1}.jb-hero h2{margin:0;font-size:24px}.jb-p{font-size:${tier===0?20:17}px;line-height:1.55;margin:8px 0}
.jb-tools{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 12px}.jb-tools span{display:flex;align-items:center;gap:6px;background:var(--soft,#f4f1ea);border-radius:12px;padding:8px 12px;font-size:15px}.jb-tools span i{font-style:normal;font-size:22px}
.jb-box{background:var(--soft,#f4f1ea);border-radius:14px;padding:10px 14px;margin:8px 0}.jb-box h3{margin:0 0 4px;font-size:15px}.jb-warn{border-inline-start:4px solid #e0a400}
.jb-acts{display:flex;flex-wrap:wrap;gap:8px}.jb-row{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.jb-q{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;margin-top:10px}.jb-q button{font:inherit;font-size:16px;padding:16px 12px;border-radius:16px;border:1px solid var(--line,#ddd);background:var(--card,#fff);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px}.jb-q button i{font-style:normal;font-size:34px}`);
  const isD=id=>p.dreams.includes(id);
  const toggle=id=>{if(isD(id))p.dreams=p.dreams.filter(x=>x!==id);else{p.dreams.push(id);ctx.play('careers');toast(T('wanted'),l)}save()};
  const card=j=>`<button class="jb-card" data-j="${j.id}">${jobPic(j)}<b${la}>${esc(jobTitle(j,l))}</b>${j.f.includes('n')?`<span class="jb-new"${la}>${esc(T('newj'))}</span>`:''}<small${la}>${esc(jobCat(j.c,l))}</small>${isD(j.id)?'<span class="h" aria-label="in my dreams">♥</span>':''}</button>`;
  const norm=s=>String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u0652ʻʼ'’]/g,'');
  const list=()=>{st.v='list';
   const q=norm(st.q||'');let js=JOBS.filter(j=>(!st.c||(st.c==='dreams'?isD(j.id):j.c===st.c))&&(!q||norm(j.t.join(' ')+' '+j.y[JOB_LI[l]-1]).includes(q)));
   const cut=!q&&!st.c&&!st.all&&js.length>24,shown=cut?js.slice(0,24):js;
    el.innerHTML=`<p class="muted small" style="margin:0 0 8px"${la}>${esc(T('intro'))}</p><div class="jb-top"><input id="jbq" type="search" placeholder="${esc(T('search'))}" value="${esc(st.q||'')}"${la} aria-label="${esc(T('search'))}"><button class="btn" id="jbquiz"${la}>🧭 ${esc(T('quiz'))}</button></div>
   <div class="jb-chips" role="tablist"><button data-c="" class="${!st.c?'on':''}"${la}>${esc(T('all'))} · ${JOBS.length}</button><button data-c="dreams" class="${st.c==='dreams'?'on':''}"${la}>♥ ${esc(T('dreams'))}${p.dreams.length?' · '+p.dreams.length:''}</button>${JOB_CATS.map(c=>`<button data-c="${c[0]}" class="${st.c===c[0]?'on':''}"${la}>${c[1]} ${esc(c[1+JOB_LI[l]])}</button>`).join('')}</div>
   ${st.c==='dreams'&&!js.length?`<div class="empty"${la}>${esc(T('nodreams'))}</div>`:`<div class="jb-grid">${shown.map(card).join('')||`<div class="empty"${la}>${esc(T('none'))}</div>`}</div>${cut?`<p style="text-align:center;margin-top:12px"><button class="btn" id="jball"${la}>${esc(T('more').replace('{n}',js.length))}</button></p>`:''}`}`;
    if($('#jball',el))$('#jball',el).onclick=()=>{st.all=1;list()};
   const inp=$('#jbq',el);inp.oninput=()=>{st.q=inp.value;const pos=inp.selectionStart;list();const n=$('#jbq',el);n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}};
   $$('[data-c]',el).forEach(b=>b.onclick=()=>{st.c=b.dataset.c;list()});
   $$('[data-j]',el).forEach(b=>b.onclick=()=>show(b.dataset.j));$('#jbquiz',el).onclick=()=>quiz(0,{});
  };
  const show=id=>{const j=JOBS.find(x=>x.id===id);if(!j)return list();st.v=id;
   const line=jobLine(j,l),long=l==='en'&&tier>=1?(tier===1?j.m:j.o):'';const speak=long||line;
   const acts=j.a.filter(a=>ACT[a]&&(p.role==='parent'||(allowed(p,a)&&fitsAge(p,ACT[a])&&mainOK(p,ACT[a]))));
   el.innerHTML=`<div class="jb-row" style="margin-top:0"><button class="btn" id="jbback"${la}>${AL} ${esc(T('back'))}</button></div>
   <div class="jb-hero">${jobPic(j,true)}<div><h2${la}>${esc(jobTitle(j,l))}</h2><small class="muted"${la}>${JOB_CATS.find(c=>c[0]===j.c)[1]} ${esc(jobCat(j.c,l))}</small></div></div>
   <p class="jb-p"${la}>${esc(line)}</p>${long?`<p class="jb-p">${esc(long)}</p>`:''}
   ${p.muted?'':`<button class="say" id="jbsay">${SPK}<span class="lbl"${la}>${esc(T('listen'))}</span></button>`}
   <h3${la}>${esc(T('tools'))}</h3><div class="jb-tools">${j.tl.map(k=>{const[e,n]=jobTool(k,l);return `<span${la}><i aria-hidden="true">${e}</i>${esc(n)}</span>`}).join('')}</div>
   ${j.f.includes('g')?`<div class="jb-box jb-warn"${la}>⚠️ ${esc(T('grown'))}</div>`:''}
   ${l==='en'&&tier===2?`<div class="jb-box"><h3>${esc(T('path'))}</h3>${esc(j.p)}</div><div class="jb-box"><h3>${esc(T('subj'))}</h3>${esc(j.s)}</div>`:''}
   ${acts.length?`<h3${la}>${esc(T('try'))}</h3><div class="jb-acts">${acts.map(a=>`<button class="btn" data-a="${a}"><span${langAttr()}>${esc(aT(a))}</span></button>`).join('')}</div>`:''}
   <div class="jb-row"><button class="btn ${isD(j.id)?'':'pri'}" id="jbheart"${la}>${isD(j.id)?esc(T('wanted')):'♡ '+esc(T('want'))}</button><button class="btn" id="jbnext"${la}>${esc(T('next'))} ${AR}</button></div>`;
   ctx.play('careers');
   $('#jbback',el).onclick=list;$('#jbheart',el).onclick=()=>{toggle(j.id);show(j.id)};
   const pool=JOBS.filter(x=>!st.c||(st.c==='dreams'?isD(x.id):x.c===st.c));const i=pool.findIndex(x=>x.id===j.id);
   $('#jbnext',el).onclick=()=>show((pool[(i+1)%pool.length]||JOBS[0]).id);
   if($('#jbsay',el))$('#jbsay',el).onclick=e=>say(speak,l,e.currentTarget);
   $$('[data-a]',el).forEach(b=>b.onclick=()=>openAct(b.dataset.a));
   if(ctx.pre||tier===0)ctx.say(line,l);
   try{scrollTo({top:0})}catch(e){scrollTo(0,0)}const bk=$('#jbback',el);if(bk)bk.focus({preventScroll:true});
  };
  const quiz=(n,w)=>{st.v='quiz';
   if(n>=JOB_Q.length){const top=Object.entries(w).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]);
    const pick=[];top.forEach(c=>JOBS.filter(j=>j.c===c).sort(()=>Math.random()-.5).slice(0,3).forEach(j=>pick.push(j)));
    el.innerHTML=`<h2${la}>${esc(T('result'))}</h2><div class="jb-grid">${pick.map(card).join('')}</div><div class="jb-row"><button class="btn" id="jbagain"${la}>${esc(T('again'))}</button><button class="btn" id="jbback"${la}>${esc(T('back'))}</button></div>`;
    $$('[data-j]',el).forEach(b=>b.onclick=()=>show(b.dataset.j));$('#jbagain',el).onclick=()=>quiz(0,{});$('#jbback',el).onclick=list;ctx.play('careers');return}
   const Q=JOB_Q[n];
   el.innerHTML=`<p class="muted"${la}>${esc(T('quizT'))} · ${n+1}/${JOB_Q.length}</p><h2${la}>${esc(Q.q[l]||Q.q.en)}</h2><div class="jb-q">${Q.o.map((o,i)=>`<button data-o="${i}"${la}><i aria-hidden="true">${o[0]}</i>${esc(o[1][l]||o[1].en)}</button>`).join('')}</div><div class="jb-row"><button class="btn" id="jbback"${la}>${esc(T('back'))}</button></div>`;
   if(ctx.pre||tier===0)ctx.say(Q.q[l]||Q.q.en,l);
   $$('[data-o]',el).forEach(b=>b.onclick=()=>{const o=Q.o[+b.dataset.o];o[2].forEach((c,k)=>w[c]=(w[c]||0)+(k?1:2));quiz(n+1,w)});$('#jbback',el).onclick=list;
  };
  if(st.v&&st.v!=='list'&&st.v!=='quiz')show(st.v);else list();
 }});
ICO.careers='<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="11"/><path d="M20.5 11.5l-2.8 6.2-6.2 2.8 2.8-6.2z"/></svg>';
