// Listen & Tap (wave 2, wl-a) — hear a word in the chosen language, tap its picture. Ages 2–6, audio first, no reading needed.
// Words: vocabPick({pic:true}) = closed-eye / faceless stickers only. Recorded clips play through say() when they exist (preferred at the easy steps).
// Steps (tier of 5): 2 → 3 → 4 → 5 → 6 pictures; easy steps mix themes, later steps use look-alike words from the same theme and older words.
// No fail screen: a wrong tap just fades that picture and the word is spoken again. Language buttons are written names, not flags.
G('listentap',{title:'Listen & Tap',subj:'World languages',ages:[2,6],langs:'EN · UZ · RU · AR',
 desc:'Hear a word, then tap its picture.',
 t4:{en:'Listen & Tap',uz:'Tingla va bos',ru:'Слушай и нажимай',ar:'استمع واضغط'},
 d4:{en:'Hear a word, then tap its picture.',uz:'Soʻzni tingla va uning rasmini bos.',ru:'Послушай слово и нажми на его картинку.',ar:'استمع إلى الكلمة ثم اضغط على صورتها.'},
 run(ctx){
 css('ltcss',`.ltw{max-width:820px;margin:0 auto;text-align:center}
 .ltl{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:0 0 8px}.ltl button{min-height:44px;padding:0 14px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:800}.ltl button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .ltdots{display:flex;gap:6px;justify-content:center;margin:4px 0 10px}.ltdots i{width:14px;height:14px;border-radius:50%;background:var(--line)}.ltdots i.f{background:var(--ok)}.ltdots i.c{background:var(--brass)}
 .ltspk{width:96px;height:96px;border-radius:50%;border:0;background:var(--pri);color:var(--onpri);display:inline-flex;align-items:center;justify-content:center;box-shadow:0 6px 0 rgb(0 0 0/.15);margin:2px auto 6px;cursor:pointer}
 .ltspk svg{width:50px;height:50px}.ltspk.on{animation:ltp 1s ease-in-out infinite}@keyframes ltp{50%{transform:scale(1.08)}}
 .ltword{min-height:44px;font-size:32px;font-weight:900;margin:2px 0 6px;color:var(--pri)}.ltword.ar{font-size:40px}
 .ltg{display:grid;gap:12px;justify-content:center;margin:6px auto;max-width:760px}
 .ltg.n2{grid-template-columns:repeat(2,minmax(120px,220px))}.ltg.n3{grid-template-columns:repeat(3,minmax(96px,200px))}.ltg.n4{grid-template-columns:repeat(2,minmax(110px,200px))}
 .ltg.n5,.ltg.n6{grid-template-columns:repeat(3,minmax(92px,180px))}
 @media(min-width:700px){.ltg.n4{grid-template-columns:repeat(4,minmax(110px,180px))}}
 .ltc{aspect-ratio:1;min-width:84px;border-radius:24px;border:3px solid var(--line);background:var(--card);display:flex;align-items:center;justify-content:center;font-size:64px;cursor:pointer;touch-action:manipulation;transition:transform .15s,opacity .3s;box-shadow:0 5px 0 rgb(0 0 0/.08)}
 .ltc img.pic{width:78%;height:78%;object-fit:contain;pointer-events:none}.ltc:active{transform:scale(.96)}
 .ltc.ok{border-color:var(--ok);background:#E8F4EA;transform:scale(1.06)}.ltc.no{opacity:.28;animation:ltsh .35s}.ltc[disabled]{cursor:default}
 @keyframes ltsh{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}`);
 const p=ctx.p,pre=isPreReader(p),T=L4,age=+p.age||5;
 const LG=['en','uz','ru','ar'];
 let lg=ctx.tgt&&LG.includes(ctx.tgt)?ctx.tgt:LG.includes(p.ltLang)?p.ltLang:LG.includes(ctx.lang)?ctx.lang:'en';
 const TX={how:{en:'Listen to the word, then tap its picture.',uz:'Soʻzni tingla, keyin uning rasmini bos.',ru:'Послушай слово и нажми на его картинку.',ar:'استمع إلى الكلمة ثم اضغط على صورتها.'},
  again:{en:'Hear it again',uz:'Yana tinglash',ru:'Послушать ещё',ar:'استمع مرة أخرى'},
  win:{en:'Great listening!',uz:'Zoʻr tingladingiz!',ru:'Ты отлично слушаешь!',ar:'استماع رائع!'}};
 const word=v=>lg==='ar'?v.ar:v[lg];// spoken form (plain Arabic = recorded clip id)
 const shown=v=>vocabShow(v,lg);
 const hasClip=v=>{try{return typeof AUD!=='undefined'&&AUD.has(clipId(lg,word(v)))}catch(e){return false}};
 const timers=[];const later=(f,ms)=>timers.push(setTimeout(()=>{if(ctx.el.isConnected)f()},ms));
 const clear=()=>{timers.forEach(clearTimeout);timers.length=0};
 // one picture per sticker (no two words share a picture on screen)
 // ages 2–3: first words only (vocab age 2); 4–5: simple nouns (age ≤4, a few ≤5 at the top steps); 6+: harder words step by step
 function pool(){const st=tier(ctx,5),maxAge=age<=3?2:age===4?4:age===5?(st>=3?5:4):Math.min(7,4+st);const seen=new Set();
  const P=vocabPick({pic:true,age:maxAge}).filter(v=>{if(seen.has(v.img))return false;seen.add(v.img);return !!word(v)});return P}// listening only: no gating by spelling length (word age already sets the difficulty)
 // non-repeating draw per language
 function draw(P,n){p.ltDeck=p.ltDeck||{};let d=(p.ltDeck[lg]||[]).filter(k=>P.some(v=>v.en===k));
  const out=[];let guard=0;while(out.length<n&&guard++<200){if(!d.length)d=shuffle(P.map(v=>v.en)).filter(k=>!out.includes(k));const k=d.shift();if(k&&!out.includes(k))out.push(k)}
  p.ltDeck[lg]=d;save();return out.map(k=>P.find(v=>v.en===k))}
 let R=null;
 function newRound(){clear();if(!ctx.el.isConnected)return;const st=tier(ctx,5),n=[2,3,4,5,6][st];let P=pool();
  // easy steps: prefer words with a recorded clip in this language when there are enough
  if(st<=1){const c=P.filter(hasClip);if(c.length>=Math.min(8,P.length))P=c}
  const len=st>=3?6:5;const targets=draw(P,len);const all=pool();
  R={st,n,items:targets.map(t=>{let others=all.filter(v=>v.img!==t.img&&shown(v)!==shown(t));
    const same=others.filter(v=>v.th===t.th),diff=others.filter(v=>v.th!==t.th);
    let picks=st<=1?shuffle(diff).slice(0,n-1):st>=3?[...shuffle(same),...shuffle(diff)].slice(0,n-1):shuffle(others).slice(0,n-1);
    return{t,opts:shuffle([t,...picks])}}),i:0,miss:0,first:0,wrong:new Set(),done:false};
  render();later(speak,450)}
 function speak(){if(!R||R.done)return;const b=$('#ltspk',ctx.el);if(b){b.classList.add('on');later(()=>{const x=$('#ltspk',ctx.el);x&&x.classList.remove('on')},1100)}try{say(word(R.items[R.i].t),lg)}catch(e){}}
 function render(){if(!ctx.el.isConnected)return;const it=R.items[R.i],ar=lg==='ar';
  ctx.el.innerHTML=`<div class="ltw">
  <div class="ltl" role="tablist">${LG.map(l=>`<button data-l="${l}" class="${l===lg?'on':''}" role="tab" aria-selected="${l===lg}"${l==='ar'?' dir="rtl" lang="ar"':` lang="${l}"`}>${esc(LANGS[l])}</button>`).join('')}</div>
  <p class="hint" style="margin:2px 0"${langAttr()}>${esc(T(TX.how))}</p>
  <div class="ltdots" aria-hidden="true">${R.items.map((_,k)=>`<i class="${k<R.i?'f':k===R.i?'c':''}"></i>`).join('')}</div>
  <button class="ltspk" id="ltspk" aria-label="${esc(T(TX.again))}">${SPK}</button>
  <div class="ltword ${ar?'ar':''}" id="ltwd"${ar?' dir="rtl" lang="ar"':` lang="${lg}"`}></div>
  <div class="ltg n${it.opts.length}">${it.opts.map((v,k)=>`<button class="ltc ${R.wrong.has(k)?'no':''}" data-k="${k}" ${R.wrong.has(k)?'disabled':''} aria-label="${esc(pre?'':shown(v))}">${pic(v.p)}</button>`).join('')}</div></div>`;
  $$('[data-l]',ctx.el).forEach(b=>b.onclick=()=>{if(b.dataset.l===lg)return;lg=b.dataset.l;p.ltLang=lg;save();sfx('tap');try{say(LANGS[lg],lg)}catch(e){}later(newRound,900)});
  $('#ltspk',ctx.el).onclick=()=>{sfx('tap');speak()};
  $$('.ltc',ctx.el).forEach(b=>b.onclick=()=>tap(+b.dataset.k,b))}
 function tap(k,b){if(!R||R.done||R.lock)return;const it=R.items[R.i],v=it.opts[k];
  if(v===it.t){R.lock=true;if(!R.wrong.size)R.first++;b.classList.add('ok');sfx('good');const w=$('#ltwd',ctx.el);if(w)w.textContent=shown(v);try{say(word(v),lg)}catch(e){}
   try{logQ(p,{act:ctx.id,q:word(v)+' ('+lg+')',given:word(v),correct:word(v),ok:true,first:!R.wrong.size,tries:R.wrong.size+1})}catch(e){}
   later(()=>{R.lock=false;R.i++;R.wrong=new Set();if(R.i>=R.items.length){R.done=true;ctx.win(T(TX.win),R.miss===0,newRound,'listening')}else{render();later(speak,350)}},1300);return}
  if(R.wrong.has(k))return;R.wrong.add(k);R.miss++;b.classList.add('no');b.disabled=true;sfx('pop');
  // after two misses, gently point at the right picture
  if(R.wrong.size>=2){const j=it.opts.indexOf(it.t);const c=$(`.ltc[data-k="${j}"]`,ctx.el);if(c)c.style.borderColor='var(--brass)'}
  later(speak,450)}
 newRound();// pending timers check ctx.el.isConnected, so leaving the stage stops everything
}});
