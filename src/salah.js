// ================= SALAH REMINDERS =================
const PRAYERS=['Fajr','Dhuhr','Asr','Maghrib','Isha'];
const CITIES=[['Herndon, VA',38.9696,-77.3861],['Washington, DC',38.9072,-77.0369],['New York, NY',40.7128,-74.006],['Chicago, IL',41.8781,-87.6298],['Houston, TX',29.7604,-95.3698],['Dallas, TX',32.7767,-96.797],['Los Angeles, CA',34.0522,-118.2437],['Toronto, Canada',43.6532,-79.3832],['London, UK',51.5074,-0.1278],['Istanbul, Türkiye',41.0082,28.9784],['Tashkent, Uzbekistan',41.2995,69.2401],['Samarkand, Uzbekistan',39.6542,66.9597],['Makkah',21.3891,39.8579],['Madinah',24.5247,39.5692],['Dubai, UAE',25.2048,55.2708]];
const METHODS={ISNA:{n:'ISNA (North America)',f:15,i:15},MWL:{n:'Muslim World League',f:18,i:17},UQ:{n:'Umm al-Qura (Makkah)',f:18.5,i:'90m'},EG:{n:'Egyptian General Authority',f:19.5,i:17.5},MUIS:{n:'Uzbekistan / Central Asia',f:18,i:15}};
const SALAH_MSGS=['It’s time for {prayer}. Let’s pause and pray.','{prayer} time! Take a break, make wudu and pray.','Allahu Akbar — {prayer} has started. Time to pray.','Prayer break: it’s {prayer} time.'];
const D2R=Math.PI/180,R2D=180/Math.PI;
const dsin=d=>Math.sin(d*D2R),dcos=d=>Math.cos(d*D2R),dtan=d=>Math.tan(d*D2R),darcsin=x=>R2D*Math.asin(x),darccos=x=>R2D*Math.acos(Math.max(-1,Math.min(1,x))),darctan2=(y,x)=>R2D*Math.atan2(y,x),darccot=x=>R2D*Math.atan(1/x);
const fix=(a,b)=>{a=a-b*Math.floor(a/b);return a<0?a+b:a};
function tzOffsetH(tz,date){try{const f=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});const o={};f.formatToParts(date).forEach(x=>o[x.type]=x.value);const asUTC=Date.UTC(+o.year,+o.month-1,+o.day,+o.hour,+o.minute);return(asUTC-date.getTime())/3600000}catch(e){return -date.getTimezoneOffset()/60}}
// standard astronomical prayer-time calculation (as in PrayTimes)
function prayerTimes(y,m,d,lat,lng,tzH,method='ISNA',hanafi=false){
 const M=METHODS[method]||METHODS.ISNA;
 if(m<=2){y-=1;m+=12}const A=Math.floor(y/100),B=2-A+Math.floor(A/4);const jd0=Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5;const jd=jd0-lng/(15*24);
 const sun=t=>{const D=jd+t-2451545;const g=fix(357.529+.98560028*D,360),q=fix(280.459+.98564736*D,360),L=fix(q+1.915*dsin(g)+.020*dsin(2*g),360),e=23.439-.00000036*D;const RA=fix(darctan2(dcos(e)*dsin(L),dcos(L))/15,24);return{decl:darcsin(dsin(e)*dsin(L)),eqt:q/15-RA}};
 const mid=t=>fix(12-sun(t).eqt,24);
 const angT=(ang,t,ccw)=>{const s=sun(t);const T=darccos((-dsin(ang)-dsin(s.decl)*dsin(lat))/(dcos(s.decl)*dcos(lat)))/15;return mid(t)+(ccw?-T:T)};
 const asrT=(f,t)=>{const s=sun(t);const ang=-darccot(f+dtan(Math.abs(lat-s.decl)));return angT(ang,t)};
 let t={fajr:5,sunrise:6,dhuhr:12,asr:13,sunset:18,isha:18};
 for(let k=0;k<2;k++){t={fajr:angT(M.f,t.fajr/24,true),sunrise:angT(.833,t.sunrise/24,true),dhuhr:mid(t.dhuhr/24),asr:asrT(hanafi?2:1,t.asr/24),sunset:angT(.833,t.sunset/24),isha:typeof M.i==='number'?angT(M.i,t.isha/24):18}}
 const adj=h=>h+tzH-lng/15;const out={Fajr:adj(t.fajr),Sunrise:adj(t.sunrise),Dhuhr:adj(t.dhuhr)+1/60,Asr:adj(t.asr),Maghrib:adj(t.sunset)+1/60};
 out.Isha=typeof M.i==='number'?adj(t.isha):out.Maghrib+1.5;return out}
