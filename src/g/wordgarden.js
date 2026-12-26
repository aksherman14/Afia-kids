// Word Garden (wave 2, wl-a) — Leitner spaced review of words in a second language the child picks. Each word is a plant:
// seed → sprout → seedling → bush → tree → fruit tree. Boxes 0..5, next review after 1, 2, 4, 8, 16, 32 days ("not yet" = one box down, back tomorrow).
// Storage: p.wgarden = {lang, L:{<lang>:{c:{<en key>:{b,d,n}}, day, nw}}}  (own store, like p.review). dayNo() comes from lessons.js.
// Steps (tier of 4): 0 pick the word from 3 · 1 pick from 4, some cards reversed · 2 flip cards (recall, then "knew it / not yet") · 3 flip cards without the picture.
// Daily watering = up to 8–12 cards (due words first, then 3–6 new seeds). Extra practice after that is ungraded (ctx.play).
const WORDGARDEN_INT=[1,2,4,8,16,32];
function wordgarden_plant(b){// simple drawn plant, no faces
 const soil='<ellipse cx="30" cy="62" rx="22" ry="6" fill="#8A6A4A"/><ellipse cx="30" cy="60" rx="18" ry="4" fill="#A9845E"/>';
 const leaf=(x,y,r,f)=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="3.6" transform="rotate(${r} ${x} ${y})" fill="${f||'#6BA368'}"/>`;
 let g='';
 if(b<=0)g='<ellipse cx="30" cy="57" rx="5" ry="3.6" fill="#7B5434"/><path d="M30 54q1-3 3-4" stroke="#6BA368" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
 else if(b===1)g='<path d="M30 58V46" stroke="#4F8A4C" stroke-width="2.4" stroke-linecap="round"/>'+leaf(25,46,-25)+leaf(35,46,25);
 else if(b===2)g='<path d="M30 58V34" stroke="#4F8A4C" stroke-width="2.6" stroke-linecap="round"/>'+leaf(24,48,-25)+leaf(36,44,25)+leaf(24,38,-30)+leaf(36,34,30);
 else if(b===3)g='<path d="M30 58V36M30 46l-8-6M30 42l8-6" stroke="#4F8A4C" stroke-width="2.6" stroke-linecap="round"/><circle cx="22" cy="36" r="8" fill="#6BA368"/><circle cx="38" cy="32" r="9" fill="#5E9A5B"/><circle cx="30" cy="27" r="9" fill="#78B174"/>';
 else g='<path d="M28 58h4l-1-22h-2z" fill="#7B5434"/><circle cx="30" cy="22" r="15" fill="#5E9A5B"/><circle cx="19" cy="30" r="10" fill="#6BA368"/><circle cx="41" cy="30" r="10" fill="#6BA368"/><circle cx="30" cy="14" r="9" fill="#78B174"/>'
  +(b>=5?'<circle cx="22" cy="24" r="3" fill="#D9534F"/><circle cx="37" cy="20" r="3" fill="#D9534F"/><circle cx="32" cy="33" r="3" fill="#D9534F"/><circle cx="17" cy="33" r="3" fill="#E39B2D"/>':'');
 return `<svg viewBox="0 0 60 70" aria-hidden="true">${soil}${g}</svg>`}
G('wordgarden',{title:'Word Garden',subj:'World languages',ages:[6,18],langs:'EN · UZ · RU · AR',
 desc:'Water your word garden every day: each word you remember grows from a seed into a tree.',
 t4:{en:'Word Garden',uz:'Soʻzlar bogʻi',ru:'Сад слов',ar:'حديقة الكلمات'},
 d4:{en:'Water your word garden every day: each word you remember grows from a seed into a tree.',uz:'Soʻzlar bogʻingizni har kuni sugʻoring: eslagan har bir soʻzingiz urugʻdan daraxtga aylanadi.',ru:'Поливай свой сад слов каждый день: каждое слово, которое ты помнишь, вырастает из семечка в дерево.',ar:'اسقِ حديقة كلماتك كل يوم: كل كلمة تتذكرها تنمو من بذرة إلى شجرة.'},
 run(ctx){
 css('wgcss',`.wgw{max-width:820px;margin:0 auto}
 .wgl{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:4px 0 8px}.wgl button{min-height:44px;padding:0 14px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:800}.wgl button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .wgstats{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0}.wgstats span{display:flex;align-items:center;gap:4px;padding:4px 10px;border-radius:14px;background:var(--soft);font-weight:800}.wgstats svg{width:30px;height:34px}
 .wgbed{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:6px;padding:12px;border-radius:20px;background:linear-gradient(#EAF3DF,#D9E8C8);min-height:110px;margin:8px 0}
 .wgp{border:0;background:none;display:flex;flex-direction:column;align-items:center;gap:0;padding:2px;cursor:pointer;min-height:72px}.wgp svg{width:56px;height:64px}.wgp small{font-weight:800;font-size:13px;max-width:76px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#313B33}
 .wgp.due svg{filter:saturate(.45)}.wgempty{grid-column:1/-1;text-align:center;color:var(--mut);align-self:center}
 .wgcta{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:10px 0}
 .wgcard{max-width:520px;margin:6px auto;padding:16px;border-radius:24px;background:var(--card);border:1px solid var(--line);box-shadow:0 8px 20px rgb(0 0 0/.06);text-align:center}
 .wgpic{font-size:76px;line-height:1;min-height:96px;display:flex;align-items:center;justify-content:center}.wgpic img.pic{width:110px;height:110px;object-fit:contain}
 .wghome{font-size:20px;font-weight:800;color:var(--mut);margin:4px 0}.wgtgt{font-size:34px;font-weight:900;color:var(--pri);margin:6px 0}.wgtgt.ar{font-size:42px}
 .wgo{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}.wgo button{min-height:60px;border-radius:16px;border:2px solid var(--line);background:var(--card);font-size:22px;font-weight:800;padding:6px}
 .wgo button.ar{font-size:28px}.wgo button.sel{border-color:var(--pri);background:var(--soft)}.wgo button.ok{border-color:var(--ok);background:#E8F4EA}.wgo button.bad{border-color:var(--bad);background:#F8E6E3}
 .wgbar{height:10px;border-radius:5px;background:var(--line);overflow:hidden;margin:6px auto;max-width:520px}.wgbar i{display:block;height:100%;background:var(--ok);transition:width .3s}
 .wgbig svg{width:110px;height:128px}.wgrow{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:10px}.wgrow .btn{min-height:52px;min-width:130px}`);
 const p=ctx.p,T=L4,home=curLang(),age=+p.age||10;
 const LG=['en','uz','ru','ar'];
 const TX={pick:{en:'Which language do you want to grow?',uz:'Qaysi tilni oʻstirmoqchisiz?',ru:'Какой язык ты хочешь выращивать?',ar:'أي لغة تريد أن تزرع؟'},
  how:{en:'Every day, water your garden: remember each word in your new language. Words you remember grow; new seeds are planted each day.',uz:'Har kuni bogʻingizni sugʻoring: har bir soʻzni yangi tilda eslang. Eslangan soʻzlar oʻsadi, har kuni yangi urugʻlar ekiladi.',ru:'Каждый день поливай сад: вспоминай каждое слово на новом языке. Слова, которые ты помнишь, растут, а каждый день сажаются новые семена.',ar:'اسقِ حديقتك كل يوم: تذكّر كل كلمة بلغتك الجديدة. الكلمات التي تتذكرها تنمو، وتُزرع بذور جديدة كل يوم.'},
  water:{en:'Water today’s garden',uz:'Bugungi bogʻni sugʻorish',ru:'Полить сад сегодня',ar:'اسقِ حديقة اليوم'},
  cards:{en:'{n} cards',uz:'{n} ta karta',ru:'карточек: {n}',ar:'{n} بطاقات'},
  done:{en:'Your garden is watered for today. Come back tomorrow!',uz:'Bugun bogʻingiz sugʻorildi. Ertaga qaytib keling!',ru:'Сегодня сад полит. Возвращайся завтра!',ar:'سُقيت حديقتك اليوم. عُد غدًا!'},
  more:{en:'Practise more (no growing)',uz:'Yana mashq qilish (oʻsmaydi)',ru:'Ещё потренироваться (без роста)',ar:'تدرّب أكثر (بدون نمو)'},
  empty:{en:'No plants yet. Plant your first seeds today!',uz:'Hali oʻsimlik yoʻq. Bugun birinchi urugʻlarni eking!',ru:'Пока растений нет. Посади первые семена сегодня!',ar:'لا نباتات بعد. ازرع أول بذورك اليوم!'},
  seeds:{en:'seeds',uz:'urugʻ',ru:'семена',ar:'بذور'},sprouts:{en:'sprouts',uz:'nihol',ru:'ростки',ar:'براعم'},bushes:{en:'bushes',uz:'buta',ru:'кусты',ar:'شجيرات'},trees:{en:'trees',uz:'daraxt',ru:'деревья',ar:'أشجار'},
  newseed:{en:'New seed',uz:'Yangi urugʻ',ru:'Новое семечко',ar:'بذرة جديدة'},plant:{en:'Plant it',uz:'Ekish',ru:'Посадить',ar:'ازرعها'},
  say:{en:'Say it in {L}',uz:'{L} tilida ayting',ru:'Скажи на языке: {L}',ar:'قلها بـ{L}'},whatmean:{en:'What does it mean?',uz:'Bu nimani anglatadi?',ru:'Что это значит?',ar:'ماذا تعني؟'},
  think:{en:'Say it in your head, then turn the card.',uz:'Ichingizda ayting, keyin kartani oching.',ru:'Скажи про себя, потом переверни карточку.',ar:'قلها في نفسك، ثم اقلب البطاقة.'},
  flip:{en:'Turn the card',uz:'Kartani ochish',ru:'Перевернуть',ar:'اقلب البطاقة'},knew:{en:'Knew it ✓',uz:'Bilardim ✓',ru:'Знал(а) ✓',ar:'عرفتها ✓'},notyet:{en:'Not yet',uz:'Hali emas',ru:'Пока нет',ar:'ليس بعد'},
  check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقق'},next:{en:'Next',uz:'Keyingi',ru:'Дальше',ar:'التالي'},
  right:{en:'Right! It grows.',uz:'Toʻgʻri! U oʻsadi.',ru:'Верно! Оно растёт.',ar:'صحيح! إنها تنمو.'},wrong:{en:'Not yet. The answer is:',uz:'Hali emas. Javob:',ru:'Пока нет. Ответ:',ar:'ليس بعد. الجواب:'},
  again:{en:'Once more before we finish:',uz:'Tugatishdan oldin yana bir marta:',ru:'Ещё раз перед концом:',ar:'مرة أخرى قبل أن ننتهي:'},
  fin:{en:'Garden watered! {g} of {n} words grew.',uz:'Bogʻ sugʻorildi! {n} ta soʻzdan {g} tasi oʻsdi.',ru:'Сад полит! Выросло слов: {g} из {n}.',ar:'سُقيت الحديقة! نمت {g} من {n} كلمات.'},
  fin0:{en:'New seeds planted! Water them tomorrow.',uz:'Yangi urugʻlar ekildi! Ertaga ularni sugʻoring.',ru:'Новые семена посажены! Полей их завтра.',ar:'زُرعت بذور جديدة! اسقِها غدًا.'},
  prac:{en:'Practice done. Your garden is happy!',uz:'Mashq tugadi. Bogʻingiz xursand!',ru:'Тренировка окончена. Твой сад доволен!',ar:'انتهى التدريب. حديقتك سعيدة!'},
  back:{en:'Back to the garden',uz:'Bogʻga qaytish',ru:'Назад в сад',ar:'العودة إلى الحديقة'},lang:{en:'Language',uz:'Til',ru:'Язык',ar:'اللغة'}};
 const fmt=(o,v)=>T(o).replace(/\{(\w)\}/g,(_,k)=>v[k]??'');
 const W=p.wgarden=p.wgarden||{};
 if(ctx.tgt&&LG.includes(ctx.tgt))W.lang=ctx.tgt;
 if(!LG.includes(W.lang))W.lang=null;
 const G0=()=>{const l=W.lang;W.L=W.L||{};const g=W.L[l]=W.L[l]||{c:{},day:0,nw:0};g.c=g.c||{};return g};
 const today=()=>dayNo(p);
 const maxT=age<8?1:3;const step=()=>Math.min(maxT,tier(ctx,4));
 const words=()=>{const lim=age<8?5:age<11?6:9;return vocabPick({age:lim}).filter(v=>v[W.lang]&&v[home])};
 const byKey=k=>VOCAB.find(v=>v.en===k);
 const tw=v=>vocabShow(v,W.lang),tws=v=>W.lang==='ar'?v.ar:v[W.lang];// shown / spoken target word
 const hw=v=>vocabShow(v,home);
 const lgAttr=l=>l==='ar'?' dir="rtl" lang="ar"':` lang="${l}"`;
 const stageOf=b=>b;// box = plant stage
 // ---------- garden home ----------
 function garden(){if(!ctx.el.isConnected)return;
  if(!W.lang){ctx.el.innerHTML=`<div class="wgw"><div class="wgcard"><div class="wgbig">${wordgarden_plant(0)}</div><h2${langAttr()}>${esc(T(TX.pick))}</h2>
   <div class="wgl">${LG.filter(l=>l!==home).map(l=>`<button data-pl="${l}"${lgAttr(l)}>${esc(LANGS[l])}</button>`).join('')}</div><p class="hint"${langAttr()}>${esc(T(TX.how))}</p></div></div>`;
   $$('[data-pl]',ctx.el).forEach(b=>b.onclick=()=>{W.lang=b.dataset.pl;save();sfx('tap');garden()});return}
  const g=G0(),td=today(),ks=Object.keys(g.c).filter(byKey),due=ks.filter(k=>g.c[k].d<=td);
  const cnt=[0,0,0,0];ks.forEach(k=>{const b=g.c[k].b;cnt[b<=0?0:b<=2?1:b===3?2:3]++});
  const plan=buildSession(true);
  ctx.el.innerHTML=`<div class="wgw">
  <div class="wgl"><span class="muted" style="align-self:center;font-weight:800"${langAttr()}>${esc(T(TX.lang))}:</span>${LG.filter(l=>l!==home).map(l=>`<button data-l="${l}" class="${l===W.lang?'on':''}"${lgAttr(l)}>${esc(LANGS[l])}</button>`).join('')}</div>
  <p class="hint" style="text-align:center;margin:2px 0"${langAttr()}>${esc(T(TX.how))}</p>
  <div class="wgstats">${[[0,'seeds'],[1,'sprouts'],[3,'bushes'],[5,'trees']].map(([b,n],i)=>`<span>${wordgarden_plant(b)} ${cnt[i]} <small${langAttr()}>${esc(T(TX[n]))}</small></span>`).join('')}</div>
  <div class="wgcta">${plan.length?`<button class="btn pri" id="wgwater">💧 ${esc(T(TX.water))} · ${esc(fmt(TX.cards,{n:plan.length}))}</button>`:`<p class="fb ok" style="margin:0"${langAttr()}>${esc(T(TX.done))}</p>${ks.length>=4?`<button class="btn" id="wgmore">${esc(T(TX.more))}</button>`:''}`}</div>
  <div class="wgbed">${ks.length?ks.sort((a,b)=>g.c[b].b-g.c[a].b).map(k=>{const v=byKey(k),c=g.c[k];return `<button class="wgp ${c.d<=td?'due':''}" data-w="${esc(k)}" aria-label="${esc(tw(v))}">${wordgarden_plant(stageOf(c.b))}<small${lgAttr(W.lang)}>${esc(tw(v))}</small></button>`}).join(''):`<p class="wgempty"${langAttr()}>${esc(T(TX.empty))}</p>`}</div></div>`;
  $$('[data-l]',ctx.el).forEach(b=>b.onclick=()=>{W.lang=b.dataset.l;save();sfx('tap');garden()});
  $$('.wgp',ctx.el).forEach(b=>b.onclick=()=>{const v=byKey(b.dataset.w);sfx('tap');try{say(tws(v),W.lang)}catch(e){}});
  const wb=$('#wgwater',ctx.el);if(wb)wb.onclick=()=>{sfx('tap');start(false)};
  const mb=$('#wgmore',ctx.el);if(mb)mb.onclick=()=>{sfx('tap');start(true)}}
 // ---------- session ----------
 function buildSession(peek){const g=G0(),td=today(),t=step();if(g.day!==td&&!peek){g.day=td;g.nw=0;g.done=0}
  const nwToday=g.day===td?g.nw:0,doneToday=g.day===td?(g.done||0):0;
  const size=[8,10,10,12][t],newMax=[3,4,5,6][t];if(doneToday>=size)return[];
  const due=Object.keys(g.c).filter(k=>byKey(k)&&g.c[k].d<=td).sort((a,b)=>g.c[a].d-g.c[b].d||g.c[a].b-g.c[b].b).slice(0,size-doneToday).map(k=>({k,isNew:false}));
  const room=Math.min(size-doneToday-due.length,newMax-nwToday);
  const fresh=room>0?words().filter(v=>!g.c[v.en]).sort((a,b)=>a.age-b.age||wlen(a[W.lang],W.lang)-wlen(b[W.lang],W.lang)).slice(0,room).map(v=>({k:v.en,isNew:true})):[];
  return [...due,...fresh]}
 let S=null;
 function start(practice){const g=G0();
  if(practice){const ks=shuffle(Object.keys(g.c).filter(byKey)).slice(0,8);S={practice:true,q:ks.map(k=>({k,isNew:false})),i:0,ok:0,graded:0,redo:[]}}
  else S={practice:false,q:buildSession(false),i:0,ok:0,graded:0,redo:[]};
  if(!S.q.length)return garden();card()}
 function opts(v,n,field){// n options in a language, distinct text, same theme first
  const all=words().filter(x=>x!==v&&field(x)&&field(x)!==field(v));const same=shuffle(all.filter(x=>x.th===v.th)),other=shuffle(all.filter(x=>x.th!==v.th));
  const seen=new Set([field(v)]);const out=[v];for(const x of [...same.slice(0,Math.ceil((n-1)/2)),...other,...same]){if(out.length>=n)break;if(!seen.has(field(x))){seen.add(field(x));out.push(x)}}return shuffle(out)}
 function card(){if(!ctx.el.isConnected)return;
  if(S.i>=S.q.length){if(S.redo.length){S.q.push(...S.redo.map(k=>({k,redo:true})));S.redo=[]}else return finish()}
  const it=S.q[S.i],v=byKey(it.k),t=step(),ar=W.lang==='ar',total=S.q.length;
  const bar=`<div class="wgbar"><i style="width:${Math.round(100*S.i/Math.max(1,total))}%"></i></div>`;
  const picH=v.img||v.pic!==false?`<div class="wgpic">${pic(v.p)}</div>`:'';
  if(it.isNew){ctx.el.innerHTML=`<div class="wgw">${bar}<div class="wgcard"><span class="pill"${langAttr()}>🌱 ${esc(T(TX.newseed))}</span>${picH}<div class="wghome"${lgAttr(home)}>${esc(hw(v))}</div>
   <div class="wgtgt ${ar?'ar':''}"${lgAttr(W.lang)}>${esc(tw(v))}</div>${v.note&&home==='en'?`<p class="hint">${esc(v.note)}</p>`:''}${sayBtn(tws(v),W.lang,T({en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'}))}
   <div class="wgrow"><button class="btn pri" id="wgpl">${wordgarden_plant(0).replace('<svg','<svg style="width:26px;height:30px;vertical-align:middle"')} ${esc(T(TX.plant))}</button></div></div></div>`;
   setTimeout(()=>{if(ctx.el.isConnected&&S&&S.q[S.i]===it)try{say(tws(v),W.lang)}catch(e){}},300);
   $('#wgpl',ctx.el).onclick=()=>{const g=G0();g.c[v.en]={b:0,d:today()+1,n:0};g.nw=(g.nw||0)+1;g.done=(g.done||0)+1;save();sfx('pop');S.i++;card()};return}
  // reversed card: target word shown, find the meaning
  const rev=t>=1&&(t===1?Math.random()<.35:Math.random()<.5);
  if(t<=1){const n=t===0?3:4;const fieldT=x=>tw(x),fieldH=x=>hw(x);const O=rev?opts(v,n,fieldH):opts(v,n,fieldT);const ol=rev?home:W.lang;let sel=-1;
   ctx.el.innerHTML=`<div class="wgw">${bar}<div class="wgcard">${rev?`<div class="wgtgt ${ar?'ar':''}"${lgAttr(W.lang)}>${esc(tw(v))}</div>${sayBtn(tws(v),W.lang,T({en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'}))}<p class="wghome"${langAttr()}>${esc(T(TX.whatmean))}</p>`
    :`${picH}<div class="wghome"${lgAttr(home)}>${esc(hw(v))}</div><p class="hint"${langAttr()}>${esc(fmt(TX.say,{L:LANGS[W.lang]}))}</p>`}
   <div class="wgo">${O.map((x,k)=>`<button data-k="${k}" class="${ol==='ar'?'ar':''}"${lgAttr(ol)}>${esc(rev?hw(x):tw(x))}</button>`).join('')}</div>
   <div class="wgrow"><button class="btn pri" id="wgck" disabled>${esc(T(TX.check))}</button></div><div class="fb" id="wgfb"${langAttr()}></div></div></div>`;
   $$('.wgo button',ctx.el).forEach(b=>b.onclick=()=>{if(b.disabled)return;sel=+b.dataset.k;$$('.wgo button',ctx.el).forEach(x=>x.classList.toggle('sel',x===b));sfx('tap');const x=O[sel];try{say(rev?(home==='ar'?x.ar:x[home]):tws(x),ol)}catch(e){}$('#wgck',ctx.el).disabled=false});
   $('#wgck',ctx.el).onclick=()=>{if(sel<0)return;const ok=O[sel]===v;$$('.wgo button',ctx.el).forEach((b,k)=>{b.disabled=true;if(O[k]===v)b.classList.add('ok');else if(k===sel)b.classList.add('bad')});
    const fb=$('#wgfb',ctx.el);fb.className='fb '+(ok?'ok':'bad');fb.textContent=ok?T(TX.right):T(TX.wrong)+' '+(rev?hw(v):tw(v));try{say(tws(v),W.lang)}catch(e){}
    grade(it,v,ok);const b=$('#wgck',ctx.el);b.textContent=T(TX.next);b.disabled=false;b.onclick=()=>{S.i++;card()}};return}
  // flip card (recall)
  const showPic=t===2&&!rev;
  ctx.el.innerHTML=`<div class="wgw">${bar}<div class="wgcard" id="wgfc">${rev?`<div class="wgtgt ${ar?'ar':''}"${lgAttr(W.lang)}>${esc(tw(v))}</div>${sayBtn(tws(v),W.lang,T({en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'}))}<p class="wghome"${langAttr()}>${esc(T(TX.whatmean))}</p>`
   :`${showPic?picH:''}<div class="wghome" style="font-size:26px;color:inherit"${lgAttr(home)}>${esc(hw(v))}</div><p class="hint"${langAttr()}>${esc(fmt(TX.say,{L:LANGS[W.lang]}))}</p>`}
   <p class="hint"${langAttr()}>${esc(T(TX.think))}</p><div class="wgrow"><button class="btn pri" id="wgfl">${esc(T(TX.flip))}</button></div></div></div>`;
  $('#wgfl',ctx.el).onclick=()=>{sfx('whoosh');const c=$('#wgfc',ctx.el);
   c.innerHTML=`${picH}<div class="wghome"${lgAttr(home)}>${esc(hw(v))}</div><div class="wgtgt ${ar?'ar':''}"${lgAttr(W.lang)}>${esc(tw(v))}</div>${sayBtn(tws(v),W.lang,T({en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'}))}
    <div class="wgrow"><button class="btn" id="wgno">${esc(T(TX.notyet))}</button><button class="btn pri" id="wgyes">${esc(T(TX.knew))}</button></div>`;
   try{say(tws(v),W.lang)}catch(e){}
   $('#wgyes',ctx.el).onclick=()=>{sfx('good');grade(it,v,true);S.i++;card()};
   $('#wgno',ctx.el).onclick=()=>{sfx('tap');grade(it,v,false);S.i++;card()}}}
 function grade(it,v,ok){if(it.redo)return;// the second look at a missed word is practice only
  if(S.practice){if(ok)S.ok++;S.graded++;if(!ok)S.redo.push(v.en);return}
  const g=G0(),c=g.c[v.en];if(!c)return;S.graded++;c.n=(c.n||0)+1;
  if(ok){S.ok++;c.b=Math.min(5,c.b+1);c.d=today()+WORDGARDEN_INT[c.b]}else{c.b=Math.max(0,c.b-1);c.d=today()+1;S.redo.push(v.en);missWord(p,W.lang,v.en)}
  g.done=(g.done||0)+1;save();
  try{logQ(p,{act:ctx.id,q:hw(v)+' → '+W.lang,given:ok?tw(v):'?',correct:tw(v),ok,first:true})}catch(e){}}
 function finish(){if(!ctx.el.isConnected)return;
  if(S.practice){ctx.play('vocabulary');ctx.el.innerHTML=`<div class="wgw"><div class="wgcard"><div class="wgbig">${wordgarden_plant(5)}</div><h2${langAttr()}>${esc(T(TX.prac))}</h2><button class="btn pri" id="wgbk">${esc(T(TX.back))}</button></div></div>`;
   $('#wgbk',ctx.el).onclick=garden;S=null;return}
  const n=S.graded,okN=S.ok;S=null;
  ctx.win(n?fmt(TX.fin,{g:okN,n}):T(TX.fin0),n?okN/n>=.8:true,garden,'vocabulary')}
 garden();
}});
