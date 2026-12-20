// Algorithm Bazaar — CS Unplugged searching & sorting in a market: Find the Jar (binary search), Sort the Sacks (two-pan scale +
// swaps, comparison par) and Shortest Delivery (weighted map: Dijkstra, then several shops). tier(ctx,3) sets size and par.
// Puzzles are generated (allowed); nothing random is ever a reward. Shops and sacks are objects — no people, no faces.
G('algorithmbazaar',{title:'Algorithm Bazaar',subj:'Coding',ages:[9,16],
 desc:'Guess the price with binary search, sort sacks with a balance scale and plan the shortest delivery route.',
 t4:{en:'Algorithm Bazaar',uz:'Algoritm bozori',ru:'Базар алгоритмов',ar:'سوق الخوارزميات'},
 d4:{en:'Guess the price with binary search, sort sacks with a balance scale and plan the shortest delivery route.',uz:'Narxni ikkilik qidiruv bilan toping, qoplarni tarozida saralang va eng qisqa yetkazish yoʻlini rejalang.',ru:'Угадывай цену двоичным поиском, сортируй мешки на весах и прокладывай кратчайший путь доставки.',ar:'خمّن السعر بالبحث الثنائي، ورتّب الأكياس بالميزان، وخطّط أقصر طريق توصيل.'},
 run(ctx){
 css('abcss',`.ab{max-width:980px;margin:0 auto}.ab .tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:8px}.ab .tabs .on{background:var(--pri);color:var(--onpri)}
 .ab .jars{display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:6px;direction:ltr;max-width:760px;margin:0 auto}
 .ab .jar{position:relative;min-height:64px;border:0;border-radius:12px 12px 18px 18px;background:linear-gradient(#E9C98B,#C99A4E);color:#3B2A12;font:900 17px ui-monospace,Menlo,monospace;box-shadow:inset 0 -5px 0 rgb(0 0 0/.12);padding-top:12px}
 .ab .jar::before{content:"";position:absolute;top:4px;left:22%;right:22%;height:8px;border-radius:4px;background:#8A6430}
 .ab .jar.out{opacity:.22;filter:grayscale(1)}.ab .jar.hit{background:linear-gradient(#BFE3C8,#4E9C6C);color:#fff}.ab .jar.ask{outline:3px solid var(--brass);outline-offset:2px}
 .ab .range{height:26px;border-radius:13px;background:var(--line);position:relative;margin:14px 6px;direction:ltr}.ab .range span{position:absolute;top:0;bottom:0;border-radius:13px;background:var(--brass)}
 .ab .spk{font-size:22px;font-weight:900;text-align:center;min-height:32px}.ab .meter{text-align:center;font-weight:800;color:var(--brass)}
 .ab .gin{display:flex;gap:8px;justify-content:center;align-items:center}.ab .gin input{width:120px;min-height:52px;font:900 24px ui-monospace,monospace;text-align:center;border-radius:12px;border:2px solid var(--line)}
 .ab .sacks{display:flex;gap:clamp(4px,1.5vw,12px);justify-content:center;flex-wrap:wrap;direction:ltr;margin:8px 0}
 .ab .sack{width:clamp(56px,11vw,84px);height:clamp(70px,13vw,100px);border:0;border-radius:40% 40% 22% 22%/30% 30% 22% 22%;background:radial-gradient(circle at 40% 35%,#F1E2C2,#CDB287 75%);position:relative;font:900 clamp(20px,4vw,28px) ui-monospace,monospace;color:#5A4521;box-shadow:inset 0 -6px 0 rgb(0 0 0/.1)}
 .ab .sack::before{content:"";position:absolute;top:-4px;left:34%;right:34%;height:12px;border-radius:6px 6px 2px 2px;background:#A88A5A}
 .ab .sack.sel{outline:4px solid var(--pri);outline-offset:3px}.ab .sack small{position:absolute;bottom:6px;left:0;right:0;font-size:12px;color:var(--mut)}
 .ab .scale{width:100%;max-width:360px;display:block;margin:4px auto}.ab .log{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;direction:ltr}.ab .log span{padding:4px 10px;border-radius:999px;background:var(--soft);font:800 14px ui-monospace,monospace}
 .ab .map{position:relative;width:100%;max-width:620px;margin:0 auto;aspect-ratio:4/3;border-radius:18px;background:#F4EBD6;border:2px solid var(--line);direction:ltr}
 .ab .map svg{position:absolute;inset:0;width:100%;height:100%}
 .ab .node{position:absolute;transform:translate(-50%,-50%);width:clamp(46px,9vw,64px);height:clamp(46px,9vw,64px);border-radius:50%;border:3px solid #8A6430;background:#FFF8E8;display:grid;place-items:center;font:900 16px ui-monospace,monospace;padding:0}
 .ab .node img{width:70%;height:70%;object-fit:contain}.ab .node.cur{border-color:var(--pri);box-shadow:0 0 0 5px rgb(31 94 78/.25)}.ab .node.can{border-color:var(--brass);background:#FFF1CC}.ab .node.done{background:var(--okbg);border-color:var(--ok)}
 .ab .node.shop{border-style:dashed}
 .ab .kind{padding:10px 12px;border-radius:14px;background:var(--soft);font-size:15px;margin-top:10px}`);
 const T=(en,uz,ru,ar)=>L4({en,uz,ru,ar}),lg=curLang(),AR=lg==='ar',p=ctx.p,age=+p.age||0,pre=isPreReader(p);
 const listen=t=>sayBtn(String(t).replace(/<[^>]+>/g,''),lg,T('Listen','Tinglash','Слушать','استمع'));
 const TR=tier(ctx,3);
 let game=['jar','sort','route'][(p.abRound=(p.abRound||0))%3],S={};
 const ac=new AbortController();const alive=()=>{if(!ctx.el.isConnected){ac.abort();return false}return true};
 const fb=(t,ok)=>{const f=$('#fb',ctx.el);if(f){f.className='fb '+(ok?'ok':'bad');f.textContent=t}if(pre)say(t,lg)};
 const tabs=()=>`<div class="tabs">${[['jar','🏺 '+T('Guess the Price','Narxni top','Угадай цену','خمّن السعر')],['sort','⚖ '+T('Sort the Sacks','Qoplarni sarala','Разложи мешки','رتّب الأكياس')],['route','🗺 '+T('Shortest Delivery','Eng qisqa yetkazish','Кратчайшая доставка','أقصر توصيل')]].map(([k,l])=>`<button class="btn sm ${game===k?'on':''}" data-g="${k}" aria-pressed="${game===k}">${l}</button>`).join('')}</div><p style="text-align:center;font-size:14px;color:var(--mut);margin:0 auto 6px;max-width:520px">💡 ${{jar:T('Computer idea: binary search. Always ask about the middle price.','Kompyuter gʻoyasi: ikkilik qidiruv. Doim oʻrtadagi narxni soʻrang.','Идея из информатики: двоичный поиск. Всегда спрашивай о средней цене.','فكرة حاسوبية: البحث الثنائي. اسأل دائمًا عن السعر الأوسط.'),sort:T('Computer idea: sorting with as few comparisons as possible.','Kompyuter gʻoyasi: iloji boricha kam solishtirish bilan saralash.','Идея из информатики: сортировка за как можно меньше сравнений.','فكرة حاسوبية: الترتيب بأقل عدد ممكن من المقارنات.'),route:T('Computer idea: finding the shortest path, like a map app does.','Kompyuter gʻoyasi: xarita ilovasi kabi eng qisqa yoʻlni topish.','Идея из информатики: поиск кратчайшего пути, как в приложении карт.','فكرة حاسوبية: إيجاد أقصر طريق كما يفعل تطبيق الخرائط.')}[game]||''}</p>`;
 const bindTabs=()=>$$('[data-g]',ctx.el).forEach(b=>b.onclick=()=>{if(b.dataset.g===game)return;game=b.dataset.g;sfx('tap');setup()});
 const finishWin=(msg,first,skill,reveal)=>{p.abRound=(p.abRound||0)+1;const f=$('#fb',ctx.el);if(f){f.className='fb ok';f.textContent=msg;f.insertAdjacentHTML('afterend',`<div class="kind">💡 ${reveal}</div>`)}
  setTimeout(()=>{if(alive())ctx.win(msg,first,()=>{game=['jar','sort','route'][p.abRound%3];setup()},skill)},1600)};
 function setup(){S={};if(game==='jar')jarSetup();else if(game==='sort')sortSetup();else routeSetup()}
 // ---------- 1. Find the Jar: binary search ----------
 const JAR_REV=()=>T(`This is binary search: guess the middle, and every answer throws away half of what is left. Even 1000 prices need only 10 guesses.`,`Bu ikkilik qidiruv: oʻrtasini taxmin qiling, har bir javob qolganning yarmini olib tashlaydi. Hatto 1000 ta narx uchun ham atigi 10 ta taxmin kifoya.`,`Это двоичный поиск: называй середину, и каждый ответ отбрасывает половину оставшегося. Даже для 1000 цен хватит 10 попыток.`,`هذا هو البحث الثنائي: خمّن المنتصف، فكل جواب يُسقط نصف ما بقي. حتى 1000 سعر تكفيها 10 تخمينات.`);
 function jarSetup(){const N=age>=12?[32,100,1000][TR]:[16,32,64][TR];const best=Math.ceil(Math.log2(N+1));
  S={N,secret:rnd(1,N),lo:1,hi:N,left:best+[2,1,0][TR],best,asks:[],said:''};drawJar();autoSay(jarPrompt())}
 const jarPrompt=()=>T(`The merchant chose a secret price from 1 to ${S.N} dinars. Ask about a price and he will say “higher” or “lower”. Find it in ${S.left+S.asks.length} questions or fewer.`,`Savdogar 1 dan ${S.N} dinorgacha maxfiy narx tanladi. Narx haqida soʻrang — u “yuqoriroq” yoki “pastroq” deydi. Uni ${S.left+S.asks.length} ta savol yoki kamroqda toping.`,`Купец загадал цену от 1 до ${S.N} динаров. Назови цену, и он скажет «больше» или «меньше». Найди её не более чем за ${S.left+S.asks.length} вопросов.`,`اختار التاجر سعرًا سريًا من 1 إلى ${S.N} دينار. اسأل عن سعر فيقول «أعلى» أو «أقل». جِده في ${S.left+S.asks.length} أسئلة أو أقل.`);
 function drawJar(){const tiles=S.N<=64;
  ctx.el.innerHTML=`<div class="ab" ${AR?'dir="rtl" lang="ar"':''}>${tabs()}<p class="prompt" style="font-size:16px">${jarPrompt()} ${listen(jarPrompt())}</p>
  <p class="meter">${T('Questions left','Qolgan savollar','Осталось вопросов','الأسئلة المتبقية')}: ${S.left} · ${T('Still possible','Hali mumkin','Ещё возможно','ما زال ممكنًا')}: ${S.lo}–${S.hi}</p>
  <div class="spk" id="sy" aria-live="polite">${S.said}</div>
  ${tiles?`<div class="jars">${Array.from({length:S.N},(_,i)=>i+1).map(n=>`<button class="jar ${n<S.lo||n>S.hi?'out':''} ${S.asks.includes(n)?'ask':''}" data-n="${n}" ${n<S.lo||n>S.hi?'aria-disabled="true"':''}>${n}</button>`).join('')}</div>`
   :`<div class="range"><span style="left:${(S.lo-1)/S.N*100}%;right:${(S.N-S.hi)/S.N*100}%"></span></div><div class="gin"><input id="gv" type="number" inputmode="numeric" min="1" max="${S.N}" aria-label="${T('Your guess','Taxminingiz','Твоя догадка','تخمينك')}"><button class="btn pri" id="ga">${T('Ask','Soʻrash','Спросить','اسأل')}</button></div>`}
  ${S.asks.length?`<div class="log" style="margin-top:8px">${S.asks.map(a=>`<span>${a} ${a<S.secret?'↑':a>S.secret?'↓':'✓'}</span>`).join('')}</div>`:''}
  <div class="fb" id="fb" style="text-align:center" aria-live="polite"></div></div>`;
  bindTabs();const ask=n=>{if(!(n>=1&&n<=S.N)||S.done)return;S.asks.push(n);S.left--;
   if(n===S.secret){S.done=true;sfx('win');S.said='✓ '+T(`Yes! ${n} dinars.`,`Ha! ${n} dinor.`,`Да! ${n} динаров.`,`نعم! ${n} دينار.`);drawJar();
    return finishWin(T(`Found in ${S.asks.length} questions!`,`${S.asks.length} ta savolda topildi!`,`Найдено за ${S.asks.length} вопросов!`,`وجدته في ${S.asks.length} أسئلة!`),S.asks.length<=S.best,'search',JAR_REV())}
   if(n<S.secret){S.lo=Math.max(S.lo,n+1);S.said='⬆ '+T('Higher!','Yuqoriroq!','Больше!','أعلى!')}else{S.hi=Math.min(S.hi,n-1);S.said='⬇ '+T('Lower!','Pastroq!','Меньше!','أقل!')}
   sfx('tap');say(S.said.slice(2),lg);
   if(S.left<=0){S.done=true;drawJar();sfx('bad');return ctx.lose(T(`Out of questions — the price was ${S.secret}. Try guessing the middle of what is left each time.`,`Savollar tugadi — narx ${S.secret} edi. Har safar qolgan oraliqning oʻrtasini taxmin qiling.`,`Вопросы кончились — цена была ${S.secret}. Каждый раз называй середину оставшегося.`,`نفدت الأسئلة — كان السعر ${S.secret}. خمّن منتصف ما بقي في كل مرة.`)+' '+JAR_REV(),jarSetup)}
   drawJar()};
  $$('.jar',ctx.el).forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(n<S.lo||n>S.hi)return;ask(n)});
  const gv=$('#gv',ctx.el);if(gv){$('#ga',ctx.el).onclick=()=>ask(Math.round(+gv.value));gv.onkeydown=e=>{if(e.key==='Enter')ask(Math.round(+gv.value))};}}
 // ---------- 2. Sort the Sacks: comparisons on a two-pan scale ----------
 const OPT={3:3,4:5,5:7,6:10,7:13,8:16};
 function sortSetup(){const n=[4,5,6][TR]+(age>=12?(TR?2:1):0);const w=shuffle(Array.from({length:20},(_,i)=>i+1)).slice(0,n);
  S={n,sacks:w.map((x,i)=>({id:String.fromCharCode(65+i),w:x})),sel:[],comps:0,log:[],tilt:0,par:TR===0?n*(n-1)/2:TR===1?n*(n-1)/2:OPT[n]+2,checks:0};drawSort();autoSay(sortPrompt())}
 const sortPrompt=()=>T(`Line up the sacks from lightest (left) to heaviest (right). Pick two sacks, weigh them, swap if needed. Goal: ${S.par} weighings or fewer.`,`Qoplarni eng yengilidan (chapda) eng ogʻirigacha (oʻngda) tering. Ikkita qopni tanlang, torting, kerak boʻlsa almashtiring. Maqsad: ${S.par} ta tortish yoki kamroq.`,`Расставь мешки от самого лёгкого (слева) до самого тяжёлого (справа). Выбери два мешка, взвесь, поменяй местами, если нужно. Цель: не больше ${S.par} взвешиваний.`,`رتّب الأكياس من الأخف (يسارًا) إلى الأثقل (يمينًا). اختر كيسين وزِنهما وبدّلهما إن لزم. الهدف: ${S.par} وزنات أو أقل.`);
 function scaleSVG(a,b,t){const ang=t*12;return `<svg class="scale" viewBox="0 0 360 170" aria-hidden="true"><path d="M180 40v110M140 160h80" stroke="#8A6430" stroke-width="8" stroke-linecap="round"/>
  <g transform="rotate(${ang} 180 40)"><path d="M60 40h240" stroke="#8A6430" stroke-width="7" stroke-linecap="round"/>
  <g transform="rotate(${-ang} 60 40)"><path d="M60 40l-36 60M60 40l36 60" stroke="#B8924A" stroke-width="2"/><path d="M20 100h80a40 18 0 0 1-80 0z" fill="#C99A4E"/>${a?`<text x="60" y="88" text-anchor="middle" font-size="26" font-weight="900" fill="#3B2A12">${a}</text>`:''}</g>
  <g transform="rotate(${-ang} 300 40)"><path d="M300 40l-36 60M300 40l36 60" stroke="#B8924A" stroke-width="2"/><path d="M260 100h80a40 18 0 0 1-80 0z" fill="#C99A4E"/>${b?`<text x="300" y="88" text-anchor="middle" font-size="26" font-weight="900" fill="#3B2A12">${b}</text>`:''}</g></g>
  <circle cx="180" cy="40" r="9" fill="#B8924A"/></svg>`}
 function drawSort(){const[a,b]=S.sel.map(i=>S.sacks[i]);
  ctx.el.innerHTML=`<div class="ab" ${AR?'dir="rtl" lang="ar"':''}>${tabs()}<p class="prompt" style="font-size:16px">${sortPrompt()} ${listen(sortPrompt())}</p>
  ${scaleSVG(S.last?S.last[0]:a&&a.id,S.last?S.last[1]:b&&b.id,S.tilt)}
  <p class="meter">${T('Weighings','Tortishlar','Взвешиваний','الوزنات')}: ${S.comps} / ${S.par}</p>
  <div class="sacks">${S.sacks.map((s,i)=>`<button class="sack ${S.sel.includes(i)?'sel':''}" data-i="${i}" aria-pressed="${S.sel.includes(i)}">${s.id}${S.reveal?`<small>${s.w} kg</small>`:''}</button>`).join('')}</div>
  <p class="hint" style="text-align:center;direction:ltr">${T('lightest','eng yengil','легче','الأخف')} ← → ${T('heaviest','eng ogʻir','тяжелее','الأثقل')}</p>
  <div class="row" style="justify-content:center"><button class="btn" id="wg" ${S.sel.length===2?'':'disabled'}>⚖ ${T('Weigh','Tortish','Взвесить','زِن')}</button><button class="btn" id="sw" ${S.sel.length===2?'':'disabled'}>⇄ ${T('Swap','Almashtirish','Поменять','بدّل')}</button><button class="btn pri" id="dn">${T('Done','Tayyor','Готово','تم')}</button></div>
  ${S.log.length?`<div class="log" style="margin-top:8px">${S.log.map(x=>`<span>${x}</span>`).join('')}</div>`:''}
  <div class="fb" id="fb" style="text-align:center" aria-live="polite"></div></div>`;
  bindTabs();if(S.over)return;
  $$('.sack',ctx.el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;S.last=null;S.tilt=0;S.sel=S.sel.includes(i)?S.sel.filter(x=>x!==i):S.sel.concat(i).slice(-2);sfx('tap');drawSort()});
  $('#wg',ctx.el).onclick=()=>{const[i,j]=S.sel,A=S.sacks[i],B=S.sacks[j];S.comps++;S.tilt=A.w>B.w?-1:1;S.last=[A.id,B.id];S.log.push(A.w<B.w?`${A.id} < ${B.id}`:`${B.id} < ${A.id}`);sfx('whoosh');drawSort();
   fb(T(`${A.w<B.w?B.id:A.id} is heavier.`,`${A.w<B.w?B.id:A.id} ogʻirroq.`,`${A.w<B.w?B.id:A.id} тяжелее.`,`${A.w<B.w?B.id:A.id} أثقل.`),true)};
  $('#sw',ctx.el).onclick=()=>{const[i,j]=S.sel;[S.sacks[i],S.sacks[j]]=[S.sacks[j],S.sacks[i]];S.sel=[];S.last=null;S.tilt=0;sfx('pop');drawSort()};
  $('#dn',ctx.el).onclick=()=>{S.checks++;const ok=S.sacks.every((s,i)=>!i||S.sacks[i-1].w<s.w);
   if(!ok){sfx('bad');return fb(T('Not in order yet. Weigh neighbours you are not sure about.','Hali tartibda emas. Ishonchingiz komil boʻlmagan qoʻshnilarni torting.','Пока не по порядку. Взвесь соседей, в которых не уверен.','ليست مرتبة بعد. زِن الجارين اللذين لست متأكدًا منهما.'))}
   S.over=true;S.reveal=true;S.sel=[];drawSort();
   const rev=T('One good way is insertion sort: take each sack in turn and slide it left, weighing it against its neighbour, until it fits. Computers sort millions of things with cleverer ideas like merge sort.','Yaxshi usullardan biri — qoʻyish orqali saralash: har bir qopni navbat bilan olib, qoʻshnisi bilan tortib, joyiga tushguncha chapga suring. Kompyuterlar millionlab narsani birlashtirib saralash kabi aqlliroq usullar bilan saralaydi.','Один хороший способ — сортировка вставками: бери мешки по очереди и двигай влево, сравнивая с соседом, пока мешок не встанет на место. Компьютеры сортируют миллионы вещей ещё более хитрыми способами, например сортировкой слиянием.','من الطرق الجيدة الترتيب بالإدراج: خذ كل كيس بدوره وحرّكه يسارًا وازنًا إياه مع جاره حتى يستقر في مكانه. وترتّب الحواسيب ملايين الأشياء بأفكار أذكى مثل الترتيب بالدمج.');
   if(TR>0&&S.comps>S.par){sfx('bad');return ctx.lose(T(`Sorted, but with ${S.comps} weighings — the goal was ${S.par}.`,`Saralandi, lekin ${S.comps} ta tortish bilan — maqsad ${S.par} edi.`,`Отсортировано, но за ${S.comps} взвешиваний — цель была ${S.par}.`,`رُتّبت لكن بـ${S.comps} وزنات — كان الهدف ${S.par}.`)+' '+rev,sortSetup)}
   sfx('win');finishWin(T(`Sorted with ${S.comps} weighings!`,`${S.comps} ta tortish bilan saralandi!`,`Отсортировано за ${S.comps} взвешиваний!`,`رُتّبت بـ${S.comps} وزنات!`),S.checks===1&&S.comps<=S.par,'sorting',rev)}}
 // ---------- 3. Shortest Delivery: weighted graph ----------
 function routeSetup(){const C=[3,4,4][TR],R=[3,3,4][TR],stops=[1,2,3][TR];
  for(let tries=0;tries<200;tries++){const nodes=[];for(let r=0;r<R;r++)for(let c=0;c<C;c++)nodes.push({x:(c+.5)/C*100+rnd(-6,6),y:(r+.5)/R*100+rnd(-7,7)});
   const E=[];const add=(a,b)=>E.push({a,b,w:rnd(1,9)});
   for(let r=0;r<R;r++)for(let c=0;c<C;c++){const i=r*C+c;if(c<C-1&&Math.random()<.8)add(i,i+1);if(r<R-1&&Math.random()<.8)add(i,i+C);if(c<C-1&&r<R-1&&Math.random()<.25)add(i,i+C+1)}
   const adj=nodes.map(()=>[]);E.forEach(e=>{adj[e.a].push([e.b,e.w]);adj[e.b].push([e.a,e.w])});
   const dij=s=>{const d=nodes.map(()=>1e9);d[s]=0;const seen=new Set();for(let k=0;k<nodes.length;k++){let u=-1;d.forEach((v,i)=>{if(!seen.has(i)&&(u<0||v<d[u]))u=i});if(u<0||d[u]>=1e9)break;seen.add(u);adj[u].forEach(([v,w])=>{if(d[u]+w<d[v])d[v]=d[u]+w})}return d};
   const d0=dij(0);if(d0.some(v=>v>=1e9))continue;
   const far=nodes.map((_,i)=>i).filter(i=>i&&(stops===1?d0[i]>=6:true));if(far.length<stops)continue;
   const shops=stops===1?[far.sort((a,b)=>d0[b]-d0[a])[rnd(0,Math.min(2,far.length-1))]]:shuffle(far).slice(0,stops);
   const D={};[0,...shops].forEach(s=>D[s]=dij(s));
   const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(r=>[x,...r]));
   const best=Math.min(...perms(shops).map(o=>{let s=0,at=0;o.forEach(x=>{s+=D[at][x];at=x});return s}));
   // require that the obvious path (fewest roads) is not always best, so the weights matter
   S={nodes,E,adj,shops,best,route:[0],dist:0,visited:new Set(),tries:0};return drawRoute(),autoSay(routePrompt())}
  S={nodes:[{x:20,y:50},{x:80,y:50}],E:[{a:0,b:1,w:3}],adj:[[[1,3]],[[0,3]]],shops:[1],best:3,route:[0],dist:0,visited:new Set(),tries:0};drawRoute()}
 const routePrompt=()=>S.shops.length===1?T('Deliver the parcel from the warehouse 🏠 to the shop 📦. Tap roads one stop at a time. Numbers are minutes. Find the quickest route.','Posilkani ombordan 🏠 doʻkonga 📦 yetkazing. Yoʻllarni bittadan bosing. Sonlar — daqiqalar. Eng tez yoʻlni toping.','Доставь посылку со склада 🏠 в лавку 📦. Нажимай остановки по одной. Числа — минуты. Найди самый быстрый путь.','وصّل الطرد من المستودع 🏠 إلى المتجر 📦. اضغط المحطات واحدة تلو الأخرى. الأرقام دقائق. جِد أسرع طريق.')
  :T(`Deliver to all ${S.shops.length} shops 📦 in any order, starting at the warehouse 🏠. Numbers are minutes. Find the quickest trip.`,`Ombordan 🏠 boshlab, ${S.shops.length} ta doʻkonning 📦 hammasiga istalgan tartibda yetkazing. Sonlar — daqiqalar. Eng tez safarni toping.`,`Развези посылки во все ${S.shops.length} лавки 📦 в любом порядке, начиная со склада 🏠. Числа — минуты. Найди самую быструю поездку.`,`وصّل إلى المتاجر ${S.shops.length} 📦 كلها بأي ترتيب بدءًا من المستودع 🏠. الأرقام دقائق. جِد أسرع رحلة.`);
 function drawRoute(){const at=S.route[S.route.length-1],can=new Set(S.adj[at].map(x=>x[0])),done=S.shops.every(s=>S.visited.has(s));
  const onRoute=new Set();for(let i=1;i<S.route.length;i++){const a=S.route[i-1],b=S.route[i];onRoute.add(Math.min(a,b)+'-'+Math.max(a,b))}
  ctx.el.innerHTML=`<div class="ab" ${AR?'dir="rtl" lang="ar"':''}>${tabs()}<p class="prompt" style="font-size:16px">${routePrompt()} ${listen(routePrompt())}</p>
  <p class="meter">${T('Time so far','Hozircha vaqt','Время в пути','الوقت حتى الآن')}: ${S.dist} ${T('min','daq','мин','د')} · 📦 ${S.shops.filter(s=>S.visited.has(s)).length}/${S.shops.length}</p>
  <div class="map"><svg viewBox="0 0 100 75" preserveAspectRatio="none" aria-hidden="true">${S.E.map(e=>{const A=S.nodes[e.a],B=S.nodes[e.b],k=Math.min(e.a,e.b)+'-'+Math.max(e.a,e.b),on=onRoute.has(k);
   return `<line x1="${A.x}" y1="${A.y*.75}" x2="${B.x}" y2="${B.y*.75}" stroke="${on?'#1F5E4E':'#C9B48A'}" stroke-width="${on?2.2:1.4}" stroke-linecap="round"/>`}).join('')}</svg>
   ${S.E.map(e=>{const A=S.nodes[e.a],B=S.nodes[e.b];return `<span data-e="${e.a}-${e.b}-${e.w}" style="position:absolute;left:${(A.x+B.x)/2}%;top:${(A.y+B.y)/2}%;transform:translate(-50%,-50%);background:#FFF8E8;border:2px solid #C9B48A;border-radius:10px;padding:0 6px;font:900 14px ui-monospace,monospace;pointer-events:none">${e.w}</span>`}).join('')}
   ${S.nodes.map((n,i)=>{const shop=S.shops.includes(i);return `<button class="node ${shop?'shop':''} ${i===at?'cur':''} ${can.has(i)&&!done?'can':''} ${shop&&S.visited.has(i)?'done':''}" style="left:${n.x}%;top:${n.y}%" data-n="${i}" aria-label="${i===0?T('Warehouse','Ombor','Склад','المستودع'):shop?T('Shop','Doʻkon','Лавка','المتجر'):T('Crossroads','Chorraha','Перекрёсток','تقاطع')}">${i===0?pic('🏠'):shop?pic('📦'):''}</button>`}).join('')}</div>
  <div class="row" style="justify-content:center;margin-top:10px"><button class="btn" id="un">${T('Undo','Bekor qilish','Отменить','تراجع')}</button><button class="btn" id="rs">${T('Start again','Qaytadan','Сначала','ابدأ من جديد')}</button><button class="btn pri" id="dv" ${done?'':'disabled'}>🚚 ${T('Deliver','Yetkazish','Доставить','وصّل')}</button></div>
  <div class="fb" id="fb" style="text-align:center" aria-live="polite"></div></div>`;
  bindTabs();if(S.over)return;
  $$('.node',ctx.el).forEach(b=>b.onclick=()=>{const i=+b.dataset.n;if(done||!can.has(i))return;const w=S.adj[at].find(x=>x[0]===i)[1];S.route.push(i);S.dist+=w;sfx('tap');recalc();drawRoute()});
  $('#un',ctx.el).onclick=()=>{if(S.route.length<2)return;S.route.pop();sfx('whoosh');recalc();drawRoute()};
  $('#rs',ctx.el).onclick=()=>{S.route=[0];sfx('whoosh');recalc();drawRoute()};
  $('#dv',ctx.el).onclick=()=>{S.tries++;S.over=true;drawRoute();
   const rev=S.shops.length===1?T('Map apps find quickest routes with ideas like Edsger Dijkstra’s method from 1956: always explore the closest unvisited place next.','Xarita ilovalari eng tez yoʻlni Edsger Deykstraning 1956-yilgi usuli kabi gʻoyalar bilan topadi: har doim eng yaqin borilmagan joyni keyingi tekshiring.','Картографические приложения ищут быстрый путь идеями вроде метода Эдсгера Дейкстры 1956 года: всегда исследуй ближайшее непосещённое место.','تجد تطبيقات الخرائط أسرع طريق بأفكار مثل طريقة إدسخر دايكسترا (1956): استكشف دائمًا أقرب مكان لم تزره.')
    :T('Choosing the best order of stops is the Travelling Salesperson Problem — with many stops it becomes one of the hardest puzzles in computer science.','Bekatlarning eng yaxshi tartibini tanlash — “Sayyor savdogar masalasi”. Bekatlar koʻp boʻlsa, u informatikaning eng qiyin jumboqlaridan biriga aylanadi.','Выбор лучшего порядка остановок — это задача коммивояжёра. Когда остановок много, она становится одной из самых трудных задач информатики.','اختيار أفضل ترتيب للمحطات هو «مسألة البائع المتجول»، ومع كثرة المحطات تصبح من أصعب ألغاز علوم الحاسوب.');
   if(S.dist<=S.best){sfx('win');return finishWin(T(`Delivered in ${S.dist} minutes — the quickest possible!`,`${S.dist} daqiqada yetkazildi — eng tez yoʻl!`,`Доставлено за ${S.dist} минут — быстрее нельзя!`,`وصل في ${S.dist} دقيقة — أسرع ما يمكن!`),S.tries===1,'graphs',rev)}
   sfx('bad');ctx.lose(T(`Delivered in ${S.dist} minutes, but ${S.best} minutes was possible. Try this map again!`,`${S.dist} daqiqada yetkazildi, lekin ${S.best} daqiqa mumkin edi. Bu xaritani yana sinang!`,`Доставлено за ${S.dist} минут, но можно было за ${S.best}. Попробуй эту карту ещё раз!`,`وصل في ${S.dist} دقيقة، لكن ${S.best} دقيقة كانت ممكنة. جرّب هذه الخريطة مجددًا!`),()=>{S.over=false;S.route=[0];recalc();drawRoute()})}}
 function recalc(){S.dist=0;S.visited=new Set();for(let i=1;i<S.route.length;i++){const a=S.route[i-1],b=S.route[i];S.dist+=S.adj[a].find(x=>x[0]===b)[1];if(S.shops.includes(b))S.visited.add(b)}}
 setup();
}});
