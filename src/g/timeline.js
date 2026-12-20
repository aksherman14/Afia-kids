// ---------- Timeline (g/timeline.js) — data: content/order.js (TL_SETS, tlYear, ORDER_CAPTIONS) ----------
// Text-only events (no pictures of Prophets ﷺ, Companions or people). Stickers only through pic() (closed eyes).
// Also holds ordUI(): the shared tap/drag ordering list used by Timeline and Food Chain (g/foodchain.js).
const OX={listen:{en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'},up:{en:'Move up',uz:'Yuqoriga',ru:'Вверх',ar:'إلى الأعلى'},down:{en:'Move down',uz:'Pastga',ru:'Вниз',ar:'إلى الأسفل'},
 check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'},checkOrder:{en:'Check order',uz:'Tartibni tekshirish',ru:'Проверить порядок',ar:'تحقّق من الترتيب'},
 next:{en:'Next round',uz:'Keyingi raund',ru:'Следующий раунд',ar:'الجولة التالية'},cont:{en:'Continue',uz:'Davom etish',ru:'Дальше',ar:'متابعة'},
 drag:{en:'Drag the cards into order (or use the arrows), then check.',uz:'Kartalarni tartib bilan suring (yoki strelkalardan foydalaning), keyin tekshiring.',ru:'Перетащи карточки по порядку (или используй стрелки), затем проверь.',ar:'اسحب البطاقات بالترتيب (أو استخدم الأسهم)، ثم تحقّق.'},
 tap:{en:'Tap a card to hear it. Tap a card, then tap the place it goes — or drag it.',uz:'Kartani bossangiz, uni eshitasiz. Kartani bosing, soʻng uning joyini bosing — yoki suring.',ru:'Нажми на карточку, чтобы услышать её. Нажми на карточку, потом на её место — или перетащи.',ar:'اضغط على البطاقة لتسمعها. اضغط البطاقة ثم مكانها، أو اسحبها.'},
 nOk:(ok,n)=>({en:`${ok} of ${n} are in the right place. Keep going!`,uz:`${n} tadan ${ok} tasi joyida. Davom eting!`,ru:`${ok} из ${n} на своём месте. Продолжай!`,ar:`${ok} من ${n} في المكان الصحيح. تابع!`}),
 again:{en:'Not quite — try again!',uz:'Unchalik emas — yana urinib koʻring!',ru:'Почти! Попробуй ещё раз.',ar:'ليس تمامًا، حاول مرة أخرى!'},
 submit:{en:'Submit',uz:'Javob berish',ru:'Ответить',ar:'أرسل الإجابة'},pickFirst:{en:'Tap an answer first.',uz:'Avval javobni tanlang.',ru:'Сначала выбери ответ.',ar:'اختر إجابة أولًا.'},
 lock:n=>({en:`Level ${n}`,uz:`${n}-daraja`,ru:`Уровень ${n}`,ar:`المستوى ${n}`})};
// text of an item in the profile's language → [text, lang]
const oTx=x=>{const l=curLang();return x[l]?[x[l],l]:[x.t,'en']};
const oLA=l=>l==='en'?(curLang()!=='en'?' lang="en" dir="ltr"':''):langAttr(l);
// faceless drawn sun (the sun sticker has a face)
const O_SUN='<svg class="opic osun" viewBox="0 0 40 40" aria-hidden="true"><g stroke="#E0A526" stroke-width="3" stroke-linecap="round"><path d="M20 2v6M20 32v6M2 20h6M32 20h6M7 7l4 4M29 29l4 4M33 7l-4 4M11 29l-4 4"/></g><circle cx="20" cy="20" r="9" fill="#F4C542"/></svg>';
const oPic=e=>!e?'':String(e).replace(/\uFE0F/g,'')==='☀'?O_SUN:ART[String(e).replace(/️/g,'')]?pic(e,'opic'):`<span class="em" aria-hidden="true">${e}</span>`;
const oSay=(t,l)=>{try{say(plain(String(t)),l||curLang())}catch(e){}};
// Mode picker shared by the Science / History / Geography games (timeline, foodchain, circuit, plantlab, mirrors, moonwatch, buildatom, pendulumlab, bodybuilder, balanceequation, thennow).
// At most 4 buttons for a child: the first 3 modes (the selected one always shown) + "More games ▾" for the rest; one line under it says what the selected mode does.
// list:[{id, n:{en,uz,ru,ar}|[en,uz,ru,ar], d:(same, what it does), lock}] · o:{attr:'mode'|'m', max:4}. Buttons carry data-<attr>="id" so each game wires them as before.
const PMX={more:{en:'More games',uz:'Boshqa oʻyinlar',ru:'Ещё игры',ar:'ألعاب أخرى'}};
const pmT=x=>!x?'':Array.isArray(x)?L4({en:x[0],uz:x[1],ru:x[2],ar:x[3]}):typeof x==='string'?x:L4(x);
function pickModes(list,cur,o={}){ordCss();const at=o.attr||'mode',max=o.max||4;
 if(!window.__pmK){window.__pmK=1;document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-pmore]');if(!b)return;const x=b.parentNode.querySelector('.pmx');if(!x)return;x.hidden=!x.hidden;b.setAttribute('aria-expanded',String(!x.hidden));b.classList.toggle('on',!x.hidden)})}
 let vis=list;if(list.length>max){vis=list.slice(0,max-1);if(!vis.some(m=>m.id===cur)){const c=list.find(m=>m.id===cur);if(c)vis=[...vis.slice(0,max-2),c]}}
 const hid=list.filter(m=>!vis.includes(m)),c=list.find(m=>m.id===cur),d=c&&pmT(c.d);
 const chip=m=>`<button class="chip${m.id===cur?' on':''}" data-${at}="${m.id}"${m.lock?` disabled title="${esc(L4(OX.lock(m.lock)))}"`:''} aria-pressed="${m.id===cur}"${langAttr()}>${m.lock?'🔒 ':''}${esc(pmT(m.n))}${m.lock?` · ${esc(L4(OX.lock(m.lock)))}`:''}</button>`;
 return `<div class="omodes pmodes" role="toolbar">${vis.map(chip).join('')}${hid.length?`<button class="chip pmore" data-pmore aria-expanded="false"${langAttr()}>${esc(L4(PMX.more))} ▾</button><div class="pmx" hidden>${hid.map(chip).join('')}</div>`:''}</div>${d?`<p class="pmd"${langAttr()}>${esc(d)}</p>`:''}`}
const oChips=(list,cur)=>pickModes(list,cur);
// The How-to-play card sends 'llc-pause' when it opens. If it is that card (not a real pause), run fn when the card closes, so the game does not sit on "Paused".
function afterHow(fn){if(!document.querySelector('.howto'))return;const w=setInterval(()=>{if(!document.querySelector('.howto')){clearInterval(w);try{fn()}catch(e){}}},250)}
function ordCss(){css('ordcss',`.omodes{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 10px}.omodes .chip{min-height:40px;font-size:14px;max-width:none}.omodes .chip.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}.omodes .chip[disabled]{opacity:.55}.pmx{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;width:100%;padding-top:6px;border-top:1px dashed var(--line)}.pmx[hidden]{display:none}.omodes .pmore{background:transparent;border-style:dashed}.omodes .pmore.on{background:var(--soft);color:inherit;border-color:var(--line)}.pmd{text-align:center;color:var(--mut);font-size:14px;font-weight:600;line-height:1.35;margin:-2px auto 12px;max-width:520px}
.ohead{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;text-align:center}.ohead .prompt{margin:4px 0}.oset{text-align:center;font-weight:800;color:var(--brass);margin:0}.onote{text-align:center;margin:2px 0 8px}
.ol2{display:grid;gap:8px;max-width:620px;margin:8px auto 0}.oi2{display:flex;align-items:center;gap:10px;min-height:56px;padding:8px 8px 8px 12px;border:2px solid var(--line);border-radius:16px;background:var(--card);font-weight:700;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;position:relative;transition:box-shadow .15s,border-color .15s}
.oi2 .gr{width:16px;flex:none;color:var(--mut);letter-spacing:-2px}.oi2 .num{width:28px;height:28px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--soft);font-size:13px;font-weight:900}.oi2 .t{flex:1;min-width:0}
.oi2 .opic,.oi2 .em{width:40px;height:40px;flex:none;font-size:30px;line-height:40px;text-align:center}.oi2 .say{min-height:44px;padding:0 10px}.oi2 .say .lbl:empty,.ofc .say .lbl:empty{display:none}
.oi2.drag{z-index:5;box-shadow:0 14px 30px rgb(0 0 0/.18);border-color:var(--brass);cursor:grabbing;transition:none}.oi2.sel{border-color:var(--brass);box-shadow:0 0 0 3px color-mix(in srgb,var(--brass) 30%,transparent)}
.oi2.ok{border-color:var(--ok);background:var(--okbg)}.oi2.no{border-color:var(--bad)}.oi2.fix{cursor:default;background:var(--soft);border-style:dashed}.oi2 small.rl{display:block;color:var(--mut);font-size:12px;font-weight:700}
.oi2 .mv{width:44px;height:44px;border-radius:12px;border:1px solid var(--line);background:var(--soft);font-size:16px;flex:none}
.ol2.olg .oi2{min-height:84px;font-size:20px}.ol2.olg .opic,.ol2.olg .em{width:60px;height:60px;font-size:44px;line-height:60px}.ol2.olg .say{min-height:72px;min-width:72px;justify-content:center}
.orow{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:12px}.obig .btn{min-height:72px;font-size:20px;padding:0 28px}
.oopts{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;max-width:620px;margin:10px auto}.oopt{min-height:64px;min-width:120px;padding:8px 14px;border-radius:16px;border:2px solid var(--line);background:var(--card);font-weight:800;font-size:17px;display:flex;align-items:center;gap:8px;justify-content:center;flex:1 1 140px;max-width:300px}
.oopt .opic,.oopt .em{width:44px;height:44px;font-size:34px;line-height:44px}.oopt.on{border-color:var(--brass);box-shadow:0 0 0 3px color-mix(in srgb,var(--brass) 30%,transparent)}.oopt.ok{border-color:var(--ok);background:var(--okbg)}.oopt.no{border-color:var(--bad);background:var(--badbg)}
.obig .oopt{min-height:96px;font-size:20px}.obig .oopt .opic,.obig .oopt .em{width:64px;height:64px;font-size:48px;line-height:64px}`)}
// Ordering list: tap = speak/select, tap another card = move there, drag, ↑/↓, keyboard arrows. o:{items,fixed,big,lab(x,fixed),onTap(x),onChange}
function ordUI(host,o){ordCss();let sel=-1,marks=null;
 const draw=()=>{const it=o.items,off=o.fixed?1:0;
  host.innerHTML=`<div class="ol2${o.big?' olg':''}" role="list">${o.fixed?`<div class="oi2 fix" role="listitem"><span class="num">1</span>${o.lab(o.fixed,true)}</div>`:''}${it.map((x,i)=>`<div class="oi2${marks?marks[i]?' ok':' no':''}${sel===i?' sel':''}" data-i="${i}" role="listitem" tabindex="0"><span class="gr" aria-hidden="true">⋮⋮</span><span class="num">${i+1+off}</span>${o.lab(x,false)}${o.big||o.done?'':`<button class="mv" data-u="${i}" aria-label="${esc(L4(OX.up))}">↑</button><button class="mv" data-d="${i}" aria-label="${esc(L4(OX.down))}">↓</button>`}</div>`).join('')}</div>`;
  if(o.done)return;
  const mv=(i,j)=>{if(j<0||j>=it.length||i===j)return;const x=it.splice(i,1)[0];it.splice(j,0,x);marks=null;sel=-1;sfx('tap');draw();o.onChange&&o.onChange()};
  $$('[data-u]',host).forEach(b=>b.onclick=e=>{e.stopPropagation();mv(+b.dataset.u,+b.dataset.u-1)});
  $$('[data-d]',host).forEach(b=>b.onclick=e=>{e.stopPropagation();mv(+b.dataset.d,+b.dataset.d+1)});
  const cards=$$('.oi2[data-i]',host);
  cards.forEach(card=>{const from=+card.dataset.i;
   card.onkeydown=e=>{if(e.key==='ArrowUp'){e.preventDefault();mv(from,from-1);const c=$(`.oi2[data-i="${from-1}"]`,host);c&&c.focus()}else if(e.key==='ArrowDown'){e.preventDefault();mv(from,from+1);const c=$(`.oi2[data-i="${from+1}"]`,host);c&&c.focus()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();o.onTap&&o.onTap(it[from])}};
   card.onpointerdown=e=>{if(e.target.closest('.mv,.say'))return;e.preventDefault();const rects=cards.map(c=>c.getBoundingClientRect()),mid=rects.map(r=>r.top+r.height/2),h=rects[from].height+8,y0=e.clientY;let to=from,moved=false;
    try{card.setPointerCapture(e.pointerId)}catch(_){}
    card.onpointermove=ev=>{const dy=ev.clientY-y0;if(!moved&&Math.abs(dy)<8)return;moved=true;card.classList.add('drag');card.style.transform=`translateY(${dy}px) scale(1.02)`;const cy=mid[from]+dy;to=mid.filter(m=>m<cy).length;to=Math.max(0,Math.min(it.length-1,to>from?to-1:to));
     cards.forEach((c,k)=>{if(k===from)return;let sh=0;if(from<to&&k>from&&k<=to)sh=-h;if(from>to&&k<from&&k>=to)sh=h;c.style.transform=sh?`translateY(${sh}px)`:'';c.style.transition='transform .15s'})};
    card.onpointerup=card.onpointercancel=ev=>{card.onpointermove=card.onpointerup=card.onpointercancel=null;
     if(moved){if(to!==from)mv(from,to);else draw();return}
     if(ev.type==='pointercancel')return;
     if(sel>=0&&sel!==from){mv(sel,from);return}
     sel=sel===from?-1:from;o.onTap&&o.onTap(it[from]);draw()}}});
 };
 draw();return{draw,mark(m){marks=m;sel=-1;draw()},finish(){o.done=true;sel=-1;draw()}}}
// Choice question (tap = speak + select, Submit = grade). q:{opts:[{h,say,lang}], r, big, onRight(first), onWrong(i)}
function oChoice(host,q){ordCss();let sel=-1,tries=0;
 const draw=(res)=>{host.innerHTML=`<div class="oopts${q.big?' obig':''}">${q.opts.map((x,i)=>`<button class="oopt${sel===i?' on':''}${res&&i===q.r&&res.ok?' ok':''}${res&&!res.ok&&i===sel?' no':''}" data-o="${i}" aria-pressed="${sel===i}">${x.h}</button>`).join('')}</div><div class="orow${q.big?' obig':''}"><button class="btn pri" data-sub>${esc(L4(OX.submit))}</button></div><div class="fb" data-fb style="text-align:center"></div>`;
  $$('[data-o]',host).forEach(b=>b.onclick=()=>{sel=+b.dataset.o;const x=q.opts[sel];if(x.say)oSay(x.say,x.lang);sfx('tap');draw()});
  $('[data-sub]',host).onclick=()=>{const fb=$('[data-fb]',host);if(sel<0){fb.className='fb';fb.textContent=L4(OX.pickFirst);return}tries++;
   if(sel===q.r){sfx('good');draw({ok:true});$$('button',host).forEach(b=>b.disabled=true);q.onRight(tries===1)}else{const s=sel;draw({ok:false});q.onWrong&&q.onWrong(s,$('[data-fb]',host));sel=-1}}};
 draw()}

// ---------- Timeline content helpers ----------
const TLX={
 order:{en:'Put in order',uz:'Tartiblash',ru:'По порядку',ar:'رتّب'},first:{en:'Which came first?',uz:'Qaysi biri oldin?',ru:'Что было раньше?',ar:'أيّهما أولًا؟'},
 first0:{en:'What comes first?',uz:'Qaysi biri birinchi?',ru:'Что сначала?',ar:'ماذا يأتي أولًا؟'},era:{en:'Era sort',uz:'Davrlarga ajratish',ru:'Эпохи',ar:'رتّب حسب العصر'},
 place:{en:'Place on the line',uz:'Chiziqqa joylash',ru:'На линии времени',ar:'ضعه على الخط'},streak:{en:'Streak',uz:'Ketma-ketlik',ru:'Серия',ar:'سلسلة'},
 hijri:{en:'Also show Hijri years (AH)',uz:'Hijriy yillarni ham koʻrsatish',ru:'Показывать и годы хиджры',ar:'أظهر السنوات الهجرية أيضًا'},
 dOrder:{en:'Sort a whole set of cards, from first to last.',uz:'Butun kartalar toʻplamini birinchisidan oxirgisigacha tartiblang.',ru:'Расставь весь набор карточек — от первого к последнему.',ar:'رتّب مجموعة البطاقات كلها من الأول إلى الأخير.'},
 dFirst:{en:'Two cards at a time: tap the one that happened first.',uz:'Har safar ikki karta: oldin boʻlganini bosing.',ru:'Две карточки: нажми на ту, что была раньше.',ar:'بطاقتان في كل مرة: اضغط على التي حدثت أولًا.'},
 dEra:{en:'Put each event into its period of history.',uz:'Har bir voqeani oʻz tarixiy davriga joylang.',ru:'Отнеси каждое событие к его эпохе.',ar:'ضع كل حدث في عصره من التاريخ.'},
 dPlace:{en:'Guess the year of each event on a ruler. Close counts!',uz:'Har bir voqea yilini chizgʻichda taxmin qiling. Yaqin boʻlsa ham hisoblanadi!',ru:'Угадай год каждого события на линейке. Близко — тоже засчитывается!',ar:'خمّن سنة كل حدث على المسطرة. القريب يُحسب أيضًا!'},
 dStreak:{en:'Add one new event at a time to the line. How many in a row can you get?',uz:'Chiziqqa har safar bitta yangi voqea qoʻshing. Ketma-ket nechta topasiz?',ru:'Добавляй на линию по одному событию. Сколько подряд получится?',ar:'أضف حدثًا جديدًا واحدًا كل مرة إلى الخط. كم حدثًا متتاليًا تستطيع؟'},
 pOrder:{en:'Put these in order, first to last.',uz:'Ularni birinchisidan oxirgisigacha tartiblang.',ru:'Расставь по порядку: от первого к последнему.',ar:'رتّبها من الأول إلى الأخير.'},
 pYears:{en:'Put these events in order, earliest first.',uz:'Voqealarni eng oldingisidan boshlab tartiblang.',ru:'Расставь события по порядку, начиная с самого раннего.',ar:'رتّب الأحداث من الأقدم إلى الأحدث.'},
 hint:(a,b)=>({en:`Hint: “${a}” comes before “${b}”.`,uz:`Maslahat: “${a}” “${b}”dan oldin.`,ru:`Подсказка: «${a}» было раньше, чем «${b}».`,ar:`تلميح: «${a}» قبل «${b}».`}),
 win:{en:'Great timekeeping!',uz:'Ajoyib! Vaqtni yaxshi bilasiz!',ru:'Отлично! Ты хорошо чувствуешь время!',ar:'رائع! ترتيب ممتاز!'},
 win0:{en:'Well done! That’s the right order!',uz:'Barakalla! Tartib toʻgʻri!',ru:'Молодец! Порядок верный!',ar:'أحسنت! الترتيب صحيح!'},
 later:n=>({en:n===1?'1 year later':`${n} years later`,uz:`${n} yildan keyin`,ru:`через ${n} ${n%10===1&&n%100!==11?'год':n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?'года':'лет'}`,ar:`بعد ${n} سنة`}),
 story:{en:'Read the story →',uz:'Hikoyani oʻqish →',ru:'Читать историю →',ar:'اقرأ القصة ←'},
 fSay:(a,b)=>({en:`What comes first: ${a}, or ${b}?`,uz:`Qaysi biri oldin: ${a} yoki ${b}?`,ru:`Что было раньше: ${a} или ${b}?`,ar:`أيّهما أولًا: ${a} أم ${b}؟`}),
 fYes:{en:'Yes!',uz:'Ha, toʻgʻri!',ru:'Да, верно!',ar:'نعم، صحيح!'},fNo:a=>({en:`Not quite: “${a}” comes first.`,uz:`Unchalik emas: “${a}” oldin keladi.`,ru:`Не совсем: «${a}» — раньше.`,ar:`ليس تمامًا: «${a}» يأتي أولًا.`}),
 fWin:{en:'You know what comes first!',uz:'Nima oldin kelishini bilasiz!',ru:'Ты знаешь, что бывает сначала!',ar:'أنت تعرف ما يأتي أولًا!'},
 eraP:{en:'Tap an event, then tap the era it belongs to.',uz:'Voqeani bosing, soʻng u tegishli davrni bosing.',ru:'Нажми на событие, затем на эпоху, к которой оно относится.',ar:'اضغط على الحدث، ثم على العصر الذي ينتمي إليه.'},
 eraOk:(ok,n)=>({en:`${ok} of ${n} are in the right era. Move the red ones.`,uz:`${n} tadan ${ok} tasi toʻgʻri davrda. Qizillarini koʻchiring.`,ru:`${ok} из ${n} в правильной эпохе. Перенеси красные.`,ar:`${ok} من ${n} في العصر الصحيح. انقل الحمراء.`}),
 eraAll:{en:'Place every event in an era first.',uz:'Avval har bir voqeani davrga joylang.',ru:'Сначала размести все события.',ar:'ضع كل حدث في عصر أولًا.'},
 eraWin:{en:'Every event is in its era!',uz:'Har bir voqea oʻz davrida!',ru:'Все события на своих местах!',ar:'كل حدث في عصره!'},
 plP:{en:'Move the marker to the year you think it happened, then press Place.',uz:'Belgini voqea boʻlgan deb oʻylagan yilingizga suring, soʻng «Joylash»ni bosing.',ru:'Передвинь метку на год, когда, по-твоему, это случилось, и нажми «Поставить».',ar:'حرّك المؤشر إلى السنة التي تظن أن الحدث وقع فيها، ثم اضغط «ضع».'},
 plBtn:{en:'Place',uz:'Joylash',ru:'Поставить',ar:'ضع'},spot:{en:'Spot on!',uz:'Aynan toʻgʻri!',ru:'Точно в цель!',ar:'إصابة دقيقة!'},
 away:n=>({en:`${n} years away`,uz:`${n} yil farq`,ru:`ошибка ${n} лет`,ar:`فرق ${n} سنة`}),close:t=>({en:`Within ${t} years — well done!`,uz:`${t} yil ichida — barakalla!`,ru:`В пределах ${t} лет — молодец!`,ar:`ضمن ${t} سنة، أحسنت!`}),
 plSum:(ok,n)=>({en:`${ok} of ${n} placed close to the real year.`,uz:`${n} tadan ${ok} tasi haqiqiy yilga yaqin.`,ru:`${ok} из ${n} — близко к настоящему году.`,ar:`${ok} من ${n} قريبة من السنة الحقيقية.`}),
 plWin:{en:'Great sense of time!',uz:'Vaqtni zoʻr his qilasiz!',ru:'Отличное чувство времени!',ar:'إحساس رائع بالزمن!'},
 plLose:{en:'Close! Look at the real years and try again.',uz:'Yaqin! Haqiqiy yillarga qarang va yana urinib koʻring.',ru:'Почти! Посмотри на настоящие годы и попробуй снова.',ar:'قريب! انظر إلى السنوات الحقيقية وحاول مرة أخرى.'},
 preH:{en:'before the Hijrah',uz:'hijratdan oldin',ru:'до хиджры',ar:'قبل الهجرة'},
 stP:{en:'Where does the new event go? Tap a gap in the line.',uz:'Yangi voqea qayerga tushadi? Chiziqdagi boʻshliqni bosing.',ru:'Куда поставить новое событие? Нажми на промежуток в линии.',ar:'أين يذهب الحدث الجديد؟ اضغط على فراغ في الخط.'},
 here:{en:'Here',uz:'Shu yerga',ru:'Сюда',ar:'هنا'},stBest:{en:'Best',uz:'Rekord',ru:'Рекорд',ar:'الأفضل'},
 stEnd:n=>({en:`Your streak: ${n}`,uz:`Ketma-ketligingiz: ${n}`,ru:`Твоя серия: ${n}`,ar:`سلسلتك: ${n}`}),stGoal:n=>({en:`Goal: ${n} in a row`,uz:`Maqsad: ketma-ket ${n} ta`,ru:`Цель: ${n} подряд`,ar:`الهدف: ${n} متتالية`}),
 stWin:n=>({en:`A streak of ${n}! Well done!`,uz:`${n} ta ketma-ket! Barakalla!`,ru:`Серия из ${n}! Молодец!`,ar:`سلسلة من ${n}! أحسنت!`}),
 stLose:{en:'The red card shows where it really goes. Try again!',uz:'Qizil karta uning haqiqiy joyini koʻrsatadi. Yana urinib koʻring!',ru:'Красная карточка показывает её настоящее место. Попробуй снова!',ar:'البطاقة الحمراء تبيّن مكانها الصحيح. حاول مرة أخرى!'},
 newE:{en:'New event',uz:'Yangi voqea',ru:'Новое событие',ar:'حدث جديد'}};
const TL_DESC=[{en:'What comes first? Put everyday steps, nature and the day in order.',uz:'Nima birinchi? Kundalik ishlar, tabiat va kunni tartiblang.',ru:'Что сначала? Расставь по порядку дела, природу и день.',ar:'ماذا يأتي أولًا؟ رتّب خطوات اليوم والطبيعة.'},
 {en:'Put the Seerah, the prophets and events from Islamic history in order.',uz:'Sira, paygʻambarlar va Islom tarixi voqealarini tartiblang.',ru:'Расставь по порядку события Сиры, пророков и истории ислама.',ar:'رتّب أحداث السيرة والأنبياء والتاريخ الإسلامي.'},
 {en:'Order events from Islamic and world history, sort eras and place them on a time line.',uz:'Islom va jahon tarixi voqealarini tartiblang, davrlarga ajrating va vaqt chizigʻiga joylang.',ru:'Упорядочивай события истории ислама и мира, распределяй по эпохам и ставь на линию времени.',ar:'رتّب أحداث التاريخ الإسلامي والعالمي، وصنّفها حسب العصور، وضعها على خط الزمن.'}];
// Eras for Era sort (events exactly on a boundary year are left out, so every answer is clear).
const TL_ERAS=[{a:570,b:632,n:{en:'The Prophet’s time ﷺ',uz:'Paygʻambarimiz ﷺ davri',ru:'Время Пророка ﷺ',ar:'عهد النبي ﷺ'}},
 {a:632,b:661,n:{en:'The rightly guided caliphs',uz:'Xulafoi roshidin',ru:'Праведные халифы',ar:'الخلفاء الراشدون'}},
 {a:661,b:1258,n:{en:'Umayyads and Abbasids',uz:'Umaviylar va Abbosiylar',ru:'Омейяды и Аббасиды',ar:'الأمويون والعباسيون'}},
 {a:1258,b:1500,n:{en:'After the fall of Baghdad',uz:'Bagʻdod qulagandan keyin',ru:'После падения Багдада',ar:'بعد سقوط بغداد'}},
 {a:1500,b:1900,n:{en:'Great Muslim empires',uz:'Buyuk musulmon saltanatlari',ru:'Великие мусульманские империи',ar:'الدول الإسلامية الكبرى'}},
 {a:1900,b:2100,n:{en:'Modern times',uz:'Hozirgi davr',ru:'Новейшее время',ar:'العصر الحديث'}}];
const tlEraOf=y=>TL_ERAS.findIndex(e=>y>=e.a&&y<e.b);
const tlEdge=y=>TL_ERAS.some(e=>y===e.a||y===e.b);
// Story links + one "why it matters" line (matched on the English event text).
const TL_STORY=[[/Prophet ﷺ is born|Hijrah to Madinah|Cave of Hira/,'prophet'],[/Abu Bakr/,'abubakr'],[/Umar/,'umar'],[/Qarawiyyin/,'fatima-fihri'],[/Khwarizmi/,'khwarizmi'],[/Bukhari/,'bukhari'],[/Ibn Sina/,'ibnsina'],[/Salahuddin/,'salahuddin'],[/Ibn Battuta/,'battuta'],[/Süleymaniye|Selimiye|Sinan/,'sinan'],[/Edhi/,'edhi'],[/Muhammad Ali/,'ali']];
const TL_FACT={prophet:{en:'The Hijrah is year 1 of the Islamic (Hijri) calendar.',uz:'Hijrat — hijriy taqvimning 1-yili.',ru:'Хиджра — это 1-й год исламского календаря.',ar:'الهجرة هي السنة الأولى في التقويم الهجري.'},
 abubakr:{en:'Abu Bakr was the closest friend of the Prophet ﷺ.',uz:'Abu Bakr Paygʻambarimiz ﷺning eng yaqin doʻsti edi.',ru:'Абу Бакр был ближайшим другом Пророка ﷺ.',ar:'كان أبو بكر أقرب أصحاب النبي ﷺ.'},
 umar:{en:'Umar began counting the years from the Hijrah.',uz:'Umar yillarni hijratdan boshlab hisoblashni joriy qildi.',ru:'Умар ввёл счёт лет от хиджры.',ar:'بدأ عمر التأريخ من الهجرة.'},
 'fatima-fihri':{en:'Al-Qarawiyyin is often called the oldest university still teaching today.',uz:'Al-Qaraviyyin koʻpincha hozir ham ishlayotgan eng qadimiy universitet deb ataladi.',ru:'Аль-Карауин часто называют старейшим действующим университетом.',ar:'تُوصف القرويين غالبًا بأنها أقدم جامعة ما زالت تُدرّس.'},
 khwarizmi:{en:'The word “algebra” comes from the title of his book (al-jabr).',uz:'«Algebra» soʻzi uning kitobi nomidan (al-jabr) olingan.',ru:'Слово «алгебра» происходит от названия его книги (аль-джабр).',ar:'كلمة «algebra» مأخوذة من عنوان كتابه (الجبر).'},
 bukhari:{en:'His Sahih is the most trusted collection of hadith.',uz:'Uning «Sahih»i eng ishonchli hadis toʻplamidir.',ru:'Его «Сахих» — самый достоверный сборник хадисов.',ar:'صحيحه أوثق كتب الحديث.'},
 ibnsina:{en:'His Canon of Medicine was studied by doctors for centuries.',uz:'Uning «Tib qonunlari»ni shifokorlar asrlar davomida oʻrgangan.',ru:'Его «Канон врачебной науки» изучали врачи много веков.',ar:'درس الأطباء كتابه «القانون في الطب» قرونًا.'},
 salahuddin:{en:'He was known for his fairness after Jerusalem came back under Muslim rule.',uz:'U Quddusni qaytarib olgandan keyin adolati bilan tanilgan.',ru:'Он был известен своей справедливостью после возвращения Иерусалима.',ar:'عُرف بعدله بعد عودة القدس إلى حكم المسلمين.'},
 battuta:{en:'He travelled for nearly 30 years, from Morocco to China.',uz:'U qariyb 30 yil Marokashdan Xitoygacha sayohat qilgan.',ru:'Он путешествовал почти 30 лет — от Марокко до Китая.',ar:'سافر نحو ثلاثين سنة من المغرب إلى الصين.'},
 sinan:{en:'Mimar Sinan designed hundreds of buildings.',uz:'Meʼmor Sinan yuzlab binolarni loyihalagan.',ru:'Мимар Синан спроектировал сотни зданий.',ar:'صمّم المعمار سنان مئات المباني.'},
 edhi:{en:'His foundation ran one of the largest volunteer ambulance services in the world.',uz:'Uning jamgʻarmasi dunyodagi eng yirik koʻngilli tez yordam xizmatlaridan birini yuritgan.',ru:'Его фонд создал одну из крупнейших в мире волонтёрских служб скорой помощи.',ar:'أدارت مؤسسته واحدة من أكبر خدمات الإسعاف التطوعية في العالم.'},
 ali:{en:'He became known for his faith and his charity work.',uz:'U imoni va xayriya ishlari bilan tanilgan.',ru:'Он стал известен своей верой и благотворительностью.',ar:'عُرف بإيمانه وأعماله الخيرية.'}};
const TL_ST={};// per-profile session state: recent set ids, mode
const tlSt=ctx=>TL_ST[ctx.p.id]=TL_ST[ctx.p.id]||{recent:[],mode:null};
// Sets for this band and level: top third adds harder sets (band 0 → the band-1 no-year sets).
function tlPool(ctx){const b=Math.max(0,Math.min(3,ctx.L|0)),t=tier(ctx,3);let s=[...TL_SETS[b]];if(t===2&&b<3)s=s.concat(TL_SETS[b+1].filter(x=>b===0?!x.yrs:true));return s}
// All dated events up to this band (deduped by text), for First / Era / Place / Streak.
function tlEvents(ctx){const b=Math.max(1,Math.min(3,ctx.L|0)),seen=new Set(),out=[];for(let k=1;k<=Math.min(3,b+(tier(ctx,3)===2?1:0));k++)TL_SETS[k].forEach(s=>{if(s.yrs)s.items.forEach(x=>{if(!seen.has(x.t)){seen.add(x.t);out.push(x)}})});return out}
function tlChoose(items,n,t){const all=[...items].sort((a,b)=>a.y-b.y);if(all.length<=n)return all;
 if(t===0){const idx=[...new Set([...Array(n)].map((_,i)=>Math.round(i*(all.length-1)/(n-1))))];return idx.map(i=>all[i])}// spread out: easy
 if(t===2){const s=Math.floor(Math.random()*(all.length-n+1));return all.slice(s,s+n)}// neighbours: closest dates
 return shuffle(all).slice(0,n).sort((a,b)=>a.y-b.y)}
const tlStories=items=>{const ids=[];items.forEach(x=>{const m=TL_STORY.find(([r])=>r.test(x.t));if(m&&!ids.includes(m[1])&&typeof STORIES!=='undefined'&&STORIES.some(s=>s.id===m[1]))ids.push(m[1])});return ids.slice(0,2)};
// After layout: push labels apart by their real height and redraw the connectors.
function tlFix(root){const v=root&&$('.tlv',root);if(!v)return;const ps=$$('[data-p]',v),svg=$('svg',v);let last=-1e9;
 $$('.tlr',v).forEach((r,i)=>{const top=+r.dataset.top,lt=Math.max(top,last+14);r.style.top=(lt-12)+'px';last=lt-12+r.offsetHeight;if(ps[i])ps[i].setAttribute('d',`M27 ${top} L60 ${lt}`)});
 const h=Math.max(v.offsetHeight,last+8);v.style.height=h+'px';svg.setAttribute('height',h)}
// Reveal: dots spaced by real time (vertical), labels nudged apart, gap in years under each label.
function tlReveal(items,hij){const H=Math.max(240,items.length*62),y0=items[0].y,y1=items[items.length-1].y,span=Math.max(1,y1-y0);let last=-99;
 const rows=items.map((x,i)=>{const top=Math.round(14+(x.y-y0)/span*(H-28)),lt=Math.max(top,last+56);last=lt;return{x,top,lt,gap:i?x.y-items[i-1].y:0}});const Ht=Math.max(H,last+44);
 return `<div class="tlv" style="height:${Ht}px"><svg width="64" height="${Ht}" aria-hidden="true"><line x1="20" y1="14" x2="20" y2="${H-14}" stroke="var(--brass)" stroke-width="4" stroke-linecap="round"/>${rows.map(r=>`<path data-p d="M27 ${r.top} L60 ${r.lt}" stroke="var(--line)" stroke-width="2" fill="none"/><circle cx="20" cy="${r.top}" r="8" fill="var(--pri)" stroke="var(--card)" stroke-width="3"/>`).join('')}</svg>
 ${rows.map(r=>{const[t,l]=oTx(r.x);return `<div class="tlr" data-top="${r.top}" style="top:${r.lt-12}px"><b>${esc(tlYear(r.x,hij))}</b> <span${oLA(l)}>${esc(t)}</span>${r.gap?`<small>${esc(L4(TLX.later(r.gap)))}</small>`:''}</div>`}).join('')}</div>`}
function tlCss(){ordCss();css('tlcss2',`.tlv{position:relative;max-width:620px;margin:14px auto 0}.tlv svg{position:absolute;left:0;top:0}.tlr{position:absolute;left:66px;right:0;font-size:14px;font-weight:700;line-height:1.25}.tlr b{font-family:"Cormorant Garamond",serif;font-size:20px;color:var(--brass);margin-right:4px}.tlr small{display:block;color:var(--mut);font-weight:600;font-size:12px}
.tlflow{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;margin-top:12px;font-weight:800}.tlflow i{font-style:normal;color:var(--brass);font-size:20px}.tlflow span{padding:6px 10px;border-radius:12px;background:var(--soft)}
.tlfacts{max-width:620px;margin:12px auto 0;display:grid;gap:8px}.tlfact{padding:10px 12px;border-radius:14px;background:var(--soft);font-size:15px}.tlfact .btn{min-height:40px;margin-top:6px}
.tfirst{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:620px;margin:12px auto}.tfc{min-height:120px;border-radius:20px;border:2px solid var(--line);background:var(--card);font-weight:800;font-size:18px;padding:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;cursor:pointer}
.tfc img.opic,.tfc .em{width:64px;height:64px;font-size:48px;line-height:64px}.tfc.ok{border-color:var(--ok);background:var(--okbg)}.tfc.no{border-color:var(--bad);background:var(--badbg)}.tfc small{color:var(--brass);font-family:"Cormorant Garamond",serif;font-size:20px}
.tdots{display:flex;gap:6px;justify-content:center;margin:6px 0}.tdots i{width:14px;height:14px;border-radius:50%;background:var(--soft);border:2px solid var(--line)}.tdots i.f{background:var(--ok);border-color:var(--ok)}
.etray{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:680px;margin:10px auto;min-height:20px}.ecard{min-height:48px;padding:8px 12px;border-radius:14px;border:2px solid var(--line);background:var(--card);font-weight:700;font-size:14px;text-align:start;max-width:300px}.ecard.on{border-color:var(--brass);box-shadow:0 0 0 3px color-mix(in srgb,var(--brass) 30%,transparent)}.ecard.ok{border-color:var(--ok);background:var(--okbg)}.ecard.no{border-color:var(--bad);background:var(--badbg)}
.ebks{display:grid;gap:8px;max-width:680px;margin:0 auto}.ebk{border:2px dashed var(--brass);border-radius:16px;padding:8px;min-height:64px;background:transparent;text-align:start;display:flex;flex-direction:column;gap:6px}.ebk>b{font-size:14px;color:var(--brass)}.ebk>b small{color:var(--mut);font-weight:700;margin-inline-start:6px}.ebk .ecard{width:100%;max-width:none}
.pruler{position:relative;height:64px;margin:18px 8px 4px;border-bottom:4px solid var(--brass)}.pruler .tk{position:absolute;bottom:-4px;width:2px;height:12px;background:var(--brass)}.pruler .tk span{position:absolute;top:14px;left:-20px;width:40px;text-align:center;font-size:11px;font-weight:700;color:var(--mut)}
.pruler .mk{position:absolute;bottom:4px;width:18px;height:18px;margin-left:-9px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:var(--pri)}.pruler .mk.real{background:var(--ok)}.pruler .mk.old{background:var(--line);width:12px;height:12px;margin-left:-6px}
.prng{width:100%;margin:22px 0 4px;min-height:44px}.pread{text-align:center;font-weight:800;font-size:22px;font-family:"Cormorant Garamond",serif;color:var(--brass)}.pread small{display:block;font-family:inherit;font-size:13px;color:var(--mut)}
.pev{max-width:620px;margin:6px auto;padding:12px;border-radius:16px;background:var(--soft);font-weight:800;text-align:center;font-size:18px}
.sline{display:grid;gap:4px;max-width:620px;margin:8px auto}.sgap{min-height:44px;border:2px dashed var(--brass);border-radius:12px;background:transparent;font-weight:800;color:var(--brass)}.sgap:hover{background:var(--soft)}.scard{padding:8px 12px;border-radius:12px;border:2px solid var(--line);background:var(--card);font-weight:700;font-size:14px}.scard b{font-family:"Cormorant Garamond",serif;color:var(--brass);font-size:18px;margin-inline-end:6px}.scard.no{border-color:var(--bad);background:var(--badbg)}.scard.new{border-color:var(--ok);background:var(--okbg)}
.tsbar{display:flex;justify-content:center;gap:16px;font-weight:800;margin:4px 0}`)}

G('timeline',{title:'Timeline',subj:'History',desc:'Put events in order: daily steps, the Seerah and Islamic history.',run(ctx){
 tlCss();const st=tlSt(ctx),lang=curLang(),pre=!!ctx.pre,L=Math.max(0,Math.min(3,ctx.L|0)),g=prog(ctx.p,'timeline');
 const speakOn=pre||L<=1,big=pre||(L===0&&tier(ctx,3)===0);
 const modes=()=>[{id:'order',n:TLX.order,d:TLX.dOrder},{id:'first',n:L===0?TLX.first0:TLX.first,d:TLX.dFirst},
  ...(L>=1?[{id:'era',n:TLX.era,d:TLX.dEra,lock:L>=2||ctx.lvl>=4?0:4}]:[]),...(L>=2?[{id:'place',n:TLX.place,d:TLX.dPlace,lock:L>=3||ctx.lvl>=4?0:4}]:[]),
  ...(L>=2||ctx.teen?[{id:'streak',n:TLX.streak,d:TLX.dStreak}]:[])];
 if(!st.mode||!modes().some(m=>m.id===st.mode&&!m.lock))st.mode=L===0&&(pre||ctx.lvl<=5)?'first':'order';
 const hijOK=L>=2||(+ctx.grade||0)>=4,hij=()=>hijOK&&!!g.hijri;
 const top=()=>pickModes(modes(),st.mode);
 const wire=()=>{$$('[data-mode]',ctx.el).forEach(b=>b.onclick=()=>{if(b.disabled)return;st.mode=b.dataset.mode;sfx('tap');start()});if(hijOK&&!$('[data-hij]',ctx.el))ctx.el.insertAdjacentHTML('beforeend',`<div class="omodes tlhij"><button class="chip${g.hijri?' on':''}" data-hij aria-pressed="${!!g.hijri}"${langAttr()}>${g.hijri?'✓':'○'} ${esc(L4(TLX.hijri))}</button></div>`);const h=$('[data-hij]',ctx.el);if(h)h.onclick=()=>{g.hijri=!g.hijri;save();sfx('tap');start()}};
 const head=(title,prompt,note)=>`${top()}${title?`<p class="oset"${langAttr()}>${esc(L4(title))}</p>`:''}<div class="ohead"><p class="prompt"${langAttr()}>${esc(prompt)}</p>${speakOn?sayBtn(prompt,lang,L4(OX.listen)):''}</div>${note?`<p class="hint onote"${langAttr()}>${esc(L4(note))}</p>`:''}`;
 const lab=x=>{const[t,l]=oTx(x);return `${oPic(x.p)}<span class="t"${oLA(l)}>${esc(t)}</span>${speakOn?sayBtn(t,l,''):''}`};
 const start=()=>({order,first,era,place,streak}[st.mode]||order)();

 // ---- 1. Put in order (all bands): more cards and closer dates as the level rises ----
 function order(){let sets=tlPool(ctx);const fresh=sets.filter(s=>!st.recent.includes(s.id));const alt=sets.filter(s=>s.id!==st.recent[st.recent.length-1]);const set=pick(fresh.length?fresh:alt.length?alt:sets);
  st.recent.push(set.id);if(st.recent.length>5)st.recent.shift();
  const n=[3,4,5,5,6,7][tier(ctx,6)],t=tier(ctx,3);let items=tlChoose(set.items,n,t);
  if(set.yrs&&items.length<n){const ys=new Set(items.map(x=>x.y)),ts=new Set(items.map(x=>x.t));const extra=shuffle(tlEvents(ctx).filter(x=>!ys.has(x.y)&&!ts.has(x.t)&&x.y>=570));for(const x of extra){if(items.length>=n)break;if(!ys.has(x.y)){items.push(x);ys.add(x.y)}}}
  const correct=[...items].sort((a,b)=>a.y-b.y);let cur;do{cur=shuffle(correct)}while(cur.length>1&&cur.every((x,i)=>x===correct[i]));
  const prompt=set.ask?L4(set.ask):L4(set.yrs?TLX.pYears:TLX.pOrder);let checks=0;
  ctx.el.innerHTML=`${head(set.title,prompt,set.note)}<p class="hint" style="text-align:center"${langAttr()}>${esc(L4(big?OX.tap:OX.drag))}</p><div data-list></div><div class="orow${big?' obig':''}" data-ck><button class="btn pri" id="ck">${esc(L4(OX.checkOrder))}</button></div><div class="fb" id="fb" style="text-align:center"></div><div data-rev></div>`;wire();
  ctx.say(prompt);
  const ui=ordUI($('[data-list]',ctx.el),{items:cur,big,lab,onTap:x=>{if(speakOn){const[t,l]=oTx(x);oSay(t,l)}},onChange:()=>{const f=$('#fb');if(f){f.textContent='';f.className='fb'}}});
  $('#ck').onclick=()=>{checks++;const m=cur.map((x,i)=>x.y===correct[i].y);const fb=$('#fb');
   if(m.every(Boolean)){ui.mark(m);ui.finish();$('[data-ck]',ctx.el).remove();fb.textContent='';sfx('good');
    const ids=L>=1&&set.yrs?tlStories(correct):[];const rev=$('[data-rev]',ctx.el);
    rev.innerHTML=(set.yrs?`${tlReveal(correct,hij())}<p class="hint" style="text-align:center"${langAttr()}>${esc(L4(ORDER_CAPTIONS.time))}</p>`:`<div class="tlflow">${correct.map((x,i)=>{const[t,l]=oTx(x);return `${i?'<i aria-hidden="true">→</i>':''}<span${oLA(l)}>${esc(t)}</span>`}).join('')}</div>`)
     +(ids.length?`<div class="tlfacts">${ids.map(id=>`<div class="tlfact"><span${langAttr()}>${esc(L4(TL_FACT[id]))}</span><br><button class="btn" data-story="${id}">${esc(L4(TLX.story))}</button></div>`).join('')}</div><div class="orow"><button class="btn pri" data-nx>${esc(L4(OX.next))}</button></div>`:'');
    tlFix(rev);$$('[data-story]',rev).forEach(b=>b.onclick=()=>go('story',{id:b.dataset.story}));const nx=$('[data-nx]',rev);if(nx)nx.onclick=()=>order();
    setTimeout(()=>ctx.win(L4(L===0?TLX.win0:TLX.win),checks===1,ids.length?()=>{}:order,'chronology'),set.yrs?1800:900);return}
   ui.mark(m);const ok=m.filter(Boolean).length;let msg=L4(OX.nOk(ok,m.length));
   if(checks>=2||L===0){const i=m.findIndex(v=>!v),j=i+1<correct.length?i:i-1;if(j>=0)msg+=' '+L4(TLX.hint(oTx(correct[j])[0],oTx(correct[j+1])[0]))}
   fb.className='fb bad';fb.textContent=msg;ctx.say(msg);if(!ctx.gentle&&!pre)sfx('bad')}}

 // ---- 2. Which came first? Two cards, one tap. Wins after a few right in a row; no fail screen ----
 function first(){const goal=[3,4,5][tier(ctx,3)],t4=tier(ctx,4);let got=0,firstTry=true;
  const pair=()=>{const sets=tlPool(ctx),set=pick(sets);
   if(!set.yrs){const all=[...set.items].sort((a,b)=>a.y-b.y);const gap=t4===0&&all.length>=4?2:1;let i,j,k=0;do{i=Math.floor(Math.random()*all.length);j=Math.floor(Math.random()*all.length);k++}while((Math.abs(i-j)<gap||i===j)&&k<99);return{a:all[i],b:all[j],yrs:false}}
   const ev=tlEvents(ctx),mn=[300,100,30,1][t4],mx=[1e9,1e9,300,80][t4];let a,b,k=0;do{a=pick(ev);b=pick(ev);k++}while((Math.abs(a.y-b.y)<mn||Math.abs(a.y-b.y)>mx||a.y===b.y)&&k<400);if(a.y===b.y){b=ev.find(x=>x.y!==a.y)}return{a,b,yrs:true}};
  const one=()=>{const P2=pair(),cards=[P2.a,P2.b],fi=P2.a.y<P2.b.y?0:1;const q=L4(L===0?TLX.first0:TLX.first);
   ctx.el.innerHTML=`${head(null,q)}<div class="tdots" aria-label="${got}/${goal}">${[...Array(goal)].map((_,i)=>`<i class="${i<got?'f':''}"></i>`).join('')}</div><div class="tfirst">${cards.map((x,i)=>{const[t,l]=oTx(x);return `<div><button class="tfc" data-c="${i}"><span>${oPic(x.p)}</span><span${oLA(l)}>${esc(t)}</span><small data-y hidden>${P2.yrs?esc(tlYear(x,hij())):''}</small></button>${speakOn?`<div style="text-align:center;margin-top:6px">${sayBtn(t,l,L4(OX.listen))}</div>`:''}</div>`}).join('')}</div><div class="fb" id="fb" style="text-align:center"></div>`;wire();
   const ta=oTx(cards[0]),tb=oTx(cards[1]);ctx.say(L4(TLX.fSay(ta[0],tb[0])));
   $$('.tfc',ctx.el).forEach(b=>b.onclick=()=>{const c=+b.dataset.c;$$('.tfc',ctx.el).forEach(x=>{x.disabled=true});$$('[data-y]',ctx.el).forEach(x=>{if(P2.yrs)x.hidden=false});const fb=$('#fb');
    if(c===fi){got++;b.classList.add('ok');sfx('good');fb.className='fb good';fb.textContent=L4(TLX.fYes);$$('.tdots i',ctx.el).forEach((d,i)=>d.classList.toggle('f',i<got));
     if(got>=goal){setTimeout(()=>ctx.win(L4(TLX.fWin),firstTry,first,'chronology'),700);return}setTimeout(one,900)}
    else{firstTry=false;b.classList.add('no');$$('.tfc',ctx.el)[fi].classList.add('ok');const m=L4(TLX.fNo(oTx(cards[fi])[0]));fb.className='fb bad';fb.textContent=m;ctx.say(m);if(!ctx.gentle&&!pre)sfx('bad');setTimeout(one,pre?2600:2000)}})};
  one()}

 // ---- 3. Era sort: tap an event, tap its era; Submit grades ----
 function era(){const n=[4,5,6][tier(ctx,3)];const ev=shuffle(tlEvents(ctx).filter(x=>x.y>=570&&!tlEdge(x.y)&&tlEraOf(x.y)>=0));let cards=[];const used=new Set();
  for(const x of ev){if(cards.length>=n)break;const e=tlEraOf(x.y);if(!used.has(e)||used.size>=Math.min(4,n-1)){cards.push(x);used.add(e)}}
  const es=cards.map(x=>tlEraOf(x.y)),lo=Math.min(...es),hi=Math.max(...es,lo+2);const bks=TL_ERAS.slice(lo,Math.min(TL_ERAS.length,hi+1)).map((e,i)=>({e,i:lo+i}));
  const where=cards.map(()=>-1);let sel=-1,marks=null,checks=0;
  const draw=()=>{const card=(x,i)=>{const[t,l]=oTx(x);return `<button class="ecard${sel===i?' on':''}${marks?marks[i]?' ok':' no':''}" data-e="${i}"${oLA(l)}>${esc(t)}</button>`};
   ctx.el.innerHTML=`${head(null,L4(TLX.eraP))}<div class="etray">${cards.map((x,i)=>where[i]<0?card(x,i):'').join('')}</div><div class="ebks">${bks.map(b=>`<div class="ebk" data-b="${b.i}" role="button" tabindex="0"><b${langAttr()}><bdi>${esc(L4(b.e.n))}</bdi> <small dir="ltr">${b.e.a}–${b.e.b>2050?'':b.e.b}</small></b>${cards.map((x,i)=>where[i]===b.i?card(x,i):'').join('')}</div>`).join('')}</div><div class="orow"><button class="btn pri" id="ck">${esc(L4(OX.submit))}</button></div><div class="fb" id="fb" style="text-align:center"></div>`;wire();
   $$('[data-e]',ctx.el).forEach(b=>b.onclick=e=>{e.stopPropagation();const i=+b.dataset.e;if(sel>=0&&sel!==i&&where[i]>=0){where[sel]=where[i];if(marks)marks[sel]=null;sel=-1;sfx('tap');draw();return}sel=sel===i?-1:i;if(sel>=0&&speakOn){const[t,l]=oTx(cards[i]);oSay(t,l)}sfx('tap');draw()});
   $$('[data-b]',ctx.el).forEach(b=>b.onclick=b.onkeydown=e=>{if(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;if(sel<0)return;where[sel]=+b.dataset.b;if(marks)marks[sel]=null;sel=-1;sfx('tap');draw()});
   $('#ck').onclick=()=>{const fb=$('#fb');if(where.some(w=>w<0)){fb.className='fb';fb.textContent=L4(TLX.eraAll);return}checks++;marks=cards.map((x,i)=>tlEraOf(x.y)===where[i]);const ok=marks.filter(Boolean).length;draw();
    if(ok===cards.length){$('#ck').disabled=true;sfx('good');const f=$('#fb');f.className='fb good';f.innerHTML=cards.map(x=>`${esc(tlYear(x,hij()))}`).join(' · ');setTimeout(()=>ctx.win(L4(TLX.eraWin),checks===1,era,'chronology'),1200)}
    else{const f=$('#fb');f.className='fb bad';f.textContent=L4(TLX.eraOk(ok,cards.length));if(!ctx.gentle)sfx('bad')}}};
  draw();ctx.say(L4(TLX.eraP))}

 // ---- 4. Place on the line: a scaled ruler 550–2050; ±tolerance counts as close ----
 function place(){const tol=[75,50,50,30][tier(ctx,4)],N=3,Y0=550,Y1=2050;const ev=shuffle(tlEvents(ctx).filter(x=>x.y>=570));const qs=[];for(const x of ev){if(qs.length>=N)break;if(qs.every(q=>Math.abs(q.y-x.y)>=40))qs.push(x)}
  const res=[];let k=0,val=1300;const pct=y=>((y-Y0)/(Y1-Y0)*100).toFixed(2)+'%';
  const ahTxt=y=>y>=622?`${Math.max(1,Math.round((y-622)*33/32))} AH`:L4(TLX.preH);
  const ruler=(extra)=>`<div class="pruler">${[600,800,1000,1200,1400,1600,1800,2000].map(y=>`<div class="tk" style="left:${pct(y)}"><span>${y}</span></div>`).join('')}${res.map(r=>`<div class="mk old" style="left:${pct(r.x.y)}" title="${esc(r.x.t)}"></div>`).join('')}${extra||''}</div>`;
  const draw=(done)=>{const x=qs[k],[t,l]=oTx(x);
   ctx.el.innerHTML=`${head(null,L4(TLX.plP))}<div class="tdots">${qs.map((_,i)=>`<i class="${i<res.length?(res[i].ok?'f':''):''}"></i>`).join('')}</div><div class="pev"${oLA(l)}>${esc(t)}</div>
   ${ruler(`<div class="mk" style="left:${pct(val)}"></div>${done?`<div class="mk real" style="left:${pct(x.y)}"></div>`:''}`)}
   <input class="prng" type="range" min="${Y0}" max="${Y1}" step="1" value="${val}" aria-label="${esc(L4(TLX.place))}"${done?' disabled':''}>
   <div class="pread" data-rd>${val} CE${hij()?`<small>${esc(ahTxt(val))}</small>`:''}</div>
   <div class="orow">${done?`<button class="btn pri" id="nx">${esc(L4(OX.cont))}</button>`:`${[-10,-1,1,10].map(d=>`<button class="btn" data-dv="${d}">${d>0?'+':'−'}${Math.abs(d)}</button>`).join('')}<button class="btn pri" id="pl">${esc(L4(TLX.plBtn))}</button>`}</div><div class="fb" id="fb" style="text-align:center"></div>`;wire();
   const upd=()=>{$('.pruler .mk:not(.old):not(.real)',ctx.el).style.left=pct(val);$('[data-rd]',ctx.el).innerHTML=`${val} CE${hij()?`<small>${esc(ahTxt(val))}</small>`:''}`};
   if(done){const r=res[res.length-1],fb=$('#fb');fb.className='fb '+(r.ok?'good':'bad');fb.textContent=`${tlYear(x,hij())} · ${r.d<=2?L4(TLX.spot):r.ok?L4(TLX.close(tol)):L4(TLX.away(r.d))}`;$('#nx').onclick=()=>{k++;if(k<qs.length){val=1300;draw(false)}else sum()};return}
   $('.prng',ctx.el).oninput=e=>{val=+e.target.value;upd()};
   $$('[data-dv]',ctx.el).forEach(b=>b.onclick=()=>{val=Math.max(Y0,Math.min(Y1,val+ +b.dataset.dv));$('.prng',ctx.el).value=val;upd()});
   $('#pl').onclick=()=>{const d=Math.abs(val-x.y),ok=d<=tol;res.push({x,d,ok});sfx(ok?'good':'tap');draw(true)}};
  const sum=()=>{const ok=res.filter(r=>r.ok).length,win=ok>=Math.ceil(N*2/3);ctx.el.innerHTML=`${head(null,L4(TLX.plSum(ok,N)))}${ruler(res.map(r=>`<div class="mk real" style="left:${pct(r.x.y)}"></div>`).join(''))}<div style="height:24px"></div>${tlReveal([...res.map(r=>r.x)].sort((a,b)=>a.y-b.y),hij())}`;wire();tlFix(ctx.el);
   setTimeout(()=>win?ctx.win(L4(TLX.plWin),ok===N,place,'chronology'):ctx.lose(L4(TLX.plLose),place),1400)};
  draw(false)}

 // ---- 5. Streak: slot one new event at a time into a growing line until a mistake. Best streak saved ----
 function streak(){const goal=[3,4,5,6][tier(ctx,4)],ev=shuffle(tlEvents(ctx).concat(L>=3?TL_SETS[3].flatMap(s=>s.yrs?s.items:[]):[]));const pool=[],ys=new Set();ev.forEach(x=>{if(!ys.has(x.y)){ys.add(x.y);pool.push(x)}});
  const line=[pool.shift()];let cur=pool.shift(),n=0;
  const draw=(wrong)=>{const best=g.tlBest||0;
   ctx.el.innerHTML=`${head(null,L4(TLX.stP))}<div class="tsbar"><span>${esc(L4(TLX.stEnd(n)))}</span><span>${esc(L4(TLX.stBest))}: ${best}</span><span class="muted">${esc(L4(TLX.stGoal(goal)))}</span></div>
   ${wrong||!cur?'':(()=>{const[t,l]=oTx(cur);return `<div class="pev"><small class="muted">${esc(L4(TLX.newE))}</small><br><span${oLA(l)}>${esc(t)}</span></div>`})()}
   <div class="sline">${line.map((x,i)=>`${wrong?'':`<button class="sgap" data-g="${i}">↓ ${esc(L4(TLX.here))}</button>`}<div class="scard${wrong&&x===cur?' no':''}${!wrong&&x.__new?' new':''}"><b>${esc(tlYear(x,hij()))}</b><span${oLA(oTx(x)[1])}>${esc(oTx(x)[0])}</span></div>`).join('')}${wrong?'':`<button class="sgap" data-g="${line.length}">↓ ${esc(L4(TLX.here))}</button>`}</div><div class="fb" id="fb" style="text-align:center"></div>${wrong?`<div class="orow"><button class="btn pri" id="nx">${esc(L4(OX.cont))}</button></div>`:''}`;wire();
   line.forEach(x=>delete x.__new);
   if(wrong){const f=$('#fb');f.className='fb '+(cur?'bad':'good');f.textContent=L4(TLX.stEnd(n));$('#nx').onclick=()=>{if(cur)line.splice(line.indexOf(cur),1);n>=goal||!cur?ctx.win(L4(TLX.stWin(n)),true,streak,'chronology'):ctx.lose(L4(TLX.stLose),streak)};return}
   $$('[data-g]',ctx.el).forEach(b=>b.onclick=()=>{const i=+b.dataset.g,okL=i===0||line[i-1].y<cur.y,okR=i===line.length||line[i].y>cur.y;
    if(okL&&okR){line.splice(i,0,cur);cur.__new=true;n++;sfx('good');if(n>(g.tlBest||0)){g.tlBest=n;save()}cur=pool.shift();if(!cur||line.length>=14){cur=null;draw(true);return}draw(false)}
    else{sfx('bad');const j=line.findIndex(x=>x.y>cur.y);line.splice(j<0?line.length:j,0,cur);draw(true)}})};
  draw(false)}

 start()}});
// Description per grade band (the activity header reads a.desc when it opens).
try{Object.defineProperty(ACT.timeline,'desc',{configurable:true,enumerable:true,get(){let p=null;try{p=P()}catch(e){}return p?L4(TL_DESC[Math.min(2,bandOf(p.grade))]):'Put events in order: daily steps, the Seerah and Islamic history.'}})}catch(e){}
