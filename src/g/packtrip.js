// ================= PACK FOR THE TRIP (Geography, ages 6–10) — reviews/lead-history-geography.md #7 =================
// Pick a trip ticket (city + month), read the climate card, pack the bag. Modest clothing only (no shorts, no swimwear).
// Climate: rounded long-term monthly averages (°C day high / night low); rain = rainy season or many rainy days; snow = snow is common.
const packtrip_t=(en,uz,ru,ar)=>L4({en,uz,ru,ar});
const packtrip_la=a=>packtrip_t(a[0],a[1],a[2],a[3]);
const packtrip_M=[['January','yanvar','январь','يناير'],['February','fevral','февраль','فبراير'],['March','mart','март','مارس'],['April','aprel','апрель','أبريل'],['May','may','май','مايو'],['June','iyun','июнь','يونيو'],['July','iyul','июль','يوليو'],['August','avgust','август','أغسطس'],['September','sentabr','сентябрь','سبتمبر'],['October','oktabr','октябрь','أكتوبر'],['November','noyabr','ноябрь','نوفمبر'],['December','dekabr','декабрь','ديسمبر']];
const packtrip_C={tashkent:['Tashkent','Toshkent','Ташкент','طشقند'],samarkand:['Samarkand','Samarqand','Самарканд','سمرقند'],makkah:['Makkah','Makka','Мекка','مكة المكرمة'],madinah:['Madinah','Madina','Медина','المدينة المنورة'],
 jakarta:['Jakarta','Jakarta','Джакарта','جاكرتا'],istanbul:['Istanbul','Istanbul','Стамбул','إسطنبول'],kl:['Kuala Lumpur','Kuala-Lumpur','Куала-Лумпур','كوالالمبور'],cairo:['Cairo','Qohira','Каир','القاهرة'],london:['London','London','Лондон','لندن'],
 moscow:['Moscow','Moskva','Москва','موسكو'],newyork:['New York','Nyu-York','Нью-Йорк','نيويورك'],mumbai:['Mumbai','Mumbay','Мумбаи','مومباي'],dubai:['Dubai','Dubay','Дубай','دبي'],almaty:['Almaty','Olmaota','Алматы','ألماتي']};
// [city, month 0-11, high, low, rain, snow, tier]
const packtrip_TR=[['tashkent',0,6,-3,0,1,0],['tashkent',6,36,20,0,0,0],['makkah',7,43,30,0,0,0],['moscow',0,-4,-10,0,1,0],['jakarta',0,30,24,1,0,0],['dubai',6,41,31,0,0,0],
 ['istanbul',0,9,3,1,0,1],['london',10,11,5,1,0,1],['cairo',6,35,22,0,0,1],['mumbai',6,30,25,1,0,1],['newyork',0,4,-3,0,1,1],['almaty',0,-1,-9,0,1,1],['kl',10,32,24,1,0,1],
 ['tashkent',3,22,9,1,0,2],['madinah',0,24,11,0,0,2],['cairo',0,19,9,0,0,2],['samarkand',9,22,7,0,0,2],['jakarta',7,32,24,0,0,2],['makkah',0,31,19,0,0,2],['istanbul',6,29,21,0,0,2]];
