// ===== Red Lantern, Green Lantern (Action, 4–10) — Go/No-Go self-control game =====
// One lantern lights up at a time: tap when the rule says GO, hold still when it says FREEZE.
// Level path (tier of ctx.lvl): colour → colour + shape → colour + opposite day → mixed rule switching, with a shorter window.
// Gentle (under 8): longer window, no "bad" sound, no score loss. Lanterns are drawn objects (no faces). Sound: sfx() only.
const REDLANTERN_T={
 colour:{en:'Tap GREEN. Freeze on RED!',uz:'YASHILni bosing. QIZILda qotib qoling!',ru:'Жми на ЗЕЛЁНЫЙ. Замри на КРАСНОМ!',ar:'اضغط على الأخضر. وتجمّد عند الأحمر!'},
 shape:{en:'Tap ROUND lanterns. Freeze on TALL ones!',uz:'DUMALOQ chiroqni bosing. UZUNida qotib qoling!',ru:'Жми на КРУГЛЫЕ фонари. Замри на ВЫСОКИХ!',ar:'اضغط على الفانوس المستدير. وتجمّد عند الطويل!'},
 opposite:{en:'Opposite day! Tap RED. Freeze on GREEN!',uz:'Teskari kun! QIZILni bosing. YASHILda qotib qoling!',ru:'Наоборот! Жми на КРАСНЫЙ. Замри на ЗЕЛЁНОМ!',ar:'يوم العكس! اضغط على الأحمر. وتجمّد عند الأخضر!'},
 newRule:{en:'New rule',uz:'Yangi qoida',ru:'Новое правило',ar:'قاعدة جديدة'},
 tap:{en:'TAP',uz:'BOS',ru:'ЖМИ',ar:'اضغط'},freeze:{en:'FREEZE',uz:'QOT',ru:'ЗАМРИ',ar:'تجمّد'},
 held:{en:'Well held!',uz:'Barakalla, qotdingiz!',ru:'Молодец, замер!',ar:'أحسنت التوقف!'},
 good:{en:'Yes!',uz:'Ha!',ru:'Да!',ar:'نعم!'},
 oops:{en:'Oops, that one was FREEZE',uz:'Voy, bunisida qotish kerak edi',ru:'Ой, тут надо было замереть',ar:'أوه، هذا كان للتجمّد'},
 slow:{en:'That one was TAP',uz:'Bunisini bosish kerak edi',ru:'Тут надо было нажать',ar:'هذا كان للضغط'},
 how:{en:'Tap the big button (or anywhere) when the rule says TAP. Hold still when it says FREEZE. Watch for rule changes!',uz:'Qoida BOS desa katta tugmani (yoki istalgan joyni) bosing. QOT desa qimirlamang. Qoida oʻzgarishiga qarang!',ru:'Жми большую кнопку (или куда угодно), когда правило говорит ЖМИ. Замри, когда оно говорит ЗАМРИ. Следи за сменой правил!',ar:'اضغط الزر الكبير (أو أي مكان) عندما تقول القاعدة «اضغط»، وتوقّف عندما تقول «تجمّد». انتبه لتغيّر القاعدة!'},
 unit:{en:'right',uz:'toʻgʻri',ru:'верных',ar:'صحيحة'},
 read:{en:'Read the rule',uz:'Qoidani oʻqi',ru:'Прочитай правило',ar:'اقرأ القاعدة'}};
