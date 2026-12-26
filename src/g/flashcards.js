// ================= FLASHCARDS (Language, ages 6–18, EN · UZ · RU · AR) =================
// Words a child missed anywhere (word quizzes, spelling, Word Garden, Reading ladder, Understand Arabic) come back here, first missed first,
// then a few new words a day. Turn the card, say if you knew it. "Not yet" comes back in the same round and again tomorrow; a word that
// is known five times in a row leaves the pile. Progress: p.fc = {ar:{c:{key:{b:box,d:day due,m:times missed}},known,day,nw}, …}.
const FC_INT=[0,1,2,4,8,16],FC_MAX=80;
// find a word by its key (the English word) or by the word itself → {k, front, say, mean, pic}
function fcWord(lang,key){if(!key)return null;const ui=curLang();const v=VOCAB.find(x=>x.en===key)||VOCAB.find(x=>x[lang]===key||lang==='ar'&&x.arv===key);
 if(v&&v[lang]&&!(typeof VOCAB_SACRED!=='undefined'&&VOCAB_SACRED.includes(v)))return{k:v.en,front:vshow(v,lang),say:v[lang],mean:ui===lang?'':vshow(v,ui),pic:hasArt(v)?vpic(v):''};
 if(lang==='ar'&&typeof AP_N!=='undefined'){const n=apN(key);if(n)return{k:key,front:apUn(n),say:apUn(n),mean:ui==='ar'?'':L4(apG(n)),pic:''};const b=AP_V.find(x=>x.k===key);if(b)return{k:key,front:b.now,say:b.now,mean:ui==='ar'?'':L4(b.m[1]),pic:''};
  const h=AP_PEOPLE.find(x=>x.k===key);if(h)return{k:key,front:h.a+'ٌ',say:h.a+'ٌ',mean:ui==='ar'?'':L4(h.one),pic:''}}
 return null}
const fcBox=(p,l)=>{p.fc=p.fc||{};const g=p.fc[l]=p.fc[l]||{c:{},known:0};g.c=g.c||{};return g};
// remember a missed word for the flashcards (called where a child gets a word wrong)
function missWord(p,lang,key){try{if(!p||p.role==='parent'||!['en','uz','ru','ar'].includes(lang))return;const w=fcWord(lang,key);if(!w)return;const g=fcBox(p,lang),c=g.c[w.k];
  if(c){c.b=0;c.d=dayNo(p);c.m=(c.m||0)+1}else{const ks=Object.keys(g.c);if(ks.length>=FC_MAX){const old=ks.sort((a,b)=>(g.c[a].m||0)-(g.c[b].m||0)||g.c[b].b-g.c[a].b)[0];delete g.c[old]}g.c[w.k]={b:0,d:dayNo(p),m:1}}save()}catch(e){}}
