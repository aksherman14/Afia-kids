// Camel to the Oasis — 30 designed levels (6 stages × 5) on a caravan route, then endless boards.
// Map: S start, O oasis, R rock, D date, K key, G gate (opens with key), W well (refills water).
// Program text: U D L R moves · F forward · < turn left · > turn right · n(…) repeat · u(…) repeat until oasis · ?(yes|no) if blocked ahead · * call ⭐ My Move
const CAMEL_LV=[
 {m:'S..../.RRR./.R.../.R.R./...RO',sol:'R R R R D D D D'},
 {m:'S.R../..R../..R../...../..R.O',sol:'D D D R R R R D'},
 {m:'S..R../.R.R../.R..../.RRRR./....../R....O',sol:'R R D D R R R D D D'},
 {m:'S.R.../..R.R./....R./RRR.R./....R./.R...O',sol:'R D D R R D D D R R'},
 {m:'S..R./.R.R./.R.../.RRR./....O',sol:'R R D D R R D D'},
 {m:'S...../RRRRR./....../....../....../.....O',sol:'5(R) 5(D)'},
 {m:'S...../RRRRR./....../.RRRRR/....../RRRR.O',sol:'5(R) 2(D) 5(L) 2(D) 5(R) D'},
 {m:'S.RRRRR/R..RRRR/RR..RRR/RRR..RR/RRRR..R/RRRRR../RRRRRRO',sol:'6(R D)'},
 {m:'S....../RRRRRR./......./.RRRRRR/......./RRRRRR./O......',sol:'2(6(R) 2(D) 6(L) 2(D))'},
 {m:'S..RRRR/RR...RR/RRRR.../RRRRRR./RRRRRR./RRRRRR./RRRRRRO',sol:'3(R R D) 3(D)'},
 {m:'S..D./.RRR./...../.RRR./D...O',sol:'3(R) 3(L) 4(D) 4(R)'},
 {m:'S...../.RRRR./.R..D./.R.RR./.R..../.....O',sol:'5(R) 2(D) L R 3(D)'},
 {m:'S.R.../..R.../K.R.RR/..G.../..R.R./..R.RO',sol:'2(D) R D 4(R) 2(D)'},
 {m:'S.....D/RRRRR.R/K.....R/RRRGRRR/......./.RRRRR./O......',sol:'6(R) L 2(D) 5(L) 3(R) 2(D) 3(L) 2(D)'},
 {m:'S.D.D.D/RRRRRR./RRRRRR./RRRRRR./RRRRRR./RRRRRR./RRRRRRO',sol:'3(2(R)) 6(D)'},
 {m:'S...RRR/RRR.RRR/RRR.RRR/RRR..../RRRRRR./RRRRRR./RRRRRRO',sol:'2(3(R) 3(D))'},
 {m:'S...../RRRRR./W...../.RRRRR/....../RRRRRO',sol:'5(R) 2(D) 5(L) 2(D) 5(R) D',w:12},
 {m:'S..R.../...R.../...R.../...W.../......./......./......O',sol:'2(3(D) 3(R))',w:8},
 {m:'S..RRRR/RR...RR/RRRR.../RRRRRRO',sol:'3(2(R) D)'},
 {m:'S.D.D.D/RRRRRR./RRRRRR./RRRRRRW/RRRRRR./RRRRRR./RRRRRRO',sol:'3(2(R)) 6(D)',w:9},
 {m:'S..../RRRR./...../...../....O',sol:'4(F) > 4(F)',rel:1},
 {m:'S..../.R.R./...../.R.R./....O',sol:'u(?(>|F))',rel:1},
 {m:'S...../RRRRR./...OR./.RRRR./.RRRR./......',sol:'u(?(>|F))',rel:1},
 {m:'SRO.../.RRRR./.RRRR./.RRRR./.RRRR./......',sol:'u(?(<|F))',rel:1,h:2},
 {m:'S....../RRRRRR./.....R./.RRR.R./.RO..R./.RRRRR./.......',sol:'u(?(>|F))',rel:1},
 {m:'S..RRRR/RR...RR/RRRR.../RRRRRR./RRRRRR./RRRRRR./RRRRRRO',sol:'3(*) 3(D)',fn:'R R D'},
 {m:'S.RRRRR/R.RRRRR/R..RRRR/RR.RRRR/RR..RRR/RRR.RRR/RRR...O',sol:'3(*) 3(R)',fn:'R D D'},
 {m:'........../SR..R..R.O',sol:'3(*)',fn:'U R R D R'},
 {m:'S..RRRR/RR.RRRR/RR.D.RR/RRRR.RR/RRRR..D/RRRRRR./RRRRRRO',sol:'3(*)',fn:'R R D D'},
 {m:'S..RRRR/RR.RRRR/RRWK.RR/RRRR.RR/RRRR.G./RRRRRR./RRRRRRO',sol:'3(*)',fn:'R R D D',w:8}];
let CAMEL_ID=0;
function camParse(s){const tk=String(s||'').replace(/\s+/g,'');let i=0;const nd=o=>(o.id=++CAMEL_ID,o);
 function list(end){const out=[];while(i<tk.length&&!end.includes(tk[i])){const c=tk[i];
  if(/\d/.test(c)){let n='';while(/\d/.test(tk[i]))n+=tk[i++];i++;const b=list(')');i++;out.push(nd({t:'rep',k:+n,s:[b]}))}
  else if(c==='u'){i+=2;const b=list(')');i++;out.push(nd({t:'until',s:[b]}))}
  else if(c==='?'){i+=2;const a=list('|)');i++;const b=list(')');i++;out.push(nd({t:'if',s:[a,b]}))}
  else{i++;out.push(nd(c==='F'?{t:'f'}:c==='<'?{t:'l'}:c==='>'?{t:'r'}:c==='*'?{t:'call'}:{t:'m',d:c}))}}return out}
 return list('')}
