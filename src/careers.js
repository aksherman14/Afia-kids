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
 next:{en:'Next',uz:'Keyingi',ru:'Далее',ar:'التالي'}
};
const JOB_LI={en:1,uz:2,ru:3,ar:4};
const jobTier=p=>{const a=+(p&&p.age)||8;return a<=8?0:a<=12?1:2};
// owner's age bands (Dec 22 2026): to 6 · 6–8 · 8–12 · 12–14 · 14–16 · 16–18
const jobBand=p=>{const a=+(p&&p.age)||8;return a<6?'b6':a<8?'b68':a<12?'b812':a<14?'b1214':a<16?'b1416':'b1618'};
const jxMin=id=>(typeof JOBX!=='undefined'&&JOBX[id]&&JOBX[id].min)||0;
const paras=t=>String(t||'').split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean).map(x=>`<p class="jb-p">${esc(x)}</p>`).join('');
const srcList=a=>(a||[]).length?`<details class="jb-box"><summary><b>Sources</b></summary><ul class="small">${a.map(([t,u])=>`<li>${esc(t)}${u?` <span class="muted">${esc(u)}</span>`:''}</li>`).join('')}</ul></details>`:'';
const US_ST={AL:'Alabama',AK:'Alaska',AZ:'Arizona',AR:'Arkansas',CA:'California',CO:'Colorado',CT:'Connecticut',DE:'Delaware',DC:'Washington, D.C.',FL:'Florida',GA:'Georgia',HI:'Hawaii',ID:'Idaho',IL:'Illinois',IN:'Indiana',IA:'Iowa',KS:'Kansas',KY:'Kentucky',LA:'Louisiana',ME:'Maine',MD:'Maryland',MA:'Massachusetts',MI:'Michigan',MN:'Minnesota',MS:'Mississippi',MO:'Missouri',MT:'Montana',NE:'Nebraska',NV:'Nevada',NH:'New Hampshire',NJ:'New Jersey',NM:'New Mexico',NY:'New York',NC:'North Carolina',ND:'North Dakota',OH:'Ohio',OK:'Oklahoma',OR:'Oregon',PA:'Pennsylvania',RI:'Rhode Island',SC:'South Carolina',SD:'South Dakota',TN:'Tennessee',TX:'Texas',UT:'Utah',VT:'Vermont',VA:'Virginia',WA:'Washington',WV:'West Virginia',WI:'Wisconsin',WY:'Wyoming',UK:'United Kingdom'};
const stateName=k=>US_ST[k]||k||'';
const jbNm=x=>String(x||'').replace(/\s*\(.*?\)/g,'').replace(/,.*$/,'').trim().toLowerCase();
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
// owner's rule (Dec 23 2026): show deadlines and visit days as the usual yearly range, not one year's exact date
const jbRange=d=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(d||''));if(!m)return esc(d||'');const day=+m[3];return (day<=10?'early ':day<=20?'mid-':'late ')+MON[+m[2]-1]};
function applyHtml(a,age){if(!a)return'';const src=a.source_url?`<p class="small muted">From ${esc(a.source_title||a.source_url)} (${esc(a.source_url)}), read ${esc(a.read_on||'')}.</p>`:'';
 if(a.unavailable)return `<div class="jb-box"><h3>Applying</h3><p class="small">The school's admissions page couldn't be read on ${esc(a.read_on||'')}. Check its website for deadlines and visits.</p></div>`;
 const li=x=>`<li>${x}</li>`;let h='';
 const dl=(a.deadlines||[]).filter(d=>d.date);
 if(dl.length)h+=`<p><b>Usual deadlines each year</b></p><ul>${dl.map(d=>li(`${esc(d.plan)}: usually ${jbRange(d.date)}`)).join('')}</ul>`;
 if(a.rolling)h+=`<p class="small">This school decides applications as they come in (rolling admission), so applying early helps.</p>`;
 if(a.admission)h+=`<p class="small">${esc(a.admission)}</p>`;
 if(age>=16&&(a.decision_dates||[]).length)h+=`<p><b>When you usually hear back</b></p><ul>${a.decision_dates.map(d=>li(`${esc(d.plan)}: ${esc(d.text)}`)).join('')}</ul>`;
 const facts=[a.apply_with&&a.apply_with.length?`<b>Apply with:</b> ${esc(a.apply_with.join(', '))}`:'',a.tests?`<b>Tests:</b> ${esc(a.tests)}`:'',a.fee?`<b>Fee:</b> ${esc(a.fee)}`:'',a.fafsa_priority&&a.fafsa_priority.date?`<b>${esc(a.fafsa_priority.text||'FAFSA priority date')}:</b> usually ${jbRange(a.fafsa_priority.date)}`:''].filter(Boolean);
 if(facts.length)h+=`<ul>${facts.map(li).join('')}</ul>`;
 const ev=(a.events||[]).filter(e=>e.date);
 if(a.visit||ev.length)h+=`<p><b>Visit</b></p>${a.visit&&a.visit.text?`<p class="small">${esc(a.visit.text)}${a.visit.url?` <span class="muted">${esc(a.visit.url)}</span>`:''}</p>`:''}${ev.length?`<ul>${ev.map(e=>li(`${esc(e.name)}: usually ${jbRange(e.date)}`)).join('')}</ul>`:''}`;
 if((a.tips||[]).length)h+=`<p><b>Good to know</b></p><ul>${a.tips.map(t=>li(esc(String(t).replace(/\(no year printed[^)]*\)/i,'(these come around the same time each year; check the school\'s site)')))).join('')}</ul>`;
 if(!h)return'';return `<div class="jb-box"><h3>Applying</h3>${h}<p class="small muted">These are the usual times each year. Exact dates change, so check the school's own site before you apply.</p>${src}</div>`}
