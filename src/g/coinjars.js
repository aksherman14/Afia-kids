// ---------- Coin Jars (Money, 3–6): sort and count coins into the Spend, Save and Give jars ----------
// Coins are drawn in SVG (value + simple pattern, no faces, no portraits). Always "jar" (never a pig or "piggy").
// No reading needed: jars have colour + icon, numbers are spoken. No interest, no chance: every coin is placed by the child.
const CJ_COINS={1:{c:['#E1A06B','#B8682F','#8E4E24'],r:.82,rim:0,n:{en:'a penny, 1 cent',uz:'1 sent',ru:'1 цент',ar:'سنت واحد'}},
 5:{c:['#F1F3F4','#B9BEC3','#8A9096'],r:.9,rim:0,n:{en:'a nickel, 5 cents',uz:'5 sent',ru:'5 центов',ar:'خمسة سنتات'}},
 10:{c:['#F4F5F6','#C3C8CC','#8F959B'],r:.74,rim:1,n:{en:'a dime, 10 cents',uz:'10 sent',ru:'10 центов',ar:'عشرة سنتات'}},
 25:{c:['#F4F5F6','#BCC1C6','#868C92'],r:1,rim:1,n:{en:'a quarter, 25 cents',uz:'25 sent',ru:'25 центов',ar:'خمسة وعشرون سنتًا'}}};
const CJ_JARS=[{id:'spend',col:'#E8893A',n:{en:'Spend jar',uz:'Sarflash bankasi',ru:'Банка «Тратить»',ar:'جرّة الإنفاق'},
  ic:'<path d="M8 13h24l-3 15H11z" fill="#fff"/><path d="M13 13l4-7M27 13l-4-7" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M14 18v6M20 18v6M26 18v6" stroke="#E8893A" stroke-width="2"/>'},
 {id:'save',col:'#3D7CC9',n:{en:'Save jar',uz:'Jamgʻarish bankasi',ru:'Банка «Копить»',ar:'جرّة الادّخار'},
  ic:'<rect x="10" y="17" width="20" height="14" rx="3" fill="#fff"/><path d="M14 17v-4a6 6 0 0 1 12 0v4" fill="none" stroke="#fff" stroke-width="3"/><circle cx="20" cy="24" r="2.4" fill="#3D7CC9"/>'},
 {id:'give',col:'#3F9A5A',n:{en:'Give jar',uz:'Ehson bankasi',ru:'Банка «Дарить»',ar:'جرّة العطاء'},
  ic:'<path d="M20 31C9 24 7 18 10 13s9-4 10 1c1-5 7-6 10-1s1 11-10 18z" fill="#fff"/>'}];
function coinjars_svg(v,ghost){const k=CJ_COINS[v],id='cjg'+v;
 return `<svg viewBox="0 0 100 100" class="cjc" aria-hidden="true"${ghost?' style="opacity:.4"':''}><defs><radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${k.c[0]}"/><stop offset=".7" stop-color="${k.c[1]}"/><stop offset="1" stop-color="${k.c[2]}"/></radialGradient></defs>
 <circle cx="50" cy="50" r="47" fill="url(#${id})" stroke="${k.c[2]}" stroke-width="3"${k.rim?' stroke-dasharray="2.2 2.2"':''}/>
 <circle cx="50" cy="50" r="38" fill="none" stroke="${k.c[2]}" stroke-width="2" opacity=".55"/>
 ${v===25?'<path d="M50 18l6 14 14-6-6 14 14 6-14 6 6 14-14-6-6 14-6-14-14 6 6-14-14-6 14-6-6-14 14 6z" fill="none" stroke="'+k.c[2]+'" stroke-width="1.6" opacity=".45"/>':v===10?'<path d="M30 74q20 8 40 0M34 70q-6-6-4-12M66 70q6-6 4-12" fill="none" stroke="'+k.c[2]+'" stroke-width="2" opacity=".5"/>':''}
 <text x="50" y="${v>=10?60:62}" text-anchor="middle" font-family="Nunito Sans,Arial,sans-serif" font-weight="900" font-size="${v>=10?34:40}" fill="${v===1?'#5A2E12':'#454B50'}">${v}<tspan font-size="18" dy="-12">¢</tspan></text></svg>`}