G('flashcards',{title:'Flashcards',subj:'Language',langs:'EN · UZ · RU · AR',ages:[6,18],noLevel:true,
 desc:'The words you missed come back here until you know them.',
 t4:{en:'Flashcards',uz:'Kartochkalar',ru:'Карточки',ar:'البطاقات'},
 d4:{en:'The words you missed come back here until you know them.',uz:'Adashgan soʻzlaringiz ularni bilib olguningizcha shu yerda qaytib keladi.',ru:'Слова, в которых была ошибка, возвращаются сюда, пока ты их не выучишь.',ar:'الكلمات التي أخطأت فيها تعود هنا حتى تعرفها.'},
 how:{en:'Look at the card and say the answer to yourself. Turn it over. Did you know it?',uz:'Kartaga qarang va javobni oʻzingizga ayting. Keyin uni oʻgiring. Bilarmidingiz?',ru:'Посмотри на карточку и скажи ответ про себя. Переверни. Ответ был верный?',ar:'انظر إلى البطاقة وقل الجواب لنفسك، ثم اقلبها. هل عرفتها؟'},
 run(ctx){const p=ctx.p,el=ctx.el,T=L4,age=+p.age||10,room=ctx.tgt;let lang=room||ctx.lang||p.lang||'en';if(!['en','uz','ru','ar'].includes(lang))lang='en';
  const TX={missed:{en:'missed',uz:'adashilgan',ru:'с ошибкой',ar:'أخطأت فيها'},go:{en:'Start',uz:'Boshlash',ru:'Начать',ar:'ابدأ'},turn:{en:'Turn the card',uz:'Kartani oʻgirish',ru:'Перевернуть',ar:'اقلب البطاقة'},
   know:{en:'I knew it',uz:'Bilardim',ru:'Знаю!',ar:'عرفتها'},no:{en:'Not yet',uz:'Hali emas',ru:'Пока нет',ar:'ليس بعد'},isnew:{en:'New word',uz:'Yangi soʻz',ru:'Новое слово',ar:'كلمة جديدة'},back:{en:'You missed this one before',uz:'Bunda oldin adashgansiz',ru:'Здесь раньше была ошибка',ar:'أخطأت في هذه من قبل'},
   got:{en:'I’ve got it',uz:'Tushundim',ru:'Понятно',ar:'فهمت'},think:{en:'What does it mean?',uz:'Bu nimani anglatadi?',ru:'Что это значит?',ar:'ماذا تعني؟'},name:{en:'What is it called?',uz:'Bu nima deyiladi?',ru:'Как это называется?',ar:'ما اسم هذا؟'},read:{en:'Can you read it?',uz:'Oʻqiy olasizmi?',ru:'Сможешь прочитать?',ar:'هل تستطيع قراءتها؟'},
   none:{en:'Nothing waiting. Come back tomorrow, or practise the same words again.',uz:'Hozircha hech narsa yoʻq. Ertaga keling yoki shu soʻzlarni yana mashq qiling.',ru:'Пока ничего нет. Приходи завтра или повтори те же слова.',ar:'لا شيء الآن. عُد غدًا أو تدرّب على الكلمات نفسها.'},again:{en:'Practise again',uz:'Yana mashq',ru:'Повторить',ar:'تدرّب مرة أخرى'},
   known:{en:'learned',uz:'oʻrganilgan',ru:'выучено',ar:'تعلّمتها'},wait:{en:'for today',uz:'bugun uchun',ru:'на сегодня',ar:'من بطاقات اليوم'}};
  css('fccss',`.fcw{max-width:620px;margin:0 auto;text-align:center}.fc-c{background:var(--card);border:1px solid var(--line);border-radius:28px;box-shadow:var(--sh);padding:22px 16px;min-height:290px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;margin:10px 0}
  .fc-w{font-size:clamp(36px,10vw,54px);font-weight:900;line-height:1.5}.fc-w.ar{font-family:var(--afia-arabic);font-weight:700}.fc-m{font-size:24px;font-weight:800;color:var(--mut)}.fc-c img.pic{width:min(150px,40vw);height:auto}.fc-b{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.fc-b .btn{min-height:54px;min-width:140px}
  .fc-s{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:10px 0}.fc-s span{background:var(--soft);border-radius:14px;padding:8px 14px;font-weight:800}.fc-l{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}.fc-l button{min-height:44px;padding:0 14px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:800}.fc-l button.on{background:var(--pri);color:var(--onpri)}`);
  const lgA=l=>l==='ar'?' dir="rtl" lang="ar"':` lang="${l}"`;const today=()=>dayNo(p);
  const due=()=>{const g=fcBox(p,lang);return Object.keys(g.c).filter(k=>g.c[k].d<=today()&&fcWord(lang,k)).sort((a,b)=>(g.c[b].m||0)-(g.c[a].m||0)||g.c[a].b-g.c[b].b)};
  // new words: only while few are waiting, shortest first, for this age; in the child's own language a word needs a picture
  const fresh=()=>{const g=fcBox(p,lang),ui=curLang(),n=Math.max(0,4-(g.day===today()?g.nw||0:0)),dn=due().length;if(!n||dn>=8)return[];return vocabPick({age:age<8?5:age<11?6:9}).filter(v=>v[lang]&&!g.c[v.en]&&!(g.k||[]).includes(v.en)&&(ui!==lang||hasArt(v))).sort((a,b)=>a.age-b.age||wlen(a[lang],lang)-wlen(b[lang],lang)).slice(0,Math.min(n,8-dn)).map(v=>v.en)};
  function home(){if(!el.isConnected)return;const g=fcBox(p,lang),d=due(),f=fresh(),mis=d.filter(k=>g.c[k].m);const ls=room?[]:['en','uz','ru','ar'].filter(l=>l===(ctx.lang||p.lang)||l===lang||p.fc&&p.fc[l]&&Object.keys(p.fc[l].c||{}).length);
   el.innerHTML=`<div class="fcw">${ls.length>1?`<div class="fc-l">${ls.map(l=>`<button data-fl="${l}" class="${l===lang?'on':''}"${lgA(l)}>${esc(LANGS[l])}</button>`).join('')}</div>`:''}<p${langAttr()}>${esc(T(ACT.flashcards.d4))}</p>${sayBtn(T(ACT.flashcards.d4),curLang(),T(PATHT.listen))}
    <div class="fc-s"${langAttr()}><span>${d.length+f.length} ${esc(T(TX.wait))}</span>${mis.length?`<span>${mis.length} ${esc(T(TX.missed))}</span>`:''}<span>${g.known||0} ${esc(T(TX.known))}</span></div>
    ${d.length+f.length?`<button class="btn pri" id="fcgo" style="min-height:56px;min-width:200px"${langAttr()}>${esc(T(TX.go))}</button>`:`<p class="fb"${langAttr()}>${esc(T(TX.none))}</p>${Object.keys(g.c).length?`<button class="btn" id="fcag"${langAttr()}>${esc(T(TX.again))}</button>`:''}`}</div>`;
   $$('[data-fl]',el).forEach(b=>b.onclick=()=>{lang=b.dataset.fl;sfx('tap');home()});
   if($('#fcgo',el))$('#fcgo',el).onclick=()=>{sfx('tap');round([...d.slice(0,10).map(k=>({k})),...f.map(k=>({k,isNew:true}))].slice(0,12),false)};
   if($('#fcag',el))$('#fcag',el).onclick=()=>{sfx('tap');round(shuffle(Object.keys(g.c).filter(k=>fcWord(lang,k))).slice(0,8).map(k=>({k})),true)}}
  function round(Q,free){let i=0,yes=0;const N=Q.length;const g=fcBox(p,lang);
   const word=w=>`<div class="fc-w ${lang==='ar'?'ar':''}"${lgA(lang)}>${esc(w.front)}</div>`,bar=()=>`<b>${Math.min(i+1,N)} / ${N}</b>`,listen=w=>sayBtn(w.say,lang,T(PATHT.listen));
   const backSide=w=>`${w.pic}${word(w)}${listen(w)}${w.mean?`<div class="fc-m"${langAttr()}>${esc(w.mean)}</div>`:''}`;
   function show(){if(!el.isConnected)return;if(i>=Q.length)return end();const x=Q[i],w=fcWord(lang,x.k);
    if(x.isNew){el.innerHTML=`<div class="fcw">${bar()}<div class="fc-c"><span class="pill"${langAttr()}>${esc(T(TX.isnew))}</span>${backSide(w)}</div><div class="fc-b"><button class="btn pri" id="fcok"${langAttr()}>${esc(T(TX.got))}</button></div></div>`;
     $('#fcok',el).onclick=()=>{sfx('tap');g.c[x.k]={b:0,d:today()+1,m:0};if(g.day!==today()){g.day=today();g.nw=0}g.nw=(g.nw||0)+1;save();yes++;i++;Q.push({k:x.k,redo:1});show()};return}
    // front: the word (what does it mean?); in the child's own language the picture comes first
    const own=!w.mean,front=own&&w.pic?w.pic:word(w),ask=own?(w.pic?TX.name:TX.read):TX.think;
    el.innerHTML=`<div class="fcw">${bar()}<div class="fc-c" id="fcc">${!free&&g.c[x.k]&&g.c[x.k].m&&!x.redo?`<span class="pill"${langAttr()}>${esc(T(TX.back))}</span>`:''}${front}${own&&w.pic?'':own?'':listen(w)}<p class="muted"${langAttr()}>${esc(T(ask))}</p></div><div class="fc-b" id="fcb"><button class="btn pri" id="fct"${langAttr()}>${esc(T(TX.turn))}</button></div></div>`;
    $('#fct',el).onclick=()=>{sfx('tap');$('#fcc',el).innerHTML=backSide(w);$('#fcb',el).innerHTML=`<button class="btn" id="fcn"${langAttr()}>${esc(T(TX.no))}</button><button class="btn pri" id="fcy"${langAttr()}>${esc(T(TX.know))}</button>`;
     $('#fcy',el).onclick=()=>{sfx('good');grade(x,true)};$('#fcn',el).onclick=()=>{sfx('tap');grade(x,false)}}}
   function grade(x,ok){const c=g.c[x.k];if(!x.redo){if(ok)yes++;if(!free&&c){if(ok){c.b=(c.b||0)+1;c.d=today()+(FC_INT[c.b]||16);if(c.b>=5){delete g.c[x.k];g.known=(g.known||0)+1;g.k=[...(g.k||[]),x.k].slice(-300)}}else{c.b=0;c.d=today()+1}}
     try{const w=fcWord(lang,x.k);logQ(p,{act:ctx.id,q:w.front,given:ok?w.front:'?',correct:w.mean||w.front,ok,first:true})}catch(e){}}
    if(!ok&&(x.redo||0)<3)Q.push({k:x.k,redo:(x.redo||0)+1});save();i++;show()}
   function end(){ctx.win(T({en:`You looked at ${N} cards. You knew ${yes}.`,uz:`${N} ta kartani koʻrdingiz. ${yes} tasini bildingiz.`,ru:`Карточек: ${N}. Из них знакомых: ${yes}.`,ar:`عدد البطاقات: ${N}. عرفت منها ${yes}.`}),yes>=N*.8,home,'vocabulary',free?{star:false}:{})}
   show()}
  if(window.__llcTest)window.__llcTest.flashcards={home,due,fresh};home()}});
