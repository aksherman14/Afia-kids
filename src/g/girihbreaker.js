// ================= GIRIH BREAKER (g/girihbreaker.js) =================
// Brick breaker whose bricks are pieces of Islamic geometric (girih) patterns. Geometric only — no calligraphy, no sacred text.
// Learning toggle: angle-of-reflection overlay (angle in = angle out), on by default for the first 5 levels.
// Clearing a level reveals the finished pattern and a short note on where it comes from. Uses skArena from g/archery.js.
const GIR_T={
 hint:{en:'Move the paddle with your finger or the arrow keys. Tap to launch the ball and clear every tile.',uz:'Raketkani barmoq yoki strelka tugmalari bilan suring. Toʻpni uchirish uchun bosing va barcha koshinlarni sindiring.',ru:'Двигай ракетку пальцем или стрелками. Нажми, чтобы запустить мяч, и разбей все плитки.',ar:'حرّك المضرب بإصبعك أو بالأسهم. اضغط لإطلاق الكرة وكسّر كل البلاطات.'},
 tap:{en:'Tap to launch',uz:'Uchirish uchun bosing',ru:'Нажми, чтобы запустить',ar:'اضغط للإطلاق'},
 tiles:{en:'Tiles',uz:'Koshinlar',ru:'Плитки',ar:'البلاطات'},balls:{en:'Balls',uz:'Toʻplar',ru:'Мячи',ar:'الكرات'},
 angOn:{en:'Angle guide: on',uz:'Burchak koʻrsatkichi: yoniq',ru:'Углы: вкл.',ar:'دليل الزوايا: ظاهر'},angOff:{en:'Angle guide: off',uz:'Burchak koʻrsatkichi: oʻchiq',ru:'Углы: выкл.',ar:'دليل الزوايا: مخفي'},
 law:{en:'Angle in = angle out. Both angles are measured from the dashed line (the normal), which stands straight out from the surface.',uz:'Tushish burchagi = qaytish burchagi. Ikkala burchak ham sirtga tik turgan uzuq chiziqdan (normal) oʻlchanadi.',ru:'Угол падения = углу отражения. Оба угла отсчитываются от пунктира (нормали), перпендикулярного поверхности.',ar:'زاوية السقوط = زاوية الانعكاس. تُقاس الزاويتان من الخط المتقطّع (العمودي) القائم على السطح.'},
 paddle:{en:'The paddle is special: where the ball hits it changes the angle.',uz:'Raketka boshqacha: toʻp qayeriga tegsa, burchak shunga qarab oʻzgaradi.',ru:'Ракетка особая: угол зависит от того, куда попал мяч.',ar:'المضرب مختلف: مكان ارتطام الكرة به يغيّر الزاوية.'},
 clear:{en:'Pattern complete!',uz:'Naqsh tayyor!',ru:'Узор готов!',ar:'اكتمل النقش!'},
 lost:{en:'Out of balls. The pattern is waiting — try again!',uz:'Toʻplar tugadi. Naqsh kutyapti — yana urinib koʻring!',ru:'Мячи закончились. Узор ждёт — попробуй ещё!',ar:'نفدت الكرات. النقش ينتظرك — حاول مجددًا!'},
 where:{en:'Where this pattern comes from',uz:'Bu naqsh qayerdan',ru:'Откуда этот узор',ar:'من أين هذا النقش'},
 left:{en:'left',uz:'qoldi',ru:'осталось',ar:'متبقية'},
 pat:{khatam:{en:'Eight-point star (khatam)',uz:'Sakkiz qirrali yulduz (xotam)',ru:'Восьмиконечная звезда (хатам)',ar:'النجمة الثمانية (الخاتم)'},
  trihex:{en:'Hexagons and triangles',uz:'Oltiburchak va uchburchaklar',ru:'Шестиугольники и треугольники',ar:'سداسيات ومثلثات'},
  star6:{en:'Six-point stars',uz:'Olti qirrali yulduzlar',ru:'Шестиконечные звёзды',ar:'النجوم السداسية'},
  star8:{en:'Eight-point rosettes',uz:'Sakkiz qirrali gullar',ru:'Восьмилучевые розетки',ar:'الوريدات الثمانية'},
  rose10:{en:'Ten-point girih rosettes',uz:'Oʻn qirrali girih gullari',ru:'Десятилучевые розетки гирих',ar:'وريدات الگره العشرية'}}};