const redlantern_t=k=>L4(REDLANTERN_T[k]);
css('redlanterncss',`.rlx{display:grid;gap:8px;margin-top:10px;justify-items:center}
.rlx .rltap{width:min(100%,360px);min-height:84px;border:0;border-radius:24px;background:var(--pri);color:var(--onpri);font:inherit;font-size:26px;font-weight:900;letter-spacing:.04em;cursor:pointer;touch-action:manipulation}
.rlx .rltap:active{transform:scale(.98)}`);
AG('redlantern',{title:'Red Lantern, Green Lantern',desc:'Tap on green, freeze on red! Then the rule changes: shapes, and opposite day. Trains focus and self-control.',
 t4:{uz:'Qizil chiroq, yashil chiroq',ru:'Красный фонарь, зелёный фонарь',ar:'فانوس أحمر، فانوس أخضر'},
 d4:{uz:'Yashilda bosing, qizilda qotib qoling! Keyin qoida oʻzgaradi: shakllar va teskari kun. Diqqat va oʻzini tutishni mashq qiladi.',ru:'Жми на зелёный, замри на красном! Потом правило меняется: формы и «наоборот». Тренирует внимание и самоконтроль.',ar:'اضغط على الأخضر وتجمّد عند الأحمر! ثم تتغيّر القاعدة: أشكال، ويوم العكس. ينمّي الانتباه وضبط النفس.'},
 ages:[4,10],run(ctx){
 const p=ctx.p,W=420,H=520,N=20,gentle=!!ctx.gentle,little=(p.age||6)<=5;
 const goal=gentle?14:16;
 const A=arena(ctx,{W,H,mw:460,goal,unit:redlantern_t('unit'),hint:L4h(REDLANTERN_T.how)});const g=A.g; {const MW=460,ar=$('.arena',ctx.el),fh=()=>{if(ar)ar.style.setProperty('--mw',Math.round(Math.max(300,Math.min(MW,(innerHeight-250)*W/H)))+'px')};fh();addEventListener('resize',function rz(){if(!ctx.el.isConnected||!ar.isConnected){removeEventListener('resize',rz);return}fh()})}
 const ex=$('#extra',ctx.el);
 ex.innerHTML=`<div class="rlx"><button class="rltap" id="rltap">${esc(redlantern_t('tap'))}</button><button class="say" id="rlsay">${typeof SPK!=='undefined'?SPK:''}<span class="lbl">${esc(redlantern_t('read'))}</span></button></div>`;
 const R={plan:[],i:0,rule:'colour',ph:'idle',tm:0,stim:null,tapped:false,score:0,res:[],fb:null,parts:[],shake:0,t:0};
 const isGo=(s,rule)=>rule==='shape'?s.shape==='round':rule==='opposite'?s.col==='red':s.col==='green';
 const win=()=>{const lv=ctx.lvl||1;let w=Math.max(.85,1.75-(lv-1)*.03);if(gentle)w+=.35;if(little)w+=.35;return w};
 function makePlan(){const T=tier(ctx,4);let blocks;
  if(T===0)blocks=[['colour',N]];else if(T===1)blocks=[['colour',8],['shape',12]];else if(T===2)blocks=[['colour',6],['opposite',14]];
  else{const rs=['colour','shape','opposite'];blocks=[];let last=null;for(let k=0;k<4;k++){const r=pick(rs.filter(x=>x!==last));blocks.push([r,5]);last=r}}
  const plan=[];let nogoRun=0;for(const[rule,n]of blocks)for(let k=0;k<n;k++){let go=Math.random()<.7;if(!go&&nogoRun>=2)go=true;nogoRun=go?0:nogoRun+1;
   // pick a lantern that matches go/no-go under this rule; the other feature is random (conflict trials)
   let col=Math.random()<.5?'green':'red',shape=Math.random()<.5?'round':'tall';
   if(rule==='colour')col=go?'green':'red';else if(rule==='opposite')col=go?'red':'green';else shape=go?'round':'tall';
   plan.push({rule,col,shape,first:k===0})}
  return plan}
 function reset(){Object.assign(R,{plan:makePlan(),i:0,ph:'gap',tm:.6,stim:null,score:0,res:[],fb:null,parts:[],shake:0});A.setScore(0);startTrial(true)}
 function startTrial(){const s=R.plan[R.i];if(!s){finish();return}
  if(s.first){R.rule=s.rule;R.ph='rule';R.tm=little?3.4:2.6;sfx('whoosh');autoSay(redlantern_t(s.rule));return}
  R.ph='gap';R.tm=.45+Math.random()*.35}
 function show(){R.stim=R.plan[R.i];R.tapped=false;R.ph='show';R.tm=win();R.age=0}
 function resolve(tap){const s=R.stim,go=isGo(s,R.rule);let ok;
  if(tap){ok=go;if(ok){R.score++;sfx('pop');burst(R.parts,W/2,270,s.col==='green'?'#3BB273':'#E0533D',18);R.fb={t:redlantern_t('good'),c:'#2E7D4F',life:.7}}else{if(!gentle)sfx('bad');R.shake=.35;R.fb={t:redlantern_t('oops'),c:'#A5482E',life:1.2}}}
  else{ok=!go;if(ok){R.score++;sfx('tap');R.fb={t:redlantern_t('held'),c:'#2E7D4F',life:.8}}else R.fb={t:redlantern_t('slow'),c:'#8B6A2E',life:1.1}}
  R.res.push(ok);A.setScore(R.score);R.stim=null;R.ph='fb';R.tm=ok?.35:.8;R.i++}
 function finish(){if(!A.running)return;R.ph='idle';A.end(R.score,reset)}
 function press(){if(!A.running||A.paused)return;if(R.ph==='rule'){if(R.tm<(little?2.2:1.6))R.tm=Math.min(R.tm,.2);return}if(R.ph==='show'&&!R.tapped){R.tapped=true;resolve(true)}}
 A.cv.addEventListener('pointerdown',e=>{e.preventDefault();press()});
 $('#rltap',ex).addEventListener('pointerdown',e=>{e.preventDefault();press()});
 $('#rlsay',ex).onclick=()=>say(redlantern_t(R.rule),curLang());
 const kd=e=>{if(!A.cv.isConnected){removeEventListener('keydown',kd);return}if(e.code==='Space'||e.key===' '||e.key==='Enter'){if(A.running&&!A.paused){e.preventDefault();press()}}};addEventListener('keydown',kd);
 const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
 const COL={green:['#3BB273','#1F7A4A','#C9F2D9'],red:['#E0533D','#992E20','#FFD0C4'],off:['#D9D2C3','#A79F8F','#EFEAE0']};
 // lantern: brass cap + handle, glowing body (round or tall), ribs, base
 function lantern(cx,cy,sc,col,shape,lit){const c=COL[col]||COL.off,bw=shape==='round'?120*sc:84*sc,bh=shape==='round'?120*sc:176*sc;
  g.save();if(lit){g.shadowColor=c[0];g.shadowBlur=40*sc}
  g.strokeStyle='#8B6A2E';g.lineWidth=5*sc;g.beginPath();g.arc(cx,cy-bh/2-24*sc,14*sc,Math.PI,0);g.stroke();
  g.fillStyle='#C9A227';rr(cx-bw*.32,cy-bh/2-16*sc,bw*.64,18*sc,6*sc);g.fill();
  const gr=g.createRadialGradient(cx,cy,4,cx,cy,Math.max(bw,bh)*.6);gr.addColorStop(0,lit?c[2]:c[0]);gr.addColorStop(1,c[0]);g.fillStyle=gr;
  if(shape==='round'){g.beginPath();g.ellipse(cx,cy,bw/2,bh/2,0,0,7);g.fill()}else{rr(cx-bw/2,cy-bh/2,bw,bh,bw*.3);g.fill()}
  g.shadowBlur=0;g.strokeStyle=c[1];g.lineWidth=3*sc;
  for(const f of[-.28,0,.28]){g.beginPath();if(shape==='round')g.ellipse(cx,cy,Math.abs(f)*bw*1.25+1,bh/2,0,0,7);else{g.moveTo(cx+f*bw,cy-bh/2+4);g.lineTo(cx+f*bw,cy+bh/2-4)}g.stroke()}
  g.fillStyle='#C9A227';rr(cx-bw*.28,cy+bh/2-4*sc,bw*.56,14*sc,5*sc);g.fill();g.restore()}
 function draw(dt){R.t+=dt;g.fillStyle='#22302A';g.fillRect(0,0,W,H);
  g.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<7;i++){g.beginPath();g.arc(60+i*55,40+(i%3)*14,1.6,0,7);g.fill()}
  // rule banner with a two-lantern legend
  g.fillStyle='rgba(255,252,243,.96)';rr(10,10,W-20,72,16);g.fill();
  const lg=R.rule==='shape'?[['green','round'],['green','tall']]:R.rule==='opposite'?[['red','round'],['green','round']]:[['green','round'],['red','round']];
  g.font='900 17px system-ui,sans-serif';[[0,'tap'],[1,'freeze']].forEach(([k,lab])=>{const tw=g.measureText(redlantern_t(lab)).width,x=k?W-30-tw-40:24;lantern(x+18,46,.22,lg[k][0],lg[k][1],false);g.fillStyle=k?'#992E20':'#1F7A4A';g.font='900 17px system-ui,sans-serif';g.textAlign='left';g.textBaseline='middle';g.fillText(redlantern_t(lab),x+40,46)});
  g.fillStyle='#6B5532';g.font='700 12px system-ui,sans-serif';g.textAlign='center';g.fillText(`${Math.min(R.i+1,N)}/${N}`,W/2,46);
  // stimulus
  let sx=0;if(R.shake>0){R.shake-=dt;sx=Math.sin(R.t*70)*8*R.shake/.35}
  if(R.ph==='show'&&R.stim){R.age+=dt;const k=Math.min(1,R.age/.12);lantern(W/2+sx,270,.75+.25*k,R.stim.col,R.stim.shape,true);
   const fr=Math.max(0,R.tm/win());g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=5;g.beginPath();g.arc(W/2,270,150,-Math.PI/2,-Math.PI/2+fr*Math.PI*2);g.stroke()}
  else if(R.ph!=='rule'){g.globalAlpha=.35;lantern(W/2+sx,270,1,'off','round',false);g.globalAlpha=1}
  if(R.ph==='rule'){g.fillStyle='rgba(255,252,243,.97)';rr(30,150,W-60,230,20);g.fill();g.fillStyle='#8B6A2E';g.font='800 16px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(redlantern_t('newRule'),W/2,180);
   const txt=redlantern_t(R.rule);g.fillStyle='#2B2B2B';g.font='900 22px system-ui,sans-serif';const words=txt.split(' ');let line='',y=222;const lines=[];for(const w of words){const t=line?line+' '+w:w;if(g.measureText(t).width>W-100){lines.push(line);line=w}else line=t}lines.push(line);lines.forEach((l,i)=>g.fillText(l,W/2,y+i*30));
   lantern(W/2-70,340,.26,lg[0][0],lg[0][1],true);lantern(W/2+70,340,.26,lg[1][0],lg[1][1],false);g.font='900 14px system-ui,sans-serif';g.fillStyle='#1F7A4A';g.fillText('✓ '+redlantern_t('tap'),W/2-70,372);g.fillStyle='#992E20';g.fillText('❚❚ '+redlantern_t('freeze'),W/2+70,372)}
  drawParts(g,R.parts,dt,200);
  if(R.fb){R.fb.life-=dt;if(R.fb.life<=0)R.fb=null;else{g.globalAlpha=Math.min(1,R.fb.life*3);g.fillStyle=R.fb.c;g.font='900 22px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='rgba(255,252,243,.95)';const w=Math.min(W-30,g.measureText(R.fb.t).width+36);rr(W/2-w/2,438,w,40,14);g.fill();g.fillStyle=R.fb.c;g.fillText(R.fb.t,W/2,458);g.globalAlpha=1}}
  // progress dots
  const d=Math.min(18,(W-40)/N);for(let i=0;i<N;i++){const x=W/2+(i-(N-1)/2)*d;g.fillStyle=i<R.res.length?(R.res[i]?'#3BB273':'#E0A23D'):'rgba(255,255,255,.2)';g.beginPath();g.arc(x,500,d*.3,0,7);g.fill()}}
 function step(dt){if(A.running&&R.ph!=='idle'){R.tm-=dt;if(R.tm<=0){if(R.ph==='rule'||R.ph==='gap'){if(R.ph==='rule'){R.ph='gap';R.tm=.5}else show()}else if(R.ph==='show'){resolve(false)}else if(R.ph==='fb'){startTrial()}}}draw(dt)}
 A.cv._st=R;A.loop(step);A.start(()=>{reset()});
}});
