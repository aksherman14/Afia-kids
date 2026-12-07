// ---------- Date Palm Path (Little ones, 4–6): a straight 1–10 / 1–20 number board ----------
// After Siegler & Ramani (2008): a LINEAR board, the child moves square by square and every square's number is said aloud.
// No dice, no spinner, no card draw: the number cards (1, 2, later 3) are face up and the child chooses one.
// Levels: 1–10 with the next square glowing → 1–10, find the next square yourself → 1–20, say where you'll land first
// → 1–20 with only 1, 5, 10, 15, 20 printed (count the blank squares).
const datepalmpath_N={en:['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'],
 uz:['nol','bir','ikki','uch','toʻrt','besh','olti','yetti','sakkiz','toʻqqiz','oʻn','oʻn bir','oʻn ikki','oʻn uch','oʻn toʻrt','oʻn besh','oʻn olti','oʻn yetti','oʻn sakkiz','oʻn toʻqqiz','yigirma'],
 ru:['ноль','один','два','три','четыре','пять','шесть','семь','восемь','девять','десять','одиннадцать','двенадцать','тринадцать','четырнадцать','пятнадцать','шестнадцать','семнадцать','восемнадцать','девятнадцать','двадцать'],
 ar:['صفر','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر','عشرون']};
const datepalmpath_T={
 pick:{en:'Pick a number card!',uz:'Raqamli kartani tanlang!',ru:'Выбери карточку с числом!',ar:'اختر بطاقة رقم!'},
 walk:{en:'Tap the next square and count!',uz:'Keyingi katakni bosing va sanang!',ru:'Нажимай на следующую клетку и считай!',ar:'اضغط على المربع التالي وعُدّ!'},
 predict:{en:'Where will the camel land?',uz:'Tuya qaysi katakka tushadi?',ru:'На какую клетку встанет верблюд?',ar:'على أيّ مربع سيقف الجمل؟'},
 count:{en:'Let’s count and see!',uz:'Keling, sanab koʻramiz!',ru:'Давай посчитаем и проверим!',ar:'لِنعُدّ ونرى!'},
 good:{en:'Well done!',uz:'Barakalla!',ru:'Молодец!',ar:'أحسنت!'},
 far:{en:'Too far! Pick a smaller card.',uz:'Juda uzoq! Kichikroq kartani tanlang.',ru:'Слишком далеко! Выбери карточку поменьше.',ar:'بعيد جدًا! اختر بطاقة أصغر.'},
 next:{en:'This one comes next.',uz:'Keyingisi mana bu.',ru:'Следующая — вот эта.',ar:'التالي هو هذا.'},
 date:{en:'A date!',uz:'Xurmo!',ru:'Финик!',ar:'تمرة!'},
 start:{en:'Start',uz:'Start',ru:'Старт',ar:'البداية'},
 how:{en:'Pick a number card, then tap the squares one by one and count aloud as the camel walks to the palm tree. Land on a date to pick it up.',uz:'Raqamli kartani tanlang, keyin kataklarni birma-bir bosib, tuya palmaga borguncha ovoz chiqarib sanang. Xurmo bor katakka tushsangiz, uni olasiz.',ru:'Выбери карточку, потом нажимай на клетки по одной и считай вслух, пока верблюд идёт к пальме. Встань на финик — и подбери его.',ar:'اختر بطاقة رقم، ثم اضغط على المربعات واحدًا واحدًا وعُدّ بصوتٍ عالٍ والجمل يمشي إلى النخلة. قف على تمرة لتأخذها.'},
 win:{en:'The camel reached the palm tree!',uz:'Tuya palmaga yetib keldi!',ru:'Верблюд дошёл до пальмы!',ar:'وصل الجمل إلى النخلة!'},
 dates:{en:'Dates',uz:'Xurmolar',ru:'Финики',ar:'التمر'},
 hear:{en:'Hear it again',uz:'Yana eshitish',ru:'Послушать ещё',ar:'استمع مرة أخرى'}};
