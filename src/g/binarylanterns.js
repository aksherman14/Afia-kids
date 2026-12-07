// Binary Lanterns — CS Unplugged binary cards with lanterns (stk-lantern). Tier 1 (lvl 1–10): numbers · Tier 2 (11–20): letters
// A=1…Z=26 · Tier 3 (21–30): pixel pictures as bits (geometric tiles only). Each tier grows from 3 to 8 lanterns / 5×5 to 8×8 grids.
const BINARYLANTERNS_W=['SUN','MAP','KEY','CUP','BAG','PEN','BOX','JAM','INK','FIG','HAT','BED','BUS','TEA','CODE','STAR','LAMP','DATE','BOOK','GATE','TENT','ROSE','MILK','RAIN','SAND','TREE','KITE','DOOR','BREAD','WATER','PAPER','TOWER','CLOCK','BYTE','PIXEL','LIGHT','BRICK','CHAIR','MANGO','PLANT','SALT','RICE','NEST','WIND','SHIP','DESK','BELL','LEMON','SPOON','TABLE'];
const BINARYLANTERNS_P8=[[24,60,126,255,255,126,60,24],[24,36,66,129,129,66,36,24],[24,24,24,255,255,24,24,24],[170,85,170,85,170,85,170,85],[255,129,189,165,165,189,129,255],
 [129,66,36,24,129,66,36,24],[24,90,60,255,255,60,90,24],[129,66,36,24,24,36,66,129],[255,153,153,255,255,153,153,255],[60,126,255,255,255,255,126,60],
 [36,90,165,90,90,165,90,36],[17,34,68,136,17,34,68,136],[1,3,7,15,31,63,127,255],[0,126,66,90,90,66,126,0],[255,126,60,24,24,60,126,255],[60,66,129,129,153,153,153,255]];
