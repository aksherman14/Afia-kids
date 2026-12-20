// ---------- Tidy-Up Baskets (Little ones, 2–5): sorting and classifying, then "which one does not belong?" ----------
// One picture at a time: tap (or drag it to) the right basket. Wrong basket → the picture comes back, its name and the
// right basket are said, and that basket glows (modelling, no fail screen). Sacred stickers, people and faces are never used.
// Ages 2–3: big/small, food/not food. Ages 4–5: colours and kinds (2 → 3 baskets), farm/wild (5) → odd-one-out (ages 4+).
// Owner fix: every picture belongs to exactly ONE basket in each rule (no drinks in "food", no bee/rabbit puzzles, no vague "things").
// Rules by age (spec): 2–3 big/small (the SAME-looking picture shown big or small) and food / not food; 4–5 colours and kinds; Venn is in Sort It! (5–6).
const tidybaskets_G={
 food:{e:['🍎','🍌','🍇','🍊','🍋','🍉','🧀','🥚','🍯','🌽','🍞','🍦','🎂'],l:{en:'Food',uz:'Ovqat',ru:'Еда',ar:'طعام'},o:{en:'The others are all food.',uz:'Qolganlari hammasi ovqat.',ru:'Остальное — это еда.',ar:'البقية كلها طعام.'}},
 notfood:{e:['⚽','🎈','🪁','🪀','📦','🚪','✏','👑','☂','📖','🎁'],l:{en:'Not food',uz:'Ovqat emas',ru:'Не еда',ar:'ليس طعامًا'},x:1},
 animal:{e:['🐱','🐶','🐇','🐴','🐑','🐄','🐔','🦆','🦁','🐒','🐘','🦒','🐻','🦊','🦌','🐟','🐦','🐸','🐫','🦓'],l:{en:'Animals',uz:'Hayvonlar',ru:'Животные',ar:'حيوانات'},o:{en:'The others are all animals.',uz:'Qolganlari hammasi hayvonlar.',ru:'Остальные — животные.',ar:'البقية كلها حيوانات.'}},
 toy:{e:['⚽','🎈','🪁','🪀'],l:{en:'Toys',uz:'Oʻyinchoqlar',ru:'Игрушки',ar:'ألعاب'},o:{en:'The others are all toys.',uz:'Qolganlari hammasi oʻyinchoqlar.',ru:'Остальное — игрушки.',ar:'البقية كلها ألعاب.'}},
 go:{e:['✈','🚆','🚐'],l:{en:'Things that go',uz:'Transport',ru:'Транспорт',ar:'وسائل النقل'},o:{en:'The others all take us places.',uz:'Qolganlari hammasi bizni manzilga olib boradi.',ru:'Остальное — транспорт.',ar:'البقية كلها وسائل نقل.'}},
 plant:{e:['🌳','🌲','🌸','🌹'],l:{en:'Plants',uz:'Oʻsimliklar',ru:'Растения',ar:'نباتات'},o:{en:'The others are all plants.',uz:'Qolganlari hammasi oʻsimliklar.',ru:'Остальные — растения.',ar:'البقية كلها نباتات.'}},
 red:{e:['🍎','🎈','🚩','🌹','🧱'],c:'#D23B33',l:{en:'Red',uz:'Qizil',ru:'Красное',ar:'أحمر'}},
 yellow:{e:['🍌','🍋','🧀','🐤','⭐','🌽'],c:'#F2C230',l:{en:'Yellow',uz:'Sariq',ru:'Жёлтое',ar:'أصفر'}},
 green:{e:['🐸','🌳','🌲','👛','🎁','👗','🪀'],c:'#3E8E4F',l:{en:'Green',uz:'Yashil',ru:'Зелёное',ar:'أخضر'}},
 orange:{e:['🍊','🦊'],c:'#EE8A1F',l:{en:'Orange',uz:'Toʻq sariq',ru:'Оранжевое',ar:'برتقالي'}},
 brown:{e:['🐻','📦','🚪','🐴','🐒','🦌','🌴'],c:'#8A5A2B',l:{en:'Brown',uz:'Jigarrang',ru:'Коричневое',ar:'بني'}},
 // big / small: the same kind of picture is shown big or small, so the answer is what the child SEES (not real-life size)
 big:{e:['🍎','⚽','🎈','⭐','🍊','🐱','🐟','📦','🌳','🏠','🍌','🎁','🐑','🌸'],sz:1,l:{en:'Big',uz:'Katta',ru:'Большое',ar:'كبير'}},
 small:{e:['🍎','⚽','🎈','⭐','🍊','🐱','🐟','📦','🌳','🏠','🍌','🎁','🐑','🌸'],sz:0,l:{en:'Small',uz:'Kichik',ru:'Маленькое',ar:'صغير'}},
 farm:{e:['🐄','🐑','🐔','🦆','🐴','🐓'],l:{en:'Farm animals',uz:'Uy hayvonlari',ru:'Домашние животные',ar:'حيوانات المزرعة'},o:{en:'The others all live on a farm.',uz:'Qolganlari hammasi fermada yashaydi.',ru:'Остальные живут на ферме.',ar:'البقية كلها تعيش في المزرعة.'}},
 wild:{e:['🦁','🐘','🦒','🦓','🐺','🦊','🐻','🐒','🦌'],l:{en:'Wild animals',uz:'Yovvoyi hayvonlar',ru:'Дикие животные',ar:'حيوانات برية'},o:{en:'The others are all wild animals.',uz:'Qolganlari hammasi yovvoyi hayvonlar.',ru:'Остальные — дикие животные.',ar:'البقية كلها حيوانات برية.'}}};
