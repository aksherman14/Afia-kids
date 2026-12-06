// ================= DUAS, LETTERS, TIMES TABLES, CLOCK, CALENDAR, MAP =================
const DUAS=[
 {id:'bismillah',when:'Before eating',ar:'بِسْمِ اللَّهِ',tr:'Bismillah',en:'In the name of Allah.',src:'Abu Dawud, Tirmidhi'},
 {id:'forgot',when:'If you forgot to say Bismillah before eating',ar:'بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ',tr:'Bismillahi awwalahu wa akhirahu',en:'In the name of Allah, at its beginning and its end.',src:'Abu Dawud, Tirmidhi'},
 {id:'aftereat',when:'After eating',ar:'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',tr:'Alhamdu lillahil-ladhi at‘amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah',en:'Praise be to Allah who fed me this and provided it for me without any power or strength from me.',src:'Abu Dawud, Tirmidhi'},
 {id:'sleep',when:'Before sleeping',ar:'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',tr:'Bismika Allahumma amutu wa ahya',en:'In Your name, O Allah, I die and I live.',src:'Bukhari'},
 {id:'wake',when:'When waking up',ar:'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',tr:'Alhamdu lillahil-ladhi ahyana ba‘da ma amatana wa ilayhin-nushur',en:'Praise be to Allah who gave us life after He caused us to die, and to Him is the return.',src:'Bukhari'},
 {id:'leave',when:'Leaving the house',ar:'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',tr:'Bismillah, tawakkaltu ‘alallah, wa la hawla wa la quwwata illa billah',en:'In the name of Allah, I trust in Allah, and there is no power or strength except with Allah.',src:'Abu Dawud, Tirmidhi'},
 {id:'enter',when:'Entering the house',ar:'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى رَبِّنَا تَوَكَّلْنَا',tr:'Bismillahi walajna, wa bismillahi kharajna, wa ‘ala Rabbina tawakkalna',en:'In the name of Allah we enter, in the name of Allah we leave, and upon our Lord we rely.',src:'Abu Dawud'},
 {id:'toilet',when:'Entering the bathroom',ar:'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ',tr:'Allahumma inni a‘udhu bika minal-khubuthi wal-khaba’ith',en:'O Allah, I seek refuge with You from all evil and evil-doers.',src:'Bukhari, Muslim'},
 {id:'toiletout',when:'Leaving the bathroom',ar:'غُفْرَانَكَ',tr:'Ghufranak',en:'I ask You for forgiveness.',src:'Abu Dawud, Tirmidhi'},
 {id:'sneeze',when:'After sneezing',ar:'الْحَمْدُ لِلَّهِ',tr:'Alhamdulillah',en:'Praise be to Allah. (Others reply: Yarhamukallah — may Allah have mercy on you.)',src:'Bukhari'},
 {id:'masjidin',when:'Entering the masjid',ar:'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',tr:'Allahummaf-tah li abwaba rahmatik',en:'O Allah, open for me the doors of Your mercy.',src:'Muslim'},
 {id:'masjidout',when:'Leaving the masjid',ar:'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',tr:'Allahumma inni as’aluka min fadlik',en:'O Allah, I ask You from Your bounty.',src:'Muslim'},
 {id:'rain',when:'When it rains',ar:'اللَّهُمَّ صَيِّبًا نَافِعًا',tr:'Allahumma sayyiban nafi‘a',en:'O Allah, make it a beneficial rain.',src:'Bukhari'},
 {id:'anger',when:'When feeling angry',ar:'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',tr:'A‘udhu billahi minash-shaytanir-rajim',en:'I seek refuge with Allah from Shaytan, the rejected.',src:'Bukhari, Muslim'},
 {id:'thanks',when:'Thanking someone',ar:'جَزَاكَ اللَّهُ خَيْرًا',tr:'Jazakallahu khayran',en:'May Allah reward you with good.',src:'Tirmidhi'}];
