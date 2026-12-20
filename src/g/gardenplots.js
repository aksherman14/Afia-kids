// ---------- Garden Plots (area & perimeter on a grid) ----------
const GARDENPLOTS_T={
 d_area:{en:'Colour squares to make one bed with exactly the area asked.',uz:'Soʻralgan yuzaga teng bitta poliz hosil qilish uchun kataklarni boʻyang.',ru:'Закрась клетки, чтобы получилась одна грядка нужной площади.',ar:'لوّن المربعات لتصنع حوضًا واحدًا بالمساحة المطلوبة تمامًا.'},
 d_rect:{en:'Make a rectangle bed with the area asked, for example 3 rows of 4 = 12.',uz:'Soʻralgan yuzali toʻrtburchak poliz yasang, masalan 3 qator 4 tadan = 12.',ru:'Сделай прямоугольную грядку нужной площади, например 3 ряда по 4 = 12.',ar:'اصنع حوضًا مستطيلًا بالمساحة المطلوبة، مثلًا 3 صفوف في كل صف 4 = 12.'},
 d_ap:{en:'Match both the area (squares inside) and the fence (the edge all around).',uz:'Ham yuzani (ichidagi kataklar), ham panjarani (atrofidagi chegara) moslang.',ru:'Подбери и площадь (клетки внутри), и забор (край вокруг).',ar:'طابق المساحة (المربعات في الداخل) والسياج (الحافة من حولها) معًا.'},
 d_split:{en:'One bed is split into two rectangles. Add their areas to find the total.',uz:'Bitta poliz ikki toʻrtburchakka boʻlingan. Jami yuzani topish uchun ularni qoʻshing.',ru:'Грядка разделена на два прямоугольника. Сложи их площади, чтобы найти всю.',ar:'حوض مقسوم إلى مستطيلين. اجمع مساحتيهما لتجد المساحة كلها.'},
 d_max:{en:'You have a set length of fence. Find the bed that holds the most squares.',uz:'Panjara uzunligi belgilangan. Eng koʻp katak sigʻadigan polizni toping.',ru:'Длина забора задана. Найди грядку, в которую войдёт больше всего клеток.',ar:'لديك طول محدد من السياج. أوجد الحوض الذي يتسع لأكثر عدد من المربعات.'},
 m_area:{en:'Area',uz:'Yuza',ru:'Площадь',ar:'المساحة'},m_rect:{en:'Rectangles',uz:'Toʻrtburchaklar',ru:'Прямоугольники',ar:'المستطيلات'},
 m_ap:{en:'Area + fence',uz:'Yuza + panjara',ru:'Площадь + забор',ar:'المساحة + السياج'},m_split:{en:'Split the bed',uz:'Polizni boʻl',ru:'Раздели грядку',ar:'قسّم الحوض'},
 m_max:{en:'Best bed',uz:'Eng yaxshi poliz',ru:'Лучшая грядка',ar:'أفضل حوض'},
 how:{en:'Tap or drag across the soil to make a garden bed. Tap a square again to take it away.',uz:'Poliz qilish uchun tuproq ustida bosing yoki suring. Olib tashlash uchun katakni yana bosing.',ru:'Нажимай или веди пальцем по земле, чтобы сделать грядку. Нажми ещё раз, чтобы убрать клетку.',ar:'اضغط أو اسحب على التربة لتصنع حوضًا. اضغط المربع مرة أخرى لإزالته.'},
 howSplit:{en:'Tap a line inside the bed to cut it into two beds.',uz:'Polizni ikkiga boʻlish uchun uning ichidagi chiziqni bosing.',ru:'Нажми на линию внутри грядки, чтобы разрезать её на две.',ar:'اضغط خطًا داخل الحوض لتقسمه إلى حوضين.'},
 pArea:{en:'Make one garden bed with an area of {a} squares.',uz:'Yuzasi {a} katak boʻlgan bitta poliz yasang.',ru:'Сделай одну грядку площадью {a} клеток.',ar:'اصنع حوضًا واحدًا مساحته {a} مربعات.'},
 pAreaL:{en:'Make one bed with an area of {a} squares that is NOT a rectangle.',uz:'Yuzasi {a} katak boʻlgan, lekin toʻrtburchak BOʻLMAGAN poliz yasang.',ru:'Сделай грядку площадью {a} клеток, которая НЕ прямоугольник.',ar:'اصنع حوضًا مساحته {a} مربعات وليس مستطيلًا.'},
 pRect:{en:'Make a rectangle with an area of {a} squares.',uz:'Yuzasi {a} katak boʻlgan toʻrtburchak yasang.',ru:'Сделай прямоугольник площадью {a} клеток.',ar:'اصنع مستطيلًا مساحته {a} مربعات.'},
 pRectW:{en:'Make a rectangle with an area of {a} squares that is {w} squares tall.',uz:'Yuzasi {a} katak va balandligi {w} katak boʻlgan toʻrtburchak yasang.',ru:'Сделай прямоугольник площадью {a} клеток и высотой {w} клеток.',ar:'اصنع مستطيلًا مساحته {a} مربعات وارتفاعه {w} مربعات.'},
 pAP:{en:'Make a bed with area {a} and perimeter (fence) {p}.',uz:'Yuzasi {a} va perimetri (panjarasi) {p} boʻlgan poliz yasang.',ru:'Сделай грядку площадью {a} и периметром (забором) {p}.',ar:'اصنع حوضًا مساحته {a} ومحيطه (السياج) {p}.'},
 pMax:{en:'You have {p} fence pieces. Make the bed with the BIGGEST area you can (fence {p} or less).',uz:'Sizda {p} ta panjara boʻlagi bor. Iloji boricha ENG KATTA yuzali poliz yasang (panjara {p} yoki kamroq).',ru:'У тебя {p} кусков забора. Сделай грядку с САМОЙ БОЛЬШОЙ площадью (забор {p} или меньше).',ar:'لديك {p} قطعة سياج. اصنع حوضًا بأكبر مساحة ممكنة (السياج {p} أو أقل).'},
 pMin:{en:'Make a bed with area {a} using the SHORTEST fence you can.',uz:'Yuzasi {a} boʻlgan polizni ENG QISQA panjara bilan yasang.',ru:'Сделай грядку площадью {a} с САМЫМ КОРОТКИМ забором.',ar:'اصنع حوضًا مساحته {a} بأقصر سياج ممكن.'},
 pSplit:{en:'This bed is {r} × {c}. Cut it into two beds so one of them is {r} × {a}.',uz:'Bu poliz {r} × {c}. Uni ikkiga boʻling: biri {r} × {a} boʻlsin.',ru:'Эта грядка {r} × {c}. Разрежь её на две так, чтобы одна была {r} × {a}.',ar:'هذا الحوض {r} × {c}. قسّمه إلى حوضين أحدهما {r} × {a}.'},
 area:{en:'Area',uz:'Yuza',ru:'Площадь',ar:'المساحة'},per:{en:'Perimeter',uz:'Perimetr',ru:'Периметр',ar:'المحيط'},
 plant:{en:'Plant it!',uz:'Ek!',ru:'Сажаем!',ar:'ازرع!'},clear:{en:'Clear',uz:'Tozala',ru:'Очистить',ar:'امسح'},count:{en:'Count for me',uz:'Sanab ber',ru:'Посчитай',ar:'احسب لي'},
 listen:{en:'Listen',uz:'Tingla',ru:'Слушать',ar:'استمع'},
 eEmpty:{en:'Make a bed first: tap some soil squares.',uz:'Avval poliz yasang: tuproq kataklarini bosing.',ru:'Сначала сделай грядку: нажми на клетки земли.',ar:'اصنع حوضًا أولًا: اضغط على بعض مربعات التربة.'},
 eConn:{en:'All squares must touch side by side to make ONE bed.',uz:'Bitta poliz boʻlishi uchun hamma kataklar yonma-yon tegib turishi kerak.',ru:'Все клетки должны касаться сторонами, чтобы получилась ОДНА грядка.',ar:'يجب أن تتلامس كل المربعات جنبًا إلى جنب لتكوّن حوضًا واحدًا.'},
 eHole:{en:'There is an empty hole inside the bed. Fill it or change the shape.',uz:'Poliz ichida boʻsh teshik bor. Uni toʻldiring yoki shaklni oʻzgartiring.',ru:'Внутри грядки пустая дыра. Заполни её или измени форму.',ar:'يوجد ثقب فارغ داخل الحوض. املأه أو غيّر الشكل.'},
 eArea:{en:'Your area is {n}. It needs to be {a}.',uz:'Yuzangiz {n}. U {a} boʻlishi kerak.',ru:'Твоя площадь {n}. Нужно {a}.',ar:'مساحتك {n}. يجب أن تكون {a}.'},
 ePer:{en:'Area is right! Your perimeter is {n}, it needs to be {p}.',uz:'Yuza toʻgʻri! Perimetringiz {n}, u {p} boʻlishi kerak.',ru:'Площадь верна! Твой периметр {n}, нужно {p}.',ar:'المساحة صحيحة! محيطك {n} ويجب أن يكون {p}.'},
 eRect:{en:'That is not a rectangle yet: every row must be the same length with no gaps.',uz:'Bu hali toʻrtburchak emas: har bir qator bir xil uzunlikda, boʻshliqsiz boʻlishi kerak.',ru:'Это ещё не прямоугольник: все ряды должны быть одной длины, без пропусков.',ar:'هذا ليس مستطيلًا بعد: يجب أن تكون كل الصفوف بالطول نفسه بلا فراغات.'},
 eNotRect:{en:'That is a rectangle. Try an L shape or a T shape!',uz:'Bu toʻrtburchak. L yoki T shaklini sinab koʻring!',ru:'Это прямоугольник. Попробуй форму буквы L или T!',ar:'هذا مستطيل. جرّب شكل L أو T!'},
 eTall:{en:'Rectangle area is right, but it is {h} tall. It must be {w} tall.',uz:'Yuza toʻgʻri, lekin balandligi {h}. U {w} boʻlishi kerak.',ru:'Площадь верна, но высота {h}. Нужна высота {w}.',ar:'المساحة صحيحة لكن الارتفاع {h}. يجب أن يكون {w}.'},
 eFence:{en:'Your fence is {n} — that is more than {p} pieces.',uz:'Panjarangiz {n} — bu {p} boʻlakdan koʻp.',ru:'Твой забор {n} — это больше {p} кусков.',ar:'سياجك {n} — وهذا أكثر من {p} قطعة.'},
 eBig:{en:'Fence is fine, area is {n}. A bigger bed fits inside {p} fence pieces — make it squarer!',uz:'Panjara joyida, yuza {n}. {p} panjara ichiga kattaroq poliz sigʻadi — uni kvadratga yaqinlashtiring!',ru:'Забор в порядке, площадь {n}. Внутри {p} кусков поместится больше — сделай форму ближе к квадрату!',ar:'السياج مناسب والمساحة {n}. يتسع سياج {p} لحوض أكبر — اجعله أقرب إلى المربع!'},
 eShort:{en:'Area is right, fence is {n}. A shorter fence is possible — make it squarer!',uz:'Yuza toʻgʻri, panjara {n}. Qisqaroq panjara ham mumkin — kvadratga yaqinlashtiring!',ru:'Площадь верна, забор {n}. Можно короче — сделай форму ближе к квадрату!',ar:'المساحة صحيحة والسياج {n}. يمكن سياج أقصر — اجعله أقرب إلى المربع!'},
 eCut:{en:'That cut makes {r} × {x} and {r} × {y}. We need one bed to be {r} × {a}.',uz:'Bu kesim {r} × {x} va {r} × {y} qiladi. Bittasi {r} × {a} boʻlishi kerak.',ru:'Этот разрез даёт {r} × {x} и {r} × {y}. Нужна грядка {r} × {a}.',ar:'هذا القطع يعطي {r} × {x} و{r} × {y}. نحتاج حوضًا {r} × {a}.'},
 win:{en:'Planted! Area {a}, perimeter {p}.',uz:'Ekildi! Yuza {a}, perimetr {p}.',ru:'Посажено! Площадь {a}, периметр {p}.',ar:'زُرع! المساحة {a} والمحيط {p}.'},
 winMax:{en:'The biggest bed! Area {a} inside a fence of {p}.',uz:'Eng katta poliz! {p} panjara ichida {a} yuza.',ru:'Самая большая грядка! Площадь {a} внутри забора {p}.',ar:'أكبر حوض! مساحة {a} داخل سياج {p}.'},
 winMin:{en:'Shortest fence! Area {a} with a fence of only {p}.',uz:'Eng qisqa panjara! {a} yuza atigi {p} panjara bilan.',ru:'Самый короткий забор! Площадь {a} при заборе всего {p}.',ar:'أقصر سياج! مساحة {a} بسياج {p} فقط.'},
 qSplit:{en:'{r} × {c} = {r} × {a} + {r} × {b}. So {r} × {c} = {x} + {y} = ?',uz:'{r} × {c} = {r} × {a} + {r} × {b}. Demak, {r} × {c} = {x} + {y} = ?',ru:'{r} × {c} = {r} × {a} + {r} × {b}. Значит, {r} × {c} = {x} + {y} = ?',ar:'{r} × {c} = {r} × {a} + {r} × {b}. إذن {r} × {c} = {x} + {y} = ؟'},
 qSplitEx:{en:'Splitting a rectangle is the distributive law: {r} × {c} = {r} × {a} + {r} × {b} = {t}.',uz:'Toʻrtburchakni boʻlish — taqsimot qonuni: {r} × {c} = {r} × {a} + {r} × {b} = {t}.',ru:'Разрезать прямоугольник — это распределительный закон: {r} × {c} = {r} × {a} + {r} × {b} = {t}.',ar:'تقسيم المستطيل هو خاصية التوزيع: {r} × {c} = {r} × {a} + {r} × {b} = {t}.'},
 tSplit:{en:'Split the bed',uz:'Polizni boʻl',ru:'Раздели грядку',ar:'قسّم الحوض'}
};
const gardenplots_t=(k,v={})=>L4(GARDENPLOTS_T[k]).replace(/\{(\w+)\}/g,(_,x)=>v[x]!=null?v[x]:'');
G('gardenplots',{title:'Garden Plots',subj:'Math',ages:[7,12],desc:'Build garden beds with a given area and perimeter on a grid.',
 t4:{en:'Garden Plots',uz:'Poliz maydonlari',ru:'Грядки',ar:'أحواض الحديقة'},
 d4:{en:'Build garden beds with a given area and perimeter on a grid.',uz:'Katakli maydonda berilgan yuza va perimetrli poliz yasang.',ru:'Строй грядки с заданной площадью и периметром на сетке.',ar:'ابنِ أحواض حديقة بمساحة ومحيط محدَّدين على شبكة.'},
 run(ctx){
 css('gpcss',`.gpm{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 8px}.gpm button{min-height:44px;padding:0 14px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:700}.gpm button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .gpp{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;text-align:center}.gpp .prompt{margin:6px 0;font-weight:800}
 .gph{font-size:13px;color:var(--mut);text-align:center;margin:0 0 6px}
 .gpg{display:grid;gap:2px;margin:8px auto;touch-action:none;user-select:none;-webkit-user-select:none;padding:6px;border-radius:14px;background:#6E8B4E;max-width:min(100%,460px);position:relative}
 .gpc{aspect-ratio:1;border-radius:4px;background:#A88B62;position:relative;display:grid;place-items:center;transition:background .12s}
 .gpc.on{background:#5A3D22}.gpc .pic{width:78%;height:78%;animation:gppop .35s both}.gpc.cutok{outline:3px solid var(--brass)}
 @keyframes gppop{from{transform:scale(0)}to{transform:scale(1)}}
 .gpg.split .gpc{cursor:default}.gpcut{position:absolute;width:14px;margin-left:-7px;border:0;background:transparent;cursor:pointer;padding:0;z-index:2}.gpcut::after{content:"";position:absolute;left:5px;top:0;bottom:0;width:4px;border-radius:2px;background:rgb(255 255 255/.35)}.gpcut:hover::after,.gpcut:focus-visible::after{background:var(--brass)}
 .gpcut.cut::after{background:#F3E3B5;width:6px;left:4px}
 .gpst{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:4px 0}
 .gpfb{text-align:center;min-height:24px}`);
 const p=ctx.p,lang=curLang(),pre=isPreReader(p),age=p.age!=null?+p.age:(p.grade!=null?p.grade+6:9);
 const ar=lang==='ar'?' dir="rtl" lang="ar"':'';
 const MODES=[['area',0],['rect',0],['ap',8],['split',8],['max',10]].filter(m=>age>=m[1]||ctx.lvl>=6+m[1]).map(m=>m[0]);
 p.gm=p.gm||{};let mode=MODES.includes(p.gm.gardenplots)?p.gm.gardenplots:'area';
 const PLANTS=['🌽','🌸','🍉','🌹','🍓'].filter(e=>ART[e]);
 let N,cells,goal,first,counted,paint=null,plant;
 const T=n=>tier(ctx,n);
 const idx=(r,c)=>r*N+c;
 function stats(){let a=0,per=0;for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(cells[idx(r,c)]){a++;[[r-1,c],[r+1,c],[r,c-1],[r,c+1]].forEach(([y,x])=>{if(y<0||x<0||y>=N||x>=N||!cells[idx(y,x)])per++})}return{a,per}}
 function connected(){const on=[];cells.forEach((v,i)=>v&&on.push(i));if(!on.length)return true;const seen=new Set([on[0]]),q=[on[0]];
  while(q.length){const i=q.pop(),r=Math.floor(i/N),c=i%N;[[r-1,c],[r+1,c],[r,c-1],[r,c+1]].forEach(([y,x])=>{if(y>=0&&x>=0&&y<N&&x<N){const j=idx(y,x);if(cells[j]&&!seen.has(j)){seen.add(j);q.push(j)}}})}return seen.size===on.length}
 function holes(){// empty cells not reachable from the border
  const seen=new Set(),q=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++)if((r===0||c===0||r===N-1||c===N-1)&&!cells[idx(r,c)]){seen.add(idx(r,c));q.push(idx(r,c))}
  while(q.length){const i=q.pop(),r=Math.floor(i/N),c=i%N;[[r-1,c],[r+1,c],[r,c-1],[r,c+1]].forEach(([y,x])=>{if(y>=0&&x>=0&&y<N&&x<N){const j=idx(y,x);if(!cells[j]&&!seen.has(j)){seen.add(j);q.push(j)}}})}
  return cells.some((v,i)=>!v&&!seen.has(i))}
 function box(){let r0=N,r1=-1,c0=N,c1=-1;cells.forEach((v,i)=>{if(v){const r=Math.floor(i/N),c=i%N;r0=Math.min(r0,r);r1=Math.max(r1,r);c0=Math.min(c0,c);c1=Math.max(c1,c)}});return{h:r1-r0+1,w:c1-c0+1}}
 const isRect=()=>{const{a}=stats(),b=box();return a>0&&b.h*b.w===a};
 const minPer=a=>2*Math.ceil(2*Math.sqrt(a));
 const maxArea=P=>{const k=Math.floor(P/4);return P%4===0?k*k:k*(k+1)};
 // random polyomino of n cells grown from the centre (for "area + fence" targets)
 function poly(n,M){const s=new Set([idx(Math.floor(M/2),Math.floor(M/2))]);let g=0;while(s.size<n&&g++<999){const i=pick([...s]),r=Math.floor(i/M),c=i%M,[y,x]=pick([[r-1,c],[r+1,c],[r,c-1],[r,c+1]]);if(y>=0&&x>=0&&y<M&&x<M)s.add(y*M+x)}
  let per=0;s.forEach(i=>{const r=Math.floor(i/M),c=i%M;[[r-1,c],[r+1,c],[r,c-1],[r,c+1]].forEach(([y,x])=>{if(y<0||x<0||y>=M||x>=M||!s.has(y*M+x))per++})});return{a:s.size,per}}
 function round(){first=true;counted=false;paint=null;plant=pick(PLANTS);const t=T(3);
  N=[6,8,10][t];if(age<=8&&N>8)N=8;
  if(mode==='area'){const a=[rnd(3,8),rnd(8,16),rnd(12,24)][t];goal={a,nonRect:t===2&&age>=9,prompt:gardenplots_t(t===2&&age>=9?'pAreaL':'pArea',{a})}}
  else if(mode==='rect'){let a,w;if(t===0){const h=rnd(2,3),ww=rnd(2,4);a=h*ww;goal={a,prompt:gardenplots_t('pRect',{a}),rect:1}}
   else{w=rnd(2,t===1?4:6);const ww=rnd(2,t===1?5:Math.min(9,N-1));a=w*ww;goal={a,w,rect:1,prompt:gardenplots_t('pRectW',{a,w})}}}
  else if(mode==='ap'){let g;if(t===0){const h=rnd(1,4),w=rnd(2,5);g={a:h*w,per:2*(h+w)}}else g=poly(t===1?rnd(6,12):rnd(10,20),N);
   goal={a:g.a,p:g.per,prompt:gardenplots_t('pAP',{a:g.a,p:g.per})}}
  else if(mode==='max'){if(t<2||Math.random()<.5){const P=2*rnd(t===0?4:5,t===0?7:N);goal={maxP:P,prompt:gardenplots_t('pMax',{p:P})}}else{const a=rnd(10,Math.min(30,N*N/3));goal={minA:a,prompt:gardenplots_t('pMin',{a})}}}
  else if(mode==='split'){const r=rnd(t===0?2:3,t===0?4:Math.min(8,N-1)),c=rnd(t===0?4:5,Math.min(N,t===2?10:8)),a=rnd(1,c-1);goal={r,c,a};N=Math.max(c,r);goal.prompt=gardenplots_t('pSplit',{r,c,a})}
  cells=Array(N*N).fill(0);
  if(mode==='split'){const{r,c}=goal,r0=Math.floor((N-r)/2),c0=Math.floor((N-c)/2);goal.r0=r0;goal.c0=c0;for(let y=0;y<r;y++)for(let x=0;x<c;x++)cells[idx(r0+y,c0+x)]=1}
  draw(true)}
 function counters(){const t=T(3),s=stats(),show=mode==='split'?false:(t===0||counted||mode==='max');
  const showP=show&&(t===0||counted||mode==='max');
  return `<span class="pill">${esc(gardenplots_t('area'))}: ${show?s.a:'?'}</span><span class="pill">${esc(gardenplots_t('per'))}: ${showP?s.per:'?'}</span>`}
 function draw(fresh){const split=mode==='split',pr=goal.prompt;
  ctx.el.innerHTML=`${mxModeBar(MODES.map(m=>[m,GARDENPLOTS_T['m_'+m],GARDENPLOTS_T['d_'+m]]),mode)}
  <div class="gpp"><p class="prompt"${ar}>${esc(pr)}</p>${sayBtn(pr,lang,esc(gardenplots_t('listen')))}</div><p class="gph"${ar}>${esc(gardenplots_t(split?'howSplit':'how'))}</p>
  <div class="gpg ${split?'split':''}" id="gpg" style="grid-template-columns:repeat(${N},1fr)">${cells.map((v,i)=>`<div class="gpc ${v?'on':''}" data-i="${i}"></div>`).join('')}</div>
  ${split?'':`<div class="gpst" id="gpst">${counters()}</div>`}
  <div class="row" style="justify-content:center;gap:8px;flex-wrap:wrap">${split?'':`<button class="btn" id="gpclr">${esc(gardenplots_t('clear'))}</button>${T(3)>0?`<button class="btn" id="gpcnt">${esc(gardenplots_t('count'))}</button>`:''}<button class="btn pri" id="gpok">${esc(gardenplots_t('plant'))}</button>`}</div>
  <div class="fb gpfb" id="gpfb" aria-live="polite"${ar}></div>`;
  shade();
  mxBindModes(ctx.el,m=>{if(ctx.busy)return;mode=m;p.gm.gardenplots=mode;save();round()});
  if(split)bindSplit();else bindPaint();
  if(fresh)autoSay(pr,lang)}
 // fence edges drawn as inset shadows on the soil squares
 function shade(){const g=$('#gpg',ctx.el);if(!g)return;$$('.gpc',g).forEach(el=>{const i=+el.dataset.i,r=Math.floor(i/N),c=i%N;el.classList.toggle('on',!!cells[i]);
   if(!cells[i]){el.style.boxShadow='';return}const f='#F3E3B5',w=3,sh=[];
   const off=(y,x)=>y<0||x<0||y>=N||x>=N||!cells[idx(y,x)];
   if(off(r-1,c))sh.push(`inset 0 ${w}px 0 ${f}`);if(off(r+1,c))sh.push(`inset 0 -${w}px 0 ${f}`);if(off(r,c-1))sh.push(`inset ${w}px 0 0 ${f}`);if(off(r,c+1))sh.push(`inset -${w}px 0 0 ${f}`);el.style.boxShadow=sh.join(',')});
  const st=$('#gpst',ctx.el);if(st)st.innerHTML=counters()}
 function bindPaint(){const g=$('#gpg',ctx.el);
  const at=e=>{const el=document.elementFromPoint(e.clientX,e.clientY);return el&&el.closest&&el.closest('.gpc')};
  g.onpointerdown=e=>{if(ctx.busy)return;const c=at(e);if(!c)return;e.preventDefault();const i=+c.dataset.i;paint=cells[i]?0:1;cells[i]=paint;sfx('tap');shade();try{g.setPointerCapture(e.pointerId)}catch(_){}};
  g.onpointermove=e=>{if(paint==null)return;const c=at(e);if(!c)return;const i=+c.dataset.i;if(cells[i]!==paint){cells[i]=paint;shade()}};
  g.onpointerup=g.onpointercancel=()=>{paint=null};
  $('#gpclr',ctx.el).onclick=()=>{cells.fill(0);sfx('whoosh');shade();fb('')};
  if($('#gpcnt',ctx.el))$('#gpcnt',ctx.el).onclick=()=>{counted=true;first=false;sfx('tap');shade();const s=stats();say(`${gardenplots_t('area')} ${s.a}. ${gardenplots_t('per')} ${s.per}.`,lang)};
  $('#gpok',ctx.el).onclick=check}
 function fb(m,cls){const f=$('#gpfb',ctx.el);if(f){f.className='fb gpfb '+(cls||'');f.textContent=m}}
 function miss(m){first=false;sfx('bad');fb(m,'bad');autoSay(m,lang)}
 function check(){if(ctx.busy)return;const s=stats();
  if(!s.a)return miss(gardenplots_t('eEmpty'));if(!connected())return miss(gardenplots_t('eConn'));if(holes())return miss(gardenplots_t('eHole'));
  let msg=gardenplots_t('win',{a:s.a,p:s.per});
  if(goal.maxP!=null){if(s.per>goal.maxP)return miss(gardenplots_t('eFence',{n:s.per,p:goal.maxP}));if(s.a<maxArea(goal.maxP))return miss(gardenplots_t('eBig',{n:s.a,p:goal.maxP}));msg=gardenplots_t('winMax',{a:s.a,p:goal.maxP})}
  else if(goal.minA!=null){if(s.a!==goal.minA)return miss(gardenplots_t('eArea',{n:s.a,a:goal.minA}));if(s.per>minPer(goal.minA))return miss(gardenplots_t('eShort',{n:s.per}));msg=gardenplots_t('winMin',{a:s.a,p:s.per})}
  else{if(s.a!==goal.a)return miss(gardenplots_t('eArea',{n:s.a,a:goal.a}));
   if(goal.rect&&!isRect())return miss(gardenplots_t('eRect'));
   if(goal.w&&box().h!==goal.w)return miss(gardenplots_t('eTall',{h:box().h,w:goal.w}));
   if(goal.nonRect&&isRect())return miss(gardenplots_t('eNotRect'));
   if(goal.p!=null&&s.per!==goal.p)return miss(gardenplots_t('ePer',{n:s.per,p:goal.p}))}
  grow(()=>ctx.win(msg,first,round,mode==='ap'||mode==='max'?'perimeter':'area'))}
 function grow(done){ctx.busy=true;sfx('good');let k=0;const on=$$('.gpc.on',ctx.el);on.forEach((el,j)=>setTimeout(()=>{if(!el.isConnected)return;el.innerHTML=pic(plant);if(j%3===0)sfx('pop')},Math.min(60*j,900)));
  setTimeout(()=>{ctx.busy=false;if(ctx.el.isConnected)done()},Math.min(60*on.length,900)+600)}
 // ---- split mode: tap a column line inside the bed ----
 function bindSplit(){const g=$('#gpg',ctx.el),{r,c,r0,c0}=goal;
  requestAnimationFrame(()=>{if(!g.isConnected)return;const a=$(`.gpc[data-i="${idx(r0,c0)}"]`,g),b=$(`.gpc[data-i="${idx(r0+r-1,c0)}"]`,g);if(!a||!b)return;
   const gr=g.getBoundingClientRect(),ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect(),cw=ra.width+2;
   for(let k=1;k<c;k++){const btn=document.createElement('button');btn.className='gpcut';btn.dataset.k=k;btn.setAttribute('aria-label',`${r} × ${k} | ${r} × ${c-k}`);
    btn.style.left=(ra.left-gr.left+k*cw-1)+'px';btn.style.top=(ra.top-gr.top)+'px';btn.style.height=(rb.bottom-ra.top)+'px';btn.onclick=()=>cut(k);g.appendChild(btn)}});
  // the bed squares show the multiplication grid lightly
  $$('.gpc.on',g).forEach(el=>el.style.boxShadow='inset 0 0 0 1px rgb(255 255 255/.18)')}
 function cut(k){if(ctx.busy)return;const{r,c,a}=goal;$$('.gpcut',ctx.el).forEach(b=>b.classList.toggle('cut',+b.dataset.k===k));sfx('whoosh');
  if(k!==a&&c-k!==a)return miss(gardenplots_t('eCut',{r,x:k,y:c-k,a}));
  const A=k,B=c-k,x=r*A,y=r*B,t=r*c;
  // colour the two beds differently
  for(let yy=0;yy<r;yy++)for(let xx=0;xx<c;xx++){const el=$(`.gpc[data-i="${idx(goal.r0+yy,goal.c0+xx)}"]`,ctx.el);if(el)el.style.background=xx<k?'#5A3D22':'#7A5530'}
  sfx('good');const g=$('#gpg',ctx.el).outerHTML.replace(/<button[^>]*class="gpcut[^"]*"[^>]*><\/button>/g,'');
  const opts=shuffle([...new Set([t,t+r,t-r,x+y+10,Math.abs(x-y)].filter(v=>v>0))]).slice(0,4);if(!opts.includes(t))opts[0]=t;const o=shuffle(opts);
  setTimeout(()=>{if(!ctx.el.isConnected)return;quizRun(ctx,{single:true,title:gardenplots_t('tSplit'),skill:'distributive law',items:[{q:gardenplots_t('qSplit',{r,c,a:A,b:B,x,y}),o:o.map(String),r:o.indexOf(t),ex:gardenplots_t('qSplitEx',{r,c,a:A,b:B,t}),lang,gen:true,pre:`<div style="pointer-events:none">${g}</div>`}],onDone:()=>round()})},700)}
 round();
}});
