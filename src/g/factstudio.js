// ---------- 11. Fact Studio (Math, ages 8–12) — research concept #11 (P2), reworked: no rankings, no music theme ----------
// Nickname + faceless avatar → adaptive fact rounds that mix × and ÷ (#63 interleaving, #70) → a private personal-best
// chart, accuracy first, timer optional and hideable → ages 9+ tap "Sure / Not sure" before answering (#103) →
// a cooperative family goal for the week instead of duels (#109; no sibling ranking, #110). All data stays on the device.
G('factstudio',{title:'Fact Studio',subj:'Math',ages:[8,12],
 desc:'Practise times tables and division at your own pace. Beat your own best and help the family goal.',
 t4:{en:'Fact Studio',uz:'Jadval studiyasi',ru:'Студия таблицы',ar:'استوديو الحقائق'},
 d4:{en:'Practise times tables and division at your own pace. Beat your own best and help the family goal.',uz:'Koʻpaytirish jadvali va boʻlishni oʻz sur’atingizda mashq qiling. Oʻz rekordingizni yangilang va oila maqsadiga hissa qoʻshing.',ru:'Тренируй таблицу умножения и деление в своём темпе. Побей свой рекорд и помоги семейной цели.',ar:'تدرّب على جدول الضرب والقسمة بسرعتك. تفوّق على أفضل نتيجة لك وساعد في هدف العائلة.'},
 how:{en:'Answer each fact with the number pad. Ages 9 and up first tap “Sure” or “Not sure”. The timer is optional: tap it to hide it. Your chart only compares you with yourself.',uz:'Har bir misolga raqamlar paneli bilan javob bering. 9 yoshdan kattalar avval «Ishonchim komil» yoki «Ishonchim yoʻq»ni bosadi. Taymer ixtiyoriy: yashirish uchun bosing. Jadvalingiz sizni faqat oʻzingiz bilan solishtiradi.',ru:'Отвечай на каждый пример с помощью цифровой клавиатуры. С 9 лет сначала нажми «Уверен» или «Не уверен». Таймер по желанию: нажми, чтобы скрыть его. Твой график сравнивает тебя только с тобой.',ar:'أجب عن كل مسألة بلوحة الأرقام. من عمر 9 فما فوق اضغط أولًا «متأكد» أو «غير متأكد». المؤقت اختياري: اضغطه لإخفائه. رسمك البياني يقارنك بنفسك فقط.'},
 run(ctx){K14.css();
 css('fscss',`.fs .av{display:inline-grid;place-items:center;width:46px;height:46px;border-radius:12px;color:#fff;font-weight:900;vertical-align:middle}
  .fs .q{font-size:clamp(32px,10vw,46px);font-weight:900;margin:6px 0;white-space:nowrap}.fs .ans{font-size:36px;font-weight:900;min-height:52px;letter-spacing:2px;border-bottom:4px solid var(--brass);display:inline-block;min-width:120px}
  .fs .pad{display:grid;grid-template-columns:repeat(3,70px);gap:8px;justify-content:center;margin:10px auto}.fs .pad button{height:62px;font-size:26px;font-weight:900;border-radius:14px}
  .fs .conf{display:flex;gap:10px;justify-content:center}.fs .conf button{min-width:130px;min-height:58px;font-weight:800}
  .fs .tm{font-size:14px;color:var(--mut);font-weight:800}.fs .chart{display:block;margin:6px auto}.fs .goal{height:14px;border-radius:7px;background:var(--line);overflow:hidden;max-width:420px;margin:4px auto}.fs .goal i{display:block;height:100%;background:var(--pri)}
  .fs .setup input{font-size:20px;padding:10px;border-radius:12px;border:2px solid var(--line);max-width:260px;width:100%}.fs .shapes{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0}.fs .shapes button{width:58px;height:58px;border-radius:14px;border:3px solid var(--line);background:var(--card)}.fs .shapes button.on{border-color:var(--pri)}`);
 const A=(en,uz,ru,ar)=>({en,uz,ru,ar});
 const T={
  hello:A('Make your studio badge','Studiya nishoningizni yarating','Создай значок своей студии','اصنع شارة الاستوديو'),
  nick:A('Your stage name (not your real name)','Sahna ismingiz (haqiqiy ismingiz emas)','Твой псевдоним (не настоящее имя)','اسمك المستعار (ليس اسمك الحقيقي)'),
  start:A('Start','Boshlash','Начать','ابدأ'),
  defNick:A('Star','Yulduz','Звезда','نجمة'),editB:A('Change my badge','Nishonimni oʻzgartirish','Изменить значок','غيّر شارتي'),
  sure:A('Sure','Ishonchim komil','Уверен','متأكد'),notsure:A('Not sure','Ishonchim yoʻq','Не уверен','غير متأكد'),
  howSure:A('How sure are you?','Qanchalik ishonchingiz komil?','Насколько ты уверен?','ما مدى تأكدك؟'),
  ok:A('Right! {f}','Toʻgʻri! {f}','Верно! {f}','صحيح! {f}'),
  sureNo:A('You felt sure, so this one is worth a second look: {f}','Ishonchingiz komil edi, shuning uchun bunga yana bir qarang: {f}','Ты был уверен, поэтому стоит взглянуть ещё раз: {f}','كنت متأكدًا، لذا تستحق هذه نظرة ثانية: {f}'),
  no:A('Not yet. {f}','Hali emas. {f}','Пока нет. {f}','ليس بعد. {f}'),
  dbl:A(' Think: {a} × {h} = {p}, and double it is {r}.',' Oʻylang: {a} × {h} = {p}, ikki baravari {r}.',' Подумай: {a} × {h} = {p}, а вдвое больше — {r}.',' فكّر: {a} × {h} = {p}، وضعفها {r}.'),
  divW:A(' Because {b} × {c} = {a}.',' Chunki {b} × {c} = {a}.',' Потому что {b} × {c} = {a}.',' لأن {b} × {c} = {a}.'),
  nine:A(' Think: {a} × 10 = {t}, take away {a} is {r}.',' Oʻylang: {a} × 10 = {t}, {a} ni ayirsak {r}.',' Подумай: {a} × 10 = {t}, минус {a} — это {r}.',' فكّر: {a} × 10 = {t}، ناقص {a} يساوي {r}.'),
  timer:A('Timer: {s}s','Taymer: {s} s','Таймер: {s} с','المؤقت: {s} ث'),hideT:A('Hide timer','Taymerni yashirish','Скрыть таймер','إخفاء المؤقت'),showT:A('Show timer','Taymerni koʻrsatish','Показать таймер','إظهار المؤقت'),
  best:A('My last rounds (only you see this)','Soʻnggi raundlarim (buni faqat siz koʻrasiz)','Мои последние раунды (видишь только ты)','جولاتي الأخيرة (أنت فقط ترى هذا)'),
  fam:A('Family goal this week: {n} of {g} facts together','Bu haftaning oila maqsadi: birgalikda {g} tadan {n} ta misol','Семейная цель недели: {n} из {g} примеров вместе','هدف العائلة هذا الأسبوع: {n} من {g} مسألة معًا'),
  famDone:A('Family goal reached! Well done, everyone.','Oila maqsadiga erishildi! Hammaga barakalla.','Семейная цель достигнута! Молодцы все.','تحقق هدف العائلة! أحسنتم جميعًا.'),
  res:A('{r} of {n} right first time.','{n} tadan {r} tasi birinchi urinishda toʻgʻri.','{r} из {n} верно с первого раза.','{r} من {n} صحيحة من المرة الأولى.'),
  newBest:A(' A new personal best!',' Yangi shaxsiy rekord!',' Новый личный рекорд!',' أفضل نتيجة جديدة لك!'),
  clear:A('Clear','Tozalash','Стереть','امسح'),
 };
 const t=(k,o)=>K14.t(T,k,o);const p=ctx.p,age=K14.age(p),LF=mxLife(ctx),LA=langAttr();
 p.k14=p.k14||{};const FS=p.k14.fs=p.k14.fs||{f:{},hist:[],showT:true};
 const COLS=['#2E7DAF','#4F8A4B','#C8553D','#8A5BA6','#D9822B','#2E3B2A'],SH=['●','■','▲','◆','★','⬢'];
 const badge=()=>`<span class="av" style="background:${COLS[FS.col||0]}">${SH[FS.sh||0]}</span>`;
 const TABLES=[[2,5,10],[2,3,4,5,10],[2,3,4,5,6,10],[2,3,4,5,6,7,8,10],[2,3,4,5,6,7,8,9,10],[2,3,4,5,6,7,8,9,10,11,12]];
 const wk=()=>{try{return Math.floor((dayNo(p)+3)/7)}catch(e){return 0}};
 const famN=()=>((typeof S!=='undefined'&&S.profiles)||[p]).reduce((s,q)=>{const f=q.k14&&q.k14.fs&&q.k14.fs.week;return s+(f&&f.wk===wk()?f.n:0)},0);
 const GOAL=300;
 function setup(){let sh=FS.sh||0,col=FS.col||0;const el=ctx.el;
  el.innerHTML=`<div class="k14 fs setup"><p class="prompt"${LA}>${esc(t('hello'))}</p><label${LA}>${esc(t('nick'))}<br><input id="fsn" maxlength="16" autocomplete="off" value="${esc(FS.nick||'')}"></label>
  <div class="shapes" id="fssh">${SH.map((s,i)=>`<button data-s="${i}" class="${i===sh?'on':''}" style="color:${COLS[col]};font-size:28px">${s}</button>`).join('')}</div>
  <div class="shapes" id="fsc">${COLS.map((c,i)=>`<button data-c="${i}" class="${i===col?'on':''}" style="background:${c}"></button>`).join('')}</div>
  <button class="btn pri" id="fsgo"${LA}>${esc(t('start'))}</button></div>`;
  $$('#fssh button',el).forEach(b=>b.onclick=()=>{sh=+b.dataset.s;$$('#fssh button',el).forEach(x=>x.classList.toggle('on',x===b))});
  $$('#fsc button',el).forEach(b=>b.onclick=()=>{col=+b.dataset.c;$$('#fsc button',el).forEach(x=>x.classList.toggle('on',x===b));$$('#fssh button',el).forEach(x=>x.style.color=COLS[col])});
  $('#fsgo').onclick=()=>{FS.nick=($('#fsn').value||'').trim().slice(0,16);FS.sh=sh;FS.col=col;save();round()}}
 // adaptive pick: facts missed recently come back more often; each fact's record lives on the device
 function pickFacts(n){const tabs=TABLES[tier(ctx,6)],div=tier(ctx,6)>=4;const all=[];
  for(const a of tabs)for(let b=2;b<=(tier(ctx,6)>=5?12:10);b++){all.push({k:a+'x'+b,a,b,op:'×',ans:a*b});if(div)all.push({k:a*b+'/'+a,a:a*b,b:a,op:'÷',ans:b})}
  const w=f=>{const r=FS.f[f.k];return r?1+3*r.w/(1+r.c):2};const out=[];const pool=[...all];
  while(out.length<n&&pool.length){const tot=pool.reduce((s,f)=>s+w(f),0);let x=Math.random()*tot;let i=0;for(;i<pool.length;i++){x-=w(pool[i]);if(x<=0)break}out.push(pool.splice(Math.min(i,pool.length-1),1)[0])}return out}
 let facts=[],ix=0,right=0,typed='',conf=null,t0=0,times=[],tick=null,missed=false;
 function round(){LF.stop();ctx.busy=false;facts=pickFacts(age<9?8:10);ix=0;right=0;times=[];start()}
 function start(){typed='';conf=age>=9?null:'na';missed=false;t0=Date.now();draw()}
 function expl(f){if(f.op==='÷')return t('divW',{b:f.b,c:f.ans,a:f.a});const a=Math.max(f.a,f.b),b=Math.min(f.a,f.b);
  if(b===9||a===9){const o=a===9?b:a;return t('nine',{a:o,t:o*10,r:o*9})}if(b%2===0&&b>2)return t('dbl',{a,h:b/2,p:a*b/2,r:a*b});if(a%2===0&&a>2)return t('dbl',{a:b,h:a/2,p:b*a/2,r:a*b});return''}
 function chart(){const H=FS.hist.slice(-10);if(!H.length)return'';const W=24;return `<p class="muted small"${LA}>${esc(t('best'))}</p><svg class="chart" width="${H.length*(W+6)}" height="64" viewBox="0 0 ${H.length*(W+6)} 64">${H.map((h,i)=>`<rect x="${i*(W+6)}" y="${60-56*h}" width="${W}" height="${56*h}" rx="4" fill="${i===H.length-1?'var(--brass)':'#9DB38A'}"/>`).join('')}</svg>`}
 function draw(fbm,bad){clearInterval(tick);const el=ctx.el,f=facts[ix];const fn=famN();
  el.innerHTML=`<div class="k14 fs"><div class="row" style="justify-content:center;gap:8px"><button class="btn sm" id="fsbd" aria-label="${esc(t('editB'))}" title="${esc(t('editB'))}">${badge()} <b${LA}>${esc(FS.nick||t('defNick'))}</b> ✎</button>
  <button class="btn sm tm" id="fst"${LA}>${FS.showT?esc(t('timer',{s:Math.floor((Date.now()-t0)/1000)})):esc(t('showT'))}</button></div>${K14.dots(facts.length,ix)}
  <div class="q" dir="ltr">${f.a} ${f.op} ${f.b} = <span class="ans">${typed||'?'}</span></div>
  ${conf===null?`<p${LA}>${esc(t('howSure'))}</p><div class="conf"><button class="btn" data-cf="1"${LA}>${esc(t('sure'))}</button><button class="btn" data-cf="0"${LA}>${esc(t('notsure'))}</button></div>`:
  `<div class="pad" dir="ltr">${[1,2,3,4,5,6,7,8,9].map(n=>`<button class="btn" data-n="${n}">${n}</button>`).join('')}<button class="btn" data-x>⌫</button><button class="btn" data-n="0">0</button><button class="btn pri" data-ok>✓</button></div>`}
  <div class="fb" id="fb" aria-live="polite"${LA}></div>
  <p class="muted small"${LA}>${esc(fn>=GOAL?t('famDone'):t('fam',{n:fn,g:GOAL}))}</p><div class="goal"><i style="width:${Math.min(100,fn/GOAL*100)}%"></i></div>${chart()}</div>`;
  if(fbm)K14.fb(el,fbm,bad);
  $('#fsbd').onclick=()=>{clearInterval(tick);LF.stop();setup()};$('#fst').onclick=()=>{FS.showT=!FS.showT;save();draw()};if(FS.showT)tick=setInterval(()=>{if(!LF.alive()){clearInterval(tick);return}const b=$('#fst');if(b)b.textContent=t('timer',{s:Math.floor((Date.now()-t0)/1000)})},1000);
  $$('[data-cf]',el).forEach(b=>b.onclick=()=>{conf=b.dataset.cf;draw()});
  $$('[data-n]',el).forEach(b=>b.onclick=()=>{if(typed.length<3){typed+=b.dataset.n;$('.ans',el).textContent=typed}});
  if($('[data-x]',el))$('[data-x]',el).onclick=()=>{typed=typed.slice(0,-1);$('.ans',el).textContent=typed||'?'};
  if($('[data-ok]',el))$('[data-ok]',el).onclick=check}
 function check(){if(!typed)return;const f=facts[ix],v=+typed,ok=v===f.ans;const r=FS.f[f.k]=FS.f[f.k]||{c:0,w:0};const fact=`${f.a} ${f.op} ${f.b} = ${f.ans}.`;
  if(ok){if(!missed){right++;r.c++;times.push(Date.now()-t0)}r.w=Math.max(0,r.w-1);sfx('good');
   const wkr=FS.week&&FS.week.wk===wk()?FS.week:{wk:wk(),n:0};wkr.n++;FS.week=wkr;save();
   K14.review(p,ctx.id,`${f.a} ${f.op} ${f.b} = ?`,[String(f.ans),String(f.ans+f.b===f.ans?f.ans+1:f.ans+(f.op==='×'?f.a:1)),String(Math.max(0,f.ans-(f.op==='×'?f.a:1)))],0,!missed,fact,'times tables');
   try{logQ(p,{act:ctx.id,q:`${f.a}${f.op}${f.b}`,given:typed,correct:String(f.ans),ok:true,first:!missed,conf})}catch(e){}
   clearInterval(tick);draw(t('ok',{f:fact}));LF.later(next,900);return}
  missed=true;r.w+=2;save();sfx('tap');typed='';const m=(conf==='1'?t('sureNo',{f:fact}):t('no',{f:fact}))+expl(f);draw(m,1)}
 function next(){ix++;if(ix<facts.length)return start();clearInterval(tick);const acc=right/facts.length;const best=Math.max(0,...FS.hist);FS.hist.push(acc);if(FS.hist.length>30)FS.hist.shift();save();
  ctx.win(t('res',{r:right,n:facts.length})+(acc>best&&FS.hist.length>1?t('newBest'):''),right===facts.length,round,'times tables')}
 round();
}});
