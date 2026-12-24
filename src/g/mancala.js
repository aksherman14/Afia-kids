// ================= MANCALA (g/mancala.js) =================
// Kalah rules, the best-known form of mancala: 6 cups a side, 4 seeds in each. Sow one seed at a time to the right, into your own
// store but not the other's. Last seed in your store = go again. Last seed in your own empty cup takes it and the cup across, if that has seeds.
// When one side is empty, the other side keeps its seeds. Cups 0–5 = near side, 6 = near store, 7–12 = far side, 13 = far store.
const MC={
 start:()=>({c:[4,4,4,4,4,4,0,4,4,4,4,4,4,0],t:1}),
 moves(s){const o=s.t>0?0:7;return[0,1,2,3,4,5].map(i=>i+o).filter(i=>s.c[i])},
 // path = every cup a seed is dropped into, in order; take = cup across when a capture happens
 make(s,i){const c=s.c.slice(),my=s.t>0?6:13,no=19-my;let n=c[i],q=i;const path=[];c[i]=0;while(n){q=(q+1)%14;if(q===no)continue;c[q]++;n--;path.push(q)}
  let take=-1;const mine=s.t>0?q<6:q>6&&q<13;if(mine&&c[q]===1&&c[12-q]){take=12-q;c[my]+=c[take]+1;c[take]=c[q]=0}
  const z={c,t:q===my?s.t:-s.t,path,take,again:q===my};const sum=a=>c.slice(a,a+6).reduce((x,y)=>x+y,0);
  if(!sum(0)||!sum(7)){c[6]+=sum(0);c[13]+=sum(7);for(let k=0;k<6;k++)c[k]=c[k+7]=0;z.end=true}return z},
 find(s,d,a,z){if(s.end||d<=0)return(s.c[6]-s.c[13])*s.t*(s.end?3:1);for(const m of MC.moves(s)){const n=MC.make(s,m),v=n.t===s.t?MC.find(n,d-1,a,z):-MC.find(n,d-1,-z,-a);if(v>=z)return v;if(v>a)a=v}return a},
 score(s,d){return MC.moves(s).map(m=>{const n=MC.make(s,m);return[m,n.t===s.t?MC.find(n,d-1,-1e9,1e9):-MC.find(n,d-1,-1e9,1e9)]}).sort((a,b)=>b[1]-a[1])},
 LV:[[1,8],[1,4],[2,2],[4,1],[7,0]],
 think(s,lv){const[d,n]=MC.LV[lv];return BGK.noisy(MC.score(s,d),n)},
};
const MCT={near:{en:'Bottom side’s turn',uz:'Pastki tomon navbati',ru:'Ход нижней стороны',ar:'دور الجهة السفلى'},far:{en:'Top side’s turn',uz:'Yuqori tomon navbati',ru:'Ход верхней стороны',ar:'دور الجهة العليا'},
 nearW:{en:'The bottom side wins. Good game, both of you!',uz:'Pastki tomon yutdi. Ikkalangiz ham yaxshi oʻynadingiz!',ru:'Нижняя сторона выиграла. Вы оба молодцы!',ar:'فازت الجهة السفلى. أحسنتما كلاكما!'},farW:{en:'The top side wins. Good game, both of you!',uz:'Yuqori tomon yutdi. Ikkalangiz ham yaxshi oʻynadingiz!',ru:'Верхняя сторона выиграла. Вы оба молодцы!',ar:'فازت الجهة العليا. أحسنتما كلاكما!'},
 again:{en:'Play again',uz:'Yana oʻynash',ru:'Играть ещё',ar:'العب مرة أخرى'},more:{en:'The last seed went into the store: go again!',uz:'Oxirgi urugʻ omborga tushdi: yana bir marta!',ru:'Последнее зёрнышко попало в амбар — ещё ход!',ar:'سقطت آخر بذرة في المخزن: العب مرة أخرى!'},
 took:{en:'The last seed landed in an empty cup and took the seeds across!',uz:'Oxirgi urugʻ boʻsh chuqurchaga tushib, qarshidagi urugʻlarni oldi!',ru:'Последнее зёрнышко попало в пустую лунку и забрало зёрна напротив!',ar:'سقطت آخر بذرة في حفرة فارغة فأخذت البذور المقابلة!'},
 hintGo:{en:'Try this cup.',uz:'Shu chuqurchani sinab koʻring.',ru:'Попробуй эту лунку.',ar:'جرّب هذه الحفرة.'},cup:{en:'Cup {i}: {n} seeds',uz:'{i}-chuqurcha: {n} ta urugʻ',ru:'Лунка {i}, зёрен: {n}',ar:'الحفرة {i}: {n} بذور'},store:{en:'Store',uz:'Ombor',ru:'Амбар',ar:'المخزن'}};
