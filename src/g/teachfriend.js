// ---------- 5. Teach-a-Friend Reading Path (Words & spelling, ages 4–7) — research concept #5 (P1), reworked: no listening ----------
// Adopt a closed-eye animal that "can't read yet" → I do: a sound is modelled → we do: push tokens into sound boxes →
// you do: build the word from tiles → read to your friend: tap any word to hear it, the picture shows after the child reads →
// a "Tell it back" card the grown-up taps. Placement with 4 entry points, 80% gate per unit, never demote.
// Tracks: EN synthetic phonics (SB_EN, SB_GRP order s a t i p n …) · RU/UZ syllables (SB_RU/SB_UZ) · AR Qaida ladder with
// everyday non-Quranic words in full harakat (SB_AR). Word lists come from g/soundblender.js.
// Methods: #22 #24 #25 #27 systematic phonics · #20 #28 · #49 #52 I do / we do / you do · #50 80% gate · #37 retell
function tfUnits(lang){
 if(lang==='en')return SB_GRP.map((g,i)=>({snd:g.split(' '),words:SB_EN.filter(w=>w[3]===i).map(w=>({w:w[0],p:w[1],tiles:w[2].split(' ')}))}));
 if(lang==='ar'){return [1,2,3].map(l=>({snd:[],words:SB_AR.filter(w=>w[2]===l).map(w=>({w:w[0].split('-').join(''),p:w[1],tiles:w[0].split('-')}))}))}
 const L=(lang==='ru'?SB_RU:SB_UZ).map(w=>({w:w[0].split('-').join(''),p:w[1],tiles:w[0].split('-')})).sort((a,b)=>a.tiles.length-b.tiles.length||a.w.length-b.w.length);
 const n=4,sz=Math.ceil(L.length/n);return [...Array(n)].map((_,i)=>({snd:[],words:L.slice(i*sz,(i+1)*sz)})).filter(u=>u.words.length)}
