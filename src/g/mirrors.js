// ================= IBN AL-HAYTHAM'S MIRRORS (Science, ages 8–14) — wave 2 (science-a) =================
// Mirror maze: rotate (and later place) 45° mirrors to steer a sunbeam to the lantern. Angle lab: turn one mirror freely and see
// that the angle of incidence equals the angle of reflection. Puzzles are generated from a real beam path, so every one is solvable.
// Uses tl4/la4/labDir/labAsk from g/circuit.js. Tiers: 0 rotate fixed mirrors · 1 place mirrors + walls (+ angle lab, 15° steps) · 2 bigger grids, decoys, angle lab 10°/5°.
const MR_T={
 maze:['Mirror maze','Koʻzgu labirinti','Зеркальный лабиринт','متاهة المرايا'],lab:['Angle lab','Burchak laboratoriyasi','Лаборатория углов','مختبر الزوايا'],
 howR:['Tap a mirror to turn it. Guide the sunbeam to the lantern.','Koʻzguni burish uchun bosing. Quyosh nurini fonusga yetkazing.','Нажми на зеркало, чтобы повернуть его. Направь солнечный луч к фонарю.','اضغط على المرآة لتديرها، ووجّه شعاع الشمس إلى الفانوس.'],
 howP:['Tap an empty square to place a mirror, tap again to turn it, a third time to take it back. Grey-pinned mirrors only turn.','Koʻzgu qoʻyish uchun boʻsh katakni bosing, burish uchun yana bosing, olib qoʻyish uchun uchinchi marta bosing. Mixlangan koʻzgular faqat buriladi.','Нажми на пустую клетку, чтобы поставить зеркало, ещё раз — повернуть, третий раз — убрать. Закреплённые зеркала только поворачиваются.','اضغط على مربع فارغ لتضع مرآة، ثم اضغط مرة أخرى لتديرها، ومرة ثالثة لإزالتها. المرايا المثبّتة تدور فقط.'],
 left:n=>[`Mirrors to place: ${n}`,`Qoʻyiladigan koʻzgular: ${n}`,`Зеркал осталось: ${n}`,`مرايا متبقّية: ${n}`],
 reset:['Start again','Qaytadan','Сначала','ابدأ من جديد'],hint:['Hint','Maslahat','Подсказка','تلميح'],
 lit:['The lantern is lit!','Fonus yondi!','Фонарь зажёгся!','أُضيء الفانوس!'],
 rule:['A mirror bounces light back at the same angle it arrives: the angle of incidence equals the angle of reflection.','Koʻzgu nurni qanday burchak bilan kelsa, xuddi shunday burchak bilan qaytaradi: tushish burchagi qaytish burchagiga teng.','Зеркало отражает свет под тем же углом, под которым он падает: угол падения равен углу отражения.','تعكس المرآة الضوء بالزاوية نفسها التي يصل بها: زاوية السقوط تساوي زاوية الانعكاس.'],
 howA:['Turn the mirror until the beam reaches the lantern. Watch the two angles from the dashed line.','Nur fonusga yetguncha koʻzguni buring. Shtrix chiziqdan oʻlchangan ikki burchakni kuzating.','Поворачивай зеркало, пока луч не попадёт в фонарь. Следи за двумя углами от пунктирной линии.','أدر المرآة حتى يصل الشعاع إلى الفانوس، وراقب الزاويتين من الخط المتقطّع.'],
 turnL:['Turn left','Chapga bur','Повернуть влево','أدِر يسارًا'],turnR:['Turn right','Oʻngga bur','Повернуть вправо','أدِر يمينًا'],
 inc:['incidence','tushish','падение','السقوط'],ref:['reflection','qaytish','отражение','الانعكاس'],
 normal:['The dashed line is the normal: it stands straight out from the mirror.','Shtrix chiziq — normal: u koʻzgudan tik chiqadi.','Пунктир — это нормаль: она перпендикулярна зеркалу.','الخط المتقطّع هو العمود المقام: يخرج من المرآة باستقامة.'],
 qA:i=>[`The beam hit the mirror at ${i}° from the normal. At what angle from the normal did it bounce off?`,`Nur koʻzguga normaldan ${i}° burchak ostida tushdi. U normaldan qanday burchak bilan qaytdi?`,`Луч упал на зеркало под углом ${i}° к нормали. Под каким углом к нормали он отразился?`,`سقط الشعاع على المرآة بزاوية ${i}° من العمود المقام. بأيّ زاوية من العمود المقام انعكس؟`],
 ok:['Correct!','Toʻgʻri!','Верно!','صحيح!'],no:['Not quite. The answer is:','Unchalik emas. Javob:','Не совсем. Ответ:','ليس تمامًا. الجواب:'],
 next:['Next puzzle','Keyingi jumboq','Следующая головоломка','اللغز التالي'],
 win:['Light guided!','Nur yoʻlga solindi!','Луч направлен!','وُجِّه الضوء!'],
 who:['Ibn al-Haytham (about 965–1040), born in Basra and working in Cairo, wrote the Book of Optics (Kitab al-Manazir). He showed by experiments that we see because light travels from objects into our eyes, studied mirrors and the camera obscura, and insisted that ideas must be tested. He is often called a father of the scientific method.','Ibn al-Haysam (taxminan 965–1040) Basrada tugʻilgan va Qohirada ishlagan. U «Optika kitobi» (Kitob al-Manozir)ni yozgan. Tajribalar bilan biz nur narsalardan koʻzimizga kelgani uchun koʻrishimizni isbotlagan, koʻzgular va qorongʻi xonani (kamera-obskura) oʻrgangan, gʻoyalar sinab koʻrilishi kerak, degan. Uni koʻpincha ilmiy usulning otalaridan biri deb atashadi.','Ибн аль-Хайсам (около 965–1040), родом из Басры, работал в Каире и написал «Книгу оптики» («Китаб аль-Маназир»). Опытами он показал, что мы видим, потому что свет идёт от предметов в глаза, изучал зеркала и камеру-обскуру и требовал проверять идеи опытом. Его часто называют одним из отцов научного метода.','ابن الهيثم (نحو ٩٦٥–١٠٤٠م) وُلد في البصرة وعمل في القاهرة، وكتب «كتاب المناظر». أثبت بالتجارب أننا نرى لأن الضوء ينتقل من الأشياء إلى أعيننا، ودرس المرايا والبيت المظلم (الكاميرا المظلمة)، وأصرّ على اختبار الأفكار بالتجربة، ويُعدّ من روّاد المنهج العلمي.'],
 mirror:['mirror','koʻzgu','зеркало','مرآة'],wall:['stone wall','tosh devor','каменная стена','جدار حجري'],lantern:['lantern','fonus','фонарь','فانوس'],sun:['sunbeam','quyosh nuri','солнечный луч','شعاع الشمس']};
