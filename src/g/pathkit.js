// g/pathkit.js — shared screens for a learning path: a road of short lessons → teaching cards → questions → done.
// Used by arabicpath.js (Understand Arabic) and readladder.js (Reading ladder). Teach first, then test. No sound by itself.
// pathRun(ctx,{store, lessons, units?, head, quiz(L) → [question], card(c) → html, rule?(L), miss?(question), skill, extra?()})
//  lesson: {id, t, u? unit id, cards?: […], mix?: practice only}. Progress: store.done = {lessonId:1}, kept by id, so adding or moving a lesson later never loses it.
//  question: {q (4 languages or text), arq?, sub?, big?, html?, o:[text, {en,uz,ru,ar} or {html}], oar? options are in `ol`, r: 0 = right answer first; shuffled here, say?, sl? language of say}
// the runner turns the stage to the direction of the language being learned; these screens speak the child's own language, so they follow that one
const uiStage=el=>{el.lang=curLang();el.dir=curLang()==='ar'?'rtl':'ltr'};
const PATHT={all:{en:'All lessons',uz:'Barcha darslar',ru:'Все уроки',ar:'كل الدروس'},next:{en:'Next',uz:'Keyingisi',ru:'Дальше',ar:'التالي'},back:{en:'Back',uz:'Orqaga',ru:'Назад',ar:'رجوع'},
 done:{en:'Done',uz:'Bajarildi',ru:'Пройдено',ar:'تمّ'},go:{en:'Practice now',uz:'Endi mashq',ru:'К практике',ar:'إلى التدريب'},here:{en:'Next for you',uz:'Navbatdagi',ru:'Следующий для тебя',ar:'التالي لك'},
 prac:{en:'Practice only',uz:'Faqat mashq',ru:'Только практика',ar:'تدريب فقط'},again:{en:'Not yet. The right answer is marked in green.',uz:'Hali emas. Toʻgʻri javob yashil rangda.',ru:'Пока нет. Верный ответ отмечен зелёным.',ar:'ليس بعد. الجواب الصحيح بالأخضر.'},
 yes:{en:'Right!',uz:'Toʻgʻri!',ru:'Верно!',ar:'صحيح!'},back2:{en:'This one comes back. Try it again.',uz:'Bu savol qaytib keldi. Yana urinib koʻring.',ru:'Этот вопрос вернулся. Попробуй ещё раз.',ar:'عاد هذا السؤال. حاول مرة أخرى.'},
 see:{en:'See the lesson again',uz:'Darsni yana koʻrish',ru:'Посмотреть урок ещё раз',ar:'راجع الدرس'},start:{en:'Continue',uz:'Davom etish',ru:'Продолжить',ar:'تابع'},listen:{en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'}};
// text in any app language with Arabic words inside it: each Arabic piece keeps its own direction, so the sentence reads in the right order
const arMix=s=>{const h=esc(s);return curLang()==='ar'?h:h.replace(/[\u0600-\u060B\u060D-\u06FF]+(?: [\u0600-\u060B\u060D-\u06FF]+)*/g,m=>`<bdi class="ar" lang="ar" dir="rtl">${m}</bdi>`)};
function pathNext(st,lessons){return lessons.find(L=>!(st.done||{})[L.id])||null}
function pathRun(ctx,o){const el=ctx.el,p=ctx.p,T=L4,LS=o.lessons,st=o.store;st.done=st.done||{};uiStage(el);
 css('pathcss',`.pth{max-width:760px;margin:0 auto}.pth .ar{font-family:var(--afia-arabic);direction:rtl;unicode-bidi:isolate}
 .pth-top{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin:0 0 10px}.pth-bar{flex:1 1 100%;height:10px;border-radius:5px;background:var(--line);overflow:hidden}.pth-bar i{display:block;height:100%;background:var(--ok)}
 .pth h3{margin:18px 0 8px;font-size:22px}.pth-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:8px}
 .pth-l{display:flex;gap:10px;align-items:center;text-align:start;min-height:62px;padding:8px 12px;border-radius:16px;border:2px solid var(--line);background:var(--card);color:var(--ink);font-weight:800;font-size:17px}
 .pth-l .no{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--soft);border:2px solid var(--line);font-weight:900}.pth-l small{display:block;font-weight:600;color:var(--mut)}
 .pth-l.done .no{background:var(--ok);color:var(--card);border-color:var(--ok)}.pth-l.next{border-color:var(--pri);box-shadow:0 0 0 3px var(--soft)}.pth-l.mix{border-style:dashed}
 .pth bdi.ar{font-size:1.15em;font-weight:700}.pth-o bdi.ar{font-size:1em}
 .pth-hd{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}
 .pth-c{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:18px 16px;text-align:center;box-shadow:var(--sh)}.pth-c h2{margin:0 0 8px}.pth-c>p{font-size:19px;line-height:1.5;margin:6px auto;max-width:34em}
 .pth-x{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:10px;margin:14px 0 4px}.pth-x>div{background:var(--soft);border-radius:18px;padding:10px 8px;display:flex;flex-direction:column;align-items:center;gap:2px}
 .pth-x .ar{font-size:clamp(30px,8vw,40px);line-height:1.7;font-weight:700}.pth-x small{font-size:16px;font-weight:700;color:var(--mut)}
 .pth-b{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:14px 0 4px}.pth-b .btn{min-height:52px;min-width:140px}
 .pth-q{font-size:21px;font-weight:800;text-align:center;margin:8px 0}.pth-big{text-align:center;font-size:clamp(34px,10vw,54px);line-height:1.6;font-weight:800;margin:4px 0}.pth-big img.pic{width:min(150px,38vw);height:auto}.pth-sub{text-align:center;color:var(--mut);font-weight:700;margin:0 0 6px}
 .pth-o{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:10px;margin:12px 0}.pth-o.pics{grid-template-columns:repeat(3,1fr)}.pth-o button{min-height:64px;border-radius:18px;border:2px solid var(--line);background:var(--card);color:var(--ink);font-size:20px;font-weight:800;padding:6px 10px}
 .pth-o button.ar{font-size:30px;line-height:1.7}.pth-o img.pic{width:min(96px,24vw);height:auto}.pth-o button.ok{border-color:var(--ok);background:var(--okbg)}.pth-o button.bad{border-color:var(--bad);background:var(--badbg)}.pth-fb{text-align:center;min-height:28px}.pth-fb p{margin:6px auto;max-width:36em;font-size:17px}`);
 const tx=t=>t&&typeof t==='object'?(t.html!=null?t.html:arMix(T(t))):esc(t==null?'':t);
 const lgA=l=>l==='ar'?' lang="ar" dir="rtl"':l?` lang="${l}" dir="ltr"`:langAttr();
 const hear=(s,l)=>s?sayBtn(s,l||'ar',T(PATHT.listen)):'';
 const nx=()=>pathNext(st,LS);const nOf=L=>LS.indexOf(L)+1;
 function home(){if(!el.isConnected)return;const n=LS.filter(L=>st.done[L.id]).length,N=nx();const us=o.units||[{id:null,t:null}];
  el.innerHTML=`<div class="pth"><div class="pth-top">${hear(T(o.head),curLang())}<b>${n} / ${LS.length}</b><div class="pth-bar" role="img" aria-label="${n} / ${LS.length}"><i style="width:${Math.round(100*n/LS.length)}%"></i></div>${N&&n?`<button class="btn pri" id="pthgo"${langAttr()}>${esc(T(PATHT.start))}: ${esc(T(N.t))}</button>`:''}</div>${o.extra?o.extra():''}
  ${us.map(u=>`${u.t?`<h3${langAttr()}>${esc(T(u.t))}</h3>`:''}<div class="pth-list">${LS.filter(L=>u.id==null||L.u===u.id).map(L=>`<button class="pth-l ${st.done[L.id]?'done':''} ${N===L?'next':''} ${L.mix?'mix':''}" data-l="${L.id}"><span class="no">${st.done[L.id]?'✓':nOf(L)}</span><span${langAttr()}>${arMix(T(L.t))}<small>${st.done[L.id]?esc(T(PATHT.done)):N===L?esc(T(PATHT.here)):L.mix?esc(T(PATHT.prac)):L.sub?esc(L.sub):''}</small></span></button>`).join('')}</div>`).join('')}</div>`;
  $$('[data-l]',el).forEach(b=>b.onclick=()=>{sfx('tap');open(LS.find(L=>L.id===b.dataset.l))});if($('#pthgo',el))$('#pthgo',el).onclick=()=>{sfx('tap');open(nx())};if(o.bind)o.bind(el,home)}
 function open(L){if(!L)return home();if(o.prep)o.prep(L);if(L.cards&&L.cards.length)cards(L,0);else quiz(L)}
 const head=(L,r)=>`<div class="pth-hd"><button class="btn sm" id="pthh"${langAttr()}>‹ ${esc(T(PATHT.all))}</button><span class="pill">${r}</span></div>`;
 const top=()=>{try{el.scrollIntoView({block:'start'})}catch(e){}};
 function cards(L,i){if(!el.isConnected)return;const c=L.cards[i],last=i===L.cards.length-1;
  el.innerHTML=`<div class="pth">${head(L,`${i+1} / ${L.cards.length}`)}<div class="pth-c"><h2${langAttr()}>${arMix(T(L.t))}</h2>${o.card(c,L)}</div>
   <div class="pth-b">${i?`<button class="btn" id="pthp"${langAttr()}>${esc(T(PATHT.back))}</button>`:''}<button class="btn pri" id="pthn"${langAttr()}>${esc(T(last?PATHT.go:PATHT.next))}</button></div></div>`;
  $('#pthh',el).onclick=home;if($('#pthp',el))$('#pthp',el).onclick=()=>{sfx('tap');cards(L,i-1)};$('#pthn',el).onclick=()=>{sfx('tap');last?quiz(L):cards(L,i+1)};top()}
 function quiz(L){const Q=o.quiz(L).map(x=>({...x}));const N=Q.length;let i=0,right=0;
  function draw(){if(!el.isConnected)return;const x=Q[i],arUI=curLang()==='ar',opts=arUI&&x.oa?x.oa:x.o,ord=shuffle(opts.map((_,k)=>k)),oar=x.oar||arUI&&x.oa,ol=x.ol||'ar';let solved=false;
   const sub=x.sub?T(x.sub):'';
   el.innerHTML=`<div class="pth">${head(L,`${Math.min(i+1,N)} / ${N}`)}${x.redo?`<p class="pth-sub"${langAttr()}>${esc(T(PATHT.back2))}</p>`:''}<p class="pth-q"${langAttr()}>${arMix(T(arUI&&x.arq?x.arq:x.q))}</p>
    ${x.html?`<div class="pth-big">${x.html}</div>`:x.big?`<div class="pth-big ${(x.bl||'ar')==='ar'?'ar':''}"${lgA(x.bl||'ar')}>${esc(x.big)}</div>`:''}${sub&&!(arUI&&x.big)?`<p class="pth-sub"${langAttr()}>${arMix(sub)}</p>`:''}${x.ask?`<div class="pth-b">${hear(x.ask,x.sl)}</div>`:''}
    <div class="pth-o ${x.pics?'pics':''} ${x.sent?'sent':''}">${ord.map(k=>`<button data-k="${k}" class="${oar&&ol==='ar'?'ar':''}"${oar?lgA(ol):langAttr()}${opts[k]&&opts[k].name?` aria-label="${esc(opts[k].name)}"`:''}>${tx(opts[k])}</button>`).join('')}</div><div class="pth-fb" id="pthfb" aria-live="polite"></div></div>`;
   $('#pthh',el).onclick=home;
   $$('.pth-o button',el).forEach(b=>b.onclick=()=>{if(solved)return;solved=true;const ok=+b.dataset.k===0;$$('.pth-o button',el).forEach(z=>{z.disabled=true;if(+z.dataset.k===0)z.classList.add('ok')});
    if(ok){sfx('good');if(!x.redo)right++}else{b.classList.add('bad');sfx('bad');if(o.miss)o.miss(x);if((x.redo||0)<2)Q.push({...x,redo:(x.redo||0)+1})}
    const rule=!ok&&o.rule?o.rule(L,x):'';
    $('#pthfb',el).innerHTML=`<p class="fb ${ok?'ok':'bad'}"${langAttr()}>${esc(T(ok?PATHT.yes:PATHT.again))}</p>${rule?`<p${langAttr()}>${arMix(T(rule))}</p>`:''}<div class="pth-b">${hear(x.say,x.sl)}<button class="btn pri" id="pthnx"${langAttr()}>${esc(T(PATHT.next))}</button></div>`;
    $('#pthnx',el).onclick=()=>{sfx('tap');i++;i<Q.length?draw():done()};$('#pthnx',el).focus()})}
  function done(){const need=Math.ceil(N*.8),pass=right>=need;if(pass)st.done[L.id]=1;save();
   const msg=T(pass?{en:`${right} of ${N} right the first time. This lesson is done.`,uz:`${N} tadan ${right} tasi birinchi urinishda toʻgʻri. Dars bajarildi.`,ru:`С первого раза верно ${right} из ${N}. Урок пройден.`,ar:`${right} من ${N} صحيحة من أول مرة. تمّ الدرس.`}
    :{en:`${right} of ${N} right the first time. Look at the lesson once more, then try again.`,uz:`${N} tadan ${right} tasi birinchi urinishda toʻgʻri. Darsni yana bir koʻrib, qayta urinib koʻring.`,ru:`С первого раза верно ${right} из ${N}. Посмотри урок ещё раз и попробуй снова.`,ar:`${right} من ${N} صحيحة من أول مرة. راجع الدرس ثم حاول مرة أخرى.`});
   if(pass)ctx.win(msg,right===N,()=>{const n=LS[LS.indexOf(L)+1];n&&!st.done[n.id]?open(n):home()},o.skill,{stars:right===N?3:2});else ctx.lose(msg,()=>open(L))}
  draw();top()}
 return{home,open,quiz}}
