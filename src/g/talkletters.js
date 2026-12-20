// ---------- 8. Talking Letters Workshop (Words & spelling, ages 5–8) — research concept #8 (P2) ----------
// Tap letters that say their sounds into a word → the meaning picture appears after it is built (#26, picture after reading)
// → the word joins the child's word collection and Daily Review (#1 #2) → collected words come back later to rebuild
// from memory, with no faint guide letters (#66 generation, #17). Word length grows with the level: 3 → 4 → 5 … letters.
function tlTiles(w,lang){const s=String(w);if(lang==='uz'){const out=[];for(let i=0;i<s.length;i++){const d=s.slice(i,i+2);if(['sh','ch','ng','oʻ','gʻ','Oʻ','Gʻ','Sh','Ch'].includes(d)){out.push(d);i++}else if(!/[\s\-]/.test(s[i]))out.push(s[i])}return out}
 return [...s.replace(/[ً-ْٰ]/g,'')].filter(c=>!/[\s\-]/.test(c))}
G('talkletters',{title:'Talking Letters Workshop',subj:'Language',ages:[5,8],
 desc:'Letters say their sounds as you build a word. Then see what the word means and keep it in your collection.',
 t4:{en:'Talking Letters Workshop',uz:'Gapiradigan harflar ustaxonasi',ru:'Мастерская говорящих букв',ar:'ورشة الحروف الناطقة'},
 d4:{en:'Letters say their sounds as you build a word. Then see what the word means and keep it in your collection.',uz:'Soʻz yasayotganingizda harflar oʻz tovushini aytadi. Soʻng soʻz maʼnosini koʻring va uni toʻplamingizga qoʻshing.',ru:'Буквы произносят свои звуки, пока ты собираешь слово. Потом увидишь, что оно значит, и сохранишь его в коллекции.',ar:'تقول الحروف أصواتها وأنت تبني الكلمة. ثم ترى معناها وتحفظها في مجموعتك.'},
 how:{en:'Listen to the word. Tap the letters in order to fill the boxes. Each letter says its sound. When the word is built, its picture appears. Words you build come back later to build from memory.',uz:'Soʻzni tinglang. Kataklarni toʻldirish uchun harflarni tartib bilan bosing. Har bir harf oʻz tovushini aytadi. Soʻz yasalgach, uning rasmi chiqadi. Yasagan soʻzlaringiz keyinroq yoddan yasash uchun qaytadi.',ru:'Послушай слово. Нажимай на буквы по порядку, чтобы заполнить окошки. Каждая буква говорит свой звук. Когда слово собрано, появляется картинка. Собранные слова потом вернутся, чтобы собрать их по памяти.',ar:'استمع إلى الكلمة. اضغط الحروف بالترتيب لتملأ المربعات. كل حرف يقول صوته. عندما تكتمل الكلمة تظهر صورتها. الكلمات التي تبنيها تعود لاحقًا لتبنيها من الذاكرة.'},
 run(ctx){K14.css();
 css('tlcss',`.tlw .slots,.tlw .tray{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:10px 0}
  .tlw .slots span{width:50px;height:58px;border-bottom:4px solid var(--brass);font-size:32px;font-weight:900;display:grid;place-items:center;color:var(--ink)}
  .tlw .slots span.g{color:#D8CBB0}.tlw .tray button{width:58px;height:58px;border-radius:14px;border:3px solid var(--line);background:#FFF8EA;font-size:28px;font-weight:900;color:var(--ink)}
  .tlw .tray button:disabled{opacity:.25}.tlw .mean{width:140px;height:140px;margin:0 auto;animation:tlin .5s ease-out}.tlw .mean img{width:100%;height:100%;object-fit:contain}
  @keyframes tlin{from{transform:scale(.3);opacity:0}}.tlw .coll{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;margin-top:8px}.tlw .coll span{background:var(--soft);border-radius:999px;padding:3px 10px;font-weight:700;font-size:14px}`);
 const T={
  build:{en:'Build the word you hear.',uz:'Eshitgan soʻzingizni yasang.',ru:'Собери слово, которое слышишь.',ar:'ركّب الكلمة التي تسمعها.'},
  memory:{en:'From memory! Build this word.',uz:'Yoddan! Bu soʻzni yasang.',ru:'По памяти! Собери это слово.',ar:'من الذاكرة! ركّب هذه الكلمة.'},
  hear:{en:'Hear the word',uz:'Soʻzni eshitish',ru:'Послушать слово',ar:'اسمع الكلمة'},
  undo:{en:'Undo',uz:'Bekor qilish',ru:'Убрать',ar:'تراجع'},
  wrong:{en:'Listen again: the next sound is not “{s}”. Try another letter.',uz:'Yana tinglang: keyingi tovush «{s}» emas. Boshqa harfni sinang.',ru:'Послушай ещё: следующий звук не «{s}». Попробуй другую букву.',ar:'استمع مرة أخرى: الصوت التالي ليس «{s}». جرّب حرفًا آخر.'},
  built:{en:'You built “{w}”! It goes in your collection.',uz:'Siz «{w}» soʻzini yasadingiz! U toʻplamingizga qoʻshildi.',ru:'Ты собрал «{w}»! Слово попадает в коллекцию.',ar:'ركّبت «{w}»! أُضيفت إلى مجموعتك.'},
  coll:{en:'My words: {n}',uz:'Mening soʻzlarim: {n}',ru:'Мои слова: {n}',ar:'كلماتي: {n}'},
  win:{en:'Wonderful word building!',uz:'Ajoyib soʻz yasadingiz!',ru:'Отлично собираешь слова!',ar:'بناء كلمات رائع!'},
 };
 const t=(k,o)=>K14.t(T,k,o);const p=ctx.p,LF=K14.life(ctx),UL=langAttr();
 const lang=['en','uz','ru','ar'].includes(ctx.lang)?ctx.lang:'en',LA=langAttr(lang);
 p.k14=p.k14||{};const S=p.k14.tl=p.k14.tl||{};const coll=S[lang]=S[lang]||[];
 const len=()=>Math.min(8,3+tier(ctx,6));
 const all=VOCAB.filter(v=>hasArt(v)&&v[lang]&&v.th!=='deen');
 const fit=n=>all.filter(v=>tlTiles(v[lang],lang).length===n);
 const sndOf=c=>lang==='en'?(SB_PH[c.toLowerCase()]||c):lang==='ru'&&typeof sb_ruC==='function'?sb_ruC(c):lang==='ar'?c+'َ':c;
 let items=[],ix=0,miss=0,it=null;
 function round(){LF.stop();ctx.busy=false;let n=len(),pool=fit(n);while(pool.length<3&&n>3){n--;pool=fit(n)}
  const fresh=shuffle(pool.filter(v=>!coll.includes(v.en)));const old=shuffle(all.filter(v=>coll.includes(v.en)&&tlTiles(v[lang],lang).length<=len()));
  items=[...fresh.slice(0,old.length?2:3).map(v=>({v,mem:false})),...old.slice(0,1).map(v=>({v,mem:true}))];if(!items.length)items=shuffle(all).slice(0,3).map(v=>({v,mem:false}));
  items=shuffle(items);ix=0;miss=0;start()}
 function start(){it=items[ix];it.tiles=tlTiles(it.v[lang],lang);it.got=[];it.bad=0;const extra=tier(ctx,6)>=2?shuffle(all.flatMap(v=>tlTiles(v[lang],lang)).filter(c=>!it.tiles.includes(c))).slice(0,tier(ctx,6)>=4?2:1):[];
  it.tray=shuffle([...it.tiles,...extra].map((c,i)=>({c,i,used:false})));draw();LF.later(()=>say(it.v[lang],lang),300)}
 function draw(done){const el=ctx.el;const w=it.v[lang];
  el.innerHTML=`<div class="k14 tlw">${K14.dots(items.length,ix)}<p class="prompt"${UL}>${esc(t(it.mem?'memory':'build'))} <button class="btn sm say" id="tlh"${UL}>${SPK} ${esc(t('hear'))}</button></p>
  ${it.mem||done?`<div class="mean">${K14.img(it.v)}</div>`:''}
  <div class="slots"${LA}>${it.tiles.map((c,i)=>`<span class="${it.got[i]?'':'g'}">${it.got[i]?esc(it.got[i].c):it.mem?'':esc(c)}</span>`).join('')}</div>
  ${done?`<p class="big"${LA}>${esc(lang==='ar'?(it.v.arv||w):w)}</p>${lang!=='en'&&curLang()==='en'?`<p class="muted">${esc(it.v.en)}</p>`:''}`:
  `<div class="tray" id="tlt"${LA}>${it.tray.map(o=>`<button data-i="${o.i}" ${o.used?'disabled':''}>${esc(o.c)}</button>`).join('')}</div><div class="k14bar"><button class="btn sm" id="tlu"${UL}>${esc(t('undo'))}</button></div>`}
  <div class="fb" id="fb" aria-live="polite"${UL}></div>
  <div class="coll"${UL}><span>${esc(t('coll',{n:coll.length}))}</span>${coll.slice(-8).map(e=>{const v=all.find(x=>x.en===e);return v?`<span${LA}>${esc(v[lang])}</span>`:''}).join('')}</div></div>`;
  $('#tlh').onclick=()=>say(w,lang);
  if($('#tlu'))$('#tlu').onclick=()=>{const o=it.got.pop();if(o){o.used=false;draw()}};
  $$('#tlt button',el).forEach(b=>b.onclick=()=>{const o=it.tray.find(x=>x.i===+b.dataset.i);say(sndOf(o.c),lang);
   const k=it.got.length;if(o.c===it.tiles[k]){o.used=true;it.got.push(o);sfx('pop');if(it.got.length===it.tiles.length)return good();draw()}
   else{it.bad++;miss++;sfx('tap');K14.fb(el,t('wrong',{s:o.c}),1)}})}
 function good(){sfx('good');const w=it.v[lang];if(!coll.includes(it.v.en)){coll.push(it.v.en);if(coll.length>200)coll.shift()}save();draw(true);K14.fb(ctx.el,t('built',{w}));say(w,lang);
  const opts=shuffle([w,...shuffle(all.filter(x=>x!==it.v&&x[lang]&&x[lang].length===w.length)).slice(0,2).map(x=>x[lang])]);
  K14.review(p,ctx.id,'Spell: '+it.v.p,opts,opts.indexOf(w),!it.bad,null,'spelling');
  try{logQ(p,{act:ctx.id,q:'Build '+w+(it.mem?' (memory)':''),given:w,correct:w,ok:true,first:!it.bad})}catch(e){}
  LF.later(()=>{ix++;if(ix<items.length)start();else ctx.win(t('win'),miss===0,round,'spelling')},1900)}
 round();
}});
