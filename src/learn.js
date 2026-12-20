// ================= DUAS, LETTERS, TIMES TABLES, CLOCK, CALENDAR, MAP =================
// shared strings + a small "tap reads & selects, Submit grades" question engine used by the activities below
const LR_T={read:{en:'Read it to me',uz:'Oʻqib ber',ru:'Прочитай мне',ar:'اقرأ لي'},submit:{en:'Submit',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'},next:{en:'Next',uz:'Keyingisi',ru:'Дальше',ar:'التالي'},
 good:{en:'Great job!',uz:'Barakalla!',ru:'Молодец!',ar:'ممتاز!'},again:{en:'Not this one. Try again!',uz:'Bu emas. Yana urinib koʻring!',ru:'Не этот. Попробуй ещё!',ar:'ليس هذا. حاول مرة أخرى!'},
 right:{en:'The answer is:',uz:'Toʻgʻri javob:',ru:'Правильный ответ:',ar:'الإجابة الصحيحة:'},play:{en:'Play again',uz:'Yana oʻynash',ru:'Играть ещё',ar:'العب مرة أخرى'},
 keep:{en:'Good practice! Let’s play again.',uz:'Yaxshi mashq! Yana oʻynaymiz.',ru:'Хорошая тренировка! Давай ещё раз.',ar:'تدريب جيد! لنلعب مرة أخرى.'},
 score:{en:'right — try for more next time!',uz:'toʻgʻri — keyingi safar koʻproq!',ru:'верно — в следующий раз больше!',ar:'صحيحة — حاول أكثر في المرة القادمة!'},
 sound:{en:'Play the sound',uz:'Tovushni eshit',ru:'Послушай звук',ar:'استمع إلى الصوت'},listen:{en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'}};
function lAsk(ctx,o){const pre=isPreReader(ctx.p);let sel=-1,tries=0,done=false;
 css('lqcss',`.lopts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:10px;max-width:560px;margin:0 auto}.lopts .opt{text-align:center}.lopts.big .opt{min-height:86px;font-size:34px;font-weight:800}.lopts .opt.sel{border-color:var(--brass);box-shadow:0 0 0 3px var(--brass)}.lopts .opt small{display:block;font-size:13px;color:var(--mut);font-weight:700}.lopts .opt:disabled{opacity:.45}.lqh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px}`);
 ctx.el.innerHTML=`${o.head||''}<p class="prompt" style="text-align:center" ${o.prtl?'dir="rtl" lang="ar"':''}>${o.prompt}</p>${o.ps?`<div style="text-align:center;margin:-6px 0 10px">${sayBtn(o.ps[0],o.ps[1],o.psl||L4(LR_T.read))}</div>`:''}${o.top||''}
 <div class="lopts ${o.big||pre?'big':''}">${o.opts.map((x,i)=>`<button class="opt" data-i="${i}" ${x.rtl?'dir="rtl" lang="ar"':''}>${x.h}</button>`).join('')}</div>
 <div class="row" style="justify-content:center;margin-top:12px"><button class="btn pri" id="lsub" disabled>${L4(LR_T.submit)}</button></div><div class="fb" id="lfb" style="text-align:center"></div><div id="lnx" style="text-align:center"></div>`;
 if((pre||o.auto)&&o.ps)setTimeout(()=>{if(ctx.el.isConnected&&!done)say(o.ps[0],o.ps[1])},350);
 const bs=$$('.lopts .opt',ctx.el),fb=$('#lfb',ctx.el),sub=$('#lsub',ctx.el);
 bs.forEach(b=>b.onclick=()=>{if(done)return;sel=+b.dataset.i;bs.forEach(x=>x.classList.toggle('sel',x===b));const s=o.opts[sel].s;if(s)say(s[0],s[1]);else sfx('tap');sub.disabled=false});
 sub.onclick=()=>{if(done||sel<0)return;const b=bs[sel];b.classList.remove('sel');
  if(sel===o.r){done=true;b.classList.add('ok');sfx('good');fb.className='fb ok';fb.textContent=L4(LR_T.good);if(pre||o.auto)say(L4(LR_T.good),curLang());sub.disabled=true;o.onDone&&o.onDone(tries===0,true)}
  else{tries++;sfx('bad');b.classList.add('bad');sel=-1;sub.disabled=true;
   if(o.retry){b.disabled=true;fb.className='fb bad';fb.textContent=(o.hint&&o.hint(tries))||L4(LR_T.again);o.onWrong&&o.onWrong(tries)}
   else{done=true;bs[o.r].classList.add('ok');fb.className='fb bad';fb.innerHTML=`${esc(L4(LR_T.right))} <b>${o.opts[o.r].h}</b>`;const s=o.opts[o.r].s;if(s&&(pre||o.auto))setTimeout(()=>say(s[0],s[1]),500);o.onDone&&o.onDone(false,false)}}};
}
// a round of n questions; win if enough were right first time; little ones never see a fail box
function lSeries(ctx,o){let i=0,c=0;const pre=isPreReader(ctx.p);
 const step=()=>{if(!ctx.el.isConnected)return;if(i>=o.n)return end();const q=o.make(i);if(o.auto)q.auto=true;q.head=`<div class="lqh"><span class="pill">${i+1} / ${o.n}</span><span class="pill">✓ ${c}</span></div>`+(q.head||'');
  q.onDone=(first,ok)=>{if(ok&&first)c++;i++;if(ok)setTimeout(step,900);else{const nx=$('#lnx',ctx.el);nx.innerHTML=`<button class="btn pri">${L4(LR_T.next)}</button>`;nx.firstChild.onclick=step}};lAsk(ctx,q)};
 const end=()=>{const need=Math.ceil(o.n*(o.pass||.7));
  if(c>=need)ctx.win(o.winMsg||L4(LR_T.good),c===o.n,restart,o.skill);
  else if(pre){ctx.el.innerHTML=`<div style="text-align:center;padding:30px 0"><p class="prompt">${esc(L4(LR_T.keep))}</p><button class="btn pri" id="lag" style="min-height:72px;min-width:200px;font-size:22px">${esc(L4(LR_T.play))}</button></div>`;say(L4(LR_T.keep),curLang());$('#lag',ctx.el).onclick=restart}
  else ctx.lose(`${c} / ${o.n} ${L4(LR_T.score)}`,restart)};
 const restart=()=>{i=0;c=0;step()};step()}
// mode picker: tabs wrap at 390px (never overlap), at most o.max shown (rest behind "More"), one line under it says what the chosen mode does
const LSEG_T={more:{en:'More ▾',uz:'Yana ▾',ru:'Ещё ▾',ar:'المزيد ▾'}};
css('lsgcss',`.seg.lsg{flex-wrap:wrap;width:auto;overflow:visible;margin-bottom:6px}.seg.lsg button{flex:1 1 auto;padding:0 12px;white-space:normal;line-height:1.15;min-width:0}.seg.lsg button[hidden]{display:none}.seg.lsg .lsgm{flex:0 0 auto;color:var(--brass)}.lsgd{margin:0 0 12px;font-size:14px;color:var(--mut);line-height:1.35}`);
const lSeg=(items,cur,attr,o={})=>{const max=o.max||99;let vis=items.map(x=>x[0]);if(items.length>max){vis=vis.slice(0,max);if(!vis.includes(cur))vis[max-1]=cur}const more=vis.length<items.length;
 return `<div class="seg lsg" role="tablist">${items.map(([k,t])=>`<button data-${attr}="${k}" class="${k===cur?'on':''}" role="tab" aria-selected="${k===cur}"${vis.includes(k)?'':' hidden'}>${esc(t)}</button>`).join('')}${more?`<button class="lsgm" data-lsgmore>${esc(L4(LSEG_T.more))}</button>`:''}</div>${o.desc?`<p class="lsgd">${esc(o.desc)}</p>`:'<div style="height:6px"></div>'}`};
document.addEventListener('click',e=>{const m=e.target&&e.target.closest&&e.target.closest('[data-lsgmore]');if(!m)return;const sg=m.parentNode;sg.querySelectorAll('[hidden]').forEach(b=>b.hidden=false);m.remove()});
const ageOf=p=>p.age!=null?p.age:(p.grade!=null?p.grade+5:8);

const DUAS=[
 {id:'bismillah',when:'Before eating',ar:'بِسْمِ اللَّهِ',tr:'Bismillah',en:'In the name of Allah.',src:'Bukhari 5376, Muslim 2022 (sahih)'},
 {id:'forgot',when:'If you forgot to say Bismillah before eating',ar:'بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ',tr:'Bismillahi awwalahu wa akhirahu',en:'In the name of Allah, at its beginning and its end.',src:'Abu Dawud 3767, Tirmidhi 1858 (sahih)'},
 {id:'aftereat',when:'After eating',ar:'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا الطَّعَامَ وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',tr:'Alhamdu lillahil-ladhi atʻamani hadhat-taʻama wa razaqanihi min ghayri hawlin minni wa la quwwah',en:'Praise be to Allah who fed me this food and provided it for me without any power or strength from me.',src:'Abu Dawud 4023, Tirmidhi 3458 (hasan)'},
 {id:'sleep',when:'Before sleeping',ar:'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',tr:'Bismika Allahumma amutu wa ahya',en:'In Your name, O Allah, I die and I live.',src:'Bukhari 6312 (sahih)'},
 {id:'wake',when:'When waking up',ar:'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',tr:'Alhamdu lillahil-ladhi ahyana baʻda ma amatana wa ilayhin-nushur',en:'Praise be to Allah who gave us life after He caused us to die, and to Him is the return.',src:'Bukhari 6312 (sahih)'},
 {id:'leave',when:'Leaving the house',ar:'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',tr:'Bismillah, tawakkaltu ʻalallah, wa la hawla wa la quwwata illa billah',en:'In the name of Allah, I trust in Allah, and there is no power or strength except with Allah.',src:'Abu Dawud 5095, Tirmidhi 3426 (sahih)'},
 {id:'enter',when:'Entering the house',ar:'بِسْمِ اللَّهِ · السَّلَامُ عَلَيْكُمْ',tr:'Bismillah · Assalamu ʻalaykum',en:'Say “Bismillah” as you come in, then give salam to the people at home.',src:'Bismillah on entering: Muslim 2018 (sahih). Salam: Quran 24:61'},
 {id:'toilet',when:'Entering the bathroom',ar:'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ',tr:'Allahumma inni aʻudhu bika minal-khubuthi wal-khabaʼith',en:'O Allah, I seek refuge with You from the male and female devils (al-khubuth wal-khabaʼith).',src:'Bukhari 142, Muslim 375 (sahih)'},
 {id:'toiletout',when:'Leaving the bathroom',ar:'غُفْرَانَكَ',tr:'Ghufranak',en:'I ask You for forgiveness.',src:'Abu Dawud 30, Tirmidhi 7 (sahih)'},
 {id:'sneeze',when:'After sneezing',ar:'الْحَمْدُ لِلَّهِ',tr:'Alhamdulillah',en:'Praise be to Allah. (Others reply: Yarhamukallah — may Allah have mercy on you.)',src:'Bukhari 6224 (sahih)'},
 {id:'masjidin',when:'Entering the masjid',ar:'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',tr:'Allahummaf-tah li abwaba rahmatik',en:'O Allah, open for me the doors of Your mercy.',src:'Muslim 713 (sahih)'},
 {id:'masjidout',when:'Leaving the masjid',ar:'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',tr:'Allahumma inni asʼaluka min fadlik',en:'O Allah, I ask You from Your bounty.',src:'Muslim 713 (sahih)'},
 {id:'rain',when:'When it rains',ar:'اللَّهُمَّ صَيِّبًا نَافِعًا',tr:'Allahumma sayyiban nafiʻan',en:'O Allah, make it a beneficial rain.',src:'Bukhari 1032 (sahih)'},
 {id:'anger',when:'When feeling angry',ar:'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',tr:'Aʻudhu billahi minash-shaytanir-rajim',en:'I seek refuge with Allah from Shaytan, the rejected.',src:'Bukhari 3282, Muslim 2610 (sahih)'},
 {id:'thanks',when:'Thanking someone',ar:'جَزَاكَ اللَّهُ خَيْرًا',tr:'Jazakallahu khayran',en:'May Allah reward you with good.',src:'Tirmidhi 2035 (sahih)'}];
const TASBIH=[['سُبْحَانَ اللَّهِ','SubhanAllah','Glory be to Allah',33],['الْحَمْدُ لِلَّهِ','Alhamdulillah','Praise be to Allah',33],['اللَّهُ أَكْبَرُ','Allahu Akbar','Allah is the Greatest',34]];
const DU_T={title:{en:'Duas & adhkar',uz:'Duolar va zikrlar',ru:'Дуа и зикры',ar:'الأدعية والأذكار'},daily:{en:'Daily duas',uz:'Kundalik duolar',ru:'Дуа на каждый день',ar:'أدعية يومية'},tasbih:{en:'Tasbih',uz:'Tasbeh',ru:'Тасбих',ar:'التسبيح'},
 streak:{en:'day streak',uz:'kunlik seriya',ru:'дн. подряд',ar:'أيام متتالية'},today:{en:'today',uz:'bugun',ru:'сегодня',ar:'اليوم'},src:{en:'Source',uz:'Manba',ru:'Источник',ar:'المصدر'},
 intro:{en:'Tap “I said it” each time you say a dua today. The source is under each dua; ask your local imam if you have questions.',uz:'Bugun duo aytganingizda “Aytdim” tugmasini bosing. Har bir duo ostida manbasi bor; savollar boʻlsa, imomdan soʻrang.',ru:'Нажми «Я сказал(а)», когда прочитаешь дуа. Источник указан под каждым дуа; если есть вопросы, спроси имама.',ar:'اضغط «قلتُه» كلما قلت دعاءً اليوم. المصدر مكتوب تحت كل دعاء؛ واسأل إمام مسجدك إن كان لديك سؤال.'},
 said:{en:'I said it',uz:'Aytdim',ru:'Я сказал(а)',ar:'قلتُه'},saidT:{en:'✓ Said today',uz:'✓ Bugun aytildi',ru:'✓ Сказано сегодня',ar:'✓ قيل اليوم'},know:{en:'Know it?',uz:'Yod bilasizmi?',ru:'Знаешь наизусть?',ar:'تحفظه؟'},knowT:{en:'★ Know by heart',uz:'★ Yod bilaman',ru:'★ Знаю наизусть',ar:'★ أحفظه'},
 restart:{en:'Start over',uz:'Qaytadan',ru:'Сначала',ar:'من البداية'},after:{en:'After each prayer: 33 · 33 · 34',uz:'Har namozdan keyin: 33 · 33 · 34',ru:'После каждой молитвы: 33 · 33 · 34',ar:'بعد كل صلاة: ٣٣ · ٣٣ · ٣٤'},of:{en:'of',uz:'dan',ru:'из',ar:'من'}};
function duaStreak(p){let n=0,d=dayKey(p);for(;;){const r=S.days[d]&&S.days[d][p.id];if(r&&r.duas&&r.duas.length){n++;d=addDays(d,-1)}else break}return n}
VIEWS.duas=app=>{const p=P();if(!p)return go('who',{},false,true);const r=rec(p);r.duas=r.duas||[];p.duaKnown=p.duaKnown||[];
 const ui=SES.ui.du=SES.ui.du||{tab:'duas'};const n=duaStreak(p);
 app.innerHTML=`<h1>${esc(L4(DU_T.title))}</h1><div class="row" style="justify-content:space-between;margin-bottom:10px"><div class="seg"><button data-t="duas" class="${ui.tab==='duas'?'on':''}">${esc(L4(DU_T.daily))}</button><button data-t="tasbih" class="${ui.tab==='tasbih'?'on':''}">${esc(L4(DU_T.tasbih))}</button></div><span class="pill">${n?`${n} ${esc(L4(DU_T.streak))} · `:''}${r.duas.length} ${esc(L4(DU_T.today))}</span></div><div id="db"></div>`;
 $$('[data-t]',app).forEach(b=>b.onclick=()=>{ui.tab=b.dataset.t;VIEWS.duas(app)});const db=$('#db');
 if(ui.tab==='duas'){db.innerHTML=`<p class="small muted">${esc(L4(DU_T.intro))}</p><div class="grid">${DUAS.map(d=>`<div class="card dua"><p class="small muted" style="margin:0 0 6px;font-weight:800">${esc(d.when)}</p><p class="ar duaar" dir="rtl" lang="ar">${d.ar}</p><p style="margin:6px 0 2px;font-weight:700">${esc(d.tr)}</p><p class="small" style="margin:0 0 6px">${esc(d.en)}</p><p class="small muted dsrc" style="margin:0 0 10px">${esc(L4(DU_T.src))}: ${esc(d.src)}</p>
  <div class="row">${sayBtn(d.ar.replace(/[،·]/g,','),'ar',L4(LR_T.listen))}<button class="btn sm ${r.duas.includes(d.id)?'pri':''}" data-said="${d.id}">${esc(L4(r.duas.includes(d.id)?DU_T.saidT:DU_T.said))}</button><button class="btn sm ${p.duaKnown.includes(d.id)?'pri':''}" data-know="${d.id}">${esc(L4(p.duaKnown.includes(d.id)?DU_T.knowT:DU_T.know))}</button></div></div>`).join('')}</div>`;
  $$('[data-said]',db).forEach(b=>b.onclick=()=>{const id=b.dataset.said;if(!r.duas.includes(id)){r.duas.push(id);if(r.duas.length===1)award(p,1);save();sfx('good');toast(r.duas.length===1?'Masha’Allah! +1 star for today':'Masha’Allah!')}VIEWS.duas(app)});
  $$('[data-know]',db).forEach(b=>b.onclick=()=>{const id=b.dataset.know;p.duaKnown.includes(id)?p.duaKnown=p.duaKnown.filter(x=>x!==id):p.duaKnown.push(id);save();VIEWS.duas(app)})}
 else{ui.ti=ui.ti||0;ui.tc=ui.tc||0;const t=TASBIH[ui.ti];
  db.innerHTML=`<div class="card" style="text-align:center;max-width:420px;margin:0 auto"><p class="small muted" style="margin:0">${esc(L4(DU_T.after))}</p><p class="ar" dir="rtl" lang="ar" style="font-size:40px;margin:10px 0 0">${t[0]}</p><p style="font-weight:800;margin:4px 0 0">${t[1]}</p><p class="small muted">${t[2]}</p>
  <button id="tap" class="tasb" aria-label="Count"><b>${ui.tc}</b><small>${esc(L4(DU_T.of))} ${t[3]}</small></button><div class="row" style="justify-content:center">${TASBIH.map((x,i)=>`<span class="tag ${i<ui.ti?'lv':''}">${i<ui.ti?'✓ ':''}${x[1]}</span>`).join('')}</div><button class="btn sm" id="tr" style="margin-top:10px">${esc(L4(DU_T.restart))}</button></div>`;
  $('#tap').onclick=()=>{ui.tc++;try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}if(ui.tc>=t[3]){ui.tc=0;ui.ti++;sfx('pop');if(ui.ti>=3){ui.ti=0;toast('Tasbih complete — Masha’Allah!');if(!r.duas.includes('tasbih')){r.duas.push('tasbih');save()}}}else sfx('tap');VIEWS.duas(app)};
  $('#tr').onclick=()=>{ui.ti=0;ui.tc=0;VIEWS.duas(app)}}
};
css('ducss',`.duaar{font-size:30px;line-height:1.9;text-align:right;margin:0}.tasb{width:190px;height:190px;border-radius:50%;border:0;margin:18px auto;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%,var(--brass),var(--pri));color:#fff;box-shadow:0 10px 30px rgb(0 0 0/.2);transition:transform .06s}.tasb:active{transform:scale(.96)}.tasb b{font-size:64px;font-family:"Cormorant Garamond",serif;line-height:1}.tasb small{font-size:15px;opacity:.85}`);

// ---------- Letters in four languages: tracing + phonics ----------
const ALPHA={
 en:{n:'English',l:'A Apple 🍎|B Ball ⚽|C Cat 🐱|D Dog 🐶|E Egg 🥚|F Fish 🐟|G Grapes 🍇|H House 🏠|I Ice cream 🍦 (here I says its name)|J Juice 🧃|K Kite 🪁|L Lion 🦁|M Monkey 🐒|N Nose 👃|O Orange 🍊|P Pencil ✏️|Q Queen 👑|R Rabbit 🐇|S Sun ☀️|T Tree 🌳|U Umbrella ☂️|V Van 🚐|W Water 💧|X Box 📦 (ends with x)|Y Yo-yo 🪀|Z Zebra 🦓'},
 uz:{n:'Oʻzbekcha',l:'A Ari 🐝|B Baliq 🐟|D Daraxt 🌳|E Eshik 🚪|F Fil 🐘|G Gul 🌸|H Hamyon 👛|I It 🐶|J Joʻja 🐤|K Kitob 📖|L Limon 🍋|M Mushuk 🐱|N Non 🍞|O Olma 🍎|P Poyezd 🚆|Q Qush 🐦|R Rasm 🖼️|S Sut 🥛|T Tuya 🐫|U Uy 🏠|V Vaqt ⏰|X Xoʻroz 🐓|Y Yulduz ⭐|Z Zebra 🦓|Oʻ Oʻrdak 🦆|Gʻ Gʻisht 🧱|Sh Sher 🦁|Ch Choy 🍵|Ng Tong 🌅 (end of words)'},
 ru:{n:'Русский',l:'А Арбуз 🍉|Б Банан 🍌|В Волк 🐺|Г Гриб 🍄|Д Дом 🏠|Е Ель 🌲|Ё Ёж 🦔|Ж Жираф 🦒|З Заяц 🐇|И Индюк 🦃|Й Йогурт 🥛|К Кот 🐱|Л Лев 🦁|М Мяч ⚽|Н Нос 👃|О Облако ☁️|П Птица 🐦|Р Рыба 🐟|С Солнце ☀️|Т Торт 🎂|У Утка 🦆|Ф Флаг 🚩|Х Хлеб 🍞|Ц Цветок 🌸|Ч Чай 🍵|Ш Шар 🎈|Щ Щенок 🐶|Ъ Подъезд 🏢 (inside words)|Ы Сыр 🧀 (inside words)|Ь Соль 🧂 (end of words)|Э Эскимо 🍦|Ю Юла 🪀|Я Яблоко 🍎'},
 ar:{n:'العربية',l:'ا أسد 🦁 (ا carries hamza here: أ)|ب بطة 🦆|ت تفاحة 🍎|ث ثعلب 🦊|ج جمل 🐫|ح حصان 🐴|خ خبز 🍞|د دب 🐻|ذ ذرة 🌽|ر رسالة ✉️|ز زهرة 🌸|س سمكة 🐟|ش شمس ☀️|ص صقر 🦅|ض ضفدع 🐸|ط طائرة ✈️|ظ ظبي 🦌|ع عين 👁️|غ غيمة ☁️|ف فيل 🐘|ق قطة 🐱|ك كتاب 📖|ل ليمون 🍋|م موز 🍌|ن نحلة 🐝|ه هدية 🎁|و وردة 🌹|ي يد ✋'}};
Object.values(ALPHA).forEach(a=>a.items=a.l.split('|').map(s=>{const m=s.match(/^(\S+)\s+(.+?)\s+(\S+)(\s+\(.+\))?$/u);return{ch:m[1],word:m[2],pic:m[3],note:m[4]?m[4].trim().slice(1,-1):''}}));
const NONJOIN='ادذرزو';const ZWJ='‍';const TATW='ـ';
function arForms(c){return NONJOIN.includes(c)?[['Alone',c],['End',ZWJ+c]]:[['Alone',c],['Start',c+ZWJ],['Middle',ZWJ+c+ZWJ],['End',ZWJ+c]]}
// letter names and letter sounds (texts double as recorded-clip keys; device voice is the fallback)
const LR_NAME={uz:{A:'a',B:'be',D:'de',E:'e',F:'ef',G:'ge',H:'he',I:'i',J:'je',K:'ka',L:'el',M:'em',N:'en',O:'o',P:'pe',Q:'qa',R:'re',S:'es',T:'te',U:'u',V:'ve',X:'xa',Y:'ye',Z:'ze','Oʻ':'oʻ','Gʻ':'gʻa',Sh:'she',Ch:'che',Ng:'ng'},
 ru:{А:'а',Б:'бэ',В:'вэ',Г:'гэ',Д:'дэ',Е:'е',Ё:'ё',Ж:'жэ',З:'зэ',И:'и',Й:'и краткое',К:'ка',Л:'эль',М:'эм',Н:'эн',О:'о',П:'пэ',Р:'эр',С:'эс',Т:'тэ',У:'у',Ф:'эф',Х:'ха',Ц:'цэ',Ч:'че',Ш:'ша',Щ:'ща',Ъ:'твёрдый знак',Ы:'ы',Ь:'мягкий знак',Э:'э',Ю:'ю',Я:'я'},
 ar:'أَلِف بَاء تَاء ثَاء جِيم حَاء خَاء دَال ذَال رَاء زَاي سِين شِين صَاد ضَاد طَاء ظَاء عَيْن غَيْن فَاء قَاف كَاف لَام مِيم نُون هَاء وَاو يَاء'.split(' ')};
const LR_SND={en:{A:'ah',B:'buh',C:'kuh',D:'duh',E:'eh',F:'fff',G:'guh',H:'hah',I:'ih',J:'juh',K:'kuh',L:'lll',M:'mmm',N:'nnn',O:'aw',P:'puh',Q:'kwuh',R:'rrr',S:'sss',T:'tuh',U:'uh',V:'vvv',W:'wuh',X:'ks',Y:'yuh',Z:'zzz'},
 uz:{A:'a',B:'b',D:'d',E:'e',F:'fff',G:'g',H:'hhh',I:'i',J:'j',K:'k',L:'lll',M:'mmm',N:'nnn',O:'o',P:'p',Q:'q',R:'rrr',S:'sss',T:'t',U:'u',V:'vvv',X:'xxx',Y:'y',Z:'zzz','Oʻ':'oʻ','Gʻ':'gʻ',Sh:'shhh',Ch:'ch',Ng:'ng'},
 ru:{А:'а',Б:'б',В:'ввв',Г:'г',Д:'д',Е:'е',Ё:'ё',Ж:'жжж',З:'ззз',И:'и',Й:'й',К:'к',Л:'ллл',М:'ммм',Н:'ннн',О:'о',П:'п',Р:'ррр',С:'ссс',Т:'т',У:'у',Ф:'ффф',Х:'ххх',Ц:'ц',Ч:'ч',Ш:'шшш',Щ:'щщщ',Ъ:'твёрдый знак',Ы:'ы',Ь:'мягкий знак',Э:'э',Ю:'ю',Я:'я'}};
// teaching order: synthetic-phonics order (EN), school primer order (RU: Goretsky Азбука; UZ: frequent letters first), hijaʼi order (AR)
const LR_PHON={en:'S A T I P N C K E H R M D G O U L F B J Z W V Y X Q',ru:'А О И Ы У Н С К Т Л Р В Е П М З Б Д Я Г Ч Ь Ш Ж Ё Й Х Ю Ц Э Щ Ф Ъ',uz:'O A N L M I U E S T R K B D Y Q Z Sh Ch Oʻ Gʻ H X P F G J V Ng'};
const LR_VOW={ru:['А','О','У','Ы','И'],uz:['A','O','U','I','E','Oʻ']};
// letters that are never the consonant of a CV syllable (RU: soft-series vowels, Э, Й, signs; UZ: Ng never starts a syllable)
const LR_NOTC={ru:['Э','Е','Ё','Ю','Я','Й','Ь','Ъ'],uz:['Ng']};
// Russian spelling rule: no ы after ж ш ч щ ц к г х (жи-ши, ки-ги-хи)
const okSylRU=(c,v)=>!(v==='Ы'&&'ЖШЧЩЦКГХ'.includes(c));
const lName=(lang,ch)=>lang==='en'?ch:lang==='ar'?LR_NAME.ar[ALPHA.ar.items.findIndex(x=>x.ch===ch)]||ch:(LR_NAME[lang][ch]||ch.toLowerCase());
const lSnd=(lang,ch)=>lang==='ar'?(ch==='ا'?'أَ':ch+'َ'):(LR_SND[lang][ch]||ch.toLowerCase());
const uzAlt=(lang,ch)=>{if(lang!=='uz'||!uzOldOf(ch))return'';const other=uzNew()?ch:uz27(ch);return `<small class="uzalt" data-uzkeep title="${uzNew()?'1995':'2027'}">${esc(other)}</small>`};
const uzNote=lang=>lang!=='uz'?'':`<div class="uznote" data-uzkeep lang="uz"><b>Yangi alifbo · 2027</b> <span>Oʻ → Ö</span><span>Gʻ → Ğ</span><span>Sh → Ş</span><span>Ch → Ç</span><small>${uzNew()?'Eski yozuv kichik harf bilan yonida koʻrsatiladi.':'Yangi harflar kichik qilib yonida koʻrsatiladi.'}</small></div>`;
const lOrder=lang=>{const A=ALPHA[lang].items;if(!LR_PHON[lang])return A;const o=LR_PHON[lang].split(' ').map(c=>A.find(x=>x.ch===c)).filter(Boolean);return o.concat(A.filter(x=>!o.includes(x)))};
const lLow=(lang,ch)=>lang==='ar'?ch:ch.toLowerCase();
const lSplit=(lang,w)=>{const toks=ALPHA[lang].items.map(x=>x.ch).sort((a,b)=>b.length-a.length),out=[];let i=0;while(i<w.length){const t=toks.find(t=>w.substr(i,t.length).toLowerCase()===t.toLowerCase());if(t){out.push({s:w.substr(i,t.length),ch:t});i+=t.length}else{out.push({s:w[i],ch:null});i++}}return out};
const AR_EXTRA='بَاب كَبِير قَلْب قَلَم بَيْت شَجَرَة نَجْمَة مَاء لَبَن جَبَل بَحْر قَمَر وَلَد بِنْت مَدْرَسَة طَرِيق حَلِيب عَسَل سَيَّارَة كُرَة نَافِذَة مِفْتَاح ثَوْب صَدِيق ضَوْء ظِلّ غُرْفَة خُبْز'.split(' ');
const arBare=w=>w.replace(/[ً-ْ]/g,'');
const LL_T={trace:{en:'Trace',uz:'Chizish',ru:'Обводка',ar:'التتبّع'},hunt:{en:'Sound Hunt',uz:'Tovush ovi',ru:'Охота на звуки',ar:'صيد الأصوات'},cas:{en:'Aa match',uz:'Aa juftlash',ru:'Аа пары',ar:'مطابقة الحروف'},miss:{en:'Missing letter',uz:'Tushib qolgan harf',ru:'Пропущенная буква',ar:'الحرف الناقص'},
 forms:{en:'Arabic forms',uz:'Arabcha shakllar',ru:'Арабские формы',ar:'أشكال الحروف'},hara:{en:'Harakat lab',uz:'Harakatlar',ru:'Огласовки',ar:'مختبر الحركات'},
 all:{en:'← All letters',uz:'← Barcha harflar',ru:'← Все буквы',ar:'← كل الحروف'},letters:{en:'letters',uz:'harf',ru:'букв',ar:'حرفًا'},traced:{en:'traced',uz:'chizildi',ru:'обведено',ar:'تتبّعت'},
 word:{en:'Hear the word',uz:'Soʻzni eshit',ru:'Слово',ar:'اسمع الكلمة'},name:{en:'Name',uz:'Nomi',ru:'Название',ar:'الاسم'},snd:{en:'Sound',uz:'Tovushi',ru:'Звук',ar:'الصوت'},
 tr:{en:'Trace the letter with your finger',uz:'Harfni barmogʻingiz bilan chizing',ru:'Обведи букву пальцем',ar:'تتبّع الحرف بإصبعك'},clear:{en:'Clear',uz:'Tozalash',ru:'Стереть',ar:'امسح'},check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'},
 first:{en:'Trace over the dotted letter first.',uz:'Avval nuqtali harf ustidan chizing.',ru:'Сначала обведи пунктирную букву.',ar:'تتبّع الحرف المنقّط أولًا.'},
 more:{en:'Almost! Cover more of the letter.',uz:'Deyarli! Harfni koʻproq qoplang.',ru:'Почти! Обведи больше.',ar:'أوشكت! غطِّ الحرف أكثر.'},stay:{en:'Try to stay on the letter.',uz:'Harf ustida qolishga harakat qiling.',ru:'Старайся не выходить за букву.',ar:'حاول أن تبقى على الحرف.'},
 nice:{en:'Beautiful tracing!',uz:'Ajoyib chizdingiz!',ru:'Красиво обвёл(а)!',ar:'تتبّع جميل!'},star:{en:'+1 star',uz:'+1 yulduz',ru:'+1 звезда',ar:'+١ نجمة'},
 other:{en:'Other alphabet',uz:'Boshqa alifbo',ru:'Другой алфавит',ar:'أبجدية أخرى'},fl:{en:'Practise these in First Letter',uz:'Birinchi harf oʻyinida mashq qiling',ru:'Потренируйся в «Первой букве»',ar:'تدرّب في لعبة الحرف الأول'},
 qh:{en:'Which letter makes this sound?',uz:'Bu qaysi harfning tovushi?',ru:'Какая буква так звучит?',ar:'أيّ حرف يصدر هذا الصوت؟'},qs:{en:'Which one did you hear?',uz:'Qaysi birini eshitdingiz?',ru:'Что ты услышал(а)?',ar:'أيّها سمعت؟'},
 qc:{en:'Drag each small letter onto its big letter.',uz:'Har bir kichik harfni katta harfiga olib boring.',ru:'Перетащи каждую маленькую букву к большой.',ar:'اسحب كل حرف صغير إلى حرفه الكبير.'},cdone:{en:'All matched!',uz:'Hammasi juftlandi!',ru:'Все пары найдены!',ar:'طابقتها كلها!'},
 qm:{en:'Which letter is missing?',uz:'Qaysi harf tushib qolgan?',ru:'Какой буквы не хватает?',ar:'ما الحرف الناقص؟'},qf:{en:'Which word has this letter?',uz:'Qaysi soʻzda bu harf bor?',ru:'В каком слове есть эта буква?',ar:'أيّ كلمة فيها هذا الحرف؟'},
 alone:{en:'Alone',uz:'Alohida',ru:'Отдельно',ar:'منفصل'},start:{en:'Start',uz:'Boshi',ru:'Начало',ar:'أول'},mid:{en:'Middle',uz:'Oʻrtasi',ru:'Середина',ar:'وسط'},end:{en:'End',uz:'Oxiri',ru:'Конец',ar:'آخر'},
 forms2:{en:'How it looks in a word:',uz:'Soʻz ichida qanday koʻrinadi:',ru:'Как выглядит в слове:',ar:'شكله داخل الكلمة:'}};
const LL_D={trace:{en:'Trace with your finger, then tap Check. Letters you have traced get a green ✓.',uz:'Barmogʻingiz bilan chizing va Tekshirishni bosing. Chizilgan harflarga yashil ✓ qoʻyiladi.',ru:'Обведи пальцем и нажми «Проверить». Обведённые буквы получают зелёную ✓.',ar:'تتبّع بإصبعك ثم اضغط تحقّق. الحروف التي تتبّعتها تحصل على ✓ خضراء.'},
 hunt:{en:'Listen to a sound, then tap the letter that makes it.',uz:'Tovushni tinglang va uni chiqaradigan harfni bosing.',ru:'Послушай звук и нажми на букву, которая так звучит.',ar:'استمع إلى صوت، ثم اضغط على الحرف الذي يصدره.'},
 cas:{en:'Match each small letter to its big letter: a goes on A.',uz:'Har bir kichik harfni kattasiga moslang: a — A ga.',ru:'Соедини маленькую букву с большой: а — к А.',ar:'طابق كل حرف صغير مع حرفه الكبير: a مع A.'},
 miss:{en:'A word is missing a letter. Pick the letter that fits.',uz:'Soʻzda bitta harf yetishmaydi. Mosini tanlang.',ru:'В слове не хватает буквы. Выбери подходящую.',ar:'في الكلمة حرف ناقص. اختر الحرف المناسب.'},
 forms:{en:'See how a letter changes shape, then find a word that has it.',uz:'Harf shakli qanday oʻzgarishini koʻring va u bor soʻzni toping.',ru:'Посмотри, как меняется буква, и найди слово с ней.',ar:'شاهد كيف يتغيّر شكل الحرف، ثم جد كلمة فيها هذا الحرف.'},
 hara:{en:'Hear بَ, بِ or بُ and tap the one you heard.',uz:'بَ, بِ yoki بُ ni eshiting va eshitganingizni bosing.',ru:'Послушай بَ, بِ или بُ и нажми то, что услышал(а).',ar:'استمع إلى بَ أو بِ أو بُ واضغط على ما سمعت.'}};
const HARAKA=[['َ','fatha','a'],['ِ','kasra','i'],['ُ','damma','u']];
ACT.letters={kind:'lesson',subj:'Language',title:'Letters & tracing',desc:'Trace letters, hear their names and sounds, and play phonics games.',langs:'EN · UZ · RU · AR',run(ctx){
 const p=ctx.p;p.letters=p.letters||{};const age=ageOf(p),little=age<5,pre=isPreReader(p);
 let lang=SES.ui.letLang||(ALPHA[p.lang]?p.lang:'en'),idx=null;if(little&&!SES.ui.letLang)lang=ALPHA[p.lang]?p.lang:'en';
 // one alphabet per place: the app language in the main sections, the room's language inside a language room
 if(ctx.fixed)lang=ALPHA[ctx.lang]?ctx.lang:'en';
 let mode=SES.ui.letMode||'trace';
 css('lcss',`.lgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:8px}.lg{aspect-ratio:1;border-radius:16px;border:0;background:linear-gradient(#FFFBF2,#EFE4CE);color:#313B33;box-shadow:0 4px 0 #CDBB97;font-size:28px;font-weight:800;position:relative}.lg.ok::after{content:"✓";position:absolute;top:4px;right:7px;font-size:13px;color:#3F7346}
 .lg .uzalt{display:block;font-size:13px;font-weight:700;opacity:.55;line-height:1;margin-top:2px}.uzbig{font-size:16px;font-weight:700;opacity:.6;margin-top:6px}.uznote{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;background:#FFF6DF;border:1px solid #EAD9A8;border-radius:14px;padding:8px 12px;margin:0 0 10px;font-size:16px}.uznote small{flex-basis:100%;opacity:.7}
 .lhead{display:flex;gap:16px;align-items:center;flex-wrap:wrap}.lbig{font-size:84px;font-weight:800;line-height:1;min-width:90px;text-align:center}.lforms{display:flex;gap:8px;flex-wrap:wrap}.lforms span,.lforms button{background:var(--soft);border:0;border-radius:12px;padding:6px 10px;text-align:center;font-size:12px;font-weight:700;color:var(--ink)}.lforms button.on{box-shadow:0 0 0 3px var(--brass)}.lforms b{display:block;font-size:34px;font-family:Amiri,serif}
 .trace{position:relative;width:min(100%,460px);aspect-ratio:1;margin:12px auto;border-radius:20px;background:var(--card);border:2px dashed var(--line);touch-action:none}.trace canvas{position:absolute;inset:0;width:100%;height:100%;border-radius:20px}
 .lmodes{margin-bottom:8px}.lzz{font-family:"Nunito Sans","Noto Sans",Arial,sans-serif}
 .cmt-w,.cml-w{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:12px 0}.cmt{width:84px;min-height:118px;border-radius:18px;border:2px dashed var(--line);background:var(--card);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:6px 0;font-size:38px;font-weight:800}.cmt .slot{width:60px;height:52px;border-radius:12px;background:var(--soft);display:grid;place-items:center;font-size:32px;color:var(--ok)}
 .cmt.hit{border-color:var(--brass)}.cml{width:76px;height:76px;border-radius:18px;border:0;background:linear-gradient(#FFFBF2,#EFE4CE);box-shadow:0 4px 0 #CDBB97;font-size:36px;font-weight:800;color:#313B33;touch-action:none;transition:transform .25s}.cml.sel{box-shadow:0 0 0 3px var(--brass)}.cml.drag{transition:none;z-index:9;position:relative}
 .mword{font-size:44px;font-weight:800;letter-spacing:4px;text-align:center;margin:4px 0 10px}.mword i{font-style:normal;color:var(--brass);border-bottom:4px solid var(--brass);padding:0 6px}.lpic{text-align:center;font-size:72px;line-height:1}.lpic .pic{width:96px;height:96px}
 .arw{font-family:Amiri,serif;font-size:34px}.hb{font-family:Amiri,serif;font-size:48px;line-height:1.3}`);
 const modes=()=>[['trace',L4(LL_T.trace)],['hunt',L4(LL_T.hunt)],...(lang!=='ar'&&!little&&age>=4?[['cas',L4(LL_T.cas)]]:[]),...(lang!=='ar'&&age>=5?[['miss',L4(LL_T.miss)]]:[]),...(lang==='ar'&&age>=5?[['forms',L4(LL_T.forms)],['hara',L4(LL_T.hara)]]:[])];
 const poolN=n=>Math.max(little?4:6,Math.ceil(n*(tier(ctx,5)+1)/5));
 function top(){const ms=modes();if(!ms.some(m=>m[0]===mode))mode='trace';
  const langSeg=ctx.fixed?'':little?`<button class="btn sm" id="loth">${esc(L4(LL_T.other))}</button>`:`<div class="seg" style="margin-bottom:8px">${Object.entries(ALPHA).map(([k,v])=>`<button data-lg="${k}" class="${k===lang?'on':''} lzz" ${k==='ar'?'lang="ar"':''}>${v.n}</button>`).join('')}</div>`;
  return `<div class="row" style="justify-content:space-between;align-items:flex-start;gap:8px">${langSeg}${little?`<b>${esc(ALPHA[lang].n)}</b>`:''}</div><div class="lmodes">${lSeg(ms,mode,'lm',{max:4,desc:L4(LL_D[mode])})}</div><div id="lbody"></div>`}
 function bindTop(){$$('[data-lg]',ctx.el).forEach(b=>b.onclick=()=>{lang=SES.ui.letLang=b.dataset.lg;show()});
  if($('#loth',ctx.el))$('#loth',ctx.el).onclick=()=>{const ks=Object.keys(ALPHA);lang=SES.ui.letLang=ks[(ks.indexOf(lang)+1)%ks.length];show()};
  $$('[data-lm]',ctx.el).forEach(b=>b.onclick=()=>{mode=SES.ui.letMode=b.dataset.lm;show()})}
 // each mode draws into #lbody; question modes use their own full stage via a wrapper element
 function show(){ctx.el.innerHTML=top();bindTop();const body=$('#lbody',ctx.el);
  const sub={...ctx,el:body};
  if(mode==='trace')grid(body);else if(mode==='hunt')hunt(sub);else if(mode==='cas')caseMatch(sub);else if(mode==='miss')missing(sub);else if(mode==='forms')formsFind(sub);else harakat(sub)}
 // ---- Trace ----
 function grid(el){const A=ALPHA[lang],done=p.letters[lang]||[];
  const tapQ=L4({en:'Tap a letter to hear it and trace it.',uz:'Harfni bosing: uni eshiting va chizing.',ru:'Нажми на букву, чтобы услышать её и обвести.',ar:'اضغط على حرف لتسمعه وتتتبّعه.'});
  el.innerHTML=`<p class="prompt" style="margin-top:0">${esc(tapQ)}</p><p class="small muted" style="margin:-4px 0 8px">${A.items.length} ${esc(L4(LL_T.letters))} · ${done.length} ${esc(L4(LL_T.traced))}</p>${uzNote(lang)}<div class="lgrid ${lang==='ar'?'ar':''}" ${lang==='ar'?'dir="rtl" lang="ar"':`dir="ltr" lang="${lang}"`}>${A.items.map((it,i)=>`<button class="lg ${done.includes(it.ch)?'ok':''} ${lang==='ar'?'ar':'lzz'}" data-i="${i}">${esc(it.ch)}${uzAlt(lang,it.ch)}</button>`).join('')}</div>${ACT.firstletter&&lang!=='ar'?`<p style="margin-top:12px"><button class="btn sm" id="lfl">${esc(L4(LL_T.fl))}</button></p>`:''}`;
  say(tapQ,curLang());$$('.lg',el).forEach(b=>b.onclick=()=>{idx=+b.dataset.i;letter(el)});/*letter() speaks the tapped letter*/if($('#lfl',el))$('#lfl',el).onclick=()=>openAct('firstletter')}
 function letter(el){const A=ALPHA[lang],it=A.items[idx],ar=lang==='ar';const up=it.ch,low=ar?null:lLow(lang,it.ch);const nm=lName(lang,it.ch),sd=lSnd(lang,it.ch);
  // what to trace: uppercase only for little ones; A / a choice for others; Arabic: alone / start / middle / end
  const fs=ar?(NONJOIN.includes(up)?[['alone',up],['end',TATW+up]]:[['alone',up],['start',up+TATW],['mid',TATW+up+TATW],['end',TATW+up]]):[['up',up],...(low!==up&&!little?[['low',low]]:[])];
  let fk=ar?(SES.ui.letForm||'alone'):(SES.ui.letCase||'up');if(!fs.some(f=>f[0]===fk)||little)fk=fs[0][0];const glyph=fs.find(f=>f[0]===fk)[1];
  el.innerHTML=`<div class="row" style="justify-content:space-between;margin-bottom:8px"><button class="btn sm" id="lb">${esc(L4(LL_T.all))}</button><div class="row"><button class="btn sm" id="lp" ${idx?'':'disabled'}>‹</button><span class="small muted">${idx+1} / ${A.items.length}</span><button class="btn sm" id="ln" ${idx<A.items.length-1?'':'disabled'}>›</button></div></div>
  <div class="lhead" lang="${lang}" dir="${ar?'rtl':'ltr'}"><div class="lbig ${ar?'ar':'lzz'}" ${ar?'lang="ar"':''}>${esc(up)}${low&&low!==up&&!little?`<span style="font-size:.6em;opacity:.7"> ${esc(low)}</span>`:''}${uzOldOf(it.ch)?`<div class="uzbig" data-uzkeep>${uzNew()?'eski: ':'2027: '}${esc(uzNew()?it.ch:uz27(it.ch))}</div>`:''}</div><div><div style="font-size:56px;line-height:1">${pic(it.pic)}</div><b class="${ar?'ar':''}" ${ar?'lang="ar"':''} style="font-size:26px">${esc(it.word)}</b>${it.note?`<p class="small muted" style="margin:0">${esc(it.note)}</p>`:''}
  <div class="row" style="margin-top:6px">${sayBtn(nm,lang,L4(LL_T.name))}${sayBtn(sd,lang,L4(LL_T.snd))}${sayBtn(it.word,lang,L4(LL_T.word))}</div></div></div>
  ${fs.length>1?`${ar?`<p class="small muted" style="margin:12px 0 4px">${esc(L4(LL_T.forms2))}</p>`:''}<div class="lforms ${ar?'ar':''}" style="margin-top:10px">${fs.map(([k,g])=>`<button data-f="${k}" class="${k===fk?'on':''}"><b class="${ar?'':'lzz'}" ${ar?'lang="ar"':''}>${esc(g)}</b>${ar?esc(L4(LL_T[k])):(k==='up'?'ABC':'abc')}</button>`).join('')}</div>`:''}
  <p class="prompt" style="text-align:center;margin:14px 0 0">${esc(L4(LL_T.tr))} ${sayBtn(L4(LL_T.tr),curLang(),'')}</p><div class="trace" id="tr"><canvas id="tg"></canvas><canvas id="td"></canvas></div>
  <div class="row" style="justify-content:center"><button class="btn" id="tc">${esc(L4(LL_T.clear))}</button><button class="btn pri" id="tk">${esc(L4(LL_T.check))}</button></div><div class="fb" id="tf" style="text-align:center"></div>`;
  $('#lb',el).onclick=()=>grid(el);$('#lp',el).onclick=()=>{idx--;letter(el)};$('#ln',el).onclick=()=>{idx++;letter(el)};
  $$('[data-f]',el).forEach(b=>b.onclick=()=>{if(ar)SES.ui.letForm=b.dataset.f;else SES.ui.letCase=b.dataset.f;letter(el)});
  const fbk=(cls,t)=>{const f=$('#tf',el);if(!f)return;f.className='fb '+cls;f.textContent=t;say(t,curLang())};
  say(pre?sd:nm,lang);/*owner fix: every letter page speaks (name for readers, sound for pre-readers)*/
  const g1=$('#tg',el).getContext('2d'),c2=$('#td',el),g2=c2.getContext('2d');const S2=300;[$('#tg',el),c2].forEach(c=>{c.width=S2;c.height=S2});
  const font=ar?'Amiri, serif':'"Nunito Sans", Arial, sans-serif';let guide=[];
  const drawGuide=()=>{if(!c2.isConnected)return;g1.clearRect(0,0,S2,S2);let size=ar?190:210;g1.font=`700 ${size}px ${font}`;const w=g1.measureText(glyph).width;if(w>250){size=Math.floor(size*250/w);g1.font=`700 ${size}px ${font}`}
   g1.fillStyle='rgba(156,123,69,.22)';g1.textAlign='center';g1.textBaseline='middle';if(ar)g1.direction='rtl';g1.fillText(glyph,S2/2,S2/2+(ar?10:8));
   g1.strokeStyle='rgba(156,123,69,.55)';g1.lineWidth=2;g1.setLineDash([6,6]);g1.strokeText(glyph,S2/2,S2/2+(ar?10:8));
   const img=g1.getImageData(0,0,S2,S2).data;guide=[];for(let y=0;y<S2;y+=6)for(let x=0;x<S2;x+=6)if(img[(y*S2+x)*4+3]>40)guide.push([x,y])};
  drawGuide();// Arabic: redraw once Amiri is surely loaded (first offline open)
  if(ar&&document.fonts&&document.fonts.load)document.fonts.load(`700 190px Amiri`).then(drawGuide).catch(()=>{});
  let pts=[],draw=false,pid=null,lastSay=0;g2.lineCap='round';g2.lineJoin='round';g2.lineWidth=20;g2.strokeStyle='#1F8A87';
  const pos=e=>{const r=c2.getBoundingClientRect();return[(e.clientX-r.left)/r.width*S2,(e.clientY-r.top)/r.height*S2]};
  c2.onpointerdown=e=>{if(draw&&pid!==e.pointerId)return;draw=true;pid=e.pointerId;try{c2.setPointerCapture(e.pointerId)}catch(_){}const q=pos(e);pts.push(q);g2.beginPath();g2.moveTo(q[0],q[1]);
   if(Date.now()-lastSay>1600){lastSay=Date.now();say(sd,lang)}};// say the sound while tracing (sandpaper-letter style)
  c2.onpointermove=e=>{if(!draw||e.pointerId!==pid)return;const q=pos(e);pts.push(q);g2.lineTo(q[0],q[1]);g2.stroke()};
  c2.onpointerup=c2.onpointercancel=c2.onlostpointercapture=e=>{if(e.pointerId===pid){draw=false;pid=null}};
  $('#tc',el).onclick=()=>{pts=[];g2.clearRect(0,0,S2,S2);$('#tf',el).textContent=''};
  $('#tk',el).onclick=()=>{if(pts.length<8)return fbk('bad',L4(LL_T.first));
   const near=(a,b,r)=>(a[0]-b[0])**2+(a[1]-b[1])**2<r*r;const cov=guide.filter(gp=>pts.some(q=>near(gp,q,17))).length/Math.max(1,guide.length);const prec=pts.filter(q=>guide.some(gp=>near(gp,q,16))).length/pts.length;
   if(cov>.62&&prec>.7){const d=p.letters[lang]=p.letters[lang]||[];const first=!d.includes(it.ch);if(first)d.push(it.ch);
    // a star only for the first trace of each letter per day
    const r=rec(p);r.ltr=r.ltr||[];const key=lang+':'+it.ch,starNow=!r.ltr.includes(key);
    if(starNow){r.ltr.push(key);ctx.task(first,'letters',{star:true})}else save();
    celebrate(ctx.el);fbk('ok',L4(LL_T.nice)+(starNow?' '+L4(LL_T.star):''));setTimeout(()=>{if(el.isConnected)say(it.word,lang)},1800)}
   else fbk('bad',L4(cov<=.62?LL_T.more:LL_T.stay))}}
 // ---- Sound Hunt: hear a sound (or a syllable for RU/UZ), tap the letter ----
 function hunt(sc){const ord=lOrder(lang).filter(x=>!(lang==='ru'&&/[ЬЪ]/.test(x.ch))),pool=ord.slice(0,poolN(ord.length)),ar=lang==='ar',nOpt=little?3:4,syl=(lang==='ru'||lang==='uz')&&tier(ctx,5)>=2&&!little;let last=null;
  const disp=ch=>ar||little?ch:(lLow(lang,ch)!==ch?ch+' '+lLow(lang,ch):ch);
  lSeries(sc,{n:little?5:8,skill:'letters:sounds',auto:true,winMsg:L4(LR_T.good),make(i){
   if(syl&&i%2){const V=LR_VOW[lang],cons=pool.filter(x=>!V.includes(x.ch)&&!(LR_NOTC[lang]||[]).includes(x.ch)&&LR_SND[lang][x.ch]);const C0=cons.length?cons:ALPHA[lang].items.filter(x=>!V.includes(x.ch)&&!(LR_NOTC[lang]||[]).includes(x.ch));const ok=(c,v)=>lang!=='ru'||okSylRU(c,v);let c,v,g0=0;do{c=pick(C0).ch;v=pick(V)}while(!ok(c,v)&&g0++<50);
    const mk=(c,v)=>({t:c+lLow(lang,v),s:lLow(lang,c)+lLow(lang,v)});const ans=mk(c,v);const set=[ans];
    shuffle(V.filter(x=>x!==v&&ok(c,x))).forEach(x=>{if(set.length<3)set.push(mk(c,x))});shuffle(C0.filter(x=>x.ch!==c&&ok(x.ch,v))).forEach(x=>{if(set.length<nOpt)set.push(mk(x.ch,v))});
    const opts=shuffle(set);return{prompt:esc(L4(LL_T.qs)),ps:[ans.s,lang],psl:L4(LR_T.sound),opts:opts.map(o=>({h:`<span class="lzz">${esc(o.t)}</span>`,s:[o.s,lang]})),r:opts.indexOf(ans),big:true}}
   let t;do{t=pick(pool)}while(t===last&&pool.length>1);last=t;const others=shuffle((pool.length>=nOpt?pool:ord).filter(x=>x!==t)).slice(0,nOpt-1);const opts=shuffle([t,...others]);
   return{prompt:esc(L4(LL_T.qh)),ps:[lSnd(lang,t.ch),lang],psl:L4(LR_T.sound),opts:opts.map(o=>({h:`<span class="${ar?'arw':'lzz'}">${esc(disp(o.ch))}</span>`,s:[lSnd(lang,o.ch),lang],rtl:ar})),r:opts.indexOf(t),big:true}}})}
 // ---- Upper ↔ lower match (drag, or tap then tap) ----
 function caseMatch(sc){const el=sc.el,ord=lOrder(lang),n=age<6?4:6,set=shuffle(ord.slice(0,Math.max(n,poolN(ord.length)))).slice(0,n);const tiles=shuffle(set.map((x,i)=>i));let wrong=0,placed=0,sel=null;
  el.innerHTML=`<p class="prompt" style="text-align:center">${esc(L4(LL_T.qc))}</p><div style="text-align:center">${sayBtn(L4(LL_T.qc),curLang(),L4(LR_T.read))}</div><div class="cmt-w">${set.map((x,i)=>`<div class="cmt lzz" data-t="${i}"><span>${esc(x.ch)}</span><span class="slot"></span></div>`).join('')}</div><div class="cml-w">${tiles.map(i=>`<button class="cml lzz" data-k="${i}">${esc(lLow(lang,set[i].ch))}</button>`).join('')}</div><div class="fb" id="cfb" style="text-align:center"></div>`;
  setTimeout(()=>{if(el.isConnected)say(L4(LL_T.qc),curLang())},300);
  const tryPut=(b,t)=>{const k=+b.dataset.k,ti=+t.dataset.t;if(k===ti){b.remove();$('.slot',t).textContent=lLow(lang,set[ti].ch);t.classList.add('done');sfx('good');say(lSnd(lang,set[ti].ch),lang);placed++;sel=null;
    if(placed===n)setTimeout(()=>ctx.win(L4(LL_T.cdone),wrong===0,()=>show(),'letters:case'),500)}
   else{wrong++;sfx('bad');say(lName(lang,set[k].ch),lang);b.classList.remove('sel');sel=null;b.style.transform='';}};
  $$('.cmt',el).forEach(t=>t.onclick=()=>{if(sel)tryPut(sel,t);else say(lName(lang,set[+t.dataset.t].ch),lang)});
  $$('.cml',el).forEach(b=>{let st=null,moved=false;
   b.onpointerdown=e=>{st=[e.clientX,e.clientY];moved=false;try{b.setPointerCapture(e.pointerId)}catch(_){}};
   b.onpointermove=e=>{if(!st)return;const dx=e.clientX-st[0],dy=e.clientY-st[1];if(!moved&&Math.hypot(dx,dy)>8){moved=true;b.classList.add('drag')}if(moved){b.style.transform=`translate(${dx}px,${dy}px) scale(1.08)`;$$('.cmt',el).forEach(t=>t.classList.remove('hit'));b.style.pointerEvents='none';const t=document.elementFromPoint(e.clientX,e.clientY);b.style.pointerEvents='';const tt=t&&t.closest('.cmt');if(tt)tt.classList.add('hit')}};
   b.onpointerup=b.onpointercancel=e=>{if(!st)return;st=null;b.classList.remove('drag');$$('.cmt',el).forEach(t=>t.classList.remove('hit'));
    if(moved){b.style.pointerEvents='none';const t=document.elementFromPoint(e.clientX,e.clientY);b.style.pointerEvents='';const tt=t&&t.closest('.cmt:not(.done)');if(tt&&e.type==='pointerup')tryPut(b,tt);else b.style.transform=''}
    else{$$('.cml',el).forEach(x=>x.classList.remove('sel'));sel=b;b.classList.add('sel');say(lSnd(lang,set[+b.dataset.k].ch),lang)}}})}
 // ---- Missing letter (picture + word with a gap) ----
 function missing(sc){const words=lenGate(ALPHA[lang].items.filter(x=>!x.note&&!/[\s-]/.test(x.word)),ctx,x=>x.word,{lang,need:5}),ord=lOrder(lang),known=new Set(ord.slice(0,poolN(ord.length)).map(x=>x.ch));const anyPos=tier(ctx,3)>=1;let last=null;
  lSeries(sc,{n:6,skill:'letters:missing',auto:true,make(){let it,parts,cand;
   for(let k=0;k<30;k++){it=pick(words);if(it===last)continue;parts=lSplit(lang,it.word);cand=parts.map((x,i)=>i).filter(i=>parts[i].ch&&(anyPos||i===0));if(cand.length&&(k>20||known.has(parts[0].ch)))break}
   last=it;const pos=anyPos?pick(cand):0,ans=parts[pos].ch,cs=x=>pos===0?x:lLow(lang,x);
   const others=shuffle(ord.filter(x=>x.ch!==ans)).slice(0,3).map(x=>x.ch);const opts=shuffle([ans,...others]);
   const w=parts.map((x,i)=>i===pos?'<i>?</i>':esc(x.s)).join('');
   return{prompt:esc(L4(LL_T.qm)),ps:[it.word,lang],psl:L4(LL_T.word),top:`<div class="lpic">${pic(it.pic)}</div><div class="mword lzz">${w}</div>`,opts:opts.map(o=>({h:`<span class="lzz">${esc(cs(o))}</span>`,s:[lSnd(lang,o),lang]})),r:opts.indexOf(ans),big:true}}})}
 // ---- Arabic letter forms: find the letter inside real words ----
 function formsFind(sc){const bank=[...ALPHA.ar.items.map(x=>x.word),...AR_EXTRA],ord=ALPHA.ar.items.filter(x=>x.ch!=='ا').slice(0,Math.max(10,Math.ceil(27*(tier(ctx,3)+1)/3)));
  lSeries(sc,{n:6,skill:'letters:arabic forms',auto:true,make(){let t,yes,no;for(let k=0;k<40;k++){t=pick(ord).ch;yes=bank.filter(w=>arBare(w).includes(t));no=bank.filter(w=>!arBare(w).includes(t)&&!((t==='ت'||t==='ه')&&arBare(w).includes('ة')));if(yes.length&&no.length>=3)break}
   const ans=pick(yes),opts=shuffle([ans,...shuffle(no).slice(0,3)]);
   const fm=NONJOIN.includes(t)?[['alone',t],['end',TATW+t]]:[['alone',t],['start',t+TATW],['mid',TATW+t+TATW],['end',TATW+t]];
   return{prompt:esc(L4(LL_T.qf)),ps:[lName('ar',t),'ar'],psl:L4(LL_T.name),top:`<div class="lforms ar" dir="rtl" lang="ar" style="justify-content:center;margin-bottom:12px">${fm.map(([k,g])=>`<span><b>${g}</b>${esc(L4(LL_T[k]))}</span>`).join('')}</div>`,opts:opts.map(w=>({h:`<span class="arw">${esc(w)}</span>`,s:[w,'ar'],rtl:true})),r:opts.indexOf(ans)}}})}
 // ---- Harakat lab: بَ بِ بُ ----
 function harakat(sc){const L=ALPHA.ar.items.map(x=>x.ch==='ا'?'أ':x.ch),pool=L.slice(0,Math.max(8,Math.ceil(28*(tier(ctx,3)+1)/3))),mix=tier(ctx,3)>=1;
  lSeries(sc,{n:8,skill:'letters:harakat',auto:true,make(){const hz=(c,x)=>(c==='أ'&&x[0]==='ِ'?'إ':c)+x[0];const t=pick(pool),h=pick(HARAKA),ans=hz(t,h);let set=HARAKA.map(x=>hz(t,x));
   if(mix){const u=pick(pool.filter(x=>x!==t));set=[ans,...shuffle(HARAKA.filter(x=>x!==h)).slice(0,1).map(x=>hz(t,x)),hz(u,h),hz(u,pick(HARAKA))];set=[...new Set(set)]}
   const opts=shuffle(set);
   return{prompt:esc(L4(LL_T.qs)),ps:[ans,'ar'],psl:L4(LR_T.sound),opts:opts.map(o=>{const hk=HARAKA.find(x=>o.endsWith(x[0]));return{h:`<span class="hb" dir="rtl" lang="ar">${o}</span><small>${hk[1]} (${hk[2]})</small>`,s:[o,'ar']}}),r:opts.indexOf(ans),big:true}}})}
 show();
}};

// ---------- Times tables: tiers, calm / timed / missing-number rounds ----------
const TT_T={mastered:{en:'Mastered',uz:'Oʻzlashtirildi',ru:'Выучено',ar:'أتقنت'},of:{en:'of',uz:'/',ru:'из',ar:'من'},facts:{en:'facts',uz:'misol',ru:'примеров',ar:'حقيقة'},
 calm:{en:'Calm 10 (no timer)',uz:'Tinch 10 (vaqtsiz)',ru:'Спокойные 10 (без таймера)',ar:'١٠ بهدوء (بلا مؤقت)'},timed:{en:'60-second round',uz:'60 soniyalik raund',ru:'Раунд 60 секунд',ar:'جولة ٦٠ ثانية'},miss:{en:'Missing number',uz:'Yashirin son',ru:'Пропущенное число',ar:'العدد الناقص'},
 locked:{en:'locked',uz:'yopiq',ru:'закрыто',ar:'مغلق'},unlock:{en:'Get 8 out of 10 facts in a colour green ✓ to unlock the next colour.',uz:'Keyingi rangni ochish uchun shu rangdagi 10 ta misoldan 8 tasini yashil ✓ qiling.',ru:'Сделай зелёными ✓ 8 из 10 примеров цвета, чтобы открыть следующий.',ar:'اجعل ٨ من كل ١٠ حقائق في اللون خضراء ✓ لتفتح اللون التالي.'},
 key:{en:'Green ✓ = mastered (right 3 times in a row, quickly). Yellow = practising.',uz:'Yashil ✓ = oʻzlashtirilgan (ketma-ket 3 marta, tez). Sariq = mashq qilinmoqda.',ru:'Зелёный ✓ = выучено (3 раза подряд, быстро). Жёлтый = тренируется.',ar:'الأخضر ✓ = أتقنته (٣ مرات متتالية بسرعة). الأصفر = قيد التدريب.'},
 best:{en:'Your best',uz:'Eng yaxshi natijangiz',ru:'Твой рекорд',ar:'أفضل نتيجة لك'},newbest:{en:'New best!',uz:'Yangi rekord!',ru:'Новый рекорд!',ar:'رقم قياسي جديد!'},more:{en:'more than last time!',uz:'oldingisidan koʻp!',ru:'больше, чем в прошлый раз!',ar:'أكثر من المرة السابقة!'},
 right:{en:'right',uz:'toʻgʻri',ru:'верно',ar:'صحيحة'},topr:{en:'to practise',uz:'mashq uchun',ru:'потренировать',ar:'للتدريب'},again:{en:'Another round',uz:'Yana bir raund',ru:'Ещё раунд',ar:'جولة أخرى'},chart:{en:'See my chart',uz:'Jadvalim',ru:'Моя таблица',ar:'جدولي'},
 timedLock:{en:'Master 10 facts to open the 60-second round.',uz:'60 soniyalik raund uchun 10 ta misolni oʻzlashtiring.',ru:'Выучи 10 примеров, чтобы открыть раунд на 60 секунд.',ar:'أتقن ١٠ حقائق لفتح جولة ٦٠ ثانية.'}};
const TT_D={calm:{en:'10 questions, no clock. Take your time.',uz:'10 ta savol, vaqt yoʻq. Shoshilmang.',ru:'10 вопросов без таймера. Не спеши.',ar:'١٠ أسئلة بلا مؤقت. خذ وقتك.'},
 timed:{en:'Answer as many as you can in 60 seconds.',uz:'60 soniyada imkon qadar koʻp javob bering.',ru:'Ответь на как можно больше за 60 секунд.',ar:'أجب عن أكبر عدد ممكن في ٦٠ ثانية.'},
 miss:{en:'Find the hidden number: 4 × ? = 20 (answer 5).',uz:'Yashirin sonni toping: 4 × ? = 20 (javob 5).',ru:'Найди спрятанное число: 4 × ? = 20 (ответ 5).',ar:'جد العدد المخفي: ٤ × ؟ = ٢٠ (الجواب ٥).'}};
const TT_TIERS=[{n:'Bronze',c:'#B07A4A',t:[2,5,10]},{n:'Silver',c:'#8E9AA6',t:[3,4]},{n:'Gold',c:'#C9A227',t:[6,7,8,9]},{n:'Platinum',c:'#6F8F8A',t:[11,12]},{n:'Diamond',c:'#4A7FA8',t:[]}];
const ttSay=(q,l)=>{const{a,b,c,ty}=q;return ty==='div'?{en:`${c} divided by ${a}`,uz:`${c} ni ${a} ga boʻling`,ru:`${c} разделить на ${a}`,ar:`${c} تقسيم ${a}`}[l]:ty==='miss'?{en:`${a} times what makes ${c}?`,uz:`${a} karra nechchi ${c} boʻladi?`,ru:`${a} умножить на сколько будет ${c}?`,ar:`${a} في كم يساوي ${c}؟`}[l]:{en:`${a} times ${b}`,uz:`${a} karra ${b}`,ru:`${a} умножить на ${b}`,ar:`${a} في ${b}`}[l]};
ACT.tables={kind:'lesson',subj:'Math',title:'Times Tables Challenge',noLevel:true,desc:'Times tables three ways: calm, 60-second or missing-number rounds.',run(ctx){
 const p=ctx.p;p.tt=p.tt||{};p.ttBest=p.ttBest||{};const age=ageOf(p),young=age<8,pre=isPreReader(p),lang=curLang();
 const lim=age<=8?6:age<=10?5:4;// seconds allowed for "mastered", scaled by age
 css('ttcss',`.ttg{display:grid;gap:2px;font-size:11px;font-weight:800;max-width:560px}.ttg span{aspect-ratio:1;display:grid;place-items:center;border-radius:5px}.ttg .h{color:var(--mut)}.ttg .m2{background:#3F7346;color:#fff}.ttg .m1{background:#F2D99A;color:var(--ink)}.ttg .m0{background:var(--soft);color:var(--ink)}
 .tk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;max-width:300px;margin:10px auto}.tk button{height:60px;border-radius:14px;border:0;font-size:24px;font-weight:800;background:linear-gradient(#FFFBF2,#EFE4CE);color:#313B33;box-shadow:0 3px 0 #CDBB97}.tk button:disabled{opacity:.5}.tq{font-size:48px;font-weight:900;text-align:center;font-family:"Cormorant Garamond",serif}
 .tiers{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 12px}.tiers span{padding:5px 12px;border-radius:14px;font-weight:800;font-size:13px;color:#fff}.tiers span.lk{background:var(--soft)!important;color:var(--mut)}
  .ttms{display:grid;gap:8px;margin:4px 0 10px}.ttm{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:start;padding:10px 14px;min-height:56px;border-radius:14px;border:2px solid var(--line);background:var(--card);color:var(--ink)}.ttm b{font-size:17px}.ttm small{font-size:13px;color:var(--mut);font-weight:600}.ttm.pri{background:var(--pri);border-color:var(--pri);color:var(--onpri)}.ttm.pri small{color:inherit;opacity:.85}.ttm:disabled{opacity:.5}`);
 const key=(a,b)=>Math.min(a,b)+'x'+Math.max(a,b);const st=k=>p.tt[k]||{c:0,w:0,t:9,s:0};
 const level=k=>{const s=st(k);return s.s>=3&&s.t<lim?2:s.c>0?1:0};
 const tOf=x=>{const i=TT_TIERS.findIndex(T=>T.t.includes(x));return i<0?0:i};
 const facts=[],seen=new Set();const add=(a,b)=>{const k=key(a,b);if(!seen.has(k)){seen.add(k);facts.push([Math.min(a,b),Math.max(a,b)])}};
 if(young)[2,5,10].forEach(a=>{for(let b=1;b<=10;b++)add(a,b)});else for(let a=2;a<=12;a++)for(let b=a;b<=12;b++)add(a,b);
 const fTier=([a,b])=>young?0:Math.min(a===1?9:tOf(a),b===1?9:tOf(b));
 const frac=t=>{const f=facts.filter(x=>fTier(x)===t);return f.length?f.filter(x=>level(key(...x))===2).length/f.length:1};
 const curTier=()=>{if(young)return 0;let t=0;while(t<4&&frac(t)>=.8)t++;return t};
 const active=()=>{const t=curTier();return facts.filter(x=>fTier(x)<=Math.min(t,3))};
 const mastered=()=>facts.filter(x=>level(key(...x))===2).length;
 function home(){const t=curTier(),rows=young?[2,5,10]:[2,3,4,5,6,7,8,9,10,11,12],cols=young?[1,2,3,4,5,6,7,8,9,10]:[2,3,4,5,6,7,8,9,10,11,12];
  const timedOK=!young||mastered()>=10;
  const mb=(id,k,on)=>`<button class="ttm ${k==='calm'?'pri':''}" id="${id}" ${on?'':'disabled'}><b>${esc(L4(TT_T[k]))}</b><small>${esc(L4(TT_D[k]))}</small></button>`;
  ctx.el.innerHTML=`<p class="prompt" style="margin-top:0">${esc(L4(TT_T.mastered))} ${mastered()} ${esc(L4(TT_T.of))} ${facts.length} ${esc(L4(TT_T.facts))}</p>
  <div class="ttms">${mb('gc','calm',true)}${mb('gt','timed',timedOK)}${mb('gm','miss',true)}</div>
  ${timedOK?(p.ttBest.timed?`<p class="small muted">${esc(L4(TT_T.best))} (60 s): ${p.ttBest.timed}</p>`:''):`<p class="small muted">${esc(L4(TT_T.timedLock))}</p>`}
  <div class="tiers">${(young?TT_TIERS.slice(0,1):TT_TIERS).map((T,i)=>`<span class="${i>t?'lk':''}" style="background:${T.c}" title="${i>t?esc(L4(TT_T.unlock)):''}">${i>t?'🔒 ':''}${T.n}${T.t.length?' ×'+T.t.join(' ×'):' ÷'}</span>`).join('')}</div>
  ${young?'':`<p class="small muted" style="margin:-6px 0 10px">${esc(L4(TT_T.unlock))}</p>`}
  <div class="ttg" style="grid-template-columns:28px repeat(${cols.length},minmax(0,1fr))"><span class="h">×</span>${cols.map(n=>`<span class="h">${n}</span>`).join('')}${rows.map(a=>`<span class="h">${a}</span>`+cols.map(b=>{const l=level(key(a,b)),on=seen.has(key(a,b));return `<span class="${on?'m'+l:''}">${l===2?'✓':a*b}</span>`}).join('')).join('')}</div>
  <p class="small muted">${esc(L4(TT_T.key))}</p>`;
  $('#gc').onclick=()=>round('calm');$('#gt').onclick=()=>round('timed');$('#gm').onclick=()=>round('miss')}
 function round(mode){const timed=mode==='timed',N=10,end=performance.now()+60000;let q=null,qt,ans='',right=0,wrong=0,asked=0,timer=null,pend=null,done=false,lock=false,lastK=null;
  const pool=active(),div=curTier()>=4;
  const next=()=>{pend=null;if(done||!ctx.el.isConnected)return;if(!timed&&asked>=N)return finish();
   let f;for(let k=0;k<5;k++){const w=pool.map(x=>{const s=st(key(...x));return[x,1+(2-level(key(...x)))*3+Math.min(s.w,6)*.4]});let tot=w.reduce((a,x)=>a+x[1],0),r=Math.random()*tot;for(const[x,v]of w){r-=v;if(r<=0){f=x;break}}f=f||pool[0];if(key(...f)!==lastK)break}
   lastK=key(...f);const[a,b]=Math.random()<.5?f:[f[1],f[0]];let ty='mul';if(mode==='miss')ty=!young&&Math.random()<.5?'div':'miss';else if(timed&&div&&Math.random()<.3)ty='div';
   q={a,b,c:a*b,ty,k:key(a,b),ans:ty==='mul'?a*b:b};asked++;ans='';qt=performance.now();lock=false;draw();if(pre||young)say(ttSay(q,lang),lang)};
  const qtxt=()=>q.ty==='div'?`${q.c} ÷ ${q.a} = <span style="color:var(--brass)">${ans||'?'}</span>`:q.ty==='miss'?`${q.a} × <span style="color:var(--brass)">${ans||'?'}</span> = ${q.c}`:`${q.a} × ${q.b} = <span style="color:var(--brass)">${ans||'?'}</span>`;
  const draw=()=>{const left=Math.max(0,Math.ceil((end-performance.now())/1000));ctx.el.innerHTML=`<div class="row" style="justify-content:space-between"><span class="pill" id="tl">${timed?'⏱ '+left+'s':asked+' / '+N}</span>${sayBtn(ttSay(q,lang),lang,L4(LR_T.read))}<span class="pill">✓ ${right} · ✗ ${wrong}</span></div><div class="tq">${qtxt()}</div><div class="fb" id="tf" style="text-align:center"></div><div class="tk">${[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(k=>`<button data-k="${k}" ${lock?'disabled':''}>${k}</button>`).join('')}</div>`;
   $$('[data-k]',ctx.el).forEach(b=>b.onclick=()=>press(b.dataset.k))};
  const press=k=>{if(done||lock)return;if(k==='⌫')ans=ans.slice(0,-1);else if(k==='✓')return check();else if(ans.length<3)ans+=k;sfx('tap');const t=$('.tq',ctx.el);if(t)t.innerHTML=qtxt()};
  const check=()=>{if(done||lock||!ans)return;const s={...st(q.k)};const ok=+ans===q.ans,secs=(performance.now()-qt)/1000;
   if(ok){right++;s.c++;s.s++;if(q.ty==='mul')s.t=s.t===9?secs:(s.t*.6+secs*.4);if(s.s>=3&&s.w>0)s.w=Math.max(0,s.w-1);p.tt[q.k]=s;save();sfx('good');lock=true;pend=setTimeout(next,timed?150:500)}
   else{wrong++;s.w++;s.s=0;p.tt[q.k]=s;save();sfx('bad');lock=true;draw();const fb=$('#tf',ctx.el);fb.className='fb bad';fb.textContent=q.ty==='div'?`${q.c} ÷ ${q.a} = ${q.b}`:`${q.a} × ${q.b} = ${q.c}`;pend=setTimeout(next,1400)}};
  const kh=e=>{if(!ctx.el.isConnected||done){removeEventListener('keydown',kh);return}if(/^\d$/.test(e.key))press(e.key);else if(e.key==='Backspace')press('⌫');else if(e.key==='Enter')check()};addEventListener('keydown',kh);
  if(timed)timer=setInterval(()=>{if(!ctx.el.isConnected||done)return clearInterval(timer);if(performance.now()>=end)finish();else{const pl=$('#tl',ctx.el);if(pl)pl.textContent='⏱ '+Math.ceil((end-performance.now())/1000)+'s'}},250);
  const finish=()=>{if(done)return;done=true;clearInterval(timer);clearTimeout(pend);removeEventListener('keydown',kh);save();
   const tot=right+wrong,acc=tot?right/tot:0,pass=timed?(right>=(young?5:8)&&acc>=.7):(right>=7);
   const prev=p.ttBest[mode]||0,better=right>prev;if(better&&right>0)p.ttBest[mode]=right;
   if(right>0)ctx.task(pass,'times tables',{ok:pass});else save();// no star without a pass, none at all with 0 right
   if(pass)celebrate(ctx.el);
   ctx.el.innerHTML=`<div style="text-align:center">${pass?STAR:''}<h2>${right} ${esc(L4(TT_T.right))}${timed?' · 60 s':''}</h2><p class="muted">${wrong} ${esc(L4(TT_T.topr))} · ${Math.round(acc*100)}%</p>
   ${right>0&&better?`<p class="fb ok">${esc(L4(TT_T.newbest))}${prev?` +${right-prev} ${esc(L4(TT_T.more))}`:''}</p>`:prev?`<p class="small muted">${esc(L4(TT_T.best))}: ${prev}</p>`:''}
   <div class="row" style="justify-content:center"><button class="btn pri" id="ag">${esc(L4(TT_T.again))}</button><button class="btn" id="hm">${esc(L4(TT_T.chart))}</button></div></div>`;$('#ag').onclick=()=>round(mode);$('#hm').onclick=home};
  next()}
 home();
}};

// ---------- Telling time: level ladder, set-the-clock, salah times ----------
const CK_T={read:{en:'Read the clock',uz:'Soatni oʻqi',ru:'Узнай время',ar:'اقرأ الساعة'},set:{en:'Set the clock',uz:'Soatni qoʻy',ru:'Поставь время',ar:'اضبط الساعة'},salah:{en:'Salah times',uz:'Namoz vaqtlari',ru:'Время намаза',ar:'أوقات الصلاة'},
 q:{en:'What time does the clock show?',uz:'Soat necha boʻldi?',ru:'Который час на часах?',ar:'كم الساعة؟'},q24:{en:'Write this time as 24-hour time.',uz:'Bu vaqtni 24 soatlik koʻrinishda yozing.',ru:'Запиши это время в 24-часовом формате.',ar:'اكتب هذا الوقت بنظام ٢٤ ساعة.'},
 morning:{en:'in the morning',uz:'ertalab',ru:'утром',ar:'صباحًا'},afternoon:{en:'in the afternoon',uz:'tushdan keyin',ru:'днём',ar:'بعد الظهر'},evening:{en:'in the evening',uz:'kechqurun',ru:'вечером',ar:'مساءً'},
 h1:{en:'The short hand shows the hour, the long hand the minutes.',uz:'Qisqa mil soatni, uzun mil daqiqani koʻrsatadi.',ru:'Короткая стрелка — часы, длинная — минуты.',ar:'العقرب القصير للساعات، والطويل للدقائق.'},
 h2:{en:'Count the minutes in fives: 5, 10, 15…',uz:'Daqiqalarni beshtalab sanang: 5, 10, 15…',ru:'Считай минуты по пять: 5, 10, 15…',ar:'عُدّ الدقائق خمسًا خمسًا: ٥، ١٠، ١٥…'},
 h3:{en:'Look where the short hand is: the hour it has just passed.',uz:'Qisqa milga qarang: u oʻtgan soatni koʻrsatadi.',ru:'Посмотри на короткую стрелку: это час, который она уже прошла.',ar:'انظر إلى العقرب القصير: إنه الساعة التي تجاوزها للتو.'},
 make:{en:'Make the clock show',uz:'Soatni shunday qoʻying:',ru:'Поставь на часах',ar:'اجعل الساعة تشير إلى'},drag:{en:'Drag the long hand. The short hand follows.',uz:'Uzun milni suring. Qisqa mil ergashadi.',ru:'Двигай длинную стрелку — короткая пойдёт следом.',ar:'اسحب العقرب الطويل، والقصير يتبعه.'},
 hour:{en:'hour',uz:'soat',ru:'час',ar:'ساعة'},check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'},notyet:{en:'Not yet — your clock shows',uz:'Hali emas — soatingiz koʻrsatmoqda:',ru:'Пока нет — на твоих часах',ar:'ليس بعد — ساعتك تشير إلى'},
 real:{en:'Today’s times for our city. Times may differ from your masjid.',uz:'Shahrimiz uchun bugungi vaqtlar. Masjidingiz vaqtlari biroz farq qilishi mumkin.',ru:'Время на сегодня для нашего города. Время в вашей мечети может немного отличаться.',ar:'أوقات اليوم لمدينتنا، وقد تختلف قليلًا عن مسجدك.'},
 gen:{en:'Example times. A parent can turn on salah times for your city in Settings.',uz:'Namuna vaqtlar. Ota-ona sozlamalarda shahringiz uchun namoz vaqtlarini yoqishi mumkin.',ru:'Примерное время. Родитель может включить время намаза для вашего города в настройках.',ar:'أوقات للتمثيل فقط. يمكن لأحد الوالدين تفعيل أوقات الصلاة لمدينتكم في الإعدادات.'},
 setP:{en:'is at',uz:'vaqti',ru:'в',ar:'في'},howlong:{en:'How long is it from {a} to {b}?',uz:'{a} dan {b} gacha qancha vaqt?',ru:'Сколько времени от {a} до {b}?',ar:'كم من الوقت بين {a} و{b}؟'},
 win:{en:'Right on time!',uz:'Aynan vaqtida!',ru:'Точно вовремя!',ar:'في الوقت تمامًا!'}};
const CK_D={read:{en:'Look at the clock, then tap the time it shows.',uz:'Soatga qarang va u koʻrsatgan vaqtni bosing.',ru:'Посмотри на часы и нажми время, которое они показывают.',ar:'انظر إلى الساعة ثم اضغط على الوقت الذي تشير إليه.'},
 set:{en:'Drag the long hand (or use − hour / + hour) to make the time, then tap Check.',uz:'Uzun milni suring (yoki − soat / + soat) va Tekshirishni bosing.',ru:'Двигай длинную стрелку (или − час / + час), потом нажми «Проверить».',ar:'اسحب العقرب الطويل (أو − ساعة / + ساعة) ثم اضغط تحقّق.'},
 salah:{en:'Practise with prayer times: set the clock to Fajr, Dhuhr, Asr, Maghrib or Isha.',uz:'Namoz vaqtlari bilan mashq: soatni Bomdod, Peshin, Asr, Shom yoki Xuftonga qoʻying.',ru:'Тренируйся на времени намаза: поставь часы на Фаджр, Зухр, Аср, Магриб или Иша.',ar:'تدرّب بأوقات الصلاة: اضبط الساعة على الفجر أو الظهر أو العصر أو المغرب أو العشاء.'}};
const CK_CTX=[{en:'Quran class starts at {a} and ends at {b}. How long is it?',uz:'Qurʼon darsi {a} da boshlanib, {b} da tugaydi. Dars qancha davom etadi?',ru:'Урок Корана начинается в {a} и заканчивается в {b}. Сколько он длится?',ar:'يبدأ درس القرآن الساعة {a} وينتهي الساعة {b}. كم مدته؟',k:'d'},
 {en:'The bus leaves at {a} and arrives at {b}. How long is the ride?',uz:'Avtobus {a} da joʻnab, {b} da yetib keladi. Yoʻl qancha vaqt oladi?',ru:'Автобус отправляется в {a} и прибывает в {b}. Сколько длится поездка?',ar:'تنطلق الحافلة الساعة {a} وتصل الساعة {b}. كم تستغرق الرحلة؟',k:'d'},
 {en:'We put the bread in the oven at {a}. It bakes for {d}. When is it ready?',uz:'Nonni {a} da pechga qoʻydik. U {d} pishadi. Qachon tayyor boʻladi?',ru:'Мы поставили хлеб в печь в {a}. Он печётся {d}. Когда он будет готов?',ar:'وضعنا الخبز في الفرن الساعة {a}، ويُخبز لمدة {d}. متى يجهز؟',k:'e',mx:45},
 {en:'Homework starts at {a} and takes {d}. When will it be finished?',uz:'Uy vazifasi {a} da boshlanadi va {d} davom etadi. Qachon tugaydi?',ru:'Домашнее задание начинается в {a} и занимает {d}. Когда оно закончится?',ar:'يبدأ الواجب الساعة {a} ويستغرق {d}. متى ينتهي؟',k:'e'},
 {en:'Grandma comes to visit at {a} and goes home at {b}. How long is her visit?',uz:'Buvijon {a} da mehmonga kelib, {b} da uyiga ketadi. U qancha vaqt boʻladi?',ru:'Бабушка приходит в гости в {a} и уходит домой в {b}. Сколько длится её визит?',ar:'تأتي الجدة للزيارة الساعة {a} وتعود إلى بيتها الساعة {b}. كم مدة زيارتها؟',k:'d'},
 {en:'We leave home for the masjid at {a} and arrive at {b}. How long is the trip?',uz:'Uydan masjidga {a} da chiqib, {b} da yetib boramiz. Yoʻl qancha vaqt oladi?',ru:'Мы выходим из дома в мечеть в {a} и приходим в {b}. Сколько длится дорога?',ar:'نخرج من البيت إلى المسجد الساعة {a} ونصل الساعة {b}. كم تستغرق الطريق؟',k:'d',mx:45},
 {en:'The football match starts at {a} and ends at {b}. How long does it last?',uz:'Futbol oʻyini {a} da boshlanib, {b} da tugaydi. Oʻyin qancha davom etadi?',ru:'Футбольный матч начинается в {a} и заканчивается в {b}. Сколько он длится?',ar:'تبدأ مباراة كرة القدم الساعة {a} وتنتهي الساعة {b}. كم تستمر؟',k:'d',mn:45},
 {en:'We start the drive to Grandpa’s house at {a}. The drive takes {d}. When do we arrive?',uz:'Bobomnikiga {a} da yoʻlga chiqamiz. Yoʻl {d} davom etadi. Qachon yetib boramiz?',ru:'Мы выезжаем к дедушке в {a}. Дорога занимает {d}. Когда мы приедем?',ar:'ننطلق بالسيارة إلى بيت الجد الساعة {a}، والطريق تستغرق {d}. متى نصل؟',k:'e'},
 {en:'The library opens at {a}. We leave at {b}. How long were we there?',uz:'Kutubxona {a} da ochiladi. Biz {b} da chiqib ketamiz. U yerda qancha vaqt boʻldik?',ru:'Библиотека открывается в {a}. Мы уходим в {b}. Сколько времени мы там пробыли?',ar:'تفتح المكتبة الساعة {a}، ونغادر الساعة {b}. كم بقينا هناك؟',k:'d'},
 {en:'Swimming lessons start at {a} and last {d}. When do they finish?',uz:'Suzish darsi {a} da boshlanadi va {d} davom etadi. Qachon tugaydi?',ru:'Урок плавания начинается в {a} и длится {d}. Когда он закончится?',ar:'يبدأ درس السباحة الساعة {a} ويستمر {d}. متى ينتهي؟',k:'e',mx:60},
 {en:'Mum starts planting seeds in the garden at {a} and finishes at {b}. How long did she work?',uz:'Onam bogʻda {a} da urugʻ eka boshlab, {b} da tugatdi. U qancha vaqt ishladi?',ru:'Мама начала сажать семена в саду в {a} и закончила в {b}. Сколько она работала?',ar:'بدأت أمي زراعة البذور في الحديقة الساعة {a} وانتهت الساعة {b}. كم عملت؟',k:'d'}];
const ckFmt=(h,m)=>`${h}:${String(m).padStart(2,'0')}`;
const ckWords=(h,m,l)=>{const n=h%12+1,ordRu=['первого','второго','третьего','четвёртого','пятого','шестого','седьмого','восьмого','девятого','десятого','одиннадцатого','двенадцатого'][n-1];
 if(l==='uz')return m===0?`soat ${h}`:m===30?`soat ${h} yarim`:m<30?`soat ${h} dan ${m} daqiqa oʻtdi`:`soat ${n} ga ${60-m} daqiqa qoldi`;
 if(l==='ru')return m===0?`ровно ${h}`:m===30?`половина ${ordRu}`:m===15?`четверть ${ordRu}`:m===45?`без четверти ${n}`:m<30?`${m} мин. ${ordRu}`:`без ${60-m} мин. ${n}`;
 if(l==='ar')return m===0?`الساعة ${h}`:m===30?`الساعة ${h} والنصف`:m===15?`الساعة ${h} والربع`:m===45?`الساعة ${n} إلا ربعًا`:m<30?`الساعة ${h} و${m} دقيقة`:`الساعة ${n} إلا ${60-m} دقيقة`;
 return m===0?`${h} o’clock`:m===30?`half past ${h}`:m===15?`quarter past ${h}`:m===45?`quarter to ${n}`:m<30?`${m} minute${m===1?'':'s'} past ${h}`:`${60-m} minute${m===59?'':'s'} to ${n}`};
const ckDur=(d,l)=>{const h=Math.floor(d/60),m=d%60;const U={en:['hour','hours','minutes'],uz:['soat','soat','daqiqa'],ru:['ч','ч','мин'],ar:['ساعة','ساعات','دقيقة']}[l]||['hour','hours','minutes'];return [h?`${h} ${h===1?U[0]:U[1]}`:'',m?`${m} ${U[2]}`:''].filter(Boolean).join(' ')};
ACT.clock={kind:'game',subj:'Math',title:'What Time Is It?',desc:'Read and set the clock, from o’clock to any minute, and practise with salah times.',run(ctx){
 const p=ctx.p,lang=curLang(),pre=isPreReader(p);let mode=SES.ui.ckMode||'read';
 const STEP=['oclock','half','quarter','five','minute','elapsed','h24'];
 const stepNow=()=>{const base=[0,2,3,4][ctx.L]||0,cap=ctx.L===0?((ctx.grade|0)<=0?2:3):6;// K: up to quarters; G1–2: up to 5 minutes
 return Math.min(cap,base+tier(ctx,7))};
 const face=(h,m,o={})=>{const ha=((h%12)+m/60)*30,ma=m*6;let ticks='';for(let i=0;i<60;i++){const a=i*6*Math.PI/180,r1=i%5?88:82;ticks+=`<line x1="${100+Math.sin(a)*r1}" y1="${100-Math.cos(a)*r1}" x2="${100+Math.sin(a)*92}" y2="${100-Math.cos(a)*92}" stroke="#313B33" stroke-width="${i%5?1:3}"/>`}
  let nums='';for(let i=1;i<=12;i++){const a=i*30*Math.PI/180;nums+=`<text x="${100+Math.sin(a)*68}" y="${106-Math.cos(a)*68}" text-anchor="middle" font-size="17" font-weight="800" fill="#313B33" font-family="Nunito Sans,sans-serif">${i}</text>`;if(o.ring)nums+=`<text x="${100+Math.sin(a)*106}" y="${104-Math.cos(a)*106}" text-anchor="middle" font-size="10" font-weight="800" fill="#1F8A87" font-family="Nunito Sans,sans-serif">${(i*5)%60||'00'}</text>`}
  return `<svg viewBox="${o.ring?'-16 -16 232 232':'0 0 200 200'}" class="ckf" ${o.id?`id="${o.id}"`:''} style="width:min(260px,72vw);display:block;margin:0 auto;touch-action:none"><circle cx="100" cy="100" r="96" fill="#FFFBF2" stroke="#9C7B45" stroke-width="6"/>${ticks}${nums}<line id="ckh" x1="100" y1="100" x2="${100+Math.sin(ha*Math.PI/180)*45}" y2="${100-Math.cos(ha*Math.PI/180)*45}" stroke="${o.hh?'#B0413E':'#313B33'}" stroke-width="7" stroke-linecap="round"/><line id="ckm" x1="100" y1="100" x2="${100+Math.sin(ma*Math.PI/180)*72}" y2="${100-Math.cos(ma*Math.PI/180)*72}" stroke="#9C7B45" stroke-width="${o.set?6:4}" stroke-linecap="round"/>${o.set?`<circle id="ckk" cx="${100+Math.sin(ma*Math.PI/180)*72}" cy="${100-Math.cos(ma*Math.PI/180)*72}" r="10" fill="#9C7B45" opacity=".85"/>`:''}<circle cx="100" cy="100" r="6" fill="#313B33"/></svg>`};
 const head=()=>`${lSeg([['read',L4(CK_T.read)],['set',L4(CK_T.set)],['salah',L4(CK_T.salah)]],mode,'ck',{desc:L4(CK_D[mode])})}<div id="ckb"></div>`;
 function show(){ctx.el.innerHTML=head();$$('[data-ck]',ctx.el).forEach(b=>b.onclick=()=>{mode=SES.ui.ckMode=b.dataset.ck;show()});const sub={...ctx,el:$('#ckb',ctx.el)};
  if(mode==='read')readQ(sub);else if(mode==='set')setQ(sub,null);else salahQ(sub)}
 const minsFor=s=>s<=0?[0]:s===1?[0,30]:s===2?[0,15,30,45]:s===3||s>=5?[0,5,10,15,20,25,30,35,40,45,50,55]:[...Array(60).keys()];
 function readQ(sc){let s=stepNow();if(s>0&&Math.random()<.3)s=rnd(0,s-1);// some review of earlier steps
  let h=rnd(1,12);let m=pick(minsFor(s===6?3:s));if(s===4&&m%5===0)m=rnd(1,59);
  const nxt=()=>readQ(sc),skill='clock:'+STEP[s];
  if(s===5){const c=pick(CK_CTX),d=pick(c.mx?[15,20,25,30,35,40,45,50,55,60].filter(x=>x<=c.mx):[15,20,25,30,35,40,45,50,55,60,75,90,105,120].filter(x=>x>=(c.mn||0))),t2=h*60+m+d,h2=((Math.floor(t2/60)-1)%12)+1,m2=t2%60,fill=x=>L4(c).replace('{a}',ckFmt(h,m)).replace('{b}',ckFmt(h2,m2)).replace('{d}',ckDur(d,lang));
   let ans,set;if(c.k==='d'){ans=ckDur(d,lang);set=[d+5,d-5,d+10,d-10,d+15,d+60].filter(x=>x>0).map(x=>ckDur(x,lang))}else{ans=ckFmt(h2,m2);set=[5,-5,10,-10,60,-60].map(x=>{const t=t2+x;return ckFmt(((Math.floor(t/60)-1)%12+12)%12+1,((t%60)+60)%60)})}
   const opts=shuffle([ans,...shuffle([...new Set(set)].filter(x=>x!==ans)).slice(0,3)]);
   return lAsk(sc,{prompt:esc(fill()),ps:[fill(),lang],top:face(h,m),opts:opts.map(o=>({h:esc(o),s:[o,lang]})),r:opts.indexOf(ans),retry:true,onDone:f=>ctx.win(L4(CK_T.win),f,nxt,skill)})}
  if(s===6){const part=pick(['morning','afternoon','evening']),hh=part==='morning'?rnd(5,11):part==='afternoon'?pick([12,1,2,3,4,5]):rnd(6,11),HH=part==='morning'?hh:hh===12?12:hh+12;h=hh;
   const f24=(x,mm)=>`${String(x).padStart(2,'0')}:${String(mm).padStart(2,'0')}`;const ans=f24(HH,m);const set=[f24(h%12,m),f24((HH+12)%24,m),f24((HH+1)%24,m),f24((HH+23)%24,m),f24(HH,(m+30)%60)].filter(x=>x!==ans);
   const opts=shuffle([ans,...shuffle([...new Set(set)]).slice(0,3)]);
   return lAsk(sc,{prompt:`${esc(L4(CK_T.q24))}<br><span class="small muted">${esc(L4(CK_T[part]))}</span>`,ps:[L4(CK_T.q24)+' '+L4(CK_T[part]),lang],top:face(h,m),opts:opts.map(o=>({h:esc(o),s:[o,lang]})),r:opts.indexOf(ans),retry:true,onDone:f=>ctx.win(L4(CK_T.win),f,nxt,skill)})}
  // reading the face: smart distractors (hour off by one, hands swapped, mirrored minutes)
  const ans=ckFmt(h,m),gran=minsFor(s),cand=[ckFmt(h%12+1,m),ckFmt((h+10)%12+1,m)];
  if(m%5===0&&m)cand.push(ckFmt(m/5,(h*5)%60));if(m&&m!==30)cand.push(ckFmt(h,60-m));
  while(cand.length<8)cand.push(ckFmt(Math.random()<.5?h:rnd(1,12),pick(gran)));
  const others=[...new Set(cand)].filter(x=>x!==ans).slice(0,3);const opts=shuffle([ans,...others]);const words=s<=2;
  const label=o=>{const[hh,mm]=o.split(':').map(Number);return `${esc(o)}${words?`<small>${esc(ckWords(hh,mm,lang))}</small>`:''}`};
  lAsk(sc,{prompt:esc(L4(CK_T.q)),ps:[L4(CK_T.q),lang],top:`<div id="ckw">${face(h,m)}</div>`,opts:opts.map(o=>{const[hh,mm]=o.split(':').map(Number);return{h:label(o),s:[ckWords(hh,mm,lang),lang]}}),r:opts.indexOf(ans),retry:true,
   hint:t=>L4(t===1?CK_T.h1:t===2?CK_T.h2:CK_T.h3),onWrong:t=>{const w=$('#ckw',sc.el);if(w&&t>=2)w.innerHTML=face(h,m,{ring:true,hh:t>=3})},onDone:f=>ctx.win(L4(CK_T.win),f,nxt,skill)})}
 // drag the minute hand; the hour hand follows (hours can also be stepped with buttons)
 function setQ(sc,target,extra){const s=stepNow();const snap=s===4?1:5;let th,tm;
  if(target){th=target[0];tm=target[1]}else{th=rnd(1,12);tm=pick(minsFor(Math.min(s,3)===s?s:(s===4?4:3)))}
  let T=((rnd(1,12)%12)*60+pick([0,10,20,40,50]))%720;if(T===((th%12)*60+tm))T=(T+125)%720;let checks=0;
  const nxt=extra&&extra.next||(()=>setQ(sc,null)),skill=extra&&extra.skill||'clock:set';
  sc.el.innerHTML=`${extra&&extra.head||''}<p class="prompt" style="text-align:center">${esc(L4(CK_T.make))} <b>${ckFmt(th,tm)}</b></p><div style="text-align:center;margin:-6px 0 6px">${sayBtn(L4(CK_T.make)+' '+ckWords(th,tm,lang),lang,L4(LR_T.read))}</div><p class="hint" style="text-align:center">${esc(L4(CK_T.drag))}</p><div id="ckw"></div>
  <div class="row" style="justify-content:center;margin-top:10px"><button class="btn" id="hm">− ${esc(L4(CK_T.hour))}</button><button class="btn" id="hp">+ ${esc(L4(CK_T.hour))}</button><button class="btn pri" id="ckc">${esc(L4(CK_T.check))}</button></div><div class="fb" id="ckf" style="text-align:center"></div>`;
  if(pre)setTimeout(()=>{if(sc.el.isConnected)say(L4(CK_T.make)+' '+ckWords(th,tm,lang),lang)},300);
  const hm=()=>{const h=Math.floor(T/60)%12||12;return[h,T%60]};
  const paint=()=>{const[h,m]=hm();$('#ckw',sc.el).innerHTML=face(h,m,{set:true,id:'cks'});bind()};
  const bind=()=>{const sv=$('#cks',sc.el);let on=false;
   const ang=e=>{const r=sv.getBoundingClientRect();const x=e.clientX-(r.left+r.width/2),y=e.clientY-(r.top+r.height/2);let a=Math.atan2(x,-y)*180/Math.PI;if(a<0)a+=360;return a};
   const upd=e=>{let m=Math.round(ang(e)/6/snap)*snap%60;const cur=T%60;let d=m-cur;if(d<-30)d+=60;if(d>30)d-=60;T=(T+d+720)%720;const[h,mm]=hm();const ha=((h%12)+mm/60)*30*Math.PI/180,ma=mm*6*Math.PI/180;
    const H=$('#ckh',sv),M=$('#ckm',sv),K=$('#ckk',sv);H.setAttribute('x2',100+Math.sin(ha)*45);H.setAttribute('y2',100-Math.cos(ha)*45);M.setAttribute('x2',100+Math.sin(ma)*72);M.setAttribute('y2',100-Math.cos(ma)*72);K.setAttribute('cx',100+Math.sin(ma)*72);K.setAttribute('cy',100-Math.cos(ma)*72)};
   sv.onpointerdown=e=>{on=true;try{sv.setPointerCapture(e.pointerId)}catch(_){}upd(e)};sv.onpointermove=e=>{if(on)upd(e)};sv.onpointerup=sv.onpointercancel=()=>{if(on)sfx('tap');on=false}};
  paint();$('#hm',sc.el).onclick=()=>{T=(T+660)%720;paint()};$('#hp',sc.el).onclick=()=>{T=(T+60)%720;paint()};
  $('#ckc',sc.el).onclick=()=>{checks++;const[h,m]=hm();if(h%12===th%12&&m===tm){sfx('good');ctx.win(L4(CK_T.win),checks===1,nxt,skill)}else{sfx('bad');const f=$('#ckf',sc.el);f.className='fb bad';f.textContent=`${L4(CK_T.notyet)} ${ckFmt(h,m)}. ${L4(m!==tm?CK_T.h2:CK_T.h3)}`}}}
 // salah times: the child's own (parent turned on in Settings) or example times
 function salahQ(sc){let real=false,times=null;
  try{if(p.salah&&p.salah.on&&typeof todaysTimes==='function'){const t=todaysTimes(p);times=['Fajr','Dhuhr','Asr','Maghrib','Isha'].map(n=>{let x=((t[n]%24)+24)%24,H=Math.floor(x),M=Math.round((x-H)*60);if(M===60){H=(H+1)%24;M=0}return[n,H,M]});real=times.every(x=>isFinite(x[1])&&isFinite(x[2]))}}catch(e){real=false}
  if(!real)times=[['Fajr',5,30],['Dhuhr',13,15],['Asr',16,30],['Maghrib',18,45],['Isha',20,15]];
  const s=stepNow(),note=`<p class="small muted" style="text-align:center">${esc(L4(real?CK_T.real:CK_T.gen))}</p>`,h12=H=>H%12||12;
  const snapS=s===4?1:5,round5=([n,H,M])=>{let t=Math.round((H*60+M)/snapS)*snapS;return[n,Math.floor(t/60)%24,t%60,H,M]};
  if(s>=3&&Math.random()<.5){const i=rnd(1,3),A=times[i],B=times[i+1],d=(B[1]*60+B[2])-(A[1]*60+A[2]);const fill=L4(CK_T.howlong).replace('{a}',`${A[0]} (${ckFmt(h12(A[1]),A[2])})`).replace('{b}',`${B[0]} (${ckFmt(h12(B[1]),B[2])})`);
   const ans=ckDur(d,lang),opts=shuffle([ans,...shuffle([...new Set([d+5,d-5,d+10,d-10,d+60,d-60].filter(x=>x>0).map(x=>ckDur(x,lang)))].filter(x=>x!==ans)).slice(0,3)]);
   return lAsk(sc,{prompt:esc(fill),ps:[fill,lang],top:note,opts:opts.map(o=>({h:esc(o),s:[o,lang]})),r:opts.indexOf(ans),retry:true,onDone:f=>ctx.win(L4(CK_T.win),f,()=>salahQ(sc),'clock:salah')})}
  const[n,H,M,H0,M0]=round5(pick(times));setQ(sc,[h12(H),M],{head:`<p class="small" style="text-align:center;margin:0"><b>${esc(n)}</b> ${esc(L4(CK_T.setP))} ${H===H0&&M===M0?'':'≈ '}${ckFmt(h12(H),M)}</p>${note}`,next:()=>salahQ(sc),skill:'clock:salah'})}
 show();
}};

// ---------- Islamic months: calendar & moon activity ----------
const HIJRI=['Muharram','Safar','Rabiʻ al-Awwal','Rabiʻ al-Akhir','Jumada al-Ula','Jumada al-Akhirah','Rajab','Shaʻban','Ramadan','Shawwal','Dhul-Qaʻdah','Dhul-Hijjah'];
const HIJRI4={ar:'مُحَرَّم|صَفَر|رَبِيع الأَوَّل|رَبِيع الآخِر|جُمَادَى الأُولَى|جُمَادَى الآخِرَة|رَجَب|شَعْبَان|رَمَضَان|شَوَّال|ذُو القَعْدَة|ذُو الحِجَّة'.split('|'),
 uz:'Muharram|Safar|Rabiul avval|Rabiul oxir|Jumodul avval|Jumodul oxir|Rajab|Shaʼbon|Ramazon|Shavvol|Zulqaʼda|Zulhijja'.split('|'),
 ru:'Мухаррам|Сафар|Раби аль-авваль|Раби ас-сани|Джумада аль-уля|Джумада ас-сани|Раджаб|Шаабан|Рамадан|Шавваль|Зуль-када|Зуль-хиджа'.split('|'),en:HIJRI};
const hjName=(i,l=curLang())=>{i=((i%12)+12)%12;const m=typeof MONTHS4!=='undefined'&&MONTHS4[i];return m?(m[l]||m.en):(HIJRI4[l]||HIJRI)[i]};
const HJ_T={order:{en:'Month order',uz:'Oylar tartibi',ru:'Порядок месяцев',ar:'ترتيب الشهور'},which:{en:'Which month?',uz:'Qaysi oy?',ru:'Какой месяц?',ar:'أيّ شهر؟'},moon:{en:'Moon & calendar',uz:'Oy va taqvim',ru:'Луна и календарь',ar:'القمر والتقويم'},
 put:{en:'Put these Islamic months in order, first to last.',uz:'Bu hijriy oylarni birinchidan oxirgisigacha tartiblang.',ru:'Расставь эти исламские месяцы по порядку.',ar:'رتّب هذه الشهور الهجرية من الأول إلى الأخير.'},
 cycle:{en:'12 months make one Hijri year, then Muharram comes again.',uz:'12 oy bir hijriy yilni tashkil qiladi, keyin yana Muharram keladi.',ru:'12 месяцев — один год по хиджре, а потом снова наступает Мухаррам.',ar:'اثنا عشر شهرًا تكوّن سنة هجرية، ثم يعود مُحَرَّم من جديد.'},
 today:{en:'Today in the Hijri calendar',uz:'Bugun hijriy taqvimda',ru:'Сегодня по хиджре',ar:'اليوم في التقويم الهجري'},local:{en:'This date is calculated. Your local masjid announces when each month begins.',uz:'Bu sana hisoblab topilgan. Har oy qachon boshlanishini mahalliy masjidingiz eʼlon qiladi.',ru:'Эта дата рассчитана. Начало каждого месяца объявляет ваша мечеть.',ar:'هذا التاريخ محسوب، ومسجدك المحلي يعلن بداية كل شهر.'},
 sacred:{en:'sacred month',uz:'harom oy',ru:'запретный месяц',ar:'شهر حرام'}};
const HJ_D={order:{en:'Learn the order of the 12 Islamic months, from Muharram to Dhul-Hijjah.',uz:'12 hijriy oy tartibini oʻrganing: Muharramdan Zulhijjagacha.',ru:'Выучи порядок 12 исламских месяцев: от Мухаррама до Зуль-хиджи.',ar:'تعلّم ترتيب الشهور الهجرية الاثني عشر من مُحرّم إلى ذي الحجة.'},
 which:{en:'Read a question, like “Muslims fast in…”, and tap the right month.',uz:'Savolni oʻqing (masalan, “Musulmonlar qaysi oyda roʻza tutadi?”) va toʻgʻri oyni bosing.',ru:'Прочитай вопрос (например, «В каком месяце пост?») и нажми нужный месяц.',ar:'اقرأ السؤال مثل «في أيّ شهر يصوم المسلمون؟» واضغط على الشهر الصحيح.'},
 moon:{en:'Open each month to read about it, then try the short Moon quiz.',uz:'Har bir oyni ochib oʻqing, soʻng qisqa Oy viktorinasini yeching.',ru:'Открой каждый месяц и прочитай о нём, потом пройди короткую викторину.',ar:'افتح كل شهر واقرأ عنه، ثم جرّب اختبار القمر القصير.'}};
// facts kept to well-established points; no disputed dates
const HJ_FACT=[{en:'The first month of the year. Fasting on Ashura, the 10th, was recommended by the Prophet ﷺ (Bukhari 2004).'},{en:'The Prophet ﷺ taught that there is no bad omen in Safar or any month (Bukhari 5757).'},{en:'Rabiʻ means spring. The Hijrah to Madinah happened in this month.'},{en:'“The last of the two Rabiʻs”, also called Rabiʻ ath-Thani.'},{en:'Jumada is linked to the word for dry or frozen water.'},{en:'The second Jumada month.'},{en:'One of the four sacred months (Quran 9:36).'},{en:'The Prophet ﷺ fasted more in Shaʻban than in any month except Ramadan (Bukhari 1969).'},{en:'The month of fasting. The Quran began to be revealed in it (Quran 2:185). Laylat al-Qadr is in its last ten nights (Bukhari 2017).'},{en:'Eid al-Fitr is on the 1st. Fasting six days of Shawwal is Sunnah (Muslim 1164).'},{en:'One of the four sacred months (Quran 9:36).'},{en:'A sacred month: Hajj, the Day of Arafah on the 9th and Eid al-Adha on the 10th. Its first ten days are the best days (Bukhari 969).'}];
const HJ_Q=[[{en:'Muslims fast in the month of…',uz:'Musulmonlar qaysi oyda roʻza tutadi?',ru:'В каком месяце мусульмане держат пост?',ar:'في أيّ شهر يصوم المسلمون؟'},8],
 [{en:'Eid al-Fitr is on the 1st day of…',uz:'Ramazon hayiti qaysi oyning 1-kuni?',ru:'Ураза-байрам — 1-й день какого месяца?',ar:'عيد الفطر في أول يوم من أيّ شهر؟'},9],
 [{en:'Hajj and Eid al-Adha are in…',uz:'Haj va Qurbon hayiti qaysi oyda?',ru:'В каком месяце хадж и Курбан-байрам?',ar:'في أيّ شهر الحج وعيد الأضحى؟'},11],
 [{en:'The first month of the Hijri year is…',uz:'Hijriy yilning birinchi oyi qaysi?',ru:'Первый месяц года по хиджре —',ar:'أول شهر في السنة الهجرية هو…'},0],
 [{en:'Ashura, the 10th day, is in…',uz:'Ashuro (10-kun) qaysi oyda?',ru:'Ашура (10-й день) — в каком месяце?',ar:'عاشوراء (اليوم العاشر) في أيّ شهر؟'},0],
 [{en:'Laylat al-Qadr is in the last ten nights of…',uz:'Qadr kechasi qaysi oyning oxirgi oʻn kechasida?',ru:'Ночь предопределения — в последние десять ночей какого месяца?',ar:'ليلة القدر في العشر الأواخر من أيّ شهر؟'},8],
 [{en:'Fasting six days after Ramadan is done in…',uz:'Ramazondan keyingi olti kunlik roʻza qaysi oyda?',ru:'Шесть дней поста после Рамадана — в каком месяце?',ar:'صيام الأيام الستة بعد رمضان في أيّ شهر؟'},9],
 [{en:'The Prophet ﷺ fasted most, outside Ramadan, in…',uz:'Paygʻambarimiz ﷺ Ramazondan tashqari eng koʻp qaysi oyda roʻza tutganlar?',ru:'Пророк ﷺ больше всего постился, кроме Рамадана, в месяце…',ar:'كان النبي ﷺ يصوم أكثر ما يصوم بعد رمضان في شهر…'},7],
 [{en:'The month that comes right after Ramadan is…',uz:'Ramazondan keyin qaysi oy keladi?',ru:'Какой месяц идёт сразу после Рамадана?',ar:'ما الشهر الذي يأتي بعد رمضان مباشرة؟'},9],
 [{en:'The month that comes right before Ramadan is…',uz:'Ramazondan oldin qaysi oy keladi?',ru:'Какой месяц идёт прямо перед Рамаданом?',ar:'ما الشهر الذي يأتي قبل رمضان مباشرة؟'},7],
 [{en:'The last month of the Hijri year is…',uz:'Hijriy yilning oxirgi oyi qaysi?',ru:'Последний месяц года по хиджре —',ar:'آخر شهر في السنة الهجرية هو…'},11],
 [{en:'People once thought this month was unlucky, but the Prophet ﷺ taught there is no bad omen in it.',uz:'Odamlar bu oyni omadsiz deb oʻylashardi, ammo Paygʻambarimiz ﷺ unda yomon alomat yoʻq deb oʻrgatdilar.',ru:'Раньше этот месяц считали несчастливым, но Пророк ﷺ научил, что в нём нет дурной приметы.',ar:'كان الناس يتشاءمون من هذا الشهر، فعلّم النبي ﷺ أنه لا شؤم فيه.'},1,8],
 [{en:'Which of these is one of the four sacred months?',uz:'Qaysi biri toʻrt harom oydan biri?',ru:'Какой из них — один из четырёх запретных месяцев?',ar:'أيّ هذه من الأشهر الحرم الأربعة؟'},6,8,[8,9,1,2,4]],
 [{en:'Which of these months is named after spring?',uz:'Qaysi oy bahor nomi bilan atalgan?',ru:'Какой месяц назван в честь весны?',ar:'أيّ شهر سُمّي باسم الربيع؟'},2,8,[0,1,4,5,6,7,8,9,10,11]]];
const HJ_MOON=[{q:{en:'A new Islamic month begins when…',uz:'Yangi hijriy oy qachon boshlanadi?',ru:'Новый исламский месяц начинается, когда…',ar:'يبدأ الشهر الهجري الجديد عندما…'},o:[{en:'the new crescent moon is seen',uz:'yangi oy (hilol) koʻringanda',ru:'видят новый полумесяц',ar:'يُرى الهلال الجديد'},{en:'the sun sets on Friday',uz:'juma kuni quyosh botganda',ru:'в пятницу заходит солнце',ar:'تغرب الشمس يوم الجمعة'},{en:'it snows',uz:'qor yoqqanda',ru:'идёт снег',ar:'يتساقط الثلج'}]},
 {q:{en:'How many days can an Islamic month have?',uz:'Hijriy oy necha kun boʻlishi mumkin?',ru:'Сколько дней может быть в исламском месяце?',ar:'كم يومًا يكون الشهر الهجري؟'},o:[{en:'29 or 30',uz:'29 yoki 30',ru:'29 или 30',ar:'٢٩ أو ٣٠'},{en:'31 or 32',uz:'31 yoki 32',ru:'31 или 32',ar:'٣١ أو ٣٢'},{en:'7',uz:'7',ru:'7',ar:'٧'}]},
 {q:{en:'How many months are in a Hijri year?',uz:'Hijriy yilda nechta oy bor?',ru:'Сколько месяцев в году по хиджре?',ar:'كم شهرًا في السنة الهجرية؟'},o:[{en:'12',uz:'12',ru:'12',ar:'١٢'},{en:'10',uz:'10',ru:'10',ar:'١٠'},{en:'13',uz:'13',ru:'13',ar:'١٣'}]},
 {q:{en:'A Hijri year has about how many days?',uz:'Hijriy yil taxminan necha kun?',ru:'Сколько примерно дней в году по хиджре?',ar:'كم يومًا تقريبًا في السنة الهجرية؟'},o:[{en:'354',uz:'354',ru:'354',ar:'٣٥٤'},{en:'365',uz:'365',ru:'365',ar:'٣٦٥'},{en:'300',uz:'300',ru:'300',ar:'٣٠٠'}],min:8},
 {q:{en:'Each year Ramadan starts…',uz:'Har yili Ramazon…',ru:'Каждый год Рамадан начинается…',ar:'في كل سنة يبدأ رمضان…'},o:[{en:'about 11 days earlier',uz:'taxminan 11 kun oldinroq boshlanadi',ru:'примерно на 11 дней раньше',ar:'قبل نحو ١١ يومًا'},{en:'on the same day',uz:'bir xil kunda boshlanadi',ru:'в тот же день',ar:'في اليوم نفسه'},{en:'one month later',uz:'bir oy kechroq boshlanadi',ru:'на месяц позже',ar:'بعد شهر'}],min:10},
 {q:{en:'Year 1 of the Hijri calendar is the year of…',uz:'Hijriy taqvimning 1-yili qaysi voqea yili?',ru:'1-й год хиджры — это год…',ar:'السنة الأولى في التقويم الهجري هي سنة…'},o:[{en:'the Hijrah to Madinah (622 CE)',uz:'Madinaga hijrat (milodiy 622)',ru:'переселения в Медину (622 г.)',ar:'الهجرة إلى المدينة (٦٢٢م)'},{en:'the first Hajj',uz:'birinchi haj',ru:'первого хаджа',ar:'أول حج'},{en:'the building of Baghdad',uz:'Bagʻdodning qurilishi',ru:'основания Багдада',ar:'بناء بغداد'}],min:12}];
// horns-up crescent (bowl shape): a disc with a disc cut from its top
const HJ_MOONSVG='<svg viewBox="0 0 100 100" width="84" height="84" aria-hidden="true"><defs><mask id="hjm"><rect width="100" height="100" fill="#fff"/><circle cx="50" cy="34" r="34" fill="#000"/></mask></defs><circle cx="50" cy="52" r="36" fill="#E2B33C" mask="url(#hjm)"/></svg>';
function hijriToday(p){try{const adj=+(p.hijriAdj||0),d=new Date(Date.now()+adj*864e5);const f=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',year:'numeric',timeZone:p.tz}).formatToParts(d);const g=t=>+(f.find(x=>x.type===t)||{}).value;const dd=g('day'),mm=g('month'),yy=g('year');return dd&&mm?{d:dd,m:mm-1,y:yy}:null}catch(e){return null}}
ACT.hijri={kind:'game',subj:'History',title:'Islamic Months',desc:'The Hijri calendar and the moon: the 12 months in order, what happens in each, and today’s Hijri date.',run(ctx){
 const p=ctx.p,age=ageOf(p),lang=curLang();let mode=SES.ui.hjMode||'order';
 const T=hijriToday(p);
 function show(){ctx.el.innerHTML=`${T?`<div class="card" style="display:flex;gap:12px;align-items:center;margin-bottom:12px;padding:10px 14px">${HJ_MOONSVG}<div><p class="small muted" style="margin:0">${esc(L4(HJ_T.today))}</p><p style="margin:2px 0;font-weight:800;font-size:20px">${T.d} ${esc(hjName(T.m))} ${T.y} AH ${lang!=='ar'?`<span class="ar" dir="rtl" lang="ar" style="font-weight:400"> · ${hjName(T.m,'ar')}</span>`:''}</p><p class="small muted" style="margin:0">${esc(L4(HJ_T.local))}</p></div></div>`:''}
  ${lSeg([['order',L4(HJ_T.order)],['which',L4(HJ_T.which)],['moon',L4(HJ_T.moon)]],mode,'hj',{desc:L4(HJ_D[mode])})}<div id="hjb"></div>`;
  $$('[data-hj]',ctx.el).forEach(b=>b.onclick=()=>{mode=SES.ui.hjMode=b.dataset.hj;show()});const sub={...ctx,el:$('#hjb',ctx.el)};
  if(mode==='order')order(sub);else if(mode==='which')which(sub);else moon(sub)}
 const label=i=>`${hjName(i)}${lang!=='ar'?' · '+hjName(i,'ar'):''}`;
 function order(sc){const lvl=Math.max(ctx.L,tier(ctx,4)),n=[4,6,8,8][lvl];
  orderGame(sc,()=>{const s=rnd(0,12-n);/* no wrap past Dhul-Hijjah, so “first to last” has one answer */return [...Array(n)].map((_,i)=>{const k=(s+i)%12;const tag=lvl===0?(k===8?' ('+L4({en:'fasting',uz:'roʻza',ru:'пост',ar:'الصيام'})+')':k===11?' ('+L4({en:'Hajj',uz:'haj',ru:'хадж',ar:'الحج'})+')':k===0?' ('+L4({en:'new year',uz:'yangi yil',ru:'новый год',ar:'رأس السنة'})+')':''):'';return{t:label(k)+tag,y:i+1}})},esc(L4(HJ_T.put)),L4({en:'All in order. Masha’Allah!',uz:'Hammasi tartibda. Mashaalloh!',ru:'Всё по порядку. Машаллах!',ar:'كلها بالترتيب. ما شاء الله!'}),'Hijri calendar',true,'months')}
 function which(sc){const bank=HJ_Q.filter(q=>(q[2]||0)<=age);let used=[];
  lSeries(sc,{n:Math.min(6,bank.length),skill:'Hijri calendar',make(){let q;do{q=pick(bank)}while(used.includes(q)&&used.length<bank.length);used.push(q);
   const ans=q[1],pool=q[3]||[...Array(12).keys()].filter(i=>i!==ans);const opts=shuffle([ans,...shuffle(pool.filter(i=>i!==ans)).slice(0,3)]);
   return{prompt:esc(L4(q[0])),ps:[L4(q[0]),lang],prtl:lang==='ar',opts:opts.map(i=>({h:esc(hjName(i))+(lang!=='ar'?`<small dir="rtl" lang="ar">${hjName(i,'ar')}</small>`:''),s:[hjName(i),lang],rtl:lang==='ar'})),r:opts.indexOf(ans)}}})}
 function moon(sc){const facts=HJ_FACT.map((f,i)=>`<details class="card" style="padding:8px 12px"><summary style="font-weight:800;cursor:pointer">${i+1}. ${esc(label(i))}${(typeof MONTHS4!=='undefined'&&MONTHS4[i]?MONTHS4[i].sacred:[0,6,10,11].includes(i))?` <span class="tag">${esc(L4(HJ_T.sacred))}</span>`:''}</summary><p class="small" style="margin:6px 0 0">${esc(f.en)}</p></details>`).join('');
  const bank=HJ_MOON.filter(q=>(q.min||0)<=age);
  sc.el.innerHTML=`<div class="row" style="align-items:center;gap:12px">${HJ_MOONSVG}<p style="flex:1;margin:0">${esc(L4({en:'Each Islamic month begins with the new crescent moon. It has 29 or 30 days, so a Hijri year is about 354 days.',uz:'Har bir hijriy oy yangi oy (hilol) bilan boshlanadi. U 29 yoki 30 kun boʻladi, shuning uchun hijriy yil taxminan 354 kun.',ru:'Каждый исламский месяц начинается с нового полумесяца. В нём 29 или 30 дней, поэтому год по хиджре — около 354 дней.',ar:'يبدأ كل شهر هجري بالهلال الجديد، ويكون ٢٩ أو ٣٠ يومًا، فالسنة الهجرية نحو ٣٥٤ يومًا.'}))}</p></div>
  <div style="display:grid;gap:6px;margin:12px 0">${facts}</div><button class="btn pri" id="hjq">${esc(L4({en:'Moon quiz',uz:'Oy viktorinasi',ru:'Викторина о луне',ar:'اختبار القمر'}))}</button>`;
  $('#hjq',sc.el).onclick=()=>lSeries(sc,{n:Math.min(4,bank.length),pass:.75,skill:'Hijri calendar',make(i){const q=bank[i%bank.length];const opts=shuffle(q.o.map((o,k)=>({o,k})));return{prompt:esc(L4(q.q)),ps:[L4(q.q),lang],opts:opts.map(x=>({h:esc(L4(x.o)),s:[L4(x.o),lang]})),r:opts.findIndex(x=>x.k===0)}}})}
 show();
}};

// ---------- Map Explorer: countries, continents, cities, capitals, heritage, rivers & seas, mountains, Qibla ----------
const MAPEASY=['Saudi Arabia','Egypt','Türkiye','Iran','Pakistan','India','Uzbekistan','Kazakhstan','Indonesia','Algeria','Morocco','Libya','Iraq','Afghanistan','Sudan'];
const MAPORD=[...MAPEASY,'China','Russia','Malaysia','Bangladesh','Spain','Yemen','Oman','Syria','Jordan','Mali','Niger','Nigeria','Chad','Somalia','Ethiopia','Tunisia','Mauritania','Senegal','Tajikistan','Kyrgyzstan','Turkmenistan','Azerbaijan','France','Italy','Mongolia','UAE','Kuwait','Qatar','Lebanon','Albania','Bosnia and Herzegovina','Greece','Portugal','Georgia','Armenia','Eritrea','Djibouti','Burkina Faso','Guinea','Sierra Leone','Gambia','Guinea-Bissau','Kosovo','Brunei','Bahrain','Maldives','Comoros'];
const geoName=(n,l=curLang())=>l==='en'||!GEO_I18N[n]?n:GEO_I18N[n][{uz:0,ru:1,ar:2}[l]]||n;
const MP_T={countries:{en:'Countries',uz:'Davlatlar',ru:'Страны',ar:'الدول'},cont:{en:'Continents',uz:'Qitʼalar',ru:'Континенты',ar:'القارات'},city:{en:'Cities',uz:'Shaharlar',ru:'Города',ar:'المدن'},cap:{en:'Capitals',uz:'Poytaxtlar',ru:'Столицы',ar:'العواصم'},
 her:{en:'Heritage trail',uz:'Meros yoʻli',ru:'Путь наследия',ar:'درب التراث'},wat:{en:'Rivers & seas',uz:'Daryolar va dengizlar',ru:'Реки и моря',ar:'الأنهار والبحار'},mtn:{en:'Mountains',uz:'Toglar',ru:'Горы',ar:'الجبال'},qibla:{en:'Qibla',uz:'Qibla',ru:'Кибла',ar:'القبلة'},
 tapC:{en:'Tap {x} on the map.',uz:'Xaritada {x} ni bosing.',ru:'Нажми на карте: {x}.',ar:'اضغط على {x} في الخريطة.'},tapR:{en:'Tap a country in {x}.',uz:'{x} dagi biror davlatni bosing.',ru:'Нажми на страну в {x}.',ar:'اضغط على دولة في {x}.'},
 cityQ:{en:'Which country is {x} in? Tap it.',uz:'{x} qaysi davlatda? Uni bosing.',ru:'В какой стране {x}? Нажми на неё.',ar:'في أيّ دولة تقع {x}؟ اضغط عليها.'},capQ:{en:'Tap the country whose capital is {x}.',uz:'Poytaxti {x} boʻlgan davlatni bosing.',ru:'Нажми на страну, столица которой — {x}.',ar:'اضغط على الدولة التي عاصمتها {x}.'},
 herQ:{en:'{x} is in {c}. Tap its country.',uz:'{x} — {c} shahrida. Uning davlatini bosing.',ru:'{x} находится в городе {c}. Нажми на эту страну.',ar:'{x} في مدينة {c}. اضغط على دولتها.'},watQ:{en:'Tap the {x}.',uz:'{x} ni bosing.',ru:'Нажми: {x}.',ar:'اضغط على {x}.'},
 thats:{en:'That’s {x}.',uz:'Bu — {x}.',ru:'Это {x}.',ar:'هذه {x}.'},again:{en:'Try again!',uz:'Yana urinib koʻring!',ru:'Попробуй ещё!',ar:'حاول مرة أخرى!'},glow:{en:'Hint: it glows now.',uz:'Maslahat: endi u yonib turibdi.',ru:'Подсказка: теперь она светится.',ar:'تلميح: إنها تضيء الآن.'},pinH:{en:'Hint: look for the red pin.',uz:'Maslahat: qizil belgiga qarang.',ru:'Подсказка: ищи красную булавку.',ar:'تلميح: ابحث عن الدبوس الأحمر.'},
 notToday:{en:'That’s not one of today’s places. Try again!',uz:'Bu bugungi joylardan emas. Yana urinib koʻring!',ru:'Этого места нет в сегодняшней игре. Попробуй ещё!',ar:'هذا ليس من أماكن اليوم. حاول مرة أخرى!'},sea:{en:'That’s water. Try again!',uz:'Bu suv. Yana urinib koʻring!',ru:'Это вода. Попробуй ещё!',ar:'هذا ماء. حاول مرة أخرى!'},
 two:{en:'That country is in two continents. Try another one!',uz:'Bu davlat ikki qitʼada joylashgan. Boshqasini tanlang!',ru:'Эта страна в двух частях света. Выбери другую!',ar:'هذه الدولة في قارتين. اختر غيرها!'},
 inX:{en:'{a} is in {b}!',uz:'{a} — {b} da!',ru:'{a} — в стране {b}!',ar:'{a} في {b}!'},yes:{en:'That’s {x}!',uz:'Bu — {x}!',ru:'Это {x}!',ar:'هذه {x}!'},
 qq:{en:'From {x}, which way is the Qibla (Makkah)?',uz:'{x} dan Qibla (Makka) qaysi tomonda?',ru:'Из города {x} в какой стороне кибла (Мекка)?',ar:'من {x}، في أيّ اتجاه القبلة (مكة)؟'},
 qn:{en:'Approximate direction along the shortest path on the globe. For prayer, use a compass or Qibla app at home.',uz:'Globusdagi eng qisqa yoʻl boʻyicha taxminiy yoʻnalish. Namoz uchun uyda kompas yoki Qibla ilovasidan foydalaning.',ru:'Приблизительное направление по кратчайшему пути на глобусе. Для намаза используй компас или приложение «Кибла».',ar:'اتجاه تقريبي على أقصر طريق فوق الكرة الأرضية. للصلاة استخدم البوصلة أو تطبيق القبلة في البيت.'}};
const MP_D={countries:{en:'A country is named. Find it and tap it on the map.',uz:'Davlat nomi aytiladi. Uni xaritadan topib bosing.',ru:'Называется страна. Найди её на карте и нажми.',ar:'يُذكر اسم دولة. جدها واضغط عليها في الخريطة.'},
 cont:{en:'Tap any country in the continent named.',uz:'Aytilgan qitʼadagi istalgan davlatni bosing.',ru:'Нажми любую страну названной части света.',ar:'اضغط على أيّ دولة في القارة المذكورة.'},
 city:{en:'A city is named. Tap the country it is in.',uz:'Shahar nomi aytiladi. U joylashgan davlatni bosing.',ru:'Называется город. Нажми страну, где он находится.',ar:'يُذكر اسم مدينة. اضغط على الدولة التي تقع فيها.'},
 cap:{en:'A capital city is named. Tap its country.',uz:'Poytaxt nomi aytiladi. Uning davlatini bosing.',ru:'Называется столица. Нажми её страну.',ar:'يُذكر اسم عاصمة. اضغط على دولتها.'},
 her:{en:'A famous Muslim place is named. Tap the country where it is.',uz:'Mashhur islomiy joy aytiladi. U joylashgan davlatni bosing.',ru:'Называется известное место исламского наследия. Нажми страну, где оно.',ar:'يُذكر مكان إسلامي مشهور. اضغط على الدولة التي يقع فيها.'},
 wat:{en:'A river or sea is named. Tap the blue line or the water.',uz:'Daryo yoki dengiz aytiladi. Koʻk chiziqni yoki suvni bosing.',ru:'Называется река или море. Нажми синюю линию или воду.',ar:'يُذكر نهر أو بحر. اضغط على الخط الأزرق أو الماء.'},
 mtn:{en:'A mountain is named. Tap its brown triangle.',uz:'Togʻ nomi aytiladi. Uning jigarrang uchburchagini bosing.',ru:'Называется гора. Нажми её коричневый треугольник.',ar:'يُذكر جبل. اضغط على مثلثه البني.'},
 qibla:{en:'Pick which way you would face from a city to pray towards Makkah.',uz:'Shahardan Makka tomon qaysi yoʻnalishda turishni tanlang.',ru:'Выбери, в какую сторону повернуться из города к Мекке.',ar:'اختر الاتجاه الذي تتجه إليه من مدينة نحو مكة.'}};
const MP_DIR=[{en:'North',uz:'Shimol',ru:'Север',ar:'الشمال'},{en:'North-east',uz:'Shimoli-sharq',ru:'Северо-восток',ar:'الشمال الشرقي'},{en:'East',uz:'Sharq',ru:'Восток',ar:'الشرق'},{en:'South-east',uz:'Janubi-sharq',ru:'Юго-восток',ar:'الجنوب الشرقي'},{en:'South',uz:'Janub',ru:'Юг',ar:'الجنوب'},{en:'South-west',uz:'Janubi-gʻarb',ru:'Юго-запад',ar:'الجنوب الغربي'},{en:'West',uz:'Gʻarb',ru:'Запад',ar:'الغرب'},{en:'North-west',uz:'Shimoli-gʻarb',ru:'Северо-запад',ar:'الشمال الغربي'}];
const MP_REG={af:'Africa',as:'Asia',eu:'Europe'};
const mpLL=(x,y)=>[(417.6-y)/6.253,(x-124.9)/6.253];
ACT.worldmap={kind:'game',subj:'Geography',title:'Map Explorer',desc:'Find countries, cities and famous places on the world map.',run(ctx){
 const p=ctx.p,age=ageOf(p),lang=curLang(),pre=isPreReader(p);
 const MODES=[['countries',6,99],['cont',5,9],['city',6,99],['cap',8,99],['her',7,99],['wat',8,99],['mtn',9,99],['qibla',12,99]].filter(m=>age>=m[1]&&age<=m[2]).map(m=>[m[0],L4(MP_T[m[0]])]);
 if(!MODES.length)MODES.push(['cont',L4(MP_T.cont)]);
 let mode=SES.ui.mapMode;if(!MODES.some(m=>m[0]===mode))mode=MODES.some(m=>m[0]==='cont')&&age<7?'cont':MODES[0][0];
 const named=[...new Set(GEO.map(g=>g[0]).filter(Boolean)),...Object.keys(GEODOT)];
 const reg={};['af','as','eu'].forEach(r=>{GEOREG[r].split(' ').forEach(n=>reg[n.replace(/_/g,' ')]=r);GEOREG.idx[r].forEach(i=>reg['#'+i]=r)});
 const TWO=['Russia','Türkiye','Kazakhstan','Georgia','Armenia','Azerbaijan'];
 const recent=[];const fresh=(arr,id)=>{const f=arr.filter(x=>!recent.includes(id(x)));const c=pick(f.length?f:arr);recent.push(id(c));if(recent.length>Math.min(4,arr.length-1))recent.shift();return c};
 const fill=(t,o)=>Object.entries(o).reduce((s,[k,v])=>s.split('{'+k+'}').join(v),L4(t));
 css('mapcss',`.mapw{position:relative;border-radius:18px;overflow:hidden;background:#BFDDE6;border:1px solid var(--line)}.mapw svg{display:block;width:100%;height:auto;touch-action:none}.mz{position:absolute;right:8px;top:8px;display:flex;flex-direction:column;gap:6px;z-index:2}.mz .btn{min-height:40px;width:40px;padding:0;font-size:18px}
 .mapw path{stroke:#fff;stroke-width:.8;vector-effect:non-scaling-stroke;transition:fill .2s}.mapw .geo-o{fill:#D9D3C4}.mapw .geo-c{fill:#E9CE9B;cursor:pointer}.mapw circle.geo-c{stroke:#fff;stroke-width:1.5;vector-effect:non-scaling-stroke}.mapw .geo-c:hover{fill:#DDB66E}.mapw .r-af{fill:#E8C48A}.mapw .r-as{fill:#C9D9A7}.mapw .r-eu{fill:#C7C3E0}
 .mapw .ok{fill:#5B9A57!important}.mapw .bad{fill:#C9665A!important}.mapw .hint{fill:#F2C14E!important;animation:mpulse 1s infinite}@keyframes mpulse{50%{opacity:.55}}
 .mapw .rv{fill:none;stroke:#3C86A8;stroke-width:2.5;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round}.mapw .rvh{fill:none;stroke:transparent;stroke-width:14;cursor:pointer}.mapw .wh{fill:transparent;cursor:pointer}.mapw .wh.hint,.mapw .wh.ok{fill:rgb(91 154 87/.45)!important}.mapw .rvh.hint,.mapw .rvh.ok{stroke:rgb(242 193 78/.8)}
 .mapw .mt{fill:#7A6A55;stroke:#fff;stroke-width:1;vector-effect:non-scaling-stroke;cursor:pointer}.mapw .mt.ok{fill:#5B9A57}.mapw .mt.hint{fill:#F2C14E}.mapfb{min-height:84px}.mleg{display:flex;gap:6px;flex-wrap:wrap;margin:-6px 0 8px}.mleg span{padding:3px 10px;border-radius:12px;font-weight:800;font-size:13px}`);
 const svgMap=(extra='',cls=()=> '')=>`<svg viewBox="0 0 1000 560" id="mp">${GEO.map(([n,d],i)=>`<path d="${d}" data-c="${esc(n)}" data-i="${i}" class="${n?'geo-c':'geo-o'} ${cls(n,i)}"/>`).join('')}${Object.entries(GEODOT).map(([n,[x,y]])=>`<circle cx="${x}" cy="${y}" r="7" data-c="${esc(n)}" class="geo-c ${cls(n,-1)}"/>`).join('')}${extra}<g id="pin"></g></svg>`;
 const pinAt=(x,y,c='#B0413E')=>`<circle cx="${x}" cy="${y}" r="7" fill="${c}" stroke="#fff" stroke-width="2"/>`;
 function show(){ctx.el.innerHTML=`${MODES.length>1?lSeg(MODES,mode,'mm',{max:4,desc:L4(MP_D[mode])}):`<p class="lsgd">${esc(L4(MP_D[mode]))}</p>`}<div id="mpb"></div>`;$$('[data-mm]',ctx.el).forEach(b=>b.onclick=()=>{mode=SES.ui.mapMode=b.dataset.mm;show()});const sc={...ctx,el:$('#mpb',ctx.el)};mode==='qibla'?qibla(sc):round(sc)}
 function question(){const lvl=ctx.lvl;
  if(mode==='cont'){const r=fresh(['af','as','eu'],x=>x),R=MP_REG[r];return{say:fill(MP_T.tapR,{x:geoName(R)}),ok:h=>h.c&&(reg[h.c]===r||reg['#'+h.i]===r),reg:r,win:fill(MP_T.yes,{x:geoName(R)})}}
  if(mode==='city'){const ks=Object.keys(GEOCITY),pool=ks.slice(0,Math.min(ks.length,2+lvl));const c=fresh(pool,x=>x),[x,y,country]=GEOCITY[c];return{say:fill(MP_T.cityQ,{x:c}),country,pin:[x,y],win:fill(MP_T.inX,{a:c,b:geoName(country)})}}
  if(mode==='cap'){const pool=GEOCAP.slice(0,Math.min(GEOCAP.length,6+lvl));const c=fresh(pool,x=>x[0]);return{say:fill(MP_T.capQ,{x:c[0]}),country:c[3],pin:[c[1],c[2]],win:fill(MP_T.inX,{a:c[0],b:geoName(c[3])})}}
  if(mode==='her'){const pool=GEOHER.slice(0,Math.min(GEOHER.length,5+lvl));const c=fresh(pool,x=>x[0]);return{say:fill(MP_T.herQ,{x:c[0],c:c[1]}),country:c[4],pin:[c[2],c[3]],win:fill(MP_T.inX,{a:c[0],b:geoName(c[4])})+' '+c[5]}}
  if(mode==='wat'){const rv=GEOWAT.filter(w=>w[1]==='r'),pool=tier(ctx,3)===0?rv:GEOWAT;const c=fresh(pool,x=>x[0]);return{say:fill(MP_T.watQ,{x:c[0]}),w:c[0],win:fill(MP_T.yes,{x:c[0]})}}
  if(mode==='mtn'){const c=fresh(GEOMTN,x=>x[0]);return{say:fill(MP_T.watQ,{x:c[0]}),w:c[0],win:fill(MP_T.yes,{x:c[0]})}}
  const pool=MAPORD.filter(n=>named.includes(n)).slice(0,Math.max([10,15,25,40][ctx.L]||10,8+2*lvl));const c=fresh(pool,x=>x);return{say:fill(MP_T.tapC,{x:geoName(c)}),country:c,win:fill(MP_T.yes,{x:geoName(c)})}}
 function round(sc){let tries=0;const q=question();const tint=mode==='cont'&&tier(ctx,3)===0;
  const extra=mode==='wat'?GEOWAT.map(([n,t,g])=>t==='r'?`<polyline points="${g.join(' ')}" class="rv"/><polyline points="${g.join(' ')}" class="rvh" data-w="${esc(n)}"/>`:`<circle cx="${g[0]}" cy="${g[1]}" r="22" class="wh" data-w="${esc(n)}"/>`).join(''):mode==='mtn'?GEOMTN.map(([n,x,y])=>`<path d="M${x},${y-9}L${x+8},${y+6}L${x-8},${y+6}Z" class="mt" data-w="${esc(n)}"/><circle cx="${x}" cy="${y}" r="14" class="wh" data-w="${esc(n)}"/>`).join(''):'';
  sc.el.innerHTML=`<p class="prompt" style="margin-bottom:6px" ${lang==='ar'?'dir="rtl"':''}>${esc(q.say)}</p><div style="margin-bottom:8px">${sayBtn(q.say,lang,L4(LR_T.read))}</div>
  ${tint?`<div class="mleg">${['af','as','eu'].map(r=>`<span class="r-${r}" style="background:${{af:'#E8C48A',as:'#C9D9A7',eu:'#C7C3E0'}[r]}">${esc(geoName(MP_REG[r]))}</span>`).join('')}</div>`:''}
  <div class="mapw"><div class="mz"><button class="btn sm" id="zi" aria-label="Zoom in">＋</button><button class="btn sm" id="zo" aria-label="Zoom out">－</button><button class="btn sm" id="zr" aria-label="Reset map">⟲</button></div>${svgMap(extra,(n,i)=>tint?(reg[n]||reg['#'+i]?'r-'+(reg[n]||reg['#'+i]):''):'')}</div><div class="fb mapfb" id="fb"></div>`;
  setTimeout(()=>{if(sc.el.isConnected)say(q.say,lang)},300);/*owner fix: the question is spoken for every age*/
  const sv=$('#mp',sc.el);let vb=[0,0,1000,560],dragged=false;// the whole map again each round
  const setVB=()=>{vb[2]=Math.max(160,Math.min(1000,vb[2]));vb[3]=vb[2]*.56;vb[0]=Math.max(-50,Math.min(1050-vb[2],vb[0]));vb[1]=Math.max(-30,Math.min(590-vb[3],vb[1]));sv.setAttribute('viewBox',vb.join(' '))};
  const zoom=(f,cx=vb[0]+vb[2]/2,cy=vb[1]+vb[3]/2)=>{const nw=vb[2]*f;vb[0]=cx-(cx-vb[0])*f;vb[1]=cy-(cy-vb[1])*f;vb[2]=nw;setVB()};
  $('#zi',sc.el).onclick=()=>zoom(.7);$('#zo',sc.el).onclick=()=>zoom(1/.7);$('#zr',sc.el).onclick=()=>{vb=[0,0,1000,560];setVB()};
  sv.addEventListener('wheel',e=>{e.preventDefault();const r=sv.getBoundingClientRect();zoom(e.deltaY>0?1.15:.87,vb[0]+(e.clientX-r.left)/r.width*vb[2],vb[1]+(e.clientY-r.top)/r.height*vb[3])},{passive:false});
  // pan / pinch: capture the pointer only once a drag has really started, so mouse, pen and touch taps still reach the countries
  const pts=new Map();let st=null;
  sv.onpointerdown=e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);dragged=false;st={vb:[...vb],pts:new Map(pts)}};
  sv.onpointermove=e=>{if(!pts.has(e.pointerId)||!st)return;pts.set(e.pointerId,[e.clientX,e.clientY]);const r=sv.getBoundingClientRect();
   if(pts.size===1){const[p0]=st.pts.values(),[p1]=pts.values();if(!p0)return;const dx=p1[0]-p0[0],dy=p1[1]-p0[1];if(!dragged&&Math.hypot(dx,dy)>6){dragged=true;try{sv.setPointerCapture(e.pointerId)}catch(_){}}if(dragged){vb[0]=st.vb[0]-dx*st.vb[2]/r.width;vb[1]=st.vb[1]-dy*st.vb[2]/r.width;setVB()}}
   else if(pts.size===2&&st.pts.size===2){const a=[...st.pts.values()],b=[...pts.values()];const d0=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]),d1=Math.hypot(b[0][0]-b[1][0],b[0][1]-b[1][1]);dragged=true;vb=[...st.vb];zoom(d0/d1)}
   else if(pts.size===2)st={vb:[...vb],pts:new Map(pts)}};
  sv.onpointerup=sv.onpointercancel=e=>{pts.delete(e.pointerId);if(!pts.size)st=null};
  const tgtEls=()=>q.w?$$(`[data-w="${CSS.escape(q.w)}"]`,sv):q.country?$$(`[data-c="${CSS.escape(q.country)}"]`,sv):[];
  sv.onclick=e=>{if(dragged){dragged=false;return}const el=e.target.closest('[data-w],[data-c]');const r=sv.getBoundingClientRect(),x=vb[0]+(e.clientX-r.left)/r.width*vb[2],y=vb[1]+(e.clientY-r.top)/r.height*vb[3];
   let h=el?{c:el.dataset.c||'',i:el.dataset.i,w:el.dataset.w||'',el}:{c:'',i:null,w:'',el:null};
   // small targets: a near-miss counts
   if(q.country&&h.c!==q.country){const t=tgtEls()[0];if(t){const b=t.getBBox();if(b.width*b.height<900&&x>b.x-14&&x<b.x+b.width+14&&y>b.y-14&&y<b.y+b.height+14)h={c:q.country,el:t}}}
   tap(h)};
  function tap(h){const fb=$('#fb',sc.el);
   const good=q.ok?q.ok(h):q.w?h.w===q.w:h.c===q.country;
   if(good)say(q.win,lang);/*right: "That’s Egypt!" (wrong taps speak the feedback below, which names the place)*/
   if(good){(q.ok?[h.el]:tgtEls()).forEach(t=>t&&t.classList.add('ok'));if(q.pin)$('#pin',sv).innerHTML=pinAt(...q.pin);sfx('good');setTimeout(()=>ctx.win(q.win,tries===0,()=>round(sc),'geography:'+mode),q.pin?500:200);return}
   tries++;sfx('bad');if(h.el&&h.c){h.el.classList.add('bad');setTimeout(()=>h.el.classList.remove('bad'),700)}
   const why=mode==='cont'&&TWO.includes(h.c)?L4(MP_T.two):h.c?fill(MP_T.thats,{x:geoName(h.c)}):h.w?fill(MP_T.thats,{x:h.w}):h.el?L4(MP_T.notToday):L4(MP_T.sea);
   const hint=tries>=2?(q.pin?L4(MP_T.pinH):q.reg?'':L4(MP_T.glow)):L4(MP_T.again);
   fb.className='fb bad';fb.textContent=why+(why===L4(MP_T.notToday)||why===L4(MP_T.sea)||why===L4(MP_T.two)?'':' '+hint);say(fb.textContent,lang);
   if(tries>=2){if(q.pin)$('#pin',sv).innerHTML=pinAt(...q.pin);else if(q.reg)$$('path,circle.geo-c',sv).filter(t=>reg[t.dataset.c]===q.reg||reg['#'+t.dataset.i]===q.reg).forEach(t=>t.classList.add('hint'));else tgtEls().forEach(t=>t.classList.add('hint'))}}}
 // Qibla direction from a city (approximate, labelled)
 function qibla(sc){const all=[...Object.entries(GEOCITY).map(([n,[x,y]])=>[n,x,y]),...GEOCAP.map(c=>[c[0],c[1],c[2]])].filter(c=>c[0]!=='Makkah');const seen=new Set(),cities=all.filter(c=>!seen.has(c[0])&&seen.add(c[0]));
  const c=fresh(cities,x=>x[0]),[la1,lo1]=mpLL(c[1],c[2]).map(v=>v*Math.PI/180),la2=21.4225*Math.PI/180,lo2=39.8262*Math.PI/180;
  const brg=(Math.atan2(Math.sin(lo2-lo1)*Math.cos(la2),Math.cos(la1)*Math.sin(la2)-Math.sin(la1)*Math.cos(la2)*Math.cos(lo2-lo1))*180/Math.PI+360)%360,k=Math.round(brg/45)%8;
  const opts=shuffle([k,(k+1)%8,(k+7)%8,(k+4)%8]);const mk=[374,284];
  const mini=done=>`<svg viewBox="0 0 1000 560" style="width:100%;border-radius:14px;background:#BFDDE6">${GEO.map(([n,d])=>`<path d="${d}" fill="#E9CE9B" stroke="#fff" stroke-width=".8" vector-effect="non-scaling-stroke"/>`).join('')}${done?`<line x1="${c[1]}" y1="${c[2]}" x2="${mk[0]}" y2="${mk[1]}" stroke="#1F8A87" stroke-width="3" stroke-dasharray="8 6"/>`:''}${pinAt(c[1],c[2])}${pinAt(mk[0],mk[1],'#313B33')}<text x="${mk[0]+10}" y="${mk[1]+16}" font-size="18" font-weight="800" fill="#313B33">Makkah</text><text x="${c[1]+10}" y="${c[2]-10}" font-size="18" font-weight="800" fill="#B0413E">${esc(c[0])}</text></svg>`;
  const qs=fill(MP_T.qq,{x:c[0]});
  lAsk(sc,{prompt:esc(qs),ps:[qs,lang],top:`<div id="qmap" style="margin-bottom:10px">${mini(false)}</div><p class="small muted">${esc(L4(MP_T.qn))}</p>`,opts:opts.map(i=>({h:esc(L4(MP_DIR[i])),s:[L4(MP_DIR[i]),lang]})),r:opts.indexOf(k),retry:true,auto:true,
   onDone:f=>{const m=$('#qmap',sc.el);if(m)m.innerHTML=mini(true);setTimeout(()=>ctx.win(`${L4(MP_DIR[k])} (≈${Math.round(brg)}°)`,f,()=>qibla(sc),'geography:qibla'),900)}})}
 show();
}};
