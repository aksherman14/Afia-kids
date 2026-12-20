// ---------- Feed the Camel (Little ones, 3–5): counting, one-to-one, cardinality ----------
// Every date put in the bowl gets its own number badge, and the number said is always the number of dates in the bowl.
// The (closed-eye) camel asks for N dates. The child taps or drags dates into the bowl; every date is counted aloud.
// Wrong amount → the camel counts the bowl together with the child (no fail screen) and says "add one / take one back".
// Levels: 1–3/4 → 1–5 → 1–10 → mixed: "put 2 more" (counting on) and "which plate has more / fewer / the same?".
const feedcamel_N={en:['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'],
 uz:['nol','bir','ikki','uch','toʻrt','besh','olti','yetti','sakkiz','toʻqqiz','oʻn','oʻn bir','oʻn ikki','oʻn uch','oʻn toʻrt','oʻn besh','oʻn olti','oʻn yetti','oʻn sakkiz','oʻn toʻqqiz','yigirma'],
 ru:['ноль','один','два','три','четыре','пять','шесть','семь','восемь','девять','десять','одиннадцать','двенадцать','тринадцать','четырнадцать','пятнадцать','шестнадцать','семнадцать','восемнадцать','девятнадцать','двадцать'],
 ar:['صفر','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر','عشرون']};
const feedcamel_w=(n,l)=>(feedcamel_N[l]||feedcamel_N.en)[n]||String(n);
const feedcamel_uzta=n=>{const w=feedcamel_w(n,'uz');return /bir$/.test(w)?w.replace(/bir$/,'bitta'):w+'ta'};
const feedcamel_ruPl=n=>{const a=n%10,b=n%100;return a===1&&b!==11?'финик':a>=2&&a<=4&&(b<12||b>14)?'финика':'фиников'};
const feedcamel_T={
 want:n=>({en:n===1?'Please give me one date.':`Please give me ${feedcamel_w(n,'en')} dates.`,uz:`Iltimos, menga ${feedcamel_uzta(n)} xurmo bering.`,ru:`Дай мне, пожалуйста, ${feedcamel_w(n,'ru')} ${feedcamel_ruPl(n)}.`,ar:`من فضلك أعطني من التمر: ${feedcamel_w(n,'ar')}.`}),
 more:(a,m)=>({en:`There ${a===1?'is one date':'are '+feedcamel_w(a,'en')+' dates'} in the bowl. Put ${feedcamel_w(m,'en')} more!`,uz:`Kosada ${feedcamel_uzta(a)} xurmo bor. Yana ${feedcamel_uzta(m)}sini qoʻying!`,ru:`В миске ${feedcamel_w(a,'ru')} ${feedcamel_ruPl(a)}. Положи ещё ${feedcamel_w(m,'ru')}!`,ar:`في الوعاء: ${feedcamel_w(a,'ar')}. أضف ${feedcamel_w(m,'ar')} أيضًا!`}),
 cmp:{more:{en:'Which plate has more? Or the same?',uz:'Qaysi likopchada koʻproq? Yoki teng?',ru:'Где больше? Или поровну?',ar:'أيّ طبق فيه أكثر؟ أم متساويان؟'},
  fewer:{en:'Which plate has fewer? Or the same?',uz:'Qaysi likopchada kamroq? Yoki teng?',ru:'Где меньше? Или поровну?',ar:'أيّ طبق فيه أقل؟ أم متساويان؟'}},
 same:{en:'Same',uz:'Teng',ru:'Поровну',ar:'متساويان'},
 isSame:{en:'They are the same!',uz:'Ular teng!',ru:'Поровну!',ar:'متساويان!'},
 isMore:w=>({en:`${w.en} is more.`,uz:`${w.uz} koʻproq.`,ru:`${w.ru} — больше.`,ar:`${w.ar} أكثر.`}),
 isFewer:w=>({en:`${w.en} is fewer.`,uz:`${w.uz} kamroq.`,ru:`${w.ru} — меньше.`,ar:`${w.ar} أقل.`}),
 total:w=>({en:`That's ${w.en}.`,uz:`Jami: ${w.uz}.`,ru:`Всего: ${w.ru}.`,ar:`المجموع: ${w.ar}.`}),
 need:w=>({en:`I need ${w.en}.`,uz:`Kerak: ${w.uz}.`,ru:`Нужно: ${w.ru}.`,ar:`المطلوب: ${w.ar}.`}),
 back1:{en:'Take one back.',uz:'Bittasini qaytaring.',ru:'Убери один.',ar:'أرجِع واحدة.'},
 backN:{en:'Take some back.',uz:'Bir nechtasini qaytaring.',ru:'Убери несколько.',ar:'أرجِع بعضها.'},
 add1:{en:'Add one more.',uz:'Yana bitta qoʻshing.',ru:'Добавь ещё один.',ar:'أضف واحدة أخرى.'},
 addN:{en:'Add some more.',uz:'Yana bir nechta qoʻshing.',ru:'Добавь ещё.',ar:'أضف المزيد.'},
 yum:[{en:'Yum! Thank you!',uz:'Mazali! Rahmat!',ru:'Вкусно! Спасибо!',ar:'لذيذ! شكرًا!'},{en:'Thank you, friend!',uz:'Rahmat, doʻstim!',ru:'Спасибо, друг!',ar:'شكرًا يا صديقي!'}],
 good:{en:'Well done!',uz:'Barakalla!',ru:'Молодец!',ar:'أحسنت!'},
 give:{en:'Give',uz:'Berish',ru:'Отдать',ar:'أعطِ'},
 empty:{en:'The bowl is empty. Put some dates in!',uz:'Kosa boʻsh. Xurmo qoʻying!',ru:'Миска пустая. Положи финики!',ar:'الوعاء فارغ. ضع بعض التمر!'},
 how:{en:'Tap or drag dates into the bowl — each one is counted. Tap a date in the bowl to take it back. Then tap Give.',uz:'Xurmolarni bosing yoki kosaga suring — har biri sanaladi. Qaytarish uchun kosadagi xurmoni bosing. Keyin “Berish”ni bosing.',ru:'Нажимай на финики или перетаскивай их в миску — каждый считается. Нажми на финик в миске, чтобы убрать. Потом нажми «Отдать».',ar:'اضغط على التمر أو اسحبه إلى الوعاء، وكل تمرة تُعدّ. اضغط على تمرة في الوعاء لإرجاعها. ثم اضغط «أعطِ».'},
 howC:{en:'Tap the plate — or tap Same.',uz:'Likopchani bosing — yoki “Teng”ni bosing.',ru:'Нажми на тарелку или на «Поровну».',ar:'اضغط على الطبق أو على «متساويان».'},
 win:{en:'The camel is happy and full!',uz:'Tuya xursand va toʻq!',ru:'Верблюд сыт и доволен!',ar:'الجمل سعيد وشبعان!'},
 hear:{en:'Hear it again',uz:'Yana eshitish',ru:'Послушать ещё',ar:'استمع مرة أخرى'}};
