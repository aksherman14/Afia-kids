// ---------- What Happens Next? (Little ones, 3–6): put 3–4 picture cards in order ----------
// Pictures: closed-eye stickers from ART plus small drawn SVG scenes (objects only, no people, no faces). Crescents are drawn horns up.
// The Wudu set is a separate GUIDED mode (tap the cards in the common order, hear each step) — never graded, no stars,
// whole-head wipe, "the way we usually do it", per FINAL-islamic-compliance.md B (Fiqh / Little-ones).
const WN_SOIL='<path d="M8 86q42-16 84 0v8H8z" fill="#8A5A34"/><path d="M8 86q42-16 84 0" fill="none" stroke="#6E4527" stroke-width="2"/>';
const WN_LEAF=(x,y,r,s=1)=>`<path d="M${x} ${y}q${12*s} ${-14} ${24*s} ${-4}q${-10*s} ${12} ${-24*s} 4z" fill="#5FA052" stroke="#3F7346" stroke-width="1.5" transform="rotate(${r} ${x} ${y})"/>`;
const WN_SVG={
 seed:`${WN_SOIL}<ellipse cx="50" cy="74" rx="9" ry="6" fill="#C08A4A" stroke="#7A5128" stroke-width="2"/><path d="M44 74q6-3 12 0" stroke="#7A5128" stroke-width="1.5" fill="none"/>`,
 sprout:`${WN_SOIL}<path d="M50 82V58" stroke="#3F7346" stroke-width="4" stroke-linecap="round"/>${WN_LEAF(50,60,-20,1)}${WN_LEAF(50,62,20,-1)}`,
 plant:`${WN_SOIL}<path d="M50 82V30" stroke="#3F7346" stroke-width="5" stroke-linecap="round"/>${WN_LEAF(50,70,-15,1)}${WN_LEAF(50,62,15,-1)}${WN_LEAF(50,50,-25,1)}${WN_LEAF(50,42,25,-1)}${WN_LEAF(50,32,-30,1)}`,
 sunrise:'<defs><linearGradient id="wnsr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CC3E8"/><stop offset="1" stop-color="#F8C6A8"/></linearGradient></defs><rect width="100" height="100" rx="10" fill="url(#wnsr)"/><circle cx="50" cy="70" r="16" fill="#F7B733"/><path d="M50 44v-8M30 52l-6-5M70 52l6-5" stroke="#F7B733" stroke-width="4" stroke-linecap="round"/><path d="M0 70q50-12 100 0v30H0z" fill="#7BAF5F"/>',
 noon:'<rect width="100" height="100" rx="10" fill="#7DB8EA"/><circle cx="50" cy="32" r="15" fill="#F7C83A"/><g stroke="#F7C83A" stroke-width="4" stroke-linecap="round"><path d="M50 8v6M50 50v6M26 32h6M68 32h6M33 15l4 4M63 45l4 4M67 15l-4 4M37 45l-4 4"/></g><path d="M0 76q50-10 100 0v24H0z" fill="#6FAE58"/>',
 sunset:'<defs><linearGradient id="wnss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7C5BA6"/><stop offset=".6" stop-color="#F08A4B"/><stop offset="1" stop-color="#F7C26B"/></linearGradient></defs><rect width="100" height="100" rx="10" fill="url(#wnss)"/><circle cx="68" cy="74" r="14" fill="#F45D2C"/><path d="M0 76q50-8 100 0v24H0z" fill="#5C7A44"/>',
 night:'<rect width="100" height="100" rx="10" fill="#1E2A4A"/><path d="M32 30a18 18 0 0 0 36 0a17 15 0 0 1-36 0z" fill="#F3E3A2"/><g fill="#F3E3A2"><circle cx="18" cy="22" r="2"/><circle cx="82" cy="18" r="2.4"/><circle cx="78" cy="48" r="1.6"/><circle cx="22" cy="56" r="1.8"/><circle cx="56" cy="62" r="1.4"/></g><path d="M0 80q50-8 100 0v20H0z" fill="#2E3B2C"/>',
 wheat:'<path d="M50 94V30" stroke="#B88A2E" stroke-width="3"/>'+[0,1,2,3,4].map(i=>`<ellipse cx="44" cy="${36+i*9}" rx="5" ry="8" fill="#E2B64C" transform="rotate(-30 44 ${36+i*9})"/><ellipse cx="56" cy="${36+i*9}" rx="5" ry="8" fill="#E2B64C" transform="rotate(30 56 ${36+i*9})"/>`).join('')+'<ellipse cx="50" cy="26" rx="5" ry="9" fill="#E2B64C"/>',
 flour:'<path d="M28 36q22-10 44 0l6 50q-28 8-56 0z" fill="#EFE6D2" stroke="#B9A47A" stroke-width="2.5"/><path d="M34 30q16 8 32 0l-4 8q-12 4-24 0z" fill="#D9CBA8" stroke="#B9A47A" stroke-width="2"/><path d="M40 60h20M42 68h16" stroke="#D2BE92" stroke-width="3" stroke-linecap="round"/><ellipse cx="50" cy="90" rx="34" ry="4" fill="#fff" opacity=".9"/>',
 dough:'<path d="M14 62h72q-4 28-36 28t-36-28z" fill="#9C7B45"/><ellipse cx="50" cy="56" rx="28" ry="16" fill="#F4E1BC" stroke="#CFAE77" stroke-width="2"/><path d="M38 52q6-4 12 0" stroke="#CFAE77" stroke-width="2" fill="none"/>',
 brush:'<path d="M30 52h40l-5 40H35z" fill="#8DC3E8" stroke="#4F86AD" stroke-width="2"/><path d="M44 54l18-44" stroke="#E0675A" stroke-width="6" stroke-linecap="round"/><path d="M58 14l10 4M60 10l10 4" stroke="#fff" stroke-width="3"/><path d="M56 12l12 5" stroke="#9FD6F2" stroke-width="8" stroke-linecap="round" opacity=".7"/>',
 pajamas:'<path d="M30 20l-18 14 8 12 10-6v48h40V40l10 6 8-12-18-14q-10 8-20 0z" fill="#8FA8D8" stroke="#5670A8" stroke-width="2.5"/><g fill="#F3E3A2"><circle cx="42" cy="48" r="2.5"/><circle cx="58" cy="62" r="2.5"/><circle cx="44" cy="76" r="2.5"/><circle cx="60" cy="40" r="2"/></g>',
 bed:'<rect x="56" y="10" width="34" height="30" rx="4" fill="#1E2A4A" stroke="#9C7B45" stroke-width="3"/><path d="M66 22a7 7 0 0 0 14 0a7 6 0 0 1-14 0z" fill="#F3E3A2"/><path d="M10 50v40M90 64v26" stroke="#9C7B45" stroke-width="6" stroke-linecap="round"/><rect x="10" y="66" width="80" height="16" rx="4" fill="#C9A86A"/><rect x="14" y="56" width="22" height="12" rx="6" fill="#fff" stroke="#DDD" stroke-width="2"/><path d="M34 60h52q4 0 4 6H34z" fill="#7FB38A"/>',
 crack:'<ellipse cx="50" cy="56" rx="26" ry="34" fill="#FFF6E5" stroke="#D9C4A0" stroke-width="2.5"/><path d="M26 50l8 6 7-8 8 8 7-8 8 8 7-6 4 4" fill="none" stroke="#8A6A3A" stroke-width="3" stroke-linejoin="round"/>',
 bite:'<path d="M50 30c-14-10-36-4-36 22 0 22 16 40 36 36 20 4 36-14 36-36 0-26-22-32-36-22z" fill="#D9473A"/><circle cx="84" cy="52" r="12" fill="#FFFBF2"/><circle cx="78" cy="42" r="6" fill="#FFFBF2"/><path d="M50 30q2-12 10-18" stroke="#6B4A2A" stroke-width="3" fill="none"/>'+WN_LEAF(56,20,-20,1),
 core:'<path d="M50 30q-14 2-14 10t8 10q-6 8-6 18t12 16h0q12-6 12-16t-6-18q8-2 8-10t-14-10z" fill="#F4E6B8" stroke="#D9473A" stroke-width="4"/><path d="M50 30q2-12 10-18" stroke="#6B4A2A" stroke-width="3" fill="none"/><ellipse cx="46" cy="56" rx="2" ry="3.5" fill="#5A3A1E"/><ellipse cx="54" cy="58" rx="2" ry="3.5" fill="#5A3A1E"/>',
 ice:'<rect x="24" y="30" width="52" height="52" rx="8" fill="#CDEBFA" stroke="#7CB7DA" stroke-width="3"/><path d="M34 40h14M34 48h8" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
 melt:'<path d="M28 48q0-8 8-8h28q8 0 8 8v22q0 8-8 8H36q-8 0-8-8z" fill="#CDEBFA" stroke="#7CB7DA" stroke-width="3"/><ellipse cx="50" cy="84" rx="34" ry="6" fill="#9FD3F0"/><path d="M38 48h10" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M74 58q4 6 0 9q-4-3 0-9z" fill="#7CB7DA"/>',
 puddle:'<ellipse cx="50" cy="72" rx="40" ry="12" fill="#9FD3F0" stroke="#7CB7DA" stroke-width="2.5"/><ellipse cx="38" cy="69" rx="10" ry="2.5" fill="#fff" opacity=".7"/>',
 wall:'<g fill="#C8643C" stroke="#F3E5CF" stroke-width="2.5"><rect x="12" y="66" width="26" height="12"/><rect x="38" y="66" width="26" height="12"/><rect x="64" y="66" width="26" height="12"/><rect x="25" y="54" width="26" height="12"/><rect x="51" y="54" width="26" height="12"/><rect x="12" y="78" width="26" height="12"/><rect x="38" y="78" width="26" height="12"/><rect x="64" y="78" width="26" height="12"/></g>',
 halves:'<circle cx="32" cy="58" r="22" fill="#F39A1E"/><circle cx="32" cy="58" r="17" fill="#FFC864"/><circle cx="70" cy="58" r="22" fill="#F39A1E"/><circle cx="70" cy="58" r="17" fill="#FFC864"/><g stroke="#F39A1E" stroke-width="2">'+[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;return `<path d="M32 58l${(17*Math.cos(a)).toFixed(1)} ${(17*Math.sin(a)).toFixed(1)}M70 58l${(17*Math.cos(a)).toFixed(1)} ${(17*Math.sin(a)).toFixed(1)}"/>`}).join('')+'</g>',
 dirty:'<path d="M30 20l-18 14 8 12 10-6v48h40V40l10 6 8-12-18-14q-10 8-20 0z" fill="#F2F2F2" stroke="#AAA" stroke-width="2.5"/><g fill="#8A5A34" opacity=".75"><circle cx="40" cy="52" r="5"/><circle cx="60" cy="68" r="6"/><circle cx="46" cy="78" r="3.5"/><circle cx="62" cy="44" r="3"/></g>',
 basin:'<path d="M10 54h80q-6 34-40 34T10 54z" fill="#8DC3E8" stroke="#4F86AD" stroke-width="2.5"/><g fill="#fff" stroke="#BFE1F5" stroke-width="2"><circle cx="30" cy="48" r="9"/><circle cx="46" cy="42" r="11"/><circle cx="64" cy="46" r="9"/><circle cx="76" cy="38" r="6"/><circle cx="56" cy="30" r="5"/></g>',
 line:'<path d="M6 22q44 10 88 0" stroke="#8A6A3A" stroke-width="3" fill="none"/><path d="M34 28l-12 9 6 9 6-4v38h32V42l6 4 6-9-12-9q-8 6-16 0z" fill="#F2F2F2" stroke="#AAA" stroke-width="2.5"/><rect x="38" y="23" width="4" height="10" fill="#C9A86A"/><rect x="58" y="23" width="4" height="10" fill="#C9A86A"/><g fill="#9FD3F0"><path d="M30 86q3 5 0 7q-3-2 0-7z"/><path d="M70 88q3 5 0 7q-3-2 0-7z"/></g>',
 folded:'<rect x="20" y="62" width="60" height="16" rx="4" fill="#8FA8D8" stroke="#5670A8" stroke-width="2"/><rect x="22" y="46" width="56" height="16" rx="4" fill="#F2F2F2" stroke="#AAA" stroke-width="2"/><rect x="24" y="30" width="52" height="16" rx="4" fill="#E9B872" stroke="#B88A2E" stroke-width="2"/><path d="M40 30v16M60 30v16" stroke="#B88A2E" stroke-width="1.5"/>',
 wilted:`${WN_SOIL}<path d="M50 84V52q0-14 14-16" stroke="#7E8F4A" stroke-width="4" fill="none" stroke-linecap="round"/><g transform="rotate(120 64 40)"><circle cx="64" cy="40" r="5" fill="#C9A45A"/>${[0,1,2,3,4].map(i=>`<ellipse cx="64" cy="31" rx="4" ry="7" fill="#D8B8B0" transform="rotate(${i*72} 64 40)"/>`).join('')}</g><path d="M50 72q-10-2-14 6" stroke="#7E8F4A" stroke-width="3" fill="none"/>`,
 can:'<path d="M26 44h40v38q0 6-6 6H32q-6 0-6-6z" fill="#5FA0C8" stroke="#3B6F91" stroke-width="2.5"/><path d="M66 52l20-16" stroke="#3B6F91" stroke-width="6" stroke-linecap="round"/><path d="M30 44q16-16 32 0" stroke="#3B6F91" stroke-width="4" fill="none"/><g fill="#7DC4EE"><path d="M88 44q3 5 0 7q-3-2 0-7z"/><path d="M92 54q3 5 0 7q-3-2 0-7z"/><path d="M84 58q3 5 0 7q-3-2 0-7z"/></g>',
 b1:'<rect x="34" y="66" width="32" height="24" rx="3" fill="#E0675A"/>',
 b2:'<rect x="34" y="66" width="32" height="24" rx="3" fill="#E0675A"/><rect x="34" y="42" width="32" height="24" rx="3" fill="#F2B544"/>',
 b3:'<rect x="34" y="66" width="32" height="24" rx="3" fill="#E0675A"/><rect x="34" y="42" width="32" height="24" rx="3" fill="#F2B544"/><rect x="34" y="18" width="32" height="24" rx="3" fill="#5FA052"/>',
 bal1:'<path d="M50 66q-4 12 0 26" stroke="#888" stroke-width="2" fill="none"/><path d="M36 50q14-10 28 0q-2 10-10 14h-8q-8-4-10-14z" fill="#E0675A"/><path d="M40 52q10-4 20 0" stroke="#B94A3F" stroke-width="2" fill="none"/>',
 bal2:'<path d="M50 72q-4 10 0 22" stroke="#888" stroke-width="2" fill="none"/><ellipse cx="50" cy="52" rx="16" ry="20" fill="#E0675A"/><ellipse cx="44" cy="45" rx="3" ry="6" fill="#fff" opacity=".5"/>',
 bal3:'<path d="M50 78q-4 8 0 16" stroke="#888" stroke-width="2" fill="none"/><ellipse cx="50" cy="44" rx="28" ry="34" fill="#E0675A"/><ellipse cx="40" cy="32" rx="5" ry="9" fill="#fff" opacity=".5"/>',
 sbook:'<path d="M50 30q-18-10-38-6v52q20-4 38 6z" fill="#FFF8EA" stroke="#C0574A" stroke-width="3"/><path d="M50 30q18-10 38-6v52q-20-4-38 6z" fill="#FFF8EA" stroke="#C0574A" stroke-width="3"/><path d="M20 38q12-2 24 2M20 48q12-2 24 2M20 58q12-2 24 2M56 40q12-4 24-2M56 50q12-4 24-2M56 60q12-4 24-2" stroke="#C9B48A" stroke-width="2" fill="none"/>',
 // wudu (guided) icons: objects and faceless outlines only
 heart:'<path d="M50 84C20 62 12 46 22 32s24-8 28 4c4-12 18-18 28-4s2 30-28 52z" fill="#F3C3BC" stroke="#C0574A" stroke-width="3"/>',
 bubble:'<path d="M18 22h64q8 0 8 8v30q0 8-8 8H44l-16 14v-14H18q-8 0-8-8V30q0-8 8-8z" fill="#FFF6E2" stroke="#9C7B45" stroke-width="3"/><g fill="#9C7B45"><circle cx="34" cy="45" r="4"/><circle cx="50" cy="45" r="4"/><circle cx="66" cy="45" r="4"/></g>',
 hands:'<path d="M30 88V54q0-5 4-5t4 5v-16q0-5 4-5t4 5v-4q0-5 4-5t4 5v4q0-5 4-5t4 5v26l6-8q4-4 7 0t-1 8L58 88z" fill="#F1D3B3" stroke="#B98A5E" stroke-width="2.5" stroke-linejoin="round"/>',
 cup:'<path d="M28 40h44l-6 46H34z" fill="#CDEBFA" stroke="#4F86AD" stroke-width="3"/><path d="M30 52h40" stroke="#7DC4EE" stroke-width="6"/>',
 face:'<ellipse cx="50" cy="52" rx="24" ry="30" fill="#F1D3B3" stroke="#B98A5E" stroke-width="3"/>',
 arm:'<path d="M14 62q10-8 30-10l30-4q10-2 14 6t-6 12l-30 6q-20 4-34 2z" fill="#F1D3B3" stroke="#B98A5E" stroke-width="2.5"/><circle cx="56" cy="56" r="3" fill="#B98A5E"/>',
 head:'<ellipse cx="50" cy="60" rx="24" ry="28" fill="#F1D3B3" stroke="#B98A5E" stroke-width="3"/><path d="M24 34q26-30 52 0" fill="none" stroke="#4F86AD" stroke-width="4" stroke-dasharray="2 6" stroke-linecap="round"/><path d="M72 28l6 8-10 1" fill="none" stroke="#4F86AD" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
 ear:'<path d="M42 22q26-6 28 24 0 14-10 20t-8 18q-2 8-12 6" fill="#F1D3B3" stroke="#B98A5E" stroke-width="4" stroke-linecap="round"/><path d="M50 38q10-2 10 10t-8 8" fill="none" stroke="#B98A5E" stroke-width="3" stroke-linecap="round"/>',
 foot:'<path d="M30 20h18v40q0 6 8 10l22 8q8 4 4 10H30q-6 0-6-8V26q0-6 6-6z" fill="#F1D3B3" stroke="#B98A5E" stroke-width="3" stroke-linejoin="round"/>'};
