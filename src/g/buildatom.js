// ================= BUILD AN ATOM (wave 2, science-b; reviews/lead-science.md idea 4) =================
// Ages 11–18. Tap +/− to add protons, neutrons, electrons; the atom names its element, charge and mass number.
// Modes: Challenges (graded, tier-driven) · Free build (sandbox, ctx.play) · Atom quiz (quizRun, generated).
const ba_t=(en,uz,ru,ar)=>L4({en,uz,ru,ar});
const ba_dir=()=>curLang()==='ar'?' dir="rtl" lang="ar"':'';
// [Z, symbol, en, uz, ru, ar, most common mass number, stable mass numbers, common ion charge or 0]
const BA_EL=[[1,'H','Hydrogen','Vodorod','Водород','الهيدروجين',1,[1,2],1],[2,'He','Helium','Geliy','Гелий','الهيليوم',4,[3,4],0],
 [3,'Li','Lithium','Litiy','Литий','الليثيوم',7,[6,7],1],[4,'Be','Beryllium','Berilliy','Бериллий','البريليوم',9,[9],2],
 [5,'B','Boron','Bor','Бор','البورون',11,[10,11],0],[6,'C','Carbon','Uglerod','Углерод','الكربون',12,[12,13],0],
 [7,'N','Nitrogen','Azot','Азот','النيتروجين',14,[14,15],-3],[8,'O','Oxygen','Kislorod','Кислород','الأكسجين',16,[16,17,18],-2],
 [9,'F','Fluorine','Ftor','Фтор','الفلور',19,[19],-1],[10,'Ne','Neon','Neon','Неон','النيون',20,[20,21,22],0],
 [11,'Na','Sodium','Natriy','Натрий','الصوديوم',23,[23],1],[12,'Mg','Magnesium','Magniy','Магний','المغنيسيوم',24,[24,25,26],2],
 [13,'Al','Aluminium','Alyuminiy','Алюминий','الألومنيوم',27,[27],3],[14,'Si','Silicon','Kremniy','Кремний','السيليكون',28,[28,29,30],0],
 [15,'P','Phosphorus','Fosfor','Фосфор','الفوسفور',31,[31],-3],[16,'S','Sulfur','Oltingugurt','Сера','الكبريت',32,[32,33,34,36],-2],
 [17,'Cl','Chlorine','Xlor','Хлор','الكلور',35,[35,37],-1],[18,'Ar','Argon','Argon','Аргон','الأرغون',40,[36,38,40],0],
 [19,'K','Potassium','Kaliy','Калий','البوتاسيوم',39,[39,41],1],[20,'Ca','Calcium','Kalsiy','Кальций','الكالسيوم',40,[40,42,43,44,46],2]];
const BA_RADIO=[[1,3,['Tritium (hydrogen-3) is radioactive. It glows in some emergency exit signs.','Tritiy (vodorod-3) radioaktiv. U baʼzi favqulodda chiqish belgilarida yorugʻlik beradi.','Тритий (водород-3) радиоактивен. Он светится в некоторых табличках «Выход».','التريتيوم (الهيدروجين-3) مشع، ويُستخدم في إضاءة بعض لافتات الخروج.']],
 [6,14,['Carbon-14 is radioactive. Scientists use it to find the age of old wood and bone.','Uglerod-14 radioaktiv. Olimlar undan eski yogʻoch va suyakning yoshini aniqlashda foydalanadi.','Углерод-14 радиоактивен. По нему учёные узнают возраст старого дерева и костей.','الكربون-14 مشع، ويستخدمه العلماء لمعرفة عمر الخشب والعظام القديمة.']],
 [19,40,['Potassium-40 is radioactive and very slow to decay. There is a tiny bit in bananas and in our bodies.','Kaliy-40 radioaktiv va juda sekin parchalanadi. Bananda va tanamizda uning juda ozgina miqdori bor.','Калий-40 радиоактивен и распадается очень медленно. Его чуть-чуть есть в бананах и в нашем теле.','البوتاسيوم-40 مشع ويتحلل ببطء شديد، وتوجد منه كمية ضئيلة في الموز وفي أجسامنا.']]];