const TASBIH=[['سُبْحَانَ اللَّهِ','SubhanAllah','Glory be to Allah',33],['الْحَمْدُ لِلَّهِ','Alhamdulillah','Praise be to Allah',33],['اللَّهُ أَكْبَرُ','Allahu Akbar','Allah is the Greatest',34]];
function duaStreak(p){let n=0,d=dayKey(p);for(;;){const r=S.days[d]&&S.days[d][p.id];if(r&&r.duas&&r.duas.length){n++;d=addDays(d,-1)}else break}return n}
VIEWS.duas=app=>{const p=P();if(!p)return go('who',{},false,true);const r=rec(p);r.duas=r.duas||[];p.duaKnown=p.duaKnown||[];
 const ui=SES.ui.du=SES.ui.du||{tab:'duas'};
 app.innerHTML=`<h1>Duas & adhkar</h1><div class="row" style="justify-content:space-between;margin-bottom:10px"><div class="seg"><button data-t="duas" class="${ui.tab==='duas'?'on':''}">Daily duas</button><button data-t="tasbih" class="${ui.tab==='tasbih'?'on':''}">Tasbih</button></div><span class="pill">🔥 ${duaStreak(p)} day streak · ${r.duas.length} today</span></div><div id="db"></div>`;
 $$('[data-t]',app).forEach(b=>b.onclick=()=>{ui.tab=b.dataset.t;VIEWS.duas(app)});const db=$('#db');
 if(ui.tab==='duas'){db.innerHTML=`<p class="small muted">Tap “I said it” each time you say a dua today. Sources are given for each one; ask your local imam if you have questions.</p><div class="grid">${DUAS.map(d=>`<div class="card dua"><p class="small muted" style="margin:0 0 6px;font-weight:800">${esc(d.when)}</p><p class="ar duaar">${d.ar}</p><p style="margin:6px 0 2px;font-weight:700">${esc(d.tr)}</p><p class="small" style="margin:0 0 6px">${esc(d.en)}</p><p class="small muted" style="margin:0 0 10px">Source: ${esc(d.src)}</p>
  <div class="row">${sayBtn(d.ar.replace(/[،]/g,','),'ar','Listen')}<button class="btn sm ${r.duas.includes(d.id)?'pri':''}" data-said="${d.id}">${r.duas.includes(d.id)?'✓ Said today':'I said it'}</button><button class="btn sm ${p.duaKnown.includes(d.id)?'pri':''}" data-know="${d.id}">${p.duaKnown.includes(d.id)?'★ Know by heart':'Know it?'}</button></div></div>`).join('')}</div>`;
  $$('[data-said]',db).forEach(b=>b.onclick=()=>{const id=b.dataset.said;if(!r.duas.includes(id)){r.duas.push(id);if(r.duas.length===1)award(p,1);save();toast(r.duas.length===1?'Masha’Allah! +1 star for today':'Masha’Allah!')}VIEWS.duas(app)});
  $$('[data-know]',db).forEach(b=>b.onclick=()=>{const id=b.dataset.know;p.duaKnown.includes(id)?p.duaKnown=p.duaKnown.filter(x=>x!==id):p.duaKnown.push(id);save();VIEWS.duas(app)})}
 else{ui.ti=ui.ti||0;ui.tc=ui.tc||0;const t=TASBIH[ui.ti];
  db.innerHTML=`<div class="card" style="text-align:center;max-width:420px;margin:0 auto"><p class="small muted" style="margin:0">After each prayer: 33 · 33 · 34</p><p class="ar" style="font-size:40px;margin:10px 0 0">${t[0]}</p><p style="font-weight:800;margin:4px 0 0">${t[1]}</p><p class="small muted">${t[2]}</p>
  <button id="tap" class="tasb" aria-label="Count"><b>${ui.tc}</b><small>of ${t[3]}</small></button><div class="row" style="justify-content:center">${TASBIH.map((x,i)=>`<span class="tag ${i<ui.ti?'lv':''}">${i<ui.ti?'✓ ':''}${x[1]}</span>`).join('')}</div><button class="btn sm" id="tr" style="margin-top:10px">Start over</button></div>`;
  $('#tap').onclick=()=>{ui.tc++;try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}if(ui.tc>=t[3]){ui.tc=0;ui.ti++;SFX.tone(660,.12,'triangle',.1);if(ui.ti>=3){ui.ti=0;toast('Tasbih complete — Masha’Allah!');if(!r.duas.includes('tasbih')){r.duas.push('tasbih');save()}}}else SFX.tone(420,.03,'sine',.05);VIEWS.duas(app)};
  $('#tr').onclick=()=>{ui.ti=0;ui.tc=0;VIEWS.duas(app)}}
};
css('ducss',`.duaar{font-size:30px;line-height:1.9;text-align:right;margin:0}.tasb{width:190px;height:190px;border-radius:50%;border:0;margin:18px auto;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%,var(--brass),var(--pri));color:#fff;box-shadow:0 10px 30px rgb(0 0 0/.2);transition:transform .06s}.tasb:active{transform:scale(.96)}.tasb b{font-size:64px;font-family:"Cormorant Garamond",serif;line-height:1}.tasb small{font-size:15px;opacity:.85}`);