G('coinjars',{title:'Coin Jars',subj:'Money',ages:[3,6],
 desc:'Sort coins into the Spend, Save and Give jars, then count by 1s, 5s and 10s to fill each jar.',
 t4:{en:'Coin Jars',uz:'Tanga bankalari',ru:'Банки для монет',ar:'جِرار العملات'},
 d4:{en:'Sort coins into the Spend, Save and Give jars, then count by 1s, 5s and 10s to fill each jar.',uz:'Tangalarni Sarflash, Jamgʻarish va Ehson bankalariga ajrat, keyin 1, 5 va 10 lab sanab har bir bankani toʻldir.',ru:'Разложи монеты по банкам «Тратить», «Копить» и «Дарить», а потом считай по 1, 5 и 10, чтобы наполнить каждую банку.',ar:'وزّع العملات على جرار الإنفاق والادّخار والعطاء، ثم عُدّ بالآحاد والخمسات والعشرات لتملأ كل جرّة.'},
 run(ctx){
 css('cjcss',`.cj-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.cj-top .prompt{margin:2px 0 8px}
 .cj-jars{display:flex;justify-content:center;gap:clamp(6px,2vw,18px);margin:4px auto 10px}
 .cj-jar{position:relative;width:var(--jw);flex:none;display:flex;flex-direction:column;align-items:center;gap:4px;border:0;background:none;padding:0;color:inherit}
 .cj-glass{position:relative;width:100%;aspect-ratio:100/124}
 .cj-glass>svg{position:absolute;inset:0;width:100%;height:100%}
 .cj-in{position:absolute;left:12%;right:12%;bottom:6%;top:26%;display:flex;flex-wrap:wrap-reverse;align-content:flex-start;justify-content:center;gap:2px;overflow:hidden}
 .cj-in .cjm{width:calc(var(--jw)*.25);height:calc(var(--jw)*.25);border:0;background:none;padding:0;display:grid;place-items:center}
 .cj-in .cjm .cjc{width:100%;height:100%}.cj-in.cjbig{top:30%;align-content:center;gap:4px}.cj-in.cjbig .cjm{width:calc(var(--jw)*.36);height:calc(var(--jw)*.36)}.cj-in .cjm.gh{border-radius:50%;outline:2px dashed #9DBBCB;outline-offset:-1px}.cj-in .cjm.fix{pointer-events:none}
 .cj-tag{position:absolute;top:2%;left:50%;transform:translateX(-50%);min-width:56%;padding:2px 8px;border-radius:12px;color:#fff;font-weight:900;font-size:clamp(15px,3.6vw,20px);text-align:center;white-space:nowrap}
 .cj-tot{min-width:60%;padding:1px 10px;border-radius:14px;background:var(--card);box-shadow:inset 0 0 0 2px var(--line);text-align:center;font-weight:900;font-size:clamp(16px,3.8vw,21px);color:var(--ink)}
 .cj-tot.ok{color:var(--ok);box-shadow:inset 0 0 0 2px var(--ok)}.cj-tot.over{color:var(--bad);box-shadow:inset 0 0 0 2px var(--bad)}
 .cj-lab{display:flex;align-items:center;gap:4px;font-weight:800;font-size:clamp(12px,3vw,15px);text-align:center;line-height:1.1}.cj-lab svg{width:26px;height:26px;flex:none;border-radius:50%}
 .cj-jar.sel .cj-glass{filter:drop-shadow(0 0 8px #E0A526)}.cj-jar.full .cj-glass{filter:drop-shadow(0 0 7px var(--ok))}
 .cj-jar.bump{animation:cjBump .4s}@keyframes cjBump{30%{transform:translateX(-6px)}60%{transform:translateX(6px)}}
 .cj-tray{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;padding:10px;border-radius:20px;background:color-mix(in srgb,var(--soft) 60%,transparent);min-height:96px}
 .cj-coin{width:var(--cd);height:var(--cd);min-width:72px;min-height:72px;border:0;background:none;padding:0;display:grid;place-items:center;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;border-radius:50%;transition:transform .15s}
 .cj-coin .cjc{pointer-events:none;filter:drop-shadow(0 3px 2px rgb(0 0 0/.25))}
 .cj-coin.sel{transform:translateY(-8px) scale(1.08)}.cj-coin.sel .cjc{filter:drop-shadow(0 0 6px #E0A526)}
 .cj-coin.drag{position:fixed;z-index:60;transition:none;cursor:grabbing}
 .cj-say{text-align:center;font-weight:800;min-height:1.4em;margin:8px 0 0;font-size:clamp(16px,2.6vw,20px)}
 @media (prefers-reduced-motion:reduce){.cj-jar.bump{animation:none}}`);
 const p=ctx.p,lg=curLang(),age=+p.age||5,pre=isPreReader(p),T=L4;
 // 0: fill the coin outlines (pennies) · 1: match the coin type · 2: count pennies to a number · 3: count by 5s and 10s · 4: jar goal (some already inside, add the rest)
 let t=tier(ctx,5);if(age<=3)t=Math.min(t,2);
 let jars,tray,sel=null,miss=0,busy=false;
 const cents=v=>T({en:v===1?'1 cent':v+' cents',uz:v+' sent',ru:v+' '+(v%10===1&&v%100!==11?'цент':[2,3,4].includes(v%10)&&![12,13,14].includes(v%100)?'цента':'центов'),ar:v+' '+(v===1?'سنت':v<=10?'سنتات':'سنتًا')});
 const total=j=>j.fix.concat(j.coins).reduce((a,b)=>a+b,0);
 const split=(amt,types)=>{const out=[];let r=amt;const ts=[...types].sort((a,b)=>b-a);while(r>0){const ok=ts.filter(v=>v<=r);const v=ok.length>1&&Math.random()<.35?ok[1]:ok[0];out.push(v);r-=v}return out};
 function setup(){miss=0;sel=null;tray=[];
  const lvIn=((ctx.lvl||1)-1)%6;// a little bigger inside each step
  jars=CJ_JARS.map(J=>({...J,coins:[],fix:[],need:null,target:0}));
  if(t===0){jars.forEach(j=>{const n=rnd(1,age<=3?2:3);j.need=Array(n).fill(1);j.target=n;tray.push(...j.need)})}
  else if(t===1){const types=shuffle(age>=5?[1,5,10,25]:[1,5,10]).slice(0,3);jars.forEach((j,i)=>{const n=rnd(1,age<=3?2:3);j.need=Array(n).fill(types[i]);j.target=n*types[i];tray.push(...j.need)})}
  else if(t===2){const mx=Math.min(10,4+lvIn);jars.forEach(j=>{j.target=rnd(1,mx);tray.push(...Array(j.target).fill(1))});tray.push(1,1)}
  else if(t===3){const mx=Math.min(50,20+lvIn*5);jars.forEach(j=>{j.target=5*rnd(1,mx/5);tray.push(...split(j.target,[10,5]))});tray.push(5,10)}
  else{const types=age>=6?[25,10,5,1]:[10,5,1];jars.forEach(j=>{j.fix=split(rnd(2,12),[10,5,1]);const add=rnd(3,age>=6?30:15);j.target=total(j)+add;tray.push(...split(add,types))});tray.push(1,5,10)}
  tray=shuffle(tray).map((v,i)=>({v,id:i}));
  draw();autoSay(prompt(),lg)}
 const prompt=()=>t===0?T({en:'Put a coin in every empty circle. Some to spend, some to save, some to give!',uz:'Har bir boʻsh doiraga tanga qoʻy. Bir qismi sarflash, bir qismi jamgʻarish, bir qismi ehson uchun!',ru:'Положи монету в каждый пустой кружок. Немного тратить, немного копить, немного дарить!',ar:'ضع عملة في كل دائرة فارغة. بعضها للإنفاق، وبعضها للادّخار، وبعضها للعطاء!'})
  :t===1?T({en:'Put each coin in the jar that shows the same coin.',uz:'Har bir tangani xuddi shunday tanga koʻrsatilgan bankaga sol.',ru:'Положи каждую монету в банку с такой же монетой.',ar:'ضع كل عملة في الجرّة التي تُظهر العملة نفسها.'})
  :t===4?T({en:'Some coins are already in the jars. Add coins to reach each number.',uz:'Bankalarda allaqachon tangalar bor. Har bir songa yetguncha tanga qoʻsh.',ru:'В банках уже есть монеты. Добавь монеты до нужного числа.',ar:'في الجرار عملات من قبل. أضف عملات حتى تصل إلى كل رقم.'})
  :T({en:'Fill each jar with the number of cents on its lid.',uz:'Har bir bankani qopqogʻidagi sentga yetguncha toʻldir.',ru:'Наполни каждую банку: столько центов, сколько на крышке.',ar:'املأ كل جرّة بعدد السنتات المكتوب على غطائها.'});
 function jarSvg(J){return `<svg viewBox="0 0 100 124" aria-hidden="true"><rect x="22" y="6" width="56" height="16" rx="5" fill="${J.col}"/><rect x="26" y="20" width="48" height="8" rx="2" fill="${J.col}" opacity=".75"/>
  <path d="M24 28h52q4 0 6 6 8 12 8 30v44q0 12-12 12H22q-12 0-12-12V64q0-18 8-30 2-6 6-6z" fill="rgba(214,236,246,.55)" stroke="#9DBBCB" stroke-width="3"/>
  <path d="M20 46q-3 14-3 28" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/></svg>`}
 function draw(){const W=Math.min(((e=>{const c=getComputedStyle(e);return e.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)})(ctx.el)||360),760);const jw=Math.floor(Math.min(170,(W-24)/3));const cd=Math.max(72,Math.min(pre?92:84,Math.floor((W-40)/5)));
  ctx.el.style.setProperty('--jw',jw+'px');ctx.el.style.setProperty('--cd',cd+'px');const pr=prompt();
  ctx.el.innerHTML=`<div class="cj-top"><p class="prompt">${esc(pr)}</p>${sayBtn(pr,lg,T({en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'}))}</div>
  <div class="cj-jars"${lg==='ar'?' dir="ltr"':''}>${jars.map((j,i)=>{const tot=total(j);const st=j.need?'':tot===j.target?'ok':tot>j.target?'over':'';
   const inner=j.need?j.need.map((v,k)=>k<j.coins.length?`<button class="cjm" data-out="${i}:${k}" aria-label="${esc(T(CJ_COINS[v].n))}">${coinjars_svg(v)}</button>`:`<span class="cjm gh">${coinjars_svg(v,1)}</span>`).join('')
    :j.fix.map(v=>`<span class="cjm fix">${coinjars_svg(v)}</span>`).join('')+j.coins.map((v,k)=>`<button class="cjm" data-out="${i}:${k}" aria-label="${esc(T(CJ_COINS[v].n))}">${coinjars_svg(v)}</button>`).join('');
   return `<div data-need="${j.need?j.need.slice(j.coins.length).join(','):j.target-tot}" class="cj-jar ${(j.need?j.coins.length===j.need.length:tot===j.target)?'full':''}" data-j="${i}" role="button" tabindex="0" aria-label="${esc(T(j.n))}">
    <div class="cj-glass">${jarSvg(j)}${j.need?'':`<span class="cj-tag" style="background:${j.col}">${j.target}¢</span>`}<div class="cj-in ${j.need?'cjbig':''}">${inner}</div></div>${j.need?'':`<span class="cj-tot ${st}">${tot}¢</span>`}
    <span class="cj-lab"${langAttr(lg)}><svg viewBox="0 0 40 40" style="background:${j.col}">${j.ic}</svg>${esc(T(j.n))}</span></div>`}).join('')}</div>
  <div class="cj-tray" id="cjtray">${tray.map(c=>`<button class="cj-coin ${sel===c.id?'sel':''}" data-c="${c.id}" data-v="${c.v}" aria-label="${esc(T(CJ_COINS[c.v].n))}">${coinjars_svg(c.v)}</button>`).join('')}</div>
  <p class="cj-say" id="cjsay"${langAttr(lg)}></p>
  <p class="hint" style="text-align:center">${esc(T({en:'Tap a coin, then tap a jar — or drag the coin. Tap a coin in a jar to take it out.',uz:'Tangaga bos, keyin bankaga bos yoki tangani sudra. Tangani chiqarish uchun bankadagi tangaga bos.',ru:'Нажми на монету, потом на банку — или перетащи монету. Нажми на монету в банке, чтобы вынуть её.',ar:'اضغط على عملة ثم على جرّة، أو اسحب العملة. اضغط على عملة داخل الجرّة لإخراجها.'}))}</p>`;
  $$('.cj-coin',ctx.el).forEach(bindCoin);
  $$('.cj-jar',ctx.el).forEach(b=>{b.onclick=e=>{if(e.target.closest('[data-out]'))return;if(sel!=null)drop(sel,+b.dataset.j);else say(T(jars[+b.dataset.j].n),lg)};b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.onclick(e)}}});
  $$('[data-out]',ctx.el).forEach(b=>b.onclick=e=>{e.stopPropagation();if(busy)return;const[i,k]=b.dataset.out.split(':').map(Number);const v=jars[i].coins.splice(k,1)[0];tray.push({v,id:Date.now()+Math.random()});sfx('tap');draw();if(!jars[i].need)say(cents(total(jars[i])),lg)})}
 const msg=(m)=>{const s=$('#cjsay',ctx.el);if(s)s.textContent=m;say(m,lg)};
 function drop(cid,ji){if(busy)return;const c=tray.find(x=>x.id===cid);if(!c)return;const j=jars[ji];sel=null;
  if(j.need){if(j.coins.length>=j.need.length){miss++;bump(ji);msg(T({en:'This jar is full. Try another jar.',uz:'Bu banka toʻla. Boshqa bankani sinab koʻr.',ru:'Эта банка полная. Попробуй другую.',ar:'هذه الجرّة ممتلئة. جرّب جرّة أخرى.'}));return}
   if(j.need[j.coins.length]!==c.v){miss++;bump(ji);msg(T({en:'Look for the jar with the same coin.',uz:'Xuddi shunday tangali bankani top.',ru:'Найди банку с такой же монетой.',ar:'ابحث عن الجرّة التي فيها العملة نفسها.'}));return}}
  tray=tray.filter(x=>x!==c);j.coins.push(c.v);sfx('pop');draw();
  const tot=total(j);
  if(!j.need){if(tot>j.target){miss++;msg(T({en:`Too much! ${cents(tot)}. Tap a coin in the jar to take it out.`,uz:`Koʻp boʻlib ketdi! ${cents(tot)}. Chiqarish uchun bankadagi tangaga bos.`,ru:`Слишком много! ${cents(tot)}. Нажми на монету в банке, чтобы вынуть её.`,ar:`أكثر من اللازم! ${cents(tot)}. اضغط على عملة في الجرّة لإخراجها.`}))}else msg(cents(tot))}
  else say(T(CJ_COINS[c.v].n),lg);
  check()}
 function bump(ji){sfx(pre?'tap':'bad');const b=$(`.cj-jar[data-j="${ji}"]`,ctx.el);if(b){b.classList.remove('bump');b.offsetWidth;b.classList.add('bump')}draw()}
 function check(){if(!jars.every(j=>j.need?j.coins.length===j.need.length:total(j)===j.target))return;busy=true;
  const m=T({en:'All the jars are ready! Some to spend, some to save, and some to give to help others.',uz:'Hamma bankalar tayyor! Bir qismi sarflash, bir qismi jamgʻarish, bir qismi boshqalarga yordam uchun ehson.',ru:'Все банки готовы! Немного тратить, немного копить и немного дарить, чтобы помогать другим.',ar:'كل الجرار جاهزة! بعضها للإنفاق، وبعضها للادّخار، وبعضها للعطاء لمساعدة الآخرين.'});
  setTimeout(()=>{busy=false;if(!ctx.el.isConnected)return;ctx.win(m,miss===0,setup,t<=1?'coin sorting':'counting money')},700)}
 function bindCoin(b){const id=+b.dataset.c;let sx=0,sy=0,moved=false,pid=null,ghost=null;
  b.onpointerdown=e=>{if(busy||ctx.busy||pid!==null)return;pid=e.pointerId;sx=e.clientX;sy=e.clientY;moved=false;try{b.setPointerCapture(pid)}catch(_){}};
  b.onpointermove=e=>{if(e.pointerId!==pid)return;if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)>8){moved=true;const r=b.getBoundingClientRect();ghost=b.cloneNode(true);ghost.classList.add('drag');ghost.style.width=r.width+'px';ghost.style.height=r.height+'px';document.body.appendChild(ghost);b.style.opacity='.3'}
   if(ghost){ghost.style.left=(e.clientX-ghost.offsetWidth/2)+'px';ghost.style.top=(e.clientY-ghost.offsetHeight/2)+'px'}};
  const up=e=>{if(e.pointerId!==pid)return;pid=null;if(ghost){ghost.remove();ghost=null;b.style.opacity=''}
   if(!moved){const c=tray.find(x=>x.id===id);sel=sel===id?null:id;sfx('tap');$$('.cj-coin',ctx.el).forEach(x=>x.classList.toggle('sel',+x.dataset.c===sel));if(c&&sel!=null)say(T(CJ_COINS[c.v].n),lg);return}
   const el=document.elementFromPoint(e.clientX,e.clientY);const jar=el&&el.closest&&el.closest('.cj-jar');if(jar&&ctx.el.contains(jar))drop(id,+jar.dataset.j)};
  b.onpointerup=up;b.onpointercancel=()=>{if(ghost){ghost.remove();ghost=null;b.style.opacity=''}pid=null}}
 const onR=()=>{if(!ctx.el.isConnected){removeEventListener('resize',onR);return}if(!busy&&jars)draw()};addEventListener('resize',onR);
 setup();
}});
