// ---------- Coin Jars (Money, 3–6): sort and count coins into the Spend, Save and Give jars ----------
// Coins are drawn in SVG (value + simple pattern, no faces, no portraits). Always "jar" (never a pig or "piggy").
// No reading needed: jars have colour + icon, numbers are spoken. No interest, no chance: every coin is placed by the child.
const CJ_COINS={1:{c:['#E1A06B','#B8682F','#8E4E24'],r:.82,rim:0,n:{en:'a penny, 1 cent',uz:'1 sent',ru:'1 цент',ar:'سنت واحد'}},
 5:{c:['#F1F3F4','#B9BEC3','#8A9096'],r:.9,rim:0,n:{en:'a nickel, 5 cents',uz:'5 sent',ru:'5 центов',ar:'خمسة سنتات'}},
 10:{c:['#F4F5F6','#C3C8CC','#8F959B'],r:.74,rim:1,n:{en:'a dime, 10 cents',uz:'10 sent',ru:'10 центов',ar:'عشرة سنتات'}},
 25:{c:['#F4F5F6','#BCC1C6','#868C92'],r:1,rim:1,n:{en:'a quarter, 25 cents',uz:'25 sent',ru:'25 центов',ar:'خمسة وعشرون سنتًا'}},
 100:{note:1,c:['#DCEBD6','#9CC09A','#4E7A4F'],n:{en:'a one-dollar note',uz:'1 dollarlik qogʻoz pul',ru:'купюра в 1 доллар',ar:'ورقة بدولار واحد'}},
 500:{note:1,c:['#E3E6F3','#A5ACD3','#545C93'],n:{en:'a five-dollar note',uz:'5 dollarlik qogʻoz pul',ru:'купюра в 5 долларов',ar:'ورقة بخمسة دولارات'}}};
// money as shown: 37¢ · $1 · $1.25
const cjFmt=v=>v<100?v+'¢':'$'+(v%100?(v/100).toFixed(2):v/100);
// price-tag items (object stickers only) and their names
const CJ_ITEMS=[['📖',{en:'book',uz:'kitob',ru:'книга',ar:'الكتاب'}],['🍎',{en:'apple',uz:'olma',ru:'яблоко',ar:'التفاحة'}],['🎈',{en:'balloon',uz:'shar',ru:'шарик',ar:'البالون'}],['🧃',{en:'juice',uz:'sharbat',ru:'сок',ar:'العصير'}],['🍞',{en:'bread',uz:'non',ru:'хлеб',ar:'الخبز'}],['✏',{en:'pencil',uz:'qalam',ru:'карандаш',ar:'القلم'}],['🪁',{en:'kite',uz:'varrak',ru:'воздушный змей',ar:'الطائرة الورقية'}],['⚽',{en:'ball',uz:'koptok',ru:'мяч',ar:'الكرة'}],['🍌',{en:'banana',uz:'banan',ru:'банан',ar:'الموزة'}],['🍯',{en:'honey',uz:'asal',ru:'мёд',ar:'العسل'}]];
const CJ_JARS=[{id:'spend',col:'#E8893A',n:{en:'Spend jar',uz:'Sarflash bankasi',ru:'Банка «Тратить»',ar:'جرّة الإنفاق'},
  ic:'<path d="M8 13h24l-3 15H11z" fill="#fff"/><path d="M13 13l4-7M27 13l-4-7" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M14 18v6M20 18v6M26 18v6" stroke="#E8893A" stroke-width="2"/>'},
 {id:'save',col:'#3D7CC9',n:{en:'Save jar',uz:'Jamgʻarish bankasi',ru:'Банка «Копить»',ar:'جرّة الادّخار'},
  ic:'<rect x="10" y="17" width="20" height="14" rx="3" fill="#fff"/><path d="M14 17v-4a6 6 0 0 1 12 0v4" fill="none" stroke="#fff" stroke-width="3"/><circle cx="20" cy="24" r="2.4" fill="#3D7CC9"/>'},
 {id:'give',col:'#3F9A5A',n:{en:'Give jar',uz:'Ehson bankasi',ru:'Банка «Дарить»',ar:'جرّة العطاء'},
  ic:'<path d="M20 31C9 24 7 18 10 13s9-4 10 1c1-5 7-6 10-1s1 11-10 18z" fill="#fff"/>'}];
