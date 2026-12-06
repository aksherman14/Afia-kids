// ================= QURAN READER & LISTENING (Al Quran Cloud text, Islamic Network audio) =================
const QAPI='https://api.alquran.cloud/v1',QAUD='https://cdn.islamic.network/quran/audio/128/';
const RECITERS={'ar.alafasy':'Mishary Alafasy','ar.husary':'Mahmoud Khalil Al-Husary'};
const TRANS={none:'No translation',en:'en.sahih',ru:'ru.kuliev',uz:'uz.sodik'};
async function qFetch(n,tr){const eds=['quran-uthmani'];if(tr&&tr!=='none')eds.push(TRANS[tr]);const key='llc-q-'+n+'-'+tr;
 try{const r=await fetch(`${QAPI}/surah/${n}/editions/${eds.join(',')}`);if(!r.ok)throw 0;const j=await r.json();try{localStorage.setItem(key,JSON.stringify(j.data))}catch(e){}return j.data}
 catch(e){try{const c=localStorage.getItem(key);if(c)return JSON.parse(c)}catch(_){}throw e}}
css('rdcss',`.rd-ay{padding:14px 4px;border-bottom:1px solid var(--line);scroll-margin-top:120px}.rd-ay.cur{background:color-mix(in srgb,var(--brass) 12%,transparent);border-radius:14px}
.rd-ar{font-family:Amiri,"Noto Naskh Arabic",serif;direction:rtl;text-align:right;font-size:var(--qfs,30px);line-height:2.1;margin:0}.rd-ar.hide{filter:blur(9px);cursor:pointer}
.rd-num{display:inline-grid;place-items:center;min-width:34px;height:34px;border-radius:50%;border:2px solid var(--brass);font-size:15px;margin:0 8px;font-family:"Nunito Sans",sans-serif;direction:ltr;vertical-align:middle}
.rd-tr{font-size:15px;color:var(--mut);margin:6px 0 0}.rd-bar{position:sticky;top:64px;z-index:6;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:10px;box-shadow:var(--sh);display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px}
.rd-bar .btn{min-height:44px}.rd-big{min-width:56px;font-size:20px}`);
VIEWS.reader=(app,prm)=>{const p=P();if(!p)return go('who',{},false,true);const ui=SES.ui.rd=SES.ui.rd||{tr:p.lang==='uz'?'uz':p.lang==='ru'?'ru':'en',rec:'ar.alafasy',rep:1,mem:false,fs:30};
 const kid=p.role==='child'&&!SES.parent;const allowedS=kid?Object.keys(p.quran||{}).map(Number).concat([1]):null;
 if(!prm||!prm.n){const list=SURAHS.filter(s=>!allowedS||allowedS.includes(s.n));
  app.innerHTML=`<h1>Read & listen</h1><p class="muted">${kid?'Your surahs, chosen by your parent.':'Choose a surah to read and listen.'} Recited by ${RECITERS[ui.rec]}.</p>${kid?'':'<input type="search" id="rq" placeholder="Search surahs" style="margin-bottom:8px">'}<div id="rl"></div>`;
  const dl=(q='')=>{$('#rl').innerHTML=list.filter(s=>!q||s.name.toLowerCase().includes(q)||String(s.n)===q).map(s=>`<button class="qrow" data-n="${s.n}" style="width:100%;border:0;border-bottom:1px solid var(--line);background:none;text-align:left;min-height:56px"><span class="qn">${s.n}</span><b>${s.name}<br><small class="muted">${s.ay} ayahs</small></b><span aria-hidden="true">›</span></button>`).join('');$$('[data-n]',app).forEach(b=>b.onclick=()=>go('reader',{n:+b.dataset.n}))};
  if($('#rq'))$('#rq').oninput=e=>dl(e.target.value.trim().toLowerCase());dl();return}
 const n=prm.n,S0=SURAHS[n-1];let data=null,cur=0,repLeft=ui.rep,playing=false;const au=new Audio();au.preload='auto';
 app.innerHTML=`<h1>${S0.name}</h1><p class="muted small" style="margin-top:-6px">${S0.ay} ayahs · ${RECITERS[ui.rec]} · Text: Tanzil (Uthmani) via Al Quran Cloud</p>
 <div class="rd-bar"><button class="btn pri rd-big" id="pp" aria-label="Play">▶</button><button class="btn" id="pv" aria-label="Previous ayah">⏮</button><button class="btn" id="nx" aria-label="Next ayah">⏭</button><button class="btn" id="rp" aria-label="Repeat">🔁 ×${ui.rep}</button><button class="btn" id="mm">${ui.mem?'Show text':'Memorize'}</button><button class="btn" id="st" aria-label="Settings">⚙︎</button><span class="small muted" id="pos"></span></div>
 <div class="card" id="rset" style="display:none;margin-bottom:10px"><div class="two"><div><label>Reciter</label><select id="rr">${Object.entries(RECITERS).map(([k,v])=>`<option value="${k}" ${ui.rec===k?'selected':''}>${v}</option>`).join('')}</select></div><div><label>Translation</label><select id="rt"><option value="none">None</option><option value="en" ${ui.tr==='en'?'selected':''}>English (Sahih International)</option><option value="ru" ${ui.tr==='ru'?'selected':''}>Русский (Кулиев)</option><option value="uz" ${ui.tr==='uz'?'selected':''}>Oʻzbekcha (Sodik)</option></select></div><div><label>Text size</label><input type="range" id="fs" min="22" max="44" value="${ui.fs}"></div></div>
 <button class="btn sm" id="dl" style="margin-top:10px">Download this surah’s audio for offline</button> <span class="small muted" id="dls"></span></div>
 <div id="ays"><p class="muted">Loading…</p></div>`;
 const ays=$('#ays');ays.style.setProperty('--qfs',ui.fs+'px');
 const url=i=>QAUD+ui.rec+'/'+data[0].ayahs[i].number+'.mp3';
 const mark=()=>{$$('.rd-ay',ays).forEach((e,i)=>e.classList.toggle('cur',i===cur));$('#pos').textContent=`Ayah ${cur+1} of ${S0.ay}`};
 const playAt=i=>{cur=i;repLeft=ui.rep;mark();const el=$$('.rd-ay',ays)[i];if(el)el.scrollIntoView({block:'center',behavior:'smooth'});au.src=url(i);au.play().then(()=>{playing=true;ACTIVE={kind:'quran'};$('#pp').textContent='⏸'}).catch(()=>{toast('Couldn’t play — check the internet connection or download the audio first.');playing=false;$('#pp').textContent='▶'})};
 au.onended=()=>{if(repLeft>1){repLeft--;au.currentTime=0;au.play();return}if(cur<data[0].ayahs.length-1)playAt(cur+1);else{playing=false;ACTIVE=null;$('#pp').textContent='▶';const r=rec(p);r.quran.sessions++;if(!r.quran.surahs.includes(n))r.quran.surahs.push(n);save();toast('Surah complete — Masha’Allah')}};
 $('#pp').onclick=()=>{if(!data)return;if(playing){au.pause();playing=false;ACTIVE=null;$('#pp').textContent='▶'}else if(au.src&&au.currentTime>0&&!au.ended){au.play();playing=true;ACTIVE={kind:'quran'};$('#pp').textContent='⏸'}else playAt(cur)};
 $('#pv').onclick=()=>{if(data&&cur>0)playAt(cur-1)};$('#nx').onclick=()=>{if(data&&cur<data[0].ayahs.length-1)playAt(cur+1)};
 $('#rp').onclick=()=>{ui.rep=ui.rep>=5?1:ui.rep+1;repLeft=ui.rep;$('#rp').textContent='🔁 ×'+ui.rep};
 $('#mm').onclick=()=>{ui.mem=!ui.mem;$('#mm').textContent=ui.mem?'Show text':'Memorize';$$('.rd-ar',ays).forEach(e=>e.classList.toggle('hide',ui.mem))};
 $('#st').onclick=()=>{const s=$('#rset');s.style.display=s.style.display==='none'?'':'none'};
 $('#rr').onchange=e=>{ui.rec=e.target.value;if(playing)playAt(cur)};$('#rt').onchange=e=>{ui.tr=e.target.value;load()};$('#fs').oninput=e=>{ui.fs=+e.target.value;ays.style.setProperty('--qfs',ui.fs+'px')};
 $('#dl').onclick=async()=>{if(!data||!('caches'in window)){toast('Offline download works in the installed app');return}const c=await caches.open('llc-quran-audio');let k=0;for(let i=0;i<data[0].ayahs.length;i++){try{await c.add(url(i))}catch(e){}k++;$('#dls').textContent=`${k}/${data[0].ayahs.length}`}$('#dls').textContent='Ready offline ✓'};
 const stop=()=>{au.pause();ACTIVE=null};const obs=setInterval(()=>{if(!ays.isConnected){stop();clearInterval(obs)}},500);
 async function load(){try{data=await qFetch(n,ui.tr)}catch(e){ays.innerHTML=`<div class="empty">The Quran text and recitation need an internet connection the first time.${location.hostname.includes('claude')?' In this Claude preview they can’t load at all — use the installed app.':' Connect once, open the surah, and it will be saved for offline reading.'}</div>`;return}
  const ar=data[0].ayahs,tr=data[1]?data[1].ayahs:null;
  ays.innerHTML=ar.map((a,i)=>{let t=a.text,bs='';if(i===0&&n!==1&&n!==9){const w=t.split(' ');if(w[0].startsWith('بِسْمِ')&&w.length>4){bs=w.slice(0,4).join(' ');t=w.slice(4).join(' ')}}return `<div class="rd-ay" data-i="${i}">${bs?`<p class="rd-ar" style="text-align:center;font-size:.85em">${esc(bs)}</p>`:''}<p class="rd-ar ${ui.mem?'hide':''}">${esc(t)}<span class="rd-num">${a.numberInSurah}</span></p>${tr?`<p class="rd-tr">${esc(tr[i].text)}</p>`:''}<div class="row" style="margin-top:6px"><button class="btn sm" data-pl="${i}">▶ Play from here</button></div></div>`}).join('');
  $$('[data-pl]',ays).forEach(b=>b.onclick=()=>playAt(+b.dataset.pl));$$('.rd-ar',ays).forEach(e=>e.onclick=()=>{if(e.classList.contains('hide'))e.classList.remove('hide')});mark()}
 load();
};
