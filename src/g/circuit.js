// ================= LIGHT THE LAMP — circuits (reviews/game-circuit.md) =================
// Shared lab helpers (also used by g/plantlab.js, which is built after this file).
const tl4=(en,uz,ru,ar)=>L4({en,uz,ru,ar});const la4=a=>tl4(a[0],a[1],a[2],a[3]);
const labDir=()=>curLang()==='ar'?' dir="rtl" lang="ar"':'';
const labDay=()=>new Date().toLocaleDateString('en-CA');
css('labcss',`.lask .lopts{display:flex;flex-wrap:wrap;gap:8px}.lask .lop{gap:8px}.lask .lop.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}.lask .prompt .say{vertical-align:middle;margin-inline-start:6px}
.labm{margin-bottom:12px;flex-wrap:wrap;width:auto;border-radius:18px}.labm button{flex:0 0 auto;min-height:36px;padding:0 12px}.labbig .btn,.labbig .seg button,.labbig .lop{min-height:72px;font-size:20px}.labcard{background:var(--soft);border-radius:16px;padding:12px 14px;margin:10px 0}
.labbar{display:flex;align-items:flex-end;gap:6px;height:70px;margin:6px 0}.labbar i{flex:1;max-width:36px;background:#6E9A5C;border-radius:6px 6px 0 0;display:block;position:relative}.labbar i b{position:absolute;top:-18px;left:0;right:0;text-align:center;font-size:11px;font-style:normal}`);
// Test pattern (owner rule): question + read-aloud, tap = speak + select, Submit = grade.
function labAsk(box,{q,opts,onSubmit,submit}){const lang=curLang();
 box.innerHTML=`<div class="lask"${labDir()}><p class="prompt">${esc(q)} ${sayBtn(q,lang,tl4('Read it to me','Oʻqib ber','Прочитай мне','اقرأ لي'))}</p><div class="lopts">${opts.map((o,i)=>`<button class="btn lop" data-i="${i}" aria-pressed="false">${o.ic||''}<span>${esc(o.t)}</span></button>`).join('')}</div><div class="row" style="margin-top:10px"><button class="btn pri lsub" disabled>${submit||tl4('Submit','Tekshirish','Проверить','تحقّق')}</button></div></div>`;
 let sel=-1;
 $$('.lop',box).forEach(b=>b.onclick=()=>{sel=+b.dataset.i;sfx('tap');say(opts[sel].t,lang);$$('.lop',box).forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});$('.lsub',box).disabled=false});
 $('.lsub',box).onclick=()=>{if(sel<0)return;$$('.lop,.lsub',box).forEach(x=>x.disabled=true);onSubmit(sel)};
 if(isPreReader(P()))say(q,lang);
}
const CI_DIRS=[[1,-1,0],[2,0,1],[4,1,0],[8,0,-1]],CI_OPP={1:4,2:8,4:1,8:2};
const ciRot=m=>((m<<1)|(m>>3))&15,ciRotN=(m,k)=>{k=((k%4)+4)%4;while(k--)m=ciRot(m);return m};
const ciSeed=s=>{let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}};
function ciGen(n,minL,maxL,R){const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 for(let t=0;t<800;t++){const sr=Math.floor(R()*n),er=Math.floor(R()*n);const seen=new Set([sr*n]),p=[[sr,0]];let steps=0;
  const dfs=()=>{if(++steps>3000)return false;const[r,c]=p[p.length-1];if(c===n-1&&r===er)return p.length>=minL;if(p.length>=maxL)return false;for(const[,dr,dc]of sh(CI_DIRS)){const nr=r+dr,nc=c+dc;if(nr<0||nc<0||nr>=n||nc>=n||seen.has(nr*n+nc))continue;seen.add(nr*n+nc);p.push([nr,nc]);if(dfs())return true;p.pop()}return false};
  if(dfs())return{sr,er,path:p}}
 return{sr:0,er:0,path:[...Array(n)].map((_,c)=>[0,c])}}// fallback: straight row (never crashes)
const CI_FACTS={loop:['Current needs a full loop: out of the battery, through the lamp and back.','Tok toʻliq halqa boʻylab oqadi: batareyadan chiqib, chiroq orqali yana batareyaga qaytadi.','Току нужен полный круг: из батарейки, через лампу и обратно.','يحتاج التيار إلى دائرة كاملة: من البطارية، عبر المصباح، ثم العودة إليها.'],
 metal:['Metals like copper are conductors: current flows through them easily.','Mis kabi metallar oʻtkazgich: tok ulardan oson oʻtadi.','Металлы, например медь, — проводники: ток легко проходит через них.','المعادن مثل النحاس موصلات: يمرّ التيار فيها بسهولة.'],
 sw:['A switch opens and closes the loop. Open loop: no current, no light.','Kalit halqani ochadi va yopadi. Halqa ochiq boʻlsa, tok ham, yorugʻlik ham yoʻq.','Выключатель размыкает и замыкает цепь. Цепь разомкнута — нет тока, нет света.','المفتاح يفتح الدائرة ويغلقها. دائرة مفتوحة: لا تيار ولا ضوء.'],
 ins:['Wood, rubber and glass are insulators: they block current.','Yogʻoch, rezina va shisha izolyator: ular tokni toʻsadi.','Дерево, резина и стекло — изоляторы: они не пропускают ток.','الخشب والمطاط والزجاج عوازل: تمنع مرور التيار.'],
 ser:['Two lamps in one line (series) share the battery, so each glows dimmer.','Bir qatordagi ikki chiroq (ketma-ket) batareyani boʻlishadi, shuning uchun xiraroq yonadi.','Две лампы в одну линию (последовательно) делят батарейку, поэтому светят тусклее.','مصباحان على خط واحد (على التوالي) يتقاسمان البطارية، فيضيء كل منهما بشكل أخفت.'],
 fuse:['A fuse breaks on purpose when too much current flows. It keeps the wires from getting hot.','Saqlagich juda koʻp tok oqsa, ataylab uziladi. U simlarni qizib ketishdan saqlaydi.','Предохранитель специально перегорает, когда ток слишком большой. Он защищает провода от перегрева.','ينقطع المصهر عمدًا عندما يمرّ تيار كبير جدًا، فيحمي الأسلاك من السخونة.'],
 motor:['A motor turns electricity into movement. That is how a fan spins.','Motor elektrni harakatga aylantiradi. Ventilyator shunday aylanadi.','Мотор превращает электричество в движение. Так крутится вентилятор.','المحرّك يحوّل الكهرباء إلى حركة، وهكذا تدور المروحة.']};
const CI_SAFE=['Toy batteries only. Never play with wall sockets or plugs.','Faqat oʻyinchoq batareyalar bilan. Hech qachon rozetka va vilkalar bilan oʻynamang.','Только игрушечные батарейки. Никогда не играй с розетками и вилками.','بطاريات الألعاب فقط. لا تلعب أبدًا بمقابس الحائط أو القوابس.'];
const CI_MAT=[{k:'cu',c:1,col:'#C8743A',n:['Copper wire','Mis sim','Медная проволока','سلك نحاس']},{k:'fe',c:1,col:'#8A9099',n:['Iron nail','Temir mix','Железный гвоздь','مسمار حديد']},{k:'coin',c:1,col:'#D9A441',n:['Coin','Tanga','Монета','عملة معدنية']},
 {k:'wood',c:0,col:'#A8763E',n:['Wood','Yogʻoch','Дерево','خشب']},{k:'rub',c:0,col:'#3A3A3A',n:['Rubber','Rezina','Резина','مطاط']},{k:'glass',c:0,col:'#9CC9D6',n:['Glass','Shisha','Стекло','زجاج']}];