const BINARYLANTERNS_P5=[[4,4,31,4,4],[17,10,4,10,17],[4,14,31,14,4],[31,17,17,17,31],[21,10,21,10,21],[4,10,17,10,4],[21,14,31,14,21],[1,3,7,15,31],[4,14,21,4,4],[17,17,31,17,17],[14,17,17,17,14],[31,27,17,27,31]];
G('binarylanterns',{title:'Binary Lanterns',subj:'Coding',ages:[7,14],
 desc:'Light lanterns worth 16, 8, 4, 2 and 1 to make numbers, then letters, then pixel pictures — how computers store everything.',
 t4:{en:'Binary Lanterns',uz:'Ikkilik fonarlar',ru:'Двоичные фонарики',ar:'فوانيس ثنائية'},
 d4:{en:'Light lanterns worth 16, 8, 4, 2 and 1 to make numbers, then letters, then pixel pictures — how computers store everything.',uz:'16, 8, 4, 2 va 1 qiymatli fonarlarni yoqib sonlar, keyin harflar, keyin piksel rasmlar yasang — kompyuter hamma narsani shunday saqlaydi.',ru:'Зажигай фонарики по 16, 8, 4, 2 и 1, чтобы получить числа, потом буквы, потом пиксельные картинки — так компьютер хранит всё.',ar:'أضئ فوانيس قيمها 16 و8 و4 و2 و1 لتصنع أعدادًا ثم حروفًا ثم صور بكسل — هكذا يخزن الحاسوب كل شيء.'},
 run(ctx){
 css('blcss',`.bl{max-width:960px;margin:0 auto}.bl .tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:8px}.bl .tabs .on{background:var(--pri);color:var(--onpri)}
 .bl .row8{display:flex;gap:clamp(4px,1.4vw,12px);justify-content:center;direction:ltr;flex-wrap:nowrap}
 .bl .ln{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;background:none;padding:4px;border-radius:16px;min-width:44px;cursor:pointer;touch-action:manipulation}
 .bl .ln .pic,.bl .ln .em{width:clamp(40px,11vw,84px);height:clamp(48px,13vw,100px);object-fit:contain;filter:grayscale(1) brightness(.55);opacity:.55;transition:filter .2s,opacity .2s,transform .2s;font-size:clamp(34px,9vw,64px);line-height:1}
 .bl .ln.on .pic,.bl .ln.on .em{filter:drop-shadow(0 0 12px rgb(255 190 70/.95)) drop-shadow(0 0 4px rgb(255 220 120/.9));opacity:1;transform:translateY(-3px)}
 .bl .ln b{font:900 clamp(14px,3.6vw,20px) ui-monospace,Menlo,monospace;color:var(--brass)}.bl .ln i{font-style:normal;font:800 14px ui-monospace,monospace;color:var(--mut)}
 .bl .ln.ro{cursor:default}.bl .tot{text-align:center;font-weight:900;font-size:22px;margin:6px 0;direction:ltr}
 .bl .big{font:900 clamp(40px,12vw,72px)/1 'Cormorant Garamond',serif;text-align:center;color:var(--brass);margin:4px 0}
 .bl .opts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;max-width:520px;margin:10px auto}.bl .opts button{min-height:64px;font-size:26px;font-weight:900;border-radius:16px;border:2px solid var(--line);background:var(--card)}
 .bl .opts button.sel{border-color:var(--pri);background:var(--soft);outline:3px solid var(--pri)}
 .bl .wrow{display:flex;align-items:center;gap:8px;justify-content:center;direction:ltr;margin:4px 0}.bl .wrow .row8{gap:4px}.bl .wrow .ln{min-width:0;padding:2px}.bl .wrow .ln .pic,.bl .wrow .ln .em{width:clamp(28px,7vw,46px);height:clamp(34px,8.5vw,54px);font-size:clamp(24px,6vw,40px)}
 .bl .wrow .ln b{font-size:12px}.bl .wrow input{width:48px;height:48px;font:900 24px ui-monospace,monospace;text-align:center;text-transform:uppercase;border-radius:12px;border:2px solid var(--line)}
 .bl .wrow input.ok{border-color:var(--ok);background:var(--okbg)}.bl .wrow input.no{border-color:var(--bad);background:var(--badbg)}.bl .wrow .lt{font:900 30px ui-monospace,monospace;width:44px;text-align:center}
 .bl .az{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));gap:3px;max-width:640px;margin:8px auto;direction:ltr}.bl .az button{border:1px solid var(--line);background:var(--card);border-radius:8px;padding:3px 0;font:800 15px ui-monospace,monospace;min-height:44px}.bl .az button small{display:block;font-size:11px;color:var(--mut)}
 .bl .pix{display:grid;gap:3px;direction:ltr;touch-action:none;user-select:none;-webkit-user-select:none;margin:0 auto}
 .bl .pix div{aspect-ratio:1;border-radius:5px;background:#2B3833;transition:background .15s}.bl .pix div.on{background:radial-gradient(circle,#FFE6A0,#F2B544 70%);box-shadow:0 0 8px rgb(255 190 70/.7)}
 .bl .pix div.no{outline:3px solid var(--bad);outline-offset:-3px}.bl .pw{display:grid;grid-template-columns:auto auto;gap:6px 10px;align-items:center;justify-content:center;direction:ltr}
 .bl .pw .rv{font:800 16px ui-monospace,monospace;min-width:48px;text-align:left}.bl .pw .rv input{width:64px;height:36px;font:800 16px ui-monospace,monospace;text-align:center;border-radius:8px;border:2px solid var(--line)}
 .bl .pw .rv input.ok{border-color:var(--ok);background:var(--okbg)}.bl .pw .rv input.no{border-color:var(--bad);background:var(--badbg)}
 .bl .tgtp{display:grid;gap:2px;width:96px;margin:0 auto}.bl .tgtp div{aspect-ratio:1;border-radius:2px;background:#E7DFCF}.bl .tgtp div.on{background:#C7922F}
 .bl .lay{display:grid;gap:14px;align-items:start}@media(min-width:760px){.bl .lay.two{grid-template-columns:1fr 1fr}}
 .bl .kind{padding:10px 12px;border-radius:14px;background:var(--soft);font-size:15px;margin-top:10px}
 .bl.pre .ln .pic,.bl.pre .ln .em{width:84px;height:100px}`);
 const T=(en,uz,ru,ar)=>L4({en,uz,ru,ar}),lg=curLang(),AR=lg==='ar',p=ctx.p,age=+p.age||0,pre=isPreReader(p);
 const listen=t=>sayBtn(String(t).replace(/<[^>]+>/g,''),lg,T('Listen','Tinglash','Слушать','استمع'));
 const TR=tier(ctx,3),lv=Math.max(1,Math.min(30,ctx.lvl||1)),lvIn=(lv-1)%10;
 let stage=TR,round=0,task,bits,vals,on,target,opts,pickO=null,attempts=0,word,rows,grid,N,pat,inputs,painting=null;
 const ac=new AbortController();const alive=()=>{if(!ctx.el.isConnected){ac.abort();return false}return true};
 const lantern=(i,lit,ro,val)=>`<button class="ln ${lit?'on':''} ${ro?'ro':''}" data-b="${i}" aria-pressed="${!!lit}" aria-label="${T('Lantern','Fonar','Фонарик','فانوس')} ${val}">${pic('🏮')}${val!=null?`<b>${val}</b>`:''}</button>`;
 const toBits=(n,k)=>Array.from({length:k},(_,i)=>(n>>(k-1-i))&1);
 const fromBits=a=>a.reduce((s,b)=>s*2+b,0);
 const fb=(t,ok)=>{const f=$('#fb',ctx.el);if(f){f.className='fb '+(ok?'ok':'bad');f.textContent=t}if(pre||!ok&&age<8)say(t,lg)};
 const head=pr=>`${TR>=1?`<div class="tabs">${[[0,T('Numbers','Sonlar','Числа','الأعداد')],[1,T('Letters','Harflar','Буквы','الحروف')],[2,T('Pixels','Piksellar','Пиксели','البكسلات')]].filter(x=>x[0]<=TR).map(([k,l])=>`<button class="btn sm ${stage===k?'on':''}" data-st="${k}">${l}</button>`).join('')}</div>`:''}<p class="prompt" style="font-size:17px">${pr} ${listen(pr)}</p>`;
 const bindHead=()=>$$('[data-st]',ctx.el).forEach(b=>b.onclick=()=>{const s=+b.dataset.st;if(s===stage)return;stage=s;sfx('tap');setup()});
 function setup(){attempts=0;pickO=null;const sIn=stage===TR?lvIn:9;// practising an earlier stage uses its hardest step
  if(stage===0){bits=age<9?(sIn<3?3:sIn<6?4:5):age<12?(sIn<4?4:5):(sIn<3?4:sIn<6?5:sIn<8?6:8);
   task=sIn>=3&&round%2===1?'read':'make';const max=(1<<bits)-1;target=rnd(1,max);if(sIn<2)target=rnd(1,Math.min(max,7+sIn*4));
   on=new Array(bits).fill(0);if(task==='read'){on=toBits(target,bits);const s=new Set([target]);
    for(let k=0;s.size<4&&k<60;k++){const f=target^(1<<rnd(0,bits-1));if(f>0)s.add(f);else s.add(rnd(1,max))}opts=shuffle([...s])}}
  else if(stage===1){const pool=BINARYLANTERNS_W.filter(w=>w.length<=(sIn<3?3:sIn<6?4:5));word=pick(pool);task=sIn>=5&&round%2===1?'enc':'dec';
   rows=[...word].map(c=>c.charCodeAt(0)-64);on=rows.map(n=>task==='dec'?toBits(n,5):new Array(5).fill(0));inputs=new Array(word.length).fill('')}
  else{N=sIn<4?5:8;const lib=N===5?BINARYLANTERNS_P5:BINARYLANTERNS_P8;
   if(round>=lib.length&&N===8&&Math.random()<.5){const q=Array.from({length:4},()=>rnd(0,15));pat=Array.from({length:8},(_,r)=>{const a=q[r<4?r:7-r];let left=a<<4;let right=0;for(let i=0;i<4;i++)if(a&(1<<i))right|=1<<(3-i);return left|right})}
   else pat=lib[(round+lv)%lib.length];
   task=N===5?(sIn<2?'copy':'dec'):(sIn<6?(round%2?'dec':'copy'):(age>=11&&round%2?'enc':'dec'));
   grid=pat.map(()=>new Array(N).fill(0));if(task==='enc')grid=pat.map(v=>toBits(v,N));inputs=new Array(N).fill('')}
  draw();autoSay(promptOf())}
 function promptOf(){if(stage===0)return task==='make'?T(`Light lanterns that add up to ${target}.`,`Yigʻindisi ${target} boʻladigan fonarlarni yoqing.`,`Зажги фонарики, которые в сумме дают ${target}.`,`أضئ فوانيس مجموعها ${target}.`):T('Which number do the lit lanterns show? Tap a number, then Submit.','Yonib turgan fonarlar qaysi sonni koʻrsatyapti? Sonni bosing, soʻng Javob berish.','Какое число показывают горящие фонарики? Выбери число и нажми «Ответить».','ما العدد الذي تُظهره الفوانيس المضاءة؟ اضغط عددًا ثم إرسال.');
  if(stage===1)return task==='dec'?T('Each row of lanterns is one letter: A=1, B=2 … Z=26. Work out each number and spell the secret word.','Har bir fonar qatori bitta harf: A=1, B=2 … Z=26. Har bir sonni toping va maxfiy soʻzni yozing.','Каждый ряд фонариков — одна буква: A=1, B=2 … Z=26. Найди числа и сложи тайное слово.','كل صف من الفوانيس حرف واحد: A=1 وB=2 … Z=26. احسب كل عدد واكتب الكلمة السرية.'):T(`Send the word ${word} in lanterns: light each row to make its letter number.`,`${word} soʻzini fonarlar bilan yuboring: har qatorni harf raqamiga moslab yoqing.`,`Передай слово ${word} фонариками: зажги каждый ряд, чтобы получить номер буквы.`,`أرسل كلمة ${word} بالفوانيس: أضئ كل صف ليصنع رقم حرفه.`);
  return task==='copy'?T('Copy the tile: tap or drag on the squares to light the same pixels.','Naqshni koʻchiring: xuddi shu piksellarni yoqish uchun kataklarni bosing yoki suring.','Повтори плитку: нажимай или веди по клеткам, чтобы зажечь те же пиксели.','انسخ البلاطة: اضغط أو اسحب على المربعات لتضيء البكسلات نفسها.')
   :task==='dec'?T(`Each number tells one row which lanterns to light (${N===5?'16 8 4 2 1':'128 64 32 16 8 4 2 1'}). Light the pixels to find the hidden tile.`,`Har bir son bitta qatorda qaysi fonarlarni yoqishni aytadi (${N===5?'16 8 4 2 1':'128 64 32 16 8 4 2 1'}). Yashirin naqshni topish uchun piksellarni yoqing.`,`Каждое число говорит ряду, какие фонарики зажечь (${N===5?'16 8 4 2 1':'128 64 32 16 8 4 2 1'}). Зажги пиксели и найди спрятанную плитку.`,`كل عدد يخبر صفًا بالفوانيس التي يضيئها (${N===5?'16 8 4 2 1':'128 64 32 16 8 4 2 1'}). أضئ البكسلات لتكتشف البلاطة المخفية.`)
   :T('Be the computer: write the number for each row of this picture.','Kompyuter boʻling: bu rasmning har bir qatori uchun sonni yozing.','Будь компьютером: запиши число для каждого ряда картинки.','كن الحاسوب: اكتب العدد لكل صف من هذه الصورة.')}
 function draw(){if(stage===0)return drawNum();if(stage===1)return drawLet();drawPix()}
 // ---------- numbers ----------
 function drawNum(){const pv=toBits(0,bits).map((_,i)=>1<<(bits-1-i)),showTot=task==='make'&&(lvIn<5||stage!==TR);
  ctx.el.innerHTML=`<div class="bl ${pre?'pre':''}" ${AR?'dir="rtl" lang="ar"':''}>${head(promptOf())}
  ${task==='make'?`<div class="big" dir="ltr">${target}</div>`:''}
  <div class="row8">${pv.map((v,i)=>lantern(i,on[i],task==='read',v)).join('')}</div>
  ${task==='make'?`<div class="tot">${showTot?`${pv.filter((v,i)=>on[i]).join(' + ')||'0'} = <span style="color:var(--brass)">${pv.reduce((s,v,i)=>s+(on[i]?v:0),0)}</span>`:`<span class="muted small">${T('Add them up in your head!','Ularni xayolan qoʻshing!','Сложи в уме!','اجمعها في ذهنك!')}</span>`}</div><div class="tot" style="font-size:16px;color:var(--mut)">${on.join('')}</div>`
   :`<div class="opts" dir="ltr">${opts.map(o=>`<button data-o="${o}" class="${pickO===o?'sel':''}">${o}</button>`).join('')}</div>`}
  <div class="row" style="justify-content:center"><button class="btn pri" id="sub">${T('Submit','Javob berish','Ответить','إرسال')}</button></div><div class="fb" id="fb" style="text-align:center" aria-live="polite"></div>
  <div class="kind">💡 ${T('Each lantern is worth double the one to its right. Lit = 1, dark = 0. That row of 1s and 0s is the number in binary — the way a computer stores it.','Har bir fonar oʻng tomonidagisidan ikki barobar qimmat. Yoniq = 1, oʻchiq = 0. Bu 1 va 0 qatori — sonning ikkilik koʻrinishi, kompyuter uni shunday saqlaydi.','Каждый фонарик стоит вдвое больше соседа справа. Горит = 1, не горит = 0. Этот ряд из 1 и 0 — число в двоичном виде, так его хранит компьютер.','كل فانوس قيمته ضعف الذي على يمينه. المضاء = 1 والمطفأ = 0. صف الآحاد والأصفار هذا هو العدد بالنظام الثنائي، كما يخزنه الحاسوب.')}</div></div>`;
  bindHead();
  if(task==='make')$$('.ln',ctx.el).forEach(b=>b.onclick=()=>{const i=+b.dataset.b;on[i]^=1;sfx(on[i]?'pop':'tap');if(pre)say(String(pv[i]),lg);drawNum()});
  else $$('[data-o]',ctx.el).forEach(b=>b.onclick=()=>{pickO=+b.dataset.o;sfx('tap');say(String(pickO),lg);$$('[data-o]',ctx.el).forEach(x=>x.classList.toggle('sel',+x.dataset.o===pickO))});
  $('#sub',ctx.el).onclick=()=>{const v=task==='make'?fromBits(on):pickO;if(task==='read'&&v==null)return fb(T('Tap a number first.','Avval sonni bosing.','Сначала выбери число.','اختر عددًا أولًا.'));attempts++;
   if(v===target){sfx('win');return done(T(`Yes! ${target} in binary is ${toBits(target,bits).join('')}.`,`Ha! ${target} ikkilikda ${toBits(target,bits).join('')}.`,`Да! ${target} в двоичном виде — ${toBits(target,bits).join('')}.`,`نعم! ${target} بالثنائي هو ${toBits(target,bits).join('')}.`),'binary')}
   sfx('bad');fb(task==='make'?(v>target?T(`That makes ${v} — too many. Turn one off.`,`Bu ${v} — juda koʻp. Bittasini oʻchiring.`,`Получилось ${v} — слишком много. Погаси один.`,`هذا ${v} — أكثر من اللازم. أطفئ واحدًا.`):T(`That makes ${v} — not enough yet.`,`Bu ${v} — hali yetmaydi.`,`Получилось ${v} — пока мало.`,`هذا ${v} — لم يكفِ بعد.`)):T('Not quite — add the values under the lit lanterns.','Unchalik emas — yoniq fonarlar ostidagi qiymatlarni qoʻshing.','Не совсем — сложи числа под горящими фонариками.','ليس تمامًا — اجمع القيم تحت الفوانيس المضاءة.'))}}
 // ---------- letters ----------
 function drawLet(){const showAZ=task==='enc'||lvIn<6||stage!==TR||age<10;
  ctx.el.innerHTML=`<div class="bl" ${AR?'dir="rtl" lang="ar"':''}>${head(promptOf())}
  ${rows.map((n,r)=>`<div class="wrow" data-r="${r}"><div class="row8">${[16,8,4,2,1].map((v,i)=>lantern(r*5+i,on[r][i],task==='dec',r===0||lvIn<3?v:null)).join('')}</div>${task==='dec'?`<input data-i="${r}" maxlength="1" value="${esc(inputs[r])}" aria-label="${T('Letter','Harf','Буква','الحرف')} ${r+1}" autocomplete="off" autocapitalize="characters">`:`<span class="lt">${word[r]}</span><span class="muted small" style="width:30px">${lvIn<8?n:''}</span>`}</div>`).join('')}
  ${showAZ?`<div class="az">${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((c,i)=>`<button data-az="${c}">${c}<small>${i+1}</small></button>`).join('')}</div>`:`<p class="hint" style="text-align:center">${T('Expert mode: no table! A=1 … Z=26.','Usta rejimi: jadvalsiz! A=1 … Z=26.','Режим эксперта: без таблицы! A=1 … Z=26.','وضع الخبير: بلا جدول! A=1 … Z=26.')}</p>`}
  <div class="row" style="justify-content:center"><button class="btn pri" id="sub">${T('Submit','Javob berish','Ответить','إرسال')}</button></div><div class="fb" id="fb" style="text-align:center" aria-live="polite"></div>
  <div class="kind">💡 ${T('Computers store letters as numbers too. A real computer uses a code called ASCII, where capital A is 65.','Kompyuterlar harflarni ham son sifatida saqlaydi. Haqiqiy kompyuter ASCII degan koddan foydalanadi, unda katta A — 65.','Компьютеры хранят и буквы как числа. Настоящий компьютер использует код ASCII, где заглавная A — это 65.','تخزن الحواسيب الحروف أعدادًا أيضًا. يستخدم الحاسوب الحقيقي رمزًا اسمه ASCII، وفيه A الكبيرة = 65.')}</div></div>`;
  bindHead();
  if(task==='enc')$$('.ln',ctx.el).forEach(b=>b.onclick=()=>{const k=+b.dataset.b,r=Math.floor(k/5),i=k%5;on[r][i]^=1;sfx(on[r][i]?'pop':'tap');b.classList.toggle('on',!!on[r][i])});
  const ins=$$('.wrow input',ctx.el);ins.forEach(inp=>{inp.oninput=()=>{const r=+inp.dataset.i;inputs[r]=inp.value.toUpperCase().replace(/[^A-Z]/g,'').slice(-1);inp.value=inputs[r];inp.classList.remove('no','ok');sfx('tap');if(inputs[r]){const nx=ins.find(x=>!x.value);if(nx)nx.focus()}}});
  $$('[data-az]',ctx.el).forEach(b=>b.onclick=()=>{const c=b.dataset.az;sfx('tap');if(task!=='dec'){say(c,'en');return}const i=inputs.findIndex(x=>!x);if(i<0)return;inputs[i]=c;ins[i].value=c;ins[i].classList.remove('no','ok')});
  $('#sub',ctx.el).onclick=()=>{if(task==='dec'&&inputs.some(x=>!x))return fb(T('Fill in every letter first.','Avval hamma harflarni yozing.','Сначала впиши все буквы.','اكتب كل الحروف أولًا.'));attempts++;
   const okRow=rows.map((n,r)=>task==='dec'?inputs[r]===word[r]:fromBits(on[r])===n);
   if(okRow.every(Boolean)){sfx('win');return done(T(`The word is ${word}!`,`Soʻz — ${word}!`,`Слово — ${word}!`,`الكلمة هي ${word}!`),'binary')}
   sfx('bad');if(task==='dec')ins.forEach((x,r)=>x.classList.add(okRow[r]?'ok':'no'));
   else $$('.wrow',ctx.el).forEach((w,r)=>w.style.outline=okRow[r]?'':'3px solid var(--bad)');
   fb(T(`${okRow.filter(Boolean).length} of ${rows.length} letters are right.`,`${rows.length} tadan ${okRow.filter(Boolean).length} ta harf toʻgʻri.`,`Верно ${okRow.filter(Boolean).length} из ${rows.length} букв.`,`${okRow.filter(Boolean).length} من ${rows.length} حروف صحيحة.`))}}
 // ---------- pixels ----------
 function drawPix(){const pv=Array.from({length:N},(_,i)=>1<<(N-1-i)),cell=N===5?'clamp(44px,13vw,64px)':'clamp(30px,8.6vw,46px)';
  const rowVal=r=>task==='dec'?pat[r]:task==='enc'?`<input data-i="${r}" inputmode="numeric" value="${esc(inputs[r])}" aria-label="${T('Row','Qator','Ряд','الصف')} ${r+1}">`:fromBits(grid[r]);
  ctx.el.innerHTML=`<div class="bl" ${AR?'dir="rtl" lang="ar"':''}>${head(promptOf())}
  <div class="lay ${task==='copy'?'two':''}">${task==='copy'?`<div><p class="hint" style="text-align:center">${T('Tile to copy','Koʻchiriladigan naqsh','Образец','البلاطة المطلوبة')}</p><div class="tgtp" style="grid-template-columns:repeat(${N},1fr)">${pat.map(v=>toBits(v,N).map(b=>`<div class="${b?'on':''}"></div>`).join('')).join('')}</div></div>`:''}
  <div><div class="pw"><div class="pix" id="px" style="grid-template-columns:repeat(${N},${cell})">${grid.map((row,r)=>row.map((b,c)=>`<div class="${b?'on':''}" data-rc="${r},${c}"></div>`).join('')).join('')}</div>
   <div style="display:grid;grid-template-rows:repeat(${N},${cell});gap:3px">${grid.map((_,r)=>`<div class="rv" style="display:flex;align-items:center">${rowVal(r)}</div>`).join('')}</div></div>
   <p class="hint" style="text-align:center;direction:ltr">${T('Column values','Ustun qiymatlari','Значения столбцов','قيم الأعمدة')}: ${pv.join(' · ')}</p></div></div>
  <div class="row" style="justify-content:center"><button class="btn" id="clr">${T('Clear','Tozalash','Очистить','امسح')}</button><button class="btn pri" id="sub">${T('Submit','Javob berish','Ответить','إرسال')}</button></div><div class="fb" id="fb" style="text-align:center" aria-live="polite"></div>
  <div class="kind">💡 ${T('A screen is a grid of tiny lights called pixels. Each row of a black-and-white picture can be stored as one binary number.','Ekran — piksel deb ataladigan mayda chiroqlar toʻri. Oq-qora rasmning har bir qatorini bitta ikkilik son sifatida saqlash mumkin.','Экран — это сетка крошечных огоньков, пикселей. Каждый ряд чёрно-белой картинки можно хранить одним двоичным числом.','الشاشة شبكة من أضواء صغيرة اسمها البكسلات، ويمكن تخزين كل صف من صورة بالأبيض والأسود عددًا ثنائيًا واحدًا.')}</div></div>`;
  bindHead();const px=$('#px',ctx.el);
  if(task!=='enc'){const hit=e=>{const el=document.elementFromPoint(e.clientX,e.clientY);return el&&el.dataset&&el.dataset.rc&&px.contains(el)?el:null};
   const paint=el=>{const[r,c]=el.dataset.rc.split(',').map(Number);if(grid[r][c]===painting)return;grid[r][c]=painting;el.classList.toggle('on',!!painting);el.classList.remove('no');sfx('tap');
    if(task==='copy'){const rv=$$('.rv',ctx.el)[r];if(rv)rv.textContent=fromBits(grid[r])}};
   px.onpointerdown=e=>{const el=hit(e);if(!el)return;e.preventDefault();const[r,c]=el.dataset.rc.split(',').map(Number);painting=grid[r][c]?0:1;paint(el);px.setPointerCapture(e.pointerId)};
   px.onpointermove=e=>{if(painting==null)return;const el=hit(e);if(el)paint(el)};px.onpointerup=px.onpointercancel=()=>{painting=null}}
  $$('.rv input',ctx.el).forEach(inp=>inp.oninput=()=>{inputs[+inp.dataset.i]=inp.value.replace(/[^0-9]/g,'').slice(0,3);inp.value=inputs[+inp.dataset.i];inp.classList.remove('ok','no')});
  $('#clr',ctx.el).onclick=()=>{if(task==='enc'){inputs=inputs.map(()=>'')}else grid=pat.map(()=>new Array(N).fill(0));sfx('whoosh');drawPix()};
  $('#sub',ctx.el).onclick=()=>{attempts++;let ok;
   if(task==='enc'){if(inputs.some(x=>x===''))return fb(T('Write a number for every row.','Har bir qator uchun son yozing.','Напиши число для каждого ряда.','اكتب عددًا لكل صف.'));const okR=pat.map((v,r)=>+inputs[r]===v);ok=okR.every(Boolean);if(!ok)$$('.rv input',ctx.el).forEach((x,r)=>x.classList.add(okR[r]?'ok':'no'))}
   else{ok=pat.every((v,r)=>fromBits(grid[r])===v);if(!ok)$$('#px div',ctx.el).forEach(d=>{const[r,c]=d.dataset.rc.split(',').map(Number);d.classList.toggle('no',grid[r][c]!==toBits(pat[r],N)[c])})}
   if(ok){sfx('win');return done(T('Tile complete! Every row is one number.','Naqsh tayyor! Har bir qator — bitta son.','Плитка готова! Каждый ряд — одно число.','اكتملت البلاطة! كل صف عدد واحد.'),'pixels')}
   sfx('bad');fb(task==='enc'?T('Some rows are not right yet — add the column values of the lit pixels.','Baʼzi qatorlar hali notoʻgʻri — yoniq piksellarning ustun qiymatlarini qoʻshing.','Некоторые ряды пока неверны — сложи значения столбцов горящих пикселей.','بعض الصفوف غير صحيحة بعد — اجمع قيم أعمدة البكسلات المضاءة.'):T('The red squares are different. Check those rows again.','Qizil kataklar farq qiladi. Oʻsha qatorlarni qayta tekshiring.','Красные клетки отличаются. Проверь эти ряды.','المربعات الحمراء مختلفة. راجع تلك الصفوف.'))}}
 function done(msg,skill){const f=$('#fb',ctx.el);if(f){f.className='fb ok';f.textContent=msg}round++;
  setTimeout(()=>{if(alive())ctx.win(msg,attempts===1,setup,skill)},700)}
 setup();
}});
