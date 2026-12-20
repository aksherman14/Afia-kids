// Pattern Turtle — Logo-style turtle graphics that draws Islamic geometric stars and rosettes (geometric/floral only).
// Tier 1 (lvl 1–10): blocks Forward / Turn / Repeat · Tier 2 (11–20): ⭐ shape functions + pen up/down · Tier 3 (21–30): typed code.
// Typed code is read by a tiny safe parser (never eval). The pointer is a drawn pen nib — no animal, no face.
// Each level is a list of designs; replays rotate designs and sizes, so six wins per level are six different drawings.
const PT_LV=[
 ['fd 100 rt 90 fd 100','fd 120 lt 90 fd 80','fd 80 rt 90 fd 120 rt 90 fd 80'],
 ['fd 100 rt 90 fd 100 rt 90 fd 100 rt 90 fd 100','fd 120 rt 120 fd 120 rt 120 fd 120'],
 ['repeat 4 [fd 110 rt 90]','repeat 3 [fd 130 rt 120]'],
 ['repeat 6 [fd 70 rt 60]','repeat 5 [fd 90 rt 72]'],
 ['repeat 8 [fd 60 rt 45]','repeat 10 [fd 45 rt 36]','repeat 12 [fd 40 rt 30]'],
 ['repeat 5 [fd 160 rt 144]','repeat 5 [fd 150 lt 144]'],
 ['repeat 8 [fd 150 rt 135]','repeat 9 [fd 150 rt 160]'],
 ['repeat 2 [repeat 4 [fd 110 rt 90] rt 45]','repeat 3 [repeat 4 [fd 100 rt 90] rt 30]'],
 ['repeat 6 [repeat 3 [fd 80 rt 120] rt 60]','repeat 8 [repeat 4 [fd 60 rt 90] rt 45]'],
 ['repeat 12 [repeat 4 [fd 70 rt 90] rt 30]','repeat 6 [repeat 6 [fd 40 rt 60] rt 60]'],
 ['to shape repeat 4 [fd 80 rt 90] end repeat 6 [shape rt 60]','to shape repeat 3 [fd 90 rt 120] end repeat 8 [shape rt 45]'],
 ['to shape repeat 2 [repeat 9 [fd 9 rt 10] rt 90] end repeat 8 [shape rt 45]','to shape repeat 2 [repeat 9 [fd 10 rt 10] rt 90] end repeat 6 [shape rt 60]'],
 ['to shape repeat 6 [fd 50 rt 60] end repeat 6 [shape rt 60]','to shape repeat 8 [fd 35 rt 45] end repeat 8 [shape rt 45]'],
 ['to shape fd 70 repeat 5 [fd 25 rt 72] bk 70 end repeat 12 [shape rt 30]','to shape fd 60 repeat 4 [fd 30 rt 90] bk 60 end repeat 8 [shape rt 45]'],
 ['to shape repeat 8 [fd 120 rt 135] end repeat 2 [shape rt 22.5]','to shape repeat 5 [fd 140 rt 144] end repeat 2 [shape rt 36]'],
 ['to shape repeat 2 [fd 70 rt 45 fd 70 rt 135] end repeat 8 [shape rt 45]','to shape repeat 2 [fd 70 rt 60 fd 70 rt 120] end repeat 6 [shape rt 60]'],
 ['to shape repeat 36 [fd 7 rt 10] end repeat 6 [shape rt 60]','to shape repeat 36 [fd 6 rt 10] end repeat 8 [shape rt 45]'],
 ['to shape repeat 4 [fd 80 rt 90] end repeat 12 [shape rt 30]','to shape repeat 3 [fd 110 rt 120] end repeat 12 [shape rt 30]'],
 ['to shape pu fd 80 pd repeat 6 [fd 25 rt 60] pu bk 80 pd end repeat 8 [shape rt 45]','to shape pu fd 70 pd repeat 4 [fd 30 rt 90] pu bk 70 pd end repeat 12 [shape rt 30]'],
 ['to shape repeat 2 [repeat 6 [fd 14 rt 15] rt 90] end repeat 12 [shape rt 30]','to shape repeat 8 [fd 60 rt 135] end repeat 6 [shape fd 60 rt 60]'],
 ['repeat 12 [fd 160 rt 150]','repeat 10 [fd 150 rt 108]'],
 ['repeat 16 [fd 150 rt 157.5]','repeat 18 [fd 150 rt 140]'],
 ['repeat 3 [repeat 8 [fd 130 rt 135] rt 15]','repeat 4 [repeat 5 [fd 140 rt 144] rt 18]'],
 ['to star repeat 8 [fd 60 rt 135] end repeat 8 [star fd 60 rt 45]','to star repeat 5 [fd 70 rt 144] end repeat 6 [star fd 70 rt 60]'],
 ['to petal repeat 2 [repeat 9 [fd 10 rt 10] rt 90] end to ring repeat 8 [fd 40 rt 45] end repeat 8 [petal rt 45] ring','to petal repeat 2 [repeat 6 [fd 14 rt 15] rt 90] end repeat 12 [petal rt 30] repeat 12 [fd 30 rt 30]'],
 ['to sq repeat 4 [fd 60 rt 90] end to ring repeat 12 [sq rt 30] end pu bk 60 pd ring pu fd 120 pd ring','to tri repeat 3 [fd 70 rt 120] end to ring repeat 6 [tri rt 60] end pu lt 90 fd 70 rt 90 pd ring pu rt 90 fd 140 lt 90 pd ring'],
 ['to circle repeat 36 [fd 8 rt 10] end repeat 12 [circle rt 30]','to circle repeat 24 [fd 12 rt 15] end repeat 8 [circle rt 45]'],
 ['to kite repeat 2 [fd 75 rt 30 fd 75 rt 150] end repeat 12 [kite rt 30]','to kite repeat 2 [fd 80 rt 36 fd 80 rt 144] end repeat 10 [kite rt 36]'],
 ['to star repeat 8 [fd 50 rt 135] end to spoke pu fd 110 pd star pu bk 110 pd end repeat 8 [spoke rt 45] repeat 16 [fd 170 rt 157.5]','to hex repeat 6 [fd 35 rt 60] end repeat 6 [hex rt 60] repeat 12 [fd 150 rt 150]'],
 ['to petal repeat 2 [repeat 9 [fd 9 rt 10] rt 90] end to rose repeat 8 [petal rt 45] end rose repeat 8 [fd 120 rt 135]','to arc repeat 9 [fd 9 rt 10] end to leaf arc rt 90 arc rt 90 end repeat 16 [leaf rt 22.5] repeat 16 [fd 140 rt 157.5]']];
