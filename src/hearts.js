// ================= HEARTS + KID FEEDBACK (integration thread, Dec 22 2026) =================
// Everything here stays on this device. HEART_SYNC and FEEDBACK_SYNC stay false until there is a backend, a privacy notice
// and verified parental consent (COPPA). With them false, nothing is queued and nothing is sent. Stories keep using p.liked.
const HEART_SYNC=false,FEEDBACK_SYNC=false;
const HT={like:{en:'Like',uz:'Yoqdi',ru:'Нравится',ar:'أعجبني'},
 tell:{en:'Tell us what you think',uz:'Fikringni ayt',ru:'Скажи, что думаешь',ar:'أخبرنا برأيك'},
 q:{en:'What do you think?',uz:'Nima deb oʻylaysan?',ru:'Что ты думаешь?',ar:'ما رأيك؟'},
 about:{en:'What is it about?',uz:'Nima haqida?',ru:'О чём это?',ar:'عن ماذا؟'},
 all:{en:'Everything',uz:'Hammasi',ru:'Всё приложение',ar:'كل التطبيق'},
 more:{en:'Tell us more. Please don’t write names or addresses.',uz:'Batafsil yoz. Ism va manzil yozma.',ru:'Расскажи подробнее. Не пиши имена и адреса.',ar:'أخبرنا أكثر. لا تكتب أسماء أو عناوين.'},
 send:{en:'Send to my grown-up',uz:'Kattalarga yuborish',ru:'Отправить взрослому',ar:'أرسل إلى الكبار'},
 pick:{en:'Pick one first.',uz:'Avval bittasini tanla.',ru:'Сначала выбери.',ar:'اختر واحدًا أولًا.'},
 thx:{en:'Thank you! A grown-up will see it.',uz:'Rahmat! Kattalar buni koʻradi.',ru:'Спасибо! Взрослый это увидит.',ar:'شكرًا! سيراه الكبار.'}};
const KFB_MOODS=[['love',{en:'I love it',uz:'Juda yoqdi',ru:'Очень нравится',ar:'أحببته'}],['ok',{en:'It’s OK',uz:'Yaxshi',ru:'Нормально',ar:'لا بأس'}],
 ['hard',{en:'Too hard',uz:'Juda qiyin',ru:'Слишком трудно',ar:'صعب جدًا'}],['broken',{en:'Something is broken',uz:'Nimadir ishlamayapti',ru:'Что-то не работает',ar:'شيء لا يعمل'}]];
const hKids=()=>((S&&S.profiles)||[]).filter(x=>x.role==='child');
function hasHeart(p,k){if(!p)return false;if(k.startsWith('story:'))return (p.liked||[]).includes(k.slice(6));return (p.hearts||[]).includes(k)}
// total = children on this device who hearted it + the shared total from the server (always 0 while HEART_SYNC is false)
function heartCount(k){const remote=HEART_SYNC&&S.heartCounts?(S.heartCounts[k]||0):0;return hKids().filter(x=>hasHeart(x,k)).length+remote}
function toggleHeart(p,k){let on;if(k.startsWith('story:')){const id=k.slice(6);p.liked=p.liked||[];on=!p.liked.includes(id);p.liked=on?[...p.liked,id]:p.liked.filter(x=>x!==id)}
 else{p.hearts=p.hearts||[];on=!p.hearts.includes(k);p.hearts=on?[...p.hearts,k]:p.hearts.filter(x=>x!==k)}
 if(HEART_SYNC)(S.heartOut=S.heartOut||[]).push({k,on,t:Date.now()});// what would leave the device: the item key and +1/-1, no child id or name
 save();return on}
const heartBtn=(p,k)=>{const on=hasHeart(p,k),n=heartCount(k);return `<button class="hrt ${on?'on':''}" data-hk="${esc(k)}" aria-pressed="${on}" aria-label="${esc(L4(HT.like))}">${AIC.heart}<span class="hn">${n||''}</span></button>`};
const kidNow=()=>{const p=P();return p&&p.role==='child'&&!SES.parent?p:null};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.hrt[data-hk]');if(!b)return;const p=kidNow();if(!p)return;e.preventDefault();e.stopPropagation();
 const k=b.dataset.hk,on=toggleHeart(p,k);b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));const n=heartCount(k);const hn=b.querySelector('.hn');if(hn)hn.textContent=n||''},true);