function camBoard(lv){const g=lv.m.split('/'),R=g.length,C=g[0].length;let s=[0,0],o=[R-1,C-1],nd=0;
 g.forEach((row,r)=>[...row].forEach((ch,c)=>{if(ch==='S')s=[r,c];if(ch==='O')o=[r,c];if(ch==='D')nd++}));return{g,R,C,s,o,nd,h:lv.h!=null?lv.h:1,w:lv.w||0}}
function camSim(B,prog){const DV=[[-1,0],[0,1],[1,0],[0,-1]];
 const st={pos:[...B.s],h:B.h,dates:new Set(),key:false,water:B.w,ev:[],res:null,hit:null,at:null,passO:false,acts:0,calls:0,depth:0};
 const blocked=(r,c)=>r<0||c<0||r>=B.R||c>=B.C||B.g[r][c]==='R'||(B.g[r][c]==='G'&&!st.key);
 const snap=(id,x={})=>st.ev.push({id,pos:[...st.pos],h:st.h,dates:[...st.dates],key:st.key,water:st.water,...x});
 const atO=()=>st.pos[0]===B.o[0]&&st.pos[1]===B.o[1],done=()=>atO()&&st.dates.size===B.nd;
 const stop=(res,id)=>{st.res=res;st.at=id;throw 0};
 const tick=id=>{if(++st.acts>300)stop('loop',id)};
 function move(id,h){st.h=h;tick(id);const r=st.pos[0]+DV[h][0],c=st.pos[1]+DV[h][1];
  if(blocked(r,c)){st.hit=r>=0&&c>=0&&r<B.R&&c<B.C?[r,c]:null;snap(id,{bump:1});stop('bump',id)}
  st.pos=[r,c];const ch=B.g[r][c];if(ch==='D')st.dates.add(r*B.C+c);if(ch==='K')st.key=true;
  if(B.w){st.water--;if(ch==='W')st.water=B.w}
  snap(id);if(done())stop('win',id);if(atO())st.passO=true;if(B.w&&st.water<=0)stop('water',id)}
 function run(list){for(const n of list){
  if(n.t==='m')move(n.id,{U:0,R:1,D:2,L:3}[n.d]);
  else if(n.t==='f')move(n.id,st.h);
  else if(n.t==='l'||n.t==='r'){tick(n.id);st.h=(st.h+(n.t==='l'?3:1))%4;snap(n.id)}
  else if(n.t==='rep'){for(let k=0;k<n.k;k++)run(n.s[0])}
  else if(n.t==='until'){let g=0;while(!atO()){const a=st.acts;if(++g>80)stop('loop',n.id);run(n.s[0]);if(st.acts===a)stop('loop',n.id)}}
  else if(n.t==='if'){const r=st.pos[0]+DV[st.h][0],c=st.pos[1]+DV[st.h][1];snap(n.id);run(blocked(r,c)?n.s[0]:n.s[1])}
  else if(n.t==='call'){st.calls++;if(++st.depth>4)stop('loop',n.id);run(prog.fn||[]);st.depth--}}}
 try{run(prog.main);st.res=done()?'win':'end'}catch(e){if(e!==0)throw e}
 return st}