let patternturtle_uid=0;
function patternturtle_num(w){if(!w||!/^-?\d*\.?\d+([*/+-]\d*\.?\d+)*$/.test(w))return null;const t=w.match(/\d*\.?\d+|[*/+-]/g);let k=0,sg=1;if(t[0]==='-'){sg=-1;k=1}
 let sum=0,term=sg*+t[k++];for(;k<t.length;k+=2){const o=t[k],v=+t[k+1];if(o==='*')term*=v;else if(o==='/')term=v?term/v:NaN;else{sum+=term;term=o==='+'?v:-v}}
 const r=sum+term;return isFinite(r)?r:null}
const PT_CMD={fd:'fd',forward:'fd',bk:'bk',back:'bk',rt:'rt',right:'rt',lt:'lt',left:'lt',pu:'pu',penup:'pu',pd:'pd',pendown:'pd'};
// Safe parser: words, numbers and brackets only. Throws {k,w} for the caller to explain.
function patternturtle_parse(src){
 const tk=String(src||'').toLowerCase().replace(/#[^\n]*/g,' ').replace(/[\[\]]/g,' $& ').split(/\s+/).filter(Boolean);
 const names=new Set();tk.forEach((w,i)=>{if(w==='to'&&tk[i+1])names.add(tk[i+1])});
 let i=0;const nd=o=>(o.id=++patternturtle_uid,o);
 const num=cmd=>{const v=patternturtle_num(tk[i]);if(v==null)throw{k:'num',w:cmd};i++;return v};
 function list(close){const out=[];while(i<tk.length){const w=tk[i];
   if(w===close){i++;return out}
   if(w==='to'){if(close)throw{k:'miss',w:close==='end'?'end':']'};return out}
   if(w===']'||w==='end'||w==='[')throw{k:'stray',w};
   i++;
   if(w==='repeat'||w==='rep'){const n=num('repeat');if(tk[i]!=='[')throw{k:'open',w:'repeat'};i++;out.push(nd({t:'rep',n:Math.max(0,Math.min(360,Math.round(n))),s:[list(']')]}))}
   else if(PT_CMD[w]){const t=PT_CMD[w];out.push(nd(t==='pu'||t==='pd'?{t}:{t,n:Math.max(-999,Math.min(999,num(w)))}))}
   else if(names.has(w))out.push(nd({t:'call',f:w}));
   else throw{k:'word',w}}
  if(close)throw{k:'miss',w:close};return out}
 const main=[],fn={};
 while(i<tk.length){if(tk[i]==='to'){i++;const nm=tk[i++];if(!nm||!/^[a-z_][a-z0-9_]*$/.test(nm)||PT_CMD[nm]||nm==='repeat'||nm==='end'||nm==='to')throw{k:'name',w:nm||'to'};fn[nm]=list('end')}else main.push(...list(null))}
 return{main,fn}}
const patternturtle_fmt=n=>+(+n).toFixed(2);
function patternturtle_str(prog){const f=n=>n.t==='rep'?`repeat ${n.n} [${n.s[0].map(f).join(' ')}]`:n.t==='call'?n.f:n.t==='pu'||n.t==='pd'?n.t:`${n.t} ${patternturtle_fmt(n.n)}`;
 return Object.entries(prog.fn).map(([k,v])=>`to ${k}\n  ${v.map(f).join(' ')}\nend`).concat(prog.main.map(f)).join('\n')}
function patternturtle_exec(prog,x0=0,y0=0){const segs=[],R=Math.PI/180;let x=x0,y=y0,h=0,pen=true,steps=0,depth=0,calls=0;
 function run(l){for(const n of l){if(++steps>80000)throw{k:'long'};
  if(n.t==='fd'||n.t==='bk'){const d=n.t==='fd'?n.n:-n.n,nx=x+Math.sin(h*R)*d,ny=y-Math.cos(h*R)*d;if(pen&&d)segs.push([x,y,nx,ny]);x=nx;y=ny;if(segs.length>20000)throw{k:'long'}}
  else if(n.t==='rt')h+=n.n;else if(n.t==='lt')h-=n.n;else if(n.t==='pu')pen=false;else if(n.t==='pd')pen=true;
  else if(n.t==='rep'){for(let k=0;k<n.n;k++)run(n.s[0])}
  else if(n.t==='call'){calls++;if(++depth>12)throw{k:'deep'};run(prog.fn[n.f]||[]);depth--}}}
 run(prog.main);return{segs,x,y,h,calls}}
const patternturtle_count=l=>(l||[]).reduce((a,n)=>a+1+(n.s?patternturtle_count(n.s[0]):0),0);
const patternturtle_size=p=>patternturtle_count(p.main)+Object.values(p.fn).reduce((a,l)=>a+patternturtle_count(l),0);
function patternturtle_box(segs){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const s of segs){a=Math.min(a,s[0],s[2]);b=Math.min(b,s[1],s[3]);c=Math.max(c,s[0],s[2]);d=Math.max(d,s[1],s[3])}return segs.length?[a,b,c,d]:[0,0,0,0]}
function patternturtle_samp(segs,st=4,cap=5000){let out=[];for(const[a,b,c,d]of segs){const L=Math.hypot(c-a,d-b),n=Math.max(1,Math.ceil(L/st));for(let k=0;k<=n;k++)out.push([a+(c-a)*k/n,b+(d-b)*k/n])}
 if(out.length>cap){const s=out.length/cap;out=Array.from({length:cap},(_,i)=>out[Math.floor(i*s)])}return out}
function patternturtle_cover(pts,segs,tol=3.5){const t2=tol*tol,miss=[];let ok=0;
 for(const p of pts){let hit=false;for(const[a,b,c,d]of segs){const dx=c-a,dy=d-b,L=dx*dx+dy*dy;let t=L?((p[0]-a)*dx+(p[1]-b)*dy)/L:0;t=t<0?0:t>1?1:t;const ex=a+dx*t-p[0],ey=b+dy*t-p[1];if(ex*ex+ey*ey<=t2){hit=true;break}}if(hit)ok++;else miss.push(p)}
 return{f:pts.length?ok/pts.length:0,miss}}