function coinjars_svg(v,ghost){const k=CJ_COINS[v],id='cjg'+v;
 if(k.note)return `<svg viewBox="0 0 100 100" class="cjc" aria-hidden="true"${ghost?' style="opacity:.4"':''}><rect x="3" y="24" width="94" height="52" rx="6" fill="${k.c[0]}" stroke="${k.c[2]}" stroke-width="3"/><rect x="10" y="31" width="80" height="38" rx="4" fill="none" stroke="${k.c[1]}" stroke-width="2"/><circle cx="50" cy="50" r="13" fill="${k.c[1]}" opacity=".6"/><text x="50" y="58" text-anchor="middle" font-family="Nunito Sans,Arial,sans-serif" font-weight="900" font-size="24" fill="${k.c[2]}">$${v/100}</text></svg>`;
 return `<svg viewBox="0 0 100 100" class="cjc" aria-hidden="true"${ghost?' style="opacity:.4"':''}><defs><radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${k.c[0]}"/><stop offset=".7" stop-color="${k.c[1]}"/><stop offset="1" stop-color="${k.c[2]}"/></radialGradient></defs>
 <circle cx="50" cy="50" r="47" fill="url(#${id})" stroke="${k.c[2]}" stroke-width="3"${k.rim?' stroke-dasharray="2.2 2.2"':''}/>
 <circle cx="50" cy="50" r="38" fill="none" stroke="${k.c[2]}" stroke-width="2" opacity=".55"/>
 ${v===25?'<path d="M50 18l6 14 14-6-6 14 14 6-14 6 6 14-14-6-6 14-6-14-14 6 6-14-14-6 14-6-6-14 14 6z" fill="none" stroke="'+k.c[2]+'" stroke-width="1.6" opacity=".45"/>':v===10?'<path d="M30 74q20 8 40 0M34 70q-6-6-4-12M66 70q6-6 4-12" fill="none" stroke="'+k.c[2]+'" stroke-width="2" opacity=".5"/>':''}
 <text x="50" y="${v>=10?60:62}" text-anchor="middle" font-family="Nunito Sans,Arial,sans-serif" font-weight="900" font-size="${v>=10?34:40}" fill="${v===1?'#5A2E12':'#454B50'}">${v}<tspan font-size="18" dy="-12">¢</tspan></text></svg>`}

