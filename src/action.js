// ================= ACTION GAMES =================
// SFX: unpitched effects only (filtered noise), per-profile on/off (p.sfxOff) and respects p.muted.
// SFX.tone() is kept only for old callers: it plays an unpitched click, never a note, so no melody can be formed.
const SFX={ac:null,
 get on(){const p=P();return !(p&&(p.muted||p.sfxOff))},
 set on(v){const p=P();if(p){p.sfxOff=!v;save()}},
 noise(kind='tap'){if(!this.on)return;try{this.ac=this.ac||new (window.AudioContext||window.webkitAudioContext)();const a=this.ac,t=a.currentTime;if(a.state==='suspended')a.resume().catch(()=>{});
  const P={tap:[.035,.10,2200],pop:[.06,.14,1400],good:[.09,.12,3000],win:[.22,.10,2600],bad:[.12,.10,500],whoosh:[.25,.08,1200]}[kind]||[.04,.1,2000];
  const len=Math.ceil(a.sampleRate*P[0]),buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,kind==='whoosh'?1:3);
  const src=a.createBufferSource();src.buffer=buf;const f=a.createBiquadFilter();f.type=kind==='bad'?'lowpass':'bandpass';f.frequency.value=P[2];f.Q.value=.7;const g=a.createGain();g.gain.value=P[1];src.connect(f).connect(g).connect(a.destination);src.start(t)}catch(e){}},
 tone(f=440,d=.08,type,v,slide=0){this.noise(f<260||slide<0?'bad':slide>0?'whoosh':d>=.2?'pop':'tap')}};