// mirror '/' turns (dx,dy)→(-dy,-dx); '\' turns (dx,dy)→(dy,dx) (screen y grows downward)
const mrTurn=(m,dx,dy)=>m==='/'?[-dy,-dx]:[dy,dx];
function mrGen(W,H,k){for(let t=0;t<800;t++){const r0=Math.floor(Math.random()*H);let x=0,y=r0,dx=1,dy=0,ok=true;const used=new Set([y*W+x]),path=[[x,y]],mir=[];
  const go=()=>{x+=dx;y+=dy;if(x<0||y<0||x>=W||y>=H||used.has(y*W+x))return false;used.add(y*W+x);path.push([x,y]);return true};
  for(let m=0;m<k&&ok;m++){const len=Math.floor(Math.random()*3);for(let s=0;s<len&&ok;s++)ok=go();if(!ok)break;
   const [ndx,ndy]=Math.random()<.5?[-dy,dx]:[dy,-dx];const tp=(ndx===-dy&&ndy===-dx)?'/':'\\';mir.push({x,y,m:tp});dx=ndx;dy=ndy;ok=go()}
  if(!ok)continue;const len=Math.floor(Math.random()*3);for(let s=0;s<len&&ok;s++)ok=go();if(!ok||mir.length<k)continue;
  if(mir.some(q=>q.x===x&&q.y===y))continue;if(Math.abs(x)+Math.abs(y-r0)<2)continue;
  return{W,H,r0,mir,tx:x,ty:y,path,used}}
 return{W,H,r0:0,mir:[],tx:W-1,ty:0,path:[[0,0]],used:new Set([0])}}