G('teachfriend',{title:'Teach-a-Friend Reading Path',subj:'Language',ages:[4,7],noLevel:true,
 desc:'Your animal friend can’t read yet. Learn each sound, build words, then read them to your friend.',
 t4:{en:'Teach-a-Friend Reading Path',uz:'Doʻstimga oʻqishni oʻrgataman',ru:'Научи друга читать',ar:'علِّم صديقك القراءة'},
 d4:{en:'Your animal friend can’t read yet. Learn each sound, build words, then read them to your friend.',uz:'Hayvon doʻstingiz hali oʻqiy olmaydi. Har bir tovushni oʻrganing, soʻz yasang va doʻstingizga oʻqib bering.',ru:'Твой друг-зверёк ещё не умеет читать. Учи звуки, собирай слова и читай их другу.',ar:'صديقك الحيوان لا يقرأ بعد. تعلّم كل صوت، وركّب الكلمات، ثم اقرأها لصديقك.'},
 how:{en:'Watch how the sounds make a word. Then tap the circles to put each sound in its box. Then build the word from the tiles. Last, read the words to your friend: tap a word to check it.',uz:'Tovushlar qanday soʻz hosil qilishini kuzating. Keyin har bir tovushni qutisiga qoʻyish uchun doirachalarni bosing. Soʻng boʻlaklardan soʻz yasang. Oxirida soʻzlarni doʻstingizga oʻqing: tekshirish uchun soʻzni bosing.',ru:'Посмотри, как звуки складываются в слово. Потом нажимай на кружки, чтобы положить каждый звук в его окошко. Потом собери слово из плиток. В конце прочитай слова другу: нажми на слово, чтобы проверить себя.',ar:'شاهد كيف تكوّن الأصوات كلمة. ثم اضغط الدوائر لتضع كل صوت في مربعه. ثم ركّب الكلمة من القطع. أخيرًا اقرأ الكلمات لصديقك: اضغط الكلمة لتتحقق.'},
 run(ctx){K14.css();
 css('tfrcss',`.tfr .pet{display:flex;align-items:flex-end;justify-content:center;gap:4px;min-height:80px}.tfr .pet>img{width:80px;height:80px}.tfr .pet .its img{width:28px;height:28px}
  .tfr .tiles{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:10px 0}
  .tfr .tile{min-width:64px;min-height:64px;padding:0 10px;border-radius:14px;border:3px solid var(--line);background:#FFF8EA;font-size:30px;font-weight:900;display:grid;place-items:center;color:var(--ink)}
  .tfr .tile.on{border-color:var(--brass);background:#F2E6CC}.tfr .tile.e{border-style:dashed;background:transparent;color:transparent}.tfr button.tile:disabled{opacity:.3}
  .tfr .tok{width:46px;height:46px;border-radius:50%;background:var(--pri);border:0;margin:0 6px}.tfr .tok.u{visibility:hidden}
  .tfr .rd{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.tfr .rd button{min-width:110px;min-height:110px;border-radius:18px;border:3px solid var(--line);background:var(--card);font-size:26px;font-weight:900;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
  .tfr .rd button img{width:54px;height:54px}.tfr .rd button .pic{font-size:40px}
  .tfr .ent{display:grid;gap:8px;max-width:460px;margin:8px auto}.tfr .ent button{min-height:58px;font-weight:800}
  .tfr .pets{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.tfr .pets button{width:96px;height:96px;border-radius:20px;border:3px solid var(--line);background:var(--card)}.tfr .pets img{width:76px;height:76px}`);
 const T={
  adopt:{en:'Pick a friend to teach. Your friend can’t read yet!',uz:'Oʻrgatish uchun doʻst tanlang. Doʻstingiz hali oʻqiy olmaydi!',ru:'Выбери друга, которого будешь учить. Он ещё не умеет читать!',ar:'اختر صديقًا لتعلّمه. صديقك لا يقرأ بعد!'},
  where:{en:'Where should we start?',uz:'Qayerdan boshlaymiz?',ru:'С чего начнём?',ar:'من أين نبدأ؟'},
  e0:{en:'Just starting',uz:'Endi boshlayapman',ru:'Только начинаю',ar:'أبدأ للتو'},e1:{en:'I know some sounds',uz:'Baʼzi tovushlarni bilaman',ru:'Знаю некоторые звуки',ar:'أعرف بعض الأصوات'},
  e2:{en:'I can read short words',uz:'Qisqa soʻzlarni oʻqiy olaman',ru:'Читаю короткие слова',ar:'أقرأ كلمات قصيرة'},e3:{en:'I can read longer words',uz:'Uzunroq soʻzlarni oʻqiy olaman',ru:'Читаю длинные слова',ar:'أقرأ كلمات أطول'},
  pickGrown:{en:'A grown-up can help choose. You can always move later.',uz:'Kattalar tanlashga yordam berishi mumkin. Keyin har doim oʻzgartirish mumkin.',ru:'Взрослый может помочь выбрать. Потом всегда можно перейти.',ar:'يمكن لشخص كبير أن يساعد في الاختيار. ويمكنك التغيير لاحقًا.'},
  newS:{en:'New sounds today:',uz:'Bugungi yangi tovushlar:',ru:'Новые звуки сегодня:',ar:'أصوات جديدة اليوم:'},
  model:{en:'Listen: each sound, then the whole word.',uz:'Tinglang: har bir tovush, soʻng butun soʻz.',ru:'Слушай: каждый звук, потом всё слово.',ar:'استمع: كل صوت، ثم الكلمة كاملة.'},
  modelS:{en:'Listen: each part, then the whole word.',uz:'Tinglang: har bir boʻgʻin, soʻng butun soʻz.',ru:'Слушай: каждый слог, потом всё слово.',ar:'استمع: كل مقطع، ثم الكلمة كاملة.'},
  push:{en:'Tap a circle to push each sound into its box.',uz:'Har bir tovushni qutisiga surish uchun doirachani bosing.',ru:'Нажимай на кружок, чтобы вдвинуть каждый звук в окошко.',ar:'اضغط دائرة لتدفع كل صوت إلى مربعه.'},
  fast:{en:'Say it fast!',uz:'Tez ayting!',ru:'Скажи быстро!',ar:'قلها بسرعة!'},
  build:{en:'Build the word. Your friend is watching!',uz:'Soʻzni yasang. Doʻstingiz kuzatyapti!',ru:'Собери слово. Друг смотрит!',ar:'ركّب الكلمة. صديقك يشاهد!'},
  hearW:{en:'Hear the word',uz:'Soʻzni eshitish',ru:'Послушать слово',ar:'اسمع الكلمة'},
  undo:{en:'Undo',uz:'Bekor qilish',ru:'Убрать',ar:'تراجع'},
  built:{en:'You built it!',uz:'Yasadingiz!',ru:'Получилось!',ar:'ركّبتها!'},
  notYet:{en:'Almost! Listen to the word again and check each sound.',uz:'Deyarli! Soʻzni yana tinglang va har bir tovushni tekshiring.',ru:'Почти! Послушай слово ещё раз и проверь каждый звук.',ar:'قريب! استمع إلى الكلمة مرة أخرى وتحقق من كل صوت.'},
  readT:{en:'Read these words to your friend. Tap a word after you read it, to check.',uz:'Bu soʻzlarni doʻstingizga oʻqing. Oʻqib boʻlgach, tekshirish uchun soʻzni bosing.',ru:'Прочитай эти слова другу. Прочитав слово, нажми на него, чтобы проверить.',ar:'اقرأ هذه الكلمات لصديقك. بعد أن تقرأ الكلمة اضغطها لتتحقق.'},
  tell:{en:'Did your child read the words aloud to the friend?',uz:'Farzandingiz soʻzlarni doʻstiga ovoz chiqarib oʻqidimi?',ru:'Ребёнок прочитал слова другу вслух?',ar:'هل قرأ طفلك الكلمات لصديقه بصوت عالٍ؟'},
  well:{en:'Read it well',uz:'Yaxshi oʻqidi',ru:'Хорошо прочитал',ar:'قرأها جيدًا'},help:{en:'Needs help',uz:'Yordam kerak',ru:'Нужна помощь',ar:'يحتاج مساعدة'},
  item:{en:'Your friend got a new present for learning!',uz:'Doʻstingiz oʻrgangani uchun yangi sovgʻa oldi!',ru:'Друг получил новый подарок за учёбу!',ar:'حصل صديقك على هدية جديدة لأنه تعلّم!'},
  up:{en:'Your friend is ready for new sounds!',uz:'Doʻstingiz yangi tovushlarga tayyor!',ru:'Друг готов к новым звукам!',ar:'صديقك مستعد لأصوات جديدة!'},
  win:{en:'You taught your friend to read!',uz:'Doʻstingizga oʻqishni oʻrgatdingiz!',ru:'Ты научил друга читать!',ar:'علّمت صديقك القراءة!'},
  unit:{en:'Step {n}',uz:'{n}-bosqich',ru:'Шаг {n}',ar:'الخطوة {n}'},
 };
 const t=(k,o)=>K14.t(T,k,o);const p=ctx.p,LF=K14.life(ctx);
 const lang=['en','uz','ru','ar'].includes(ctx.lang)?ctx.lang:'en',LA=langAttr(lang),UL=langAttr();
 const U=tfUnits(lang);p.k14=p.k14||{};const S=p.k14.tf=p.k14.tf||{};const st=S[lang]=S[lang]||{unit:null,hist:{},items:[]};
 const PETS=['camel','rabbit','duck','hen','cat','sheep','horse','elephant'];const GIFTS=['balloon','kite','crown','gift','book','umbrella','ball','flag'];
 const sndSay=s=>lang==='en'?(SB_PH[s]||s):lang==='ru'?sb_ruC(s):s;
 const head=()=>`<div class="pet"><img src="art/stk-${S.pet||'camel'}.webp" alt=""><span class="its">${st.items.slice(-6).map(g=>`<img src="art/stk-${g}.webp" alt="">`).join('')}</span></div><span class="phase"${UL}>${esc(t('unit',{n:st.unit+1}))}</span>`;
 let words=[],wi=0,miss=0,firstTry=[];
 function start(){LF.stop();ctx.busy=false;
  if(!S.pet)return adopt();if(st.unit==null)return place();lesson()}
 function adopt(){ctx.el.innerHTML=`<div class="k14 tfr"><p class="prompt"${UL}>${esc(t('adopt'))}</p><div class="pets">${PETS.map(n=>`<button data-n="${n}" aria-label="${n}"><img src="art/stk-${n}.webp" alt=""></button>`).join('')}</div></div>`;autoSay(t('adopt'));
  $$('.pets button',ctx.el).forEach(b=>b.onclick=()=>{S.pet=b.dataset.n;save();sfx('pop');start()})}
 function place(){const n=U.length,map=[0,Math.min(n-1,Math.round(n*.3)),Math.min(n-1,Math.round(n*.6)),n-1];
  ctx.el.innerHTML=`<div class="k14 tfr">${`<div class="pet"><img src="art/stk-${S.pet}.webp" alt=""></div>`}<p class="prompt"${UL}>${esc(t('where'))}</p><div class="ent">${[0,1,2,3].map(i=>`<button class="btn" data-e="${i}"${UL}>${esc(t('e'+i))}</button>`).join('')}</div>${K14.grown(t('pickGrown'))}</div>`;
  $$('.ent button',ctx.el).forEach(b=>b.onclick=()=>{st.unit=map[+b.dataset.e];save();start()})}
 function lesson(){const u=U[st.unit];const prev=st.unit>0?U[st.unit-1].words:[];
  words=shuffle(u.words).slice(0,2).concat(shuffle(prev.length?prev:u.words).slice(0,1));words=shuffle([...new Set(words)]);wi=0;miss=0;firstTry=[];
  doWord()}
 // I do → we do → you do for each word; the first word of a lesson is modelled in full
 function doWord(){const w=words[wi];(wi===0?modelIt:pushIt)(w)}
 function modelIt(w){const u=U[st.unit];const el=ctx.el;let k=0;
  el.innerHTML=`<div class="k14 tfr">${head()}${K14.phaseTag('watch')}
  ${lang==='en'&&u.snd.length?`<p${UL}>${esc(t('newS'))}</p><div class="tiles">${u.snd.map(s=>`<button class="tile" data-s="${esc(s)}"${LA}>${esc(s)}</button>`).join('')}</div>`:''}
  <p class="prompt"${UL}>${esc(t(lang==='en'?'model':'modelS'))}</p><div class="tiles" id="tfm"${LA}>${w.tiles.map(x=>`<span class="tile e">${esc(x)}</span>`).join('')}</div>
  <div class="k14bar"><button class="btn pri" id="tfn"${UL}>${esc(K14.t({},'next'))} →</button></div></div>`;
  $$('[data-s]',el).forEach(b=>b.onclick=()=>say(sndSay(b.dataset.s),lang));
  const step=()=>{const ts=$$('#tfm .tile',el);if(k<ts.length){ts[k].classList.remove('e');ts[k].classList.add('on');say(sndSay(w.tiles[k]),lang);k++;LF.later(step,900)}else say(w.w,lang)};LF.later(step,600);
  $('#tfn').onclick=()=>pushIt(w)}
 function pushIt(w){const el=ctx.el;let k=0;
  const draw=()=>{el.innerHTML=`<div class="k14 tfr">${head()}${K14.phaseTag('wedo')}<p class="prompt"${UL}>${esc(t('push'))}</p>
   <div class="tiles"${LA}>${w.tiles.map((x,i)=>`<span class="tile ${i<k?'on':'e'}">${i<k?esc(x):'·'}</span>`).join('')}</div>
   <div>${w.tiles.map((_,i)=>`<button class="tok ${i<k?'u':''}" data-k="${i}" aria-label="sound ${i+1}"></button>`).join('')}</div>
   ${k>=w.tiles.length?`<div class="k14bar"><button class="btn" id="tff"${UL}>${SPK} ${esc(t('fast'))}</button><button class="btn pri" id="tfn"${UL}>${esc(K14.t({},'next'))} →</button></div>`:''}</div>`;
   $$('.tok',el).forEach(b=>b.onclick=()=>{if(k>=w.tiles.length)return;say(sndSay(w.tiles[k]),lang);k++;sfx('pop');draw();if(k>=w.tiles.length)LF.later(()=>say(w.w,lang),700)});
   if($('#tff'))$('#tff').onclick=()=>say(w.w,lang);if($('#tfn'))$('#tfn').onclick=()=>buildIt(w)};draw()}
 function buildIt(w){const el=ctx.el;const all=U.flatMap(u=>u.words).flatMap(x=>x.tiles);let dis;do{dis=K14.pick(all)}while(w.tiles.includes(dis)&&all.length>w.tiles.length);
  const pool=shuffle([...w.tiles,dis].map((x,i)=>({x,i})));const got=[];let bad=0;
  const draw=(ok)=>{el.innerHTML=`<div class="k14 tfr">${head()}${K14.phaseTag('you')}<p class="prompt"${UL}>${esc(t('build'))} <button class="btn sm" id="tfh"${UL}>${SPK} ${esc(t('hearW'))}</button></p>
   <div class="tiles"${LA}>${w.tiles.map((_,i)=>`<span class="tile ${got[i]?'on':'e'}">${got[i]?esc(got[i].x):'·'}</span>`).join('')}</div>
   ${ok?`<div class="big">${pic(w.p)}</div>`:''}
   <div class="tiles" id="tfp"${LA}>${pool.map(o=>`<button class="tile" data-i="${o.i}" ${got.includes(o)||ok?'disabled':''}>${esc(o.x)}</button>`).join('')}</div>
   ${ok?'':`<div class="k14bar"><button class="btn sm" id="tfu"${UL}>${esc(t('undo'))}</button></div>`}<div class="fb" id="fb" aria-live="polite"${UL}></div></div>`;
   $('#tfh').onclick=()=>say(w.w,lang);if($('#tfu'))$('#tfu').onclick=()=>{got.pop();draw()};
   $$('#tfp button',el).forEach(b=>b.onclick=()=>{const o=pool.find(x=>x.i===+b.dataset.i);got.push(o);say(sndSay(o.x),lang);
    if(got.length===w.tiles.length){if(got.every((g,i)=>g.x===w.tiles[i])){sfx('good');draw(true);K14.fb(el,t('built'));say(w.w,lang);firstTry.push(!bad);
      const hs=st.hist[st.unit]=st.hist[st.unit]||[];hs.push(!bad);if(hs.length>10)hs.shift();save();
      try{logQ(p,{act:ctx.id,q:'Build '+w.w,given:w.w,correct:w.w,ok:true,first:!bad})}catch(e){}
      LF.later(()=>{wi++;if(wi<words.length)doWord();else readIt()},1500)}
     else{bad++;miss++;sfx('tap');const g2=got.splice(0);draw();K14.fb(el,t('notYet'),1);say(w.w,lang)}}else draw()})};draw()}
 function readIt(){const el=ctx.el;const seen=new Set();
  el.innerHTML=`<div class="k14 tfr">${head()}<p class="prompt"${UL}>${esc(t('readT'))}</p>
  <div class="rd" id="tfr">${words.map((w,i)=>`<button data-i="${i}"${LA}><span>${esc(w.w)}</span><span class="pw" hidden>${pic(w.p)}</span></button>`).join('')}</div>
  <div id="tfg"></div></div>`;
  $$('#tfr button',el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;say(words[i].w,lang);$('.pw',b).hidden=false;seen.add(i);
   if(seen.size===words.length&&!$('#tfg .grown',el)){$('#tfg',el).innerHTML=K14.grown(t('tell'))+`<div class="k14bar"><button class="btn pri" data-g="1"${UL}>${esc(t('well'))}</button><button class="btn" data-g="0"${UL}>${esc(t('help'))}</button></div>`;
    $$('[data-g]',el).forEach(g=>g.onclick=()=>finish(g.dataset.g==='1'))}})}
 function finish(readWell){const hs=st.hist[st.unit]||[];const acc=hs.length?hs.filter(Boolean).length/hs.length:0;let msg=t('win');
  st.items.push(GIFTS[st.items.length%GIFTS.length]);
  if(readWell&&hs.length>=5&&acc>=.8&&st.unit<U.length-1){st.unit++;msg=t('up')}// 80% gate on the last first tries; below that we stay (never demote)
  save();ctx.win(msg+' '+t('item'),miss===0,start,'phonics')}
 start();
}});
