// ================= REVERSI (g/reversi.js) =================
// Standard Reversi rules: a disc must trap a line of the other side's discs, which all turn over. No move = the turn passes.
// When neither side can move, most discs wins. 1 = light, -1 = dark. The child plays light and moves first in this app.
const RV={
 D:[-9,-8,-7,-1,1,7,8,9],
 W:[90,-25,10,6,6,10,-25,90,-25,-40,1,1,1,1,-40,-25,10,1,4,3,3,4,1,10,6,1,3,2,2,3,1,6],
 start(){const b=new Int8Array(64);b[27]=b[36]=1;b[28]=b[35]=-1;return{b,t:1}},
 flips(b,i,t){if(b[i])return[];const F=[];for(const d of RV.D){const L=[];let q=i;for(;;){const x=q&7;q+=d;if(q<0||q>63||Math.abs((q&7)-x)>1)break;if(b[q]===-t){L.push(q);continue}if(b[q]===t)F.push(...L);break}}return F},
 moves(s){const M=[];for(let i=0;i<64;i++)if(RV.flips(s.b,i,s.t).length)M.push(i);return M},
 make(s,i){const b=s.b.slice();RV.flips(s.b,i,s.t).forEach(q=>b[q]=s.t);b[i]=s.t;return{b,t:-s.t}},
 count:(b,t)=>b.filter(v=>v===t).length,
 over(s){return !RV.moves(s).length&&!RV.moves({b:s.b,t:-s.t}).length},
 val(s){let v=0,n=0;for(let i=0;i<64;i++)if(s.b[i]){n++;v+=s.b[i]*RV.W[i<32?i:(7-(i>>3))*8+(i&7)]}v*=s.t;if(n>54)return v/4+12*(RV.count(s.b,s.t)-RV.count(s.b,-s.t));return v+5*(RV.moves(s).length-RV.moves({b:s.b,t:-s.t}).length)},
 find(s,d,a,z){const M=RV.moves(s);if(!M.length){const o={b:s.b,t:-s.t};if(!RV.moves(o).length)return 1000*Math.sign(RV.count(s.b,s.t)-RV.count(s.b,-s.t));return-RV.find(o,d-1,-z,-a)}if(d<=0)return RV.val(s);for(const m of M){const v=-RV.find(RV.make(s,m),d-1,-z,-a);if(v>=z)return v;if(v>a)a=v}return a},
 score(s,d){return RV.moves(s).map(m=>[m,-RV.find(RV.make(s,m),d-1,-1e9,1e9)]).sort((a,b)=>b[1]-a[1])},
 LV:[[1,150],[1,70],[1,30],[2,14],[3,0]],
 think(s,lv){const[d,n]=RV.LV[lv];return BGK.noisy(RV.score(s,d),n)},
};
const RVT={count:{en:'Light {a} · Dark {b}',uz:'Oqlar {a} · Qoralar {b}',ru:'Светлые {a} · Тёмные {b}',ar:'الفاتحة {a} · الداكنة {b}'},
 passL:{en:'Light has no move, so dark goes again.',uz:'Oqlarda yurish yoʻq, qoralar yana yuradi.',ru:'У светлых нет хода, тёмные ходят ещё раз.',ar:'لا نقلة للفاتحة، فتلعب الداكنة مرة أخرى.'},passD:{en:'Dark has no move, so light goes again.',uz:'Qoralarda yurish yoʻq, oqlar yana yuradi.',ru:'У тёмных нет хода, светлые ходят ещё раз.',ar:'لا نقلة للداكنة، فتلعب الفاتحة مرة أخرى.'},
 hintGo:{en:'Try this square. Corners are strong: they never turn over.',uz:'Shu katakni sinab koʻring. Burchaklar kuchli: ular hech qachon agʻdarilmaydi.',ru:'Попробуй эту клетку. Углы — самые сильные: их нельзя перевернуть.',ar:'جرّب هذا المربع. الزوايا قوية: لا تنقلب أبدًا.'},
 lt:{en:'light',uz:'oq',ru:'светлая',ar:'فاتح'},dk:{en:'dark',uz:'qora',ru:'тёмная',ar:'داكن'},empty:{en:'empty',uz:'boʻsh',ru:'пусто',ar:'فارغ'}};
