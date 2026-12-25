// ================= RECOMMENDED SCREEN TIME: a notice every parent acknowledges =================
// Source: U.S. Surgeon General's Advisory, "Surgeon General's Warning on the Harms of Screen Use" (HHS, 2026), "Families can":
// suggested limits of none under 18 months, less than 1 hour a day under 6, and 2 hours a day for 6–18. The app takes ages 2–18.
// The acknowledgement is kept per child (k.stAck). guard() asks again when a child is added, when a child moves to the other
// age group, or when ST_VER is raised because the guidance changed.
const ST_VER=1;
const ST_URL='https://www.hhs.gov/sites/default/files/us-surgeon-generals-advisory-warning-on-the-harms-of-screen-use.pdf';
const ST_BANDS={
 u6:{ages:{en:'Ages 2–5',uz:'2–5 yosh',ru:'2–5 лет',ar:'الأعمار 2–5'},rec:{en:'Less than 1 hour a day',uz:'Kuniga 1 soatdan kam',ru:'Меньше 1 часа в день',ar:'أقل من ساعة واحدة يوميًا'}},
 o6:{ages:{en:'Ages 6–18',uz:'6–18 yosh',ru:'6–18 лет',ar:'الأعمار 6–18'},rec:{en:'Up to 2 hours a day',uz:'Kuniga 2 soatgacha',ru:'До 2 часов в день',ar:'حتى ساعتين يوميًا'}}};
const ST_T={
 h:{en:'Recommended screen time',uz:'Tavsiya etilgan ekran vaqti',ru:'Рекомендуемое экранное время',ar:'وقت الشاشة الموصى به'},
 w:{en:'Warning: the U.S. Surgeon General says there is sufficient evidence that screen use can harm children and teens, and advises families to limit it.',uz:'Ogohlantirish: AQSH Bosh shifokori (Surgeon General) ekrandan foydalanish bolalar va oʻsmirlarga zarar yetkazishi mumkinligiga yetarli dalil borligini aytadi va oilalarga uni cheklashni maslahat beradi.',ru:'Внимание: по данным Главного врача США (Surgeon General), есть достаточно доказательств того, что экраны могут вредить детям и подросткам. Семьям советуют ограничивать экранное время.',ar:'تحذير: يقول الجراح العام الأمريكي إن هناك أدلة كافية على أن استخدام الشاشات قد يضر بالأطفال والمراهقين، وينصح العائلات بالحد منه.'},
 all:{en:'Count all screens together: TV, phones, tablets and this app.',uz:'Barcha ekranlarni birga hisoblang: televizor, telefon, planshet va shu ilova.',ru:'Считайте все экраны вместе: телевизор, телефон, планшет и это приложение.',ar:'احسب كل الشاشات معًا: التلفاز والهاتف والجهاز اللوحي وهذا التطبيق.'},
 cap:{en:'Limit in this app',uz:'Ilovadagi cheklov',ru:'Лимит в приложении',ar:'الحد في هذا التطبيق'},
 min:{en:'min a day',uz:'daqiqa kuniga',ru:'мин в день',ar:'دقيقة يوميًا'},
 none:{en:'not set',uz:'belgilanmagan',ru:'не задан',ar:'غير محدد'},
 set:{en:'You can set a daily limit for each child in Settings → a child → Screen time.',uz:'Har bir farzand uchun kunlik cheklovni Settings → farzand → Screen time boʻlimida belgilaysiz.',ru:'Дневной лимит для каждого ребёнка задаётся в Settings → ребёнок → Screen time.',ar:'يمكنك تحديد حد يومي لكل طفل من Settings ← الطفل ← Screen time.'},
 src:{en:'Source: U.S. Surgeon General’s Advisory, Department of Health and Human Services (HHS), 2026. These are suggested limits.',uz:'Manba: AQSH Bosh shifokori tavsiyanomasi, Sogʻliqni saqlash va aholiga xizmat koʻrsatish vazirligi (HHS), 2026. Bular tavsiya etilgan cheklovlar.',ru:'Источник: рекомендация Главного врача США, Министерство здравоохранения и социальных служб (HHS), 2026. Это рекомендуемые ограничения.',ar:'المصدر: إرشادات الجراح العام الأمريكي، وزارة الصحة والخدمات الإنسانية (HHS)، 2026. هذه حدود مقترحة.'},
 read:{en:'Read the advisory (PDF, English)',uz:'Hujjatni oʻqish (PDF, ingliz tilida)',ru:'Читать документ (PDF, на английском)',ar:'اقرأ الوثيقة (PDF بالإنجليزية)'},
 ack:{en:'I have read the recommended screen time for my children.',uz:'Farzandlarim uchun tavsiya etilgan ekran vaqti bilan tanishdim.',ru:'Я прочитал(а) рекомендации по экранному времени для моих детей.',ar:'لقد قرأت وقت الشاشة الموصى به لأطفالي.'},
 need:{en:'Please tick the box to continue.',uz:'Davom etish uchun katakchani belgilang.',ru:'Отметьте галочку, чтобы продолжить.',ar:'يُرجى وضع علامة في المربع للمتابعة.'},
 go:{en:'Continue',uz:'Davom etish',ru:'Продолжить',ar:'متابعة'}};
