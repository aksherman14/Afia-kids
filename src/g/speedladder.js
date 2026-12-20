// ---------- READING SPEED LADDER (Reading, ages 8–18) ----------
// Repeated-reading fluency practice: the child reads a passage silently (up to 3 times, with an optional model reading
// between reads) and taps "I finished reading" each time. The ladder uses the FIRST (cold) read of a new passage. The app works out
// words per minute (no microphone, nothing leaves the device), then asks 3 check questions through quizRun so skimming
// doesn't count. Only sessions with at least 2 of 3 right go on the ladder and into the trend parents see (p.slLog).
// The passage is hidden during the questions, and nothing is read aloud except the questions/options (quizRun rule).
// Pauses on 'llc-pause' (tab hidden / time's up) — paused time does not count.
const SL_RUNGS=[60,80,100,120,140,160,180,200,230,260,300];
function slPool(ctx){const L=Math.max(0,Math.min(3,ctx.L|0)),t=tier(ctx,3);
 // tier 0: own band, shorter half · tier 1: own band, longer half · tier 2: next band up (capped) or band 3 hard set
 const band=t===2?Math.min(3,L+1):L,src=[];const seen=new Set();
 [typeof READING_PRACTICE!=='undefined'?READING_PRACTICE:null,typeof READING_QUIZ!=='undefined'?READING_QUIZ:null,READING].forEach(B=>{if(!B)return;(B[band]||[]).forEach(P=>{if(!seen.has(P.t)&&P.qs&&P.qs.length>=3){seen.add(P.t);src.push(P)}})});
 let pool=src;if(band===3){const old=(+ctx.grade||0)>=10,f=src.filter(x=>!!x.hard===old);if(f.length>=4)pool=f}
 if(t<2&&pool.length>=6){const w=x=>x.p.split(/\s+/).length;pool=[...pool].sort((a,b)=>w(a)-w(b));const h=Math.ceil(pool.length/2);pool=t===0?pool.slice(0,h):pool.slice(h)}
 return pool}
