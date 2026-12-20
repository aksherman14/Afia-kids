// ================= KIT14: shared teaching engine for the 14 research games (round 4) =================
// From "Best kids educational games for Afia Kids" + Teaching Methods PDF numbers:
//  #52/#49 worked example → half-done → alone (K14.phase) · #51/#54 three-step fading hints (K14.hints)
//  #104 "why that's tempting" feedback · #13 gentle retry, no red X · #1/#2 Daily Review (K14.review)
//  #58 "Why?" for 1 in 4 right answers at 7+ (K14.why) · #107 stars only for a first mastered level (K14.firstStar)
// Everything is stored on the device in the child's profile; nothing leaves the phone.
const K14={
 T:{
  watch:{en:'Watch me first',uz:'Avval meni kuzating',ru:'Сначала посмотри, как я',ar:'شاهدني أولًا'},
  wedo:{en:'Now we do it together',uz:'Endi birga qilamiz',ru:'Теперь делаем вместе',ar:'الآن نفعلها معًا'},
  you:{en:'Your turn!',uz:'Endi sizning navbatingiz!',ru:'Теперь ты!',ar:'دورك الآن!'},
  almost:{en:'Almost! Let’s look again.',uz:'Deyarli! Keling, yana qaraymiz.',ru:'Почти! Давай посмотрим ещё раз.',ar:'قريب! لننظر مرة أخرى.'},
  hint:{en:'Hint',uz:'Yordam',ru:'Подсказка',ar:'تلميح'},
  check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'},
  next:{en:'Next',uz:'Keyingisi',ru:'Дальше',ar:'التالي'},
  done:{en:'Done',uz:'Tayyor',ru:'Готово',ar:'تم'},
  why:{en:'Why is that right?',uz:'Nega bu toʻgʻri?',ru:'Почему это верно?',ar:'لماذا هذا صحيح؟'},
  whyOk:{en:'Yes, that is the reason.',uz:'Ha, sababi shu.',ru:'Да, причина именно в этом.',ar:'نعم، هذا هو السبب.'},
  whyNo:{en:'Good thinking. The reason is:',uz:'Yaxshi oʻyladingiz. Sababi:',ru:'Хорошая мысль. Причина такая:',ar:'تفكير جيد. السبب هو:'},
  ok:{en:'OK',uz:'Mayli',ru:'Хорошо',ar:'حسنًا'},
  showme:{en:'Show me',uz:'Koʻrsating',ru:'Покажи мне',ar:'أرني'},
  step:{en:'{i} of {n}',uz:'{i} / {n}',ru:'{i} из {n}',ar:'{i} من {n}'},
  grown:{en:'For a grown-up',uz:'Kattalar uchun',ru:'Для взрослого',ar:'لشخص كبير'},
 },
 t(T,k,o={}){let s=L4(T[k]||K14.T[k]||{en:k});for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s},
 R:(a,b)=>a+Math.floor(Math.random()*(b-a+1)),
 pick:a=>a[Math.floor(Math.random()*a.length)],
 css(){css('k14css',`.k14{max-width:600px;margin:0 auto;text-align:center}
  .k14 .phase{display:inline-block;margin:2px auto 6px;padding:4px 12px;border-radius:999px;background:var(--soft);font-weight:800;font-size:14px;color:var(--ink)}
  .k14 .phase.w{background:#E3E7D6}.k14 .phase.y{background:#F2E6CC}
  .k14 .dots{display:flex;gap:6px;justify-content:center;margin:4px 0}.k14 .dots i{width:11px;height:11px;border-radius:50%;background:var(--line)}.k14 .dots i.f{background:var(--brass)}.k14 .dots i.c{background:var(--pri)}
  .k14 .ch{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:10px 0}
  .k14 .ch button{min-width:76px;min-height:76px;border-radius:18px;border:3px solid var(--line);background:var(--card);font-size:28px;font-weight:900;color:var(--ink);padding:6px 10px;touch-action:manipulation}
  .k14 .ch button.on{border-color:var(--pri);background:var(--soft);box-shadow:0 0 0 3px var(--brass)}.k14 .ch button:disabled{opacity:.35}
  .k14 .ch button .pic{width:64px;height:64px;object-fit:contain;pointer-events:none}
  .k14 .ch.txt button{font-size:19px;min-width:120px}
  .k14 .k14bar{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0}
  .k14 .hintb{background:#FFF6E0;border:2px dashed var(--brass);border-radius:14px;padding:8px 12px;margin:8px auto;max-width:520px;font-weight:700}
  .k14 .big{font-size:34px;font-weight:900}
  .k14 .card{background:var(--card);border:2px solid var(--line);border-radius:18px;padding:12px;margin:8px auto;max-width:560px}
  .k14 .grown{background:#EEF2E6;border:2px solid #9DB38A;border-radius:16px;padding:10px 12px;margin:10px auto;max-width:540px;text-align:start}
  .k14 .grown b{display:block;font-size:13px;color:#4F6B3A;text-transform:uppercase;letter-spacing:.04em}
  .k14 .whyq{display:grid;gap:8px;max-width:520px;margin:8px auto}.k14 .whyq button{min-height:52px;border-radius:14px;border:2px solid var(--line);background:var(--card);font-weight:700;padding:8px 12px;text-align:start}
  .k14 .whyq button.ok{border-color:var(--ok);background:var(--okbg)}`)},
 // worked example → half-done → alone. key = one skill; seen counts live on the profile (device only)
 phase(p,key){p.k14=p.k14||{};const s=p.k14.ph=p.k14.ph||{};const n=s[key]||0;return n<1?'watch':n<2?'wedo':'you'},
 phaseDone(p,key){p.k14=p.k14||{};const s=p.k14.ph=p.k14.ph||{};s[key]=(s[key]||0)+1;save()},
 phaseTag(ph){return `<span class="phase ${ph==='watch'?'w':ph==='wedo'?'':'y'}"${langAttr()}>${esc(L4(K14.T[ph]))}</span>`},
 // fading hints: hint 1 points, hint 2 gives half, hint 3 models it
 hints(list){let i=0;return{next(){const h=list[Math.min(i,list.length-1)];i++;return typeof h==='function'?h():h},used:()=>i,reset(){i=0}}},
 // Daily Review: right first try → spaced review from the 3-day box; a miss → review tomorrow (#1, #2)
 review(p,id,q,opts,r,ok,ex,skill){try{const it={id:'k14:'+id+':'+opts[r],q,o:opts,r,lang:curLang(),skill:skill||id,subj:ACT[id]&&ACT[id].subj,ex};if(ok)reviewLearned(p,it,id);else reviewAdd(p,it,id);save()}catch(e){}},
 // stars only the first time a level is mastered (#107)
 firstStar(p,key,lvl){p.k14=p.k14||{};const f=p.k14.fs=p.k14.fs||{};const k=key+':'+lvl;if(f[k])return false;f[k]=1;save();return true},
 // ages 7+: for about 1 in 4 right answers, pick 1 of 3 reasons. No stars for it.
 whyDue(p){const a=+p.age||0;return a>=7&&Math.random()<.25},
 why(el,reasons,right,onDone){// reasons: [text…], right: index
  const box=document.createElement('div');box.className='card';box.innerHTML=`<p class="prompt"${langAttr()}>${esc(L4(K14.T.why))}</p><div class="whyq">${reasons.map((r,i)=>`<button data-w="${i}"${langAttr()}>${esc(r)}</button>`).join('')}</div><div class="fb" aria-live="polite"${langAttr()}></div>`;
  el.appendChild(box);box.scrollIntoView({block:'nearest',behavior:'smooth'});
  $$('[data-w]',box).forEach(b=>b.onclick=()=>{const i=+b.dataset.w;$$('[data-w]',box).forEach(x=>x.disabled=true);$(`[data-w="${right}"]`,box).classList.add('ok');
   const f=$('.fb',box);f.className='fb ok';f.textContent=i===right?L4(K14.T.whyOk):L4(K14.T.whyNo)+' '+reasons[right];autoSay(f.textContent);
   const n=document.createElement('button');n.className='btn pri';n.textContent=L4(K14.T.next);n.onclick=()=>{box.remove();onDone&&onDone()};box.appendChild(n)})},
 grown(text){return `<div class="grown"${langAttr()}><b>${esc(L4(K14.T.grown))}</b>${esc(text)}</div>`},
 dots(n,i){return `<div class="dots">${[...Array(n)].map((_,j)=>`<i class="${j<i?'f':j===i?'c':''}"></i>`).join('')}</div>`},
 // timers that stop when the child leaves the screen or the app pauses
 // a pause holds the pending steps; 'llc-resume' (How-to card closed, app visible again) runs them again
 life(ctx){const alive=()=>ctx.el.isConnected;let ts=[],held=[];const ac=new AbortController();
  addEventListener('llc-pause',()=>{if(!alive()){ac.abort();return}ts.forEach(t=>{clearTimeout(t.h);held.push(t.f)});ts=[]},{signal:ac.signal});
  addEventListener('llc-resume',()=>{if(!alive()){ac.abort();return}const fs=held;held=[];fs.forEach((f,i)=>me.later(f,400+i*50))},{signal:ac.signal});
  const me={alive,later(f,ms){const t={f};t.h=setTimeout(()=>{ts=ts.filter(x=>x!==t);if(alive())f()},ms);ts.push(t);return t.h},stop(){ts.forEach(t=>clearTimeout(t.h));ts=[];held=[]}};return me},
 fb(el,m,bad){const f=$('#fb',el);if(f){f.className='fb '+(bad?'bad':'ok');f.textContent=m}if(m)autoSay(m)},
 age(p){return p.age!=null?+p.age:(p.grade!=null?p.grade+6:6)},
 // a word list in the child's language with closed-eye stickers / safe object pictures only
 words(lang,maxAge,filter){const L=['en','uz','ru','ar'].includes(lang)?lang:'en';return VOCAB.filter(v=>v[L]&&hasArt(v)&&(v.age||3)<=maxAge&&(!filter||filter(v))).map(v=>({w:L==='ar'?(v.arv||v.ar):v[L],plain:v[L],p:v.p,img:v.img,en:v.en}))},
 img(v){return v.img?`<img class="pic" src="art/stk-${v.img}.webp" alt="" draggable="false">`:pic(v.p)},
};
