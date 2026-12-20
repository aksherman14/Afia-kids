// ---------- Line Rider Graphs (shape a graph so the marble rolls through every star) ----------
const LINERIDER_T={
 d_line:{en:'y = mx + b: m sets how steep the line is, b moves it up or down.',uz:'y = mx + b: m chiziq qiyaligini belgilaydi, b uni yuqoriga yoki pastga suradi.',ru:'y = mx + b: m задаёт наклон прямой, b сдвигает её вверх или вниз.',ar:'y = mx + b: ‏m يحدد ميل المستقيم، و b يحركه لأعلى أو لأسفل.'},
 d_parab:{en:'y = a(x − h)² + k: a opens or flips the curve, h and k move its turning point.',uz:'y = a(x − h)² + k: a egri chiziqni ochadi yoki agʻdaradi, h va k uning uchini suradi.',ru:'y = a(x − h)² + k: a раскрывает или переворачивает кривую, h и k сдвигают её вершину.',ar:'y = a(x − h)² + k: ‏a يفتح المنحنى أو يقلبه، و h و k يحرّكان رأسه.'},
 d_wave:{en:'Waves: A sets how tall the wave is, B how often it repeats, D moves it up or down.',uz:'Toʻlqinlar: A toʻlqin balandligi, B qanchalik tez-tez takrorlanishi, D uni yuqoriga yoki pastga suradi.',ru:'Волны: A — высота волны, B — как часто она повторяется, D сдвигает её вверх или вниз.',ar:'الموجات: ‏A ارتفاع الموجة، و B عدد تكرارها، و D يحركها لأعلى أو لأسفل.'},
 m_line:{en:'Lines',uz:'Toʻgʻri chiziqlar',ru:'Прямые',ar:'المستقيمات'},m_parab:{en:'Parabolas',uz:'Parabolalar',ru:'Параболы',ar:'القطوع المكافئة'},m_wave:{en:'Waves',uz:'Toʻlqinlar',ru:'Волны',ar:'الموجات'},
 how:{en:'Change the numbers in the equation so the track passes through every star, then press Roll.',uz:'Tenglamadagi sonlarni oʻzgartiring, shunda yoʻl har bir yulduzdan oʻtsin, soʻng “Dumalat”ni bosing.',ru:'Меняй числа в уравнении, чтобы дорожка прошла через все звёзды, затем нажми «Катить».',ar:'غيّر الأعداد في المعادلة حتى يمرّ المسار بكل نجمة، ثم اضغط «دحرج».'},
 pLineB:{en:'The slope is right. Move the line up or down (change b) to hit all the stars.',uz:'Ogʻish toʻgʻri. Barcha yulduzlarga tegishi uchun chiziqni yuqoriga yoki pastga suring (b ni oʻzgartiring).',ru:'Наклон верный. Сдвинь прямую вверх или вниз (измени b), чтобы задеть все звёзды.',ar:'الميل صحيح. حرّك المستقيم لأعلى أو لأسفل (غيّر b) لتصيب كل النجوم.'},
 pLine:{en:'Set the slope m and the intercept b so the line goes through all the stars.',uz:'Chiziq barcha yulduzlardan oʻtishi uchun m ogʻish va b kesishmani tanlang.',ru:'Подбери наклон m и сдвиг b, чтобы прямая прошла через все звёзды.',ar:'اضبط الميل m والمقطع b ليمرّ المستقيم بكل النجوم.'},
 pTwo:{en:'Only two stars! Work out the slope (rise ÷ run) and intercept, then roll.',uz:'Faqat ikki yulduz! Ogʻish (koʻtarilish ÷ yurish) va kesishmani hisoblang, soʻng dumalating.',ru:'Только две звезды! Вычисли наклон (подъём ÷ шаг) и сдвиг, затем кати.',ar:'نجمتان فقط! احسب الميل (الارتفاع ÷ المسافة الأفقية) والمقطع، ثم دحرج.'},
 pParabHK:{en:'Slide the parabola: h moves it left and right, k moves it up and down.',uz:'Parabolani suring: h chap-oʻngga, k yuqori-pastga siljitadi.',ru:'Двигай параболу: h сдвигает влево-вправо, k — вверх-вниз.',ar:'حرّك القطع المكافئ: h يحرّكه يمينًا ويسارًا وk لأعلى ولأسفل.'},
 pParab:{en:'Set a, h and k. a makes it narrow, wide or upside down.',uz:'a, h va k ni tanlang. a uni tor, keng yoki teskari qiladi.',ru:'Подбери a, h и k. a делает её узкой, широкой или переворачивает.',ar:'اضبط a وh وk. يجعل a القطع ضيقًا أو عريضًا أو مقلوبًا.'},
 pWaveAD:{en:'A sets how tall the wave is, D lifts the middle line. Hit every star.',uz:'A toʻlqin balandligini, D oʻrta chiziqni belgilaydi. Har bir yulduzga tekkizing.',ru:'A задаёт высоту волны, D поднимает среднюю линию. Задень все звёзды.',ar:'A يحدّد ارتفاع الموجة وD يرفع خط المنتصف. أصب كل نجمة.'},
 pWave:{en:'Set A (height), B (how squeezed) and D (middle line) to hit every star.',uz:'Har bir yulduzga tekkizish uchun A (balandlik), B (siqilish) va D (oʻrta chiziq) ni tanlang.',ru:'Подбери A (высота), B (сжатие) и D (средняя линия), чтобы задеть все звёзды.',ar:'اضبط A (الارتفاع) وB (الانضغاط) وD (خط المنتصف) لتصيب كل نجمة.'},
 noPrev:{en:'Expert level: the track is hidden until you roll. Predict it!',uz:'Usta daraja: yoʻl dumalatmaguningizcha koʻrinmaydi. Oldindan bilib oling!',ru:'Уровень эксперта: дорожка скрыта до запуска. Предскажи её!',ar:'مستوى الخبير: المسار مخفي حتى تدحرج. توقّعه!'},
 roll:{en:'Roll',uz:'Dumalat',ru:'Катить',ar:'دحرج'},hint:{en:'Hint',uz:'Yordam',ru:'Подсказка',ar:'تلميح'},listen:{en:'Listen',uz:'Tingla',ru:'Слушать',ar:'استمع'},
 stars:{en:'Stars',uz:'Yulduzlar',ru:'Звёзды',ar:'النجوم'},less:{en:'less',uz:'kamroq',ru:'меньше',ar:'أقل'},more:{en:'more',uz:'koʻproq',ru:'больше',ar:'أكثر'},
 miss:{en:'The marble caught {h} of {n} stars. Adjust and roll again.',uz:'Shar {n} ta yulduzdan {h} tasini oldi. Sozlab, yana dumalating.',ru:'Шарик собрал {h} из {n} звёзд. Поправь и кати снова.',ar:'جمعت الكرة {h} من {n} نجوم. عدّل ودحرج مرة أخرى.'},
 win:{en:'All stars! {eq}',uz:'Hamma yulduzlar! {eq}',ru:'Все звёзды! {eq}',ar:'كل النجوم! {eq}'},
 hLine:{en:'Slope m = rise ÷ run between two stars: ({y2} − {y1}) ÷ ({x2} − {x1}). Then b is where the line crosses the y-axis.',uz:'Ogʻish m = ikki yulduz orasidagi koʻtarilish ÷ yurish: ({y2} − {y1}) ÷ ({x2} − {x1}). b — chiziq y oʻqini kesgan joy.',ru:'Наклон m = подъём ÷ шаг между двумя звёздами: ({y2} − {y1}) ÷ ({x2} − {x1}). b — где прямая пересекает ось y.',ar:'الميل m = الارتفاع ÷ المسافة بين نجمتين: ({y2} − {y1}) ÷ ({x2} − {x1}). وb هو نقطة تقاطع المستقيم مع محور y.'},
 hParab:{en:'The parabola is symmetric. Its turning point (vertex) is at (h, k) — look for the star in the middle of the pattern.',uz:'Parabola simmetrik. Uning burilish nuqtasi (uchi) (h, k) da — naqsh oʻrtasidagi yulduzni qidiring.',ru:'Парабола симметрична. Её вершина в точке (h, k) — ищи звезду в середине узора.',ar:'القطع المكافئ متماثل. رأسه عند (h, k) — ابحث عن النجمة في منتصف النمط.'},
 hWave:{en:'The highest star is D + A and the lowest is D − A. The wave repeats every 2π ÷ B.',uz:'Eng baland yulduz D + A, eng pasti D − A. Toʻlqin har 2π ÷ B da takrorlanadi.',ru:'Самая высокая звезда — D + A, самая низкая — D − A. Волна повторяется через каждые 2π ÷ B.',ar:'أعلى نجمة هي D + A وأدناها D − A. تتكرر الموجة كل 2π ÷ B.'}
};
const linerider_t=(k,v={})=>L4(LINERIDER_T[k]).replace(/\{(\w+)\}/g,(_,x)=>v[x]!=null?v[x]:'');
G('linerider',{title:'Line Rider Graphs',subj:'Math',ages:[11,18],desc:'Shape a graph — line, parabola or wave — so the marble rolls through every star.',
 t4:{en:'Line Rider Graphs',uz:'Grafik yoʻllar',ru:'Графики-горки',ar:'مسارات الرسوم البيانية'},
 d4:{en:'Shape a graph — line, parabola or wave — so the marble rolls through every star.',uz:'Grafikni — chiziq, parabola yoki toʻlqinni — shunday qilingki, shar har bir yulduzdan oʻtsin.',ru:'Настрой график — прямую, параболу или волну, — чтобы шарик прокатился через все звёзды.',ar:'شكّل الرسم البياني — مستقيمًا أو قطعًا مكافئًا أو موجة — لتتدحرج الكرة عبر كل نجمة.'},
 run(ctx){
 css('lrcss',`.lrm{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 8px}.lrm button{min-height:44px;padding:0 14px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:700}.lrm button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .lrp{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;text-align:center}.lrp .prompt{margin:4px 0}
 .lrwrap{display:grid;gap:10px;max-width:980px;margin:0 auto}@media(min-width:820px){.lrwrap{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);align-items:start}}
 .lrsvg{width:100%;max-width:520px;margin:0 auto;display:block;border-radius:16px;background:var(--card);border:1px solid var(--line)}
 .lreq{font-size:clamp(20px,5vw,28px);font-weight:900;text-align:center;direction:ltr;margin:4px 0;font-family:Georgia,serif}.lreq i{color:var(--brass);font-style:normal}
 .lrpar{display:grid;grid-template-columns:auto auto 1fr auto;gap:6px 8px;align-items:center;direction:ltr;max-width:520px;margin:0 auto}
 .lrpar b{font-size:20px;font-family:Georgia,serif;min-width:22px;text-align:center}.lrpar .btn{min-width:48px;min-height:48px;font-size:22px;padding:0}.lrpar input{width:100%;accent-color:var(--brass);height:32px}
 .lrpar .v{min-width:52px;text-align:center;font-weight:900;font-size:18px}
 .lrst{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;direction:ltr;font-weight:700;font-size:14px;margin:6px 0}.lrst span{padding:3px 8px;border-radius:10px;background:var(--soft)}.lrst span.hit{background:#E9D9A6}
 .lrnote{font-size:13px;color:var(--mut);text-align:center;margin:2px 0}
 .lrsvg .star{transition:transform .25s;transform-box:fill-box;transform-origin:center}.lrsvg .star.hit{transform:scale(1.5)}.lrsvg .star.miss{opacity:.45}`);
 const p=ctx.p,lang=curLang(),age=p.age!=null?+p.age:(p.grade!=null?p.grade+6:13);
 const ar=lang==='ar'?' dir="rtl" lang="ar"':'';
 const MODES=[['line',0],['parab',13],['wave',15]].filter(m=>age>=m[1]||ctx.lvl>=(m[1]-11)*5).map(m=>m[0]);
 p.gm=p.gm||{};let mode=MODES.includes(p.gm.linerider)?p.gm.linerider:'line';
 const PI=Math.PI,dec=lang==='ru'||lang==='uz'?',':'.';
 const fm=v=>{if(Math.abs(v-Math.round(v))<1e-9)return String(Math.round(v)).replace('-','−');return String(+v.toFixed(2)).replace('-','−').replace('.',dec)};
 const piStr=x=>{const q=Math.round(x/(PI/4));if(Math.abs(x-q*PI/4)>1e-6)return fm(+x.toFixed(2));if(!q)return '0';const g=gcd(q,4),n=q/g,d=4/g;return (n<0?'−':'')+(Math.abs(n)===1?'':Math.abs(n))+'π'+(d===1?'':'/'+d)};
 const range=(a,b,s)=>{const r=[];for(let v=a;v<=b+1e-9;v+=s)r.push(+v.toFixed(4));return r};
 let P,vals,target,stars,first,rolling=false,raf=0,view,tt;
 const T=n=>tier(ctx,n);
 // ---- puzzle definitions ----
 function f(x,v=vals){if(mode==='line')return v.m*x+v.b;if(mode==='parab')return v.a*(x-v.h)**2+v.k;return v.A*Math.sin(v.B*x)+v.D}
 function eqHTML(v=vals){const I=s=>`<i>${s}</i>`;
  if(mode==='line'){const m=v.m,b=v.b;const mx=m===0?'':m===1?'x':m===-1?'−x':I(fm(m))+'x';const bs=b===0?(mx?'':I('0')):(mx?(b<0?' − ':' + ')+I(fm(Math.abs(b))):I(fm(b)));return `y = ${mx}${bs}`}
  if(mode==='parab'){const a=v.a,h=v.h,k=v.k;const as=a===1?'':a===-1?'−':I(fm(a));const inner=h===0?'x':`(x ${h<0?'+':'−'} ${I(fm(Math.abs(h)))})`;return `y = ${as}${inner}² ${k<0?'−':'+'} ${I(fm(Math.abs(k)))}`}
  const A=v.A,B=v.B,D=v.D;return `y = ${A===1?'':A===-1?'−':I(fm(A))}·sin(${B===1?'':I(fm(B))}x) ${D<0?'−':'+'} ${I(fm(Math.abs(D)))}`}
 const eqText=()=>eqHTML().replace(/<[^>]+>/g,'');
 function make(){tt=mode==='line'?T(4):T(3);first=true;
  if(mode==='line'){view={x0:-10,x1:10,y0:-10,y1:10};const half=tt>=2;const ms=half?[-2,-1.5,-1,-.5,.5,1,1.5,2]:tt===0?[-2,-1,1,2]:[-3,-2,-1,1,2,3];
   let m,b,xs;for(let g=0;g<200;g++){m=pick(ms);b=rnd(-6,6);const cand=(half&&Math.abs(m%1)>0?range(-8,8,2):range(-9,9,1)).filter(x=>Math.abs(m*x+b)<=9);if(cand.length>=4){xs=shuffle(cand).slice(0,tt===3?2:3);if(Math.abs(xs[0]-xs[1])>=2)break}}
   target={m,b};P=[{k:'m',vals:ms.concat(0).sort((x,y)=>x-y),lock:tt===0},{k:'b',vals:range(-9,9,1)}];
   vals={m:tt===0?m:pick(ms.filter(x=>x!==m)),b:pick(range(-6,6,1).filter(x=>x!==b))};stars=xs.sort((a,c)=>a-c).map(x=>({x,y:m*x+b}))}
  else if(mode==='parab'){view={x0:-10,x1:10,y0:-10,y1:10};const as=tt===0?[1]:tt===1?[-2,-1,1,2]:[-2,-1,-.5,.5,1,2];let a,h,k,xs;
   for(let g=0;g<300;g++){a=pick(as);h=rnd(-5,5);k=a>0?rnd(-8,2):rnd(-2,8);const step=Math.abs(a)===.5?2:1;const cand=range(-9,9,1).filter(x=>(x-h)%step===0&&x!==h&&Math.abs(a*(x-h)**2+k)<=9);
    if(cand.length>=2){const l=cand.filter(x=>x<h),r=cand.filter(x=>x>h);if(!l.length||!r.length)continue;xs=tt===2?[pick(l),pick(r),pick(cand)]:[h,pick(l),pick(r)];if(new Set(xs).size===3)break}}
   target={a,h,k};P=[{k:'a',vals:as.length>1?[-2,-1,-.5,.5,1,2].filter(x=>tt===2||Number.isInteger(x)):[1],lock:tt===0},{k:'h',vals:range(-8,8,1)},{k:'k',vals:range(-9,9,1)}];
   vals={a:tt===0?1:pick(P[0].vals.filter(x=>x!==a)),h:pick(range(-6,6,1).filter(x=>x!==h)),k:pick(range(-6,6,1).filter(x=>x!==k))};stars=xs.sort((p1,p2)=>p1-p2).map(x=>({x,y:a*(x-h)**2+k}))}
  else{view={x0:-2*PI,x1:2*PI,y0:-7,y1:7};const Bs=tt===0?[1]:[.5,1,2];let A,B,D,xs;
   for(let g=0;g<300;g++){A=rnd(1,4)*(tt===2&&Math.random()<.4?-1:1);B=pick(Bs);D=rnd(-3,3);const cand=[];for(let n=-8;n<=8;n++){const x=n*PI/(2*B);if(Math.abs(x)<view.x1-.3)cand.push(x)}
    const peaks=cand.filter(x=>Math.abs(Math.abs(Math.sin(B*x))-1)<1e-6),zer=cand.filter(x=>Math.abs(Math.sin(B*x))<1e-6);if(peaks.length<2||!zer.length)continue;
    const p1=pick(peaks),p2=pick(peaks.filter(x=>Math.abs(Math.sin(B*x)-Math.sin(B*p1))>1)),z=pick(zer);if(p2==null)continue;xs=[p1,p2,z];if(new Set(xs.map(x=>x.toFixed(3))).size===3)break}
   target={A,B,D};P=[{k:'A',vals:range(-4,4,1).filter(x=>x!==0)},{k:'B',vals:tt===0?[1]:[.5,1,1.5,2],lock:tt===0},{k:'D',vals:range(-4,4,1)}];
   vals={A:pick(range(1,4,1).filter(x=>x!==Math.abs(A))),B:tt===0?1:pick([.5,1,1.5,2].filter(x=>x!==B)),D:pick(range(-3,3,1).filter(x=>x!==D))};stars=xs.sort((a,c)=>a-c).map(x=>({x,y:A*Math.sin(B*x)+D}))}
  stars.forEach(s=>s.hit=false);draw(true)}
 const prev=()=>!(mode==='line'?tt===3:tt===2);
 function promptKey(){if(mode==='line')return tt===0?'pLineB':tt===3?'pTwo':'pLine';if(mode==='parab')return tt===0?'pParabHK':'pParab';return tt===0?'pWaveAD':'pWave'}
 // ---- graph ----
 const W=340,H=340,pad=6;
 const sx=x=>pad+(x-view.x0)/(view.x1-view.x0)*(W-2*pad),sy=y=>H-pad-(y-view.y0)/(view.y1-view.y0)*(H-2*pad);
 function curvePts(v){const pts=[];const N=360;for(let i=0;i<=N;i++){const x=view.x0+(view.x1-view.x0)*i/N,y=f(x,v);pts.push([sx(x),sy(Math.max(view.y0-2,Math.min(view.y1+2,y))),y>=view.y0&&y<=view.y1])}return pts}
 const path=pts=>{let d='',pen=false;pts.forEach(([x,y,ok])=>{if(ok){d+=(pen?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);pen=true}else pen=false});return d};
 const starPath=(cx,cy,r)=>{let d='';for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,rr=i%2?r*.45:r;d+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1)}return d+'Z'};
 function gridSVG(){let g='';const wave=mode==='wave';
  if(wave){for(let n=-8;n<=8;n++){const x=n*PI/4;g+=`<line x1="${sx(x)}" x2="${sx(x)}" y1="${pad}" y2="${H-pad}" stroke="currentColor" stroke-opacity="${n%2?.05:.12}"/>`;if(n&&n%2===0)g+=`<text x="${sx(x)}" y="${sy(0)+13}" font-size="10" text-anchor="middle" fill="currentColor" opacity=".7">${piStr(x)}</text>`}
   for(let y=view.y0;y<=view.y1;y++){g+=`<line x1="${pad}" x2="${W-pad}" y1="${sy(y)}" y2="${sy(y)}" stroke="currentColor" stroke-opacity=".1"/>`;if(y&&y%2===0)g+=`<text x="${sx(0)-4}" y="${sy(y)+4}" font-size="10" text-anchor="end" fill="currentColor" opacity=".7">${fm(y)}</text>`}}
  else for(let v=-10;v<=10;v++){g+=`<line x1="${sx(v)}" x2="${sx(v)}" y1="${pad}" y2="${H-pad}" stroke="currentColor" stroke-opacity="${v%5?.07:.16}"/><line x1="${pad}" x2="${W-pad}" y1="${sy(v)}" y2="${sy(v)}" stroke="currentColor" stroke-opacity="${v%5?.07:.16}"/>`;
   if(v&&v%2===0)g+=`<text x="${sx(v)}" y="${sy(0)+13}" font-size="9" text-anchor="middle" fill="currentColor" opacity=".7">${fm(v)}</text><text x="${sx(0)-4}" y="${sy(v)+3}" font-size="9" text-anchor="end" fill="currentColor" opacity=".7">${fm(v)}</text>`}
  return g+`<line x1="${pad}" x2="${W-pad}" y1="${sy(0)}" y2="${sy(0)}" stroke="currentColor" stroke-opacity=".6"/><line x1="${sx(0)}" x2="${sx(0)}" y1="${pad}" y2="${H-pad}" stroke="currentColor" stroke-opacity=".6"/>`}
 const xs=x=>mode==='wave'?piStr(x):fm(x);
 const ys=y=>fm(Math.round(y*100)/100);
 function draw(fresh){const pr=linerider_t(promptKey());
  ctx.el.innerHTML=`${mxModeBar(MODES.map(m=>[m,LINERIDER_T['m_'+m],LINERIDER_T['d_'+m]]),mode)}
  <div class="lrp"><p class="prompt"${ar}>${esc(pr)}</p>${sayBtn(pr,lang,esc(linerider_t('listen')))}</div><p class="lrnote"${ar}>${esc(linerider_t('how'))}${prev()?'':' '+esc(linerider_t('noPrev'))}</p>
  <div class="lrwrap"><div><svg class="lrsvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="graph">${gridSVG()}<path id="lrtrack" d="" fill="none" stroke="var(--brass)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
   ${stars.map((s,i)=>`<path class="star" id="lrs${i}" d="${starPath(sx(s.x),sy(s.y),11)}" fill="#E0B640" stroke="#8A6A1E" stroke-width="1.5"/>`).join('')}<circle id="lrball" r="8" cx="-20" cy="-20" fill="#3F6E8C" stroke="#fff" stroke-width="2"/></svg>
   <div class="lrst">${stars.map((s,i)=>`<span id="lrl${i}">★ (${xs(s.x)}, ${ys(s.y)})</span>`).join('')}</div></div>
  <div><p class="lreq" id="lreq">${eqHTML()}</p><div class="lrpar">${P.map(q=>`<b>${q.k}</b>${q.lock?`<span></span><span class="v">${fm(vals[q.k])}</span><span></span>`:`<button class="btn" data-d="-1" data-k="${q.k}" aria-label="${q.k} ${esc(linerider_t('less'))}">−</button><input type="range" min="0" max="${q.vals.length-1}" step="1" value="${q.vals.indexOf(vals[q.k])}" data-k="${q.k}" aria-label="${q.k}"><button class="btn" data-d="1" data-k="${q.k}" aria-label="${q.k} ${esc(linerider_t('more'))}">+</button>`}`).join('')}</div>
   <div class="row" style="justify-content:center;gap:8px;margin-top:10px"><button class="btn" id="lrhint">${esc(linerider_t('hint'))}</button><button class="btn pri" id="lrroll">${esc(linerider_t('roll'))}</button></div>
   <div class="fb" id="lrfb" aria-live="polite" style="text-align:center"${ar}></div></div></div>`;
  mxBindModes(ctx.el,m=>{if(rolling)return;mode=m;p.gm.linerider=mode;save();make()});
  $$('.lrpar input',ctx.el).forEach(r=>r.oninput=()=>{const q=P.find(x=>x.k===r.dataset.k);vals[q.k]=q.vals[+r.value];upd()});
  $$('.lrpar .btn',ctx.el).forEach(b=>b.onclick=()=>{if(rolling)return;const q=P.find(x=>x.k===b.dataset.k);const i=Math.max(0,Math.min(q.vals.length-1,q.vals.indexOf(vals[q.k])+ +b.dataset.d));vals[q.k]=q.vals[i];sfx('tap');upd()});
  $('#lrroll',ctx.el).onclick=roll;$('#lrhint',ctx.el).onclick=hint;upd();if(fresh)autoSay(pr,lang)}
 function upd(){const e=$('#lreq',ctx.el);if(e)e.innerHTML=eqHTML();$$('.lrpar input',ctx.el).forEach(r=>{const q=P.find(x=>x.k===r.dataset.k);r.value=q.vals.indexOf(vals[q.k])});
  const tr=$('#lrtrack',ctx.el);if(tr){tr.setAttribute('d',prev()?path(curvePts(vals)):'');tr.setAttribute('stroke-dasharray',prev()?'7 6':'')}
  stars.forEach((s,i)=>{const a=$('#lrs'+i,ctx.el),l=$('#lrl'+i,ctx.el);if(a)a.classList.remove('hit','miss');if(l)l.classList.remove('hit')});const f0=$('#lrfb',ctx.el);if(f0&&!rolling){f0.textContent='';f0.className='fb'}}
 function hint(){if(rolling)return;first=false;sfx('tap');let m;if(mode==='line'){const[a,b]=stars;m=linerider_t('hLine',{x1:xs(a.x),y1:ys(a.y),x2:xs(b.x),y2:ys(b.y)})}else m=linerider_t(mode==='parab'?'hParab':'hWave');const f0=$('#lrfb',ctx.el);f0.className='fb';f0.textContent=m;say(m,lang)}
 function roll(){if(rolling||ctx.busy)return;rolling=true;sfx('whoosh');const tr=$('#lrtrack',ctx.el),ball=$('#lrball',ctx.el);const pts=curvePts(vals);tr.setAttribute('d',path(pts));tr.setAttribute('stroke-dasharray','');
  stars.forEach(s=>s.hit=Math.abs(f(s.x)-s.y)<.05);
  const seg=[0];for(let i=1;i<pts.length;i++)seg.push(seg[i-1]+(pts[i][2]&&pts[i-1][2]?Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]):6));
  const total=seg[seg.length-1],dur=Math.min(3600,Math.max(1600,total*2.2)),t0=performance.now();let done=new Set();
  const step=now=>{if(!ctx.el.isConnected||!rolling){rolling=false;return}const d=Math.min(1,(now-t0)/dur)*total;let i=1;while(i<seg.length-1&&seg[i]<d)i++;
   const[a,b]=[pts[i-1],pts[i]],u=seg[i]>seg[i-1]?(d-seg[i-1])/(seg[i]-seg[i-1]):0,x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u;
   ball.setAttribute('cx',x);ball.setAttribute('cy',y);ball.style.opacity=b[2]?1:0;
   stars.forEach((s,k)=>{if(!done.has(k)&&x>=sx(s.x)-1){done.add(k);const el=$('#lrs'+k,ctx.el);if(s.hit){el.classList.add('hit');$('#lrl'+k,ctx.el).classList.add('hit');sfx('pop')}else el.classList.add('miss')}});
   if(d<total)raf=requestAnimationFrame(step);else finish()};
  raf=requestAnimationFrame(step)}
 function finish(){rolling=false;const h=stars.filter(s=>s.hit).length;
  if(h===stars.length){sfx('good');return setTimeout(()=>{if(ctx.el.isConnected)ctx.win(linerider_t('win',{eq:eqText()}),first,make,mode==='line'?'linear functions':mode==='parab'?'quadratic functions':'trig functions')},500)}
  first=false;sfx('bad');const m=linerider_t('miss',{h,n:stars.length}),f0=$('#lrfb',ctx.el);f0.className='fb bad';f0.textContent=m;autoSay(m,lang)}
 const onPause=()=>{if(!ctx.el.isConnected){removeEventListener('llc-pause',onPause);return}if(rolling){rolling=false;cancelAnimationFrame(raf);const b=$('#lrball',ctx.el);if(b){b.setAttribute('cx',-20);b.setAttribute('cy',-20)}upd()}};
 addEventListener('llc-pause',onPause);
 make();
}});