// items: need(h,l,r,s) / bad(h,l,r,s); everything else is "fine either way"
const packtrip_I={
 coat:{n:['Warm coat','Issiq palto','Тёплое пальто','معطف دافئ'],why:['It is cold: a warm coat keeps you cosy.','Havo sovuq: issiq palto isitib turadi.','Холодно: тёплое пальто согреет.','الجو بارد: المعطف الدافئ يدفئك.'],need:(h)=>h<=10,bad:(h)=>h>=22,cold:1,
  d:'<path d="M22 8l10 6 10-6 10 8-4 10-4-2v34H20V24l-4 2-4-10z" fill="#7A5634"/><path d="M32 14v44" stroke="#5A3A1E" stroke-width="2"/><circle cx="36" cy="26" r="1.8" fill="#E9C46A"/><circle cx="36" cy="36" r="1.8" fill="#E9C46A"/><circle cx="36" cy="46" r="1.8" fill="#E9C46A"/>'},
 hat:{n:['Wool hat','Jun shapka','Шерстяная шапка','قبعة صوفية'],why:['A warm hat: you lose a lot of heat from your head in freezing weather.','Issiq shapka: ayozda bosh orqali koʻp issiqlik yoʻqoladi.','Тёплая шапка: в мороз через голову уходит много тепла.','قبعة دافئة: يفقد الرأس حرارة كثيرة في البرد القارس.'],need:(h,l,r,s)=>h<=5||s,bad:(h)=>h>=22,cold:1,
  d:'<path d="M14 40a18 18 0 0 1 36 0z" fill="#D2553F"/><rect x="12" y="38" width="40" height="10" rx="4" fill="#B23A2A"/><circle cx="32" cy="18" r="6" fill="#F3E3B8"/>'},
 gloves:{n:['Gloves','Qoʻlqop','Варежки','قفازات'],why:['Gloves: below freezing, fingers get cold fast.','Qoʻlqop: sovuqda barmoqlar tez muzlaydi.','Варежки: в мороз пальцы быстро мёрзнут.','القفازات: تبرد الأصابع بسرعة تحت الصفر.'],need:(h,l)=>l<=-2,bad:(h)=>h>=20,cold:1,
  d:'<path d="M22 54V30c0-8 4-14 11-14s11 6 11 14v24z" fill="#5B8BD0"/><path d="M22 38c-6-2-9-8-5-12 3-2 6 0 6 4" fill="#5B8BD0"/><rect x="20" y="50" width="26" height="8" rx="3" fill="#3E6CB0"/>'},
 scarf:{n:['Scarf','Sharf','Шарф','وشاح'],why:['A scarf for frosty days and nights.','Ayozli kun va tunlar uchun sharf.','Шарф для морозных дней и ночей.','وشاح للأيام والليالي الباردة جدًا.'],need:(h,l)=>l<=0,bad:(h)=>h>=24,cold:1,
  d:'<path d="M12 18c10 6 30 6 40 0v10c-10 6-30 6-40 0z" fill="#6FA67A"/><path d="M36 28h10v28H36z" fill="#6FA67A"/><path d="M36 50h10M36 54h10" stroke="#4E8B3A" stroke-width="2"/>'},
 boots:{n:['Snow boots','Qishki etik','Зимние сапоги','حذاء الثلج'],why:['Warm boots for snow and ice.','Qor va muz uchun issiq etik.','Тёплые сапоги для снега и льда.','حذاء دافئ للثلج والجليد.'],need:(h,l,r,s)=>!!s,bad:(h)=>h>=24,cold:1,
  d:'<path d="M18 8h16v34l16 6v8H14V50l4-2z" fill="#6B4A2F"/><rect x="14" y="54" width="36" height="5" fill="#3B2A1A"/><path d="M18 14h16" stroke="#E9DCC3" stroke-width="4"/>'},
 socks:{n:['Thick wool socks','Qalin jun paypoq','Толстые шерстяные носки','جوارب صوفية سميكة'],why:['Thick wool socks keep your feet warm on freezing days.','Qalin jun paypoq ayozli kunlarda oyoqni isitadi.','Толстые шерстяные носки греют ноги в мороз.','الجوارب الصوفية السميكة تدفئ القدمين في الأيام المتجمدة.'],need:(h)=>h<=3,bad:(h)=>h>=24,cold:1,
  d:'<path d="M22 6h14v30l12 8c4 3 3 12-4 12H26c-4 0-6-3-6-6V6z" fill="#9C8F80"/><path d="M22 12h14M22 16h14" stroke="#7D7166" stroke-width="2"/>'},
 sweater:{n:['Sweater','Sviter','Свитер','كنزة صوفية'],why:['A sweater for cool days.','Salqin kunlar uchun sviter.','Свитер для прохладных дней.','كنزة للأيام الباردة.'],need:(h,l)=>h<=16||l<=10,bad:(h)=>h>=28,cold:1,
  d:'<path d="M20 10h24l12 8-4 12-6-3v29H18V27l-6 3-4-12z" fill="#C98A4B"/><path d="M26 10c2 4 10 4 12 0" stroke="#A86E3A" stroke-width="3" fill="none"/><path d="M18 46h28M18 50h28" stroke="#A86E3A" stroke-width="2"/>'},
 jacket:{n:['Light jacket','Yengil kurtka','Лёгкая куртка','سترة خفيفة'],why:['A light jacket for cool mornings and evenings.','Salqin ertalab va kechqurunlar uchun yengil kurtka.','Лёгкая куртка для прохладных утра и вечера.','سترة خفيفة للصباح والمساء الباردين.'],need:(h,l)=>(h>16&&h<=24)||(l<=12&&h<=26&&h>10),bad:(h,l)=>h>=30&&l>=20,cold:1,
  d:'<path d="M20 10h24l12 8-4 12-6-3v29H18V27l-6 3-4-12z" fill="#7FA9C9"/><path d="M32 12v44" stroke="#4A6E8C" stroke-width="2"/><path d="M26 10l6 6 6-6" stroke="#4A6E8C" stroke-width="2" fill="none"/><rect x="21" y="38" width="7" height="5" rx="1" fill="#6390B4"/><rect x="36" y="38" width="7" height="5" rx="1" fill="#6390B4"/>'},
 umbrella:{s:'☂',n:['Umbrella','Soyabon','Зонт','مظلة'],why:['An umbrella: it rains on many days this month.','Soyabon: bu oyda koʻp kun yomgʻir yogʻadi.','Зонт: в этом месяце часто идут дожди.','مظلة: تمطر أيامًا كثيرة في هذا الشهر.'],need:(h,l,r)=>!!r,bad:()=>false},
 raincoat:{n:['Raincoat','Yomgʻirpoʻsh','Дождевик','معطف مطر'],why:['A raincoat keeps you dry in cool rain.','Yomgʻirpoʻsh salqin yomgʻirda quruq saqlaydi.','Дождевик спасёт от прохладного дождя.','معطف المطر يُبقيك جافًا في المطر البارد.'],need:(h,l,r)=>r&&h<=26,bad:()=>false,
  d:'<path d="M24 6c4-3 12-3 16 0l2 8 12 6-4 12-6-3v29H20V29l-6 3-4-12 12-6z" fill="#F2C230"/><path d="M27 10c2 5 8 5 10 0" stroke="#C99A10" stroke-width="2" fill="none"/><path d="M32 16v40" stroke="#C99A10" stroke-width="2"/>'},
 sunhat:{n:['Sun hat','Quyosh shlyapasi','Панама от солнца','قبعة الشمس'],why:['A sun hat shades your head from strong sun.','Shlyapa boshni kuchli quyoshdan soya qiladi.','Панама защищает голову от сильного солнца.','قبعة الشمس تظلّل رأسك من الشمس القوية.'],need:(h,l,r)=>h>=28&&!r,bad:(h)=>h<=10,hot:1,
  d:'<ellipse cx="32" cy="40" rx="28" ry="8" fill="#E9C46A"/><path d="M18 40c0-12 6-18 14-18s14 6 14 18z" fill="#D9B45A"/><path d="M18 36h28" stroke="#C2703D" stroke-width="3"/>'},
 glasses:{n:['Sunglasses','Quyosh koʻzoynagi','Солнечные очки','نظارة شمسية'],why:['Sunglasses protect your eyes from bright sun.','Quyosh koʻzoynagi koʻzni yorqin quyoshdan himoya qiladi.','Солнечные очки защищают глаза от яркого солнца.','النظارة الشمسية تحمي عينيك من الشمس الساطعة.'],need:(h,l,r)=>h>=24&&!r,bad:()=>false,hot:1,
  d:'<path d="M6 26h52" stroke="#333" stroke-width="3"/><path d="M8 26h20v6c0 6-4 10-10 10S8 38 8 32z" fill="#2F3640"/><path d="M36 26h20v6c0 6-4 10-10 10s-10-4-10-10z" fill="#2F3640"/>'},
 cream:{n:['Sunscreen','Quyoshdan himoya kremi','Солнцезащитный крем','واقي الشمس'],why:['Sunscreen protects your skin in strong sun.','Krem terini kuchli quyoshdan himoya qiladi.','Крем защищает кожу от сильного солнца.','واقي الشمس يحمي بشرتك من الشمس القوية.'],need:(h,l,r)=>h>=30&&!r,bad:()=>false,hot:1,
  d:'<path d="M22 8h20l-2 40H24z" fill="#F6F1E3" stroke="#D2B48C" stroke-width="2"/><rect x="26" y="48" width="12" height="10" rx="2" fill="#F2B233"/><circle cx="32" cy="24" r="6" fill="#F5C842"/>'},
 water:{n:['Water bottle','Suv idishi','Бутылка воды','قارورة ماء'],why:['A water bottle: in great heat you must drink often.','Suv idishi: qattiq issiqda tez-tez suv ichish kerak.','Бутылка воды: в сильную жару надо часто пить.','قارورة ماء: في الحر الشديد يجب أن تشرب كثيرًا.'],need:(h)=>h>=33,bad:()=>false,hot:1,
  d:'<rect x="22" y="14" width="20" height="44" rx="6" fill="#7FB8E8"/><rect x="26" y="6" width="12" height="9" rx="2" fill="#5B8BD0"/><path d="M22 30h20" stroke="#fff" stroke-width="2" opacity=".6"/>'},
 cotton:{n:['Light, loose long-sleeved clothes','Yengil, keng, uzun yengli kiyim','Лёгкая свободная одежда с длинным рукавом','ملابس خفيفة فضفاضة بأكمام طويلة'],why:['Light, loose cotton clothes with long sleeves keep you cool and covered.','Yengil, keng, uzun yengli paxta kiyim salqin saqlaydi va badanni yopib turadi.','Лёгкая свободная хлопковая одежда с длинным рукавом и охлаждает, и закрывает тело.','الملابس القطنية الخفيفة الفضفاضة ذات الأكمام الطويلة تُبقيك باردًا ومستورًا.'],need:(h)=>h>=27,bad:(h)=>h<=10,hot:1,
  d:'<path d="M22 6h20l14 10-4 10-6-3v35H18V23l-6 3-4-10z" fill="#F4F1EA" stroke="#C9C2B4" stroke-width="2"/><path d="M28 6c1 4 7 4 8 0" stroke="#C9C2B4" stroke-width="2" fill="none"/>'},
 sandals:{n:['Sandals','Sandal','Сандалии','صنادل'],why:['Sandals are comfy on hot, dry days.','Issiq, quruq kunlarda sandal qulay.','В жаркие сухие дни удобно в сандалиях.','الصنادل مريحة في الأيام الحارة الجافة.'],need:()=>false,bad:(h,l,r,s)=>h<=14||s,hot:1,
  d:'<ellipse cx="22" cy="40" rx="9" ry="18" fill="#C98A4B"/><ellipse cx="44" cy="40" rx="9" ry="18" fill="#C98A4B"/><path d="M14 34h16M36 34h16" stroke="#7A5634" stroke-width="4"/>'}};
