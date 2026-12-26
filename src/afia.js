// ================= AFIA SHELL: Parent Hub, Learn, Shop, Reports, Settings (components documented in DESIGN.md) =================
css('afiacss',`.ttl{margin:6px 0 14px}.sub2{font-family:var(--afia-serif);font-size:26px;font-weight:700;margin:18px 0 10px}
.lrows{display:grid;gap:10px}
.lrow{display:flex;align-items:center;gap:14px;width:100%;min-height:58px;padding:10px 16px;border:1px solid var(--line);border-radius:var(--afia-radius);background:var(--card);box-shadow:var(--sh);text-align:left;color:var(--ink)}
.lrow .li{width:30px;height:30px;flex:none;color:var(--brass);display:grid;place-items:center}.lrow .li svg{width:28px;height:28px}
.lrow .lt{flex:1;min-width:0;display:flex;flex-direction:column}.lrow .lt b{font-family:var(--afia-serif);font-size:21px;font-weight:700;line-height:1.15}.lrow .lt small{font-family:var(--afia-serif);font-size:16px;color:var(--mut)}
.lrow .chv{width:22px;height:22px;flex:none;color:var(--ink)}
.lrow:active{transform:scale(.985)}
.avt{width:48px;height:48px;flex:none;border-radius:50%;background:var(--pri);color:var(--onpri);display:grid;place-items:center;font-family:var(--afia-serif);font-size:28px;font-weight:700;box-shadow:0 0 0 2px var(--brass)}
.avt.lg{width:72px;height:72px;font-size:42px}
.crow{min-height:68px}.crow .lt b{font-size:24px}
.phead{display:flex;align-items:center;gap:16px;margin:4px 0 16px}.phead h2{font-size:38px;margin:0}
.schip{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:var(--afia-radius-sm);background:var(--soft);font-family:var(--afia-serif);font-size:22px;font-weight:700;color:var(--ink);flex:none}.schip svg{width:18px;height:18px}
.btn.out{background:transparent;border:1.5px solid var(--pri);color:var(--ink);width:100%;font-family:var(--afia-serif);font-size:20px;font-weight:700;border-radius:var(--afia-radius-sm);margin-top:14px}
.dd{position:relative;display:flex;align-items:center;border:1.5px solid var(--pri);border-radius:var(--afia-radius-sm);background:var(--card);min-height:48px}
.dd .di{position:absolute;left:12px;width:22px;height:22px;color:var(--ink);pointer-events:none}.dd .di svg{width:22px;height:22px}
.dd select{appearance:none;-webkit-appearance:none;border:0;background:transparent url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231F2A1D' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") no-repeat right 12px center/20px;padding:8px 40px 8px 44px;font-family:var(--afia-serif);font-size:20px;font-weight:700;min-height:46px;width:100%;color:var(--ink)}
.seg2{display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--line);border-radius:var(--afia-radius-sm);background:var(--card);overflow:hidden}
.seg2 button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:50px;border:0;background:transparent;font-family:var(--afia-serif);font-size:20px;font-weight:700;color:var(--ink)}.seg2 button svg{width:22px;height:22px}
.seg2 button.on{background:var(--pri);color:var(--onpri);border-radius:var(--afia-radius-sm)}
.hubtop{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center}
.btn.pri.afb{border-radius:var(--afia-radius-sm);font-family:var(--afia-serif);font-size:18px;font-weight:700;white-space:nowrap}
.hero{position:relative;display:block;overflow:hidden;margin:16px 0 6px;padding:20px;min-height:190px;border:1px solid var(--line);border-radius:var(--afia-radius);background:linear-gradient(120deg,#ECE4D0 0%,#E4E2CC 55%,#DCDDC4 100%);box-shadow:var(--sh)}
:root[data-theme=dark] .hero{background:var(--card)}
.hero h2{font-size:42px;margin:0}.hero p{font-family:var(--afia-serif);font-size:20px;margin:4px 0 16px;max-width:60%}
.hero img{position:absolute;right:0;top:12px;width:38%;max-width:190px;object-fit:contain}
.hero .row{position:relative;z-index:1}.hero .row{gap:8px;flex-wrap:nowrap}.hero .btn{min-height:42px;border-radius:10px;font-family:var(--afia-serif);font-size:18px;font-weight:700;padding:0 12px}.hero .btn .bi{margin-right:4px}.hero .btn:not(.pri){background:transparent;border:1.5px solid var(--pri)}
.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:96px;border:1px solid var(--line);border-radius:var(--afia-radius-sm);background:var(--card);box-shadow:var(--sh);font-family:var(--afia-serif);font-size:19px;font-weight:700;color:var(--ink)}.tile svg{width:34px;height:34px;color:var(--brass)}
.car{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 10px;margin:0 -14px;padding-inline:14px}
.scard{flex:0 0 82%;max-width:340px;scroll-snap-align:start;display:flex;align-items:stretch;border:1px solid var(--line);border-radius:var(--afia-radius-sm);background:var(--card);box-shadow:var(--sh);overflow:hidden;text-align:left;padding:0;color:var(--ink);min-height:108px}
.scard img,.scard .cph{width:44%;flex:none;object-fit:cover;aspect-ratio:auto}.scard span.st{flex:1;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:12px}.scard b{font-family:var(--afia-serif);font-size:21px;line-height:1.1}
.heart{display:inline-flex;align-items:center;gap:6px;color:var(--brass)}.heart svg{width:22px;height:22px}
.likeb{display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 16px;border-radius:24px;border:1px solid var(--line);background:var(--card);font-weight:800;color:var(--ink)}.likeb svg{width:22px;height:22px;color:var(--brass)}.likeb[aria-pressed=true] svg{fill:var(--brass)}
.lnk{display:flex;align-items:center;justify-content:center;gap:8px;margin:18px auto;background:none;border:0;font-family:var(--afia-serif);font-size:20px;font-weight:700;color:var(--ink);text-decoration:underline;text-underline-offset:3px}.lnk svg{width:24px;height:24px}
.lrow .tog{border:0;padding:0}.lrow input[type=checkbox]{appearance:none;-webkit-appearance:none;width:52px;height:32px;border-radius:99px;background:var(--line);position:relative;flex:none;cursor:pointer;margin:0;transition:background .2s}.lrow input[type=checkbox]::after{content:'';position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform .2s}.lrow input[type=checkbox]:checked{background:var(--pri)}.lrow input[type=checkbox]:checked::after{transform:translateX(20px)}
.btn.offb{width:100%;min-height:54px;margin:0 0 14px;border-radius:var(--afia-radius-sm);font-family:var(--afia-serif);font-size:20px;font-weight:700;background:#7A2E22;border-color:#7A2E22;color:#fff}.btn.offb.on{background:transparent;color:var(--ink);border:1.5px solid var(--pri)}.btn.offb .bi svg{width:22px;height:22px}
.pinwarn{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:14px 0 0;padding:12px 14px;border-radius:var(--afia-radius-sm);border:1.5px solid var(--brass);background:color-mix(in srgb,var(--brass) 8%,var(--card))}.pinwarn b{flex:1 1 100%;font-family:var(--afia-serif);font-size:19px}
.qchk{display:flex;align-items:center;gap:12px;min-height:52px;padding:6px 4px;border-bottom:1px solid var(--line);margin:0;font-weight:600}.qchk .qn{flex:none}.qchk span.nm{flex:1;font-family:var(--afia-serif);font-size:20px;font-weight:700}.qchk .ar{color:var(--brass);font-size:20px}
.guide{padding:16px 18px}.guide h3{margin:0 0 6px}.guide p{margin:0;color:var(--ink)}`);
const AI=(d,sw=1.6)=>`<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const AIC={
 quran:AI('<path d="M16 9c-3-2-8-2.5-12-1.5v12c4-1 9-.5 12 1.5 3-2 8-2.5 12-1.5v-12c-4-1-9-.5-12 1.5zM16 9v12M6 27l10-6 10 6M9 23l-3 4M23 23l3 4"/>'),
 mosque:AI('<path d="M7 27V17h18v10M4 27h24M16 7c-4 2-7 5-7 10h14c0-5-3-8-7-10zM16 7V4M13 27v-5a3 3 0 0 1 6 0v5"/>'),
 book:AI('<path d="M16 8c-3-2-8-2.5-12-1.5v18c4-1 9-.5 12 1.5 3-2 8-2.5 12-1.5v-18c-4-1-9-.5-12 1.5zM16 8v18"/>'),
 game:AI('<path d="M9 10h14a6 6 0 0 1 6 7l-1 4a3 3 0 0 1-5 1l-3-3h-8l-3 3a3 3 0 0 1-5-1l-1-4a6 6 0 0 1 6-7zM10 13v5M7.5 15.5h5M21 14h.01M23 17h.01"/>'),
 family:AI('<circle cx="10" cy="10" r="3"/><circle cx="22" cy="10" r="3"/><circle cx="16" cy="16" r="2.4"/><path d="M4 24c0-3.5 2.6-6 6-6M28 24c0-3.5-2.6-6-6-6M11 26c0-2.8 2.2-5 5-5s5 2.2 5 5"/>'),
 guide:AI('<path d="M5 8l7-2 8 2 7-2v18l-7 2-8-2-7 2zM12 6v18M20 8v18"/>'),
 heart:AI('<path d="M16 26s-10-6.2-10-13a5.5 5.5 0 0 1 10-3.1A5.5 5.5 0 0 1 26 13c0 6.8-10 13-10 13z"/>'),
 pencil:AI('<path d="M6 26l1.5-6L21 6.5a2.8 2.8 0 0 1 4 4L11.5 24zM18 9.5l4 4"/>'),
 layers:AI('<path d="M16 5l12 6-12 6-12-6zM4 17l12 6 12-6"/>'),
 cal:AI('<rect x="5" y="7" width="22" height="20" rx="2"/><path d="M5 13h22M11 4v6M21 4v6"/>'),
 voice:AI('<path d="M5 12v8h5l7 5V7l-7 5zM21 12a5 5 0 0 1 0 8M24 9a9 9 0 0 1 0 14"/>'),
 check:AI('<rect x="5" y="5" width="22" height="22" rx="4"/><path d="M10 16l4 4 8-8"/>'),
 ccheck:AI('<circle cx="16" cy="16" r="11"/><path d="M11 16l4 4 7-8"/>',2.2),
 clock:AI('<circle cx="16" cy="17" r="10"/><path d="M16 11v6l4 2M13 4h6"/>'),
 salah:AI('<path d="M8 27V13l4-4 4 4v14M16 27V15h10v12M4 27h24M12 5v4M10 27v-5h4v5"/>'),
 gift:AI('<path d="M5 13h22v5H5zM7 18h18v9H7zM16 13v14M16 13c-1.5-4-6-5-6-2s6 2 6 2zm0 0c1.5-4 6-5 6-2s-6 2-6 2z"/>'),
 gear:AI('<circle cx="16" cy="16" r="4"/><path d="M16 4v4M16 24v4M4 16h4M24 16h4M7.5 7.5l2.8 2.8M21.7 21.7l2.8 2.8M7.5 24.5l2.8-2.8M21.7 10.3l2.8-2.8"/>'),
 flag:AI('<path d="M7 28V5M7 6h15l-3 5 3 5H7"/>'),
 chart:AI('<path d="M7 27V17M15 27V7M23 27V13M4 27h24"/>'),
 lock:AI('<rect x="7" y="14" width="18" height="13" rx="2"/><path d="M11 14v-4a5 5 0 0 1 10 0v4"/>'),
 puzzle:AI('<path d="M7 10h5a3 3 0 1 1 6 0h5v5a3 3 0 1 1 0 6v5h-5a3 3 0 1 0-6 0H7v-5a3 3 0 1 0 0-6z"/>'),
 star:AI('<path d="M16 4l2.5 6.5 6.5.5-5 4.5 1.6 6.8L16 18.6l-5.6 3.7L12 15.5l-5-4.5 6.5-.5z"/>'),
 shop:AI('<path d="M6 13v14h20V13M4 8l2-4h20l2 4v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM13 27v-7h6v7"/>'),
 user:AI('<circle cx="16" cy="11" r="5"/><path d="M6 27c0-5.5 4.5-9 10-9s10 3.5 10 9"/>'),
 mic:AI('<rect x="12" y="4" width="8" height="14" rx="4"/><path d="M8 15a8 8 0 0 0 16 0M16 23v5"/>'),
 headph:AI('<path d="M5 20v-4a11 11 0 0 1 22 0v4M5 20h5v7H5zM22 20h5v7h-5z"/>'),
 arrow:AI('<path d="M6 16h20M19 9l7 7-7 7"/>',2),
 plus:AI('<path d="M16 7v18M7 16h18"/>',2)};
const CHEV='<svg class="chv" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
// list row: [icon, label, sub, attrs, right-side html]
const lrow=(ic,label,sub,attr,right)=>`<button class="lrow" ${attr||''}><span class="li">${AIC[ic]||ic}</span><span class="lt"><b>${label}</b>${sub?`<small>${sub}</small>`:''}</span>${right!=null?right:CHEV}</button>`;
const initial=k=>esc((Array.from(shortName(k)||'?')[0]||'?').toUpperCase());
const crow=(k,attr)=>`<button class="lrow crow" ${attr}><span class="avt">${initial(k)}</span><span class="lt"><b>${esc(shortName(k))}</b></span>${CHEV}</button>`;
const pickKid=()=>{const ks=kids();if(!ks.some(k=>k.id===SES.ui.pk))SES.ui.pk=(ks[0]||{}).id;return byId(SES.ui.pk)};
const bindGo=app=>$$('[data-go]',app).forEach(b=>b.onclick=()=>{if(b.dataset.pk)SES.ui.pk=b.dataset.pk;if(b.dataset.aptab)(SES.ui.ap=SES.ui.ap||{tab:'ap',f:'fit',open:{}}).tab=b.dataset.aptab;go(b.dataset.go,b.dataset.prm?JSON.parse(b.dataset.prm):{})});
const storyCovers=k=>{const all=k?[...storyOrder(k,'prophets'),...storyOrder(k,'muslims')]:[...PROPHETS,...STORIES];return all.filter(s=>s.cover!==null)};

// ---------- Parent Hub ----------
VIEWS.hub=app=>{if(!guard(app))return;pvMigrate();const ks=kids(),k=pickKid();
 const me=P(),pos=(k&&k.rd&&k.rd.pos)||(me.rd&&me.rd.pos)||{n:1,i:0},sur=SURAHS[pos.n-1]||SURAHS[0];
 const liked=k&&k.liked||[];const sts=storyCovers(k).slice(0,8);
 app.innerHTML=`<h1 class="ttl">Parent Hub</h1>
 ${ks.length?`<div class="hubtop"><label class="dd"><span class="di">${AIC.user}</span><select id="hk" aria-label="Choose a child">${ks.map(x=>`<option value="${x.id}" ${x===k?'selected':''}>${esc(shortName(x))}</option>`).join('')}</select></label><button class="btn pri afb" id="kmode">Open Kids Mode <span class="bi" style="margin:0 0 0 4px">${AIC.arrow}</span></button></div>`
 :`<div class="card"><h2>Add your first child</h2><button class="btn pri" id="add1">+ Add a child</button></div>`}
 ${ks.length?`<button class="btn offb ${pauseOn()?'on':''}" id="offall" style="margin-top:12px"><span class="bi">${AIC.lock}</span>${pauseOn()?'Turn kids’ screens back on':'Turn off all kids’ screens'}</button>`:''}
 ${(()=>{const np=S.demo?[]:ks.filter(x=>!x.kpin&&!x.kpinNone);return np.length?`<div class="pinwarn"><b>Set a PIN so children can’t open each other’s profiles</b>${np.map(x=>`<button class="btn sm" data-go="pman" data-prm='${JSON.stringify({pid:x.id,pin:1})}'>Set PIN for ${esc(shortName(x))}</button>`).join('')}</div>`:''})()}
 <section class="hero"><h2>Quran</h2><p>Continue ${esc(sur.name)}</p><div class="row"><button class="btn pri" id="hrd"><span class="bi">${AIC.book}</span>Read</button><button class="btn" id="hls"><span class="bi">${AIC.headph}</span>Listen</button></div><img src="art/stk-quran.webp" alt=""></section>
 <h2 class="sub2">Family Learning</h2>
 <div class="tiles"><button class="tile" data-go="play">${AIC.puzzle}Activities</button><button class="tile" data-go="cat" data-prm='{"s":"Reading"}'>${AIC.book}Reading</button><button class="tile" data-go="stories">${AIC.star}Stories</button></div>
 ${sts.length?`<h2 class="sub2">Popular Stories</h2><div class="car">${sts.map(s=>`<button class="scard" data-st="${s.id}">${covImg(s,'')}<span class="st"><b>${saw(esc(s.name.replace(/\s*\(may Allah[^)]*\)/,'')))}</b>${liked.includes(s.id)?`<span class="heart" aria-label="${esc(shortName(k))} liked this">${AIC.heart.replace('fill="none"','fill="currentColor"')}</span>`:''}</span></button>`).join('')}</div>`:''}`;
 bindGo(app);$$('[data-st]',app).forEach(b=>b.onclick=()=>go('story',{id:b.dataset.st}));
 if($('#hk'))$('#hk').onchange=e=>{SES.ui.pk=e.target.value;VIEWS.hub(app)};
 if($('#add1'))$('#add1').onclick=()=>addChildSheet(()=>VIEWS.hub(app));
 if($('#kmode'))$('#kmode').onclick=()=>{const c=pickKid();if(!c)return;SES.parent=false;SES.prevPid=null;SES.pid=c.id;toast('Kids Mode: '+shortName(c));go('play',{},false,true)};
 if($('#offall'))$('#offall').onclick=()=>{const on=!pauseOn();S.pauseAll={on,at:Date.now(),day:on?todayKey():null};save();toast(on?'All kids’ screens are off until you turn them back on (or tomorrow)':'Kids’ screens are back on');VIEWS.hub(app)};
 $('#hrd').onclick=()=>go('reader',{n:sur.n,i:pos.n===sur.n?pos.i||0:0});
 $('#hls').onclick=()=>go('reader',{n:sur.n,i:pos.n===sur.n?pos.i||0:0,md:'listen'});
};

// ---------- Learn ----------
VIEWS.learn=app=>{if(!guard(app))return;const k=pickKid();
 app.innerHTML=`<h1 class="ttl">Learn</h1><div class="lrows">
 ${lrow('quran','Quran Learning','','data-go="quran"')}${lrow('mosque','Islamic Stories','','data-go="stories"')}${lrow('book','Reading & Languages','','data-go="learnsub" data-prm=\'{"k":"read"}\'')}
 ${lrow('game','Activities & Games','','data-go="play"')}${lrow('family','Family Activities','','data-go="learnsub" data-prm=\'{"k":"fam"}\'')}${lrow('guide','Parent Guides','','data-go="guides"')}</div>
 ${k?`<button class="lnk" data-go="liked">${AIC.heart}Liked Stories</button>`:''}`;bindGo(app)};
VIEWS.learnsub=(app,{k})=>{if(!guard(app))return;
 const L=k==='fam'?['Family Activities',[['quran','Family Quran','Surahs, reviews and Quran approval','p-quran'],['cal','Today’s Mission','Up to five activities a day','p-mission'],['heart','Duas & adhkar','Listen and say them together','duas']]]
  :['Reading & Languages',[['book','Reading','Short passages and questions','cat','Reading'],['pencil','Words & spelling','Letters and words in the child’s own language','cat','Language'],['layers','Language rooms','Arabic, English, Uzbek, Russian, ASL — one room per language','rooms']]];
 app.innerHTML=`<h1 class="ttl">${L[0]}</h1><div class="lrows">${L[1].map(([ic,t,d,v,s])=>lrow(ic,t,d,`data-go="${v}"${s?` data-prm='${JSON.stringify({s})}'`:''}`)).join('')}</div>`;bindGo(app)};
VIEWS.guides=app=>{if(!guard(app))return;
 const G=[['Start with Kids Mode','Pick a child on the Parent Hub and tap “Open Kids Mode”. The app switches to that child’s own play screen. Tap “Lock” or “Parent” and enter your PIN to come back.'],
  ['Choose what they can open','Settings → a child → Approvals. Activities that fit the child’s age are on by default; new stories stay off until you turn them on.'],
  ['Set a daily mission','Settings → a child → Daily mission. Up to five activities a day; the child sees them at the top of Play.'],
  ['Keep screen time calm','Settings → a child → Screen time sets daily minutes and play hours. “Pause play” on the Parent dashboard stops play for everyone at once.'],
  ['Quran together','The Quran tab plays real recitation only. Use Read to follow along and Listen for audio. Mark memorised surahs in Family Quran after you hear your child recite.'],
  ['Stories are read by the child','Stories have no read-aloud: children read them themselves (or with you). After reading they can try “Check yourself”.'],
  ['Check progress','Reports shows today or this week for each child; “Full report” has every question answered and lets you report a problem with a question.'],
  ['Back up your family','Settings → Backup & settings saves a backup file you can restore on another device.']];
 app.innerHTML=`<h1 class="ttl">Parent Guides</h1><p class="muted">Short tips for using AFIA Kids. For questions of religious practice, please ask a scholar you trust.</p><div class="lrows">${G.map(([t,d])=>`<div class="card guide"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`};
VIEWS.liked=app=>{if(!guard(app))return;const k=pickKid();if(!k){app.innerHTML='<div class="empty">No children yet.</div>';return}
 const ids=k.liked||[],all=[...STORIES,...PROPHETS],list=ids.map(id=>all.find(s=>s.id===id)).filter(Boolean);
 app.innerHTML=`<h1 class="ttl">Liked Stories</h1>${kids().length>1?`<label class="dd" style="margin-bottom:14px"><span class="di">${AIC.user}</span><select id="lk">${kids().map(x=>`<option value="${x.id}" ${x===k?'selected':''}>${esc(shortName(x))}</option>`).join('')}</select></label>`:''}
 ${list.length?`<div class="lrows">${list.map(s=>lrow('heart',saw(esc(s.name)),'',`data-go="story" data-prm='${JSON.stringify({id:s.id})}'`)).join('')}</div>`:`<div class="empty">${esc(shortName(k))} hasn’t liked a story yet. Children tap the heart on a story page.</div>`}`;
 bindGo(app);if($('#lk'))$('#lk').onchange=e=>{SES.ui.pk=e.target.value;VIEWS.liked(app)}};

// ---------- Shop ----------
VIEWS.shop=app=>{if(!guard(app))return;
 app.innerHTML=`<h1 class="ttl">AFIA Shop</h1><div class="card"><div class="lrow" style="box-shadow:none;border:0;padding:0;margin-bottom:10px"><span class="li">${AIC.shop}</span><span class="lt"><b>Halal shopping for the family</b></span></div>
 <p>In the full AFIA app this tab connects to the AFIA marketplace: books, games and gifts for Muslim families.</p>
 <p class="muted small">There are no purchases inside AFIA Kids. The button below opens afiaon.com in your browser (internet needed).</p>
 <button class="btn pri afb" id="shopgo" style="width:100%">Open afiaon.com <span class="bi" style="margin:0 0 0 4px">${AIC.arrow}</span></button></div>`;
 $('#shopgo').onclick=()=>{try{window.open('https://afiaon.com','_blank','noopener')}catch(e){}}};

// ---------- Reports ----------
VIEWS.reports=app=>{if(!guard(app))return;const ks=kids();
 app.innerHTML=`<h1 class="ttl">Reports</h1><h2 class="sub2">Choose a child</h2>${ks.length?`<div class="lrows">${ks.map(k=>crow(k,`data-go="rep" data-prm='${JSON.stringify({pid:k.id})}'`)).join('')}</div>`:'<div class="empty">No children yet.</div>'}
 ${lrow('chart','Full family report','','data-go="p-reports"')}`;bindGo(app);const fr=$('[data-go="p-reports"]',app);if(fr)fr.style.marginTop='14px'};
VIEWS.rep=(app,{pid})=>{if(!guard(app))return;const k=byId(pid);if(!k)return go('reports',{},false,true);
 const ui=SES.ui.rp=SES.ui.rp||{m:'week'};const T=dayKey(k),keys=ui.m==='day'?[T]:[...Array(7).keys()].map(i=>addDays(T,-i));const t=summarize(k,keys);
 const nS=t.stories,nQ=t.q.sessions,nA=t.tasks;
 const chip=(ic,n)=>`<span class="schip">${AIC[ic]}${n}</span>`;
 app.innerHTML=`<h1 class="ttl">${esc(shortName(k))}’s report</h1>
 <label class="dd" style="margin-bottom:16px"><span class="di">${AIC.cal}</span><select id="rpm" aria-label="Period"><option value="day" ${ui.m==='day'?'selected':''}>Today</option><option value="week" ${ui.m==='week'?'selected':''}>This week</option></select></label>
 <div class="lrows">${lrow('quran','Quran practice',`${nQ} session${nQ===1?'':'s'} • ${mins(t.qsec)} min`,'data-go="p-quran" data-pk="'+k.id+'"',chip('ccheck',nQ))}
 ${lrow('book','Stories read',`${nS} stor${nS===1?'y':'ies'}`,'data-go="stories"',chip('book',nS))}
 ${lrow('puzzle','Activities completed',`${nA} activit${nA===1?'y':'ies'}`,`data-go="p-reports" data-prm='${JSON.stringify({pid:k.id})}'`,chip('puzzle',nA))}
 ${lrow('chart','Full report','Time, accuracy, questions answered',`data-go="p-reports" data-prm='${JSON.stringify({pid:k.id})}'`)}</div>`;
 bindGo(app);$('#rpm').onchange=e=>{ui.m=e.target.value;VIEWS.rep(app,{pid})}};

// ---------- Settings ----------
VIEWS.settings=app=>{if(!guard(app))return;pvMigrate();const ks=kids();
 app.innerHTML=`<h1 class="ttl">Settings</h1><h2 class="sub2">Child profiles</h2>
 <div class="lrows">${ks.map(k=>crow(k,`data-go="pman" data-prm='${JSON.stringify({pid:k.id})}'`)).join('')}</div>
 <button class="btn out" id="addk"><span class="bi">${AIC.plus}</span>Add child</button>
 <h2 class="sub2">Family</h2><div class="lrows">
 ${lrow('chart','Parent dashboard','Today at a glance, pause play','data-go="parent"')}
 ${lrow('quran','Family Quran','Surahs and Quran approval','data-go="p-quran"')}
 ${lrow('flag','Reported questions','','data-go="p-flags"')}
 ${lrow('gear','Backup & settings','Backup, voices, PIN, time zones','data-go="p-settings"')}
 ${lrow('pencil','Send feedback',(S.kfb||[]).length?(S.kfb.length+' from your children'):'','data-go="feedback"')}
 ${typeof CONTENT_PENDING!=='undefined'&&Object.keys(CONTENT_PENDING).length?lrow('layers','Pending content',Object.keys(CONTENT_PENDING).length+' items hidden from children','data-go="pending"'):''}
 ${lrow('lock','Lock parent tools','','id="lockp"','')}</div>`;
 bindGo(app);$('#addk').onclick=()=>addChildSheet(()=>VIEWS.settings(app));$('#lockp').onclick=lockNow};
// set / reset a child's 4-digit PIN (parent area only); "No PIN" allowed for ages 4 and under
function kidPinSheet(k,after){const little=k.age!=null&&k.age<=4;
 const d=pvSheet(`New PIN for ${shortName(k)}`,`<p class="muted small" style="margin:0">${esc(shortName(k))} types these 4 digits to open their profile.</p>${pinBoxes(4,'Child PIN')}<div class="fb bad" id="kpm"></div>`,little?[['No PIN',()=>{k.kpin=null;k.kpinNone=true;save();toast(`${shortName(k)} opens without a PIN`);after&&after()}]]:[]);
 bindPin(d,v=>{k.kpin=v;k.kpinNone=false;save();d.remove();toast(`PIN saved for ${shortName(k)}`);after&&after()})}
VIEWS.pman=(app,{pid,pin})=>{if(!guard(app))return;const k=byId(pid);if(!k)return go('settings',{},false,true);SES.ui.pk=k.id;const r=rec(k),off=!!r.ended,nm=esc(shortName(k));
 const R=(ic,t,v,tab,sub)=>lrow(ic,t,sub||'',`data-go="${v}" data-pk="${k.id}"${tab?` data-aptab="${tab}"`:''}`);
 const nq=Object.keys(k.quran||{}).length,L=limitsFor(k);
 app.innerHTML=`<h1 class="ttl">Manage profile</h1><div class="phead"><span class="avt lg">${initial(k)}</span><h2>${nm}</h2></div>
 <button class="btn offb ${off?'on':''}" id="toff"><span class="bi">${AIC.lock}</span>${off?`Turn ${nm}’s screen back on`:`Turn off ${nm}’s screen now`}</button>
 <div class="lrows">${R('pencil','Edit profile','p-profiles','pf')}${R('layers','Learning level','p-profiles','pf',esc(gradeName(k.grade,k.age)))}${R('cal','Daily mission','p-mission')}
 ${R('clock','Screen time','p-limits','',L.cap?`${L.cap} min a day`:'No daily limit')}${R('book','School','p-school','',(()=>{const s=k.school||{cls:[],hw:[]};return s.cls.length?s.cls.map(c=>c.cname).join(', ')+(s.hw.length?` · ${s.hw.filter(h=>h.done.some(x=>!x)).length} homework open`:''):'Join a class with a code from school'})())}${R('layers','Languages to learn','p-rooms','',(roomsOf(k).map(r=>roomOf(r).n.en).join(', '))||'None')}${lrow('quran','Quran surahs',k.qSet||nq?`${nq} approved`:'Al-Fatihah + last 10',`data-go="psurahs" data-prm='${JSON.stringify({pid:k.id})}'`)}
 ${lrow('lock','Child PIN',k.kpin?'Set · tap to reset':k.kpinNone?'No PIN':'Not set yet','id="kpinr"')}
 <label class="lrow" style="cursor:pointer"><span class="li">${AIC.voice}</span><span class="lt"><b>Game voice</b></span><input type="checkbox" id="gv" ${k.muted?'':'checked'} aria-label="Game voice"></label></div>
 <h2 class="sub2">More for ${nm}</h2><div class="lrows">${R('check','Approvals','p-profiles','ap','What they can open')}${R('salah','Salah reminders','p-salah')}${R('gift','Toy goals','p-goals')}${lrow('chart','Report','',`data-go="rep" data-prm='${JSON.stringify({pid:k.id})}'`)}</div>`;
 bindGo(app);$('#gv').onchange=e=>{k.muted=!e.target.checked;save();toast('Game voice '+(e.target.checked?'on':'off'))};
 $('#toff').onclick=()=>{if(off){r.ended=false;r.unlockAt=Date.now()}else{r.ended=true;r.endAt=Date.now()}save();toast(off?`${shortName(k)}’s screen is back on`:`${shortName(k)}’s screen is off until you unlock it or tomorrow`);VIEWS.pman(app,{pid})};
 const redo=()=>VIEWS.pman(app,{pid});$('#kpinr').onclick=()=>kidPinSheet(k,redo);if(pin&&!k.kpin)kidPinSheet(k,redo)};
// which surahs a child learns (their Quran list; the reader and Family Quran use the same list)
VIEWS.psurahs=(app,{pid})=>{if(!guard(app))return;const k=byId(pid);if(!k)return go('settings',{},false,true);qDefaults(k);k.quran=k.quran||{};const ui=SES.ui.psu=SES.ui.psu||{q:''};
 app.innerHTML=`<h1 class="ttl">Quran surahs</h1><p class="muted">Choose the surahs ${esc(shortName(k))} learns. Only these show in ${esc(shortName(k))}’s Quran reader.</p>
 <input type="search" id="psq" placeholder="Search: name, number or Arabic" value="${esc(ui.q)}"><p class="small" style="margin:10px 0"><span class="tag lv" id="psn"></span></p><div id="psl"></div>`;
 const row=s=>`<label class="qchk"><input type="checkbox" data-qs="${s.n}" ${k.quran[s.n]?'checked':''}><span class="qn">${s.n}</span><span class="nm">${esc(s.name)}</span><span class="ar" dir="rtl" lang="ar">${SURAH_AR[s.n-1]}</span></label>`;
 const dl=()=>{const hit=SURAHS.filter(s=>rdSurahHit(s,ui.q));const am=hit.filter(s=>s.n>=78||s.n===1).sort((a,b)=>surahLearnRank(a.n)-surahLearnRank(b.n)),ot=hit.filter(s=>s.n<78&&s.n!==1);$('#psn').textContent=Object.keys(k.quran).length+' approved';
  $('#psl').innerHTML=(am.length?`<h2 class="sub2">Start here: Al-Fatihah, then from An-Nas back to An-Naba</h2>${am.map(row).join('')}`:'')+(ot.length?`<h2 class="sub2">All other surahs</h2>${ot.map(row).join('')}`:'')||'<div class="empty">No surahs match.</div>';
  $$('[data-qs]',app).forEach(c=>c.onchange=()=>{const n=c.dataset.qs,it=k.quran[n];
   if(c.checked){k.quran[n]={st:'learning',done:0,step:0,due:null};k.qSet=true;save();$('#psn').textContent=Object.keys(k.quran).length+' approved';return}
   const rm=()=>{delete k.quran[n];k.qSet=true;save();$('#psn').textContent=Object.keys(k.quran).length+' approved'};
   if(it&&(it.st==='memorized'||it.done)){c.checked=true;pvConfirm(`Remove ${SURAHS[n-1].name}?`,`${esc(shortName(k))}’s memorization progress for this surah will be lost.`,'Remove',()=>{c.checked=false;rm()})}else rm()})};
 $('#psq').oninput=e=>{ui.q=e.target.value;dl()};dl()};
// "Learning level" lands on the grade field
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.lrow[data-aptab="pf"]');if(b&&/Learning level/.test(b.textContent))setTimeout(()=>{const g=$('#gr');if(g){g.scrollIntoView({block:'center'});g.focus()}},120)},true);