// ---------- Letters in four languages, with tracing ----------
const ALPHA={
 en:{n:'English',l:'A Apple 🍎|B Ball ⚽|C Cat 🐱|D Dog 🐶|E Egg 🥚|F Fish 🐟|G Grapes 🍇|H House 🏠|I Ice cream 🍦|J Juice 🧃|K Kite 🪁|L Lion 🦁|M Monkey 🐒|N Nose 👃|O Orange 🍊|P Pencil ✏️|Q Queen 👑|R Rabbit 🐇|S Sun ☀️|T Tree 🌳|U Umbrella ☂️|V Van 🚐|W Water 💧|X Box 📦 (ends with x)|Y Yo-yo 🪀|Z Zebra 🦓'},
 uz:{n:'Oʻzbekcha',l:'A Ari 🐝|B Baliq 🐟|D Daraxt 🌳|E Eshik 🚪|F Fil 🐘|G Gul 🌸|H Hamyon 👛|I It 🐶|J Joʻja 🐤|K Kitob 📖|L Limon 🍋|M Mushuk 🐱|N Non 🍞|O Olma 🍎|P Poyezd 🚆|Q Qush 🐦|R Rasm 🖼️|S Sut 🥛|T Tuya 🐫|U Uy 🏠|V Vilka 🍴|X Xoʻroz 🐓|Y Yulduz ⭐|Z Zebra 🦓|Oʻ Oʻrdak 🦆|Gʻ Gʻisht 🧱|Sh Sher 🦁|Ch Choy 🍵|Ng Tong 🌅 (inside words)'},
 ru:{n:'Русский',l:'А Арбуз 🍉|Б Банан 🍌|В Волк 🐺|Г Гриб 🍄|Д Дом 🏠|Е Ель 🌲|Ё Ёж 🦔|Ж Жираф 🦒|З Заяц 🐇|И Индюк 🦃|Й Йогурт 🥛|К Кот 🐱|Л Лев 🦁|М Мяч ⚽|Н Нос 👃|О Облако ☁️|П Птица 🐦|Р Рыба 🐟|С Солнце ☀️|Т Торт 🎂|У Утка 🦆|Ф Флаг 🚩|Х Хлеб 🍞|Ц Цветок 🌸|Ч Чай 🍵|Ш Шар 🎈|Щ Щенок 🐶|Ъ Подъезд 🏢 (inside words)|Ы Сыр 🧀 (inside words)|Ь Соль 🧂 (end of words)|Э Эскимо 🍦|Ю Юбка 👗|Я Яблоко 🍎'},
 ar:{n:'العربية',l:'ا أسد 🦁|ب بطة 🦆|ت تفاحة 🍎|ث ثعلب 🦊|ج جمل 🐫|ح حصان 🐴|خ خبز 🍞|د دب 🐻|ذ ذرة 🌽|ر رسالة ✉️|ز زهرة 🌸|س سمكة 🐟|ش شمس ☀️|ص صقر 🦅|ض ضفدع 🐸|ط طائرة ✈️|ظ ظبي 🦌|ع عين 👁️|غ غيمة ☁️|ف فيل 🐘|ق قطة 🐱|ك كتاب 📖|ل ليمون 🍋|م موز 🍌|ن نحلة 🐝|ه هدية 🎁|و وردة 🌹|ي يد ✋'}};
