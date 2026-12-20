// ================= FAMILY PADDLE (g/familypaddle.js) =================
// Two players on one device (top / bottom paddles) on a pickleball-court skin, or one player vs a gentle computer.
// Fair play by age: younger players get a bigger paddle and a slower ball coming at them. First to 7, no stakes:
// two-player games give no stars (ctx.play); beating the computer only moves the level on (no star).
const FPD={
 mode:{two:{en:'Two players',uz:'Ikki oʻyinchi',ru:'Два игрока',ar:'لاعبان'},cpu:{en:'Me vs computer',uz:'Men kompyuterga qarshi',ru:'Я против компьютера',ar:'أنا ضد الحاسوب'}},
 hint2:{en:'One device, two players. Each player slides a paddle on their own half. Paddle size and ball speed are set by age, so the game is fair for everyone. First to 7!',uz:'Bitta qurilma, ikki oʻyinchi. Har kim oʻz yarmida raketkasini suradi. Raketka kattaligi va toʻp tezligi yoshga qarab sozlanadi — hamma uchun adolatli. 7 ochkogacha!',ru:'Одно устройство, два игрока. Каждый двигает ракетку на своей половине. Размер ракетки и скорость мяча зависят от возраста — всё честно. До 7 очков!',ar:'جهاز واحد ولاعبان. يحرّك كل لاعب مضربه في نصفه. حجم المضرب وسرعة الكرة حسب العمر، فاللعب عادل للجميع. أول من يصل إلى 7!'},
 hint1:{en:'Slide your paddle along the bottom. The computer plays gently. First to 7!',uz:'Raketkangizni pastda suring. Kompyuter yumshoq oʻynaydi. 7 ochkogacha!',ru:'Двигай ракетку внизу. Компьютер играет мягко. До 7 очков!',ar:'حرّك مضربك في الأسفل. الحاسوب يلعب بلطف. أول من يصل إلى 7!'},
 md:{two:{en:'Two people, one screen: one plays at the top, one at the bottom.',uz:'Ikki kishi, bitta ekran: biri yuqorida, biri pastda oʻynaydi.',ru:'Двое на одном экране: один играет сверху, другой снизу.',ar:'شخصان على شاشة واحدة: واحد في الأعلى وآخر في الأسفل.'},cpu:{en:'Play alone against a gentle computer at the top.',uz:'Yuqoridagi yumshoq kompyuterga qarshi yolgʻiz oʻynang.',ru:'Играй один против мягкого компьютера сверху.',ar:'العب وحدك ضد حاسوب لطيف في الأعلى.'}},
 top:{en:'Top player',uz:'Yuqoridagi oʻyinchi',ru:'Игрок сверху',ar:'اللاعب في الأعلى'},bottom:{en:'Bottom player',uz:'Pastdagi oʻyinchi',ru:'Игрок снизу',ar:'اللاعب في الأسفل'},
 age:{en:'Age',uz:'Yosh',ru:'Возраст',ar:'العمر'},guest:{en:'Guest',uz:'Mehmon',ru:'Гость',ar:'ضيف'},cpu:{en:'Computer',uz:'Kompyuter',ru:'Компьютер',ar:'الحاسوب'},
 serve:{en:'Tap to serve',uz:'Toʻp oshirish uchun bosing',ru:'Нажми, чтобы подать',ar:'اضغط للإرسال'},
 to7:{en:'First to 7',uz:'7 ochkogacha',ru:'До 7 очков',ar:'حتى 7 نقاط'},
 both:{en:'Good game! Well played, both of you.',uz:'Yaxshi oʻyin! Ikkalangiz ham zoʻr oʻynadingiz.',ru:'Хорошая игра! Вы оба молодцы.',ar:'لعبة جميلة! أحسنتما كلاكما.'},
 youWin:{en:'You beat the computer!',uz:'Kompyuterni yutdingiz!',ru:'Ты обыграл компьютер!',ar:'فزت على الحاسوب!'},
 cpuWin:{en:'Good game! The computer will play a little softer next time.',uz:'Yaxshi oʻyin! Keyingi safar kompyuter biroz yumshoqroq oʻynaydi.',ru:'Хорошая игра! В следующий раз компьютер сыграет помягче.',ar:'لعبة جميلة! سيلعب الحاسوب بلطف أكثر في المرة القادمة.'},
 fair:{en:'Fair-play settings',uz:'Adolatli oʻyin sozlamalari',ru:'Честная игра',ar:'إعدادات اللعب العادل'},
 fairD:{en:'Younger players get a bigger paddle and a slower ball, so everyone has a fair game.',uz:'Kichikroq oʻyinchilarga kattaroq raketka va sekinroq toʻp beriladi — hamma uchun adolatli.',ru:'Младшим — ракетка больше и мяч медленнее, чтобы игра была честной для всех.',ar:'الأصغر سنًّا يحصل على مضرب أكبر وكرة أبطأ، ليكون اللعب عادلًا للجميع.'},
 paddleW:{en:'paddle',uz:'raketka',ru:'ракетка',ar:'المضرب'},ballS:{en:'ball',uz:'toʻp',ru:'мяч',ar:'الكرة'},
 fact:{en:'Pickleball was invented in 1965 on Bainbridge Island, near Seattle in the USA. The zone next to the net is called the “kitchen”.',uz:'Pikleboll 1965-yilda AQShning Sietl yaqinidagi Beynbrij orolida oʻylab topilgan. Toʻr yonidagi zona «oshxona» deb ataladi.',ru:'Пиклбол придумали в 1965 году на острове Бейнбридж возле Сиэтла (США). Зона у сетки называется «кухней».',ar:'اختُرعت لعبة البيكلبول سنة 1965 في جزيرة بينبريدج قرب سياتل بأمريكا، وتُسمّى المنطقة المجاورة للشبكة «المطبخ».'}};
