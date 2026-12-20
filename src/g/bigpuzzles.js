// ---------- Big Piece Puzzles (Little ones, 2–5) ----------
// Jigsaws cut from existing scene art: landscape story covers, category art and world backgrounds.
// Only pictures with NO people, no animals with open eyes, and never Quran, Kaaba or masjid art (crops avoid the minarets in bg-world2).
// Names are neutral scene names (never a Prophet's name), so a cover is never presented as "the Prophet's picture".
const BIGPZ_PICS=[
 ['cv-adam',0,0,1,1,1,{en:'Garden river',uz:'Bogʻ daryosi',ru:'Река в саду',ar:'نهر الحديقة'}],
 ['cv-alyasa',0,0,1,1,1,{en:'Olive valley',uz:'Zaytun vodiysi',ru:'Оливковая долина',ar:'وادي الزيتون'}],
 ['cv-ayyub',0,0,1,1,1,{en:'Waterfall',uz:'Sharshara',ru:'Водопад',ar:'الشلال'}],
 ['cv-dawud',0,0,1,1,1,{en:'Blacksmith’s forge',uz:'Temirchi ustaxonasi',ru:'Кузница',ar:'ورشة الحدّاد'}],
 ['cv-dhulkifl',0,0,1,1,1,{en:'Scales at the gate',uz:'Darvoza oldidagi tarozi',ru:'Весы у ворот',ar:'الميزان عند البوابة'}],
 ['cv-harun',0,0,1,1,1,{en:'Tents by the mountain',uz:'Togʻ etagidagi chodirlar',ru:'Шатры у горы',ar:'خيام عند الجبل'}],
 ['cv-idris',0,0,1,1,1,{en:'Writing table',uz:'Yozuv stoli',ru:'Стол для письма',ar:'طاولة الكتابة'}],
 ['cv-ilyas',0,0,1,1,1,{en:'Rain on dry land',uz:'Quruq yerga yomgʻir',ru:'Дождь на сухой земле',ar:'المطر على الأرض اليابسة'}],
 ['cv-isa',0,0,1,1,1,{en:'Date palm',uz:'Xurmo daraxti',ru:'Финиковая пальма',ar:'نخلة التمر'}],
 ['cv-yahya',0,0,1,1,1,{en:'River at sunset',uz:'Kun botishidagi daryo',ru:'Река на закате',ar:'النهر عند الغروب'}],
 ['cv-yaqub',0,0,1,1,1,{en:'Tent at dusk',uz:'Kechki chodir',ru:'Шатёр вечером',ar:'خيمة عند المساء'}],
 ['cat-action',.05,.05,.9,.9,360/274,{en:'Bow and target',uz:'Kamon va nishon',ru:'Лук и мишень',ar:'القوس والهدف'}],
 ['cat-geography',.05,.05,.9,.9,360/284,{en:'Globe and map',uz:'Globus va xarita',ru:'Глобус и карта',ar:'الكرة الأرضية والخريطة'}],
 ['cat-history',.05,.05,.9,.9,360/284,{en:'Scroll and hourglass',uz:'Oʻram va qum soat',ru:'Свиток и песочные часы',ar:'اللفافة والساعة الرملية'}],
 ['cat-language',.05,.05,.9,.9,360/283,{en:'Letter cards',uz:'Harf kartalari',ru:'Карточки с буквами',ar:'بطاقات الحروف'}],
 ['cat-logic',.05,.05,.9,.9,360/280,{en:'Puzzle and maze',uz:'Boshqotirma va labirint',ru:'Пазл и лабиринт',ar:'الأحجية والمتاهة'}],
 ['cat-math',.05,.05,.9,.9,360/281,{en:'Abacus and shapes',uz:'Choʻt va shakllar',ru:'Счёты и фигуры',ar:'المعداد والأشكال'}],
 ['cat-money',.05,.05,.9,.9,360/286,{en:'Scales and coins',uz:'Tarozi va tangalar',ru:'Весы и монеты',ar:'الميزان والعملات'}],
 ['cat-science',.05,.05,.9,.9,360/285,{en:'Microscope',uz:'Mikroskop',ru:'Микроскоп',ar:'المجهر'}],
 ['cat-worldlang',.05,.05,.9,.9,360/287,{en:'Talking globe',uz:'Soʻzlashuvchi globus',ru:'Говорящий глобус',ar:'الكرة المتكلمة'}],
 ['bg-world1',0,0,575/1400,1,1,{en:'Oasis waterfall',uz:'Voha sharsharasi',ru:'Водопад в оазисе',ar:'شلال الواحة'}],
 ['bg-world1',825/1400,0,575/1400,1,1,{en:'Garden gate',uz:'Bogʻ darvozasi',ru:'Садовые ворота',ar:'بوابة الحديقة'}],
 ['bg-world2',0,0,575/1400,1,1,{en:'Old town house',uz:'Eski shahar uyi',ru:'Дом в старом городе',ar:'بيت في المدينة القديمة'}],
 ['bg-world3',0,0,575/1400,1,1,{en:'Desert dunes',uz:'Choʻl barxanlari',ru:'Барханы в пустыне',ar:'كثبان الصحراء'}],
 ['bg-world3',825/1400,0,575/1400,1,1,{en:'Oasis tower',uz:'Vohadagi minora',ru:'Башня в оазисе',ar:'برج الواحة'}],
 ['bg-world4',0,0,575/1400,1,1,{en:'Lantern stall',uz:'Fonuslar doʻkoni',ru:'Лавка фонарей',ar:'دكان الفوانيس'}],
 ['bg-world4',825/1400,0,575/1400,1,1,{en:'Dates and rugs',uz:'Xurmo va gilamlar',ru:'Финики и ковры',ar:'التمر والسجاد'}],
 ['bg-world5',0,0,575/1400,1,1,{en:'Castle steps',uz:'Qalʼa zinalari',ru:'Ступени крепости',ar:'درجات القلعة'}],
 ['bg-world5',420/1400,0,575/1400,1,1,{en:'Castle gate',uz:'Qalʼa darvozasi',ru:'Ворота крепости',ar:'بوابة القلعة'}]
].map(([src,x,y,w,h,a,n],i)=>({id:i,src:'art/'+src+'.webp',x,y,w,h,a,n}));
// one bump (tab) along an edge from (x0,y0) to (x1,y1); h>0 bulges outwards (clockwise outline, screen coords)
function bigpuzzles_edge(x0,y0,x1,y1,h){if(!h)return `L${x1.toFixed(1)} ${y1.toFixed(1)}`;const dx=x1-x0,dy=y1-y0,nx=dy/Math.hypot(dx,dy)*h,ny=-dx/Math.hypot(dx,dy)*h;
 const P=(u,v)=>`${(x0+dx*u+nx*v).toFixed(1)} ${(y0+dy*u+ny*v).toFixed(1)}`;
 return `L${P(.36,0)}C${P(.42,0)} ${P(.30,1)} ${P(.5,1)}C${P(.70,1)} ${P(.58,0)} ${P(.64,0)}L${P(1,0)}`}

