// ================= QURAN, STORIES, GOALS, PARENT =================
const PSEUDO={quran:'Quran practice session',stories:'Read a story'};
const actTitle=id=>PSEUDO[id]||(ACT[id]&&ACT[id].title)||id;
function missionMark(p,id){return missionStep(p,id)}
const INT=[1,3,7,14,30,60];
css('vcss',`.qrow{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)}.qrow b{flex:1}.qn{width:40px;height:40px;border-radius:50%;background:var(--soft);display:grid;place-items:center;font-weight:800;font-size:14px;flex:none}
 .bar{height:10px;border-radius:5px;background:var(--soft);overflow:hidden}.bar i{display:block;height:100%;background:var(--brass);border-radius:5px}
 .note{border-left:4px solid var(--brass);background:var(--soft);padding:12px 14px;border-radius:0 14px 14px 0;font-size:15px}
 .tog{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid var(--line)}.tog input[type=checkbox]{appearance:none;-webkit-appearance:none;width:52px;height:32px;border-radius:99px;background:var(--line);position:relative;flex:none;cursor:pointer;transition:background .2s;margin:0}.tog input[type=checkbox]::after{content:'';position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform .2s}.tog input[type=checkbox]:checked{background:var(--pri)}.tog input[type=checkbox]:checked::after{transform:translateX(20px)}
 .apl-h{grid-column:1/-1;margin:12px 0 2px;font-size:.78rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--muted,#6b6f68)}
 .two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:10px}
 .story{font-size:var(--fs,19px);line-height:1.75;max-width:68ch}.story p{margin:0 0 1em}
 .kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,130px),1fr));gap:8px;margin:10px 0}.kv div{background:var(--soft);border-radius:14px;padding:10px 12px}.kv b{display:block;font-size:22px;font-family:"Cormorant Garamond",serif}.kv span{font-size:13px;color:var(--mut);font-weight:700}
 .qlog summary{cursor:pointer;min-height:44px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}.ql{display:grid;gap:6px;margin-top:8px}.qi{display:flex;gap:10px;padding:10px;border-radius:14px;background:var(--soft)}.qi.miss{background:var(--badbg)}.qm{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-weight:900;flex:none;background:var(--card)}.qq{margin:0;font-weight:700}
 .flagbox{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;margin-top:6px}.chk{display:flex;align-items:center;gap:6px;font-weight:600;margin:0;min-height:36px;font-size:14px}
 .sw{display:flex;flex-direction:column;align-items:center;gap:4px;margin:0;font-size:13px;font-weight:700;cursor:pointer}.sw input{position:absolute;opacity:0}.sw span{width:48px;height:48px;border-radius:50%;border:3px solid var(--line)}.sw input:checked+span{border-color:var(--ink);box-shadow:0 0 0 3px var(--card),0 0 0 5px var(--brass)}.sw input:focus-visible+span{outline:3px solid var(--brass)}
 .apg{border:1px solid var(--line);border-radius:16px;padding:0 14px;margin-bottom:8px;background:var(--card)}.apg summary{display:flex;align-items:center;gap:6px;min-height:52px;cursor:pointer;list-style:none}.apg[open]{padding-bottom:10px}
 .apl{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:4px 16px}.apl label{display:flex;gap:10px;align-items:center;font-weight:600;margin:0;min-height:40px}.apl input{width:22px;height:22px;accent-color:var(--brass)}`);