// Everyday items for Conductor Sort, drawn as small icons (no emoji animals/faces).
const CI_ITEMS=[{k:'spoon',c:1,n:['Spoon','Qoshiq','Ложка','ملعقة'],s:'<ellipse cx="20" cy="11" rx="6" ry="8" fill="#B8BEC6"/><rect x="18.5" y="17" width="3" height="20" rx="1.5" fill="#9AA1AA"/>'},
 {k:'coin',c:1,n:['Coin','Tanga','Монета','عملة معدنية'],s:'<circle cx="20" cy="20" r="14" fill="#D9A441"/><circle cx="20" cy="20" r="10" fill="none" stroke="#B5852E" stroke-width="2"/>'},
 {k:'key',c:1,n:['Key','Kalit','Ключ','مفتاح'],s:'<circle cx="12" cy="20" r="7" fill="none" stroke="#C9A24A" stroke-width="4"/><path d="M19 20h17M30 20v6M35 20v5" stroke="#C9A24A" stroke-width="4" stroke-linecap="round"/>'},
 {k:'foil',c:1,n:['Foil','Folga','Фольга','ورق ألمنيوم'],s:'<path d="M6 12l9-5 10 4 9-3-2 12 4 9-12 5-10-3-8 2 2-11z" fill="#CBD1D8" stroke="#9AA1AA" stroke-width="1.5"/><path d="M12 16l8 6 8-7M14 28l7-6" stroke="#A9B0B8" fill="none"/>'},
 {k:'clip',c:1,n:['Paper clip','Qogʻoz qisqich','Скрепка','مشبك ورق'],s:'<path d="M14 30V10a5 5 0 0 1 10 0v20a3 3 0 0 1-6 0V13" fill="none" stroke="#8F969E" stroke-width="2.6" stroke-linecap="round"/>'},
 {k:'eraser',c:0,n:['Eraser','Oʻchirgʻich','Ластик','ممحاة'],s:'<rect x="6" y="12" width="28" height="16" rx="4" fill="#E9A3B4"/><rect x="21" y="12" width="13" height="16" rx="3" fill="#6A8FC7"/>'},
 {k:'ruler',c:0,n:['Wooden ruler','Yogʻoch chizgʻich','Деревянная линейка','مسطرة خشبية'],s:'<rect x="3" y="14" width="34" height="12" rx="2" fill="#C9965A"/><path d="M8 14v5M13 14v3M18 14v5M23 14v3M28 14v5M33 14v3" stroke="#7A5230" stroke-width="1.4"/>'},
 {k:'cup',c:0,n:['Plastic cup','Plastik stakan','Пластиковый стакан','كوب بلاستيكي'],s:'<path d="M9 9h22l-3 25H12z" fill="#7FB2D9"/><path d="M9 9h22" stroke="#4E86B3" stroke-width="2.5"/>'},
 {k:'marble',c:0,n:['Glass marble','Shisha sharcha','Стеклянный шарик','كرة زجاجية'],s:'<circle cx="20" cy="20" r="12" fill="#BFE3EE" stroke="#86BFD1" stroke-width="1.5"/><path d="M13 22c4-6 9 2 14-5" stroke="#4E9FB8" stroke-width="2.5" fill="none"/><circle cx="16" cy="15" r="2.5" fill="#fff"/>'},
 {k:'paper',c:0,n:['Paper','Qogʻoz','Бумага','ورق'],s:'<rect x="10" y="5" width="20" height="30" rx="1.5" fill="#FAF8F2" stroke="#C9C2B0" stroke-width="1.5"/><path d="M14 13h12M14 18h12M14 23h12M14 28h8" stroke="#C9C2B0"/>'}];