G('bigpuzzles',{title:'Big Piece Puzzles',subj:'Little ones',ages:[2,5],
 desc:'Drag big pieces into the picture: 2, then 3, 4, 6 and 9 pieces.',
 t4:{en:'Big Piece Puzzles',uz:'Katta boʻlakli boshqotirma',ru:'Пазлы из больших кусочков',ar:'أحجيات القطع الكبيرة'},
 d4:{en:'Drag big pieces into the picture: 2, then 3, 4, 6 and 9 pieces.',uz:'Katta boʻlaklarni rasmga suring: 2, keyin 3, 4, 6 va 9 ta boʻlak.',ru:'Перетащи большие кусочки в картинку: 2, потом 3, 4, 6 и 9 кусочков.',ar:'اسحب القطع الكبيرة إلى الصورة: قطعتان، ثم 3 و4 و6 و9 قطع.'},
 run(ctx){
 css('bigpzcss',`.bpz-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.bpz-top .prompt{margin:2px 0 8px}
 .bpz{position:relative;margin:0 auto;touch-action:none;user-select:none;-webkit-user-select:none}
 .bpz-board{position:absolute;border-radius:6px;background:var(--soft);box-shadow:inset 0 0 0 2px var(--line)}
 .bpz-ghost{position:absolute;inset:0;background-repeat:no-repeat;border-radius:6px}
 .bpz-lines{position:absolute;overflow:visible;pointer-events:none}.bpz-lines path{fill:none;stroke:var(--brass);stroke-width:2;stroke-dasharray:6 5;opacity:.7}
 .bpz-lines path.hint{stroke:#E0A526;stroke-width:5;stroke-dasharray:none;opacity:1;animation:bpzBlink .5s 3 alternate}
 @keyframes bpzBlink{from{opacity:.2}to{opacity:1}}
 .bpz-tray{position:absolute;left:0;right:0;border-radius:18px;background:var(--soft);opacity:.6}
 .bpz-pc{position:absolute;left:0;top:0;background-repeat:no-repeat;transform-origin:0 0;cursor:grab;filter:drop-shadow(0 3px 4px rgb(0 0 0/.28));transition:transform .28s cubic-bezier(.2,.8,.3,1.2);will-change:transform;touch-action:none}
 .bpz-pc.drag{transition:none;cursor:grabbing;filter:drop-shadow(0 10px 12px rgb(0 0 0/.3));z-index:50}
 .bpz-pc.in{filter:none;cursor:default;z-index:1;pointer-events:none}
 .bpz-pc.nudge{animation:bpzNudge .8s 3}@keyframes bpzNudge{50%{filter:drop-shadow(0 0 10px #E0A526) drop-shadow(0 0 4px #E0A526)}}
 .bpz.done .bpz-board{box-shadow:0 0 0 5px #E0A526,0 8px 30px rgb(224 165 38/.45);transition:box-shadow .4s}
 .bpz-name{text-align:center;font-weight:900;font-size:clamp(20px,4vw,28px);margin:10px 0 0;min-height:1.3em}
 @media (prefers-reduced-motion:reduce){.bpz-pc{transition:none}}`);
 const p=ctx.p,lg=curLang(),age=+p.age||4,pre=isPreReader(p),T=L4;
 const NS=[2,3,4,6,9],t=tier(ctx,5);
 const cap=age<=2?4:age<=3?6:9;
 const n=Math.min(NS[t],cap),ti=NS.indexOf(n);
 const GRID={2:[1,2],3:[1,3],4:[2,2],6:[2,3],9:[3,3]}[n];
 const jig=n>=4,ghostOp=[.5,.42,.34,.22,.14][ti],lines=ti<=3,snapF=[.6,.55,.5,.42,.36][ti];
 // next picture: walk a per-profile shuffled order so every picture comes before any repeats
 function nextPic(){let o=Array.isArray(p.bpzOrder)?p.bpzOrder.filter(i=>BIGPZ_PICS[i]):[];if(!o.length)o=shuffle(BIGPZ_PICS.map(x=>x.id));const id=o.shift();p.bpzOrder=o;save();return BIGPZ_PICS[id]}
 const prompt=T({en:'Drag the pieces into the picture',uz:'Boʻlaklarni rasmga suring',ru:'Перетащи кусочки в картинку',ar:'اسحب القطع إلى الصورة'});
 let P0,pieces=[],placed=0,miss=0,geo=null,wrapEl=null,lastW=0,done=false;
 const cleanup=()=>{removeEventListener('resize',onR);removeEventListener('llc-pause',onPause)};
 const onR=()=>{if(!ctx.el.isConnected){cleanup();return}if(wrapEl&&Math.abs(ctx.el.clientWidth-lastW)>20)layout()};
 const onPause=()=>{pieces.forEach(pc=>{if(pc.drag){pc.drag=false;pc.el.classList.remove('drag');toTray(pc)}})};
 addEventListener('resize',onR);addEventListener('llc-pause',onPause);
 function round(){P0=nextPic();placed=0;miss=0;done=false;
  ctx.el.innerHTML=`<div class="bpz-top"><p class="prompt">${esc(prompt)}</p>${sayBtn(prompt,lg,T({en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'}))}</div>
  <div class="bpz" id="bpz"></div><p class="bpz-name" id="bpzn"${langAttr(lg)}></p>
  <p class="hint" style="text-align:center">${esc(T({en:'Tip: tap a piece to see where it goes.',uz:'Maslahat: boʻlak qayerga borishini koʻrish uchun unga bosing.',ru:'Подсказка: нажми на кусочек, чтобы увидеть, куда он идёт.',ar:'تلميح: اضغط على قطعة لترى مكانها.'}))}</p>`;
  wrapEl=$('#bpz',ctx.el);
  const [R,C]=GRID;pieces=[];
  // tab directions for inner edges (random cut each round)
  const hs=[...Array(R-1)].map(()=>[...Array(C)].map(()=>Math.random()<.5?1:-1)),vs=[...Array(R)].map(()=>[...Array(C-1)].map(()=>Math.random()<.5?1:-1));
  for(let i=0;i<R;i++)for(let j=0;j<C;j++)pieces.push({i,j,top:i?-hs[i-1][j]:0,bot:i<R-1?hs[i][j]:0,lef:j?-vs[i][j-1]:0,rig:j<C-1?vs[i][j]:0,in:false});
  shuffle(pieces.map((_,k)=>k)).forEach((k,s)=>pieces[k].slot=s);
  pieces.forEach(pc=>{const d=document.createElement('div');d.className='bpz-pc';d.setAttribute('role','button');d.setAttribute('aria-label',T({en:'puzzle piece',uz:'boshqotirma boʻlagi',ru:'кусочек пазла',ar:'قطعة أحجية'}));pc.el=d;bind(pc)});
  layout();
  pieces.forEach(pc=>wrapEl.appendChild(pc.el));
  autoSay(prompt,lg);idle(1)}
 let idleT=0,nudges=0;function idle(fresh){if(fresh)nudges=0;clearTimeout(idleT);if(nudges>=3)return;idleT=setTimeout(()=>{if(!ctx.el.isConnected||done||!wrapEl||!wrapEl.isConnected)return;
  if(document.hidden||pieces.some(x=>x.drag)){idle();return}const pc=pieces.find(x=>!x.in);if(!pc)return;
  nudges++;pc.el.classList.add('nudge');setTimeout(()=>pc.el.classList.remove('nudge'),2400);hint(pc);idle()},8000)}
 function pathOf(pc,pw,ph,tb){const x0=tb,y0=tb,x1=tb+pw,y1=tb+ph,k=tb*.9;
  return `M${x0} ${y0}`+bigpuzzles_edge(x0,y0,x1,y0,pc.top*k)+bigpuzzles_edge(x1,y0,x1,y1,pc.rig*k)+bigpuzzles_edge(x1,y1,x0,y1,pc.bot*k)+bigpuzzles_edge(x0,y1,x0,y0,pc.lef*k)+'Z'}
 function layout(){if(!wrapEl||!wrapEl.isConnected)return;const [R,C]=GRID;
  const Wd=Math.min(((e=>{const c=getComputedStyle(e);return e.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)})(ctx.el)||360),640);lastW=ctx.el.clientWidth;
  const top=wrapEl.getBoundingClientRect().top+scrollY;const nav=$('#nav');const nr=nav&&!nav.hidden&&nav.offsetParent!==null?nav.getBoundingClientRect().height:0;
  const avail=Math.max(380,innerHeight-Math.max(60,top-scrollY)-nr-70);
  // board size and tray scale chosen together: the largest board that still lets every tray piece be finger-sized (≥ ~74px) and fit on screen
  const fitFor=bw=>{const bh=Math.round(bw/P0.a),pw=bw/C,ph=bh/R,tb=jig?Math.round(Math.min(pw,ph)*.2):0,fw=pw+2*tb,fh=ph+2*tb,by=tb+4,trayTop=by+bh+tb+18,room=avail-trayTop;
   let best={s:0,k:1};for(let k=1;k<=pieces.length;k++){const r=Math.ceil(pieces.length/k);const s=Math.min(.86,(Wd-12)/(k*fw*1.06),room/(r*fh*1.06));if(s>best.s+.001)best={s,k}}
   return {bw,bh,pw,ph,tb,fw,fh,by,trayTop,s:best.s,k:best.k,sMin:Math.min(.86,74/Math.min(fw,fh))}};
  const bMax=Math.round(Math.min(Wd*.94,avail*.62*P0.a,520));let F=null;
  for(let bw=bMax;bw>=Math.min(bMax,200);bw-=8){const f=fitFor(bw);if(!F||f.s/f.sMin>F.s/F.sMin)F=f;if(f.s>=f.sMin)break}
  const {bw,bh,pw,ph,tb,fw,fh,by,trayTop}=F;const bx=(Wd-bw)/2;
  let s=Math.max(F.s,F.sMin),k=F.k;if(k*fw*s*1.06>Wd-12)k=Math.max(1,Math.floor((Wd-12)/(fw*s*1.06)));const rows=Math.ceil(pieces.length/k),cw=fw*s*1.06,ch=fh*s*1.06;
  geo={bw,bh,pw,ph,tb,fw,fh,bx,by,s,R,C};
  const bgW=bw/P0.w,bgH=bh/P0.h,bgX=-P0.x*bgW,bgY=-P0.y*bgH;
  wrapEl.style.width=Wd+'px';wrapEl.style.height=(trayTop+rows*ch+10)+'px';
  wrapEl.innerHTML='';
  wrapEl.insertAdjacentHTML('beforeend',`<div class="bpz-tray" style="top:${trayTop-6}px;height:${rows*ch+12}px"></div><div class="bpz-board" style="left:${bx}px;top:${by}px;width:${bw}px;height:${bh}px"><div class="bpz-ghost" style="background-image:url(${P0.src});background-size:${bgW}px ${bgH}px;background-position:${bgX}px ${bgY}px;opacity:${ghostOp}"></div></div>
   <svg class="bpz-lines" style="left:${bx}px;top:${by}px" width="${bw}" height="${bh}">${pieces.map((pc,q)=>`<path data-q="${q}" transform="translate(${pc.j*pw-tb} ${pc.i*ph-tb})" d="${pathOf(pc,pw,ph,tb)}" style="${lines?'':'opacity:0'}"/>`).join('')}</svg>`);
  pieces.forEach(pc=>{const d=pc.el;d.style.width=fw+'px';d.style.height=fh+'px';d.style.backgroundImage=`url(${P0.src})`;d.style.backgroundSize=`${bgW}px ${bgH}px`;
   d.style.backgroundPosition=`${bgX-(pc.j*pw-tb)}px ${bgY-(pc.i*ph-tb)}px`;d.style.clipPath=`path('${pathOf(pc,pw,ph,tb)}')`;
   pc.tx=bx+pc.j*pw-tb;pc.ty=by+pc.i*ph-tb;
   const r=Math.floor(pc.slot/k),c=pc.slot%k,inRow=Math.min(k,pieces.length-r*k),rx=(Wd-inRow*cw)/2;
   pc.hx=rx+c*cw+(cw-fw*s)/2;pc.hy=trayTop+r*ch+(ch-fh*s)/2;
   if(pc.in)setPos(pc,pc.tx,pc.ty,1);else toTray(pc,true);
   wrapEl.appendChild(d)})}
 function setPos(pc,x,y,sc){pc.x=x;pc.y=y;pc.sc=sc;pc.el.style.transform=`translate(${x}px,${y}px) scale(${sc})`}
 function toTray(pc,now){if(now){pc.el.style.transition='none';setPos(pc,pc.hx,pc.hy,geo.s);pc.el.offsetWidth;pc.el.style.transition=''}else setPos(pc,pc.hx,pc.hy,geo.s)}
 function hint(pc){const pth=$(`.bpz-lines path[data-q="${pieces.indexOf(pc)}"]`,wrapEl);if(!pth)return;pth.style.opacity='1';pth.classList.remove('hint');pth.getBBox&&pth.offsetWidth;pth.classList.add('hint');
  setTimeout(()=>{if(pth.isConnected){pth.classList.remove('hint');if(!lines)pth.style.opacity='0'}},1600)}
 function bind(pc){const d=pc.el;let sx=0,sy=0,rx=0,ry=0,moved=false,pid=null;
  const pt=e=>{const r=wrapEl.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
  d.onpointerdown=e=>{if(pc.in||done||ctx.busy||pid!==null)return;e.preventDefault();pid=e.pointerId;try{d.setPointerCapture(pid)}catch(_){}
   const [x,y]=pt(e);sx=x;sy=y;moved=false;rx=(x-pc.x)/pc.sc;ry=(y-pc.y)/pc.sc;pc.drag=true;d.classList.add('drag');
   // grow to full size around the finger
   setPos(pc,x-rx,y-ry,1);sfx('tap');idle(1)};
  d.onpointermove=e=>{if(e.pointerId!==pid||!pc.drag)return;const [x,y]=pt(e);if(Math.hypot(x-sx,y-sy)>6)moved=true;setPos(pc,x-rx,y-ry,1)};
  const up=e=>{if(e.pointerId!==pid)return;pid=null;if(!pc.drag)return;pc.drag=false;d.classList.remove('drag');
   if(!moved){toTray(pc);hint(pc);return}
   const dist=Math.hypot(pc.x-pc.tx,pc.y-pc.ty);
   if(dist<snapF*Math.min(geo.pw,geo.ph)+geo.tb){pc.in=true;d.classList.add('in');setPos(pc,pc.tx,pc.ty,1);sfx('pop');placed++;
    if(placed===pieces.length)finish()}
   else{miss++;toTray(pc);if(dist<Math.max(geo.bw,geo.bh))hint(pc)}};
  d.onpointerup=up;d.onpointercancel=up;d.onlostpointercapture=up}
 function finish(){done=true;wrapEl.classList.add('done');const nm=T(P0.n);const nEl=$('#bpzn',ctx.el);if(nEl)nEl.textContent=nm;
  const msg=T({en:`You made the picture: ${nm}!`,uz:`Rasmni yigʻding: ${nm}!`,ru:`Картинка собрана: ${nm}!`,ar:`أكملت الصورة: ${nm}!`});
  setTimeout(()=>{if(!ctx.el.isConnected)return;ctx.win(msg,miss===0,round,'spatial puzzles')},700)}
 round();
}});