const hm=h=>{h=fix(h,24);let H=Math.floor(h),Mi=Math.round((h-H)*60);if(Mi===60){H=(H+1)%24;Mi=0}return String(H).padStart(2,'0')+':'+String(Mi).padStart(2,'0')};
const hm12=h=>{const[a,b]=hm(h).split(':').map(Number);return `${a%12||12}:${String(b).padStart(2,'0')} ${a<12?'AM':'PM'}`};
function salahDefaults(){return{on:false,city:0,lat:CITIES[0][1],lng:CITIES[0][2],method:'ISNA',hanafi:false,prayers:{Fajr:false,Dhuhr:true,Asr:true,Maghrib:true,Isha:true},delay:0,msg:0,custom:'',sound:true}}
function todaysTimes(p,date=new Date()){const s=p.salah;const[y,m,d]=dayKey(p,date).split('-').map(Number);return prayerTimes(y,m,d,s.lat,s.lng,tzOffsetH(p.tz,date),s.method,s.hanafi)}
const salahText=(s,prayer)=>(s.msg===-1&&s.custom.trim()?s.custom.trim():SALAH_MSGS[s.msg]||SALAH_MSGS[0]).replace(/\{prayer\}/g,prayer);
const MOSQUE='<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M6 28V15M26 28V15M4 28h24M10 28V19a6 6 0 0 1 12 0v9M16 7v3M14 28v-4a2 2 0 0 1 4 0v4M6 15l-1.5-3h3zM26 15l-1.5-3h3zM9.5 19C10 14 13 11.5 16 10c3 1.5 6 4 6.5 9"/></svg>';
function showSalahBanner(p,prayer,preview){
 $$('.salahb').forEach(x=>x.remove());const s=p.salah;const d=document.createElement('div');d.className='salahb';d.setAttribute('role','alert');
 d.innerHTML=`<span class="si">${MOSQUE}</span><div class="st"><b>${esc(prayer)}</b><span>${esc(salahText(s,prayer))}</span></div><button class="btn sm">${preview?'Close preview':'OK'}</button>`;
 document.body.appendChild(d);if(s.sound&&!preview)try{SFX.tone(523,.25,'sine',.1);setTimeout(()=>SFX.tone(659,.35,'sine',.1),260)}catch(e){}
 d.querySelector('button').onclick=()=>{d.classList.add('out');setTimeout(()=>d.remove(),250);if(!preview){const r=rec(p);r.salah=r.salah||{shown:[],ack:[]};if(!r.salah.ack.includes(prayer))r.salah.ack.push(prayer);save()}};
}
function salahTick(){const p=P();if(!p||p.role!=='child'||!p.salah||!p.salah.on)return;const s=p.salah;
 const now=new Date(),tm=todaysTimes(p,now);const[hh,mm]=hhmm(p).split(':').map(Number);const cur=hh+mm/60;const r=rec(p);r.salah=r.salah||{shown:[],ack:[]};
 for(const pr of PRAYERS){if(!s.prayers[pr]||r.salah.shown.includes(pr))continue;const start=tm[pr]+s.delay/60;const end=pr==='Fajr'?tm.Sunrise:start+.75;if(cur>=start&&cur<end){r.salah.shown.push(pr);save();showSalahBanner(p,pr);break}}}
