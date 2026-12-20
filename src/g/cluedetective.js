// Clue Detective: logic-grid puzzles. Generated offline: random answer → true clues from templates →
// add clues until the solver finds exactly one answer → remove every clue that isn't needed.
// Characters are ordinary invented children (never Prophets or Companions).
const cluedetective_NAMES=[// en, uz, ru nom, ru gen, ru dat, ar
 ['Laylo','Laylo','Лайло','Лайло','Лайло','ليلى'],['Nilufar','Nilufar','Нилуфар','Нилуфар','Нилуфар','نيلوفر'],['Sabina','Sabina','Сабина','Сабины','Сабине','سابينا'],
 ['Dilnoza','Dilnoza','Дилноза','Дилнозы','Дилнозе','دلنوزة'],['Malika','Malika','Малика','Малики','Малике','مليكة'],['Kamila','Kamila','Камила','Камилы','Камиле','كاملة'],
 ['Rania','Raniya','Рания','Рании','Рании','رانيا'],['Lina','Lina','Лина','Лины','Лине','لينا'],['Timur','Temur','Тимур','Тимура','Тимуру','تيمور'],
 ['Sardor','Sardor','Сардор','Сардора','Сардору','سردار'],['Jasur','Jasur','Жасур','Жасура','Жасуру','جاسور'],['Rustam','Rustam','Рустам','Рустама','Рустаму','رستم'],
 ['Farid','Farid','Фарид','Фарида','Фариду','فريد'],['Nodir','Nodir','Нодир','Нодира','Нодиру','نادر'],['Karim','Karim','Карим','Карима','Кариму','كريم'],['Rayan','Rayan','Раян','Раяна','Раяну','ريان']];
const cluedetective_V=(en,uz,ru,ar,nen,nuz,nru,nar,u)=>({s:{en,uz,ru,ar},n:{en:nen,uz:nuz,ru:nru,ar:nar},u});
const cluedetective_CATS={
 snack:{l:{en:'Snack',uz:'Taom',ru:'Еда',ar:'الطعام'},v:[
  cluedetective_V('dates','xurmo','финики','تمر','the dates','xurmo','финики','التمر','xurmosi'),cluedetective_V('bread','non','хлеб','خبز','the bread','non','хлеб','الخبز','noni'),
  cluedetective_V('apples','olma','яблоки','تفاح','the apples','olma','яблоки','التفاح','olmasi'),cluedetective_V('cheese','pishloq','сыр','جبن','the cheese','pishloq','сыр','الجبن','pishlogʻi'),
  cluedetective_V('grapes','uzum','виноград','عنب','the grapes','uzum','виноград','العنب','uzumi'),cluedetective_V('honey','asal','мёд','عسل','the honey','asal','мёд','العسل','asali'),
  cluedetective_V('carrots','sabzi','морковь','جزر','the carrots','sabzi','морковь','الجزر','sabzisi')]},
 drink:{l:{en:'Drink',uz:'Ichimlik',ru:'Напиток',ar:'المشروب'},v:[
  cluedetective_V('water','suv','вода','ماء','the water','suv','вода','الماء','suvi'),cluedetective_V('milk','sut','молоко','حليب','the milk','sut','молоко','الحليب','suti'),
  cluedetective_V('juice','sharbat','сок','عصير','the juice','sharbat','сок','العصير','sharbati'),cluedetective_V('tea','choy','чай','شاي','the tea','choy','чай','الشاي','choyi'),
  cluedetective_V('lemonade','limonad','лимонад','ليموناضة','the lemonade','limonad','лимонад','الليموناضة','limonadi'),cluedetective_V('compote','kompot','компот','كومبوت','the compote','kompot','компот','الكومبوت','kompoti')]},
 bag:{l:{en:'Bag',uz:'Sumka',ru:'Рюкзак',ar:'الحقيبة'},v:[
  cluedetective_V('red','qizil','красный','أحمر','the red bag','qizil sumka','красный рюкзак','الحقيبة الحمراء','qizil sumkasi'),cluedetective_V('blue','koʻk','синий','أزرق','the blue bag','koʻk sumka','синий рюкзак','الحقيبة الزرقاء','koʻk sumkasi'),
  cluedetective_V('green','yashil','зелёный','أخضر','the green bag','yashil sumka','зелёный рюкзак','الحقيبة الخضراء','yashil sumkasi'),cluedetective_V('yellow','sariq','жёлтый','أصفر','the yellow bag','sariq sumka','жёлтый рюкзак','الحقيبة الصفراء','sariq sumkasi'),
  cluedetective_V('orange','toʻq sariq','оранжевый','برتقالي','the orange bag','toʻq sariq sumka','оранжевый рюкзак','الحقيبة البرتقالية','toʻq sariq sumkasi'),cluedetective_V('purple','binafsha','фиолетовый','بنفسجي','the purple bag','binafsha sumka','фиолетовый рюкзак','الحقيبة البنفسجية','binafsha sumkasi')]},
 book:{l:{en:'Book',uz:'Kitob',ru:'Книга',ar:'الكتاب'},v:[
  cluedetective_V('space','koinot','космос','الفضاء','the book about space','koinot haqidagi kitob','книга о космосе','كتاب الفضاء','koinot haqidagi kitobi'),
  cluedetective_V('sea','dengiz','море','البحر','the book about the sea','dengiz haqidagi kitob','книга о море','كتاب البحر','dengiz haqidagi kitobi'),
  cluedetective_V('birds','qushlar','птицы','الطيور','the book about birds','qushlar haqidagi kitob','книга о птицах','كتاب الطيور','qushlar haqidagi kitobi'),
  cluedetective_V('volcanoes','vulqonlar','вулканы','البراكين','the book about volcanoes','vulqonlar haqidagi kitob','книга о вулканах','كتاب البراكين','vulqonlar haqidagi kitobi'),
  cluedetective_V('maps','xaritalar','карты','الخرائط','the book of maps','xaritalar kitobi','книга с картами','كتاب الخرائط','xaritalar kitobi'),
  cluedetective_V('inventors','ixtirochilar','изобретатели','المخترعون','the book about inventors','ixtirochilar haqidagi kitob','книга об изобретателях','كتاب المخترعين','ixtirochilar haqidagi kitobi')]},
 toy:{l:{en:'Toy',uz:'Oʻyinchoq',ru:'Игрушка',ar:'اللعبة'},v:[
  cluedetective_V('kite','varrak','змей','طائرة ورقية','the kite','varrak','воздушный змей','الطائرة الورقية','varragi'),cluedetective_V('ball','toʻp','мяч','كرة','the ball','toʻp','мяч','الكرة','toʻpi'),
  cluedetective_V('yo-yo','yo-yo','йо-йо','يويو','the yo-yo','yo-yo','йо-йо','اليويو','yo-yosi'),cluedetective_V('puzzle','boshqotirma','пазл','أحجية','the puzzle','boshqotirma','пазл','الأحجية','boshqotirmasi'),
  cluedetective_V('rope','arqon','скакалка','حبل','the skipping rope','sakrash arqoni','скакалка','حبل القفز','sakrash arqoni'),cluedetective_V('blocks','kubiklar','кубики','مكعبات','the building blocks','kubiklar','кубики','المكعبات','kubiklari')]},
 age:{l:{en:'Age',uz:'Yosh',ru:'Возраст',ar:'العمر'},age:true}};
