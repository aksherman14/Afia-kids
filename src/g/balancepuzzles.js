// ---------- 12. Balance Puzzles (Math, ages 8–13) — research concept #12 (P3) ----------
// A two-pan scale. Stage 1: make bars A and B equal, before any numbers (#79). Then picture tiles, then numbers, then letters:
// get one bag alone by doing the same thing to both sides. Worked example → half-done → alone (#52 #53).
// Ages 10+ at the letter stages sometimes get a "find the mistake" card (#68).
G('balancepuzzles',{title:'Balance Puzzles',subj:'Math',ages:[8,13],
 desc:'Keep the scale level while you get the mystery bag alone. Pictures first, then numbers, then letters.',
 t4:{en:'Balance Puzzles',uz:'Tarozi jumboqlari',ru:'Головоломки с весами',ar:'ألغاز الميزان'},
 d4:{en:'Keep the scale level while you get the mystery bag alone. Pictures first, then numbers, then letters.',uz:'Sirli xaltani yolgʻiz qoldirayotganda tarozini teng ushlang. Avval rasmlar, keyin sonlar, soʻng harflar.',ru:'Держи весы ровно и оставь загадочный мешок одного. Сначала картинки, потом числа, потом буквы.',ar:'حافظ على توازن الميزان وأنت تجعل الكيس الغامض وحده. الصور أولًا، ثم الأرقام، ثم الحروف.'},
 how:{en:'Whatever you do to one side, do to the other, and the scale stays level. Take the same weights off both sides, or split both sides into equal groups, until one bag is alone.',uz:'Bir tomonga nima qilsangiz, ikkinchisiga ham shuni qiling, shunda tarozi teng qoladi. Ikkala tomondan bir xil toshlarni oling yoki ikkala tomonni teng guruhlarga boʻling, toki bitta xalta yolgʻiz qolguncha.',ru:'Что делаешь с одной стороной, делай и с другой — тогда весы останутся ровными. Снимай одинаковые гири с обеих сторон или дели обе стороны на равные группы, пока один мешок не останется один.',ar:'ما تفعله في جهة افعله في الأخرى، فيبقى الميزان متوازنًا. أزل الأوزان نفسها من الجهتين، أو قسّم الجهتين إلى مجموعات متساوية، حتى يبقى كيس واحد وحده.'},
 run(ctx){K14.css();
 css('bpcss',`.bp svg.sc{display:block;margin:4px auto;width:100%;max-width:420px;height:auto}.bp .eqn{font-size:28px;font-weight:900;margin:4px 0}
  .bp .acts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0}.bp .acts button{min-height:56px;font-weight:800}
  .bp .num{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}.bp .num button{min-width:52px;min-height:52px;font-size:20px;font-weight:900}
  .bp .steps{display:grid;gap:8px;max-width:440px;margin:8px auto}.bp .steps button{min-height:52px;font-size:20px;font-weight:800;border-radius:12px}`);
 const A=(en,uz,ru,ar)=>({en,uz,ru,ar});
 const T={
  barsQ:A('Make bar A as long as bar B. Add blocks to A.','A chiziqni B chiziq bilan teng qiling. A ga gʻisht qoʻshing.','Сделай полоску A такой же длины, как B. Добавляй блоки к A.','اجعل الشريط A بطول الشريط B. أضف قطعًا إلى A.'),
  add1:A('Add a block to A','A ga gʻisht qoʻshish','Добавить блок к A','أضف قطعة إلى A'),
  barsOk:A('Equal! You added {n} blocks.','Teng! Siz {n} ta gʻisht qoʻshdingiz.','Поровну! Ты добавил {n} блоков.','متساويان! أضفت {n} قطع.'),
  barsOver:A('A is now longer than B. Take one away.','Endi A B dan uzun. Bittasini oling.','Теперь A длиннее B. Убери один.','أصبح A أطول من B. أزل واحدة.'),
  take1:A('Take one away','Bittasini olish','Убрать один','أزل واحدة'),
  goal:A('Get one bag alone on the left. Keep the scale level!','Chapda bitta xaltani yolgʻiz qoldiring. Tarozini teng ushlang!','Оставь один мешок слева. Весы должны быть ровными!','اجعل كيسًا واحدًا وحده على اليسار. حافظ على توازن الميزان!'),
  offBoth:A('Take 1 weight off both sides','Ikkala tomondan 1 tadan tosh olish','Снять по 1 гире с обеих сторон','أزل وزنًا واحدًا من الجهتين'),
  offN:A('Take this many off both sides:','Ikkala tomondan shunchani olish:','Снять столько с обеих сторон:','أزل هذا العدد من الجهتين:'),
  split:A('Split both sides into {m} equal groups','Ikkala tomonni {m} ta teng guruhga boʻlish','Разделить обе стороны на {m} равные группы','قسّم الجهتين إلى {m} مجموعات متساوية'),
  tooMany:A('There are only {k} loose weights on the left side.','Chap tomonda faqat {k} ta alohida tosh bor.','Слева только {k} отдельных гирь.','على اليسار {k} أوزان منفصلة فقط.'),
  first:A('Take the loose weights off first, so only bags are left on the left side.','Avval alohida toshlarni oling, chapda faqat xaltalar qolsin.','Сначала сними отдельные гири, чтобы слева остались только мешки.','أزل الأوزان المنفصلة أولًا حتى تبقى الأكياس وحدها على اليسار.'),
  alone:A('One bag is alone! How heavy is one bag?','Bitta xalta yolgʻiz qoldi! Bitta xalta qancha ogʻir?','Один мешок остался один! Сколько весит мешок?','بقي كيس واحد وحده! كم يزن الكيس؟'),
  yes:A('Yes! One bag weighs {x}.','Ha! Bitta xalta {x} ga teng.','Да! Мешок весит {x}.','نعم! الكيس يزن {x}.'),
  check:A('Check: put {x} back in each bag. Both sides still match.','Tekshiring: har bir xaltaga {x} ni qoʻying. Ikkala tomon baribir teng.','Проверка: подставь {x} в каждый мешок. Обе стороны равны.','تحقّق: ضع {x} في كل كيس. تبقى الجهتان متساويتين.'),
  look:A('Look at the right side now. What is left there?','Endi oʻng tomonga qarang. U yerda nima qoldi?','Посмотри на правую сторону. Что там осталось?','انظر إلى الجهة اليمنى الآن. ماذا بقي هناك؟'),
  w1:A('Watch: we take {k} off both sides, then split into {m} groups.','Kuzating: ikkala tomondan {k} ni olamiz, soʻng {m} guruhga boʻlamiz.','Смотри: снимаем {k} с обеих сторон, потом делим на {m} группы.','شاهد: نزيل {k} من الجهتين، ثم نقسّم إلى {m} مجموعات.'),
  w2:A('The first step is done for you. Finish it!','Birinchi qadam siz uchun bajarildi. Tugating!','Первый шаг сделан за тебя. Закончи!','الخطوة الأولى منجزة لك. أكملها!'),
  mist:A('Find the mistake! Which step is wrong?','Xatoni toping! Qaysi qadam notoʻgʻri?','Найди ошибку! Какой шаг неверный?','اعثر على الخطأ! أيّ خطوة خاطئة؟'),
  mistOk:A('Yes. That step changed only one side, so the scale would tip.','Ha. Bu qadam faqat bir tomonni oʻzgartirdi, shuning uchun tarozi ogʻib ketadi.','Да. Этот шаг изменил только одну сторону, и весы бы наклонились.','نعم. هذه الخطوة غيّرت جهة واحدة فقط، فيميل الميزان.'),
  mistNo:A('That step is fine. Check each step: was the same thing done to both sides?','Bu qadam toʻgʻri. Har bir qadamni tekshiring: ikkala tomonga bir xil ish qilindimi?','Этот шаг верный. Проверь каждый: с обеими сторонами сделали одно и то же?','هذه الخطوة صحيحة. تحقّق من كل خطوة: هل فُعل الشيء نفسه في الجهتين؟'),
  win:A('Balanced and solved!','Muvozanat saqlandi, yechildi!','Равновесие сохранено, решено!','توازن وحل!'),
 };
 const t=(k,o)=>K14.t(T,k,o);const p=ctx.p,age=K14.age(p),LF=mxLife(ctx),LA=langAttr();
 const stage=()=>tier(ctx,5);// 0 bars · 1 pictures · 2 numbers · 3 letters · 4 letters, bigger
 let st,ph,miss=0,x=0;
 function round(){LF.stop();ctx.busy=false;miss=0;const s=stage();
  if(s===0)return bars();
  if(s>=3&&age>=10&&Math.random()<.25)return mistake();
  const m=s===1?1:s===2?K14.R(1,2):s===3?K14.R(2,3):K14.R(2,5);x=K14.R(1,s>=4?9:6);const k=K14.R(1,s===1?5:s>=4?12:9);
  st={m,k,r:m*x+k,s};ph=K14.phase(p,'bp-'+Math.min(3,s));
  if(ph==='watch'){draw(t('w1',{k,m}));LF.later(()=>{st.r-=st.k;st.k=0;draw(t('w1',{k,m}));LF.later(()=>{if(st.m>1){st.r/=st.m;st.m=1}draw();ask()},1500)},1500);return}
  if(ph==='wedo'){st.r-=st.k;st.k=0;draw(t('w2'));if(st.m===1)ask();return}
  draw(t('goal'))}
 function bars(){const b=K14.R(5,11),a0=K14.R(1,b-2);let a=a0;ph=K14.phase(p,'bp-0');
  const draw=(m,bad)=>{const u=24;ctx.el.innerHTML=`<div class="k14 bp">${K14.phaseTag(ph)}<p class="prompt"${LA}>${esc(t('barsQ'))}</p>
   <svg class="sc" viewBox="0 0 ${12*u+40} 110"><text x="4" y="34" font-weight="900">A</text>${[...Array(a)].map((_,i)=>`<rect x="${24+i*u}" y="14" width="${u-2}" height="30" rx="4" fill="${i<a0?'#2E7DAF':'#E2B33C'}"/>`).join('')}
   <text x="4" y="88" font-weight="900">B</text>${[...Array(b)].map((_,i)=>`<rect x="${24+i*u}" y="68" width="${u-2}" height="30" rx="4" fill="#4F8A4B"/>`).join('')}</svg>
   <div class="acts"><button class="btn pri" id="bpa"${LA}>+ ${esc(t('add1'))}</button><button class="btn" id="bpt"${LA}>− ${esc(t('take1'))}</button></div><div class="fb" id="fb" aria-live="polite"${LA}></div></div>`;
   if(m)K14.fb(ctx.el,m,bad);
   $('#bpa').onclick=()=>{a++;sfx('pop');if(a===b){draw(t('barsOk',{n:b-a0}));sfx('good');K14.phaseDone(p,'bp-0');$$('.acts button',ctx.el).forEach(x=>x.disabled=true);LF.later(()=>ctx.win(t('win'),miss===0,round,'equations'),1500)}else if(a>b){miss++;draw(t('barsOver'),1)}else draw()};
   $('#bpt').onclick=()=>{if(a>a0){a--;draw()}}};
  if(ph==='watch'){draw();const go=()=>{if(a<b){a++;draw();LF.later(go,450)}else{draw(t('barsOk',{n:b-a0}));K14.phaseDone(p,'bp-0');LF.later(()=>ctx.win(t('win'),true,round,'equations'),1500)}};LF.later(go,800)}else draw()}
 function scale(){const s=st.s,W=420;const pan=(cx,items)=>`<line x1="${cx-70}" y1="96" x2="${cx+70}" y2="96" stroke="#7A5E2F" stroke-width="5"/><g>${items}</g>`;
  const bag=(i,n)=>{const cx=110-((n-1)*36)/2+i*36;return `<g transform="translate(${cx-16},44)"><path d="M4 14 q12 -18 24 0 l4 34 h-32z" fill="#B07A45"/><rect x="10" y="4" width="12" height="8" rx="3" fill="#8A5A2E"/>${s>=3?`<text x="16" y="40" text-anchor="middle" fill="#fff" font-weight="900" font-size="16">x</text>`:s>=2?`<text x="16" y="40" text-anchor="middle" fill="#fff" font-weight="900" font-size="16">?</text>`:''}</g>`};
  const wts=(cx,n,pic)=>{if(!pic)return n?`<g transform="translate(${cx-22},54)"><rect width="44" height="40" rx="6" fill="#5E5546"/><text x="22" y="28" text-anchor="middle" fill="#fff" font-weight="900" font-size="18">${n}</text></g>`:'';
   const cols=Math.min(6,n);return [...Array(n)].map((_,i)=>`<rect x="${cx-cols*9+(i%cols)*18}" y="${78-Math.floor(i/cols)*18}" width="16" height="16" rx="3" fill="#5E5546"/>`).join('')};
  const left=[...Array(st.m)].map((_,i)=>bag(i,st.m)).join('')+(st.k?wts(st.m?110+st.m*18+26:110,st.k,s===1):'');
  return `<svg class="sc" viewBox="0 0 ${W} 150"><polygon points="${W/2-18},140 ${W/2+18},140 ${W/2},104" fill="#9C7B45"/><line x1="40" y1="104" x2="${W-40}" y2="104" stroke="#7A5E2F" stroke-width="6"/>
   ${pan(110,left)}${pan(310,wts(310,st.r,s===1))}</svg>`}
 const eqn=()=>st.s<2?'':`<div class="eqn" dir="ltr">${st.m>1?st.m:''}${st.s>=3?'x':'▢'}${st.k?' + '+st.k:''} = ${st.r}</div>`;
 function draw(m,bad){const el=ctx.el;const s=st.s;const done=st.m===1&&st.k===0;
  el.innerHTML=`<div class="k14 bp">${K14.phaseTag(ph)}<p class="prompt"${LA}>${esc(t('goal'))}</p>${scale()}${eqn()}
  <div id="bpacts">${done||ph==='watch'?'':s===1?`<div class="acts"><button class="btn pri" id="bp1"${LA}>${esc(t('offBoth'))}</button></div>`:
  `<p${LA}>${esc(t('offN'))}</p><div class="num" dir="ltr">${[...Array(Math.min(12,Math.max(st.k,3)))].map((_,i)=>`<button class="btn" data-n="${i+1}">${i+1}</button>`).join('')}</div>
   ${st.m>1?`<div class="acts">${[2,3,4,5].filter(g=>g<=Math.max(st.m,3)).map(g=>`<button class="btn" data-g="${g}"${LA}>${esc(t('split',{m:g}))}</button>`).join('')}</div>`:''}`}</div>
  <div id="bpq"></div><div class="fb" id="fb" aria-live="polite"${LA}></div></div>`;
  if(m)K14.fb(el,m,bad);
  if($('#bp1'))$('#bp1').onclick=()=>takeOff(1);
  $$('[data-n]',el).forEach(b=>b.onclick=()=>takeOff(+b.dataset.n));$$('[data-g]',el).forEach(b=>b.onclick=()=>split(+b.dataset.g))}
 function takeOff(n){if(n>st.k){miss++;sfx('tap');draw(K14.t({},'almost')+' '+t('tooMany',{k:st.k}),1);return}st.k-=n;st.r-=n;sfx('pop');draw();if(st.m===1&&st.k===0)ask()}
 function split(g){if(st.k>0){miss++;sfx('tap');draw(K14.t({},'almost')+' '+t('first'),1);return}
  if(g!==st.m){miss++;sfx('tap');draw(K14.t({},'almost')+' '+K14.t({en:{en:`There are ${st.m} bags. Split into ${st.m} groups so each group has one bag.`,uz:`${st.m} ta xalta bor. Har bir guruhda bitta xalta boʻlishi uchun ${st.m} guruhga boʻling.`,ru:`Мешков ${st.m}. Раздели на ${st.m} группы, чтобы в каждой был один мешок.`,ar:`هناك ${st.m} أكياس. قسّم إلى ${st.m} مجموعات ليكون في كل مجموعة كيس واحد.`}},'en'),1);return}
  st.r/=st.m;st.m=1;sfx('whoosh');draw();ask()}
 function ask(){const q=$('#bpq',ctx.el);if(!q)return;const opts=shuffle([...new Set([x,x+1,Math.max(1,x-1),st.s>=2?x*2:x+2])]).slice(0,4);if(!opts.includes(x))opts[0]=x;const bad=new Set();
  const dr=()=>{q.innerHTML=`<p class="prompt"${LA}>${esc(t('alone'))}</p><div class="ch" dir="ltr">${opts.map(v=>`<button data-v="${v}" ${bad.has(v)?'disabled':''}>${v}</button>`).join('')}</div>`;
   $$('[data-v]',q).forEach(b=>b.onclick=()=>{const v=+b.dataset.v;if(v===x){sfx('good');const first=miss===0&&!bad.size;if(ph!=='you'||first)K14.phaseDone(p,'bp-'+Math.min(3,st.s));
     K14.review(p,ctx.id,'x = ?',opts.map(String),opts.indexOf(x),first,t('check',{x}),'equations');
     try{logQ(p,{act:ctx.id,q:'Balance',given:String(v),correct:String(x),ok:true,first})}catch(e){}
     q.innerHTML=`<p class="fb ok"${LA}>${esc(t('yes',{x})+' '+t('check',{x}))}</p>`;autoSay(t('yes',{x}));LF.later(()=>ctx.win(t('win'),first,round,'equations'),1800)}
    else{miss++;bad.add(v);sfx('tap');dr();K14.fb(ctx.el,t('look'),1)}})};dr()}
 function mistake(){const m=K14.R(2,4);x=K14.R(2,7);const k=K14.R(2,9),r=m*x+k;const steps=[`${m}x + ${k} = ${r}`,`${m}x = ${r-k}`,`x = ${x}`];
  const bad=K14.R(1,2);const wrong=[...steps];if(bad===1)wrong[1]=`${m}x = ${r}`;else wrong[2]=`x = ${r-k}`;const tried=new Set();
  const dr=(msg,b)=>{ctx.el.innerHTML=`<div class="k14 bp"><p class="prompt"${LA}>${esc(t('mist'))}</p><div class="steps" dir="ltr">${wrong.map((s,i)=>`<button class="btn" data-i="${i}" ${i===0||tried.has(i)?'disabled':''}>${i+1}. ${esc(s)}</button>`).join('')}</div><div class="fb" id="fb" aria-live="polite"${LA}></div></div>`;
   if(msg)K14.fb(ctx.el,msg,b);
   $$('[data-i]',ctx.el).forEach(btn=>btn.onclick=()=>{const i=+btn.dataset.i;if(i===bad){sfx('good');K14.fb(ctx.el,t('mistOk')+' '+steps.join('  →  '));LF.later(()=>ctx.win(t('win'),!tried.size,round,'equations'),2600)}else{tried.add(i);miss++;dr(t('mistNo'),1)}})};
  dr()}
 round();
}});
