// ---------- 7. Path Builder (Coding, ages 5–9) — research concept #7 (P1) ----------
// 4–6 picture command tiles placed by tap → Run → watch the camel follow the plan → debug.
// Concept order by level: sequence (1–10) → loops (11–20) → conditionals (21–30). The first level of each concept is a
// worked example (#52); hints after 2 failed runs fade from pointing to modelling (#51 #54); stars only the first time
// a level is mastered (#107); ages 7+ sometimes get "Why does this work?" (#58).
G('pathbuilder',{title:'Path Builder',subj:'Coding',ages:[5,9],
 desc:'Plan the camel’s path with picture tiles, press Run and fix your plan until it reaches the lantern.',
 t4:{en:'Path Builder',uz:'Yoʻl quruvchi',ru:'Строитель пути',ar:'بنّاء المسار'},
 d4:{en:'Plan the camel’s path with picture tiles, press Run and fix your plan until it reaches the lantern.',uz:'Tuyaning yoʻlini rasmli plitkalar bilan rejalashtiring, «Boshlash»ni bosing va fonusga yetguncha rejani tuzating.',ru:'Составь путь верблюда из плиток-картинок, нажми «Пуск» и исправляй план, пока он не дойдёт до фонаря.',ar:'خطّط مسار الجمل بقطع مصوّرة، واضغط «تشغيل»، وأصلح خطتك حتى يصل إلى الفانوس.'},
 how:{en:'Tap the tiles to build a plan: step, turn left, turn right, jump. Then tap Run and watch. If the camel goes the wrong way, tap a tile in your plan to remove it and try again.',uz:'Reja tuzish uchun plitkalarni bosing: qadam, chapga burilish, oʻngga burilish, sakrash. Soʻng «Boshlash»ni bosib kuzating. Tuya notoʻgʻri yursa, rejadagi plitkani bosib olib tashlang va yana urining.',ru:'Нажимай на плитки, чтобы составить план: шаг, поворот налево, поворот направо, прыжок. Потом нажми «Пуск» и смотри. Если верблюд пошёл не туда, нажми на плитку в плане, чтобы убрать её, и попробуй снова.',ar:'اضغط القطع لتبني خطة: خطوة، انعطف يسارًا، انعطف يمينًا، اقفز. ثم اضغط «تشغيل» وشاهد. إذا ذهب الجمل في الاتجاه الخطأ، اضغط قطعة في خطتك لتزيلها وحاول مرة أخرى.'},
 run(ctx){K14.css();
 css('pbcss',`.pb .pgrid{display:grid;gap:3px;margin:6px auto;width:min(100%,360px);box-sizing:border-box;background:#C9B48A;padding:3px;border-radius:12px}
  .pb .pgrid div{aspect-ratio:1;background:#F3E6C8;border-radius:6px;position:relative;display:grid;place-items:center;overflow:hidden;min-width:0;min-height:0}
  .pb .pgrid div.path{background:#FFF3D6}.pb .pgrid div.hl{box-shadow:inset 0 0 0 3px #C8553D}.pb .pgrid div img{max-width:82%;max-height:82%;object-fit:contain}
  .pb .pgrid div .face{position:absolute;width:0;height:0;border:8px solid transparent}.pb .pgrid div .face2{position:absolute;top:2px;inset-inline-end:2px;width:20px;height:20px;border-radius:50%;background:#C8553D;color:#fff;font-size:11px;line-height:1;display:grid;place-items:center;box-shadow:0 1px 3px rgb(0 0 0/.3)}
  .pb .rock{width:70%;height:55%;background:#8D8576;border-radius:45% 50% 40% 45%}
  .pb .prog{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;min-height:62px;padding:6px;border:3px dashed var(--line);border-radius:14px;margin:6px auto;max-width:560px}
  .pb .pal{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
  .pb .tl{min-width:56px;height:56px;border-radius:12px;border:2px solid var(--line);background:var(--card);font-size:24px;font-weight:900;display:grid;place-items:center;padding:0 6px;color:var(--ink)}
  .pb .tl.rep{background:#E3E7D6}.pb .tl.end{background:#E3E7D6;font-size:16px}.pb .tl.cond{background:#F2E6CC;font-size:18px}.pb .tl.cur{box-shadow:0 0 0 3px var(--brass)}
  .pb .tl.in{margin-left:10px}.pb .lim{font-size:14px;color:var(--mut);font-weight:700}`);
 const T={
  goal:{en:'Plan a path for the camel to reach the lantern.',uz:'Tuya fonusga yetishi uchun yoʻl rejalashtiring.',ru:'Спланируй путь верблюда к фонарю.',ar:'خطّط طريقًا ليصل الجمل إلى الفانوس.'},
  run:{en:'Run',uz:'Boshlash',ru:'Пуск',ar:'تشغيل'},clear:{en:'Clear',uz:'Tozalash',ru:'Очистить',ar:'امسح'},
  plan:{en:'Your plan (tap a tile to remove it)',uz:'Rejangiz (olib tashlash uchun plitkani bosing)',ru:'Твой план (нажми на плитку, чтобы убрать)',ar:'خطتك (اضغط قطعة لإزالتها)'},
  lim:{en:'Use at most {n} tiles.',uz:'Koʻpi bilan {n} ta plitka ishlating.',ru:'Используй не больше {n} плиток.',ar:'استخدم {n} قطع على الأكثر.'},
  tooMany:{en:'That plan has too many tiles. Can a Repeat tile do the same steps for you?',uz:'Bu rejada plitka juda koʻp. «Takrorlash» plitkasi shu qadamlarni siz uchun bajara oladimi?',ru:'В плане слишком много плиток. Может, плитка «Повтор» сделает те же шаги за тебя?',ar:'في الخطة قطع كثيرة جدًا. هل تستطيع قطعة «كرّر» أن تفعل الخطوات نفسها عنك؟'},
  watchT:{en:'Here is a plan that works. Tap Run and watch each tile.',uz:'Mana ishlaydigan reja. «Boshlash»ni bosing va har bir plitkani kuzating.',ru:'Вот план, который работает. Нажми «Пуск» и следи за каждой плиткой.',ar:'هذه خطة تعمل. اضغط «تشغيل» وراقب كل قطعة.'},
  wedoT:{en:'The first part of the plan is done. Finish it!',uz:'Rejaning birinchi qismi tayyor. Uni tugating!',ru:'Первая часть плана готова. Закончи её!',ar:'الجزء الأول من الخطة جاهز. أكمله!'},
  bump:{en:'Bump! The camel hit a rock. A jump tile goes over rocks.',uz:'Toʻqnashdi! Tuya toshga urildi. «Sakrash» plitkasi toshdan oshib oʻtadi.',ru:'Бум! Верблюд упёрся в камень. Плитка «прыжок» перепрыгивает камни.',ar:'اصطدام! اصطدم الجمل بصخرة. قطعة القفز تعبر فوق الصخور.'},
  edge:{en:'Oops, that would leave the field. Look at which way the camel faces.',uz:'Voy, bu maydondan chiqib ketadi. Tuya qaysi tomonga qarab turganiga qarang.',ru:'Ой, так он выйдет за поле. Посмотри, куда смотрит верблюд.',ar:'أوه، هذا سيخرجه من الملعب. انظر إلى أي اتجاه يتجه الجمل.'},
  short:{en:'The plan ended before the lantern. Where did it stop?',uz:'Reja fonusga yetmay tugadi. U qayerda toʻxtadi?',ru:'План закончился раньше фонаря. Где он остановился?',ar:'انتهت الخطة قبل الفانوس. أين توقف؟'},
  noend:{en:'Each Repeat needs an End tile after the steps it repeats.',uz:'Har bir «Takrorlash»dan keyin takrorlanadigan qadamlar va «Tugadi» plitkasi kerak.',ru:'После каждого «Повтора» и его шагов нужна плитка «Конец».',ar:'كل «كرّر» يحتاج قطعة «نهاية» بعد الخطوات التي يكررها.'},
  yes:{en:'The camel reached the lantern!',uz:'Tuya fonusga yetdi!',ru:'Верблюд дошёл до фонаря!',ar:'وصل الجمل إلى الفانوس!'},
  h1:{en:'Hint: watch the red square. That is where your plan first goes a different way.',uz:'Yordam: qizil katakka qarang. Rejangiz aynan shu yerda birinchi marta boshqa tomonga ketadi.',ru:'Подсказка: смотри на красную клетку. Там план впервые уходит не туда.',ar:'تلميح: انظر إلى المربع الأحمر. هناك تذهب خطتك أول مرة في اتجاه آخر.'},
  h2:{en:'Hint: here is the first half of a plan that works.',uz:'Yordam: mana ishlaydigan rejaning birinchi yarmi.',ru:'Подсказка: вот первая половина рабочего плана.',ar:'تلميح: هذا النصف الأول من خطة تعمل.'},
  h3:{en:'Hint: here is a whole plan that works. Run it and watch.',uz:'Yordam: mana toʻliq ishlaydigan reja. Ishga tushirib kuzating.',ru:'Подсказка: вот целый рабочий план. Запусти и посмотри.',ar:'تلميح: هذه خطة كاملة تعمل. شغّلها وشاهد.'},
  wyL:{en:'The same steps happen again and again, so Repeat does them for us.',uz:'Bir xil qadamlar qayta-qayta takrorlanadi, shuning uchun «Takrorlash» ularni biz uchun bajaradi.',ru:'Одни и те же шаги повторяются снова и снова, поэтому «Повтор» делает их за нас.',ar:'الخطوات نفسها تتكرر مرة بعد مرة، لذلك «كرّر» يفعلها عنا.'},
  wyC:{en:'The smart step checks for a rock each time, so it jumps only when it needs to.',uz:'Aqlli qadam har safar toshni tekshiradi, shuning uchun faqat kerak boʻlganda sakraydi.',ru:'Умный шаг каждый раз проверяет, есть ли камень, и прыгает только когда нужно.',ar:'الخطوة الذكية تفحص وجود صخرة كل مرة، فتقفز فقط عند الحاجة.'},
  wyS:{en:'Each tile moves the camel one step closer, in the right order.',uz:'Har bir plitka tuyani toʻgʻri tartibda bir qadam yaqinlashtiradi.',ru:'Каждая плитка приближает верблюда на шаг, в правильном порядке.',ar:'كل قطعة تقرّب الجمل خطوة، بالترتيب الصحيح.'},
  wyX1:{en:'Because camels like lanterns.',uz:'Chunki tuyalar fonusni yaxshi koʻradi.',ru:'Потому что верблюды любят фонари.',ar:'لأن الجمال تحب الفوانيس.'},
  wyX2:{en:'Because a longer plan is always better.',uz:'Chunki uzun reja har doim yaxshiroq.',ru:'Потому что длинный план всегда лучше.',ar:'لأن الخطة الأطول دائمًا أفضل.'},
  win:{en:'Great plan!',uz:'Ajoyib reja!',ru:'Отличный план!',ar:'خطة رائعة!'},
  L:{en:'Turn left',uz:'Chapga',ru:'Налево',ar:'يسارًا'},R:{en:'Turn right',uz:'Oʻngga',ru:'Направо',ar:'يمينًا'},F:{en:'Step',uz:'Qadam',ru:'Шаг',ar:'خطوة'},J:{en:'Jump',uz:'Sakrash',ru:'Прыжок',ar:'قفز'},
  S:{en:'Smart step: jump if a rock is ahead, else step',uz:'Aqlli qadam: oldinda tosh boʻlsa sakra, boʻlmasa qadam tashla',ru:'Умный шаг: если впереди камень — прыгай, иначе шагай',ar:'خطوة ذكية: اقفز إن كانت أمامك صخرة، وإلا فاخطُ'},
  E:{en:'End of repeat',uz:'Takrorlash tugadi',ru:'Конец повтора',ar:'نهاية التكرار'},P:{en:'Repeat {n} times',uz:'{n} marta takrorlash',ru:'Повторить {n} раза',ar:'كرّر {n} مرات'},
 };
 const t=(k,o)=>K14.t(T,k,o);const p=ctx.p,age=K14.age(p),LF=K14.life(ctx),LA=langAttr();
 const N=6,DX=[0,1,0,-1],DY=[-1,0,1,0];// facing 0 up,1 right,2 down,3 left
 const ICO={F:'⬆',L:'↶',R:'↷',J:'⤴',S:'🪨?',E:'⏹'};
 const concept=()=>ctx.lvl<=10?'seq':ctx.lvl<=20?'loop':'cond';
 const inG=(x,y)=>x>=0&&y>=0&&x<N&&y<N;
 let solved=false,L=null,prog=[],fails=0,hint=null,running=false,hl=null,state=null,curTile=-1,ph='you';
 // ---------- level generation ----------
 function walk(segs){// segs: [[turn,len],...] from a start; returns cells or null
  for(let tries=0;tries<200;tries++){let x=K14.R(0,N-1),y=K14.R(0,N-1),d=K14.R(0,3);const sx=x,sy=y,sd=d,cells=[[x,y]];let ok=true;
   for(const [tn,len] of segs){d=(d+tn+4)%4;for(let i=0;i<len;i++){x+=DX[d];y+=DY[d];if(!inG(x,y)||cells.some(c=>c[0]===x&&c[1]===y)){ok=false;break}cells.push([x,y])}if(!ok)break}
   if(ok)return{sx,sy,sd,cells,gx:x,gy:y}}return null}
 function mkSeq(){const lv=ctx.lvl,turns=lv<=3?1:lv<=6?2:3;let segs=[[0,K14.R(1,3)]];for(let i=0;i<turns;i++)segs.push([K14.pick([-1,1]),K14.R(1,3)]);
  const w=walk(segs);if(!w)return mkSeq();const rocks=[];
  // from level 5, a rock on a straight run of 2+ needs a jump
  let sol=[];segs.forEach(([tn,len],si)=>{if(tn)sol.push(tn<0?'L':'R');let k=0;while(k<len){if(lv>=5&&!rocks.length&&len-k>=2&&Math.random()<.6){const idx=1+segs.slice(0,si).reduce((s,q)=>s+q[1],0)+k;rocks.push(w.cells[idx]);sol.push('J');k+=2}else{sol.push('F');k++}}});
  return{...w,rocks,sol,lim:null,pal:lv>=5?['F','L','R','J']:['F','L','R']}}
 function mkLoop(){const lv=ctx.lvl;const pats=[{body:[['F',2],['R',1]],n:3},{body:[['F',1],['L',1],['F',1],['R',1]],n:3},{body:[['F',1],['R',1],['F',1],['L',1]],n:3}];
  for(let k=0;k<50;k++){const pt=lv<=13?pats[0]:K14.pick(pats.slice(0,3));const n=pt.n;const flat=[];for(let r=0;r<n;r++)pt.body.forEach(([c,m])=>{for(let i=0;i<m;i++)flat.push(c)});
   const w=simWalk(flat);if(!w)continue;const body=pt.body.flatMap(([c,m])=>Array(m).fill(c));const sol=['P'+n,...body,'E'];
   return{...w,rocks:[],sol,lim:sol.length+1,pal:['F','L','R','P2','P3','P4','E']}}return mkSeq()}
 function mkCond(){for(let k=0;k<80;k++){const len=K14.R(4,5);const w=walk([[0,len]]);if(!w)continue;const rocks=[];
   for(let i=1;i<len;i++)if(Math.random()<.4&&!rocks.some(r=>Math.abs(w.cells.indexOf(r)-i)<2)&&i+1<=len)rocks.push(w.cells[i]);if(!rocks.length)continue;
   // smart step moves 1, or jumps 2 over a rock; count how many smart steps reach the goal
   let pos=0,n=0;while(pos<len){const nxt=w.cells[pos+1];pos+=rocks.includes(nxt)?2:1;n++}if(pos!==len)continue;
   return{...w,rocks,sol:['P'+Math.min(4,n),'S','E',...Array(Math.max(0,n-4)).fill('S')],lim:3+Math.max(0,n-4),pal:['F','J','S','P2','P3','P4','E']}}return mkSeq()}
 function simWalk(flat){for(let tries=0;tries<200;tries++){let x=K14.R(0,N-1),y=K14.R(0,N-1),d=K14.R(0,3);const sx=x,sy=y,sd=d,cells=[[x,y]];let ok=true;
   for(const c of flat){if(c==='L')d=(d+3)%4;else if(c==='R')d=(d+1)%4;else{x+=DX[d];y+=DY[d];if(!inG(x,y)||cells.some(q=>q[0]===x&&q[1]===y)){ok=false;break}cells.push([x,y])}}
   if(ok)return{sx,sy,sd,cells,gx:x,gy:y}}return null}
 // ---------- interpreter ----------
 function expand(pr){const out=[];const st=[];for(let i=0;i<pr.length;i++){const c=pr[i];if(c[0]==='P')st.push({n:+c.slice(1),from:out.length,i});else if(c==='E'){const s=st.pop();if(!s)return{err:'noend'};const body=out.slice(s.from);for(let r=1;r<s.n;r++)out.push(...body)}else out.push({c,i})}
  if(st.length)return{err:'noend'};return{ops:out}}
 function exec(pr){const ex=expand(pr);if(ex.err)return{err:ex.err,trace:[]};let x=L.sx,y=L.sy,d=L.sd;const tr=[{x,y,d,i:-1}];const rock=(a,b)=>L.rocks.some(r=>r[0]===a&&r[1]===b);
  for(const o of ex.ops){let c=o.c;if(c==='S')c=rock(x+DX[d],y+DY[d])?'J':'F';
   if(c==='L')d=(d+3)%4;else if(c==='R')d=(d+1)%4;
   else if(c==='F'){const nx=x+DX[d],ny=y+DY[d];if(!inG(nx,ny))return{err:'edge',trace:tr,at:[nx,ny]};if(rock(nx,ny))return{err:'bump',trace:tr,at:[nx,ny]};x=nx;y=ny}
   else if(c==='J'){const nx=x+2*DX[d],ny=y+2*DY[d];if(!inG(nx,ny))return{err:'edge',trace:tr,at:[nx,ny]};x=nx;y=ny}
   tr.push({x,y,d,i:o.i});if(x===L.gx&&y===L.gy)return{ok:true,trace:tr}}
  return{err:'short',trace:tr}}
 // ---------- screen ----------
 function round(){LF.stop();ctx.busy=false;const c=concept();L=c==='seq'?mkSeq():c==='loop'?mkLoop():mkCond();fails=0;running=false;solved=false;hl=null;curTile=-1;
  ph=K14.phase(p,'pb-'+c);prog=ph==='watch'?[...L.sol]:ph==='wedo'?L.sol.slice(0,Math.ceil(L.sol.length/2)):[];
  if(L.sol[0]&&L.sol[0][0]==='P'&&ph==='wedo')prog=L.sol.slice(0,Math.max(2,Math.ceil(L.sol.length/2)));
  hint=K14.hints([()=>t('h1'),()=>{prog=L.sol.slice(0,Math.ceil(L.sol.length/2));return t('h2')},()=>{prog=[...L.sol];return t('h3')}]);
  state={x:L.sx,y:L.sy,d:L.sd};draw();autoSay(ph==='watch'?t('watchT'):ph==='wedo'?t('wedoT'):t('goal'))}
 const tileL=c=>c[0]==='P'?t('P',{n:c.slice(1)}):t(c);
 const tileH=(c,i,cls='')=>`<button class="tl ${c[0]==='P'?'rep':c==='E'?'end':c==='S'?'cond':''} ${cls}" ${i!=null?`data-i="${i}"`:`data-c="${c}"`} aria-label="${esc(tileL(c))}" title="${esc(tileL(c))}">${c[0]==='P'?'↻'+c.slice(1):ICO[c]}</button>`;
 function draw(msg,bad){const el=ctx.el;const onPath=new Set(L.cells.map(c=>c.join(',')));let depth=0;
  const cells=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const k=x+','+y;const me=state.x===x&&state.y===y,goal=L.gx===x&&L.gy===y,rk=L.rocks.some(r=>r[0]===x&&r[1]===y);
   cells.push(`<div class="${ph!=='you'||age<7?onPath.has(k)?'path':'':''} ${hl&&hl[0]===x&&hl[1]===y?'hl':''}">${me?`<img src="art/stk-camel.webp" alt=""${state.d===3?' style="transform:scaleX(-1)"':''}><span class="face2" aria-hidden="true">${'▲▶▼◀'[state.d]}</span>`:goal?'<img src="art/stk-lantern.webp" alt="">':rk?'<span class="rock"></span>':''}</div>`)}
  el.innerHTML=`<div class="k14 pb">${K14.phaseTag(ph)}<p class="prompt"${LA}>${esc(ph==='watch'?t('watchT'):ph==='wedo'?t('wedoT'):t('goal'))}</p>
  <div class="pgrid" style="grid-template-columns:repeat(${N},1fr)" dir="ltr">${cells.join('')}</div>
  <p class="lim"${LA}>${esc(t('plan'))}${L.lim?' · '+esc(t('lim',{n:L.lim})):''}</p>
  <div class="prog" id="pbp" dir="ltr">${prog.map((c,i)=>{const h=tileH(c,i,(i===curTile?'cur ':'')+(depth>0&&c!=='E'?'in':''));if(c[0]==='P')depth++;if(c==='E')depth=Math.max(0,depth-1);return h}).join('')}</div>
  <div class="pal" id="pbpal" dir="ltr">${L.pal.map(c=>tileH(c)).join('')}</div>
  <div class="k14bar"><button class="btn pri" id="pbr"${LA}>▶ ${esc(t('run'))}</button><button class="btn sm" id="pbc"${LA}>${esc(t('clear'))}</button>${fails>=2&&ph==='you'?`<button class="btn sm" id="pbh"${LA}>${esc(K14.t({},'hint'))}</button>`:''}</div>
  <div id="pbhint"></div><div class="fb" id="fb" aria-live="polite"${LA}></div></div>`;
  if(msg)K14.fb(el,msg,bad);
  $$('#pbpal [data-c]',el).forEach(b=>b.onclick=()=>{if(running)return;prog.push(b.dataset.c);sfx('tap');reset()});
  $$('#pbp [data-i]',el).forEach(b=>b.onclick=()=>{if(running||ph==='watch')return;prog.splice(+b.dataset.i,1);sfx('tap');reset()});
  $('#pbr').onclick=runIt;$('#pbc').onclick=()=>{if(running||ph==='watch')return;prog=[];reset()};
  if(solved)$$('#pbr,#pbc,#pbh,#pbpal .tl,#pbp .tl',el).forEach(b=>b.disabled=true);
  if($('#pbh'))$('#pbh').onclick=()=>{if(running)return;const h=hint.next();if(hint.used()===1){const r=exec(prog);hl=firstOff(r)}reset();$('#pbhint',ctx.el).innerHTML=`<div class="hintb"${LA}>${esc(h)}</div>`;autoSay(h)}}
 function reset(){state={x:L.sx,y:L.sy,d:L.sd};curTile=-1;draw()}
 function firstOff(r){const ok=new Set(L.cells.map(c=>c.join(',')));for(const s of r.trace)if(!ok.has(s.x+','+s.y))return[s.x,s.y];return r.at||null}
 function runIt(){if(running||!prog.length)return;running=true;hl=null;const r=exec(prog);let k=0;
  const step=()=>{if(k<r.trace.length){const s=r.trace[k];state={x:s.x,y:s.y,d:s.d};curTile=s.i;draw();sfx('tap');k++;LF.later(step,ph==='watch'?650:420);return}
   running=false;curTile=-1;
   if(r.ok){if(L.lim&&prog.length>L.lim){draw(t('tooMany'),1);fails++;return}
    running=true;solved=true;sfx('good');const opt=L.sol.length;const stars=prog.length<=opt?3:prog.length<=opt+2?2:1;const first=fails===0&&ph==='you';
    if(ph!=='you'||first)K14.phaseDone(p,'pb-'+concept());
    try{logQ(p,{act:ctx.id,q:'Path '+concept()+' L'+ctx.lvl,given:prog.join(' '),correct:L.sol.join(' '),ok:true,first})}catch(e){}
    const give=first&&K14.firstStar(p,'pb',ctx.lvl);draw(t('yes'));
    const fin=()=>ctx.win(t('win'),first,round,'algorithms',give?{stars}:{});
    if(ph==='you'&&K14.whyDue(p)){const right=t(concept()==='loop'?'wyL':concept()==='cond'?'wyC':'wyS');const rs=shuffle([right,t('wyX1'),t('wyX2')]);K14.why($('.k14',ctx.el),rs,rs.indexOf(right),fin)}else LF.later(fin,900);return}
   fails++;if(r.err==='noend'){draw(t('noend'),1);return}draw(K14.t({},'almost')+' '+t(r.err),1);if(r.at&&inG(...r.at)){hl=r.at;draw(K14.t({},'almost')+' '+t(r.err),1)}};
  step()}
 round();
}});
