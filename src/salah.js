// ================= SALAH REMINDERS =================
// No chime or melody: the reminder is spoken (child's language) or silent. Banner class `salah-banner`, z-index var(--z-salah) so core can raise it.
const PRAYERS=['Fajr','Dhuhr','Asr','Maghrib','Isha'];
// [name, lat, lng, IANA time zone, suggested method, Hanafi Asr]. Keep the first 15 in this order (saved settings store the index).
const CITIES=[['Herndon, VA',38.9696,-77.3861,'America/New_York','ISNA',0],['Washington, DC',38.9072,-77.0369,'America/New_York','ISNA',0],['New York, NY',40.7128,-74.006,'America/New_York','ISNA',0],['Chicago, IL',41.8781,-87.6298,'America/Chicago','ISNA',0],['Houston, TX',29.7604,-95.3698,'America/Chicago','ISNA',0],['Dallas, TX',32.7767,-96.797,'America/Chicago','ISNA',0],['Los Angeles, CA',34.0522,-118.2437,'America/Los_Angeles','ISNA',0],['Toronto, Canada',43.6532,-79.3832,'America/Toronto','ISNA',0],['London, UK',51.5074,-0.1278,'Europe/London','MWL',0],['Istanbul, Türkiye',41.0082,28.9784,'Europe/Istanbul','DIY',1],['Tashkent, Uzbekistan',41.2995,69.2401,'Asia/Tashkent','MUIS',1],['Samarkand, Uzbekistan',39.6542,66.9597,'Asia/Samarkand','MUIS',1],['Makkah',21.3891,39.8579,'Asia/Riyadh','UQ',0],['Madinah',24.5247,39.5692,'Asia/Riyadh','UQ',0],['Dubai, UAE',25.2048,55.2708,'Asia/Dubai','MWL',0],
 ['Bukhara, Uzbekistan',39.7747,64.4286,'Asia/Samarkand','MUIS',1],['Namangan, Uzbekistan',40.9983,71.6726,'Asia/Tashkent','MUIS',1],['Fergana, Uzbekistan',40.3842,71.7843,'Asia/Tashkent','MUIS',1],['Almaty, Kazakhstan',43.2389,76.8897,'Asia/Almaty','MUIS',1],['Cairo, Egypt',30.0444,31.2357,'Africa/Cairo','EG',0],['Kuala Lumpur, Malaysia',3.139,101.6869,'Asia/Kuala_Lumpur','SEA',0],['Jakarta, Indonesia',-6.2088,106.8456,'Asia/Jakarta','SEA',0],['Riyadh',24.7136,46.6753,'Asia/Riyadh','UQ',0],['Doha, Qatar',25.2854,51.531,'Asia/Qatar','UQ',0],['Paris, France',48.8566,2.3522,'Europe/Paris','MWL',0]];
const METHODS={ISNA:{n:'ISNA (North America)',f:15,i:15},MWL:{n:'Muslim World League',f:18,i:17},UQ:{n:'Umm al-Qura (Makkah)',f:18.5,i:'90m'},EG:{n:'Egyptian General Authority',f:19.5,i:17.5},MUIS:{n:'Central Asia (Fajr 18°, Isha 15°)',f:18,i:15},DIY:{n:'Türkiye (Fajr 18°, Isha 17°)',f:18,i:17},SEA:{n:'Malaysia / Indonesia (Fajr 20°, Isha 18°)',f:20,i:18}};
const HIGHLAT={angle:'Angle-based (recommended)',seventh:'One-seventh of the night',none:'No adjustment'};
const SALAH_MSGS=['It’s time for {prayer}. Let’s pause and pray.','{prayer} time! Take a break, make wudu and pray.','Allahu Akbar — {prayer} has started. Time to pray.','Prayer break: it’s {prayer} time.'];
const SALAH_MSGS4=[{en:SALAH_MSGS[0],uz:'{prayer} vaqti boʻldi. Keling, toʻxtab namoz oʻqiymiz.',ru:'Время намаза {prayer}. Давай прервёмся и помолимся.',ar:'حان وقت صلاة {prayer}. هيا نتوقف ونصلي.'},
 {en:SALAH_MSGS[1],uz:'{prayer} vaqti! Tanaffus qiling, tahorat olib, namoz oʻqing.',ru:'Время {prayer}! Сделай перерыв, соверши омовение и помолись.',ar:'وقت {prayer}! خذ استراحة، توضأ وصلِّ.'},
 {en:SALAH_MSGS[2],uz:'Allohu Akbar — {prayer} vaqti kirdi. Namoz vaqti.',ru:'Аллаху Акбар — наступило время {prayer}. Пора молиться.',ar:'الله أكبر — دخل وقت {prayer}. حان وقت الصلاة.'},
 {en:SALAH_MSGS[3],uz:'Namoz tanaffusi: {prayer} vaqti.',ru:'Перерыв на намаз: время {prayer}.',ar:'استراحة للصلاة: إنه وقت {prayer}.'}];
