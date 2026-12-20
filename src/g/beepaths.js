// ---------- Bee Paths (Little ones, 2–4): pre-writing strokes, then the numerals 0–9 ----------
// The child guides the bee (closed-eye stk-bee sticker) along a wide path to a flower. The bee only moves forward along the path,
// so the stroke direction is learnt too. No timer, no fail screen. Arabic profiles trace Eastern Arabic numerals (٠–٩).
// All shapes are generated in a 0..1 square; strokes are arrays of [x,y].
const BEEP_N=(f,a=0,b=1,k=60)=>[...Array(k+1)].map((_,i)=>f(a+(b-a)*i/k));
const BEEP_L=(pts,k=24)=>{const o=[];for(let s=0;s<pts.length-1;s++){const[a,b]=[pts[s],pts[s+1]];for(let i=0;i<k;i++)o.push([a[0]+(b[0]-a[0])*i/k,a[1]+(b[1]-a[1])*i/k])}o.push(pts[pts.length-1]);return o};
const BEEP_ARC=(cx,cy,rx,ry,a0,a1,k=60)=>BEEP_N(t=>[cx+rx*Math.cos(t),cy+ry*Math.sin(t)],a0,a1,k);
const BEEP_PI=Math.PI;
// shape families by difficulty step; each returns {strokes,n:{name}}
const BEEP_SHAPES=[
 // 0: straight lines
 [()=>{const y=.3+Math.random()*.4;return{s:[BEEP_L([[.12,y],[.88,y]])],n:{en:'a straight line',uz:'toʻgʻri chiziq',ru:'прямую линию',ar:'خطًّا مستقيمًا'}}},
  ()=>{const x=.3+Math.random()*.4;return{s:[BEEP_L([[x,.12],[x,.88]])],n:{en:'a line going down',uz:'pastga tushuvchi chiziq',ru:'линию вниз',ar:'خطًّا نازلًا'}}},
  ()=>({s:[BEEP_L([[.15,.18],[.85,.82]])],n:{en:'a slanting line',uz:'qiya chiziq',ru:'наклонную линию',ar:'خطًّا مائلًا'}}),
  ()=>({s:[BEEP_L([[.15,.82],[.85,.18]])],n:{en:'a line going up',uz:'yuqoriga chiquvchi chiziq',ru:'линию вверх',ar:'خطًّا صاعدًا'}})],
 // 1: curves
 [()=>({s:[BEEP_ARC(.5,.68,.38,.45,BEEP_PI,2*BEEP_PI)],n:{en:'a rainbow curve',uz:'kamalak egri chizigʻi',ru:'дугу-радугу',ar:'قوس قزح'}}),
  ()=>({s:[BEEP_ARC(.5,.32,.38,.42,BEEP_PI,0)],n:{en:'a bowl curve',uz:'kosa egri chizigʻi',ru:'дугу-чашку',ar:'منحنى الوعاء'}}),
  ()=>{const a=.14+Math.random()*.06;return{s:[BEEP_N(x=>[x,.5-a*Math.sin((x-.12)/.76*3*BEEP_PI)],.12,.88,90)],n:{en:'a wave',uz:'toʻlqin',ru:'волну',ar:'موجة'}}},
  ()=>({s:[BEEP_ARC(.5,.5,.3,.38,-BEEP_PI/2,BEEP_PI/2)],n:{en:'a big curve',uz:'katta egri chiziq',ru:'большую дугу',ar:'منحنًى كبيرًا'}})],
 // 2: zigzags, mountains and steps
 [()=>{const k=3+Math.floor(Math.random()*3),o=[];for(let i=0;i<=k;i++)o.push([.1+.8*i/k,i%2?.72:.28]);return{s:[BEEP_L(o,18)],n:{en:'a zigzag',uz:'ilon izi',ru:'зигзаг',ar:'خطًّا متعرّجًا'}}},
  ()=>{const o=[[.1,.75],[.3,.3],[.5,.75],[.7,.3],[.9,.75]];return{s:[BEEP_L(o,18)],n:{en:'mountains',uz:'togʻlar',ru:'горы',ar:'جبالًا'}}},
  ()=>{const o=[[.12,.82],[.12,.62],[.37,.62],[.37,.42],[.62,.42],[.62,.22],[.88,.22]];return{s:[BEEP_L(o,14)],n:{en:'stairs',uz:'zinapoya',ru:'лесенку',ar:'درجًا'}}},
  ()=>{const o=[];for(let i=0;i<4;i++){o.push(...BEEP_ARC(.2+.2*i,.5,.1,.22,BEEP_PI,2*BEEP_PI,20))}return{s:[o],n:{en:'little hills',uz:'kichik tepaliklar',ru:'холмики',ar:'تلالًا صغيرة'}}}],
 // 3: circle, spiral, loops, square
 [()=>({s:[BEEP_ARC(.5,.5,.34,.34,-BEEP_PI/2,-BEEP_PI/2-2*BEEP_PI+.08,90)],n:{en:'a circle',uz:'aylana',ru:'круг',ar:'دائرة'}}),
  ()=>({s:[BEEP_N(t=>[.5+(.06+.32*t/(5*BEEP_PI))*Math.cos(t),.5+(.06+.32*t/(5*BEEP_PI))*Math.sin(t)],0,5*BEEP_PI,160)],n:{en:'a snail spiral',uz:'shilliqqurt spirali',ru:'спираль-улитку',ar:'حلزونًا'}}),
  ()=>({s:[BEEP_N(t=>[.14+.0382*t+.1*Math.sin(t),.5+.18*Math.cos(t)],0,6*BEEP_PI,170)],n:{en:'loops',uz:'halqalar',ru:'петельки',ar:'حلقات'}}),
  ()=>({s:[BEEP_L([[.2,.2],[.8,.2],[.8,.8],[.2,.8],[.2,.22]],22)],n:{en:'a square',uz:'kvadrat',ru:'квадрат',ar:'مربعًا'}})]];
