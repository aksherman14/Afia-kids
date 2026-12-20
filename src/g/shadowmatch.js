// ---------- Shadow Match (Little ones, 2–5): match a sticker to its silhouette ----------
// Silhouettes are the same closed-eye stickers drawn with CSS brightness(0): no new art. 2→6 choices by level.
// Modes: shadow (picture → find its shadow), which (shadow → find the picture), peek (a small window → what is it?).
// Sacred stickers (Kaaba, Quran, masjid), people, body parts and the smiling sun are never used.
const shadowmatch_POOL={
 animal:['🐫','🐱','🐶','🐇','🐴','🐑','🐄','🐔','🐓','🦆','🦁','🐒','🦓','🐘','🦒','🐻','🐺','🦊','🦌','🐟','🐦','🐝','🦔','🦃','🦅','🐸','🐤'],
 food:['🍎','🍇','🍊','🍋','🍌','🍉','🌴','🍞','🧀','🥚','🍦','🧃','🥛','🍵','🍯','🎂','🧂','🌽'],
 thing:['⚽','🎈','📦','🧱','👑','🚪','👗','✉','🚩','🍴','🎁','🏠','🪁','✏','🖼','✈','👛','🚆','☂','⭐','🏢','🏮'],
 nature:['🌳','🌸','🌹','🍄','☁','💧']};
const shadowmatch_T={
 shadow:{en:'Find the shadow!',uz:'Soyasini top!',ru:'Найди тень!',ar:'ابحث عن الظل!'},
 which:{en:'Whose shadow is this? Find the picture!',uz:'Bu kimning soyasi? Rasmini top!',ru:'Чья это тень? Найди картинку!',ar:'ظلّ مَن هذا؟ ابحث عن الصورة!'},
 peek:{en:'Peek! What is hiding here?',uz:'Qara! Bu yerda nima yashiringan?',ru:'Подсмотри! Что здесь спряталось?',ar:'انظر! ما الذي يختبئ هنا؟'},
 again:{en:'Look again!',uz:'Yana qara!',ru:'Посмотри ещё раз!',ar:'انظر مرة أخرى!'},
 here:{en:'Here it is!',uz:'Mana u!',ru:'Вот она!',ar:'ها هو!'},
 good:[{en:'Well done!',uz:'Barakalla!',ru:'Молодец!',ar:'أحسنت!'},{en:'Yes!',uz:'Ha!',ru:'Да!',ar:'نعم!'},{en:'Great looking!',uz:'Zoʻr qarading!',ru:'Отлично смотришь!',ar:'نظرٌ رائع!'}],
 how:{en:'Look at the picture, then tap the shadow that matches. Later: find the picture for a shadow, and peek through a little window.',uz:'Rasmga qara, keyin unga mos soyani bos. Keyinroq: soyaga mos rasmni top va kichik oynadan moʻralab qara.',ru:'Посмотри на картинку и нажми на подходящую тень. Потом: найди картинку по тени и подсмотри в маленькое окошко.',ar:'انظر إلى الصورة ثم اضغط على الظل المطابق. لاحقًا: ابحث عن الصورة لظلٍّ ما، وانظر من نافذة صغيرة.'},
 win:{en:'All shadows found!',uz:'Hamma soyalar topildi!',ru:'Все тени найдены!',ar:'وجدت كل الظلال!'},
 notThis:w=>({en:`That one is ${w}.`,uz:`Bu — ${w}.`,ru:`Это — ${w}.`,ar:`هذا ${w}.`}),
 hear:{en:'Hear it again',uz:'Yana eshitish',ru:'Послушать ещё',ar:'استمع مرة أخرى'}};
function shadowmatch_name(e){try{const w=mwBank().find(w=>mwKey(w.p)===e);if(w)return{en:w.en,uz:w.uz,ru:w.ru,ar:w.ar}}catch(x){}return null}
const shadowmatch_RECENT={};