const GIR_NOTES={
 khatam:{en:'Two overlapping squares make an eight-point star, called khatam. It appears in tilework and carved wood from Morocco to Bukhara.',uz:'Ikki kvadrat ustma-ust qoʻyilsa, sakkiz qirrali yulduz — xotam hosil boʻladi. U Marokashdan Buxorogacha koshin va yogʻoch oʻymakorligida uchraydi.',ru:'Два наложенных квадрата дают восьмиконечную звезду — хатам. Её можно встретить в изразцах и резьбе по дереву от Марокко до Бухары.',ar:'مربّعان متداخلان يصنعان نجمة ثمانية تُسمّى «الخاتم». تظهر في البلاط والخشب المنقوش من المغرب إلى بخارى.'},
 trihex:{en:'Hexagons and triangles fit together with no gaps. Craftsmen drew grids like this with only a compass and a straightedge, then built star patterns on top of them.',uz:'Oltiburchak va uchburchaklar boʻshliqsiz birlashadi. Ustalar bunday toʻrlarni faqat sirkul va chizgʻich bilan chizib, ustiga yulduzli naqshlar qurishgan.',ru:'Шестиугольники и треугольники складываются без щелей. Мастера чертили такие сетки только циркулем и линейкой, а поверх строили звёздные узоры.',ar:'تتلاءم السداسيات والمثلثات دون فراغات. رسم الحرفيون شبكات كهذه بالفرجار والمسطرة فقط ثم بنوا فوقها نقوش النجوم.'},
 star6:{en:'The Alhambra in Granada, Spain (1200s–1300s) is famous for its tile panels full of star patterns, all built from circles and straight lines.',uz:'Ispaniyaning Granada shahridagi Alhambra saroyi (XIII–XIV asrlar) yulduzli naqshlarga boy koshin panellari bilan mashhur — barchasi aylana va toʻgʻri chiziqlardan qurilgan.',ru:'Альгамбра в Гранаде (Испания, XIII–XIV вв.) славится изразцовыми панелями со звёздными узорами — все они построены из окружностей и прямых.',ar:'تشتهر الحمراء في غرناطة بإسبانيا (القرنان 13–14) بألواح بلاطها المليئة بنقوش النجوم، وكلها مبنية من دوائر وخطوط مستقيمة.'},
 star8:{en:'On the Registan in Samarkand, the madrasas of Ulugh Beg, Sher-Dor and Tilya-Kori are covered with glazed tiles in star and rosette patterns.',uz:'Samarqanddagi Registon maydonida Ulugʻbek, Sherdor va Tillakori madrasalari yulduz va gul naqshli sirli koshinlar bilan qoplangan.',ru:'На Регистане в Самарканде медресе Улугбека, Шердор и Тилля-Кари покрыты глазурованными плитками со звёздами и розетками.',ar:'في ساحة ريگستان بسمرقند تكسو البلاطاتُ المزججة بنقوش النجوم والوريدات مدارسَ أُلُغ بيك وشير دار وطلا كاري.'},
 rose10:{en:'Girih means “knot” in Persian. At the Darb-i Imam shrine in Isfahan (1453) craftsmen made ten-fold girih patterns; in 2007 scientists showed how close they are to modern “quasicrystal” maths.',uz:'Girih forscha «tugun» degani. Isfahondagi Darbi Imom maqbarasida (1453) ustalar oʻn qirrali girih naqshlarini yasagan; 2007-yilda olimlar ular zamonaviy «kvazikristall» matematikasiga qanchalik yaqinligini koʻrsatishgan.',ru:'«Гирих» по-персидски значит «узел». В мавзолее Дарб-и Имам в Исфахане (1453) мастера выложили десятилучевые узоры гирих; в 2007 году учёные показали, как близки они к современной математике «квазикристаллов».',ar:'«گره» تعني «العقدة» بالفارسية. في مزار درب الإمام بأصفهان (1453) صنع الحرفيون نقوش گره عشرية، وفي 2007 بيّن العلماء قربها من رياضيات «أشباه البلورات» الحديثة.'},
 extra:[{en:'Abu al-Wafaʼ al-Buzjani (940–998) wrote a book of geometric constructions to help craftsmen draw shapes like these exactly.',uz:'Abul Vafo al-Buzjoniy (940–998) ustalarga bunday shakllarni aniq chizishda yordam beradigan geometrik yasashlar kitobini yozgan.',ru:'Абу-ль-Вафа аль-Бузджани (940–998) написал книгу геометрических построений, чтобы помочь мастерам точно чертить такие фигуры.',ar:'كتب أبو الوفاء البوزجاني (940–998) كتابًا في الإنشاءات الهندسية يساعد الحرفيين على رسم أشكال كهذه بدقة.'},
  {en:'The Topkapı Scroll, kept in Istanbul, is an old pattern book: almost 30 metres of drawings that show how girih designs were planned.',uz:'Istanbulda saqlanayotgan «Toʻpqopi oʻrami» — qadimiy naqshlar kitobi: girih naqshlari qanday rejalashtirilganini koʻrsatuvchi qariyb 30 metrlik chizmalar.',ru:'«Свиток Топкапы», хранящийся в Стамбуле, — старинная книга узоров: почти 30 метров чертежей, показывающих, как задумывались узоры гирих.',ar:'«لفافة طوب قابي» المحفوظة في إسطنبول كتاب نقوش قديم: نحو 30 مترًا من الرسوم تبيّن كيف خُطّطت تصاميم الگره.'}]};