Object.values(ALPHA).forEach(a=>a.items=a.l.split('|').map(s=>{const m=s.match(/^(\S+)\s+(.+?)\s+(\S+)(\s+\(.+\))?$/u);return{ch:m[1],word:m[2],pic:m[3],note:m[4]?m[4].trim().slice(1,-1):''}}));
const NONJOIN='ادذرزو';const ZWJ='‍';
function arForms(c){return NONJOIN.includes(c)?[['Alone',c],['End',ZWJ+c]]:[['Alone',c],['Start',c+ZWJ],['Middle',ZWJ+c+ZWJ],['End',ZWJ+c]]}
ACT.letters={kind:'lesson',subj:'Language',title:'Letters & tracing',desc:'Learn the English, Uzbek, Russian and Arabic alphabets — trace each letter with your finger.',langs:'EN · UZ · RU · AR',run(ctx){
 const p=ctx.p;p.letters=p.letters||{};let lang=SES.ui.letLang||p.lang||'en',idx=null;
 css('lcss',`.lgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:8px}.lg{aspect-ratio:1;border-radius:16px;border:0;background:linear-gradient(#FFFBF2,#EFE4CE);color:#313B33;box-shadow:0 4px 0 #CDBB97;font-size:28px;font-weight:800;position:relative}.lg.ok::after{content:"✓";position:absolute;top:4px;right:7px;font-size:13px;color:#3F7346}
 .lhead{display:flex;gap:16px;align-items:center;flex-wrap:wrap}.lbig{font-size:84px;font-weight:800;line-height:1;min-width:90px;text-align:center}.lforms{display:flex;gap:8px;flex-wrap:wrap}.lforms span{background:var(--soft);border-radius:12px;padding:6px 10px;text-align:center;font-size:12px;font-weight:700}.lforms b{display:block;font-size:34px;font-family:Amiri,serif}
 .trace{position:relative;width:min(100%,340px);aspect-ratio:1;margin:12px auto;border-radius:20px;background:var(--card);border:2px dashed var(--line);touch-action:none}.trace canvas{position:absolute;inset:0;width:100%;height:100%;border-radius:20px}`);
 function grid(){const A=ALPHA[lang],done=p.letters[lang]||[];
  ctx.el.innerHTML=`<div class="seg" style="margin-bottom:12px">${Object.entries(ALPHA).map(([k,v])=>`<button data-lg="${k}" class="${k===lang?'on':''} ${k==='ar'?'ar':''}">${v.n}</button>`).join('')}</div><p class="prompt" style="margin-top:0">${A.items.length} letters · ${done.length} traced</p><div class="lgrid ${lang==='ar'?'ar':''}" ${lang==='ar'?'dir="rtl"':''}>${A.items.map((it,i)=>`<button class="lg ${done.includes(it.ch)?'ok':''} ${lang==='ar'?'ar':''}" data-i="${i}">${esc(it.ch)}</button>`).join('')}</div>`;
  $$('[data-lg]',ctx.el).forEach(b=>b.onclick=()=>{lang=SES.ui.letLang=b.dataset.lg;grid()});$$('.lg',ctx.el).forEach(b=>b.onclick=()=>{idx=+b.dataset.i;letter()})}
 function letter(){const A=ALPHA[lang],it=A.items[idx],ar=lang==='ar';const up=it.ch,low=ar?null:it.ch.toLowerCase();
  ctx.el.innerHTML=`<div class="row" style="justify-content:space-between;margin-bottom:8px"><button class="btn sm" id="lb">← All letters</button><div class="row"><button class="btn sm" id="lp" ${idx?'':'disabled'}>‹</button><span class="small muted">${idx+1} / ${A.items.length}</span><button class="btn sm" id="ln" ${idx<A.items.length-1?'':'disabled'}>›</button></div></div>
  <div class="lhead"><div class="lbig ${ar?'ar':''}">${esc(up)}${low&&low!==up?`<span style="font-size:.6em;opacity:.7"> ${esc(low)}</span>`:''}</div><div><div style="font-size:56px;line-height:1">${pic(it.pic)}</div><b class="${ar?'ar':''}" style="font-size:26px">${esc(it.word)}</b>${it.note?`<p class="small muted" style="margin:0">${esc(it.note)}</p>`:''}<div style="margin-top:6px">${sayBtn(it.word,lang,'Hear the word')}</div></div></div>
  ${ar?`<p class="small muted" style="margin:12px 0 4px">How it looks in a word:</p><div class="lforms ar">${arForms(it.ch).map(([n,f])=>`<span><b>${f}</b>${n}</span>`).join('')}</div>`:''}
  <p class="prompt" style="text-align:center;margin:14px 0 0">Trace the letter with your finger</p><div class="trace" id="tr"><canvas id="tg"></canvas><canvas id="td"></canvas></div>
  <div class="row" style="justify-content:center"><button class="btn" id="tc">Clear</button><button class="btn pri" id="tk">Check</button></div><div class="fb" id="tf" style="text-align:center"></div>`;
  $('#lb').onclick=grid;$('#lp').onclick=()=>{idx--;letter()};$('#ln').onclick=()=>{idx++;letter()};
  const g1=$('#tg').getContext('2d'),c2=$('#td'),g2=c2.getContext('2d');const S2=300;[$('#tg'),c2].forEach(c=>{c.width=S2;c.height=S2});
  const glyph=ar?it.ch:(low&&low!==up&&idx%2?low:up);const font=ar?'Amiri, serif':'"Nunito Sans", Arial, sans-serif';
  g1.fillStyle='rgba(156,123,69,.22)';g1.font=`700 ${ar?190:210}px ${font}`;g1.textAlign='center';g1.textBaseline='middle';g1.fillText(glyph,S2/2,S2/2+(ar?10:8));
  g1.strokeStyle='rgba(156,123,69,.55)';g1.lineWidth=2;g1.setLineDash([6,6]);g1.strokeText(glyph,S2/2,S2/2+(ar?10:8));
  const img=g1.getImageData(0,0,S2,S2).data;const guide=[];for(let y=0;y<S2;y+=6)for(let x=0;x<S2;x+=6)if(img[(y*S2+x)*4+3]>40)guide.push([x,y]);
  let pts=[],draw=false;g2.lineCap='round';g2.lineJoin='round';g2.lineWidth=20;g2.strokeStyle='#1F8A87';
  const pos=e=>{const r=c2.getBoundingClientRect();return[(e.clientX-r.left)/r.width*S2,(e.clientY-r.top)/r.height*S2]};
  c2.onpointerdown=e=>{draw=true;c2.setPointerCapture(e.pointerId);const q=pos(e);pts.push(q);g2.beginPath();g2.moveTo(q[0],q[1])};
  c2.onpointermove=e=>{if(!draw)return;const q=pos(e);pts.push(q);g2.lineTo(q[0],q[1]);g2.stroke()};c2.onpointerup=()=>draw=false;
  $('#tc').onclick=()=>{pts=[];g2.clearRect(0,0,S2,S2);$('#tf').textContent=''};
  $('#tk').onclick=()=>{if(pts.length<8){$('#tf').className='fb bad';$('#tf').textContent='Trace over the dotted letter first.';return}
   const near=(a,b,r)=>(a[0]-b[0])**2+(a[1]-b[1])**2<r*r;const cov=guide.filter(gp=>pts.some(q=>near(gp,q,17))).length/guide.length;const prec=pts.filter(q=>guide.some(gp=>near(gp,q,16))).length/pts.length;
   if(cov>.62&&prec>.7){const d=p.letters[lang]=p.letters[lang]||[];const first=!d.includes(it.ch);if(first)d.push(it.ch);ctx.task(true,'letters');celebrate(ctx.el);$('#tf').className='fb ok';$('#tf').textContent=first?'Beautiful tracing! +1 star':'Beautiful tracing!';say(it.word,lang)}
   else{$('#tf').className='fb bad';$('#tf').textContent=cov<=.62?'Almost! Cover more of the letter.':'Try to stay on the letter.'}}}
 grid();
}};