const hWrap=(name,f)=>{const o=VIEWS[name];if(!o)return;VIEWS[name]=function(app,prm){const r=o.apply(this,arguments);try{f(app,prm||{})}catch(e){}return r}};
hWrap('act',(app,{id})=>{const p=kidNow();if(!p||!ACT[id])return;const h=$('.ahead h1',app);if(h&&!$('.hrt',h))h.insertAdjacentHTML('beforeend',' '+heartBtn(p,'act:'+id))});
hWrap('sport',(app,{id})=>{const p=kidNow();if(!p||!id)return;const h=$('h1',app);if(h&&!$('.hrt',h))h.insertAdjacentHTML('beforeend',' '+heartBtn(p,'sport:'+id))});
hWrap('duas',app=>{const p=kidNow();if(!p)return;const r=$('.dur',app),c=$('.duck',app);if(r&&c&&!$('.hrt',r))r.insertAdjacentHTML('beforeend',heartBtn(p,'dua:'+c.dataset.said))});
// stories keep their own like button (#lk); show the total beside it
hWrap('story',(app,{id})=>{const p=kidNow(),lk=$('#lk',app);if(!p||!lk||!id)return;const k='story:'+id;lk.insertAdjacentHTML('afterend',`<span class="hn hlk">${heartCount(k)||''}</span>`);
 lk.addEventListener('click',()=>{const s=$('.hlk',app);if(s)s.textContent=heartCount(k)||''})});