const BA_SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','-':'⁻'};
const ba_sup=s=>String(s).split('').map(c=>BA_SUP[c]||c).join('');
const ba_nm=el=>el?L4({en:el[2],uz:el[3],ru:el[4],ar:el[5]}):'';
const ba_chg=c=>c===0?'0':Math.abs(c)+(c>0?'+':'−');
const ba_chgS=c=>c===0?'':ba_sup((Math.abs(c)>1?Math.abs(c):'')+(c>0?'+':'-'));
const ba_shells=e=>{const cap=[2,8,8,8],out=[];let r=e;for(const c of cap){if(r<=0)break;out.push(Math.min(c,r));r-=c}return out};
const ba_stable=(z,a)=>{const el=BA_EL[z-1];return !!el&&el[7].includes(a)};
const ba_note=(z,a,c)=>`<span class="banot"><span class="bams"><sup>${a}</sup><sub>${z}</sub></span>${esc(BA_EL[z-1]?BA_EL[z-1][1]:'?')}<sup>${c===0?'':(Math.abs(c)>1?Math.abs(c):'')+(c>0?'+':'−')}</sup></span>`;
function ba_svg(p,n,e,pause){// nucleus: sunflower packing, protons red, neutrons grey; electron shells 2-8-8-x
 const N=p+n,parts=[];let pi=0,ni=0;for(let i=0;i<N;i++){const wantP=pi<p&&(ni>=n||pi*n<=ni*p);parts.push(wantP?'p':'n');wantP?pi++:ni++}
 const R=Math.max(5.4,7-N/12),nuc=parts.map((t,i)=>{const r=R*.92*Math.sqrt(i),a=i*2.39996;const x=150+r*Math.cos(a),y=150+r*Math.sin(a);
  return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${R}" fill="${t==='p'?'#D9534F':'#9AA3AD'}" stroke="${t==='p'?'#A33A36':'#6F7882'}" stroke-width="1.2"/>${R>=6&&N<=12?`<text x="${x.toFixed(1)}" y="${(y+3.5).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">${t==='p'?'+':''}</text>`:''}`}).reverse().join('');
 const radii=[58,84,110,136],sh=ba_shells(e);
 const rings=radii.map((r,i)=>`<circle cx="150" cy="150" r="${r}" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="${i<sh.length?'0':'4 5'}"/>`).join('');
 const els=sh.map((k,i)=>`<g class="baorb" style="animation-duration:${18+i*8}s;${pause?'animation-play-state:paused':''}">${[...Array(k)].map((_,j)=>{const a=j*2*Math.PI/k-Math.PI/2+i*.4;return `<circle cx="${(150+radii[i]*Math.cos(a)).toFixed(1)}" cy="${(150+radii[i]*Math.sin(a)).toFixed(1)}" r="6" fill="#3E7CC9" stroke="#24528E" stroke-width="1.2"/>`}).join('')}</g>`).join('');
 return `<svg viewBox="0 0 300 300" class="basvg" role="img" aria-label="${p} protons, ${n} neutrons, ${e} electrons">${rings}${els}${N?nuc:`<circle cx="150" cy="150" r="12" fill="none" stroke="var(--mut)" stroke-dasharray="3 3"/>`}</svg>`}
G('buildatom',{title:'Build an Atom',subj:'Science',ages:[11,18],desc:'Add protons, neutrons and electrons to build the first 20 elements and their ions.',
 t4:{en:'Build an Atom',uz:'Atom yasash',ru:'Собери атом',ar:'ابنِ ذرّة'},
 d4:{en:'Add protons, neutrons and electrons to build the first 20 elements and their ions.',uz:'Proton, neytron va elektron qoʻshib, dastlabki 20 ta element va ularning ionlarini yasang.',ru:'Добавляй протоны, нейтроны и электроны и собирай первые 20 элементов и их ионы.',ar:'أضف البروتونات والنيوترونات والإلكترونات لبناء أول 20 عنصرًا وأيوناتها.'},
 run(ctx){
 css('bacss',`.bawrap{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:16px;align-items:start}@media(max-width:700px){.bawrap{grid-template-columns:minmax(0,1fr)}}
 .bastage{background:var(--soft);border-radius:20px;padding:8px;display:grid;place-items:center}.basvg{width:100%;max-width:340px;height:auto}
 .baorb{transform-origin:150px 150px;animation:barot 20s linear infinite}@keyframes barot{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.baorb{animation:none}}
 .bactl{display:grid;gap:8px}.barow{display:grid;grid-template-columns:auto 1fr auto auto auto;gap:8px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:6px 10px}
 .barow .dot{width:18px;height:18px;border-radius:50%}.barow b.v{font-size:22px;min-width:2ch;text-align:center}.barow .btn{min-width:52px;padding:0;font-size:24px}
 .babig .barow .btn{min-width:72px;min-height:72px}.bainfo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:4px}.bainfo div{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:8px 10px}
 .bainfo small{display:block;color:var(--mut);font-weight:700}.bainfo b{font-size:19px}.banot{font-size:30px;font-weight:800;display:inline-flex;align-items:center;direction:ltr;unicode-bidi:isolate}.bams{display:inline-flex;flex-direction:column;font-size:14px;line-height:1.05;text-align:end;margin-inline-end:2px}
 .bapt{display:flex;flex-wrap:wrap;gap:3px;margin:8px 0;direction:ltr}.bapt span{width:30px;height:30px;border-radius:8px;background:var(--soft);display:grid;place-items:center;font-size:12px;font-weight:800;border:1px solid var(--line)}.bapt span.on{background:var(--pri);color:var(--onpri)}
 .bagoal{background:var(--soft);border-radius:16px;padding:10px 14px;margin:8px 0;font-weight:700}`);
 const pre=isPreReader(ctx.p),lang=curLang();let pause=false;
 const MODES=[['ch',ba_t('Challenges','Topshiriqlar','Задания','تحديات')],['free',ba_t('Free build','Erkin yasash','Свободная сборка','بناء حر')],['quiz',ba_t('Atom quiz','Atom testi','Тест об атоме','اختبار الذرّة')]];
 const BA_MD={ch:['Build the atom or ion the task asks for, then tap Check my atom.','Topshiriqdagi atom yoki ionni yasang, soʻng «Atomimni tekshir»ni bosing.','Собери атом или ион из задания и нажми «Проверить атом».','ابنِ الذرّة أو الأيون المطلوب، ثم اضغط «تحقّق من ذرّتي».'],free:['Add any particles you like and see which element you made.','Istalgan zarralarni qoʻshing va qaysi element hosil boʻlganini koʻring.','Добавляй любые частицы и смотри, какой элемент получился.','أضف ما تشاء من الجسيمات وانظر أيّ عنصر صنعت.'],quiz:['Short questions about protons, neutrons and electrons.','Proton, neytron va elektronlar haqida qisqa savollar.','Короткие вопросы о протонах, нейтронах и электронах.','أسئلة قصيرة عن البروتونات والنيوترونات والإلكترونات.']};
 let mode=MODES.some(m=>m[0]===ctx.p.baMode)?ctx.p.baMode:'ch';
 const onPause=()=>{pause=true;$$('.baorb',ctx.el).forEach(g=>g.style.animationPlayState='paused');afterHow(()=>{pause=false;$$('.baorb',ctx.el).forEach(g=>g.style.animationPlayState='')})};addEventListener('llc-pause',onPause);
 const gone=setInterval(()=>{if(!document.body.contains(ctx.el)){removeEventListener('llc-pause',onPause);clearInterval(gone)}},2000);
 function shell(){ctx.el.innerHTML=`<div${ba_dir()} class="${pre?'babig':''}">${pickModes(MODES.map(([id,n])=>({id,n,d:BA_MD[id]})),mode,{attr:'bam'})}<div id="bam"></div></div>`;
  $$('[data-bam]',ctx.el).forEach(b=>b.onclick=()=>{mode=b.dataset.bam;ctx.p.baMode=mode;save();sfx('tap');start()});return $('#bam',ctx.el)}
 function start(){const box=shell();pause=false;({ch:challenge,free:b=>builder(b,null),quiz})[mode](box)}
 // ----- target generator: difficulty by level tier -----
 function target(){const t=tier(ctx,4),pickEl=maxZ=>BA_EL[rnd(0,maxZ-1)];
  if(t===0){const el=pickEl(10);return{z:el[0],a:el[6],c:0,hint:true,kind:'atom'}}
  if(t===1){const el=pickEl(20);return{z:el[0],a:el[7][rnd(0,el[7].length-1)],c:0,kind:'iso'}}
  if(t===2){if(Math.random()<.6){const ions=BA_EL.filter(x=>x[8]);const el=ions[rnd(0,ions.length-1)];return{z:el[0],a:el[6],c:el[8],kind:'ion'}}const el=pickEl(20);return{z:el[0],a:el[7][rnd(0,el[7].length-1)],c:0,kind:'iso'}}
  const r=Math.random();if(r<.25){const x=BA_RADIO[rnd(0,BA_RADIO.length-1)];return{z:x[0],a:x[1],c:0,kind:'radio',fact:x[2],note:true}}
  const el=pickEl(20),a=el[7][rnd(0,el[7].length-1)];return{z:el[0],a,c:el[8]&&Math.random()<.7?el[8]:0,kind:'note',note:true}}
 const goalText=g=>{const el=BA_EL[g.z-1],nm=ba_nm(el);
  if(g.note)return ba_t('Build this particle exactly:','Ushbu zarrachani aynan yasang:','Собери именно эту частицу:','ابنِ هذا الجسيم بدقّة:');
  if(g.kind==='ion')return ba_t(`Build a ${nm}-${g.a} ion with a charge of ${ba_chg(g.c)}.`,`${nm}-${g.a} ionini ${ba_chg(g.c)} zaryad bilan yasang.`,`Собери ион ${nm}-${g.a} с зарядом ${ba_chg(g.c)}.`,`ابنِ أيون ${nm}-${g.a} بشحنة ${ba_chg(g.c)}.`);
  return ba_t(`Build a neutral atom of ${nm}-${g.a}.`,`Neytral ${nm}-${g.a} atomini yasang.`,`Собери нейтральный атом ${nm}-${g.a}.`,`ابنِ ذرّة متعادلة من ${nm}-${g.a}.`)};
 function challenge(box){const g=target();let miss=0;
  builder(box,{g,onCheck(p,n,e,fb){const el=BA_EL[g.z-1],ok=p===g.z&&p+n===g.a&&p-e===g.c;
   if(ok){sfx('good');let msg=ba_t(`You built ${ba_nm(el)}-${g.a}${g.c?' ('+ba_chg(g.c)+')':''}!`,`Siz ${ba_nm(el)}-${g.a}${g.c?' ('+ba_chg(g.c)+')':''} yasadingiz!`,`Ты собрал(а) ${ba_nm(el)}-${g.a}${g.c?' ('+ba_chg(g.c)+')':''}!`,`بنيتَ ${ba_nm(el)}-${g.a}${g.c?' ('+ba_chg(g.c)+')':''}!`);
    if(g.fact)msg+=' '+L4({en:g.fact[0],uz:g.fact[1],ru:g.fact[2],ar:g.fact[3]});
    ctx.win(msg,miss===0,start,'atoms');return}
   miss++;sfx('bad');const tips=[];
   if(p!==g.z)tips.push(ba_t(`The number of protons decides the element: ${ba_nm(el)} needs ${g.z}.`,`Protonlar soni elementni belgilaydi: ${ba_nm(el)} uchun ${g.z} ta kerak.`,`Число протонов определяет элемент: для элемента ${ba_nm(el)} нужно ${g.z}.`,`عدد البروتونات يحدد العنصر: ${ba_nm(el)} يحتاج ${g.z}.`));
   else if(p+n!==g.a)tips.push(ba_t(`Mass number = protons + neutrons. You have ${p+n}; it should be ${g.a}.`,`Massa soni = protonlar + neytronlar. Sizda ${p+n}; ${g.a} boʻlishi kerak.`,`Массовое число = протоны + нейтроны. У тебя ${p+n}, а нужно ${g.a}.`,`العدد الكتلي = البروتونات + النيوترونات. لديك ${p+n} والمطلوب ${g.a}.`));
   if(p-e!==g.c)tips.push(ba_t(`Charge = protons − electrons. Yours is ${ba_chg(p-e)}; it should be ${ba_chg(g.c)}.`,`Zaryad = protonlar − elektronlar. Sizniki ${ba_chg(p-e)}; ${ba_chg(g.c)} boʻlishi kerak.`,`Заряд = протоны − электроны. У тебя ${ba_chg(p-e)}, а нужно ${ba_chg(g.c)}.`,`الشحنة = البروتونات − الإلكترونات. شحنتك ${ba_chg(p-e)} والمطلوب ${ba_chg(g.c)}.`));
   fb.className='fb bad';fb.textContent=tips.join(' ');ctx.say(fb.textContent)}})}
 // ----- the builder (used by challenges and free build) -----
 function builder(box,chal){let p=0,n=0,e=0;const g=chal&&chal.g;
  const gt=g?goalText(g):ba_t('Free build: try to make every element from 1 to 20. Which ones are stable?','Erkin yasash: 1 dan 20 gacha har bir elementni yasab koʻring. Qaysilari barqaror?','Свободная сборка: попробуй собрать все элементы от 1 до 20. Какие из них стабильны?','بناء حر: حاول بناء كل العناصر من 1 إلى 20. أيها مستقر؟');
  const rowH=(k,c,nm)=>`<div class="barow"><i class="dot" style="background:${c}"></i><span><b>${esc(nm)}</b></span><button class="btn" data-k="${k}" data-d="-1" aria-label="− ${esc(nm)}">−</button><b class="v" id="ba${k}">0</b><button class="btn" data-k="${k}" data-d="1" aria-label="+ ${esc(nm)}">+</button></div>`;
  box.innerHTML=`<p class="prompt">${esc(gt)} ${sayBtn(gt,lang,ba_t('Listen','Tinglash','Слушать','استمع'))}</p>
  ${g&&g.note?`<div class="bagoal">${ba_note(g.z,g.a,g.c)}</div>`:''}
  ${g&&g.hint?`<p class="hint">💡 ${esc(ba_t('Atomic number = protons. Mass number = protons + neutrons. Neutral atom: electrons = protons.','Atom raqami = protonlar. Massa soni = protonlar + neytronlar. Neytral atomda elektronlar = protonlar.','Порядковый номер = протоны. Массовое число = протоны + нейтроны. В нейтральном атоме электронов столько же, сколько протонов.','العدد الذري = البروتونات. العدد الكتلي = البروتونات + النيوترونات. في الذرة المتعادلة: الإلكترونات = البروتونات.'))}</p>`:''}
  <div class="bawrap"><div class="bastage" id="bast"></div><div><div class="bactl">${rowH('p','#D9534F',ba_t('Protons','Protonlar','Протоны','بروتونات'))}${rowH('n','#9AA3AD',ba_t('Neutrons','Neytronlar','Нейтроны','نيوترونات'))}${rowH('e','#3E7CC9',ba_t('Electrons','Elektronlar','Электроны','إلكترونات'))}</div>
  <div class="bainfo" id="bainf"></div><div class="bapt" id="bapt" aria-hidden="true"></div>
  ${chal?`<div class="row"><button class="btn pri" id="bachk">${ba_t('Check my atom','Atomni tekshirish','Проверить атом','تحقّق من ذرّتي')}</button><button class="btn" id="baclr">${ba_t('Clear','Tozalash','Очистить','مسح')}</button></div><div class="fb" id="bafb" aria-live="polite"></div>`
   :`<div class="row"><button class="btn" id="baclr">${ba_t('Clear','Tozalash','Очистить','مسح')}</button></div><div class="fb" id="bafb" aria-live="polite"></div>`}</div></div>`;
  const draw=()=>{$('#bast',box).innerHTML=ba_svg(p,n,e,pause);['p','n','e'].forEach(k=>$('#ba'+k,box).textContent={p,n,e}[k]);
   const el=BA_EL[p-1],c=p-e,A=p+n,stab=p?ba_stable(p,A):null;
   $('#bainf',box).innerHTML=`<div style="grid-column:1/-1"><small>${ba_t('Element','Element','Элемент','العنصر')}</small>${p?`${ba_note(p,A,c)} <b>${esc(ba_nm(el))}</b>`:`<b>${esc(ba_t('No protons: not an element yet','Proton yoʻq: hali element emas','Нет протонов — это ещё не элемент','لا بروتونات: ليس عنصرًا بعد'))}</b>`}</div>
   <div><small>${ba_t('Charge','Zaryad','Заряд','الشحنة')}</small><b>${ba_chg(c)}</b> <span class="small muted">${c===0?ba_t('neutral','neytral','нейтральный','متعادل'):ba_t('ion','ion','ион','أيون')}</span></div>
   <div><small>${ba_t('Mass number','Massa soni','Массовое число','العدد الكتلي')}</small><b>${A}</b></div>
   ${tier(ctx,4)>=1||!chal?`<div style="grid-column:1/-1"><small>${ba_t('Nucleus','Yadro','Ядро','النواة')}</small><b>${p?stab?ba_t('Stable','Barqaror','Стабильное','مستقرة'):ba_t('Unstable (radioactive)','Beqaror (radioaktiv)','Нестабильное (радиоактивное)','غير مستقرة (مشعّة)'):'—'}</b></div>`:''}`;
   $('#bapt',box).innerHTML=BA_EL.map(x=>`<span class="${x[0]===p?'on':''}">${x[1]}</span>`).join('')};
  const MAX={p:20,n:26,e:23};
  $$('[data-k]',box).forEach(b=>b.onclick=()=>{const k=b.dataset.k,d=+b.dataset.d,v={p,n,e};const nv=v[k]+d;if(nv<0||nv>MAX[k]){sfx('bad');return}
   if(k==='p')p=nv;else if(k==='n')n=nv;else e=nv;sfx(d>0?'pop':'tap');draw();const fb=$('#bafb',box);if(fb&&chal){fb.textContent='';fb.className='fb'}
   if(!chal&&p&&k==='p'){const el=BA_EL[p-1];say(ba_nm(el),lang)}});
  $('#baclr',box).onclick=()=>{p=n=e=0;sfx('whoosh');draw()};
  if(chal)$('#bachk',box).onclick=()=>chal.onCheck(p,n,e,$('#bafb',box));
  else{let played=false;$$('[data-k]',box).forEach(b=>b.addEventListener('click',()=>{if(!played){played=true;ctx.play('atoms')}}))}
  draw();ctx.say(gt)}
 // ----- generated quiz -----
 function quizItems(){const t=tier(ctx,4),zmax=t===0?10:20,out=[],L=lang;
  const els=()=>BA_EL[rnd(0,zmax-1)];
  const opt4=(right,cands)=>{const o=[...new Set([right,...shuffle(cands.filter(x=>x!==right))])].slice(0,4);const s=shuffle(o);return{o:s.map(String),r:s.indexOf(right)}};
  const gens=[
   ()=>{const el=els();const q=ba_t(`How many protons does an atom of ${ba_nm(el)} have?`,`${ba_nm(el)} atomida nechta proton bor?`,`Сколько протонов в атоме элемента ${ba_nm(el)}?`,`كم بروتونًا في ذرّة ${ba_nm(el)}؟`);return{q,...opt4(el[0],[el[0]+1,el[0]-1,el[0]+2,el[6],el[6]-el[0]].filter(x=>x>0)),ex:ba_t(`${ba_nm(el)} is element number ${el[0]}, so it has ${el[0]} protons.`,`${ba_nm(el)} — ${el[0]}-element, demak ${el[0]} ta proton.`,`${ba_nm(el)} — элемент № ${el[0]}, значит, протонов ${el[0]}.`,`${ba_nm(el)} هو العنصر رقم ${el[0]}، إذن فيه ${el[0]} بروتونًا.`)}},
   ()=>{const el=els(),a=el[7][rnd(0,el[7].length-1)],nn=a-el[0];const q=ba_t(`How many neutrons are in ${el[1]}-${a}?`,`${el[1]}-${a} da nechta neytron bor?`,`Сколько нейтронов в ${el[1]}-${a}?`,`كم نيوترونًا في ${el[1]}-${a}؟`);return{q,...opt4(nn,[a,el[0],nn+1,nn-1,nn+2].filter(x=>x>=0)),ex:ba_t(`Neutrons = mass number − protons = ${a} − ${el[0]} = ${nn}.`,`Neytronlar = massa soni − protonlar = ${a} − ${el[0]} = ${nn}.`,`Нейтроны = массовое число − протоны = ${a} − ${el[0]} = ${nn}.`,`النيوترونات = العدد الكتلي − البروتونات = ${a} − ${el[0]} = ${nn}.`)}},
   ()=>{const el=els();const q=ba_t(`Which element has ${el[0]} protons?`,`Qaysi elementda ${el[0]} ta proton bor?`,`У какого элемента ${el[0]} протонов?`,`أي عنصر فيه ${el[0]} بروتونًا؟`);const c=shuffle(BA_EL.filter(x=>x!==el&&Math.abs(x[0]-el[0])<=3)).slice(0,3);const s=shuffle([el,...c]);return{q,o:s.map(x=>`${ba_nm(x)} (${x[1]})`),r:s.indexOf(el)}},
   ()=>{const el=BA_EL[rnd(0,zmax-1)],c=rnd(-3,3)||1,e=el[0]-c;if(e<0)return null;const q=ba_t(`A particle has ${el[0]} protons and ${e} electrons. What is its charge?`,`Zarrachada ${el[0]} ta proton va ${e} ta elektron bor. Uning zaryadi qanday?`,`У частицы ${el[0]} протонов и ${e} электронов. Каков её заряд?`,`جسيم فيه ${el[0]} بروتونًا و${e} إلكترونًا. ما شحنته؟`);const right=ba_chg(c);const s=shuffle([...new Set([right,ba_chg(-c),'0',ba_chg(c+(c>0?1:-1))])]);return{q,o:s,r:s.indexOf(right),ex:ba_t(`Charge = protons − electrons = ${el[0]} − ${e} = ${ba_chg(c)}.`,`Zaryad = ${el[0]} − ${e} = ${ba_chg(c)}.`,`Заряд = ${el[0]} − ${e} = ${ba_chg(c)}.`,`الشحنة = ${el[0]} − ${e} = ${ba_chg(c)}.`)}},
   ()=>{const ions=BA_EL.filter(x=>x[8]&&x[0]<=zmax);const el=ions[rnd(0,ions.length-1)],e=el[0]-el[8];const q=ba_t(`How many electrons does the ${el[1]}${ba_chgS(el[8])} ion have?`,`${el[1]}${ba_chgS(el[8])} ionida nechta elektron bor?`,`Сколько электронов у иона ${el[1]}${ba_chgS(el[8])}?`,`كم إلكترونًا في الأيون ${el[1]}${ba_chgS(el[8])}؟`);return{q,...opt4(e,[el[0],el[0]+el[8],e+1,e-1].filter(x=>x>=0)),ex:ba_t(`${el[1]} has ${el[0]} protons. A charge of ${ba_chg(el[8])} means ${el[8]>0?'it lost '+el[8]:'it gained '+(-el[8])} electron(s): ${e}.`,`${el[1]} da ${el[0]} ta proton bor. ${ba_chg(el[8])} zaryad ${el[8]>0?el[8]+' ta elektron yoʻqotganini':(-el[8])+' ta elektron olganini'} bildiradi: ${e}.`,`У ${el[1]} ${el[0]} протонов. Заряд ${ba_chg(el[8])} значит, что он ${el[8]>0?'потерял '+el[8]:'получил '+(-el[8])} электрон(а): ${e}.`,`في ${el[1]} عدد ${el[0]} من البروتونات. الشحنة ${ba_chg(el[8])} تعني أنه ${el[8]>0?'فقد '+el[8]:'اكتسب '+(-el[8])} إلكترون: ${e}.`)}},
   ()=>{const el=els(),a=el[7][rnd(0,el[7].length-1)],c=a+rnd(1,3);const q=ba_t(`Two atoms both have ${el[0]} protons, but one has mass number ${a} and the other ${c}. What are they?`,`Ikki atomda ham ${el[0]} tadan proton bor, lekin birining massa soni ${a}, ikkinchisiniki ${c}. Ular nima?`,`У двух атомов по ${el[0]} протонов, но массовые числа ${a} и ${c}. Что это?`,`ذرّتان في كل منهما ${el[0]} بروتونًا، لكن العدد الكتلي لإحداهما ${a} وللأخرى ${c}. ما هما؟`);
    const right=ba_t(`Isotopes of ${ba_nm(el)}`,`${ba_nm(el)} izotoplari`,`Изотопы элемента ${ba_nm(el)}`,`نظائر ${ba_nm(el)}`);const o=shuffle([right,ba_t('Two different elements','Ikki xil element','Два разных элемента','عنصران مختلفان'),ba_t('Ions with different charges','Har xil zaryadli ionlar','Ионы с разным зарядом','أيونات بشحنات مختلفة')]);return{q,o,r:o.indexOf(right),ex:ba_t('Same protons = same element. Different neutrons = different isotopes.','Bir xil proton = bir xil element. Har xil neytron = har xil izotop.','Одинаковые протоны — тот же элемент. Разные нейтроны — разные изотопы.','نفس البروتونات = نفس العنصر. نيوترونات مختلفة = نظائر مختلفة.')}}];
  const use=t===0?gens.slice(0,4):gens;let guard=0;while(out.length<8&&guard++<80){const it=use[rnd(0,use.length-1)]();if(it&&!out.some(x=>x.q===it.q))out.push({...it,lang:L,gen:true,skill:'atoms'})}
  return out}
 function quiz(box){quizRun({...ctx,el:box},{items:quizItems(),again:quizItems,title:'',skill:'atoms',onDone:()=>start()})}
 start()}});