const camCount=l=>(l||[]).reduce((a,n)=>a+1+(n.s?n.s.reduce((b,x)=>b+camCount(x),0):0),0);
G('camel',{title:'Camel to the Oasis',subj:'Coding',desc:'Program the camel: arrows, repeat loops, dates, keys, water, conditions and your own blocks.',run(ctx){
 css('ccss',`.cm .cg{display:grid;gap:3px;grid-template-columns:repeat(var(--c),minmax(0,1fr));max-width:min(440px,calc(var(--c)*62px));margin:0 auto;background:#D9C39A;padding:6px;border-radius:16px}
 .cm .cg>div{aspect-ratio:1;border-radius:8px;background:radial-gradient(circle at 30% 30%,#F6EAD0,#EAD6AE);display:grid;place-items:center;font-size:clamp(16px,4.5vw,26px);box-shadow:inset 0 -2px 0 rgb(0 0 0/.06);position:relative;overflow:hidden}
 .cm .cg .rock{background:radial-gradient(circle at 32% 28%,#D2C2A2,#9F8C6C 70%,#857358);box-shadow:inset 0 -4px 0 rgb(0 0 0/.15)}.cm .cg .oas{background:radial-gradient(circle at 50% 70%,#8CC5D6 0 40%,#CFE3C0 41%,#EAD6AE 75%)}
 .cm .cg .hit{background:var(--badbg)!important}.cm .cg .pk{outline:3px solid var(--brass);outline-offset:-3px}.cm .cg .ans{outline:3px solid var(--ok);outline-offset:-3px}
 .cm .cg img{width:82%;height:82%;object-fit:contain}.cm .cg .cam{transition:transform .15s}.cm .cg .cam.l{transform:scaleX(-1)}.cm .cg .open{opacity:.3}
 .cm .cg .hd{position:absolute;right:2px;top:0;font-size:12px;font-weight:900;color:#5A4521}
 .cm .prog{display:flex;flex-wrap:wrap;gap:6px;align-items:flex-start;min-height:56px;padding:8px;border:2px dashed var(--line);border-radius:14px;margin:8px 0}.cm .prog.tg,.cm .slot.tg{border-color:var(--brass);background:var(--soft)}
 .cm .blk{min-width:48px;height:46px;border-radius:10px;border:0;background:var(--pri);color:var(--onpri);font-weight:800;font-size:18px;padding:0 8px}.cm .blk.run{background:var(--brass)}.cm .blk.sel{outline:3px solid var(--brass);outline-offset:2px}.cm .blk.bad{background:var(--bad)}
 .cm .cnt{display:inline-flex;flex-direction:column;gap:4px;border:2px solid var(--brass);border-radius:12px;padding:4px;background:var(--card)}
 .cm .slot{display:flex;flex-wrap:wrap;gap:4px;min-height:48px;min-width:70px;padding:4px;border:2px dashed var(--line);border-radius:10px;align-items:center}.cm .slot i{font-style:normal;font-size:12px;font-weight:800;color:var(--mut)}
 .cm .pal{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.cm .pal .btn{min-width:56px;min-height:52px;font-size:20px}
 .cm .meter{display:flex;gap:2px;justify-content:center;margin:6px 0}.cm .meter i{width:14px;height:18px;border-radius:4px;background:#8CC5D6}.cm .meter i.e{background:var(--line)}
 .cm .tabs{display:flex;gap:6px;justify-content:center;margin-bottom:6px;flex-wrap:wrap}.cm .tabs .on{background:var(--pri);color:var(--onpri)}
 .cm .cmmd{text-align:center;font-size:14px;color:var(--mut);margin:0 auto 6px;max-width:520px}.route{text-align:center;font-weight:800;color:var(--brass);font-size:13px;margin:0 0 4px}
 .cm.tiny .pal .btn{min-width:96px;min-height:96px;font-size:44px}`);
 const t4=(en,uz,ru,ar)=>L4({en,uz,ru,ar}),lg=curLang(),AR=lg==='ar',pre=isPreReader(ctx.p);
 const sp=t=>say(String(t).replace(/<[^>]+>/g,''),lg),listen=t=>sayBtn(String(t).replace(/<[^>]+>/g,''),lg,t4('Listen','Tinglash','Слушать','استمع'));
 const NAME={U:['up','yuqoriga','вверх','أعلى'],D:['down','pastga','вниз','أسفل'],L:['left','chapga','влево','يسار'],R:['right','oʻngga','вправо','يمين'],f:['forward','oldinga','вперёд','إلى الأمام'],l:['turn left','chapga buril','поверни налево','استدر يسارًا'],r:['turn right','oʻngga buril','поверни направо','استدر يمينًا'],
  rep:['repeat','takrorla','повторить','كرّر'],until:['repeat until the oasis','vohagacha takrorla','повторять до оазиса','كرّر حتى الواحة'],if:['if rock ahead','oldinda tosh boʻlsa','если впереди камень','إذا كان أمامك صخرة'],call:['My Move','Mening yurishim','Мой ход','حركتي']};
 const nm=k=>{const a=NAME[k];return L4({en:a[0],uz:a[1],ru:a[2],ar:a[3]})};
 const ARW={U:'↑',D:'↓',L:'←',R:'→',f:'⇧',l:'⟲',r:'⟳'};
 const CITY=[['Makkah','Makka','Мекка','مكة','Caravans from Makkah travelled to Yemen in winter and to Syria in summer.','Makka karvonlari qishda Yamanga, yozda Shomga borgan.','Караваны из Мекки зимой ходили в Йемен, а летом — в Шам.','كانت قوافل مكة ترحل إلى اليمن شتاءً وإلى الشام صيفًا.'],
  ['Madinah','Madina','Медина','المدينة','Madinah is an oasis city, famous for its date palms.','Madina — xurmo daraxtlari bilan mashhur voha shahri.','Медина — город-оазис, знаменитый финиковыми пальмами.','المدينة مدينة واحة مشهورة بنخيلها.'],
  ['Damascus','Damashq','Дамаск','دمشق','Damascus was a great market city where caravan roads met.','Damashq karvon yoʻllari kesishgan katta bozor shahri edi.','Дамаск был большим торговым городом, где встречались караванные пути.','كانت دمشق مدينة أسواق كبيرة تلتقي فيها طرق القوافل.'],
  ['Baghdad','Bagʻdod','Багдад','بغداد','Paper-making reached Baghdad from Samarkand in the 700s, and books spread fast.','Qogʻoz yasash 700-yillarda Samarqanddan Bagʻdodga yetib keldi va kitoblar tez tarqaldi.','Изготовление бумаги пришло в Багдад из Самарканда в VIII веке, и книги быстро распространились.','وصلت صناعة الورق إلى بغداد من سمرقند في القرن الثامن فانتشرت الكتب.'],
  ['Samarkand','Samarqand','Самарканд','سمرقند','Samarkand was a famous Silk Road city, known for its paper.','Samarqand — Buyuk Ipak yoʻlidagi mashhur shahar, qogʻozi bilan tanilgan.','Самарканд — знаменитый город Шёлкового пути, известный своей бумагой.','سمرقند مدينة شهيرة على طريق الحرير، عُرفت بورقها.'],
  ['Bukhara','Buxoro','Бухара','بخارى','Bukhara was a centre of learning. Imam al-Bukhari was born there in 810 CE.','Buxoro ilm markazi edi. Imom al-Buxoriy u yerda 810-yilda tugʻilgan.','Бухара была центром знаний. Имам аль-Бухари родился там в 810 году.','كانت بخارى مركزًا للعلم، وُلد فيها الإمام البخاري سنة 810م.']];
 const cityN=i=>L4({en:CITY[i][0],uz:CITY[i][1],ru:CITY[i][2],ar:CITY[i][3]}),cityF=i=>L4({en:CITY[i][4],uz:CITY[i][5],ru:CITY[i][6],ar:CITY[i][7]});
 const INTRO=[t4('Build a program with arrow blocks to walk the camel to the oasis.','Tuyani vohaga olib borish uchun strelka bloklaridan dastur tuzing.','Составь программу из стрелок, чтобы довести верблюда до оазиса.','ابنِ برنامجًا من الأسهم لتوصل الجمل إلى الواحة.'),
  t4('New: the 🔁 Repeat block. Put blocks inside it and they run again and again.','Yangi: 🔁 Takrorlash bloki. Ichiga bloklar qoʻying — ular qayta-qayta bajariladi.','Новое: блок 🔁 Повтор. Положи блоки внутрь — они выполнятся много раз.','جديد: كتلة 🔁 التكرار. ضع الكتل داخلها فتتكرر.'),
  t4('Collect every date, then reach the oasis. A gate opens only after the camel finds the key.','Hamma xurmoni yigʻing, soʻng vohaga yeting. Darvoza faqat kalit topilgach ochiladi.','Собери все финики, потом иди к оазису. Ворота откроются, только когда верблюд найдёт ключ.','اجمع كل التمر ثم اذهب إلى الواحة. لا تُفتح البوابة إلا بعد أن يجد الجمل المفتاح.'),
  t4('Loops inside loops! Watch the water: each step uses 1 water, and the well fills it up.','Tsikl ichida tsikl! Suvga qarang: har qadam 1 suv sarflaydi, quduq uni toʻldiradi.','Циклы внутри циклов! Следи за водой: каждый шаг тратит 1 воду, колодец её пополняет.','حلقات داخل حلقات! انتبه للماء: كل خطوة تستهلك ماءً، والبئر يملؤه.'),
  t4('Now the camel moves forward and turns. Use “Repeat until oasis” and “If rock ahead” to write one rule.','Endi tuya oldinga yuradi va buriladi. Bitta qoida yozish uchun “Vohagacha takrorla” va “Oldinda tosh boʻlsa” dan foydalaning.','Теперь верблюд идёт вперёд и поворачивает. Используй «Повторять до оазиса» и «Если впереди камень», чтобы написать одно правило.','الآن يتقدم الجمل ويستدير. استخدم «كرّر حتى الواحة» و«إذا كان أمامك صخرة» لتكتب قاعدة واحدة.'),
  t4('Make your own block! Fill ⭐ My Move, then use it again and again.','Oʻz blokingizni yarating! ⭐ Mening yurishimni toʻldiring va qayta-qayta ishlating.','Создай свой блок! Заполни ⭐ Мой ход и используй его снова и снова.','اصنع كتلتك الخاصة! املأ ⭐ حركتي ثم استخدمها مرارًا.')];
 const PAL=[['U','D','L','R'],['U','D','L','R','rep'],['U','D','L','R','rep'],['U','D','L','R','rep'],['f','l','r','rep','until','if'],['U','D','L','R','rep','call']];
 let mode='build',B,lv,stage,prog,sel=null,tgt=null,runs=0,running=false,tok=0,evIdx=0,evs=null,simR=null,guess=null,best=0,eff=1,endless=false;
 const alive=t=>t===tok&&ctx.el.isConnected&&$('.cg',ctx.el);
 const fbk=(t,ok)=>{const f=$('#fb',ctx.el);if(f){f.className='fb '+(ok?'good':'bad');f.textContent=t}if(pre||ctx.L===0||!ok)sp(t)};
 // ---------- level setup ----------
 function setup(){eff=ctx.lvl+[0,5,10,15][ctx.L];endless=eff>30;runs=0;running=false;tok++;sel=null;tgt=null;guess=null;
  if(endless){stage=2;lv=randLv(stage)}else{lv=CAMEL_LV[eff-1];stage=Math.floor((eff-1)/5)}
  B=camBoard(lv);const sol={main:camParse(lv.sol),fn:camParse(lv.fn)};best=camCount(sol.main)+camCount(sol.fn);
  if(mode==='fix'&&!endless)prog=mutate(sol);else if(mode==='predict'&&!endless){prog=predictProg(sol)}else prog={main:[],fn:[]};
  evs=null;simR=null;evIdx=0;draw()}
 function randLv(st){const n=st>=3?7:6;for(let t=0;t<300;t++){const g=[];for(let r=0;r<n;r++){let row='';for(let c=0;c<n;c++)row+=Math.random()<.24?'R':'.';g.push([...row])}
   g[0][0]='S';g[n-1][n-1]='O';const nd=st>=2?rnd(1,3):0;for(let k=0;k<nd;k++){const r=rnd(1,n-2),c=rnd(1,n-2);g[r][c]='D'}
   const m=g.map(r=>r.join('')).join('/');const b=camBoard({m});const tg=[[0,0],...[...m.replace(/\//g,'')].map((ch,i)=>ch==='D'?[Math.floor(i/n),i%n]:null).filter(Boolean)];
   const bfs=(a,z)=>{const seen=new Set([a[0]*n+a[1]]);let q=[a],d=0;while(q.length){for(const[r,c]of q)if(r===z[0]&&c===z[1])return d;const nq=[];for(const[r,c]of q)for(const[dr,dc]of[[1,0],[-1,0],[0,1],[0,-1]]){const nr=r+dr,nc=c+dc;if(nr<0||nc<0||nr>=n||nc>=n||b.g[nr][nc]==='R'||seen.has(nr*n+nc))continue;seen.add(nr*n+nc);nq.push([nr,nc])}q=nq;d++}return -1};
   if(tg.slice(1).concat([[n-1,n-1]]).every(z=>bfs([0,0],z)>=0)&&bfs([0,0],[n-1,n-1])>n)return{m,sol:'',rel:0}}
  return{m:'S...../....../....../....../....../.....O',sol:''}}
 const walk=(l,f)=>l.forEach(n=>{f(n,l);(n.s||[]).forEach(x=>walk(x,f))});
 function mutate(sol){const prims=[];walk(sol.main,n=>{if(n.t==='m'||n.t==='rep'||n.t==='f'||n.t==='l'||n.t==='r')prims.push(n)});walk(sol.fn,n=>{if(n.t==='m')prims.push(n)});
  const start=(eff*7)%Math.max(1,prims.length);
  for(let j=0;j<prims.length;j++){const n=prims[(start+j)%prims.length],keep={...n};
   const tries=n.t==='m'?['U','D','L','R'].filter(d=>d!==n.d).map(d=>()=>n.d=d):n.t==='rep'?[()=>n.k=n.k+1,()=>n.k=Math.max(1,n.k-1)]:n.t==='f'?[()=>n.t='r']:[()=>n.t=n.t==='l'?'r':'l'];
   for(const f of tries){f();if(camSim(B,sol).res!=='win'){sol.bad=n.id;return sol}Object.assign(n,keep)}}
  return sol}
 function predictProg(sol){const p={main:sol.main.slice(0,Math.max(1,Math.ceil(sol.main.length*(.4+Math.random()*.4)))),fn:sol.fn};if(p.main.length===sol.main.length&&p.main.length>1)p.main.pop();return p}
 // ---------- editor helpers ----------
 const find=(id,l=null)=>{let out=null;const look=(L)=>L.forEach((n,i)=>{if(n.id===id)out=[L,i];(n.s||[]).forEach(look)});look(l||prog.main);if(!out)look(prog.fn);return out};
 const tList=()=>{if(tgt==='fn')return prog.fn;if(tgt){const f=find(tgt.nid);if(f)return f[0][f[1]].s[tgt.slot];tgt=null}return prog.main};
 function add(k){if(running)return;const L=tList();if(k==='call'&&L===prog.fn)return;
  if(mode==='fix'&&sel!=null){const f=find(sel),o=f&&f[0][f[1]];if(o&&!o.s&&!['rep','until','if'].includes(k)){delete o.d;if('UDLR'.includes(k)){o.t='m';o.d=k}else o.t=k;sel=null;sfx('tap');if(pre||ctx.L===0)sp(nm(k));return reset()}if(o&&o.t==='rep'&&k==='rep')return}
  const n=k==='rep'?{t:'rep',k:2,s:[[]]}:k==='until'?{t:'until',s:[[]]}:k==='if'?{t:'if',s:[[],[]]}:k==='call'?{t:'call'}:'UDLR'.includes(k)?{t:'m',d:k}:{t:k};n.id=++CAMEL_ID;
  const at=sel!=null?L.findIndex(x=>x.id===sel):-1;at>=0?L.splice(at+1,0,n):L.push(n);sel=n.id;if(n.s)tgt={nid:n.id,slot:0};
  sfx('tap');if(pre||ctx.L===0)sp(nm(k));reset()}
 const lab=n=>n.t==='m'?ARW[n.d]:n.t==='rep'?'🔁×'+n.k:n.t==='until'?'🔁 → '+pic('🌳'):n.t==='if'?'❓'+t4('rock ahead?','oldinda tosh?','впереди камень?','صخرة أمامك؟'):n.t==='call'?'⭐':ARW[n.t];
 const aria=n=>n.t==='m'?nm(n.d):n.t==='rep'?nm('rep')+' '+n.k:nm(n.t==='f'||n.t==='l'||n.t==='r'?n.t:n.t);
 function bh(n,cur,bad){const cl=`blk ${n.id===cur?'run':''} ${n.id===sel?'sel':''} ${n.id===bad?'bad':''}`;
  if(!n.s)return `<button class="${cl}" data-id="${n.id}" aria-label="${esc(aria(n))}">${lab(n)}</button>`;
  const lbls=n.t==='if'?[t4('yes:','ha:','да:','نعم:'),t4('no:','yoʻq:','нет:','لا:')]:[''];
  return `<div class="cnt"><button class="${cl}" data-id="${n.id}" aria-label="${esc(aria(n))}">${lab(n)}</button>${n.s.map((x,i)=>`<div class="slot ${tgt&&tgt!=='fn'&&tgt.nid===n.id&&tgt.slot===i?'tg':''}" data-nid="${n.id}" data-slot="${i}">${lbls[i]?`<i>${lbls[i]}</i>`:''}${x.map(c=>bh(c,cur,bad)).join('')}</div>`).join('')}</div>`}
 // ---------- drawing ----------
 function cellsHTML(e){const p=e?e.pos:B.s,h=e?e.h:B.h,dt=new Set(e?e.dates:[]),key=e?e.key:false;let lastH=h===3?3:1;
  if(e&&(h===0||h===2)){for(let k=evIdx-1;k>=0;k--){const x=evs[k];if(x&&(x.h===1||x.h===3)){lastH=x.h;break}}}
  let s='';for(let r=0;r<B.R;r++)for(let c=0;c<B.C;c++){const ch=B.g[r][c],cam=p[0]===r&&p[1]===c,hit=simR&&simR.hit&&e&&e.bump&&simR.hit[0]===r&&simR.hit[1]===c;
   let inner=cam?pic('🐫','cam '+(lastH===3?'l':''))+(lv.rel||stage===4?`<span class="hd">${'↑→↓←'[h]}</span>`:''):ch==='O'?pic('🌳'):ch==='D'&&!dt.has(r*B.C+c)?'<img src="art/g-date.webp" alt="">':ch==='K'&&!key?'🔑':ch==='G'?`<img src="art/g-gate.webp" alt="" class="${key?'open':''}">`:ch==='W'?pic('💧'):'';
   s+=`<div class="${ch==='R'?'rock':''} ${ch==='O'?'oas':''} ${hit?'hit':''} ${guess&&guess[0]===r&&guess[1]===c?'pk':''}" data-rc="${r},${c}" aria-label="${r+1},${c+1}">${inner}</div>`}return s}
 function draw(cur=-1){const e=evs&&evIdx>0?evs[evIdx-1]:null;
  const water=B.w?`<div class="meter" aria-label="${t4('Water','Suv','Вода','الماء')} ${e?e.water:B.w}">${Array.from({length:B.w},(_,i)=>`<i class="${i<(e?e.water:B.w)?'':'e'}"></i>`).join('')}</div>`:'';
  const ci=Math.min(5,stage),prompt=mode==='fix'?t4('One block in this program is wrong. Tap it, then tap the right block to swap it in, and run.','Bu dasturdagi bitta blok notoʻgʻri. Uni bosing, soʻng toʻgʻri blokni bosib almashtiring va ishga tushiring.','Один блок в программе неверный. Нажми на него, затем на правильный блок, чтобы заменить, и запусти.','كتلة واحدة في هذا البرنامج خاطئة. اضغطها ثم اضغط الكتلة الصحيحة لاستبدالها، ثم شغّل.'):endless?t4('Open desert: use every block you have learned.','Ochiq choʻl: oʻrgangan barcha bloklaringizdan foydalaning.','Открытая пустыня: используй все изученные блоки.','صحراء مفتوحة: استخدم كل الكتل التي تعلمتها.'):mode==='predict'?t4('Where will the camel stop? Tap a square, then Submit.','Tuya qayerda toʻxtaydi? Katakni bosing, soʻng Javob berishni bosing.','Где остановится верблюд? Нажми на клетку, затем «Ответить».','أين سيتوقف الجمل؟ اضغط على مربع ثم إرسال.'):INTRO[ci];
  const edit=mode!=='predict',pal=endless?['U','D','L','R','rep','call']:PAL[ci],sn=sel!=null&&find(sel)?find(sel)[0][find(sel)[1]]:null;
  ctx.el.innerHTML=`<div class="cm" ${AR?'dir="rtl" lang="ar"':''}>
  <div class="tabs">${[['build',t4('Build','Tuzish','Собрать','ابنِ')],['fix',t4('Fix the program','Dasturni tuzatish','Исправь программу','أصلح البرنامج')],['predict',t4('Predict','Taxmin','Предскажи','توقّع')]].filter(x=>!endless||x[0]==='build').map(([k,l])=>`<button class="btn sm ${mode===k?'on':''}" data-mode="${k}" aria-pressed="${mode===k}">${l}</button>`).join('')}</div>
  ${endless?'':`<p class="cmmd">${{build:t4('Build: add arrow blocks, then press Run to walk the camel to the oasis.','Tuzish: strelka bloklarini qoʻshing va tuyani vohaga olib borish uchun Ishga tushirishni bosing.','Собрать: добавь стрелки и нажми «Пуск», чтобы верблюд дошёл до оазиса.','ابنِ: أضف الأسهم ثم اضغط تشغيل ليمشي الجمل إلى الواحة.'),fix:t4('Find the bug in a program that is almost right.','Deyarli toʻgʻri dasturdagi xatoni toping.','Найди ошибку в почти правильной программе.','جد الخطأ في برنامج شبه صحيح.'),predict:t4('Read the code and work out what it does before it runs.','Kodni oʻqing va u ishga tushmasdan oldin nima qilishini aniqlang.','Прочитай код и пойми, что он сделает, до запуска.','اقرأ الشيفرة واعرف ماذا تفعل قبل تشغيلها.')}[mode]||''}</p>`}
  <p class="route">${endless?t4('Open desert — endless boards','Ochiq choʻl — cheksiz xaritalar','Открытая пустыня — бесконечные поля','صحراء مفتوحة — خرائط بلا نهاية'):`${pic('🐫','ic')} ${t4('Caravan journey','Karvon safari','Путь каравана','رحلة القافلة')}: ${CITY.map((c,i)=>i===ci?`<u>${cityN(i)}</u>`:cityN(i)).join(' → ')} · ${t4('Stage','Bosqich','Этап','مرحلة')} ${ci+1}, ${t4('puzzle','topshiriq','задача','لغز')} ${(eff-1)%5+1}/5`}</p>
  <p class="prompt" style="font-size:17px">${prompt} ${listen(prompt)}</p>
  ${B.nd?`<p class="hint" style="text-align:center"><img src="art/g-date.webp" alt="" style="width:22px;vertical-align:middle"> ${e?e.dates.length:0}/${B.nd}</p>`:''}${water}
  <div class="cg" style="--c:${B.C}">${cellsHTML(e)}</div>
  ${(stage===5||endless)&&edit||prog.fn.length?`<div class="prog ${tgt==='fn'?'tg':''}" id="fnz" aria-label="${nm('call')}"><b style="align-self:center">⭐ ${nm('call')} =</b>${prog.fn.map(n=>bh(n,cur)).join('')}</div>`:''}
  <div class="prog ${!tgt&&edit?'tg':''}" id="mainz" aria-label="${t4('Your program','Dasturingiz','Твоя программа','برنامجك')}">${prog.main.length?prog.main.map(n=>bh(n,cur)).join(''):`<span class="muted small">${t4('Tap blocks below to add them','Qoʻshish uchun pastdagi bloklarni bosing','Нажимай блоки внизу, чтобы добавить','اضغط الكتل بالأسفل لإضافتها')}</span>`}</div>
  ${edit?`${sel!=null&&!running?`<div class="row" style="justify-content:center"><button class="btn sm" id="mvl" aria-label="${t4('Move left','Chapga','Влево','يسار')}">◀</button><button class="btn sm" id="mvr" aria-label="${t4('Move right','Oʻngga','Вправо','يمين')}">▶</button><button class="btn sm" id="del" aria-label="${t4('Delete','Oʻchirish','Удалить','احذف')}">✕</button>${sn&&sn.t==='rep'?`<button class="btn sm" id="km">−</button><button class="btn sm" id="kp">+</button>`:''}</div>`:''}
   <div class="pal">${pal.map(k=>`<button class="btn" data-add="${k}" aria-label="${esc(nm(k))}" title="${esc(nm(k))}">${k==='rep'?'🔁':k==='until'?'🔁'+pic('🌳'):k==='if'?'❓':k==='call'?'⭐':ARW[k]}</button>`).join('')}</div>
   <p class="hint" style="text-align:center">${t4('Blocks','Bloklar','Блоки','الكتل')}: ${camCount(prog.main)+camCount(prog.fn)}${best&&!endless?` · 🎯 ${t4(`Can you do it in ${best} or fewer?`,`${best} yoki undan kam blok bilan uddalaysizmi?`,`Сможешь за ${best} или меньше?`,`هل تستطيع بـ${best} أو أقل؟`)}`:''}</p>`:''}
  <div class="row" style="justify-content:center">${mode==='predict'?`<button class="btn pri" id="sub">${t4('Submit','Javob berish','Ответить','إرسال')}</button>`:running?`<button class="btn" id="stp">${t4('Stop','Toʻxtatish','Стоп','توقف')}</button>`:`<button class="btn" id="un">${t4('Undo','Bekor qilish','Отменить','تراجع')}</button><button class="btn" id="cl">${t4('Clear','Tozalash','Очистить','امسح')}</button><button class="btn" id="st1">${t4('Step','Qadam','Шаг','خطوة')}</button><button class="btn pri" id="go">${t4('Run','Ishga tushirish','Запуск','شغّل')}</button>`}</div>
  <div class="fb" id="fb" style="text-align:center"></div></div>`;
  bind()}
 function bind(){const q=s=>$(s,ctx.el);
  $$('[data-mode]',ctx.el).forEach(b=>b.onclick=()=>{if(running)return;mode=b.dataset.mode;sfx('tap');setup()});
  if(mode==='predict'){$$('.cg>div',ctx.el).forEach(d=>d.onclick=()=>{if(running)return;guess=d.dataset.rc.split(',').map(Number);sfx('tap');draw()});q('#sub').onclick=predictGo;return}
  $$('[data-add]',ctx.el).forEach(b=>b.onclick=()=>add(b.dataset.add));
  $$('.blk',ctx.el).forEach(b=>b.onclick=e=>{e.stopPropagation();if(running)return;const id=+b.dataset.id;
   sel=sel===id?null:id;const f=find(id);if(f&&f[0][f[1]].s)tgt={nid:id,slot:0};sfx('tap');if(pre||ctx.L===0){const n=f&&f[0][f[1]];if(n)sp(aria(n))}draw()});
  $$('.slot',ctx.el).forEach(s=>s.onclick=e=>{e.stopPropagation();if(running)return;tgt={nid:+s.dataset.nid,slot:+s.dataset.slot};sel=null;draw()});
  const mz=q('#mainz');if(mz)mz.onclick=()=>{if(running)return;tgt=null;sel=null;draw()};const fz=q('#fnz');if(fz)fz.onclick=()=>{if(running)return;tgt='fn';sel=null;draw()};
  const mv=d=>{const f=find(sel);if(!f)return;const[L,i]=f,j=i+d;if(j<0||j>=L.length)return;[L[i],L[j]]=[L[j],L[i]];reset()};
  if(q('#mvl'))q('#mvl').onclick=()=>mv(AR?1:-1);if(q('#mvr'))q('#mvr').onclick=()=>mv(AR?-1:1);
  if(q('#del'))q('#del').onclick=()=>{const f=find(sel);if(f){f[0].splice(f[1],1);if(tgt&&tgt!=='fn'&&!find(tgt.nid))tgt=null;sel=null;sfx('whoosh');reset()}};
  const kk=d=>{const f=find(sel);if(f){const n=f[0][f[1]];n.k=Math.max(2,Math.min(9,n.k+d));sp(String(n.k));reset()}};if(q('#km'))q('#km').onclick=()=>kk(-1);if(q('#kp'))q('#kp').onclick=()=>kk(1);
  if(q('#stp'))q('#stp').onclick=()=>{tok++;running=false;draw()};
  if(q('#un'))q('#un').onclick=()=>{if(sel!=null){const f=find(sel);if(f){f[0].splice(f[1],1);sel=null;return reset()}}tList().pop()||prog.main.pop();reset()};
  if(q('#cl'))q('#cl').onclick=()=>{prog.main=[];prog.fn=[];sel=null;tgt=null;reset()};
  if(q('#go'))q('#go').onclick=()=>run(false);if(q('#st1'))q('#st1').onclick=()=>run(true)}
 function reset(){evs=null;evIdx=0;simR=null;draw()}
 // ---------- running ----------
 function run(step){if(running)return;if(!prog.main.length)return fbk(t4('Add some blocks first.','Avval bloklar qoʻshing.','Сначала добавь блоки.','أضف بعض الكتل أولًا.'));
  if(step&&evs&&evIdx<evs.length){evIdx++;const e=evs[evIdx-1];sfx(e.bump?'bad':'tap');draw(e.id);if(evIdx===evs.length)finish();return}
  runs++;simR=camSim(B,prog);evs=simR.ev;evIdx=0;
  if(step){if(!evs.length)return finish();evIdx=1;draw(evs[0].id);if(evs.length===1)finish();return}
  running=true;const my=++tok;draw();
  const tick=()=>{if(!alive(my))return;if(evIdx>=evs.length){running=false;draw();return finish()}const e=evs[evIdx++];sfx(e.bump?'bad':'tap');draw(e.id);setTimeout(tick,lv.rel?240:300)};setTimeout(tick,200)}
 function finish(){const r=simR;
  const needFn=lv.fn&&!endless&&mode==='build'&&(r.calls<2||!prog.fn.length);
  if(r.res==='win'&&!needFn){sfx('good');const n=camCount(prog.main)+camCount(prog.fn),ci=Math.min(5,stage);
   let msg=t4('The camel reached the oasis!','Tuya vohaga yetdi!','Верблюд дошёл до оазиса!','وصل الجمل إلى الواحة!');
   if(best&&n<=best&&mode==='build')msg+=' '+t4('Efficient program!','Ixcham dastur!','Экономная программа!','برنامج فعّال!');
   if(!endless&&eff%5===0)msg+=' '+cityN(ci)+': '+cityF(ci);
   return ctx.win(msg,runs===1,setup,'coding')}
  let t;if(needFn&&r.res==='win')t=t4('It works! Now use your ⭐ My Move block at least twice.','Ishlaydi! Endi ⭐ Mening yurishim blokini kamida ikki marta ishlating.','Работает! Теперь используй блок ⭐ Мой ход хотя бы два раза.','نجح! الآن استخدم كتلة ⭐ حركتي مرتين على الأقل.');
  else if(r.res==='bump'){const what=!r.hit?t4('the edge','chetga','в край','الحافة'):B.g[r.hit[0]][r.hit[1]]==='G'?t4('the closed gate — find the key first','yopiq darvozaga — avval kalitni toping','в закрытые ворота — сначала найди ключ','البوابة المغلقة — جد المفتاح أولًا'):t4('a rock','toshga','в камень','صخرة');t=t4(`Bump! The highlighted block walks into ${what}.`,`Toʻqnashuv! Belgilangan blok ${what} uriladi.`,`Бум! Выделенный блок ведёт ${what}.`,`اصطدام! الكتلة المضيئة تصطدم بـ${what}.`)}
  else if(r.res==='water')t=t4('The camel ran out of water! Visit the well on the way.','Tuyaning suvi tugadi! Yoʻlda quduqqa kiring.','У верблюда кончилась вода! Зайди к колодцу по пути.','نفد ماء الجمل! مُرّ بالبئر في الطريق.');
  else if(r.res==='loop')t=t4('The camel walked too long. Check your loop.','Tuya juda uzoq yurdi. Tsiklingizni tekshiring.','Верблюд шёл слишком долго. Проверь цикл.','مشى الجمل طويلًا جدًا. تحقّق من الحلقة.');
  else if(r.passO&&r.dates.size<B.nd)t=t4(`The camel reached the oasis but missed ${B.nd-r.dates.size} date(s). Collect all the dates first.`,`Tuya vohaga yetdi, lekin ${B.nd-r.dates.size} ta xurmoni olmadi. Avval hamma xurmoni yigʻing.`,`Верблюд дошёл до оазиса, но пропустил финики: ${B.nd-r.dates.size}. Сначала собери все.`,`وصل الجمل إلى الواحة لكنه فاته ${B.nd-r.dates.size} من التمر. اجمع كل التمر أولًا.`);
  else t=t4('The program ended before the oasis. Add more blocks and run again.','Dastur vohaga yetmasdan tugadi. Yana bloklar qoʻshib, qayta ishga tushiring.','Программа закончилась до оазиса. Добавь блоки и запусти снова.','انتهى البرنامج قبل الواحة. أضف كتلًا وشغّل مرة أخرى.');
  sfx('bad');if(r.at!=null)sel=null;draw(r.res==='win'?-1:r.at);fbk(t,false)}
 function predictGo(){if(running)return;if(!guess)return fbk(t4('Tap the square where you think the camel will stop.','Tuya toʻxtaydi deb oʻylagan katakni bosing.','Нажми на клетку, где, по-твоему, остановится верблюд.','اضغط المربع الذي تظن أن الجمل سيتوقف فيه.'));
  runs++;simR=camSim(B,prog);evs=simR.ev;evIdx=0;running=true;const my=++tok;
  const tick=()=>{if(!alive(my))return;if(evIdx>=evs.length){running=false;const p=evs.length?evs[evs.length-1].pos:B.s;const ok=p[0]===guess[0]&&p[1]===guess[1];
    if(ok){sfx('good');return ctx.win(t4('You predicted it! That is how programmers think.','Toʻgʻri taxmin! Dasturchilar shunday oʻylaydi.','Ты угадал! Так думают программисты.','توقّعت صحيحًا! هكذا يفكر المبرمجون.'),runs===1,setup,'coding')}
    draw();const c=$(`[data-rc="${p[0]},${p[1]}"]`,ctx.el);if(c)c.classList.add('ans');fbk(t4('The camel stopped on the green square. Follow the blocks one by one and try the next one.','Tuya yashil katakda toʻxtadi. Bloklarni birma-bir kuzating.','Верблюд остановился на зелёной клетке. Пройди блоки по одному.','توقف الجمل على المربع الأخضر. تتبّع الكتل واحدة واحدة.'),false);
    const nb=document.createElement('div');nb.className='row';nb.style.justifyContent='center';nb.innerHTML=`<button class="btn pri">${t4('Next','Keyingisi','Дальше','التالي')}</button>`;$('.cm',ctx.el).appendChild(nb);nb.querySelector('button').onclick=()=>pre?setup():ctx.lose(null,setup);return}
   const e=evs[evIdx++];sfx('tap');draw(e.id);$$('.cg>div',ctx.el).forEach(d=>d.onclick=null);setTimeout(tick,300)};tick()}
 // ---------- Tiny mode (pre-readers): 4×4 / 5×5, → and ↓ only, moves at once ----------
 function tiny(){const n=ctx.lvl>15?5:4;const path=shuffle([...Array(n-1).fill('R'),...Array(n-1).fill('D')]);const on=new Set([0]);let r=0,c=0;path.forEach(d=>{d==='R'?c++:r++;on.add(r*n+c)});
  const rocks=new Set(shuffle([...Array(n*n).keys()].filter(i=>!on.has(i))).slice(0,Math.min(n+1,ctx.lvl>5?n+1:2)));let pos=[0,0],miss=0;
  const draw=()=>{let s='';for(let i=0;i<n*n;i++){const rr=Math.floor(i/n),cc=i%n;s+=`<div class="${rocks.has(i)?'rock':''} ${i===n*n-1?'oas':''}">${pos[0]===rr&&pos[1]===cc?pic('🐫','cam'):i===n*n-1?pic('🌳'):''}</div>`}
   ctx.el.innerHTML=`<div class="cm tiny" ${AR?'dir="rtl" lang="ar"':''}><p class="prompt" style="text-align:center">${listen(t4('Help the camel reach the oasis! Tap right or down.','Tuyaga vohaga yetishga yordam bering! Oʻngga yoki pastga bosing.','Помоги верблюду дойти до оазиса! Нажимай вправо или вниз.','ساعد الجمل ليصل إلى الواحة! اضغط يمين أو أسفل.'))}</p><div class="cg" style="--c:${n}">${s}</div><div class="pal" style="margin-top:12px"><button class="btn" data-t="R" aria-label="${esc(nm('R'))}">→</button><button class="btn" data-t="D" aria-label="${esc(nm('D'))}">↓</button></div></div>`;
   $$('[data-t]',ctx.el).forEach(b=>b.onclick=()=>{const d=b.dataset.t,nr=pos[0]+(d==='D'),nc=pos[1]+(d==='R');sp(nm(d));
    if(nr>=n||nc>=n||rocks.has(nr*n+nc)){miss++;sfx('bad');const g=$('.cg',ctx.el);g.animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:250});return}
    pos=[nr,nc];sfx('pop');draw();if(nr===n-1&&nc===n-1){sfx('good');ctx.win(t4('The camel reached the oasis!','Tuya vohaga yetdi!','Верблюд дошёл до оазиса!','وصل الجمل إلى الواحة!'),miss===0,tiny,'coding')}})};
  draw();sp(t4('Help the camel reach the oasis! Tap right or down.','Tuyaga vohaga yetishga yordam bering! Oʻngga yoki pastga bosing.','Помоги верблюду дойти до оазиса! Нажимай вправо или вниз.','ساعد الجمل ليصل إلى الواحة! اضغط يمين أو أسفل.'))}
 if(pre)tiny();else setup();
}});
