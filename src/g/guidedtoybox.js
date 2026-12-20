// ---------- 3. Guided Toybox (Little ones, 2–5) — research concept #3, reworked for the rules ----------
// Short sandboxes that each start with a goal and a question (#45 guided play; free play alone is not teaching, #47).
// Toys: shape maker (make a square from two triangles…), bead patterns (what comes next?), ramps and a ball (which ramp rolls farthest?).
// Soft sound effects only, no music, no text needed to play (every prompt is spoken for pre-readers).
G('guidedtoybox',{title:'Guided Toybox',subj:'Little ones',ages:[2,5],
 desc:'Calm toys with a little goal: build shapes, finish bead patterns and roll balls down ramps.',
 t4:{en:'Guided Toybox',uz:'Oʻyinchoqlar qutisi',ru:'Коробка с игрушками',ar:'صندوق الألعاب'},
 d4:{en:'Calm toys with a little goal: build shapes, finish bead patterns and roll balls down ramps.',uz:'Kichik maqsadli tinch oʻyinchoqlar: shakl yasang, munchoq naqshini tugating, toʻpni qiyalikdan dumalating.',ru:'Спокойные игрушки с маленькой целью: складывай фигуры, продолжай узор из бусин, скатывай мяч с горки.',ar:'ألعاب هادئة لها هدف صغير: ركّب الأشكال، وأكمل نمط الخرز، ودحرج الكرة على المنحدر.'},
 how:{en:'Each toy asks a question. Shapes: tap a piece, then tap where it goes. Beads: tap the bead that comes next. Ramps: try the ramps, then say which one rolled the ball farthest.',uz:'Har bir oʻyinchoq savol beradi. Shakllar: boʻlakni, keyin uning joyini bosing. Munchoqlar: keyingi munchoqni bosing. Qiyaliklar: qiyaliklarni sinab koʻring, soʻng qaysi biri toʻpni eng uzoqqa dumalatganini ayting.',ru:'Каждая игрушка задаёт вопрос. Фигуры: нажми на кусочек, потом на место, куда он идёт. Бусины: нажми на следующую бусину. Горки: попробуй горки и скажи, с какой мяч укатился дальше всех.',ar:'كل لعبة تطرح سؤالًا. الأشكال: اضغط قطعة ثم مكانها. الخرز: اضغط الخرزة التالية. المنحدرات: جرّب المنحدرات ثم قل أيّها دحرج الكرة أبعد.'},
 run(ctx){K14.css();
 css('gtcss',`.gt svg{display:block;margin:6px auto;max-width:100%}.gt .tray{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:8px 0}
  .gt .tray button{width:78px;height:78px;border-radius:16px;border:3px solid var(--line);background:var(--card);padding:6px}.gt .tray button.on{border-color:var(--pri);box-shadow:0 0 0 3px var(--brass)}
  .gt .tray button:disabled{opacity:.3}.gt .slot{cursor:pointer}.gt .beads{display:flex;gap:6px;justify-content:center;align-items:center;flex-wrap:wrap;margin:10px 0}
  .gt .beads span{width:44px;height:44px;display:grid;place-items:center}.gt .beads .q{border:3px dashed var(--brass);border-radius:50%;font-weight:900;font-size:22px}
  .gt .ramps{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.gt .ramps button{min-width:92px;min-height:64px;border-radius:16px;font-weight:800;flex-direction:column;gap:2px;padding:6px 10px}.gt .ramps button.tried{border-color:var(--ok)}`);
 const T={
  shapeQ:{en:'Can you make a {s} from these pieces?',uz:'Bu boʻlaklardan {s} yasay olasizmi?',ru:'Сможешь сложить {s} из этих кусочков?',ar:'هل تستطيع أن تصنع {s} من هذه القطع؟'},
  sq:{en:'square',uz:'kvadrat',ru:'квадрат',ar:'مربعًا'},rect:{en:'long rectangle',uz:'uzun toʻrtburchak',ru:'длинный прямоугольник',ar:'مستطيلًا طويلًا'},
  house:{en:'house',uz:'uycha',ru:'домик',ar:'بيتًا'},bigtri:{en:'big triangle',uz:'katta uchburchak',ru:'большой треугольник',ar:'مثلثًا كبيرًا'},
  tapPiece:{en:'Tap a piece, then tap where it goes.',uz:'Boʻlakni, keyin uning joyini bosing.',ru:'Нажми на кусочек, потом на его место.',ar:'اضغط قطعة ثم اضغط مكانها.'},
  notFit:{en:'That piece doesn’t fit there. Look at the shape of the empty space.',uz:'Bu boʻlak u yerga sigʻmaydi. Boʻsh joyning shakliga qarang.',ru:'Этот кусочек сюда не подходит. Посмотри на форму пустого места.',ar:'هذه القطعة لا تناسب هنا. انظر إلى شكل المكان الفارغ.'},
  noPlace:{en:'This piece is not part of the shape. Try another piece.',uz:'Bu boʻlak shaklga kirmaydi. Boshqa boʻlakni sinang.',ru:'Этот кусочек не из этой фигуры. Попробуй другой.',ar:'هذه القطعة ليست من الشكل. جرّب قطعة أخرى.'},
  made:{en:'You made a {s}!',uz:'Siz {s} yasadingiz!',ru:'Ты сложил {s}!',ar:'صنعت {s}!'},
  beadQ:{en:'What comes next in the pattern?',uz:'Naqshda keyin nima keladi?',ru:'Что дальше в узоре?',ar:'ماذا يأتي بعد ذلك في النمط؟'},
  beadOk:{en:'Yes! The pattern repeats.',uz:'Ha! Naqsh takrorlanadi.',ru:'Да! Узор повторяется.',ar:'نعم! النمط يتكرر.'},
  beadNo:{en:'Say the pattern out loud from the start, then try again.',uz:'Naqshni boshidan ovoz chiqarib ayting, soʻng yana urining.',ru:'Проговори узор с начала вслух и попробуй снова.',ar:'قل النمط بصوت عالٍ من البداية، ثم حاول مرة أخرى.'},
  rampQ:{en:'Which ramp will roll the ball the farthest? Try them!',uz:'Qaysi qiyalik toʻpni eng uzoqqa dumalatadi? Sinab koʻring!',ru:'С какой горки мяч укатится дальше всех? Попробуй!',ar:'أيّ منحدر سيدحرج الكرة أبعد؟ جرّبها!'},
  low:{en:'Low',uz:'Past',ru:'Низкая',ar:'منخفض'},mid:{en:'Middle',uz:'Oʻrta',ru:'Средняя',ar:'متوسط'},high:{en:'High',uz:'Baland',ru:'Высокая',ar:'مرتفع'},
  tryMore:{en:'Try at least two ramps first.',uz:'Avval kamida ikkita qiyalikni sinang.',ru:'Сначала попробуй хотя бы две горки.',ar:'جرّب منحدرين على الأقل أولًا.'},
  which:{en:'Which ramp made the ball go farthest?',uz:'Qaysi qiyalik toʻpni eng uzoqqa yubordi?',ru:'С какой горки мяч укатился дальше всех?',ar:'أيّ منحدر جعل الكرة تذهب أبعد؟'},
  rampOk:{en:'Yes! A higher ramp gives the ball more speed, so it rolls farther.',uz:'Ha! Baland qiyalik toʻpga koʻproq tezlik beradi, shuning uchun u uzoqroqqa dumalaydi.',ru:'Да! С высокой горки мяч разгоняется сильнее и катится дальше.',ar:'نعم! المنحدر الأعلى يعطي الكرة سرعة أكبر، فتتدحرج أبعد.'},
  rampNo:{en:'Look where each ball stopped. Which one is farthest from the ramp?',uz:'Har bir toʻp qayerda toʻxtaganiga qarang. Qaysi biri qiyalikdan eng uzoqda?',ru:'Посмотри, где остановился каждый мяч. Какой дальше всех от горки?',ar:'انظر أين توقفت كل كرة. أيّها الأبعد عن المنحدر؟'},
  answer:{en:'I know the answer',uz:'Javobni bilaman',ru:'Я знаю ответ',ar:'أعرف الإجابة'},
  win:{en:'You played and found out!',uz:'Siz oʻynab, bilib oldingiz!',ru:'Ты поиграл и узнал!',ar:'لعبت واكتشفت!'},
  coplay:{en:'Ask: “What do you think will happen?” before each try.',uz:'Har bir urinishdan oldin soʻrang: «Nima boʻladi deb oʻylaysan?»',ru:'Перед каждой попыткой спросите: «Как думаешь, что будет?»',ar:'اسأل قبل كل محاولة: «ماذا تظن أنه سيحدث؟»'},
 };
 const t=(k,o)=>K14.t(T,k,o);const p=ctx.p,age=K14.age(p),LF=K14.life(ctx),LA=langAttr();
 const COL=['#C8553D','#2E7DAF','#E2B33C','#4F8A4B','#8A5BA6'];
 let toyIx=0,miss=0,done=0;
 // pieces drawn in a 100×100 cell: tl/br/tr/bl = right triangles, sq = square, roof = isoceles triangle
 const PCE={tl:'0,0 100,0 0,100',br:'100,0 100,100 0,100',tr:'0,0 100,0 100,100',bl:'0,0 100,100 0,100',sq:'0,0 100,0 100,100 0,100',roof:'50,0 100,100 0,100'};
 const SHAPES=[{n:'sq',cells:[[0,0,'tl'],[0,0,'br']],w:1,h:1},{n:'rect',cells:[[0,0,'sq'],[1,0,'sq']],w:2,h:1},{n:'house',cells:[[0,0,'roof'],[0,1,'sq']],w:1,h:2},{n:'bigtri',cells:[[0,0,'bl'],[1,0,'br']],w:2,h:1}];
 function shapeToy(){const tr=tier(ctx,3);const S=SHAPES[tr===0?0:K14.R(0,Math.min(3,tr+1))];
  const need=S.cells.map(c=>c[2]);const decoys=shuffle(Object.keys(PCE).filter(k=>!need.includes(k))).slice(0,age<=3?1:2);
  const tray=shuffle([...need,...decoys]).map((k,i)=>({k,i,used:false,c:COL[i%COL.length]}));let sel=null;const filled=S.cells.map(()=>null);
  autoSay(t('shapeQ',{s:t(S.n)}));
  function draw(){const s=110,W=S.w*s+20,H=S.h*s+20;
   ctx.el.innerHTML=`<div class="k14 gt"><p class="prompt"${LA}>${esc(t('shapeQ',{s:t(S.n)}))}</p>
   <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${S.cells.map(([x,y,k],j)=>`<g transform="translate(${10+x*s},${10+y*s}) scale(${s/100})" class="slot" data-j="${j}"><polygon points="${PCE[k]}" fill="${filled[j]?filled[j].c:'#F6EFE3'}" stroke="#9C7B45" stroke-width="${filled[j]?2:4}" stroke-dasharray="${filled[j]?'':'8 6'}"/></g>`).join('')}</svg>
   <div class="tray">${tray.map(pc=>`<button data-i="${pc.i}" class="${sel===pc?'on':''}" ${pc.used?'disabled':''} aria-label="piece"><svg viewBox="0 0 100 100" width="60" height="60"><polygon points="${PCE[pc.k]}" fill="${pc.c}"/></svg></button>`).join('')}</div>
   ${age>5?'':`<p class="hint"${LA}>${esc(t('tapPiece'))}</p>`}<div class="fb" id="fb" aria-live="polite"${LA}></div>${age<4?K14.grown(t('coplay')):''}</div>`;
   $$('.tray button',ctx.el).forEach(b=>b.onclick=()=>{sel=tray[+b.dataset.i];sfx('tap');draw()});
   $$('.slot',ctx.el).forEach(g=>g.onclick=()=>{const j=+g.dataset.j;if(!sel||filled[j])return;
    if(sel.k===S.cells[j][2]){filled[j]=sel;sel.used=true;sel=null;sfx('pop');draw();if(filled.every(Boolean)){sfx('good');K14.fb(ctx.el,t('made',{s:t(S.n)}));LF.later(nextToy,1700)}}
    else{miss++;sfx('tap');const j2=S.cells.findIndex((c,q)=>!filled[q]&&c[2]===sel.k);
     if(j2<0){K14.fb(ctx.el,t('noPlace'),1);return}K14.fb(ctx.el,t('notFit'),1);const sl=$(`.slot[data-j="${j2}"] polygon`,ctx.el);if(sl){sl.setAttribute('fill','#FFE7A8');setTimeout(()=>{if(sl.isConnected)sl.setAttribute('fill','#F6EFE3')},1400)}}})}
  draw()}
 function beadToy(){const tr=tier(ctx,3);const pats=tr===0?[[0,1]]:tr===1?[[0,1],[0,0,1],[0,1,2]]:[[0,0,1],[0,1,2],[0,1,1],[0,1,2,1]];
  const pat=K14.pick(pats),cols=shuffle([0,1,2,3,4]).slice(0,3);const L=pat.length*2+K14.R(0,pat.length-1);const seq=[...Array(L)].map((_,i)=>cols[pat[i%pat.length]]);const ans=cols[pat[L%pat.length]];
  const opts=shuffle([...new Set([ans,...cols])]).slice(0,3);if(!opts.includes(ans))opts[0]=ans;const bad=new Set();autoSay(t('beadQ'));
  const bead=c=>`<svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="17" fill="${COL[c]}"/><circle cx="14" cy="14" r="4" fill="#fff" opacity=".5"/></svg>`;
  function draw(ok){ctx.el.innerHTML=`<div class="k14 gt"><p class="prompt"${LA}>${esc(t('beadQ'))}</p>
   <div class="beads">${seq.map(c=>`<span>${bead(c)}</span>`).join('')}<span class="${ok?'':'q'}">${ok?bead(ans):'?'}</span></div>
   <div class="ch" id="gtch">${shuffle(opts).map(c=>`<button data-c="${c}" ${bad.has(c)||ok?'disabled':''} aria-label="bead">${bead(c)}</button>`).join('')}</div>
   <div class="fb" id="fb" aria-live="polite"${LA}></div></div>`;
   $$('#gtch button',ctx.el).forEach(b=>b.onclick=()=>{const c=+b.dataset.c;if(c===ans){sfx('good');draw(true);K14.fb(ctx.el,t('beadOk'));LF.later(nextToy,1500)}else{miss++;bad.add(c);sfx('tap');draw();K14.fb(ctx.el,t('beadNo'),1);if(bad.size>=2){const r=$(`#gtch [data-c="${ans}"]`,ctx.el);if(r)r.classList.add('on')}}})}
  draw()}
 function rampToy(){const H={low:20,mid:45,high:75},D={low:95,mid:165,high:240};const tried={};let asking=false;const bad=new Set();autoSay(t('rampQ'));
  function scene(roll){const W=320;return `<svg width="${W}" height="140" viewBox="0 0 ${W} 140"><line x1="0" y1="120" x2="${W}" y2="120" stroke="#9C7B45" stroke-width="4"/>
   ${Object.keys(tried).map(k=>`<circle cx="${50+D[k]}" cy="111" r="6" fill="${k==='low'?COL[0]:k==='mid'?COL[1]:COL[3]}" opacity=".55"/>`).join('')}
   ${roll?'':['high','mid','low'].map(k=>`<polygon points="0,120 60,120 0,${120-H[k]}" fill="${tried[k]?'#E9DFCB':'#F6EFE3'}" stroke="#B49A6A" stroke-width="2" stroke-dasharray="${tried[k]?'':'5 4'}"/>`).join('')}
   ${roll?`<polygon points="0,120 60,120 0,${120-H[roll]}" fill="#E9DFCB" stroke="#7A5E2F" stroke-width="3"/><circle r="9" fill="${roll==='low'?COL[0]:roll==='mid'?COL[1]:COL[3]}"><animateMotion dur="1.6s" fill="freeze" path="M6,${120-H[roll]-9} L60,111 L${50+D[roll]},111" keyTimes="0;0.35;1" keyPoints="0;0.3;1" calcMode="linear"/></circle>`:''}</svg>`}
  function draw(roll){ctx.el.innerHTML=`<div class="k14 gt"><p class="prompt"${LA}>${esc(t(asking?'which':'rampQ'))}</p>${scene(roll)}
   <div class="ramps" id="gtr">${['low','mid','high'].map(k=>`<button class="btn ${tried[k]?'tried':''}" data-k="${k}" ${asking&&bad.has(k)?'disabled':''}${LA}><svg viewBox="0 0 40 30" width="40" height="30" aria-hidden="true" style="display:block;margin:0 auto 2px"><polygon points="2,28 38,28 2,${28-Math.round(H[k]/3)}" fill="#E9DFCB" stroke="#7A5E2F" stroke-width="2"/><circle cx="34" cy="22" r="5" fill="${k==='low'?COL[0]:k==='mid'?COL[1]:COL[3]}"/></svg>${esc(t(k))}</button>`).join('')}</div>
   ${asking?'':`<div class="k14bar"><button class="btn ${Object.keys(tried).length>=2?'pri':''}" id="gta"${LA}>${esc(t('answer'))}</button></div>`}
   <div class="fb" id="fb" aria-live="polite"${LA}></div>${age<4?K14.grown(t('coplay')):''}</div>`;
   $$('#gtr button',ctx.el).forEach(b=>b.onclick=()=>{const k=b.dataset.k;
    if(!asking){tried[k]=1;sfx('whoosh');draw(k);if(Object.keys(tried).length===3)LF.later(()=>{if(!asking){asking=true;draw();autoSay(t('which'))}},2000);return}
    if(k==='high'){sfx('good');K14.fb(ctx.el,t('rampOk'));$$('#gtr button',ctx.el).forEach(x=>x.disabled=true);K14.review(p,ctx.id,t('which'),['low','mid','high'].map(x=>t(x)),2,!bad.size,t('rampOk'),'ramps');LF.later(nextToy,2400)}
    else{miss++;bad.add(k);sfx('tap');draw();K14.fb(ctx.el,t('rampNo'),1)}});
   if($('#gta'))$('#gta').onclick=()=>{if(Object.keys(tried).length<2){K14.fb(ctx.el,t('tryMore'),1);return}asking=true;draw()}}
  draw()}
 const TOYS=[shapeToy,beadToy,rampToy];
 function nextToy(){done++;if(done>=3){ctx.win(t('win'),miss===0,round,'guided play');return}TOYS[(toyIx+done)%3]()}
 function round(){LF.stop();ctx.busy=false;miss=0;done=0;toyIx=K14.R(0,2);TOYS[toyIx]()}
 round();
}});
