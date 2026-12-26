// ================= UNDERSTAND ARABIC (Arabic room, ages 10–18) — lessons and words in src/content/arabicpath.js =================
// Short grammar road: 19 lessons in four units, six questions after each, and a mixed practice after every unit. No Quran text.
// Progress: p.arp = {done:{lessonId:1}}. A missed word goes to the child's flashcards (flashcards.js missWord).
G('arabicpath',{title:'Understand Arabic',subj:'World languages',langs:'AR',ages:[10,18],noLevel:true,
 desc:'See how Arabic works, one small step at a time: words, plurals, first sentences and word endings.',
 t4:{en:'Understand Arabic',uz:'Arab tilini tushunamiz',ru:'Понимаем арабский',ar:'نفهم العربية'},
 d4:{en:'See how Arabic works, one small step at a time: words, plurals, first sentences and word endings.',uz:'Arab tili qanday tuzilganini kichik qadamlar bilan oʻrganing: soʻzlar, koʻplik, ilk gaplar va soʻz oxirlari.',ru:'Узнай, как устроен арабский, маленькими шагами: слова, множественное число, первые предложения и окончания.',ar:'تعرّف على بناء العربية خطوة خطوة: الكلمات والجمع والجمل الأولى وأواخر الكلمات.'},
 how:{en:'Read the short cards, then answer six questions. Words you miss come back in your flashcards.',uz:'Qisqa kartalarni oʻqing, keyin olti savolga javob bering. Adashgan soʻzlaringiz kartochkalarda qaytib keladi.',ru:'Прочитай короткие карточки, потом ответь на шесть вопросов. Слова с ошибками вернутся в карточках.',ar:'اقرأ البطاقات القصيرة ثم أجب عن ستة أسئلة. الكلمات التي تخطئ فيها تعود في بطاقاتك.'},
 run(ctx){const p=ctx.p;p.arp=p.arp||{done:{}};const i=['en','uz','ru'].indexOf(curLang());
  const P=pathRun(ctx,{store:p.arp,lessons:AP_L,units:AP_UNITS,head:ACT.arabicpath.d4,skill:'Arabic grammar',
   quiz:L=>apQuiz(L,L.mix?8:6,curLang()),rule:(L,x)=>(AP_L.find(l=>l.id===(x.from||L.id))||{}).rule,miss:x=>{if(x.w)missWord(p,'ar',x.w)},
   card:c=>`<p${langAttr()}>${arMix(L4(c.t))}</p>${sayBtn(L4(c.t),curLang(),L4(PATHT.listen))}<div class="pth-x">${c.x.map(x=>`<div><span class="ar" lang="ar" dir="rtl">${esc(x[0])}</span>${i>=0&&x[i+1]?`<small${langAttr()}>${esc(x[i+1])}</small>`:''}${c.quiet?'':sayBtn(x[0],'ar',L4(PATHT.listen))}</div>`).join('')}</div>`});
  if(window.__llcTest)window.__llcTest.arabicpath={...P,store:p.arp};P.home()}});
