// ================= BALANCE THE EQUATION (wave 2, science-b; reviews/lead-science.md idea 7) =================
// Ages 13–18. Put coefficient tiles in front of each formula until every element has the same count on both sides.
// No ethanol / fermentation / alcohol-burning reactions (FINAL-islamic-compliance + lead-science notes).
// Tiers: 0 simple 2–3 species with atom bars + particle view · 1 four-five species with bars · 2 harder, bars hidden until revealed · 3 hardest, bars hidden.
const be_t=(en,uz,ru,ar)=>L4({en,uz,ru,ar});
const be_dir=()=>curLang()==='ar'?' dir="rtl" lang="ar"':'';
// [level, reactants, products, answer coefficients, name en/uz/ru/ar]
const BE_RX=[
 [0,['H2','O2'],['H2O'],[2,1,2],['Making water','Suv hosil boʻlishi','Образование воды','تكوّن الماء']],
 [0,['N2','H2'],['NH3'],[1,3,2],['Making ammonia','Ammiak olish','Получение аммиака','تحضير الأمونيا']],
 [0,['Na','Cl2'],['NaCl'],[2,1,2],['Making table salt','Osh tuzi hosil boʻlishi','Образование поваренной соли','تكوّن ملح الطعام']],
 [0,['Mg','O2'],['MgO'],[2,1,2],['Burning magnesium','Magniyning yonishi','Горение магния','احتراق المغنيسيوم']],
 [0,['H2','Cl2'],['HCl'],[1,1,2],['Making hydrogen chloride','Vodorod xlorid hosil boʻlishi','Образование хлороводорода','تكوّن كلوريد الهيدروجين']],
 [0,['H2O2'],['H2O','O2'],[2,2,1],['Hydrogen peroxide breaking down','Vodorod peroksidning parchalanishi','Разложение пероксида водорода','تفكّك بيروكسيد الهيدروجين']],
 [0,['Cu','O2'],['CuO'],[2,1,2],['Copper turning black when heated','Qizdirilgan misning qorayishi','Медь чернеет при нагревании','النحاس يسودّ عند تسخينه']],
 [0,['H2O'],['H2','O2'],[2,2,1],['Splitting water with electricity','Suvni elektr bilan ajratish','Разложение воды током','تحليل الماء بالكهرباء']],
 [0,['N2','O2'],['NO'],[1,1,2],['Lightning makes nitrogen oxide','Chaqmoq azot oksidini hosil qiladi','Молния образует оксид азота','البرق يكوّن أكسيد النيتروجين']],
 [0,['SO2','O2'],['SO3'],[2,1,2],['Making sulfur trioxide','Oltingugurt trioksidi olish','Получение оксида серы(VI)','تحضير ثالث أكسيد الكبريت']],
 [0,['K','Cl2'],['KCl'],[2,1,2],['Potassium meets chlorine','Kaliy va xlor','Калий и хлор','البوتاسيوم والكلور']],
 [0,['CaCO3'],['CaO','CO2'],[1,1,1],['Heating limestone (already balanced?)','Ohaktoshni qizdirish (allaqachon tenglashganmi?)','Нагревание известняка (уже уравнено?)','تسخين الحجر الجيري (هل هي موزونة أصلًا؟)']],
 [1,['CH4','O2'],['CO2','H2O'],[1,2,1,2],['Burning natural gas (methane)','Tabiiy gazning (metan) yonishi','Горение природного газа (метана)','احتراق الغاز الطبيعي (الميثان)']],
 [1,['Fe','O2'],['Fe2O3'],[4,3,2],['Iron rusting','Temirning zanglashi','Ржавление железа','صدأ الحديد']],
 [1,['Al','O2'],['Al2O3'],[4,3,2],['Aluminium forming its oxide skin','Alyuminiy oksid qatlami','Алюминий покрывается оксидом','تكوّن طبقة أكسيد الألومنيوم']],
 [1,['Zn','HCl'],['ZnCl2','H2'],[1,2,1,1],['Zinc in acid','Rux kislotada','Цинк в кислоте','الخارصين في الحمض']],
 [1,['NaHCO3','CH3COOH'],['CH3COONa','H2O','CO2'],[1,1,1,1,1],['Baking soda and vinegar','Ichimlik sodasi va sirka','Сода и уксус','صودا الخبز والخل']],
 [1,['Na','H2O'],['NaOH','H2'],[2,2,2,1],['Sodium in water','Natriy suvda','Натрий в воде','الصوديوم في الماء']],
 [1,['CaCO3','HCl'],['CaCl2','H2O','CO2'],[1,2,1,1,1],['Acid on marble','Marmarga kislota','Кислота на мраморе','الحمض على الرخام']],
 [1,['KClO3'],['KCl','O2'],[2,2,3],['Making oxygen in the lab','Laboratoriyada kislorod olish','Получение кислорода в лаборатории','تحضير الأكسجين في المختبر']],
 [1,['Mg','HCl'],['MgCl2','H2'],[1,2,1,1],['Magnesium in acid','Magniy kislotada','Магний в кислоте','المغنيسيوم في الحمض']],
 [1,['C3H8','O2'],['CO2','H2O'],[1,5,3,4],['Burning propane (camping gas)','Propanning yonishi (lager gazi)','Горение пропана (туристический газ)','احتراق البروبان (غاز التخييم)']],
 [1,['Na2CO3','HCl'],['NaCl','H2O','CO2'],[1,2,2,1,1],['Washing soda and acid','Kir yuvish sodasi va kislota','Кальцинированная сода и кислота','صودا الغسيل والحمض']],
 [1,['H2SO4','NaOH'],['Na2SO4','H2O'],[1,2,1,2],['Neutralising sulfuric acid','Sulfat kislotani neytrallash','Нейтрализация серной кислоты','معادلة حمض الكبريتيك']],
 [1,['Mg(OH)2','HCl'],['MgCl2','H2O'],[1,2,1,2],['Antacid calming stomach acid','Antatsid oshqozon kislotasini neytrallaydi','Антацид гасит желудочную кислоту','مضاد الحموضة يعادل حمض المعدة']],
 [1,['Ca(OH)2','CO2'],['CaCO3','H2O'],[1,1,1,1],['Limewater test for CO₂','CO₂ uchun ohakli suv sinovi','Известковая вода и CO₂','اختبار ماء الجير لـ CO₂']],
 [2,['CO2','H2O'],['C6H12O6','O2'],[6,6,1,6],['Photosynthesis','Fotosintez','Фотосинтез','البناء الضوئي']],
 [2,['C6H12O6','O2'],['CO2','H2O'],[1,6,6,6],['Respiration in our cells','Hujayralarimizdagi nafas olish','Дыхание в наших клетках','التنفّس في خلايانا']],
 [2,['Fe2O3','CO'],['Fe','CO2'],[1,3,2,3],['Making iron in a blast furnace','Domna pechida temir olish','Получение железа в домне','استخلاص الحديد في الفرن العالي']],
 [2,['Al','HCl'],['AlCl3','H2'],[2,6,2,3],['Aluminium in acid','Alyuminiy kislotada','Алюминий в кислоте','الألومنيوم في الحمض']],
 [2,['NH3','O2'],['NO','H2O'],[4,5,4,6],['Making nitric oxide (fertiliser industry)','Azot oksidi olish (oʻgʻit sanoati)','Окисление аммиака (производство удобрений)','أكسدة الأمونيا (صناعة الأسمدة)']],
 [2,['Fe','Cl2'],['FeCl3'],[2,3,2],['Iron burning in chlorine','Temirning xlorda yonishi','Горение железа в хлоре','احتراق الحديد في الكلور']],
 [2,['Al','CuSO4'],['Al2(SO4)3','Cu'],[2,3,1,3],['Aluminium pushes out copper','Alyuminiy misni siqib chiqaradi','Алюминий вытесняет медь','الألومنيوم يُزيح النحاس']],
 [2,['Pb(NO3)2','KI'],['PbI2','KNO3'],[1,2,1,2],['Golden rain experiment','«Oltin yomgʻir» tajribasi','Опыт «золотой дождь»','تجربة المطر الذهبي']],
 [2,['Al','Fe2O3'],['Al2O3','Fe'],[2,1,1,2],['Thermite welding of rails','Termit bilan relslarni payvandlash','Термитная сварка рельсов','لحام السكك بالثرميت']],
 [2,['C2H6','O2'],['CO2','H2O'],[2,7,4,6],['Burning ethane gas','Etan gazining yonishi','Горение этана','احتراق غاز الإيثان']],
 [2,['NaN3'],['Na','N2'],[2,2,3],['A car airbag inflating','Avtomobil yostigʻining ochilishi','Срабатывание подушки безопасности','انتفاخ وسادة السيارة الهوائية']],
 [3,['C4H10','O2'],['CO2','H2O'],[2,13,8,10],['Burning butane (lighter gas)','Butanning yonishi (zajigalka gazi)','Горение бутана (газ зажигалки)','احتراق البيوتان (غاز الولاعة)']],
 [3,['C2H2','O2'],['CO2','H2O'],[2,5,4,2],['Welding torch (acetylene)','Payvandlash gorelkasi (asetilen)','Сварочная горелка (ацетилен)','شعلة اللحام (الأسيتيلين)']],
 [3,['FeS2','O2'],['Fe2O3','SO2'],[4,11,2,8],['Roasting fool’s gold (pyrite)','Piritni kuydirish','Обжиг пирита','تحميص البيريت (ذهب المغفّلين)']],
 [3,['Cu','HNO3'],['Cu(NO3)2','NO','H2O'],[3,8,3,2,4],['Copper in nitric acid','Mis nitrat kislotada','Медь в азотной кислоте','النحاس في حمض النيتريك']],
 [3,['P4','O2'],['P4O10'],[1,5,1],['Burning white phosphorus','Oq fosforning yonishi','Горение белого фосфора','احتراق الفوسفور الأبيض']],
 [3,['C8H18','O2'],['CO2','H2O'],[2,25,16,18],['Burning petrol (octane)','Benzinning (oktan) yonishi','Горение бензина (октана)','احتراق البنزين (الأوكتان)']],
 [3,['Ca3(PO4)2','H2SO4'],['CaSO4','H3PO4'],[1,3,3,2],['Making phosphoric acid from rock','Togʻ jinsidan fosfat kislota olish','Фосфорная кислота из фосфорита','تحضير حمض الفوسفوريك من الصخور']],
 [3,['NH4NO3'],['N2','O2','H2O'],[2,2,1,4],['Fertiliser breaking down','Oʻgʻitning parchalanishi','Разложение селитры','تفكّك سماد نترات الأمونيوم']],
 [3,['Fe3O4','H2'],['Fe','H2O'],[1,4,3,4],['Magnetite turned into iron','Magnetitdan temir olish','Железо из магнетита','تحويل المغنتيت إلى حديد']],
 [3,['C5H12','O2'],['CO2','H2O'],[1,8,5,6],['Burning pentane','Pentanning yonishi','Горение пентана','احتراق البنتان']]];