// ---------- Times tables challenge ----------
ACT.tables={kind:'lesson',subj:'Math',title:'Times Tables Challenge',desc:'60-second rounds that focus on the facts you find hardest. Master all 2–12 tables.',run(ctx){
 const p=ctx.p;p.tt=p.tt||{};
 css('ttcss',`.ttg{display:grid;grid-template-columns:28px repeat(11,minmax(0,1fr));gap:2px;font-size:11px;font-weight:800;max-width:560px}.ttg span{aspect-ratio:1;display:grid;place-items:center;border-radius:5px}.ttg .h{color:var(--mut)}
 .tk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;max-width:300px;margin:10px auto}.tk button{height:56px;border-radius:14px;border:0;font-size:24px;font-weight:800;background:linear-gradient(#FFFBF2,#EFE4CE);color:#313B33;box-shadow:0 3px 0 #CDBB97}.tq{font-size:48px;font-weight:900;text-align:center;font-family:"Cormorant Garamond",serif}`);
 const key=(a,b)=>Math.min(a,b)+'x'+Math.max(a,b);const st=k=>p.tt[k]||{c:0,w:0,t:9,s:0};
 const level=k=>{const s=st(k);return s.s>=3&&s.t<4?2:s.c>0?1:0};
 const facts=[];for(let a=2;a<=12;a++)for(let b=a;b<=12;b++)facts.push([a,b]);
 function home(){const mastered=facts.filter(([a,b])=>level(key(a,b))===2).length;
  ctx.el.innerHTML=`<p class="prompt" style="margin-top:0">Mastered ${mastered} of ${facts.length} facts</p><div class="ttg"><span class="h">×</span>${[2,3,4,5,6,7,8,9,10,11,12].map(n=>`<span class="h">${n}</span>`).join('')}${[2,3,4,5,6,7,8,9,10,11,12].map(a=>`<span class="h">${a}</span>`+[2,3,4,5,6,7,8,9,10,11,12].map(b=>{const l=level(key(a,b));return `<span style="background:${['var(--soft)','#F2D99A','#7FBF7A'][l]};color:${l===2?'#fff':'var(--ink)'}">${a*b}</span>`}).join('')).join('')}</div>
  <p class="small muted">Green = mastered (right 3 times in a row, answered in under 4 seconds). Yellow = practising.</p><button class="btn pri" id="go">Start 60-second round</button>`;$('#go').onclick=round}
 function round(){let t0=performance.now(),q,qt,ans='',right=0,wrong=0,timer;const end=t0+60000;
  const next=()=>{const pool=facts.map(f=>{const s=st(key(...f));return[f,1+(2-level(key(...f)))*3+s.w*.5]});let tot=pool.reduce((a,x)=>a+x[1],0),r=Math.random()*tot;for(const[f,w]of pool){r-=w;if(r<=0){q=Math.random()<.5?f:[f[1],f[0]];break}}q=q||[2,2];ans='';qt=performance.now();draw()};
  const draw=()=>{const left=Math.max(0,Math.ceil((end-performance.now())/1000));ctx.el.innerHTML=`<div class="row" style="justify-content:space-between"><span class="pill">⏱ ${left}s</span><span class="pill">✓ ${right} · ✗ ${wrong}</span></div><div class="tq">${q[0]} × ${q[1]} = <span style="color:var(--brass)">${ans||'?'}</span></div><div class="fb" id="tf" style="text-align:center"></div><div class="tk">${[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(k=>`<button data-k="${k}">${k}</button>`).join('')}</div>`;
   $$('[data-k]',ctx.el).forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(k==='⌫')ans=ans.slice(0,-1);else if(k==='✓')check();else if(ans.length<3)ans+=k;if(k!=='✓')draw()})};
  const check=()=>{if(!ans)return;const k=key(...q),s={...st(k)};const ok=+ans===q[0]*q[1],secs=(performance.now()-qt)/1000;
   if(ok){right++;s.c++;s.s++;s.t=s.t===9?secs:(s.t*.6+secs*.4);SFX.tone(700,.05,'triangle',.08);next()}else{wrong++;s.w++;s.s=0;$('#tf').className='fb bad';$('#tf').textContent=`${q[0]} × ${q[1]} = ${q[0]*q[1]}`;SFX.tone(220,.12,'sine',.06);setTimeout(next,1100)}p.tt[k]=s};
  const kh=e=>{if(!ctx.el.isConnected){removeEventListener('keydown',kh);return}if(/^\d$/.test(e.key)&&ans.length<3){ans+=e.key;draw()}else if(e.key==='Backspace'){ans=ans.slice(0,-1);draw()}else if(e.key==='Enter')check()};addEventListener('keydown',kh);
  timer=setInterval(()=>{if(!ctx.el.isConnected)return clearInterval(timer);if(performance.now()>=end){clearInterval(timer);removeEventListener('keydown',kh);finish()}else{const pl=$('.pill',ctx.el);if(pl)pl.textContent='⏱ '+Math.ceil((end-performance.now())/1000)+'s'}},250);
  const finish=()=>{save();const acc=right+wrong?right/(right+wrong):0;ctx.task(acc>=.8&&right>=8,'times tables');ctx.el.innerHTML=`<div style="text-align:center">${STAR}<h2>${right} right in 60 seconds</h2><p class="muted">${wrong} to practise · ${Math.round(acc*100)}% correct</p><div class="row" style="justify-content:center"><button class="btn pri" id="ag">Another round</button><button class="btn" id="hm">See my chart</button></div></div>`;$('#ag').onclick=round;$('#hm').onclick=home};
  next()}
 home();
}};