setInterval(salahTick,15000);
css('salcss',`.salahb{position:fixed;z-index:85;top:max(10px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);width:min(560px,calc(100vw - 20px));display:flex;align-items:center;gap:12px;padding:12px 12px 12px 14px;border-radius:20px;background:#313B33;color:#F8F5EE;box-shadow:0 14px 40px rgb(0 0 0/.3);animation:sdown .35s ease-out}
.salahb.out{opacity:0;transform:translate(-50%,-20px);transition:.25s}.salahb .si{width:46px;height:46px;border-radius:14px;background:#9C7B45;display:grid;place-items:center;flex:none}.salahb .si svg{width:30px;height:30px;color:#fff}
.salahb .st{flex:1;display:flex;flex-direction:column;line-height:1.3}.salahb .st b{font-family:"Cormorant Garamond",serif;font-size:22px}.salahb .st span{font-size:15px;opacity:.9}.salahb .btn{background:#F8F5EE;color:#313B33;border:0;min-width:64px}
@keyframes sdown{from{transform:translate(-50%,-30px);opacity:0}}`);
VIEWS['p-salah']=app=>{if(!guard(app))return;
 const draw=()=>{const kp=kidPicker(app,draw);const k=kp.k;if(!k){app.innerHTML='<div class="empty">Add a child first.</div>';return}k.salah=k.salah||salahDefaults();const s=k.salah;const tm=todaysTimes(k);
  app.innerHTML=`<h1>Salah reminders</h1>${kp.h}<form class="card" id="sf">
  <div class="tog" style="padding-top:0"><span><b>Remind ${esc(k.name)} when it’s time to pray</b><br><small class="muted">A banner slides in at the top while ${esc(k.name)} is using the app. Off unless you turn it on.</small></span><input type="checkbox" id="on" ${s.on?'checked':''}></div>
  <label>Which prayers?</label><div class="row">${PRAYERS.map(pr=>`<label class="chk" style="min-width:120px"><input type="checkbox" data-pr="${pr}" ${s.prayers[pr]?'checked':''}> ${pr} <span class="muted small">${hm12(tm[pr])}</span></label>`).join('')}</div>
  <div class="two"><div><label for="ct">Location</label><select id="ct">${CITIES.map((c,i)=>`<option value="${i}" ${s.city===i?'selected':''}>${c[0]}</option>`).join('')}<option value="-1" ${s.city===-1?'selected':''}>Other — enter coordinates</option></select></div>
  <div><label for="mt">Calculation method</label><select id="mt">${Object.entries(METHODS).map(([c,v])=>`<option value="${c}" ${s.method===c?'selected':''}>${v.n}</option>`).join('')}</select></div>
  <div id="coords" style="display:${s.city===-1?'contents':'none'}"><div><label for="la">Latitude</label><input type="number" step="0.0001" id="la" value="${s.lat}"></div><div><label for="lo">Longitude</label><input type="number" step="0.0001" id="lo" value="${s.lng}"></div></div>
  <div><label for="as">Asr time</label><select id="as"><option value="0" ${!s.hanafi?'selected':''}>Standard (Shafi‘i, Maliki, Hanbali)</option><option value="1" ${s.hanafi?'selected':''}>Hanafi</option></select></div>
  <div><label for="dl">Remind</label><select id="dl">${[0,5,10,15,30].map(m=>`<option value="${m}" ${s.delay===m?'selected':''}>${m?m+' minutes after it starts':'Right when it starts'}</option>`).join('')}</select></div></div>
  <p class="small muted">Times use ${esc(k.tz)} (set under Play limits). Please check them against your local masjid.</p>
  <label style="margin-top:14px">Message ${esc(k.name)} will see</label>
  ${SALAH_MSGS.map((m,i)=>`<label class="chk"><input type="radio" name="msg" value="${i}" ${s.msg===i?'checked':''}> ${esc(m.replace('{prayer}','Asr'))}</label>`).join('')}
  <label class="chk"><input type="radio" name="msg" value="-1" ${s.msg===-1?'checked':''}> My own words:</label><input type="text" id="cu" maxlength="120" value="${esc(s.custom)}" placeholder="e.g. Time for {prayer}! Dad is waiting at the prayer mat.">
  <p class="small muted">Write {prayer} where the prayer’s name should go. Only the message you choose here is ever shown.</p>
  <div class="tog"><span><b>Soft chime with the reminder</b></span><input type="checkbox" id="sd" ${s.sound?'checked':''}></div>
  <div class="row" style="margin-top:12px"><button class="btn pri">Save</button><button type="button" class="btn" id="pv">Preview the banner</button></div></form>
  <p class="small muted" style="margin-top:12px">Reminders appear only while the app is open on this device. Reports show which reminders were shown and tapped “OK” — not whether a prayer was prayed.</p>`;
  kp.bind();
  $('#ct').onchange=e=>{$('#coords').style.display=e.target.value==='-1'?'contents':'none'};
  const read=()=>{s.on=$('#on').checked;PRAYERS.forEach(pr=>s.prayers[pr]=$(`[data-pr="${pr}"]`).checked);s.city=+$('#ct').value;if(s.city>=0){s.lat=CITIES[s.city][1];s.lng=CITIES[s.city][2]}else{s.lat=+$('#la').value||s.lat;s.lng=+$('#lo').value||s.lng}
   s.method=$('#mt').value;s.hanafi=$('#as').value==='1';s.delay=+$('#dl').value;s.msg=+(app.querySelector('input[name=msg]:checked')||{value:0}).value;s.custom=$('#cu').value;s.sound=$('#sd').checked};
  $('#pv').onclick=()=>{read();showSalahBanner(k,'Asr',true)};
  $('#sf').onsubmit=e=>{e.preventDefault();read();save();toast('Saved');draw()}};
 draw()};

(function boot(){go(S?'who':'setup',{},false,true);getTTS();pullSync();})();
