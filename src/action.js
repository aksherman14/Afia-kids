// ================= ACTION GAMES =================
const SFX={ac:null,on:true,
 tone(f=440,d=.08,type='sine',v=.12,slide=0){if(!this.on)return;try{this.ac=this.ac||new (window.AudioContext||window.webkitAudioContext)();const a=this.ac,o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(40,f+slide),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}};
css('acss',`.arena{position:relative;max-width:var(--mw,520px);margin:0 auto;user-select:none;-webkit-user-select:none}
.arena canvas{display:block;width:100%;border-radius:18px;touch-action:none;background:var(--soft)}
.hud{display:flex;align-items:center;gap:8px;justify-content:space-between;margin-bottom:10px;flex-wrap:wrap}.hud .pill b{font-size:18px}
.ov{position:absolute;inset:0;display:grid;place-items:center;border-radius:18px;background:rgb(27 32 28/.38);z-index:3;cursor:pointer}
.ov .winbox{pointer-events:auto}.ov h3{margin:0 0 4px}
.dpad{display:grid;grid-template-columns:repeat(3,64px);grid-template-rows:repeat(2,56px);gap:6px;justify-content:center;margin-top:12px}
.dpad button{border:0;border-radius:16px;background:var(--pri);color:var(--onpri);font-size:24px}`);
function arena(ctx,{W,H,mw=520,goal,unit,hint}){
 const p=ctx.p;p.best=p.best||{};
 ctx.el.innerHTML=`<div class="hud"><span class="pill">Score <b id="sc">0</b></span><span class="pill">Best <b id="bs">${p.best[ctx.id]||0}</b></span><span class="small muted">Star at ${goal} ${unit}</span><button class="btn sm" id="snd" aria-label="Sound">${SFX.on?'Sound on':'Sound off'}</button></div>
 <div class="arena" style="--mw:${mw}px"><canvas></canvas><div class="ov" id="ov"><div class="winbox"><h3>Tap to start</h3><p class="muted small" style="margin:0">${hint}</p></div></div></div><div id="extra"></div>`;
 $('#snd').onclick=()=>{SFX.on=!SFX.on;$('#snd').textContent=SFX.on?'Sound on':'Sound off'};
 const cv=$('canvas',ctx.el),g=cv.getContext('2d');let dpr=1;
 const fit=()=>{dpr=Math.min(3,window.devicePixelRatio||1);const w=cv.clientWidth||W;cv.width=Math.round(w*dpr);cv.height=Math.round(w*H/W*dpr);cv.style.height=(w*H/W)+'px';g.setTransform(cv.width/W,0,0,cv.height/H,0,0)};
 fit();const ro=new ResizeObserver(fit);ro.observe(cv);
 const A={cv,g,W,H,running:false,
  setScore(s){$('#sc',ctx.el).textContent=s},
  pos(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H}},
  start(fn){$('#ov',ctx.el).onclick=()=>{$('#ov',ctx.el).style.display='none';A.running=true;SFX.tone(660,.06);fn()}},
  loop(step){let last=performance.now();const f=t=>{if(!cv.isConnected){ro.disconnect();return}const dt=Math.min(.04,(t-last)/1000);last=t;if(!document.hidden)step(dt);requestAnimationFrame(f)};requestAnimationFrame(f)},
  end(score,restart){A.running=false;const best=Math.max(p.best[ctx.id]||0,score),nb=score>(p.best[ctx.id]||0)&&score>0;p.best[ctx.id]=best;$('#bs',ctx.el).textContent=best;
   const got=score>=goal;logTask(p,ctx.id,{first:got,star:got,skill:'reflexes'});
   const ov=$('#ov',ctx.el);ov.style.display='';ov.onclick=null;
   ov.innerHTML=`<div class="winbox">${got?STAR:''}<p class="wt">${nb?'New best!':got?'Great game!':'Game over'}</p><p style="margin:0 0 4px;font-size:20px;font-weight:800">${score} ${unit}</p><p class="muted small">${got?'+1 star':`Reach ${goal} ${unit} for a star`}</p><button class="btn pri">Play again</button></div>`;
   $('button',ov).onclick=e=>{e.stopPropagation();ov.style.display='none';A.running=true;restart()}}};
 return A;
}
const burst=(arr,x,y,col,n=14,sp=160)=>{for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=sp*(.4+Math.random()*.8);arr.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.6+Math.random()*.4,col,r:2+Math.random()*3})}};
function drawParts(g,parts,dt,grav=300){for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.life-=dt;if(q.life<=0){parts.splice(i,1);continue}q.vy+=grav*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;g.globalAlpha=Math.min(1,q.life*1.6);g.fillStyle=q.col;g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill()}g.globalAlpha=1}
const AG=(id,o)=>ACT[id]={kind:'game',subj:'Action',...o};