// kid's main page: one quiet link to the feedback page
hWrap('play',app=>{const p=kidNow();if(!p||$('#kfbl',app))return;app.insertAdjacentHTML('beforeend',`<p class="kfbl"${langAttr()}><button class="lnk" id="kfbl">${esc(L4(HT.tell))}</button></p>`);$('#kfbl',app).onclick=()=>go('kfb',{})});
// kid feedback: a mood, what it is about, and (8+) a few words. Saved on this device for a parent to read; never sent.
VIEWS.kfb=app=>{const p=kidNow();if(!p)return go('who',{},false,true);const rec=((p.recent)||[]).filter(id=>ACT[id]).slice(0,5);let mood='';
 app.innerHTML=`<div class="kfb"${langAttr()}><h1>${esc(L4(HT.q))}</h1><div class="kfm">${KFB_MOODS.map(([m,t])=>`<button class="kfmb" data-m="${m}" aria-pressed="false">${esc(L4(t))}</button>`).join('')}</div>
 <label for="kfa">${esc(L4(HT.about))}</label><select id="kfa"><option value="">${esc(L4(HT.all))}</option>${rec.map(id=>`<option value="${id}">${esc(aT(id,ACT[id]))}</option>`).join('')}</select>
 ${(p.age||0)>=8?`<textarea id="kft" rows="3" maxlength="300" placeholder="${esc(L4(HT.more))}"></textarea>`:''}
 <p class="fb" id="kfmsg" role="status"></p><button class="btn pri" id="kfs">${esc(L4(HT.send))}</button></div>`;
 $$('.kfmb',app).forEach(b=>b.onclick=()=>{mood=b.dataset.m;$$('.kfmb',app).forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',String(x===b))})});
 $('#kfs',app).onclick=()=>{if(!mood){$('#kfmsg',app).textContent=L4(HT.pick);return}const t=$('#kft',app);
  (S.kfb=S.kfb||[]).push({pid:p.id,at:new Date().toISOString(),mood,about:$('#kfa',app).value,text:t?t.value.trim().slice(0,300):''});if(S.kfb.length>200)S.kfb=S.kfb.slice(-200);save();
  app.innerHTML=`<div class="kfb"${langAttr()}><h1>${esc(L4(HT.thx))}</h1></div>`;setTimeout(()=>{if(CUR&&CUR.v==='kfb')back()},1600)}};
// parent feedback page: the children's notes, listed by age, with a button to add them to the parent's own message
hWrap('feedback',app=>{const L=(S&&S.kfb)||[];if(!L.length||!SES.parent)return;const ff=$('#ff',app);if(!ff)return;const mn=m=>(KFB_MOODS.find(x=>x[0]===m)||[0,{en:m}])[1].en;
 const line=e=>{const k=(S.profiles||[]).find(x=>x.id===e.pid);return `${e.at.slice(0,10)} · age ${k&&k.age||'?'} · ${mn(e.mood)}${e.about&&ACT[e.about]?' · '+aT(e.about,ACT[e.about]):''}${e.text?' · “'+e.text+'”':''}`};
 ff.insertAdjacentHTML('beforebegin',`<div class="card kfbp"><h2 class="sub2">From your children (${L.length})</h2><p class="small muted">Saved only on this device. Nothing is sent unless you copy it into your own message.</p><ul>${L.slice(-10).reverse().map(e=>`<li>${esc(line(e))}</li>`).join('')}</ul><button type="button" class="btn sm" id="kfadd">Add to my feedback</button> <button type="button" class="btn sm" id="kfclr">Clear</button></div>`);
 $('#kfadd',app).onclick=()=>{const t=$('#ft',app);t.value=(t.value?t.value+'\n\n':'')+'From my children:\n'+L.map(e=>'- '+line(e)).join('\n')};
 $('#kfclr',app).onclick=()=>{S.kfb=[];save();VIEWS.feedback(app)}});
css('hrtcss',`.hrt{display:inline-flex;align-items:center;gap:3px;border:0;background:none;color:var(--mut);cursor:pointer;padding:4px 6px;border-radius:999px;font:inherit;font-size:14px;vertical-align:middle;line-height:1}.hrt svg{width:22px;height:22px}.hrt.on{color:#c93d55}.hrt.on svg path{fill:currentColor}.hrt:focus-visible{outline:2px solid var(--ink)}.hn{font-size:13px;color:var(--mut);min-width:1ch}.hlk{margin-left:4px}
.kfbl{text-align:center;margin:28px 0 8px}.kfbl .lnk{color:var(--mut);font-size:14px}
.kfb{max-width:520px;margin:0 auto}.kfm{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0 18px}.kfmb{padding:16px 10px;border:1.5px solid var(--line,#ddd);border-radius:14px;background:var(--card,#fff);font:inherit;font-size:16px;cursor:pointer;color:var(--ink)}.kfmb.on{border-color:var(--ink);font-weight:600}.kfb select,.kfb textarea{width:100%;margin:6px 0 12px}.kfb .btn{width:100%}.kfbp ul{margin:8px 0 10px;padding-left:18px}.kfbp li{font-size:14px;margin:3px 0}`);
// ================= CONTENT STANDARD: hide pending items from children =================
// CONTENT_PENDING comes from src/content/zpending.js, written by qa/check_content.js. Items there do not meet the standard in CONTRIBUTING.md yet.
const CPEND=typeof CONTENT_PENDING!=='undefined'?CONTENT_PENDING:{};
Object.keys(CPEND).forEach(k=>{const i=k.indexOf(':'),kind=k.slice(0,i),id=k.slice(i+1);const cut=arr=>{const j=arr.findIndex(x=>x.id===id);if(j>=0)arr.splice(j,1)};
 try{if(kind==='act'&&ACT[id])ACT[id].hidden=true;else if(kind==='story')cut(STORIES);else if(kind==='prophet')cut(PROPHETS);else if(kind==='job')cut(JOBS);else if(kind==='sport')cut(SPORTS);else if(kind==='dua')cut(DUAS)}catch(e){}});
VIEWS.pending=app=>{if(!SES.parent)return go('who',{},false,true);const L=Object.entries(CPEND),Sc=typeof CONTENT_SCHOLAR!=='undefined'?CONTENT_SCHOLAR:[];
 app.innerHTML=`<div style="max-width:680px;margin:0 auto"><h1>Pending content</h1><p class="muted">These items are hidden from children until they meet the content standard (art and text for each age, a Read me recording, the right place in the app, sources, and an Islamic flag).</p>
 ${L.length?`<ul class="pendl">${L.map(([k,w])=>`<li><b>${esc(k)}</b><br><span class="small muted">${esc(w.join('; '))}</span></li>`).join('')}</ul>`:'<div class="empty">Nothing is pending.</div>'}
 ${Sc.length?`<h2 class="sub2">Shown, scholar check before launch</h2><ul class="pendl">${Sc.map(k=>`<li>${esc(k)}</li>`).join('')}</ul>`:''}</div>`};
css('pendcss','.pendl{padding-left:18px}.pendl li{margin:8px 0}');