// Western digits (in a box x .25–.75, y .12–.88)
const BEEP_DIG=[
 ()=>[BEEP_ARC(.5,.5,.22,.36,-BEEP_PI/2,-BEEP_PI/2-2*BEEP_PI+.08,90)],
 ()=>[BEEP_L([[.38,.26],[.54,.12],[.54,.88]],26)],
 ()=>[[...BEEP_ARC(.5,.32,.2,.2,BEEP_PI*1.05,BEEP_PI*2.25,40),...BEEP_L([[.62,.5],[.28,.88],[.74,.88]],22)]],
 ()=>[[...BEEP_ARC(.49,.3,.19,.18,BEEP_PI*1.1,BEEP_PI*2.5,40),...BEEP_ARC(.49,.67,.22,.21,-BEEP_PI/2,BEEP_PI*.88,44)]],
 ()=>[BEEP_L([[.56,.12],[.28,.62],[.76,.62]],24),BEEP_L([[.62,.36],[.62,.88]],24)],
 ()=>[[...BEEP_L([[.36,.13],[.345,.46]],16),...BEEP_ARC(.48,.64,.23,.22,-BEEP_PI*.7,BEEP_PI*.85,50)],BEEP_L([[.37,.13],[.72,.13]],18)],
 ()=>[[...BEEP_N(t=>[.68-.4*t+.04*Math.sin(t*BEEP_PI),.13+.5*t],0,1,30),...BEEP_ARC(.5,.67,.21,.2,BEEP_PI,-BEEP_PI,60)]],
 ()=>[BEEP_L([[.28,.13],[.74,.13],[.42,.88]],26)],
 ()=>[BEEP_N(t=>[.5-.2*Math.sin(2*t),.5-.37*Math.cos(t)],0,2*BEEP_PI-.04,140)],
 ()=>[[...BEEP_ARC(.5,.33,.2,.2,0,-2*BEEP_PI+.05,60),...BEEP_L([[.7,.33],[.7,.88]],22)]]];
