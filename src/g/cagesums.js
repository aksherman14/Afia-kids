// ---------- Cage Sums (Math, ages 7–18): KenKen-style cage puzzles 3×3 → 6×6, unique solutions, explained hints ----------
G('cagesums',{title:'Cage Sums',subj:'Math',ages:[7,18],desc:'Fill the grid: no repeats in a row or column, and each cage makes its number.',
 t4:{en:'Cage Sums',uz:'Qafas yigʻindilari',ru:'Суммы в клетках',ar:'مجاميع الأقفاص'},
 d4:{en:'Fill the grid: no repeats in a row or column, and each cage makes its number.',uz:'Jadvalni toʻldiring: qator va ustunda takror yoʻq, har bir qafas oʻz sonini beradi.',ru:'Заполни сетку: без повторов в рядах и столбцах, каждая область даёт своё число.',ar:'املأ الشبكة: لا تكرار في صف أو عمود، وكل قفص يعطي رقمه.'},
 run(ctx){
 css('cscss',`.cs{max-width:480px;margin:0 auto;text-align:center}
 .cs .gr{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));border:3px solid #313B33;border-radius:10px;overflow:hidden;touch-action:manipulation;margin:8px auto;max-width:min(94vw,440px)}
 .cs .gr button{position:relative;aspect-ratio:1;border:0;border-right:1px solid #D9D2C3;border-bottom:1px solid #D9D2C3;background:#FFFDF8;padding:0;display:grid;place-items:center;font-weight:900;font-size:clamp(20px,6vw,32px);color:#313B33;min-width:0}
 .cs .gr button.sel{background:#F2E2BF}.cs .gr button.peer{background:#F7F0E2}.cs .gr button.giv{color:#6E7268}.cs .gr button.bad{color:#B0413E}.cs .gr button.wr{background:#F6D9D4}
 .cs .gr button.glow{animation:csg .6s 4 alternate}@keyframes csg{to{background:#F2D58A}}
 .cs .gr .cl{position:absolute;top:2px;left:4px;font-size:clamp(10px,2.7vw,14px);font-weight:900;color:#7A5E2F;line-height:1}
 .cs .gr .nt{position:absolute;inset:14px 2px 2px;display:grid;grid-template-columns:repeat(3,1fr);font-size:clamp(7px,1.9vw,11px);color:#6E7268;line-height:1;place-items:center}
 .cs .pad{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}.cs .pad button{min-width:56px;height:56px;font-size:24px}
 .cs .tip{border:2px solid var(--brass);border-radius:14px;padding:8px 12px;margin:6px auto;background:var(--card);font-size:15px;text-align:start}
 .cs .on{background:var(--pri);color:var(--onpri)}`);
 const T={
  ruleAdd:{en:'Use 1 to {n} once in every row and column. The numbers in each cage add up to its clue.',uz:'Har bir qator va ustunda 1 dan {n} gacha bir martadan. Qafasdagi sonlar yigʻindisi undagi songa teng.',ru:'В каждом ряду и столбце числа от 1 до {n} по разу. Сумма чисел в каждой области равна подсказке.',ar:'استعمل 1 إلى {n} مرة في كل صف وعمود. مجموع أرقام كل قفص يساوي رقمه.'},
  ruleOps:{en:'Use 1 to {n} once in every row and column. The numbers in each cage make its clue with the sign shown (+ − × ÷).',uz:'Har bir qator va ustunda 1 dan {n} gacha bir martadan. Qafasdagi sonlar koʻrsatilgan amal bilan undagi sonni beradi (+ − × ÷).',ru:'В каждом ряду и столбце числа от 1 до {n} по разу. Числа в каждой области дают подсказку указанным знаком (+ − × ÷).',ar:'استعمل 1 إلى {n} مرة في كل صف وعمود. أرقام كل قفص تعطي رقمه بالعملية المبيّنة (+ − × ÷).'},
  how:{en:'Tap a square, then a number.',uz:'Katakni, soʻng sonni bosing.',ru:'Нажми на клетку, потом на число.',ar:'اضغط مربعًا ثم رقمًا.'},
  tipOps:{en:'− and ÷ cages have 2 squares: the bigger number minus (or divided by) the smaller one gives the clue, in either order.',uz:'− va ÷ qafaslarida 2 ta katak bor: kattasidan kichigini ayirsangiz (yoki boʻlsangiz) undagi son chiqadi, tartib muhim emas.',ru:'В областях с − и ÷ две клетки: большее минус (или делить на) меньшее даёт подсказку, в любом порядке.',ar:'أقفاص − و÷ فيها مربعان: الأكبر ناقص (أو مقسومًا على) الأصغر يعطي الرقم، بأي ترتيب.'},
  hint:{en:'Hint',uz:'Yordam',ru:'Подсказка',ar:'تلميح'},undo:{en:'Undo',uz:'Orqaga',ru:'Отменить',ar:'تراجع'},check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'},
  newp:{en:'New puzzle',uz:'Yangi jumboq',ru:'Новая',ar:'لغز جديد'},notes:{en:'Notes',uz:'Qaydlar',ru:'Заметки',ar:'ملاحظات'},
  making:{en:'Making a puzzle…',uz:'Jumboq tayyorlanmoqda…',ru:'Готовлю головоломку…',ar:'أُعدّ اللغز…'},
  pickCell:{en:'Tap a square first.',uz:'Avval katakni bosing.',ru:'Сначала выбери клетку.',ar:'اختر مربعًا أولًا.'},
  given:{en:'This square is given.',uz:'Bu katak berilgan.',ru:'Эта клетка дана.',ar:'هذا المربع معطى.'},
  clash:{en:'That number is already in this row or column.',uz:'Bu son shu qator yoki ustunda bor.',ru:'Это число уже есть в ряду или столбце.',ar:'هذا الرقم موجود في الصف أو العمود.'},
  allGood:{en:'All good so far!',uz:'Hozircha hammasi toʻgʻri!',ru:'Пока всё верно!',ar:'كل شيء صحيح حتى الآن!'},
  wrongN:{en:'{n} square(s) are not right yet — they are marked.',uz:'{n} ta katak hali notoʻgʻri — belgilandi.',ru:'Неверных клеток: {n} — они отмечены.',ar:'{n} مربعات غير صحيحة بعد — تم تعليمها.'},
  full:{en:'The grid is full, but something is not right yet. Tap Check.',uz:'Jadval toʻldi, lekin nimadir notoʻgʻri. Tekshirishni bosing.',ru:'Сетка заполнена, но что-то не так. Нажми «Проверить».',ar:'امتلأت الشبكة لكن هناك خطأ. اضغط تحقّق.'},
  hWrong:{en:'This square is not right yet. Check its row, column and cage.',uz:'Bu katak hali notoʻgʻri. Qatori, ustuni va qafasini tekshiring.',ru:'Эта клетка пока неверна. Проверь её ряд, столбец и область.',ar:'هذا المربع غير صحيح بعد. راجع صفه وعموده وقفصه.'},
  hOne:{en:'This cage has just one square, so it is {v}.',uz:'Bu qafasda bitta katak bor, demak u {v}.',ru:'В этой области одна клетка — значит, здесь {v}.',ar:'هذا القفص فيه مربع واحد، إذن هو {v}.'},
  hCombo:{en:'Cage {c} can only be {l}.',uz:'{c} qafasi faqat {l} boʻlishi mumkin.',ru:'Клетка-клетка {c} может быть только {l}.',ar:'القفص {c} لا يكون إلا {l}.'},
  hR:{en:'Row {r} already has {a}.',uz:'{r}-qatorda allaqachon {a} bor.',ru:'В ряду {r} уже есть {a}.',ar:'الصف {r} فيه {a}.'},
  hC:{en:'Column {c} already has {b}.',uz:'{c}-ustunda allaqachon {b} bor.',ru:'В столбце {c} уже есть {b}.',ar:'العمود {c} فيه {b}.'},
  hSo:{en:'So this square must be {v}.',uz:'Demak bu katak {v}.',ru:'Значит, здесь {v}.',ar:'إذن هذا المربع هو {v}.'},
  hHidRow:{en:'In row {r}, {v} can only go in this square — every other square is blocked by its column or cage.',uz:'{r}-qatorda {v} faqat shu katakka tushadi — boshqalarini ustuni yoki qafasi toʻsadi.',ru:'В ряду {r} число {v} может стоять только здесь — остальные клетки закрыты столбцом или областью.',ar:'في الصف {r} لا يمكن أن يكون {v} إلا هنا — المربعات الأخرى يمنعها عمودها أو قفصها.'},
  hHidCol:{en:'In column {c}, {v} can only go in this square — every other square is blocked by its row or cage.',uz:'{c}-ustunda {v} faqat shu katakka tushadi — boshqalarini qatori yoki qafasi toʻsadi.',ru:'В столбце {c} число {v} может стоять только здесь — остальные клетки закрыты рядом или областью.',ar:'في العمود {c} لا يمكن أن يكون {v} إلا هنا — المربعات الأخرى يمنعها صفها أو قفصها.'},
  hFree:{en:'Here is one to help: this square is {v}.',uz:'Yordam: bu katak — {v}.',ru:'Помощь: здесь {v}.',ar:'مساعدة: هذا المربع هو {v}.'},
  none:{en:'nothing yet',uz:'hali hech narsa',ru:'пока ничего',ar:'لا شيء بعد'},or:{en:' or ',uz:' yoki ',ru:' или ',ar:' أو '},
  solved:{en:'Solved!',uz:'Yechildi!',ru:'Решено!',ar:'تم الحل!'},withH:{en:'{n} hint(s)',uz:'{n} ta yordam',ru:'подсказок: {n}',ar:'{n} تلميح'},noH:{en:'no hints',uz:'yordamsiz',ru:'без подсказок',ar:'بلا تلميحات'},
  rc:{en:'row {r}, column {c}',uz:'{r}-qator, {c}-ustun',ru:'ряд {r}, столбец {c}',ar:'الصف {r}، العمود {c}'},
 };
 const t=(k,o={})=>{let s=L4(T[k]);for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
 const p=ctx.p,lang=curLang(),LA=langAttr();
 const age=p.age!=null?+p.age:(p.grade!=null?p.grade+6:9);
 const alive=()=>ctx.el.isConnected;
 const SPEC=[{n:3,ops:['+']},{n:4,ops:['+']},{n:4,ops:['+','−']},{n:5,ops:['+','−','×']},{n:5,ops:['+','−','×','÷']},{n:6,ops:['+','−','×','÷']}];
 const stage=()=>Math.min(age<=8?2:age<=10?4:5,tier(ctx,6)+(age>=11?1:0)+(age>=14?1:0));
 const R=a=>a[Math.floor(Math.random()*a.length)],sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const pop=m=>{let c=0;while(m){m&=m-1;c++}return c},low=m=>31-Math.clz32(m&-m);
 // ----- model -----
 function latin(n){const b=new Array(n*n).fill(0);const rec=i=>{if(i===n*n)return true;const r=Math.floor(i/n),c=i%n;
   for(const v of sh([...Array(n)].map((_,k)=>k+1))){let ok=true;for(let k=0;k<n;k++)if(b[r*n+k]===v||b[k*n+c]===v){ok=false;break}if(ok){b[i]=v;if(rec(i+1))return true;b[i]=0}}return false};rec(0);return b}
 function partition(n){const NN=n*n,own=new Array(NN).fill(-1),cages=[];let singles=0;
  const size=()=>{const x=Math.random();return n===3?(x<.6?2:3):n===4?(x<.55?2:3):(x<.45?2:x<.88?3:4)};
  for(const s of sh([...Array(NN).keys()])){if(own[s]>=0)continue;const want=size();const cells=[s];own[s]=cages.length;
   while(cells.length<want){const fr=[];for(const c of cells){const r=Math.floor(c/n),cc=c%n;[[r-1,cc],[r+1,cc],[r,cc-1],[r,cc+1]].forEach(([y,x])=>{if(y>=0&&y<n&&x>=0&&x<n&&own[y*n+x]<0)fr.push(y*n+x)})}if(!fr.length)break;const nx=R(fr);own[nx]=cages.length;cells.push(nx)}
   if(cells.length===1)singles++;cages.push({cells:cells.sort((a,b)=>a-b)})}
  return singles>Math.max(1,n-3)?null:cages}
 function clue(C,sol,ops){const v=C.cells.map(i=>sol[i]);if(v.length===1)return{op:'=',t:v[0]};
  if(v.length===2){const hi=Math.max(...v),lo=Math.min(...v);const can=ops.filter(o=>o!=='÷'||hi%lo===0);const op=R(can);
   return{op,t:op==='+'?hi+lo:op==='−'?hi-lo:op==='×'?hi*lo:hi/lo}}
  const op=ops.includes('×')&&Math.random()<.4?'×':'+';return{op,t:op==='+'?v.reduce((a,b)=>a+b,0):v.reduce((a,b)=>a*b,1)}}
 function tuples(n,C){const k=C.cells.length,out=[],cur=[];const rc=C.cells.map(i=>[Math.floor(i/n),i%n]);
  const rec=d=>{if(d===k){const v=cur;let ok;switch(C.op){case'=':ok=v[0]===C.t;break;case'+':ok=v.reduce((a,b)=>a+b,0)===C.t;break;case'×':ok=v.reduce((a,b)=>a*b,1)===C.t;break;case'−':ok=Math.abs(v[0]-v[1])===C.t;break;case'÷':ok=Math.max(...v)/Math.min(...v)===C.t;break}if(ok)out.push(v.slice());return}
   for(let x=1;x<=n;x++){let clash=false;for(let e=0;e<d;e++)if(cur[e]===x&&(rc[e][0]===rc[d][0]||rc[e][1]===rc[d][1])){clash=true;break}if(clash)continue;cur[d]=x;rec(d+1)}};rec(0);return out}
 function mkModel(n,cages){const cageOf=new Array(n*n);cages.forEach((C,k)=>{C.cells.forEach(i=>cageOf[i]=k);C.tu=tuples(n,C)});return{n,cages,cageOf}}
 // candidates for every empty cell from rows/columns + cage tuples
 function cands(M,b){const n=M.n,rowm=new Array(n).fill(0),colm=new Array(n).fill(0);b.forEach((v,i)=>{if(v){rowm[Math.floor(i/n)]|=1<<v;colm[i%n]|=1<<v}});
  const c=new Array(n*n).fill(0);
  M.cages.forEach(C=>{const acc=new Array(C.cells.length).fill(0);
   for(const tp of C.tu){let ok=true;for(let e=0;e<tp.length;e++){const i=C.cells[e];if(b[i]){if(b[i]!==tp[e]){ok=false;break}}else if((rowm[Math.floor(i/n)]|colm[i%n])&(1<<tp[e])){ok=false;break}}if(ok)tp.forEach((x,e)=>acc[e]|=1<<x)}
   C.cells.forEach((i,e)=>{if(!b[i])c[i]=acc[e]})});return{c,rowm,colm}}
 function count(M,b0,lim=2){const b=b0.slice(),N=b.length;let found=0,nodes=0,sol=null;
  const rec=()=>{if(found>=lim||++nodes>200000)return;const{c}=cands(M,b);let best=-1,bc=99;for(let i=0;i<N;i++)if(!b[i]){const k=pop(c[i]);if(!k)return;if(k<bc){bc=k;best=i}}
   if(best<0){found++;sol=sol||b.slice();return}for(let v=1;v<=M.n;v++)if(c[best]&(1<<v)){b[best]=v;rec();b[best]=0;if(found>=lim)return}};rec();return{found,sol,over:nodes>200000}}
 function generate(sp){const n=sp.n,t0=performance.now();let last=null;
  while(performance.now()-t0<1500){const sol=latin(n);const parts=partition(n);if(!parts)continue;
   const cages=parts.map(C=>({...C,...clue(C,sol,sp.ops)}));const M=mkModel(n,cages);const r=count(M,new Array(n*n).fill(0));
   if(r.found===1&&!r.over)return{M,sol,giv:new Array(n*n).fill(0)};last={M,sol}}
  // fallback: give squares until unique
  if(!last)return generate(sp);const{M,sol}=last;const giv=new Array(n*n).fill(0);for(let k=0;k<n*n;k++){const r=count(M,giv);if(r.found===1)break;const cand=[...giv.keys()].filter(i=>!giv[i]);const i=cand[Math.floor(Math.random()*cand.length)];giv[i]=sol[i]}
  return{M,sol,giv}}
 // ----- state & UI -----
 let st=null,sel=null,notesOn=false;
 function round(){ctx.busy=false;sel=null;notesOn=false;ctx.el.innerHTML=`<p class="hint" style="text-align:center"${LA}>${esc(t('making'))}</p>`;setTimeout(()=>{if(alive())build()},20)}
 function build(){const sp=SPEC[stage()];const P=generate(sp);st={...P,n:sp.n,ops:sp.ops,b:P.giv.slice(),notes:new Array(sp.n*sp.n).fill(0),hist:[],hints:0,mist:0,wr:new Set(),glow:-1};draw();autoSay(rule())}
 const rule=()=>t(st.ops.length===1?'ruleAdd':'ruleOps',{n:st.n}).replace('+ − × ÷',st.ops.join(' '));
 const clueTxt=C=>C.op==='='?String(C.t):C.t+C.op;
 function draw(){const{n,M}=st,el=ctx.el;
  el.innerHTML=`<div class="cs"><div class="row" style="justify-content:center"><p class="prompt" style="margin:0;font-size:18px"${LA}>${esc(rule())}</p>${sayBtn(rule(),lang,L4(TB_LISTEN))}<span class="pill">${n}×${n}</span></div>
  ${st.ops.length>2?`<div class="tip"${LA}>💡 ${esc(t('tipOps'))}</div>`:''}
  <div class="gr" id="csg" style="--n:${n}" role="grid" dir="ltr">${st.b.map((_,i)=>`<button data-i="${i}" role="gridcell"></button>`).join('')}</div>
  <div class="pad" dir="ltr">${[...Array(n)].map((_,k)=>`<button class="btn" data-v="${k+1}">${k+1}</button>`).join('')}<button class="btn" data-v="0" aria-label="erase">⌫</button></div>
  <div class="row" style="justify-content:center"><button class="btn sm" id="csu">↶ ${esc(t('undo'))}</button><button class="btn sm" id="csh">💡 ${esc(t('hint'))}</button><button class="btn sm" id="csc">✓ ${esc(t('check'))}</button>${n>=5?`<button class="btn sm" id="csn" aria-pressed="false">✎ ${esc(t('notes'))}</button>`:''}<button class="btn sm" id="csw">${esc(t('newp'))}</button></div>
  <div class="fb" id="fb" aria-live="polite"${LA}></div><p class="hint"${LA}>${esc(t('how'))}</p></div>`;
  $$('#csg button',el).forEach(b=>{const i=+b.dataset.i,r=Math.floor(i/n),c=i%n,k=M.cageOf[i],sh2=[],col='#313B33';
   if(c<n-1&&M.cageOf[i+1]!==k)sh2.push(`inset -3px 0 0 ${col}`);if(r<n-1&&M.cageOf[i+n]!==k)sh2.push(`inset 0 -3px 0 ${col}`);
   b.dataset.sh=sh2.join(',');b.onclick=()=>pick(i);b.onkeydown=e=>key(e,i)});
  $$('.pad button',el).forEach(b=>b.onclick=()=>enter(+b.dataset.v));
  $('#csu').onclick=undo;$('#csh').onclick=hint;$('#csc').onclick=check;$('#csw').onclick=()=>{sfx('tap');round()};
  if($('#csn'))$('#csn').onclick=()=>{notesOn=!notesOn;$('#csn').classList.toggle('on',notesOn);$('#csn').setAttribute('aria-pressed',notesOn);sfx('tap')};
  refresh()}
 function refresh(){const{n,M,b}=st;const sr=sel!=null?Math.floor(sel/n):-1,sc=sel!=null?sel%n:-1;
  $$('#csg button',ctx.el).forEach(el=>{const i=+el.dataset.i,v=b[i],r=Math.floor(i/n),c=i%n,C=M.cages[M.cageOf[i]];
   const clash=v&&!st.giv[i]&&[...Array(n).keys()].some(k=>(k!==c&&b[r*n+k]===v)||(k!==r&&b[k*n+c]===v));
   el.classList.toggle('sel',i===sel);el.classList.toggle('peer',i!==sel&&(r===sr||c===sc));el.classList.toggle('giv',!!st.giv[i]);el.classList.toggle('bad',!!clash);el.classList.toggle('wr',st.wr.has(i));el.classList.toggle('glow',i===st.glow);
   let h=C.cells[0]===i?`<span class="cl">${clueTxt(C)}</span>`:'';h+=v?String(v):st.notes[i]?`<span class="nt">${[...Array(n)].map((_,k)=>`<i>${st.notes[i]&(1<<(k+1))?k+1:''}</i>`).join('')}</span>`:'';
   if(el.innerHTML!==h)el.innerHTML=h;el.style.boxShadow=el.dataset.sh;el.setAttribute('aria-label',`${t('rc',{r:r+1,c:c+1})}, ${clueTxt(C)}, ${v||'-'}`)})}
 function fb(m,bad){const f=$('#fb',ctx.el);if(f){f.className='fb '+(bad?'bad':'ok');f.textContent=m}}
 function pick(i){sel=i;st.glow=-1;sfx('tap');refresh();if(st.giv[i])fb(t('given'))}
 function key(e,i){const n=st.n,mv={ArrowUp:-n,ArrowDown:n,ArrowLeft:-1,ArrowRight:1}[e.key];
  if(mv!=null){e.preventDefault();const j=i+mv;if(j>=0&&j<n*n&&(Math.abs(mv)!==1||Math.floor(j/n)===Math.floor(i/n))){pick(j);$(`#csg button[data-i="${j}"]`,ctx.el).focus()}return}
  if(/^[1-9]$/.test(e.key)&&+e.key<=n){sel=i;enter(+e.key)}else if(e.key==='Backspace'||e.key==='Delete'||e.key==='0'){sel=i;enter(0)}}
 function enter(v){if(sel==null){fb(t('pickCell'),1);sfx('tap');return}if(st.giv[sel]){fb(t('given'));return}
  const n=st.n;st.hist.push({b:st.b.slice(),nt:st.notes.slice()});
  if(notesOn&&v&&!st.b[sel]){st.notes[sel]^=1<<v;sfx('tap');refresh();return}
  st.b[sel]=v;st.notes[sel]=0;st.wr.delete(sel);st.glow=-1;
  if(v){const r=Math.floor(sel/n),c=sel%n;for(let k=0;k<n;k++){st.notes[r*n+k]&=~(1<<v);st.notes[k*n+c]&=~(1<<v)}
   if([...Array(n).keys()].some(k=>(k!==c&&st.b[r*n+k]===v)||(k!==r&&st.b[k*n+c]===v))){sfx('bad');fb(t('clash'),1)}else{sfx('pop');fb('')}}else sfx('tap');
  refresh();if(st.b.every((x,i)=>x===st.sol[i]))return won();if(st.b.every(x=>x))fb(t('full'),1)}
 function undo(){const h=st.hist.pop();if(!h)return;st.b=h.b;st.notes=h.nt;st.wr.clear();sfx('tap');refresh();fb('')}
 function check(){const wr=[];st.b.forEach((v,i)=>{if(v&&!st.giv[i]&&v!==st.sol[i])wr.push(i)});st.wr=new Set(wr);
  if(wr.length){st.mist++;sfx('bad');fb(t('wrongN',{n:wr.length}),1)}else{sfx('good');fb(t('allGood'))}refresh()}
 // ----- explained hints -----
 const list=a=>a.length?a.join(', '):t('none');
 function combos(C,b,rowm,colm){const n=st.n,seen=new Map();
  for(const tp of C.tu){let ok=true;for(let e=0;e<tp.length;e++){const i=C.cells[e];if(b[i]?b[i]!==tp[e]:((rowm[Math.floor(i/n)]|colm[i%n])&(1<<tp[e])))ok=false}
   if(!ok)continue;const k=tp.slice().sort((a,b)=>a-b);const s=C.op==='−'||C.op==='÷'?`${k[1]}${C.op}${k[0]}`:k.join(C.op==='='?'':C.op);seen.set(s,1)}return[...seen.keys()]}
 function hint(){const{n,M,b,sol}=st;st.hints++;
  const wrong=b.findIndex((v,i)=>v&&!st.giv[i]&&v!==sol[i]);if(wrong>=0)return show(wrong,t('hWrong'));
  const{c,rowm,colm}=cands(M,b);
  // 1) one-square cages
  for(const C of M.cages)if(C.cells.length===1&&!b[C.cells[0]])return show(C.cells[0],t('hOne',{v:C.t}));
  // 2) a square with only one possible number (cage + row + column)
  for(let i=0;i<n*n;i++)if(!b[i]&&pop(c[i])===1&&low(c[i])===sol[i]){const C=M.cages[M.cageOf[i]],r=Math.floor(i/n),cc=i%n;
   const rv=[...Array(n)].map((_,k)=>b[r*n+k]).filter(Boolean).sort(),cv=[...Array(n)].map((_,k)=>b[k*n+cc]).filter(Boolean).sort();
   const cb=combos(C,b,rowm,colm);let m='';if(cb.length&&cb.length<=4)m+=t('hCombo',{c:clueTxt(C),l:cb.join(t('or'))})+' ';
   if(rv.length)m+=t('hR',{r:r+1,a:list(rv)})+' ';if(cv.length)m+=t('hC',{c:cc+1,b:list(cv)})+' ';return show(i,m+t('hSo',{v:sol[i]}))}
  // 3) hidden single in a row or column
  for(let r=0;r<n;r++)for(let v=1;v<=n;v++){if(rowm[r]&(1<<v))continue;const at=[...Array(n)].map((_,k)=>r*n+k).filter(i=>!b[i]&&c[i]&(1<<v));if(at.length===1&&sol[at[0]]===v)return show(at[0],t('hHidRow',{r:r+1,v}))}
  for(let cc=0;cc<n;cc++)for(let v=1;v<=n;v++){if(colm[cc]&(1<<v))continue;const at=[...Array(n)].map((_,k)=>k*n+cc).filter(i=>!b[i]&&c[i]&(1<<v));if(at.length===1&&sol[at[0]]===v)return show(at[0],t('hHidCol',{c:cc+1,v}))}
  // 4) the most constrained square, revealed
  let best=-1,bc=99;for(let i=0;i<n*n;i++)if(!b[i]&&pop(c[i])<bc){bc=pop(c[i]);best=i}if(best<0)return;show(best,t('hFree',{v:sol[best]}))}
 function show(i,msg){sel=i;st.glow=i;sfx('pop');refresh();const f=$('#fb',ctx.el);f.className='fb ok';f.innerHTML=`${esc(msg)} ${sayBtn(msg,lang,L4(TB_LISTEN))}`}
 function won(){sel=null;st.glow=-1;refresh();const first=!st.hints&&!st.mist;
  try{logQ(p,{act:ctx.id,q:'Cage Sums '+st.n+'×'+st.n+' ('+st.ops.join('')+')',given:`${st.hints} hint(s), ${st.mist} failed check(s)`,correct:'solved',ok:true,first})}catch(e){}
  ctx.win(`${t('solved')} ${st.n}×${st.n} · ${st.hints?t('withH',{n:st.hints}):t('noH')}`,first,round,'arithmetic')}
 round();
}});