const BE_COL={H:'#FFFFFF',C:'#3A3A3A',O:'#E0453A',N:'#3F63D8',Cl:'#3FAF4A',Na:'#9B5CE0',Mg:'#7DBB3A',Al:'#B9A6A6',S:'#E3C232',Fe:'#D6682E',Cu:'#C47A33',Ca:'#5AA85A',K:'#7A3FC2',Zn:'#7D80B0',P:'#F08A1C',Pb:'#5A5C66',I:'#8A1F8A'};
function be_parse(f){// formula → {el:count}; supports parentheses
 const st=[{}];let i=0;while(i<f.length){const c=f[i];
  if(c==='('){st.push({});i++}else if(c===')'){i++;let n='';while(/\d/.test(f[i]||''))n+=f[i++];const g=st.pop(),t=st[st.length-1],k=+(n||1);for(const e in g)t[e]=(t[e]||0)+g[e]*k}
  else{let e=c;i++;while(/[a-z]/.test(f[i]||''))e+=f[i++];let n='';while(/\d/.test(f[i]||''))n+=f[i++];const t=st[st.length-1];t[e]=(t[e]||0)+(+(n||1))}}
 return st[0]}
const be_html=f=>esc(f).replace(/(\d+)/g,'<sub>$1</sub>');
const be_gcd=(a,b)=>b?be_gcd(b,a%b):a;
G('balanceequation',{title:'Balance the Equation',subj:'Science',ages:[13,18],desc:'Use coefficient tiles to balance real chemical reactions, atom by atom.',
 t4:{en:'Balance the Equation',uz:'Tenglamani tenglashtir',ru:'Уравняй реакцию',ar:'وازن المعادلة'},
 d4:{en:'Use coefficient tiles to balance real chemical reactions, atom by atom.',uz:'Koeffitsiyent plitkalari yordamida haqiqiy kimyoviy reaksiyalarni atomma-atom tenglashtiring.',ru:'Расставляй плитки-коэффициенты и уравнивай настоящие химические реакции атом за атомом.',ar:'استخدم بطاقات المعاملات لموازنة تفاعلات كيميائية حقيقية ذرّةً ذرّة.'},
 run(ctx){
 css('becss',`.beq{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;background:var(--soft);border-radius:20px;padding:12px 8px;direction:ltr}
 .besp{display:flex;align-items:center;gap:4px;background:var(--card);border:2px solid var(--line);border-radius:16px;padding:4px 8px 4px 4px}.besp.tgt{border-color:var(--pri);box-shadow:0 0 0 3px color-mix(in srgb,var(--pri) 25%,transparent)}
 .bek{display:flex;flex-direction:column;align-items:center}.bek button{width:40px;height:30px;border:0;background:transparent;font-size:18px;font-weight:800;color:var(--mut)}.bek b{min-width:40px;height:40px;border-radius:12px;display:grid;place-items:center;font-size:22px;background:#FFF3D6;border:2px solid #E1B95B;color:#6B4A0E}
 .bek b.one{opacity:.55}.bef{font-size:22px;font-weight:800;white-space:nowrap}.bef sub{font-size:.65em}.beop{font-size:22px;font-weight:800;color:var(--mut)}
 .betiles{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0;direction:ltr}.betiles button{width:48px;height:48px;border-radius:12px;font-size:20px;font-weight:800;background:#FFF3D6;border:2px solid #E1B95B;color:#6B4A0E}.betiles button.on{outline:3px solid var(--pri)}
 .bebars{display:grid;gap:6px;margin-top:10px}.bebar{display:grid;grid-template-columns:44px 1fr 32px 1fr;align-items:center;gap:6px;direction:ltr}.bebar .e{font-weight:800;display:flex;align-items:center;gap:4px}.bebar .e i{width:14px;height:14px;border-radius:50%;border:1px solid #888;display:inline-block}
 .bebar .l,.bebar .r{height:18px;background:var(--line);border-radius:9px;position:relative;overflow:hidden}.bebar .l span,.bebar .r span{position:absolute;top:0;bottom:0;border-radius:9px;background:#5D8FC9}.bebar .l span{right:0}.bebar .r span{left:0}
 .bebar .m{text-align:center;font-weight:800;font-size:13px}.bebar.ok .m{color:var(--ok)}.bebar.no .m{color:var(--bad)}.bebar .n{font-size:12px;font-weight:800}
 .bepart{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:8px;direction:ltr}.bemol{display:flex;flex-wrap:wrap;gap:4px;max-width:140px;align-items:center}.bemol svg{display:block}
 .bebig .bek b{min-width:56px;height:56px}.bebig .bek button{width:56px;height:40px}.bebig .betiles button{width:72px;height:72px}`);
 const pre=isPreReader(ctx.p),lang=curLang(),T=tier(ctx,4);
 const MODES=[['bal',be_t('Balance','Tenglashtirish','Уравнивать','وازن')],['count',be_t('Count atoms','Atomlarni sanash','Считай атомы','عُدّ الذرّات')]];
 const BE_MD={bal:['Put a number in front of each formula so both sides have the same atoms.','Ikkala tomonda atomlar teng boʻlishi uchun har bir formula oldiga son qoʻying.','Поставь число перед каждой формулой, чтобы атомов слева и справа было поровну.','ضع عددًا أمام كل صيغة لتتساوى الذرّات في الطرفين.'],count:['Count how many atoms of each kind are in a formula, like 2H₂O.','Formulada har bir turdagi atomdan nechta borligini sanang, masalan 2H₂O.','Посчитай, сколько атомов каждого вида в формуле, например 2H₂O.','عُدّ ذرّات كل نوع في الصيغة، مثل 2H₂O.']};
 let mode=MODES.some(m=>m[0]===ctx.p.beMode)?ctx.p.beMode:'bal',deck=[];
 function shell(){ctx.el.innerHTML=`<div${be_dir()} class="${pre?'bebig':''}">${pickModes(MODES.map(([id,n])=>({id,n,d:BE_MD[id]})),mode,{attr:'bem'})}<div id="bem"></div></div>`;
  $$('[data-bem]',ctx.el).forEach(b=>b.onclick=()=>{mode=b.dataset.bem;ctx.p.beMode=mode;save();sfx('tap');start()});return $('#bem',ctx.el)}
 function start(){const box=shell();mode==='bal'?balance(box):count(box)}
 const nextRx=()=>{if(!deck.length){const lo=Math.max(0,T-1);deck=shuffle(BE_RX.filter(r=>r[0]===T||(r[0]===lo&&Math.random()<.3)))}return deck.pop()};
 const molSvg=f=>{const c=be_parse(f),dots=[];for(const e in c)for(let i=0;i<c[e];i++)dots.push(e);const n=dots.length,cols=Math.min(6,Math.ceil(Math.sqrt(n*1.6)));
  return `<svg width="${cols*12+4}" height="${Math.ceil(n/cols)*12+4}" aria-hidden="true">${dots.map((e,i)=>`<circle cx="${8+(i%cols)*12}" cy="${8+Math.floor(i/cols)*12}" r="5.5" fill="${BE_COL[e]||'#999'}" stroke="#555" stroke-width="1"/>`).join('')}</svg>`};
 function balance(box){const rx=nextRx(),sp=[...rx[1],...rx[2]],nl=rx[1].length,parsed=sp.map(be_parse),ans=rx[3];
  const elems=[...new Set(parsed.flatMap(o=>Object.keys(o)))];const cf=sp.map(()=>1),MAXC=T>=3?30:12;
  let tile=null,tgt=0,checks=0,revealed=T<=1,revealedByKid=false;
  const name=be_t(...rx[4]);
  const prompt=be_t(`Balance it: ${name}. Put a coefficient tile in front of each formula so both sides have the same atoms.`,`Tenglashtiring: ${name}. Har bir formula oldiga koeffitsiyent qoʻying, shunda ikki tomonda atomlar teng boʻladi.`,`Уравняй: ${name}. Поставь коэффициент перед каждой формулой, чтобы атомов слева и справа было поровну.`,`وازن: ${name}. ضع معاملًا أمام كل صيغة لتتساوى الذرّات في الطرفين.`);
  const tally=()=>{const L={},R={};parsed.forEach((o,i)=>{const side=i<nl?L:R;for(const e in o)side[e]=(side[e]||0)+o[e]*cf[i]});return{L,R}};
  box.innerHTML=`<p class="prompt">${esc(prompt)} ${sayBtn(prompt,lang,be_t('Listen','Tinglash','Слушать','استمع'))}</p>
  <div class="beq" id="beq"></div>
  <div class="betiles" id="betl" aria-label="${esc(be_t('Coefficient tiles','Koeffitsiyent plitkalari','Плитки-коэффициенты','بطاقات المعاملات'))}">${[1,2,3,4,5,6,7,8,9].concat(T>=3?[10,11,12,13]:[]).map(n=>`<button data-t="${n}">${n}</button>`).join('')}</div>
  <p class="hint" style="text-align:center">${esc(be_t('Tap a formula, then a tile — or use ▲ ▼. Never change the small numbers inside a formula: that would make a different substance.','Formulani, keyin plitkani bosing — yoki ▲ ▼ dan foydalaning. Formula ichidagi kichik raqamlarni hech qachon oʻzgartirmang: bu boshqa modda boʻlib qoladi.','Нажми на формулу, затем на плитку — или используй ▲ ▼. Не меняй маленькие индексы внутри формулы: получится другое вещество.','اضغط على صيغة ثم على بطاقة — أو استخدم ▲ ▼. لا تغيّر الأرقام الصغيرة داخل الصيغة أبدًا: ستصبح مادة أخرى.'))}</p>
  <div id="bebars"></div><div id="bepv"></div>
  <div class="row" style="justify-content:center;margin-top:10px"><button class="btn pri" id="bechk">${be_t('Check balance','Tenglikni tekshirish','Проверить','تحقّق من الموازنة')}</button>${T>=2?`<button class="btn" id="berev">${be_t('Show atom counts','Atomlar sonini koʻrsatish','Показать число атомов','أظهر عدد الذرّات')}</button>`:''}<button class="btn" id="beres">${be_t('Reset','Qaytadan','Сбросить','إعادة')}</button></div>
  <div class="fb" id="befb" aria-live="polite" style="text-align:center"></div>`;
  ctx.say(prompt);
  function draw(){
   $('#beq',box).innerHTML=sp.map((f,i)=>`${i===nl?'<span class="beop">→</span>':i?'<span class="beop">+</span>':''}<div class="besp ${i===tgt?'tgt':''}" data-s="${i}"><div class="bek"><button data-u="${i}" aria-label="+1">▲</button><b class="${cf[i]===1?'one':''}">${cf[i]}</b><button data-d="${i}" aria-label="−1">▼</button></div><span class="bef">${be_html(f)}</span></div>`).join('');
   const{L,R}=tally(),mx=Math.max(...elems.map(e=>Math.max(L[e]||0,R[e]||0)),1);
   $('#bebars',box).innerHTML=revealed?`<div class="bebars">${elems.map(e=>{const l=L[e]||0,r=R[e]||0;return `<div class="bebar ${l===r?'ok':'no'}"><span class="e"><i style="background:${BE_COL[e]||'#999'}"></i>${e}</span><div class="l"><span style="width:${l/mx*100}%"></span></div><span class="m">${l} ${l===r?'=':'≠'} ${r}</span><div class="r"><span style="width:${r/mx*100}%"></span></div></div>`}).join('')}</div>`:'';
   $('#bepv',box).innerHTML=T===0?`<div class="bepart">${sp.map((f,i)=>`<div class="bemol" title="${esc(cf[i]+' '+f)}">${Array.from({length:Math.min(cf[i],8)},()=>molSvg(f)).join('')}${cf[i]>8?'…':''}</div>${i===nl-1?'<span class="beop">→</span>':''}`).join('')}</div>`:'';
   $$('[data-s]',box).forEach(d=>d.onclick=e=>{if(e.target.closest('[data-u],[data-d]'))return;tgt=+d.dataset.s;sfx('tap');if(tile){cf[tgt]=tile;tile=null;$$('[data-t]',box).forEach(x=>x.classList.remove('on'))}draw()});
   $$('[data-u]',box).forEach(b=>b.onclick=()=>{const i=+b.dataset.u;tgt=i;if(cf[i]<MAXC){cf[i]++;sfx('pop')}draw()});
   $$('[data-d]',box).forEach(b=>b.onclick=()=>{const i=+b.dataset.d;tgt=i;if(cf[i]>1){cf[i]--;sfx('tap')}draw()});
   const fb=$('#befb',box);if(fb.className.includes('bad')){fb.textContent='';fb.className='fb'}}
  $$('[data-t]',box).forEach(b=>b.onclick=()=>{cf[tgt]=+b.dataset.t;sfx('pop');tgt=Math.min(sp.length-1,tgt+1);draw()});
  $('#beres',box).onclick=()=>{cf.fill(1);tgt=0;sfx('whoosh');draw()};
  if($('#berev',box))$('#berev',box).onclick=()=>{revealed=true;revealedByKid=true;sfx('tap');$('#berev',box).remove();draw()};
  $('#bechk',box).onclick=()=>{const{L,R}=tally(),off=elems.filter(e=>(L[e]||0)!==(R[e]||0)),fb=$('#befb',box);
   if(!off.length){const g=cf.reduce(be_gcd);if(g>1){checks++;fb.className='fb bad';fb.textContent=be_t(`Balanced, but not in lowest terms — every coefficient can be divided by ${g}.`,`Tenglashdi, lekin eng kichik sonlarda emas — barcha koeffitsiyentlar ${g} ga boʻlinadi.`,`Уравнено, но не в наименьших числах — все коэффициенты делятся на ${g}.`,`موزونة، لكن ليست بأصغر الأعداد — كل المعاملات تقبل القسمة على ${g}.`);ctx.say(fb.textContent);return}
    sfx('good');const eq=sp.map((f,i)=>(i===nl?'→ ':i?'+ ':'')+(cf[i]>1?cf[i]+' ':'')+f).join(' ');
    ctx.win(be_t(`Balanced! ${eq}`,`Tenglashdi! ${eq}`,`Уравнено! ${eq}`,`موزونة! ${eq}`),checks===0&&!revealedByKid,start,'chem');return}
   checks++;sfx('bad');fb.className='fb bad';
   fb.textContent=T<=1?be_t(`Not balanced yet: check ${off.join(', ')}.`,`Hali tenglashmadi: ${off.join(', ')} ni tekshiring.`,`Ещё не уравнено: проверь ${off.join(', ')}.`,`لم تتوازن بعد: راجع ${off.join('، ')}.`)
    :be_t(`Not balanced yet — ${off.length} element${off.length>1?'s are':' is'} different on the two sides.`,`Hali tenglashmadi — ${off.length} ta element ikki tomonda farq qiladi.`,`Ещё не уравнено — элементов с разным числом атомов: ${off.length}.`,`لم تتوازن بعد — ${off.length} من العناصر مختلفة بين الطرفين.`);ctx.say(fb.textContent)};
  draw();void ans}
 // ---------- count atoms quiz (generated) ----------
 function countItems(){const pool=BE_RX.filter(r=>r[0]<=Math.max(1,T)).flatMap(r=>[...r[1],...r[2]]),out=[];let guard=0;
  while(out.length<8&&guard++<100){const f=pool[rnd(0,pool.length-1)],k=rnd(1,T>=2?6:4),c=be_parse(f),es=Object.keys(c),e=es[rnd(0,es.length-1)],right=c[e]*k;
   const q=be_t(`How many ${e} atoms are in ${k>1?k+' ':''}${f}?`,`${k>1?k+' ':''}${f} da nechta ${e} atomi bor?`,`Сколько атомов ${e} в ${k>1?k+' ':''}${f}?`,`كم ذرّة ${e} في ${k>1?k+' ':''}${f}؟`);
   if(out.some(x=>x.q===q))continue;const o=shuffle([...new Set([right,c[e],right+k,Math.max(1,right-k),k+c[e],right*2].filter(x=>x>0))]).slice(0,4);if(!o.includes(right))o[rnd(0,o.length-1)]=right;
   out.push({q,o:o.map(String),r:o.indexOf(right),ex:be_t(`${f} has ${c[e]} ${e}; × ${k} = ${right}.`,`${f} da ${c[e]} ta ${e}; × ${k} = ${right}.`,`В ${f} ${c[e]} атом(а) ${e}; × ${k} = ${right}.`,`في ${f} عدد ${c[e]} من ${e}؛ × ${k} = ${right}.`),lang,gen:true,skill:'chem'})}
  return out}
 function count(box){quizRun({...ctx,el:box},{items:countItems(),again:countItems,title:'',skill:'chem',onDone:()=>start()})}
 start()}});