// [tile fill A, tile fill B, line, background]
const GIR_PAL=[['#1f6fa8','#3fa7b5','#f2d27a','#0f2235'],['#b5532f','#e0a25a','#fbe9c6','#2b1a12'],['#2f7d5b','#e9efe4','#d9b44a','#13261d'],['#28408f','#6ac1c9','#f5e6b8','#0e1430'],['#8c2f4a','#d98c5f','#f7e3b0','#231218']];
const GIR_PATS=['khatam','trihex','star6','star8','rose10'];
const gir_poly=(cx,cy,n,R,rot)=>[...Array(n)].map((_,k)=>[cx+R*Math.cos(rot+k*2*Math.PI/n),cy+R*Math.sin(rot+k*2*Math.PI/n)]);
// pattern generators → [{pts,c}] (c = colour slot 0/1); x0..x1, y0..y1 = brick area
function gir_pattern(kind,a,x0,y0,x1,y1){
 const out=[],add=(pts,c)=>{if(pts.every(([x,y])=>x>=x0&&x<=x1&&y>=y0&&y<=y1))out.push({pts,c})},cx=(x0+x1)/2;
 if(kind==='khatam'){const s=a*(1+Math.SQRT2),Ro=a/(2*Math.sin(Math.PI/8));const n=Math.ceil((x1-x0)/s)+2;
  for(let j=0;j<12;j++)for(let i=-n;i<=n;i++){add(gir_poly(cx+i*s,y0+Ro+j*s,8,Ro,Math.PI/8),0);add(gir_poly(cx+(i+.5)*s,y0+Ro+(j+.5)*s,4,a/Math.SQRT2,0),1)}}
 else if(kind==='trihex'){const h=Math.sqrt(3)*a,n=Math.ceil((x1-x0)/a)+2;
  for(let j=0;j<14;j++)for(let i=-n;i<=n;i++){const c=[cx+i*2*a+(j%2)*a,y0+a*.9+j*h];add(gir_poly(c[0],c[1],6,a,0),0);
   add([[c[0]+a,c[1]],[c[0]+a/2,c[1]+h/2],[c[0]+1.5*a,c[1]+h/2]],1);add([[c[0]+a,c[1]],[c[0]+1.5*a,c[1]-h/2],[c[0]+a/2,c[1]-h/2]],1)}}
 else if(kind==='star6'){const tip=a*Math.sqrt(3),dy=tip*Math.sqrt(3),n=Math.ceil((x1-x0)/tip)+2,ins=pts=>pts.every(([x,y])=>x>=x0&&x<=x1&&y>=y0&&y<=y1);
  for(let j=0;j<10;j++)for(let i=-n;i<=n;i++){const X=cx+i*2*tip+(j%2)*tip,Y=y0+tip*.9+j*dy;const hx=gir_poly(X,Y,6,a,Math.PI/6);
   const tri=[];for(let k=0;k<6;k++){const p1=hx[k],p2=hx[(k+1)%6],m=Math.PI/6+(k+.5)*Math.PI/3;tri.push([p1,[X+tip*Math.cos(m),Y+tip*Math.sin(m)],p2])}
   if(ins(hx.concat(...tri))){add(hx,0);tri.forEach(t=>add(t,1))}
   add(gir_poly(X+tip,Y+tip/Math.sqrt(3),6,tip*.2,0),1)}}
 else if(kind==='star8'){const R2=a*1.6,s=2*R2,n=Math.ceil((x1-x0)/s)+2;
  for(let j=0;j<8;j++)for(let i=-n;i<=n;i++){const X=cx+i*s+(n%2?0:s/2)*0,Y=y0+R2+j*s,oc=gir_poly(X,Y,8,a,Math.PI/8);
   const tri=oc.map((p1,k)=>{const p2=oc[(k+1)%8],m=Math.PI/8+(k+.5)*Math.PI/4;return[p1,[X+R2*Math.cos(m),Y+R2*Math.sin(m)],p2]});
   if(oc.concat(...tri).every(([x,y])=>x>=x0&&x<=x1&&y>=y0&&y<=y1)){add(oc,0);tri.forEach(t=>add(t,1))}
   add(gir_poly(X+s/2,Y+s/2,4,s*.2,0),1)}}
 else{const Rd=a,sd=2*Rd*Math.sin(Math.PI/10),apd=Rd*Math.cos(Math.PI/10),app=sd/(2*Math.tan(Math.PI/5)),rp=sd/(2*Math.sin(Math.PI/5)),out1=apd+app+rp,s=out1*2*1.0,n=Math.ceil((x1-x0)/s)+2;
  for(let j=0;j<6;j++)for(let i=-n;i<=n;i++){const X=cx+i*s+(j%2)*s/2,Y=y0+out1+j*s*.88,dec=gir_poly(X,Y,10,Rd,0);
   const pens=[];for(let k=0;k<10;k++){const th=(k+.5)*Math.PI/5,pc=[X+(apd+app)*Math.cos(th),Y+(apd+app)*Math.sin(th)];pens.push(gir_poly(pc[0],pc[1],5,rp,th))}
   if(dec.concat(...pens).every(([x,y])=>x>=x0&&x<=x1&&y>=y0&&y<=y1)){add(dec,0);pens.forEach(q=>add(q,1))}}}
 return out}
