// ================= DOTS AND BOXES (g/dotsboxes.js) =================
// Draw one line at a time between two dots. Close the fourth side of a box to win it and go again. Most boxes wins.
// n × n boxes. Lines: 0…n(n+1)-1 lie flat (row by row), then n(n+1) that stand up. 1 = gold, -1 = green.
const DB={
 start:n=>({n,e:new Int8Array(2*n*(n+1)),b:new Int8Array(n*n),t:1}),
 sides(n,k){const x=k%n,y=(k/n)|0,V=n*(n+1);return[y*n+x,(y+1)*n+x,V+y*(n+1)+x,V+y*(n+1)+x+1]},
 near(n,e){const V=n*(n+1),o=[];if(e<V){const x=e%n,y=(e/n)|0;if(y)o.push((y-1)*n+x);if(y<n)o.push(y*n+x)}else{const z=e-V,x=z%(n+1),y=(z/(n+1))|0;if(x)o.push(y*n+x-1);if(x<n)o.push(y*n+x)}return o},
 cnt:(s,k)=>DB.sides(s.n,k).reduce((a,i)=>a+(s.e[i]?1:0),0),
 free:s=>[...s.e.keys()].filter(i=>!s.e[i]),
 make(s,i){const z={n:s.n,e:s.e.slice(),b:s.b.slice(),t:s.t};z.e[i]=s.t;let got=0;for(const k of DB.near(s.n,i))if(DB.cnt(z,k)===4){z.b[k]=s.t;got++}if(!got)z.t=-s.t;return z},
 over:s=>s.b.every(Boolean),
 // how many boxes the next side can take in a row after this line
 run(s){let z={...s},n=0;for(;;){const i=DB.free(z).find(q=>DB.near(z.n,q).some(k=>DB.cnt(z,k)===3));if(i==null)return n;const t=z.t,a=z.b.filter(Boolean).length;z=DB.make(z,i);z.t=t;n+=z.b.filter(Boolean).length-a}},
 score(s){return DB.free(s).map(i=>{const z=DB.make(s,i),got=z.b.filter(Boolean).length-s.b.filter(Boolean).length;return[i,got?got*10:-DB.run(z)*4]}).sort((a,b)=>b[1]-a[1])},
 LV:[26,14,8,3,.4],
 think(s,lv){return BGK.noisy(DB.score(s),DB.LV[lv])},
};
const DBT={gold:{en:'Gold’s turn',uz:'Tilla rang navbati',ru:'Ход золотых',ar:'دور الذهبي'},green:{en:'Green’s turn',uz:'Yashil rang navbati',ru:'Ход зелёных',ar:'دور الأخضر'},
 again2:{en:'You closed a box: go again!',uz:'Katakni yopdingiz: yana chizing!',ru:'Квадрат закрыт — ходи ещё раз!',ar:'أغلقت مربعًا: العب مرة أخرى!'},count:{en:'Gold {a} · Green {b}',uz:'Tilla {a} · Yashil {b}',ru:'Золотые {a} · Зелёные {b}',ar:'الذهبي {a} · الأخضر {b}'},
 goldW:{en:'Gold has more boxes. Good game, both of you!',uz:'Tilla rangda kataklar koʻproq. Ikkalangiz ham yaxshi oʻynadingiz!',ru:'У золотых больше квадратов. Вы оба молодцы!',ar:'لدى الذهبي مربعات أكثر. أحسنتما كلاكما!'},greenW:{en:'Green has more boxes. Good game, both of you!',uz:'Yashil rangda kataklar koʻproq. Ikkalangiz ham yaxshi oʻynadingiz!',ru:'У зелёных больше квадратов. Вы оба молодцы!',ar:'لدى الأخضر مربعات أكثر. أحسنتما كلاكما!'},
 hintGo:{en:'Try this line. Don’t draw the third side of a box if you can help it.',uz:'Shu chiziqni sinab koʻring. Iloji boʻlsa, katakning uchinchi tomonini chizmang.',ru:'Попробуй эту линию. Старайся не рисовать третью сторону квадрата.',ar:'جرّب هذا الخط. حاول ألا ترسم الضلع الثالث لأي مربع.'},line:{en:'Line {n}',uz:'{n}-chiziq',ru:'Линия {n}',ar:'الخط {n}'}};