const datepalmpath_PALM='<svg viewBox="0 0 120 160" aria-hidden="true"><path d="M58 158c2-40 0-80 6-112" stroke="#8A5A2B" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M52 150h14M53 132h14M54 114h13M56 96h12M58 78h11M60 62h10" stroke="#6B421C" stroke-width="3" stroke-linecap="round"/><g fill="#2F7A4A"><path d="M64 44C44 26 18 30 4 46c18-8 40-6 60-2z"/><path d="M64 44C80 22 106 22 118 38c-18-6-38-2-54 6z"/><path d="M64 44C52 18 58 4 70 0c-4 14-2 30-6 44z"/><path d="M64 44C40 44 22 60 18 78c12-14 30-24 46-34z"/><path d="M64 44c24-2 42 12 46 30-12-12-28-22-46-30z"/></g><g fill="#83320F"><ellipse cx="56" cy="54" rx="5" ry="7"/><ellipse cx="66" cy="56" rx="5" ry="7"/><ellipse cx="61" cy="64" rx="5" ry="7"/><ellipse cx="72" cy="50" rx="4.5" ry="6.5"/></g></svg>';
const datepalmpath_DATE='<svg viewBox="0 0 40 60" aria-hidden="true"><ellipse cx="20" cy="33" rx="14.5" ry="24" fill="#83320F"/><ellipse cx="14.5" cy="23" rx="3" ry="7.5" fill="#fff" opacity=".28"/><path d="M15.5 9.5q4.5-4 9 0" stroke="#C9A86A" stroke-width="3.2" fill="none" stroke-linecap="round"/></svg>';