const WN_DROPS='<g fill="#7DC4EE"><path d="M80 14q4 7 0 10q-4-3 0-10z"/><path d="M88 28q4 7 0 10q-4-3 0-10z"/><path d="M14 18q4 7 0 10q-4-3 0-10z"/></g>';
const wnPic=k=>WN_SVG[k]?`<svg viewBox="0 0 100 100" class="wnsvg" aria-hidden="true">${WN_SVG[k]}</svg>`:pic(k);
const S4=(en,uz,ru,ar)=>({en,uz,ru,ar});
// the two modes: short name on the tab + one line under the tabs that says what the mode does
const WN_MODES={order:{n:S4('Picture stories','Rasmli hikoyalar','Истории в картинках','قصص مصوّرة'),d:S4('Put the pictures in the order they happen. You get stars here.','Rasmlarni boʻladigan tartibda qoʻy. Bu yerda yulduz olasan.','Разложи картинки в том порядке, как всё происходит. Здесь можно получить звёзды.','رتّب الصور بحسب ترتيب حدوثها. هنا تحصل على نجوم.')},
 wudu:{n:S4('Wudu steps','Tahorat qadamlari','Шаги омовения','خطوات الوضوء'),d:S4('Tap the shining card and hear each step of wudu. Just practice, no stars.','Yonayotgan kartani bos va tahoratning har bir qadamini eshit. Faqat mashq, yulduzsiz.','Нажимай на светящуюся карточку и слушай каждый шаг омовения. Просто практика, без звёзд.','اضغط على البطاقة المضيئة واسمع كل خطوة من خطوات الوضوء. تدريب فقط، بلا نجوم.')}};