const ciIco=(s,z=40)=>`<svg viewBox="0 0 40 40" width="${z}" height="${z}" aria-hidden="true">${s}</svg>`;
// Horns-up crescent (owner rule) and a plain masjid + lanterns scene (buildings and lanterns only; no people).
const ciCres=(cx,cy,r,f='#D9A441')=>`<path d="M${cx-r} ${cy}A${r} ${r} 0 0 0 ${cx+r} ${cy}A${r*1.3} ${r*1.3} 0 0 1 ${cx-r} ${cy}Z" fill="${f}"/>`;
const ciLantern=(x,y,on,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-14v6" stroke="#7A6A4A" stroke-width="1.5"/><path d="M-6-8h12l3 6-3 14h-12l-3-14z" fill="${on?'#FFD86B':'#8C8470'}" stroke="#6B5A3A" stroke-width="1.5" ${on?'style="filter:drop-shadow(0 0 6px #FFC94A)"':''}/><path d="M-4 12h8" stroke="#6B5A3A" stroke-width="2"/></g>`;
function ciMasjid(lit,done){const sky=done?'#E9B77A':'#C9D6DE';
 return `<svg viewBox="0 0 320 120" style="width:100%;max-width:480px;display:block;margin:0 auto 8px;border-radius:14px" role="img" aria-label="masjid courtyard"><rect width="320" height="120" fill="${sky}"/><rect y="96" width="320" height="24" fill="#D8CDB4"/>
 <rect x="110" y="56" width="100" height="40" fill="#EDE6D3"/><path d="M125 56a35 32 0 0 1 70 0z" fill="#E2D6B8"/><rect x="157" y="16" width="6" height="8" fill="#B5A77F"/>${ciCres(160,13,6)}
 <rect x="226" y="28" width="12" height="68" fill="#EDE6D3"/><path d="M224 28a8 9 0 0 1 16 0z" fill="#E2D6B8"/>${ciCres(232,15,4.5)}<path d="M145 96v-22a15 15 0 0 1 30 0v22z" fill="#9C7B45" opacity=".55"/>
 <path d="M10 30Q160 52 310 30" stroke="#6B5A3A" fill="none" stroke-width="1.2"/>${[0,1,2,3,4,5].map(i=>{const x=35+i*50;return ciLantern(x,40+Math.round(Math.sin((x-10)/300*Math.PI)*10)+12,i<lit,.9)}).join('')}</svg>`}
G('circuit',{title:'Light the Lamp',subj:'Science',desc:'Close the loop: battery, wires, switches, lamps, fans and more.',run(ctx){
 css('cicss',`.cib{position:relative;width:min(100%,520px);margin:0 auto;display:grid;user-select:none}.cib>.cl{display:block}.cib button.cc{border:0;background:transparent;padding:6%;color:#B9B3A4;cursor:pointer;border-radius:10px}
 .cib button.cc>svg{width:100%;height:100%;display:block;background:var(--soft);border-radius:8px;overflow:visible}.cib .rt{transform-origin:50px 50px;transition:transform .18s ease}.cib svg line{stroke:currentColor;stroke-width:14;stroke-linecap:round}.cib .rt circle{fill:currentColor}
 .cib .con{color:var(--ink)}.cib .fl{color:#D9A441}.cib .dts line{stroke:#FFF4CC;stroke-width:5;stroke-dasharray:3 14;animation:cidash .7s linear infinite}.cib .stop>svg{outline:3px dashed var(--bad);outline-offset:-3px}.cib .fix>svg{background:var(--okbg)}
 .cib .ovw{position:absolute;inset:0;pointer-events:none}.cib .ciov{position:absolute;inset:0;pointer-events:none;width:100%;height:100%}.cib .ciov .w{stroke:#B9B3A4;stroke-width:9;fill:none;stroke-linecap:round;stroke-linejoin:round}.cib .ciov.on .w{stroke:#D9A441}.cib .ciov .dts path,.cib .ciov .dts line{fill:none;stroke:#FFF4CC;stroke-width:4;stroke-dasharray:3 14;animation:cidash .7s linear infinite}
 .cib .fan{transform-box:fill-box;transform-origin:center}.cib .ciov.on .fan{animation:cispin .5s linear infinite}@keyframes cidash{to{stroke-dashoffset:-17}}@keyframes cispin{to{transform:rotate(360deg)}}
 .cimat{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}.cisp svg{width:100%;max-width:420px;display:block;margin:0 auto}.cisp .lmp{transition:fill .3s}.ciohm .meter{font-size:28px;font-weight:900;text-align:center}
 @media (prefers-reduced-motion:reduce){.cib .dts line,.cib .ciov .dts path,.cib .ciov.on .fan{animation:none}}`);
 const pre=isPreReader(ctx.p),lang=curLang();
 const MODES=[['p',['Puzzle','Boshqotirma','Головоломка','لغز'],['Wire puzzles that grow harder: switches, gaps, fans and more.','Tobora qiyinlashadigan sim boshqotirmalari: kalitlar, boʻshliqlar, ventilyatorlar va boshqalar.','Головоломки с проводами всё сложнее: выключатели, разрывы, вентиляторы и другое.','ألغاز أسلاك تزداد صعوبة: مفاتيح وفجوات ومراوح والمزيد.']],
  ['c',['Conductor sort','Oʻtkazgichmi?','Проводник или нет','موصل أم عازل'],['Put a thing in the gap: will the lamp light? Metal: yes. Wood or plastic: no.','Boʻshliqqa narsa qoʻying: chiroq yonadimi? Metall — ha. Yogʻoch yoki plastmassa — yoʻq.','Положи предмет в промежуток: загорится ли лампа? Металл — да. Дерево или пластик — нет.','ضع شيئًا في الفجوة: هل يضيء المصباح؟ المعدن: نعم. الخشب أو البلاستيك: لا.']],
  ['s',['Series & parallel','Ketma-ket va parallel','Последовательно и параллельно','التوالي والتوازي'],['Two lamps, two ways to wire them. Guess what happens, then see.','Ikki chiroq, ulashning ikki usuli. Taxmin qiling, soʻng koʻring.','Две лампы, два способа подключения. Угадай, что будет, и посмотри.','مصباحان وطريقتان لتوصيلهما. خمّن ما يحدث، ثم شاهد.']],
  ['m',['Masjid lights','Masjid chiroqlari','Огни мечети','أضواء المسجد'],['The same wire puzzle — each win lights one of 6 masjid lanterns.','Xuddi shu sim boshqotirmasi — har bir gʻalaba 6 ta masjid fonusidan birini yoqadi.','Та же головоломка — каждая победа зажигает один из 6 фонарей мечети.','لغز الأسلاك نفسه — كل فوز يضيء فانوسًا من 6 فوانيس المسجد.']],
  ['d',['Daily puzzle','Kunlik boshqotirma','Задача дня','لغز اليوم'],['One harder wire puzzle that changes every day.','Har kuni oʻzgaradigan bitta qiyinroq boshqotirma.','Одна задача посложнее, новая каждый день.','لغز أصعب واحد يتغير كل يوم.']]]
  .concat(ctx.L>=2?[['o',['Ohm’s challenge','Om sinovi','Задача Ома','تحدي أوم'],['Pick volts (V) and ohms (Ω) so the current I = V ÷ R hits the target.','Volt (V) va om (Ω) tanlang: tok I = V ÷ R nishonga tushsin.','Выбери вольты (V) и омы (Ω), чтобы ток I = V ÷ R попал в цель.','اختر الفولت (V) والأوم (Ω) ليصيب التيار I = V ÷ R الهدف.']]]:[]);
 let mode=ctx.p.ciMode&&MODES.some(m=>m[0]===ctx.p.ciMode)?ctx.p.ciMode:'p';
 const shell=()=>{ctx.el.innerHTML=`<div${labDir()} class="${pre?'labbig':''}">${pickModes(MODES.map(([id,n,d])=>({id,n,d})),mode,{attr:'m'})}<div id="cim"></div></div>`;
  $$('[data-m]',ctx.el).forEach(b=>b.onclick=()=>{mode=b.dataset.m;ctx.p.ciMode=mode;save();sfx('tap');start()});return $('#cim',ctx.el)};
 let wins=0;
 function start(){const box=shell();({p:puzzle,m:puzzle,d:puzzle,c:sorter,s:seriesLab,o:ohm})[mode](box)}
 function safety(box){if(!window.__ciSafe){window.__ciSafe=1;box.insertAdjacentHTML('afterbegin',`<p class="labcard small" role="note">⚠ ${esc(la4(CI_SAFE))}</p>`)}}
 // ---------- PUZZLE (also Masjid lights + Daily) ----------
 function puzzle(box){const m=mode,t=m==='d'?3:tier(ctx,6),Lb=ctx.L;
  let n=m==='d'?[4,5,6,6][Lb]:Math.min([3,4,4,5,5,6][t]+(Lb>=2&&t<5?1:0),[4,5,6,7][Lb]);
  const R=m==='d'?ciSeed(labDay()+':'+n):Math.random;
  const{sr,er,path}=ciGen(n,t===0?n:n+1,t===0?5:Math.ceil(n*n*.7),R);
  const N=n*n,base=Array(N),k=Array(N).fill(0),kind=Array(N).fill('w'),need=Array(N).fill(0),onP=new Set(path.map(([r,c])=>r*n+c));
  path.forEach(([r,c],i)=>{let mm=0;const prev=i?path[i-1]:[r,c-1],next=i<path.length-1?path[i+1]:[r,c+1];for(const q of[prev,next]){const dr=q[0]-r,dc=q[1]-c;mm|=CI_DIRS.find(d=>d[1]===dr&&d[2]===dc)[0]}need[r*n+c]=mm;base[r*n+c]=mm;
   if(t>=3&&R()<.25){const extra=[1,2,4,8].filter(b=>!(mm&b));base[r*n+c]=mm|extra[Math.floor(R()*extra.length)]}});
  const dec=t===0?[5,3]:t<3?[5,3,1]:[5,3,1,7];for(let i=0;i<N;i++)if(!onP.has(i))base[i]=dec[Math.floor(R()*dec.length)];
  const inner=path.slice(1,-1).map(([r,c])=>r*n+c).sort(()=>R()-.5);
  let swI=-1,l2I=-1,gapI=-1,shortK=-1,swOn=false,mat=null,fuse=true,fuseEver=false,hinted=false,taps=0,done=false;
  const fix=i=>{base[i]=need[i]};
  if(t>=2&&inner.length){swI=inner.pop();kind[swI]='sw';fix(swI)}
  if(t>=3){const j=inner.findIndex(i=>need[i]===5||need[i]===10);if(j>=0){l2I=inner.splice(j,1)[0];kind[l2I]='l2';fix(l2I)}}
  if(t>=4&&m!=='d'&&inner.length){gapI=inner.pop();kind[gapI]='gap';fix(gapI)}
  if(t>=5){const cs=[...Array(n).keys()].filter(c=>!onP.has((n-1)*n+c));if(cs.length){shortK=cs[Math.floor(R()*cs.length)];base[(n-1)*n+shortK]=7}}
  const load=m==='m'?'lantern':(t>=2&&m==='p'&&R()<.34)?'fan':'lamp';
  for(let i=0;i<N;i++)if(kind[i]==='w')k[i]=Math.floor(R()*4);
  const cur=i=>kind[i]==='w'?ciRotN(base[i],k[i]):base[i];
  const fits=i=>(cur(i)&need[i])===need[i];
  const wPath=[...onP].filter(i=>kind[i]==='w');
  let guard=0;while(wPath.every(fits)&&guard++<8){k[wPath[guard%wPath.length]]++}
  const par=wPath.reduce((s,i)=>{for(let q=0;q<4;q++)if((ciRotN(cur(i),q)&need[i])===need[i])return s+q;return s},0);
  const passes=i=>kind[i]==='sw'?swOn:kind[i]==='gap'?!!(mat&&mat.c):true;
  function sim(){const on=new Set(),par0=new Map(),stop=new Set();const s0=sr*n;let short=false;
   if(cur(s0)&8){if(passes(s0)){on.add(s0);par0.set(s0,-1)}else stop.add(s0)}
   const q=[...on];while(q.length){const i=q.shift(),r=Math.floor(i/n),c=i%n;const mm=cur(i);if(r===n-1&&c===shortK&&(mm&4))short=true;
    for(const[b,dr,dc]of CI_DIRS){if(!(mm&b))continue;const nr=r+dr,nc=c+dc;if(nr<0||nc<0||nr>=n||nc>=n)continue;const j=nr*n+nc;if(on.has(j)||!(cur(j)&CI_OPP[b]))continue;if(!passes(j)){stop.add(j);continue}on.add(j);par0.set(j,i);q.push(j)}}
   const e=er*n+n-1,reach=on.has(e)&&!!(cur(e)&2);const closed=reach&&!short&&fuse;let route=[];
   if(closed){let x=e;while(x!==-1){route.unshift(x);x=par0.get(x)}}
   return{on,stop,short,reach,closed,route}}
  const lbl=i=>{const r=Math.floor(i/n),c=i%n,DN=[tl4('up','yuqori','вверх','أعلى'),tl4('right','oʻng','вправо','يمين'),tl4('down','past','вниз','أسفل'),tl4('left','chap','влево','يسار')];
   const ends=CI_DIRS.map((d,j)=>cur(i)&d[0]?DN[j]:null).filter(Boolean).join(', ');
   const what=kind[i]==='sw'?tl4('switch','kalit','выключатель','مفتاح'):kind[i]==='l2'?tl4('lamp','chiroq','лампа','مصباح'):kind[i]==='gap'?tl4('gap','boʻshliq','промежуток','فجوة'):tl4('wire','sim','провод','سلك');
   return `${what} ${tl4('row','qator','ряд','صف')} ${r+1} ${tl4('column','ustun','столбец','عمود')} ${c+1}: ${ends}`};
  const arms=(mm,r0=0)=>CI_DIRS.filter(d=>mm&d[0]).map(([,dr,dc])=>`<line x1="${50+dc*r0}" y1="${50+dr*r0}" x2="${50+dc*50}" y2="${50+dr*50}"/>`).join('');
  const ends2=mm=>CI_DIRS.filter(d=>mm&d[0]).map(([,dr,dc])=>[50+dc*24,50+dr*24]);
  function cellSvg(i){const mm=base[i];
   if(kind[i]==='w')return `<svg viewBox="0 0 100 100"><g class="rt" style="transform:rotate(${k[i]*90}deg)">${arms(mm)}<circle cx="50" cy="50" r="8"/></g><g class="dts"></g></svg>`;
   if(kind[i]==='sw'){const[a,b]=ends2(mm);const ox=b[0]+(a[1]-b[1])*.8,oy=b[1]+(b[0]-a[0])*.8;
    return `<svg viewBox="0 0 100 100">${arms(mm,24)}<circle cx="${a[0]}" cy="${a[1]}" r="7" fill="currentColor"/><circle cx="${b[0]}" cy="${b[1]}" r="7" fill="currentColor"/><line class="lev" x1="${a[0]}" y1="${a[1]}" x2="${swOn?b[0]:ox}" y2="${swOn?b[1]:oy}" style="stroke:var(--brass);stroke-width:9"/><g class="dts"></g></svg>`}
   if(kind[i]==='l2')return `<svg viewBox="0 0 100 100">${arms(mm,22)}<circle class="b2" cx="50" cy="50" r="20" fill="#E8E4D8" stroke="#8C8470" stroke-width="4"/><g class="dts"></g></svg>`;
   return `<svg viewBox="0 0 100 100">${arms(mm,26)}<rect x="27" y="27" width="46" height="46" rx="8" fill="${mat?mat.col:'none'}" stroke="var(--mut)" stroke-width="4" stroke-dasharray="${mat?'0':'7 6'}"/>${mat?'':'<text x="50" y="62" text-anchor="middle" font-size="32" font-weight="900" fill="var(--mut)">?</text>'}<g class="dts"></g></svg>`}
  const W=(n+2)*100,H=(n+1)*100,yc=sr*100+50,LX=(n+1)*100+50,ly=er*100+50,RY=n*100+50,FX=Math.round((n+2)*50);
  function ovSvg(S){const on=S.closed,glow=on?(l2I>=0?'dim':'bright'):'off';
   const bulb=load==='lamp'?`<path d="M${LX-14} ${ly+18}h28v14h-28z" fill="#8C8470"/><circle cx="${LX}" cy="${ly-4}" r="26" fill="${glow==='bright'?'#FFE27A':glow==='dim'?'#F3D98E':'#EDE8DA'}" stroke="#8C8470" stroke-width="4" ${glow!=='off'?`style="filter:drop-shadow(0 0 ${glow==='bright'?18:7}px #F2C94C)"`:''}/><path d="M${LX-8} ${ly+6}l4-14 4 8 4-8 4 14" stroke="${on?'#C98A1A':'#A49C88'}" stroke-width="3" fill="none"/>`
    :load==='fan'?`<circle cx="${LX}" cy="${ly}" r="30" fill="var(--card)" stroke="#8C8470" stroke-width="4"/><g class="fan"><path d="M${LX} ${ly}c-4-18 10-24 12-10zM${LX} ${ly}c18-4 24 10 10 12zM${LX} ${ly}c4 18-10 24-12 10zM${LX} ${ly}c-18 4-24-10-10-12z" fill="#6E9A8C"/></g><circle cx="${LX}" cy="${ly}" r="5" fill="#8C8470"/>`
    :ciLantern(LX,ly-6,on,2.6);
   const short=shortK>=0?`<path class="w" d="M${(shortK+1)*100+50} ${n*100}V${RY}"/><circle cx="${(shortK+1)*100+50}" cy="${n*100+6}" r="8" fill="${S.short?'#C0392B':'#8C8470'}"/>`:'';
   const fz=shortK>=0?`<rect x="${FX-26}" y="${RY-14}" width="52" height="28" rx="12" fill="var(--card)" stroke="#8C8470" stroke-width="4"/>${fuse?`<path d="M${FX-18} ${RY}q9-10 18 0t18 0" stroke="#8C8470" stroke-width="3" fill="none"/>`:`<path d="M${FX-18} ${RY}l10-6M${FX+18} ${RY}l-10 6" stroke="#C0392B" stroke-width="4"/>`}`:'';
   return `<svg class="ciov ${on?'on':''}" viewBox="0 0 ${W} ${H}" aria-hidden="true">
   <path class="w" d="M90 ${yc}H100M22 ${yc}H12V${RY}H${LX}V${ly+30}M${(n+1)*100} ${ly}H${LX-(load==='lantern'?10:26)}"/>${short}
   <rect x="22" y="${yc-20}" width="62" height="40" rx="8" fill="#5E6B57"/><rect x="62" y="${yc-20}" width="22" height="40" rx="6" fill="#D9A441"/><rect x="84" y="${yc-8}" width="7" height="16" rx="2" fill="#8C8470"/>
   <text x="73" y="${yc-26}" text-anchor="middle" font-size="26" font-weight="900" fill="var(--ink)">+</text><text x="34" y="${yc-26}" text-anchor="middle" font-size="26" font-weight="900" fill="var(--ink)">−</text>
   ${bulb}${fz}${on?`<g class="dts"><path d="M90 ${yc}H100"/><path d="M${LX} ${ly+30}V${RY}H12V${yc}H22"/></g>`:''}</svg>`}
  const msg=S=>S.closed?tl4('Loop closed — current flows!','Halqa yopildi — tok oqyapti!','Цепь замкнута — ток идёт!','الدائرة مغلقة — التيار يسري!')
   :S.short?tl4('Short circuit! The current skipped the lamp. Too much current — the battery gets hot. The fuse broke to keep it safe.','Qisqa tutashuv! Tok chiroqni chetlab oʻtdi. Tok juda koʻp — batareya qiziydi. Saqlagich xavfsizlik uchun uzildi.','Короткое замыкание! Ток обошёл лампу. Слишком большой ток — батарейка греется. Предохранитель перегорел, чтобы защитить цепь.','دائرة قصيرة! تجاوز التيار المصباح. تيار كبير جدًا — تسخن البطارية. انقطع المصهر ليحافظ على السلامة.')
   :S.reach&&!fuse?tl4('The fuse is broken. Fix the short, then replace the fuse.','Saqlagich uzilgan. Qisqa tutashuvni tuzating, keyin saqlagichni almashtiring.','Предохранитель перегорел. Устрани замыкание и замени предохранитель.','المصهر مقطوع. أصلح الدائرة القصيرة ثم بدّل المصهر.')
   :S.stop.has(swI)?tl4('Almost! Tap the switch to close it.','Oz qoldi! Kalitni bosib yoping.','Почти! Нажми на выключатель, чтобы замкнуть его.','اقتربت! اضغط المفتاح لتغلقه.')
   :S.stop.has(gapI)?tl4('The gap blocks the current. Tap it and choose a conductor.','Boʻshliq tokni toʻsyapti. Uni bosing va oʻtkazgich tanlang.','Промежуток не пропускает ток. Нажми на него и выбери проводник.','الفجوة تمنع التيار. اضغطها واختر موصلًا.')
   :tl4('The loop is open — no current yet.','Halqa ochiq — hali tok yoʻq.','Цепь разомкнута — тока пока нет.','الدائرة مفتوحة — لا تيار بعد.');
  const prompt=tl4(`Turn the wire pieces to close the loop: from the battery (+), through the ${load==='fan'?'fan':load==='lantern'?'lantern':'lamp'}, and back to the battery (−).`,`Sim boʻlaklarini burab halqani yoping: batareyadan (+), ${load==='fan'?'ventilyator':load==='lantern'?'fonus':'chiroq'} orqali, yana batareyaga (−).`,`Поворачивай провода, чтобы замкнуть цепь: от батарейки (+), через ${load==='fan'?'вентилятор':load==='lantern'?'фонарь':'лампу'} и обратно к батарейке (−).`,`أدِر قطع السلك لتغلق الدائرة: من البطارية (+)، عبر ${load==='fan'?'المروحة':load==='lantern'?'الفانوس':'المصباح'}، ثم العودة إلى البطارية (−).`);
  let head='';if(m==='m'){const lit=ctx.p.ciMasjid||0;head=`${ciMasjid(lit,false)}<p class="hint" style="text-align:center">${esc(tl4(`Lanterns lit: ${lit} of 6. Each circuit lights one more before Maghrib.`,`Yongan fonuslar: 6 tadan ${lit} ta. Har bir zanjir Shomgacha yana bittasini yoqadi.`,`Горит фонарей: ${lit} из 6. Каждая цепь зажигает ещё один до магриба.`,`الفوانيس المضاءة: ${lit} من 6. كل دائرة تضيء فانوسًا آخر قبل المغرب.`))}</p>`}
  if(m==='d'){const dd=ctx.p.ciDaily;head=`<p class="hint" style="text-align:center">${esc(tl4('Today’s puzzle is the same for everyone in your grade band. Try for your fewest turns!','Bugungi boshqotirma sinfdoshlar uchun bir xil. Eng kam burash bilan yeching!','Сегодняшняя задача одинакова для всех твоего уровня. Реши за наименьшее число поворотов!','لغز اليوم واحد للجميع في مستواك. حاول بأقل عدد من التدويرات!'))}${dd&&dd.d===labDay()&&dd.best?` · ${esc(tl4('Your best','Eng yaxshi natijangiz','Твой рекорд','أفضل نتيجة لك'))}: ${dd.best}`:''}</p>`}
  box.innerHTML=`${head}<p class="prompt" style="text-align:center">${esc(prompt)} ${sayBtn(prompt,lang,tl4('Listen','Tinglash','Слушать','استمع'))}</p>
  <div class="cib" dir="ltr" style="grid-template-columns:repeat(${n+2},1fr);aspect-ratio:${n+2}/${n+1}">${[...Array((n+1)*(n+2))].map((_,x)=>{const r=Math.floor(x/(n+2)),c=x%(n+2)-1;if(r<n&&c>=0&&c<n){const i=r*n+c;return `<button class="cc ${kind[i]!=='w'?'fix':''}" data-i="${i}" aria-label="${esc(lbl(i))}">${cellSvg(i)}</button>`}return '<i class="cl"></i>'}).join('')}<div class="ovw"></div></div>
  <div class="cimat" id="cmat" hidden></div><p class="fb" id="cfb" style="text-align:center" aria-live="polite"></p>
  <div class="row" style="justify-content:center"><button class="btn" id="chint">💡 ${tl4('Hint','Yordam','Подсказка','تلميح')}</button>${shortK>=0?`<button class="btn" id="cfuse" hidden>${tl4('Replace fuse','Saqlagichni almashtirish','Заменить предохранитель','استبدل المصهر')}</button>`:''}</div>`;
  safety(box);if(pre)say(prompt,lang);
  const btn=i=>$(`.cc[data-i="${i}"]`,box);
  function upd(){const S=sim();if(S.short&&fuse){fuse=false;fuseEver=true;sfx('bad')}
   const S2=fuse?S:{...S,closed:false,route:[]};const route=new Set(S2.route);
   for(let i=0;i<N;i++){const b=btn(i);b.classList.toggle('con',S.on.has(i)&&!route.has(i));b.classList.toggle('fl',route.has(i));b.classList.toggle('stop',S.stop.has(i));b.setAttribute('aria-label',lbl(i));
    const d=$('.dts',b);if(d)d.innerHTML='';const b2=$('.b2',b);if(b2){b2.setAttribute('fill',S2.closed?'#F3D98E':'#E8E4D8');b2.style.filter=S2.closed?'drop-shadow(0 0 7px #F2C94C)':''}}
   S2.route.forEach((i,j)=>{const r=Math.floor(i/n),c=i%n;const dir=(a,b2)=>{if(b2==null)return null;const ar=Math.floor(b2/n),ac=b2%n;return[ar-r,ac-c]};
    const inD=j?dir(i,S2.route[j-1]):[0,-1],outD=j<S2.route.length-1?dir(i,S2.route[j+1]):[0,1];
    $('.dts',btn(i)).innerHTML=`<line x1="${50+inD[1]*50}" y1="${50+inD[0]*50}" x2="50" y2="50"/><line x1="50" y1="50" x2="${50+outD[1]*50}" y2="${50+outD[0]*50}"/>`});
   $('.ovw',box).innerHTML=ovSvg(S2);const fb=$('#cfb',box);fb.textContent=msg(S.short?S:S2);fb.className='fb '+(S2.closed?'ok':S.short||!fuse?'bad':'');
   const fz=$('#cfuse',box);if(fz)fz.hidden=fuse;return S2}
  function win(){done=true;wins++;sfx('win');const fk=load==='fan'?'motor':fuseEver?'fuse':l2I>=0?'ser':gapI>=0?'ins':swI>=0?'sw':(wins%2?'loop':'metal');
   const first=!hinted&&!fuseEver&&taps<=par+(pre?6:3);
   const head0=load==='fan'?tl4('The fan spins!','Ventilyator aylanyapti!','Вентилятор крутится!','المروحة تدور!'):load==='lantern'?tl4('The lantern is lit!','Fonus yondi!','Фонарь горит!','أضاء الفانوس!'):tl4('The lamp is on!','Chiroq yondi!','Лампа горит!','أضاء المصباح!');
   let msg2=`${head0} ${la4(CI_FACTS[fk])}`;
   if(m==='m'){const lit=(ctx.p.ciMasjid||0)+1;if(lit>=6){ctx.p.ciMasjid=0;msg2=tl4('All six lanterns glow in the courtyard at Maghrib! ','Shomda hovlidagi oltita fonus ham yonib turibdi! ','Все шесть фонарей светятся во дворе в час магриба! ','الفوانيس الستة كلها تضيء الساحة عند المغرب! ')+la4(CI_FACTS[fk]);$('svg[aria-label="masjid courtyard"]',box).outerHTML=ciMasjid(6,true)}else{ctx.p.ciMasjid=lit;$('svg[aria-label="masjid courtyard"]',box).outerHTML=ciMasjid(lit,false)}save()}
   if(m==='d'){const dd=ctx.p.ciDaily&&ctx.p.ciDaily.d===labDay()?ctx.p.ciDaily:{d:labDay()};const again=!!dd.won;dd.best=Math.min(dd.best||1e9,taps);dd.won=1;ctx.p.ciDaily=dd;save();
    if(again){ctx.play('circuits');$('#cfb',box).textContent=`${head0} ${tl4('Turns','Burashlar','Поворотов','التدويرات')}: ${taps} · ${tl4('Your best','Eng yaxshi natijangiz','Твой рекорд','أفضل نتيجة لك')}: ${dd.best}. ${tl4('Come back tomorrow for a new puzzle.','Ertaga yangi boshqotirma uchun qayting.','Возвращайся завтра за новой задачей.','عد غدًا للغز جديد.')}`;return}
    msg2+=` ${tl4('Turns','Burashlar','Поворотов','التدويرات')}: ${taps}.`}
   if(pre)say(msg2,lang);ctx.win(msg2,first,start,'circuits')}
  $$('.cc',box).forEach(b=>b.onclick=()=>{if(done||ctx.busy)return;const i=+b.dataset.i;
   if(kind[i]==='w'){k[i]++;taps++;sfx('tap');$('.rt',b).style.transform=`rotate(${k[i]*90}deg)`}
   else if(kind[i]==='sw'){swOn=!swOn;sfx('pop');b.innerHTML=cellSvg(i)}
   else if(kind[i]==='gap'){const mb=$('#cmat',box);mb.hidden=false;mb.innerHTML=`<p class="hint" style="width:100%;text-align:center;margin:0">${esc(tl4('What goes in the gap?','Boʻshliqqa nima qoʻyamiz?','Что положим в промежуток?','ماذا نضع في الفجوة؟'))}</p>`+shuffle(CI_MAT).map(x=>`<button class="btn" data-k="${x.k}"><svg width="22" height="22" viewBox="0 0 20 20"><rect x="2" y="2" width="16" height="16" rx="4" fill="${x.col}"/></svg>${esc(la4(x.n))}</button>`).join('');
    $$('[data-k]',mb).forEach(c=>c.onclick=()=>{mat=CI_MAT.find(x=>x.k===c.dataset.k);sfx('pop');say(la4(mat.n),lang);mb.hidden=true;btn(gapI).innerHTML=cellSvg(gapI);
     const S=upd();if(!S.closed){const f=$('#cfb',box);f.textContent=`${la4(mat.n)}: ${mat.c?tl4('a conductor — it lets current through.','oʻtkazgich — tokni oʻtkazadi.','проводник — пропускает ток.','موصل — يمرّر التيار.'):tl4('an insulator — it blocks current.','izolyator — tokni toʻsadi.','изолятор — не пропускает ток.','عازل — يمنع التيار.')}`}else win()});return}
   const S=upd();if(S.closed)win()});
  $('#chint',box).onclick=()=>{if(done)return;hinted=true;sfx('whoosh');const bad=wPath.find(i=>!fits(i));
   if(bad!=null){while(!fits(bad))k[bad]++;$('.rt',btn(bad)).style.transform=`rotate(${k[bad]*90}deg)`}else if(swI>=0&&!swOn){swOn=true;btn(swI).innerHTML=cellSvg(swI)}else if(gapI>=0&&!(mat&&mat.c)){mat=CI_MAT[0];btn(gapI).innerHTML=cellSvg(gapI)}
   else if(shortK>=0){const j=(n-1)*n+shortK;let g2=0;while(cur(j)&4&&g2++<4)k[j]++;$('.rt',btn(j)).style.transform=`rotate(${k[j]*90}deg)`;fuse=true}
   const S=upd();if(S.closed)win()};
  const fz=$('#cfuse',box);if(fz)fz.onclick=()=>{fuse=true;const S=sim();if(S.short){fuse=false;$('#cfb',box).textContent=tl4('First turn the piece that touches the bottom wire, so the current cannot skip the lamp.','Avval pastki simga tegib turgan boʻlakni buring, shunda tok chiroqni chetlab oʻtolmaydi.','Сначала поверни деталь, которая касается нижнего провода, чтобы ток не обходил лампу.','أدِر أولًا القطعة التي تلمس السلك السفلي، حتى لا يتجاوز التيار المصباح.');return}sfx('pop');if(upd().closed)win()};
  upd();
 }
 // ---------- CONDUCTOR SORT ----------
 function sorter(box){const items=shuffle(CI_ITEMS);let i=0,ok=0;
  const circ=(it,placed,lit)=>`<svg viewBox="0 0 300 150" style="width:100%;max-width:420px;display:block;margin:0 auto" aria-hidden="true"><path d="M60 40H120M180 40H250V75M250 115V130H40V40H60" stroke="${lit?'#D9A441':'#B9B3A4'}" stroke-width="7" fill="none" stroke-linejoin="round"/>
   <rect x="22" y="60" width="36" height="60" rx="7" fill="#5E6B57"/><rect x="22" y="60" width="36" height="20" rx="6" fill="#D9A441"/><text x="40" y="54" text-anchor="middle" font-weight="900" font-size="18" fill="var(--ink)">+</text>
   <circle cx="250" cy="92" r="20" fill="${lit?'#FFE27A':'#EDE8DA'}" stroke="#8C8470" stroke-width="4" ${lit?'style="filter:drop-shadow(0 0 14px #F2C94C)"':''}/>
   <rect x="124" y="16" width="52" height="48" rx="8" fill="none" stroke="var(--mut)" stroke-width="3" stroke-dasharray="${placed?'0':'6 5'}"/>${placed?`<g transform="translate(130 20)">${it.s}</g>`:''}</svg>`;
  function ask(){const it=items[i],nm=la4(it.n);
   box.innerHTML=`<div class="labcard" style="text-align:center">${circ(it,false,false)}<div style="margin-top:6px">${ciIco(it.s,64)}<div style="font-weight:800">${esc(nm)}</div></div><p class="small muted">${i+1} / ${items.length}</p></div><div id="cq"></div><p class="fb" id="cfb" aria-live="polite"></p><div class="row" id="cnx"></div>`;
   safety(box);
   labAsk($('#cq',box),{q:tl4(`Will the lamp light with the ${nm.toLowerCase()} in the gap?`,`Boʻshliqda ${nm.toLowerCase()} boʻlsa, chiroq yonadimi?`,`Загорится ли лампа, если в промежутке ${nm.toLowerCase()}?`,`هل يضيء المصباح إذا وضعنا ${nm} في الفجوة؟`),
    opts:[{t:tl4('Yes — it lets current through','Ha — tokni oʻtkazadi','Да — пропускает ток','نعم — يمرّر التيار')},{t:tl4('No — it blocks current','Yoʻq — tokni toʻsadi','Нет — не пропускает ток','لا — يمنع التيار')}],
    onSubmit(s){const right=(s===0)===!!it.c;if(right)ok++;sfx(right?'good':'bad');$('.labcard svg',box).outerHTML=circ(it,true,it.c);
     const ex=it.c?tl4(`${nm} is metal — a conductor. The lamp lights!`,`${nm} — metall, oʻtkazgich. Chiroq yondi!`,`${nm} — металл, проводник. Лампа горит!`,`${nm} من المعدن — موصل. أضاء المصباح!`):tl4(`${nm} is an insulator. It blocks the current, so the lamp stays off.`,`${nm} — izolyator. U tokni toʻsadi, chiroq yonmaydi.`,`${nm} — изолятор. Он не пропускает ток, лампа не горит.`,`${nm} عازل. يمنع التيار، فيبقى المصباح مطفأً.`);
     const fb=$('#cfb',box);fb.className='fb '+(right?'ok':'bad');fb.textContent=(right?tl4('Right! ','Toʻgʻri! ','Верно! ','صحيح! '):tl4('Look: ','Qarang: ','Смотри: ','انظر: '))+ex;if(pre)say(ex,lang);
     $('#cnx',box).innerHTML=`<button class="btn pri">${tl4('Next','Keyingisi','Дальше','التالي')}</button>`;$('#cnx button',box).onclick=()=>{i++;i<items.length?ask():end()}}})}
  function end(){const note=tl4('Water: pure water barely conducts, but tap water does. Never mix water and plugs!','Suv: toza suv tokni deyarli oʻtkazmaydi, joʻmrak suvi esa oʻtkazadi. Hech qachon suv va vilkani aralashtirmang!','Вода: чистая вода почти не проводит ток, а водопроводная проводит. Никогда не соединяй воду и розетки!','الماء: الماء النقي بالكاد يوصل التيار، أما ماء الصنبور فيوصله. لا تجمع أبدًا بين الماء والقوابس!');
   const s=`${tl4('You got','Siz topdingiz','Ты угадал(а)','أجبت صحيحًا عن')} ${ok} / ${items.length}. ${note}`;
   if(ok>=7||pre)ctx.win(s,ok===items.length,start,'circuits');else ctx.lose(s,start)}
  ask()}
 // ---------- SERIES vs PARALLEL LAB ----------
 function seriesLab(box){const SC=shuffle([{w:'s',a:'close',r:1},{w:'p',a:'close',r:0},{w:'s',a:'remove',r:0},{w:'p',a:'remove',r:1}]).concat(ctx.L>=2?[{w:'home',a:'home',r:1}]:[]);let i=0,ok=0;
  function draw(w,sw,bOut,glow){const col=sw&&glow!=='off'?'#D9A441':'#B9B3A4';const L=(x,y,g,out)=>out?`<circle cx="${x}" cy="${y}" r="16" fill="none" stroke="var(--mut)" stroke-width="3" stroke-dasharray="5 5"/>`:`<circle class="lmp" cx="${x}" cy="${y}" r="16" fill="${g==='bright'?'#FFE27A':g==='dim'?'#F3D98E':'#EDE8DA'}" stroke="#8C8470" stroke-width="4" ${g!=='off'?`style="filter:drop-shadow(0 0 ${g==='bright'?14:6}px #F2C94C)"`:''}/>`;
   const swp=`<circle cx="120" cy="150" r="5" fill="#8C8470"/><circle cx="160" cy="150" r="5" fill="#8C8470"/><line x1="120" y1="150" x2="${sw?160:154}" y2="${sw?150:128}" stroke="var(--brass)" stroke-width="6" stroke-linecap="round"/>`;
   const bat=`<rect x="24" y="66" width="32" height="48" rx="6" fill="#5E6B57"/><rect x="24" y="66" width="32" height="16" rx="5" fill="#D9A441"/><text x="40" y="60" text-anchor="middle" font-weight="900" fill="var(--ink)">+</text>`;
   const gA=glow,gB=bOut?'off':glow;
   if(w==='s')return `<svg viewBox="0 0 300 180">${'<path d="M40 66V30H104M136 30H184M216 30H260V150H160M120 150H40V114" stroke="'+col+'" stroke-width="6" fill="none" stroke-linejoin="round"/>'}${bat}${swp}${L(120,30,gA,false)}${L(200,30,gB,bOut)}<text x="120" y="62" text-anchor="middle" font-size="13" fill="var(--mut)">A</text><text x="200" y="62" text-anchor="middle" font-size="13" fill="var(--mut)">B</text></svg>`;
   return `<svg viewBox="0 0 300 180"><path d="M40 66V30H260V150H160M120 150H40V114M190 30V74M190 106V150M260 30V74M260 106V150" stroke="${col}" stroke-width="6" fill="none" stroke-linejoin="round"/>${bat}${swp}${L(190,90,gA,false)}${L(260,90,gB,bOut)}<text x="166" y="94" text-anchor="middle" font-size="13" fill="var(--mut)">A</text><text x="236" y="94" text-anchor="middle" font-size="13" fill="var(--mut)">B</text></svg>`}
  function ask(){const s=SC[i];const wn=s.w==='s'?tl4('Series: both lamps on one loop.','Ketma-ket: ikkala chiroq bitta halqada.','Последовательно: обе лампы в одной цепи.','على التوالي: المصباحان على حلقة واحدة.'):tl4('Parallel: each lamp has its own loop.','Parallel: har bir chiroqning oʻz halqasi bor.','Параллельно: у каждой лампы своя цепь.','على التوازي: لكل مصباح حلقته الخاصة.');
   let q,opts,pic0;
   if(s.a==='close'){q=tl4('What happens when we close the switch?','Kalitni yopsak nima boʻladi?','Что будет, если замкнуть выключатель?','ماذا يحدث عندما نغلق المفتاح؟');opts=[tl4('Both glow bright','Ikkalasi yorqin yonadi','Обе горят ярко','يضيء كلاهما بقوة'),tl4('Both glow dim','Ikkalasi xira yonadi','Обе горят тускло','يضيء كلاهما بخفوت'),tl4('Nothing lights','Hech narsa yonmaydi','Ничего не горит','لا شيء يضيء')];pic0=draw(s.w,false,false,'off')}
   else if(s.a==='remove'){q=tl4('The switch is closed. What happens if we take lamp B out?','Kalit yopiq. B chiroqni olib qoʻysak nima boʻladi?','Выключатель замкнут. Что будет, если вынуть лампу B?','المفتاح مغلق. ماذا يحدث إذا أخرجنا المصباح B؟');opts=[tl4('Lamp A goes out','A chiroq oʻchadi','Лампа A гаснет','ينطفئ المصباح A'),tl4('Lamp A stays on','A chiroq yonib qoladi','Лампа A продолжает гореть','يبقى المصباح A مضاءً')];pic0=draw(s.w,true,false,s.w==='s'?'dim':'bright')}
   else{q=tl4('At home, one bulb breaks but the other lights stay on. How is a home wired?','Uyda bitta lampochka kuysa ham, boshqalari yonib turadi. Uy qanday ulangan?','Дома одна лампочка перегорела, а другие горят. Как подключены лампы в доме?','في البيت، يتعطل مصباح وتبقى الأضواء الأخرى مضاءة. كيف تُوصَل أسلاك البيت؟');opts=[tl4('In series','Ketma-ket','Последовательно','على التوالي'),tl4('In parallel','Parallel','Параллельно','على التوازي')];pic0=draw('p',true,true,'bright')}
   box.innerHTML=`<div class="labcard cisp">${s.a!=='home'?`<p style="margin:0 0 6px;font-weight:800">${esc(wn)}</p>`:''}${pic0}<p class="small muted" style="margin:4px 0 0">${i+1} / ${SC.length}</p></div><div id="cq"></div><p class="fb" id="cfb" aria-live="polite"></p><div class="row" id="cnx"></div>`;
   labAsk($('#cq',box),{q:tl4('Predict first! ','Avval taxmin qiling! ','Сначала предскажи! ','توقّع أولًا! ')+q,opts:opts.map(t=>({t})),onSubmit(sel){const right=sel===s.r;if(right)ok++;sfx(right?'good':'bad');
    const after=s.a==='close'?draw(s.w,true,false,s.w==='s'?'dim':'bright'):s.a==='remove'?draw(s.w,true,true,s.w==='s'?'off':'bright'):draw('p',true,true,'bright');$('.cisp svg',box).outerHTML=after;
    const ex=s.a==='close'?(s.w==='s'?la4(CI_FACTS.ser):tl4('In parallel, each lamp gets the full push of the battery, so both stay bright.','Parallel ulanganda har bir chiroq batareyaning toʻliq kuchini oladi, ikkalasi ham yorqin.','При параллельном подключении каждая лампа получает полную силу батарейки — обе яркие.','على التوازي يأخذ كل مصباح دفعة البطارية كاملة، فيبقى كلاهما ساطعًا.'))
     :s.a==='remove'?(s.w==='s'?tl4('In series there is only one loop. Take a lamp out and the loop breaks, so A goes out too.','Ketma-ket ulanishda bitta halqa bor. Chiroqni olsangiz, halqa uziladi va A ham oʻchadi.','В последовательной цепи только один путь. Вынешь лампу — цепь разорвётся, и A погаснет.','على التوالي توجد حلقة واحدة فقط. أخرج مصباحًا فتنقطع الحلقة وينطفئ A أيضًا.'):tl4('In parallel, lamp A still has its own complete loop, so it stays on.','Parallel ulanishda A chiroqning oʻz toʻliq halqasi bor, shuning uchun yonib qoladi.','При параллельном подключении у лампы A остаётся своя замкнутая цепь — она горит.','على التوازي يبقى للمصباح A حلقته الكاملة، فيظل مضاءً.'))
     :tl4('Homes are wired in parallel, so one broken bulb does not switch off the rest.','Uylar parallel ulanadi, shuning uchun bitta lampochka kuysa, qolganlari oʻchmaydi.','В домах лампы подключены параллельно, поэтому одна перегоревшая не выключает остальные.','تُوصَل البيوت على التوازي، فلا يطفئ مصباح معطل باقي الأضواء.');
    const fb=$('#cfb',box);fb.className='fb '+(right?'ok':'bad');fb.textContent=(right?tl4('Right! ','Toʻgʻri! ','Верно! ','صحيح! '):tl4('Look: ','Qarang: ','Смотри: ','انظر: '))+ex;if(pre)say(ex,lang);
    $('#cnx',box).innerHTML=`<button class="btn pri">${tl4('Next','Keyingisi','Дальше','التالي')}</button>`;$('#cnx button',box).onclick=()=>{i++;i<SC.length?ask():end()}}})}
  function end(){const s=`${tl4('Predictions right','Toʻgʻri taxminlar','Верных прогнозов','توقعات صحيحة')}: ${ok} / ${SC.length}. ${la4(CI_FACTS.ser)}`;(ok>=SC.length-1||pre)?ctx.win(s,ok===SC.length,start,'circuits'):ctx.lose(s,start)}
  ask()}
 // ---------- OHM'S CHALLENGE (13+) ----------
 function ohm(box){const VS=[1.5,3,4.5],RS=[1,1.5,3,5,10];const BANDS=[[.25,.35],[.4,.5],[.55,.65],[.85,1.05],[1.4,1.6],[2.8,3.1]];const B=pick(BANDS);let v=0,r=4,checks=0;
  const fmt=x=>(Math.round(x*100)/100).toString();
  function draw(){const I=VS[v]/RS[r],burn=I>3.2,g=burn?0:Math.min(1,I/2);
   box.innerHTML=`<div class="ciohm"><p class="prompt">${esc(tl4(`Pick a battery and a resistor so the current is between ${B[0]} A and ${B[1]} A.`,`Tok ${B[0]} A va ${B[1]} A orasida boʻlishi uchun batareya va rezistor tanlang.`,`Выбери батарейку и резистор, чтобы ток был от ${B[0]} А до ${B[1]} А.`,`اختر بطارية ومقاومة ليكون التيار بين ${B[0]} و${B[1]} أمبير.`))}</p>
   <label>${tl4('Battery','Batareya','Батарейка','البطارية')} (V)</label><div class="seg" id="ov">${VS.map((x,j)=>`<button class="${j===v?'on':''}" data-v="${j}" aria-pressed="${j===v}">${x} V</button>`).join('')}</div>
   <label>${tl4('Resistor','Rezistor','Резистор','المقاومة')} (Ω)</label><div class="seg" id="or">${RS.map((x,j)=>`<button class="${j===r?'on':''}" data-r="${j}" aria-pressed="${j===r}">${x} Ω</button>`).join('')}</div>
   <div class="labcard" style="text-align:center"><svg viewBox="0 0 120 70" width="120" aria-hidden="true"><circle cx="60" cy="32" r="24" fill="${burn?'#7A7468':g>0?`rgb(255,${Math.round(240-60*g)},${Math.round(200-120*g)})`:'#EDE8DA'}" stroke="#8C8470" stroke-width="4" ${g>0?`style="filter:drop-shadow(0 0 ${Math.round(4+16*g)}px #F2C94C)"`:''}/></svg>
   <div class="meter">I = V ÷ R = ${VS[v]} ÷ ${RS[r]} = ${fmt(I)} A</div>${burn?`<p class="fb bad">${esc(tl4('Too much current — this lamp would burn out!','Tok juda koʻp — bu chiroq kuyib qoladi!','Слишком большой ток — лампа перегорит!','تيار كبير جدًا — سيحترق هذا المصباح!'))}</p>`:''}</div>
   <div class="row"><button class="btn pri" id="ochk">${tl4('Submit','Tekshirish','Проверить','تحقّق')}</button></div><p class="fb" id="cfb" aria-live="polite"></p></div>`;
   $$('[data-v]',box).forEach(b=>b.onclick=()=>{v=+b.dataset.v;sfx('tap');draw()});$$('[data-r]',box).forEach(b=>b.onclick=()=>{r=+b.dataset.r;sfx('tap');draw()});
   $('#ochk',box).onclick=()=>{checks++;const I=VS[v]/RS[r];if(I>=B[0]-1e-9&&I<=B[1]+1e-9){sfx('win');ctx.win(tl4(`${fmt(I)} A — right in the target! More volts push more current; more ohms resist it.`,`${fmt(I)} A — aynan nishonda! Koʻproq volt koʻproq tok beradi, koʻproq om esa unga qarshilik qiladi.`,`${fmt(I)} А — точно в цель! Больше вольт — больше ток, больше ом — сильнее сопротивление.`,`${fmt(I)} أمبير — في الهدف تمامًا! الجهد الأكبر يدفع تيارًا أكبر، والمقاومة الأكبر تعيقه.`),checks===1,start,'circuits')}
    else{sfx('bad');const f=$('#cfb',box);f.className='fb bad';f.textContent=I<B[0]?tl4('Too little current. Try more volts or fewer ohms.','Tok kam. Koʻproq volt yoki kamroq om tanlang.','Ток слишком мал. Добавь вольт или убавь ом.','التيار قليل. جرّب جهدًا أكبر أو مقاومة أقل.'):tl4('Too much current. Try fewer volts or more ohms.','Tok koʻp. Kamroq volt yoki koʻproq om tanlang.','Ток слишком велик. Убавь вольты или добавь ом.','التيار كثير. جرّب جهدًا أقل أو مقاومة أكبر.')}}}
  draw()}
 start();
}});
