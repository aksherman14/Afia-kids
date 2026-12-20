// ---------- Shape Builder (tangrams → mystery shapes → symmetry tiles → girih rosettes) ----------
const SHAPEBUILDER_T={
 m_tan:{en:'Tangram',uz:'Tangram',ru:'Танграм',ar:'التانغرام'},m_mystery:{en:'Mystery shapes',uz:'Sirli shakllar',ru:'Загадочные фигуры',ar:'أشكال غامضة'},
 m_mirror:{en:'Mirror tiles',uz:'Koʻzgu naqshlar',ru:'Зеркальные узоры',ar:'بلاط المرآة'},m_girih:{en:'Girih tiles',uz:'Girih naqshlari',ru:'Плитки гирих',ar:'بلاط الگره'},
 listen:{en:'Listen',uz:'Tingla',ru:'Слушать',ar:'استمع'},rotate:{en:'Rotate',uz:'Burish',ru:'Повернуть',ar:'تدوير'},flip:{en:'Flip',uz:'Agʻdarish',ru:'Отразить',ar:'اقلب'},
 reset:{en:'Start again',uz:'Qaytadan',ru:'Заново',ar:'ابدأ من جديد'},check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'},clear:{en:'Clear',uz:'Tozala',ru:'Очистить',ar:'امسح'},
 howTan:{en:'Drag the pieces into the shape. Tap a piece to turn it. Flip turns it over.',uz:'Boʻlaklarni shakl ichiga suring. Burish uchun boʻlakni bosing. “Agʻdarish” uni teskari qiladi.',ru:'Перетащи детали в фигуру. Нажми на деталь, чтобы повернуть. «Отразить» переворачивает её.',ar:'اسحب القطع إلى داخل الشكل. اضغط قطعة لتدويرها. «اقلب» يقلبها.'},
 howTanPre:{en:'Drag each piece into its place.',uz:'Har bir boʻlakni oʻz joyiga suring.',ru:'Перетащи каждую деталь на её место.',ar:'اسحب كل قطعة إلى مكانها.'},
 pTan:{en:'Build the {n} with the pieces.',uz:'Boʻlaklardan {n} yasang.',ru:'Собери из деталей: {n}.',ar:'ابنِ {n} بالقطع.'},
 pMystery:{en:'A mystery shape! Fill it with all 7 pieces.',uz:'Sirli shakl! Uni 7 ta boʻlakning hammasi bilan toʻldiring.',ru:'Загадочная фигура! Заполни её всеми 7 деталями.',ar:'شكل غامض! املأه بالقطع السبع كلها.'},
 wTan:{en:'You built the {n}!',uz:'{n} tayyor!',ru:'Готово: {n}!',ar:'بنيتَ {n}!'},wMystery:{en:'Mystery shape solved — all 7 pieces fit!',uz:'Sirli shakl yechildi — 7 ta boʻlak ham sigʻdi!',ru:'Загадка решена — все 7 деталей на месте!',ar:'حُلّ الشكل الغامض — دخلت القطع السبع كلها!'},
 notYet:{en:'Not filled yet — some parts of the shape are still empty.',uz:'Hali toʻlmadi — shaklning baʼzi joylari boʻsh.',ru:'Ещё не заполнено — часть фигуры пустая.',ar:'لم يمتلئ بعد — بعض أجزاء الشكل ما زالت فارغة.'},
 turnIt:{en:'Right piece! Turn it to fit.',uz:'Toʻgʻri boʻlak! Sigʻishi uchun uni buring.',ru:'Деталь та! Поверни её, чтобы подошла.',ar:'القطعة الصحيحة! أدرها لتناسب المكان.'},
 wrongPc:{en:'That piece does not fit there.',uz:'Bu boʻlak u yerga sigʻmaydi.',ru:'Эта деталь сюда не подходит.',ar:'هذه القطعة لا تناسب هذا المكان.'},
 F:{square:{en:'square',uz:'kvadrat',ru:'квадрат',ar:'المربع'},house:{en:'house',uz:'uy',ru:'дом',ar:'البيت'},boat:{en:'boat',uz:'qayiq',ru:'лодка',ar:'القارب'},tower:{en:'tower',uz:'minora',ru:'башня',ar:'البرج'},
  masjid:{en:'masjid',uz:'masjid',ru:'мечеть',ar:'المسجد'},rocket:{en:'rocket',uz:'raketa',ru:'ракета',ar:'الصاروخ'},arrow:{en:'arrow',uz:'oʻq',ru:'стрела',ar:'السهم'},fish:{en:'fish',uz:'baliq',ru:'рыба',ar:'السمكة'},camel:{en:'camel',uz:'tuya',ru:'верблюд',ar:'الجمل'}},
 // mirror tiles
 pV:{en:'Finish the pattern so the dashed line is a line of symmetry (a mirror).',uz:'Naqshni shunday tugatingki, uzuq chiziq simmetriya oʻqi (koʻzgu) boʻlsin.',ru:'Закончи узор так, чтобы пунктир стал осью симметрии (зеркалом).',ar:'أكمل النقش ليصبح الخط المتقطع محور تماثل (مرآة).'},
 pVH:{en:'Two mirrors! Finish the pattern so both dashed lines are lines of symmetry.',uz:'Ikki koʻzgu! Ikkala uzuq chiziq ham simmetriya oʻqi boʻlsin.',ru:'Два зеркала! Сделай так, чтобы обе пунктирные линии были осями симметрии.',ar:'مرآتان! أكمل النقش ليصبح الخطان المتقطعان محوري تماثل.'},
 pD:{en:'The diagonal is the mirror. Finish the other half.',uz:'Diagonal — koʻzgu. Ikkinchi yarmini tugating.',ru:'Диагональ — это зеркало. Закончи другую половину.',ar:'القطر هو المرآة. أكمل النصف الآخر.'},
 pR:{en:'Turn, don’t flip! Copy the corner by rotating it a quarter turn each time around the centre.',uz:'Aylantiring, agʻdarmang! Burchakni markaz atrofida har safar chorak burib nusxalang.',ru:'Поворачивай, а не отражай! Повтори угол, поворачивая его на четверть оборота вокруг центра.',ar:'دوّر ولا تقلب! انسخ الزاوية بتدويرها ربع دورة كل مرة حول المركز.'},
 howMir:{en:'Pick a tile below, then tap squares to place it. Tap again to remove.',uz:'Pastdan plitkani tanlang, soʻng uni qoʻyish uchun kataklarni bosing. Olib tashlash uchun yana bosing.',ru:'Выбери плитку внизу и нажимай на клетки, чтобы положить её. Нажми ещё раз, чтобы убрать.',ar:'اختر بلاطة من الأسفل ثم اضغط المربعات لوضعها. اضغط مرة أخرى للإزالة.'},
 mirBad:{en:'{n} squares are not mirrored yet (marked). Look across the line!',uz:'{n} ta katak hali aks ettirilmagan (belgilangan). Chiziqning narigi tomoniga qarang!',ru:'{n} клеток ещё не отражены (отмечены). Посмотри через линию!',ar:'{n} مربعات لم تنعكس بعد (مُعلَّمة). انظر عبر الخط!'},
 wMir:{en:'Perfect symmetry! This is how tile makers plan their patterns.',uz:'Mukammal simmetriya! Naqqoshlar naqshlarini shunday rejalashtiradi.',ru:'Идеальная симметрия! Так мастера планируют свои узоры.',ar:'تماثل تام! هكذا يخطط صنّاع البلاط نقوشهم.'},
 // girih
 pG:{en:'Fill the gaps in the girih rosette. Tap a tile to turn it 36°, then drag it into place.',uz:'Girih rozetkasidagi boʻshliqlarni toʻldiring. Plitkani 36° burish uchun bosing, soʻng joyiga suring.',ru:'Заполни пустоты в розетке гирих. Нажми на плитку, чтобы повернуть на 36°, затем перетащи на место.',ar:'املأ الفراغات في وردة الگره. اضغط بلاطة لتدويرها 36° ثم اسحبها إلى مكانها.'},
 wG1:{en:'Rosette complete! Around each corner: 108° + 108° + 144° = 360°.',uz:'Rozetka tayyor! Har bir burchak atrofida: 108° + 108° + 144° = 360°.',ru:'Розетка готова! Вокруг каждой вершины: 108° + 108° + 144° = 360°.',ar:'اكتملت الوردة! حول كل رأس: 108° + 108° + 144° = 360°.'},
 wG2:{en:'Rosette complete! Around each corner: 144° + 144° + 72° = 360°.',uz:'Rozetka tayyor! Har bir burchak atrofida: 144° + 144° + 72° = 360°.',ru:'Розетка готова! Вокруг каждой вершины: 144° + 144° + 72° = 360°.',ar:'اكتملت الوردة! حول كل رأس: 144° + 144° + 72° = 360°.'},
 gFact:{en:'Girih tiles: every side has the same length and every angle is a multiple of 36°. Builders in Iran and Central Asia used them for star patterns 800 years ago.',uz:'Girih plitkalari: har bir tomoni teng, har bir burchagi 36° ga karrali. Eron va Oʻrta Osiyo ustalari ulardan 800 yil oldin yulduzli naqshlar uchun foydalangan.',ru:'Плитки гирих: все стороны равны, а каждый угол кратен 36°. Мастера Ирана и Средней Азии строили из них звёздные узоры 800 лет назад.',ar:'بلاط الگره: كل أضلاعه متساوية وكل زاوية من مضاعفات 36°. استعمله البنّاؤون في إيران وآسيا الوسطى لنقوش النجوم قبل 800 عام.'}
};
const shapebuilder_t=(k,v={})=>L4(SHAPEBUILDER_T[k]).replace(/\{(\w+)\}/g,(_,x)=>v[x]!=null?v[x]:'');
// tangram figures: 7 polygons in the order L, L, M, S, S, Q(square), P(parallelogram); unit = small-triangle leg
const SHAPEBUILDER_FIG={
 square:[[[2,0],[4,2],[2,2]],[[2,0],[2,2],[0,2]],[[2,4],[3,3],[1,3]],[[3,2],[4,2],[3,3]],[[1,2],[2,2],[2,3]],[[2,2],[3,2],[3,3],[2,3]],[[0,2],[1,2],[2,3],[1,3]]],
 house:[[[0,2],[2,0],[2,2]],[[2,0],[4,2],[2,2]],[[1,2],[3,2],[2,3]],[[1,2],[2,3],[1,3]],[[3,2],[3,3],[2,3]],[[1,3],[2,3],[2,4],[1,4]],[[3,1],[4,2],[4,1],[3,0]]],
 boat:[[[2,0],[0,2],[2,2]],[[2,0],[2,2],[4,2]],[[1,2],[3,2],[2,3]],[[2,3],[3,2],[3,3]],[[4,2],[5,2],[4,3]],[[3,2],[4,2],[4,3],[3,3]],[[0,2],[1,2],[2,3],[1,3]]],
 tower:[[[1,1],[3,1],[1,3]],[[3,1],[3,3],[1,3]],[[1,1],[3,1],[2,0]],[[2,3],[3,3],[3,4]],[[2,3],[3,4],[2,4]],[[1,3],[2,3],[2,4],[1,4]],[[1,1],[2,0],[2,-1],[1,0]]],
 masjid:[[[1,2],[3,2],[1,4]],[[3,2],[3,4],[1,4]],[[1,2],[3,2],[2,1]],[[4,2],[4,3],[3,3]],[[3,1],[4,1],[3,2]],[[3,3],[4,3],[4,4],[3,4]],[[3,3],[4,2],[4,1],[3,2]]],
 rocket:[[[1,1],[3,1],[1,3]],[[3,1],[3,3],[1,3]],[[1,1],[3,1],[2,0]],[[0,3],[1,2],[1,3]],[[3,2],[3,3],[4,3]],[[1,3],[2,3],[2,4],[1,4]],[[2,3],[3,3],[4,4],[3,4]]],
 arrow:[[[2,0],[4,2],[2,2]],[[2,4],[4,2],[2,2]],[[0,1],[2,1],[1,2]],[[0,1],[1,2],[0,2]],[[2,1],[2,2],[1,2]],[[1,2],[2,2],[2,3],[1,3]],[[0,2],[1,2],[0,3],[-1,3]]],
 fish:[[[0,2],[2,0],[2,2]],[[0,2],[2,4],[2,2]],[[2,1],[2,3],[3,2]],[[3,2],[4,1],[4,2]],[[3,2],[4,2],[4,3]],[[2,3],[3,3],[3,4],[2,4]],[[1,1],[2,0],[2,-1],[1,0]]],
 camel:[[[1,1],[3,1],[1,3]],[[3,1],[3,3],[1,3]],[[1,1],[3,1],[2,0]],[[4,0],[5,0],[4,1]],[[1,3],[1,4],[0,4]],[[2,3],[3,3],[3,4],[2,4]],[[3,1],[3,2],[4,1],[4,0]]]
};
const SHAPEBUILDER_TYPES=['L','L','M','S','S','Q','P'];
const SHAPEBUILDER_CANON={L:[[0,0],[2,0],[0,2]],M:[[0,0],[2,0],[1,1]],S:[[0,0],[1,0],[0,1]],Q:[[0,0],[1,0],[1,1],[0,1]],P:[[0,0],[1,0],[2,1],[1,1]]};
G('shapebuilder',{title:'Shape Builder',subj:'Logic',ages:[4,14],desc:'Tangram puzzles, mirror tiles and girih rosettes — turn, flip and fit the shapes.',
 t4:{en:'Shape Builder',uz:'Shakl ustasi',ru:'Конструктор фигур',ar:'باني الأشكال'},
 d4:{en:'Tangram puzzles, mirror tiles and girih rosettes — turn, flip and fit the shapes.',uz:'Tangram jumboqlari, koʻzgu naqshlar va girih rozetkalari — shakllarni burib, agʻdarib, joylang.',ru:'Танграмы, зеркальные узоры и розетки гирих — поворачивай, отражай и складывай фигуры.',ar:'ألغاز التانغرام وبلاط المرآة ووردات الگره — أدر الأشكال واقلبها وركّبها.'},
 run(ctx){
 css('sbcss',`.sbmd{text-align:center;font-size:14px;color:var(--mut);margin:0 auto 8px;max-width:520px}.sbm{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 8px}.sbm button{min-height:44px;padding:0 14px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:700}.sbm button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .sbp{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;text-align:center}.sbp .prompt{margin:4px 0}.sbh{font-size:13px;color:var(--mut);text-align:center;margin:0 0 6px}
 .sbsvg{width:100%;max-width:620px;max-height:72vh;margin:0 auto;display:block;touch-action:none;user-select:none;-webkit-user-select:none;border-radius:16px;background:var(--card);border:1px solid var(--line)}
 .sbsvg .pc{cursor:grab}.sbsvg .pc.sel{stroke:var(--brass);stroke-width:.09}.sbsvg .shake{animation:sbsh .35s}@keyframes sbsh{25%{transform:translateX(-.15px)}75%{transform:translateX(.15px)}}
 .sbbar{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:8px}.sbbar .btn{min-height:48px}
 .sbgrid{display:grid;gap:0;margin:8px auto;max-width:min(100%,440px);touch-action:manipulation;position:relative;border:2px solid #2F4A5E;background:#F4EBD6}
 .sbgrid button{aspect-ratio:1;border:0;padding:0;background:transparent;border-right:1px solid rgb(47 74 94/.15);border-bottom:1px solid rgb(47 74 94/.15);display:block}.sbgrid button svg{width:100%;height:100%;display:block}.sbgrid button.giv{cursor:default}.sbgrid button.bad{outline:3px dashed #B33;outline-offset:-3px}
 .sbgrid .ax{position:absolute;pointer-events:none;border:0 dashed #B0413E}
 .sbpal{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}.sbpal button{width:54px;height:54px;border-radius:10px;border:2px solid var(--line);background:#F4EBD6;padding:4px}.sbpal button.on{border-color:var(--brass);outline:3px solid var(--brass)}.sbpal svg{width:100%;height:100%}
 .sbfact{max-width:560px;margin:8px auto;padding:10px 12px;border-radius:14px;background:var(--soft);font-size:14px}`);
 const p=ctx.p,lang=curLang(),pre=isPreReader(p),age=p.age!=null?+p.age:(p.grade!=null?p.grade+6:7);
 const ar=lang==='ar'?' dir="rtl" lang="ar"':'';
 const MODES=[['tan',0],['mystery',8],['mirror',6],['girih',9]].filter(m=>!m[1]||age>=m[1]||(age>=6&&ctx.lvl>=(m[1]-age)*6)).map(m=>m[0]);
 p.gm=p.gm||{};let mode=MODES.includes(p.gm.shapebuilder)?p.gm.shapebuilder:'tan';
 const T=n=>tier(ctx,n);
 const COLS=['#B0613E','#9C7B45','#4E7A5A','#3F6E8C','#6A5A8C','#C49A3A','#7C8A3E'];
 // ---------- geometry ----------
 const cen=pg=>{let a=0,x=0,y=0;pg.forEach((p0,i)=>{const p1=pg[(i+1)%pg.length],c=p0[0]*p1[1]-p1[0]*p0[1];a+=c;x+=(p0[0]+p1[0])*c;y+=(p0[1]+p1[1])*c});a/=2;return[x/(6*a),y/(6*a)]};
 const inside=(x,y,pg)=>{let c=false;for(let i=0,j=pg.length-1;i<pg.length;j=i++){const[xi,yi]=pg[i],[xj,yj]=pg[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
 const same=(A,B,tol=.08)=>A.length===B.length&&A.every(a=>B.some(b=>Math.abs(a[0]-b[0])<tol&&Math.abs(a[1]-b[1])<tol));
 const bbox=pgs=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;pgs.forEach(pg=>pg.forEach(([x,y])=>{x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}));return{x0,y0,x1,y1}};
 let ST=null;// current puzzle state for piece modes
 function verts(pc,at,step){const a=pc.rot*(step||ST.step)*Math.PI/180,c=Math.cos(a),s=Math.sin(a),[px,py]=at||[pc.x,pc.y];return pc.base.map(([x,y])=>{if(pc.flip)x=-x;return[px+x*c-y*s,py+x*s+y*c]})}
 const local=pg=>{const c=cen(pg);return pg.map(([x,y])=>[x-c[0],y-c[1]])};
 function orientFor(base,slot,steps,flips){const sc=cen(slot);for(const flip of flips)for(let r=0;r<steps;r++){const v=verts({base,rot:r,flip},sc,360/steps);if(same(v,slot))return{rot:r,flip}}return null}
 // ---------- tangram puzzles ----------
 function tanPuzzle(){const keys=Object.keys(SHAPEBUILDER_FIG);p.sbFig=((p.sbFig||0)+1)%keys.length;save();const key=keys[p.sbFig];let figs=SHAPEBUILDER_FIG[key].map(pg=>pg.map(v=>[...v]));
  const tt=age<=5?(ctx.lvl<=15?0:1):Math.max(0,Math.min(2,T(3)+(age>=10?1:0)));
  if(tt>=1&&Math.random()<.5){const b=bbox(figs);figs=figs.map(pg=>pg.map(([x,y])=>[b.x0+b.x1-x,y]))}
  const nFree=tt===0?(age<=5?3:4):7;const order=shuffle([0,1,2,3,4,5,6]);const free=new Set(order.slice(0,nFree));
  return{kind:'tan',key,slots:figs.map((pg,i)=>({pg,type:SHAPEBUILDER_TYPES[i],fixed:!free.has(i)})),outline:tt<2,slotSnap:true,step:45,easyRot:tt===0&&age<=6,prompt:shapebuilder_t('pTan',{n:L4(SHAPEBUILDER_T.F[key])}),win:shapebuilder_t('wTan',{n:L4(SHAPEBUILDER_T.F[key])})}}
 function mysteryPuzzle(){const tt=T(3);
  for(let tries=0;tries<400;tries++){const placed=[];const types=shuffle(SHAPEBUILDER_TYPES.map((t,i)=>i));let ok=true;
   for(const i of types){const ty=SHAPEBUILDER_TYPES[i],cands=[];const orients=[];for(let r=0;r<4;r++)for(const fl of ty==='P'?[0,1]:[0]){orients.push(SHAPEBUILDER_CANON[ty].map(([x,y])=>{if(fl)x=-x;for(let k=0;k<r;k++)[x,y]=[-y,x];return[x,y]}))}
    if(!placed.length){placed.push({i,pg:pick(orients)});continue}
    placed.forEach(pl=>pl.pg.forEach((a,ai)=>{const b=pl.pg[(ai+1)%pl.pg.length];orients.forEach(o=>o.forEach((c,ci)=>{const d=o[(ci+1)%o.length];
     if(Math.abs((d[0]-c[0])-(a[0]-b[0]))<1e-9&&Math.abs((d[1]-c[1])-(a[1]-b[1]))<1e-9){const dx=b[0]-c[0],dy=b[1]-c[1];cands.push(o.map(([x,y])=>[x+dx,y+dy]))}}))}));
    const good=shuffle(cands).find(pg=>{const all=placed.map(x=>x.pg).concat([pg]),b=bbox(all);if(b.x1-b.x0>6||b.y1-b.y0>5)return false;
     const bb=bbox([pg]);for(let x=bb.x0;x<bb.x1;x+=.125)for(let y=bb.y0;y<bb.y1;y+=.125){const px=x+.0631,py=y+.0587;if(inside(px,py,pg)&&placed.some(q=>inside(px,py,q.pg)))return false}return true});
    if(!good){ok=false;break}placed.push({i,pg:good})}
   if(!ok)continue;placed.sort((a,b)=>a.i-b.i);const b=bbox(placed.map(x=>x.pg));if(b.x1-b.x0<3||b.y1-b.y0<2)continue;
   return{kind:'mystery',slots:placed.map(x=>({pg:x.pg,type:SHAPEBUILDER_TYPES[x.i],fixed:false})),outline:tt===0,slotSnap:tt<2,step:45,prompt:shapebuilder_t('pMystery'),win:shapebuilder_t('wMystery')}}
  return tanPuzzle()}
 // ---------- girih rosettes ----------
 const GI={dec:Array(10).fill(144),pen:Array(5).fill(108),hex:[72,144,144,72,144,144],bow:[72,72,216,72,72,216],rho:[72,108,72,108]};
 const GCOL={dec:'#2F4A7A',pen:'#3E8C8A',hex:'#B0613E',bow:'#C49A3A',rho:'#6A5A8C'};
 function tile(type,start,dir,k){const A=GI[type],n=A.length,v=[start];let d=dir,[x,y]=start;for(let i=0;i<n-1;i++){x+=Math.cos(d);y+=Math.sin(d);v.push([x,y]);d+=(180-A[(k+i+1)%n])*Math.PI/180}return v}
 function attach(host,e,type,k){const P0=host[e],Q0=host[(e+1)%host.length];return tile(type,Q0,Math.atan2(P0[1]-Q0[1],P0[0]-Q0[0]),k)}
 function girihPuzzle(){const tt=T(3),kind=Math.random()<.5?1:2;const R=1/(2*Math.sin(Math.PI/10));
  const dec=tile('dec',[R*Math.cos(Math.PI*(-.5-.1)),R*Math.sin(Math.PI*(-.5-.1))],0,0);const tiles=[{type:'dec',pg:dec}];
  for(let e=0;e<10;e++){if(kind===1)tiles.push({type:'pen',pg:attach(dec,e,'pen',0)});else tiles.push(e%2?{type:'bow',pg:attach(dec,e,'bow',0)}:{type:'hex',pg:attach(dec,e,'hex',1)})}
  const nh=[2,4,6][tt];const ring=shuffle(tiles.slice(1)).slice(0,nh);const holes=new Set(ring);if(tt===2&&Math.random()<.4)holes.add(tiles[0]);
  const extra=shuffle(['pen','hex','bow','rho'].filter(t=>!tiles.some(x=>x.type===t))).slice(0,[0,1,2][tt]);
  return{kind:'girih',gk:kind,slots:tiles.map(t=>({pg:t.pg,type:t.type,fixed:!holes.has(t)})),extra,outline:true,slotSnap:true,step:36,prompt:shapebuilder_t('pG'),win:shapebuilder_t(kind===1?'wG1':'wG2')}}
 // ---------- piece-board engine (tangram, mystery, girih) ----------
 function start(P){const fl=P.kind==='girih'?[false]:[false,true],steps=360/P.step;
  const b=bbox(P.slots.map(s=>s.pg));
  const free=P.slots.map((s,i)=>({s,i})).filter(x=>!x.s.fixed);const pcsTypes=shuffle(free.map(x=>x.s).concat((P.extra||[]).map(t=>({type:t,pg:null}))));
  const cell=P.kind==='girih'?2.9:2.5,perRow=Math.max(2,Math.ceil(pcsTypes.length/2)),rows=Math.ceil(pcsTypes.length/perRow),W0=Math.max(P.kind==='girih'?8:7,b.x1-b.x0+2,perRow*cell);
  const boardH=b.y1-b.y0+1.6,H0=boardH+rows*cell+.4;const ox=(W0-(b.x1-b.x0))/2-b.x0,oy=.8-b.y0;
  P.slots.forEach(s=>{s.pg=s.pg.map(([x,y])=>[x+ox,y+oy]);s.c=cen(s.pg)});
  const cols=shuffle(COLS);
  ST={P,step:P.step,W:W0,H:H0,boardH,first:true,sel:null,pieces:pcsTypes.map((s,j)=>{let base;
   if(P.kind==='girih')base=local(s.pg||(()=>{const v=tile(s.type,[0,0],0,0);return v})());else base=local(SHAPEBUILDER_CANON[s.type]);
   const tx=(j%perRow+.5)*(W0/perRow),ty=boardH+(Math.floor(j/perRow)+.5)*cell+.2;
   let rot=rnd(0,steps-1),flip=s.type==='P'&&Math.random()<.5;
   if(P.easyRot&&s.pg){const o=orientFor(base,s.pg,steps,fl);if(o){rot=o.rot;flip=o.flip}}
   return{id:j,type:s.type,base,rot,flip,x:tx,y:ty,hx:tx,hy:ty,slot:null,col:P.kind==='girih'?GCOL[s.type]:cols[j%cols.length]}})};
  ST.fixedCols=P.slots.map((s,i)=>P.kind==='girih'?GCOL[s.type]:COLS[(i+3)%COLS.length]);
  drawBoard(true)}
 const ptsAttr=pg=>pg.map(([x,y])=>x.toFixed(3)+','+y.toFixed(3)).join(' ');
 function boardSVG(){const P=ST.P;let s=`<svg class="sbsvg" id="sbsvg" viewBox="0 0 ${ST.W} ${ST.H}" role="img" aria-label="${esc(P.prompt)}">`;
  s+=`<rect x="0" y="${ST.boardH-.1}" width="${ST.W}" height="${ST.H-ST.boardH+.1}" fill="currentColor" opacity=".05"/>`;
  P.slots.forEach((sl,i)=>{if(sl.fixed)return;s+=`<polygon points="${ptsAttr(sl.pg)}" fill="${P.kind==='girih'?'none':'#3A403B'}" stroke="${P.kind==='girih'?'#2F4A5E':'#3A403B'}" stroke-width="${P.kind==='girih'?.05:.06}" ${P.kind==='girih'?'stroke-dasharray=".15 .1"':''} stroke-linejoin="round"/>`});
  if(P.outline&&P.kind!=='girih')P.slots.forEach(sl=>{if(!sl.fixed)s+=`<polygon points="${ptsAttr(sl.pg)}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".04" stroke-dasharray=".12 .08"/>`});
  P.slots.forEach((sl,i)=>{if(sl.fixed)s+=`<polygon points="${ptsAttr(sl.pg)}" fill="${ST.fixedCols[i]}" stroke="#fff" stroke-width=".05" stroke-linejoin="round" opacity="${P.kind==='girih'?1:.75}"/>${P.kind==='girih'?girihLines(sl.pg):''}`});
  ST.pieces.forEach(pc=>{s+=`<polygon class="pc" data-id="${pc.id}" points="${ptsAttr(verts(pc))}" fill="${pc.col}" stroke="#fff" stroke-width=".05" stroke-linejoin="round"/>`});
  return s+'</svg>'}
 // decorative girih strap lines: join edge midpoints at the tile's angles
 function girihLines(pg){const n=pg.length,m=pg.map((a,i)=>{const b=pg[(i+1)%n];return[(a[0]+b[0])/2,(a[1]+b[1])/2]});let d='';for(let i=0;i<n;i++){const a=m[i],b=m[(i+1)%n];d+=`M${a[0].toFixed(3)} ${a[1].toFixed(3)}L${b[0].toFixed(3)} ${b[1].toFixed(3)}`}
  return `<path d="${d}" fill="none" stroke="#F4EBD6" stroke-width=".06" opacity=".8"/>`}
 function drawBoard(fresh){const P=ST.P,tanLike=P.kind!=='girih';const how=P.kind==='girih'?'':pre?shapebuilder_t('howTanPre'):shapebuilder_t('howTan');
  ctx.el.innerHTML=`${modeBar()}<div class="sbp"><p class="prompt"${ar}>${esc(P.prompt)}</p>${sayBtn(P.prompt+(how?' '+how:''),lang,esc(shapebuilder_t('listen')))}</div>${how?`<p class="sbh"${ar}>${esc(how)}</p>`:''}
  ${boardSVG()}<div class="sbbar"><button class="btn" id="sbrot">⟳ ${esc(shapebuilder_t('rotate'))}</button>${tanLike&&!pre?`<button class="btn" id="sbflip">⇋ ${esc(shapebuilder_t('flip'))}</button>`:''}<button class="btn" id="sbrst">${esc(shapebuilder_t('reset'))}</button></div>
  <div class="fb" id="sbfb" aria-live="polite" style="text-align:center"${ar}></div>${P.kind==='girih'?`<p class="sbfact"${ar}>${esc(shapebuilder_t('gFact'))}</p>`:''}`;
  bindModes();bindBoard();if(fresh)autoSay(P.prompt+(how?' '+how:''),lang)}
 function fb(m,cls){const f=$('#sbfb',ctx.el);if(f){f.className='fb '+(cls||'');f.textContent=m}}
 function redrawPiece(pc){const el=$(`.pc[data-id="${pc.id}"]`,ctx.el);if(el){el.setAttribute('points',ptsAttr(verts(pc)));el.classList.toggle('sel',ST.sel===pc.id)}}
 function bindBoard(){const svg=$('#sbsvg',ctx.el);let drag=null;
  const pt=e=>{const m=svg.getScreenCTM();if(!m)return[0,0];const q=svg.createSVGPoint();q.x=e.clientX;q.y=e.clientY;const r=q.matrixTransform(m.inverse());return[r.x,r.y]};
  svg.onpointerdown=e=>{if(ctx.busy)return;const t=e.target.closest&&e.target.closest('.pc');if(!t)return;e.preventDefault();const pc=ST.pieces[+t.dataset.id];
   const old=ST.sel;ST.sel=pc.id;if(old!=null)redrawPiece(ST.pieces[old]);svg.appendChild(t);redrawPiece(pc);const[x,y]=pt(e);drag={pc,dx:pc.x-x,dy:pc.y-y,x0:x,y0:y,t0:Date.now(),moved:false};try{svg.setPointerCapture(e.pointerId)}catch(_){}};
  svg.onpointermove=e=>{if(!drag)return;const[x,y]=pt(e);if(!drag.moved&&Math.hypot(x-drag.x0,y-drag.y0)>.18){drag.moved=true;drag.pc.slot=null}if(!drag.moved)return;
   drag.pc.x=Math.max(0,Math.min(ST.W,x+drag.dx));drag.pc.y=Math.max(0,Math.min(ST.H,y+drag.dy));redrawPiece(drag.pc)};
  svg.onpointerup=svg.onpointercancel=e=>{const d=drag;drag=null;if(!d)return;if(!d.moved){if(e.type==='pointerup')turn(d.pc,1);return}drop(d.pc)};
  $('#sbrot',ctx.el).onclick=()=>{if(ST.sel!=null)turn(ST.pieces[ST.sel],1)};
  if($('#sbflip',ctx.el))$('#sbflip',ctx.el).onclick=()=>{if(ST.sel==null)return;const pc=ST.pieces[ST.sel];pc.flip=!pc.flip;sfx('whoosh');afterTurn(pc)};
  $('#sbrst',ctx.el).onclick=()=>{ST.pieces.forEach(pc=>{pc.x=pc.hx;pc.y=pc.hy;pc.slot=null});ST.sel=null;sfx('whoosh');drawBoard()}}
 function turn(pc,d){pc.rot=(pc.rot+d+360/ST.step)%(360/ST.step);sfx('tap');afterTurn(pc)}
 function afterTurn(pc){if(pc.slot!=null){pc.slot=null;drop(pc,true)}else redrawPiece(pc)}
 function drop(pc,quiet){const P=ST.P,v=verts(pc);
  if(P.slotSnap){const taken=new Set(ST.pieces.filter(q=>q!==pc&&q.slot!=null).map(q=>q.slot));let best=null,near=null,nd=P.kind==='girih'?.9:.75;
   P.slots.forEach((sl,i)=>{if(sl.fixed||taken.has(i))return;const dd=Math.hypot(sl.c[0]-pc.x,sl.c[1]-pc.y);if(dd>=nd)return;
    if(sl.type===pc.type&&same(verts(pc,sl.c),sl.pg)){if(best==null||dd<best.d)best={i,d:dd}}else if(near==null||dd<near.d)near={i,d:dd,ok:sl.type===pc.type}});
   if(best){const sl=P.slots[best.i];pc.x=sl.c[0];pc.y=sl.c[1];pc.slot=best.i;redrawPiece(pc);sfx('pop');fb('');return check()}
   if(!quiet&&near&&near.ok){fb(shapebuilder_t('turnIt'));if(pre)say(shapebuilder_t('turnIt'),lang)}
   else if(!quiet&&near&&P.kind==='girih'){ST.first=false;fb(shapebuilder_t('wrongPc'));return shake(pc)}}
  if(P.kind!=='girih'){// snap a corner to the nearest silhouette or piece corner
   const targets=[];P.slots.forEach(sl=>sl.pg.forEach(q=>targets.push(q)));ST.pieces.forEach(q=>{if(q!==pc&&onBoard(q))verts(q).forEach(w=>targets.push(w))});
   let bd=.35,dv=null;v.forEach(a=>targets.forEach(b=>{const dd=Math.hypot(a[0]-b[0],a[1]-b[1]);if(dd<bd){bd=dd;dv=[b[0]-a[0],b[1]-a[1]]}}));
   if(dv){pc.x+=dv[0];pc.y+=dv[1];sfx('tap')}}
  redrawPiece(pc);check()}
 const onBoard=pc=>pc.y<ST.boardH-.2;
 function shake(pc){const el=$(`.pc[data-id="${pc.id}"]`,ctx.el);if(!el)return;el.classList.remove('shake');void el.getBBox;el.classList.add('shake');sfx('bad');setTimeout(()=>{pc.x=pc.hx;pc.y=pc.hy;pc.slot=null;redrawPiece(pc)},380)}
 function check(){const P=ST.P,need=P.slots.filter(s=>!s.fixed).length;
  if(P.kind==='girih'||P.outline){if(ST.pieces.filter(pc=>pc.slot!=null).length===need)return done();return}
  if(!ST.pieces.every(onBoard))return;
  // silhouette: raster compare
  const b=bbox(P.slots.map(s=>s.pg)),pv=ST.pieces.map(pc=>verts(pc));let bad=0;
  for(let x=b.x0-.5;x<b.x1+.5;x+=.1)for(let y=b.y0-.5;y<b.y1+.5;y+=.1){const px=x+.0137,py=y+.0291,inT=P.slots.some(s=>inside(px,py,s.pg)),inP=pv.some(pg=>inside(px,py,pg));if(inT!==inP)bad++}
  if(bad<=6)return done();fb(shapebuilder_t('notYet'))}
 function done(){if(ctx.busy)return;const P=ST.P;sfx('good');fb('');ST.pieces.forEach(pc=>{const el=$(`.pc[data-id="${pc.id}"]`,ctx.el);if(el)el.style.stroke='#F4EBD6'});
  setTimeout(()=>{if(ctx.el.isConnected)ctx.win(P.win,ST.first,round,P.kind==='girih'?'angles':'spatial reasoning')},500)}
 // ---------- mirror tiles ----------
 const SH={1:'0,0 1,0 1,1 0,1',2:'0,0 1,0 0,1',3:'0,0 1,0 1,1',4:'1,0 1,1 0,1',5:'0,0 1,1 0,1'};
 const MCOL=['#2F4A7A','#B0613E','#3E8C8A'];
 const MV=[0,1,3,2,5,4],MH=[0,1,5,4,3,2],MR=[0,1,3,4,5,2],MD=[0,1,2,5,4,3];
 const tileSVG=(t,bad)=>t&&t.s?`<svg viewBox="0 0 1 1" preserveAspectRatio="none"><polygon points="${SH[t.s]}" fill="${MCOL[t.c]}"/></svg>`:'';
 let MS=null;
 function mirrorPuzzle(){const tt=T(4),kind=tt===0?'v':tt===1?pick(['v','h']):tt===2?'vh':pick(['r','d']),n=tt===0?4:tt<=2?6:8,nc=tt>=2?2:1,shapes=tt===0?[1,2,3,4,5]:[1,2,3,4,5];
  const g=Array.from({length:n*n},()=>null);const I=(r,c)=>r*n+c;const rt=()=>Math.random()<(tt===0?.5:.6)?{s:pick(shapes),c:rnd(0,nc-1)}:{s:0,c:0};
  const h=n/2;let given=(r,c)=>true;
  if(kind==='v'){for(let r=0;r<n;r++)for(let c=0;c<h;c++){const t=rt();g[I(r,c)]=t;g[I(r,n-1-c)]={s:MV[t.s],c:t.c}}given=(r,c)=>c<h}
  else if(kind==='h'){for(let r=0;r<h;r++)for(let c=0;c<n;c++){const t=rt();g[I(r,c)]=t;g[I(n-1-r,c)]={s:MH[t.s],c:t.c}}given=(r,c)=>r<h}
  else if(kind==='vh'){for(let r=0;r<h;r++)for(let c=0;c<h;c++){const t=rt();g[I(r,c)]=t;g[I(r,n-1-c)]={s:MV[t.s],c:t.c};g[I(n-1-r,c)]={s:MH[t.s],c:t.c};g[I(n-1-r,n-1-c)]={s:MH[MV[t.s]],c:t.c}}given=(r,c)=>r<h&&c<h}
  else if(kind==='r'){for(let r=0;r<h;r++)for(let c=0;c<h;c++){let t=rt(),rr=r,cc=c;for(let k=0;k<4;k++){g[I(rr,cc)]={s:t.s,c:t.c};[rr,cc]=[cc,n-1-rr];t={s:MR[t.s],c:t.c}}}given=(r,c)=>r<h&&c<h}
  else{for(let r=0;r<n;r++)for(let c=0;c<=r;c++){const t=rt();g[I(r,c)]=t;g[I(c,r)]=r===c?{s:[0,1,1,1,1,1][t.s]&&1,c:t.c}:{s:MD[t.s],c:t.c};if(r===c)g[I(r,c)]=g[I(c,r)]}given=(r,c)=>r>=c}
  if(g.filter((t,i)=>!given(Math.floor(i/n),i%n)&&t.s).length<3)return mirrorPuzzle();
  const cur=g.map((t,i)=>given(Math.floor(i/n),i%n)?{...t}:{s:0,c:0});
  MS={kind,n,g,cur,given,nc,tool:{s:1,c:0},first:true,bad:new Set(),prompt:shapebuilder_t(kind==='v'||kind==='h'?'pV':kind==='vh'?'pVH':kind==='d'?'pD':'pR')};drawMirror(true)}
 function drawMirror(fresh){const{n,cur,given}=MS;const pal=[];for(let c=0;c<MS.nc;c++)for(let s=1;s<=5;s++)pal.push({s,c});
  ctx.el.innerHTML=`${modeBar()}<div class="sbp"><p class="prompt"${ar}>${esc(MS.prompt)}</p>${sayBtn(MS.prompt+' '+shapebuilder_t('howMir'),lang,esc(shapebuilder_t('listen')))}</div><p class="sbh"${ar}>${esc(shapebuilder_t('howMir'))}</p>
  <div class="sbgrid" id="sbg" style="grid-template-columns:repeat(${n},1fr)">${cur.map((t,i)=>{const r=Math.floor(i/n),c=i%n,gv=given(r,c);return `<button data-i="${i}" class="${gv?'giv':''} ${MS.bad.has(i)?'bad':''}" style="${gv?'background:rgb(47 74 94/.06)':''}" aria-label="${r+1},${c+1}">${tileSVG(t)}</button>`}).join('')}${axes()}</div>
  <div class="sbpal">${pal.map((t,i)=>`<button data-p="${i}" class="${t.s===MS.tool.s&&t.c===MS.tool.c?'on':''}" aria-label="tile ${i+1}">${tileSVG(t)}</button>`).join('')}</div>
  <div class="sbbar"><button class="btn" id="sbclr">${esc(shapebuilder_t('clear'))}</button><button class="btn pri" id="sbck">${esc(shapebuilder_t('check'))}</button></div><div class="fb" id="sbfb" aria-live="polite" style="text-align:center"${ar}></div>`;
  bindModes();
  $$('.sbpal button',ctx.el).forEach(b=>b.onclick=()=>{MS.tool=pal[+b.dataset.p];sfx('tap');$$('.sbpal button',ctx.el).forEach(x=>x.classList.toggle('on',x===b))});
  $$('#sbg button',ctx.el).forEach(b=>b.onclick=()=>{if(ctx.busy)return;const i=+b.dataset.i,r=Math.floor(i/n),c=i%n;if(given(r,c))return;const t=cur[i],T0=MS.tool;
   cur[i]=t.s===T0.s&&t.c===T0.c?{s:0,c:0}:{...T0};MS.bad.delete(i);b.classList.remove('bad');b.innerHTML=tileSVG(cur[i]);sfx('tap')});
  $('#sbclr',ctx.el).onclick=()=>{cur.forEach((t,i)=>{if(!given(Math.floor(i/n),i%n))cur[i]={s:0,c:0}});MS.bad.clear();sfx('whoosh');drawMirror()};
  $('#sbck',ctx.el).onclick=checkMirror;if(fresh)autoSay(MS.prompt,lang)}
 function axes(){const k=MS.kind,s='position:absolute;pointer-events:none;';const v=`<div style="${s}left:50%;top:-6px;bottom:-6px;border-left:3px dashed #B0413E;margin-left:-1.5px"></div>`,h=`<div style="${s}top:50%;left:-6px;right:-6px;border-top:3px dashed #B0413E;margin-top:-1.5px"></div>`;
  if(k==='v')return v;if(k==='h')return h;if(k==='vh')return v+h;if(k==='d')return `<svg style="${s}inset:0;width:100%;height:100%" viewBox="0 0 1 1" preserveAspectRatio="none"><line x1="0" y1="0" x2="1" y2="1" stroke="#B0413E" stroke-width=".012" stroke-dasharray=".03 .02"/></svg>`;
  return `<div style="${s}left:50%;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#B0413E"></div>`}
 function checkMirror(){if(ctx.busy)return;const{g,cur}=MS;MS.bad=new Set();cur.forEach((t,i)=>{const w=g[i];if((t.s||0)!==(w.s||0)||(t.s&&t.c!==w.c))MS.bad.add(i)});
  if(MS.bad.size){MS.first=false;sfx('bad');const m=shapebuilder_t('mirBad',{n:MS.bad.size});drawMirror();fb(m,'bad');autoSay(m,lang);return}
  sfx('good');setTimeout(()=>{if(ctx.el.isConnected)ctx.win(shapebuilder_t('wMir'),MS.first,round,'symmetry')},400)}
 // ---------- modes ----------
 const SBMD={tan:{en:'Fill the outline with the coloured pieces to make a picture.',uz:'Rangli boʻlaklar bilan chiziqni toʻldirib, rasm yasang.',ru:'Заполни контур цветными деталями и собери картинку.',ar:'املأ الشكل بالقطع الملونة لتصنع صورة.'},
  mystery:{en:'No helping lines: fit all 7 pieces into the dark shape.',uz:'Yordamchi chiziqlarsiz: 7 ta boʻlakni qora shaklga joylang.',ru:'Без подсказок: уложи все 7 деталей в тёмную фигуру.',ar:'بلا خطوط مساعدة: ضع القطع السبع في الشكل الداكن.'},
  mirror:{en:'Finish the tile so one half is the mirror image of the other.',uz:'Naqshni tugating: bir yarmi ikkinchisining koʻzgudagi aksi boʻlsin.',ru:'Дострой узор: одна половина — зеркальное отражение другой.',ar:'أكمل البلاطة ليكون نصفها صورة مرآة للنصف الآخر.'},
  girih:{en:'Turn and fit girih tiles to finish a star rosette, like on old mosque walls.',uz:'Girih plitkalarini burib, qadimiy masjid devorlaridagidek yulduz rozetkani tugating.',ru:'Поворачивай плитки гирих и собери звёздную розетку, как на стенах старых мечетей.',ar:'أدر بلاط الگره وركّبه لتكمل وردة نجمية كما على جدران المساجد القديمة.'}};
 function modeBar(){return MODES.length>1?`<div class="sbm">${MODES.map(m=>`<button data-m="${m}" class="${m===mode?'on':''}" aria-pressed="${m===mode}">${esc(shapebuilder_t('m_'+m))}</button>`).join('')}</div>${SBMD[mode]?`<p class="sbmd"${langAttr()}>${esc(L4(SBMD[mode]))}</p>`:''}`:''}
 function bindModes(){$$('[data-m]',ctx.el).forEach(b=>b.onclick=()=>{if(ctx.busy)return;mode=b.dataset.m;p.gm.shapebuilder=mode;save();sfx('tap');round()})}
 function round(){if(!ctx.el.isConnected)return;if(mode==='mirror')return mirrorPuzzle();start(mode==='girih'?girihPuzzle():mode==='mystery'?mysteryPuzzle():tanPuzzle())}
 round();
}});