// ---------- Telling time ----------
ACT.clock={kind:'game',subj:'Math',title:'What Time Is It?',desc:'Read the clock — o’clock, half past, quarter past and minutes. Older players work out how much time has passed.',run(ctx){
 const face=(h,m)=>{const ha=((h%12)+m/60)*30,ma=m*6;let ticks='';for(let i=0;i<60;i++){const a=i*6*Math.PI/180,r1=i%5?88:82;ticks+=`<line x1="${100+Math.sin(a)*r1}" y1="${100-Math.cos(a)*r1}" x2="${100+Math.sin(a)*92}" y2="${100-Math.cos(a)*92}" stroke="#313B33" stroke-width="${i%5?1:3}"/>`}
  let nums='';for(let i=1;i<=12;i++){const a=i*30*Math.PI/180;nums+=`<text x="${100+Math.sin(a)*68}" y="${106-Math.cos(a)*68}" text-anchor="middle" font-size="17" font-weight="800" fill="#313B33" font-family="Nunito Sans,sans-serif">${i}</text>`}
  return `<svg viewBox="0 0 200 200" style="width:min(240px,70vw);display:block;margin:0 auto"><circle cx="100" cy="100" r="96" fill="#FFFBF2" stroke="#9C7B45" stroke-width="6"/>${ticks}${nums}<line x1="100" y1="100" x2="${100+Math.sin(ha*Math.PI/180)*45}" y2="${100-Math.cos(ha*Math.PI/180)*45}" stroke="#313B33" stroke-width="7" stroke-linecap="round"/><line x1="100" y1="100" x2="${100+Math.sin(ma*Math.PI/180)*72}" y2="${100-Math.cos(ma*Math.PI/180)*72}" stroke="#9C7B45" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="100" r="6" fill="#313B33"/></svg>`};
 const fmt=(h,m)=>`${h}:${String(m).padStart(2,'0')}`;let tries;
 function round(){tries=0;const L=ctx.L;let h=rnd(1,12),m,q,ans,opts;
  if(L<=2){m=L===0?pick([0,30]):L===1?pick([0,15,30,45]):rnd(0,11)*5;ans=fmt(h,m);const s=new Set([ans]);while(s.size<4){const hh=Math.random()<.5?h:rnd(1,12),mm=L===0?pick([0,30]):L===1?pick([0,15,30,45]):rnd(0,11)*5;s.add(fmt(hh,mm))}
   s.add(fmt(m===0?h:((h)%12)+1,m));opts=shuffle([...s]).slice(0,4);if(!opts.includes(ans))opts[0]=ans;q='What time does the clock show?';draw(face(h,m),q,shuffle(opts),ans)}
  else{m=rnd(0,11)*5;const add=pick([20,35,45,50,75,90,105,130]);const t2=h*60+m+add;const h2=((Math.floor(t2/60)-1)%12)+1,m2=t2%60;ans=add>=60?`${Math.floor(add/60)} h ${add%60} min`:`${add} min`;
   const alt=[add+5,add-5,add+15,add-10].map(x=>x>=60?`${Math.floor(x/60)} h ${x%60} min`:`${x} min`);opts=shuffle([ans,...shuffle(alt).slice(0,3)]);draw(face(h,m),`The clock shows the start. The film ends at ${fmt(h2,m2)}. How long is it?`,opts,ans)}}
 function draw(svg,q,opts,ans){ctx.el.innerHTML=`<p class="prompt" style="text-align:center">${q}</p>${svg}<div class="opts" style="max-width:480px;margin:14px auto 0">${opts.map(o=>`<button class="opt" style="text-align:center" data-o="${o}">${o}</button>`).join('')}</div><div class="fb" id="fb" style="text-align:center"></div>`;
  $$('.opt',ctx.el).forEach(b=>b.onclick=()=>{if(b.dataset.o===ans){b.classList.add('ok');ctx.win('Right on time!',tries===0,round,'telling time')}else{tries++;b.classList.add('bad');$('#fb').className='fb bad';$('#fb').textContent='The short hand shows the hour, the long hand the minutes.'}})}
 round();
}};
const HIJRI=['Muharram','Safar','Rabi‘ al-Awwal','Rabi‘ al-Akhir','Jumada al-Ula','Jumada al-Akhirah','Rajab','Sha‘ban','Ramadan','Shawwal','Dhul-Qa‘dah','Dhul-Hijjah'];
ACT.hijri={kind:'game',subj:'History',title:'Islamic Months',desc:'Put the Hijri months in order and learn what happens in each.',run(ctx){
 const n=[4,6,8,12][ctx.L];orderGame(ctx,()=>{const s=rnd(0,12-n);return HIJRI.slice(s,s+n).map((t,i)=>({t:t+(t==='Ramadan'?' (fasting)':t==='Dhul-Hijjah'?' (Hajj)':t==='Muharram'?' (new year)':''),y:s+i+1}))},'Put these Islamic months in order, first to last.','Calendar master!','Hijri calendar',true,'chain')}};