const cluedetective_THEMES=[
 {t:{en:'{names} went on a picnic in the park.',uz:'{names} bogʻda piknikka chiqishdi.',ru:'{names} пошли на пикник в парк.',ar:'ذهب {names} في نزهة إلى الحديقة.'},c:['snack','drink','toy','bag']},
 {t:{en:'{names} met at the library.',uz:'{names} kutubxonada uchrashishdi.',ru:'{names} встретились в библиотеке.',ar:'التقى {names} في المكتبة.'},c:['book','bag','snack','drink']},
 {t:{en:'{names} went on a school trip.',uz:'{names} maktab sayohatiga borishdi.',ru:'{names} поехали на школьную экскурсию.',ar:'ذهب {names} في رحلة مدرسية.'},c:['snack','drink','bag','toy']},
 {t:{en:'{names} spent Saturday at their grandparents’ house.',uz:'{names} shanba kunini buvisi va bobosinikida oʻtkazishdi.',ru:'{names} провели субботу у бабушки и дедушки.',ar:'قضى {names} يوم السبت في بيت الجدّين.'},c:['toy','book','snack','drink']}];
function cluedetective_perms(n){const out=[];const rec=(a,rest)=>{if(!rest.length){out.push(a);return}rest.forEach((x,i)=>rec([...a,x],rest.filter((_,j)=>j!==i)))};rec([],[...Array(n).keys()]);return out}
// count answers (up to lim). inv[c][v] = person holding value v of category c
function cluedetective_count(n,m,clues,ageC,ages,lim=2){
 const perms=cluedetective_perms(n),pos=perms.map(pm=>{const r=[];pm.forEach((p,v)=>r[p]=v);return r});
 const byD=[...Array(m)].map(()=>[]),un=[...Array(m)].map(()=>[]);
 // clues that touch one category only are applied once, up front, to that category's list of orders
 clues.forEach(c=>{const cs=new Set([c.A,c.B,c.C].filter(e=>e&&!e.p).map(e=>e.c));if(c.k==='cmp'||c.k==='cmpN')cs.add(ageC);if(cs.size===1)un[[...cs][0]].push(c);else byD[c.d].push(c)});
 const inv=[],pv=[];let cnt=0,sol=null;
 const who=e=>e.p?e.i:inv[e.c][e.v],age=pp=>ages[pv[ageC][pp]];
 const ok=c=>{const a=who(c.A);switch(c.k){case'same':return a===who(c.B);case'diff':return a!==who(c.B);case'either':return a===who(c.B)||a===who(c.C);
  case'cmp':return age(a)>age(who(c.B));case'cmpN':return age(a)-age(who(c.B))===c.dd}};
 const okP=[...Array(m)].map((_,c)=>perms.map((_,k)=>k).filter(k=>{inv[c]=perms[k];pv[c]=pos[k];return un[c].every(ok)}));
 (function rec(c){if(c===m){cnt++;if(!sol)sol=inv.map(x=>x.slice());return}
  for(const k of okP[c]){if(cnt>=lim)break;inv[c]=perms[k];pv[c]=pos[k];if(byD[c].every(ok))rec(c+1)}})(0);
 return{cnt,sol};
}
function cluedetective_make(n,m,step,R){
 const pick=a=>a[Math.floor(R()*a.length)],shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const th=pick(cluedetective_THEMES);let keys=shuf(th.c).slice(0,m);
 if(m>=2&&step>=1&&R()<.75)keys[m-1]='age';
 const cats=keys.map(k=>{const C=cluedetective_CATS[k];return{k,l:C.l,age:!!C.age,v:C.age?null:shuf(C.v).slice(0,n)}});
 const ageC=cats.findIndex(c=>c.age);let ages=[];
 if(ageC>=0){const lo=6+Math.floor(R()*3);const pool=[...Array(7)].map((_,i)=>lo+i);ages=shuf(pool).slice(0,n).sort((a,b)=>a-b);cats[ageC].v=ages.map(a=>({s:{en:''+a,uz:''+a,ru:''+a,ar:''+a},a}))}
 const names=shuf(cluedetective_NAMES).slice(0,n);
 const inv=cats.map(()=>shuf([...Array(n).keys()]));// truth
 const who=e=>e.p?e.i:inv[e.c][e.v];
 const P=i=>({p:1,i}),V=(c,v)=>({c,v});
 const has=[...cats.keys()].filter(c=>!cats[c].age),all=[...cats.keys()];
 const ents=[...[...Array(n).keys()].map(P),...has.flatMap(c=>[...Array(n).keys()].map(v=>V(c,v)))];
 const C=[];
 const hard=step>=2;
 // person ↔ value
 for(let i=0;i<n;i++)for(const c of all)for(let v=0;v<n;v++){const t=who(V(c,v))===i;C.push({k:t?'same':'diff',A:P(i),B:V(c,v),w:t?(hard?.25:.8):1.2})}
 // value ↔ value
 for(let a=0;a<m;a++)for(let b=a+1;b<m;b++)for(let x=0;x<n;x++)for(let y=0;y<n;y++){let[ca,va,cb,vb]=[a,x,b,y];if(cats[ca].age){[ca,va,cb,vb]=[cb,vb,ca,va]}
  const t=who(V(ca,va))===who(V(cb,vb));C.push({k:t?'same':'diff',A:V(ca,va),B:V(cb,vb),w:t?(hard?1.2:.6):(hard?1:.5)})}
 // either-or
 for(const A of ents)for(const c of all){if(!A.p&&A.c===c)continue;const tv=[...Array(n).keys()].find(v=>who(V(c,v))===who(A));const o=shuf([...Array(n).keys()].filter(v=>v!==tv))[0];if(o==null)continue;const[b1,b2]=R()<.5?[tv,o]:[o,tv];C.push({k:'either',A,B:V(c,b1),C:V(c,b2),w:hard?.9:.6})}
 for(const c of has)for(let v=0;v<n;v++){const tp=who(V(c,v)),o=shuf([...Array(n).keys()].filter(i=>i!==tp))[0];const[b1,b2]=R()<.5?[tp,o]:[o,tp];C.push({k:'either',A:V(c,v),B:P(b1),C:P(b2),pp:1,w:hard?.7:.4})}
 // age comparisons
 if(ageC>=0){const ag=e=>ages[inv[ageC].indexOf(who(e))];
  for(const A of ents)for(const B of ents){if(who(A)===who(B))continue;const d=ag(A)-ag(B);if(d<=0)continue;
   C.push({k:'cmp',A,B,old:true,w:1.6/n});C.push({k:'cmp',A:B,B:A,old:false,rev:1,w:1.6/n});if(step>=3&&d<=3)C.push({k:'cmpN',A,B,dd:d,w:.8/n})}}
 // depth = last category each clue needs (for the solver)
 const dep=x=>Math.max(...[x.A,x.B,x.C].filter(e=>e&&!e.p).map(e=>e.c),(x.k==='cmp'||x.k==='cmpN')?ageC:-1,0);
 const solverForm=x=>x.k==='cmp'&&!x.old?{...x,A:x.B,B:x.A}:x;// "younger" is checked as the reverse "older"
 C.forEach(x=>x.d=dep(x));
 const order=C.map(x=>[x,-Math.log(R()+1e-9)/x.w]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]);
 let used=[];
 for(const x of order){used.push(x);if(cluedetective_count(n,m,used.map(solverForm),ageC,ages).cnt===1)break}
 // trim: drop clues that aren't needed (direct answers first)
 const tryOrder=shuf(used).sort((a,b)=>(b.k==='same'&&b.A.p?1:0)-(a.k==='same'&&a.A.p?1:0));
 for(const x of tryOrder){const rest=used.filter(y=>y!==x);if(cluedetective_count(n,m,rest.map(solverForm),ageC,ages).cnt===1)used=rest}
 const chk=cluedetective_count(n,m,used.map(solverForm),ageC,ages);
 if(chk.cnt!==1)return null;
 return{n,m,cats,names,inv,ageC,ages,theme:th,clues:shuf(used)};
}