// Eastern Arabic digits ٠–٩
const BEEP_DIGAR=[
 ()=>[BEEP_ARC(.5,.5,.1,.13,-BEEP_PI/2,-BEEP_PI/2-2*BEEP_PI+.1,50)],
 ()=>[BEEP_L([[.5,.12],[.52,.88]],28)],
 ()=>[BEEP_L([[.68,.13],[.6,.22],[.46,.24],[.44,.88]],18)],
 ()=>[BEEP_L([[.74,.12],[.66,.22],[.6,.13],[.52,.22],[.44,.24],[.44,.88]],12)],
 ()=>[BEEP_L([[.66,.14],[.42,.2],[.4,.36],[.6,.44],[.4,.52],[.38,.7],[.68,.86]],14)],
 ()=>[BEEP_N(t=>[.5+.2*Math.sin(t)*(1-.15*Math.cos(t)),.55-.3*Math.cos(t)],0,2*BEEP_PI-.05,80)],
 ()=>[BEEP_L([[.32,.14],[.62,.2],[.62,.88]],24)],
 ()=>[BEEP_L([[.28,.14],[.5,.86],[.72,.14]],26)],
 ()=>[BEEP_L([[.28,.86],[.5,.14],[.72,.86]],26)],
 ()=>[[...BEEP_ARC(.42,.3,.15,.15,0,-2*BEEP_PI+.05,50),...BEEP_L([[.57,.3],[.6,.88]],22)]]];
const BEEP_NUM={en:['zero','one','two','three','four','five','six','seven','eight','nine'],uz:['nol','bir','ikki','uch','toʻrt','besh','olti','yetti','sakkiz','toʻqqiz'],
 ru:['ноль','один','два','три','четыре','пять','шесть','семь','восемь','девять'],ar:['صفر','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة']};
const BEEP_GOAL=['🌸','🌹','🍯','🌳'];// flower, rose, honey, tree (all in ART)

