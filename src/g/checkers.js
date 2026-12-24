// ================= CHECKERS (g/checkers.js) =================
// American checkers rules (English draughts): play on dark squares, men go forward one step, a jump must be taken,
// jumps go on while the same piece can jump, a man that reaches the far row becomes a king and its turn ends,
// kings go one step forward or back. You win when the other side has no move. 80 quiet turns in a row is a draw.
// Pieces: 1 man, 2 king; dark is negative. Light starts at the bottom and moves first in this app.
const CK={
 start(){const b=new Int8Array(64);for(let i=0;i<64;i++)if((i+(i>>3))&1){if(i<24)b[i]=-1;else if(i>=40)b[i]=1}return{b,t:1,h:0}},
 dirs:v=>Math.abs(v)===2?[[-1,-1],[-1,1],[1,-1],[1,1]]:v>0?[[-1,-1],[-1,1]]:[[1,-1],[1,1]],
 jumps(b,i,v,out,path,cap){let any=false;for(const[dy,dx]of CK.dirs(v)){const y=i>>3,x=i&7,Y=y+2*dy,X=x+2*dx;if(X<0||Y<0||X>7||Y>7)continue;const m=(y+dy)*8+x+dx,q=Y*8+X;
   if(b[m]*v>=0||cap.includes(m)||(b[q]&&q!==path[0]))continue;any=true;const c2=[...cap,m],p2=[...path,q];
   if(Math.abs(v)===1&&Y===(v>0?0:7))out.push({p:p2,x:c2});else CK.jumps(b,q,v,out,p2,c2)}
  if(!any&&cap.length)out.push({p:path,x:cap})},
 moves(s){const J=[],M=[];for(let i=0;i<64;i++){const v=s.b[i];if(v*s.t<=0)continue;CK.jumps(s.b,i,v,J,[i],[]);if(!J.length)for(const[dy,dx]of CK.dirs(v)){const Y=(i>>3)+dy,X=(i&7)+dx;if(X>=0&&Y>=0&&X<8&&Y<8&&!s.b[Y*8+X])M.push({p:[i,Y*8+X],x:[]})}}return J.length?J:M},
 make(s,m){const b=s.b.slice(),f=m.p[0],q=m.p[m.p.length-1],v=b[f];b[f]=0;m.x.forEach(i=>b[i]=0);b[q]=v===1&&q<8?2:v===-1&&q>55?-2:v;return{b,t:-s.t,h:m.x.length||Math.abs(v)===1?0:s.h+1}},
 over(s){if(!CK.moves(s).length)return{w:-s.t};if(s.h>=80)return{w:0};return null},
 val(s){let v=0;for(let i=0;i<64;i++){const p=s.b[i];if(!p)continue;const t=p>0?1:-1,y=t>0?7-(i>>3):i>>3,x=i&7;v+=t*(Math.abs(p)===2?175+(x>1&&x<6&&y>1&&y<6?8:0):100+y*3+(y===0?9:0))}return v*s.t},
 find(s,d,a,b,ply){const M=CK.moves(s);if(!M.length)return-9000+ply;if(s.h>=80)return 0;if(d<=0&&!M[0].x.length)return CK.val(s);if(ply>14)return CK.val(s);for(const m of M){const v=-CK.find(CK.make(s,m),d-1,-b,-a,ply+1);if(v>=b)return v;if(v>a)a=v}return a},
 score(s,d){return CK.moves(s).map(m=>[m,-CK.find(CK.make(s,m),d-1,-1e9,1e9,1)]).sort((a,b)=>b[1]-a[1])},
 LV:[[1,110],[1,45],[2,25],[4,8],[5,0]],
 think(s,lv){const[d,n]=CK.LV[lv];return BGK.noisy(CK.score(s,d),n)},
};
const CKT={must:{en:'There is a jump! You must take it.',uz:'Olish mumkin! Uni albatta olish kerak.',ru:'Есть взятие! Бить нужно обязательно.',ar:'توجد قفزة! يجب أن تأخذها.'},
 more:{en:'Keep jumping!',uz:'Olishni davom ettiring!',ru:'Бей дальше!',ar:'واصل القفز!'},
 hintGo:{en:'Try this move.',uz:'Shu yurishni sinab koʻring.',ru:'Попробуй этот ход.',ar:'جرّب هذه النقلة.'},
 left:{en:'Light {a} · Dark {b}',uz:'Oqlar {a} · Qoralar {b}',ru:'Светлые {a} · Тёмные {b}',ar:'الفاتحة {a} · الداكنة {b}'},
 man:{en:'piece',uz:'dona',ru:'шашка',ar:'قطعة'},king:{en:'king',uz:'dama',ru:'дамка',ar:'ملك'},empty:{en:'empty',uz:'boʻsh',ru:'пусто',ar:'فارغ'},
 lt:{en:'light',uz:'oq',ru:'светлые',ar:'فاتح'},dk:{en:'dark',uz:'qora',ru:'тёмные',ar:'داكن'}};
