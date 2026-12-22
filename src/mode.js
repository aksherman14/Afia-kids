// ================= KIDS APP / PARENTS APP, STAGE 1 (integration thread, Dec 22 2026) =================
// One build, two entry points on the same site: index.html is the kids app, parents.html is the parents app (a copy with its own manifest).
// Both read the same family data on this device (localStorage), so nothing leaves the device. Plan: "Afia Kids: kids app and parents app plan".
// Kids app: no grown-up screens, no parent PIN, no settings. A child's own profile PIN (set by a parent) still works.
// Parents app: opens at the parent PIN and goes straight to the parent tools.
// ?app=all, or an automated test browser (navigator.webdriver), gets the old combined app so the qa/ suites keep covering every screen;
// qa/test_mode.js checks the split itself.
const APP_MODE=/[?&]app=all\b/.test(location.search)||navigator.webdriver===true?'all':/parents(\.html)?$/.test(location.pathname)||/[?&]app=parents\b/.test(location.search)?'parents':'kids';
const MT={ask:{en:'Ask a grown-up to set up AFIA Kids in the parents app on this device.',uz:'Kattalardan shu qurilmadagi ota-onalar ilovasida AFIA Kids’ni sozlashni soʻra.',ru:'Попроси взрослого настроить AFIA Kids в приложении для родителей на этом устройстве.',ar:'اطلب من أحد الكبار إعداد AFIA Kids في تطبيق الوالدين على هذا الجهاز.'},
 grown:{en:'Grown-ups use the AFIA Kids Parents app.',uz:'Kattalar AFIA Kids Parents ilovasidan foydalanadi.',ru:'Взрослые пользуются приложением AFIA Kids Parents.',ar:'يستخدم الكبار تطبيق AFIA Kids Parents.'}};
if(APP_MODE==='kids'){
 document.body.classList.add('kidsapp');
 // nothing in the kids app can open the grown-up area
 unlockParent=()=>go(S?'who':'setup',{},false,true);
 askPin=()=>Promise.resolve(false);
 // the school/teacher setup button is a grown-up tool too
 {const r0=render;render=function(){const r=r0.apply(this,arguments);const b=$('#schgo');if(b&&b.parentElement)b.parentElement.remove();return r}}
 ['pin','pinnew','pinreset','feedback','pending'].forEach(v=>{if(VIEWS[v])VIEWS[v]=()=>go(S?'who':'setup',{},false,true)});
 const kidsSetup=app=>{app.innerHTML=`<div class="card" style="max-width:460px;margin:40px auto;text-align:center"${langAttr()}><h1 style="font-size:26px">AFIA Kids</h1><p>${esc(L4(MT.ask))}</p><p class="small muted">${esc(location.origin+location.pathname.replace(/[^/]*$/,'')+'parents.html')}</p></div>`;$('#backBtn').hidden=true};
 hWrap('setup',app=>{if(!S)kidsSetup(app)});
 hWrap('who',app=>{$$('.kid.par,#fbk,#own',app).forEach(x=>x.remove());$$('p.small',app).forEach(x=>{if(/PIN reset/.test(x.textContent))x.remove()});
  if(!$('#mgrown',app))app.insertAdjacentHTML('beforeend',`<p class="small muted" id="mgrown" style="margin-top:22px"${langAttr()}>${esc(L4(MT.grown))}</p>`)});
 css('kidsapp','body.kidsapp #nav [data-tab=parent],body.kidsapp #navK [data-tab=parent]{display:none!important}body.kidsapp .timesup:not(.pinask) details:has(#tpin){display:none!important}body.kidsapp p:has(>#schgo){display:none!important}');
}else if(APP_MODE==='parents'){
 document.body.classList.add('parentsapp');try{document.title='AFIA Kids Parents'}catch(e){}
 // the parents app has no "who is learning" screen: it asks for the PIN, then opens the parent tools
 hWrap('who',(app)=>{if(S&&!SES.parent)VIEWS.pin(app,{to:'hub'})});
 css('parentsapp','body.parentsapp #nav [data-tab]:not([data-tab=parent]){display:none!important}');
}
// the two apps share this device's data: when one saves, the other picks it up
window.addEventListener('storage',e=>{if(e.key!==KEY||!e.newValue)return;try{S=JSON.parse(e.newValue);if(!ACTIVE&&CUR&&['who','play','hub','setup'].includes(CUR.v))render()}catch(x){}});