const slWords=t=>String(t).trim().split(/\s+/).filter(w=>/[\p{L}\p{N}]/u.test(w)).length;
function slTrend(log,T){const v=(log||[]).filter(x=>x.ok).slice(-10);if(v.length<2)return `<p class="small muted"${langAttr()}>${esc(T({en:'The chart appears after two good readings.',uz:'Grafik ikki yaxshi oʻqishdan keyin chiqadi.',ru:'График появится после двух удачных чтений.',ar:'يظهر الرسم بعد قراءتين ناجحتين.'}))}</p>`;
 const W=300,H=110,mx=Math.max(...v.map(x=>x.w))*1.15,mn=Math.max(0,Math.min(...v.map(x=>x.w))*.8),X=i=>20+i*(W-40)/(v.length-1),Y=w=>H-18-(w-mn)/(mx-mn||1)*(H-34);
 return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:420px;display:block" role="img" aria-label="${esc(T({en:'Words per minute, last readings',uz:'Daqiqasiga soʻz, oxirgi oʻqishlar',ru:'Слов в минуту, последние чтения',ar:'كلمات في الدقيقة، آخر القراءات'}))}">
  <line x1="14" y1="${H-14}" x2="${W-6}" y2="${H-14}" stroke="currentColor" stroke-opacity=".25"/>
  <polyline fill="none" stroke="var(--pri)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" points="${v.map((x,i)=>X(i)+','+Y(x.w)).join(' ')}"/>
  ${v.map((x,i)=>`<circle cx="${X(i)}" cy="${Y(x.w)}" r="4" fill="var(--pri)"/>${i===v.length-1||i===0?`<text x="${X(i)}" y="${Y(x.w)-8}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${x.w}</text>`:''}`).join('')}
  <text x="20" y="${H-2}" font-size="10" fill="currentColor" opacity=".6">${esc(v[0].d.slice(5))}</text><text x="${W-20}" y="${H-2}" font-size="10" text-anchor="end" fill="currentColor" opacity=".6">${esc(v[v.length-1].d.slice(5))}</text></svg>`}
G('speedladder',{title:'Reading Speed Ladder',desc:'Read a passage silently, listen to it, read it again to get smoother, then answer 3 questions.',subj:'Reading',ages:[8,18],
 t4:{en:'Reading Speed Ladder',uz:'Oʻqish tezligi narvoni',ru:'Лестница скорости чтения',ar:'سلّم سرعة القراءة'},
 d4:{en:'Read a passage silently, listen to it, read it again to get smoother, then answer 3 questions.',uz:'Matnni ichingizda oʻqing, tinglang, ravonroq boʻlishi uchun yana oʻqing, keyin 3 ta savolga javob bering.',ru:'Прочитай текст про себя, послушай его, прочитай ещё раз, чтобы читать плавнее, и ответь на 3 вопроса.',ar:'اقرأ النص بصمت، استمع إليه، اقرأه مرة أخرى لتصبح القراءة أسلس، ثم أجب عن 3 أسئلة.'},
 run(ctx){
  css('slcss',`.sl-wrap{max-width:820px;margin:0 auto}.sl-lad{display:flex;flex-direction:column-reverse;gap:4px;width:110px;flex:none}.sl-lad span{display:flex;justify-content:space-between;align-items:center;padding:3px 10px;border-radius:10px;border:2px solid var(--line);font-size:13px;font-weight:800;background:var(--card)}
  .sl-lad span.r{background:var(--okbg);border-color:var(--ok)}.sl-lad span.me{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
  .sl-p[lang=en]{direction:ltr;text-align:left}.sl-par summary{min-height:44px;display:flex;align-items:center;cursor:pointer}
  @media(max-width:600px){.sl-lad{flex-direction:row;flex-wrap:wrap;justify-content:center;width:100%;gap:3px}.sl-lad span{flex-direction:column;padding:3px 6px;min-width:44px;font-size:12px}.sl-lad small{font-size:9px}}.sl-intro{display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap}.sl-intro .card{flex:1;min-width:240px}.sl-p{font-size:clamp(17px,2.2vw,20px);line-height:1.8}.sl-p h3{margin:0 0 8px}
  .sl-bar{position:sticky;bottom:0;background:var(--bg);padding:10px 0;display:flex;gap:10px;justify-content:center;border-top:1px solid var(--line);margin-top:12px}.sl-bar .btn{min-height:56px;min-width:180px;font-size:18px}
  .sl-big{font-size:clamp(44px,9vw,64px);font-weight:900;line-height:1;text-align:center;margin:8px 0 0}.sl-pause{position:fixed;inset:0;z-index:40;background:rgb(27 32 28/.55);display:grid;place-items:center}.sl-pause .winbox{background:var(--card);padding:22px;border-radius:20px;text-align:center}`);
  const p=ctx.p,el=ctx.el,T=o=>L4(o);p.slLog=p.slLog||[];
  const ac=new AbortController();const alive=()=>{if(el.isConnected)return true;ac.abort();return false};
  let P=null,t0=0,acc=0,running=false,paused=false,reads=[];
  const valid=()=>p.slLog.filter(x=>x.ok);
  const level=()=>{const v=valid().slice(-3).map(x=>x.w).sort((a,b)=>a-b);if(!v.length)return -1;const m=v[Math.floor(v.length/2)];let k=-1;SL_RUNGS.forEach((r,i)=>{if(m>=r)k=i});return k};
  const ladder=(hi)=>`<div class="sl-lad" aria-hidden="true">${SL_RUNGS.map((r,i)=>`<span class="${i===hi?'me':i<hi?'r':''}">${r}<small>wpm</small></span>`).join('')}</div>`;
  function intro(){running=false;const k=level(),last=valid().slice(-1)[0];
   el.innerHTML=`<div class="sl-wrap"><div class="sl-intro">${ladder(k)}<div class="card">
    <h3${langAttr()}>${esc(T({en:'How it works',uz:'Qanday ishlaydi',ru:'Как это работает',ar:'كيف تعمل'}))}</h3>
    <p${langAttr()}>${esc(T({en:'Read the passage silently at your normal speed — not a race. Tap “I finished reading” at the end. Then answer 3 questions without looking back.',uz:'Matnni odatiy tezlikda ichingizda oʻqing — bu poyga emas. Oxirida «Oʻqib boʻldim»ni bosing. Keyin orqaga qaramasdan 3 ta savolga javob bering.',ru:'Читай текст про себя в обычном темпе — это не гонка. В конце нажми «Я дочитал(а)». Потом ответь на 3 вопроса, не заглядывая в текст.',ar:'اقرأ النص بصمت بسرعتك المعتادة — ليست سباقًا. اضغط «انتهيت من القراءة» في النهاية. ثم أجب عن 3 أسئلة دون الرجوع إلى النص.'}))}</p>
    <p class="small muted"${langAttr()}>${esc(T({en:'Your ladder step comes from your last good readings (2 or 3 answers right).',uz:'Narvondagi pogʻonangiz oxirgi yaxshi oʻqishlaringizdan olinadi (2 yoki 3 ta toʻgʻri javob).',ru:'Ступенька на лестнице считается по последним удачным чтениям (2–3 верных ответа).',ar:'درجتك على السلّم تُحسب من آخر قراءاتك الجيدة (إجابتان أو ثلاث صحيحة).'}))}${last?` · ${esc(T({en:'Last',uz:'Oxirgi',ru:'Последнее',ar:'الأخيرة'}))}: <b>${last.w}</b> wpm`:''}</p>
    <div class="row" style="margin-top:10px"><button class="btn pri" id="slgo"${langAttr()}>${esc(T({en:'Start reading',uz:'Oʻqishni boshlash',ru:'Начать чтение',ar:'ابدأ القراءة'}))}</button></div></div></div>
    <details class="card sl-par" style="margin-top:14px"><summary><b${langAttr()}>${esc(T({en:'For parents: reading speed trend',uz:'Ota-onalar uchun: oʻqish tezligi oʻzgarishi',ru:'Для родителей: динамика скорости чтения',ar:'للوالدين: تطوّر سرعة القراءة'}))}</b></summary>
    <p class="small muted" style="margin:2px 0 6px"${langAttr()}>${esc(T({en:'Words per minute on readings with at least 2 of 3 questions right. Typical silent reading: about 100–140 wpm at ages 8–10, 150–200 at 11–14, 200–250 for teens.',uz:'3 savoldan kamida 2 tasi toʻgʻri boʻlgan oʻqishlarda daqiqasiga soʻz. Odatda: 8–10 yoshda 100–140, 11–14 yoshda 150–200, oʻsmirlarda 200–250.',ru:'Слов в минуту в чтениях, где верно хотя бы 2 из 3 ответов. Обычно: 100–140 в 8–10 лет, 150–200 в 11–14, 200–250 у подростков.',ar:'كلمات في الدقيقة في القراءات التي أُجيب فيها عن سؤالين من ثلاثة على الأقل. المعتاد: نحو 100–140 بين 8 و10 سنوات، و150–200 بين 11 و14، و200–250 للمراهقين.'}))}</p>${slTrend(p.slLog,T)}</details></div>`;
   $('#slgo',el).onclick=read}
  function read(){const pool=slPool(ctx);p.slSeen=p.slSeen||[];const fresh=pool.filter(x=>!p.slSeen.includes(x.t));P=pick(fresh.length?fresh:pool);if(!fresh.length)p.slSeen=[];reads=[];show()}
  function show(){
   el.innerHTML=`<div class="sl-wrap"><div class="card sl-p" lang="en"><h3>${esc(P.t)}</h3><p>${esc(P.p)}</p></div>
   <div class="sl-bar"><button class="btn" id="slpz"${langAttr()}>${esc(T({en:'Pause',uz:'Pauza',ru:'Пауза',ar:'إيقاف مؤقت'}))}</button><button class="btn pri" id="sldone"${langAttr()}>${esc(T({en:'I finished reading',uz:'Oʻqib boʻldim',ru:'Я дочитал(а)',ar:'انتهيت من القراءة'}))}</button></div></div>`;
   sfx('whoosh');acc=0;t0=Date.now();running=true;paused=false;window.scrollTo(0,el.getBoundingClientRect().top+window.scrollY-80);
   $('#slpz',el).onclick=pause;$('#sldone',el).onclick=done}
  function pause(){if(!running||paused||!alive())return;acc+=Date.now()-t0;paused=true;
   const d=document.createElement('div');d.className='sl-pause';d.innerHTML=`<div class="winbox"><p class="wt"${langAttr()}>${esc(T({en:'Paused',uz:'Pauza',ru:'Пауза',ar:'متوقف مؤقتًا'}))}</p><p class="small muted"${langAttr()}>${esc(T({en:'The timer is stopped. The passage is hidden until you resume.',uz:'Taymer toʻxtatildi. Davom ettirmaguningizcha matn yashirin.',ru:'Таймер остановлен. Текст скрыт, пока ты не продолжишь.',ar:'المؤقّت متوقف. النص مخفي حتى تستأنف.'}))}</p><button class="btn pri"${langAttr()}>${esc(T({en:'Resume',uz:'Davom ettirish',ru:'Продолжить',ar:'استئناف'}))}</button></div>`;
   el.appendChild(d);$('button',d).onclick=()=>{d.remove();paused=false;t0=Date.now()}}
  addEventListener('llc-pause',()=>{if(alive())pause()},{signal:ac.signal});
  function done(){if(!running)return;running=false;const ms=acc+(paused?0:Date.now()-t0),n=slWords(P.p),sec=Math.max(1,ms/1000),w=Math.round(n/(sec/60));reads.push(w);
   const wpm=reads[0],fast=wpm>600;sfx('tap');
   if(reads.length<3&&!fast){between(n,sec);return}
   questions(n,sec,fast)}
  // between reads: show this read's speed, offer a model reading and another read of the SAME passage
  function between(n,sec){const w=reads[reads.length-1];
   el.innerHTML=`<div class="sl-wrap"><div class="card" style="text-align:center"><p class="small muted" style="margin:0"${langAttr()}>${esc(T({en:'Read',uz:'Oʻqish',ru:'Чтение',ar:'القراءة'}))} ${reads.length}</p><p class="sl-big">${w}</p><p style="margin:2px 0 8px"${langAttr()}>${esc(T({en:'words per minute',uz:'soʻz / daqiqa',ru:'слов в минуту',ar:'كلمة في الدقيقة'}))}${reads.length>1?' · '+reads.join(' → '):''}</p>
    <p${langAttr()}>${esc(T({en:'Reading the same passage again makes it smoother. Listen to it once, then read it again.',uz:'Oʻsha matnni qayta oʻqish uni ravonroq qiladi. Bir marta tinglang, keyin yana oʻqing.',ru:'Повторное чтение того же текста делает его плавнее. Послушай его один раз и прочитай ещё раз.',ar:'إعادة قراءة النص نفسه تجعل القراءة أسلس. استمع إليه مرة، ثم اقرأه مرة أخرى.'}))}</p>
    <div class="row" style="justify-content:center;gap:10px;flex-wrap:wrap"><button class="btn" id="sllis"${langAttr()}>${esc(T({en:'Listen to it',uz:'Tinglash',ru:'Послушать',ar:'استمع إليه'}))}</button><button class="btn pri" id="slagain"${langAttr()}>${esc(T({en:'Read it again',uz:'Yana oʻqish',ru:'Прочитать ещё раз',ar:'اقرأه مرة أخرى'}))}</button><button class="btn" id="slskip"${langAttr()}>${esc(T({en:'Answer the questions',uz:'Savollarga javob berish',ru:'Ответить на вопросы',ar:'أجب عن الأسئلة'}))}</button></div></div></div>`;
   $('#sllis',el).onclick=()=>say(P.p,'en',$('#sllis',el));$('#slagain',el).onclick=()=>{stopSpeak&&stopSpeak();show()};$('#slskip',el).onclick=()=>{stopSpeak&&stopSpeak();questions(n,sec,false)}}
  function questions(n,sec,fast){const wpm=reads[0];
   const qs=shuffle(P.qs.filter(x=>!/main idea|purpose/i.test(x.skill||''))).concat(shuffle(P.qs)).filter((x,i,a)=>a.indexOf(x)===i).slice(0,3)
    .map(x=>{const o=shuffle(x.a);return{q:x.q,o,r:o.indexOf(x.a[0]),ex:x.ex,skill:x.skill||'comprehension',lang:'en'}});
   el.innerHTML=`<div class="sl-wrap"><div class="card" style="text-align:center"><p class="small muted" style="margin:0"${langAttr()}>${esc(T({en:'Your reading speed',uz:'Oʻqish tezligingiz',ru:'Твоя скорость чтения',ar:'سرعة قراءتك'}))}</p><p class="sl-big">${wpm}</p><p style="margin:2px 0 8px"${langAttr()}>${esc(T({en:'words per minute',uz:'soʻz / daqiqa',ru:'слов в минуту',ar:'كلمة في الدقيقة'}))} · ${n} ${esc(T({en:'words',uz:'soʻz',ru:'слов',ar:'كلمة'}))} · ${Math.round(sec)} s</p>
    ${fast?`<p class="fb bad"${langAttr()}>${esc(T({en:'That was very fast. Did you read every word? Let’s check.',uz:'Bu juda tez boʻldi. Har bir soʻzni oʻqidingizmi? Tekshirib koʻramiz.',ru:'Очень быстро. Ты прочитал(а) каждое слово? Давай проверим.',ar:'كان ذلك سريعًا جدًا. هل قرأت كل كلمة؟ لنتحقق.'}))}</p>`:''}
    <button class="btn pri" id="slq"${langAttr()}>${esc(T({en:'Answer 3 questions',uz:'3 ta savolga javob berish',ru:'Ответить на 3 вопроса',ar:'أجب عن 3 أسئلة'}))}</button></div></div>`;
   if(window.__llcTest)window.__llcTest.speedladder=qs.map(x=>x.r);
   $('#slq',el).onclick=()=>{const box=document.createElement('div');el.innerHTML='';el.appendChild(box);
    quizRun({...ctx,el:box},{items:qs,title:P.t,skill:'comprehension',stars:false,onDone:res=>finish(res,wpm,n,fast)})}}
  function finish(res,wpm,n,fast){if(!alive())return;const right=(res&&res.right)||0,ok=right>=2&&!fast;
   if(!p.slSeen.includes(P.t))p.slSeen.push(P.t);p.slSeen=p.slSeen.slice(-60);
   p.slLog.push({d:dayKey(p),w:wpm,n,r:right,ok,t:P.t});if(p.slLog.length>120)p.slLog.splice(0,p.slLog.length-120);save();
   const k=level();
   if(ok){const msg=T({en:`${wpm} words per minute with ${right} of 3 right.`,uz:`Daqiqasiga ${wpm} soʻz, 3 tadan ${right} ta toʻgʻri.`,ru:`${wpm} слов в минуту, верно ${right} из 3.`,ar:`${wpm} كلمة في الدقيقة، و${right} من 3 صحيحة.`})+(ok&&k>=0?' '+T({en:`Ladder step: ${SL_RUNGS[k]}+ wpm.`,uz:`Narvon pogʻonasi: ${SL_RUNGS[k]}+ soʻz/daqiqa.`,ru:`Ступенька: ${SL_RUNGS[k]}+ слов/мин.`,ar:`درجة السلّم: ${SL_RUNGS[k]}+ كلمة/دقيقة.`}):'');
    ctx.win(msg,right===3,intro,'reading fluency',{key:'sl:'+P.t})}
   else if(fast&&right>=2)ctx.lose(T({en:'Very fast reading does not go on the ladder. Read every word at your normal speed and try again.',uz:'Juda tez oʻqish narvonga yozilmaydi. Har bir soʻzni odatiy tezlikda oʻqib, qayta urinib koʻring.',ru:'Слишком быстрое чтение не идёт на лестницу. Прочитай каждое слово в обычном темпе и попробуй снова.',ar:'القراءة السريعة جدًا لا تُحسب على السلّم. اقرأ كل كلمة بسرعتك المعتادة وحاول مجددًا.'}),intro)
   else ctx.lose(T({en:`${right} of 3 right. Slow down a little so the meaning sticks — understanding matters more than speed.`,uz:`3 tadan ${right} ta toʻgʻri. Maʼno esda qolishi uchun biroz sekinroq oʻqing — tushunish tezlikdan muhimroq.`,ru:`Верно ${right} из 3. Читай чуть медленнее, чтобы смысл запоминался — понимание важнее скорости.`,ar:`${right} من 3 صحيحة. اقرأ أبطأ قليلًا ليثبت المعنى — الفهم أهم من السرعة.`}),intro)}
  intro()}});