G('datepalmpath',{title:'Date Palm Path',subj:'Little ones',ages:[4,6],desc:'A straight number path to the palm tree: pick a number card, move square by square and say each number.',
 t4:{en:'Date Palm Path',uz:'Palma yoʻli',ru:'Дорожка к пальме',ar:'طريق النخلة'},
 d4:{en:'A straight number path to the palm tree: pick a number card, move square by square and say each number.',uz:'Palmaga olib boruvchi toʻgʻri sonlar yoʻli: raqamli kartani tanlang, katakma-katak yuring va har bir sonni ayting.',ru:'Прямая числовая дорожка к пальме: выбери карточку, иди по клеткам и называй каждое число.',ar:'طريق أرقام مستقيم إلى النخلة: اختر بطاقة رقم، وامشِ مربعًا مربعًا وقل كل رقم.'},
 run(ctx){
 css('datepalmpath-css',`.dpp .gtop .btn svg{width:24px;height:24px}.dpp .gtop .btn{min-width:52px}
 .dpp{max-width:1000px;margin:0 auto;text-align:center;user-select:none;-webkit-user-select:none}
 .dpp .gtop{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}.dpp .prompt{margin:0}
 .dpp .wrap{overflow-x:auto;overflow-y:hidden;padding:84px 8px 12px;margin:8px -4px;scroll-behavior:smooth;-webkit-overflow-scrolling:touch;scrollbar-width:thin;background:linear-gradient(180deg,transparent 0 60%,#EAD9B5 60%);border-radius:20px}
 .dpp .board{display:flex;align-items:flex-end;gap:6px;width:max-content;margin:0 auto}
 .dpp .sq{position:relative;flex:none;width:var(--sq,76px);height:var(--sq,76px);border-radius:16px;border:3px solid #C9A86A;background:#FFF8E6;font-weight:900;font-size:28px;color:#5A3A12;display:grid;place-items:center;font-family:"Cormorant Garamond",serif;padding:0;touch-action:manipulation;transition:background .2s,transform .15s}
 .dpp .sq:nth-child(even){background:#FBEFD2}.dpp .sq.start{font-family:inherit;font-size:14px;font-weight:800;background:var(--soft);border-style:dashed}
 .dpp .sq.next{animation:dppGlow 1s infinite;border-color:var(--brass);background:#FFF1C2}.dpp .sq.been{background:#F3E2B3}.dpp .sq.glow{animation:dppGlow .6s 4;border-color:var(--brass)}
 .dpp .sq .dt{position:absolute;bottom:4px;right:4px;width:20px;height:30px}.dpp .sq .dt svg{width:100%;height:100%}
 .dpp .sq .cm{position:absolute;bottom:calc(100% - 6px);left:50%;width:calc(var(--sq,76px) * 1.15);transform:translateX(-50%);pointer-events:none;animation:dppHop .35s}
 .dpp .sq .cm img.pic{width:100%;height:auto}
 .dpp .palm{flex:none;width:110px;height:150px;margin-left:4px;align-self:flex-end}.dpp .palm svg{width:100%;height:100%}
 @keyframes dppGlow{50%{transform:translateY(-4px);box-shadow:0 6px 14px rgb(201 168 106/.6)}}
 @keyframes dppHop{0%{transform:translate(-50%,0)}40%{transform:translate(-50%,-18px)}100%{transform:translate(-50%,0)}}
 .dpp .cards{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:10px 0}
 .dpp .ncard{width:96px;min-height:118px;border-radius:18px;border:3px solid var(--line);background:var(--card);box-shadow:0 5px 12px rgb(0 0 0/.1);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-weight:900;font-size:40px;color:var(--brass);font-family:"Cormorant Garamond",serif;transition:transform .15s,opacity .2s}
 .dpp .ncard .pp{display:flex;gap:2px}.dpp .ncard .pp svg{width:18px;height:27px}
 .dpp .ncard.off{opacity:.35}.dpp .ncard.on{border-color:var(--brass);transform:translateY(-6px)}
 .dpp .ncard:active{transform:scale(.96)}
 .dpp .pred{display:flex;gap:12px;justify-content:center;margin:10px 0}.dpp .pred button{width:84px;height:84px;border-radius:20px;border:3px solid var(--line);background:var(--card);font-size:34px;font-weight:900;color:#5A3A12;font-family:"Cormorant Garamond",serif}
 .dpp .pred button.ok{border-color:var(--ok);background:var(--okbg)}.dpp .pred button.no{opacity:.4}
 .dpp .bag{display:inline-flex;align-items:center;gap:6px}.dpp .bag svg{width:16px;height:24px}
 @media(max-width:500px){.dpp .sq{--sq:72px}.dpp .ncard{width:84px;min-height:104px}}`);
 const p=ctx.p,lg=curLang(),pre=isPreReader(p),age=+p.age||(ctx.grade!=null?ctx.grade+6:5);
 const t=tier(ctx,4);
 const END=t<=1?10:20;
 const CARDS=t<=1?[1,2]:[1,2,3];
 const glow=t===0;// next square glows on the easiest step
 const predict=t>=2;
 const sparse=t>=3;// only 1,5,10,15,20 printed
 let pos,dates,got,card,left,phase,miss,timers=[],predOK;
 const later=(f,ms)=>{const h=setTimeout(()=>{if(ctx.el.isConnected)f()},ms);timers.push(h)};
 const clear=()=>{timers.forEach(clearTimeout);timers=[]};
 const speak=s=>{try{say(s,lg)}catch(x){}};
 const num=n=>(datepalmpath_N[lg]||datepalmpath_N.en)[n]||String(n);
 function start(){clear();pos=0;got=0;miss=0;card=0;left=0;phase='pick';
  // dates on a few squares (a generated puzzle, not a reward draw): about one in four squares, never the last
  dates=new Set();const want=Math.round(END/4);let g=0;while(dates.size<want&&g++<200){const s=rnd(2,END-1);if(!dates.has(s-1)&&!dates.has(s+1))dates.add(s)}
  draw();later(()=>speak(L4(datepalmpath_T.pick)),300)}
 const pips=n=>`<span class="pp">${Array.from({length:n},()=>datepalmpath_DATE).join('')}</span>`;
 function draw(){const lab=phase==='pick'?datepalmpath_T.pick:phase==='pred'?datepalmpath_T.predict:datepalmpath_T.walk;
  const sq=k=>{const show=!sparse||k===1||k%5===0;const cls=[k<pos?'been':'',phase==='walk'&&glow&&k===pos+1?'next':''].join(' ');
   return `<button class="sq ${cls}" data-k="${k}" aria-label="${k}">${show?k:''}${dates.has(k)?`<span class="dt">${datepalmpath_DATE}</span>`:''}${k===pos?`<span class="cm">${pic('🐫')}</span>`:''}</button>`};
  ctx.el.innerHTML=`<div class="dpp">${pre?'':`<p class="hint" style="margin:0 0 4px"${langAttr()}>${esc(L4(datepalmpath_T.how))}</p>`}
  <div class="gtop"><p class="prompt"${langAttr()}>${esc(L4(lab))}</p><button class="btn sm" id="dpSay" aria-label="${esc(L4(datepalmpath_T.hear))}">${SPK}</button><span class="pill bag">${datepalmpath_DATE} <b>${got}</b></span></div>
  <div class="wrap" id="dpW" dir="ltr"><div class="board"><button class="sq start" data-k="0" aria-label="${esc(L4(datepalmpath_T.start))}"><span${langAttr()}>${esc(L4(datepalmpath_T.start))}</span>${pos===0?`<span class="cm">${pic('🐫')}</span>`:''}</button>${Array.from({length:END},(_,i)=>sq(i+1)).join('')}<div class="palm">${datepalmpath_PALM}</div></div></div>
  ${phase==='pick'?`<div class="cards">${CARDS.map(n=>`<button class="ncard ${pos+n>END?'off':''}" data-n="${n}" aria-label="${n}"><span>${n}</span>${pips(n)}</button>`).join('')}</div>`:''}
  ${phase==='walk'?`<div class="cards"><div class="ncard on" aria-hidden="true"><span>${card}</span>${pips(card)}</div></div>`:''}
  ${phase==='pred'?`<div class="pred" dir="ltr">${predOpts().map(v=>`<button data-v="${v}">${v}</button>`).join('')}</div>`:''}</div>`;
  $('#dpSay',ctx.el).onclick=()=>speak(L4(lab));
  const cur=$(`.sq[data-k="${pos}"]`,ctx.el);if(cur)try{cur.scrollIntoView({inline:'center',block:'nearest'})}catch(x){}
  $$('.ncard[data-n]',ctx.el).forEach(b=>b.onclick=()=>choose(+b.dataset.n));
  $$('.pred button',ctx.el).forEach(b=>b.onclick=()=>guess(+b.dataset.v,b));
  $$('.sq',ctx.el).forEach(b=>b.onclick=()=>stepTo(+b.dataset.k))}
 let opts=[];const predOpts=()=>opts;
 function choose(n){if(phase!=='pick')return;if(pos+n>END){sfx('tap');speak(L4(datepalmpath_T.far));return}
  sfx('tap');card=n;left=n;speak(num(n));
  if(predict){const r=pos+n;const s=new Set([r]);[r-1,r+1,r+2,r-2].forEach(v=>{if(s.size<3&&v>pos&&v<=END)s.add(v)});opts=[...s].sort((a,b)=>a-b);phase='pred';predOK=null;draw();later(()=>speak(L4(datepalmpath_T.predict)),600)}
  else{phase='walk';draw();later(()=>speak(L4(datepalmpath_T.walk)),500)}}
 function guess(v,b){if(phase!=='pred')return;const ok=v===pos+card;predOK=ok;if(!ok)miss++;
  b.classList.add(ok?'ok':'no');sfx(ok?'good':'tap');speak(ok?L4(datepalmpath_T.good)+' '+L4(datepalmpath_T.count):L4(datepalmpath_T.count));
  later(()=>{phase='walk';draw()},900)}
 function stepTo(k){if(phase!=='walk')return;
  if(k!==pos+1){if(k===pos)return;sfx('tap');if(!glow&&!$('.sq.glow',ctx.el))miss++;const nx=$(`.sq[data-k="${pos+1}"]`,ctx.el);if(nx)nx.classList.add('glow');speak(L4(datepalmpath_T.next));return}
  pos=k;left--;sfx('pop');let s=num(pos);
  if(left===0&&dates.has(pos)){dates.delete(pos);got++;s+='! '+L4(datepalmpath_T.date);later(()=>sfx('good'),250)}
  if(left>0){draw();speak(s);return}
  phase=pos>=END?'done':'pick';draw();speak(s);
  if(phase==='done'){sfx('win');later(()=>ctx.win(L4(datepalmpath_T.win),miss===0,start,'number line'),1300);return}
  later(()=>speak(L4(datepalmpath_T.pick)),1300)}
 const onP=()=>{if(!ctx.el.isConnected){removeEventListener('llc-pause',onP);clear();return}clear();if(phase==='pred'&&predOK!==null){phase='walk';draw()}else if(phase==='done'){ctx.win(L4(datepalmpath_T.win),miss===0,start,'number line')}};
 addEventListener('llc-pause',onP);
 start();
}});