const RV_SVG=v=>`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="21.5" r="16" fill="rgb(0 0 0/.25)"/><circle cx="20" cy="20" r="16" fill="${v>0?'#FFF8E7':'#26332A'}" stroke="${v>0?'#9A7B48':'#0F1711'}" stroke-width="1.5"/><path d="M20 11l2.6 6.4L29 20l-6.4 2.6L20 29l-2.6-6.4L11 20l6.4-2.6z" fill="${v>0?'#E6D3A4':'#4C6653'}"/></svg>`;
G('reversi',{title:'Reversi',subj:'Logic',ages:[7,11],desc:'Trap a line of discs to turn them all to your colour.',
 t4:{en:'Reversi',uz:'Reversi',ru:'Реверси',ar:'ريفيرسي'},
 d4:{en:'Trap a line of discs to turn them all to your colour.',uz:'Donalar qatorini oʻrab oling va hammasini oʻz rangingizga agʻdaring.',ru:'Зажми ряд фишек и переверни их все в свой цвет.',ar:'حاصر صفًا من الأقراص لتقلبها كلها إلى لونك.'},
 how:{en:'You play the light discs. Tap a green dot to place one. Every dark disc between your new disc and another of yours turns light. When nobody can move, the side with more discs wins.',uz:'Siz oq donalar bilan oʻynaysiz. Dona qoʻyish uchun yashil nuqtani bosing. Yangi donangiz bilan boshqa donangiz orasidagi hamma qora donalar oqqa aylanadi. Hech kim yura olmasa, donasi koʻp tomon yutadi.',ru:'Ты играешь светлыми. Нажми на зелёную точку, чтобы поставить фишку. Все тёмные фишки между новой и другой твоей станут светлыми. Когда ходов больше нет, побеждает тот, у кого больше фишек.',ar:'أنت تلعب بالأقراص الفاتحة. اضغط نقطة خضراء لتضع قرصًا. كل الأقراص الداكنة بين قرصك الجديد وقرص آخر لك تصبح فاتحة. عندما لا يستطيع أحد اللعب يفوز من لديه أقراص أكثر.'},
 run(ctx){BGK.css();
 const p=ctx.p,MODES=[['cpu',BGK.T.vs],['two',BGK.T.two]],mode=p.rvMode==='two'?'two':'cpu',cpu=mode==='cpu',id='reversi-'+mode,life=BGK.life(ctx),t=(k,o)=>BGK.t(RVT,k,o),A=langAttr();
 let H=[RV.start()],hint=-1,help=0,wait=false,end=false,last=-1;const sv=BGK.load(p,id);if(sv&&sv.b&&sv.b.length===64){H=[{b:Int8Array.from(sv.b),t:sv.t}];help=sv.help||0}
 const cur=()=>H[H.length-1],keep=()=>{const s=cur();BGK.store(p,id,end?null:{b:[...s.b],t:s.t,help})},fresh=()=>{H=[RV.start()];hint=-1;help=0;wait=false;end=false;last=-1;BGK.store(p,id,null);draw()};
 function settle(){let s=cur(),m='';end=RV.over(s);if(!end&&!RV.moves(s).length){m=t(s.t>0?'passL':'passD');H[H.length-1]=s={b:s.b,t:-s.t}}keep();
  draw(m);if(end)life.later(()=>{const d=RV.count(s.b,1)-RV.count(s.b,-1);if(cpu&&d>0)ctx.win(t('win'),!help,fresh,'logic');else if(cpu&&d<0)ctx.lose(t('lose'),fresh);else{ctx.play('logic');draw(t(d>0?'lightW':d<0?'darkW':'draw'))}},900);
  else if(cpu&&s.t<0){wait=true;draw(m);life.later(()=>{const q=RV.think(cur(),tier(ctx,5));wait=false;play(q)},m?1500:750)}}
 function play(i){H.push(RV.make(cur(),i));last=i;hint=-1;sfx('tap');settle()}
 function draw(msg=''){const s=cur(),M=end||wait?[]:RV.moves(s);
  BGK.paint(ctx.el,`<div class="bgk">${BGK.modes(ctx,MODES,mode)}<p class="bgt" aria-live="polite"${A}>${esc(end?'':wait?t('cpu'):cpu?t('you'):t(s.t>0?'light':'dark'))}</p><div class="bgw"><div class="b8" style="gap:1px;background:#3E5A41">${[...s.b].map((v,i)=>`<button data-i="${i}" style="background:#8FB08A" class="${M.includes(i)?'go':''} ${last===i?'last':''} ${hint===i?'hnt':''}" aria-label="${'abcdefgh'[i&7]}${(i>>3)+1}: ${esc(t(v>0?'lt':v<0?'dk':'empty'))}">${v?RV_SVG(v):''}</button>`).join('')}</div></div>
   <div class="fb ok" id="fb" aria-live="polite"${A}>${esc(msg||(hint>=0?t('hintGo'):''))}</div><p style="font-weight:800;margin:4px 0"${A}>${esc(t('count',{a:RV.count(s.b,1),b:RV.count(s.b,-1)}))}</p>
   <div class="bgb"><button class="btn" id="bh"${end||wait?' disabled':''}${A}>${esc(t('hint'))}</button><button class="btn" id="bu"${H.length<2||wait||end?' disabled':''}${A}>${esc(t('undo'))}</button><button class="btn" id="bn"${A}>${esc(t(end?'again':'fresh'))}</button></div></div>`);
  $$('[data-m]',ctx.el).forEach(x=>x.onclick=()=>{p.rvMode=x.dataset.m;save();ACT.reversi.run(ctx)});
  $$('[data-i]',ctx.el).forEach(x=>x.onclick=()=>{const i=+x.dataset.i;if(!end&&!wait&&M.includes(i))play(i)});
  $('#bh',ctx.el).onclick=()=>{help++;hint=RV.score(s,2)[0][0];keep();draw()};
  $('#bu',ctx.el).onclick=()=>{help++;do H.pop();while(cpu&&H.length>1&&cur().t<0);hint=-1;last=-1;keep();draw()};
  if(end)$('#bn',ctx.el).onclick=fresh;else BGK.bindNew($('#bn',ctx.el),RVT,()=>H.length>1||!!sv,fresh)}
 if(cpu&&cur().t<0||RV.over(cur()))settle();else draw()}
});