G('coinjars',{title:'Coin Jars',subj:'Money',ages:[3,6],
 desc:'Sort coins and notes into the Spend, Save and Give jars, count by 1s, 5s and 10s, pay a price, share fairly and compare jars.',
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
 .cj-tray{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;padding:10px;border-radius:20px;background:color-mix(in srgb,var(--soft) 60%,transparent);min-height:96px}.cj-tray[hidden]{display:none}
 .cj-coin{width:var(--cd);height:var(--cd);min-width:72px;min-height:72px;border:0;background:none;padding:0;display:grid;place-items:center;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;border-radius:50%;transition:transform .15s}
 .cj-coin .cjc{pointer-events:none;filter:drop-shadow(0 3px 2px rgb(0 0 0/.25))}
 .cj-coin.sel{transform:translateY(-8px) scale(1.08)}.cj-coin.sel .cjc{filter:drop-shadow(0 0 6px #E0A526)}
 .cj-coin.drag{position:fixed;z-index:60;transition:none;cursor:grabbing}
 .cj-item{display:flex;align-items:center;justify-content:center;gap:10px;margin:0 0 6px;font-size:54px}.cj-item img.pic{width:72px;height:72px}.cj-item b{font-size:28px;padding:2px 14px;border-radius:14px;background:#FFF1C9;box-shadow:inset 0 0 0 2px #E0A526}
 .cj-say{text-align:center;font-weight:800;min-height:1.4em;margin:8px 0 0;font-size:clamp(16px,2.6vw,20px)}
 @media (prefers-reduced-motion:reduce){.cj-jar.bump{animation:none}}`);
 const p=ctx.p,lg=curLang(),age=+p.age||5,pre=isPreReader(p),T=L4;
 // 0: fill the coin outlines (pennies) · 1: match the coin type · 2: count pennies to a number · 3: count by 5s and 10s · 4: jar goal (some already inside, add the rest)
 let t=tier(ctx,5);if(age<=3)t=Math.min(t,2);
 let jars,tray,sel=null,miss=0,busy=false,kind='sort',item=null,cmpMore=true,shown=false;
 // owner fix: more variations, rotating each round — sort · count · jar goal · pay a price · fair share · compare jars · Give-jar goal (coins 1/5/10/25¢ and $1/$5 notes)
 const KINDS=[['sort','compare'],['sort','share','compare'],['count','share','price','compare'],['count','price','share','give','compare'],['goal','price','give','share','compare']];
 const cents=v=>{if(v<100)return cents0(v);const d=Math.floor(v/100),c=v%100;const ds=T({en:d===1?'1 dollar':d+' dollars',uz:d+' dollar',ru:d+' '+(d%10===1&&d%100!==11?'доллар':[2,3,4].includes(d%10)&&![12,13,14].includes(d%100)?'доллара':'долларов'),ar:d+' '+(d===1?'دولار':d<=10?'دولارات':'دولارًا')});return c?ds+(lg==='en'?' and ':lg==='ru'?' и ':lg==='ar'?' و':' ')+cents0(c):ds};
 const cents0=v=>T({en:v===1?'1 cent':v+' cents',uz:v+' sent',ru:v+' '+(v%10===1&&v%100!==11?'цент':[2,3,4].includes(v%10)&&![12,13,14].includes(v%100)?'цента':'центов'),ar:v+' '+(v===1?'سنت':v<=10?'سنتات':'سنتًا')});
 const total=j=>j.fix.concat(j.coins).reduce((a,b)=>a+b,0);
 const split=(amt,types)=>{const out=[];let r=amt;const ts=[...types].sort((a,b)=>b-a);while(r>0){const ok=ts.filter(v=>v<=r);const v=ok.length>1&&Math.random()<.35?ok[1]:ok[0];out.push(v);r-=v}return out};
 function setup(){miss=0;sel=null;tray=[];shown=false;
  const lvIn=((ctx.lvl||1)-1)%6;// a little bigger inside each step
  jars=CJ_JARS.map(J=>({...J,coins:[],fix:[],need:null,target:0}));
  const ks=KINDS[t];p.cjN=(p.cjN||0)+1;kind=age<=3&&t<=1&&p.cjN%3?'sort':ks[p.cjN%ks.length];
  if(kind==='price'){item=pick(CJ_ITEMS);const hi=t>=4&&age>=6?250:t>=3?(age>=6?120:60):age>=5?40:20;const price=rnd(Math.max(3,Math.ceil(hi/4)),hi);
   jars=[{...CJ_JARS[0],coins:[],fix:[],need:null,target:price}];const types=price>=100?[100,25,10,5,1]:age>=5?[25,10,5,1]:[10,5,1];tray.push(...split(price,types),types[1],types[2])}
  else if(kind==='give'){const big=t>=4&&age>=6;const goal=big?rnd(4,12)*25:rnd(4,10)*5;const j={...CJ_JARS[2],coins:[],fix:split(5*rnd(1,Math.max(1,Math.floor(goal/10))),[25,10,5]),need:null,target:goal};
   if(total(j)>=goal)j.fix=[5];jars=[j];tray.push(...split(goal-total(j),big?[100,25,10,5]:[25,10,5,1]),5,10)}
  else if(kind==='share'){const k=t<=1?2:pick([2,3]),unit=t>=3?pick([5,10]):1,each=rnd(2,t<=1?4:6);jars=CJ_JARS.slice(3-k).map(J=>({...J,coins:[],fix:[],need:null,target:null,share:true}));tray.push(...Array(each*k).fill(unit))}
  else if(kind==='compare'){cmpMore=t<3||Math.random()<.5;const vals=new Set();const mx=t<=1?10:t===2?30:75;while(vals.size<3)vals.add(rnd(2,mx));const vs=[...vals];
   jars=CJ_JARS.map((J,i)=>({...J,coins:[],fix:shuffle(split(vs[i],t<=1?[5,1]:[25,10,5,1])),need:null,target:null,cmp:true}))}
  else if(t===0){jars.forEach(j=>{const n=rnd(1,age<=3?2:3);j.need=Array(n).fill(1);j.target=n;tray.push(...j.need)})}
  else if(t===1){const types=shuffle(age>=5?[1,5,10,25]:[1,5,10]).slice(0,3);jars.forEach((j,i)=>{const n=rnd(1,age<=3?2:3);j.need=Array(n).fill(types[i]);j.target=n*types[i];tray.push(...j.need)})}
  else if(t===2){const mx=Math.min(10,4+lvIn);jars.forEach(j=>{j.target=rnd(1,mx);tray.push(...Array(j.target).fill(1))});tray.push(1,1)}
  else if(t===3){const mx=Math.min(50,20+lvIn*5);jars.forEach(j=>{j.target=5*rnd(1,mx/5);tray.push(...split(j.target,[10,5]))});tray.push(5,10)}
  else{const types=age>=6?[25,10,5,1]:[10,5,1];jars.forEach(j=>{j.fix=split(rnd(2,12),[10,5,1]);const add=rnd(3,age>=6?30:15);j.target=total(j)+add;tray.push(...split(add,types))});tray.push(1,5,10)}
  tray=shuffle(tray).map((v,i)=>({v,id:i}));
  draw();say(prompt(),lg)}// owner fix: the task is spoken for every age
 const prompt=()=>kind==='price'?T({en:`The ${item[1].en} costs ${cjFmt(jars[0].target)}. Put exactly ${cjFmt(jars[0].target)} in the Spend jar.`,uz:`${cap1(item[1].uz)} ${cjFmt(jars[0].target)} turadi. Sarflash bankasiga roppa-rosa ${cjFmt(jars[0].target)} sol.`,ru:`${cap1(item[1].ru)} стоит ${cjFmt(jars[0].target)}. Положи в банку «Тратить» ровно ${cjFmt(jars[0].target)}.`,ar:`ثمن ${item[1].ar} ${cjFmt(jars[0].target)}. ضع في جرّة الإنفاق ${cjFmt(jars[0].target)} بالضبط.`})
  :kind==='give'?T({en:`Let’s give ${cjFmt(jars[0].target)} to help a family buy bread. Fill the Give jar to ${cjFmt(jars[0].target)}.`,uz:`Bir oilaga non olishga yordam uchun ${cjFmt(jars[0].target)} ehson qilaylik. Ehson bankasini ${cjFmt(jars[0].target)} ga yetkaz.`,ru:`Давай подарим ${cjFmt(jars[0].target)}, чтобы помочь семье купить хлеб. Наполни банку «Дарить» до ${cjFmt(jars[0].target)}.`,ar:`لنتصدّق بـ ${cjFmt(jars[0].target)} لنساعد أسرة على شراء الخبز. املأ جرّة العطاء حتى ${cjFmt(jars[0].target)}.`})
  :kind==='share'?T({en:'Share all the coins fairly: every jar gets the same amount.',uz:'Hamma tangalarni adolatli boʻl: har bir bankaga bir xil miqdor.',ru:'Раздели все монеты честно: в каждой банке должно быть поровну.',ar:'وزّع كل العملات بالعدل: كل جرّة تأخذ المبلغ نفسه.'})
  :kind==='compare'?(cmpMore?T({en:'Which jar has more money? Count, then tap the jar.',uz:'Qaysi bankada pul koʻproq? Sanab, bankani bos.',ru:'В какой банке больше денег? Посчитай и нажми на банку.',ar:'أيّ جرّة فيها مال أكثر؟ عُدّ ثم اضغط على الجرّة.'}):T({en:'Which jar has less money? Count, then tap the jar.',uz:'Qaysi bankada pul kamroq? Sanab, bankani bos.',ru:'В какой банке меньше денег? Посчитай и нажми на банку.',ar:'أيّ جرّة فيها مال أقل؟ عُدّ ثم اضغط على الجرّة.'}))
  :t===0?T({en:'Put a coin in every empty circle. Some to spend, some to save, some to give!',uz:'Har bir boʻsh doiraga tanga qoʻy. Bir qismi sarflash, bir qismi jamgʻarish, bir qismi ehson uchun!',ru:'Положи монету в каждый пустой кружок. Немного тратить, немного копить, немного дарить!',ar:'ضع عملة في كل دائرة فارغة. بعضها للإنفاق، وبعضها للادّخار، وبعضها للعطاء!'})
  :t===1?T({en:'Put each coin in the jar that shows the same coin.',uz:'Har bir tangani xuddi shunday tanga koʻrsatilgan bankaga sol.',ru:'Положи каждую монету в банку с такой же монетой.',ar:'ضع كل عملة في الجرّة التي تُظهر العملة نفسها.'})
  :t===4?T({en:'Some coins are already in the jars. Add coins to reach each number.',uz:'Bankalarda allaqachon tangalar bor. Har bir songa yetguncha tanga qoʻsh.',ru:'В банках уже есть монеты. Добавь монеты до нужного числа.',ar:'في الجرار عملات من قبل. أضف عملات حتى تصل إلى كل رقم.'})
  :T({en:'Fill each jar with the number of cents on its lid.',uz:'Har bir bankani qopqogʻidagi sentga yetguncha toʻldir.',ru:'Наполни каждую банку: столько центов, сколько на крышке.',ar:'املأ كل جرّة بعدد السنتات المكتوب على غطائها.'});
 const cap1=x=>x.charAt(0).toUpperCase()+x.slice(1);
 function jarSvg(J){return `<svg viewBox="0 0 100 124" aria-hidden="true"><rect x="22" y="6" width="56" height="16" rx="5" fill="${J.col}"/><rect x="26" y="20" width="48" height="8" rx="2" fill="${J.col}" opacity=".75"/>
  <path d="M24 28h52q4 0 6 6 8 12 8 30v44q0 12-12 12H22q-12 0-12-12V64q0-18 8-30 2-6 6-6z" fill="rgba(214,236,246,.55)" stroke="#9DBBCB" stroke-width="3"/>
  <path d="M20 46q-3 14-3 28" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/></svg>`}
 function draw(){const W=Math.min(((e=>{const c=getComputedStyle(e);return e.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)})(ctx.el)||360),760);const jw=Math.floor(Math.min(170,(W-24)/3));const cd=Math.max(72,Math.min(pre?92:84,Math.floor((W-40)/5)));
  ctx.el.style.setProperty('--jw',jw+'px');ctx.el.style.setProperty('--cd',cd+'px');const pr=prompt();
  ctx.el.innerHTML=`<div class="cj-top"><p class="prompt">${esc(pr)}</p>${sayBtn(pr,lg,T({en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'}))}</div>
  ${kind==='price'?`<div class="cj-item">${pic(item[0])}<b>${cjFmt(jars[0].target)}</b></div>`:''}
  <div class="cj-jars"${lg==='ar'?' dir="ltr"':''}>${jars.map((j,i)=>{const tot=total(j);const st=j.need||j.target==null?'':tot===j.target?'ok':tot>j.target?'over':'';
   const inner=j.need?j.need.map((v,k)=>k<j.coins.length?`<button class="cjm" data-out="${i}:${k}" aria-label="${esc(T(CJ_COINS[v].n))}">${coinjars_svg(v)}</button>`:`<span class="cjm gh">${coinjars_svg(v,1)}</span>`).join('')
    :j.fix.map(v=>`<span class="cjm fix">${coinjars_svg(v)}</span>`).join('')+j.coins.map((v,k)=>`<button class="cjm" data-out="${i}:${k}" aria-label="${esc(T(CJ_COINS[v].n))}">${coinjars_svg(v)}</button>`).join('');
   return `<div data-need="${j.need?j.need.slice(j.coins.length).join(','):j.target-tot}" class="cj-jar ${(j.need?j.coins.length===j.need.length:j.target!=null&&tot===j.target)?'full':''}" data-j="${i}" role="button" tabindex="0" aria-label="${esc(T(j.n))}">
    <div class="cj-glass">${jarSvg(j)}${j.need||j.cmp?'':`<span class="cj-tag" style="background:${j.col}">${j.share?'?':cjFmt(j.target)}</span>`}<div class="cj-in ${j.need?'cjbig':''}">${inner}</div></div>${j.need||(j.cmp&&!shown)?'':`<span class="cj-tot ${j.share||j.cmp?'':st}">${cjFmt(tot)}</span>`}
    <span class="cj-lab"${langAttr(lg)}><svg viewBox="0 0 40 40" style="background:${j.col}">${j.ic}</svg>${esc(T(j.n))}</span></div>`}).join('')}</div>
  <div class="cj-tray" id="cjtray"${kind==='compare'?' hidden':''}>${tray.map(c=>`<button class="cj-coin ${sel===c.id?'sel':''}" data-c="${c.id}" data-v="${c.v}" aria-label="${esc(T(CJ_COINS[c.v].n))}">${coinjars_svg(c.v)}</button>`).join('')}</div>
  <p class="cj-say" id="cjsay"${langAttr(lg)}></p>
  <p class="hint" style="text-align:center"${kind==='compare'?' hidden':''}>${esc(T({en:'Tap a coin, then tap a jar — or drag the coin. Tap a coin in a jar to take it out.',uz:'Tangaga bos, keyin bankaga bos yoki tangani sudra. Tangani chiqarish uchun bankadagi tangaga bos.',ru:'Нажми на монету, потом на банку — или перетащи монету. Нажми на монету в банке, чтобы вынуть её.',ar:'اضغط على عملة ثم على جرّة، أو اسحب العملة. اضغط على عملة داخل الجرّة لإخراجها.'}))}</p>`;
  $$('.cj-coin',ctx.el).forEach(bindCoin);
  $$('.cj-jar',ctx.el).forEach(b=>{b.onclick=e=>{if(kind==='compare')return answer(+b.dataset.j);if(e.target.closest('[data-out]'))return;if(sel!=null)drop(sel,+b.dataset.j);else{const j=jars[+b.dataset.j];say(T(j.n)+(j.need?'':': '+cents(total(j))),lg)}};b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.onclick(e)}}});
  $$('[data-out]',ctx.el).forEach(b=>b.onclick=e=>{e.stopPropagation();if(busy)return;const[i,k]=b.dataset.out.split(':').map(Number);const v=jars[i].coins.splice(k,1)[0];tray.push({v,id:Date.now()+Math.random()});sfx('tap');draw();if(!jars[i].need)say(cents(total(jars[i])),lg)})}
 const msg=(m)=>{const s=$('#cjsay',ctx.el);if(s)s.textContent=m;say(m,lg)};
 function drop(cid,ji){if(busy)return;const c=tray.find(x=>x.id===cid);if(!c)return;const j=jars[ji];sel=null;
  if(j.need){if(j.coins.length>=j.need.length){miss++;bump(ji);msg(T({en:'This jar is full. Try another jar.',uz:'Bu banka toʻla. Boshqa bankani sinab koʻr.',ru:'Эта банка полная. Попробуй другую.',ar:'هذه الجرّة ممتلئة. جرّب جرّة أخرى.'}));return}
   if(j.need[j.coins.length]!==c.v){miss++;bump(ji);msg(T({en:'Look for the jar with the same coin.',uz:'Xuddi shunday tangali bankani top.',ru:'Найди банку с такой же монетой.',ar:'ابحث عن الجرّة التي فيها العملة نفسها.'}));return}}
  tray=tray.filter(x=>x!==c);j.coins.push(c.v);sfx('pop');draw();
  const tot=total(j);
  if(!j.need){if(j.target!=null&&tot>j.target){miss++;msg(T({en:`Too much! ${cents(tot)}. Tap a coin in the jar to take it out.`,uz:`Koʻp boʻlib ketdi! ${cents(tot)}. Chiqarish uchun bankadagi tangaga bos.`,ru:`Слишком много! ${cents(tot)}. Нажми на монету в банке, чтобы вынуть её.`,ar:`أكثر من اللازم! ${cents(tot)}. اضغط على عملة في الجرّة لإخراجها.`}))}else msg(cents(tot))}
  else say(T(CJ_COINS[c.v].n),lg);
  check()}
 function bump(ji){sfx(pre?'tap':'bad');const b=$(`.cj-jar[data-j="${ji}"]`,ctx.el);if(b){b.classList.remove('bump');b.offsetWidth;b.classList.add('bump')}draw()}
 function answer(i){if(busy||ctx.busy)return;const ts=jars.map(total),best=cmpMore?Math.max(...ts):Math.min(...ts);say(T(jars[i].n)+': '+cents(ts[i]),lg);
  if(ts[i]!==best){miss++;bump(i);const s2=$('#cjsay',ctx.el);if(s2)s2.textContent=T(jars[i].n)+': '+cjFmt(ts[i]);return}
  busy=true;shown=true;sfx('good');draw();const s2=$('#cjsay',ctx.el);if(s2)s2.textContent=jars.map(j=>T(j.n)+': '+cjFmt(total(j))).join(' · ');
  setTimeout(()=>{busy=false;if(ctx.el.isConnected)ctx.win(T({en:'Well counted! Fewer coins can still be more money.',uz:'Yaxshi sanading! Kam tanga ham koʻp pul boʻlishi mumkin.',ru:'Хорошо посчитал! Меньше монет — не всегда меньше денег.',ar:'عددت جيدًا! قد تكون العملات الأقل مالًا أكثر.'}),miss===0,setup,'comparing money')},1800)}
 function check(){if(kind==='compare')return;
  if(kind==='share'){if(tray.length)return;const ts=jars.map(total);
   if(!ts.every(x=>x===ts[0])){miss++;msg(T({en:'Not fair yet: ',uz:'Hali adolatli emas: ',ru:'Пока не поровну: ',ar:'ليس عادلًا بعد: '})+ts.map(cents).join(', '));return}
   busy=true;const m=T({en:`Fair share! Every jar has ${cents(ts[0])}.`,uz:`Adolatli! Har bir bankada ${cents(ts[0])}.`,ru:`Честно! В каждой банке ${cents(ts[0])}.`,ar:`قسمة عادلة! في كل جرّة ${cents(ts[0])}.`});
   setTimeout(()=>{busy=false;if(ctx.el.isConnected)ctx.win(m,miss===0,setup,'sharing money')},900);return}
  if(!jars.every(j=>j.need?j.coins.length===j.need.length:total(j)===j.target))return;busy=true;
  if(kind==='price'||kind==='give'){const m=kind==='price'?T({en:`Exactly ${cents(jars[0].target)}! You can buy the ${item[1].en}.`,uz:`Roppa-rosa ${cents(jars[0].target)}! ${cap1(item[1].uz)}ni sotib olsa boʻladi.`,ru:`Ровно ${cents(jars[0].target)}! Можно купить: ${item[1].ru}.`,ar:`${cents(jars[0].target)} بالضبط! يمكنك شراء ${item[1].ar}.`}):T({en:'The Give jar is full. May Allah reward your giving!',uz:'Ehson bankasi toʻldi. Alloh ehsoningizni qabul qilsin!',ru:'Банка «Дарить» полна. Пусть Аллах вознаградит тебя за щедрость!',ar:'امتلأت جرّة العطاء. جزاك الله خيرًا على عطائك!'});
   setTimeout(()=>{busy=false;if(ctx.el.isConnected)ctx.win(m,miss===0,setup,kind==='price'?'paying a price':'giving goal')},700);return}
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