// closest point on a convex polygon's boundary
function gir_close(pts,x,y){let bx=0,by=0,bd=1e9;for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;let t=((x-a[0])*dx+(y-a[1])*dy)/l;t=Math.max(0,Math.min(1,t));const px=a[0]+t*dx,py=a[1]+t*dy,d=(px-x)**2+(py-y)**2;if(d<bd){bd=d;bx=px;by=py}}return[bx,by,Math.sqrt(bd)]}
function gir_inside(pts,x,y){let s=0;for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],c=(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]);if(c!==0){if(s===0)s=Math.sign(c);else if(Math.sign(c)!==s)return false}}return true}

AG('girihbreaker',{title:'Girih Breaker',desc:'Brick breaker with Islamic geometric tiles. Clear a level to reveal the pattern; turn on the angle guide to see reflection at work.',
 t4:{en:'Girih Breaker',uz:'Girih sindirgich',ru:'Гирих-разбивалка',ar:'كاسر الگره'},
 d4:{en:'Brick breaker with Islamic geometric tiles. Clear a level to reveal the pattern; turn on the angle guide to see reflection at work.',uz:'Islomiy geometrik koshinlarni sindiring. Bosqichni tozalab naqshni oching; aks etishni koʻrish uchun burchak koʻrsatkichini yoqing.',ru:'Арканоид с исламскими геометрическими плитками. Очисти уровень, чтобы открыть узор; включи углы и посмотри на отражение.',ar:'لعبة كسر البلاط بنقوش هندسية إسلامية. نظّف المرحلة لتكشف النقش، وشغّل دليل الزوايا لترى الانعكاس.'},
 ages:[8,14],run(ctx){
 const p=ctx.p,lang=curLang(),pre=isPreReader(p),W=360,H=520;
 const A=skArena(ctx,{W,H,mw:480,modes:[],mode:'play',key:'girihbreaker',onMode:()=>{}}),g=A.g;
 const pz=()=>{if(!A.cv.isConnected){removeEventListener('llc-pause',pz);removeEventListener('blur',pz);return}if(A.live())A.pause(true)};addEventListener('llc-pause',pz);addEventListener('blur',pz);
 const day=Math.floor(Date.now()/864e5);
 let guide=p.girAng!=null?p.girAng:ctx.lvl<=5,R=null,parts=[],marks=[],px=W/2,keys={l:0,r:0};
 const ui=()=>{A.extra(`<div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><button class="btn sm" id="gang" aria-pressed="${guide}">${esc(L4(guide?GIR_T.angOn:GIR_T.angOff))}</button></div>${guide?`<p class="small muted" style="margin:6px 0 0">${esc(L4(GIR_T.law))} ${esc(L4(GIR_T.paddle))}</p>`:''}<div id="gnote"></div>`);
  $('#gang',ctx.el).onclick=()=>{guide=!guide;p.girAng=guide;save();const n=$('#gnote',ctx.el).innerHTML;ui();$('#gnote',ctx.el).innerHTML=n}};
 function newLevel(){A.clear();const t=tier(ctx,5),lv=ctx.lvl;
  const avail=GIR_PATS.slice(0,Math.min(5,2+t)),kind=avail[(lv+day)%avail.length],pal=GIR_PAL[(lv+day+t)%GIR_PAL.length];
  const a={khatam:[26,24,22,20,18],trihex:[36,34,32,30,28],star6:[28,26,24,23,22],star8:[24,23,22,22,21],rose10:[28,26,24,23,23]}[kind][t];
  const rows=[150,170,200,220,240][t];let tiles=gir_pattern(kind,a,12,46,W-12,46+rows).map(q=>({...q,hp:1,max:1,bb:q.pts.reduce((b,[x,y])=>[Math.min(b[0],x),Math.min(b[1],y),Math.max(b[2],x),Math.max(b[3],y)],[1e9,1e9,-1e9,-1e9])}));
  // stronger tiles from tier 1: the centre pieces (colour slot 0) of every other motif take 2 hits
  const frac=[0,.3,.5,.7,.9][t];tiles.forEach((q,i)=>{if(q.c===0&&((i*7+lv)%10)/10<frac){q.hp=q.max=2}});
  const spd=[230,255,280,305,330][t]+Math.min(20,(lv-1)%6*4),pw=pre?120:[96,88,80,72,66][t];
  R={kind,pal,tiles,n:tiles.length,spd,pw,lives:3,ball:null,held:true,done:false,broke:0,rev:0};px=W/2;marks=[];parts=[];
  A.setScore(0,L4(GIR_T.tiles));A.goal(`${L4(GIR_T.pat[kind])} · ${L4(GIR_T.balls)} ${R.lives}`);A.task('')}
 const hud=()=>{A.setScore(R.broke,L4(GIR_T.tiles));A.goal(`${L4(GIR_T.pat[R.kind])} · ${L4(GIR_T.balls)} ${R.lives}`)};
 const PY=H-34,BR=6;
 const launch=()=>{if(!R||!R.held||R.done)return;R.held=false;const a=-Math.PI/2+(px<W/2?.5:-.5);R.ball={x:px,y:PY-BR-1,vx:Math.cos(a)*R.spd,vy:Math.sin(a)*R.spd};sfx('tap')};
 const mark=(x,y,nx,ny,vin,vout)=>{if(!guide)return;const din=Math.round(Math.acos(Math.min(1,Math.abs(vin[0]*nx+vin[1]*ny)/Math.hypot(...vin)))*180/Math.PI);marks.push({x,y,nx,ny,vin,vout,deg:din,t:1.6});if(marks.length>3)marks.shift()};
 function reflect(b,nx,ny,cx,cy){const d=b.vx*nx+b.vy*ny;if(d>=0)return false;const vin=[b.vx,b.vy];b.vx-=2*d*nx;b.vy-=2*d*ny;mark(cx,cy,nx,ny,vin,[b.vx,b.vy]);return true}
 function step(dt){if(!R||R.done)return;const sp=(keys.r-keys.l)*420*dt;if(sp)px=Math.max(R.pw/2,Math.min(W-R.pw/2,px+sp));
  marks.forEach(m=>m.t-=dt);marks=marks.filter(m=>m.t>0);
  const b=R.ball;if(R.held||!b)return;const n=Math.max(1,Math.ceil(Math.hypot(b.vx,b.vy)*dt/3));
  for(let s=0;s<n;s++){b.x+=b.vx*dt/n;b.y+=b.vy*dt/n;
   if(b.x<BR){b.x=BR;reflect(b,1,0,0,b.y)&&sfx('tap')}if(b.x>W-BR){b.x=W-BR;reflect(b,-1,0,W,b.y)&&sfx('tap')}if(b.y<BR){b.y=BR;reflect(b,0,1,b.x,0)&&sfx('tap')}
   // paddle: offset decides angle (up to 60° from vertical)
   if(b.vy>0&&b.y+BR>=PY&&b.y+BR<=PY+14&&Math.abs(b.x-px)<=R.pw/2+BR){const off=Math.max(-1,Math.min(1,(b.x-px)/(R.pw/2))),a=-Math.PI/2+off*Math.PI/3,sp=Math.hypot(b.vx,b.vy);b.vx=Math.cos(a)*sp;b.vy=Math.sin(a)*sp;b.y=PY-BR;sfx('tap')}
   if(b.y>H+20){R.lives--;R.ball=null;R.held=true;sfx('bad');hud();if(R.lives<=0){R.done=true;A.after(600,()=>A.finish({ok:false,msg:L4(GIR_T.lost),skill:'geometry',next:newLevel}))}return}
   for(const q of R.tiles){if(q.hp<=0||b.x<q.bb[0]-BR||b.x>q.bb[2]+BR||b.y<q.bb[1]-BR||b.y>q.bb[3]+BR)continue;
    let [cx,cy,d]=gir_close(q.pts,b.x,b.y);let nx,ny;
    if(gir_inside(q.pts,b.x,b.y)){nx=b.x-cx;ny=b.y-cy;const l=Math.hypot(nx,ny)||1;nx=-nx/l;ny=-ny/l}else{if(d>=BR)continue;nx=(b.x-cx)/(d||1);ny=(b.y-cy)/(d||1)}
    b.x=cx+nx*(BR+.5);b.y=cy+ny*(BR+.5);reflect(b,nx,ny,cx,cy);q.hp--;
    if(q.hp<=0){R.broke++;sfx('pop');const c=q.pts.reduce((s,[x,y])=>[s[0]+x/q.pts.length,s[1]+y/q.pts.length],[0,0]);burst(parts,c[0],c[1],R.pal[q.c],10,120);hud();
     const sp=Math.hypot(b.vx,b.vy),tgt=R.spd*(1+Math.min(.18,R.broke*.004));b.vx*=tgt/sp;b.vy*=tgt/sp;
     if(R.tiles.every(t=>t.hp<=0)){R.done=true;R.ball=null;sfx('win');A.after(1500,win)}}else sfx('tap');
    break}
   // never let the ball travel almost flat
   if(Math.abs(b.vy)<R.spd*.18){const sp=Math.hypot(b.vx,b.vy);b.vy=(b.vy<0?-1:1)*R.spd*.18;b.vx=Math.sign(b.vx||1)*Math.sqrt(Math.max(0,sp*sp-b.vy*b.vy))}}}
 function win(){const ns=[GIR_NOTES[R.kind],GIR_NOTES.extra[(ctx.lvl+day)%2]],tx=ns.map(L4).join(' ');
  const nb=$('#gnote',ctx.el);if(nb)nb.innerHTML=`<div class="card" style="margin:10px 0 0;padding:12px"${skAr()}><b>${esc(L4(GIR_T.where))}: ${esc(L4(GIR_T.pat[R.kind]))}</b> ${sayBtn(tx,lang,L4(SKT.listen))}<p style="margin:6px 0 0">${esc(tx)}</p></div>`;
  A.best(ctx.lvl);A.finish({ok:true,msg:L4(GIR_T.clear),skill:'geometry',next:newLevel})}
 const path=(pts)=>{g.beginPath();pts.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x,y));g.closePath()};
 function draw(dt){if(!R)return;const pal=R.pal;g.fillStyle=pal[3];g.fillRect(0,0,W,H);
  // ghost of the whole pattern (so the child sees what they are revealing)
  g.strokeStyle=pal[2]+'33';g.lineWidth=1;R.tiles.forEach(q=>{path(q.pts);g.stroke()});
  if(R.done&&R.tiles.every(t=>t.hp<=0)){R.rev=Math.min(1,R.rev+dt*1.2);g.globalAlpha=R.rev;R.tiles.forEach(q=>{path(q.pts);g.fillStyle=pal[q.c];g.fill();g.strokeStyle=pal[2];g.lineWidth=2;g.stroke()});g.globalAlpha=1}
  else R.tiles.forEach(q=>{if(q.hp<=0)return;path(q.pts);g.fillStyle=pal[q.c];g.fill();g.strokeStyle=pal[2];g.lineWidth=q.hp>1?3.2:1.6;g.stroke();
   if(q.max>1&&q.hp>1){const c=q.pts.reduce((s,[x,y])=>[s[0]+x/q.pts.length,s[1]+y/q.pts.length],[0,0]);g.fillStyle=pal[2];g.beginPath();g.arc(c[0],c[1],3,0,7);g.fill()}});
  // paddle + ball
  g.fillStyle=pal[2];g.beginPath();if(g.roundRect)g.roundRect(px-R.pw/2,PY,R.pw,12,6);else g.rect(px-R.pw/2,PY,R.pw,12);g.fill();
  const b=R.ball||(R.held&&!R.done?{x:px,y:PY-BR-1}:null);if(b){g.fillStyle='#fff';g.beginPath();g.arc(b.x,b.y,BR,0,7);g.fill()}
  if(R.held&&!R.done){const a=-Math.PI/2+(px<W/2?.5:-.5);if(guide){// predicted path with wall bounces
    let x=px,y=PY-BR-1,vx=Math.cos(a),vy=Math.sin(a);g.strokeStyle='rgba(255,255,255,.45)';g.setLineDash([5,6]);g.lineWidth=1.5;g.beginPath();g.moveTo(x,y);
    for(let k=0;k<3;k++){const tx=vx>0?(W-BR-x)/vx:(BR-x)/vx,ty=(BR+R.tiles.reduce((m,q)=>q.hp>0?Math.max(m,q.bb[3]):m,40)-y)/vy;const tt=Math.min(tx,ty>0?ty:1e9);x+=vx*tt;y+=vy*tt;g.lineTo(x,y);if(tt===tx)vx=-vx;else break}g.stroke();g.setLineDash([])}
   g.fillStyle='rgba(255,255,255,.8)';g.font='bold 14px system-ui';g.textAlign='center';g.fillText(L4(GIR_T.tap),W/2,PY-40)}
  // reflection marks: normal (dashed), incoming + outgoing rays, equal angles
  marks.forEach(m=>{g.globalAlpha=Math.min(1,m.t);const L=42;g.strokeStyle='#fff';g.lineWidth=1.2;g.setLineDash([4,4]);g.beginPath();g.moveTo(m.x,m.y);g.lineTo(m.x+m.nx*L,m.y+m.ny*L);g.stroke();g.setLineDash([]);
   const vi=Math.hypot(...m.vin),vo=Math.hypot(...m.vout);g.strokeStyle='#ffb86b';g.lineWidth=2.2;g.beginPath();g.moveTo(m.x-m.vin[0]/vi*L,m.y-m.vin[1]/vi*L);g.lineTo(m.x,m.y);g.stroke();
   g.strokeStyle='#7fe0ff';g.beginPath();g.moveTo(m.x,m.y);g.lineTo(m.x+m.vout[0]/vo*L,m.y+m.vout[1]/vo*L);g.stroke();
   const an=Math.atan2(m.ny,m.nx),ai=Math.atan2(-m.vin[1],-m.vin[0]),ao=Math.atan2(m.vout[1],m.vout[0]);g.lineWidth=1.5;
   [[ai,'#ffb86b'],[ao,'#7fe0ff']].forEach(([aa,col])=>{let d=aa-an;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;g.strokeStyle=col;g.beginPath();g.arc(m.x,m.y,18,an,an+d,d<0);g.stroke()});
   const tx=Math.max(40,Math.min(W-40,m.x+m.nx*54)),ty=Math.max(14,Math.min(H-8,m.y+m.ny*54));g.font='bold 13px system-ui';g.textAlign='center';g.fillStyle='rgba(0,0,0,.55)';g.fillRect(tx-36,ty-12,72,17);g.fillStyle='#fff';g.fillText(`${m.deg}° = ${m.deg}°`,tx,ty+1);g.globalAlpha=1});
  drawParts(g,parts,dt,200)}
 // input
 const mv=e=>{if(!R)return;px=Math.max(R.pw/2,Math.min(W-R.pw/2,A.pos(e).x))};
 A.cv.onpointerdown=e=>{if(!A.live())return;mv(e);try{A.cv.setPointerCapture(e.pointerId)}catch(_){}if(R&&R.held)launch()};
 A.cv.onpointermove=e=>{if(A.live())mv(e)};
 A.key(e=>{if(!A.live())return;const d=e.type==='keydown';if(e.key==='ArrowLeft'){keys.l=1;e.preventDefault()}else if(e.key==='ArrowRight'){keys.r=1;e.preventDefault()}else if(e.key===' '||e.key==='ArrowUp'){launch();e.preventDefault()}});
 const ku=e=>{if(!A.cv.isConnected){removeEventListener('keyup',ku);return}if(e.key==='ArrowLeft')keys.l=0;if(e.key==='ArrowRight')keys.r=0};addEventListener('keyup',ku);
 A.cv._t={R:()=>R};// test hook
 ui();newLevel();A.open(GIR_T.hint,()=>{});
 A.loop(dt=>{if(A.live())step(dt);draw(dt)});
}});