const feedcamel_DATE='<svg viewBox="0 0 40 60" aria-hidden="true"><defs><radialGradient id="fcDg" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#C0652F"/><stop offset=".55" stop-color="#83320F"/><stop offset="1" stop-color="#4E1A08"/></radialGradient></defs><ellipse cx="20" cy="33" rx="14.5" ry="24" fill="url(#fcDg)"/><path d="M14 19c2 9 1 19 3 30" stroke="#3E1405" stroke-width="1.4" fill="none" opacity=".45"/><ellipse cx="14.5" cy="23" rx="3" ry="7.5" fill="#fff" opacity=".28"/><path d="M15.5 9.5q4.5-4 9 0" stroke="#C9A86A" stroke-width="3.2" fill="none" stroke-linecap="round"/></svg>';
const feedcamel_dots=n=>{const r=[];for(let k=0;k<n;k++)r.push('<i></i>');return `<span class="fcdots" style="--c:${Math.min(5,n)}">${r.join('')}</span>`};

G('feedcamel',{title:'Feed the Camel',subj:'Little ones',ages:[3,5],desc:'Give the camel the right number of dates — every date is counted aloud. Later: “put 2 more” and more/fewer/same.',
 t4:{en:'Feed the Camel',uz:'Tuyani boqing',ru:'Накорми верблюда',ar:'أطعِم الجمل'},
 d4:{en:'Give the camel the right number of dates — every date is counted aloud. Later: “put 2 more” and more/fewer/same.',uz:'Tuyaga kerakli sonda xurmo bering — har bir xurmo ovoz chiqarib sanaladi. Keyinroq: “yana 2 ta qoʻying” va koʻp/kam/teng.',ru:'Дай верблюду нужное число фиников — каждый считается вслух. Потом: «положи ещё 2» и больше/меньше/поровну.',ar:'أعطِ الجمل العدد الصحيح من التمر، وكل تمرة تُعدّ بصوتٍ عالٍ. لاحقًا: «أضف 2 أيضًا» وأكثر/أقل/متساويان.'},
 run(ctx){
 css('feedcamel-css',`.fcm .gtop .btn svg{width:24px;height:24px}.fcm .gtop .btn{min-width:52px}
 .fcm{max-width:760px;margin:0 auto;text-align:center;user-select:none;-webkit-user-select:none}
 .fcm .gtop{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}.fcm .prompt{margin:0}
 .fcm .dots{display:flex;gap:6px;justify-content:center;margin:6px 0 4px}.fcm .dots i{width:12px;height:12px;border-radius:50%;background:var(--line)}.fcm .dots i.f{background:var(--brass)}
 .fcm .scene{display:flex;align-items:flex-end;justify-content:center;gap:10px;margin:6px 0 4px}
 .fcm .camel{width:clamp(110px,30vw,170px);transform-origin:50% 100%}.fcm .camel img.pic{width:100%;height:auto}
 .fcm .camel.eat{animation:fcEat .5s 3}@keyframes fcEat{50%{transform:rotate(-4deg) translateY(-6px)}}
 .fcm .bub{position:relative;min-width:96px;padding:10px 14px;border-radius:22px;background:var(--card);border:3px solid var(--brass);box-shadow:0 6px 14px rgb(0 0 0/.1);align-self:center}
 .fcm .bub::after{content:"";position:absolute;right:-12px;bottom:18px;border:10px solid transparent;border-left-color:var(--brass)}
 [dir=rtl] .fcm .bub::after{right:auto;left:-12px;border-left-color:transparent;border-right-color:var(--brass)}
 .fcm .bub b{display:block;font-size:44px;line-height:1;color:var(--brass)}
 .fcdots{display:grid;grid-template-columns:repeat(var(--c),12px);gap:4px;justify-content:center;margin-top:6px}.fcdots i{width:12px;height:12px;border-radius:50%;background:#83320F}
 .fcm .bowl{position:relative;margin:8px auto 6px;max-width:420px;min-height:120px;padding:14px 18px 20px;border-radius:24px 24px 120px 120px/24px 24px 70px 70px;background:linear-gradient(180deg,#2F6E54,#1F4E3B);border:4px solid #C9A86A;box-shadow:inset 0 8px 18px rgb(0 0 0/.25),0 8px 16px rgb(0 0 0/.12);display:grid;grid-template-columns:repeat(5,minmax(0,56px));justify-content:center;align-content:center;gap:4px;touch-action:none}
 .fcm .bowl.hot{outline:4px dashed var(--brass);outline-offset:4px}
 .fcm .bowl .cnt{position:absolute;top:-16px;inset-inline-end:-10px;min-width:40px;height:40px;border-radius:20px;background:var(--brass);color:#fff;font-weight:900;font-size:22px;display:grid;place-items:center;padding:0 8px;box-shadow:0 3px 8px rgb(0 0 0/.2)}
 .fcm .d{width:100%;max-width:56px;aspect-ratio:2/3;border:0;background:none;padding:0;display:grid;place-items:center;touch-action:none;transition:transform .2s,opacity .3s}
 .fcm .d svg{width:78%;height:auto;filter:drop-shadow(0 2px 2px rgb(0 0 0/.25))}
 .fcm .bowl .d{position:relative}.fcm .bowl .d .bn{position:absolute;bottom:-2px;left:50%;transform:translateX(-50%);font-size:13px;font-weight:900;color:#fff;background:rgb(0 0 0/.35);border-radius:8px;padding:0 5px;line-height:16px;pointer-events:none}
 .fcm .d.lit{transform:scale(1.25)}.fcm .d.lit svg{filter:drop-shadow(0 0 6px #F3D27A) drop-shadow(0 0 3px #F3D27A)}.fcm .d.gone{opacity:0;transform:scale(.3) translateY(-30px)}
 .fcm .tray{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:520px;margin:6px auto;padding:10px;border-radius:20px;background:var(--soft);min-height:96px;touch-action:none}
 .fcm .tray .d{width:72px;max-width:72px;height:84px;aspect-ratio:auto}
 .fcm .give{min-height:76px;padding:0 26px;font-size:22px;border-radius:38px;margin-top:6px}.fcm .give img.pic{width:52px;height:52px}
 .fcm .fly{position:fixed;width:56px;height:84px;pointer-events:none;z-index:50;display:grid;place-items:center;transform:translate(-50%,-50%) scale(1.15)}.fcm .fly svg{width:80%}
 .fcm .plates{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin:10px 0}
 .fcm .plate{flex:1 1 150px;max-width:260px;min-height:150px;border-radius:50%/40%;border:4px solid var(--line);background:radial-gradient(circle at 50% 45%,#fff 0 58%,#F2EADB 60%);display:grid;grid-template-columns:repeat(5,minmax(0,36px));justify-content:center;align-content:center;gap:2px;padding:18px;transition:border-color .2s}
 .fcm .plate .d{max-width:36px}.fcm .plate.ok{border-color:var(--ok)}.fcm .plate.glow{border-color:var(--brass);animation:fcPulse 1s infinite}.fcm .plate.no{opacity:.5}
 .fcm .same{min-height:76px;min-width:160px;font-size:20px;border-radius:38px}.fcm .same.ok{background:var(--okbg);border-color:var(--ok)}.fcm .same.glow{animation:fcPulse 1s infinite;border-color:var(--brass)}
 @keyframes fcPulse{50%{transform:scale(1.05)}}`);
 const p=ctx.p,age=+p.age||(ctx.grade!=null?ctx.grade+6:4),pre=isPreReader(p),lg=curLang();
 const t=tier(ctx,4);
 const per=age<=3?3:4;
 let tasks,ti,miss,c,tray,busy,timers=[],seqOn=false;
 const later=(f,ms)=>{const h=setTimeout(()=>{if(ctx.el.isConnected)f()},ms);timers.push(h)};
 const clear=()=>{timers.forEach(clearTimeout);timers=[];seqOn=false};
 const speak=s=>{try{say(s,lg)}catch(x){}};
 const W=n=>({en:feedcamel_w(n,'en'),uz:feedcamel_w(n,'uz'),ru:feedcamel_w(n,'ru'),ar:feedcamel_w(n,'ar')});
 const num=n=>feedcamel_w(n,lg);
 function mk(){const out=[];const maxK=t===0?(age<=3?3:4):t===1?5:10;let last=0;
  for(let k=0;k<per;k++){
   let kind='want';if(t>=3){kind=['want','more','cmp','more','cmp','want'][(k+(ctx.lvl||1))%6]}
   if(kind==='want'){let n;do{n=rnd(t>=2?3:1,t>=3?10:maxK)}while(n===last&&maxK>1);last=n;out.push({kind,n,a:0,extra:rnd(2,t>=2?3:2)})}
   else if(kind==='more'){const a=rnd(1,6),m=rnd(1,Math.min(4,10-a));out.push({kind,a,m,n:a+m,extra:rnd(2,3)})}
   else{const same=Math.random()<.25,a=rnd(1,9);let b=same?a:rnd(1,9);while(!same&&b===a)b=rnd(1,9);out.push({kind,a,b,ask:Math.random()<.5?'more':'fewer'})}}
  return out}
 function start(){clear();tasks=mk();ti=0;miss=0;load()}
 function load(quiet){clear();busy=false;const tk=tasks[ti];if(tk.kind==='cmp')return drawCmp(quiet);c=tk.a;tray=tk.n-tk.a+tk.extra;tk.wrong=0;draw();if(!quiet)later(ask,300)}
 const askText=tk=>tk.kind==='more'?L4(feedcamel_T.more(tk.a,tk.m)):tk.kind==='cmp'?L4(feedcamel_T.cmp[tk.ask]):L4(feedcamel_T.want(tk.n));
 const ask=()=>speak(askText(tasks[ti]));
 const dotsH=()=>`<div class="dots">${tasks.map((_,k)=>`<i class="${k<ti?'f':''}"></i>`).join('')}</div>`;
 const topH=tk=>`<div class="gtop"><p class="prompt"${langAttr()}>${esc(askText(tk))}</p><button class="btn sm say" id="fcSay" aria-label="${esc(L4(feedcamel_T.hear))}">${SPK}</button></div>${dotsH()}`;
 function draw(){const tk=tasks[ti];const ask_n=tk.kind==='more'?tk.m:tk.n;
  ctx.el.innerHTML=`<div class="fcm">${pre?'':`<p class="hint" style="margin:0 0 4px"${langAttr()}>${esc(L4(feedcamel_T.how))}</p>`}${topH(tk)}
  <div class="scene"><div class="bub"><b>${tk.kind==='more'?'+'+ask_n:ask_n}</b>${feedcamel_dots(ask_n)}</div><div class="camel" id="fcCam">${pic('🐫')}</div></div>
  <div class="bowl" id="fcBowl" aria-label="bowl"><span class="cnt" id="fcCnt">${c}</span>${Array.from({length:c},(_,k)=>`<button class="d" data-b="${k}" aria-label="date ${k+1} in bowl">${feedcamel_DATE}<b class="bn">${k+1}</b></button>`).join('')}</div>
  <div class="tray" id="fcTray">${Array.from({length:tray},(_,k)=>`<button class="d" data-t="${k}" aria-label="date">${feedcamel_DATE}</button>`).join('')}</div>
  <p class="fb" id="fcFb" aria-live="polite"${langAttr()}></p>
  <button class="btn pri give" id="fcGive">${pic('🐫')} ${esc(L4(feedcamel_T.give))}</button></div>`;
  $('#fcSay',ctx.el).onclick=ask;$('#fcGive',ctx.el).onclick=give;
  $$('.d',ctx.el).forEach(d=>bindDate(d))}
 function put(toBowl){if(busy)return;if(toBowl){if(!tray)return;tray--;c++}else{if(!c)return;c--;tray++}sfx('tap');draw();speak(num(c))}
 function bindDate(d){const fromBowl=d.hasAttribute('data-b');
  d.onpointerdown=e=>{if(busy)return;e.preventDefault();const x0=e.clientX,y0=e.clientY;let fly=null;try{d.setPointerCapture(e.pointerId)}catch(x){}
   const tgt=fromBowl?$('#fcTray',ctx.el):$('#fcBowl',ctx.el);
   d.onpointermove=ev=>{if(!fly&&Math.hypot(ev.clientX-x0,ev.clientY-y0)>10){fly=document.createElement('div');fly.className='fly';fly.innerHTML=feedcamel_DATE;$('.fcm',ctx.el).appendChild(fly);d.style.opacity='.25'}
    if(fly){fly.style.left=ev.clientX+'px';fly.style.top=ev.clientY+'px';const r=tgt.getBoundingClientRect();tgt.classList.toggle('hot',ev.clientX>r.left&&ev.clientX<r.right&&ev.clientY>r.top&&ev.clientY<r.bottom)}};
   d.onpointerup=d.onpointercancel=ev=>{d.onpointermove=d.onpointerup=d.onpointercancel=null;
    if(!fly){if(ev.type==='pointerup')put(!fromBowl);return}
    fly.remove();d.style.opacity='';const r=tgt.getBoundingClientRect();tgt.classList.remove('hot');
    if(ev.type==='pointerup'&&ev.clientX>r.left-10&&ev.clientX<r.right+10&&ev.clientY>r.top-10&&ev.clientY<r.bottom+10)put(!fromBowl)}}}
 // counts the bowl date by date (lights each one), then calls done
 function countBowl(from,done,cls='lit'){const ds=$$('#fcBowl .d',ctx.el);seqOn=true;let k=from;
  const step=()=>{if(k>=ds.length){seqOn=false;return done()}ds[k].classList.add(cls);speak(num(k+1));k++;later(step,750)};step()}
 function give(){if(busy)return;const tk=tasks[ti];if(!c){speak(L4(feedcamel_T.empty));return}busy=true;
  if(c===tk.n){sfx('good');const cam=$('#fcCam',ctx.el);
   countBowl(tk.kind==='more'?tk.a:0,()=>{cam.classList.add('eat');$$('#fcBowl .d',ctx.el).forEach(d=>d.classList.add('gone'));sfx('pop');
    speak(L4(feedcamel_T.total(W(tk.n)))+' '+L4(pick(feedcamel_T.yum)));later(next,1900)})}
  else{if(!tk.wrong)miss++;tk.wrong++;
   countBowl(0,()=>{const d=c-tk.n,fix=d>0?(d===1?feedcamel_T.back1:feedcamel_T.backN):(d===-1?feedcamel_T.add1:feedcamel_T.addN);
    const m=L4(feedcamel_T.total(W(c)))+' '+L4(feedcamel_T.need(W(tk.n)))+' '+L4(fix);speak(m);
    later(()=>{busy=false;draw();const f=$('#fcFb',ctx.el);if(f){f.className='fb bad';f.textContent=`${c} → ${tk.n}: ${L4(fix)}`}},1600)})}}
 function next(){ti++;if(ti>=tasks.length){busy=true;ctx.win(L4(feedcamel_T.win),miss===0,start,'counting')}else load()}
 // ---- compare two plates ----
 function drawCmp(quiet){const tk=tasks[ti];tk.wrong=tk.wrong||0;
  const plate=(n,s)=>`<button class="plate" data-s="${s}" aria-label="plate ${s+1}">${Array.from({length:n},()=>`<span class="d">${feedcamel_DATE}</span>`).join('')}</button>`;
  ctx.el.innerHTML=`<div class="fcm">${pre?'':`<p class="hint" style="margin:0 0 4px"${langAttr()}>${esc(L4(feedcamel_T.howC))}</p>`}${topH(tk)}
  <div class="scene"><div class="camel" style="width:clamp(90px,22vw,130px)">${pic('🐫')}</div></div>
  <div class="plates">${plate(tk.a,0)}${plate(tk.b,1)}</div><button class="btn same" id="fcSame"><b aria-hidden="true">=</b> ${esc(L4(feedcamel_T.same))}</button><p class="fb" id="fcFb" aria-live="polite"${langAttr()}></p></div>`;
  $('#fcSay',ctx.el).onclick=ask;if(!quiet)later(ask,300);
  const right=tk.a===tk.b?'same':(tk.ask==='more')===(tk.a>tk.b)?0:1;
  const choose=(v,btn)=>{if(busy)return;busy=true;const ok=v===right;
   if(ok){sfx('good');btn.classList.add('ok')}else{sfx(pre?'tap':'bad');btn.classList.add('no');if(!tk.wrong)miss++;tk.wrong++}
   // count both plates aloud, then say which is more / fewer / same
   const ps=$$('.plate',ctx.el);let side=0,k=0;
   const step=()=>{if(side>1){const big=Math.max(tk.a,tk.b),sm=Math.min(tk.a,tk.b);
     const msg=tk.a===tk.b?feedcamel_T.isSame:tk.ask==='more'?feedcamel_T.isMore(W(big)):feedcamel_T.isFewer(W(sm));
     if(!ok){const h=right==='same'?$('#fcSame',ctx.el):ps[right];h&&h.classList.add('glow')}
     const say2=(ok?L4(feedcamel_T.good)+' ':'')+L4(msg);speak(say2);const f=$('#fcFb',ctx.el);if(f){f.className='fb '+(ok?'ok':'bad');f.textContent=`${tk.a} · ${tk.b} — ${L4(msg)}`}
     later(next,2200);return}
    const ds=$$('.d',ps[side]);if(k>=ds.length){side++;k=0;return later(step,350)}
    ds[k].classList.add('lit');speak(num(k+1));k++;later(step,650)};
   later(step,400)};
  $$('.plate',ctx.el).forEach(b=>b.onclick=()=>choose(+b.dataset.s,b));$('#fcSame',ctx.el).onclick=e=>choose('same',e.currentTarget)}
 const onP=()=>{if(!ctx.el.isConnected){removeEventListener('llc-pause',onP);clear();return}
  if(busy){clear();const tk=tasks&&tasks[ti];if(!tk)return;
   // finish whatever was animating without sound: a correct feed/compare moves on, a wrong count lets the child fix it
   if(tk.kind!=='cmp'&&c!==tk.n){busy=false;draw()}else{ti++;if(ti>=tasks.length){ctx.win(L4(feedcamel_T.win),miss===0,start,'counting')}else load(true)}}};
 addEventListener('llc-pause',onP);
 start();
}});