// sets: c = pictures in order, s = sentence per step, t3 = which three steps to use for 3-card rounds
const WN_SETS=[
 {id:'plant',c:['seed','sprout','plant','🌳'],t3:[0,1,3],n:S4('A plant grows','Oʻsimlik oʻsadi','Растение растёт','النبتة تنمو'),s:[
  S4('A seed goes into the soil.','Urugʻ tuproqqa ekiladi.','Семечко сажают в землю.','توضع البذرة في التربة.'),S4('A little sprout comes up.','Kichkina nihol chiqadi.','Появляется маленький росток.','يخرج برعم صغير.'),
  S4('It grows more leaves.','Unda koʻproq barglar oʻsadi.','У него вырастают листья.','تنمو له أوراق أكثر.'),S4('Now it is a big tree.','Endi u katta daraxt.','Теперь это большое дерево.','والآن صارت شجرة كبيرة.')]},
 {id:'day',c:['sunrise','noon','sunset','night'],t3:[0,1,3],n:S4('One day','Bir kun','Один день','يوم واحد'),s:[
  S4('The sun comes up in the morning.','Ertalab quyosh chiqadi.','Утром восходит солнце.','تشرق الشمس في الصباح.'),S4('At midday the sun is high.','Tushda quyosh baland.','Днём солнце высоко.','في الظهر تكون الشمس عالية.'),
  S4('In the evening the sun goes down.','Kechqurun quyosh botadi.','Вечером солнце садится.','في المساء تغرب الشمس.'),S4('At night we see the moon and stars.','Kechasi oy va yulduzlarni koʻramiz.','Ночью мы видим луну и звёзды.','في الليل نرى القمر والنجوم.')]},
 {id:'bread',c:['wheat','flour','dough','🍞'],t3:[1,2,3],n:S4('Making bread','Non yopish','Печём хлеб','صنع الخبز'),s:[
  S4('Wheat grows in the field.','Bugʻdoy dalada oʻsadi.','Пшеница растёт в поле.','ينمو القمح في الحقل.'),S4('The wheat is made into flour.','Bugʻdoydan un qilinadi.','Из пшеницы делают муку.','يُطحن القمح فيصير دقيقًا.'),
  S4('We mix the flour into dough.','Undan xamir qoramiz.','Из муки замешиваем тесто.','نعجن الدقيق فيصير عجينًا.'),S4('We bake the dough into bread.','Xamirdan non yopamiz.','Из теста печём хлеб.','نخبز العجين فيصير خبزًا.')]},
 {id:'bed',c:['brush','pajamas','sbook','bed'],t3:[0,2,3],n:S4('Getting ready for bed','Uyquga tayyorlanish','Готовимся ко сну','الاستعداد للنوم'),s:[
  S4('First we brush our teeth.','Avval tishlarimizni tozalaymiz.','Сначала чистим зубы.','أولًا نفرّش أسناننا.'),S4('We put on our pyjamas.','Pijamamizni kiyamiz.','Надеваем пижаму.','نلبس ملابس النوم.'),
  S4('We read a book and say our dua.','Kitob oʻqiymiz va duo qilamiz.','Читаем книжку и говорим дуа.','نقرأ كتابًا ونقول دعاءنا.'),S4('Then we go to sleep.','Keyin uxlaymiz.','Потом ложимся спать.','ثم ننام.')]},
 {id:'egg',c:['🥚','crack','🐤','🐔'],t3:[0,2,3],n:S4('From egg to hen','Tuxumdan tovuqqacha','От яйца до курицы','من البيضة إلى الدجاجة'),s:[
  S4('There is an egg.','Mana tuxum.','Вот яйцо.','هذه بيضة.'),S4('The egg cracks open.','Tuxum yoriladi.','Яйцо трескается.','تتشقق البيضة.'),
  S4('A little chick comes out.','Kichkina joʻja chiqadi.','Выходит маленький цыплёнок.','يخرج كتكوت صغير.'),S4('The chick grows into a hen.','Joʻja oʻsib tovuq boʻladi.','Цыплёнок вырастает в курицу.','يكبر الكتكوت فيصير دجاجة.')]},
 {id:'rain',c:['☁','💧','sprout','🌸'],t3:[0,1,3],n:S4('Rain helps flowers','Yomgʻir gullarga yordam beradi','Дождь помогает цветам','المطر يساعد الأزهار'),s:[
  S4('Clouds fill the sky.','Osmonni bulut qoplaydi.','Небо закрывают облака.','تملأ الغيوم السماء.'),S4('Rain drops fall down.','Yomgʻir tomchilari tushadi.','Падают капли дождя.','تسقط قطرات المطر.'),
  S4('A green shoot comes up.','Yashil nihol chiqadi.','Появляется зелёный росток.','يخرج نبت أخضر.'),S4('A flower opens.','Gul ochiladi.','Распускается цветок.','تتفتح زهرة.')]},
 {id:'apple',c:['🌳','🍎','bite','core'],t3:[1,2,3],n:S4('Eating an apple','Olma yeyish','Едим яблоко','نأكل تفاحة'),s:[
  S4('Apples grow on a tree.','Olmalar daraxtda oʻsadi.','Яблоки растут на дереве.','ينمو التفاح على الشجرة.'),S4('We pick an apple and say Bismillah.','Olma uzamiz va Bismillah deymiz.','Срываем яблоко и говорим «Бисмиллях».','نقطف تفاحة ونقول بسم الله.'),
  S4('We take a bite.','Bir tishlaymiz.','Откусываем кусочек.','نأخذ قضمة.'),S4('Only the core is left. Alhamdulillah!','Faqat oʻzagi qoldi. Alhamdulillah!','Остался только огрызок. Альхамдулиллях!','بقي اللبّ فقط. الحمد لله!')]},
 {id:'tower',c:['b1','b2','b3','🏠'],t3:[0,1,2],n:S4('Building up','Qurish','Строим','نبني'),s:[
  S4('One block.','Bitta kubik.','Один кубик.','مكعب واحد.'),S4('Two blocks.','Ikkita kubik.','Два кубика.','مكعبان.'),
  S4('Three blocks make a tower.','Uchta kubik minora boʻladi.','Три кубика — это башня.','ثلاثة مكعبات تصنع برجًا.'),S4('Builders make a whole house.','Quruvchilar butun uy quradi.','Строители строят целый дом.','البنّاؤون يبنون بيتًا كاملًا.')]},
 {id:'balloon',c:['bal1','bal2','bal3','🎈'],t3:[0,1,2],n:S4('Blowing up a balloon','Shar puflash','Надуваем шарик','ننفخ بالونًا'),s:[
  S4('The balloon is flat.','Shar puch.','Шарик сдутый.','البالون فارغ.'),S4('We blow, and it gets bigger.','Puflaymiz, u kattalashadi.','Дуем, и он растёт.','ننفخ فيكبر.'),
  S4('Now it is big and round.','Endi u katta va yumaloq.','Теперь он большой и круглый.','الآن صار كبيرًا ومستديرًا.'),S4('We tie it and play.','Uni bogʻlab oʻynaymiz.','Завязываем и играем.','نربطه ونلعب.')]},
 {id:'ice',c:['ice','melt','puddle'],t3:[0,1,2],n:S4('Ice melts','Muz eriydi','Лёд тает','الجليد يذوب'),s:[
  S4('Here is an ice cube.','Mana muz boʻlagi.','Вот кубик льда.','هذا مكعب ثلج.'),S4('It gets warm and starts to melt.','U isiydi va eriy boshlaydi.','Ему тепло, и он начинает таять.','يدفأ ويبدأ بالذوبان.'),
  S4('Now it is a puddle of water.','Endi u bir koʻlmak suv.','Теперь это лужица воды.','صار الآن بركة ماء صغيرة.')]},
 {id:'milk',c:['🐄','🥛','🧀'],t3:[0,1,2],n:S4('From milk to cheese','Sutdan pishloqqacha','Из молока — сыр','من الحليب إلى الجبن'),s:[
  S4('The cow gives milk.','Sigir sut beradi.','Корова даёт молоко.','البقرة تعطي الحليب.'),S4('We pour the milk.','Sutni quyamiz.','Наливаем молоко.','نصبّ الحليب.'),
  S4('Milk is made into cheese.','Sutdan pishloq qilinadi.','Из молока делают сыр.','يُصنع الجبن من الحليب.')]},
 {id:'house',c:['🧱','wall','🏠'],t3:[0,1,2],n:S4('Building a house','Uy qurish','Строим дом','بناء بيت'),s:[
  S4('Here is a brick.','Mana gʻisht.','Вот кирпич.','هذه طوبة.'),S4('Bricks make a wall.','Gʻishtlardan devor boʻladi.','Из кирпичей получается стена.','الطوب يصنع جدارًا.'),
  S4('Walls make a house.','Devorlardan uy boʻladi.','Из стен получается дом.','الجدران تصنع بيتًا.')]},
 {id:'juice',c:['🍊','halves','🧃'],t3:[0,1,2],n:S4('Orange juice','Apelsin sharbati','Апельсиновый сок','عصير البرتقال'),s:[
  S4('Here is an orange.','Mana apelsin.','Вот апельсин.','هذه برتقالة.'),S4('We cut it in half.','Uni ikkiga kesamiz.','Режем его пополам.','نقطعها نصفين.'),
  S4('We squeeze it into juice.','Uni siqib sharbat qilamiz.','Выжимаем сок.','نعصرها فتصير عصيرًا.')]},
 {id:'wash',c:['dirty','basin','line','folded'],t3:[0,1,3],n:S4('Washing clothes','Kir yuvish','Стираем одежду','غسل الملابس'),s:[
  S4('The shirt is dirty.','Koʻylak kir.','Рубашка грязная.','القميص متّسخ.'),S4('We wash it with soap and water.','Uni sovun va suv bilan yuvamiz.','Стираем её мылом и водой.','نغسله بالماء والصابون.'),
  S4('We hang it up to dry.','Uni quritish uchun ilamiz.','Вешаем сушиться.','ننشره ليجف.'),S4('Clean and folded!','Toza va taxlangan!','Чистая и сложенная!','نظيف ومطويّ!')]},
 {id:'water',c:['wilted','can','🌸'],t3:[0,1,2],n:S4('Watering a flower','Gulni sugʻorish','Поливаем цветок','نسقي الزهرة'),s:[
  S4('The flower is thirsty.','Gul chanqagan.','Цветок хочет пить.','الزهرة عطشى.'),S4('We give it water.','Unga suv beramiz.','Мы поливаем его.','نسقيها الماء.'),
  S4('The flower stands up tall.','Gul tik turadi.','Цветок снова стоит прямо.','تقف الزهرة مستقيمة.')]}];
