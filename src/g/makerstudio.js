// ---------- 14. Maker Studio (Coding, ages 8–13) — research concept #14 (P3), reworked: family-only sharing ----------
// A story ladder first (#96 #89): put a fable's scenes in order → pick the one-line summary → retell it with another animal.
// Then build a 4-scene story in blocks (say, move, jump, wait) → switch to text code and back (block-to-text bridge) →
// play it → share it only inside the family, after a parent approves it with the PIN. Nothing leaves the device.
G('makerstudio',{title:'Maker Studio',subj:'Coding',ages:[8,13],noLevel:true,
 desc:'Retell a fable, then build your own four-scene story with code blocks and share it with your family.',
 t4:{en:'Maker Studio',uz:'Ijod studiyasi',ru:'Студия создателя',ar:'استوديو الصانع'},
 d4:{en:'Retell a fable, then build your own four-scene story with code blocks and share it with your family.',uz:'Masalni qayta hikoya qiling, soʻng kod bloklari bilan toʻrt sahnali hikoyangizni yarating va oilangiz bilan boʻlishing.',ru:'Перескажи басню, потом собери свою историю из четырёх сцен с помощью блоков кода и покажи её семье.',ar:'أعد حكاية قصة قصيرة، ثم ابنِ قصتك من أربعة مشاهد بكتل البرمجة وشاركها مع عائلتك.'},
 how:{en:'First put the fable in order and pick its summary. Then build your story: pick a place and an animal for each scene, and add blocks like “say”, “move” and “jump”. Tap Text code to see and edit the code. Tap Play to watch.',uz:'Avval masalni tartibga keltiring va qisqa mazmunini tanlang. Soʻng hikoyangizni yarating: har bir sahna uchun joy va hayvon tanlang, «ayt», «yur», «sakra» kabi bloklarni qoʻshing. Kodni koʻrish va tahrirlash uchun «Matnli kod»ni bosing. Tomosha qilish uchun «Koʻrsatish»ni bosing.',ru:'Сначала расставь басню по порядку и выбери её краткий пересказ. Потом собери свою историю: выбери место и животное для каждой сцены, добавь блоки «сказать», «идти», «прыгнуть». Нажми «Текст кода», чтобы увидеть и изменить код. Нажми «Показать», чтобы посмотреть.',ar:'رتّب القصة أولًا واختر ملخصها. ثم ابنِ قصتك: اختر مكانًا وحيوانًا لكل مشهد، وأضف كتلًا مثل «قل» و«تحرّك» و«اقفز». اضغط «الكود النصي» لترى الكود وتعدّله. اضغط «شغّل» لتشاهد.'},
 run(ctx){K14.css();
 css('mscss',`.ms .cards{display:grid;gap:8px;max-width:560px;margin:8px auto}.ms .cards button{min-height:56px;text-align:start;padding:8px 12px;font-weight:700;border-radius:14px;border:2px solid var(--line);background:var(--card)}
  .ms .cards button.done{border-color:var(--ok);background:var(--okbg)}.ms .stage2{position:relative;height:190px;border-radius:16px;overflow:hidden;max-width:560px;margin:8px auto;border:2px solid var(--line)}
  .ms .stage2 .who{position:absolute;bottom:26px;width:72px;height:72px;transition:left .5s,bottom .3s}.ms .stage2 .who img{width:100%;height:100%}
  .ms .bub{position:absolute;bottom:108px;max-width:70%;background:#fff;border:2px solid #333;border-radius:14px;padding:6px 10px;font-weight:700;transform:translateX(-30%)}
  .ms .tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:6px 0}.ms .tabs button.on{background:var(--pri);color:var(--onpri)}
  .ms .blocks{display:grid;gap:6px;max-width:520px;margin:6px auto}.ms .blk{display:flex;gap:6px;align-items:center;background:#E3E7D6;border-radius:12px;padding:6px 8px}
  .ms .blk input{flex:1;min-width:0;font-size:16px;padding:6px;border-radius:8px;border:1px solid var(--line)}.ms .blk b{min-width:70px;text-align:start}
  .ms .pick{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}.ms .pick button{width:56px;height:56px;border-radius:12px;border:3px solid var(--line);padding:2px}.ms .pick button.on{border-color:var(--pri)}
  .ms .pick img{width:100%;height:100%}.ms textarea{width:100%;max-width:520px;min-height:160px;font-family:ui-monospace,Menlo,monospace;font-size:15px;border-radius:12px;padding:8px;direction:ltr;text-align:left}
  .ms .shelf{max-width:560px;margin:10px auto;text-align:start}`);
 const A=(en,uz,ru,ar)=>({en,uz,ru,ar});
 const FABLES=[
  {t:A('The Crow and the Jug','Qargʻa va koʻza','Ворона и кувшин','الغراب والجرة'),who:'bird',s:[
   A('A thirsty crow found a jug with a little water at the bottom.','Chanqagan qargʻa tubida ozgina suvi bor koʻzani topdi.','Жаждущая ворона нашла кувшин, на дне которого было немного воды.','وجد غراب عطشان جرة في قاعها قليل من الماء.'),
   A('Its beak could not reach the water.','Uning tumshugʻi suvga yetmasdi.','Клюв не доставал до воды.','لم يصل منقاره إلى الماء.'),
   A('The crow dropped pebbles into the jug, one by one.','Qargʻa koʻzaga birin-ketin tosh tashladi.','Ворона бросала в кувшин камешки, один за другим.','ألقى الغراب الحصى في الجرة واحدة تلو الأخرى.'),
   A('The water rose, and the crow drank. Little by little, the job gets done.','Suv koʻtarildi va qargʻa ichdi. Oz-ozdan ish bitadi.','Вода поднялась, и ворона напилась. Понемногу дело делается.','ارتفع الماء وشرب الغراب. قليلًا قليلًا يُنجز العمل.')],
   sum:[A('A clever crow kept trying until it could drink.','Aqlli qargʻa ichguncha urinishdan toʻxtamadi.','Умная ворона не сдавалась, пока не напилась.','غراب ذكي ظل يحاول حتى استطاع أن يشرب.'),A('A crow broke a jug.','Qargʻa koʻzani sindirdi.','Ворона разбила кувшин.','كسر غراب جرة.'),A('A crow flew to the sea.','Qargʻa dengizga uchib ketdi.','Ворона улетела к морю.','طار غراب إلى البحر.')]},
  {t:A('The Ant and the Dove','Chumoli va kabutar','Муравей и голубка','النملة والحمامة'),who:'bee',s:[
   A('An ant fell into a stream and could not get out.','Chumoli ariqqa tushib ketdi va chiqa olmadi.','Муравей упал в ручей и не мог выбраться.','سقطت نملة في جدول ولم تستطع الخروج.'),
   A('A dove dropped a leaf, and the ant climbed onto it.','Kabutar barg tashladi, chumoli unga chiqib oldi.','Голубка бросила листик, и муравей забрался на него.','أسقطت حمامة ورقة، فتسلقت النملة عليها.'),
   A('Later, the dove’s foot was caught in a net.','Keyinroq kabutarning oyogʻi toʻrga ilindi.','Позже лапка голубки запуталась в сетке.','لاحقًا علقت رجل الحمامة في شبكة.'),
   A('The ant chewed the net, and the dove flew free. Kindness comes back.','Chumoli toʻrni kemirdi va kabutar ozod boʻldi. Yaxshilik qaytib keladi.','Муравей перегрыз сетку, и голубка улетела. Доброта возвращается.','قرضت النملة الشبكة فطارت الحمامة حرة. المعروف يعود.')],
   sum:[A('Two friends helped each other when they were in trouble.','Ikki doʻst qiyin paytda bir-biriga yordam berdi.','Двое друзей помогли друг другу в беде.','ساعد صديقان كل منهما الآخر في الشدة.'),A('An ant learned to swim.','Chumoli suzishni oʻrgandi.','Муравей научился плавать.','تعلّمت نملة السباحة.'),A('A dove built a nest.','Kabutar uya qurdi.','Голубка свила гнездо.','بنت حمامة عشًا.')]}];
 const T={
  order:A('Step 1: put the story in order. Tap the scene that comes next.','1-qadam: hikoyani tartibga keltiring. Keyingi sahnani bosing.','Шаг 1: расставь историю по порядку. Нажми на сцену, которая идёт дальше.','الخطوة 1: رتّب القصة. اضغط المشهد التالي.'),
  notNext:A('Not that one yet. What has to happen first?','Hali bu emas. Avval nima boʻlishi kerak?','Пока не эта. Что должно случиться раньше?','ليس هذا بعد. ماذا يجب أن يحدث أولًا؟'),
  shorten:A('Step 2: which one sentence tells the whole story?','2-qadam: qaysi bitta gap butun hikoyani aytib beradi?','Шаг 2: какое одно предложение рассказывает всю историю?','الخطوة 2: أيّ جملة واحدة تحكي القصة كلها؟'),
  shortNo:A('That is only a small part, or it did not happen. Try another.','Bu faqat kichik bir qism yoki bunday boʻlmagan. Boshqasini sinang.','Это лишь маленькая часть или такого не было. Попробуй другое.','هذا جزء صغير فقط أو لم يحدث. جرّب غيره.'),
  swap:A('Step 3: retell it with another animal. Who will be your hero?','3-qadam: uni boshqa hayvon bilan qayta hikoya qiling. Qahramoningiz kim boʻladi?','Шаг 3: перескажи с другим животным. Кто будет героем?','الخطوة 3: أعد حكايتها بحيوان آخر. من سيكون بطلك؟'),
  scene:A('Scene {n}','{n}-sahna','Сцена {n}','المشهد {n}'),
  place:A('Place','Joy','Место','المكان'),hero:A('Animal','Hayvon','Животное','الحيوان'),
  say:A('say','ayt','сказать','قل'),move:A('move','yur','идти','تحرّك'),jump:A('jump','sakra','прыгнуть','اقفز'),wait:A('wait','kut','ждать','انتظر'),
  right:A('right','oʻngga','вправо','يمينًا'),left:A('left','chapga','влево','يسارًا'),
  add:A('Add a block:','Blok qoʻshish:','Добавить блок:','أضف كتلة:'),
  blocksV:A('Blocks','Bloklar','Блоки','الكتل'),textV:A('Text code','Matnli kod','Текст кода','الكود النصي'),
  play:A('Play my story','Hikoyamni koʻrsatish','Показать мою историю','شغّل قصتي'),
  err:A('Line {n} is not code I know. Use: say "…", move right, move left, jump, wait.','{n}-qator men biladigan kod emas. Ishlating: say "…", move right, move left, jump, wait.','Строка {n} — непонятный код. Используй: say "…", move right, move left, jump, wait.','السطر {n} ليس كودًا أعرفه. استخدم: say "…" و move right و move left و jump و wait.'),
  share:A('Share with my family','Oilam bilan boʻlishish','Показать семье','شارك مع عائلتي'),
  pinT:A('Share this story with the family on this device?','Bu hikoyani shu qurilmadagi oila bilan boʻlishamizmi?','Показать эту историю семье на этом устройстве?','هل تشارك هذه القصة مع العائلة على هذا الجهاز؟'),
  shared:A('Shared with your family on this device.','Shu qurilmadagi oilangiz bilan boʻlishildi.','Показано семье на этом устройстве.','تمت المشاركة مع عائلتك على هذا الجهاز.'),
  shelf:A('Family story shelf','Oilaviy hikoyalar javoni','Семейная полка историй','رف قصص العائلة'),
  finish:A('I finished my story','Hikoyamni tugatdim','Я закончил историю','أنهيت قصتي'),
  need:A('Add at least one block to every scene first.','Avval har bir sahnaga kamida bitta blok qoʻshing.','Сначала добавь хотя бы один блок в каждую сцену.','أضف كتلة واحدة على الأقل إلى كل مشهد أولًا.'),
  win:A('You are a maker!','Siz ijodkorsiz!','Ты настоящий создатель!','أنت صانع!'),
 };
 const t=(k,o)=>K14.t(T,k,o);const p=ctx.p,age=K14.age(p),LF=K14.life(ctx),LA=langAttr();
 p.k14=p.k14||{};const M=p.k14.ms=p.k14.ms||{};
 const HEROES=['camel','rabbit','duck','cat','horse','sheep','elephant','fox','bird','bee'];
 const PLACES=[['desert','#F3D9A4','#E2B979'],['garden','#DDEFD0','#8DBE6E'],['sea','#CFE6F5','#7FB2D9'],['night','#2E3B55','#3F4C68']];
 let miss=0,fab=null;
 function round(){LF.stop();ctx.busy=false;miss=0;if(M.story&&M.story.scenes)return studio();ladder()}
 function ladder(){fab=FABLES[(M.fi=(M.fi||0)+1)%FABLES.length];const sh=shuffle(fab.s.map((s,i)=>({s,i})));let k=0;
  const dr=m=>{ctx.el.innerHTML=`<div class="k14 ms"><h2 class="sub2"${LA}>${esc(L4(fab.t))}</h2><p class="prompt"${LA}>${esc(t('order'))}</p>
   <div class="cards">${sh.map(o=>`<button data-i="${o.i}" class="${o.i<k?'done':''}" ${o.i<k?'disabled':''}${LA}>${o.i<k?(o.i+1)+'. ':''}${esc(L4(o.s))}</button>`).join('')}</div><div class="fb" id="fb" aria-live="polite"${LA}></div></div>`;
   if(m)K14.fb(ctx.el,m,1);
   $$('.cards button',ctx.el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i===k){k++;sfx('pop');if(k===4){sfx('good');LF.later(shorten,700)}dr()}else{miss++;sfx('tap');dr(t('notNext'))}})};dr()}
 function shorten(){const os=shuffle(fab.sum.map((s,i)=>({s,i})));const bad=new Set();
  const dr=m=>{ctx.el.innerHTML=`<div class="k14 ms"><p class="prompt"${LA}>${esc(t('shorten'))}</p><div class="cards">${os.map(o=>`<button data-i="${o.i}" ${bad.has(o.i)?'disabled':''}${LA}>${esc(L4(o.s))}</button>`).join('')}</div><div class="fb" id="fb" aria-live="polite"${LA}></div></div>`;
   if(m)K14.fb(ctx.el,m,1);$$('.cards button',ctx.el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i===0){sfx('good');LF.later(swap,500)}else{bad.add(i);miss++;sfx('tap');dr(t('shortNo'))}})};dr()}
 function swap(){ctx.el.innerHTML=`<div class="k14 ms"><p class="prompt"${LA}>${esc(t('swap'))}</p><div class="pick">${HEROES.filter(h=>h!==fab.who).map(h=>`<button data-h="${h}" aria-label="${h}"><img src="art/stk-${h}.webp" alt=""></button>`).join('')}</div></div>`;
  $$('.pick button',ctx.el).forEach(b=>b.onclick=()=>{const h=b.dataset.h;M.story={title:L4(fab.t),scenes:fab.s.map((s,i)=>({pl:i===3?1:0,h,b:[{c:'say',v:L4(s)},...(i===0?[{c:'move',v:'right'}]:[])]}))};M.shared=false;save();studio()})}
 // ---------- studio: blocks ⇄ text ----------
 let view='blocks',sc=0,errMsg='';
 const toText=()=>M.story.scenes.map((s,i)=>`# scene ${i+1}: ${PLACES[s.pl][0]}, ${s.h}\n`+s.b.map(b=>b.c==='say'?`say "${String(b.v).replace(/"/g,'”')}"`:b.c==='move'?`move ${b.v}`:b.c).join('\n')).join('\n\n');
 function fromText(txt){const out=M.story.scenes.map(s=>({...s,b:[]}));let cur=-1;const lines=txt.split('\n');
  for(let n=0;n<lines.length;n++){const l=lines[n].trim();if(!l)continue;let m;
   if((m=l.match(/^#\s*scene\s*(\d)/i))){cur=Math.min(3,+m[1]-1);const pm=l.match(/:\s*(\w+)\s*,\s*(\w+)/);if(pm){const pi=PLACES.findIndex(x=>x[0]===pm[1]);if(pi>=0)out[cur].pl=pi;if(HEROES.includes(pm[2]))out[cur].h=pm[2]}continue}
   if(cur<0)cur=0;
   if((m=l.match(/^say\s+["“”](.*)["“”]$/i)))out[cur].b.push({c:'say',v:m[1].slice(0,80)});else if((m=l.match(/^move\s+(right|left)$/i)))out[cur].b.push({c:'move',v:m[1].toLowerCase()});
   else if(/^(jump|wait)$/i.test(l))out[cur].b.push({c:l.toLowerCase()});else return{err:n+1}}
  return{scenes:out}}
 function studio(){const el=ctx.el;const s=M.story.scenes[sc];
  el.innerHTML=`<div class="k14 ms"><div class="tabs">${M.story.scenes.map((_,i)=>`<button class="btn sm ${i===sc&&view==='blocks'?'on':''}" data-s="${i}"${LA}>${esc(t('scene',{n:i+1}))}</button>`).join('')}</div>
  <div class="tabs"><button class="btn sm ${view==='blocks'?'on':''}" id="msb"${LA}>${esc(t('blocksV'))}</button><button class="btn sm ${view==='text'?'on':''}" id="mst"${LA}>{ } ${esc(t('textV'))}</button></div>
  ${view==='text'?`<textarea id="mstx" spellcheck="false">${esc(toText())}</textarea>`:`
  <p${LA}><b>${esc(t('place'))}</b></p><div class="pick">${PLACES.map((pl,i)=>`<button data-pl="${i}" class="${s.pl===i?'on':''}" style="background:linear-gradient(${pl[1]} 70%,${pl[2]} 70%)" aria-label="${pl[0]}"></button>`).join('')}</div>
  <p${LA}><b>${esc(t('hero'))}</b></p><div class="pick">${HEROES.map(h=>`<button data-h="${h}" class="${s.h===h?'on':''}" aria-label="${h}"><img src="art/stk-${h}.webp" alt=""></button>`).join('')}</div>
  <div class="blocks">${s.b.map((b,i)=>`<div class="blk" dir="ltr"><b${LA}>${esc(t(b.c))}</b>${b.c==='say'?`<input data-bi="${i}" maxlength="80" value="${esc(b.v||'')}">`:b.c==='move'?`<button class="btn sm" data-mv="${i}"${LA}>${esc(t(b.v))}</button>`:'<span style="flex:1"></span>'}<button class="btn sm" data-rm="${i}" aria-label="remove">✕</button></div>`).join('')}</div>
  <p${LA}>${esc(t('add'))}</p><div class="k14bar">${['say','move','jump','wait'].map(c=>`<button class="btn sm" data-add="${c}"${LA}>+ ${esc(t(c))}</button>`).join('')}</div>`}
  <div class="k14bar"><button class="btn pri" id="msp"${LA}>▶ ${esc(t('play'))}</button></div>
  <div id="msst"></div><div class="fb" id="fb" aria-live="polite"${LA}></div>
  <div class="k14bar"><button class="btn" id="msf"${LA}>✓ ${esc(t('finish'))}</button>${M.shared?'':`<button class="btn sm" id="mssh"${LA}>${esc(t('share'))}</button>`}</div>${shelf()}</div>`;
  if(errMsg){K14.fb(el,errMsg,1);errMsg=''}
  const syncText=()=>{if(view!=='text')return true;const r=fromText($('#mstx').value);if(r.err){errMsg=t('err',{n:r.err});K14.fb(el,errMsg,1);errMsg='';return false}M.story.scenes=r.scenes;M.shared=false;save();return true};
  $$('[data-s]',el).forEach(b=>b.onclick=()=>{if(!syncText())return;sc=+b.dataset.s;view='blocks';studio()});
  $('#msb').onclick=()=>{if(syncText()){view='blocks';studio()}};$('#mst').onclick=()=>{view='text';studio()};
  $$('[data-pl]',el).forEach(b=>b.onclick=()=>{s.pl=+b.dataset.pl;save();studio()});$$('[data-h]',el).forEach(b=>b.onclick=()=>{s.h=b.dataset.h;save();studio()});
  $$('[data-bi]',el).forEach(i=>i.oninput=()=>{s.b[+i.dataset.bi].v=i.value;M.shared=false;save()});
  $$('[data-mv]',el).forEach(b=>b.onclick=()=>{const x=s.b[+b.dataset.mv];x.v=x.v==='right'?'left':'right';save();studio()});
  $$('[data-rm]',el).forEach(b=>b.onclick=()=>{s.b.splice(+b.dataset.rm,1);save();studio()});
  $$('[data-add]',el).forEach(b=>b.onclick=()=>{const c=b.dataset.add;s.b.push(c==='say'?{c,v:''}:c==='move'?{c,v:'right'}:{c});save();studio()});
  $('#msp').onclick=()=>{if(syncText())play(M.story)};
  $('#msf').onclick=()=>{if(!syncText())return;if(M.story.scenes.some(x=>!x.b.length)){K14.fb(el,t('need'),1);return}
   try{logQ(p,{act:ctx.id,q:'Maker story',given:M.story.scenes.reduce((n,x)=>n+x.b.length,0)+' blocks',correct:'4 scenes',ok:true,first:true})}catch(e){}
   ctx.win(t('win'),miss===0,()=>{M.story=null;save();round()},'programming')};
  if($('#mssh'))$('#mssh').onclick=async()=>{if(!syncText())return;const prev=M.story.scenes.flatMap(x=>x.b.filter(b=>b.c==='say').map(b=>b.v)).filter(Boolean).slice(0,8);
   const ok=await askPin(t('pinT'),`<div style="text-align:start;max-height:160px;overflow:auto;margin:6px 0">${prev.map(v=>`<p style="margin:2px 0">“${esc(v)}”</p>`).join('')}</div>`);
   if(ok){M.shared=true;M.sharedStory=JSON.parse(JSON.stringify(M.story));M.sharedBy=p.name||'';save();studio();K14.fb(ctx.el,t('shared'))}};
  $$('[data-play]',el).forEach(b=>b.onclick=()=>{const q=(S.profiles||[]).find(x=>x.id===b.dataset.play);const st=q&&q.k14&&q.k14.ms&&q.k14.ms.sharedStory;if(st)play(st)})}
 function shelf(){const L=((typeof S!=='undefined'&&S.profiles)||[]).filter(q=>q.k14&&q.k14.ms&&q.k14.ms.shared&&q.k14.ms.sharedStory);if(!L.length)return'';
  return `<div class="shelf"><b${LA}>${esc(t('shelf'))}</b><div class="k14bar">${L.map(q=>`<button class="btn sm" data-play="${q.id}">▶ ${esc(q.k14.ms.sharedStory.title||'')}${q.id===p.id?'':' · '+esc(q.name||'')}</button>`).join('')}</div></div>`}
 function play(story){const box=$('#msst',ctx.el);if(!box)return;let i=0,j=-1,x=10;
  const step=()=>{if(!box.isConnected)return;const s=story.scenes[i];if(!s)return;j++;
   if(j>=s.b.length){i++;j=-1;x=10;if(i<story.scenes.length)LF.later(step,500);return}
   const b=s.b[j];const pl=PLACES[s.pl]||PLACES[0];let say='',jump=false;
   if(b.c==='move')x=Math.max(2,Math.min(78,x+(b.v==='right'?22:-22)));if(b.c==='jump')jump=true;if(b.c==='say')say=b.v||'';
   box.innerHTML=`<div class="stage2" style="background:linear-gradient(${pl[1]} 82%,${pl[2]} 82%)"><div class="who" style="left:${x}%;bottom:${jump?80:26}px"><img src="art/stk-${s.h}.webp" alt=""></div>${say?`<div class="bub" style="left:${x+8}%">${esc(say)}</div>`:''}<span style="position:absolute;top:6px;left:10px;font-weight:800;color:${s.pl===3?'#fff':'#333'}"${LA}>${esc(t('scene',{n:i+1}))}</span></div>`;
   if(jump)LF.later(()=>{const w=$('.who',box);if(w)w.style.bottom='26px'},350);
   LF.later(step,say?1800:b.c==='wait'?1200:700)};
  step()}
 round();
}});