G('cluedetective',{title:'Clue Detective',subj:'Logic',ages:[8,18],desc:'Read the clues, fill in the logic grid and work out who has what.',
 t4:{en:'Clue Detective',uz:'Iz kuzatuvchi',ru:'Детектив по уликам',ar:'محقّق الأدلة'},
 d4:{en:'Read the clues, fill in the logic grid and work out who has what.',uz:'Ishoralarni oʻqing, mantiqiy jadvalni toʻldiring va kimda nima borligini toping.',ru:'Читай подсказки, заполняй логическую таблицу и выясни, у кого что.',ar:'اقرأ الأدلة واملأ الشبكة المنطقية واكتشف ما مع كل طفل.'},
 run(ctx){
 css('cdcss',`.cdw{max-width:1100px;margin:0 auto}.cdlay{display:grid;gap:14px}@media(min-width:820px){.cdlay{grid-template-columns:minmax(280px,1fr) 1.3fr;align-items:start}}
 .cdmore{position:sticky;bottom:-12px;margin:6px -14px -12px;padding:6px;text-align:center;font-size:13px;font-weight:800;color:var(--brass);background:linear-gradient(transparent,var(--card) 35%)}.cdcase{border:2px solid var(--brass);border-radius:16px;background:var(--card);padding:12px 14px}.cdcase h3{margin:0 0 4px;font-size:17px}.cdcase p{margin:4px 0;line-height:1.45}
 .cdhow{font-size:13px;color:var(--mut)}@media(min-width:820px){.cdhow2{display:none}}.cdcl{list-style:none;padding:0;margin:10px 0 0;display:grid;gap:6px}
 .cdcl li{display:flex;gap:8px;align-items:center;padding:8px 10px;border-radius:12px;background:var(--soft);line-height:1.35;cursor:pointer}.cdcl li b{flex:none;width:24px;height:24px;border-radius:50%;background:var(--card);display:grid;place-items:center;font-size:12px}
 .cdcl li span{flex:1}.cdcl li.used span{text-decoration:line-through;opacity:.55}.cdcl li .say{min-height:36px;padding:0 8px;flex:none}.cdcl li .say .lbl{display:none}
 .cdgrids{display:flex;flex-wrap:wrap;gap:14px;justify-content:center}.cdg{border-collapse:separate;border-spacing:0;background:var(--card);border-radius:12px;box-shadow:var(--sh)}
 .cdg caption{font-weight:800;font-size:13px;padding:4px 0;color:var(--brasst)}.cdg th{font-size:11px;font-weight:700;padding:3px;max-width:62px;line-height:1.1;word-break:break-word;color:var(--ink,#313B33)}
 .cdg thead th{vertical-align:bottom;width:42px;height:auto}.cdg thead th span{writing-mode:vertical-rl;transform:rotate(180deg);display:inline-block;max-height:86px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px}
 @media(max-width:819px){.cdcase{position:sticky;top:0;z-index:5;max-height:40vh;overflow:auto;box-shadow:0 6px 14px rgb(0 0 0/.12)}.cdcl li{padding:5px 8px;font-size:14px}.cdcase .cdhow{display:none}}.cdg tbody th{text-align:end;padding-inline-end:6px;white-space:nowrap;max-width:110px;overflow:hidden;text-overflow:ellipsis;font-size:12px}
 .cdg td{padding:0}.cdg td button{width:42px;height:42px;border:1px solid var(--line);background:var(--card);font-size:20px;font-weight:900;padding:0;display:grid;place-items:center;border-radius:0;touch-action:manipulation}
 .cdg td button.x{color:#A4493D}.cdg td button.v{color:#fff;background:#3F7346}.cdg td button.wr{box-shadow:inset 0 0 0 3px #C0392B}.cdg td button.hl{box-shadow:inset 0 0 0 3px #C99A3B}
 .cdbar{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px 0}.cdsol{margin:10px auto;border-collapse:collapse}.cdsol td,.cdsol th{border:1px solid var(--line);padding:4px 8px;font-size:13px}`);
 const T={how:{en:'Read each clue. In the grids, tap a box once for ✕ (no) and twice for ✓ (yes). A ✓ fills the rest of its row and column with ✕. When every name has a ✓ in each name grid, press Submit.',uz:'Har bir ishorani oʻqing. Jadvalda katakni bir marta bossangiz ✕ (yoʻq), ikki marta bossangiz ✓ (ha). ✓ qoʻyilsa, qator va ustunning qolgani ✕ bilan toʻladi. Ismlar jadvalidagi har bir ismda ✓ boʻlsa, Yuborishni bosing.',ru:'Читай каждую подсказку. В таблицах нажми на клетку один раз — ✕ (нет), два раза — ✓ (да). ✓ заполняет остальную строку и столбец знаками ✕. Когда у каждого имени в таблицах имён будет ✓, нажми «Отправить».',ar:'اقرأ كل دليل. في الشبكات اضغط المربع مرة لـ ✕ (لا) ومرتين لـ ✓ (نعم). علامة ✓ تملأ بقية الصف والعمود بـ ✕. عندما يكون لكل اسم ✓ في شبكات الأسماء اضغط إرسال.'},
  find:{en:'Find each child’s {cats}. No two children share the same one.',uz:'Har bir bolaning {cats} toping. Ikki bolada bir xil narsa boʻlmaydi.',ru:'Узнай для каждого ребёнка: {cats}. У двух детей не бывает одинаковых.',ar:'اعرف لكل طفل: {cats}. لا يتكرر شيء عند طفلين.'},
  clues:{en:'Clues',uz:'Ishoralar',ru:'Подсказки',ar:'الأدلة'},caseN:{en:'Case',uz:'Ish',ru:'Дело',ar:'القضية'},name:{en:'Name',uz:'Ism',ru:'Имя',ar:'الاسم'},
  submit:{en:'Submit',uz:'Yuborish',ru:'Отправить',ar:'إرسال'},hint:{en:'Hint',uz:'Yordam',ru:'Подсказка',ar:'تلميح'},undo:{en:'Undo',uz:'Orqaga',ru:'Отменить',ar:'تراجع'},clear:{en:'Clear',uz:'Tozalash',ru:'Очистить',ar:'امسح'},newp:{en:'New case',uz:'Yangi ish',ru:'Новое дело',ar:'قضية جديدة'},listen:{en:'Listen',uz:'Tingla',ru:'Слушать',ar:'استمع'},
  incomplete:{en:'Not finished yet: every name needs exactly one ✓ in each name grid.',uz:'Hali tugamadi: ismlar jadvalidagi har bir ismda bittadan ✓ boʻlishi kerak.',ru:'Ещё не готово: у каждого имени в каждой таблице имён должна быть ровно одна ✓.',ar:'لم ينتهِ بعد: يحتاج كل اسم إلى ✓ واحدة فقط في كل شبكة أسماء.'},
  partial:{en:'{k} of {n} children are fully right. Check your grids against the clues again. ({t} tries left)',uz:'{n} boladan {k} tasi toʻliq toʻgʻri. Jadvallarni ishoralar bilan yana solishtiring. ({t} urinish qoldi)',ru:'Полностью верно у {k} из {n} детей. Сверь таблицы с подсказками ещё раз. (осталось попыток: {t})',ar:'{k} من {n} أطفال صحيحون تمامًا. راجع شبكاتك مع الأدلة مرة أخرى. (بقي {t} محاولات)'},
  lose:{en:'Not this time. The answer is shown below the grids — study it, then try a new case.',uz:'Bu safar boʻlmadi. Javob jadvallar ostida — koʻrib chiqing, keyin yangi ishni boshlang.',ru:'В этот раз не вышло. Ответ показан под таблицами — изучи его и возьми новое дело.',ar:'ليس هذه المرة. الحل معروض تحت الشبكات — ادرسه ثم جرّب قضية جديدة.'},
  answer:{en:'Answer',uz:'Javob',ru:'Ответ',ar:'الحل'},
  hWrong:{en:'The box outlined in red is marked wrongly.',uz:'Qizil bilan belgilangan katak notoʻgʻri.',ru:'Клетка в красной рамке отмечена неверно.',ar:'المربع المحاط بالأحمر معلَّم خطأً.'},
  hAdd:{en:'Here is one link from the answer (gold outline).',uz:'Mana javobdagi bitta bogʻlanish (oltin ramka).',ru:'Вот одна связь из ответа (золотая рамка).',ar:'هذه علاقة واحدة من الحل (إطار ذهبي).'},
  win:{en:'Case solved, detective! {h}',uz:'Ish yechildi, kuzatuvchi! {h}',ru:'Дело раскрыто, детектив! {h}',ar:'حُلّت القضية أيها المحقّق! {h}'},
  noH:{en:'No hints used.',uz:'Yordamsiz.',ru:'Без подсказок.',ar:'بلا تلميحات.'},withH:{en:'Hints used: {n}.',uz:'Yordamlar: {n}.',ru:'Подсказок: {n}.',ar:'التلميحات: {n}.'}};
 const t=(k,v={})=>L4(T[k]).replace(/\{(\w+)\}/g,(_,x)=>v[x]),lang=curLang(),la=langAttr();
 const p=ctx.p,age=+p.age||10;
 const SZ=[[3,1],[3,2],[4,2],[4,3],[5,3]];
 const step=Math.min(age<=9?3:4,tier(ctx,5)+(age>=13?1:0));
 let Z=null,M=null,hist=[],tries=0,hints=0,caseNo=0,over=false;
 const and={en:' and ',uz:' va ',ru:' и ',ar:' و'}[lang]||' and ';
 const join=a=>a.length<2?a.join(''):a.slice(0,-1).join(lang==='ar'?' و':', ')+and+a[a.length-1];
 // ---- clue text ----
 const nm=i=>Z.names[i],cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
 const val=e=>Z.cats[e.c].v[e.v],isAge=e=>!e.p&&Z.cats[e.c].age;
 const EN=e=>e.p?nm(e.i)[0]:'the child with '+val(e).n.en;
 const UZ=e=>e.p?nm(e.i)[1]:val(e).u+' bor bola';
 const RU=(e,cs=0)=>e.p?nm(e.i)[2+cs]:['тот','того','тому'][cs]+', у кого '+val(e).n.ru;
 const RUc=(e,cs=0)=>RU(e,cs)+(e.p?'':',');
 const AR=e=>e.p?nm(e.i)[5]:'صاحب '+val(e).n.ar;
 const arAge=k=>k<=10?k+' سنوات':k+' سنة',ruY=d=>d===1?'год':d<5?'года':'лет';
 function text(x){const{A,B,C}=x,L=lang;let s;
  if(x.k==='same'||x.k==='diff'){const neg=x.k==='diff';
   if(isAge(B)){const k=val(B).a;s={en:`${EN(A)} is ${neg?'not ':''}${k} years old.`,uz:`${UZ(A)} ${k} yoshda${neg?' emas':''}.`,ru:`${RUc(A,2)} ${neg?'не ':''}${k} лет.`,ar:`عمر ${AR(A)} ${neg?'ليس ':''}${arAge(k)}.`}}
   else if(A.p){s={en:`${EN(A)} ${neg?'does not have':'has'} ${val(B).n.en}.`,uz:`${UZ(A)}da ${val(B).n.uz} ${neg?'yoʻq':'bor'}.`,ru:`У ${RU(A,1)} — ${neg?'не ':''}${val(B).n.ru}.`,ar:`${neg?'ليس ':''}مع ${AR(A)} ${val(B).n.ar}.`}}
   else s=neg?{en:`The child with ${val(A).n.en} does not have ${val(B).n.en}.`,uz:`${val(A).n.uz} va ${val(B).n.uz} boshqa-boshqa bolalarda.`,ru:`${val(A).n.ru} и ${val(B).n.ru} — у разных детей.`,ar:`${val(A).n.ar} و${val(B).n.ar} مع طفلين مختلفين.`}
    :{en:`The child with ${val(A).n.en} also has ${val(B).n.en}.`,uz:`${val(A).n.uz} va ${val(B).n.uz} bitta bolada.`,ru:`${val(A).n.ru} и ${val(B).n.ru} — у одного и того же ребёнка.`,ar:`${val(A).n.ar} و${val(B).n.ar} مع الطفل نفسه.`}}
  else if(x.k==='either'){
   if(x.pp)s={en:`Either ${EN(B)} or ${EN(C)} has ${val(A).n.en}.`,uz:`${val(A).n.uz} yo ${UZ(B)}da, yo ${UZ(C)}da.`,ru:`${val(A).n.ru} — либо у ${RU(B,1)}, либо у ${RU(C,1)}.`,ar:`${val(A).n.ar} إمّا مع ${AR(B)} وإمّا مع ${AR(C)}.`};
   else if(isAge(B)){const k1=val(B).a,k2=val(C).a;s={en:`${EN(A)} is either ${k1} or ${k2} years old.`,uz:`${UZ(A)} yo ${k1}, yo ${k2} yoshda.`,ru:`${RUc(A,2)} либо ${k1}, либо ${k2} лет.`,ar:`عمر ${AR(A)} إمّا ${k1} وإمّا ${arAge(k2)}.`}}
   else s={en:`${EN(A)} has either ${val(B).n.en} or ${val(C).n.en}.`,uz:`${UZ(A)}da yo ${val(B).n.uz}, yo ${val(C).n.uz} bor.`,ru:`У ${RUc(A,1)} — либо ${val(B).n.ru}, либо ${val(C).n.ru}.`,ar:`مع ${AR(A)} إمّا ${val(B).n.ar} وإمّا ${val(C).n.ar}.`}}
  else if(x.k==='cmp'){const o=x.old;s={en:`${EN(A)} is ${o?'older':'younger'} than ${EN(B)}.`,uz:`${UZ(A)} ${UZ(B)}dan ${o?'katta':'kichik'}.`,ru:`${RUc(A)} ${o?'старше':'младше'}, чем ${RU(B)}.`,ar:`${AR(A)} ${o?'أكبر':'أصغر'} من ${AR(B)}.`}}
  else{const d=x.dd;s={en:`${EN(A)} is exactly ${d} year${d>1?'s':''} older than ${EN(B)}.`,uz:`${UZ(A)} ${UZ(B)}dan roppa-rosa ${d} yosh katta.`,ru:`${RUc(A)} ровно на ${d} ${ruY(d)} старше, чем ${RU(B)}.`,ar:`${AR(A)} أكبر من ${AR(B)} ${d===1?'بسنة واحدة':d===2?'بسنتين':`بـ${d} سنوات`} بالضبط.`}}
  return cap(s[L]||s.en)}
 // ---- grids: list of [rowCat,colCat] with -1 = names ----
 const pairs=()=>{const r=[];for(let c=0;c<Z.m;c++)r.push([-1,c]);for(let a=0;a<Z.m;a++)for(let b=a+1;b<Z.m;b++)r.push([a,b]);return r};
 const personOf=(c,i)=>c<0?i:Z.inv[c][i];
 const truth=(g,r,c)=>{const[a,b]=pairs()[g];return personOf(a,r)===personOf(b,c)};
 const lab=(c,i)=>c<0?nm(i)[{en:0,uz:1,ru:2,ar:5}[lang]??0]:L4(Z.cats[c].v[i].s);
 const catL=c=>c<0?L4(T.name):L4(Z.cats[c].l);
 function newCase(){const R=Math.random;const[n,m]=SZ[step];let z=null;for(let k=0;k<30&&!z;k++)z=cluedetective_make(n,m,step,R);Z=z;
  M=pairs().map(()=>[...Array(n)].map(()=>Array(n).fill(0)));hist=[];tries=0;hints=0;over=false;caseNo++;ctx.el.__cd=Z;draw()}
 function draw(hl){const n=Z.n;const lc=lang==='en'||lang==='ru'||lang==='uz'?s=>s.toLowerCase():s=>s;
  const intro=L4(Z.theme.t).replace('{names}',join(Z.names.map((_,i)=>lab(-1,i))))+' '+t('find',{cats:join(Z.cats.map((c,i)=>lc(catL(i))))});
  ctx.el.innerHTML=`<div class="cdw"><div class="cdlay"><div class="cdcase"${la}><h3>🔎 ${esc(t('caseN'))} ${caseNo}</h3><p>${esc(intro)} ${sayBtn(intro,lang,esc(t('listen')))}</p><p class="cdhow">${esc(t('how'))}</p>
   <h3 style="margin-top:10px">${esc(t('clues'))} (${Z.clues.length})</h3><ol class="cdcl">${Z.clues.map((x,i)=>{const s=text(x);return `<li data-c="${i}" class="${x.used?'used':''}"><b>${i+1}</b><span>${esc(s)}</span>${sayBtn(s,lang,'')}</li>`}).join('')}</ol><div class="cdmore" aria-hidden="true" hidden>↓ ${esc(L4({en:'Scroll for more clues',uz:'Boshqa ishoralar pastda',ru:'Ниже ещё подсказки',ar:'مرّر لترى بقية الأدلة'}))}</div></div>
  <div><div class="cdgrids"${la}>${pairs().map(([a,b],g)=>`<table class="cdg"><caption>${esc(catL(a))} × ${esc(catL(b))}</caption><thead><tr><th></th>${[...Array(n)].map((_,j)=>`<th><span>${esc(lab(b,j))}</span></th>`).join('')}</tr></thead>
   <tbody>${[...Array(n)].map((_,r)=>`<tr><th>${esc(lab(a,r))}</th>${[...Array(n)].map((_,c)=>{const v=M[g][r][c];return `<td><button data-g="${g}" data-r="${r}" data-k="${c}" class="${v===1?'x':v===2?'v':''} ${hl&&hl.g===g&&hl.r===r&&hl.c===c?hl.cls:''}" aria-label="${esc(lab(a,r))} – ${esc(lab(b,c))}">${v===1?'✕':v===2?'✓':''}</button></td>`}).join('')}</tr>`).join('')}</tbody></table>`).join('')}</div>
  <p class="cdhow cdhow2"${la} style="text-align:center">${esc(t('how'))}</p><p class="fb" id="fb" style="text-align:center"${la}></p><div class="cdbar"><button class="btn pri" id="cds">${esc(t('submit'))}</button><button class="btn" id="cdh">${esc(t('hint'))}</button><button class="btn" id="cdu">${esc(t('undo'))}</button><button class="btn" id="cdx">${esc(t('clear'))}</button><button class="btn" id="cdn">${esc(t('newp'))}</button></div><div id="cdans"></div></div></div></div>`;
  bind();const cc=$('.cdcase',ctx.el),cm=$('.cdmore',ctx.el);if(cc&&cm){const up=()=>{cm.hidden=!(cc.scrollHeight-cc.clientHeight-cc.scrollTop>24)};up();cc.addEventListener('scroll',up,{passive:true})}}
 const msg=(s,c='')=>{const f=$('#fb',ctx.el);if(f){f.className='fb '+c;f.textContent=s}};
 const setCell=(g,r,c,v)=>{const G=M[g];G[r][c]=v;if(v===2)for(let k=0;k<Z.n;k++){if(k!==c&&!G[r][k])G[r][k]=1;if(k!==r&&!G[k][c])G[k][c]=1}};
 function bind(){
  $$('.cdcl li',ctx.el).forEach(li=>li.onclick=e=>{if(e.target.closest('.say'))return;const x=Z.clues[+li.dataset.c];x.used=!x.used;li.classList.toggle('used',x.used)});
  $$('.cdg td button',ctx.el).forEach(b=>b.onclick=()=>{if(over)return;const g=+b.dataset.g,r=+b.dataset.r,c=+b.dataset.k;hist.push(JSON.stringify(M));setCell(g,r,c,(M[g][r][c]+1)%3);sfx('tap');draw()});
  $('#cdu',ctx.el).onclick=()=>{if(hist.length&&!over){M=JSON.parse(hist.pop());draw()}};
  $('#cdx',ctx.el).onclick=()=>{if(over)return;hist.push(JSON.stringify(M));M=M.map(G=>G.map(r=>r.map(()=>0)));draw()};
  $('#cdn',ctx.el).onclick=()=>{sfx('whoosh');newCase()};
  $('#cdh',ctx.el).onclick=()=>{if(over)return;hints++;const P=pairs();
   for(let g=0;g<P.length;g++)for(let r=0;r<Z.n;r++)for(let c=0;c<Z.n;c++){const v=M[g][r][c];if(v&&(v===2)!==truth(g,r,c)){draw({g,r,c,cls:'wr'});msg(t('hWrong'));return}}
   for(let g=0;g<P.length;g++)for(let r=0;r<Z.n;r++)for(let c=0;c<Z.n;c++)if(M[g][r][c]!==2&&truth(g,r,c)){hist.push(JSON.stringify(M));setCell(g,r,c,2);draw({g,r,c,cls:'hl'});msg(t('hAdd'));return}};
  $('#cds',ctx.el).onclick=submit}
 function submit(){if(over||ctx.busy)return;const n=Z.n;
  // answer read from the name grids only
  const ans=[];for(let c=0;c<Z.m;c++){const G=M[c];for(let i=0;i<n;i++){const ticks=G[i].map((v,k)=>v===2?k:-1).filter(k=>k>=0);if(ticks.length!==1){msg(t('incomplete'),'bad');return}(ans[i]=ans[i]||[])[c]=ticks[0]}}
  let k=0;for(let i=0;i<n;i++)if(ans[i].every((v,c)=>Z.inv[c][v]===i))k++;
  if(k===n){over=true;sfx('win');ctx.win(t('win',{h:hints?t('withH',{n:hints}):t('noH')}),tries===0&&hints===0,newCase,'logic');return}
  tries++;
  if(tries<3){sfx('bad');msg(t('partial',{k,n,t:3-tries}),'bad');return}
  over=true;const row=i=>`<tr><th>${esc(lab(-1,i))}</th>${Z.cats.map((c,ci)=>`<td>${esc(lab(ci,Z.inv[ci].indexOf(i)))}</td>`).join('')}</tr>`;
  $('#cdans',ctx.el).innerHTML=`<table class="cdsol"${la}><caption><b>${esc(t('answer'))}</b></caption><tr><th></th>${Z.cats.map((c,ci)=>`<th>${esc(catL(ci))}</th>`).join('')}</tr>${[...Array(n)].map((_,i)=>row(i)).join('')}</table>`;
  ctx.lose(t('lose'),newCase)}
 newCase();
}});