// Wudu — guided only (tap in the common order, hear the step). Whole-head wipe. Card text: scholar check pending.
const WN_WUDU=[['heart',S4('Make the intention in your heart to do wudu.','Qalbingda tahorat olishni niyat qil.','Сделай в сердце намерение совершить омовение.','انوِ الوضوء في قلبك.')],
 ['bubble',S4('Say Bismillah.','Bismillah de.','Скажи «Бисмиллях».','قل: بسم الله.')],
 ['hands',S4('Wash your hands three times.','Qoʻllaringni uch marta yuv.','Вымой руки три раза.','اغسل يديك ثلاث مرات.')],
 ['cup',S4('Rinse your mouth three times.','Ogʻzingni uch marta chay.','Прополощи рот три раза.','تمضمض ثلاث مرات.')],
 ['👃',S4('Rinse your nose three times.','Burningni uch marta chay.','Промой нос три раза.','استنشق الماء واستنثر ثلاث مرات.')],
 ['face',S4('Wash your face three times.','Yuzingni uch marta yuv.','Умой лицо три раза.','اغسل وجهك ثلاث مرات.')],
 ['arm',S4('Wash your arms, including the elbows: right, then left.','Qoʻllaringni tirsaklari bilan yuv: avval oʻng, keyin chap.','Вымой руки вместе с локтями: сначала правую, потом левую.','اغسل ذراعيك مع المرفقين: اليمنى ثم اليسرى.')],
 ['head',S4('Wipe over your whole head with wet hands.','Hoʻl qoʻllaring bilan butun boshingga mash tort.','Протри мокрыми руками всю голову.','امسح رأسك كله بيديك المبللتين.')],
 ['ear',S4('Wipe your ears.','Quloqlaringga mash tort.','Протри уши.','امسح أذنيك.')],
 ['foot',S4('Wash your feet, including the ankles: right, then left.','Oyoqlaringni toʻpiqlari bilan yuv: avval oʻng, keyin chap.','Вымой ноги вместе с щиколотками: сначала правую, потом левую.','اغسل قدميك مع الكعبين: اليمنى ثم اليسرى.')]];