// ---------- Snake ----------
AG('snake',{title:'Snake',desc:'Steer the snake to the apples. Don’t hit the walls or your own tail!',run(ctx){
 const N=16,C=25,A=arena(ctx,{W:N*C,H:N*C,mw:460,goal:12,unit:'apples',hint:'Swipe, use the arrows below, or the arrow keys.'});const g=A.g;
 $('#extra',ctx.el).innerHTML=`<div class="dpad"><span></span><button data-k="0,-1" aria-label="up">↑</button><span></span><button data-k="-1,0" aria-label="left">←</button><button data-k="0,1" aria-label="down">↓</button><button data-k="1,0" aria-label="right">→</button></div>`;
 let S2,parts=[],shake=0;
 function reset(){S2={body:[[7,8],[6,8],[5,8]],prev:null,dir:[1,0],q:[],acc:0,int:.16,score:0,food:null,gold:null,dead:false,grow:0,pop:[]};S2.prev=S2.body.map(c=>[...c]);place();A.setScore(0)}
 const free=()=>{for(let k=0;k<400;k++){const c=[rnd(0,N-1),rnd(0,N-1)];if(!S2.body.some(b=>b[0]===c[0]&&b[1]===c[1])&&!(S2.food&&S2.food[0]===c[0]&&S2.food[1]===c[1]))return c}return[0,0]};
 const place=()=>{S2.food=free();if(Math.random()<.18&&!S2.gold)S2.gold={c:free(),t:6}};
 const turn=d=>{if(!A.running)return;const last=S2.q.length?S2.q[S2.q.length-1]:S2.dir;if(d[0]===-last[0]&&d[1]===-last[1]||d[0]===last[0]&&d[1]===last[1])return;if(S2.q.length<3)S2.q.push(d)};
 const keyH=e=>{if(!A.cv.isConnected){removeEventListener('keydown',keyH);return}const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]}[e.key];if(m&&A.running){e.preventDefault();turn(m)}};
 addEventListener('keydown',keyH);
 $$('.dpad button',ctx.el).forEach(b=>b.onpointerdown=e=>{e.preventDefault();turn(b.dataset.k.split(',').map(Number))});
 let sw=null;A.cv.onpointerdown=e=>{sw=A.pos(e)};A.cv.onpointermove=e=>{if(!sw)return;const q=A.pos(e),dx=q.x-sw.x,dy=q.y-sw.y;if(Math.hypot(dx,dy)>22){turn(Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)]);sw=q}};A.cv.onpointerup=()=>sw=null;
 function step(){if(S2.q.length)S2.dir=S2.q.shift();const h=S2.body[0],n=[h[0]+S2.dir[0],h[1]+S2.dir[1]];
  S2.prev=S2.body.map(c=>[...c]);
  if(n[0]<0||n[1]<0||n[0]>=N||n[1]>=N||S2.body.slice(0,-1).some(b=>b[0]===n[0]&&b[1]===n[1])){S2.dead=true;shake=.35;SFX.tone(180,.35,'sawtooth',.12,-120);burst(parts,(h[0]+.5)*C,(h[1]+.5)*C,'#B0413E',24);setTimeout(()=>A.end(S2.score,()=>{reset()}),650);return}
  S2.body.unshift(n);
  const eat=(c,pts,col)=>{S2.score+=pts;S2.grow+=pts;A.setScore(S2.score);burst(parts,(c[0]+.5)*C,(c[1]+.5)*C,col,16);S2.pop.push({x:(c[0]+.5)*C,y:c[1]*C,t:.8,s:'+'+pts});SFX.tone(520+S2.score*12,.09,'triangle',.14,200)};
  if(n[0]===S2.food[0]&&n[1]===S2.food[1]){eat(n,1,'#C0392B');place();S2.int=Math.max(.075,S2.int-.004)}
  else if(S2.gold&&n[0]===S2.gold.c[0]&&n[1]===S2.gold.c[1]){eat(n,3,'#D9A441');S2.gold=null}
  if(S2.grow>0)S2.grow--;else S2.body.pop();
  if(S2.prev.length<S2.body.length)S2.prev.push([...S2.prev[S2.prev.length-1]])}
 function draw(dt){const t=S2.dead?1:Math.min(1,S2.acc/S2.int);g.save();if(shake>0){shake-=dt;g.translate((Math.random()-.5)*10*shake,(Math.random()-.5)*10*shake)}
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){g.fillStyle=(x+y)%2?'#E6DCC5':'#EEE5D1';g.fillRect(x*C,y*C,C,C)}
  // food
  const f=S2.food,bob=Math.sin(performance.now()/220)*1.5;g.fillStyle='#C0392B';g.beginPath();g.arc((f[0]+.5)*C,(f[1]+.55)*C+bob,C*.36,0,7);g.fill();g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.arc((f[0]+.38)*C,(f[1]+.42)*C+bob,C*.1,0,7);g.fill();g.fillStyle='#5B8A57';g.beginPath();g.ellipse((f[0]+.62)*C,(f[1]+.16)*C+bob,C*.16,C*.08,-.6,0,7);g.fill();
  if(S2.gold){S2.gold.t-=dt;if(S2.gold.t<=0)S2.gold=null;else{const c=S2.gold.c,pul=1+Math.sin(performance.now()/120)*.08;g.save();g.translate((c[0]+.5)*C,(c[1]+.5)*C);g.scale(pul,pul);g.fillStyle='#D9A441';g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?C*.18:C*.42;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill();g.restore()}}
  // snake: smooth interpolated tube
  const pts=S2.body.map((c,i)=>{const pv=S2.prev[i]||c;return[(pv[0]+(c[0]-pv[0])*t+.5)*C,(pv[1]+(c[1]-pv[1])*t+.5)*C]});
  g.lineCap='round';g.lineJoin='round';
  g.strokeStyle='#26302A';g.lineWidth=C*.82;g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke();
  g.strokeStyle='#4E6B52';g.lineWidth=C*.68;g.stroke();
  g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=C*.2;g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0]-2,q[1]-3):g.moveTo(q[0]-2,q[1]-3));g.stroke();
  const[hx,hy]=pts[0],d=S2.dir;g.fillStyle='#4E6B52';g.beginPath();g.arc(hx,hy,C*.44,0,7);g.fill();
  for(const s of[-1,1]){const ex=hx+d[0]*C*.12+(-d[1])*s*C*.2,ey=hy+d[1]*C*.12+d[0]*s*C*.2;g.fillStyle='#fff';g.beginPath();g.arc(ex,ey,C*.13,0,7);g.fill();g.fillStyle='#1B201C';g.beginPath();g.arc(ex+d[0]*2.5,ey+d[1]*2.5,C*.07,0,7);g.fill()}
  drawParts(g,parts,dt,200);
  for(let i=S2.pop.length-1;i>=0;i--){const q=S2.pop[i];q.t-=dt;if(q.t<=0){S2.pop.splice(i,1);continue}g.globalAlpha=Math.min(1,q.t*2);g.fillStyle='#313B33';g.font='800 18px Nunito Sans, sans-serif';g.textAlign='center';g.fillText(q.s,q.x,q.y-(.8-q.t)*30);g.globalAlpha=1}
  g.restore()}
 reset();
 A.loop(dt=>{if(A.running&&!S2.dead){S2.acc+=dt;while(S2.acc>=S2.int&&!S2.dead){S2.acc-=S2.int;step()}}draw(dt)});
 A.start(()=>{});
}});