const CK_SVG=v=>{const L=v>0,f=L?'#FFF6E2':'#2F4433',s=L?'#8A6A3A':'#101A12',r=L?'#D9BE8A':'#5C7A60';return `<svg viewBox="0 0 45 45" aria-hidden="true"><ellipse cx="22.5" cy="25.5" rx="17.5" ry="17" fill="${s}"/><circle cx="22.5" cy="22" r="17.5" fill="${f}" stroke="${s}" stroke-width="1.5"/><circle cx="22.5" cy="22" r="12.5" fill="none" stroke="${r}" stroke-width="2"/>${Math.abs(v)===2?`<path d="M13.5 28l-1.5-11 6 5 4.5-8 4.5 8 6-5-1.5 11z" fill="#E2B23F" stroke="#7E612A" stroke-width="1.3" stroke-linejoin="round"/>`:''}</svg>`};
G('checkers',{title:'Checkers',subj:'Logic',ages:[6,11],desc:'Jump over the other side’s pieces and reach the far row to get a king.',
 t4:{en:'Checkers',uz:'Shashka',ru:'Шашки',ar:'الداما'},
 d4:{en:'Jump over the other side’s pieces and reach the far row to get a king.',uz:'Raqib donalari ustidan sakrang va dama olish uchun oxirgi qatorga yeting.',ru:'Перепрыгивай через чужие шашки и дойди до последнего ряда, чтобы получить дамку.',ar:'اقفز فوق قطع الخصم وصِل إلى الصف الأخير لتحصل على ملك.'},
 how:{en:'You play the light pieces. Tap a piece, then a green dot. Pieces move slantwise, one step forward. Jump over a dark piece to take it. If you can jump, you must. Reach the far row to get a king that can go back too.',uz:'Siz oq donalar bilan oʻynaysiz. Donani, keyin yashil nuqtani bosing. Donalar qiyalab bir katak oldinga yuradi. Qora donani olish uchun ustidan sakrang. Olish mumkin boʻlsa, olish shart. Oxirgi qatorga yetgan dona dama boʻladi va orqaga ham yuradi.',ru:'Ты играешь светлыми. Нажми на шашку, потом на зелёную точку. Шашки ходят наискосок на одну клетку вперёд. Перепрыгни через тёмную шашку, чтобы взять её. Если можно бить, бить обязательно. Дойди до последнего ряда — получишь дамку, она ходит и назад.',ar:'أنت تلعب بالقطع الفاتحة. اضغط قطعة ثم نقطة خضراء. تتحرك القطع بشكل مائل خطوة للأمام. اقفز فوق قطعة داكنة لتأخذها. إذا أمكنك القفز فيجب أن تقفز. صِل إلى الصف الأخير لتحصل على ملك يرجع إلى الخلف أيضًا.'},
 run(ctx){BGK.css();
 const p=ctx.p,MODES=[['cpu',BGK.T.vs],['two',BGK.T.two]];let mode=p.ckMode==='two'?'two':'cpu';const cpu=mode==='cpu',id='checkers-'+mode,life=BGK.life(ctx),t=(k,o)=>BGK.t(CKT,k,o),A=langAttr();
 let H=[CK.start()],path=[],hint=null,help=0,wait=false,end=null,last=[];
 const sv=BGK.load(p,id);if(sv&&sv.b&&sv.b.length===64){H=[{b:Int8Array.from(sv.b),t:sv.t,h:sv.h}];help=sv.help||0}
 const cur=()=>H[H.length-1],keep=()=>{const s=cur();BGK.store(p,id,(H.length>1||sv)&&!end?{b:[...s.b],t:s.t,h:s.h,help}:null)};
 function play(m){H.push(CK.make(cur(),m));last=m.p;path=[];hint=null;sfx('tap');end=CK.over(cur());keep();draw();if(end)finish();else if(cpu&&cur().t<0)reply()}
 function reply(){wait=true;draw();life.later(()=>{const m=CK.think(cur(),tier(ctx,5));wait=false;play(m)},650)}
 function finish(){life.later(()=>{if(cpu&&end.w>0)ctx.win(t('win'),!help,fresh,'logic');else if(cpu&&end.w<0)ctx.lose(t('lose'),fresh);else{ctx.play('logic');draw(t(end.w>0?'lightW':end.w<0?'darkW':'draw'))}},700)}
 function fresh(){H=[CK.start()];path=[];hint=null;help=0;wait=false;end=null;last=[];BGK.store(p,id,null);draw()}
 function draw(msg=''){const s=cur(),L=end||wait?[]:CK.moves(s),must=L.length&&L[0].x.length>0,C=path.length?L.filter(m=>path.every((q,k)=>m.p[k]===q)):[];
  // while a long jump is being tapped out, show the piece on its current square and hide the taken ones
  const b=s.b.slice();if(path.length>1){const m=C[0];b[path[path.length-1]]=b[path[0]];b[path[0]]=0;m.x.slice(0,path.length-1).forEach(i=>b[i]=0)}
  const at=path[path.length-1],T=new Set(C.map(m=>m.p[path.length]).filter(q=>q!=null));
  if(!msg)msg=path.length>1?t('more'):hint?t('hintGo'):must?t('must'):'';
  const n=q=>s.b.filter(v=>v*q>0).length,turn=end?'':wait?t('cpu'):cpu?t('you'):t(s.t>0?'light':'dark');
  BGK.paint(ctx.el,`<div class="bgk">${BGK.modes(ctx,MODES,mode)}<p class="bgt" aria-live="polite"${A}>${esc(turn)}</p><div class="bgw"><div class="b8">${[...b].map((v,i)=>`<button data-i="${i}" class="${(i+(i>>3))&1?'d':''} ${i===at?'sel':''} ${T.has(i)?'go':''} ${last.includes(i)?'last':''} ${hint&&hint.p.includes(i)?'hnt':''} ${must&&!path.length&&L.some(m=>m.p[0]===i)?'last':''}" aria-label="${'abcdefgh'[i&7]}${8-(i>>3)}: ${esc(v?t(Math.abs(v)===2?'king':'man')+', '+t(v>0?'lt':'dk'):t('empty'))}">${v?CK_SVG(v):''}</button>`).join('')}</div></div>
   <div class="fb ok" id="fb" aria-live="polite"${A}>${esc(msg)}</div><p class="small muted"${A}>${esc(t('left',{a:n(1),b:n(-1)}))}</p>
   <div class="bgb"><button class="btn" id="bh"${end||wait?' disabled':''}${A}>${esc(t('hint'))}</button><button class="btn" id="bu"${H.length<2||wait||end?' disabled':''}${A}>${esc(t('undo'))}</button><button class="btn" id="bn"${A}>${esc(t(end?'again':'fresh'))}</button></div></div>`);
  $$('[data-m]',ctx.el).forEach(x=>x.onclick=()=>{p.ckMode=x.dataset.m;save();ACT.checkers.run(ctx)});
  $('#bh',ctx.el).onclick=()=>{help++;hint=CK.score(s,4)[0][0];path=[hint.p[0]];keep();draw()};
  $('#bu',ctx.el).onclick=()=>{help++;do H.pop();while(cpu&&H.length>1&&cur().t<0);path=[];hint=null;last=[];keep();draw()};
  if(end)$('#bn',ctx.el).onclick=fresh;else BGK.bindNew($('#bn',ctx.el),CKT,()=>H.length>1||!!sv,fresh);
  $$('[data-i]',ctx.el).forEach(x=>x.onclick=()=>{if(end||wait)return;const i=+x.dataset.i;
   if(T.has(i)){path.push(i);hint=null;const D=L.filter(m=>path.every((q,k)=>m.p[k]===q)),f=D.find(m=>m.p.length===path.length);if(f)play(f);else draw();return}
   if(path.length>1)return;hint=null;path=L.some(m=>m.p[0]===i)&&at!==i?[i]:[];draw()})}
 end=CK.over(cur());draw();if(!end&&cpu&&cur().t<0)reply()}
});