G('mancala',{title:'Mancala',subj:'Logic',ages:[6,11],desc:'Sow seeds around the board and collect the most in your store.',
 t4:{en:'Mancala',uz:'Mankala',ru:'Манкала',ar:'المنقلة'},
 d4:{en:'Sow seeds around the board and collect the most in your store.',uz:'Urugʻlarni taxta boʻylab bittadan tashlang va omboringizga eng koʻp yigʻing.',ru:'Раскладывай зёрна по лункам и собери в свой амбар больше всех.',ar:'وزّع البذور حول اللوحة واجمع أكبر عدد في مخزنك.'},
 how:{en:'Tap one of your cups in the bottom row. Its seeds drop one by one to the right. Your store is on the right. If the last seed lands in it, go again! If it lands in your own empty cup, you take the seeds across. Most seeds wins.',uz:'Pastki qatordagi chuqurchalaringizdan birini bosing. Urugʻlar bittadan oʻngga tushadi. Omboringiz oʻng tomonda. Oxirgi urugʻ omborga tushsa, yana yurasiz! Oʻzingizning boʻsh chuqurchangizga tushsa, qarshidagi urugʻlarni olasiz. Urugʻi koʻp yutadi.',ru:'Нажми на одну из своих лунок в нижнем ряду. Зёрна по одному падают вправо. Твой амбар справа. Если последнее зёрнышко попало в него, ходи ещё раз! Если оно попало в твою пустую лунку, забери зёрна напротив. Побеждает тот, у кого больше зёрен.',ar:'اضغط إحدى حفرك في الصف السفلي. تسقط البذور واحدة واحدة نحو اليمين. مخزنك على اليمين. إذا سقطت آخر بذرة فيه فالعب مرة أخرى! وإذا سقطت في حفرة فارغة لك تأخذ البذور المقابلة. من يجمع بذورًا أكثر يفوز.'},
 run(ctx){BGK.css();
 css('mncss',`.mnb{display:grid;grid-template-columns:1fr repeat(6,minmax(0,1fr)) 1fr;grid-template-rows:auto auto;gap:5px;direction:ltr;background:#8A6138;border-radius:26px;padding:10px 8px;max-width:560px;margin:0 auto;box-shadow:var(--sh)}
 .mnb .cup,.mnb .sto{position:relative;border:0;border-radius:22px;background:#5F3F20;box-shadow:inset 0 4px 9px rgb(0 0 0/.45);min-width:0;min-height:0!important;padding:0;color:#FFF3D6;font-weight:900;font-size:18px}.mnb .sto.me{grid-column:8}.mnb .cup{height:96px;border-radius:18px}.mnb .sto{grid-row:1/3;grid-column:1;display:grid;place-items:center;font-size:24px}
 .mnb .cup svg{position:absolute;inset:4px 2px 24px;width:calc(100% - 4px);height:calc(100% - 28px)}.mnb .cup b{position:absolute;bottom:5px;left:0;right:0}.mnb .cup.on{outline:3px solid #F0CB68;cursor:pointer}.mnb .cup.hnt{outline:5px solid #8FD0E6}.mnb .cup.lit,.mnb .sto.lit{background:#A9793F}.mnb .cup:disabled{opacity:1}`);
 const p=ctx.p,MODES=[['cpu',BGK.T.vs],['two',BGK.T.two]],mode=p.mcMode==='two'?'two':'cpu',cpu=mode==='cpu',id='mancala-'+mode,life=BGK.life(ctx),t=(k,o)=>BGK.t(MCT,k,o),A=langAttr();
 let H=[MC.start()],show=null,lit=-1,hint=-1,help=0,wait=false;const sv=BGK.load(p,id);if(sv&&sv.c&&sv.c.length===14){H=[{c:sv.c,t:sv.t}];help=sv.help||0}
 const cur=()=>H[H.length-1],keep=()=>{const s=cur();BGK.store(p,id,s.end?null:{c:s.c,t:s.t,help})},fresh=()=>{H=[MC.start()];show=null;lit=-1;hint=-1;help=0;wait=false;BGK.store(p,id,null);draw()};
 const seeds=n=>`<svg viewBox="0 0 30 62" aria-hidden="true">${[...Array(Math.min(n,18))].map((_,i)=>`<ellipse cx="${6+(i%3)*9+((i/3|0)%2?1:-.5)}" cy="${56-(i/3|0)*9.5}" rx="4.4" ry="3.9" fill="${['#E9C46A','#D98E4A','#F1DFB0'][(i*2+(i/3|0))%3]}" stroke="#4A2F14" stroke-width=".8"/>`).join('')}</svg>`;
 // drop the seeds one at a time so the child can count along
 function play(i){const s=cur(),z=MC.make(s,i),c=s.c.slice();c[i]=0;wait=true;hint=-1;H.push(z);keep();let k=0;const step=()=>{if(k<z.path.length){lit=z.path[k++];c[lit]++;show=c;draw();life.later(step,z.path.length>12?130:220);return}
   show=null;lit=-1;wait=false;const m=z.take>=0?t('took'):z.again&&!z.end?t('more'):'';draw(m);
   if(z.end)life.later(()=>{const d=z.c[6]-z.c[13];if(cpu&&d>0)ctx.win(t('win'),!help,fresh,'logic');else if(cpu&&d<0)ctx.lose(t('lose'),fresh);else{ctx.play('logic');draw(t(d>0?'nearW':d<0?'farW':'draw'))}},1000);
   else if(cpu&&z.t<0)reply(m)};show=c;draw();life.later(step,150)}
 function reply(m){wait=true;draw(m);life.later(()=>play(MC.think(cur(),tier(ctx,5))),1100)}
 function draw(msg=''){const s=cur(),c=show||s.c,M=wait||s.end?[]:MC.moves(s),far=[12,11,10,9,8,7],turn=s.end&&!wait?'':wait&&cpu&&(show?H[H.length-2]:s).t<0?t('cpu'):cpu?t('you'):t((show?H[H.length-2]:s).t>0?'near':'far');
  const cup=(i,n)=>`<button class="cup ${M.includes(i)?'on':''} ${lit===i?'lit':''} ${hint===i?'hnt':''}" data-i="${i}"${M.includes(i)?'':' disabled'} aria-label="${esc(t('cup',{i:n+1,n:c[i]}))}">${seeds(c[i])}<b>${c[i]}</b></button>`,sto=i=>`<div class="sto ${i===6?'me':''} ${lit===i?'lit':''}" role="img" aria-label="${esc(t('store'))}: ${c[i]}">${c[i]}</div>`;
  BGK.paint(ctx.el,`<div class="bgk">${BGK.modes(ctx,MODES,mode)}<p class="bgt" aria-live="polite"${A}>${esc(turn)}</p><div class="mnb">${sto(13)}${far.map((i,n)=>cup(i,n)).join('')}${sto(6)}${[0,1,2,3,4,5].map(i=>cup(i,i)).join('')}</div>
   <div class="fb ok" id="fb" aria-live="polite"${A}>${esc(msg||(hint>=0?t('hintGo'):''))}</div><div class="bgb"><button class="btn" id="bh"${!M.length?' disabled':''}${A}>${esc(t('hint'))}</button><button class="btn" id="bu"${H.length<2||wait||s.end?' disabled':''}${A}>${esc(t('undo'))}</button><button class="btn" id="bn"${wait&&show?' disabled':''}${A}>${esc(t(s.end?'again':'fresh'))}</button></div></div>`);
  $$('[data-m]',ctx.el).forEach(x=>x.onclick=()=>{p.mcMode=x.dataset.m;save();ACT.mancala.run(ctx)});
  $$('[data-i]',ctx.el).forEach(x=>x.onclick=()=>{const i=+x.dataset.i;if(M.includes(i))play(i)});
  $('#bh',ctx.el).onclick=()=>{help++;hint=MC.score(s,5)[0][0];keep();draw()};
  $('#bu',ctx.el).onclick=()=>{help++;do H.pop();while(cpu&&H.length>1&&cur().t<0);hint=-1;keep();draw()};
  if(s.end)$('#bn',ctx.el).onclick=fresh;else BGK.bindNew($('#bn',ctx.el),MCT,()=>H.length>1||!!sv,fresh)}
 draw();if(cpu&&cur().t<0)reply('')}
});