function mrTrace(P){let x=0,y=P.r0,dx=1,dy=0;const pts=[[-.55,P.r0+.5]];let hit=false;
 for(let n=0;n<300;n++){if(x<0||y<0||x>=P.W||y>=P.H){pts.push([x+.5-dx*.5,y+.5-dy*.5]);break}const c=P.cell[y*P.W+x];
  if(x===P.tx&&y===P.ty){pts.push([x+.5,y+.5]);hit=true;break}
  if(c&&c.wall){pts.push([x+.5-dx*.5,y+.5-dy*.5]);break}
  if(c&&c.m){pts.push([x+.5,y+.5]);[dx,dy]=mrTurn(c.m,dx,dy)}x+=dx;y+=dy}
 return{pts,hit}}
G('mirrors',{title:'Ibn al-Haytham’s Mirrors',subj:'Science',ages:[8,14],desc:'Turn and place mirrors to guide a sunbeam to the lantern. Discover the law of reflection.',
 t4:{uz:'Ibn al-Haysamning koʻzgulari',ru:'Зеркала Ибн аль-Хайсама',ar:'مرايا ابن الهيثم'},
 d4:{uz:'Quyosh nurini fonusga yetkazish uchun koʻzgularni buring va joylang. Nur qaytish qonunini kashf eting.',ru:'Поворачивай и ставь зеркала, чтобы направить солнечный луч к фонарю. Открой закон отражения.',ar:'أدِر المرايا وضعها لتوجّه شعاع الشمس إلى الفانوس، واكتشف قانون الانعكاس.'},
 run(ctx){
 css('mrcss',`.mrw{max-width:640px;margin:0 auto}.mrsv{display:block;width:100%;max-width:560px;margin:0 auto;touch-action:manipulation;user-select:none;-webkit-user-select:none}
 .mrsv *{pointer-events:none}.mrsv [data-c]{cursor:pointer;pointer-events:all}.mrbar{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:10px 0}.mrrng{width:100%;max-width:420px;accent-color:var(--pri);height:32px;display:block;margin:6px auto}
 .mrang{display:flex;gap:14px;justify-content:center;font-weight:800;flex-wrap:wrap}.mrang span{padding:4px 10px;border-radius:999px;background:var(--soft)}`);
 const lang=curLang(),T=k=>la4(MR_T[k]),rib=tl4('Read it to me','Oʻqib ber','Прочитай мне','اقرأ لي');
 const t=()=>tier(ctx,3),sub=()=>(ctx.lvl-1)%10;
 let mode='maze',labTurn=0;
 const showFact=()=>!ctx.p.mrFact||ctx.p.mrFact!==labDay();
 const shell=()=>{ctx.el.innerHTML=`<div class="mrw ${ctx.pre?'labbig':''}"${labDir()}>${t()>=1||(ctx.p.age||0)>=10?`${pickModes([{id:'maze',n:MR_T.maze,d:['Turn the mirrors so the sunbeam bounces to the lantern.','Quyosh nuri fonusga qaytsin deb koʻzgularni buring.','Поворачивай зеркала, чтобы луч отразился к фонарю.','أدِر المرايا لينعكس شعاع الشمس إلى الفانوس.']},{id:'lab',n:MR_T.lab,d:['Turn one mirror to any angle: light bounces off at the same angle it hits.','Bitta koʻzguni istalgan burchakka buring: nur qanday burchakda tushsa, shunday qaytadi.','Поверни зеркало на любой угол: луч отражается под тем же углом, под которым падает.','أدِر مرآة إلى أي زاوية: ينعكس الضوء بالزاوية نفسها التي سقط بها.']}],mode,{attr:'m'})}`:''}<div id="mrb"></div></div>`;
  $$('[data-m]',ctx.el).forEach(b=>b.onclick=()=>{mode=b.dataset.m;sfx('tap');shell()});mode==='lab'?lab():maze()};
 const factCard=()=>`<details class="labcard small" ${showFact()?'open':''}><summary style="font-weight:800;cursor:pointer">${esc(tl4('Who was Ibn al-Haytham?','Ibn al-Haysam kim edi?','Кто такой Ибн аль-Хайсам?','من هو ابن الهيثم؟'))}</summary><p style="margin:6px 0 0">${esc(T('who'))} ${sayBtn(T('who'),lang,rib)}</p></details>`;
 const next=()=>{labTurn++;if(t()===2&&labTurn%3===0)mode='lab';else if(mode==='lab'&&t()===2)mode='maze';shell()};
 function winPanel(box,first,extra=''){ctx.p.mrFact=labDay();save();sfx('good');
  box.insertAdjacentHTML('beforeend',`<div class="fb ok" style="text-align:center">${esc(T('lit'))}</div><p class="labcard small">${esc(T('rule'))}</p>${extra}`);
  setTimeout(()=>ctx.win(T('win'),first,next,'science'),900)}
 // ---------- maze ----------
 function maze(){const box=$('#mrb',ctx.el),tt=t(),s=sub();
  const place=tt>=1&&(tt===2||labTurn%2===1);
  const W=[4,5,6][tt]+(s>=6?1:0),H=tt===0?(s<4?4:5):W-(s%2);
  const k=tt===0?(s<3?1:s<7?2:3):tt===1?(s<5?2:3):(s<5?3:4)+(s>=8?1:0);
  let P,cell,tray=0,taps=0,used=false,solved=false;
  for(let g=0;g<30;g++){P=mrGen(W,H,k);if(P.mir.length===k)break}
  const init=()=>{cell={};taps=0;solved=false;const pts=new Set(P.path.map(([x,y])=>y*W+x));
   const free=shuffle([...Array(W*H).keys()].filter(i=>!pts.has(i)));
   if(place){const keepN=tt===2?Math.max(1,Math.floor(k/3)):1;P.mir.forEach((q,i)=>{if(i<keepN)cell[q.y*W+q.x]={m:Math.random()<.5?'/':'\\',fixed:1}});tray=k-Math.min(k,keepN)}
   else{P.mir.forEach(q=>cell[q.y*W+q.x]={m:Math.random()<.5?'/':'\\',fixed:1})}
   const walls=tt===0?(s>=5?1:0):tt===1?2+(s>=5?1:0):3+(s>=5?2:0),dec=tt===0?(s>=7?1:0):tt===1?(place?0:1):2;
   free.slice(0,walls).forEach(i=>cell[i]={wall:1});free.slice(walls,walls+dec).forEach(i=>cell[i]={m:Math.random()<.5?'/':'\\',fixed:1,dec:1});
   P.cell=cell;if(!place&&mrTrace(P).hit){const q=P.mir[0];const c=cell[q.y*W+q.x];c.m=c.m==='/'?'\\':'/'}};
  init();for(let g=0;g<20&&mrTrace(P).hit;g++){P=mrGen(W,H,k);init()}
  const C=60,ox=C*.75;
  const draw=()=>{const tr=mrTrace(P);const vb=`0 0 ${ox+W*C+4} ${H*C+4}`;
   let g=`<rect x="${ox}" y="0" width="${W*C}" height="${H*C}" rx="10" fill="#EFE6D6"/>`;
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=ox+x*C,Y=y*C,c=cell[y*W+x];g+=`<rect x="${X+2}" y="${Y+2}" width="${C-4}" height="${C-4}" rx="8" fill="${(x+y)%2?'#F7F1E6':'#F2EADB'}"/>`;
    if(c&&c.wall)g+=`<g><rect x="${X+4}" y="${Y+4}" width="${C-8}" height="${C-8}" rx="6" fill="#9C8466"/><path d="M${X+4} ${Y+C/2}h${C-8}M${X+C/2} ${Y+4}v${C/2-4}M${X+C/3} ${Y+C/2}v${C/2-4}M${X+C*2/3} ${Y+C/2}v${C/2-4}" stroke="#7D6950" stroke-width="2"/></g>`;
    if(c&&c.m){const d=c.m==='/'?`M${X+10} ${Y+C-10}L${X+C-10} ${Y+10}`:`M${X+10} ${Y+10}L${X+C-10} ${Y+C-10}`;g+=`<path d="${d}" stroke="#6E7F92" stroke-width="10" stroke-linecap="round"/><path d="${d}" stroke="#DDE9F5" stroke-width="5" stroke-linecap="round"/>${c.fixed&&place?`<circle cx="${X+C/2}" cy="${Y+C/2}" r="5" fill="#5A6470"/>`:''}`}
    if(x===P.tx&&y===P.ty)g+=`${tr.hit?`<circle cx="${X+C/2}" cy="${Y+C/2}" r="${C*.48}" fill="#FFD36B" opacity=".55"/>`:''}<image href="art/stk-lantern.webp" x="${X+8}" y="${Y+6}" width="${C-16}" height="${C-12}" opacity="${tr.hit?1:.6}"/>`;
    g+=`<rect data-c="${x},${y}" x="${X}" y="${Y}" width="${C}" height="${C}" fill="transparent"><title>${esc(c&&c.wall?T('wall'):c&&c.m?T('mirror'):x===P.tx&&y===P.ty?T('lantern'):'')}</title></rect>`}
   const sy=P.r0*C+C/2;g=`<g><rect x="2" y="${sy-C*.38}" width="${ox-8}" height="${C*.76}" rx="8" fill="#3E4A5E"/><circle cx="${ox*.45}" cy="${sy}" r="${C*.2}" fill="#FFC94A"/>${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<path d="M${ox*.45+Math.cos(a)*C*.25} ${sy+Math.sin(a)*C*.25}l${Math.cos(a)*5} ${Math.sin(a)*5}" stroke="#FFC94A" stroke-width="2.5" stroke-linecap="round"/>`}).join('')}</g>`+g;
   const pl=tr.pts.map(([x,y])=>`${(ox+x*C).toFixed(1)},${(y*C).toFixed(1)}`).join(' ');
   g+=`<polyline points="${pl}" fill="none" stroke="#FFB300" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" opacity=".35"/><polyline points="${pl}" fill="none" stroke="#FFE08A" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;
   box.innerHTML=`<p class="prompt">${esc(T(place?'howP':'howR'))} ${sayBtn(T(place?'howP':'howR'),lang,rib)}</p>${place?`<p class="pill" style="display:inline-block">${esc(la4(MR_T.left(tray)))}</p>`:''}<svg class="mrsv" viewBox="${vb}" role="img" aria-label="${esc(T('maze'))}" style="direction:ltr">${g}</svg>
   <div class="mrbar"><button class="btn" id="mrr">${esc(T('reset'))}</button>${tt===0&&!place?`<button class="btn" id="mrh">${esc(T('hint'))}</button>`:''}</div>${factCard()}`;
   $$('[data-c]',box).forEach(r=>r.onclick=()=>{if(solved)return;const[x,y]=r.dataset.c.split(',').map(Number),i=y*W+x,c=cell[i];if(x===P.tx&&y===P.ty)return;
    if(c&&c.wall)return;taps++;
    if(c&&c.m){if(c.fixed||!place)c.m=c.m==='/'?'\\':'/';else if(c.m==='/')c.m='\\';else{delete cell[i];tray++}}
    else if(place&&tray>0){cell[i]={m:'/'};tray--}else return;
    sfx('tap');check()});
   $('#mrr',box).onclick=()=>{used=true;init();sfx('whoosh');draw()};
   if($('#mrh',box))$('#mrh',box).onclick=()=>{used=true;const q=P.mir.find(q=>cell[q.y*W+q.x].m!==q.m);if(q){cell[q.y*W+q.x].m=q.m;sfx('pop');check()}}};
  const check=()=>{draw();if(mrTrace(P).hit&&!solved){solved=true;$$('#mrr,#mrh',box).forEach(b=>b.disabled=true);winPanel(box,!used&&taps<=k*2+2)}};
  draw()}
 // ---------- angle lab ----------
 function lab(){const box=$('#mrb',ctx.el),tt=Math.max(1,t()),step=tt===1?15:sub()<5?10:5;
  const Wd=360,Ht=260,px=200,py=150;let sx,sy,phi,sol,tx,ty,tries=0;
  const refl=(f)=>{const dx=px-sx,dy=py-sy,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;const r=f*Math.PI/180,nx=-Math.sin(r),ny=Math.cos(r);const d=ux*nx+uy*ny;return{ux,uy,rx:ux-2*d*nx,ry:uy-2*d*ny,nx,ny,d}};
  for(let g=0;g<400;g++){sx=20;sy=30+Math.random()*200;sol=(Math.floor(Math.random()*(150/step))*step-75);sol=Math.round(sol/step)*step;const R=refl(sol);if(Math.abs(R.d)<.15)continue;const dist=110+Math.random()*50;tx=px+R.rx*dist;ty=py+R.ry*dist;
   if(tx<30||tx>Wd-25||ty<25||ty>Ht-25)continue;const segd=Math.abs((py-sy)*tx-(px-sx)*ty+px*sy-py*sx)/Math.hypot(py-sy,px-sx);if(segd<40&&tx<px)continue;break}
  phi=sol+step*(Math.random()<.5?2:-2);if(phi>Math.floor(85/step)*step)phi-=step*4;if(phi<-Math.floor(85/step)*step)phi+=step*4;
  let done=false;
  const lim=Math.floor(85/step)*step;
  const ray=(R)=>{let t1=1e4;if(R.rx>1e-6)t1=Math.min(t1,(Wd-px)/R.rx);if(R.rx<-1e-6)t1=Math.min(t1,-px/R.rx);if(R.ry>1e-6)t1=Math.min(t1,(Ht-py)/R.ry);if(R.ry<-1e-6)t1=Math.min(t1,-py/R.ry);return t1};
  const draw=()=>{const R=refl(phi);const len=ray(R);const ex=px+R.rx*len,ey=py+R.ry*len;
   const tdist=Math.abs((tx-px)*R.ry-(ty-py)*R.rx),ahead=(tx-px)*R.rx+(ty-py)*R.ry>0;const hit=ahead&&tdist<14&&Math.abs(phi-sol)<step/2;
   const n0=R.d<0?1:-1,nX=R.nx*n0,nY=R.ny*n0;// normal on the incoming side
   const inc=Math.round(Math.acos(Math.min(1,Math.abs(R.d)))*180/Math.PI);
   const r=phi*Math.PI/180,mx=Math.cos(r)*46,my=Math.sin(r)*46;
   const arc=(ax,ay,col)=>{const a1=Math.atan2(nY,nX),a2=Math.atan2(ay,ax);let da=a2-a1;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;const rr=30,x1=px+Math.cos(a1)*rr,y1=py+Math.sin(a1)*rr,x2=px+Math.cos(a2)*rr,y2=py+Math.sin(a2)*rr;return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}A${rr} ${rr} 0 0 ${da>0?1:0} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${col}" stroke-width="3"/>`};
   box.innerHTML=`<p class="prompt">${esc(T('howA'))} ${sayBtn(T('howA')+' '+T('normal'),lang,rib)}</p>
   <svg class="mrsv" viewBox="0 0 ${Wd} ${Ht}" role="img" aria-label="${esc(T('lab'))}" style="direction:ltr"><rect width="${Wd}" height="${Ht}" rx="14" fill="#1F2738"/>
   <path d="M${px-nX*70} ${py-nY*70}L${px+nX*90} ${py+nY*90}" stroke="#9AA6BD" stroke-width="2" stroke-dasharray="6 6"/>
   ${arc(-R.ux,-R.uy,'#7FC8F8')}${arc(R.rx,R.ry,'#F7B267')}
   <line x1="${sx}" y1="${sy}" x2="${px}" y2="${py}" stroke="#FFE08A" stroke-width="4"/><line x1="${px}" y1="${py}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#FFE08A" stroke-width="4" opacity=".95"/>
   <circle cx="${sx}" cy="${sy}" r="12" fill="#FFC94A"/>
   ${hit?`<circle cx="${tx}" cy="${ty}" r="26" fill="#FFD36B" opacity=".5"/>`:''}<image href="art/stk-lantern.webp" x="${tx-18}" y="${ty-20}" width="36" height="40" opacity="${hit?1:.65}"/>
   <path d="M${px-mx} ${py-my}L${px+mx} ${py+my}" stroke="#6E7F92" stroke-width="10" stroke-linecap="round"/><path d="M${px-mx} ${py-my}L${px+mx} ${py+my}" stroke="#DDE9F5" stroke-width="5" stroke-linecap="round"/>
   <text x="${Wd-10}" y="20" fill="#E8E2D0" font-size="13" text-anchor="end">${esc(tl4('Mirror','Koʻzgu','Зеркало','المرآة'))}: ${phi}°</text></svg>
   <div class="mrang"><span style="color:#2F7FB5">${esc(T('inc'))}: ${inc}°</span><span style="color:#C06A12">${esc(T('ref'))}: ${inc}°</span></div>
   <input type="range" class="mrrng" min="${-lim}" max="${lim}" step="${step}" value="${phi}" aria-label="${esc(T('lab'))}" ${done?'disabled':''}>
   <div class="mrbar"><button class="btn" id="mrl" ${done?'disabled':''}>⟲ ${esc(T('turnL'))}</button><button class="btn" id="mrr2" ${done?'disabled':''}>${esc(T('turnR'))} ⟳</button></div><div id="mrq"></div>${factCard()}`;
   const set=v=>{if(done)return;phi=Math.max(-lim,Math.min(lim,v));tries++;sfx('tap');draw()};
   $('.mrrng',box).oninput=e=>set(+e.target.value);$('#mrl',box).onclick=()=>set(phi-step);$('#mrr2',box).onclick=()=>set(phi+step);
   if(hit&&!done){done=true;draw();const q=$('#mrq',box);const opts=[...new Set([inc,inc===45?inc+20:90-inc,Math.min(170,inc*2)])];while(opts.length<3)opts.push(opts[opts.length-1]+15);
    const sh=shuffle(opts);sfx('good');
    labAsk(q,{q:la4(MR_T.qA(inc)),opts:sh.map(v=>({t:v+'°'})),onSubmit:k=>{const ok=sh[k]===inc;ok?sfx('good'):sfx('bad');
     q.insertAdjacentHTML('beforeend',`<div class="fb ${ok?'ok':'bad'}">${esc(ok?T('ok'):T('no')+' '+inc+'°')}</div>`);winPanel(q,ok&&tries<=8)}})}};
  draw()}
 shell();
}});