// ---------- Map of the Muslim world ----------
const MAPEASY=['Saudi Arabia','Egypt','Türkiye','Iran','Pakistan','India','Uzbekistan','Kazakhstan','Indonesia','Algeria','Morocco','Libya','Iraq','Afghanistan','Sudan'];
ACT.worldmap={kind:'game',subj:'Geography',title:'Map Explorer',desc:'Find countries and famous cities of the Muslim world on the map.',run(ctx){
 const named=[...new Set(GEO.map(g=>g[0]).filter(Boolean))].filter(n=>!['Russia','China','France','Italy','Greece','Portugal','Mongolia'].includes(n));
 let tries,target,cityQ;
 function round(){tries=0;const L=ctx.L;cityQ=L>=2&&Math.random()<.5;
  if(cityQ){const[c,[x,y,country]]=pick(Object.entries(GEOCITY));target={country,city:c,x,y}}else{target={country:pick(L===0?MAPEASY.slice(0,10):L===1?MAPEASY:named)}}
  ctx.el.innerHTML=`<p class="prompt">${cityQ?`Which country is <b>${esc(target.city)}</b> in? Tap it.`:`Tap <b>${esc(target.country)}</b> on the map.`}</p>
  <div class="mapw"><div class="mz"><button class="btn sm" id="zi" aria-label="Zoom in">＋</button><button class="btn sm" id="zo" aria-label="Zoom out">－</button><button class="btn sm" id="zr" aria-label="Reset map">⟲</button></div><svg viewBox="0 0 1000 560" id="mp">${GEO.map(([n,d])=>`<path d="${d}" data-c="${esc(n)}" class="${named.includes(n)?'mc':'mo'}"/>`).join('')}<g id="pin"></g></svg></div><div class="fb" id="fb"></div>`;
  const sv=$('#mp');let vb=SES.ui.mapVB||[0,0,1000,560],dragged=false;const setVB=()=>{vb[2]=Math.max(160,Math.min(1000,vb[2]));vb[3]=vb[2]*.56;vb[0]=Math.max(-50,Math.min(1050-vb[2],vb[0]));vb[1]=Math.max(-30,Math.min(590-vb[3],vb[1]));sv.setAttribute('viewBox',vb.join(' '));SES.ui.mapVB=vb};setVB();
  const zoom=(f,cx=vb[0]+vb[2]/2,cy=vb[1]+vb[3]/2)=>{const nw=vb[2]*f;vb[0]=cx-(cx-vb[0])*f;vb[1]=cy-(cy-vb[1])*f;vb[2]=nw;setVB()};
  $('#zi').onclick=()=>zoom(.7);$('#zo').onclick=()=>zoom(1/.7);$('#zr').onclick=()=>{vb=[0,0,1000,560];setVB()};
  sv.addEventListener('wheel',e=>{e.preventDefault();const r=sv.getBoundingClientRect();zoom(e.deltaY>0?1.15:.87,vb[0]+(e.clientX-r.left)/r.width*vb[2],vb[1]+(e.clientY-r.top)/r.height*vb[3])},{passive:false});
  const pts=new Map();let st=null;sv.onpointerdown=e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);dragged=false;st={vb:[...vb],pts:new Map(pts)};sv.setPointerCapture(e.pointerId)};
  sv.onpointermove=e=>{if(!pts.has(e.pointerId)||!st)return;pts.set(e.pointerId,[e.clientX,e.clientY]);const r=sv.getBoundingClientRect(),k=vb[2]/r.width;
   if(pts.size===1){const[p0]=st.pts.values(),[p1]=pts.values();const dx=p1[0]-p0[0],dy=p1[1]-p0[1];if(Math.hypot(dx,dy)>6)dragged=true;if(dragged){vb[0]=st.vb[0]-dx*st.vb[2]/r.width;vb[1]=st.vb[1]-dy*st.vb[2]/r.width;setVB()}}
   else if(pts.size===2&&st.pts.size===2){const a=[...st.pts.values()],b=[...pts.values()];const d0=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]),d1=Math.hypot(b[0][0]-b[1][0],b[0][1]-b[1][1]);dragged=true;const f=d0/d1;vb=[...st.vb];zoom(f)}};
  sv.onpointerup=sv.onpointercancel=e=>{pts.delete(e.pointerId);if(!pts.size)st=null};
  $$('#mp path.mc',ctx.el).forEach(pth=>pth.onclick=()=>{if(dragged)return;tap(pth.dataset.c,pth)});
  $('#mp').onclick=e=>{if(dragged||e.target.classList.contains('mc'))return;const r=sv.getBoundingClientRect(),x=vb[0]+(e.clientX-r.left)/r.width*vb[2],y=vb[1]+(e.clientY-r.top)/r.height*vb[3];
   const t=$$('#mp path',ctx.el).find(p=>p.dataset.c===target.country);if(t){const b=t.getBBox();if(x>b.x-14&&x<b.x+b.width+14&&y>b.y-14&&y<b.y+b.height+14&&b.width*b.height<900)return tap(target.country,t)}}}
 function tap(c,pth){const fb=$('#fb');if(c===target.country){$$('#mp path',ctx.el).filter(p=>p.dataset.c===c).forEach(p=>p.classList.add('ok'));if(cityQ)$('#pin').innerHTML=`<circle cx="${target.x}" cy="${target.y}" r="7" fill="#B0413E" stroke="#fff" stroke-width="2"/>`;ctx.win(cityQ?`${target.city} is in ${c}!`:`That’s ${c}!`,tries===0,round,'geography')}
  else{tries++;pth.classList.add('bad');setTimeout(()=>pth.classList.remove('bad'),700);fb.className='fb bad';fb.textContent=`That’s ${c}. ${tries>=2?(cityQ?'Hint: look for the red pin.':'Hint: it glows now.'):'Try again!'}`;
   if(tries>=2){if(cityQ)$('#pin').innerHTML=`<circle cx="${target.x}" cy="${target.y}" r="7" fill="#B0413E" stroke="#fff" stroke-width="2"/>`;else $$('#mp path',ctx.el).filter(p=>p.dataset.c===target.country).forEach(p=>p.classList.add('hint'))}}}
 css('mapcss',`.mapw{position:relative;border-radius:18px;overflow:hidden;background:#BFDDE6;border:1px solid var(--line)}.mapw svg{display:block;width:100%;height:auto;touch-action:none}.mz{position:absolute;right:8px;top:8px;display:flex;flex-direction:column;gap:6px;z-index:2}.mz .btn{min-height:40px;width:40px;padding:0;font-size:18px}.mapw path{stroke:#fff;stroke-width:.8;vector-effect:non-scaling-stroke;transition:fill .2s}.mapw .mo{fill:#D9D3C4}.mapw .mc{fill:#E9CE9B;cursor:pointer}.mapw .mc:hover{fill:#DDB66E}.mapw .ok{fill:#5B9A57!important}.mapw .bad{fill:#C9665A!important}.mapw .hint{fill:#F2C14E;animation:pulse 1s infinite}@keyframes pulse{50%{fill:#E9CE9B}}`);
 round();
}};