css('stcss',`.stg{margin:14px 0}.stg h2{margin:0}.stg .rec{font-size:22px;font-weight:800;margin:2px 0 10px}
.stg ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}.stg li{display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 14px;padding:8px 12px;border-radius:12px;background:var(--soft)}
.stack{display:flex;gap:12px;align-items:center;min-height:56px;font-weight:800;cursor:pointer}.stack input{width:26px;height:26px;flex:none;accent-color:var(--brass)}`);
const stBand=k=>ageOf(k)<6?'u6':'o6';
const stAcked=k=>!!(k.stAck&&k.stAck.v===ST_VER&&k.stAck.b===stBand(k));
const stPending=()=>kids().filter(k=>!stAcked(k));
// one line for a child's own screen-time page
const stLine=k=>`<div class="note" id="strec" style="margin-bottom:12px"><b>Recommended for age ${ageOf(k)}: ${ST_BANDS[stBand(k)].rec.en.toLowerCase()}</b>, all screens together.<br><span class="small muted">U.S. Surgeon General’s Advisory (HHS), 2026 · <a href="${ST_URL}" target="_blank" rel="noopener">Read it</a>${stAcked(k)?` · You acknowledged this on ${esc(new Date(k.stAck.at).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'}))}`:''}</span></div>`;
// {to,tp}: the screen (and its params) the parent was on the way to
VIEWS.screentime=(app,{to,tp})=>{if(!SES.parent)return go('pin',{to:to||'hub'},false);
 const list=stPending(),next=()=>go(VIEWS[to]?to:'hub',tp||{},false,to==='who');
 if(!list.length)return next();
 $('#nav').hidden=true;$('#backBtn').hidden=true;
 const capOf=k=>{const c=limitsFor(k).cap;return c>0?`${c} ${L4(ST_T.min)}`:L4(ST_T.none)};
 app.innerHTML=`<div style="max-width:620px;margin:0 auto"${langAttr()}><h1 class="ttl">${esc(L4(ST_T.h))}</h1><div class="warn" role="note">${esc(L4(ST_T.w))}</div>
 ${Object.entries(ST_BANDS).map(([b,B])=>{const ks=list.filter(k=>stBand(k)===b);return ks.length?`<section class="card stg" data-band="${b}"><h2>${esc(L4(B.ages))}</h2><p class="rec">${esc(L4(B.rec))}</p><ul>${ks.map(k=>`<li data-kid="${k.id}"><b><bdi>${esc(shortName(k))}</bdi></b><span class="small muted">${esc(L4(ST_T.cap))}: ${esc(capOf(k))}</span></li>`).join('')}</ul></section>`:''}).join('')}
 <p>${esc(L4(ST_T.all))} ${esc(L4(ST_T.set))}</p>
 <p class="small muted">${esc(L4(ST_T.src))} <a href="${ST_URL}" target="_blank" rel="noopener">${esc(L4(ST_T.read))}</a></p>
 <div class="card"><label class="stack"><input type="checkbox" id="stok"> <span>${esc(L4(ST_T.ack))}</span></label><div class="fb bad" id="stm" aria-live="polite"></div><button class="btn pri" id="stgo" style="width:100%">${esc(L4(ST_T.go))}</button></div></div>`;
 $('#stgo').onclick=()=>{if(!$('#stok').checked){$('#stm').textContent=L4(ST_T.need);$('#stok').focus();return}
  // stPending() again, not list: the other app or a sync may have replaced S while this was open
  stPending().filter(k=>list.some(x=>x.id===k.id)).forEach(k=>{k.stAck={v:ST_VER,b:stBand(k),at:Date.now()}});save();next()}};