// age → 0 (age 5 and under: biggest help) … 1 (13–64: no help); gentle again for older grandparents
const fpd_k=a=>{a=+a||30;return a>=65?Math.max(.7,1-(a-65)/30):Math.max(0,Math.min(1,(a-5)/8))};
AG('familypaddle',{title:'Family Paddle',desc:'Two players on one device, or you vs a gentle computer, on a pickleball court. Paddle size and speed adjust to each player’s age.',
 t4:{en:'Family Paddle',uz:'Oilaviy raketka',ru:'Семейная ракетка',ar:'مضرب العائلة'},
 d4:{en:'Two players on one device, or you vs a gentle computer, on a pickleball court. Paddle size and speed adjust to each player’s age.',uz:'Bitta qurilmada ikki oʻyinchi yoki yumshoq kompyuterga qarshi, pikleboll maydonida. Raketka va tezlik har bir oʻyinchining yoshiga moslashadi.',ru:'Два игрока на одном устройстве или ты против мягкого компьютера на корте для пиклбола. Ракетка и скорость подстраиваются под возраст.',ar:'لاعبان على جهاز واحد أو أنت ضد حاسوب لطيف على ملعب بيكلبول. يتكيّف حجم المضرب والسرعة مع عمر كل لاعب.'},
 ages:[5,99],run(ctx){
 const p=ctx.p,pre=isPreReader(p),W=360,H=600,big=pre?72:44;
 const MODES=[{id:'two',t:FPD.mode.two,d:FPD.md.two},{id:'cpu',t:FPD.mode.cpu,d:FPD.md.cpu}];
 let mode=MODES.find(m=>m.id===p.fpMode)?p.fpMode:'two';
 const A=skArena(ctx,{W,H,mw:520,modes:MODES,mode,key:'familypaddle:'+mode,onMode:id=>{p.fpMode=id;save();ACT.familypaddle.run(ctx)}}),g=A.g;
 {const bp=$('#bs',ctx.el);if(bp&&bp.parentNode)bp.parentNode.style.display='none'}// a 'best' score means nothing in a family match (no ranking)
 const pz=()=>{if(!A.cv.isConnected){removeEventListener('llc-pause',pz);removeEventListener('blur',pz);return}if(A.live())A.pause(true)};addEventListener('llc-pause',pz);addEventListener('blur',pz);
 const me={name:p.name.replace(/\s*\(sample\)/,''),age:p.age!=null?p.age:30};
 const fam=(typeof S!=='undefined'&&S&&S.profiles?S.profiles:[]).filter(x=>x.id!==p.id).map(x=>({name:x.name.replace(/\s*\(sample\)/,''),age:x.age!=null?x.age:30}));
 let topP=p.fpTop&&p.fpTop.age?p.fpTop:(fam[0]||{name:L4(FPD.guest),age:30});
 if(mode==='cpu')topP={name:L4(FPD.cpu),age:30,cpu:true};
 const PL=[{...me,y:H-46,dir:-1},{...topP,y:46,dir:1}];// 0 = bottom, 1 = top
 const setup=()=>{PL.forEach(q=>{const k=q.cpu?1:fpd_k(q.age);q.k=k;q.w=Math.round(66+(1-k)*64);q.sp=.58+.42*k;q.x=W/2;q.tx=W/2});
  if(mode==='cpu'){const t=tier(ctx,5),ease=Math.min(3,p.fpEase||0);PL[1].skill=Math.max(.2,[.38,.5,.62,.74,.86][t]-ease*.08);PL[1].w=Math.round(70+(1-PL[1].skill)*30);
   // the ball the child sends to the computer goes at the computer's pace; keep it gentle like the child's side
   PL[1].sp=Math.min(1,.7+PL[1].skill*.35)}
  const row=(i,lbl)=>{const q=PL[i];const pickF=i===1&&mode==='two'&&fam.length;
   const who=pickF?(fam.length<=4?fam.map((f,j)=>`<button class="btn sm${f.name===q.name?' pri':''}" data-f="${j}" style="min-height:${big}px">${esc(f.name)}</button>`).join('')
    :`<select data-fs style="min-height:${big}px;border-radius:12px;padding:0 8px;max-width:180px">${fam.map((f,j)=>`<option value="${j}"${f.name===q.name?' selected':''}>${esc(f.name)}</option>`).join('')}</select>`):`<span class="pill">${esc(q.name)}</span>`;
   return `<div style="margin:6px 0 10px"><div class="row" style="gap:6px;align-items:center;flex-wrap:wrap"><b class="small">${esc(L4(lbl))}:</b> ${who}</div>
   ${q.cpu?'':`<div class="row" style="gap:6px;align-items:center;margin-top:4px"><span class="small">${esc(L4(FPD.age))}</span><button class="btn sm" data-a="${i}" data-d="-1" style="min-height:${big}px;min-width:${big}px" aria-label="-">−</button><b style="min-width:2ch;text-align:center">${q.age}</b><button class="btn sm" data-a="${i}" data-d="1" style="min-height:${big}px;min-width:${big}px" aria-label="+">+</button></div>`}
   <div class="small muted">${esc(L4(FPD.paddleW))} ${Math.round(q.w/66*100)}% · ${esc(L4(FPD.ballS))} ${Math.round(q.sp*100)}%</div></div>`};
  const sumTxt=PL.slice().reverse().map(q=>`${esc(q.name)}${q.cpu?'':' ('+q.age+')'}`).join(' · ');
  const od=$('details.fpfair',ctx.el),wasOpen=od&&od.open;
  A.task(`<details class="fpfair"${wasOpen?' open':''} style="margin-bottom:8px;border:1px solid var(--line);border-radius:12px;padding:6px 10px"><summary class="small" style="cursor:pointer;min-height:32px"><b>${esc(L4(FPD.fair))}</b> <span class="muted">${sumTxt}</span></summary><p class="small muted" style="margin:4px 0">${esc(L4(FPD.fairD))}</p>${row(1,mode==='two'?FPD.top:FPD.cpu)}${row(0,FPD.bottom)}</details>`);
  $$('[data-f]',ctx.el).forEach(b=>b.onclick=()=>{const f=fam[+b.dataset.f];Object.assign(PL[1],{name:f.name,age:f.age});p.fpTop={name:f.name,age:f.age};save();setup()});
  {const fs=$('[data-fs]',ctx.el);if(fs)fs.onchange=()=>{const f=fam[+fs.value];Object.assign(PL[1],{name:f.name,age:f.age});p.fpTop={name:f.name,age:f.age};save();setup()}}
  $$('[data-a]',ctx.el).forEach(b=>b.onclick=()=>{const q=PL[+b.dataset.a];q.age=Math.max(3,Math.min(99,q.age+ +b.dataset.d));if(+b.dataset.a===1){p.fpTop={name:q.name,age:q.age};save()}setup()})};
 let R=null,parts=[],held=null;const BR=7,GOAL=7;
 function newGame(){A.clear();R={s:[0,0],ball:null,server:0,live:false,over:false,hits:0,cpuErr:0,cpuT:0};setup();serveReady(0)}
 function serveReady(i){R.server=i;R.ball=null;R.live=false;R.hits=0;if(PL[i].cpu)A.after(1100,()=>{if(R&&!R.live&&!R.over)serve(i)})}
 function serve(i){if(R.live||R.over)return;const q=PL[i],off=(q.x-W/2)/(W/2),a=(q.dir>0?Math.PI/2:-Math.PI/2)-off*.35*q.dir,o=PL[1-i],v=245*o.sp;
  R.ball={x:q.x,y:q.y+q.dir*(BR+10),vx:Math.cos(a)*v,vy:Math.sin(a)*v,to:1-i};R.live=true;sfx('tap');aimCpu()}
 function aimCpu(){const c=PL[1];if(!c.cpu||!R.ball)return;R.cpuErr=(Math.random()*2-1)*(1-c.skill)*c.w*.9}
 function point(w){R.s[w]++;R.live=false;R.ball=null;sfx(w===0||mode==='two'?'good':'pop');if(R.s[w]>=GOAL){R.over=true;A.after(700,()=>endGame(w));return}serveReady(1-w)}
 function endGame(w){const sc=`${R.s[0]} – ${R.s[1]}`;
  if(mode==='cpu'&&w===0){p.fpEase=0;save();A.best(R.s[0]-R.s[1]);A.running=false;A.clear();ctx.win(`${L4(FPD.youWin)} ${sc}`,true,()=>{A.running=true;newGame()},'reflexes',{star:false});return}
  if(mode==='cpu'){p.fpEase=Math.min(3,(p.fpEase||0)+1);save()}
  A.finish({graded:false,msg:mode==='cpu'?L4(FPD.cpuWin):L4(FPD.both),extra:`<p style="font-size:22px;font-weight:800;margin:4px 0">${esc(PL[0].name)} ${R.s[0]} – ${R.s[1]} ${esc(PL[1].name)}</p>`,skill:'reflexes',next:newGame})}
 function step(dt){if(!R||R.over)return;
  // paddles ease toward their finger / key target
  PL.forEach((q,i)=>{if(q.cpu){const b=R.ball;let tx=W/2;if(b&&b.vy<0){const t=(q.y+BR-b.y)/b.vy;let x=b.x+b.vx*t;const span=2*(W-2*BR);x=((x-BR)%span+span)%span;x=x>W-2*BR?span-x:x;tx=x+BR+R.cpuErr}else if(!R.live&&R.server===1)tx=W/2;
    const ms=(110+c_skill(q)*260)*dt;q.x+=Math.max(-ms,Math.min(ms,tx-q.x))}
   else{if(q.key)q.tx=Math.max(0,Math.min(W,q.tx+q.key*380*dt));q.x+=(q.tx-q.x)*Math.min(1,dt*22)}
   q.x=Math.max(q.w/2,Math.min(W-q.w/2,q.x))});
  const b=R.ball;if(!b)return;const n=Math.max(1,Math.ceil(Math.hypot(b.vx,b.vy)*dt/4));
  for(let s=0;s<n;s++){b.x+=b.vx*dt/n;b.y+=b.vy*dt/n;
   if(b.x<BR){b.x=BR;b.vx=Math.abs(b.vx)}if(b.x>W-BR){b.x=W-BR;b.vx=-Math.abs(b.vx)}
   for(let i=0;i<2;i++){const q=PL[i];const face=q.y+q.dir*8;// front face of the paddle
    const coming=i===0?b.vy>0:b.vy<0,touch=i===0?(b.y+BR>=face&&b.y<q.y+8):(b.y-BR<=face&&b.y>q.y-8);
    if(coming&&touch&&Math.abs(b.x-q.x)<=q.w/2+BR){const off=Math.max(-1,Math.min(1,(b.x-q.x)/(q.w/2))),a=(i===0?-Math.PI/2:Math.PI/2)+off*.95*(i===0?1:-1),o=PL[1-i];
     R.hits++;const v=Math.min(1.45,1+R.hits*.035)*255*o.sp;b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;b.y=face+q.dir*BR;sfx('tap');burst(parts,b.x,b.y,'#fff6c2',6,90);aimCpu()}}
   if(b.y>H+BR){point(1);return}if(b.y<-BR){point(0);return}}}
 const c_skill=q=>q.skill||.5;
 const txtFlip=(t,x,y,flip,font)=>{g.save();g.translate(x,y);if(flip)g.rotate(Math.PI);g.font=font;g.textAlign='center';g.fillText(t,0,0);g.restore()};
 function draw(dt){
  g.fillStyle='#3d8a5a';g.fillRect(0,0,W,H);const cx0=16,cy0=14,cw=W-32,ch=H-28;g.fillStyle='#2f5fa3';g.fillRect(cx0,cy0,cw,ch);
  const kit=ch/2*7/22;g.fillStyle='#4f7cc0';g.fillRect(cx0,H/2-kit,cw,kit*2);// the “kitchen” (non-volley zone)
  g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(cx0,cy0,cw,ch);g.beginPath();g.moveTo(cx0,H/2-kit);g.lineTo(cx0+cw,H/2-kit);g.moveTo(cx0,H/2+kit);g.lineTo(cx0+cw,H/2+kit);
  g.moveTo(W/2,cy0);g.lineTo(W/2,H/2-kit);g.moveTo(W/2,H/2+kit);g.lineTo(W/2,cy0+ch);g.stroke();
  // net
  g.fillStyle='rgba(20,20,20,.55)';g.fillRect(0,H/2-3,W,6);g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=2;g.beginPath();g.moveTo(0,H/2-3);g.lineTo(W,H/2-3);g.stroke();
  g.fillStyle='rgba(255,255,255,.18)';for(let x=4;x<W;x+=8)g.fillRect(x,H/2-2,1,5);
  if(R){g.fillStyle='rgba(255,255,255,.85)';txtFlip(String(R.s[1]),W-40,H/2-kit/2+14,mode==='two','bold 40px system-ui');txtFlip(String(R.s[0]),W-40,H/2+kit/2+14,false,'bold 40px system-ui');
   g.fillStyle='rgba(255,255,255,.7)';txtFlip(PL[1].name,70,H/2-kit/2+6,mode==='two','bold 14px system-ui');txtFlip(PL[0].name,70,H/2+kit/2+6,false,'bold 14px system-ui')}
  // paddles (pickleball paddle: rounded face + handle)
  PL.forEach((q,i)=>{g.fillStyle=i?'#ffb547':'#ff6f61';g.beginPath();if(g.roundRect)g.roundRect(q.x-q.w/2,q.y-8,q.w,16,8);else g.rect(q.x-q.w/2,q.y-8,q.w,16);g.fill();
   g.fillStyle='rgba(0,0,0,.35)';g.fillRect(q.x-6,q.y+(i?-22:8),12,14)});
  // ball: a ring of evenly spaced holes (never a face-like layout)
  let b=R&&R.ball;if(R&&!R.live&&!R.over){const q=PL[R.server];b={x:q.x,y:q.y+q.dir*(BR+10)};
   if(!q.cpu){g.fillStyle='#fff';txtFlip(L4(FPD.serve),W/2,q.y+q.dir*52,q.dir>0&&mode==='two','bold 16px system-ui')}}
  if(b){g.fillStyle='#e8f24a';g.beginPath();g.arc(b.x,b.y,BR,0,7);g.fill();g.fillStyle='rgba(90,100,20,.6)';for(let k=0;k<6;k++){const a=k*Math.PI/3+.3;g.beginPath();g.arc(b.x+Math.cos(a)*4.2,b.y+Math.sin(a)*4.2,1,0,7);g.fill()}}
  drawParts(g,parts,dt,0)}
 // input: every finger drives the paddle on its own half (top half only in two-player mode)
 const fingers={};
 const who=y=>mode==='two'&&y<H/2?1:0;
 A.cv.onpointerdown=e=>{if(!A.live()||!R)return;const q=A.pos(e),i=who(q.y);fingers[e.pointerId]=i;try{A.cv.setPointerCapture(e.pointerId)}catch(_){}PL[i].tx=q.x;
  if(!R.live&&!R.over&&R.server===i&&!PL[i].cpu)serve(i)};
 A.cv.onpointermove=e=>{if(!A.live())return;const q=A.pos(e);const i=fingers[e.pointerId]!=null?fingers[e.pointerId]:(e.pointerType==='mouse'?who(q.y):null);if(i==null)return;PL[i].tx=q.x};
 A.cv.onpointerup=A.cv.onpointercancel=e=>{delete fingers[e.pointerId]};
 A.key(e=>{if(!A.live()||!R)return;const k=e.key;const map={ArrowLeft:[0,-1],ArrowRight:[0,1],a:[1,-1],A:[1,-1],d:[1,1],D:[1,1]};if(map[k]){const[i,d]=map[k];if(i===1&&mode!=='two')return;PL[i].key=d;e.preventDefault()}
  else if(k===' '||k==='ArrowUp'||k==='w'||k==='W'){const i=k===' '||k==='ArrowUp'?0:1;if(!R.live&&!R.over&&R.server===i&&!PL[i].cpu)serve(i);e.preventDefault()}});
 const ku=e=>{if(!A.cv.isConnected){removeEventListener('keyup',ku);return}if(e.key==='ArrowLeft'||e.key==='ArrowRight')PL[0].key=0;if('aAdD'.includes(e.key))PL[1].key=0};addEventListener('keyup',ku);
 A.goal(L4(FPD.to7));A.setScore(0,'');
 A.extra(`<p class="small muted" style="margin:0">${esc(L4(FPD.fact))}</p>`);
 A.cv._t={R:()=>R,PL};// test hook
 newGame();A.open(mode==='two'?FPD.hint2:FPD.hint1,()=>{});
 A.loop(dt=>{if(A.live())step(dt);if(R)A.setScore(`${R.s[0]}–${R.s[1]}`,'');draw(dt)});
}});