// sorting rules: [min tier, min age, max age, groups]
const tidybaskets_R=[[0,2,3,['big','small']],[0,2,3,['food','notfood']],
 [0,4,9,['food','animal']],[0,4,9,['red','yellow']],[0,4,4,['big','small']],[1,4,9,['red','yellow','green']],[1,4,9,['toy','go']],[1,4,9,['food','notfood']],
 [2,4,9,['animal','plant','toy']],[2,4,9,['orange','brown','green']],[2,5,9,['farm','wild']],[2,4,9,['red','yellow','brown']],[2,4,9,['food','animal','go']]];
// odd-one-out sets (ages 4+): kinds only (colour/size odd-ones are too ambiguous for this age)
const tidybaskets_ODD=[['food','animal'],['animal','food'],['food','toy'],['toy','food'],['animal','toy'],['toy','animal'],['plant','animal'],['go','animal'],['animal','go'],['farm','wild'],['wild','farm']];
const tidybaskets_T={
 sort:{en:'Put each picture in the right basket!',uz:'Har bir rasmni toʻgʻri savatga soling!',ru:'Положи каждую картинку в нужную корзинку!',ar:'ضع كل صورة في السلة الصحيحة!'},
 odd:{en:'Which one does not belong?',uz:'Qaysi biri ortiqcha?',ru:'Что здесь лишнее?',ar:'أيّها لا ينتمي إلى المجموعة؟'},
 same:{en:'goes with the others.',uz:'boshqalari bilan bir guruhda.',ru:'— из той же группы, что и остальные.',ar:'من نفس مجموعة البقية.'},
 notb:{en:'does not belong.',uz:'ortiqcha.',ru:'— лишнее.',ar:'لا ينتمي.'},
 again:{en:'Look again!',uz:'Yana qara!',ru:'Посмотри ещё раз!',ar:'انظر مرة أخرى!'},
 how:{en:'Tap the right basket (or drag the picture into it). Later: find the one that does not belong.',uz:'Toʻgʻri savatni bosing (yoki rasmni unga suring). Keyinroq: ortiqchasini toping.',ru:'Нажми на нужную корзинку (или перетащи туда картинку). Потом: найди лишнее.',ar:'اضغط على السلة الصحيحة (أو اسحب الصورة إليها). لاحقًا: ابحث عمّا لا ينتمي.'},
 win:{en:'All tidy! Well done!',uz:'Hammasi joyida! Barakalla!',ru:'Всё убрано! Молодец!',ar:'كل شيء مرتّب! أحسنت!'},
 winO:{en:'Great thinking!',uz:'Zoʻr fikrladingiz!',ru:'Отлично подумал!',ar:'تفكير رائع!'},
 hear:{en:'Hear it again',uz:'Yana eshitish',ru:'Послушать ещё',ar:'استمع مرة أخرى'}};