G('shadowmatch',{title:'Shadow Match',subj:'Little ones',ages:[2,5],desc:'Match each picture to its shadow — then find pictures from shadows and peek through a little window.',
 t4:{en:'Shadow Match',uz:'Soyani top',ru:'Найди тень',ar:'طابِق الظل'},
 d4:{en:'Match each picture to its shadow — then find pictures from shadows and peek through a little window.',uz:'Har bir rasmni soyasi bilan moslang — keyin soyadan rasmni toping va kichik oynadan moʻralang.',ru:'Найди тень для каждой картинки, потом угадывай картинку по тени и подсматривай в окошко.',ar:'طابِق كل صورة مع ظلها، ثم اعرف الصورة من ظلها وانظر من نافذة صغيرة.'},
 run(ctx){
 css('shadowmatch-css',`.shm .gtop .btn svg{width:24px;height:24px}.shm .gtop .btn{min-width:52px}
 .shm{max-width:760px;margin:0 auto;text-align:center;user-select:none;-webkit-user-select:none}
 .shm .gtop{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;margin:0 0 6px}
 .shm .dots{display:flex;gap:6px;justify-content:center;margin:4px 0 10px}.shm .dots i{width:12px;height:12px;border-radius:50%;background:var(--line)}.shm .dots i.f{background:var(--brass)}
 .shm .tgt{position:relative;width:min(48vw,210px);height:min(48vw,210px);margin:0 auto 14px;border-radius:28px;background:var(--soft);display:grid;place-items:center;box-shadow:inset 0 0 0 3px var(--line)}
 .shm .tgt img.pic{width:82%;height:82%;object-fit:contain;transition:filter .6s,opacity .6s,clip-path .7s}
 .shm .sil img.pic{filter:brightness(0);opacity:.82}
 .shm .tgt.peek img.pic{clip-path:circle(var(--r,26%) at var(--x,50%) var(--y,50%))}.shm .tgt.peek.open img.pic{clip-path:circle(75% at 50% 50%)}
 .shm .tgt.peek::after{content:"";position:absolute;inset:10px;border-radius:22px;border:3px dashed var(--line);pointer-events:none}
 .shm .ch{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:0 auto;max-width:640px}
 .shm .o{width:var(--cs,120px);height:var(--cs,120px);border-radius:24px;border:3px solid var(--line);background:var(--card);display:grid;place-items:center;padding:6px;touch-action:manipulation;transition:transform .15s,border-color .2s,opacity .3s;box-shadow:0 4px 12px rgb(0 0 0/.08)}
 .shm .o img.pic{width:86%;height:86%;object-fit:contain;transition:filter .6s,opacity .6s}
 .shm .o:active{transform:scale(.95)}.shm .o.ok{border-color:var(--ok);background:var(--okbg)}.shm .o.ok img.pic{filter:none;opacity:1}
 .shm .o.no{opacity:.35;animation:shmWob .35s}.shm .o.glow{animation:shmPulse 1s infinite;border-color:var(--brass)}
 .shm .tgt.ok img.pic{filter:none;opacity:1}
 @keyframes shmWob{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
 @keyframes shmPulse{50%{transform:scale(1.07)}}
 @media(max-width:420px){.shm .ch{gap:8px}.shm .o{width:min(var(--cs,120px),26.5vw);height:min(var(--cs,120px),26.5vw)}}`);
 const p=ctx.p,age=+p.age||(ctx.grade!=null?ctx.grade+6:4),pre=isPreReader(p),lg=curLang();
 const t=tier(ctx,5);
 const cap=age<=2?3:age<=3?4:age<=4?5:6;
 const n=Math.min(cap,[2,3,4,5,6][t]);
 const per=age<=2?4:5;
 const modes=t<=1?['shadow']:t===2?['shadow','which']:age>=4?['shadow','which','peek']:['shadow','which'];
 // pool: only stickers that exist in ART and have a name in all four languages
 const cats={};Object.entries(shadowmatch_POOL).forEach(([c,a])=>{cats[c]=a.filter(e=>ART[e]&&shadowmatch_name(e))});
 const all=Object.entries(cats).flatMap(([c,a])=>a.map(e=>({e,c})));
 const rk=p.id||'x',recent=shadowmatch_RECENT[rk]=shadowmatch_RECENT[rk]||[];
 let items,i,miss,tries,busy,timers=[];
 const later=(f,ms)=>{const h=setTimeout(()=>{if(ctx.el.isConnected)f()},ms);timers.push(h)};
 const clear=()=>{timers.forEach(clearTimeout);timers=[]};
 const nm=e=>L4(shadowmatch_name(e));
 const speak=s=>{try{say(s,lg)}catch(x){}};
 function makeRound(){
  const fresh=all.filter(x=>!recent.includes(x.e));const src=fresh.length>=per?fresh:all;
  const picks=shuffle(src).slice(0,per);picks.forEach(x=>{recent.push(x.e)});while(recent.length>40)recent.shift();
  return picks.map((x,k)=>{const mode=modes[k%modes.length];
   // distractors: easy levels from other groups, harder levels from the same group (similar shapes)
   const same=shuffle(cats[x.c].filter(e=>e!==x.e)),other=shuffle(all.filter(y=>y.c!==x.c).map(y=>y.e));
   const nSame=t<2?0:t<4?Math.floor((n-1)/2):n-1;
   const ds=[...same.slice(0,nSame),...other].filter((e,j,a)=>a.indexOf(e)===j).slice(0,n-1);
   return{e:x.e,mode,opts:shuffle([x.e,...ds]),px:pick([38,50,62]),py:pick([38,50,62]),r:t>=4?22:28}})}
 function start(){clear();items=makeRound();i=0;miss=0;draw()}
 function prompt(it){return L4(shadowmatch_T[it.mode])}
 function draw(quiet){clear();const it=items[i];tries=0;busy=false;
  const tgtCls=it.mode==='which'?'sil':it.mode==='peek'?'peek':'';
  const optCls=it.mode==='shadow'?'sil':'';
  const cs=n<=3?130:n<=4?120:104;
  ctx.el.innerHTML=`<div class="shm">${pre?'':`<p class="hint" style="margin:0 0 6px"${langAttr()}>${esc(L4(shadowmatch_T.how))}</p>`}
  <div class="gtop"><p class="prompt" style="margin:0"${langAttr()}>${esc(prompt(it))}</p><button class="btn sm say" id="shmSay" aria-label="${esc(L4(shadowmatch_T.hear))}">${SPK}</button></div>
  <div class="dots">${items.map((_,k)=>`<i class="${k<i?'f':''}"></i>`).join('')}</div>
  <div class="tgt ${tgtCls}" id="shmT" style="--x:${it.px}%;--y:${it.py}%;--r:${it.r}%">${pic(it.e)}</div>
  <div class="ch" style="--cs:${cs}px">${it.opts.map((e,k)=>`<button class="o ${optCls}" data-k="${k}" aria-label="${esc(it.mode==='shadow'?L4({en:'shadow',uz:'soya',ru:'тень',ar:'ظل'})+' '+(k+1):nm(e))}">${pic(e)}</button>`).join('')}</div></div>`;
  const ask=()=>speak((it.mode==='shadow'?nm(it.e)+'. ':'')+prompt(it));
  $('#shmSay',ctx.el).onclick=ask;if(!quiet)later(ask,250);
  $$('.o',ctx.el).forEach(b=>b.onclick=()=>{if(busy)return;const e=it.opts[+b.dataset.k];
   if(e===it.e){busy=true;b.classList.add('ok');b.classList.remove('glow');const tg=$('#shmT',ctx.el);tg.classList.add('ok','open');sfx('good');
    speak(nm(e)+'! '+L4(pick(shadowmatch_T.good)));
    later(()=>{i++;if(i>=items.length)finish();else draw()},1500)}
   else{if(b.classList.contains('no'))return;tries++;b.classList.add('no');sfx(pre?'tap':'bad');
    speak(L4(shadowmatch_T.notThis(nm(e)))+' '+L4(shadowmatch_T.again));
    if(tries===1)miss++;
    if(tries>=2||(n===2)){const k=it.opts.indexOf(it.e);const c=$(`.o[data-k="${k}"]`,ctx.el);if(c)c.classList.add('glow');later(()=>speak(L4(shadowmatch_T.here)),900)}}})}
 function finish(){ctx.win(L4(shadowmatch_T.win),miss===0,start,'visual matching')}
 const onP=()=>{if(!ctx.el.isConnected){removeEventListener('llc-pause',onP);clear();return}if(busy&&items&&i<items.length){clear();i++;if(i>=items.length)finish();else draw(true)}};addEventListener('llc-pause',onP);
 start();
}});
