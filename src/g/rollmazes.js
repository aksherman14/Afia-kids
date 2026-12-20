// ---------- 9. Roll & Reason Mazes (Puzzles & logic, ages 5–9) — research concept #9 (P3) ----------
// Roll a ball through a maze: it rolls until something stops it. Each world adds ONE new object with ONE property (#55):
// world 1 walls · world 2 rough sand (the ball stops on it) · world 3 a heavy crate (moves one square, then the ball stops)
// · world 4 balloons (pop when hit; the ball stops). Easy and Hard share the same levels: Easy shows where the ball will stop.
// Before a roll, ages 7+ sometimes pick why it will stop there (1 of 3) (#58 #59). Guided play (#45).
G('rollmazes',{title:'Roll & Reason Mazes',subj:'Logic',ages:[5,9],
 desc:'Roll the ball to the star. It keeps rolling until something stops it. Each world adds one new object.',
 t4:{en:'Roll & Reason Mazes',uz:'Dumalat va oʻyla',ru:'Катись и думай',ar:'دحرج وفكّر'},
 d4:{en:'Roll the ball to the star. It keeps rolling until something stops it. Each world adds one new object.',uz:'Toʻpni yulduzgacha dumalating. U biror narsa toʻxtatmaguncha dumalayveradi. Har bir dunyoda bitta yangi narsa qoʻshiladi.',ru:'Докати мяч до звезды. Он катится, пока что-нибудь его не остановит. В каждом мире появляется один новый предмет.',ar:'دحرج الكرة إلى النجمة. تبقى تتدحرج حتى يوقفها شيء. كل عالم يضيف شيئًا جديدًا واحدًا.'},
 how:{en:'Tap an arrow to roll the ball. It rolls until it hits something. Reach the star. Sand stops the ball, a heavy crate moves one square, and a balloon pops.',uz:'Toʻpni dumalatish uchun strelkani bosing. U biror narsaga urilguncha dumalaydi. Yulduzga yeting. Qum toʻpni toʻxtatadi, ogʻir quti bir katak siljiydi, shar esa yorilib ketadi.',ru:'Нажми на стрелку, чтобы покатить мяч. Он катится, пока во что-то не упрётся. Доберись до звезды. Песок останавливает мяч, тяжёлый ящик сдвигается на одну клетку, а шарик лопается.',ar:'اضغط سهمًا لتدحرج الكرة. تتدحرج حتى تصطدم بشيء. صِل إلى النجمة. الرمل يوقف الكرة، والصندوق الثقيل يتحرك مربعًا واحدًا، والبالون ينفجر.'},
 run(ctx){K14.css();
 css('rmcss',`.rm .pgrid{display:grid;gap:2px;margin:6px auto;width:min(100%,350px);box-sizing:border-box;background:#9C8E73;padding:3px;border-radius:12px}
  .rm .pgrid div{aspect-ratio:1;background:#EFE7D6;border-radius:4px;display:grid;place-items:center;position:relative}
  .rm .pgrid div.w{background:#5E5546}.rm .pgrid div.s{background:repeating-radial-gradient(#E2C98F 0 2px,#D6BA7A 2px 5px)}
  .rm .pgrid div.ps::after{content:"";position:absolute;inset:30%;border-radius:50%;border:3px dashed #C8553D}
  .rm .pgrid img{width:80%;height:80%}.rm .ball{width:70%;height:70%;border-radius:50%;background:radial-gradient(circle at 35% 35%,#7FB2D9,#2E7DAF)}
  .rm .crate{width:80%;height:80%;background:#9A6B3A;border:3px solid #6E4B26;border-radius:4px}
  .rm .arrows{display:grid;grid-template-columns:repeat(3,64px);grid-template-rows:repeat(2,56px);gap:6px;justify-content:center;margin:8px auto}
  .rm .arrows button{font-size:26px;font-weight:900;border-radius:14px}.rm .mode{font-size:14px}.rm .rmseg{display:flex;gap:6px;justify-content:center;margin:6px 0 2px}.rm .rmseg .btn.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}.rm .rmmd{text-align:center;font-size:14px;color:var(--mut);margin:0 auto 4px;max-width:420px}`);
 const T={
  goal:{en:'Roll the ball to the star.',uz:'Toʻpni yulduzgacha dumalating.',ru:'Докати мяч до звезды.',ar:'دحرج الكرة إلى النجمة.'},
  new1:{en:'New: rough sand. The ball stops on sand.',uz:'Yangi: gʻadir-budur qum. Toʻp qumda toʻxtaydi.',ru:'Новое: шершавый песок. На песке мяч останавливается.',ar:'جديد: رمل خشن. تتوقف الكرة على الرمل.'},
  new2:{en:'New: a heavy crate. The ball pushes it one square, then stops.',uz:'Yangi: ogʻir quti. Toʻp uni bir katak suradi va toʻxtaydi.',ru:'Новое: тяжёлый ящик. Мяч толкает его на одну клетку и останавливается.',ar:'جديد: صندوق ثقيل. تدفعه الكرة مربعًا واحدًا ثم تتوقف.'},
  new3:{en:'New: balloons. A balloon pops when the ball hits it, and the ball stops.',uz:'Yangi: sharlar. Toʻp tegsa, shar yoriladi va toʻp toʻxtaydi.',ru:'Новое: шарики. Шарик лопается, когда в него попадает мяч, и мяч останавливается.',ar:'جديد: بالونات. ينفجر البالون عندما تصطدم به الكرة، وتتوقف الكرة.'},
  easyB:{en:'Easy',uz:'Oson',ru:'Легко',ar:'سهل'},hardB:{en:'Hard',uz:'Qiyin',ru:'Сложно',ar:'صعب'},
  easyD:{en:'Easy: tap an arrow once to see the path, tap it again to roll.',uz:'Oson: yoʻlni koʻrish uchun strelkani bir marta, dumalatish uchun yana bir marta bosing.',ru:'Легко: нажми стрелку один раз — увидишь путь, ещё раз — мяч покатится.',ar:'سهل: اضغط السهم مرة لترى الطريق، ومرة ثانية لتدحرج الكرة.'},
  easyDm:{en:'Easy: point at an arrow to see the path, click to roll.',uz:'Oson: yoʻlni koʻrish uchun strelkaga olib boring, dumalatish uchun bosing.',ru:'Легко: наведи на стрелку — увидишь путь, нажми — мяч покатится.',ar:'سهل: ضع المؤشر على السهم لترى الطريق، واضغط لتدحرج الكرة.'},
  hardD:{en:'Hard: no path is shown. Think where the ball will stop, then tap.',uz:'Qiyin: yoʻl koʻrsatilmaydi. Toʻp qayerda toʻxtashini oʻylang, keyin bosing.',ru:'Сложно: путь не показан. Подумай, где мяч остановится, и нажми.',ar:'صعب: لا يظهر الطريق. فكّر أين ستتوقف الكرة ثم اضغط.'},
  easy:{en:'Easy: show where it stops',uz:'Oson: qayerda toʻxtashini koʻrsat',ru:'Легко: показывать, где остановится',ar:'سهل: أظهر أين تتوقف'},
  hard:{en:'Hard: I will think it through',uz:'Qiyin: oʻzim oʻylab topaman',ru:'Сложно: я сам подумаю',ar:'صعب: سأفكر بنفسي'},
  restart:{en:'Start again',uz:'Qaytadan',ru:'Сначала',ar:'من جديد'},
  moves:{en:'Rolls: {n}',uz:'Dumalatish: {n}',ru:'Бросков: {n}',ar:'الدحرجات: {n}'},
  whyQ:{en:'Before it rolls: why will the ball stop there?',uz:'Dumalashdan oldin: toʻp nega oʻsha yerda toʻxtaydi?',ru:'Пока не покатился: почему мяч остановится там?',ar:'قبل أن تتدحرج: لماذا ستتوقف الكرة هناك؟'},
  rW:{en:'It rolls until it bumps into a wall or the edge.',uz:'U devorga yoki chetga urilguncha dumalaydi.',ru:'Он катится, пока не упрётся в стену или край.',ar:'تتدحرج حتى تصطدم بجدار أو بالحافة.'},
  rS:{en:'Rough sand slows it down, so it stops on the sand.',uz:'Gʻadir-budur qum uni sekinlashtiradi, shuning uchun u qumda toʻxtaydi.',ru:'Шершавый песок тормозит мяч, и он останавливается на песке.',ar:'الرمل الخشن يبطئها فتتوقف على الرمل.'},
  rC:{en:'The crate is heavy: it slides one square and the ball stops.',uz:'Quti ogʻir: u bir katak siljiydi va toʻp toʻxtaydi.',ru:'Ящик тяжёлый: он сдвигается на клетку, и мяч останавливается.',ar:'الصندوق ثقيل: ينزلق مربعًا واحدًا وتتوقف الكرة.'},
  rB:{en:'The balloon pops, and that stops the ball.',uz:'Shar yoriladi va bu toʻpni toʻxtatadi.',ru:'Шарик лопается, и это останавливает мяч.',ar:'ينفجر البالون فيوقف الكرة.'},
  rX:{en:'The ball gets tired.',uz:'Toʻp charchaydi.',ru:'Мяч устаёт.',ar:'الكرة تتعب.'},
  hint:{en:'Hint: try rolling {d} first.',uz:'Yordam: avval {d} tomonga dumalating.',ru:'Подсказка: сначала покати {d}.',ar:'تلميح: جرّب الدحرجة {d} أولًا.'},
  up:{en:'up',uz:'yuqoriga',ru:'вверх',ar:'للأعلى'},down:{en:'down',uz:'pastga',ru:'вниз',ar:'للأسفل'},left:{en:'left',uz:'chapga',ru:'влево',ar:'لليسار'},right:{en:'right',uz:'oʻngga',ru:'вправо',ar:'لليمين'},
  win:{en:'You reached the star!',uz:'Yulduzga yetdingiz!',ru:'Ты добрался до звезды!',ar:'وصلت إلى النجمة!'},
 };
 const t=(k,o)=>K14.t(T,k,o);const p=ctx.p,age=K14.age(p),LF=K14.life(ctx),LA=langAttr();
 p.k14=p.k14||{};const S=p.k14.rm=p.k14.rm||{};if(S.hard==null)S.hard=age>=7;
 const N=7,DX=[0,1,0,-1],DY=[-1,0,1,0],DN=['up','right','down','left'];
 const world=()=>tier(ctx,4);let lv,st,moves=0,busy=false,hintI=0;
 const key=s=>s.b+'|'+s.c.join(',')+'|'+s.l.join(',');
 function roll(L,s,d){let b=s.b,c=[...s.c],l=[...s.l];let x=b%N,y=Math.floor(b/N);const path=[b];let stop='w',hitGoal=false;
  for(let k=0;k<50;k++){const nx=x+DX[d],ny=y+DY[d];if(nx<0||ny<0||nx>=N||ny>=N)break;const n=ny*N+nx;
   if(L.w.has(n))break;
   if(c.includes(n)){const bx=nx+DX[d],by=ny+DY[d],bn=by*N+bx;if(bx>=0&&by>=0&&bx<N&&by<N&&!L.w.has(bn)&&!c.includes(bn)&&!l.includes(bn)){c=c.map(v=>v===n?bn:v);x=nx;y=ny;path.push(n)}stop='c';break}
   if(l.includes(n)){l=l.filter(v=>v!==n);stop='l';break}
   x=nx;y=ny;path.push(n);if(n===L.g)hitGoal=true;if(L.s.has(n)){stop='s';break}}
  return{s:{b:y*N+x,c,l},path,stop,hit:hitGoal||y*N+x===L.g}}
 function solve(L,s0,max){const seen=new Set([key(s0)]);let fr=[{s:s0,m:[]}];for(let d=0;d<max;d++){const nx=[];for(const f of fr)for(let k=0;k<4;k++){const r=roll(L,f.s,k);if(r.hit)return[...f.m,k];const kk=key(r.s);if(!seen.has(kk)){seen.add(kk);nx.push({s:r.s,m:[...f.m,k]})}}fr=nx;if(!fr.length)break}return null}
 function gen(){const W=world(),want=Math.min(6,2+Math.floor((ctx.lvl-1)%8/2));
  for(let tries=0;tries<400;tries++){const w=new Set(),s=new Set();const free=()=>{let n;do{n=K14.R(0,N*N-1)}while(w.has(n)||s.has(n));return n};
   for(let i=0;i<K14.R(7,11);i++)w.add(K14.R(0,N*N-1));if(W>=1)for(let i=0;i<K14.R(1,3);i++)s.add(free());
   const b=free();const c=W>=2?[free(),...(Math.random()<.4?[free()]:[])].filter(v=>v!==b):[];const l=W>=3?[free(),free()].filter(v=>v!==b&&!c.includes(v)):[];
   const g=free();if(g===b||c.includes(g)||l.includes(g))continue;
   const L={w,s,g},s0={b,c,l};const sol=solve(L,s0,8);if(!sol||sol.length<Math.max(1,want-1)||sol.length>want+1)continue;
   // the newest object must matter: without it the level must not be solvable the same way
   if(W>=1){const used=sol.reduce((a,d)=>{const r=roll(L,a.s,d);a.st.push(r.stop);a.s=r.s;return a},{s:s0,st:[]}).st;const need=['w','s','c','l'][W];if(!used.includes(need))continue}
   return{L,s0,sol}}
  return gen0()}
 function gen0(){const w=new Set([8,9,10,22,24,36,38]);const L={w,s:new Set(),g:6};return{L,s0:{b:42,c:[],l:[]},sol:solve(L,{b:42,c:[],l:[]},8)||[0]}}
 function round(){LF.stop();ctx.busy=false;lv=gen();st=lv.s0;moves=0;busy=false;hintI=0;draw();autoSay(t('goal'))}
 function draw(prev){const el=ctx.el,L=lv.L,W=world();
  const pr=new Set();if(prev!=null){roll(L,st,prev).path.forEach(n=>pr.add(n))}
  const cells=[...Array(N*N)].map((_,n)=>{const c=L.w.has(n)?'w':L.s.has(n)?'s':'';
   const inner=st.b===n?'<span class="ball"></span>':st.c.includes(n)?'<span class="crate"></span>':st.l.includes(n)?'<img src="art/stk-balloon.webp" alt="">':n===L.g?'<img src="art/stk-star.webp" alt="">':'';
   return `<div class="${c} ${pr.has(n)&&n!==st.b?'ps':''}">${inner}</div>`}).join('');
  el.innerHTML=`<div class="k14 rm"><p class="prompt"${LA}>${esc(t('goal'))}</p>${W?`<p class="hint"${LA}>${esc(t('new'+W))}</p>`:''}
  <div class="rmseg" role="group"><button class="btn sm mode ${S.hard?'':'on'}" data-hm="0" aria-pressed="${!S.hard}"${LA}>${esc(t('easyB'))}</button><button class="btn sm mode ${S.hard?'on':''}" data-hm="1" aria-pressed="${!!S.hard}"${LA}>${esc(t('hardB'))}</button></div><p class="rmmd"${LA}>${esc(t(S.hard?'hardD':matchMedia&&matchMedia('(hover:hover)').matches?'easyDm':'easyD'))}</p>
  <div class="pgrid" style="grid-template-columns:repeat(${N},1fr)" dir="ltr">${cells}</div>
  <div class="arrows" dir="ltr"><span></span><button class="btn" data-d="0" aria-label="${esc(t('up'))}">▲</button><span></span><button class="btn" data-d="3" aria-label="${esc(t('left'))}">◀</button><button class="btn" data-d="2" aria-label="${esc(t('down'))}">▼</button><button class="btn" data-d="1" aria-label="${esc(t('right'))}">▶</button></div>
  <div class="k14bar"><span class="muted"${LA}>${esc(t('moves',{n:moves}))}</span><button class="btn sm" id="rmr"${LA}>${esc(t('restart'))}</button><button class="btn sm" id="rmh"${LA}>${esc(K14.t({},'hint'))}</button></div>
  <div id="rmhint"></div><div class="fb" id="fb" aria-live="polite"${LA}></div></div>`;
  $$('[data-d]',el).forEach(b=>{const d=+b.dataset.d;b.onclick=()=>go(d);if(!S.hard){b.onpointerenter=()=>{if(!busy)draw(d)};b.onfocus=()=>{}}});
  $('#rmr').onclick=()=>{if(busy)return;st=lv.s0;moves=0;hintI=0;draw()};$$('[data-hm]',el).forEach(b=>b.onclick=()=>{if(busy)return;S.hard=b.dataset.hm==='1';pending=null;save();sfx('tap');draw()});
  $('#rmh').onclick=()=>{if(busy)return;const sol=solve(lv.L,st,10);if(!sol)return;hintI++;const h=t('hint',{d:t(DN[sol[0]])});if(hintI>1)draw(sol[0]);$('#rmhint',ctx.el).innerHTML=`<div class="hintb"${LA}>${esc(h)}</div>`;autoSay(h)}}
 let pending=null;
 function go(d){if(busy)return;const r=roll(lv.L,st,d);if(r.path.length===1&&r.stop==='w'){sfx('tap');return}
  if(!S.hard&&pending!==d&&!(matchMedia&&matchMedia('(hover:hover)').matches)){pending=d;draw(d);return}// touch Easy mode: first tap previews, second tap rolls
  pending=null;
  if(age>=7&&K14.whyDue(p)&&r.stop!=='w'||age>=7&&Math.random()<.12){const right=t({w:'rW',s:'rS',c:'rC',l:'rB'}[r.stop]);const rs=shuffle([...new Set([right,t('rW'),t(world()>=1?'rS':'rX'),t('rX')])]).slice(0,3);if(!rs.includes(right))rs[0]=right;
   draw(d);const box=$('.k14',ctx.el);const q=document.createElement('p');q.className='prompt';q.textContent=t('whyQ');box.appendChild(q);busy=true;K14.why(box,rs,rs.indexOf(right),()=>{busy=false;anim(r)});return}
  anim(r)}
 function anim(r){busy=true;moves++;let k=0;const pth=r.path;const step=()=>{if(k<pth.length){st={...st,b:pth[k]};draw();k++;LF.later(step,90);return}
   st=r.s;busy=false;draw();sfx(r.stop==='l'?'pop':'tap');
   if(r.hit){busy=true;$$("#stage .arrows button,#rmr,#rmh,#stage [data-hm]").forEach(b=>b.disabled=true);sfx('good');const first=moves<=lv.sol.length+1&&hintI===0;try{logQ(p,{act:ctx.id,q:'Roll maze W'+world(),given:moves+' rolls',correct:lv.sol.length+' rolls',ok:true,first})}catch(e){}
    LF.later(()=>ctx.win(t('win'),first,round,'reasoning'),500)}};step()}
 round();
}});