// ---------- Archery ----------
AG('archery',{title:'Archery',desc:'Pull back, aim for the gold and mind the wind. Six arrows a round.',run(ctx){
 const W=480,H=320,A=arena(ctx,{W,H,mw:620,goal:36,unit:'points',hint:'Drag back anywhere to pull the bow, then let go to shoot.'});const g=A.g;
 const BX=62,BY=208,GR=262;let R,parts=[],aim=null,arrow=null,stuck=[],pops=[],clouds=[...Array(4)].map(()=>({x:rnd(0,W),y:rnd(20,90),s:.6+Math.random()*.8}));
 const level=()=>ctx.L;
 function newTarget(){const L=level();R.t={x:rnd(300,430),y:rnd(120,200),r:32,base:0,ph:Math.random()*6,move:L>=1&&R.n>=2?18+L*10:0};R.t.base=R.t.y;R.wind=R.n>=2?+(Math.random()*2-1).toFixed(1)*(L>=1?1:.5):0;stuck=[]}
 function reset(){R={n:0,score:0,over:false,msg:null};newTarget();A.setScore(0)}
 const toLocal=e=>A.pos(e);
 A.cv.onpointerdown=e=>{if(!A.running||arrow||R.over)return;A.cv.setPointerCapture(e.pointerId);aim={s:toLocal(e),c:toLocal(e)}};
 A.cv.onpointermove=e=>{if(aim)aim.c=toLocal(e)};
 A.cv.onpointerup=e=>{if(!aim)return;const{ang,pow}=aimVals();aim=null;if(pow<.12)return;const v=270+pow*430;arrow={x:BX,y:BY,vx:Math.cos(ang)*v,vy:-Math.sin(ang)*v,trail:[]};SFX.tone(220,.12,'triangle',.18,380)};
 function aimVals(){const dx=aim.s.x-aim.c.x,dy=aim.s.y-aim.c.y;let ang=Math.atan2(-dy,dx);ang=Math.max(-.6,Math.min(1.35,ang));const pow=Math.min(1,Math.hypot(dx,dy)/140);return{ang,pow}}
 const GRAV=420;
 function shotDone(pts){R.n++;R.score+=pts;A.setScore(R.score);if(R.n>=6){R.over=true;setTimeout(()=>A.end(R.score,()=>{reset()}),900)}else setTimeout(()=>{if(!R.over)newTarget()},900)}
 function update(dt){const t=R.t;if(t.move){t.ph+=dt*1.6;t.y=t.base+Math.sin(t.ph)*t.move}
  clouds.forEach(c=>{c.x+=(8+R.wind*25)*c.s*dt;if(c.x>W+60)c.x=-60;if(c.x<-60)c.x=W+60});
  if(arrow){const a=arrow;a.trail.push([a.x,a.y]);if(a.trail.length>10)a.trail.shift();a.vy+=GRAV*dt;a.vx+=R.wind*70*dt;const nx=a.x+a.vx*dt,ny=a.y+a.vy*dt;
   if(a.x<t.x-4&&nx>=t.x-4){const k=(t.x-4-a.x)/(nx-a.x),hy=a.y+(ny-a.y)*k;const d=Math.abs(hy-t.y);if(d<=t.r){const ring=Math.max(1,10-Math.floor(d/t.r*10));stuck.push({dy:hy-t.y,ang:Math.atan2(a.vy,a.vx),wob:.4});pops.push({x:t.x,y:hy-14,t:1,s:ring===10?'BULLSEYE +10':'+'+ring});burst(parts,t.x,hy,ring>=9?'#D9A441':'#fff',ring>=9?26:12);SFX.tone(ring>=9?880:520,.15,'square',.08,ring>=9?400:0);arrow=null;shotDone(ring);return}}
   a.x=nx;a.y=ny;if(a.y>GR||a.x>W+30||a.x<-30){if(a.y>GR){stuck.push({ground:true,x:a.x,ang:Math.atan2(a.vy,a.vx)});burst(parts,a.x,GR,'#A8874F',8,80)}pops.push({x:Math.min(W-40,Math.max(40,a.x)),y:Math.min(GR-20,Math.max(40,a.y)),t:1,s:'Miss'});SFX.tone(160,.15,'sine',.1);arrow=null;shotDone(0)}}}
 function drawArrow(x,y,ang,len=46){g.save();g.translate(x,y);g.rotate(ang);g.strokeStyle='#6B4A2B';g.lineWidth=3;g.beginPath();g.moveTo(-len,0);g.lineTo(0,0);g.stroke();g.fillStyle='#4A4F55';g.beginPath();g.moveTo(4,0);g.lineTo(-6,-4);g.lineTo(-6,4);g.fill();g.fillStyle='#B0413E';g.beginPath();g.moveTo(-len,0);g.lineTo(-len-8,-6);g.lineTo(-len+6,0);g.lineTo(-len-8,6);g.fill();g.restore()}
 function draw(dt){const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#DCE7E4');sky.addColorStop(1,'#F6EFE0');g.fillStyle=sky;g.fillRect(0,0,W,H);
  g.fillStyle='rgba(255,255,255,.85)';clouds.forEach(c=>{g.beginPath();g.ellipse(c.x,c.y,34*c.s,12*c.s,0,0,7);g.ellipse(c.x+18*c.s,c.y-8*c.s,20*c.s,12*c.s,0,0,7);g.fill()});
  g.fillStyle='#B9C4AE';g.beginPath();g.moveTo(0,GR);for(let x=0;x<=W;x+=20)g.lineTo(x,GR-40-Math.sin(x/70)*18-Math.sin(x/23)*6);g.lineTo(W,GR);g.fill();
  g.fillStyle='#7C8A6E';g.fillRect(0,GR,W,H-GR);g.fillStyle='#6E7C61';for(let x=0;x<W;x+=14)g.fillRect(x,GR,6,3);
  // target
  const t=R.t;g.strokeStyle='#6B4A2B';g.lineWidth=5;g.beginPath();g.moveTo(t.x-14,GR);g.lineTo(t.x,t.y+10);g.lineTo(t.x+14,GR);g.stroke();
  const rings=['#F3F0E8','#F3F0E8','#2B2F33','#2B2F33','#3F73B5','#3F73B5','#C0392B','#C0392B','#E2B33C','#E2B33C'];for(let i=0;i<10;i++){g.fillStyle=rings[i];g.beginPath();g.ellipse(t.x,t.y,t.r*(1-i/10)*.38,t.r*(1-i/10),0,0,7);g.fill()}
  g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;g.beginPath();g.ellipse(t.x,t.y,t.r*.38,t.r,0,0,7);g.stroke();
  stuck.forEach(s=>{if(s.ground){drawArrow(s.x,GR+2,s.ang,40);return}s.wob=Math.max(0,s.wob-dt);drawArrow(t.x-2,t.y+s.dy,s.ang+Math.sin(performance.now()/40)*s.wob*.25,40)});
  // bow & aim
  let ang=.25,pow=0;if(aim){({ang,pow}=aimVals())}
  if(aim){const v=270+pow*430;let x=BX,y=BY,vx=Math.cos(ang)*v,vy=-Math.sin(ang)*v;g.fillStyle='rgba(49,59,51,.45)';const n=level()===0?16:level()===1?10:6;for(let i=0;i<n;i++){for(let k=0;k<4;k++){vy+=GRAV/240;vx+=R.wind*70/240;x+=vx/240;y+=vy/240}g.beginPath();g.arc(x,y,3-i*.12,0,7);g.fill()}}
  g.save();g.translate(BX,BY);g.rotate(-ang);g.strokeStyle='#6B4A2B';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(0,0,34,-1.25,1.25);g.stroke();
  const pull=-pow*26;g.strokeStyle='#ddd';g.lineWidth=1.5;g.beginPath();g.moveTo(Math.cos(-1.25)*34,Math.sin(-1.25)*34);g.lineTo(pull,0);g.lineTo(Math.cos(1.25)*34,Math.sin(1.25)*34);g.stroke();g.restore();
  if(!arrow&&!R.over)drawArrow(BX+Math.cos(ang)*(14+pow*-26),BY-Math.sin(ang)*(14+pow*-26),-ang,46);
  if(arrow){g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=2;g.beginPath();arrow.trail.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke();drawArrow(arrow.x,arrow.y,Math.atan2(arrow.vy,arrow.vx))}
  // HUD in canvas
  g.fillStyle='rgba(27,32,28,.72)';g.beginPath();g.roundRect?g.roundRect(10,10,150,30,15):g.rect(10,10,150,30);g.fill();g.fillStyle='#fff';g.font='800 14px Nunito Sans, sans-serif';g.textAlign='left';g.fillText(`Arrow ${Math.min(R.n+1,6)} of 6`,24,30);
  if(R.wind){g.fillStyle='rgba(27,32,28,.72)';g.beginPath();g.roundRect?g.roundRect(W-160,10,150,30,15):g.rect(W-160,10,150,30);g.fill();g.fillStyle='#fff';g.fillText(`Wind ${R.wind>0?'→':'←'} ${Math.abs(R.wind)}`,W-146,30)}
  drawParts(g,parts,dt,260);
  for(let i=pops.length-1;i>=0;i--){const q=pops[i];q.t-=dt;if(q.t<=0){pops.splice(i,1);continue}g.globalAlpha=Math.min(1,q.t*2);g.fillStyle=q.s.startsWith('B')?'#B07A12':'#313B33';g.font='900 20px Nunito Sans, sans-serif';g.textAlign='center';g.fillText(q.s,q.x,q.y-(1-q.t)*26);g.globalAlpha=1}}
 reset();A.loop(dt=>{if(A.running)update(dt);draw(dt)});A.start(()=>{});
}});