// ---------- kid-page helpers ----------
const V4=(en,uz,ru,ar)=>L4({en,uz,ru,ar});
const LT=(o,l)=>o[l]||o.en;
const isLittle=p=>!!p&&p.role==='child'&&p.age!=null&&p.age<5;
const teenP=p=>{try{if(typeof isTeen==='function')return !!isTeen(p)}catch(e){}return !!p&&p.age>=12};
// ﷺ: draw it with a font that has the glyph, or write it out when no installed font has it
const SAWF='Amiri,"Noto Naskh Arabic","Geeza Pro","Al Bayan","Traditional Arabic","Arabic Typesetting","Segoe UI","Arial Unicode MS",serif';
let SAW_OK=false;
function sawOK(){if(SAW_OK)return true;try{const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d');const d=t=>{g.clearRect(0,0,48,48);g.font='32px '+SAWF;g.fillStyle='#000';g.fillText(t,2,36);return g.getImageData(0,0,48,48).data.join()};const a=d('ﷺ');SAW_OK=a!==d('￿')&&a!==d('')}catch(e){}return SAW_OK}
const saw=h=>String(h).replace(/ﷺ/g,()=>sawOK()?'<span class="saw" lang="ar">ﷺ</span>':esc(V4('(peace be upon him)','(sollallohu alayhi va sallam)','(мир ему)','صلى الله عليه وسلم')));
css('kidv',`.saw{font-family:${SAWF};font-weight:400;font-size:.95em;line-height:1}
 .seg .shl{display:none}@media(max-width:560px){.seg .lgl{display:none}.seg .shl{display:inline}.seg button{padding:0 14px}}
 .seg button{min-height:44px}
 .stl .act{gap:6px}.stl .stx{display:flex;flex-direction:column;gap:6px;flex:1;min-width:0}
 .stl .rd{position:absolute;top:10px;right:10px;background:var(--pri);color:var(--onpri);border-radius:12px;padding:3px 9px;font-size:13px;font-weight:800}
 @media(max-width:560px){.stl{grid-template-columns:1fr;gap:10px}.stl .act{flex-direction:row;align-items:center;min-height:0;padding:10px 12px;gap:12px}.stl .act .cov{width:84px;height:84px;aspect-ratio:1;margin:0;flex:none}.stl .act b{font-size:20px}.stl .rd{top:6px;right:6px}}
 .sthead{display:grid;gap:4px 20px;align-items:start}.sthead .cvb{max-height:200px}
 @media(min-width:820px){.sthead{grid-template-columns:1fr 300px}.sthead .cvb{grid-column:2;grid-row:1/span 4;margin:0;aspect-ratio:4/3;max-height:220px}}
 .stpage{max-width:760px;margin:0 auto;padding-bottom:120px}.stpage .story{max-width:none}
 .sbar{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px;align-items:center}.sbar .grow{flex:1}
 .btn[aria-disabled=true]{opacity:.55}
 .cph{display:grid!important;place-items:center;color:var(--brass);background:var(--soft)!important}.cph svg{width:40%;max-width:96px;height:auto}
 .eraok{background:var(--pri);color:var(--onpri)}
 .jarw{display:flex;gap:18px;align-items:center;flex-wrap:wrap}.jarw svg{width:120px;height:150px;flex:none}
 .earn{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:10px;margin-top:10px}.earn button{min-height:64px;border-radius:18px;border:1px solid var(--line);background:var(--card);font-weight:800;font-size:16px;padding:10px;text-align:left}
 .lgseg button{min-width:0}`);

// ---------- Quran ----------
VIEWS.quran=function(app){
 const p=P();if(!p)return go('who',{},false,true);
 if(p.role==='parent'&&SES.parent)return familyQuran(app,arguments[1]||{});
 if(p.role!=='parent'&&!p.quranOK){app.innerHTML=`<div class="empty">${V4('Quran practice isn’t turned on for this profile yet. Ask a parent.','Bu profil uchun Qurʼon mashqi hali yoqilmagan. Ota-onangizdan soʻrang.','Занятия Кораном для этого профиля ещё не включены. Спроси у родителя.','تدريب القرآن غير مفعّل لهذا الملف بعد. اسأل أحد والديك.')}</div>`;return}
 if(p.role==='child')qDefaults(p);
 const little=isLittle(p),rdOK=p.role==='parent'||(little?p.readerOK===true:p.readerOK!==false);
 const ui=SES.ui.quran=SES.ui.quran||{tab:'mem',q:''};const today=dayKey(p);
 if(ui.tab==='all'||(little&&ui.tab==='qs'))ui.tab='mem';
 const duaB=`<button class="btn ${little?'pri':''}" id="gdu"><span class="bi">${DUA_I}</span>${V4('Duas & adhkar','Duolar va zikrlar','Дуа и азкары','الأدعية والأذكار')}</button>`;
 const rdB=rdOK?`<button class="btn ${little?'':'pri'}" id="grd"><span class="bi">${MOT.Quran}</span>${little?V4('Listen to the Quran','Qurʼon tinglash','Слушать Коран','استمع إلى القرآن'):V4('Read & listen','Oʻqish va tinglash','Читать и слушать','اقرأ واستمع')}</button>`:'';
 const rpos=p.rd&&p.rd.pos,rS=rpos&&SURAHS[rpos.n-1];const contB=rdOK&&rS&&(p.role==='parent'||!rdAllowed||!rdAllowed(p)||rdAllowed(p).includes(rpos.n))?`<button class="card" id="rdc" style="display:flex;align-items:center;gap:12px;width:100%;text-align:inherit;cursor:pointer;margin-bottom:12px;min-height:64px"><span class="bi">${MOT.Quran}</span><span><b>${V4('Continue reading','Oʻqishni davom ettirish','Продолжить чтение','تابع القراءة')}</b><br><span class="small muted">${esc(rS.name)} · ${V4('ayah','oyat','аят','آية')} ${(rpos.i||0)+1}</span></span></button>`:'';
 app.innerHTML=`<h1>${V4('Quran','Qurʼon','Коран','القرآن')}</h1>${qProg(p)}${contB}
 ${little?`<div class="card" style="margin-bottom:12px"><h3 style="margin-top:0">${V4('Start with duas','Duolardan boshlaymiz','Начнём с дуа','لنبدأ بالأدعية')}</h3><p class="muted" style="margin:0 0 10px">${V4('Listen and say them with a grown-up.','Kattalar bilan birga tinglang va ayting.','Слушай и повторяй вместе со взрослым.','استمع ورددها مع شخص كبير.')}</p><div class="row">${duaB}${rdB}</div>${rdOK?'':`<p class="small muted" style="margin:10px 0 0">${V4('The Quran reader opens when a parent turns it on.','Qurʼon oʻqigichi ota-ona yoqqanda ochiladi.','Чтение Корана откроется, когда родитель его включит.','يفتح قارئ القرآن عندما يفعّله أحد الوالدين.')}</p>`}</div>`
 :`<div class="row" style="margin-bottom:12px">${rdB}${duaB}</div>`}
 ${little?'':`<div class="seg"><button data-t="mem">${V4('My memorization','Yodlaganlarim','Моё заучивание','حفظي')}</button><button data-t="qs">${V4('Quran questions','Qurʼon savollari','Вопросы о Коране','أسئلة عن القرآن')}</button></div>`}<div id="qb" style="margin-top:16px"></div>`;
 $$('.seg button',app).forEach(b=>{b.classList.toggle('on',b.dataset.t===ui.tab);b.onclick=()=>{ui.tab=b.dataset.t;VIEWS.quran(app)}});$('#gdu').onclick=()=>go('duas');if($('#grd'))$('#grd').onclick=()=>go('reader');if($('#rdc'))$('#rdc').onclick=()=>go('reader',{n:rpos.n,i:rpos.i});
 const qb=$('#qb');
 if(ui.tab==='qs'){qb.innerHTML=`<div class="card"><h3>${V4('Quran questions','Qurʼon savollari','Вопросы о Коране','أسئلة عن القرآن')}</h3><p class="muted">${V4('Questions about the Quran — its surahs, its history and its meanings. No games are made from the ayahs themselves.','Qurʼon haqida savollar — suralari, tarixi va maʼnolari. Oyatlarning oʻzidan oʻyin qilinmaydi.','Вопросы о Коране — его сурах, истории и смыслах. Из самих аятов игры не делаются.','أسئلة عن القرآن: سوره وتاريخه ومعانيه. لا تُصنع ألعاب من الآيات نفسها.')}</p><p class="small muted">${BAND[bandOf(p.grade)]}</p><button class="btn pri" id="sq">${V4('Start questions','Savollarni boshlash','Начать вопросы','ابدأ الأسئلة')}</button></div>`;$('#sq').onclick=()=>openAct('quizquran');return}
 const items=Object.entries(p.quran).map(([n,v])=>({s:SURAHS[n-1],...v}));
 if(ui.tab==='mem'){
  const due=items.filter(x=>x.st==='memorized'&&x.due<=today),learning=items.filter(x=>x.st==='learning'),mem=items.filter(x=>x.st==='memorized');
  qb.innerHTML=`<div class="card" id="sess"></div>
  <div class="sec"><h2>${V4('Review today','Bugun takrorlash','Повторить сегодня','مراجعة اليوم')}</h2><span class="small muted">${due.length} ${V4('due','navbatda','на сегодня','مستحقة')}</span></div>
  ${due.length?due.map(x=>`<div class="qrow"><span class="qn">${x.s.n}</span><b>${x.s.name}<br><small class="muted">${V4('Recite it from memory, then tap Reviewed','Yoddan oʻqing, soʻng «Takrorlandi»ni bosing','Прочитай наизусть и нажми «Повторено»','اقرأها من حفظك ثم اضغط «تمت المراجعة»')}</small></b><button class="btn sm pri" data-rv="${x.s.n}">${V4('Reviewed','Takrorlandi','Повторено','تمت المراجعة')}</button></div>`).join(''):`<p class="muted">${V4('Nothing due — your memorized surahs are fresh.','Navbatda hech narsa yoʻq — yodlagan suralaringiz yangi.','Ничего не нужно — выученные суры свежи в памяти.','لا شيء مستحق، سورك المحفوظة حاضرة.')}</p>`}
  <div class="sec"><h2>${V4('Learning now','Hozir oʻrganilmoqda','Учу сейчас','أتعلّم الآن')}</h2></div>
  ${learning.length?learning.map(x=>`<div class="qrow"><span class="qn">${x.s.n}</span><b>${x.s.name}<div class="bar" style="margin-top:6px"><i style="width:${Math.round((x.done||0)/x.s.ay*100)}%"></i></div><small class="muted">${x.done||0} / ${x.s.ay} ${V4('ayahs memorized (marked by a parent)','oyat yodlandi (ota-ona belgilaydi)','аятов выучено (отмечает родитель)','آيات محفوظة (يحددها أحد الوالدين)')}</small></b></div>`).join(''):`<p class="muted">${V4('Your parent chooses which surahs you learn.','Qaysi suralarni oʻrganishni ota-onangiz tanlaydi.','Какие суры учить, выбирает родитель.','يختار والداك السور التي تتعلمها.')}</p>`}
  <div class="sec"><h2>${V4('Memorized','Yodlangan','Выучено','محفوظ')}</h2><span class="small muted">${mem.length}</span></div>
  ${mem.length?mem.map(x=>`<div class="qrow"><span class="qn">${x.s.n}</span><b>${x.s.name}</b><small class="muted">${V4('Next review','Keyingi takror','Следующее повторение','المراجعة القادمة')} ${x.due===today?V4('today','bugun','сегодня','اليوم'):x.due}</small></div>`).join(''):`<p class="muted">${V4('A parent marks a surah as memorized after hearing it.','Ota-ona surani eshitgandan keyin yodlangan deb belgilaydi.','Родитель отмечает суру выученной, когда послушает её.','يحدد أحد الوالدين السورة محفوظة بعد سماعها.')}</p>`}
  `;
  let t0=null,iv=null;const sess=$('#sess');
  const drawS=()=>{const el=t0?Math.floor((Date.now()-t0)/1000):0;sess.innerHTML=`<h3>${V4('Practice session','Mashq','Занятие','جلسة تدريب')}</h3><p class="muted small" style="margin:0 0 10px">${V4('Start the timer while you listen and recite. It counts toward Quran time in the parent report.','Tinglash va oʻqish paytida taymerni yoqing. U ota-ona hisobotidagi Qurʼon vaqtiga qoʻshiladi.','Включи таймер, когда слушаешь и читаешь. Время попадёт в отчёт для родителей.','شغّل المؤقت وأنت تستمع وتقرأ. يُحسب في وقت القرآن في تقرير الوالدين.')}</p><div class="row"><span class="pill" style="font-size:20px">${Math.floor(el/60)}:${String(el%60).padStart(2,'0')}</span><button class="btn pri" id="ss">${t0?V4('Finish session','Tugatish','Закончить','إنهاء الجلسة'):V4('Start session','Boshlash','Начать','ابدأ الجلسة')}</button></div>`;
   $('#ss').onclick=()=>{if(!t0){const why=blockReason(p,'quran');if(why){timesUp(why);return}t0=Date.now();ACTIVE={kind:'quran'};iv=setInterval(()=>{if(!document.body.contains(sess))return clearInterval(iv);drawS()},1000)}else{clearInterval(iv);const el2=(Date.now()-t0)/1000;t0=null;ACTIVE=null;if(el2>=30){rec(p).quran.sessions++;missionMark(p,'quran');save();toast(V4('Session saved','Saqlandi','Сохранено','تم الحفظ'))}else toast(V4('Sessions under 30 seconds aren’t counted','30 soniyadan qisqa mashq hisoblanmaydi','Занятия короче 30 секунд не считаются','لا تُحسب الجلسات الأقصر من 30 ثانية'));}drawS()}};
  drawS();
  $$('[data-rv]',qb).forEach(b=>b.onclick=()=>{const n=b.dataset.rv,it=p.quran[n];it.step=Math.min((it.step||0)+1,INT.length-1);it.due=addDays(today,INT[it.step]);const r=rec(p);r.quran.reviews++;if(!r.quran.surahs.includes(+n))r.quran.surahs.push(+n);missionMark(p,'quran');save();toast(V4('Reviewed. Next review in ','Takrorlandi. Keyingisi ','Повторено. Следующее через ','تمت المراجعة. القادمة بعد ')+INT[it.step]+V4(' days',' kundan keyin',' дн.',' أيام'));VIEWS.quran(app)});
  return}
};

// ---------- Stories ----------
const ERAS=['The Prophet’s time','The early caliphs','The Golden Age','The Middle Ages','The Ottoman era','Modern times'];
const ERA4={'The Prophet’s time':{uz:'Paygʻambar ﷺ davri',ru:'Время Пророка ﷺ',ar:'عهد النبي ﷺ'},'The early caliphs':{uz:'Ilk xalifalar',ru:'Первые халифы',ar:'الخلفاء الأوائل'},'The Golden Age':{uz:'Oltin davr',ru:'Золотой век',ar:'العصر الذهبي'},'The Middle Ages':{uz:'Oʻrta asrlar',ru:'Средние века',ar:'العصور الوسطى'},'The Ottoman era':{uz:'Usmonlilar davri',ru:'Османская эпоха',ar:'العهد العثماني'},'Modern times':{uz:'Hozirgi zamon',ru:'Наше время',ar:'العصر الحديث'},'Prophets':{uz:'Paygʻambarlar',ru:'Пророки',ar:'الأنبياء'}};
const eraName=e=>e?((ERA4[e]||{})[curLang()]||e):V4('More stories','Boshqa hikoyalar','Другие рассказы','قصص أخرى');
// n stays plain English (Parent Tools lists it); n4/a4 are what children see
const SLV={little:{n:'First reader',a:'ages 4–7',wpm:70,n4:{en:'First reader',uz:'Birinchi oʻquvchi',ru:'Первое чтение',ar:'القارئ المبتدئ'},a4:{en:'ages 4–7',uz:'4–7 yosh',ru:'4–7 лет',ar:'٤–٧ سنوات'}},
 young:{n:'Young reader',a:'ages 8–11',wpm:120,n4:{en:'Young reader',uz:'Yosh oʻquvchi',ru:'Юный читатель',ar:'القارئ الصغير'},a4:{en:'ages 8–11',uz:'8–11 yosh',ru:'8–11 лет',ar:'٨–١١ سنة'}},
 older:{n:'Older reader',a:'ages 12+',wpm:170,n4:{en:'Older reader',uz:'Katta oʻquvchi',ru:'Старший читатель',ar:'القارئ الكبير'},a4:{en:'ages 12+',uz:'12+ yosh',ru:'12+ лет',ar:'١٢+ سنة'}}};
const childLevel=p=>p.storyLevel||(['little','young','older','older'][bandOf(p.grade)]);
const levelsFor=p=>SES.parent||p.role==='parent'?['little','young','older']:(!p.storyLevel&&+p.age>=12)?['older']:['little','young','older'].slice(0,['little','young','older'].indexOf(childLevel(p))+1);// age bands: from 12 up only the older level
const words=t=>String(t||'').trim().split(/\s+/).filter(Boolean).length;
// realistic reading time for that level's reader, to the half minute
function readTime(t,lv){const m=words(t)/SLV[lv].wpm;if(m<.75)return V4('under 1 min','1 daqiqadan kam','меньше 1 мин','أقل من دقيقة');const n=Math.round(m*2)/2,x=n%1?(Math.floor(n)||'')+'½':n;return V4(`about ${x} min`,`taxminan ${x} daqiqa`,`около ${x} мин`,`نحو ${x} دقيقة`)}
const talkOf=(s,lv)=>!s.talk?'':typeof s.talk==='string'?s.talk:(s.talk[lv]||s.talk.young||s.talk.little||s.talk.older||'');
const refOf=s=>Array.isArray(s.ref)?s.ref.join('; '):(s.ref||'');
const isProphet=s=>PROPHETS.includes(s);
const kidHidden=(p,id)=>p.role==='child'&&!SES.parent&&(p.storyOff||[]).includes(id);
const storyReadLv=(p,id)=>((p.storyRead||{})[id])||[];
// visible stories of one set, in reading order (eras in order, then any new eras, then stories without an era)
function storyOrder(p,set){const o=storyOrder0(p,set);return typeof demoLim==='function'&&demoLim()?o.slice(0,1):o}
function storyOrder0(p,set){const vis=x=>x.filter(s=>!kidHidden(p,s.id));if(set==='prophets')return vis(PROPHETS);const xs=vis(STORIES);const eras=[...ERAS,...new Set(xs.map(s=>s.era).filter(e=>e&&!ERAS.includes(e)))];return [...eras.flatMap(e=>xs.filter(s=>s.era===e)),...xs.filter(s=>!s.era)]}
// placeholder (open book) when a story has no cover art yet (cover===null)
const covImg=(s,c)=>s.cover===null?`<span class="${c} cph" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M24 13c-5-4-12-4-18-2v26c6-2 13-2 18 2 5-4 12-4 18-2V11c-6-2-13-2-18 2zM24 13v26"/></svg></span>`:`<img class="${c}" src="art/cv-${s.id}.webp" loading="lazy" alt="">`;
const metaLine=s=>[s.era&&s.era!=='Prophets'?eraName(s.era):'',s.place].filter(Boolean).map(esc).join(' · ');
VIEWS.stories=app=>{
 const p=P();if(!p)return go('who',{},false,true);
 const par=SES.parent||p.role==='parent',little=isLittle(p);
 const ui=SES.ui.stories=SES.ui.stories||{q:'',set:'muslims'};ui.set=ui.set||'muslims';if(little&&ui.set==='sports')ui.set='muslims';
 const lv=par?'young':childLevel(p);
 const segH=`<div class="seg" style="margin-bottom:12px"><button data-set="muslims" class="${ui.set==='muslims'?'on':''}"><span class="lgl">${V4('Great Muslims','Buyuk musulmonlar','Великие мусульмане','عظماء المسلمين')}</span><span class="shl">${V4('Muslims','Musulmonlar','Мусульмане','المسلمون')}</span></button><button data-set="prophets" class="${ui.set==='prophets'?'on':''}">${V4('Prophets','Paygʻambarlar','Пророки','الأنبياء')}</button>${little?'':`<button data-set="sports" class="${ui.set==='sports'?'on':''}"><span class="lgl">${V4('Sports & Health','Sport va salomatlik','Спорт и здоровье','الرياضة والصحة')}</span><span class="shl">${V4('Sports','Sport','Спорт','الرياضة')}</span></button>`}</div>`;
 const bindSeg=()=>$$('[data-set]',app).forEach(b=>b.onclick=()=>{ui.set=b.dataset.set;ui.q='';VIEWS.stories(app)});
 if(ui.set==='sports'){app.innerHTML=segH+'<div id="spv"></div>';bindSeg();VIEWS.sports($('#spv'));return}
 const pro=ui.set==='prophets',all=storyOrder(p,ui.set),dnote=demoLim()?DEMO_NOTE():'',nRead=all.filter(s=>storyReadLv(p,s.id).length).length;
 app.innerHTML=`${segH}${dnote}<h1>${pro?V4('Stories of the Prophets','Paygʻambarlar qissalari','Истории пророков','قصص الأنبياء'):V4('Stories of great Muslims','Buyuk musulmonlar hikoyalari','Истории великих мусульман','قصص عظماء المسلمين')}</h1>
 <p class="muted" style="max-width:640px">${saw(esc(pro?V4('All 25 prophets named in the Quran, from Adam to Muhammad ﷺ.','Qurʼonda nomi zikr qilingan 25 paygʻambar — Odamdan Muhammad ﷺ gacha.','Все 25 пророков, названных в Коране, — от Адама до Мухаммада ﷺ.','الأنبياء الخمسة والعشرون المذكورون في القرآن، من آدم إلى محمد ﷺ.'):V4('From the Prophet ﷺ to our own times.','Paygʻambar ﷺ davridan bugungacha.','От времени Пророка ﷺ до наших дней.','من عهد النبي ﷺ إلى زمننا.')))} ${par?V4('Parents can open every reading level to read together.','Ota-onalar birga oʻqish uchun har bir darajani ocha oladi.','Родители могут открыть любой уровень, чтобы читать вместе.','يمكن للوالدين فتح كل المستويات للقراءة معًا.'):`${V4('Level:','Daraja:','Уровень:','المستوى:')} ${LT(SLV[lv].n4,curLang())} (${LT(SLV[lv].a4,curLang())}).`}</p>
 ${little?`<div class="note" style="margin-bottom:12px">${V4('Read together with a grown-up.','Kattalar bilan birga oʻqing.','Читайте вместе со взрослым.','اقرأ مع شخص كبير.')}</div>`:''}
 <p class="small" style="margin:0 0 8px"><span class="tag lv">${nRead} / ${all.length} ${V4('read','oʻqildi','прочитано','مقروءة')}</span></p>
 <input type="search" id="sq" placeholder="${esc(pro?V4('Search by name','Ism boʻyicha qidirish','Поиск по имени','ابحث بالاسم'):V4('Search by name, place or era','Ism, joy yoki davr boʻyicha qidirish','Поиск по имени, месту или эпохе','ابحث بالاسم أو المكان أو العصر'))}" value="${esc(ui.q)}"><div id="sl"></div>`;
 bindSeg();
 const card=s=>{const rd=storyReadLv(p,s.id).length,t=s[lv]||s.little||'',sub=pro?(refOf(s)?V4('In the Quran: ','Qurʼonda: ','В Коране: ','في القرآن: ')+esc(refOf(s)):''):[s.years,s.place].filter(Boolean).map(esc).join(' · ');
  return `<button class="act" data-s="${s.id}">${rd?`<span class="rd" aria-label="read">✓ ${V4('Read','Oʻqildi','Прочитано','مقروءة')}</span>`:''}${covImg(s,'cov')}<span class="stx"><b>${pro?(PROPHETS.indexOf(s)+1)+'. ':''}${saw(esc(s.name))}</b>${sub?`<small>${sub}</small>`:''}<span class="meta"><span class="tag lv">${readTime(t,lv)}</span><span class="tag">${LT(SLV[lv].n4,curLang())}</span></span></span></button>`};
 const draw=()=>{const q=ui.q.trim().toLowerCase();const hit=s=>!q||[s.name,s.place,s.era,eraName(s.era),refOf(s)].filter(Boolean).join(' ').toLowerCase().includes(q);
  let h='';
  if(pro){const xs=all.filter(hit);if(xs.length)h=`<div class="sec"><h2>${eraName('Prophets')}</h2><span class="small muted">${saw(esc(V4('From Adam to Muhammad ﷺ','Odamdan Muhammad ﷺ gacha','От Адама до Мухаммада ﷺ','من آدم إلى محمد ﷺ')))}</span></div><div class="grid stl">${xs.map(s=>card(s)).join('')}</div>`}
  else{const groups=[];all.forEach(s=>{const e=s.era||'';let g=groups.find(x=>x.e===e);if(!g)groups.push(g={e,xs:[]});g.xs.push(s)});
   h=groups.map(g=>{const xs=g.xs.filter(hit);if(!xs.length)return'';const r=g.xs.filter(s=>storyReadLv(p,s.id).length).length,done=r===g.xs.length;
    return `<div class="sec"><h2>${saw(esc(eraName(g.e)))}</h2><span class="tag ${done?'eraok':''}">${done?'✓ '+V4('Era complete','Davr tugadi','Эпоха прочитана','اكتمل العصر'):`${r} / ${g.xs.length} ${V4('read','oʻqildi','прочитано','مقروءة')}`}</span></div><div class="grid stl">${xs.map(s=>card(s)).join('')}</div>`}).join('')}
  $('#sl').innerHTML=h||`<div class="empty">${V4('No stories match.','Mos hikoya topilmadi.','Ничего не найдено.','لا توجد قصص مطابقة.')}</div>`;
  $$('[data-s]',app).forEach(b=>b.onclick=()=>go('story',{id:b.dataset.s}))};
 $('#sq').oninput=e=>{ui.q=e.target.value;draw()};draw();
};
VIEWS.story=(app,{id})=>{
 const p=P();if(!p)return go('who',{},false,true);
 const s=STORIES.find(x=>x.id===id)||PROPHETS.find(x=>x.id===id);if(!s)return back();
 const set=isProphet(s)?'prophets':'muslims';
 const toList=()=>{(SES.ui.stories=SES.ui.stories||{q:''}).set=set;const t=HIST[HIST.length-1];if(t&&t.v==='stories')back();else go('stories',{},false,true)};
 if(kidHidden(p,id)){app.innerHTML=`<div class="empty">${V4('This story isn’t turned on for you yet. Ask a parent.','Bu hikoya siz uchun hali yoqilmagan. Ota-onangizdan soʻrang.','Этот рассказ для тебя пока не включён. Спроси у родителя.','هذه القصة غير مفعّلة لك بعد. اسأل أحد والديك.')}</div><p style="text-align:center"><button class="btn" id="tl">${V4('Back to stories','Hikoyalarga qaytish','К рассказам','العودة إلى القصص')}</button></p>`;$('#tl').onclick=toList;return}
 if(demoLim()&&!storyOrder(p,set).some(x=>x.id===id)){app.innerHTML=DEMO_NOTE()+`<p style="text-align:center"><button class="btn" id="tl">${V4('Back to stories','Hikoyalarga qaytish','К рассказам','العودة إلى القصص')}</button></p>`;$('#tl').onclick=toList;return}
 const lvs=levelsFor(p);const ui=SES.ui.story=SES.ui.story||{};ui.fs=ui.fs||p.storyFs||19;let lv=ui.lv&&lvs.includes(ui.lv)?ui.lv:lvs[lvs.length-1];
 const order=storyOrder(p,set),ix=order.findIndex(x=>x.id===id),prev=ix>0?order[ix-1]:null,next=ix>=0&&ix<order.length-1?order[ix+1]:null;
 // chapters (owner review, Dec 22 2026): chapter 1 = the biography above; later chapters are true, sourced events (STORYCH)
 const CH=(typeof STORYCH!=='undefined'&&STORYCH[s.id])||[];if(ui.chFor!==s.id){ui.chFor=s.id;ui.ch=0}
 const draw=()=>{const ch=Math.min(ui.ch||0,CH.length),C=ch?CH[ch-1]:null,txt=C?(C[lv]||C.young||''):(s[lv]||''),tk=C?'':talkOf(s,lv),rf=refOf(s),meta=metaLine(s),got=storyReadLv(p,s.id).includes(lv),t0=Date.now();let seen=false;
  app.innerHTML=`<article class="stpage"><div class="sthead">${meta?`<p class="small muted" style="margin:0">${meta}</p>`:''}<h1 style="margin:2px 0">${saw(esc(s.name))}</h1>${s.years?`<p class="muted" style="margin:0">${esc(s.years)}</p>`:''}${rf?`<p class="small" style="margin:0"><b>${V4('In the Quran:','Qurʼonda:','В Коране:','في القرآن:')}</b> ${esc(rf)}</p>`:''}${covImg(s,'cvb')}</div>
  ${isLittle(p)?`<div class="note" style="margin:10px 0">${V4('Read together with a grown-up.','Kattalar bilan birga oʻqing.','Читайте вместе со взрослым.','اقرأ مع شخص كبير.')}</div>`:''}
  ${lvs.length>1?`<div class="seg" style="margin:10px 0 12px">${lvs.map(l=>`<button data-l="${l}" class="${l===lv?'on':''}">${LT(SLV[l].n4,curLang())}${storyReadLv(p,s.id).includes(l)?' ✓':''}</button>`).join('')}</div>`:''}
  ${CH.length?`<div class="seg" style="margin:0 0 12px;flex-wrap:wrap">${[V4('Chapter 1','1-bob','Глава 1','الفصل 1'),...CH.map((c,i)=>(i+2)+'. '+c.t)].map((t,i)=>`<button data-ch="${i}" class="${i===ch?'on':''}">${esc(t)}</button>`).join('')}</div>`:''}${C?`<h2 style="margin:0 0 6px">${esc(C.t)}</h2>`:''}
  <div class="row" style="margin:10px 0 14px"><span class="tag lv">${words(txt)} ${V4('words','soʻz','слов','كلمة')} · ${readTime(txt,lv)}</span><span class="tag">${LT(SLV[lv].a4,curLang())}</span><span class="fsz"><button class="btn sm" id="fm" aria-label="${V4('Smaller text','Kichikroq matn','Мельче текст','خط أصغر')}">A−</button><button class="btn sm" id="fp" aria-label="${V4('Larger text','Kattaroq matn','Крупнее текст','خط أكبر')}">A+</button></span></div>
  <div class="story card" style="--fs:${ui.fs}px">${txt.split('\n\n').map(x=>`<p>${saw(esc(x))}</p>`).join('')}</div><div id="endm" style="height:1px"></div>
  ${C&&(C.src||[]).length?`<details class="note" style="margin-top:12px"><summary class="small"><b>${V4('Sources','Manbalar','Источники','المصادر')}</b></summary><ul class="small">${C.src.map(([t,u])=>`<li>${esc(t)} <span class="muted">${esc(u)}</span></li>`).join('')}</ul></details>`:''}
  ${tk?`<div class="note" style="margin-top:16px"><b>${V4('Talk about it:','Gaplashib koʻring:','Обсудите:','تحدّثوا عنها:')}</b> ${saw(esc(tk))}</div>`:''}
  <div class="sbar"><button class="btn pri" id="fin" ${got?'':'aria-disabled="true"'}>${got?'✓ '+V4('Read — well done!','Oʻqildi — barakalla!','Прочитано — молодец!','قُرئت — أحسنت!'):V4('I finished reading','Oʻqib tugatdim','Я дочитал(а)','أنهيت القراءة')}</button>${p.role==='child'&&!SES.parent?`<button class="likeb" id="lk" aria-pressed="${(p.liked||[]).includes(s.id)}"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M16 26s-10-6.2-10-13a5.5 5.5 0 0 1 10-3.1A5.5 5.5 0 0 1 26 13c0 6.8-10 13-10 13z"/></svg>${V4('I like it','Menga yoqdi','Мне нравится','أعجبتني')}</button>`:''}${ACT.storycheck?`<button class="btn" id="chk">${V4('Check yourself','Oʻzingizni tekshiring','Проверь себя','اختبر نفسك')}</button>`:''}</div>
  <p class="small muted" id="finh" style="margin:6px 0 0">${got?'':V4('Read all the way to the end first.','Avval oxirigacha oʻqing.','Сначала дочитай до конца.','اقرأ حتى النهاية أولًا.')}</p>
  <div class="sbar">${prev?`<button class="btn" id="pv">← ${V4('Previous','Oldingi','Назад','السابقة')}</button>`:''}<button class="btn" id="tl">${V4('Back to stories','Hikoyalarga qaytish','К рассказам','العودة إلى القصص')}</button><span class="grow"></span>${next?`<button class="btn ${got?'pri':''}" id="nx">${V4('Next story','Keyingi hikoya','Следующий рассказ','القصة التالية')} →</button>`:''}</div></article>`;
  $$('[data-l]',app).forEach(b=>b.onclick=()=>{lv=ui.lv=b.dataset.l;draw()});$$('[data-ch]',app).forEach(b=>b.onclick=()=>{ui.ch=+b.dataset.ch;draw();try{scrollTo({top:0})}catch(e){}});
  const fs=d=>{ui.fs=Math.max(15,Math.min(28,ui.fs+d));p.storyFs=ui.fs;save();$('.story',app).style.setProperty('--fs',ui.fs+'px')};
  $('#fm').onclick=()=>fs(-2);$('#fp').onclick=()=>fs(2);
  $('#tl').onclick=toList;if(prev)$('#pv').onclick=()=>go('story',{id:prev.id},false);if(next)$('#nx').onclick=()=>go('story',{id:next.id},false);
  if($('#lk'))$('#lk').onclick=()=>{p.liked=p.liked||[];const on=!p.liked.includes(s.id);p.liked=on?[...p.liked,s.id]:p.liked.filter(x=>x!==s.id);save();$('#lk').setAttribute('aria-pressed',on)};
  if($('#chk'))$('#chk').onclick=()=>openAct('storycheck',{story:s.id,lv});
  const fin=$('#fin'),endm=$('#endm');
  const mark=()=>{if(seen)return;seen=true;if(!got){fin.removeAttribute('aria-disabled');$('#finh').textContent=''}};
  if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>{if(!endm.isConnected)return io.disconnect();if(es.some(e=>e.isIntersecting)){mark();io.disconnect()}});io.observe(endm)}else mark();
  fin.onclick=()=>{if(got){toast(V4('You already got a star for this level.','Bu daraja uchun yulduzcha olgansiz.','За этот уровень звезда уже есть.','حصلت على نجمة لهذا المستوى من قبل.'));return}
   if(!seen){toast(V4('Read all the way to the end first.','Avval oxirigacha oʻqing.','Сначала дочитай до конца.','اقرأ حتى النهاية أولًا.'));endm.scrollIntoView({behavior:'smooth',block:'end'});return}
   const minS=Math.min(20,words(txt)/SLV[lv].wpm*60*.25);if((Date.now()-t0)/1000<minS){toast(V4('Take your time — read it all first.','Shoshilmang — avval hammasini oʻqing.','Не спеши — сначала прочитай всё.','على مهلك، اقرأها كلها أولًا.'));return}
   p.storyRead=p.storyRead||{};(p.storyRead[s.id]=p.storyRead[s.id]||[]).push(lv);try{hwHook(p,'story',s.id)}catch(e){}
   const r=rec(p);r.storyDone=r.storyDone||[];if(!r.storyDone.includes(s.id)){r.storyDone.push(s.id);r.stories++}
   award(p,1);missionMark(p,'stories');save();sfx('win');toast(V4('+1 star for reading!','Oʻqiganingiz uchun +1 yulduzcha!','+1 звезда за чтение!','+1 نجمة للقراءة!'));draw()};
 };
 draw();
};

// ---------- Toy Goals (child side) ----------
const money=c=>'$'+(c/100).toFixed(2);
const needStars=(p,c)=>Math.ceil(c*p.rate/100);
function starJar(frac){frac=Math.max(0,Math.min(1,frac||0));const top=34,bot=140,h=(bot-top)*frac,y=bot-h;
 const st=(x,yy,r)=>`<path transform="translate(${x} ${yy}) scale(${r/12})" d="M0-11l3.2 6.6 7.3 1-5.3 5.1 1.3 7.2L0 5.5l-6.5 3.4 1.3-7.2-5.3-5.1 7.3-1z"/>`;
 const stars=[[40,128],[62,124],[84,129],[50,110],[73,108],[38,92],[61,90],[85,94],[48,74],[72,72],[60,56],[40,58],[84,57]].filter(([,yy])=>yy>y+6);
 return `<svg viewBox="0 0 120 150" role="img" aria-label="${Math.round(frac*100)}%"><defs><clipPath id="jc"><path d="M24 34h72v96a12 12 0 0 1-12 12H36a12 12 0 0 1-12-12z"/></clipPath></defs>
 <rect x="30" y="10" width="60" height="16" rx="5" fill="var(--brass)" opacity=".85"/><g clip-path="url(#jc)"><rect x="20" y="${y}" width="80" height="${h+4}" fill="var(--brass)" opacity=".28"/><g fill="var(--brass)">${stars.map(([x,yy])=>st(x,yy,9)).join('')}</g></g>
 <path d="M24 34h72v96a12 12 0 0 1-12 12H36a12 12 0 0 1-12-12z" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><path d="M28 28h64v6H28z" fill="var(--ink)" opacity=".2"/></svg>`}
VIEWS.goals=app=>{
 const p=P();if(!p)return go('who',{},false,true);
 if(p.role==='parent'){app.innerHTML=`<h1>Toy Goals</h1><p class="muted">Children suggest a toy; you approve the exact toy and price and choose how many stars each dollar costs.</p><button class="btn pri" id="pg">Manage toy goals</button>`;$('#pg').onclick=()=>SES.parent?go('p-goals'):go('pin',{to:'p-goals'});return}
 if(!p.goalsOn){app.innerHTML=`<div class="empty">${V4('Goals are turned off for this profile.','Bu profil uchun maqsadlar oʻchirilgan.','Цели для этого профиля выключены.','الأهداف متوقفة لهذا الملف.')}</div>`;return}
 const g=p.goal,teen=teenP(p),pre=isPreReader(p),lg=curLang();
 const title=teen?V4('My Goals','Maqsadlarim','Мои цели','أهدافي'):V4('My Toy Goal','Oʻyinchoq maqsadim','Моя цель — игрушка','هدفي: لعبة');
 const need=g&&g.status==='approved'?(typeof goalNeed==='function'?goalNeed(p,g):(g.need||needStars(p,g.cents))):0,left=Math.max(0,need-p.stars);
 const status=!g?V4('Choose something you would like, and save stars for it. A parent says yes first.','Oʻzingiz xohlagan narsani tanlang va unga yulduzcha yigʻing. Avval ota-ona rozi boʻladi.','Выбери, что тебе хочется, и копи на это звёзды. Сначала родитель скажет «да».','اختر شيئًا تحبه واجمع له النجوم. أحد والديك يوافق أولًا.')
  :g.status==='approved'?(left===0?V4('You reached your goal! Show a parent.','Maqsadingizga yetdingiz! Ota-onangizga koʻrsating.','Ты достиг(ла) цели! Покажи родителю.','وصلت إلى هدفك! أخبر أحد والديك.'):V4(`You have ${p.stars} stars. You need ${need}. Only ${left} more to go!`,`Sizda ${p.stars} yulduzcha bor. ${need} kerak. Yana ${left} ta qoldi!`,`У тебя ${p.stars} звёзд. Нужно ${need}. Осталось ${left}!`,`لديك ${p.stars} نجمة. تحتاج ${need}. بقي ${left} فقط!`))
  :g.status==='declined'?V4('A parent said not this time. You can choose something else.','Ota-ona bu safar yoʻq dedi. Boshqa narsa tanlashingiz mumkin.','Родитель сказал: не в этот раз. Можно выбрать другое.','قال أحد والديك: ليس هذه المرة. يمكنك اختيار شيء آخر.')
  :V4('Waiting for a parent to say yes.','Ota-onaning roziligini kutmoqda.','Ждём, когда родитель скажет «да».','بانتظار موافقة أحد والديك.');
 const rtm=V4('Read it to me','Menga oʻqib bering','Прочитай мне','اقرأ لي');
 const earn=[['play',V4('Play & learn','Oʻyna va oʻrgan','Играй и учись','العب وتعلّم')],['stories',V4('Read a story','Hikoya oʻqi','Прочитай рассказ','اقرأ قصة')],...(p.quranOK?[['quran',V4('Quran practice','Qurʼon mashqi','Занятие Кораном','تدريب القرآن')]]:[])];
 app.innerHTML=`<h1>${title}</h1>
 <div class="card"><div class="jarw">${starJar(need?p.stars/need:0)}<div style="flex:1;min-width:200px">
  ${g?`<p class="small muted" style="margin:0">${g.status==='approved'?V4('Approved goal','Tasdiqlangan maqsad','Одобренная цель','هدف موافق عليه'):g.status==='declined'?V4('Not this time','Bu safar emas','Не в этот раз','ليس هذه المرة'):V4('Waiting for a parent','Ota-onani kutmoqda','Ждёт родителя','بانتظار أحد الوالدين')}</p><h2 style="margin:4px 0">${esc(g.toy)}</h2><p style="margin:0 0 8px">${money(g.cents)}</p>`:''}
  ${!g&&p.goalMsg&&typeof GOAL_REASONS!=='undefined'&&GOAL_REASONS[p.goalMsg.reason]?`<p class="note" style="margin:0 0 8px"${langAttr()}>${p.goalMsg.toy?`<b>${esc(p.goalMsg.toy)}</b> — `:''}${esc(L4(GOAL_REASONS[p.goalMsg.reason]))}</p>`:''}<p id="gst" style="font-weight:700;margin:0 0 8px">${esc(status)}</p>${p.sadaqah?`<p class="small" style="margin:0 0 8px"${langAttr()}>${esc(L4({en:'Sadaqah jar',uz:'Sadaqa xumchasi',ru:'Копилка садаки',ar:'جرّة الصدقة'}))}: <b>${p.sjar||0}</b> ★</p>`:''}${g&&g.reason?`<p class="small muted">${esc(g.reason)}</p>`:''}${sayBtn(status,lg,rtm)}
  ${g&&g.status==='approved'?`<div class="kv"><div><b>${p.stars.toLocaleString()}</b><span>${V4('Stars now','Hozirgi yulduzchalar','Звёзд сейчас','النجوم الآن')}</span></div><div><b>${need.toLocaleString()}</b><span>${V4('Stars needed','Kerakli yulduzchalar','Нужно звёзд','النجوم المطلوبة')}</span></div><div><b>${left.toLocaleString()}</b><span>${V4('Stars to go','Qolgan yulduzchalar','Осталось','المتبقي')}</span></div></div>`:''}
  ${g?`<button class="btn" id="ch" style="margin-top:8px">${V4('Change my goal','Maqsadni oʻzgartirish','Изменить цель','غيّر هدفي')}</button>`:''}</div></div></div>
 <div class="sec"><h2>${V4('How to earn stars','Yulduzchani qanday olish mumkin','Как получить звёзды','كيف تكسب النجوم')}</h2>${sayBtn(V4('Earn stars by finishing games and lessons, by reading stories to the end, and by Quran practice.','Oʻyin va darslarni tugatib, hikoyalarni oxirigacha oʻqib va Qurʼon mashqi bilan yulduzcha olasiz.','Звёзды дают за пройденные игры и уроки, дочитанные рассказы и занятия Кораном.','تكسب النجوم بإنهاء الألعاب والدروس، وقراءة القصص حتى النهاية، وتدريب القرآن.'),lg,rtm)}</div>
 <div class="earn">${earn.map(([t,l])=>`<button data-go="${t}">${l} →</button>`).join('')}</div>
 <form class="card" id="gf" style="margin-top:14px;${g&&g.status!=='declined'?'display:none':''}"><h3>${teen?V4('Suggest a goal','Maqsad taklif qilish','Предложить цель','اقترح هدفًا'):V4('Suggest a toy','Oʻyinchoq taklif qilish','Предложить игрушку','اقترح لعبة')}</h3>
 <label for="gt">${teen?V4('What would you like?','Nimani xohlaysiz?','Что ты хочешь?','ماذا تريد؟'):V4('Toy name','Oʻyinchoq nomi','Название игрушки','اسم اللعبة')}</label><input type="text" id="gt" required maxlength="80">
 <label for="gp">${V4('Price ($)','Narxi ($)','Цена ($)','السعر ($)')}</label><input type="number" id="gp" min="1" max="10000" step="0.01" required>
 <p class="small muted">${pre?V4('Ask a grown-up to type it with you.','Kattalardan siz bilan yozishni soʻrang.','Попроси взрослого написать вместе с тобой.','اطلب من شخص كبير أن يكتب معك.')+' ':''}${V4('Ask a parent to look for ideas with you. Changing the goal or price needs a parent’s approval again.','Gʻoyalarni ota-onangiz bilan birga qidiring. Maqsad yoki narxni oʻzgartirish uchun yana ota-ona roziligi kerak.','Ищите идеи вместе с родителем. Если поменять цель или цену, родитель снова должен одобрить.','ابحث عن أفكار مع أحد والديك. تغيير الهدف أو السعر يحتاج موافقة جديدة.')}</p>
 <div class="fb bad" id="gm"></div><button class="btn pri">${V4('Send to parent','Ota-onaga yuborish','Отправить родителю','أرسل إلى والديك')}</button></form>`;
 $$('[data-go]',app).forEach(b=>b.onclick=()=>go(b.dataset.go,{},false,true));
 if($('#ch'))$('#ch').onclick=()=>{$('#gf').style.display='';$('#ch').remove();$('#gt').focus()};
 $('#gf').onsubmit=e=>{e.preventDefault();const nm=$('#gt').value.trim(),v=parseFloat($('#gp').value),cents=Math.round(v*100);
  if(!nm){$('#gm').textContent=V4('Please write what you would like.','Iltimos, nimani xohlashingizni yozing.','Напиши, что ты хочешь.','اكتب ما تريده من فضلك.');return}
  if(!(cents>=100&&cents<=1000000)){$('#gm').textContent=V4('Please enter a price from $1 to $10,000.','Narxni $1 dan $10 000 gacha kiriting.','Введи цену от $1 до $10 000.','أدخل سعرًا من 1 إلى 10000 دولار.');return}
  p.goal={toy:nm,cents,status:'pending'};save();toast(V4('Sent to your parent','Ota-onangizga yuborildi','Отправлено родителю','أُرسل إلى والديك'));VIEWS.goals(app)};
 if(pre&&!p.muted&&CUR&&CUR.v==='goals')setTimeout(()=>{if($('#gst')&&$('#gst').isConnected)say(status,lg)},400);
};

// ---------- Sign-up ----------
const SETUP_T={
 hi:{en:'Welcome to AFIA Kids',uz:'AFIA Kids ilovasiga xush kelibsiz',ru:'Добро пожаловать в AFIA Kids',ar:'مرحبًا بكم في AFIA Kids'},
 intro:{en:'Games, school practice, Quran memorization and stories for your children. Sign up in one minute: your name, a PIN, and your children. No email needed.',uz:'Farzandlaringiz uchun oʻyinlar, maktab mashqlari, Qurʼon yodlash va hikoyalar. Bir daqiqada roʻyxatdan oʻting: ismingiz, PIN va farzandlaringiz. Email kerak emas.',ru:'Игры, школьные занятия, заучивание Корана и рассказы для ваших детей. Регистрация за минуту: ваше имя, PIN и дети. Email не нужен.',ar:'ألعاب وتمارين مدرسية وحفظ القرآن وقصص لأطفالك. سجّل في دقيقة: اسمك ورمز PIN وأطفالك. لا حاجة لبريد إلكتروني.'},
 prom:{en:'No ads|No music|No microphone|Works offline',uz:'Reklama yoʻq|Musiqa yoʻq|Mikrofon yoʻq|Internetsiz ishlaydi',ru:'Без рекламы|Без музыки|Без микрофона|Работает без интернета',ar:'بلا إعلانات|بلا موسيقى|بلا ميكروفون|يعمل بدون إنترنت'},
 price:{en:'Free for children and parents. Only schools pay.',uz:'Bolalar va ota-onalar uchun bepul. Faqat maktablar toʻlaydi.',ru:'Бесплатно для детей и родителей. Платят только школы.',ar:'مجاني للأطفال والآباء. المدارس فقط تدفع.'},
 lang:{en:'Language',uz:'Til',ru:'Язык',ar:'اللغة'},
 langh:{en:'Used for you and your children. You can change it for each child later.',uz:'Siz va farzandlaringiz uchun. Keyin har bir farzand uchun oʻzgartirish mumkin.',ru:'Для вас и детей. Позже можно изменить для каждого ребёнка.',ar:'للغتك ولغة أطفالك. يمكن تغييرها لكل طفل لاحقًا.'},
 parent:{en:'Parent',uz:'Ota-ona',ru:'Родитель',ar:'وليّ الأمر'},
 name:{en:'Your name',uz:'Ismingiz',ru:'Ваше имя',ar:'اسمك'},
 pin:{en:'Parent PIN (6 digits)',uz:'Ota-ona PIN (6 raqam)',ru:'PIN родителя (6 цифр)',ar:'رمز PIN للوالدين (6 أرقام)'},
 pin2:{en:'Repeat PIN',uz:'PIN ni takrorlang',ru:'Повторите PIN',ar:'أعد كتابة الرمز'},
 pinh:{en:'Choose 6 digits. The PIN keeps Parent Tools away from the children.',uz:'6 ta raqam tanlang. PIN ota-ona sozlamalarini bolalardan himoya qiladi.',ru:'Выберите 6 цифр. PIN закрывает родительские настройки от детей.',ar:'اختر 6 أرقام. يحمي الرمز أدوات الوالدين من الأطفال.'},
 kids:{en:'Children',uz:'Farzandlar',ru:'Дети',ar:'الأطفال'},
 kn:{en:'Child’s name',uz:'Farzand ismi',ru:'Имя ребёнка',ar:'اسم الطفل'},
 age:{en:'Age',uz:'Yoshi',ru:'Возраст',ar:'العمر'},
 add:{en:'+ Add another child',uz:'+ Yana farzand qoʻshish',ru:'+ Добавить ребёнка',ar:'+ أضف طفلًا آخر'},
 grade:{en:'We suggest a school grade from each age. You can change grade, language and approvals later in Parent Tools.',uz:'Yoshiga qarab sinf taklif qilamiz. Sinf, til va ruxsatlarni keyin ota-ona sozlamalarida oʻzgartirasiz.',ru:'Класс подбирается по возрасту. Класс, язык и разрешения можно изменить в родительских настройках.',ar:'نقترح صفًا دراسيًا حسب العمر. يمكنك تغيير الصف واللغة والموافقات لاحقًا من أدوات الوالدين.'},
 st:{en:'<b>Screen-time guidance:</b> the American Academy of Pediatrics and the World Health Organization advise no screens before about 18 months–2 years (except video calls), and about 1 hour a day of good-quality content for ages 2–5, ideally with a parent.',uz:'<b>Ekran vaqti boʻyicha tavsiya:</b> Amerika Pediatriya Akademiyasi va Jahon sogʻliqni saqlash tashkiloti taxminan 18 oydan 2 yoshgacha ekransiz (video qoʻngʻiroqlardan tashqari), 2–5 yoshda esa kuniga taxminan 1 soat sifatli kontentni, iloji boʻlsa ota-ona bilan, tavsiya qiladi.',ru:'<b>Об экранном времени:</b> Американская академия педиатрии и ВОЗ советуют не давать экраны примерно до 18 месяцев–2 лет (кроме видеозвонков), а в 2–5 лет — около 1 часа в день качественного контента, лучше вместе с родителем.',ar:'<b>إرشادات وقت الشاشة:</b> توصي الأكاديمية الأمريكية لطب الأطفال ومنظمة الصحة العالمية بعدم استخدام الشاشات قبل نحو 18 شهرًا إلى سنتين (عدا مكالمات الفيديو)، ونحو ساعة يوميًا من المحتوى الجيد للأعمار 2–5، ويُفضَّل مع أحد الوالدين.'},
 lim:{en:'Limit children under 6 to 60 minutes a day (you can change this later)',uz:'6 yoshgacha bolalarga kuniga 60 daqiqa (keyin oʻzgartirish mumkin)',ru:'Ограничить детей до 6 лет 60 минутами в день (можно изменить позже)',ar:'حدّ الأطفال دون 6 سنوات بـ60 دقيقة يوميًا (يمكن تغييره لاحقًا)'},
 qso:{en:'Show Quran practice (you choose the surahs later)',uz:'Qurʼon mashqini koʻrsatish (suralarni keyin tanlaysiz)',ru:'Показывать занятия Кораном (суры вы выберете позже)',ar:'إظهار تدريب القرآن (تختار السور لاحقًا)'},
 qsu:{en:'Children under 5 start with Quran practice off. You can turn it on for them in Parent Tools → Quran.',uz:'5 yoshgacha bolalarda Qurʼon mashqi oʻchiq boshlanadi. Uni ota-ona sozlamalari → Qurʼon boʻlimida yoqasiz.',ru:'У детей до 5 лет занятия Кораном сначала выключены. Включить можно в родительских настройках → Коран.',ar:'يبدأ الأطفال دون 5 سنوات وتدريب القرآن متوقف. يمكنك تفعيله من أدوات الوالدين ← القرآن.'},
 sto:{en:'Show stories of the Prophets and great Muslims (you can hide single stories later)',uz:'Paygʻambarlar va buyuk musulmonlar hikoyalarini koʻrsatish (alohida hikoyalarni keyin yashirasiz)',ru:'Показывать истории пророков и великих мусульман (отдельные можно скрыть позже)',ar:'إظهار قصص الأنبياء وعظماء المسلمين (يمكن إخفاء قصص معينة لاحقًا)'},
 create:{en:'Create my family',uz:'Oilamni yaratish',ru:'Создать мою семью',ar:'أنشئ عائلتي'},
 demo:{en:'Just look around with a sample family',uz:'Namuna oila bilan koʻrib chiqish',ru:'Просто посмотреть на примере семьи',ar:'تجوّل مع عائلة تجريبية'},
 rs:{en:'I already have a family → restore from backup',uz:'Oilam bor → zaxira nusxadan tiklash',ru:'У меня уже есть семья → восстановить из резервной копии',ar:'لدي عائلة بالفعل ← استعادة من نسخة احتياطية'},
 rsh:{en:'Paste the backup code from Parent Tools → Settings, or choose the backup file. This replaces what is on this device.',uz:'Ota-ona sozlamalari → Sozlamalardagi zaxira kodini joylashtiring yoki zaxira faylini tanlang. Bu qurilmadagi maʼlumot almashtiriladi.',ru:'Вставьте код резервной копии из Родительские настройки → Настройки или выберите файл. Данные на этом устройстве будут заменены.',ar:'الصق رمز النسخة الاحتياطية من أدوات الوالدين ← الإعدادات، أو اختر الملف. سيستبدل هذا ما على الجهاز.'},
 rs1:{en:'Restore from code',uz:'Koddan tiklash',ru:'Восстановить из кода',ar:'استعادة من الرمز'},
 rsf:{en:'Choose backup file',uz:'Zaxira faylini tanlash',ru:'Выбрать файл',ar:'اختر ملف النسخة'},
 rsok:{en:'Restored!',uz:'Tiklandi!',ru:'Восстановлено!',ar:'تمت الاستعادة!'},
 rspin:{en:'This backup has no parent PIN. Type a new 6-digit PIN in both PIN boxes above, then restore again.',uz:'Bu zaxirada ota-ona PIN kodi yoʻq. Yuqoridagi ikkala PIN maydoniga yangi 6 xonali PIN yozing, soʻng qayta tiklang.',ru:'В этой копии нет родительского PIN. Введите новый PIN из 6 цифр в оба поля выше и восстановите снова.',ar:'لا تحتوي هذه النسخة على رمز الوالدين. اكتب رمزًا جديدًا من 6 أرقام في الخانتين أعلاه، ثم استعد مرة أخرى.'},
 rsbad:{en:'That doesn’t look like a backup from this app.',uz:'Bu ushbu ilovaning zaxira nusxasiga oʻxshamaydi.',ru:'Это не похоже на резервную копию этого приложения.',ar:'لا يبدو هذا نسخة احتياطية من هذا التطبيق.'},
 priv:{en:'Your family is saved on this device. When you use the app inside Claude while signed in, it is also saved in your private Claude storage, so it syncs to your other devices. We don’t ask for email addresses.',uz:'Oilangiz shu qurilmada saqlanadi. Ilovani Claude ichida tizimga kirgan holda ishlatsangiz, u shaxsiy Claude xotirangizda ham saqlanadi va boshqa qurilmalaringiz bilan sinxronlanadi. Email soʻramaymiz.',ru:'Семья сохраняется на этом устройстве. Если вы пользуетесь приложением внутри Claude и вошли в аккаунт, данные также сохраняются в вашем личном хранилище Claude и синхронизируются с другими устройствами. Email мы не спрашиваем.',ar:'تُحفظ عائلتك على هذا الجهاز. وعند استخدام التطبيق داخل Claude مع تسجيل الدخول، تُحفظ أيضًا في مساحة Claude الخاصة بك وتتزامن مع أجهزتك الأخرى. لا نطلب بريدًا إلكترونيًا.'},
 e1:{en:'Please enter your name.',uz:'Ismingizni kiriting.',ru:'Введите ваше имя.',ar:'أدخل اسمك من فضلك.'},
 e2:{en:'The PIN must be exactly 6 digits.',uz:'PIN aynan 6 raqamdan iborat boʻlishi kerak.',ru:'PIN должен состоять ровно из 6 цифр.',ar:'يجب أن يتكون الرمز من 6 أرقام بالضبط.'},
 e3:{en:'The two PINs don’t match.',uz:'Ikkala PIN mos emas.',ru:'PIN-коды не совпадают.',ar:'الرمزان غير متطابقين.'},
 e4:{en:'Add at least one child.',uz:'Kamida bitta farzand qoʻshing.',ru:'Добавьте хотя бы одного ребёнка.',ar:'أضف طفلًا واحدًا على الأقل.'},
 e5:{en:'Each child needs a whole-number age between 2 and 18.',uz:'Har bir farzand yoshi 2 dan 18 gacha butun son boʻlishi kerak.',ru:'Возраст каждого ребёнка — целое число от 2 до 18.',ar:'يحتاج كل طفل إلى عمر بعدد صحيح بين 2 و18.'},
 e6:{en:'Each child with an age needs a name.',uz:'Yoshi yozilgan har bir farzandga ism kerak.',ru:'Укажите имя для каждого ребёнка с возрастом.',ar:'كل طفل له عمر يحتاج إلى اسم.'},
 ready:{en:'Your family is ready!',uz:'Oilangiz tayyor!',ru:'Ваша семья готова!',ar:'عائلتك جاهزة!'},
 rm:{en:'remove',uz:'oʻchirish',ru:'удалить',ar:'إزالة'}};
VIEWS.setup=(app,prm)=>{
 SES.pid=null;SES.parent=false;updTop();
 const su=SES.ui.setup=SES.ui.setup||{lang:'en',lim:true,qso:true,sto:true,pn:'',p1:'',p2:''};
 const kidsF=SES.ui.setupKids=SES.ui.setupKids||[{name:'',age:''}];
 const T=k=>LT(SETUP_T[k],su.lang);
 const keep=()=>{['pn','p1','p2'].forEach(i=>{if($('#'+i))su[i]=$('#'+i).value});['lim','qso','sto'].forEach(i=>{if($('#'+i))su[i]=$('#'+i).checked})};
 const draw=()=>{const ar=su.lang==='ar';
 app.innerHTML=`<div style="max-width:620px;margin:0 auto" ${ar?'dir="rtl" lang="ar"':`lang="${su.lang}"`}><h1>${T('hi')}</h1><p class="muted">${T('intro')}</p><ul class="prom" style="list-style:none;padding:0;margin:10px 0 4px;display:flex;flex-wrap:wrap;gap:8px">${T('prom').split('|').map(x=>`<li style="background:var(--soft);border:1px solid var(--line);border-radius:999px;padding:6px 14px;font-weight:800">✓ ${esc(x)}</li>`).join('')}</ul><p style="font-weight:800;margin:6px 0 14px">${T('price')}</p>
 <form class="card" id="sf"><h3 style="margin-top:0">${T('lang')}</h3><div class="seg lgseg" role="group">${Object.entries(LANGS).map(([c,n])=>`<button type="button" data-lg="${c}" class="${c===su.lang?'on':''}" lang="${c}">${n}</button>`).join('')}</div><p class="small muted">${T('langh')}</p>
 <h3 style="margin-top:18px">${T('parent')}</h3><div class="two"><div><label for="pn">${T('name')}</label><input type="text" id="pn" maxlength="30" required autocomplete="off" value="${esc(su.pn)}"></div><input type="hidden" id="pa" value="35">
 <div><label for="p1">${T('pin')}</label><input type="password" inputmode="numeric" id="p1" maxlength="6" pattern="[0-9]{6}" required value="${esc(su.p1)}"></div><div><label for="p2">${T('pin2')}</label><input type="password" inputmode="numeric" id="p2" maxlength="6" pattern="[0-9]{6}" required value="${esc(su.p2)}"></div></div>
 <p class="small muted">${T('pinh')}</p>
 <h3 style="margin-top:18px">${T('kids')}</h3><div id="kl">${kidsF.map((k,i)=>`<div class="two" style="align-items:end;margin-bottom:6px"><div><label for="kn${i}">${T('kn')}</label><input type="text" id="kn${i}" data-kn="${i}" value="${esc(k.name)}" maxlength="30"></div><div style="display:flex;gap:8px;align-items:end"><div style="flex:1"><label for="ka${i}">${T('age')}</label><input type="number" id="ka${i}" data-ka="${i}" min="2" max="18" step="1" inputmode="numeric" value="${esc(k.age)}"></div>${kidsF.length>1?`<button type="button" class="btn sm" data-rk="${i}" aria-label="${T('rm')}">✕</button>`:''}</div></div>`).join('')}</div>
 ${kidsF.length<8?`<button type="button" class="btn sm" id="ak">${T('add')}</button>`:''}
 <p class="small muted">${T('grade')}</p>
 <div class="note" id="hn" style="margin:10px 0;display:none">${T('st')}</div>
 <label class="chk" id="hl" style="display:none"><input type="checkbox" id="lim" ${su.lim?'checked':''}> ${T('lim')}</label>
 <label class="chk"><input type="checkbox" id="qso" ${su.qso?'checked':''}> ${T('qso')}</label>
 <p class="small muted" id="qsu" style="margin:0 0 6px 30px;display:none">${T('qsu')}</p>
 <label class="chk"><input type="checkbox" id="sto" ${su.sto?'checked':''}> ${T('sto')}</label>
 <div class="fb bad" id="sm" aria-live="polite"></div><button class="btn pri" style="width:100%">${T('create')}</button></form>
 <details class="card" id="rsd" style="margin-top:14px"><summary style="font-weight:800;cursor:pointer;min-height:44px;display:flex;align-items:center">${T('rs')}</summary><p class="small muted">${T('rsh')}</p><textarea id="rc" rows="3" dir="ltr"></textarea><div class="row" style="margin-top:8px"><button type="button" class="btn sm pri" id="rs1">${T('rs1')}</button><label class="btn sm" style="margin:0">${T('rsf')}<input type="file" id="rf" accept=".json,.txt,application/json,text/plain" hidden></label></div><div class="fb" id="rm" aria-live="polite"></div></details>
 ${prm.fromDemo?'':`<p style="text-align:center;margin-top:14px"><button class="btn" id="demo">${T('demo')}</button></p>`}
 <p class="small muted" style="text-align:center">${T('priv')}</p></div>`;
 const hv=()=>{const ks=kidsF.filter(k=>+k.age);$('#hn').style.display=ks.some(k=>+k.age<6)?'':'none';$('#hl').style.display=ks.some(k=>+k.age<6)?'flex':'none';$('#qsu').style.display=ks.some(k=>+k.age<5)?'':'none'};
 $$('[data-kn]',app).forEach(i=>i.oninput=()=>kidsF[i.dataset.kn].name=i.value);$$('[data-ka]',app).forEach(i=>i.oninput=()=>{kidsF[i.dataset.ka].age=i.value;hv()});hv();
 $$('[data-lg]',app).forEach(b=>b.onclick=()=>{keep();su.lang=b.dataset.lg;draw()});
 $$('[data-rk]',app).forEach(b=>b.onclick=()=>{keep();kidsF.splice(+b.dataset.rk,1);draw()});
 if($('#ak'))$('#ak').onclick=()=>{if(kidsF.length<8){keep();kidsF.push({name:'',age:''});draw();const n=$('#kn'+(kidsF.length-1));if(n)n.focus()}};
 if($('#demo'))$('#demo').onclick=()=>{S=seed();save();go('who',{},false,true)};
 if($('#demo')&&!$('#testfam')){const b=document.createElement('button');b.id='testfam';b.className='btn';b.textContent='Load test family (one child for every age 2–18)';$('#demo').after(b);b.onclick=()=>{S=seedTest();save();go('who',{},false,true)}}
 const restore=txt=>{const m=$('#rm');try{txt=(txt||'').trim();let data=parseBackup(txt);if(!data){data=JSON.parse(txt);if(!data||!Array.isArray(data.profiles)||!data.profiles.length)throw 0;data.days=data.days||{}}
   if(!/^\d{4,12}$/.test(String(data.pin||''))){keep();const a=su.p1,b=su.p2;if(!/^\d{6}$/.test(a)||a!==b){m.className='fb bad';m.textContent=T('rspin');const p=$('#p1');if(p){p.scrollIntoView({block:'center'});p.focus()}return}data.pin=a}
   data.pin=String(data.pin);data.fails=0;data.lockUntil=0;data.lockN=0;delete data.demo;S=data;save();m.className='fb ok';m.textContent=T('rsok');SES.ui={};SES.pid=null;SES.parent=false;setTimeout(()=>go('who',{},false,true),700)}catch(e){m.className='fb bad';m.textContent=T('rsbad')}};
 $('#rs1').onclick=()=>restore($('#rc').value);$('#rf').onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>restore(rd.result);rd.readAsText(f)};
 $('#sf').onsubmit=e=>{e.preventDefault();keep();const m=$('#sm');const pn=su.pn.trim(),a=su.p1,b=su.p2;
  if(!pn){m.textContent=T('e1');return}if(!/^\d{6}$/.test(a)){m.textContent=T('e2');return}if(a!==b){m.textContent=T('e3');return}
  if(kidsF.some(k=>!k.name.trim()&&String(k.age).trim())){m.textContent=T('e6');return}
  const ks=kidsF.filter(k=>k.name.trim());if(!ks.length){m.textContent=T('e4');return}if(ks.some(k=>!(Number.isInteger(+k.age)&&+k.age>=2&&+k.age<=18))){m.textContent=T('e5');return}
  try{localStorage.removeItem(KEY)}catch(e){}
  const L=su.lang;S={pin:a,fails:0,lockUntil:0,days:{},profiles:[mkProfile(pn,+$('#pa').value||35,13,L,'parent'),...ks.map(k=>{const c=mkProfile(k.name.trim(),+k.age,suggestGrade(+k.age),L,'child');if(su.lim&&c.age<6)c.cap=60;c.quranOK=su.qso&&c.age>=5;if(!su.sto)c.storyOff=[...STORIES,...PROPHETS].map(x=>x.id);return c})]};
  SES.ui={};save();toast(T('ready'));go('who',{},false,true)}};
 draw();
};
// ---------- feedback (copy and send) ----------
VIEWS.feedback=app=>{
 app.innerHTML=`<div style="max-width:620px;margin:0 auto"><h1>Send feedback</h1><p class="muted">Tell us what your family liked, what was confusing, or what you’d like added. When you’re done, copy it and send it to the person who shared this link.</p>
 <form class="card" id="ff"><label>How was it overall?</label><div class="seg" id="rt">${['Loved it','Good','Okay','Needs work'].map(x=>`<button type="button" data-r="${x}">${x}</button>`).join('')}</div>
 <label for="fa">Which part is this about?</label><select id="fa"><option>General</option><option>Games</option><option>Action games</option><option>Lessons & quizzes</option><option>Quran</option><option>Stories</option><option>Toy goals</option><option>Parent tools & reports</option><option>A bug or something broken</option></select>
 <label for="ft">Your feedback</label><textarea id="ft" rows="6" maxlength="3000" required placeholder="What worked, what didn’t, ideas…"></textarea>
 <label for="fk">Your children’s ages (optional)</label><input type="text" id="fk" maxlength="40" placeholder="e.g. 6 and 10">
 <label for="fn">Name or contact, if you’d like a reply (optional)</label><input type="text" id="fn" maxlength="80">
 <div class="fb" id="fm"></div><button class="btn pri" style="width:100%">Prepare my feedback</button></form>
 <div id="fx"></div></div>`;
 let rating='';$$('#rt button',app).forEach(b=>b.onclick=()=>{rating=b.dataset.r;$$('#rt button',app).forEach(x=>x.classList.toggle('on',x===b))});
 $('#ff').onsubmit=e=>{e.preventDefault();const m=$('#fm');const entry={at:new Date().toISOString(),rating,area:$('#fa').value,text:$('#ft').value.trim(),kids:$('#fk').value.trim(),contact:$('#fn').value.trim(),ua:navigator.userAgent.slice(0,120)};
  if(!entry.text){m.className='fb bad';m.textContent='Please write a little feedback first.';return}
  const t=`AFIA Kids feedback\nRating: ${entry.rating||'-'}\nArea: ${entry.area}\nKids' ages: ${entry.kids||'-'}\nFrom: ${entry.contact||'-'}\n\n${entry.text}`;
  m.className='fb ok';m.textContent='Almost done — copy your feedback and send it to the person who shared this link with you (text, WhatsApp or email).';
  $('#fx').innerHTML=`<textarea id="fc" rows="7" readonly style="margin-top:10px">${esc(t)}</textarea><button class="btn pri" id="fcb" style="margin-top:8px">Copy feedback</button>`;
  $('#fcb').onclick=async()=>{try{await navigator.clipboard.writeText($('#fc').value);toast('Copied — now paste it in a message')}catch(e){$('#fc').select();toast('Select the text and copy it')}}};
};