const SALAH_LATE={en:'{prayer} time is on — there is still time to pray.',uz:'{prayer} vaqti davom etmoqda — namozga hali vaqt bor.',ru:'Время {prayer} ещё идёт — ещё можно успеть помолиться.',ar:'ما زال وقت {prayer} — ما زال هناك وقت للصلاة.'};
const SALAH_JUMUA={en:'Jumuʿah today — ghusl, your best clothes, and Surah al-Kahf.',uz:'Bugun Juma — gʻusl, eng yaxshi kiyim va Kahf surasi.',ru:'Сегодня Джума — гусль, лучшая одежда и сура аль-Кахф.',ar:'اليوم الجمعة — الغسل وأحسن الثياب وسورة الكهف.'};
const PRAYER_NAMES={en:{Fajr:'Fajr',Dhuhr:'Dhuhr',Asr:'Asr',Maghrib:'Maghrib',Isha:'Isha',Jumua:'Jumuʿah'},uz:{Fajr:'Bomdod',Dhuhr:'Peshin',Asr:'Asr',Maghrib:'Shom',Isha:'Xufton',Jumua:'Juma'},ru:{Fajr:'Фаджр',Dhuhr:'Зухр',Asr:'Аср',Maghrib:'Магриб',Isha:'Иша',Jumua:'Джума'},ar:{Fajr:'الفجر',Dhuhr:'الظهر',Asr:'العصر',Maghrib:'المغرب',Isha:'العشاء',Jumua:'الجمعة'}};
const SALAH_BTN={ok:{en:'OK',uz:'OK',ru:'OK',ar:'حسناً'},prayed:{en:'I prayed',uz:'Namoz oʻqidim',ru:'Я помолился',ar:'صلّيت'}};
const D2R=Math.PI/180,R2D=180/Math.PI;
const dsin=d=>Math.sin(d*D2R),dcos=d=>Math.cos(d*D2R),dtan=d=>Math.tan(d*D2R),darcsin=x=>R2D*Math.asin(x),darccos=x=>R2D*Math.acos(Math.max(-1,Math.min(1,x))),darctan2=(y,x)=>R2D*Math.atan2(y,x),darccot=x=>R2D*Math.atan(1/x);
const fix=(a,b)=>{a=a-b*Math.floor(a/b);return a<0?a+b:a};
function tzOffsetH(tz,date){try{const f=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});const o={};f.formatToParts(date).forEach(x=>o[x.type]=x.value);const asUTC=Date.UTC(+o.year,+o.month-1,+o.day,+o.hour%24,+o.minute);return(asUTC-Math.floor(date.getTime()/60000)*60000)/3600000}catch(e){return -date.getTimezoneOffset()/60}}
const tzOK=tz=>{try{new Intl.DateTimeFormat('en',{timeZone:tz});return!!tz}catch(e){return false}};
const salahDayKey=(tz,d=new Date())=>{try{return new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(d)}catch(e){return d.toISOString().slice(0,10)}};
const salahNowH=(tz,d=new Date())=>{try{const o={};new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',hour:'2-digit',minute:'2-digit',second:'2-digit'}).formatToParts(d).forEach(x=>o[x.type]=x.value);return(+o.hour%24)+o.minute/60+o.second/3600}catch(e){return d.getHours()+d.getMinutes()/60}};
// standard astronomical prayer-time calculation (as in PrayTimes) + high-latitude rule. Times are local hours; Isha may be >24 (after midnight).
function prayerTimes(y,m,d,lat,lng,tzH,method='ISNA',hanafi=false,hl='angle'){
 const M=METHODS[method]||METHODS.ISNA;
 if(m<=2){y-=1;m+=12}const A=Math.floor(y/100),B=2-A+Math.floor(A/4);const jd0=Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5;const jd=jd0-lng/(15*24);
 const sun=t=>{const D=jd+t-2451545;const g=fix(357.529+.98560028*D,360),q=fix(280.459+.98564736*D,360),L=fix(q+1.915*dsin(g)+.020*dsin(2*g),360),e=23.439-.00000036*D;const RA=fix(darctan2(dcos(e)*dsin(L),dcos(L))/15,24);return{decl:darcsin(dsin(e)*dsin(L)),eqt:q/15-RA}};
 const mid=t=>fix(12-sun(t).eqt,24);
 const angT=(ang,t,ccw,strict)=>{const s=sun(t);const x=(-dsin(ang)-dsin(s.decl)*dsin(lat))/(dcos(s.decl)*dcos(lat));if(strict&&Math.abs(x)>1)return NaN;const T=darccos(x)/15;return mid(t)+(ccw?-T:T)};
 const asrT=(f,t)=>{const s=sun(t);const ang=-darccot(f+dtan(Math.abs(lat-s.decl)));return angT(ang,t)};
 const g=(v,dflt)=>isNaN(v)?dflt:v;
 let t={fajr:5,sunrise:6,dhuhr:12,asr:13,sunset:18,isha:18};
 for(let k=0;k<2;k++){t={fajr:angT(M.f,g(t.fajr,5)/24,true,true),sunrise:angT(.833,t.sunrise/24,true),dhuhr:mid(t.dhuhr/24),asr:asrT(hanafi?2:1,t.asr/24),sunset:angT(.833,t.sunset/24),isha:typeof M.i==='number'?angT(M.i,g(t.isha,18)/24,false,true):18}}
 if(hl!=='none'&&(Math.abs(lat)>=48||isNaN(t.fajr)||isNaN(t.isha))){const night=fix(t.sunrise-t.sunset,24);const por=a=>hl==='seventh'?night/7:a/60*night;
  const pf=por(M.f);if(isNaN(t.fajr)||fix(t.sunrise-t.fajr,24)>pf)t.fajr=t.sunrise-pf;
  if(typeof M.i==='number'){const pi=por(M.i);if(isNaN(t.isha)||fix(t.isha-t.sunset,24)>pi)t.isha=t.sunset+pi}}
 const adj=h=>h+tzH-lng/15;const out={Fajr:adj(t.fajr),Sunrise:adj(t.sunrise),Dhuhr:adj(t.dhuhr)+1/60,Asr:adj(t.asr),Maghrib:adj(t.sunset)+1/60};
 out.Isha=typeof M.i==='number'?adj(t.isha):out.Maghrib+1.5;if(out.Isha<out.Maghrib)out.Isha+=24;return out}
const hm=h=>{h=fix(h,24);let H=Math.floor(h),Mi=Math.round((h-H)*60);if(Mi===60){H=(H+1)%24;Mi=0}return String(H).padStart(2,'0')+':'+String(Mi).padStart(2,'0')};
const hm12=h=>{const[a,b]=hm(h).split(':').map(Number);return `${a%12||12}:${String(b).padStart(2,'0')} ${a<12?'AM':'PM'}`};
const salahHm=h=>curLang()==='en'?hm12(h):hm(h);
function salahDefaults(){return{on:false,city:0,lat:CITIES[0][1],lng:CITIES[0][2],tz:CITIES[0][3],method:'ISNA',hanafi:false,hl:'angle',prayers:{Fajr:false,Dhuhr:true,Asr:true,Maghrib:true,Isha:true},delay:0,msg:0,custom:'',sound:true,jumua:true,checkin:false,seen:{}}}
function salahTz(s,p){if(s.city>=0&&CITIES[s.city])return CITIES[s.city][3];return tzOK(s.tz)?s.tz:p.tz}
function salahTimesOn(p,date=new Date()){const s=p.salah,tz=salahTz(s,p);const[y,m,d]=salahDayKey(tz,date).split('-').map(Number);return prayerTimes(y,m,d,s.lat,s.lng,tzOffsetH(tz,date),s.method,s.hanafi,s.hl||'angle')}
function todaysTimes(p,date=new Date()){return salahTimesOn(p,date)}
const salahName=(pr,lang)=>(PRAYER_NAMES[lang]||PRAYER_NAMES.en)[pr]||pr;
function salahText(s,prayer,lang='en',o={}){if(o.jumua)return SALAH_JUMUA[lang]||SALAH_JUMUA.en;const nm=salahName(prayer,lang);
 if(s.msg===-1&&(s.custom||'').trim())return s.custom.trim().replace(/\{prayer\}/g,nm);const set=o.late?SALAH_LATE:SALAH_MSGS4[s.msg]||SALAH_MSGS4[0];return(set[lang]||set.en).replace(/\{prayer\}/g,nm)}
const MOSQUE='<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M6 28V15M26 28V15M4 28h24M10 28V19a6 6 0 0 1 12 0v9M16 7v3M14 28v-4a2 2 0 0 1 4 0v4M6 15l-1.5-3h3zM26 15l-1.5-3h3zM9.5 19C10 14 13 11.5 16 10c3 1.5 6 4 6.5 9"/></svg>';
// o: {preview, late, jumua, endMs}
function showSalahBanner(p,prayer,preview,o={}){
 $$('.salah-banner').forEach(x=>x.remove());const s=p.salah,lang=p.lang||'en';const d=document.createElement('div');d.className='salahb salah-banner';d.setAttribute('role','alert');
 const title=o.jumua?salahName('Jumua',lang)+' · '+salahName(prayer,lang):salahName(prayer,lang),text=salahText(s,prayer,lang,o);const rtl=lang==='ar'?' dir="rtl" lang="ar"':'';
 d.innerHTML=`<span class="si">${MOSQUE}</span><div class="st"${rtl}><b>${esc(title)}</b><span>${esc(text)}</span></div><div class="sb">${s.checkin&&!preview?`<button class="btn sm" data-sp="1">${esc(SALAH_BTN.prayed[lang]||SALAH_BTN.prayed.en)}</button>`:''}<button class="btn sm" data-ok="1">${preview?'Close preview':esc(SALAH_BTN.ok[lang]||'OK')}</button></div>`;
 d.dataset.end=o.endMs||0;if(preview)d.dataset.preview=1;
 (document.fullscreenElement||document.body).appendChild(d);
 if(s.sound)try{say(text,lang)}catch(e){}
 const done=k=>{d.classList.add('out');setTimeout(()=>d.remove(),250);if(!preview){const r=rec(p);r.salah=r.salah||{shown:[],ack:[]};if(!r.salah.ack.includes(prayer))r.salah.ack.push(prayer);if(k){r.salah.prayed=r.salah.prayed||[];if(!r.salah.prayed.includes(prayer))r.salah.prayed.push(prayer)}save()}};
 d.querySelector('[data-ok]').onclick=()=>done(false);const b=d.querySelector('[data-sp]');if(b)b.onclick=()=>done(true);
 return d}
// windows: each prayer runs until the next one (Isha until next Fajr). Reminds once per prayer per day, even if the app opens late in the window.
function salahWindows(tm){return{Fajr:[tm.Fajr,tm.Sunrise],Dhuhr:[tm.Dhuhr,tm.Asr],Asr:[tm.Asr,tm.Maghrib],Maghrib:[tm.Maghrib,tm.Isha],Isha:[tm.Isha,tm.Fajr+24]}}
function salahTick(){const b0=$('.salah-banner');if(b0&&+b0.dataset.end&&!b0.dataset.preview&&Date.now()>+b0.dataset.end)b0.remove();
 const p=P();if(!p||p.role!=='child'||!p.salah||!p.salah.on||document.hidden)return;const s=p.salah;s.seen=s.seen||{};
 const tz=salahTz(s,p),now=new Date(),cur=salahNowH(tz,now),today=salahDayKey(tz,now);
 const days=[[today,salahTimesOn(p,now),0],[salahDayKey(tz,new Date(now-864e5)),salahTimesOn(p,new Date(now-864e5)),24]];
 for(const[dk,tm,sh]of days){const W=salahWindows(tm),c=cur+sh;
  for(const pr of PRAYERS){if(!s.prayers[pr]||s.seen[pr]===dk)continue;const[a,end]=W[pr];let start=a+(s.delay||0)/60;if(start>=end)start=a;
   if(c>=start&&c<end){const wd=new Date(dk+'T12:00:00Z').getUTCDay();const r=rec(p);r.salah=r.salah||{shown:[],ack:[]};
    s.seen[pr]=dk;if(!r.salah.shown.includes(pr))r.salah.shown.push(pr);save();
    showSalahBanner(p,pr,false,{late:c>a+.75,jumua:pr==='Dhuhr'&&wd===5&&s.jumua!==false,endMs:Date.now()+(end-c)*3600000});return}}}}
setInterval(salahTick,15000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(salahTick,500)});
css('salcss',`.salahb{position:fixed;z-index:var(--z-salah,650);top:max(10px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);width:min(560px,calc(100vw - 20px));display:flex;align-items:center;gap:12px;padding:12px 12px 12px 14px;border-radius:20px;background:#313B33;color:#F8F5EE;box-shadow:0 14px 40px rgb(0 0 0/.3);animation:sdown .35s ease-out}
.salahb.out{opacity:0;transform:translate(-50%,-20px);transition:.25s}.salahb .si{width:46px;height:46px;border-radius:14px;background:#9C7B45;display:grid;place-items:center;flex:none}.salahb .si svg{width:30px;height:30px;color:#fff}
.salahb .st{flex:1;display:flex;flex-direction:column;line-height:1.3;min-width:0}.salahb .st b{font-family:"Cormorant Garamond",serif;font-size:22px}.salahb .st span{font-size:15px;opacity:.9}.salahb .sb{display:flex;flex-direction:column;gap:6px}.salahb .btn{background:#F8F5EE;color:#313B33;border:0;min-width:64px;min-height:44px}
@keyframes sdown{from{transform:translate(-50%,-30px);opacity:0}}
.sal-tm{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}.sal-tm .chk{margin:0}.sal-two{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:10px}.sal-two select,.sal-two input{width:100%;min-width:0}
.sal-ok{color:var(--ok);font-weight:800}.sal-warn{background:#F6E2C8;color:#8A5A12;border-radius:12px;padding:8px 12px;font-weight:700}`);
VIEWS['p-salah']=app=>{if(!guard(app))return;
 const draw=()=>{const kp=kidPicker(app,draw);const k=kp.k;if(!k){app.innerHTML='<div class="empty">Add a child first.</div>';return}k.salah={...salahDefaults(),...(k.salah||{})};const s=k.salah;if(s.city>=0&&!CITIES[s.city])s.city=0;
  const prayedWeek=(()=>{if(!s.checkin)return'';const out=[];for(let i=6;i>=0;i--){const key=addDays(dayKey(k),-i);const r=S.days[key]&&S.days[key][k.id];const n=r&&r.salah&&r.salah.prayed?r.salah.prayed.length:0;out.push(`${key.slice(5)}: ${n}`)}return out.join(' · ')})();
  app.innerHTML=`<h1>Salah reminders</h1>${kp.h}
  <div class="card" id="sf">
  <div class="tog" style="padding-top:0"><span><b>Remind ${esc(k.name)} when it’s time to pray</b><br><small class="muted">A banner appears while ${esc(k.name)} is using the app. Changes save by themselves.</small></span><input type="checkbox" id="on" ${s.on?'checked':''}></div>
  <div class="sal-two"><div><label for="ct">Location</label><select id="ct">${CITIES.map((c,i)=>`<option value="${i}" ${s.city===i?'selected':''}>${c[0]}</option>`).join('')}<option value="-1" ${s.city===-1?'selected':''}>Other — enter coordinates</option></select></div></div>
  <div id="coords" class="sal-two" style="margin-top:8px;${s.city===-1?'':'display:none'}"><div><label for="la">Latitude (−90 to 90)</label><input type="number" step="0.0001" id="la" value="${s.lat}"></div><div><label for="lo">Longitude (−180 to 180)</label><input type="number" step="0.0001" id="lo" value="${s.lng}"></div><div><label for="tzi">Time zone</label><input id="tzi" list="tzl" value="${esc(s.tz||k.tz)}" placeholder="e.g. America/New_York"><datalist id="tzl">${[...new Set([k.tz,...CITIES.map(c=>c[3])])].map(z=>`<option value="${esc(z)}">`).join('')}</datalist></div></div>
  <p class="small" id="cerr" style="color:var(--bad,#B0413E);margin:6px 0 0"></p>
  <label style="margin-top:12px">Which prayers? <span class="muted small" id="tdate"></span></label><div class="sal-tm">${PRAYERS.map(pr=>`<label class="chk"><input type="checkbox" data-pr="${pr}" ${s.prayers[pr]?'checked':''}> ${pr} <span class="muted small" data-tm="${pr}"></span></label>`).join('')}</div>
  <p class="small muted" id="srise" style="margin:6px 0 0"></p><p class="small sal-warn" id="tzw" hidden></p>
  <details style="margin-top:12px"><summary style="cursor:pointer;font-weight:800;min-height:44px;display:flex;align-items:center">More options</summary>
  <div class="sal-two" style="margin-top:8px"><div><label for="mt">Calculation method</label><select id="mt">${Object.entries(METHODS).map(([c,v])=>`<option value="${c}" ${s.method===c?'selected':''}>${v.n}</option>`).join('')}</select><small class="muted" id="msug"></small></div>
  <div><label for="as">Asr time</label><select id="as"><option value="0" ${!s.hanafi?'selected':''}>Standard</option><option value="1" ${s.hanafi?'selected':''}>Hanafi (later Asr)</option></select><small class="muted">Standard = Shafiʿi, Maliki, Hanbali.</small></div>
  <div><label for="hl">Far-north summer nights</label><select id="hl">${Object.entries(HIGHLAT).map(([c,v])=>`<option value="${c}" ${(s.hl||'angle')===c?'selected':''}>${v}</option>`).join('')}</select><small class="muted">Used above 48° (e.g. London, Paris) or when Fajr/Isha can’t be calculated.</small></div>
  <div><label for="dl">Remind</label><select id="dl">${[0,5,10,15,30].map(m=>`<option value="${m}" ${s.delay===m?'selected':''}>${m?m+' minutes after it starts':'Right when it starts'}</option>`).join('')}</select></div></div>
  <label style="margin-top:14px">Message ${esc(k.name)} will see <span class="muted small">(shown in ${esc((typeof LANGS!=='undefined'&&LANGS[k.lang])||k.lang||'English')})</span></label>
  ${SALAH_MSGS4.map((m,i)=>`<label class="chk"><input type="radio" name="msg" value="${i}" ${s.msg===i?'checked':''}> ${esc((m[k.lang]||m.en).replace('{prayer}',salahName('Asr',k.lang)))}</label>`).join('')}
  <label class="chk"><input type="radio" name="msg" value="-1" ${s.msg===-1?'checked':''}> My own words:</label><input type="text" id="cu" maxlength="120" value="${esc(s.custom)}" placeholder="e.g. Time for {prayer}! Dad is waiting at the prayer mat.">
  <p class="small muted">Write {prayer} where the prayer’s name should go. If ${esc(k.name)} opens the app later in the prayer time, the message says the time is still on.</p>
  <div class="tog"><span><b>Say the reminder out loud</b><br><small class="muted">Spoken in ${esc(k.name)}’s language. No chime or music.</small></span><input type="checkbox" id="sd" ${s.sound?'checked':''}></div>
  <div class="tog"><span><b>Jumuʿah reminder on Fridays</b><br><small class="muted">Dhuhr on Friday says: “Jumuʿah today — ghusl, your best clothes, and Surah al-Kahf.”</small></span><input type="checkbox" id="ju" ${s.jumua!==false?'checked':''}></div>
  <div class="tog"><span><b>“I prayed” check-in (optional)</b><br><small class="muted">Adds an “I prayed” button to the banner. Only you see the result here — never siblings, no stars.</small></span><input type="checkbox" id="ck" ${s.checkin?'checked':''}></div>
  ${s.checkin?`<p class="small muted" style="margin:4px 0 0">Check-ins, last 7 days: ${prayedWeek}</p>`:''}
  </details>
  <div class="row" style="margin-top:12px;align-items:center"><select id="pvp" aria-label="Prayer to preview" style="width:auto">${PRAYERS.map(pr=>`<option ${pr==='Asr'?'selected':''}>${pr}</option>`).join('')}</select><button type="button" class="btn" id="pv">Preview the banner</button>${kids().length>1?`<button type="button" class="btn" id="all">Apply to all children</button>`:''}<span class="small sal-ok" id="svd" aria-live="polite"></span></div></div>
  <p class="small muted" style="margin-top:12px">Reminders appear only while the app is open on this device. Reports show which reminders were shown and tapped “OK” — not whether a prayer was prayed. Please check the times against your local masjid.</p>`;
  kp.bind();
  const upd=()=>{const tz=salahTz(s,k),tm=salahTimesOn(k);PRAYERS.forEach(pr=>{const e=$(`[data-tm="${pr}"]`);if(e)e.textContent=salahHm(tm[pr])});
   $('#srise').textContent=`Fajr ends at sunrise ${salahHm(tm.Sunrise)}. Times for today in ${tz}.`;
   const dz=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){return''}})();const w=$('#tzw');const diff=[k.tz,dz].filter(z=>z&&tzOffsetH(z,new Date())!==tzOffsetH(tz,new Date()));
   w.hidden=!diff.length;w.textContent=diff.length?`Heads up: this location uses ${tz}, but ${esc(k.name)}’s profile/device uses ${diff[0]}. Reminders follow ${tz} prayer times.`:'';
   const c=CITIES[s.city];$('#msug').textContent=c?(c[4]===s.method&&!!c[5]===s.hanafi?'Suggested for '+c[0]+'.':'Suggested for '+c[0]+': '+METHODS[c[4]].n+(c[5]?' + Hanafi Asr':'')+'.'):''};
  let svT=null;const saved=()=>{save();const e=$('#svd');if(e){e.textContent='Saved ✓';clearTimeout(svT);svT=setTimeout(()=>{if(e.isConnected)e.textContent=''},1800)}};
  const read=()=>{const err=$('#cerr');err.textContent='';s.on=$('#on').checked;PRAYERS.forEach(pr=>s.prayers[pr]=$(`[data-pr="${pr}"]`).checked);
   if(s.city>=0){s.lat=CITIES[s.city][1];s.lng=CITIES[s.city][2];s.tz=CITIES[s.city][3]}
   else{const la=$('#la').value.trim(),lo=$('#lo').value.trim(),tz=$('#tzi').value.trim();const a=Number(la),b=Number(lo);const bad=[];
    if(la===''||!isFinite(a)||a<-90||a>90)bad.push('latitude must be between −90 and 90');else s.lat=a;
    if(lo===''||!isFinite(b)||b<-180||b>180)bad.push('longitude must be between −180 and 180');else s.lng=b;
    if(!tzOK(tz))bad.push('time zone not recognised (use a name like Europe/London)');else s.tz=tz;
    if(bad.length)err.textContent='Not saved: '+bad.join('; ')+'.'}
   s.method=$('#mt').value;s.hanafi=$('#as').value==='1';s.hl=$('#hl').value;s.delay=+$('#dl').value;s.msg=+(app.querySelector('input[name=msg]:checked')||{value:0}).value;s.custom=$('#cu').value;s.sound=$('#sd').checked;s.jumua=$('#ju').checked;const ck=$('#ck').checked;const redraw=ck!==s.checkin;s.checkin=ck;
   return redraw};
  const change=()=>{const r=read();upd();saved();if(r)draw()};
  $('#ct').onchange=e=>{s.city=+e.target.value;$('#coords').style.display=s.city===-1?'':'none';const c=CITIES[s.city];if(c){s.method=c[4];s.hanafi=!!c[5];s.tz=c[3];$('#mt').value=c[4];$('#as').value=c[5]?'1':'0'}else if(!tzOK(s.tz))$('#tzi').value=k.tz;change()};
  $$('#sf input, #sf select').forEach(i=>{if(i.id==='ct'||i.id==='pvp')return;i.addEventListener(i.type==='text'||i.type==='number'||i.id==='tzi'?'change':'change',change)});
  $('#cu').addEventListener('input',()=>{const r=app.querySelector('input[name=msg][value="-1"]');if(r)r.checked=true});
  $('#pv').onclick=()=>{read();showSalahBanner(k,$('#pvp').value,true)};
  if($('#all'))$('#all').onclick=()=>{const b=$('#all');if(!b.dataset.c){b.dataset.c=1;b.textContent=`Tap again: copy to ${kids().length-1} other child${kids().length>2?'ren':''}`;b.classList.add('pri');setTimeout(()=>{if(b.isConnected){delete b.dataset.c;b.textContent='Apply to all children';b.classList.remove('pri')}},5000);return}
   read();kids().forEach(o=>{if(o===k)return;const seen=o.salah&&o.salah.seen||{};o.salah=JSON.parse(JSON.stringify(s));o.salah.seen=seen});save();toast('Applied to all children');draw()};
  upd();if(!k.salah.seen)k.salah.seen={}};
 draw()};

(function boot(){go(S?'who':'setup',{},false,true);getTTS();pullSync();})();