G('whatnext',{title:'What Happens Next?',subj:'Little ones',ages:[3,6],
 desc:'Put 3 or 4 picture cards in order: plants growing, day and night, making bread, bedtime and more.',
 t4:{en:'What Happens Next?',uz:'Keyin nima boʻladi?',ru:'Что будет дальше?',ar:'ماذا يحدث بعد ذلك؟'},
 how:{en:'Picture stories: tap the pictures in the order they happen — first, then, last. Wudu steps: tap the shining card to hear each step of wudu.',uz:'Rasmli hikoyalar: rasmlarni boʻladigan tartibda bos — avval, keyin, oxirida. Tahorat qadamlari: tahoratning har bir qadamini eshitish uchun yonayotgan kartani bos.',ru:'Истории в картинках: нажимай на картинки в том порядке, как всё происходит, — сначала, потом, в конце. Шаги омовения: нажимай на светящуюся карточку и слушай каждый шаг.',ar:'قصص مصوّرة: اضغط على الصور بترتيب حدوثها: أولًا، ثم، أخيرًا. خطوات الوضوء: اضغط على البطاقة المضيئة لتسمع كل خطوة من خطوات الوضوء.'},
 d4:{en:'Put 3 or 4 picture cards in order: plants growing, day and night, making bread, bedtime and more.',uz:'3 yoki 4 ta rasmli kartani tartib bilan qoʻy: oʻsimlik oʻsishi, kun va tun, non yopish, uyqu va boshqalar.',ru:'Разложи 3–4 картинки по порядку: растение растёт, день и ночь, печём хлеб, готовимся ко сну и другое.',ar:'رتّب 3 أو 4 بطاقات مصوّرة: نموّ النبتة، الليل والنهار، صنع الخبز، وقت النوم وغيرها.'},
 run(ctx){
 css('wncss',`.wn-modes{display:flex;gap:6px;flex-wrap:wrap;margin:-2px 0 8px}.wn-modes button{min-height:44px;padding:0 14px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:800;font-size:14px}.wn-modes button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .wn-mdesc{margin:-4px 0 8px;font-size:14px;color:var(--mut);font-weight:700}
 .wn-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.wn-top .prompt{margin:2px 0 8px}
 .wn-slots{display:flex;align-items:center;justify-content:center;gap:4px;margin:6px auto 14px;flex-wrap:nowrap}
 .wn-slot{position:relative;width:var(--cw);height:calc(var(--cw)*1.12);border-radius:18px;border:3px dashed var(--line);background:var(--soft);display:grid;place-items:center;flex:none}
 .wn-slot b.num{position:absolute;top:-12px;left:50%;transform:translateX(-50%);width:26px;height:26px;border-radius:50%;background:var(--brass);color:#fff;display:grid;place-items:center;font-size:14px;font-weight:900;z-index:2}
 .wn-arr{color:var(--brass);font-weight:900;font-size:18px;flex:none;width:18px;text-align:center}.wn-noarr .wn-arr{display:none}.wn-noarr .wn-slots{gap:6px}
 .wn-tray{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;min-height:calc(var(--cw)*1.12 + 8px);padding:8px;border-radius:20px;background:color-mix(in srgb,var(--soft) 55%,transparent)}
 .wn-card{width:var(--cw);height:calc(var(--cw)*1.12);min-width:72px;border-radius:16px;border:2px solid var(--line);background:#FFFBF2;display:grid;place-items:center;padding:6px;box-shadow:0 4px 0 #D8CBAE;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;transition:transform .2s}
 :root[data-theme=dark] .wn-card{background:#FFF8EA}
 .wn-card img.pic,.wn-card .wnsvg{width:88%;height:88%;object-fit:contain;pointer-events:none}
 .wn-card.drag{position:fixed;z-index:60;cursor:grabbing;transition:none;box-shadow:0 12px 24px rgb(0 0 0/.25)}
 .wn-slot .wn-card{box-shadow:none;border-color:transparent;width:100%;height:100%;min-width:0}
 .wn-card.ok{border-color:var(--ok);box-shadow:0 0 0 3px var(--ok)}.wn-card.fixed{cursor:default}
 .wn-card.shake{animation:wnShake .45s}@keyframes wnShake{25%{transform:translateX(-8px)}50%{transform:translateX(8px)}75%{transform:translateX(-5px)}}
 .wn-card.tell{animation:wnTell .6s}@keyframes wnTell{50%{transform:scale(1.12)}}
 .wn-say{text-align:center;font-weight:800;font-size:clamp(17px,2.6vw,21px);min-height:1.4em;margin:8px 0 0}
 .wu-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(46%,150px),1fr));gap:10px;max-width:760px;margin:0 auto}
 .wu{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 8px;border-radius:18px;border:2px solid var(--line);background:#FFFBF2;color:#313B33;font-weight:800;font-size:14px;line-height:1.25;text-align:center;min-height:150px;opacity:.55}
 .wu .ic{width:76px;height:76px;display:grid;place-items:center;position:relative}.wu .ic .wnsvg,.wu .ic img.pic{width:100%;height:100%}.wu .ic .dr{position:absolute;inset:0}
 .wu .no{width:26px;height:26px;border-radius:50%;background:var(--brass);color:#fff;display:grid;place-items:center;font-size:13px}
 .wu.next{opacity:1;border-color:#E0A526;box-shadow:0 0 0 4px rgb(224 165 38/.35);animation:wnTell 1.4s infinite}.wu.did{opacity:1;border-color:var(--ok)}
 .wu-note{max-width:760px;margin:12px auto 0;font-size:14px}
 @media (prefers-reduced-motion:reduce){.wu.next,.wn-card.tell,.wn-card.shake{animation:none}}`);
 const p=ctx.p,lg=curLang(),age=+p.age||4,pre=isPreReader(p),T=L4;
 const t=tier(ctx,5);// 0: 3 cards, first given · 1: 3 cards · 2: 4 cards, first given · 3: 4 cards · 4: 4 cards + one that does not belong
 const N=t<=1?3:4,fixFirst=t===0||t===2,odd=t>=4;
 let mode=p.wnMode==='wudu'?'wudu':'order';
 let set,order,slots,tray,miss,cw=90;
 function nextSet(){const pool=WN_SETS.filter(s=>N===3||s.c.length>=4);let o=Array.isArray(p.wnOrder)?p.wnOrder.filter(id=>pool.some(s=>s.id===id)):[];if(!o.length)o=shuffle(pool.map(s=>s.id));const id=o.shift();p.wnOrder=o;save();return pool.find(s=>s.id===id)}
 const modeBar=()=>`<div class="wn-modes" role="tablist"><button data-mode="order" class="${mode==='order'?'on':''}" role="tab"><span aria-hidden="true" dir="ltr">1·2·3</span> ${esc(T(WN_MODES.order.n))}</button><button data-mode="wudu" class="${mode==='wudu'?'on':''}" role="tab"><span aria-hidden="true">💧</span> ${esc(T(WN_MODES.wudu.n))}</button></div><p class="wn-mdesc"${langAttr()}>${esc(T(WN_MODES[mode].d))}</p>`;
 const bindModes=()=>$$('[data-mode]',ctx.el).forEach(b=>b.onclick=()=>{if(b.dataset.mode===mode)return;mode=b.dataset.mode;p.wnMode=mode;save();sfx('tap');mode==='wudu'?wudu():round()});
 function fitW(){const W=Math.min(((e=>{const c=getComputedStyle(e);return e.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)})(ctx.el)||360),760);const arr=W>=N*84+(N-1)*24;ctx.el.classList.toggle('wn-noarr',!arr);cw=Math.floor(Math.max(64,Math.min(150,arr?(W-(N-1)*24-8)/N:(W-(N-1)*6-4)/N)));ctx.el.style.setProperty('--cw',cw+'px')}
 const onR=()=>{if(!ctx.el.isConnected){removeEventListener('resize',onR);return}if(mode==='order')fitW()};addEventListener('resize',onR);
 function round(){set=nextSet();miss=0;
  const idx=N===3?(set.c.length===3?[0,1,2]:set.t3):[0,1,2,3];
  order=idx.map(i=>({k:set.c[i],s:set.s[i]}));
  slots=order.map(()=>null);
  if(fixFirst)slots[0]=0;
  let cards=order.map((_,i)=>i).filter(i=>!(fixFirst&&i===0));
  tray=shuffle(cards);
  if(odd){const other=shuffle(WN_SETS.filter(s=>s.id!==set.id))[0];order.push({k:other.c[other.c.length-1],s:null,odd:true});tray.splice(Math.floor(Math.random()*(tray.length+1)),0,order.length-1)}
  draw();
  autoSay(prompt(),lg)}
 const prompt=()=>odd?T({en:'Put the pictures in order. One picture does not belong!',uz:'Rasmlarni tartib bilan qoʻy. Bittasi ortiqcha!',ru:'Разложи картинки по порядку. Одна картинка лишняя!',ar:'رتّب الصور. صورة واحدة لا تنتمي!'})
  :fixFirst?T({en:'Here is the first picture. What happens next? Put the pictures in order.',uz:'Mana birinchi rasm. Keyin nima boʻladi? Rasmlarni tartib bilan qoʻy.',ru:'Вот первая картинка. Что дальше? Разложи картинки по порядку.',ar:'هذه هي الصورة الأولى. ماذا يحدث بعد ذلك؟ رتّب الصور.'})
  :T({en:'What happens first? Put the pictures in order.',uz:'Avval nima boʻladi? Rasmlarni tartib bilan qoʻy.',ru:'Что сначала? Разложи картинки по порядку.',ar:'ماذا يحدث أولًا؟ رتّب الصور.'});
 const cardH=(i,cls='')=>`<button class="wn-card ${cls}" data-c="${i}" aria-label="${esc(T({en:'picture',uz:'rasm',ru:'картинка',ar:'صورة'}))} ${i+1}">${wnPic(order[i].k)}</button>`;
 function draw(){fitW();const pr=prompt();
  ctx.el.innerHTML=`${modeBar()}<div class="wn-top"><p class="prompt">${esc(pr)}</p>${sayBtn(pr,lg,T({en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'}))}</div>
  <div class="wn-slots"${lg==='ar'?' dir="ltr"':''}>${slots.map((c,i)=>`${i?'<span class="wn-arr" aria-hidden="true">→</span>':''}<div class="wn-slot" data-s="${i}"><b class="num">${i+1}</b>${c!=null?cardH(c,fixFirst&&i===0?'fixed ok':''):''}</div>`).join('')}</div>
  <div class="wn-tray" id="wntray">${tray.map(i=>cardH(i)).join('')}</div>
  <p class="wn-say" id="wnsay"${langAttr(lg)}></p>
  <p class="hint" style="text-align:center">${esc(T({en:'Tap a picture to put it in the next box, or drag it. Tap a box to take a picture back.',uz:'Rasmni keyingi katakka qoʻyish uchun bos yoki sudra. Qaytarish uchun katakka bos.',ru:'Нажми на картинку, чтобы положить её в следующую клетку, или перетащи. Нажми на клетку, чтобы вернуть.',ar:'اضغط على صورة لتضعها في المربع التالي أو اسحبها. اضغط على المربع لإرجاعها.'}))}</p>`;
  bindModes();
  $$('.wn-card',ctx.el).forEach(b=>{if(!b.classList.contains('fixed'))bindCard(b)})}
 function place(c,si){if(si==null)si=slots.findIndex(x=>x==null);if(si<0)return;const prev=slots[si];if(prev!=null&&fixFirst&&si===0)return;
  const from=slots.indexOf(c);if(from>=0)slots[from]=prev;else{tray=tray.filter(x=>x!==c);if(prev!=null)tray.push(prev)}
  slots[si]=c;sfx('pop');if(order[c].s)say(T(order[c].s),lg);draw();check()}
 function unplace(si){const c=slots[si];if(c==null||(fixFirst&&si===0))return;slots[si]=null;tray.push(c);sfx('tap');draw()}
 function bindCard(b){const c=+b.dataset.c;let sx=0,sy=0,moved=false,pid=null,ghost=null;
  b.onpointerdown=e=>{if(ctx.busy||pid!==null)return;pid=e.pointerId;sx=e.clientX;sy=e.clientY;moved=false;try{b.setPointerCapture(pid)}catch(_){}};
  b.onpointermove=e=>{if(e.pointerId!==pid)return;if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)>8){moved=true;const r=b.getBoundingClientRect();ghost=b.cloneNode(true);ghost.classList.add('drag');ghost.style.width=r.width+'px';ghost.style.height=r.height+'px';document.body.appendChild(ghost);b.style.opacity='.3'}
   if(ghost){const r=ghost.getBoundingClientRect();ghost.style.left=(e.clientX-r.width/2)+'px';ghost.style.top=(e.clientY-r.height/2)+'px'}};
  const up=e=>{if(e.pointerId!==pid)return;pid=null;if(ghost){ghost.remove();ghost=null;b.style.opacity=''}
   if(!moved){const si=slots.indexOf(c);if(si>=0)unplace(si);else place(c,null);return}
   const el=document.elementFromPoint(e.clientX,e.clientY);const sl=el&&el.closest&&el.closest('.wn-slot');
   if(sl&&ctx.el.contains(sl))place(c,+sl.dataset.s);else if(el&&el.closest&&el.closest('#wntray')){const si=slots.indexOf(c);if(si>=0)unplace(si)}};
  b.onpointerup=up;b.onpointercancel=e=>{if(ghost){ghost.remove();ghost=null;b.style.opacity=''}pid=null}}
 function check(){if(slots.some(x=>x==null))return;
  const right=slots.map((c,i)=>c===i);
  if(right.every(Boolean)){tell();return}
  miss++;sfx(pre?'tap':'bad');
  // gentle: keep the right ones, send the others back with a little shake
  const wrong=slots.map((c,i)=>right[i]?null:c).filter(x=>x!=null);
  wrong.forEach(c=>{const b=$(`.wn-slot .wn-card[data-c="${c}"]`,ctx.el);if(b)b.classList.add('shake')});
  right.forEach((ok,i)=>{if(ok){const b=$(`.wn-slot[data-s="${i}"] .wn-card`,ctx.el);if(b)b.classList.add('ok')}});
  const hint=wrong.some(c=>order[c].odd)?T({en:'One picture does not belong in this story.',uz:'Bitta rasm bu hikoyaga tegishli emas.',ru:'Одна картинка не из этой истории.',ar:'صورة واحدة لا تنتمي إلى هذه القصة.'}):T({en:'Almost! Look again: what happens first?',uz:'Deyarli! Yana qara: avval nima boʻladi?',ru:'Почти! Посмотри ещё: что сначала?',ar:'اقتربت! انظر مرة أخرى: ماذا يحدث أولًا؟'});
  const s=$('#wnsay',ctx.el);if(s)s.textContent=hint;say(hint,lg);
  setTimeout(()=>{if(!ctx.el.isConnected||ctx.busy)return;slots=slots.map((c,i)=>right[i]?c:null);tray=tray.concat(shuffle(wrong));draw();
   slots.forEach((c,i)=>{if(c!=null){const b=$(`.wn-slot[data-s="${i}"] .wn-card`,ctx.el);if(b)b.classList.add('ok')}})},900)}
 function tell(){ctx.busy=true;const parts=order.filter(o=>!o.odd).map(o=>T(o.s));const story=parts.join(' ');
  const s=$('#wnsay',ctx.el);if(s)s.textContent=story;say(story,lg);sfx('good');
  $$('.wn-slot .wn-card',ctx.el).forEach((b,i)=>{b.classList.add('ok');setTimeout(()=>{if(b.isConnected){b.classList.remove('tell');b.offsetWidth;b.classList.add('tell')}},i*700)});
  const nm=T(set.n);
  setTimeout(()=>{if(!ctx.el.isConnected)return;ctx.busy=false;ctx.win(T({en:`Well done! ${nm}.`,uz:`Barakalla! ${nm}.`,ru:`Молодец! ${nm}.`,ar:`أحسنت! ${nm}.`}),miss===0,round,'sequencing')},Math.max(2200,parts.length*1400))}
 // ---- Wudu: guided, not graded ----
 function wudu(){let at=0;
  const intro=T({en:'Wudu steps, the way we usually do it. Tap the shining card.',uz:'Tahorat qadamlari, odatda qanday qilsak shunday. Yonayotgan kartaga bos.',ru:'Шаги омовения — так, как мы обычно делаем. Нажми на светящуюся карточку.',ar:'خطوات الوضوء كما نفعلها عادةً. اضغط على البطاقة المضيئة.'});
  const paint=()=>{ctx.el.innerHTML=`${modeBar()}<div class="wn-top"><p class="prompt">${esc(intro)}</p>${sayBtn(intro,lg,T({en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'}))}</div>
   <div class="wu-grid">${WN_WUDU.map(([k,s],i)=>`<button class="wu ${i<at?'did':i===at?'next':''}" data-w="${i}"${langAttr(lg)}><span class="no">${i+1}</span><span class="ic">${wnPic(k)}${['hands','cup','face','arm','head','ear','foot','👃'].includes(k)?`<svg class="dr" viewBox="0 0 100 100" aria-hidden="true">${WN_DROPS}</svg>`:''}</span><span>${esc(T(s))}</span></button>`).join('')}</div>
   <p class="wn-say" id="wnsay"${langAttr(lg)}></p>
   <p class="hint wu-note">${esc(T({en:'For parents: this shows the common order that all four schools practise, with the whole head wiped. Some details differ between the schools — ask your parents or imam. This is practice, not a test.',uz:'Ota-onalar uchun: bu toʻrt mazhab amal qiladigan umumiy tartib, butun boshga mash tortiladi. Baʼzi tafsilotlar mazhablarda farq qiladi — ota-onangiz yoki imomdan soʻrang. Bu test emas, mashq.',ru:'Для родителей: здесь показан общий порядок, которому следуют все четыре мазхаба, с протиранием всей головы. Некоторые детали различаются — спросите родителей или имама. Это практика, а не тест.',ar:'للوالدين: هذا هو الترتيب الشائع الذي تعمل به المذاهب الأربعة، مع مسح الرأس كله. تختلف بعض التفاصيل بين المذاهب، فاسألوا الوالدين أو الإمام. هذا تدريب وليس اختبارًا.'}))}</p>`;
   bindModes();
   $$('.wu',ctx.el).forEach(b=>b.onclick=()=>{const i=+b.dataset.w;const txt=T(WN_WUDU[i][1]);
    if(i!==at){say(txt,lg);return}// any card can be heard; only the shining one moves the guide on
    at++;sfx('pop');say(txt,lg);paint();const s=$('#wnsay',ctx.el);if(s)s.textContent=txt;
    if(at===WN_WUDU.length){const done=T({en:'Masha’Allah! That is wudu, the way we usually do it.',uz:'Mashaalloh! Mana tahorat, odatda shunday qilamiz.',ru:'Машаллах! Вот так мы обычно совершаем омовение.',ar:'ما شاء الله! هذا هو الوضوء كما نفعله عادةً.'});
     setTimeout(()=>{if(!ctx.el.isConnected)return;const s2=$('#wnsay',ctx.el);if(s2)s2.textContent=done;say(done,lg);sfx('good');ctx.play('wudu');
      const g=$('.wu-grid',ctx.el);if(g)g.insertAdjacentHTML('afterend',`<p style="text-align:center;margin-top:10px"><button class="btn pri" id="wuag">${esc(T({en:'Start again',uz:'Qaytadan',ru:'Сначала',ar:'ابدأ من جديد'}))}</button></p>`);
      const a=$('#wuag',ctx.el);if(a)a.onclick=()=>wudu()},1800)}})};
  paint();autoSay(intro,lg)}
 mode==='wudu'?wudu():round();
}});