// Draw on a square canvas whose world is −220..220. o: {tgt,segs,n,tur:[x,y,h],miss,gold,fit}
function patternturtle_paint(cv,o){const dpr=Math.min(3,window.devicePixelRatio||1),w=cv.clientWidth||cv.width||300;if(cv.width!==Math.round(w*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(w*dpr)}
 const g=cv.getContext('2d'),W=cv.width;let sc=W/440,ox=W/2,oy=W/2;
 if(o.fit){const all=o.segs||[],bx=patternturtle_box(all),bw=Math.max(40,bx[2]-bx[0],bx[3]-bx[1]);sc=W*.86/bw;ox=W/2-(bx[0]+bx[2])/2*sc;oy=W/2-(bx[1]+bx[3])/2*sc}
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#FBF6EA';g.fillRect(0,0,W,W);
 g.setTransform(sc,0,0,sc,ox,oy);g.lineCap='round';g.lineJoin='round';
 if(!o.fit){g.strokeStyle='rgba(150,130,90,.13)';g.lineWidth=1/sc*dpr;g.beginPath();for(let k=-220;k<=220;k+=20){g.moveTo(k,-220);g.lineTo(k,220);g.moveTo(-220,k);g.lineTo(220,k)}g.stroke();
  g.strokeStyle='rgba(150,130,90,.28)';g.beginPath();g.moveTo(0,-220);g.lineTo(0,220);g.moveTo(-220,0);g.lineTo(220,0);g.stroke()}
 const line=(segs,n)=>{g.beginPath();const m=n==null?segs.length:Math.min(n,segs.length);for(let k=0;k<m;k++){const s=segs[k];g.moveTo(s[0],s[1]);g.lineTo(s[2],s[3])}g.stroke()};
 if(o.tgt){g.strokeStyle='rgba(184,146,74,.34)';g.lineWidth=7;line(o.tgt)}
 if(o.segs){if(o.gold){g.shadowColor='rgba(212,170,80,.8)';g.shadowBlur=8*sc}g.strokeStyle=o.gold?'#B8862E':'#1F5E4E';g.lineWidth=o.fit?Math.max(1.5,2.2/sc*dpr):2.6;line(o.segs,o.n);g.shadowBlur=0}
 if(o.miss&&o.miss.length){g.fillStyle='#C0392B';for(const p of o.miss){g.beginPath();g.arc(p[0],p[1],2.6,0,7);g.fill()}}
 if(o.tur){const[x,y,h]=o.tur;g.save();g.translate(x,y);g.rotate(h*Math.PI/180);g.fillStyle='#B8862E';g.strokeStyle='#5A4521';g.lineWidth=1.5;
  g.beginPath();g.moveTo(0,-13);g.lineTo(8,8);g.lineTo(0,4);g.lineTo(-8,8);g.closePath();g.fill();g.stroke();g.fillStyle='#1F5E4E';g.beginPath();g.arc(0,-1,2.4,0,7);g.fill();g.restore()}}
G('patternturtle',{title:'Pattern Turtle',subj:'Coding',ages:[9,18],
 desc:'Program a pen with Forward, Turn and Repeat to draw Islamic geometric stars — then functions and real typed code.',
 t4:{en:'Pattern Turtle',uz:'Naqsh toshbaqasi',ru:'Черепашка-узор',ar:'سلحفاة النقوش'},
 d4:{en:'Program a pen with Forward, Turn and Repeat to draw Islamic geometric stars — then functions and real typed code.',uz:'Qalamni Oldinga, Burilish va Takrorlash bilan dasturlab, islomiy geometrik yulduzlar chizing — keyin funksiyalar va haqiqiy kod.',ru:'Программируй перо командами Вперёд, Поворот и Повтор, рисуя исламские геометрические звёзды, — потом функции и настоящий код.',ar:'برمج القلم بأوامر تقدّم واستدر وكرّر لترسم نجومًا هندسية إسلامية، ثم الدوال والشيفرة المكتوبة.'},
 run(ctx){
 css('pttcss',`.pt{max-width:1100px;margin:0 auto}.pt .tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:8px}.pt .tabs .on{background:var(--pri);color:var(--onpri)}
 .pt .lay{display:grid;gap:12px}@media(min-width:760px){.pt .lay{grid-template-columns:minmax(300px,440px) 1fr;align-items:start}}
 .pt canvas{width:100%;max-width:min(440px,62vh);aspect-ratio:1;display:block;margin:0 auto;border-radius:18px;border:2px solid var(--line);background:#FBF6EA;touch-action:manipulation}
 .pt .prog{display:flex;flex-wrap:wrap;gap:6px;align-items:flex-start;min-height:54px;padding:8px;border:2px dashed var(--line);border-radius:14px;margin:6px 0}.pt .prog.tg,.pt .slot.tg{border-color:var(--brass);background:var(--soft)}
 .pt .prog>b{align-self:center;font-size:14px}.pt .prog>.muted{flex:1 1 100%;align-self:center;text-align:center}.pt .ptvd{text-align:center;font-size:13px;color:var(--mut);margin:0 0 4px}.pt .blk{min-height:44px;border-radius:10px;border:0;background:var(--pri);color:var(--onpri);font-weight:800;font-size:15px;padding:0 10px;white-space:nowrap}.pt .blk.t{background:#2E6F8E}.pt .blk.c{background:var(--brass);color:#fff}.pt .blk.p{background:#6B6B6B}
 .pt .blk.sel{outline:3px solid var(--brass);outline-offset:2px}.pt .cnt{display:inline-flex;flex-direction:column;gap:4px;border:2px solid var(--pri);border-radius:12px;padding:4px;background:var(--card)}
 .pt .slot{display:flex;flex-wrap:wrap;gap:4px;min-height:46px;min-width:80px;padding:4px;border:2px dashed var(--line);border-radius:10px;align-items:center}
 .pt .pal{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.pt .pal .btn{min-height:48px}
 .pt .ed{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;margin:6px 0;padding:8px;border-radius:14px;background:var(--soft)}.pt .ed input{width:84px;min-height:44px;font-size:18px;text-align:center;border-radius:10px;border:2px solid var(--line)}
 .pt .ed .chip{min-height:40px}.pt textarea{width:100%;min-height:150px;font:600 16px/1.5 ui-monospace,Menlo,Consolas,monospace;border-radius:14px;border:2px solid var(--line);padding:10px;box-sizing:border-box;direction:ltr;text-align:left;background:var(--card);color:var(--ink)}
 .pt .gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}.pt .gal div{border:2px solid var(--line);border-radius:14px;padding:6px;background:var(--card);text-align:center}.pt .gal canvas{border:0;border-radius:10px}
 .pt .fact{padding:10px 12px;border-radius:14px;background:var(--soft);font-size:15px;margin-top:8px}.pt .par{text-align:center;font-weight:800;color:var(--brass);font-size:14px;margin:4px 0}`);
 const T=(en,uz,ru,ar)=>L4({en,uz,ru,ar}),lg=curLang(),AR=lg==='ar',p=ctx.p;
 const listen=t=>sayBtn(String(t).replace(/<[^>]+>/g,''),lg,T('Listen','Tinglash','Слушать','استمع'));
 const TR=tier(ctx,3),age=+p.age||0;
 const NM={fd:T('Forward','Oldinga','Вперёд','تقدّم'),bk:T('Back','Orqaga','Назад','ارجع'),rt:T('Turn right','Oʻngga buril','Направо','استدر يمينًا'),lt:T('Turn left','Chapga buril','Налево','استدر يسارًا'),
  rep:T('Repeat','Takrorla','Повторить','كرّر'),pu:T('Pen up','Qalam koʻtar','Перо вверх','ارفع القلم'),pd:T('Pen down','Qalam tushir','Перо вниз','أنزل القلم')};
 const FACTS=[T('Turning all the way round is 360°. A shape with n equal corners turns 360 ÷ n at each corner: a hexagon turns 60°.','Toʻliq aylanish 360°. n ta teng burchakli shakl har burchakda 360 ÷ n ga buriladi: oltiburchak 60° ga.','Полный оборот — 360°. Фигура с n равными углами поворачивает на 360 ÷ n в каждом углу: шестиугольник — на 60°.','الدورة الكاملة 360°. الشكل ذو n زوايا متساوية يستدير 360 ÷ n عند كل زاوية: السداسي 60°.'),
  T('A star like repeat 8 [fd 150 rt 135] goes round the centre 3 times, because 8 × 135 = 1080 = 3 × 360.','repeat 8 [fd 150 rt 135] kabi yulduz markazni 3 marta aylanadi, chunki 8 × 135 = 1080 = 3 × 360.','Звезда repeat 8 [fd 150 rt 135] обходит центр 3 раза, ведь 8 × 135 = 1080 = 3 × 360.','نجمة مثل repeat 8 [fd 150 rt 135] تدور حول المركز 3 مرات، لأن 8 × 135 = 1080 = 3 × 360.'),
  T('Two squares turned 45° make the 8-point star called the khatam. You can find it in Islamic art from Spain to Uzbekistan.','45° ga burilgan ikki kvadrat “xotam” deb ataluvchi 8 qirrali yulduzni hosil qiladi. Uni Ispaniyadan Oʻzbekistongacha islomiy san’atda uchratasiz.','Два квадрата, повёрнутые на 45°, дают восьмиконечную звезду — хатам. Её можно встретить в исламском искусстве от Испании до Узбекистана.','مربعان مُدار أحدهما 45° يصنعان النجمة الثمانية المسماة الخاتم، وتجدها في الفن الإسلامي من الأندلس إلى أوزبكستان.'),
  T('A function is a name for a group of commands. Programmers write an idea once and use it many times.','Funksiya — buyruqlar guruhiga berilgan nom. Dasturchilar gʻoyani bir marta yozib, koʻp marta ishlatadi.','Функция — это имя для группы команд. Программисты пишут идею один раз и используют много раз.','الدالة اسم لمجموعة أوامر؛ يكتب المبرمج الفكرة مرة ويستخدمها مرات كثيرة.'),
  T('Craftsmen used a set of five girih tile shapes to cover walls and domes with star patterns.','Ustalar devor va gumbazlarni yulduzli naqshlar bilan qoplash uchun beshta girih plitka shaklidan foydalangan.','Мастера покрывали стены и купола звёздными узорами с помощью набора из пяти плиток гирих.','استخدم الحرفيون خمسة أشكال من بلاطات الكَرِه لتغطية الجدران والقباب بنقوش النجوم.'),
  T('Master builders drew these stars with only a compass and a straight edge — geometry was their code.','Ustalar bu yulduzlarni faqat pargar va chizgʻich bilan chizgan — geometriya ularning kodi edi.','Мастера чертили эти звёзды только циркулем и линейкой — геометрия была их кодом.','رسم المعماريون هذه النجوم بالفرجار والمسطرة فقط؛ كانت الهندسة شيفرتهم.'),
  T('The Logo language, made in 1967 by Seymour Papert and colleagues, first used a “turtle” to teach programming.','1967-yilda Seymur Papert va hamkasblari yaratgan Logo tili dasturlashni oʻrgatish uchun ilk bor “toshbaqa”dan foydalangan.','Язык Logo, созданный в 1967 году Сеймуром Пейпертом с коллегами, впервые использовал «черепашку» для обучения программированию.','لغة لوغو التي صنعها سيمور بابرت وزملاؤه سنة 1967 كانت أول من استخدم «السلحفاة» لتعليم البرمجة.')];
 const ERR=e=>{const w=esc(e&&e.w||'');return e.k==='num'?T(`“${w}” needs a number after it.`,`“${w}” dan keyin son kerak.`,`После «${w}» нужно число.`,`يحتاج «${w}» إلى رقم بعده.`):e.k==='open'?T('repeat needs a [ after the number.','repeat dan keyin son va [ kerak.','После repeat и числа нужна [.','يحتاج repeat إلى [ بعد الرقم.')
  :e.k==='miss'?T(`Missing “${w}”.`,`“${w}” yetishmayapti.`,`Не хватает «${w}».`,`ينقص «${w}».`):e.k==='stray'?T(`Unexpected “${w}”.`,`Kutilmagan “${w}”.`,`Лишний символ «${w}».`,`«${w}» في غير مكانه.`):e.k==='name'?T(`“${w}” can't be a function name.`,`“${w}” funksiya nomi boʻla olmaydi.`,`«${w}» не может быть именем функции.`,`لا يصلح «${w}» اسمًا لدالة.`)
  :e.k==='deep'?T('A function calls itself too many times.','Funksiya oʻzini juda koʻp chaqiryapti.','Функция вызывает себя слишком много раз.','الدالة تستدعي نفسها مرات كثيرة جدًا.'):e.k==='long'?T('This program is too long to draw. Try smaller repeat numbers.','Dastur chizish uchun juda uzun. Kichikroq takrorlash sonini sinang.','Программа слишком длинная. Уменьши числа в repeat.','البرنامج أطول من أن يُرسم. جرّب أعدادًا أصغر للتكرار.')
  :T(`I don't know the word “${w}”. Use fd, bk, rt, lt, repeat, pu, pd or a function made with “to”.`,`“${w}” soʻzini bilmayman. fd, bk, rt, lt, repeat, pu, pd yoki “to” bilan yaratilgan funksiyadan foydalaning.`,`Я не знаю слова «${w}». Используй fd, bk, rt, lt, repeat, pu, pd или функцию, созданную через «to».`,`لا أعرف الكلمة «${w}». استخدم fd أو bk أو rt أو lt أو repeat أو pu أو pd أو دالة أنشأتها بـ«to».`)};
 let mode='play',view=TR===2&&age>=12?'code':'blocks',round=0,lv,tgt,sol,start,prog,sel=null,box='main',attempts=0,hinted=false,anim=0,animTok=0,txt='',last=null,peek=false,studioLogged=false;
 const fresh=()=>({main:[],fn:TR>=1?{shape:[]}:{}});
 const ac=new AbortController();addEventListener('llc-pause',()=>{animTok++},{signal:ac.signal});
 const alive=()=>{if(!ctx.el.isConnected){ac.abort();animTok++;return false}return true};
 function setup(){const eff=Math.min(30,ctx.lvl||1);const list=PT_LV[eff-1];const v=(round+((p.ptRound=(p.ptRound||0)+1)))%(list.length*3);
  const sc=[1,.8,1.2][Math.floor(v/list.length)%3];let code=list[v%list.length];
  sol=patternturtle_parse(code);const scale=l=>l.forEach(n=>{if(n.t==='fd'||n.t==='bk')n.n=Math.round(n.n*sc*10)/10;if(n.s)scale(n.s[0])});scale(sol.main);Object.values(sol.fn).forEach(scale);
  let t0=patternturtle_exec(sol),bx=patternturtle_box(t0.segs);const sx=-Math.round((bx[0]+bx[2])/2/10)*10,sy=-Math.round((bx[1]+bx[3])/2/10)*10;start=[sx,sy];
  tgt=patternturtle_exec(sol,sx,sy).segs;lv=eff;attempts=0;hinted=false;peek=false;last=null;sel=null;box='main';prog=fresh();txt='';animTok++;draw()}
 const prompt=()=>mode==='studio'?T('Studio: draw anything you like — stars, flowers, tiles. Save your best ones.','Studiya: xohlaganingizni chizing — yulduz, gul, plitka. Eng yaxshilarini saqlang.','Студия: рисуй что хочешь — звёзды, цветы, плитки. Сохраняй лучшие.','المرسم: ارسم ما تحب — نجومًا وزهورًا وبلاطات، واحفظ أفضلها.')
  :TR===0?T('Build a program from blocks so the pen draws over the faint pattern. Tap a block to change its number. Grid squares are 20 steps.','Qalam xira naqsh ustidan chizishi uchun bloklardan dastur tuzing. Sonini oʻzgartirish uchun blokni bosing. Har katak 20 qadam.','Собери программу из блоков, чтобы перо прошло по бледному узору. Нажми на блок, чтобы изменить число. Клетка — 20 шагов.','ابنِ برنامجًا من الكتل ليرسم القلم فوق النقش الباهت. اضغط الكتلة لتغيير رقمها. المربع 20 خطوة.')
  :TR===1?T('The pattern repeats one shape. Build that shape inside ⭐ shape, then use Repeat with the ⭐ block.','Naqsh bitta shaklni takrorlaydi. Uni ⭐ shakl ichida tuzing, soʻng ⭐ blokini Takrorla bilan ishlating.','Узор повторяет одну фигуру. Собери её внутри ⭐ фигура, затем повтори блок ⭐.','النقش يكرر شكلًا واحدًا. ابنِه داخل ⭐ شكل، ثم كرّر كتلة ⭐.')
  :T('Write the code: fd 60 · rt 45 · repeat 8 [ … ] · to name … end · pu / pd. You can type 360/8 for an angle.','Kod yozing: fd 60 · rt 45 · repeat 8 [ … ] · to nom … end · pu / pd. Burchak uchun 360/8 yozish mumkin.','Напиши код: fd 60 · rt 45 · repeat 8 [ … ] · to имя … end · pu / pd. Угол можно писать как 360/8.','اكتب الشيفرة: fd 60 · rt 45 · repeat 8 [ … ] · to اسم … end · pu / pd. يمكنك كتابة 360/8 للزاوية.');
 // ---------- block editor ----------
 const lists=()=>{const out={main:prog.main};Object.keys(prog.fn).forEach(k=>out['fn:'+k]=prog.fn[k]);return out};
 const find=id=>{let r=null;const look=L=>L.forEach((n,i)=>{if(n.id===id)r=[L,i];if(n.s)look(n.s[0])});Object.values(lists()).forEach(look);return r};
 const boxList=()=>{if(box.startsWith('n:')){const f=find(+box.slice(2));if(f)return f[0][f[1]].s[0];box='main'}return lists()[box]||prog.main};
 function add(t){const L=boxList();const n=t==='rep'?{t,n:TR===0?4:8,s:[[]]}:t.startsWith('call:')?{t:'call',f:t.slice(5)}:t==='pu'||t==='pd'?{t}:{t,n:t==='fd'||t==='bk'?60:t==='rt'||t==='lt'?90:0};
  if(n.t==='call'&&box==='fn:'+n.f)return;n.id=++patternturtle_uid;const at=sel!=null?L.findIndex(x=>x.id===sel):-1;at>=0?L.splice(at+1,0,n):L.push(n);sel=n.id;if(n.s)box='n:'+n.id;sfx('tap');redrawEd()}
 const blab=n=>n.t==='rep'?`🔁 ${NM.rep} ${n.n}`:n.t==='call'?`⭐ ${esc(n.f==='shape'?T('shape','shakl','фигура','شكل'):n.f)}`:n.t==='pu'||n.t==='pd'?NM[n.t]:`${n.t==='rt'?'↻':n.t==='lt'?'↺':n.t==='fd'?'⬆':'⬇'} ${NM[n.t]} ${patternturtle_fmt(n.n)}${n.t==='rt'||n.t==='lt'?'°':''}`;
 function bh(n){const cl=`blk ${n.t==='rt'||n.t==='lt'?'t':n.t==='call'?'c':n.t==='pu'||n.t==='pd'?'p':''} ${n.id===sel?'sel':''}`;
  if(!n.s)return `<button class="${cl}" data-id="${n.id}">${blab(n)}</button>`;
  return `<div class="cnt"><button class="${cl}" data-id="${n.id}">${blab(n)}</button><div class="slot ${box==='n:'+n.id?'tg':''}" data-box="n:${n.id}">${n.s[0].map(bh).join('')||`<span class="muted small">${T('put blocks here','bloklarni shu yerga','клади блоки сюда','ضع الكتل هنا')}</span>`}</div></div>`}
 function edHTML(){if(view==='code')return `<textarea id="code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="${T('Code','Kod','Код','الشيفرة')}" placeholder="repeat 8 [ fd 60 rt 45 ]">${esc(txt)}</textarea>`;
  const s=sel!=null&&find(sel)?find(sel)[0][find(sel)[1]]:null;
  const chips=s?(s.t==='rep'?[2,3,4,5,6,8,9,10,12,16,36]:s.t==='rt'||s.t==='lt'?[10,15,22.5,30,36,45,60,72,90,108,120,135,144,150,157.5]:s.t==='fd'||s.t==='bk'?[10,20,30,40,50,60,70,80,100,120,150]:[]):[];
  return `${Object.keys(prog.fn).map(k=>`<div class="prog ${box==='fn:'+k?'tg':''}" data-box="fn:${k}"><b>⭐ ${esc(k==='shape'?T('shape','shakl','фигура','شكل'):k)} =</b>${prog.fn[k].map(bh).join('')}</div>`).join('')}
  <div class="prog ${box==='main'?'tg':''}" data-box="main" aria-label="${T('Your program','Dasturingiz','Твоя программа','برنامجك')}">${prog.main.map(bh).join('')||`<span class="muted small">${T('Tap blocks below to add them','Qoʻshish uchun pastdagi bloklarni bosing','Нажимай блоки внизу, чтобы добавить','اضغط الكتل بالأسفل لإضافتها')}</span>`}</div>
  ${s?`<div class="ed">${s.n!=null?`<input type="number" id="nv" inputmode="decimal" value="${patternturtle_fmt(s.n)}" aria-label="${T('Number','Son','Число','الرقم')}">${chips.map(c=>`<button class="chip" data-v="${c}">${c}${s.t==='rt'||s.t==='lt'?'°':''}</button>`).join('')}`:''}
   <button class="btn sm" id="mvl" aria-label="${T('Move left','Chapga','Влево','يسار')}">◀</button><button class="btn sm" id="mvr" aria-label="${T('Move right','Oʻngga','Вправо','يمين')}">▶</button><button class="btn sm" id="del">✕ ${T('Delete','Oʻchirish','Удалить','احذف')}</button></div>`:''}
  <div class="pal">${['fd','bk','rt','lt','rep'].concat(TR>=1||mode==='studio'?['pu','pd']:[]).map(k=>`<button class="btn" data-add="${k}">${k==='rep'?'🔁':k==='rt'?'↻':k==='lt'?'↺':k==='fd'?'⬆':k==='bk'?'⬇':'✎'} ${NM[k]}</button>`).join('')}
   ${Object.keys(prog.fn).map(k=>`<button class="btn" data-add="call:${k}">⭐ ${esc(k==='shape'?T('shape','shakl','фигура','شكل'):k)}</button>`).join('')}</div>`}
 function redrawEd(){const z=$('#edz',ctx.el);if(!z)return draw();z.innerHTML=edHTML();bindEd();const n=$('#bn',ctx.el);if(n)n.textContent=patternturtle_size(prog)}
 function bindEd(){const q=s=>$(s,ctx.el);
  if(view==='code'){const ta=q('#code'),cnt=()=>{const n=$('#bn',ctx.el);if(n)try{n.textContent=patternturtle_size(patternturtle_parse(txt))}catch(e){n.textContent='–'}};ta.oninput=()=>{txt=ta.value;cnt()};setTimeout(cnt);return}
  $$('[data-add]',ctx.el).forEach(b=>b.onclick=()=>add(b.dataset.add));
  $$('#edz .blk',ctx.el).forEach(b=>b.onclick=e=>{e.stopPropagation();const id=+b.dataset.id;sel=sel===id?null:id;const f=find(id);if(f&&f[0][f[1]].s&&sel)box='n:'+id;sfx('tap');redrawEd()});
  $$('#edz [data-box]',ctx.el).forEach(d=>d.onclick=e=>{e.stopPropagation();box=d.dataset.box;sel=null;redrawEd()});
  const setV=v=>{const f=find(sel);if(!f)return;const n=f[0][f[1]];const x=patternturtle_num(String(v).trim());if(x==null)return;n.n=n.t==='rep'?Math.max(1,Math.min(360,Math.round(x))):Math.max(-999,Math.min(999,x))};
  if(q('#nv')){q('#nv').onchange=()=>{setV(q('#nv').value);redrawEd()}}
  $$('#edz [data-v]',ctx.el).forEach(b=>b.onclick=()=>{setV(b.dataset.v);sfx('tap');redrawEd()});
  const mv=d=>{const f=find(sel);if(!f)return;const[L,i]=f,j=i+d;if(j<0||j>=L.length)return;[L[i],L[j]]=[L[j],L[i]];redrawEd()};
  if(q('#mvl'))q('#mvl').onclick=()=>mv(AR?1:-1);if(q('#mvr'))q('#mvr').onclick=()=>mv(AR?-1:1);
  if(q('#del'))q('#del').onclick=()=>{const f=find(sel);if(f){f[0].splice(f[1],1);if(box.startsWith('n:')&&!find(+box.slice(2)))box='main';sel=null;sfx('whoosh');redrawEd()}}}
 // ---------- page ----------
 function draw(){animTok++;
  if(mode==='gallery')return drawGallery();
  const pr=prompt(),par=mode==='play'?patternturtle_size(sol):0;
  ctx.el.innerHTML=`<div class="pt" ${AR?'dir="rtl" lang="ar"':''}>
  <div class="tabs">${[['play',T('Challenge','Topshiriq','Задание','التحدي')],['studio',T('Studio','Studiya','Студия','المرسم')],['gallery',T('My Patterns','Mening naqshlarim','Мои узоры','نقوشي')]].map(([k,l])=>`<button class="btn sm ${mode===k?'on':''}" data-mode="${k}">${l}</button>`).join('')}</div>
  <p class="prompt" style="font-size:16px">${pr} ${listen(pr)}</p>
  <div class="lay"><div><canvas id="cv" width="440" height="440" aria-label="${T('Drawing','Rasm','Рисунок','الرسم')}"></canvas>
   ${mode==='play'?`<p class="par">${T('Level','Daraja','Уровень','المستوى')} ${lv} · 🎯 ${T(`Can you do it in ${par} blocks or fewer?`,`${par} ta yoki kamroq blok bilan uddalaysizmi?`,`Сможешь за ${par} блоков или меньше?`,`هل تستطيع بـ${par} كتلة أو أقل؟`)}</p>`:''}</div>
  <div><div class="tabs"><button class="btn sm ${view==='blocks'?'on':''}" data-view="blocks">🧩 ${T('Blocks','Bloklar','Блоки','الكتل')}</button><button class="btn sm ${view==='code'?'on':''}" data-view="code">⌨ ${T('Code','Kod','Код','الشيفرة')}</button></div>
   <p class="ptvd">${view==='code'?T('Code: type the same program as text, e.g. repeat 4 [fd 40 rt 90]','Kod: xuddi shu dasturni matn bilan yozing, masalan repeat 4 [fd 40 rt 90]','Код: напиши ту же программу текстом, например repeat 4 [fd 40 rt 90]','الشيفرة: اكتب البرنامج نفسه نصًا، مثل repeat 4 [fd 40 rt 90]'):T('Blocks: tap a block below to add it. Tap a block in your program to change its number.','Bloklar: qoʻshish uchun pastdagi blokni bosing. Sonini oʻzgartirish uchun dasturingizdagi blokni bosing.','Блоки: нажми блок внизу, чтобы добавить. Нажми блок в программе, чтобы изменить число.','الكتل: اضغط كتلة في الأسفل لإضافتها. اضغط كتلة في برنامجك لتغيير رقمها.')}</p>
   <div id="edz">${edHTML()}</div>
   <p class="hint" style="text-align:center">${T('Blocks','Bloklar','Блоки','الكتل')}: <b id="bn">${patternturtle_size(prog)}</b></p>
   <div class="row" style="justify-content:center"><button class="btn" id="clr">${T('Clear','Tozalash','Очистить','امسح')}</button>${mode==='play'?`<button class="btn" id="hint">💡 ${T('Hint','Yordam','Подсказка','تلميح')}</button>`:`<button class="btn" id="sv">💾 ${T('Save to My Patterns','Naqshlarimga saqlash','Сохранить в Мои узоры','احفظ في نقوشي')}</button>`}<button class="btn pri" id="go">▶ ${T('Run','Ishga tushirish','Запуск','شغّل')}</button></div>
   ${peek&&mode==='play'?`<div class="fact" dir="ltr" style="font-family:ui-monospace,Menlo,monospace;white-space:pre-wrap">${esc(patternturtle_str(sol).replace(/(fd|bk) [\d.]+/g,'$1 ?').replace(/(rt|lt) [\d.]+/g,'$1 ?'))}</div>`:''}
   <div class="fb" id="fb" style="text-align:center" aria-live="polite"></div></div></div></div>`;
  paint();bind()}
 function paint(n,tur,miss,gold){const cv=$('#cv',ctx.el);if(!cv)return;const st=mode==='play'?start:[0,0];
  patternturtle_paint(cv,{tgt:mode==='play'?tgt:null,segs:last?last.segs:null,n,tur:tur||(last&&n==null?[last.x,last.y,last.h]:[st[0],st[1],0]),miss,gold})}
 const fb=(t,ok)=>{const f=$('#fb',ctx.el);if(f){f.className='fb '+(ok?'ok':'bad');f.textContent=t}};
 function bind(){const q=s=>$(s,ctx.el);
  $$('[data-mode]',ctx.el).forEach(b=>b.onclick=()=>{const m=b.dataset.mode;if(m===mode)return;mode=m;sfx('tap');last=null;sel=null;box='main';
   if(m==='studio'){prog={main:[],fn:{shape:[]}};txt=''}if(m==='play')return setup();draw()});
  $$('[data-view]',ctx.el).forEach(b=>b.onclick=()=>{const v=b.dataset.view;if(v===view)return;
   if(v==='code'){txt=patternturtle_str(prog);view=v;draw()}else{try{const pg=patternturtle_parse(txt);if(TR>=1||mode==='studio')pg.fn.shape=pg.fn.shape||[];prog=pg;view=v;sel=null;box='main';draw()}catch(e){fb(ERR(e))}}});
  bindEd();
  q('#clr').onclick=()=>{prog=view==='code'?prog:(mode==='studio'?{main:[],fn:{shape:[]}}:fresh());txt='';last=null;sel=null;box='main';sfx('whoosh');draw()};
  if(q('#hint'))q('#hint').onclick=()=>{hinted=true;const k=peek?2:1;peek=true;draw();const h=TR===0?T('Count the corners. Each turn is 360 ÷ corners — or for a star, the angle that brings the pen back to the start.','Burchaklarni sanang. Har burilish 360 ÷ burchaklar soni — yulduz uchun esa qalamni boshiga qaytaradigan burchak.','Посчитай углы. Каждый поворот = 360 ÷ число углов, а для звезды — угол, который вернёт перо в начало.','عدّ الزوايا. كل استدارة = 360 ÷ عدد الزوايا، وفي النجمة الزاوية التي تعيد القلم إلى البداية.')
   :TR===1?T('Look for the one small shape that repeats. Its turns add up to 360°. Between copies the pen turns 360 ÷ copies.','Takrorlanadigan kichik shaklni toping. Uning burilishlari yigʻindisi 360°. Nusxalar orasida qalam 360 ÷ nusxalar soniga buriladi.','Найди маленькую фигуру, которая повторяется. Её повороты в сумме дают 360°. Между копиями перо поворачивает на 360 ÷ число копий.','ابحث عن الشكل الصغير الذي يتكرر؛ مجموع استداراته 360°. وبين النسخ يستدير القلم 360 ÷ عدد النسخ.')
   :T('The structure of a solution is shown with ? for the numbers.','Yechim tuzilishi sonlar oʻrniga ? bilan koʻrsatildi.','Показана структура решения, вместо чисел — ?.','تظهر بنية الحل مع ? مكان الأرقام.');fb(h,true);if(k)sfx('tap')};
  if(q('#sv'))q('#sv').onclick=()=>{const code=view==='code'?txt:patternturtle_str(prog);try{const r=patternturtle_exec(patternturtle_parse(code));if(!r.segs.length)return fb(T('Draw something first.','Avval biror narsa chizing.','Сначала нарисуй что-нибудь.','ارسم شيئًا أولًا.'));saveGal(code);sfx('pop');fb(T('Saved to My Patterns.','Naqshlarimga saqlandi.','Сохранено в Мои узоры.','حُفظ في نقوشي.'),true)}catch(e){fb(ERR(e))}};
  q('#go').onclick=go;
  const cv=q('#cv');if(cv&&window.ResizeObserver){const ro=new ResizeObserver(()=>{if(!alive())return ro.disconnect();paint()});ro.observe(cv)}}
 function saveGal(code){const g=p.ptGal=p.ptGal||[];const c=String(code).trim();if(!c||g.some(x=>x.c===c))return;g.unshift({c,d:Date.now()});g.length=Math.min(g.length,40);save()}
 function go(){let pg;const code=view==='code'?txt:null;
  try{pg=code!=null?patternturtle_parse(code):prog;if(!pg.main.length)return fb(T('Add some blocks first.','Avval bloklar qoʻshing.','Сначала добавь блоки.','أضف بعض الكتل أولًا.'));
   const st=mode==='play'?start:[0,0];last=patternturtle_exec(pg,st[0],st[1]);last.prog=pg}catch(e){last=null;paint();sfx('bad');return fb(ERR(e))}
  fb('');const my=++animTok,segs=last.segs,N=segs.length,per=Math.max(1,Math.ceil(N/80));let k=0;$('#go',ctx.el).disabled=true;
  const R=Math.PI/180;const step=()=>{if(!alive()||my!==animTok){const b=$('#go',ctx.el);if(b)b.disabled=false;if(alive()&&my!==animTok)paint();return}
   k=Math.min(N,k+per);const s=segs[k-1];let h=0;if(s){h=Math.atan2(s[2]-s[0],-(s[3]-s[1]))/R}
   paint(k,s?[s[2],s[3],h]:null);if(k%3===0||k===N)sfx('tap');
   if(k<N)requestAnimationFrame(step);else{const b=$('#go',ctx.el);if(b)b.disabled=false;finish()}};
  if(!N){paint();return finish()}requestAnimationFrame(step)}
 function finish(){if(mode==='studio'){if(!studioLogged){studioLogged=true;ctx.play('loops')}return fb(T('Nice! Change a number and run again, or save it.','Zoʻr! Bir sonni oʻzgartirib, yana ishga tushiring yoki saqlang.','Отлично! Измени число и запусти снова или сохрани.','رائع! غيّر رقمًا وشغّل مجددًا أو احفظه.'),true)}
  attempts++;const cov=patternturtle_cover(patternturtle_samp(tgt),last.segs),prec=patternturtle_cover(patternturtle_samp(last.segs),tgt,4);
  if(cov.f>=.98&&prec.f>=.97){
   const usedFn=last.calls>0;if(TR===1&&!usedFn&&Object.keys(sol.fn).length){paint(null,null,null,false);sfx('good');return fb(T('It matches! Now make it the programmer’s way: put the repeating part in ⭐ shape and repeat the ⭐ block.','Mos keldi! Endi dasturchilar usulida: takrorlanadigan qismni ⭐ shakl ichiga qoʻying va ⭐ blokini takrorlang.','Совпало! Теперь сделай как программист: положи повторяющуюся часть в ⭐ фигура и повтори блок ⭐.','تطابق! الآن اصنعه بطريقة المبرمجين: ضع الجزء المتكرر في ⭐ شكل وكرّر كتلة ⭐.'),true)}
   const n=patternturtle_size(last.prog),par=patternturtle_size(sol);paint(null,null,null,true);sfx('win');saveGal(view==='code'?txt:patternturtle_str(last.prog));
   const fact=FACTS[(lv+round)%FACTS.length];round++;
   const msg=(n<=par?T(`Pattern matched in ${n} blocks — a programmer’s solution!`,`Naqsh ${n} ta blokda mos keldi — dasturchi yechimi!`,`Узор совпал за ${n} блоков — решение программиста!`,`تطابق النقش بـ${n} كتلة — حل مبرمج!`):T(`Pattern matched! Next time, try ${par} blocks or fewer.`,`Naqsh mos keldi! Keyingi safar ${par} ta yoki kamroq blokni sinang.`,`Узор совпал! В следующий раз попробуй за ${par} блоков или меньше.`,`تطابق النقش! جرّب في المرة القادمة ${par} كتلة أو أقل.`));
   const f=$('#fb',ctx.el);if(f)f.insertAdjacentHTML('afterend',`<div class="fact">💡 ${fact}</div>`);
   setTimeout(()=>{if(alive())ctx.win(msg,attempts===1&&!hinted,setup,TR===0?'loops':TR===1?'functions':'code')},900);return}
  sfx('bad');paint(null,null,cov.f<.98?cov.miss.slice(0,400):null);
  fb(cov.f<.98?T(`You covered ${Math.round(cov.f*100)}% of the pattern. Red dots show what is still missing.`,`Naqshning ${Math.round(cov.f*100)}% qismini chizdingiz. Qizil nuqtalar yetishmayotgan joylarni koʻrsatadi.`,`Ты прошёл ${Math.round(cov.f*100)}% узора. Красные точки — то, чего не хватает.`,`غطّيت ${Math.round(cov.f*100)}% من النقش. النقاط الحمراء تبيّن ما ينقص.`)
   :T('All of the pattern is covered, but some lines go outside it. Remove the extra lines.','Naqsh toʻliq chizildi, lekin baʼzi chiziqlar tashqariga chiqqan. Ortiqcha chiziqlarni olib tashlang.','Весь узор пройден, но некоторые линии выходят за него. Убери лишние.','غُطّي النقش كله لكن بعض الخطوط خارجه. احذف الخطوط الزائدة.'))}
 function drawGallery(){const g=p.ptGal||[];
  ctx.el.innerHTML=`<div class="pt" ${AR?'dir="rtl" lang="ar"':''}><div class="tabs">${[['play',T('Challenge','Topshiriq','Задание','التحدي')],['studio',T('Studio','Studiya','Студия','المرسم')],['gallery',T('My Patterns','Mening naqshlarim','Мои узоры','نقوشي')]].map(([k,l])=>`<button class="btn sm ${mode===k?'on':''}" data-mode="${k}">${l}</button>`).join('')}</div>
  ${g.length?`<p class="hint" style="text-align:center">${T('Tap a pattern to open its program in the Studio.','Dasturini Studiyada ochish uchun naqshni bosing.','Нажми на узор, чтобы открыть его программу в Студии.','اضغط نقشًا لتفتح برنامجه في المرسم.')}</p><div class="gal">${g.map((x,i)=>`<div><canvas data-g="${i}" width="130" height="130" style="cursor:pointer"></canvas><button class="btn sm" data-x="${i}" aria-label="${T('Delete','Oʻchirish','Удалить','احذف')}">✕</button></div>`).join('')}</div>`
   :`<p class="muted" style="text-align:center">${T('No patterns yet. Every pattern you match is saved here, and you can save Studio drawings too.','Hali naqsh yoʻq. Mos kelgan har bir naqsh shu yerga saqlanadi, Studiya rasmlarini ham saqlashingiz mumkin.','Пока нет узоров. Каждый совпавший узор сохраняется здесь, а ещё можно сохранять рисунки из Студии.','لا نقوش بعد. يُحفظ هنا كل نقش تطابقه، ويمكنك حفظ رسوم المرسم أيضًا.')}</p>`}</div>`;
  $$('[data-mode]',ctx.el).forEach(b=>b.onclick=()=>{mode=b.dataset.mode;sfx('tap');last=null;if(mode==='play')return setup();prog={main:[],fn:{shape:[]}};txt='';draw()});
  $$('canvas[data-g]',ctx.el).forEach(cv=>{const x=g[+cv.dataset.g];try{const r=patternturtle_exec(patternturtle_parse(x.c));patternturtle_paint(cv,{segs:r.segs,fit:1})}catch(e){}
   cv.onclick=()=>{mode='studio';view='code';txt=x.c;last=null;sfx('tap');draw()}});
  $$('[data-x]',ctx.el).forEach(b=>b.onclick=()=>{g.splice(+b.dataset.x,1);save();sfx('whoosh');drawGallery()})}
 setup();autoSay(prompt());
}});
