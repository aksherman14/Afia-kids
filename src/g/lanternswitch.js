G('lanternswitch',{title:'Lantern Switch',subj:'Logic',ages:[7,18],desc:'Tap a lantern to switch it and its neighbours. Light every lantern!',
 t4:{en:'Lantern Switch',uz:'Fonar kaliti',ru:'Фонарики',ar:'مفتاح الفوانيس'},
 d4:{en:'Tap a lantern to switch it and its neighbours. Light every lantern!',uz:'Fonarni bossangiz, u va qoʻshnilari almashadi. Hamma fonarlarni yoqing!',ru:'Нажми на фонарь — он и его соседи переключатся. Зажги все фонари!',ar:'اضغط فانوسًا فيتبدّل هو وجيرانه. أضئ كل الفوانيس!'},
 run(ctx){
 css('lscss',`.lsm{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 8px}.lsm .chip{max-width:none}.lsmd{text-align:center;font-size:14px;color:var(--mut);margin:0 auto 8px;max-width:520px}.lsm .chip.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .lshead{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;text-align:center}.lshead .prompt{margin:4px 0}
 .lspat{display:inline-grid;gap:2px;padding:4px;border-radius:8px;background:var(--soft);vertical-align:middle}.lspat i{width:9px;height:9px;border-radius:2px;background:var(--line)}.lspat i.lson{background:#E0A93B}.lspat i.lsme{background:#B0413E}
 .lsbd{--n:3;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:clamp(4px,1.4vw,10px);width:min(100%,calc(var(--n)*104px),560px);margin:8px auto 0;padding:clamp(8px,2.4vw,16px);border-radius:22px;
  background:radial-gradient(120% 90% at 50% 0%,#2B3F5C,#141D2B);box-shadow:inset 0 0 0 2px rgb(255 255 255/.06),0 10px 26px rgb(0 0 0/.18);touch-action:manipulation;user-select:none;-webkit-user-select:none}
 .lsbd button{position:relative;aspect-ratio:1;border:0;border-radius:14px;background:rgb(255 255 255/.04);padding:6%;display:grid;place-items:center;cursor:pointer;transition:background .2s}
 .lsbd button:focus-visible{outline:3px solid #F2D58A;outline-offset:1px}
 .lsbd.lspre button{min-height:72px}
 .lsbd .pic{position:absolute;left:8%;top:8%;width:84%;height:84%;max-width:none;object-fit:contain;pointer-events:none;transition:filter .25s,transform .15s;filter:grayscale(.9) brightness(.42) contrast(.9)}
 .lsbd button.lson{background:radial-gradient(circle at 50% 55%,rgb(255 200 90/.38),rgb(255 200 90/0) 70%)}
 .lsbd button.lson .pic{filter:drop-shadow(0 0 8px rgb(255 196 80/.9)) brightness(1.06)}
 .lsbd button:active .pic{transform:scale(.92)}
 .lsbd button.lshint{box-shadow:0 0 0 3px #8FCBAE,0 0 16px #8FCBAE;animation:lsh 1s 3 alternate}@keyframes lsh{to{box-shadow:0 0 0 5px #8FCBAE,0 0 26px #8FCBAE}}
 .lsbd.lswon button .pic{animation:lsw .5s ease-out}@keyframes lsw{50%{transform:scale(1.12)}}
 .lsfact{max-width:560px;margin:12px auto 0;padding:12px 14px;border-radius:14px;background:var(--soft);line-height:1.5}`);
 const TX={
  m_classic:{en:'Classic',uz:'Klassik',ru:'Классика',ar:'الكلاسيكي'},m_diag:{en:'+ Diagonal',uz:'+ Diagonal',ru:'+ Диагонали',ar:'+ قُطري'},m_knight:{en:'Knight’s move',uz:'Ot yurishi',ru:'Ход коня',ar:'نقلة الحصان'},m_daily:{en:'Daily puzzle',uz:'Kunlik jumboq',ru:'Задача дня',ar:'لغز اليوم'},
  p_classic:{en:'Light every lantern! A tap switches the lantern and the ones next to it.',uz:'Hamma fonarlarni yoqing! Bosish fonarni va yonidagilarni almashtiradi.',ru:'Зажги все фонари! Нажатие переключает фонарь и соседние с ним.',ar:'أضئ كل الفوانيس! الضغطة تبدّل الفانوس والذي بجانبه.'},
  p_diag:{en:'Light every lantern! A tap switches the lantern and all 8 around it.',uz:'Hamma fonarlarni yoqing! Bosish fonarni va atrofidagi 8 tasini almashtiradi.',ru:'Зажги все фонари! Нажатие переключает фонарь и все 8 вокруг него.',ar:'أضئ كل الفوانيس! الضغطة تبدّل الفانوس والثمانية حوله.'},
  p_knight:{en:'Light every lantern! A tap switches the lantern and the ones a knight’s move away.',uz:'Hamma fonarlarni yoqing! Bosish fonarni va ot yurishidagi fonarlarni almashtiradi.',ru:'Зажги все фонари! Нажатие переключает фонарь и те, что на расстоянии хода коня.',ar:'أضئ كل الفوانيس! الضغطة تبدّل الفانوس والفوانيس على بُعد نقلة حصان.'},
  how:{en:'The small picture shows which lanterns one tap switches.',uz:'Kichik rasm bitta bosish qaysi fonarlarni almashtirishini koʻrsatadi.',ru:'Маленькая схема показывает, какие фонари переключает одно нажатие.',ar:'الصورة الصغيرة تبيّن الفوانيس التي تبدّلها ضغطة واحدة.'},
  taps:{en:'Taps',uz:'Bosishlar',ru:'Нажатия',ar:'الضغطات'},fewest:{en:'Fewest',uz:'Eng kami',ru:'Минимум',ar:'الأقل'},
  undo:{en:'Undo',uz:'Orqaga',ru:'Отменить',ar:'تراجع'},hint:{en:'Hint',uz:'Yordam',ru:'Подсказка',ar:'تلميح'},restart:{en:'Restart',uz:'Qaytadan',ru:'Заново',ar:'من جديد'},listen:{en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'},
  hintMsg:{en:'Try the glowing lantern. (No first-try star this round.)',uz:'Yongan fonarni bosib koʻring. (Bu safar “birinchi urinish” yoʻq.)',ru:'Попробуй подсвеченный фонарь. (В этом раунде без «с первой попытки».)',ar:'جرّب الفانوس المتوهّج. (بلا نجمة المحاولة الأولى هذه المرة.)'},
  w3:{en:'All lit in {m} taps — the fewest possible!',uz:'{m} ta bosishda hammasi yondi — eng kami!',ru:'Все горят за {m} нажатий — это минимум!',ar:'أُضيئت كلها في {m} ضغطة — الأقل!'},
  w2:{en:'All lit in {m} taps! Fewest possible: {o}.',uz:'{m} ta bosishda hammasi yondi! Eng kami: {o}.',ru:'Все горят за {m} нажатий! Минимум: {o}.',ar:'أُضيئت كلها في {m} ضغطة! الأقل: {o}.'},
  wPre:{en:'Every lantern is shining!',uz:'Hamma fonarlar yonyapti!',ru:'Все фонари сияют!',ar:'كل الفوانيس تضيء!'},
  dailyDone:{en:'Solved again! Today’s daily star is already yours.',uz:'Yana yechildi! Bugungi yulduz allaqachon sizniki.',ru:'Снова решено! Звезда дня уже твоя.',ar:'حُلّ مرة أخرى! نجمة اليوم لك بالفعل.'},
  lantern:{en:'Lantern {r}-{c}',uz:'Fonar {r}-{c}',ru:'Фонарь {r}-{c}',ar:'فانوس {r}-{c}'},lit:{en:'lit',uz:'yoniq',ru:'горит',ar:'مضاء'},dark:{en:'dark',uz:'oʻchiq',ru:'не горит',ar:'مطفأ'},
  why:{en:'The maths behind it',uz:'Ortidagi matematika',ru:'Математика игры',ar:'الرياضيات وراءها'},
  fact:{en:'Tapping a lantern twice does nothing, and the order of taps does not matter. So a solution is just a set of lanterns to tap once. Each lantern gives one equation “taps around me add up to odd or even” — counting in mod 2, where 1 + 1 = 0. Solving all the equations at once (Gaussian elimination) finds the fewest taps. Some grids, like 5×5, have puzzles with no answer at all, so this game only makes puzzles that it has checked are solvable.',uz:'Fonarni ikki marta bosish hech narsani oʻzgartirmaydi, bosish tartibi ham muhim emas. Demak, yechim — bir martadan bosiladigan fonarlar toʻplami. Har bir fonar bitta tenglama beradi: “atrofimdagi bosishlar toq yoki juft”. Bu 2 modulida sanash, unda 1 + 1 = 0. Hamma tenglamalarni birga yechish (Gauss usuli) eng kam bosishni topadi. Baʼzi jadvallarda, masalan 5×5 da, yechimi yoʻq holatlar bor, shuning uchun bu oʻyin faqat yechimi tekshirilgan jumboqlarni beradi.',ru:'Нажать на фонарь дважды — всё равно что не нажимать, а порядок нажатий не важен. Значит, решение — это просто набор фонарей, на которые нажимают по одному разу. Каждый фонарь даёт одно уравнение «сумма нажатий вокруг меня чётная или нечётная» — это счёт по модулю 2, где 1 + 1 = 0. Решая все уравнения сразу (метод Гаусса), находим минимум нажатий. У некоторых сеток, например 5×5, бывают позиции без решения, поэтому игра даёт только проверенные решаемые задачи.',ar:'الضغط على الفانوس مرتين لا يغيّر شيئًا، وترتيب الضغطات لا يهم. إذن الحل مجموعة فوانيس يُضغط كل منها مرة واحدة. كل فانوس يعطي معادلة: «مجموع الضغطات حولي فردي أو زوجي» — أي العدّ بباقي القسمة على 2، حيث 1 + 1 = 0. حلّ المعادلات كلها معًا (حذف غاوس) يعطي أقل عدد من الضغطات. بعض الشبكات مثل 5×5 فيها أوضاع بلا حل، لذلك لا تعطي هذه اللعبة إلا ألغازًا تأكدت أنها قابلة للحل.'}};
 const t=(k,v={})=>L4(TX[k]).replace(/\{(\w+)\}/g,(_,x)=>v[x]);
 const p=ctx.p,lang=curLang(),LA=langAttr(),pre=isPreReader(p),age=p.age!=null?p.age:(p.grade!=null?p.grade+6:9);
 const PAT={classic:[[0,0],[1,0],[-1,0],[0,1],[0,-1]],diag:[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],knight:[[0,0],[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]};
 const MODES=[['classic',0],['diag',10],['knight',12],['daily',8]].filter(m=>age>=m[1]||p.role==='parent').map(m=>m[0]);
 let mode=MODES.includes(p.lsMode)?p.lsMode:'classic';
 let n,pat,st,start,taps,hist,hinted,opt,R=Math.random,dailyDone=false,lock=false;
 const rng=s=>()=>{s=s+0x6D2B79F5|0;let x=Math.imul(s^s>>>15,1|s);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296};
 const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h|0};
 // ---- difficulty: start point by age, then level tier ----
 const start0=age<=8?0:age<=11?1:age<=14?2:3;
 const step=()=>Math.min(5,start0+tier(ctx,4));// 0..5
 const LAD={classic:[[3,2],[3,4],[4,5],[5,7],[5,10],[6,13]],diag:[[3,3],[4,4],[4,6],[5,7],[5,9],[6,11]],knight:[[3,3],[4,4],[4,6],[5,7],[5,9],[6,11]]};
 const nb=i=>{const r=Math.floor(i/n),c=i%n,o=[];for(const[dr,dc]of pat){const y=r+dr,x=c+dc;if(y>=0&&y<n&&x>=0&&x<n)o.push(y*n+x)}return o};
 const press=(s,i)=>{for(const j of nb(i))s[j]^=1};
 // ---- solver: Gaussian elimination over GF(2); enumerate the null space for the fewest taps ----
 function solveMin(s){const N=n*n,A=[];for(let i=0;i<N;i++){const row=new Uint8Array(N+1);for(let j=0;j<N;j++)if(nb(j).includes(i))row[j]=1;row[N]=s[i]?0:1;A.push(row)}
  const piv=[];let r=0;for(let c=0;c<N&&r<N;c++){let k=r;while(k<N&&!A[k][c])k++;if(k===N)continue;[A[r],A[k]]=[A[k],A[r]];for(let q=0;q<N;q++)if(q!==r&&A[q][c])for(let z=c;z<=N;z++)A[q][z]^=A[r][z];piv.push(c);r++}
  for(let q=r;q<N;q++)if(A[q][N])return null;
  const isP=new Set(piv),free=[...Array(N).keys()].filter(c=>!isP.has(c));
  const build=mask=>{const x=new Uint8Array(N);free.forEach((f,k)=>x[f]=(mask>>k)&1);for(let q=piv.length-1;q>=0;q--){const c=piv[q];let v=A[q][N];for(const f of free)if(A[q][f]&&x[f])v^=1;x[c]=v}return x};
  let best=null,bw=1e9;const lim=Math.min(1<<Math.min(free.length,14),16384);
  for(let m=0;m<lim;m++){const x=build(m),w=x.reduce((a,b)=>a+b,0);if(w<bw){bw=w;best=x}}return best}
 function round(){const L=LAD[mode==='daily'?'classic':mode],sp=mode==='daily'?Math.min(5,start0+1):step();pat=PAT[mode==='daily'?'classic':mode];
  let k;if(pre){n=3;k=ctx.lvl<=10?1:2}else{[n,k]=L[sp]}
  R=mode==='daily'?rng(hash('lantern'+dayKey(p)+':'+start0)):Math.random;
  if(mode==='daily'){const r=rec(p);dailyDone=r.lsDaily===dayKey(p)}
  for(let tries=0;tries<60;tries++){st=new Uint8Array(n*n).fill(1);const cells=[...Array(n*n).keys()];for(let i=cells.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[cells[i],cells[j]]=[cells[j],cells[i]]}
   for(let q=0;q<k;q++)press(st,cells[q]);const sol=solveMin(st);opt=sol?sol.reduce((a,b)=>a+b,0):0;if(opt>=Math.max(1,Math.ceil(k*.6)))break}
  start=st.slice();taps=0;hist=[];hinted=false;lock=false;draw(true)}
 const promptText=()=>t(mode==='diag'?'p_diag':mode==='knight'?'p_knight':'p_classic');
 function patHTML(){const sz=mode==='knight'?5:3,h=Math.floor(sz/2);let o='';for(let y=-h;y<=h;y++)for(let x=-h;x<=h;x++){const on=pat.some(([a,b])=>a===y&&b===x);o+=`<i class="${!y&&!x?'lsme':on?'lson':''}"></i>`}return `<span class="lspat" style="grid-template-columns:repeat(${sz},9px)" aria-hidden="true">${o}</span>`}
 const MD={
  daily:{en:'One puzzle a day, the same for the whole family.',uz:'Kuniga bitta jumboq, butun oila uchun bir xil.',ru:'Одна задача в день, одна для всей семьи.',ar:'لغز واحد كل يوم، نفسه لكل العائلة.'}};
 function draw(fresh,won){const pr=promptText(),showOpt=!pre&&age>=9;
  ctx.el.innerHTML=`${MODES.length>1&&!pre?`<div class="lsm">${MODES.map(m=>`<button class="chip ${m===mode?'on':''}" data-m="${m}" aria-pressed="${m===mode}">${esc(t('m_'+m))}</button>`).join('')}</div>${mode==='daily'?`<p class="lsmd"${LA}>${esc(L4(MD.daily))}</p>`:''}`:''}
  <div class="lshead"><p class="prompt"${LA}>${esc(pr)}</p>${sayBtn(pr,lang,esc(t('listen')))}</div>
  <p class="hint" style="text-align:center;margin:0"${LA}>${patHTML()} ${esc(t('how'))}</p>
  <div class="lsbd ${pre?'lspre':''} ${won?'lswon':''}" style="--n:${n}">${[...st].map((v,i)=>`<button class="${v?'lson':''}" data-i="${i}" aria-pressed="${v?'true':'false'}" aria-label="${esc(t('lantern',{r:Math.floor(i/n)+1,c:i%n+1})+', '+t(v?'lit':'dark'))}">${pic('🏮')}</button>`).join('')}</div>
  <div class="row" style="justify-content:center;margin-top:12px;gap:6px">${pre?'':`<span class="pill">${esc(t('taps'))}: ${taps}</span>${showOpt?`<span class="pill">${esc(t('fewest'))}: ${opt}</span>`:''}`}
   <button class="btn sm" id="lsun" ${hist.length?'':'disabled'}>${esc(t('undo'))}</button><button class="btn sm" id="lshi">${esc(t('hint'))}</button><button class="btn sm" id="lsrs">${esc(t('restart'))}</button>${age>=14||p.role==='parent'?`<button class="btn sm" id="lswy">${esc(t('why'))}</button>`:''}</div>
  <div class="fb" id="fb" style="text-align:center"${LA}></div><div id="lsfx"></div>`;
  $$('[data-m]',ctx.el).forEach(b=>b.onclick=()=>{if(ctx.busy)return;mode=b.dataset.m;p.lsMode=mode;save();sfx('tap');round()});
  $$('.lsbd button',ctx.el).forEach(b=>b.onclick=()=>tap(+b.dataset.i));
  $('#lsun',ctx.el).onclick=undo;$('#lshi',ctx.el).onclick=hint;$('#lsrs',ctx.el).onclick=restart;
  if($('#lswy',ctx.el))$('#lswy',ctx.el).onclick=()=>{const f=$('#lsfx',ctx.el);f.innerHTML=f.innerHTML?'':`<div class="lsfact"${LA}>${esc(t('fact'))}</div><div class="row" style="justify-content:center;margin-top:6px">${sayBtn(t('fact'),lang,esc(t('listen')))}</div>`};
  if(fresh)autoSay(pr)}
 function tap(i){if(lock||ctx.busy)return;press(st,i);taps++;hist.push(i);sfx(st[i]?'pop':'tap');draw();check()}
 function undo(){if(lock||!hist.length)return;press(st,hist.pop());taps++;sfx('whoosh');draw()}
 function restart(){if(lock)return;st=start.slice();hist=[];taps=0;sfx('whoosh');draw()}
 function hint(){if(lock||ctx.busy)return;const sol=solveMin(st);if(!sol)return;const i=sol.findIndex(v=>v);if(i<0)return;hinted=true;draw();const b=$(`.lsbd button[data-i="${i}"]`,ctx.el);if(b)b.classList.add('lshint');const f=$('#fb',ctx.el);if(f)f.textContent=t('hintMsg');autoSay(t('hintMsg'))}
 function check(){if(!st.every(v=>v))return;lock=true;draw(false,true);
  const first=!hinted&&taps<=opt+2,msg=pre?t('wPre'):taps<=opt?t('w3',{m:taps}):t('w2',{m:taps,o:opt});
  setTimeout(()=>{if(!ctx.el.isConnected)return;
   if(mode==='daily'){const r=rec(p),dk=dayKey(p);if(dailyDone)return ctx.win(t('dailyDone'),first,round,'logic',{star:false});r.lsDaily=dk;save();return ctx.win(msg,first,round,'logic',{key:'daily'})}
   ctx.win(msg,first,round,'logic')},650)}
 round();
}});