function tidybaskets_name(e){try{const w=mwBank().find(w=>mwKey(w.p)===e);if(w)return{en:w.en,uz:w.uz,ru:w.ru,ar:w.ar}}catch(x){}
 try{const it=sortit_ITEMS.find(i=>i[0]===e);if(it)return it[3]}catch(x){}return null}
const tidybaskets_BASKET='<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M8 22h104l-12 52a6 6 0 0 1-6 5H26a6 6 0 0 1-6-5z" fill="#C98E4A"/><path d="M14 34h92M17 48h86M20 62h80" stroke="#9A6430" stroke-width="3"/><path d="M34 22l4 57M60 22v57M86 22l-4 57" stroke="#9A6430" stroke-width="3"/><rect x="4" y="16" width="112" height="10" rx="5" fill="#A8733A"/></svg>';

G('tidybaskets',{title:'Tidy-Up Baskets',subj:'Little ones',ages:[2,5],desc:'Sort pictures into baskets — food, animals, things, colours, big and small — then find the one that does not belong.',
 t4:{en:'Tidy-Up Baskets',uz:'Savatlarga terib qoʻy',ru:'Разложи по корзинкам',ar:'سلال الترتيب'},
 d4:{en:'Sort pictures into baskets — food, animals, things, colours, big and small — then find the one that does not belong.',uz:'Rasmlarni savatlarga ajrating — ovqat, hayvonlar, narsalar, ranglar, katta va kichik — keyin ortiqchasini toping.',ru:'Раскладывай картинки по корзинкам — еда, животные, вещи, цвета, большое и маленькое — потом найди лишнее.',ar:'رتّب الصور في السلال: طعام، حيوانات، أشياء، ألوان، كبير وصغير، ثم ابحث عمّا لا ينتمي.'},
 run(ctx){
 css('tidybaskets-css',`.tdb .gtop .btn svg{width:24px;height:24px}.tdb .gtop .btn{min-width:52px}
 .tdb{max-width:820px;margin:0 auto;text-align:center;user-select:none;-webkit-user-select:none}
 .tdb .gtop{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}.tdb .prompt{margin:0}
 .tdb .dots{display:flex;gap:6px;justify-content:center;margin:6px 0}.tdb .dots i{width:12px;height:12px;border-radius:50%;background:var(--line)}.tdb .dots i.f{background:var(--brass)}
 .tdb .cur{width:min(42vw,170px);height:min(42vw,170px);margin:6px auto 12px;border-radius:28px;background:var(--card);border:3px solid var(--line);display:grid;place-items:center;box-shadow:0 8px 18px rgb(0 0 0/.1);touch-action:none;cursor:grab;transition:transform .25s}
 .tdb .cur img.pic{width:84%;height:84%;object-fit:contain;pointer-events:none}.tdb .cur.bounce{animation:tdbBack .45s}
 .tdb .cur.drag{transition:none;z-index:20;position:relative;cursor:grabbing;box-shadow:0 18px 30px rgb(0 0 0/.2)}
 @keyframes tdbBack{25%{transform:translateX(-10px)}75%{transform:translateX(10px)}}
 .tdb .bs{display:flex;justify-content:center;gap:10px;flex-wrap:nowrap}
 .tdb .bk{flex:1 1 0;max-width:210px;min-width:0;border:3px solid transparent;border-radius:22px;background:var(--soft);padding:8px 6px 10px;display:flex;flex-direction:column;align-items:center;gap:4px;touch-action:manipulation;transition:border-color .2s,transform .15s}
 .tdb .bk:active{transform:scale(.97)}.tdb .bk.hot{border-color:var(--brass)}.tdb .bk.glow{border-color:var(--brass);animation:tdbPulse 1s infinite}.tdb .bk.ok{border-color:var(--ok)}
 @keyframes tdbPulse{50%{transform:scale(1.05)}}
 .tdb .lab{display:flex;align-items:center;justify-content:center;gap:4px;min-height:44px}.tdb .lab img.pic{width:40px;height:40px;object-fit:contain}
 .tdb .sw{width:46px;height:46px;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 6px rgb(0 0 0/.25)}
 .tdb .szb,.tdb .szs{display:inline-grid;place-items:center;width:44px;height:44px}.tdb .szb img.pic{width:44px!important;height:44px!important}.tdb .szs img.pic{width:18px!important;height:18px!important}
 .tdb .cur.zsmall img.pic{width:34%;height:34%}.tdb .nofw{position:relative;display:inline-block;width:44px;height:44px}.tdb .nofw img.pic{width:44px;height:44px}.tdb .nofw .nosvg{position:absolute;inset:0;width:100%;height:100%}
 .tdb .bsk{position:relative;width:100%;max-width:150px}.tdb .bsk svg{width:100%;height:auto;display:block}
 .tdb .in{position:absolute;left:12%;right:12%;top:-2px;display:flex;flex-wrap:wrap-reverse;justify-content:center;gap:0;pointer-events:none}.tdb .in img.pic{width:30px;height:30px;margin:-4px}
 .tdb .bk small{font-weight:800;font-size:14px}
 .tdb .og{display:grid;grid-template-columns:repeat(2,minmax(0,170px));gap:14px;justify-content:center;margin:10px auto}
 @media(min-width:700px){.tdb .og{grid-template-columns:repeat(4,minmax(0,170px))}}
 .tdb .oo{aspect-ratio:1;border-radius:24px;border:3px solid var(--line);background:var(--card);display:grid;place-items:center;padding:8px;box-shadow:0 4px 12px rgb(0 0 0/.08);transition:transform .15s,opacity .3s}
 .tdb .oo img.pic{width:84%;height:84%;object-fit:contain}.tdb .oo.ok{border-color:var(--ok);background:var(--okbg)}.tdb .oo.no{opacity:.4;animation:tdbBack .35s}.tdb .oo.glow{border-color:var(--brass);animation:tdbPulse 1s infinite}`);
 const p=ctx.p,lg=curLang(),pre=isPreReader(p),age=+p.age||(ctx.grade!=null?ctx.grade+6:4);
 let t=tier(ctx,4);if(age<=3)t=Math.min(t,2);
 const named=e=>ART[e]&&tidybaskets_name(e);
 const grp=k=>({...tidybaskets_G[k],k,e:tidybaskets_G[k].e.filter(named)});
 const nm=e=>L4(tidybaskets_name(e));
 const speak=s=>{try{say(s,lg)}catch(x){}};
 let mode,bks,items,i,miss,busy,timers=[],odd,lastRule=-1;
 const later=(f,ms)=>{const h=setTimeout(()=>{if(ctx.el.isConnected)f()},ms);timers.push(h)};
 const clear=()=>{timers.forEach(clearTimeout);timers=[]};
 function start(){clear();miss=0;i=0;busy=false;
  // top step alternates sorting with odd-one-out (ages 4+)
  mode=t>=3&&age>=4&&((ctx.lvl||1)%2===0)?'odd':'sort';
  if(mode==='odd'){odd=mkOdd();drawOdd();return}
  const all=tidybaskets_R.map((r,k)=>({r,k})).filter(({r})=>r[0]<=t&&r[1]<=age&&age<=r[2]),hi=all.filter(({r})=>t<2||r[0]>=t-1),rules=hi.length?hi:all.length?all:[{r:tidybaskets_R[1],k:1}];
  let pickR;do{pickR=pick(rules)}while(rules.length>1&&pickR.k===lastRule);lastRule=pickR.k;
  bks=pickR.r[3].map(grp);const per=t===0?2:bks.length===2?3:2;
  const used=new Set();items=[];
  const isSz=bks.some(b=>b.sz!=null);
  bks.forEach((b,bi)=>{const avail=shuffle(isSz?b.e:b.e.filter(e=>!bks.some((o,oi)=>oi!==bi&&o.e.includes(e))));
   b.show=[];avail.forEach(e=>{if(items.filter(x=>x.b===bi).length<per&&!used.has(e)){used.add(e);items.push({e,b:bi})}});
   b.show=avail.filter(e=>!used.has(e)).slice(0,b.c||b.sz!=null?0:2);b.inn=[]});
  items=shuffle(items);draw();later(()=>speak(L4(tidybaskets_T.sort)+' '+bks.map(b=>L4(b.l)).join(', ')+'.'),300);sayItem(900)}
 function sayItem(ms){later(()=>{if(items&&items[i])speak(nm(items[i].e))},ms)}
 const labH=b=>b.c?`<span class="sw" style="background:${b.c}"></span>`:b.sz!=null?`<span class="${b.sz?'szb':'szs'}">${pic('⭐')}</span>`:b.x?`<span class="nofw">${pic('🍎')}<svg class="nosvg" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="none" stroke="#D23B33" stroke-width="4.5"/><path d="M9 31L31 9" stroke="#D23B33" stroke-width="4.5"/></svg></span>`:b.show.map(e=>pic(e)).join('');
 const szc=it=>bks[it.b]&&bks[it.b].sz!=null?(bks[it.b].sz?' zbig':' zsmall'):'';
 function draw(){const it=items[i];
  ctx.el.innerHTML=`<div class="tdb">${pre?'':`<p class="hint" style="margin:0 0 4px"${langAttr()}>${esc(L4(tidybaskets_T.how))}</p>`}
  <div class="gtop"><p class="prompt"${langAttr()}>${esc(L4(tidybaskets_T.sort))}</p><button class="btn sm say" id="tdSay" aria-label="${esc(L4(tidybaskets_T.hear))}">${SPK}</button></div>
  <div class="dots">${items.map((_,k)=>`<i class="${k<i?'f':''}"></i>`).join('')}</div>
  <div class="cur${szc(it)}" id="tdCur" role="button" aria-label="${esc(nm(it.e))}">${pic(it.e)}</div>
  <div class="bs">${bks.map((b,bi)=>`<button class="bk" data-b="${bi}" aria-label="${esc(L4(b.l))}"><span class="lab">${labH(b)}</span><span class="bsk"><span class="in">${b.inn.map(e=>pic(e)).join('')}</span>${tidybaskets_BASKET}</span><small${langAttr()}>${esc(L4(b.l))}</small></button>`).join('')}</div></div>`;
  $('#tdSay',ctx.el).onclick=()=>speak(L4(tidybaskets_T.sort)+' '+nm(it.e));
  $$('.bk',ctx.el).forEach(b=>b.onclick=()=>place(+b.dataset.b));
  const cur=$('#tdCur',ctx.el);
  cur.onpointerdown=e=>{if(busy)return;e.preventDefault();const x0=e.clientX,y0=e.clientY;let moved=false;try{cur.setPointerCapture(e.pointerId)}catch(x){}
   const over=ev=>$$('.bk',ctx.el).find(b=>{const r=b.getBoundingClientRect();return ev.clientX>r.left&&ev.clientX<r.right&&ev.clientY>r.top&&ev.clientY<r.bottom});
   cur.onpointermove=ev=>{const dx=ev.clientX-x0,dy=ev.clientY-y0;if(!moved&&Math.hypot(dx,dy)>10){moved=true;cur.classList.add('drag')}
    if(moved){cur.style.transform=`translate(${dx}px,${dy}px) scale(.8)`;const o=over(ev);$$('.bk',ctx.el).forEach(b=>b.classList.toggle('hot',b===o))}};
   cur.onpointerup=cur.onpointercancel=ev=>{cur.onpointermove=cur.onpointerup=cur.onpointercancel=null;cur.classList.remove('drag');cur.style.transform='';$$('.bk',ctx.el).forEach(b=>b.classList.remove('hot'));
    if(!moved){if(ev.type==='pointerup')speak(nm(it.e));return}const o=ev.type==='pointerup'&&over(ev);if(o)place(+o.dataset.b)}}}
 function place(bi){if(busy)return;const it=items[i];const b=bks[it.b];
  if(bi===it.b){busy=true;sfx('good');b.inn.push(it.e);speak(nm(it.e)+' — '+L4(b.l)+'!');i++;
   if(i>=items.length){draw2();later(()=>{ctx.win(L4(tidybaskets_T.win),miss===0,start,'sorting')},1100)}
   else later(()=>{busy=false;draw();sayItem(100)},800);
   if(i<items.length)draw2();return}
  if(!it.wrong)miss++;it.wrong=(it.wrong||0)+1;sfx(pre?'tap':'bad');
  const cur=$('#tdCur',ctx.el);cur.classList.remove('bounce');void cur.offsetWidth;cur.classList.add('bounce');
  const right=$(`.bk[data-b="${it.b}"]`,ctx.el);right.classList.add('glow');speak(nm(it.e)+' — '+L4(b.l)+'!')}
 // redraw the baskets with the new picture inside, before the next item appears
 function draw2(){$$('.bk',ctx.el).forEach((el,bi)=>{const inn=$('.in',el);if(inn)inn.innerHTML=bks[bi].inn.map(e=>pic(e)).join('')});const cur=$('#tdCur',ctx.el);if(cur)cur.style.visibility='hidden'}
 // ---- odd one out: 4 puzzles of 3 + 1 ----
 function mkOdd(){const sets=shuffle(tidybaskets_ODD).slice(0,4);return sets.map(([a,b])=>{const A=grp(a),B=grp(b);
  const three=shuffle(A.e.filter(e=>!B.e.includes(e))).slice(0,3),one=pick(B.e.filter(e=>!A.e.includes(e)&&!three.includes(e)));
  return{opts:shuffle([...three,one]),odd:one,A}})}
 function drawOdd(){const q=odd[i];q.wrong=q.wrong||0;busy=false;
  ctx.el.innerHTML=`<div class="tdb">${pre?'':`<p class="hint" style="margin:0 0 4px"${langAttr()}>${esc(L4(tidybaskets_T.how))}</p>`}
  <div class="gtop"><p class="prompt"${langAttr()}>${esc(L4(tidybaskets_T.odd))}</p><button class="btn sm say" id="tdSay" aria-label="${esc(L4(tidybaskets_T.hear))}">${SPK}</button></div>
  <div class="dots">${odd.map((_,k)=>`<i class="${k<i?'f':''}"></i>`).join('')}</div>
  <div class="og">${q.opts.map((e,k)=>`<button class="oo" data-k="${k}" aria-label="${esc(nm(e))}">${pic(e)}</button>`).join('')}</div></div>`;
  const ask=()=>speak(L4(tidybaskets_T.odd));$('#tdSay',ctx.el).onclick=ask;later(ask,300);
  const explain=()=>nm(q.odd)+' '+L4(tidybaskets_T.notb)+' '+L4(q.A.o);
  $$('.oo',ctx.el).forEach(b=>b.onclick=()=>{if(busy)return;const e=q.opts[+b.dataset.k];
   if(e===q.odd){busy=true;b.classList.add('ok');sfx('good');speak(explain());
    later(()=>{i++;if(i>=odd.length)ctx.win(L4(tidybaskets_T.winO),miss===0,start,'odd one out');else drawOdd()},2600)}
   else{if(b.classList.contains('no'))return;b.classList.add('no');sfx(pre?'tap':'bad');if(!q.wrong)miss++;q.wrong++;
    if(q.wrong>=2){const c=$(`.oo[data-k="${q.opts.indexOf(q.odd)}"]`,ctx.el);c&&c.classList.add('glow')}
    speak(nm(e)+' '+L4(tidybaskets_T.same)+' '+L4(tidybaskets_T.again))}})}
 const onP=()=>{if(!ctx.el.isConnected){removeEventListener('llc-pause',onP);clear();return}
  if(busy){clear();busy=false;if(mode==='odd'){i++;if(i>=odd.length)ctx.win(L4(tidybaskets_T.winO),miss===0,start,'odd one out');else drawOdd()}else{if(i>=items.length)ctx.win(L4(tidybaskets_T.win),miss===0,start,'sorting');else draw()}}};
 addEventListener('llc-pause',onP);
 start();
}});
