// ---------- Make the Number (Math, ages 8–18): 24 Game / Countdown numbers ----------
G('makenumber',{title:'Make the Number',subj:'Math',ages:[8,18],desc:'Combine the number tiles with + − × ÷ to hit the target.',
 t4:{en:'Make the Number',uz:'Sonni hosil qil',ru:'Получи число',ar:'كوِّن العدد'},
 d4:{en:'Combine the number tiles with + − × ÷ to hit the target.',uz:'Son kartalarini + − × ÷ bilan birlashtirib, maqsadli songa yeting.',ru:'Соединяй числа знаками + − × ÷ и получи целевое число.',ar:'اجمع بطاقات الأعداد بـ + − × ÷ لتصل إلى العدد المطلوب.'},
 run(ctx){
 css('mncss',`.mn{max-width:560px;margin:0 auto;text-align:center}
 .mn .tg{display:inline-grid;place-items:center;min-width:110px;height:110px;padding:0 14px;border-radius:55px;background:var(--pri);color:var(--onpri);font-size:44px;font-weight:900;margin:4px auto 10px;box-shadow:0 0 0 5px var(--brass)}
 .mn .tiles{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:8px 0;min-height:84px}
 .mn .tile{font-variant-numeric:lining-nums;font-family:inherit;min-width:78px;height:78px;padding:0 10px;border-radius:18px;border:3px solid var(--line);background:#FFF8EA;color:#313B33;font-size:30px;font-weight:900;touch-action:manipulation;transition:transform .12s}
 .mn .tile.on{border-color:var(--brass);background:#F2D58A;transform:translateY(-4px)}.mn .tile.hl{box-shadow:0 0 0 4px #6E7F4F}.mn .tile.new{animation:mnin .3s ease-out}
 .mn .tile.ok{background:#DCEBD2;border-color:var(--ok)}.mn .fr{display:inline-flex;flex-direction:column;line-height:1;font-size:22px}.mn .fr i{font-style:normal;border-top:2px solid currentColor}
 @keyframes mnin{from{transform:scale(.5);opacity:0}}
 .mn .ops{display:flex;gap:10px;justify-content:center;margin:10px 0}.mn .ops button{width:64px;height:64px;border-radius:50%;font-size:30px;font-weight:900;border:2px solid var(--line);background:var(--card);color:var(--ink)}
 .mn .ops button.on{background:var(--pri);color:var(--onpri)}.mn .ops button:disabled{opacity:.25}
 .mn .log{font-family:ui-monospace,Menlo,monospace;font-size:17px;min-height:24px;margin:6px 0;color:var(--mut)}.mn .log div{margin:2px 0}
 .mn .tabs{display:flex;gap:6px;justify-content:center;margin-bottom:6px}.mn .tabs .on{background:var(--pri);color:var(--onpri)}
 .mn .rule{font-size:14px;color:var(--mut);margin:2px 0 6px}`);
 const T={
  play:{en:'Play',uz:'Oʻynash',ru:'Играть',ar:'العب'},daily:{en:'Puzzle of the day',uz:'Kun jumbogʻi',ru:'Задача дня',ar:'لغز اليوم'},
  dPlay:{en:'New puzzles that get harder as you level up.',uz:'Darajangiz oshgani sari qiyinlashadigan yangi jumboqlar.',ru:'Новые задачи, которые усложняются с каждым уровнем.',ar:'ألغاز جديدة تصعب كلما ارتفع مستواك.'},
  dDaily:{en:'One puzzle a day — the same one for the whole family.',uz:'Kuniga bitta jumboq — butun oila uchun bir xil.',ru:'Одна задача в день — одна и та же для всей семьи.',ar:'لغز واحد كل يوم — هو نفسه للعائلة كلها.'},
  how:{en:'Tap a number, then a sign, then another number.',uz:'Sonni, keyin belgini, keyin boshqa sonni bosing.',ru:'Нажми число, потом знак, потом другое число.',ar:'اضغط رقمًا ثم إشارة ثم رقمًا آخر.'},
  ruleAll:{en:'Use every tile once to make the target.',uz:'Har bir kartani bir marta ishlatib, maqsadli sonni hosil qiling.',ru:'Используй каждое число один раз и получи цель.',ar:'استعمل كل بطاقة مرة واحدة لتصل إلى الهدف.'},
  ruleAny:{en:'Use some or all tiles, each once. No fractions or negatives.',uz:'Kartalarning bir qismini yoki hammasini bir martadan ishlating. Kasr va manfiy son yoʻq.',ru:'Используй часть чисел или все, каждое один раз. Без дробей и минусов.',ar:'استعمل بعض البطاقات أو كلها، كلًّا مرة واحدة. بلا كسور ولا سوالب.'},
  frac:{en:'Fractions are allowed in the middle steps.',uz:'Oraliq qadamlarda kasrlar ruxsat etiladi.',ru:'В промежуточных шагах можно получать дроби.',ar:'يُسمح بالكسور في الخطوات الوسطى.'},
  hint:{en:'Hint',uz:'Yordam',ru:'Подсказка',ar:'تلميح'},undo:{en:'Undo',uz:'Orqaga',ru:'Отменить',ar:'تراجع'},reset:{en:'Start over',uz:'Qaytadan',ru:'Сначала',ar:'من البداية'},
  show:{en:'Show a way',uz:'Yechimni koʻrsat',ru:'Показать решение',ar:'أظهر طريقة'},
  try:{en:'Try this step: {s}',uz:'Shu qadamni sinang: {s}',ru:'Попробуй шаг: {s}',ar:'جرّب هذه الخطوة: {s}'},
  dead:{en:'From here you can’t reach {t}. Undo a step and try another way.',uz:'Bu yerdan {t} ga yetib boʻlmaydi. Bir qadam orqaga qayting.',ru:'Отсюда {t} не получить. Отмени шаг и попробуй иначе.',ar:'لا يمكن الوصول إلى {t} من هنا. تراجع خطوة وجرّب طريقًا آخر.'},
  pickN:{en:'Tap a number first.',uz:'Avval sonni bosing.',ru:'Сначала выбери число.',ar:'اختر رقمًا أولًا.'},
  neg:{en:'Take the smaller number from the bigger one: tap the bigger number first.',uz:'Kattadan kichikni ayiring: avval katta sonni bosing.',ru:'Вычитай меньшее из большего: сначала нажми большее число.',ar:'اطرح الأصغر من الأكبر: اضغط الرقم الأكبر أولًا.'},
  zero:{en:'You can’t divide by zero.',uz:'Nolga boʻlib boʻlmaydi.',ru:'На ноль делить нельзя.',ar:'لا يمكن القسمة على صفر.'},
  uneven:{en:'That doesn’t divide evenly. Try another pair.',uz:'Bu teng boʻlinmaydi. Boshqa juftni sinang.',ru:'Это не делится нацело. Попробуй другую пару.',ar:'هذا لا ينقسم بالتساوي. جرّب زوجًا آخر.'},
  got:{en:'You made {t}!',uz:'{t} hosil qildingiz!',ru:'Ты получил {t}!',ar:'كوّنت {t}!'},
  shown:{en:'Here is one way: {e}. Try a new one!',uz:'Mana bir yoʻli: {e}. Yangisini sinang!',ru:'Вот один способ: {e}. Попробуй новую!',ar:'هذه طريقة: {e}. جرّب واحدًا جديدًا!'},
  again:{en:'Solved again — today’s family star is already yours.',uz:'Yana yechildi — bugungi oilaviy yulduz allaqachon sizniki.',ru:'Снова решено — звезда дня уже твоя.',ar:'حُلّت مرة أخرى — نجمة اليوم لك بالفعل.'},
  hard:{en:'That one is hard to see from here. Try Undo, or Show a way.',uz:'Bu yerdan qiyin koʻrinadi. Orqaga qayting yoki yechimni koʻring.',ru:'Отсюда трудно найти путь. Отмени шаг или посмотри решение.',ar:'يصعب رؤية الطريق من هنا. تراجع أو اطلب طريقة.'},
  next:{en:'Next puzzle',uz:'Keyingi jumboq',ru:'Следующая',ar:'اللغز التالي'},
  making:{en:'Finding a puzzle…',uz:'Jumboq tanlanmoqda…',ru:'Подбираю задачу…',ar:'أبحث عن لغز…'},
 };
 const t=(k,o={})=>{let s=L4(T[k]);for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
 const p=ctx.p,g=prog(p,ctx.id),lang=curLang(),LA=langAttr();
 const age=p.age!=null?+p.age:(p.grade!=null?p.grade+6:10),today=dayKey(p);
 const alive=()=>ctx.el.isConnected;
 // --- rationals [n,d], d>0, reduced ---
 const Q=(n,d=1)=>{if(d<0){n=-n;d=-d}const k=gcd(n,d);return[n/k,d/k]};
 const key=a=>a[0]+'/'+a[1],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 const fmt=a=>a[1]===1?String(a[0]):a[0]+'/'+a[1];
 const fmtH=a=>a[1]===1?String(a[0]):`<span class="fr">${a[0]}<i>${a[1]}</i></span>`;
 // combine a,b with op; returns rational or null (rules: no negatives, ÷ exact unless frac)
 function op(a,b,o,M){let r;
  if(o==='+')r=Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
  else if(o==='−'){r=Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);if(r[0]<0)return null}
  else if(o==='×')r=Q(a[0]*b[0],a[1]*b[1]);
  else{if(b[0]===0)return null;r=Q(a[0]*b[1],a[1]*b[0])}
  if(!M.frac&&r[1]!==1)return null;if(Math.abs(r[0])>1e7)return null;return r}
 // all values reachable from a subset (bitmask) of tiles, using every tile in it
 function subVals(nums,M,maxBits=nums.length){const n=nums.length,V=new Array(1<<n);
  const pc=m=>{let c=0;while(m){m&=m-1;c++}return c};
  const masks=[...Array((1<<n)-1).keys()].map(i=>i+1).filter(m=>pc(m)<=maxBits).sort((a,b)=>pc(a)-pc(b));
  for(const m of masks){const mp=new Map();if(pc(m)===1){const i=31-Math.clz32(m);mp.set(key(nums[i]),nums[i])}
   else for(let s=(m-1)&m;s>0;s=(s-1)&m){const o2=m^s;if(!V[s]||!V[o2])continue;for(const a of V[s].values())for(const b of V[o2].values())for(const o of M.ops){const r=op(a,b,o,M);if(r)mp.set(key(r),r)}}
   V[m]=mp}return V}
 // depth-first search for a sequence of steps that reaches the target
 function solve(tiles,target,M,ms=1200){const t0=performance.now(),seen=new Set();let out=null;solve.to=false;
  const rec=(L,steps)=>{if(out)return;if(performance.now()-t0>ms){solve.to=true;return}const sk=L.map(key).sort().join(',');if(seen.has(sk))return;seen.add(sk);
   for(let i=0;i<L.length;i++)for(let j=0;j<L.length;j++){if(i===j)continue;for(const o of M.ops){if((o==='+'||o==='×')&&j<i)continue;const r=op(L[i],L[j],o,M);if(!r)continue;
    const st=steps.concat([{a:L[i],b:L[j],o,r}]);if(eq(r,target)){out=st;return}
    if(L.length>2)rec(L.filter((_,k)=>k!==i&&k!==j).concat([r]),st);if(out)return}}};
  if(tiles.some(x=>eq(x,target)))return[];rec(tiles,[]);return out}
 // ----- difficulty -----
 const MODES=[
  {n:3,ops:['+','−'],lo:1,hi:9,tmin:5,tmax:25,all:1},
  {n:4,ops:['+','−'],lo:1,hi:9,tmin:10,tmax:30,all:1},
  {n:4,ops:['+','−','×'],lo:1,hi:9,tmin:10,tmax:60,all:1},
  {n:4,ops:['+','−','×','÷'],lo:1,hi:10,tmin:10,tmax:60,all:1,t24:.5},
  {n:4,ops:['+','−','×','÷'],lo:1,hi:10,tmin:10,tmax:40,all:1,frac:1,t24:.5,needFrac:.5},
  {n:6,ops:['+','−','×','÷'],big:1}];
 const stage=()=>Math.min(age<=9?3:5,tier(ctx,6)+(age>=14?2:age>=11?1:0));
 let R=Math.random;
 const seeded=s=>{let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let q=Math.imul(a^a>>>15,1|a);q=q+Math.imul(q^q>>>7,61|q)^q;return((q^q>>>14)>>>0)/4294967296}};
 const hash=s=>{let h=2166136261;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
 const ri=(a,b)=>a+Math.floor(R()*(b-a+1));
 function gen4(M){for(let k=0;k<300;k++){const nums=[...Array(M.n)].map(()=>Q(ri(M.lo,M.hi)));
   const full=(1<<M.n)-1;const V=subVals(nums,M);const sub=new Set();for(let m=1;m<full;m++)if(V[m])for(const x of V[m].keys())sub.add(x);
   let pool=[...V[full].values()].filter(r=>r[1]===1&&r[0]>=M.tmin&&r[0]<=M.tmax&&!sub.has(key(r)));if(!pool.length)continue;
   if(M.needFrac&&R()<M.needFrac){const VI=subVals(nums,{...M,frac:0});const fp=pool.filter(r=>!VI[full].has(key(r)));if(fp.length)pool=fp;else if(k<150)continue}
   const t24=pool.find(r=>r[0]===24);const target=M.t24&&t24&&R()<M.t24?t24:pool[Math.floor(R()*pool.length)];
   return{nums,target}}return null}
 function genBig(M){const BIG=[25,50,75,100];for(let k=0;k<400;k++){const nb=ri(1,2);const bigs=[...BIG].sort(()=>R()-.5).slice(0,nb);const nums=bigs.concat([...Array(6-nb)].map(()=>ri(1,10))).map(x=>Q(x));
   let L=nums.slice().sort(()=>R()-.5);const use=ri(4,6);let cur=L.slice(0,use),ok=true;
   while(cur.length>1){const i=ri(0,cur.length-1);let j=ri(0,cur.length-2);if(j>=i)j++;const o=M.ops[ri(0,3)];const a=cur[i],b=cur[j];
    if((o==='×'||o==='÷')&&(b[0]===1||a[0]===1)){ok=false;break}const r=op(a,b,o,M);if(!r||r[0]===0){ok=false;break}cur=cur.filter((_,x)=>x!==i&&x!==j).concat([r])}
   if(!ok)continue;const target=cur[0];if(target[0]<101||target[0]>999)continue;
   const V=subVals(nums,M,3);if(V.some(mp=>mp&&mp.has(key(target))))continue;
   return{nums,target}}return null}
 let mode=g.mnmode==='daily'?'daily':'play',P=null,tiles=[],hist=[],selA=null,selO=null,hints=0,stepsLog=[],M=null,solved=false,hl=[];
 function round(){ctx.busy=false;g.mnmode=mode;save();ctx.el.innerHTML=`<p class="hint" style="text-align:center"${LA}>${esc(t('making'))}</p>`;setTimeout(()=>{if(alive())build()},20)}
 function build(){P=null;let st=stage();if(mode==='daily'){st=3;R=seeded(hash('mn:'+today))}
  try{M={...MODES[st]};if(mode==='daily'){M.frac=1;M.tmin=M.tmax=24;M.t24=1}
   for(let k=0;k<6&&!P;k++)P=M.big?genBig(M):gen4(M);
   if(!P&&mode==='daily'){M.tmin=10;M.tmax=60;P=gen4(M)}}finally{R=Math.random}
  if(!P){P={nums:[Q(3),Q(4),Q(5)],target:Q(12)};M={...MODES[0]}}
  // verify by search before showing (every puzzle must be solvable)
  if(!solve(P.nums,P.target,M,3000)&&!M.big)return build();
  tiles=P.nums.map((v,i)=>({v,e:fmt(v),c:false,id:'t'+i}));hist=[];selA=null;selO=null;hints=0;stepsLog=[];solved=false;hl=[];draw()}
 const PREC={'+':1,'−':1,'×':2,'÷':2};
 function expr(a,o,b){const w=(x,right)=>x.c&&(PREC[x.o]<PREC[o]||(right&&PREC[x.o]===PREC[o]&&(o==='−'||o==='÷')))?`(${x.e})`:x.e;return w(a,false)+' '+o+' '+w(b,true)}
 function draw(){if(!alive())return;const el=ctx.el;const rule=M.big?t('ruleAny'):t('ruleAll')+(M.frac?' '+t('frac'):'');
  el.innerHTML=`<div class="mn">${mxModeBar([['play',T.play,T.dPlay],['daily',T.daily,T.dDaily]],mode)}
  <div class="tg" aria-label="target">${fmtH(P.target)}</div>
  <div class="row" style="justify-content:center"><p class="rule"${LA}>${esc(rule)}</p>${sayBtn(rule,lang,L4(TB_LISTEN))}</div>
  <div class="tiles" id="mnt">${tiles.map((x,i)=>`<button class="tile ${selA===i?'on':''} ${hl.includes(i)?'hl':''} ${x.fresh?'new':''} ${solved&&eq(x.v,P.target)?'ok':''}" data-i="${i}" aria-label="${fmt(x.v)}">${fmtH(x.v)}</button>`).join('')}</div>
  <div class="ops">${['+','−','×','÷'].map(o=>`<button data-o="${o}" class="${selO===o?'on':''}" ${M.ops.includes(o)&&!solved?'':'disabled'} aria-label="${o}">${o}</button>`).join('')}</div>
  <div class="log" dir="ltr">${stepsLog.map(s=>`<div>${esc(s)}</div>`).join('')}</div>
  <div class="row" style="justify-content:center"><button class="btn sm" id="mnu">↶ ${esc(t('undo'))}</button><button class="btn sm" id="mnr">⟲ ${esc(t('reset'))}</button><button class="btn sm" id="mnh">💡 ${esc(t('hint'))}</button>${hints?`<button class="btn sm" id="mns">${esc(t('show'))}</button>`:''}</div>
  <div class="fb" id="fb" aria-live="polite"${LA}></div><p class="hint"${LA}>${esc(t('how'))}</p></div>`;
  tiles.forEach(x=>x.fresh=false);
  mxBindModes(el,m=>{if(m!==mode){mode=m;round()}});
  $$('#mnt .tile',el).forEach(b=>b.onclick=()=>tapTile(+b.dataset.i));
  $$('.ops button',el).forEach(b=>b.onclick=()=>{if(selA==null){fb(t('pickN'),1);return}selO=b.dataset.o;sfx('tap');draw()});
  $('#mnu').onclick=undo;$('#mnr').onclick=()=>{if(!hist.length)return;tiles=hist[0].tiles;stepsLog=[];hist=[];selA=selO=null;hl=[];sfx('whoosh');draw()};
  $('#mnh').onclick=hint;if($('#mns'))$('#mns').onclick=showWay}
 function fb(m,bad){const f=$('#fb',ctx.el);if(f){f.className='fb '+(bad?'bad':'ok');f.textContent=m}}
 function tapTile(i){if(solved)return;sfx('tap');
  if(selA==null||selO==null||selA===i){selA=selA===i&&selO==null?null:i;selO=null;draw();return}
  const a=tiles[selA],b=tiles[i];
  if(selO==='−'&&op(a.v,b.v,'−',{frac:1})==null){fb(t('neg'),1);sfx('bad');return}
  if(selO==='÷'&&b.v[0]===0){fb(t('zero'),1);sfx('bad');return}
  const r=op(a.v,b.v,selO,M);if(!r){fb(t('uneven'),1);sfx('bad');return}
  hist.push({tiles:tiles.slice(),log:stepsLog.slice()});
  const nt={v:r,e:expr(a,selO,b),c:true,o:selO,fresh:true};
  stepsLog=stepsLog.concat([`${fmt(a.v)} ${selO} ${fmt(b.v)} = ${fmt(r)}`]);
  const lo=Math.min(selA,i);tiles=tiles.filter((_,k)=>k!==selA&&k!==i);tiles.splice(lo,0,nt);selA=null;selO=null;hl=[];sfx('pop');
  if(eq(r,P.target))return win(nt);draw()}
 function undo(){const h=hist.pop();if(!h)return;tiles=h.tiles;stepsLog=h.log;selA=selO=null;hl=[];sfx('tap');draw()}
 function hint(){if(solved)return;hints++;const s=solve(tiles.map(x=>x.v),P.target,M,1500);
  if(!s){draw();fb(t(solve.to?'hard':'dead',{t:fmt(P.target)}),1);return}
  const f=s[0];const ia=tiles.findIndex(x=>eq(x.v,f.a));const ib=tiles.findIndex((x,k)=>k!==ia&&eq(x.v,f.b));hl=[ia,ib];selA=null;selO=null;draw();
  const m=t('try',{s:`${fmt(f.a)} ${f.o} ${fmt(f.b)} = ${fmt(f.r)}`});fb(m);sfx('pop')}
 function showWay(){if(solved)return;let s=solve(tiles.map(x=>x.v),P.target,M,1500),base=tiles;
  if(!s){base=hist.length?hist[0].tiles:tiles;s=solve(base.map(x=>x.v),P.target,M,3000)}
  if(!s)return;let L=base.slice(),last=null;for(const st of s){const ia=L.findIndex(x=>eq(x.v,st.a)),ib=L.findIndex((x,k)=>k!==ia&&eq(x.v,st.b));last={v:st.r,e:expr(L[ia],st.o,L[ib]),c:true,o:st.o};L=L.filter((_,k)=>k!==ia&&k!==ib).concat([last])}
  solved=true;draw();const e=`${last.e} = ${fmt(P.target)}`;
  try{logQ(p,{act:ctx.id,q:'Make '+fmt(P.target)+' from '+P.nums.map(fmt).join(', '),given:'shown',correct:e,ok:false,first:false})}catch(_){}
  ctx.lose(t('shown',{e}),round)}
 function win(nt){solved=true;draw();const e=`${nt.e} = ${fmt(P.target)}`;fb(t('got',{t:fmt(P.target)})+'  '+e);
  try{logQ(p,{act:ctx.id,q:'Make '+fmt(P.target)+' from '+P.nums.map(fmt).join(', '),given:e,correct:fmt(P.target),ok:true,first:!hints})}catch(_){}
  if(mode==='daily'){if(g.mndaily===today){ctx.play('arithmetic');sfx('good');fb(t('got',{t:fmt(P.target)})+'  '+e+' — '+t('again'));return}g.mndaily=today;save()}
  setTimeout(()=>{if(alive())ctx.win(t('got',{t:fmt(P.target)})+'  '+e,hints===0,round,'arithmetic')},700)}
 round();
}});