const packtrip_img=(k)=>{const it=packtrip_I[k];return it.s?pic(it.s,'ptpic'):`<svg viewBox="0 0 64 64" class="ptsvg" aria-hidden="true">${it.d}</svg>`};
const packtrip_F=c=>Math.round(c*9/5+32);
G('packtrip',{title:'Pack for the Trip',subj:'Geography',ages:[6,10],
 desc:'Choose a trip, read the weather for that city and month, and pack the right (modest) clothes and things.',
 t4:{en:'Pack for the Trip',uz:'Safarga yigʻin',ru:'Собери чемодан',ar:'جهّز حقيبة السفر'},
 d4:{en:'Choose a trip, read the weather for that city and month, and pack the right (modest) clothes and things.',uz:'Safarni tanlang, shu shahar va oy obi-havosini oʻqing, toʻgʻri (odobli) kiyim va narsalarni joylang.',ru:'Выбери поездку, узнай погоду в этом городе в этом месяце и собери подходящую (скромную) одежду и вещи.',ar:'اختر رحلة، واقرأ طقس تلك المدينة في ذلك الشهر، وضع في الحقيبة الملابس (المحتشمة) والأشياء المناسبة.'},
 run(ctx){
 css('ptcss',`.ptw{max-width:820px;margin:0 auto}.ptsvg,.ptw .pic.ptpic{width:100%;height:100%;display:block;object-fit:contain}.ptcard .pic.ic{width:40px;height:40px}
 .pttix{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-top:10px}.pttik{min-height:110px;border-radius:18px;border:2px dashed #C9B38A;background:#FBF5E8;padding:12px;text-align:start;display:flex;flex-direction:column;gap:4px;font-weight:800;color:#3A3226}
 .pttik b{font-size:22px}.pttik span{font-size:15px;color:#8C7A62}
 .ptcard{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;padding:12px 14px;border-radius:18px;background:var(--soft);border:1px solid var(--line)}.ptcard .big{font-size:22px;font-weight:900}.ptcard .ic{width:40px;height:40px;display:inline-block;vertical-align:middle}
 .ptgrid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:14px;margin-top:12px}@media(max-width:640px){.ptgrid{grid-template-columns:minmax(0,1fr)}}
 .ptshelf{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px;align-content:start}.ptit{min-height:92px;border-radius:16px;border:2px solid var(--line);background:var(--card);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:6px;font-size:12.5px;font-weight:800;line-height:1.15;text-align:center;touch-action:none;user-select:none;-webkit-user-select:none}
 .ptit .im{width:48px;height:48px}.ptit.in{opacity:.35}.ptit.drag{position:relative;z-index:9;box-shadow:0 14px 26px rgb(0 0 0/.2);transition:none}.ptit.ok{border-color:var(--ok);background:var(--okbg)}.ptit.no{border-color:var(--bad);background:var(--badbg)}
 .ptbag{min-height:240px;border-radius:24px;border:3px dashed #8C5A2B;background:linear-gradient(#E9D3B0,#DDBF91);padding:34px 10px 12px;position:relative;display:flex;flex-wrap:wrap;gap:8px;align-content:flex-start;justify-content:center}
 .ptbag::before{content:"";position:absolute;top:-14px;left:50%;width:70px;height:22px;margin-left:-35px;border:5px solid #8C5A2B;border-bottom:none;border-radius:14px 14px 0 0}
 .ptbag.hot{border-style:solid;border-color:var(--pri)}.ptbag .ptit{min-height:76px;width:84px}.ptbag .lab{position:absolute;top:8px;left:12px;right:12px;font-weight:900;color:#5A3A1E;font-size:14px;text-align:center}
 .ptwhy{margin:12px 0 0;padding-inline-start:20px}.ptwhy li{margin:4px 0}`);
 const p=ctx.p,lang=curLang(),T=packtrip_t,la=packtrip_la,tr=tier(ctx,3),pre=isPreReader(p),age=p.age!=null?+p.age:8;
 const talk=s=>{if(pre||age<=7)say(s,lang)};
 const nReq=[3,4,5][tr],nBad=[3,3,4][tr],nOk=[0,1,2][tr];
 const tripName=t=>T(`${la(packtrip_C[t[0]])} in ${la(packtrip_M[t[1]])}`,`${la(packtrip_C[t[0]])}, ${la(packtrip_M[t[1]])}`,`${la(packtrip_C[t[0]])}, ${la(packtrip_M[t[1]])}`,`${la(packtrip_C[t[0]])} في ${la(packtrip_M[t[1]])}`);
 const deg=c=>`${c<0?'−'+(-c):c} °C (${packtrip_F(c)} °F)`;
 const wx=t=>{const[,,h,l,r,s]=t;return T(`About ${deg(h)} in the day and ${deg(l)} at night.${r?' It rains on many days.':' Mostly dry.'}${s?' Snow is common.':''}`,
  `Kunduzi taxminan ${deg(h)}, kechasi ${deg(l)}.${r?' Koʻp kun yomgʻir yogʻadi.':' Asosan quruq.'}${s?' Koʻpincha qor yogʻadi.':''}`,
  `Днём около ${deg(h)}, ночью ${deg(l)}.${r?' Часто идут дожди.':' В основном сухо.'}${s?' Часто бывает снег.':''}`,
  `نحو ${deg(h)} نهارًا و${deg(l)} ليلًا.${r?' تمطر أيامًا كثيرة.':' جاف في الغالب.'}${s?' الثلج شائع.':''}`)};
 const icons=t=>{const[,,h,,r,s]=t;return `${h>=28?pic('☀','ic'):h<=10?'':pic('☁','ic')}${r?pic('💧','ic'):''}${s?`<svg class="ic" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6v52M10 19l44 26M54 19L10 45" stroke="#7FB8E8" stroke-width="5" stroke-linecap="round"/></svg>`:''}`};
 const pool=packtrip_TR.filter(t=>t[6]<=tr);
 const nextTrips=()=>{p.ptQ=(p.ptQ||[]).filter(i=>packtrip_TR[i]&&packtrip_TR[i][6]<=tr);if(p.ptQ.length<3)p.ptQ=p.ptQ.concat(shuffle(pool.map(t=>packtrip_TR.indexOf(t)).filter(i=>!p.ptQ.includes(i))));const out=p.ptQ.slice(0,3);return out};
 function tickets(){const ids=nextTrips(),q=T('Where shall we go? Pick a ticket.','Qayerga boramiz? Chiptani tanlang.','Куда поедем? Выбери билет.','إلى أين نذهب؟ اختر تذكرة.');
  ctx.el.innerHTML=`<div class="ptw"><p class="prompt">${esc(q)} ${sayBtn(q,lang,T('Listen','Tinglash','Слушать','استمع'))}</p>
  <p class="hint">${esc(T('Read the weather, then pack only what you need. Everything must be modest and right for the weather.','Obi-havoni oʻqing, keyin faqat keraklisini joylang. Hammasi odobli va obi-havoga mos boʻlsin.','Узнай погоду и положи только нужное. Всё должно быть скромным и подходить к погоде.','اقرأ الطقس ثم ضع ما تحتاجه فقط. يجب أن يكون كل شيء محتشمًا ومناسبًا للطقس.'))}</p>
  <div class="pttix">${ids.map(i=>{const t=packtrip_TR[i];return `<button class="pttik" data-t="${i}"><span>✈ ${esc(T('Ticket','Chipta','Билет','تذكرة'))}</span><b>${esc(la(packtrip_C[t[0]]))}</b><span>${esc(la(packtrip_M[t[1]]))}</span></button>`}).join('')}</div></div>`;
  $$('[data-t]',ctx.el).forEach(b=>b.onclick=()=>{sfx('tap');const i=+b.dataset.t;p.ptQ=(p.ptQ||[]).filter(x=>x!==i);save();pack(packtrip_TR[i])});talk(q)}
 function pack(t){const[,,h,l,r,s]=t,K=Object.keys(packtrip_I),need=K.filter(k=>packtrip_I[k].need(h,l,r,s)),bad=K.filter(k=>packtrip_I[k].bad(h,l,r,s)),fine=K.filter(k=>!need.includes(k)&&!bad.includes(k));
  const req=shuffle(need).slice(0,nReq),offer=shuffle([...req,...shuffle(bad).slice(0,nBad),...shuffle(fine).slice(0,nOk)]);
  const inBag=new Set;let checks=0,marks=null;
  const q=T(`Pack for ${tripName(t)}.`,`${tripName(t)} safari uchun yigʻining.`,`Собери вещи: ${tripName(t)}.`,`جهّز الحقيبة: ${tripName(t)}.`);
  function draw(){const shelf=offer.filter(k=>!inBag.has(k));
   ctx.el.innerHTML=`<div class="ptw"><p class="prompt">${esc(q)} ${sayBtn(q+' '+wx(t),lang,T('Listen','Tinglash','Слушать','استمع'))}</p>
   <div class="ptcard"><span class="big">${esc(tripName(t))}</span>${tr<2?`<span>${icons(t)}</span>`:''}<span${langAttr()}>${esc(wx(t))}</span></div>
   <p class="hint" style="margin-bottom:0">${esc(T('Tap or drag things into the suitcase. Tap again to take them out.','Narsalarni chamadonga bosing yoki suring. Chiqarish uchun yana bosing.','Нажми или перетащи вещи в чемодан. Нажми ещё раз, чтобы вынуть.','اضغط على الأشياء أو اسحبها إلى الحقيبة. اضغط مرة أخرى لإخراجها.'))}</p>
   <div class="ptgrid"><div class="ptshelf">${shelf.map(k=>item(k)).join('')||`<p class="muted">${esc(T('Shelf is empty.','Javon boʻsh.','Полка пуста.','الرف فارغ.'))}</p>`}</div>
   <div><div class="ptbag" id="ptbag"><span class="lab">${esc(T('Suitcase','Chamadon','Чемодан','الحقيبة'))} · ${inBag.size}</span>${[...inBag].map(k=>item(k,true)).join('')}</div>
   <div class="row" style="justify-content:center;margin-top:10px"><button class="btn pri" id="ptck" ${inBag.size?'':'disabled'}>${esc(T('Ready to go!','Tayyor!','Готово, едем!','جاهز للسفر!'))}</button></div><div class="fb" id="ptfb" aria-live="polite"></div></div></div></div>`;
   $$('.ptit',ctx.el).forEach(el=>bind(el));$('#ptck',ctx.el).onclick=check;
   if(marks){const f=$('#ptfb',ctx.el);f.className='fb bad';f.textContent=marks}}
  function item(k,inside){const st=marks&&inside&&bad.includes(k)?'no':'';return `<button class="ptit ${st}" data-k="${k}" aria-label="${esc(la(packtrip_I[k].n))}${inside?' ✓':''}"><span class="im">${packtrip_img(k)}</span><span>${esc(la(packtrip_I[k].n))}</span></button>`}
  function toggle(k){if(inBag.has(k))inBag.delete(k);else{inBag.add(k);talk(la(packtrip_I[k].n))}sfx('pop');marks=null;draw()}
  function bind(el){const k=el.dataset.k;el.onclick=e=>{if(e.detail===0)toggle(k)};el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);const x0=e.clientX,y0=e.clientY;let moved=false;const bag=$('#ptbag',ctx.el);
   el.onpointermove=ev=>{const dx=ev.clientX-x0,dy=ev.clientY-y0;if(!moved&&Math.abs(dx)+Math.abs(dy)<8)return;moved=true;el.classList.add('drag');el.style.transform=`translate(${dx}px,${dy}px)`;
    const r=bag.getBoundingClientRect();bag.classList.toggle('hot',ev.clientX>=r.left&&ev.clientX<=r.right&&ev.clientY>=r.top&&ev.clientY<=r.bottom)};
   el.onpointerup=el.onpointercancel=ev=>{el.onpointermove=el.onpointerup=el.onpointercancel=null;el.classList.remove('drag');el.style.transform='';const hot=bag.classList.contains('hot');bag.classList.remove('hot');
    if(!moved){toggle(k);return}const r=bag.getBoundingClientRect(),overBag=ev.clientX>=r.left&&ev.clientX<=r.right&&ev.clientY>=r.top&&ev.clientY<=r.bottom;
    if(overBag!==inBag.has(k))toggle(k)}}}
  function check(){checks++;const wrong=[...inBag].filter(k=>bad.includes(k)),miss=req.filter(k=>!inBag.has(k));
   if(!wrong.length&&!miss.length){sfx('good');done(checks===1);return}
   if(!pre&&!ctx.gentle)sfx('bad');else sfx('tap');
   marks=[wrong.length?T(`${wrong.length} thing(s) in the suitcase don’t fit this weather.`,`Chamadondagi ${wrong.length} ta narsa bu obi-havoga mos emas.`,`${wrong.length} вещ. в чемодане не подходят к этой погоде.`,`${wrong.length} من الأشياء في الحقيبة لا تناسب هذا الطقس.`):'',
    miss.length?T(`You still need ${miss.length} more thing(s) from the shelf.`,`Javondan yana ${miss.length} ta narsa kerak.`,`С полки нужно взять ещё ${miss.length}.`,`ما زلت تحتاج ${miss.length} من الرف.`):''].filter(Boolean).join(' ');
   draw();talk(marks)}
  function done(first){const packed=[...inBag];
   const lines=packed.map(k=>`<li><b>${esc(la(packtrip_I[k].n))}</b> — ${esc(la(packtrip_I[k].why))}</li>`).join('');
   const notB=offer.filter(k=>bad.includes(k)).map(k=>la(packtrip_I[k].n));
   ctx.el.innerHTML=`<div class="ptw"><h2>${esc(T('Climate card','Iqlim kartasi','Карточка климата','بطاقة المناخ'))}: ${esc(tripName(t))}</h2><div class="ptcard"><span>${icons(t)}</span><span${langAttr()}>${esc(wx(t))}</span></div>
   <ul class="ptwhy"${langAttr()}>${lines}</ul>${notB.length?`<p class="hint">${esc(T('Left at home: ','Uyda qoldi: ','Остались дома: ','بقيت في البيت: '))}${esc(notB.join(', '))} — ${esc(h>=24?T('too warm for them.','ular uchun juda issiq.','для них слишком тепло.','الجو حار عليها.'):T('not right for this weather.','bu obi-havoga mos emas.','не подходят для этой погоды.','لا تناسب هذا الطقس.'))}</p>`:''}</div>`;
   setTimeout(()=>{if(ctx.el.isConnected)ctx.win(T('All packed! Have a safe trip.','Hammasi joylandi! Oq yoʻl!','Всё собрано! Счастливого пути!','كل شيء جاهز! رحلة سالمة.'),first,tickets,'weather and climate')},900)}
  draw();talk(q+' '+wx(t))}
 tickets();
}});