G('dotsboxes',{title:'Dots and Boxes',subj:'Logic',ages:[6,11],desc:'Join the dots, close boxes and plan ahead.',
 t4:{en:'Dots and Boxes',uz:'Nuqtalar va kataklar',ru:'Точки и квадраты',ar:'النقاط والمربعات'},
 d4:{en:'Join the dots, close boxes and plan ahead.',uz:'Nuqtalarni tutashtiring, kataklarni yoping va oldindan oʻylang.',ru:'Соединяй точки, закрывай квадраты и думай наперёд.',ar:'صِل النقاط وأغلق المربعات وخطّط مسبقًا.'},
 how:{en:'Tap between two dots to draw a line. Draw the fourth side of a box and it is yours, and you go again. When every box is closed, the side with more boxes wins.',uz:'Chiziq chizish uchun ikki nuqta orasini bosing. Katakning toʻrtinchi tomonini chizsangiz, u sizniki boʻladi va yana yurasiz. Hamma kataklar yopilganda, katagi koʻp tomon yutadi.',ru:'Нажми между двумя точками, чтобы провести линию. Проведи четвёртую сторону квадрата — он твой, и ты ходишь ещё раз. Когда все квадраты закрыты, побеждает тот, у кого их больше.',ar:'اضغط بين نقطتين لترسم خطًا. إذا رسمت الضلع الرابع لمربع يصبح لك وتلعب مرة أخرى. عندما تُغلق كل المربعات يفوز من لديه مربعات أكثر.'},
 run(ctx){BGK.css();
 css('dbcss',`.dbw{max-width:440px;margin:0 auto;direction:ltr}.dbw svg{width:100%;height:auto;display:block;touch-action:manipulation}.dbw .dln{cursor:pointer;outline:none}.dbw .dln .l{stroke:#E0D3BB;stroke-width:5;stroke-linecap:round}.dbw .dln:hover .l,.dbw .dln:focus-visible .l{stroke:#B08A3E;stroke-width:8}.dbw .dln.hnt .l{stroke:#2F6F8F;stroke-width:9}.dbw .g{stroke:#D69A22;stroke-width:8;stroke-linecap:round}.dbw .r{stroke:#3F7A55;stroke-width:8;stroke-linecap:round}.dbw .z{stroke-width:12}`);
 const p=ctx.p,MODES=[['cpu',BGK.T.vs],['two',BGK.T.two]],mode=p.dbMode==='two'?'two':'cpu',cpu=mode==='cpu',life=BGK.life(ctx),t=(k,o)=>BGK.t(DBT,k,o),A=langAttr(),n=cpu?[3,3,4,4,5][tier(ctx,5)]:4;
 let H=[DB.start(n)],hint=-1,help=0,wait=false,last=-1;const cur=()=>H[H.length-1],num=q=>cur().b.filter(v=>v===q).length,fresh=()=>ACT.dotsboxes.run(ctx);
 function play(i){const a=cur().t;H.push(DB.make(cur(),i));last=i;hint=-1;wait=false;sfx('tap');const s=cur(),end=DB.over(s);if(!end&&cpu&&s.t<0){wait=true;draw();life.later(()=>play(DB.think(cur(),tier(ctx,5))),700);return}draw(!end&&s.t===a?t('again2'):'');
  if(end)life.later(()=>{const d=num(1)-num(-1);if(cpu&&d>0)ctx.win(t('win'),!help,fresh,'logic');else if(cpu&&d<0)ctx.lose(t('lose'),fresh);else{ctx.play('logic');draw(t(d>0?'goldW':d<0?'greenW':'draw'))}},900)}
 function draw(msg=''){const s=cur(),end=DB.over(s),G0=100,P=24,sz=n*G0+2*P,V=n*(n+1);
  const xy=i=>{if(i<V){const x=i%n,y=(i/n)|0;return[P+x*G0,P+y*G0,P+(x+1)*G0,P+y*G0]}const z=i-V,x=z%(n+1),y=(z/(n+1))|0;return[P+x*G0,P+y*G0,P+x*G0,P+(y+1)*G0]};
  const at=i=>{const[a,b,c,d]=xy(i);return`x1="${a}" y1="${b}" x2="${c}" y2="${d}"`},hit=i=>{const[a,b,c,d]=xy(i),mx=(a+c)/2,my=(b+d)/2;return`${mx-50},${my} ${mx},${my-50} ${mx+50},${my} ${mx},${my+50}`};
  BGK.paint(ctx.el,`<div class="bgk">${BGK.modes(ctx,MODES,mode)}<p class="bgt" aria-live="polite"${A}>${esc(end?'':wait?t('cpu'):cpu?t('you'):t(s.t>0?'gold':'green'))}</p><div class="dbw"><svg viewBox="0 0 ${sz} ${sz}">
   ${[...s.b].map((v,k)=>v?`<g transform="translate(${P+(k%n)*G0} ${P+((k/n)|0)*G0})"><rect x="6" y="6" width="88" height="88" rx="12" fill="${v>0?'#F4DB9A':'#B9D8BF'}"/><g transform="translate(26 26) scale(1.2)">${v>0?'<path d="M20 6l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#D69A22"/>':'<rect x="11" y="11" width="18" height="18" rx="3" fill="#3F7A55" transform="rotate(45 20 20)"/>'}</g></g>`:'').join('')}
   ${[...s.e].map((v,i)=>v?`<line ${at(i)} class="${v>0?'g':'r'} ${i===last?'z':''}"/>`:`<g class="dln ${hint===i?'hnt':''}" data-i="${i}" role="button" tabindex="${end||wait?-1:0}" aria-label="${esc(t('line',{n:i+1}))}"><polygon points="${hit(i)}" fill="transparent"/><line class="l" ${at(i)}/></g>`).join('')}
   ${[...Array((n+1)*(n+1))].map((_,i)=>`<circle cx="${P+(i%(n+1))*G0}" cy="${P+((i/(n+1))|0)*G0}" r="9" fill="#4A3720" pointer-events="none"/>`).join('')}</svg></div>
   <div class="fb ok" id="fb" aria-live="polite"${A}>${esc(msg||(hint>=0?t('hintGo'):''))}</div><p style="font-weight:800;margin:4px 0"${A}>${esc(t('count',{a:num(1),b:num(-1)}))}</p>
   <div class="bgb"><button class="btn" id="bh"${end||wait?' disabled':''}${A}>${esc(t('hint'))}</button><button class="btn" id="bu"${H.length<2||wait||end?' disabled':''}${A}>${esc(t('undo'))}</button><button class="btn" id="bn"${A}>${esc(t(end?'again':'fresh'))}</button></div></div>`);
  $$('[data-m]',ctx.el).forEach(x=>x.onclick=()=>{p.dbMode=x.dataset.m;save();ACT.dotsboxes.run(ctx)});
  $$('.dln',ctx.el).forEach(x=>{x.onclick=()=>{if(!wait&&!end)play(+x.dataset.i)};x.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();x.onclick()}}});
  $('#bh',ctx.el).onclick=()=>{help++;hint=DB.score(s)[0][0];draw()};
  $('#bu',ctx.el).onclick=()=>{help++;do H.pop();while(cpu&&H.length>1&&cur().t<0);hint=-1;last=-1;draw()};
  if(end)$('#bn',ctx.el).onclick=fresh;else BGK.bindNew($('#bn',ctx.el),DBT,()=>H.length>1,fresh)}
 draw()}
});
