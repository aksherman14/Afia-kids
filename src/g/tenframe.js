// ---------- Ten-Frame Dates (Math, ages 2–7): subitising, counting, make 10, number bonds, teen numbers ----------
G('tenframe',{title:'Ten-Frame Dates',subj:'Math',ages:[2,7],desc:'Put dates in ten frames, see numbers in a flash, make 10 and find number bonds.',
 t4:{en:'Ten-Frame Dates',uz:'Oʻnlik ramkada xurmolar',ru:'Финики в десятке',ar:'التمر في إطار العشرة'},
 d4:{en:'Put dates in ten frames, see numbers in a flash, make 10 and find number bonds.',uz:'Xurmolarni oʻnlik ramkaga joylang, sonni bir qarashda biling, 10 hosil qiling.',ru:'Клади финики в рамку-десятку, узнавай число с одного взгляда, собирай 10.',ar:'ضع التمر في إطار العشرة، واعرف العدد بنظرة، وكوّن العشرة.'},
 run(ctx){
 css('tfcss',`.tf{max-width:520px;margin:0 auto;text-align:center}
 .tf .frames{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin:8px 0}
 .tf .fr{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;padding:7px;background:#7A5E2F;border-radius:14px;width:min(88vw,430px);position:relative}
 .tf .two .fr{width:min(88vw,360px)}
 .tf .fr button{aspect-ratio:1;border:0;border-radius:9px;background:#FFF8EA;padding:0;display:grid;place-items:center;position:relative;touch-action:manipulation;min-width:0}
 .tf .fr button.off{background:#BFA67A;opacity:.45}.tf .fr button .pic{width:80%;height:80%;object-fit:contain;pointer-events:none;animation:tfin .22s ease-out}
 .tf .fr button.gh .pic{opacity:.45;filter:grayscale(.6)}.tf .fr button.gh{background:#F2E6CC;outline:2px dashed #9C7B45;outline-offset:-5px}
 .tf .fr button.cv{background:repeating-linear-gradient(45deg,#6E7F4F 0 8px,#62724A 8px 16px)}
 .tf .fr button.hi{box-shadow:inset 0 0 0 4px #F2B84B}.tf .fr button b.n{position:absolute;top:2px;left:5px;font-size:13px;color:#7A5E2F}
 .tf .cloth{position:absolute;inset:0;border-radius:14px;background:repeating-linear-gradient(45deg,#6E7F4F 0 12px,#62724A 12px 24px);display:grid;place-items:center;color:#fff;font-weight:900;font-size:20px}
 @keyframes tfin{from{transform:scale(.3);opacity:0}}
 .tf .ch{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:12px 0}
 .tf .ch button{min-width:84px;height:84px;border-radius:20px;border:3px solid var(--line);background:var(--card);font-size:36px;font-weight:900;color:var(--ink)}
 .tf .ch button.on{border-color:var(--pri);background:var(--soft);box-shadow:0 0 0 3px var(--brass)}.tf .ch button:disabled{opacity:.3}
 .tf .go{min-width:150px;min-height:72px;font-size:22px}
 .tf .bond{display:block;margin:4px auto;width:190px;height:120px}.tf .bond text{font-weight:900;font-size:24px;fill:var(--ink)}
 .tf .dots{display:flex;gap:6px;justify-content:center;margin:4px 0}.tf .dots i{width:12px;height:12px;border-radius:50%;background:var(--line)}.tf .dots i.f{background:var(--brass)}.tf .dots i.c{background:var(--pri)}
 .tf .eq{font-size:30px;font-weight:900;margin:6px 0}`);
 const T={
  show:{en:'Put {n} in the frame.',uz:'Ramkaga {n} ta qoʻying.',ru:'Положи в рамку {n}.',ar:'ضع {n} في الإطار.'},
  showHow:{en:'Tap a square to put one in. Tap again to take it out.',uz:'Bittasini qoʻyish uchun katakni bosing. Olish uchun yana bosing.',ru:'Нажми на клетку, чтобы положить. Нажми ещё раз, чтобы убрать.',ar:'اضغط مربعًا لتضع واحدة. اضغط مرة أخرى لتزيلها.'},
  count:{en:'How many? Tap each one to count it.',uz:'Nechta? Har birini bosib sanang.',ru:'Сколько? Нажимай на каждый и считай.',ar:'كم عددها؟ اضغط كل واحدة لتعدّها.'},
  flash:{en:'Look fast! How many did you see?',uz:'Tez qarang! Nechta koʻrdingiz?',ru:'Смотри быстро! Сколько ты увидел?',ar:'انظر بسرعة! كم رأيت؟'},
  more:{en:'How many more to make 10?',uz:'10 boʻlishi uchun yana nechta kerak?',ru:'Сколько ещё нужно до 10?',ar:'كم نحتاج بعد لنكمل 10؟'},
  moreHow:{en:'Tip: tap the empty squares to fill them and count.',uz:'Maslahat: boʻsh kataklarni bosib toʻldiring va sanang.',ru:'Подсказка: нажимай на пустые клетки и считай.',ar:'تلميح: اضغط المربعات الفارغة لتملأها وعُدّ.'},
  bond:{en:'There are {w} in all. {a} are out. How many are under the cloth?',uz:'Hammasi {w} ta. {a} tasi koʻrinib turibdi. Mato ostida nechta?',ru:'Всего {w}. {a} видно. Сколько под тканью?',ar:'المجموع {w}. ظهر منها {a}. كم تحت القماش؟'},
  add:{en:'{a} + {b} = ?',uz:'{a} + {b} = ?',ru:'{a} + {b} = ?',ar:'{a} + {b} = ؟'},
  addHow:{en:'Move some over to make a full 10 first.',uz:'Avval bir nechtasini oʻtkazib, toʻliq 10 qiling.',ru:'Сначала перенеси несколько и собери полную десятку.',ar:'انقل بعضها أولًا لتكمل عشرة كاملة.'},
  make10:{en:'Make 10',uz:'10 qilish',ru:'Собрать 10',ar:'كوّن 10'},
  made10:{en:'{a} + {m} = 10, and {r} more makes {s}.',uz:'{a} + {m} = 10, yana {r} ta — jami {s}.',ru:'{a} + {m} = 10, и ещё {r} — получается {s}.',ar:'{a} + {m} = 10، و{r} أخرى تصبح {s}.'},
  check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'},done:{en:'Done',uz:'Tayyor',ru:'Готово',ar:'تم'},
  peek:{en:'Show again',uz:'Yana koʻrsat',ru:'Показать ещё',ar:'أظهر مرة أخرى'},
  pick:{en:'Tap a number first.',uz:'Avval sonni bosing.',ru:'Сначала выбери число.',ar:'اختر رقمًا أولًا.'},
  yes:{en:'Yes! {n}.',uz:'Ha! {n}.',ru:'Да! {n}.',ar:'نعم! {n}.'},
  tooMany:{en:'You have {c}. That is too many — we need {n}.',uz:'Sizda {c} ta. Bu koʻp — bizga {n} ta kerak.',ru:'У тебя {c}. Это много — нужно {n}.',ar:'عندك {c}. هذا كثير — نحتاج {n}.'},
  tooFew:{en:'You have {c}. We need {n} — put in some more.',uz:'Sizda {c} ta. Bizga {n} ta kerak — yana qoʻying.',ru:'У тебя {c}. Нужно {n} — положи ещё.',ar:'عندك {c}. نحتاج {n} — ضع المزيد.'},
  again:{en:'Not quite. Let’s count together — then try again.',uz:'Unchalik emas. Keling, birga sanaymiz — keyin yana urining.',ru:'Не совсем. Давай посчитаем вместе — и попробуй снова.',ar:'ليس تمامًا. لنعدّ معًا — ثم حاول مرة أخرى.'},
  five:{en:'Tip: a full row is 5. A full frame is 10.',uz:'Maslahat: toʻliq qator — 5. Toʻliq ramka — 10.',ru:'Подсказка: полный ряд — 5. Полная рамка — 10.',ar:'تلميح: الصف الكامل 5. والإطار الكامل 10.'},
  win:{en:'Great counting!',uz:'Zoʻr sanadingiz!',ru:'Отлично посчитал!',ar:'عدّ رائع!'},
  step:{en:'{i} of {n}',uz:'{i} / {n}',ru:'{i} из {n}',ar:'{i} من {n}'},
 };
 const t=(k,o={})=>{let s=L4(T[k]);for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
 const p=ctx.p,lang=curLang(),LA=langAttr(),pre=isPreReader(p);
 const age=p.age!=null?+p.age:(p.grade!=null?p.grade+6:5);
 const OBJ=['🌴','🍎','🍊','🏮','🍋'];
 const alive=()=>ctx.el.isConnected;let timers=[];const later=(f,ms)=>{const h=setTimeout(()=>{if(alive())f()},ms);timers.push(h);return h};
 const stopT=()=>{timers.forEach(clearTimeout);timers=[]};
 const ac=new AbortController();addEventListener('llc-pause',()=>{if(!alive()){ac.abort();return}stopT();if(it&&it.flashing){it.flashing=false;draw()}},{signal:ac.signal});
 const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
 // owner fix: little ones stay with small numbers (2–3: 1–5 only; 4: up to stage 2; 5: up to stage 3)
 const stage=()=>Math.min(age<=3?0:age===4?2:age===5?3:5,tier(ctx,6)+(age>=6?1:0));
 // item factory per stage
 const KINDS=[['show','count'],['show','count'],['flash','more','scatter'],['flash','more','bond'],['bond','teen','more'],['teenflash','teenshow','add']];
 function mk(kind,st,used){let n,o={kind};const fresh=f=>{for(let k=0;k<20;k++){const v=f();if(!used.has(v)){used.add(v);return v}}return f()};
  switch(kind){
   case'show':n=fresh(()=>st===0?R(1,age<=2?3:5):R(2,10));return{...o,n,frames:1};
   case'count':n=fresh(()=>st===0?R(1,age<=2?3:5):R(3,10));return{...o,n,frames:1,order:true};
   case'scatter':n=fresh(()=>R(3,9));return{...o,kind:'count',n,frames:1,order:false};
   case'flash':n=fresh(()=>R(st>=3?3:2,st>=3?10:8));return{...o,n,frames:1,order:st<3,ms:st>=3?1000:1500};
   case'more':n=fresh(()=>R(st>=4?1:3,9));return{...o,n,ans:10-n,frames:1,order:true};
   case'bond':{const w=fresh(()=>R(st>=4?6:5,10)),a=R(1,w-1);return{...o,n:a,w,ans:w-a,frames:1}}
   case'teen':n=fresh(()=>R(11,19));return{...o,kind:'count',n,frames:2,order:true};
   case'teenflash':n=fresh(()=>R(11,20));return{...o,kind:'flash',n,frames:2,order:true,ms:1600};
   case'teenshow':n=fresh(()=>R(11,18));return{...o,kind:'show',n,frames:2};
   case'add':{const a=R(6,9),b=fresh(()=>R(11-a,9));return{...o,a,b,n:a+b,ans:a+b,frames:2}}}}
 let items=[],ix=0,miss=0,it=null,obj='🌴',rounds=0;
 function round(){stopT();ctx.busy=false;const st=stage(),used=new Set();obj=OBJ[rounds++%OBJ.length];
  const ks=KINDS[st];const prev=st>0?KINDS[st-1]:ks;
  items=[mk(ks[R(0,ks.length-1)],st,used),mk(ks[R(0,ks.length-1)],st,used),mk(prev[R(0,prev.length-1)],Math.max(0,st-1),used)];
  items.sort(()=>Math.random()-.5);ix=0;miss=0;start()}
 function start(){it=items[ix];it.sel=null;it.bad=new Set();it.tries=0;it.lab=false;it.cnt=new Map();
  const cells=it.frames*10;it.c=new Array(cells).fill(0);
  if(it.kind==='count'||it.kind==='flash'||it.kind==='more'){if(it.order||it.frames===2)for(let i=0;i<it.n;i++)it.c[i]=1;else{const pos=[...Array(10).keys()].sort(()=>Math.random()-.5).slice(0,it.n);pos.forEach(i=>it.c[i]=1)}}
  if(it.kind==='bond'){for(let i=0;i<10;i++)it.c[i]=i<it.n?1:i<it.w?3:-1}
  if(it.kind==='add'){for(let i=0;i<it.a;i++)it.c[i]=1;for(let i=0;i<it.b;i++)it.c[10+i]=1;it.moved=false}
  if(!('ans' in it))it.ans=it.n;
  it.flashing=it.kind==='flash';draw();autoSay(promptText());
  if(it.flashing)later(()=>{it.flashing=false;draw()},it.ms+(pre?400:0))}
 function promptText(){switch(it.kind){case'show':return t('show',{n:it.n});case'count':return t('count');case'flash':return t('flash');case'more':return t('more');case'bond':return t('bond',{w:it.w,a:it.n});case'add':return t('add',{a:it.a,b:it.b})}}
 function choices(){if(it.ch)return it.ch;const a=it.ans,s=new Set([a]);const lo=it.kind==='bond'||it.kind==='more'?1:1,hi=it.frames===2?20:10;
  const cand=[a-1,a+1,a-2,a+2,a+10>hi?a-10:a+10].filter(x=>x>=lo&&x<=hi&&x!==a).sort(()=>Math.random()-.5);
  for(const x of cand){if(s.size>=3)break;s.add(x)}while(s.size<3)s.add(R(lo,hi));
  return it.ch=[...s].sort((x,y)=>x-y)}
 // one-to-one: a date the child has tapped is lit and keeps its own number; the number said = how many are lit
 function cellHTML(v,i){const cn=v===1&&it.cnt.get(i),lab=cn?`<b class="n">${cn}</b>`:it.lab&&v===1?`<b class="n">${it.c.slice(0,i+1).filter(x=>x===1).length}</b>`:'';
  if(v===-1)return`<button class="off" disabled aria-hidden="true"></button>`;
  if(v===3)return`<button class="cv" data-i="${i}" aria-label="?"></button>`;
  return`<button data-i="${i}" class="${v===2?'gh':''}${cn?' hi':''}" aria-label="${v?'1':'0'}">${v?pic(obj):''}${lab}</button>`}
 function draw(){if(!alive())return;const el=ctx.el;const k=it.kind,ask=k!=='show';
  const fr=[...Array(it.frames).keys()].map(f=>`<div class="fr">${it.c.slice(f*10,f*10+10).map((v,j)=>cellHTML(v,f*10+j)).join('')}${it.flashing===false&&k==='flash'&&!it.revealed?`<div class="cloth">?</div>`:''}</div>`).join('');
  const bond=k==='bond'?`<svg class="bond" viewBox="0 0 190 120" aria-hidden="true"><line x1="95" y1="34" x2="45" y2="86" stroke="#9C7B45" stroke-width="3"/><line x1="95" y1="34" x2="145" y2="86" stroke="#9C7B45" stroke-width="3"/><circle cx="95" cy="30" r="26" fill="#F2E6CC" stroke="#9C7B45" stroke-width="3"/><circle cx="45" cy="90" r="24" fill="#FFF8EA" stroke="#9C7B45" stroke-width="3"/><circle cx="145" cy="90" r="24" fill="#FFF8EA" stroke="#6E7F4F" stroke-width="3" stroke-dasharray="5 4"/><text x="95" y="39" text-anchor="middle">${it.w}</text><text x="45" y="99" text-anchor="middle">${it.n}</text><text x="145" y="99" text-anchor="middle">${it.solved?it.ans:'?'}</text></svg>`:'';
  el.innerHTML=`<div class="tf"><div class="dots" aria-label="${esc(t('step',{i:ix+1,n:items.length}))}">${items.map((_,j)=>`<i class="${j<ix?'f':j===ix?'c':''}"></i>`).join('')}</div>
  <div class="row" style="justify-content:center"><p class="prompt" style="margin:4px 0"${LA}>${esc(promptText())}</p>${sayBtn(promptText(),lang)}</div>
  ${k==='add'?`<div class="eq">${it.a} + ${it.b} = ${it.solved?it.ans:'?'}</div>`:''}${bond}
  <div class="frames ${it.frames===2?'two':''}">${fr}</div>
  ${k==='add'&&it.moved?`<p class="hint"${LA}>${esc(t('made10',{a:it.a,m:10-it.a,r:it.b-(10-it.a),s:it.ans}))}</p>`:''}
  ${k==='show'?`<button class="btn pri go" id="tfdone">✓ ${esc(t('done'))}</button>`:
   `<div class="ch" id="tfch">${it.flashing?'':choices().map(v=>`<button data-v="${v}" class="${it.sel===v?'on':''}" ${it.bad.has(v)?'disabled':''}>${v}</button>`).join('')}</div>
   ${it.flashing?'':`<div class="row" style="justify-content:center"><button class="btn pri go" id="tfck">✓ ${esc(t('check'))}</button>${k==='flash'?`<button class="btn sm" id="tfpk">${esc(t('peek'))}</button>`:''}${k==='add'&&!it.moved?`<button class="btn sm" id="tfm">${esc(t('make10'))}</button>`:''}</div>`}`}
  <div class="fb" id="fb" aria-live="polite"${LA}></div>
  ${pre?'':`<p class="hint"${LA}>${esc(k==='show'?t('showHow'):k==='more'?t('moreHow'):k==='add'?t('addHow'):t('five'))}</p>`}</div>`;
  $$('.fr button[data-i]',el).forEach(b=>b.onclick=()=>tapCell(+b.dataset.i));
  $$('#tfch button',el).forEach(b=>b.onclick=()=>{it.sel=+b.dataset.v;sfx('tap');say(String(it.sel),lang);$$('#tfch button',el).forEach(x=>x.classList.toggle('on',x===b))});
  if($('#tfdone'))$('#tfdone').onclick=checkShow;if($('#tfck'))$('#tfck').onclick=checkAns;
  if($('#tfpk'))$('#tfpk').onclick=()=>{it.peeked=true;miss++;it.flashing=true;draw();later(()=>{it.flashing=false;draw()},it.ms)};
  if($('#tfm'))$('#tfm').onclick=()=>{const m=10-it.a;for(let i=it.a;i<10;i++)it.c[i]=1;for(let i=0;i<20-10;i++)it.c[10+i]=i<it.b-m?1:0;it.moved=true;sfx('whoosh');draw();autoSay(t('made10',{a:it.a,m,r:it.b-m,s:it.ans}))}}
 function fb(m,bad){const f=$('#fb',ctx.el);if(f){f.className='fb '+(bad?'bad':'ok');f.textContent=m}}
 function tapCell(i){const k=it.kind;
  if(k==='show'){it.c[i]=it.c[i]?0:1;sfx(it.c[i]?'pop':'tap');const c=it.c.filter(x=>x===1).length;if(it.c[i])say(String(c),lang);draw();return}
  if(k==='more'&&!it.c[i]){it.c[i]=2;sfx('pop');say(String(it.c.filter(x=>x===2).length),lang);draw();return}
  if(k==='more'&&it.c[i]===2){it.c[i]=0;sfx('tap');draw();return}
  if(it.c[i]===1&&!it.flashing){if(!it.cnt.has(i)){it.cnt.set(i,it.cnt.size+1);sfx('pop');draw()}else sfx('tap');say(String(it.cnt.get(i)),lang)}}
 function checkShow(){const c=it.c.filter(x=>x===1).length;
  if(c===it.n)return good();miss++;sfx('tap');const m=t(c>it.n?'tooMany':'tooFew',{c,n:it.n});fb(m,1);autoSay(m)}
 function checkAns(){if(it.sel==null){fb(t('pick'),1);autoSay(t('pick'));return}
  if(it.sel===it.ans)return good();
  miss++;it.bad.add(it.sel);it.sel=null;if(!pre&&!ctx.gentle)sfx('bad');else sfx('tap');
  if(it.kind==='count'||it.kind==='flash'){it.flashing=false;it.revealed=true;it.lab=true;it.cnt=new Map()}
  if(it.kind==='more')for(let i=0;i<10;i++)if(!it.c[i])it.c[i]=2;
  if(it.kind==='bond')for(let i=0;i<10;i++)if(it.c[i]===3)it.c[i]=2;
  if(it.kind==='add'&&!it.moved){const m=10-it.a;for(let i=it.a;i<10;i++)it.c[i]=1;for(let i=0;i<10;i++)it.c[10+i]=i<it.b-m?1:0;it.moved=true}
  draw();
  // only one choice left → it is the answer; keep the child in control
  fb(t('again'),1);autoSay(t('again'))}
 function good(){sfx('good');it.solved=true;if(it.kind==='bond')for(let i=0;i<10;i++)if(it.c[i]===3||it.c[i]===2)it.c[i]=1;
  if(it.kind==='more')for(let i=0;i<10;i++)if(it.c[i]===0)it.c[i]=2;
  it.flashing=false;it.revealed=true;draw();$$('#tfch button,#tfck,#tfpk,#tfm,#tfdone,.fr button',ctx.el).forEach(b=>b.disabled=true);
  const m=t('yes',{n:it.ans});fb(m);autoSay(m);
  try{logQ(p,{act:ctx.id,q:'Ten frame: '+it.kind+' '+(it.kind==='add'?it.a+'+'+it.b:it.kind==='bond'?it.w+'='+it.n+'+?':it.n),given:String(it.kind==='show'?it.n:it.ans),correct:String(it.ans),ok:true,first:!it.bad.size})}catch(e){}
  later(()=>{ix++;if(ix<items.length)start();else ctx.win(t('win'),miss===0,round,it.kind==='bond'||it.kind==='more'||it.kind==='add'?'number bonds':'counting')},1100)}
 round();
}});