const IU_HTML=(m,age)=>{if(!m)return'';const L=a=>(a||[]).length?`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'';
 return `<h2>${esc(m.name)}</h2><p class="muted">${esc(m.name_ar||'')} · ${esc(m.city)}, ${esc(m.country)} · ${esc(m.type||'')}${m.founded?' · founded '+esc(String(m.founded)):''}</p>${m.founded_note?`<p class="small">${esc(m.founded_note)}</p>`:''}
  ${paras(age<16?m.about.b1416:m.about.b1618)}
  ${(m.faculties||[]).length?`<div class="jb-box"><h3>Colleges (one example each)</h3><ul>${m.faculties.map(f=>`<li><b>${esc(f.name)}:</b> ${esc(f.example||'')}</li>`).join('')}</ul>${m.degrees?`<p class="small"><b>Degrees:</b> ${esc(m.degrees.join(', '))}</p>`:''}${m.degrees_note?`<p class="small muted">${esc(m.degrees_note)}</p>`:''}</div>`:''}
  ${m.language?`<div class="jb-box"><h3>Language</h3><p class="small">${esc(m.language)}</p></div>`:''}
  <div class="jb-box"><h3>Who can apply</h3>${L(m.eligibility)}</div>
  ${(m.scholarship||[]).length?`<div class="jb-box"><h3>The scholarship covers</h3>${L(m.scholarship)}</div>`:''}
  <div class="jb-box"><h3>How to apply</h3>${(m.how_to_apply||[]).length?`<ol>${m.how_to_apply.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:''}${age>=16&&(m.documents||[]).length?`<p><b>Documents</b></p>${L(m.documents)}`:''}${m.timing?`<p class="small"><b>When:</b> ${esc(m.timing.text)}</p>${age>=16&&m.timing.based_on?`<p class="small muted">${esc(m.timing.based_on)}</p>`:''}`:''}</div>
  ${(m.tips||[]).length?`<div class="jb-box"><h3>Good to know</h3>${L(m.tips)}</div>`:''}
  ${(m.famous_alumni||[]).length?`<div class="jb-box"><h3>Famous people who studied here</h3><ul>${m.famous_alumni.map(a=>`<li><b>${esc(a.name)}</b> — ${esc(a.line)}</li>`).join('')}</ul></div>`:''}
  ${srcList(m.src)}<p class="small muted">Website: ${esc(m.website||'')}. Facts read ${esc(m.read_on)}.</p>`};
function jobXHtml(id,band,p){const x=JOBX[id];if(!x)return null;const order=['b6','b68','b812','b1214','b1416','b1618'];let b=x[band];
 if(!b){const i=order.indexOf(band);for(let k=i;k<order.length&&!b;k++)b=x[order[k]];if(!b)return null}
 const age=+(p&&p.age)||8,L=v=>Array.isArray(v)?v.join(', '):String(v||'');let h=paras(b.text);
 h+=`<h3>Tools they use</h3><div class="jb-tools">${(b.tools||[]).map(t=>`<span title="${esc(t.use||'')}">${t.emoji?`<i aria-hidden="true">${t.emoji}</i>`:''}<b>${esc(t.name)}</b>${age>=8&&t.use?`<small class="muted"> · ${esc(t.use)}</small>`:''}</span>`).join('')}</div>`;
 if(b.college_intro){const c=b.college_intro;h+=`<div class="jb-box"><h3>College</h3>${paras(c.text||c)}${c.degrees?`<p class="small"><b>Degrees:</b> ${esc(L(c.degrees))}</p>`:''}</div>`}
 if(b.path)h+=`<div class="jb-box"><h3>The path</h3>${Array.isArray(b.path)?`<ol>${b.path.map(s=>`<li>${esc(typeof s==='string'?s:(s.step+(s.years?' ('+s.years+')':'')))}</li>`).join('')}</ol>`:esc(b.path)}</div>`;
 if(b.subjects)h+=`<div class="jb-box"><h3>School subjects</h3>${esc(L(b.subjects))}</div>`;
 if(b.skills)h+=`<div class="jb-box"><h3>Skills</h3>${esc(L(b.skills))}</div>`;
 if(b.specialties)h+=`<div class="jb-box"><h3>Specialties</h3><ul>${b.specialties.map(s=>`<li><b>${esc(s.name||s)}</b>${s.line?' — '+esc(s.line):''}</li>`).join('')}</ul></div>`;
 if(b.top_colleges||b.college_note){const tc=b.top_colleges||[];h+=`<div class="jb-box"><h3>Top colleges for this career</h3>${tc.length?`<ol>${tc.map(c=>{const k=typeof COLLEGES!=='undefined'&&COLLEGES[c.state]?COLLEGES[c.state].schools.findIndex(s=>jbNm(s.name)===jbNm(c.name)):-1;return `<li>${k>=0?`<button class="linkish" style="background:none;border:0;padding:0;color:inherit;text-decoration:underline;cursor:pointer;font:inherit" data-tcol="${esc(c.state)}:${k}"><b>${esc(c.name)}</b></button>`:`<b>${esc(c.name)}</b>`} <span class="muted">(${esc(stateName(c.state))})</span>${c.why?' — '+esc(c.why):''}</li>`}).join('')}</ol><p class="small muted">${esc([...new Set(tc.map(c=>c.list+(c.edition?', '+c.edition:'')))].join('; '))}. Read ${esc(tc[0].read_on||'')}.</p>`:''}${b.college_note?`<p class="small">${esc(b.college_note)}</p>`:''}</div>`}
 const st=x.stories||(x.story?[{person:x.story.person,text:x.story.text,src:[[x.story.source_title||'',x.story.source_url||'']]}]:[]);
 if(st.length&&age>=6)h+=`<h3>True stories</h3>${st.map(s=>`<div class="jb-box"><h3>${esc(s.person||'')}</h3>${paras(s.text)}</div>`).join('')}`;
 if(age>=12)h+=srcList(x.src);return h}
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
   const q=norm(st.q||'');let js=JOBS.filter(j=>(p.role==='parent'||!(+p.age<jxMin(j.id)))&&(!st.c||(st.c==='dreams'?isD(j.id):j.c===st.c))&&(!q||norm(j.t.join(' ')+' '+j.y[JOB_LI[l]-1]).includes(q)));
   el.innerHTML=`<div class="jb-top"><input id="jbq" type="search" placeholder="${esc(T('search'))}" value="${esc(st.q||'')}"${la} aria-label="${esc(T('search'))}"><button class="btn" id="jbquiz"${la}>🧭 ${esc(T('quiz'))}</button>${(+p.age>=12||p.role==='parent')&&typeof COLLEGES!=='undefined'?'<button class="btn" id="jbcol">🎓 Colleges</button>':''}</div>
   <div class="jb-chips" role="tablist"><button data-c="" class="${!st.c?'on':''}"${la}>${esc(T('all'))} · ${JOBS.length}</button><button data-c="dreams" class="${st.c==='dreams'?'on':''}"${la}>♥ ${esc(T('dreams'))}${p.dreams.length?' · '+p.dreams.length:''}</button>${JOB_CATS.map(c=>`<button data-c="${c[0]}" class="${st.c===c[0]?'on':''}"${la}>${c[1]} ${esc(c[1+JOB_LI[l]])}</button>`).join('')}</div>
   ${st.c==='dreams'&&!js.length?`<div class="empty"${la}>${esc(T('nodreams'))}</div>`:`<div class="jb-grid">${js.map(card).join('')||`<div class="empty"${la}>${esc(T('none'))}</div>`}</div>`}`;
   const inp=$('#jbq',el);inp.oninput=()=>{st.q=inp.value;const pos=inp.selectionStart;list();const n=$('#jbq',el);n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}};
   $$('[data-c]',el).forEach(b=>b.onclick=()=>{st.c=b.dataset.c;list()});
   $$('[data-j]',el).forEach(b=>b.onclick=()=>show(b.dataset.j));$('#jbquiz',el).onclick=()=>quiz(0,{});if($('#jbcol',el))$('#jbcol',el).onclick=()=>colleges();
  };
  // colleges by state (12-14: what college is; 14-18: colleges by rank with founding year, alumni and majors; 17-18: more facts)
  const colleges=(state,i)=>{st.v='col';const age=+p.age||14,C=COLLEGES[state||st.state||'VA'];st.state=C.state;const SN=stateName(C.state);
   const rkT=r=>!r?'':r.number!=null?'#'+r.number+(r.tied?' (tie)':''):(r.range?esc(r.range):'');
   const from=st.from;st.from=null;
   const back=`<div class="jb-row" style="margin-top:0"><button class="btn" id="jbback">${AL} ${esc(T('back'))}</button></div>`;
   if(i==null){const intro=(C.intro.what_is_college||{})[age<14?'b1214':'b1416']||'';const G=C.groups||[{id:'',name:'Colleges',list:C.ranking.name}];
    const grp=(g,gi)=>{const sc=C.schools.map((c,k)=>[c,k]).filter(([c])=>(c.group||'')===g.id);
     const body=g.id==='hbcu'&&g.ranked?`<ol>${g.ranked.map(r=>{const k=C.schools.findIndex(c=>c.name===r.name);return `<li>${k>=0?`<button class="linkish" style="background:none;border:0;padding:0;color:inherit;text-decoration:underline;cursor:pointer;font:inherit" data-col="${k}"><b>${esc(r.name)}</b></button>`:`<b>${esc(r.name)}</b>`} #${esc(String(r.number))}${r.tied?' (tie)':''}</li>`}).join('')}</ol>`:
      `<div class="jb-grid">${sc.map(([c,k])=>`<button class="jb-card" data-col="${k}"><b>${esc(c.name)}</b><small>${esc(c.city)}${c.rank&&(c.rank.number!=null||c.rank.range)?' · '+rkT(c.rank):''}</small><small>Founded ${esc(String(c.founded))}</small></button>`).join('')}</div>`;
     const n=g.id==='hbcu'&&g.ranked?g.ranked.length:sc.length;if(!n)return'';
     return `<details class="jb-box"${gi===0?' open':''}><summary><b>${esc(g.name)}</b> <span class="small muted">· ${n}</span></summary>${g.list?`<p class="small muted">${esc(g.list)}${g.edition?', '+esc(g.edition):''}${g.id==='cc'||g.id==='other'?' (not ranked)':''}</p>`:''}${body}</details>`};
    el.innerHTML=back+`<h2>🎓 Colleges</h2><label class="small" for="jbst">Which state do you want to study in?</label> <select id="jbst">${Object.keys(COLLEGES).sort((a,b)=>(a!=='VA')-(b!=='VA')||stateName(a).localeCompare(stateName(b))).map(k=>`<option value="${k}"${k===C.state?' selected':''}>${esc(stateName(k))}</option>`).join('')}</select>
    ${(age>=14||p.role==='parent')&&typeof IU_MADINAH!=='undefined'?`<button class="jb-card" id="jbiu" style="width:100%;text-align:left"><b>${esc(IU_MADINAH.name)}</b><small>${esc(IU_MADINAH.city)}, ${esc(IU_MADINAH.country)} · full scholarships for international students</small></button>`:''}
    <details class="jb-box"${age<14?' open':''}><summary><b>What is college?</b></summary>${paras(intro)}</details>
    ${(age>=14||p.role==='parent')&&typeof COLLEGE_HELP!=='undefined'?`<details class="jb-box"><summary><b>Internships, scholarships and grants</b></summary>${COLLEGE_HELP.topics.map(t=>`<details class="jb-box"><summary><b>${esc(t.title)}</b></summary>${paras(age<16?t.b1416:t.b1618)}${srcList(t.src)}</details>`).join('')}<p class="small muted">Read ${esc(COLLEGE_HELP.read_on)}.</p></details>`:''}
    ${age>=14||p.role==='parent'?`<p class="small muted">${esc(C.ranking.name)}, ${esc(C.ranking.edition)}. ${esc(C.ranking.order_note||'')}</p>${G.map(grp).join('')}${srcList([...new Map(G.filter(g=>g.source_url).map(g=>[g.source_url,[g.source_title,g.source_url]])).values()])}`:'<p class="small muted">At 14 you can see the colleges in this state by rank.</p>'}`;
    $('#jbback',el).onclick=list;if($('#jbiu',el))$('#jbiu',el).onclick=()=>{el.innerHTML=back+IU_HTML(IU_MADINAH,p.role==='parent'?18:age);$('#jbback',el).onclick=()=>colleges(C.state);try{scrollTo({top:0})}catch(e){}};$('#jbst',el).onchange=e=>colleges(e.target.value);$$('[data-col]',el).forEach(b=>b.onclick=()=>colleges(C.state,+b.dataset.col));try{scrollTo({top:0})}catch(e){}return}
   const c=C.schools[i],g=(C.groups||[]).find(x=>x.id===c.group);const al=c.rank&&c.rank.also_ranked;
   el.innerHTML=back+`<h2>${esc(c.name)}</h2><p class="muted">${esc(c.city)}, ${esc(SN)} · ${esc(c.type)} · founded ${esc(String(c.founded))}</p>${c.founded_note?`<p class="small">${esc(c.founded_note)}</p>`:''}
    <div class="jb-box"><h3>Rank</h3>${c.rank&&(c.rank.number!=null||c.rank.range)?`${rkT(c.rank)} · ${esc(c.rank.list+', '+c.rank.edition)}`:esc((c.rank&&c.rank.note)||'Not ranked')}${al?[].concat(al).map(a=>`<br>${a.number!=null?'#'+esc(String(a.number))+(a.tied?' (tie)':'')+' · ':''}${esc((a.list||'')+(a.edition?', '+a.edition:''))}`).join(''):''}</div>
    ${(c.famous_alumni||[]).length?`<div class="jb-box"><h3>Famous people who studied here</h3><ul>${c.famous_alumni.map(a=>`<li><b>${esc(a.name)}</b> — ${esc(a.line)}</li>`).join('')}</ul></div>`:''}
    ${age>=14||p.role==='parent'?applyHtml(c.apply,p.role==='parent'?18:age):''}
    ${Object.keys(c.majors||{}).length?`<div class="jb-box"><h3>What you can study (one example each)</h3><ul>${Object.entries(c.majors).map(([gn,m])=>`<li><b>${esc(gn)}:</b> ${esc(m)}</li>`).join('')}</ul>${c.majors_note&&age>=17?`<p class="small muted">${esc(c.majors_note)}</p>`:''}</div>`:''}
    ${(age>=17||p.role==='parent')&&(c.more||[]).length?`<div class="jb-box"><h3>More facts</h3><ul>${c.more.map(f=>`<li>${esc(f.fact)} <span class="small muted">(${esc(f.source)}, ${esc(String(f.year||''))})</span></li>`).join('')}</ul></div>`:''}
    ${srcList([[c.alumni_source&&c.alumni_source.title,c.alumni_source&&c.alumni_source.url],[c.majors_source&&c.majors_source.title,c.majors_source&&c.majors_source.url],[g&&g.source_title,g&&g.source_url],[c.general_source&&c.general_source.title,c.general_source&&c.general_source.url]].filter(x=>x[0]))}
    <p class="small muted">Website: ${esc(c.website||'')}. Facts read ${esc(c.facts_read_on||C.read_on)}.</p>`;
   $('#jbback',el).onclick=()=>from?show(from):colleges(C.state);try{scrollTo({top:0})}catch(e){}};
  const show=id=>{const j=JOBS.find(x=>x.id===id);if(!j)return list();st.v=id;let xh=null;
   const line=jobLine(j,l),long=l==='en'&&tier>=1?(tier===1?j.m:j.o):'';const jx=l==='en'&&typeof JOBX!=='undefined'&&JOBX[id]?(JOBX[id][jobBand(p)]||{}).text:'';const speak=jx||long||line;
   const acts=j.a.filter(a=>ACT[a]&&(p.role==='parent'||(allowed(p,a)&&fitsAge(p,ACT[a])&&mainOK(p,ACT[a]))));
   el.innerHTML=`<div class="jb-row" style="margin-top:0"><button class="btn" id="jbback"${la}>${AL} ${esc(T('back'))}</button></div>
   <div class="jb-hero">${jobPic(j,true)}<div><h2${la}>${esc(jobTitle(j,l))}</h2><small class="muted"${la}>${JOB_CATS.find(c=>c[0]===j.c)[1]} ${esc(jobCat(j.c,l))}</small></div></div>
   ${(xh=l==='en'&&typeof JOBX!=='undefined'?jobXHtml(j.id,jobBand(p),p):null)?xh:`<p class="jb-p"${la}>${esc(line)}</p>${long?`<p class="jb-p">${esc(long)}</p>`:''}`}
   ${p.muted?'':`<button class="say" id="jbsay">${SPK}<span class="lbl"${la}>${esc(T('listen'))}</span></button>`}
   ${xh?'':`<h3${la}>${esc(T('tools'))}</h3>`}<div class="jb-tools"${xh?' hidden':''}>${j.tl.map(k=>{const[e,n]=jobTool(k,l);return `<span${la}><i aria-hidden="true">${e}</i>${esc(n)}</span>`}).join('')}</div>
   ${j.f.includes('g')?`<div class="jb-box jb-warn"${la}>⚠️ ${esc(T('grown'))}</div>`:''}
   ${!xh&&l==='en'&&tier===2?`<div class="jb-box"><h3>${esc(T('path'))}</h3>${esc(j.p)}</div><div class="jb-box"><h3>${esc(T('subj'))}</h3>${esc(j.s)}</div>`:''}
   ${acts.length?`<h3${la}>${esc(T('try'))}</h3><div class="jb-acts">${acts.map(a=>`<button class="btn" data-a="${a}"><span${langAttr()}>${esc(aT(a))}</span></button>`).join('')}</div>`:''}
   <div class="jb-row"><button class="btn ${isD(j.id)?'':'pri'}" id="jbheart"${la}>${isD(j.id)?esc(T('wanted')):'♡ '+esc(T('want'))}</button><button class="btn" id="jbnext"${la}>${esc(T('next'))} ${AR}</button></div>`;
   ctx.play('careers');
   $('#jbback',el).onclick=list;$('#jbheart',el).onclick=()=>{toggle(j.id);show(j.id)};
   const pool=JOBS.filter(x=>!st.c||(st.c==='dreams'?isD(x.id):x.c===st.c));const i=pool.findIndex(x=>x.id===j.id);
   $('#jbnext',el).onclick=()=>show((pool[(i+1)%pool.length]||JOBS[0]).id);
   if($('#jbsay',el))$('#jbsay',el).onclick=e=>say(speak,l,e.currentTarget);
   $$('[data-a]',el).forEach(b=>b.onclick=()=>openAct(b.dataset.a));
   $$('[data-tcol]',el).forEach(b=>b.onclick=()=>{const[k,n]=b.dataset.tcol.split(':');st.from=j.id;colleges(k,+n)});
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
  if(st.v==='col')colleges();else if(st.v&&st.v!=='list'&&st.v!=='quiz')show(st.v);else list();
 }});
ICO.careers='<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="11"/><path d="M20.5 11.5l-2.8 6.2-6.2 2.8 2.8-6.2z"/></svg>';
