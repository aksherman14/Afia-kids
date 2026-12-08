// ================= QURANIC WORDS (World languages, ages 8–18) — reviews/lead-world-languages-quran.md #3 =================
// High-frequency single Quranic words and root families as VOCABULARY ONLY (frequency approach: a small set of words covers
// a large share of the Quran's words). Never ayah text, never recitation audio. The word "Allah", Rabb and the Names of Allah
// (ar-Rahman, ar-Rahim, al-'Alim, al-Haqq, an-Nur, as-Salam, al-Malik, al-Hakim, al-Karim…) are NOT in the list at all, so they
// can never be quiz items or wrong answers. Words marked s:1 (salah, masjid, jannah, rasul, nabi, malak, akhirah) may be asked
// or be the right answer, but are never used as a wrong option. Meanings follow widely used translations (Saheeh International
// style for English; Mansur/Kuliev-style everyday equivalents for Uzbek/Russian). 🎓 SCHOLAR TO REVIEW THE WORD LIST.
// Flow: study 4–5 "today" words (cards + listen) → 8-question quizRun (tap hears + selects, Submit grades) → words move up
// a small Leitner box ladder (p.qw.b). Tier 0: word → meaning. Tier 1: both directions, more words, numbers. Tier 2: verbs,
// small words and ROOT FAMILIES (which word is from root k-t-b, what root do these share, what does kātib mean).
// [arabic vowelled, transliteration, en, uz, ru, cat, level, sacred]
const quranicwords_W=[
 ['كِتَاب','kitāb','book','kitob','книга','n',0],['قَلَم','qalam','pen','qalam','перо (калам)','n',0],['بَيْت','bayt','house','uy','дом','n',0],
 ['بَاب','bāb','door','eshik','дверь','n',0],['سَمَاء','samāʾ','sky','osmon','небо','n',0],['أَرْض','arḍ','earth, land','yer','земля','n',0],
 ['شَمْس','shams','sun','quyosh','солнце','n',0],['قَمَر','qamar','moon','oy','луна','n',0],['نَجْم','najm','star','yulduz','звезда','n',0],
 ['مَاء','māʾ','water','suv','вода','n',0],['نَار','nār','fire','olov','огонь','n',0],['بَحْر','baḥr','sea','dengiz','море','n',0],
 ['جَبَل','jabal','mountain','togʻ','гора','n',0],['شَجَرَة','shajarah','tree','daraxt','дерево','n',0],['يَوْم','yawm','day','kun','день','n',0],
 ['لَيْل','layl','night','tun','ночь','n',0],['رِيح','rīḥ','wind','shamol','ветер','n',0],['طَعَام','ṭaʿām','food','taom','еда','n',0],
 ['أَب','ab','father','ota','отец','n',0],['أُمّ','umm','mother','ona','мать','n',0],['أَخ','akh','brother','aka yoki uka','брат','n',0],
 ['ابْن','ibn','son','oʻgʻil','сын','n',0],['يَد','yad','hand','qoʻl','рука','n',0],['عَيْن','ʿayn','eye','koʻz','глаз','n',0],
 ['قَلْب','qalb','heart','qalb (yurak)','сердце','n',0],['لِسَان','lisān','tongue, language','til','язык','n',0],
 ['نَاس','nās','people','odamlar','люди','n',1],['إِنْسَان','insān','human being','inson','человек','n',1],['قَوْم','qawm','a nation','qavm (xalq)','народ','n',1],
 ['عَبْد','ʿabd','servant (of Allah)','banda','раб (Аллаха)','n',1],['صَبْر','ṣabr','patience','sabr','терпение','n',1],['شُكْر','shukr','thankfulness','shukr (minnatdorlik)','благодарность','n',1],
 ['ذِكْر','dhikr','remembrance','zikr (eslash)','поминание','n',1],['عِلْم','ʿilm','knowledge','ilm','знание','n',1],['رَحْمَة','raḥmah','mercy','rahmat','милость','n',1],
 ['هُدًى','hudā','guidance','hidoyat','верное руководство','n',1],['خَيْر','khayr','good','yaxshilik','добро','n',1],['عَمَل','ʿamal','deed','amal','деяние','n',1],
 ['أَجْر','ajr','reward','ajr (mukofot)','награда','n',1],['رِزْق','rizq','provision','rizq','удел (пропитание)','n',1],['نَفْس','nafs','soul, self','nafs (jon)','душа','n',1],
 ['حَيَاة','ḥayāh','life','hayot','жизнь','n',1],['مَوْت','mawt','death','oʻlim','смерть','n',1],['دُنْيَا','dunyā','this world','dunyo','этот мир','n',1],
 ['دِين','dīn','religion','din','религия','n',1],['إِيمَان','īmān','faith','iymon','вера','n',1],['أَمْر','amr','command','amr (buyruq)','повеление','n',1],
 ['قَوْل','qawl','saying, speech','soʻz (gap)','слово (речь)','n',1],['مَال','māl','wealth','mol-mulk','богатство','n',1],['أَهْل','ahl','family, people of','ahl (oila)','семья','n',1],
 ['مَدِينَة','madīnah','city','shahar','город','n',1],['نِعْمَة','niʿmah','blessing','neʼmat','благо','n',1],['عَدْل','ʿadl','justice','adolat','справедливость','n',1],
 ['ظُلْم','ẓulm','wrongdoing','zulm','несправедливость','n',1],['تَوْبَة','tawbah','repentance','tavba','покаяние','n',1],['دُعَاء','duʿāʾ','supplication','duo','мольба (дуа)','n',1],
 ['تَقْوَى','taqwā','mindfulness of Allah','taqvo','богобоязненность','n',1],
 ['صَلَاة','ṣalāh','prayer (salah)','namoz','молитва (намаз)','n',1,1],['جَنَّة','jannah','garden; Paradise','jannat (bogʻ)','сад; Рай','n',1,1],
 ['رَسُول','rasūl','messenger','rasul (elchi)','посланник','n',1,1],['نَبِيّ','nabiyy','prophet','nabiy (paygʻambar)','пророк','n',1,1],
 ['مَلَك','malak','angel','farishta','ангел','n',1,1],['آخِرَة','ākhirah','the Hereafter','oxirat','Последняя жизнь','n',1,1],['مَسْجِد','masjid','mosque','masjid','мечеть','n',1,1],
 ['اثْنَانِ','ithnān','two','ikki','два','num',1],['ثَلَاثَة','thalāthah','three','uch','три','num',1],['سَبْع','sabʿ','seven','yetti','семь','num',1],
 ['مِائَة','miʾah','hundred','yuz (100)','сто','num',1],['أَلْف','alf','thousand','ming','тысяча','num',1],
 ['قَالَ','qāla','he said','dedi','сказал','v',2],['كَانَ','kāna','he was','edi','был','v',2],['جَاءَ','jāʾa','he came','keldi','пришёл','v',2],
 ['ذَهَبَ','dhahaba','he went','ketdi','ушёл','v',2],['رَأَى','raʾā','he saw','koʻrdi','увидел','v',2],['سَمِعَ','samiʿa','he heard','eshitdi','услышал','v',2],
 ['عَلِمَ','ʿalima','he knew','bildi','знал','v',2],['كَتَبَ','kataba','he wrote','yozdi','написал','v',2],['خَلَقَ','khalaqa','he created','yaratdi','сотворил','v',2],
 ['جَعَلَ','jaʿala','he made','qildi (aylantirdi)','сделал','v',2],['دَخَلَ','dakhala','he entered','kirdi','вошёл','v',2],['خَرَجَ','kharaja','he went out','chiqdi','вышел','v',2],
 ['أَكَلَ','akala','he ate','yedi','съел','v',2],['آمَنَ','āmana','he believed','iymon keltirdi','уверовал','v',2],['صَبَرَ','ṣabara','he was patient','sabr qildi','терпел','v',2],
 ['شَكَرَ','shakara','he gave thanks','shukr qildi','благодарил','v',2],['ذَكَرَ','dhakara','he remembered','esladi','помянул','v',2],['أَرْسَلَ','arsala','he sent','yubordi','послал','v',2],
 ['قُلْ','qul','Say!','Ayt!','Скажи!','v',2],
 ['فِي','fī','in','ichida','в','p',2],['مِنْ','min','from','-dan','из, от','p',2],['عَلَى','ʿalā','on','ustiga','на','p',2],['إِلَى','ilā','to, towards','-ga (tomon)','к','p',2],
 ['مَعَ','maʿa','with','bilan','с','p',2],['لَا','lā','no, not','yoʻq (emas)','нет, не','p',2],['مَنْ','man','who?','kim?','кто?','p',2],['هُوَ','huwa','he','u','он','p',2],
 ['هُمْ','hum','they','ular','они','p',2],['نَحْنُ','naḥnu','we','biz','мы','p',2],['هَٰذَا','hādhā','this','bu','это','p',2],['ذَٰلِكَ','dhālika','that','oʻsha','тот','p',2],
 ['إِنَّ','inna','indeed','albatta','воистину','p',2],['يَا','yā','O! (calling)','ey!','о!','p',2],['كُلّ','kull','every, all','har bir','каждый, все','p',2],['بَيْنَ','bayna','between','orasida','между','p',2],
 ['تَحْتَ','taḥta','under','ostida','под','p',2],['فَوْقَ','fawqa','above','tepasida','над','p',2],['قَبْلَ','qabla','before','oldin','до, перед','p',2],['بَعْدَ','baʿda','after','keyin','после','p',2]
].map(a=>({ar:a[0],tr:a[1],en:a[2],uz:a[3],ru:a[4],c:a[5],lv:a[6],s:!!a[7]}));
// root families: r = root letters, g = what the family is about, w = [arabic, translit, en, uz, ru, sacred?]
const quranicwords_R=[
 {r:'ك ت ب',g:['writing','yozish','письмо, писать'],w:[['كِتَاب','kitāb','book','kitob','книга'],['كَتَبَ','kataba','he wrote','yozdi','написал'],['كَاتِب','kātib','writer, scribe','kotib','писец'],['مَكْتُوب','maktūb','written','yozilgan','написанное']]},
 {r:'ع ل م',g:['knowing','bilish','знание'],w:[['عِلْم','ʿilm','knowledge','ilm','знание'],['عَلِمَ','ʿalima','he knew','bildi','знал'],['عَلَّمَ','ʿallama','he taught','oʻrgatdi','научил'],['يَعْلَمُونَ','yaʿlamūn','they know','bilishadi','знают']]},
 {r:'ص ب ر',g:['patience','sabr','терпение'],w:[['صَبْر','ṣabr','patience','sabr','терпение'],['صَبَرَ','ṣabara','he was patient','sabr qildi','терпел'],['اصْبِرْ','iṣbir','Be patient!','Sabr qil!','Терпи!'],['صَابِرِين','ṣābirīn','patient people','sabrlilar','терпеливые']]},
 {r:'ش ك ر',g:['thanking','shukr qilish','благодарность'],w:[['شُكْر','shukr','thankfulness','shukr','благодарность'],['شَكَرَ','shakara','he gave thanks','shukr qildi','благодарил'],['يَشْكُرُونَ','yashkurūn','they give thanks','shukr qilishadi','благодарят']]},
 {r:'ذ ك ر',g:['remembering','eslash','поминание'],w:[['ذِكْر','dhikr','remembrance','zikr','поминание'],['ذَكَرَ','dhakara','he remembered','esladi','помянул'],['تَذْكِرَة','tadhkirah','a reminder','eslatma','напоминание'],['اذْكُرُوا','udhkurū','Remember! (all of you)','Eslanglar!','Поминайте!']]},
 {r:'ع ب د',g:['worship','ibodat','поклонение'],w:[['عَبْد','ʿabd','servant (of Allah)','banda','раб (Аллаха)'],['عِبَادَة','ʿibādah','worship','ibodat','поклонение'],['يَعْبُدُونَ','yaʿbudūn','they worship','ibodat qilishadi','поклоняются']]},
 {r:'س ج د',g:['prostrating','sajda qilish','земной поклон'],w:[['سَجَدَ','sajada','he prostrated','sajda qildi','пал ниц'],['سُجُود','sujūd','prostration','sajda','земной поклон'],['مَسْجِد','masjid','mosque (place of prostration)','masjid (sajda joyi)','мечеть (место поклона)',1]]},
 {r:'ق و ل',g:['saying','aytish','говорить'],w:[['قَالَ','qāla','he said','dedi','сказал'],['قَوْل','qawl','saying, speech','soʻz','слово, речь'],['قُلْ','qul','Say!','Ayt!','Скажи!'],['يَقُولُونَ','yaqūlūn','they say','aytishadi','говорят']]},
 {r:'ع م ل',g:['doing','amal qilish','делать'],w:[['عَمَل','ʿamal','deed','amal','деяние'],['عَمِلَ','ʿamila','he did','amal qildi','сделал (совершил)'],['يَعْمَلُونَ','yaʿmalūn','they do','amal qilishadi','делают']]},
 {r:'ن ص ر',g:['helping','yordam','помощь'],w:[['نَصْر','naṣr','help, victory','nusrat (yordam)','помощь'],['نَصَرَ','naṣara','he helped','yordam berdi','помог'],['أَنْصَار','anṣār','helpers','yordamchilar','помощники']]},
 {r:'خ ر ج',g:['going out','chiqish','выходить'],w:[['خَرَجَ','kharaja','he went out','chiqdi','вышел'],['أَخْرَجَ','akhraja','he brought out','chiqardi','вывел'],['خُرُوج','khurūj','going out','chiqish','выход']]},
 {r:'ر ز ق',g:['providing','rizq berish','пропитание'],w:[['رِزْق','rizq','provision','rizq','удел (пропитание)'],['رَزَقَ','razaqa','he provided','rizq berdi','наделил'],['يُرْزَقُونَ','yurzaqūn','they are provided for','rizqlantiriladilar','получают удел']]}
].map(f=>({...f,w:f.w.map(a=>({ar:a[0],tr:a[1],en:a[2],uz:a[3],ru:a[4],s:!!a[5]}))}));
G('quranicwords',{title:'Quranic Words',subj:'World languages',ages:[8,18],
 desc:'Learn the words that appear most often in the Quran, one word at a time, and discover word families that share a root.',
 t4:{en:'Quranic Words',uz:'Qurʼon soʻzlari',ru:'Слова Корана',ar:'كلمات قرآنية'},
 d4:{en:'Learn the words that appear most often in the Quran, one word at a time, and discover word families that share a root.',uz:'Qurʼonda eng koʻp uchraydigan soʻzlarni birma-bir oʻrganing va bitta oʻzakdan chiqqan soʻz oilalarini kashf qiling.',ru:'Учи слова, которые чаще всего встречаются в Коране, по одному, и открывай семьи слов с общим корнем.',ar:'تعلّم أكثر الكلمات تكرارًا في القرآن كلمةً كلمة، واكتشف عائلات الكلمات التي تشترك في جذر واحد.'},
 run(ctx){
  const T=o=>L4(o),p=ctx.p,el=ctx.el,ui=curLang();
  if(p.role==='child'&&!p.quranOK){el.innerHTML=`<div class="empty"${langAttr()}>${esc(T({en:'Quran activities are not turned on for this profile yet. Ask a parent.',uz:'Bu profil uchun Qurʼon mashgʻulotlari hali yoqilmagan. Ota-onangizdan soʻrang.',ru:'Занятия по Корану для этого профиля пока не включены. Спроси у родителей.',ar:'أنشطة القرآن غير مفعّلة لهذا الملف بعد. اسأل أحد الوالدين.'}))}</div>`;return}
  css('qwcss',`.qw-w{max-width:760px;margin:0 auto}.qw-langs{display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:center;margin:0 0 10px}.qw-langs button{min-height:40px;padding:0 14px;border-radius:20px;border:1px solid var(--line);background:var(--card);font-weight:800}.qw-langs button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
  .qw-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(46%,150px),1fr));gap:8px;margin:10px 0}
  .qw-card{background:linear-gradient(180deg,#F3F8F4,#E4F0E8);border:2px solid #B9D6C3;border-radius:18px;padding:12px 10px 10px;text-align:center;color:#1F3A2C}
  .qw-card .a{font-size:clamp(30px,8vw,44px);line-height:1.5;font-family:'Amiri','Noto Naskh Arabic','Scheherazade New',serif}.qw-card .t{font-style:italic;opacity:.85}.qw-card .m{font-weight:800;font-size:18px;margin:4px 0 6px}
  .qw-card .say{margin:0 auto}.qw-fam{background:#FFF7E6;border:2px dashed #D9B45A;border-radius:18px;padding:10px 12px;margin:8px 0}.qw-fam .root{font-size:30px;letter-spacing:.25em;font-weight:800}
  .qw-big{text-align:center;margin:6px auto 2px}.qw-big .a{font-size:clamp(46px,13vw,68px);line-height:1.5;font-family:'Amiri','Noto Naskh Arabic','Scheherazade New',serif;display:block}.qw-big .t{font-style:italic;opacity:.8;display:block}
  .qw-set{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;font-size:clamp(30px,8vw,40px);font-family:'Amiri','Noto Naskh Arabic',serif;margin:6px 0}
  .qopts .opt .qw-oa{font-size:28px;line-height:1.4;display:block}.qopts .opt small{display:block;font-style:italic;opacity:.8}
  .qw-bar{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:10px}.qw-bar .btn{min-height:52px;min-width:170px;font-size:18px}.qw-garden{font-weight:800;color:var(--ok)}`);
  const ML={en:'English',uz:'Oʻzbekcha',ru:'Русский'};
  let ml=ctx.fixed?(ML[ui]?ui:'en'):p.qwML&&ML[p.qwML]?p.qwML:(ML[ui]?ui:'en');
  p.qw=p.qw||{b:{}};const B=p.qw.b;
  const tierNow=()=>Math.min(2,tier(ctx,3)+((+ctx.grade||0)>=9&&ctx.lvl>3?1:0));
  const mean=w=>w[ml]||w.en,arS=w=>`<span class="qw-oa" dir="rtl" lang="ar">${esc(w.ar)}</span>`;
  const L_listen=T({en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'});
  const wordCard=w=>`<div class="qw-card"><div class="a" dir="rtl" lang="ar">${esc(w.ar)}</div><div class="t">${esc(w.tr)}</div><div class="m" lang="${ml}">${esc(mean(w))}</div>${sayBtn(w.ar,'ar',L_listen)}</div>`;
  const big=(w,showTr)=>`<div class="qw-big"><span class="a" dir="rtl" lang="ar">${esc(w.ar)}</span>${showTr?`<span class="t">${esc(w.tr)}</span>`:''}${sayBtn(w.ar,'ar',L_listen)}</div>`;
  // ---- item builders (all options are meanings or plain vocabulary words; Names of Allah are not in the data) ----
  const okWrong=(w,c)=>!c.s&&c.tr!==w.tr&&mean(c)!==mean(w);
  function wrongs(w,pool,n){const same=shuffle(pool.filter(c=>c.c===w.c&&okWrong(w,c))),other=shuffle(pool.filter(c=>c.c!==w.c&&okWrong(w,c)));const out=[];
   for(const c of [...same,...other]){if(out.length>=n)break;if(!out.some(x=>mean(x)===mean(c)||x.ar===c.ar))out.push(c)}return out}
  function itA(w,pool,t,n){const o=shuffle([w,...wrongs(w,pool,n-1)]);return{q:T({en:'What does this word mean?',uz:'Bu soʻz nimani anglatadi?',ru:'Что значит это слово?',ar:'ما معنى هذه الكلمة؟'}),pre:big(w,t<2),o:o.map(mean),olang:ml,r:o.indexOf(w),lang:ui,
   ex:`${w.tr} = ${mean(w)}`,id:'qw:a:'+w.tr+':'+ml,wid:w.tr,skill:'Quranic vocabulary'}}
  function itB(w,pool,t,n){const o=shuffle([w,...wrongs(w,pool,n-1)]),m=mean(w);return{q:T({en:`Which word means “${m}”?`,uz:`Qaysi soʻz «${m}» degani?`,ru:`Какое слово значит «${m}»?`,ar:`أي كلمة معناها «${m}»؟`}),o:o.map(x=>x.ar),oh:o.map(x=>arS(x)+(t<2?`<small>${esc(x.tr)}</small>`:'')),os:o.map(x=>x.ar),olang:'ar',r:o.indexOf(w),lang:ui,
   ex:`${w.tr} = ${m}`,id:'qw:b:'+w.tr+':'+ml,wid:w.tr,skill:'Quranic vocabulary'}}
  const famG=f=>f.g[{en:0,uz:1,ru:2}[ml]];
  function itC(f){const w=pick(f.w),others=shuffle(quranicwords_R.filter(g=>g!==f).flatMap(g=>g.w).filter(x=>!x.s&&!f.w.some(y=>y.ar===x.ar))).filter((x,i,a)=>a.findIndex(y=>y.ar===x.ar)===i).slice(0,3);const o=shuffle([w,...others]);
   return{q:T({en:`Which word is from the root ${f.r} (${famG(f)})?`,uz:`Qaysi soʻz ${f.r} oʻzagidan (${famG(f)})?`,ru:`Какое слово от корня ${f.r} (${famG(f)})?`,ar:`أي كلمة من الجذر ${f.r}؟`}),o:o.map(x=>x.ar),oh:o.map(x=>arS(x)),os:o.map(x=>x.ar),olang:'ar',r:o.indexOf(w),lang:ui,
   ex:`${f.r}: ${f.w.map(x=>x.tr).join(', ')}`,id:'qw:c:'+w.tr,wid:'root:'+f.r,skill:'Arabic roots'}}
  function itD(f){const set=shuffle(f.w).slice(0,3),o=shuffle([f,...shuffle(quranicwords_R.filter(g=>g!==f)).slice(0,3)]);
   return{q:T({en:'These words are one family. Which root do they share?',uz:'Bu soʻzlar bir oila. Ularning umumiy oʻzagi qaysi?',ru:'Эти слова — одна семья. Какой у них общий корень?',ar:'هذه الكلمات عائلة واحدة. ما جذرها المشترك؟'}),pre:`<div class="qw-set" dir="rtl" lang="ar">${set.map(x=>`<span>${esc(x.ar)}</span>`).join('')}</div>`,
   o:o.map(g=>g.r),oh:o.map(g=>`<span class="qw-oa" dir="rtl" lang="ar">${esc(g.r)}</span>`),os:o.map(g=>g.r),olang:'ar',r:o.indexOf(f),lang:ui,ex:`${f.r} — ${famG(f)}`,id:'qw:d:'+f.r+':'+set.map(x=>x.tr).join(','),wid:'root:'+f.r,skill:'Arabic roots'}}
  function itE(f){const w=pick(f.w),sib=f.w.filter(x=>x!==w&&mean(x)!==mean(w)),extra=wrongs(w,quranicwords_W,4).filter(x=>!sib.some(y=>mean(y)===mean(x)));const o=shuffle([w,...shuffle(sib).slice(0,2),...extra].slice(0,4));
   return{q:T({en:`This word comes from the root ${f.r} (${famG(f)}). What does it mean?`,uz:`Bu soʻz ${f.r} oʻzagidan (${famG(f)}). U nimani anglatadi?`,ru:`Это слово от корня ${f.r} (${famG(f)}). Что оно значит?`,ar:`هذه الكلمة من الجذر ${f.r}. ما معناها؟`}),pre:big(w,false),o:o.map(mean),olang:ml,r:o.indexOf(w),lang:ui,
   ex:`${w.tr} = ${mean(w)}`,id:'qw:e:'+w.tr+':'+ml,wid:'root:'+f.r,skill:'Arabic roots'}}
  // ---- choose today's words: new ones first, then the lowest boxes ----
  let study,fam,items;
  function plan(){const t=tierNow(),pool=quranicwords_W.filter(w=>w.lv<=t),fresh=shuffle(pool.filter(w=>B[w.tr]==null)).sort((a,b)=>a.lv-b.lv),
   seen=shuffle(pool.filter(w=>B[w.tr]!=null)).sort((a,b)=>B[a.tr]-B[b.tr]);
   const nNew=t===2?3:4;study=fresh.slice(0,nNew);if(study.length<nNew)study=study.concat(seen.splice(0,nNew-study.length));
   const rev=seen.filter(w=>!study.includes(w)).slice(0,t===2?2:4);
   fam=t===2?pick(quranicwords_R):null;
   const nOpt=t===0&&ctx.lvl<5?3:4;
   const list=[];study.forEach(w=>list.push(t===0||Math.random()<.6?itA(w,pool,t,nOpt):itB(w,pool,t,nOpt)));
   rev.forEach(w=>list.push(t===0?itA(w,pool,t,nOpt):(Math.random()<.5?itA(w,pool,t,nOpt):itB(w,pool,t,nOpt))));
   if(t===2){list.push(itC(fam),itE(fam),pick([itD,itC,itE])(pick(quranicwords_R)))}
   while(list.length<8){const w=pick(pool);list.push(itA(w,pool,t,nOpt))}
   items=list.slice(0,8);const s=new Set();items=items.filter(x=>!s.has(x.id)&&s.add(x.id));
   while(items.length<8){const w=pick(pool),x=itB(w,pool,t,nOpt);if(!items.some(y=>y.id===x.id))items.push(x)}
   return t}
  function learn(){const t=plan();
   el.innerHTML=`<div class="qw-w"><div class="qw-langs" role="group"><span class="small muted"${langAttr()}>${esc(T({en:'Meanings in:',uz:'Maʼnolar tili:',ru:'Значения на:',ar:'المعاني بـ:'}))}</span>${Object.keys(ML).map(k=>`<button data-l="${k}" class="${k===ml?'on':''}" lang="${k}">${ML[k]}</button>`).join('')}</div>
   <div class="card"><h3${langAttr()}>${esc(T({en:'Today’s words',uz:'Bugungi soʻzlar',ru:'Слова на сегодня',ar:'كلمات اليوم'}))}</h3>
   <p class="small"${langAttr()}>${esc(T({en:'Look at each word, listen to it and say it quietly. Then answer 8 questions. These are single words, not verses.',uz:'Har bir soʻzga qarang, tinglang va ohista ayting. Keyin 8 ta savolga javob bering. Bular alohida soʻzlar, oyatlar emas.',ru:'Посмотри на каждое слово, послушай и тихо произнеси его. Потом ответь на 8 вопросов. Это отдельные слова, а не аяты.',ar:'انظر إلى كل كلمة، واستمع إليها، وقلها بهدوء. ثم أجب عن 8 أسئلة. هذه كلمات مفردة وليست آيات.'}))}</p>
   <div class="qw-cards">${study.map(wordCard).join('')}</div>
   ${fam?`<div class="qw-fam"><b${langAttr()}>${esc(T({en:'Word family',uz:'Soʻz oilasi',ru:'Семья слов',ar:'عائلة كلمات'}))}:</b> <span class="root" dir="rtl" lang="ar">${esc(fam.r)}</span> <span lang="${ml}">— ${esc(famG(fam))}</span>
    <p class="small"${langAttr()}>${esc(T({en:'Most Arabic words grow from a root of three letters. Words from one root share a meaning.',uz:'Koʻp arabcha soʻzlar uch harfli oʻzakdan oʻsib chiqadi. Bir oʻzakdan chiqqan soʻzlarning maʼnosi yaqin.',ru:'Большинство арабских слов растут из корня из трёх букв. У слов одного корня общий смысл.',ar:'تنمو أكثر الكلمات العربية من جذر من ثلاثة أحرف، وتشترك كلمات الجذر الواحد في المعنى.'}))}</p>
    <div class="qw-cards">${fam.w.map(wordCard).join('')}</div></div>`:''}
   <p class="small muted"${langAttr()}><span class="qw-garden">${Object.keys(B).length}</span> ${esc(T({en:`of ${quranicwords_W.length} words met so far.`,uz:`/ ${quranicwords_W.length} soʻz bilan tanishdingiz.`,ru:`из ${quranicwords_W.length} слов уже встречались.`,ar:`من ${quranicwords_W.length} كلمة تعرّفت عليها حتى الآن.`}))}</p>
   <div class="qw-bar"><button class="btn pri" id="qwgo"${langAttr()}>${esc(T({en:'I’m ready — start the quiz',uz:'Tayyorman — testni boshlash',ru:'Я готов(а) — начать тест',ar:'أنا مستعد — ابدأ الاختبار'}))}</button></div></div></div>`;
   $$('.qw-langs [data-l]',el).forEach(b=>b.onclick=()=>{ml=b.dataset.l;p.qwML=ml;save();sfx('tap');learn()});
   if(window.__llcTest)window.__llcTest.quranicwords=items.map(x=>x.r);
   $('#qwgo',el).onclick=()=>{sfx('whoosh');const box=document.createElement('div');el.innerHTML='';el.appendChild(box);
    quizRun({...ctx,el:box},{items,title:T({en:'Quranic Words',uz:'Qurʼon soʻzlari',ru:'Слова Корана',ar:'كلمات قرآنية'}),skill:'Quranic vocabulary',stars:false,onDone:finish})}}
  function finish(res){if(!el.isConnected)return;const missed=new Set(((res&&res.missed)||[]).map(x=>x.wid)),right=(res&&res.right)||0,n=items.length;
   items.forEach(it=>{if(!it.wid||it.wid.startsWith('root:'))return;B[it.wid]=missed.has(it.wid)?0:Math.min(5,(B[it.wid]||0)+1)});save();
   const ns=right>=n?3:right>=n-2?2:1;
   if(right>=Math.ceil(n*.6))ctx.win(T({en:`${right} of ${n} right. Any word you missed comes back in Daily Review.`,uz:`${n} tadan ${right} tasi toʻgʻri. Xato qilingan soʻzlar «Kunlik takror»da qaytadi.`,ru:`Верно ${right} из ${n}. Слова с ошибками вернутся в «Ежедневном повторении».`,ar:`${right} من ${n} صحيحة. الكلمات التي أخطأت فيها ستعود في المراجعة اليومية.`}),right===n,learn,'Quranic vocabulary',{stars:ns});
   else ctx.lose(T({en:`${right} of ${n} right. Look at the word cards again, listen to each word, then try once more.`,uz:`${n} tadan ${right} tasi toʻgʻri. Soʻz kartalariga yana qarang, har bir soʻzni tinglang va yana urinib koʻring.`,ru:`Верно ${right} из ${n}. Посмотри ещё раз на карточки, послушай каждое слово и попробуй снова.`,ar:`${right} من ${n} صحيحة. انظر إلى البطاقات مرة أخرى، واستمع إلى كل كلمة، ثم حاول مجددًا.`}),learn)}
  learn()}});