css('acss',`.arena{position:relative;max-width:var(--mw,520px);margin:0 auto;user-select:none;-webkit-user-select:none}
.arena canvas{display:block;width:100%;border-radius:18px;touch-action:none;background:var(--soft)}
.hud{display:flex;align-items:center;gap:8px;justify-content:space-between;margin-bottom:10px;flex-wrap:wrap}.hud .pill b{font-size:18px}
.ov{position:absolute;inset:0;display:grid;place-items:center;border-radius:18px;background:rgb(27 32 28/.38);z-index:3;cursor:pointer}
.ov .winbox{pointer-events:auto}.ov h3{margin:0 0 4px}
.dpad{display:grid;grid-template-columns:repeat(3,64px);grid-template-rows:repeat(2,56px);gap:6px;justify-content:center;margin-top:12px}
.dpad button{border:0;border-radius:16px;background:var(--pri);color:var(--onpri);font-size:24px}`);
// arena(): shared shell for score games. Success (score ≥ goal) = star (daily cap) + level step + mission credit;
// anything else is logged as play only. Pause button + auto-pause on blur / background / time's-up.
function arena(ctx,{W,H,mw=520,goal,unit,hint}){
 const p=ctx.p;p.best=p.best||{};
 const T=o=>L4h(o);
 const sndL=()=>SFX.on?L4({en:'Sound on',uz:'Ovoz yoqilgan',ru:'Звук вкл.',ar:'الصوت يعمل'}):L4({en:'Sound off',uz:'Ovoz oʻchirilgan',ru:'Звук выкл.',ar:'الصوت مغلق'});
 ctx.el.innerHTML=`<div class="hud"><span class="pill">${T({en:'Score',uz:'Ball',ru:'Очки',ar:'النقاط'})} <b id="sc">0</b></span><span class="pill">${T({en:'Best',uz:'Eng yaxshi',ru:'Рекорд',ar:'الأفضل'})} <b id="bs">${p.best[ctx.id]||0}</b></span><span class="small muted">${T({en:'Star at',uz:'Yulduz:',ru:'Звезда за',ar:'نجمة عند'})} ${goal} ${esc(unit)}</span><span class="row" style="gap:6px"><button class="btn sm" id="pz" aria-label="Pause">${T({en:'Pause',uz:'Pauza',ru:'Пауза',ar:'إيقاف مؤقت'})}</button><button class="btn sm" id="snd" aria-pressed="${SFX.on}">${esc(sndL())}</button></span></div>
 <div class="arena" style="--mw:${mw}px"><canvas></canvas><div class="ov" id="ov"><div class="winbox"><h3>${T({en:'Tap to start',uz:'Boshlash uchun bosing',ru:'Нажми, чтобы начать',ar:'اضغط للبدء'})}</h3><p class="muted small" style="margin:0">${hint}</p></div></div><div class="ov" id="pv" style="display:none"><div class="winbox"><h3>${T({en:'Paused',uz:'Pauza',ru:'Пауза',ar:'متوقف مؤقتًا'})}</h3><p class="muted small" style="margin:0">${T({en:'Tap to continue',uz:'Davom etish uchun bosing',ru:'Нажми, чтобы продолжить',ar:'اضغط للمتابعة'})}</p></div></div></div><div id="extra"></div>`;
 $('#snd',ctx.el).onclick=()=>{SFX.on=!SFX.on;const b=$('#snd',ctx.el);b.textContent=sndL();b.setAttribute('aria-pressed',SFX.on)};
 const cv=$('canvas',ctx.el),g=cv.getContext('2d');let dpr=1;
 const fit=()=>{dpr=Math.min(3,window.devicePixelRatio||1);const w=cv.clientWidth||W;cv.width=Math.round(w*dpr);cv.height=Math.round(w*H/W*dpr);cv.style.height=(w*H/W)+'px';g.setTransform(cv.width/W,0,0,cv.height/H,0,0)};
 fit();const ro=new ResizeObserver(fit);ro.observe(cv);
 const ac=new AbortController();const pv=$('#pv',ctx.el);
 const A={cv,g,W,H,running:false,paused:false,gentle:!!ctx.gentle,
  setScore(s){const e=$('#sc',ctx.el);if(e)e.textContent=s},
  pos(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H}},
  pause(){if(!A.running||A.paused)return;A.paused=true;pv.style.display=''},
  resume(){if(!A.paused)return;A.paused=false;pv.style.display='none'},
  start(fn){$('#ov',ctx.el).onclick=()=>{$('#ov',ctx.el).style.display='none';A.running=true;A.paused=false;sfx('tap');fn()}},
  loop(step){let last=performance.now();const f=t=>{if(!cv.isConnected){ro.disconnect();ac.abort();return}const dt=Math.min(.04,(t-last)/1000);last=t;if(!document.hidden&&!A.paused)step(dt);requestAnimationFrame(f)};requestAnimationFrame(f)},
  end(score,restart){A.running=false;A.paused=false;pv.style.display='none';const best=Math.max(p.best[ctx.id]||0,score),nb=score>(p.best[ctx.id]||0)&&score>0;p.best[ctx.id]=best;$('#bs',ctx.el).textContent=best;
   const got=score>=goal;let st=0;
   if(got)st=logTask(p,ctx.id,{ok:true,first:true,graded:false,skill:'reflexes'});else ctx.play('reflexes');
   const lv=$('.lvl');if(lv&&got){const gg=prog(p,ctx.id);lv.innerHTML=`Level ${gg.lvl}/30&nbsp;${[0,1,2,3,4,5].map(i=>`<i class="${i<gg.n?'f':''}"></i>`).join('')}`;ctx.lvl=gg.lvl}
   if(got)sfx('win');
   const ov=$('#ov',ctx.el);ov.style.display='';ov.onclick=null;
   ov.innerHTML=`<div class="winbox">${st?STAR:''}<p class="wt">${nb?T({en:'New best!',uz:'Yangi rekord!',ru:'Новый рекорд!',ar:'رقم قياسي جديد!'}):got?T({en:'Great game!',uz:'Zoʻr oʻyin!',ru:'Отличная игра!',ar:'لعبة رائعة!'}):T({en:'Good game',uz:'Yaxshi oʻyin',ru:'Хорошая игра',ar:'لعبة جيدة'})}</p><p style="margin:0 0 4px;font-size:20px;font-weight:800">${score} ${esc(unit)}</p><p class="muted small">${st?T({en:'+1 star',uz:'+1 yulduz',ru:'+1 звезда',ar:'+1 نجمة'}):got?T({en:'Goal reached! Today’s stars here are done.',uz:'Maqsadga yetdingiz! Bugungi yulduzlar olingan.',ru:'Цель достигнута! Звёзды на сегодня собраны.',ar:'وصلت للهدف! نجوم اليوم هنا اكتملت.'}):`${T({en:'Reach',uz:'Yulduz uchun',ru:'Набери',ar:'اجمع'})} ${goal} ${esc(unit)} ${T({en:'for a star',uz:'toʻplang',ru:'для звезды',ar:'لتحصل على نجمة'})}`}</p><button class="btn pri">${T({en:'Play again',uz:'Yana oʻynash',ru:'Играть ещё',ar:'العب مرة أخرى'})}</button></div>`;
   $('button',ov).onclick=e=>{e.stopPropagation();ov.style.display='none';A.running=true;restart()}}};
 $('#pz',ctx.el).onclick=()=>A.paused?A.resume():A.pause();
 pv.onclick=e=>{e.stopPropagation();A.resume()};
 const auto=()=>A.pause();addEventListener('blur',auto,{signal:ac.signal});addEventListener('llc-pause',auto,{signal:ac.signal});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)auto()},{signal:ac.signal});
 return A;
}
const burst=(arr,x,y,col,n=14,sp=160)=>{for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=sp*(.4+Math.random()*.8);arr.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.6+Math.random()*.4,col,r:2+Math.random()*3})}};
function drawParts(g,parts,dt,grav=300){for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.life-=dt;if(q.life<=0){parts.splice(i,1);continue}q.vy+=grav*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;g.globalAlpha=Math.min(1,q.life*1.6);g.fillStyle=q.col;g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill()}g.globalAlpha=1}
const AG=(id,o)=>ACT[id]={kind:'game',subj:'Action',...o};
// ---------- shared mode picker (review fix: never more than 4 mode chips at once) ----------
// actModes({modes:[{id,t:{en..},d:{en..}}],cur,max,big}) -> html. Modes are listed best-fit first; the first `max` show,
// the rest wait behind one "More games" chip. Under the chips one line says what the selected mode does.
// actModesBind(root,{modes,cur,onPick(id),instant}) wires it: instant=true calls onPick at once (tab-style),
// otherwise onPick just selects (menu-style, a Start button follows).
const AMT={more:{en:'More games ▾',uz:'Boshqa oʻyinlar ▾',ru:'Ещё игры ▾',ar:'ألعاب أخرى ▾'},less:{en:'Fewer ▴',uz:'Kamroq ▴',ru:'Меньше ▴',ar:'أقل ▴'}};
css('amcss',`.amodes{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 4px}
.amodes button{flex:0 1 auto;min-height:44px;border:2px solid var(--line);border-radius:14px;padding:6px 12px;background:var(--card);color:var(--ink);font:inherit;font-weight:800;cursor:pointer;white-space:normal;text-align:center}
.amodes button.on{border-color:var(--pri);background:var(--pri);color:var(--onpri)}
.amodes button.ammore{border-style:dashed;color:var(--mut);font-weight:700}
.amodes.ambig button{min-height:64px;font-size:18px;padding:8px 16px}
.amodes [hidden]{display:none!important}
.amd{margin:0 0 10px;font-size:14px;color:var(--mut);min-height:1.3em}`);
function actModes({modes,cur,max=4,big=false}){
 const vis=modes.slice(0,max).map(m=>m.id);if(modes.length>max&&!vis.includes(cur)){vis[max-1]=cur}
 const extra=modes.length>max;const sel=modes.find(m=>m.id===cur)||modes[0];
 return `<div class="amodes${big?' ambig':''}" role="group">${modes.map(m=>`<button type="button" data-am="${m.id}" class="${m.id===cur?'on':''}" aria-pressed="${m.id===cur}"${vis.includes(m.id)?'':' hidden data-amx'}>${esc(L4(m.t))}</button>`).join('')}${extra?`<button type="button" class="ammore" data-ammore>${esc(L4(AMT.more))}</button>`:''}</div>${sel&&sel.d?`<p class="amd" data-amd>${esc(L4(sel.d))}</p>`:''}`}
function actModesBind(root,{modes,onPick,instant=false}){
 const box=$('.amodes',root);if(!box)return;const mb=$('[data-ammore]',box);
 if(mb)mb.onclick=()=>{const open=mb.dataset.open==='1';mb.dataset.open=open?'0':'1';$$('[data-amx]',box).forEach(b=>b.hidden=open);mb.textContent=L4(open?AMT.more:AMT.less)};
 $$('[data-am]',box).forEach(b=>b.onclick=()=>{const id=b.dataset.am;b.removeAttribute('data-amx');$$('[data-am]',box).forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
  const m=modes.find(x=>x.id===id),d=$('[data-amd]',root);if(d&&m&&m.d)d.textContent=L4(m.d);try{sfx('tap')}catch(e){}onPick&&onPick(id)})}