G('beepaths',{title:'Bee Paths',subj:'Little ones',ages:[2,4],
 desc:'Guide the bee along lines, curves, zigzags and spirals, then trace the numbers 0–9.',
 t4:{en:'Bee Paths',uz:'Ari yoʻllari',ru:'Пчелиные дорожки',ar:'مسارات النحلة'},
 d4:{en:'Guide the bee along lines, curves, zigzags and spirals, then trace the numbers 0–9.',uz:'Arini chiziqlar, egri chiziqlar, ilon izi va spirallar boʻylab olib bor, keyin 0–9 raqamlarini chiz.',ru:'Веди пчелу по линиям, дугам, зигзагам и спиралям, а потом обводи цифры 0–9.',ar:'قُد النحلة على الخطوط والمنحنيات والخطوط المتعرّجة والحلزونات، ثم تتبّع الأرقام من 0 إلى 9.'},
 run(ctx){
 css('beepcss',`.beep-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.beep-top .prompt{margin:2px 0 6px}
 .beep{position:relative;margin:6px auto 0;touch-action:none;user-select:none;-webkit-user-select:none;border-radius:24px;background:radial-gradient(circle at 30% 20%,#FFFDF5,#F3EBD6);box-shadow:inset 0 0 0 2px var(--line)}
 :root[data-theme=dark] .beep{background:radial-gradient(circle at 30% 20%,#3A403A,#2A302B)}
 .beep canvas{position:absolute;inset:0;width:100%;height:100%;border-radius:24px}
 .beep .bee,.beep .goal{position:absolute;left:0;top:0;pointer-events:none;display:grid;place-items:center}
 .beep .bee img.pic,.beep .goal img.pic{width:100%;height:100%;object-fit:contain}
 .beep .bee{z-index:3;transition:transform .05s linear;filter:drop-shadow(0 3px 3px rgb(0 0 0/.25))}
 .beep .bee.wait::after{content:"";position:absolute;inset:-14px;border-radius:50%;border:4px solid #E0A526;animation:beepPulse 1.2s infinite}
 @keyframes beepPulse{from{transform:scale(.7);opacity:1}to{transform:scale(1.25);opacity:0}}
 .beep .goal{z-index:2}.beep .goal.got{animation:beepHop .5s 2}
 @keyframes beepHop{50%{transform:translateY(-10px) scale(1.15)}}
 .beep-dots{display:flex;gap:8px;justify-content:center;margin:10px 0 0}.beep-dots i{width:16px;height:16px;border-radius:50%;background:var(--soft);box-shadow:inset 0 0 0 2px var(--line)}.beep-dots i.f{background:#E0A526;box-shadow:none}
 .beep-big{text-align:center;font-size:clamp(28px,7vw,44px);font-weight:900;min-height:1.2em;margin:4px 0 0;color:var(--brass)}
 @media (prefers-reduced-motion:reduce){.beep .bee.wait::after{animation:none}.beep .goal.got{animation:none}}`);
 const p=ctx.p,lg=curLang(),age=+p.age||3,T=L4;
 // difficulty: 0 lines · 1 curves · 2 zigzags · 3 circles/spirals · 4 digits (wide) · 5 digits (narrow, no arrows)
 let t=tier(ctx,6);if(age<=2)t=Math.min(t,2);else if(age<=3)t=Math.min(t,4);
 const tolF=[.085,.08,.072,.066,.07,.055][t],arrows=t<5,perRound=t>=4?1:t===0?2:3;
 const ar=lg==='ar';
 let seq=[],k=0,strokes=[],si=0,cur=0,trail=[],stray=0,drawing=false,pid=null,Wc=0,cv,g,beeEl,goalEl,goal,digit=-1,doneRound=false,raf=0;
 const cleanup=()=>{removeEventListener('resize',onR);removeEventListener('llc-pause',onPause);cancelAnimationFrame(raf)};
 const onR=()=>{if(!ctx.el.isConnected){cleanup();return}size()};
 const onPause=()=>{drawing=false;pid=null};
 addEventListener('resize',onR);addEventListener('llc-pause',onPause);
 // digit order: 0–9 walked in a per-profile rotation, so every numeral comes up before any repeat
 function nextDigit(){let o=Array.isArray(p.beepDig)?p.beepDig.filter(d=>d>=0&&d<10):[];if(!o.length)o=[1,7,4,0,2,3,5,6,8,9].slice(0);const d=o.shift();p.beepDig=o;save();return d}
 function newRound(){doneRound=false;k=0;seq=[];
  if(t>=4){digit=nextDigit();seq=[{s:(ar?BEEP_DIGAR:BEEP_DIG)[digit](),n:null,d:digit}]}
  else{const fam=BEEP_SHAPES[t];const bag=shuffle(fam.map((_,i)=>i));for(let i=0;i<perRound;i++){const sh=fam[bag[i%bag.length]]();seq.push({s:sh.s,n:sh.n})}}
  render()}
 const promptFor=it=>it.d!=null?T({en:`Help the bee trace the number ${BEEP_NUM.en[it.d]}`,uz:`Ariga ${BEEP_NUM.uz[it.d]} raqamini chizishga yordam ber`,ru:`Помоги пчеле обвести цифру ${BEEP_NUM.ru[it.d]}`,ar:`ساعد النحلة على تتبّع الرقم ${BEEP_NUM.ar[it.d]}`})
  :T({en:`Help the bee fly to the flower. Follow ${it.n.en} with your finger.`,uz:`Ariga gulga uchishga yordam ber. Barmogʻing bilan ${it.n.uz} boʻylab yur.`,ru:`Помоги пчеле долететь до цветка. Веди пальцем ${it.n.ru}.`,ar:`ساعد النحلة على الطيران إلى الزهرة. تتبّع ${it.n.ar} بإصبعك.`});
 function render(){const it=seq[k];const pr=promptFor(it);
  ctx.el.innerHTML=`<div class="beep-top"><p class="prompt">${esc(pr)}</p>${sayBtn(pr,lg,T({en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'}))}</div>
  ${it.d!=null?`<p class="beep-big"${ar?' lang="ar" dir="rtl"':''}>${ar?'٠١٢٣٤٥٦٧٨٩'[it.d]:it.d}</p>`:''}
  <div class="beep" id="beep"><canvas></canvas><div class="goal"></div><div class="bee wait"></div></div>
  <div class="beep-dots">${seq.map((_,i)=>`<i class="${i<k?'f':''}"></i>`).join('')}</div>
  <p class="hint" style="text-align:center">${esc(T({en:'Put your finger on the bee and follow the path.',uz:'Barmogʻingni ariga qoʻy va yoʻl boʻylab yur.',ru:'Поставь палец на пчелу и веди по дорожке.',ar:'ضع إصبعك على النحلة واتبع الطريق.'}))}</p>`;
  const box=$('#beep',ctx.el);cv=$('canvas',box);g=cv.getContext('2d');beeEl=$('.bee',box);goalEl=$('.goal',box);
  beeEl.innerHTML=pic('🐝');goal=it.d!=null?'🍯':BEEP_GOAL[Math.floor(Math.random()*2)];goalEl.innerHTML=pic(goal);
  box.__beep=()=>({s:strokes[si],cur,si,n:strokes.length});strokes=it.s;si=0;cur=0;trail=strokes.map(()=>0);stray=0;size();bind(box);autoSay(pr,lg)}
 function size(){const box=$('#beep',ctx.el);if(!box)return;const Wd=((e=>{const c=getComputedStyle(e);return e.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)})(ctx.el)||360);const top=box.getBoundingClientRect().top;const nav=$('#nav');const nr=nav&&!nav.hidden&&nav.offsetParent!==null?nav.getBoundingClientRect().height:0;
  Wc=Math.round(Math.max(260,Math.min(Wd,560,innerHeight-Math.max(80,top)-nr-90)));box.style.width=Wc+'px';box.style.height=Wc+'px';
  const dpr=Math.min(2,devicePixelRatio||1);cv.width=Wc*dpr;cv.height=Wc*dpr;g.setTransform(dpr,0,0,dpr,0,0);
  const bs=Math.max(56,Wc*.15);beeEl.style.width=beeEl.style.height=bs+'px';goalEl.style.width=goalEl.style.height=bs*1.05+'px';draw()}
 const P=q=>[q[0]*Wc,q[1]*Wc];
 function draw(){if(!g)return;g.clearRect(0,0,Wc,Wc);const tol=tolF*Wc;g.lineCap='round';g.lineJoin='round';
  strokes.forEach((s,i)=>{const done=i<si,active=i===si;
   const line=(pts,w,col,dash)=>{if(pts.length<2)return;g.beginPath();g.setLineDash(dash||[]);g.lineWidth=w;g.strokeStyle=col;pts.forEach((q,j)=>{const[x,y]=P(q);j?g.lineTo(x,y):g.moveTo(x,y)});g.stroke();g.setLineDash([])};
   line(s,tol*2,active?'rgba(224,165,38,.22)':'rgba(156,123,69,.13)');
   line(s,3,active?'rgba(156,123,69,.75)':'rgba(156,123,69,.35)',[2,10]);
   const upto=done?s.length:active?cur+1:0;if(upto>1)line(s.slice(0,upto),Math.max(10,tol*.85),'#2F8F6B');
   if(active&&arrows){// little chevrons show the way
    const step=Math.max(8,Math.floor(s.length/7));for(let j=cur+step;j<s.length-step/2;j+=step){const[a,b]=[P(s[j-2]),P(s[j+2]||s[j])];const an=Math.atan2(b[1]-a[1],b[0]-a[0]),[x,y]=P(s[j]);
     g.save();g.translate(x,y);g.rotate(an);g.beginPath();g.moveTo(-6,-7);g.lineTo(3,0);g.lineTo(-6,7);g.lineWidth=3;g.strokeStyle='rgba(156,123,69,.6)';g.stroke();g.restore()}}
   if(!done&&!active&&s.length){const[x,y]=P(s[0]);g.beginPath();g.fillStyle='rgba(156,123,69,.5)';g.arc(x,y,7,0,7);g.fill()}});
  const s=strokes[si]||strokes[strokes.length-1],q=si<strokes.length?s[cur]:s[s.length-1];const[x,y]=P(q);const bs=beeEl.offsetWidth||60;
  let an=0;if(si<strokes.length){const a=s[Math.max(0,cur-3)],b=s[Math.min(s.length-1,cur+3)];if(a&&b&&(a[0]!==b[0]||a[1]!==b[1]))an=Math.atan2(b[1]-a[1],b[0]-a[0])}
  const flip=Math.cos(an)<0;beeEl.style.transform=`translate(${x-bs/2}px,${y-bs/2}px) scaleX(${flip?-1:1})`;
  const last=strokes[strokes.length-1],e=P(last[last.length-1]),gs=goalEl.offsetWidth||60;
  // the goal sits just past the end of the last stroke
  const ea=last[Math.max(0,last.length-6)],eb=last[last.length-1];const ga=Math.atan2(eb[1]-ea[1],eb[0]-ea[0]);let gx=e[0]+Math.cos(ga)*gs*.55,gy=e[1]+Math.sin(ga)*gs*.55;
  gx=Math.max(gs/2,Math.min(Wc-gs/2,gx));gy=Math.max(gs/2,Math.min(Wc-gs/2,gy));goalEl.style.transform=`translate(${gx-gs/2}px,${gy-gs/2}px)`}
 function bind(box){
  const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
  const near=(a,b,r)=>Math.hypot(a[0]-b[0],a[1]-b[1])<r;
  box.onpointerdown=e=>{if(doneRound||ctx.busy||si>=strokes.length)return;if(drawing&&e.pointerId!==pid)return;const q=pos(e);const s=strokes[si];
   if(!near(q,s[cur],tolF*1.9+.05)){stray++;beeEl.classList.add('wait');return}
   e.preventDefault();drawing=true;pid=e.pointerId;try{box.setPointerCapture(pid)}catch(_){}beeEl.classList.remove('wait');sfx('tap')};
  box.onpointermove=e=>{if(!drawing||e.pointerId!==pid)return;const q=pos(e);const s=strokes[si];const tol=tolF*1.15;
   // move forward to the furthest nearby point within a short window (no shortcuts across a spiral)
   const win=Math.max(6,Math.round(s.length*.07));let best=-1;for(let j=cur;j<=Math.min(s.length-1,cur+win);j++)if(near(q,s[j],tol))best=j;
   if(best>cur){cur=best;cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);if(cur>=s.length-2)strokeDone()}
   else if(!near(q,s[cur],tol*2.2)){stray++;drawing=false;pid=null;beeEl.classList.add('wait')}};
  const up=e=>{if(e.pointerId!==pid)return;drawing=false;pid=null;if(!doneRound&&si<strokes.length)beeEl.classList.add('wait')};
  box.onpointerup=up;box.onpointercancel=up;box.onlostpointercapture=up}
 function strokeDone(){drawing=false;pid=null;si++;cur=0;sfx('pop');
  if(si<strokes.length){beeEl.classList.add('wait');draw();autoSay(T({en:'Now the next line',uz:'Endi keyingi chiziq',ru:'Теперь следующая линия',ar:'والآن الخط التالي'}),lg);return}
  draw();goalEl.classList.add('got');sfx('good');k++;const it=seq[k-1];
  $$('.beep-dots i',ctx.el).forEach((d,i)=>d.classList.toggle('f',i<k));
  if(it.d!=null)say(BEEP_NUM[lg]?BEEP_NUM[lg][it.d]:BEEP_NUM.en[it.d],lg);
  if(k<seq.length){setTimeout(()=>{if(ctx.el.isConnected&&!ctx.busy)render()},1100);return}
  doneRound=true;const first=stray<=2;
  const msg=it.d!=null?T({en:`You traced ${BEEP_NUM.en[it.d]}! The bee found the honey.`,uz:`${BEEP_NUM.uz[it.d]} raqamini chizding! Ari asalni topdi.`,ru:`Ты обвёл цифру ${BEEP_NUM.ru[it.d]}! Пчела нашла мёд.`,ar:`تتبّعت الرقم ${BEEP_NUM.ar[it.d]}! وجدت النحلة العسل.`})
   :T({en:'The bee reached the flower!',uz:'Ari gulga yetib bordi!',ru:'Пчела долетела до цветка!',ar:'وصلت النحلة إلى الزهرة!'});
  setTimeout(()=>{if(ctx.el.isConnected)ctx.win(msg,first,newRound,t>=4?'numerals':'pre-writing')},900)}
 newRound();
}});