// ---------- Tower Stack (isometric) ----------
AG('stack',{title:'Tower Stack',desc:'Tap to drop each sliding block. Line them up perfectly to keep your tower wide.',run(ctx){
 const W=400,H=540,A=arena(ctx,{W,H,mw:420,goal:15,unit:'blocks',hint:'Tap anywhere to drop the moving block.'});const g=A.g;
 const BH=20,SZ=120,COS=.866,SIN=.5;let T,parts=[],fall=[],rings=[];
 const col=(i,sh=0)=>{const h=(38+i*7)%360;const hh=h<180?38+h*.55:38+(360-h)*.55;return `hsl(${hh},${30+(i%5)*3}%,${58+sh}%)`};
 function reset(){T={t0:performance.now(),blocks:[{x:0,z:0,w:SZ,d:SZ}],cur:null,axis:'x',dir:1,speed:150,cam:0,combo:0,over:false,score:0};spawn();A.setScore(0);fall=[];rings=[]}
 function spawn(){const top=T.blocks[T.blocks.length-1];T.axis=T.blocks.length%2?'x':'z';T.cur={...top,[T.axis]:-170};T.dir=1;T.speed=Math.min(330,150+T.blocks.length*6)}
 const proj=(x,z,y)=>[W/2+(x-z)*COS,330+(x+z)*SIN-y+T.cam];
 function box(b,i,y,alpha=1,hh=BH){const x0=b.x-b.w/2,x1=b.x+b.w/2,z0=b.z-b.d/2,z1=b.z+b.d/2,yt=y+hh;g.globalAlpha=alpha;
  const P=(x,z,yy)=>proj(x,z,yy);const poly=(pts,f)=>{g.fillStyle=f;g.beginPath();pts.forEach((q,k)=>k?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()};
  poly([P(x0,z1,yt),P(x1,z1,yt),P(x1,z1,y),P(x0,z1,y)],col(i,-12));poly([P(x1,z0,yt),P(x1,z1,yt),P(x1,z1,y),P(x1,z0,y)],col(i,-22));poly([P(x0,z0,yt),P(x1,z0,yt),P(x1,z1,yt),P(x0,z1,yt)],col(i,6));g.globalAlpha=1}
 function drop(){if(!A.running||T.over||performance.now()-T.t0<250)return;const top=T.blocks[T.blocks.length-1],c=T.cur,ax=T.axis,sz=ax==='x'?'w':'d';const delta=c[ax]-top[ax],ov=top[sz]-Math.abs(delta);
  if(ov<=0){T.over=true;fall.push({b:{...c},i:T.blocks.length,y:T.blocks.length*BH,vy:0,a:1});SFX.tone(150,.4,'sawtooth',.1,-90);setTimeout(()=>A.end(T.score,()=>reset()),900);return}
  if(Math.abs(delta)<5){c[ax]=top[ax];T.combo++;rings.push({b:{...c},y:T.blocks.length*BH,t:.6});SFX.tone(440*Math.pow(1.06,Math.min(T.combo,12)),.15,'triangle',.14);if(T.combo>=3&&c[sz]<SZ){c[sz]=Math.min(SZ,c[sz]+8)}}
  else{T.combo=0;const nb={...c};nb[sz]=ov;nb[ax]=top[ax]+delta/2;const piece={...c};piece[sz]=Math.abs(delta);piece[ax]=delta>0?nb[ax]+ov/2+Math.abs(delta)/2:nb[ax]-ov/2-Math.abs(delta)/2;fall.push({b:piece,i:T.blocks.length,y:T.blocks.length*BH,vy:0,a:1});T.cur=nb;SFX.tone(300,.08,'square',.06)}
  T.blocks.push({...T.cur});T.score++;A.setScore(T.score);spawn()}
 A.cv.onpointerdown=e=>{e.preventDefault();drop()};
 const keyH=e=>{if(!A.cv.isConnected){removeEventListener('keydown',keyH);return}if(e.code==='Space'&&A.running){e.preventDefault();drop()}};addEventListener('keydown',keyH);
 function update(dt){if(!T.over){const c=T.cur;c[T.axis]+=T.dir*T.speed*dt;if(c[T.axis]>170)T.dir=-1;if(c[T.axis]<-170)T.dir=1}
  const want=Math.max(0,T.blocks.length*BH-140);T.cam+=(want-T.cam)*Math.min(1,dt*4);
  fall.forEach(f=>{f.vy+=900*dt;f.y-=f.vy*dt;f.a-=dt*.8});fall=fall.filter(f=>f.a>0)}
 function draw(dt){const h=T.blocks.length;const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,`hsl(${(40+h*5)%360},${28+Math.min(20,h)}%,${88-Math.min(18,h*.6)}%)`);bg.addColorStop(1,'#F6EFE0');g.fillStyle=bg;g.fillRect(0,0,W,H);
  box(T.blocks[0],0,-300,1,300);
  const start=Math.max(0,h-40);for(let i=start;i<h;i++)box(T.blocks[i],i,i*BH);
  fall.forEach(f=>box(f.b,f.i,f.y,Math.max(0,f.a)));
  if(!T.over)box(T.cur,h,h*BH);
  rings.forEach(r=>{r.t-=dt;const b=r.b,gr=(.6-r.t)*40,x0=b.x-b.w/2-gr,x1=b.x+b.w/2+gr,z0=b.z-b.d/2-gr,z1=b.z+b.d/2+gr,y=r.y+BH;g.strokeStyle=`rgba(255,255,255,${Math.max(0,r.t*1.6)})`;g.lineWidth=3;g.beginPath();[[x0,z0],[x1,z0],[x1,z1],[x0,z1]].forEach((q,k)=>{const p=proj(q[0],q[1],y);k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath();g.stroke()});rings=rings.filter(r=>r.t>0);
  g.fillStyle='rgba(49,59,51,.85)';g.font='800 64px "Cormorant Garamond", Georgia, serif';g.textAlign='center';g.fillText(T.score,W/2,90);
  if(T.combo>=2){g.font='800 16px Nunito Sans, sans-serif';g.fillStyle='#9C7B45';g.fillText(`Perfect ×${T.combo}`,W/2,116)}}
 reset();A.loop(dt=>{if(A.running)update(dt);draw(dt)});A.start(()=>{});
}});

// ---------- Fruit Merge ----------
AG('merge',{title:'Fruit Merge',desc:'Drop fruits into the basket. Two of the same merge into a bigger fruit!',run(ctx){
 const W=380,H=600,A=arena(ctx,{W,H,mw:400,goal:400,unit:'points',hint:'Move your finger to aim, lift to drop. Don’t let fruit stay above the line.'});const g=A.g;
 const TIERS=[['🍒',13,'#E25A5A'],['🍓',17,'#F06C6C'],['🍇',22,'#9B6BC2'],['🍊',27,'#F29C38'],['🍑',33,'#F4A88A'],['🍎',39,'#D64545'],['🍐',46,'#B9C95B'],['🥭',54,'#F2B740'],['🍍',62,'#E8C547'],['🍈',72,'#A9D47F'],['🍉',84,'#5FA65A']];
 const L0=22,R0=W-22,FL=H-20,LINE=128;let F,parts=[],pops=[],px=W/2,aiming=false;
 function reset(){F={b:[],next:rnd(0,2),cur:rnd(0,2),cool:0,score:0,danger:0,over:false};A.setScore(0)}
 A.cv.onpointerdown=e=>{if(!A.running)return;aiming=true;px=A.pos(e).x};A.cv.onpointermove=e=>{px=A.pos(e).x};
 A.cv.onpointerup=e=>{if(!A.running||F.over||!aiming)return;aiming=false;dropF()};
 function dropF(){if(F.cool>0)return;const t=F.cur,r=TIERS[t][1];const x=Math.max(L0+r,Math.min(R0-r,px));F.b.push({x,y:70,px:x,py:68,r,t,age:0});F.cur=F.next;F.next=rnd(0,Math.min(4,1+Math.floor(F.score/150)));F.cool=.45;SFX.tone(330,.05,'sine',.1)}
 function phys(dt){const G=1500,b=F.b;const sub=4,h=dt/sub;
  for(let s=0;s<sub;s++){
   for(const o of b){const vx=(o.x-o.px)*.995,vy=(o.y-o.py)*.995;o.px=o.x;o.py=o.y;o.x+=vx;o.y+=vy+G*h*h}
   for(let it=0;it<3;it++){
    for(let i=0;i<b.length;i++){const o=b[i];for(let j=i+1;j<b.length;j++){const q=b[j];const dx=q.x-o.x,dy=q.y-o.y,rr=o.r+q.r,d2=dx*dx+dy*dy;if(d2<rr*rr&&d2>.0001){const d=Math.sqrt(d2);
      if(o.t===q.t&&!o.dead&&!q.dead){merge(o,q);continue}
      const ov=(rr-d)/d*.5,mo=o.r*o.r,mq=q.r*q.r,ms=mo+mq;o.x-=dx*ov*(mq/ms)*2;o.y-=dy*ov*(mq/ms)*2;q.x+=dx*ov*(mo/ms)*2;q.y+=dy*ov*(mo/ms)*2}}}
    for(const o of b){if(o.x-o.r<L0){o.x=L0+o.r}if(o.x+o.r>R0){o.x=R0-o.r}if(o.y+o.r>FL){o.y=FL-o.r;o.px=o.x-(o.x-o.px)*.8}}}
   F.b=F.b.filter(o=>!o.dead);}
 }
 function merge(o,q){o.dead=q.dead=true;const t=o.t+1,x=(o.x+q.x)/2,y=(o.y+q.y)/2;const pts=(t+1)*(t+2)/2;
  if(t<TIERS.length){F.b.push({x,y,px:x,py:y,r:TIERS[t][1],t,age:1,pop:1})}else{F.score+=100}
  F.score+=pts;A.setScore(F.score);burst(parts,x,y,TIERS[Math.min(t,TIERS.length-1)][2],18,180);pops.push({x,y,t:.8,s:'+'+pts});SFX.tone(380+t*70,.12,'triangle',.14,120)}
 function update(dt){F.cool-=dt;phys(dt);F.b.forEach(o=>{o.age+=dt;if(o.pop)o.pop=Math.max(0,o.pop-dt*4)});
  const high=F.b.some(o=>o.age>1.2&&o.y-o.r<LINE);F.danger=high?F.danger+dt:Math.max(0,F.danger-dt*2);
  if(F.danger>2.2&&!F.over){F.over=true;SFX.tone(160,.5,'sawtooth',.1,-80);setTimeout(()=>A.end(F.score,()=>reset()),600)}}
 function fruit(x,y,t,sc=1){const[e,r,c]=TIERS[t];const rr=r*sc;g.fillStyle=c;g.beginPath();g.arc(x,y,rr,0,7);g.fill();g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.arc(x-rr*.3,y-rr*.35,rr*.35,0,7);g.fill();g.font=`${Math.round(rr*1.25)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(e,x,y+rr*.06);g.textBaseline='alphabetic'}
 function draw(dt){g.fillStyle='#F4EDDD';g.fillRect(0,0,W,H);
  // basket
  g.fillStyle='#EADCC0';g.fillRect(L0,LINE-30,R0-L0,FL-LINE+30);g.fillStyle='#B98E58';g.fillRect(L0-10,LINE-30,10,FL-LINE+40);g.fillRect(R0,LINE-30,10,FL-LINE+40);g.fillRect(L0-10,FL,R0-L0+20,12);
  g.strokeStyle=F.danger>0?`rgba(176,65,62,${.4+Math.sin(performance.now()/90)*.3})`:'rgba(176,65,62,.35)';g.setLineDash([8,8]);g.lineWidth=2;g.beginPath();g.moveTo(L0,LINE);g.lineTo(R0,LINE);g.stroke();g.setLineDash([]);
  // aim
  if(!F.over){const r=TIERS[F.cur][1],x=Math.max(L0+r,Math.min(R0-r,px));g.strokeStyle='rgba(49,59,51,.18)';g.lineWidth=2;g.beginPath();g.moveTo(x,70);g.lineTo(x,FL);g.stroke();if(F.cool<=0)fruit(x,70,F.cur)}
  F.b.forEach(o=>fruit(o.x,o.y,o.t,1+(o.pop||0)*.25));
  g.fillStyle='rgba(27,32,28,.7)';g.beginPath();g.roundRect?g.roundRect(W-84,12,72,40,14):g.rect(W-84,12,72,40);g.fill();g.fillStyle='#fff';g.font='800 12px Nunito Sans, sans-serif';g.textAlign='left';g.fillText('Next',W-76,37);fruit(W-30,32,F.next,.8);
  drawParts(g,parts,dt,260);
  for(let i=pops.length-1;i>=0;i--){const q=pops[i];q.t-=dt;if(q.t<=0){pops.splice(i,1);continue}g.globalAlpha=Math.min(1,q.t*2);g.fillStyle='#313B33';g.font='900 18px Nunito Sans, sans-serif';g.textAlign='center';g.fillText(q.s,q.x,q.y-(.8-q.t)*40);g.globalAlpha=1}}
 reset();A.loop(dt=>{if(A.running&&!F.over)update(dt);draw(dt)});A.start(()=>{});
}});
