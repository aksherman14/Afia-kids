// ================= FOUR LANTERNS (g/fourrow.js) =================
// Four in a row on a 7 × 6 stand: lanterns drop to the lowest free place; first to line up four wins. Our own name, stand and pieces.
// Cells 0–41, row by row from the top. 1 = gold (the child, moves first), -1 = green.
const FR={
 LINES:(()=>{const L=[];for(let y=0;y<6;y++)for(let x=0;x<7;x++)for(const[a,b]of[[1,0],[0,1],[1,1],[-1,1]]){const X=x+3*a,Y=y+3*b;if(X>=0&&X<7&&Y<6)L.push([0,1,2,3].map(k=>(y+k*b)*7+x+k*a))}return L})(),
 drop(b,c){for(let y=5;y>=0;y--)if(!b[y*7+c])return y*7+c;return -1},
 cols:b=>[3,2,4,1,5,0,6].filter(c=>!b[c]),
 won(b){return FR.LINES.find(l=>b[l[0]]&&l.every(i=>b[i]===b[l[0]]))||null},
 val(b,t){let v=0;for(const l of FR.LINES){let a=0,o=0;for(const i of l){if(b[i]===t)a++;else if(b[i])o++}if(a&&o)continue;if(a)v+=[0,1,6,30,0][a];if(o)v-=[0,1,6,30,0][o]}for(let y=0;y<6;y++)v+=b[y*7+3]*t*3;return v},
 find(b,t,d,a,z,ply){if(FR.won(b))return-5000+ply;const C=FR.cols(b);if(!C.length)return 0;if(d<=0)return FR.val(b,t);for(const c of C){const i=FR.drop(b,c);b[i]=t;const v=-FR.find(b,-t,d-1,-z,-a,ply+1);b[i]=0;if(v>=z)return v;if(v>a)a=v}return a},
 score(b,t,d){b=b.slice();return FR.cols(b).map(c=>{const i=FR.drop(b,c);b[i]=t;const v=-FR.find(b,-t,d-1,-1e9,1e9,1);b[i]=0;return[c,v]}).sort((x,y)=>y[1]-x[1])},
 LV:[[1,26],[2,22],[2,8],[4,4],[5,0]],
 think(b,t,lv){const[d,n]=FR.LV[lv];return BGK.noisy(FR.score(b,t,d),n)},
};
const FRT={gold:{en:'Gold’s turn',uz:'Tilla rang navbati',ru:'Ход золотых',ar:'دور الذهبي'},green:{en:'Green’s turn',uz:'Yashil rang navbati',ru:'Ход зелёных',ar:'دور الأخضر'},
 goldW:{en:'Gold has four in a row. Good game, both of you!',uz:'Tilla rang toʻrttasini terdi. Ikkalangiz ham yaxshi oʻynadingiz!',ru:'У золотых четыре в ряд. Вы оба молодцы!',ar:'الذهبي جمع أربعة في صف. أحسنتما كلاكما!'},greenW:{en:'Green has four in a row. Good game, both of you!',uz:'Yashil rang toʻrttasini terdi. Ikkalangiz ham yaxshi oʻynadingiz!',ru:'У зелёных четыре в ряд. Вы оба молодцы!',ar:'الأخضر جمع أربعة في صف. أحسنتما كلاكما!'},
 win:{en:'Four in a row! You won.',uz:'Toʻrttasi bir qatorda! Siz yutdingiz.',ru:'Четыре в ряд! Победа.',ar:'أربعة في صف! لقد فزت.'},
 full:{en:'The stand is full. It’s a draw!',uz:'Joy qolmadi. Durang!',ru:'Мест больше нет. Ничья!',ar:'امتلأت اللوحة. تعادل!'},
 block:{en:'Look: four in a row is close here.',uz:'Qarang: bu yerda toʻrttasiga oz qoldi.',ru:'Смотри: здесь почти четыре в ряд.',ar:'انظر: هنا اقترب صف من أربعة.'},hintGo:{en:'Try this column.',uz:'Shu ustunni sinab koʻring.',ru:'Попробуй этот столбик.',ar:'جرّب هذا العمود.'},col:{en:'Column {n}',uz:'{n}-ustun',ru:'Столбик {n}',ar:'العمود {n}'}};
const FR_SVG=v=>{const f=v>0?'#E9B93F':'#3F7A55',s=v>0?'#8A6416':'#1F4430',g=v>0?'#FFF0BE':'#BFE0C4';return `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="${f}" stroke="${s}" stroke-width="2"/>${v>0?`<path d="M20 8l3.5 8.5L32 20l-8.5 3.5L20 32l-3.5-8.5L8 20l8.5-3.5z" fill="${g}"/>`:`<rect x="12.5" y="12.5" width="15" height="15" rx="2" fill="${g}" transform="rotate(45 20 20)"/>`}</svg>`};
G('fourrow',{title:'Four Lanterns',subj:'Logic',ages:[5,11],desc:'Drop lanterns into the stand and line up four in a row before the other side does.',
 t4:{en:'Four Lanterns',uz:'Toʻrtta fonus',ru:'Четыре фонаря',ar:'أربعة فوانيس'},
 d4:{en:'Drop lanterns into the stand and line up four in a row before the other side does.',uz:'Fonuslarni ustunlarga tashlang va raqibdan oldin toʻrttasini bir qatorga tering.',ru:'Опускай фонари в столбики и собери четыре в ряд раньше соперника.',ar:'أسقط الفوانيس في الأعمدة واجمع أربعة في صف قبل الخصم.'},
 how:{en:'Tap a column to drop your gold lantern. Get four in a row: across, up or slantwise. Watch the green ones and block them!',uz:'Tilla fonusni tashlash uchun ustunni bosing. Toʻrttasini bir qatorga tering: yoniga, tikkasiga yoki qiyalab. Yashillarga qarab turing va yoʻlini toʻsing!',ru:'Нажми на столбик, чтобы опустить золотой фонарь. Собери четыре в ряд: вбок, вверх или наискосок. Следи за зелёными и мешай им!',ar:'اضغط عمودًا لإسقاط فانوسك الذهبي. اجمع أربعة في صف: أفقيًا أو عموديًا أو مائلًا. راقب الخضراء وامنعها!'},
 run(ctx){BGK.css();
 css('frcss',`.bgk .frb{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));direction:ltr;max-width:460px;margin:0 auto;background:#7A5530;border-radius:18px;padding:8px 6px;box-shadow:var(--sh)}
 .bgk .frb button{display:grid;grid-template-rows:repeat(6,auto);gap:6px;padding:4px 3px;border:0;background:none;border-radius:12px;min-width:0;touch-action:manipulation}.bgk .frb button:hover:not(:disabled),.bgk .frb button.hnt{background:rgb(255 240 190/.35)}.bgk .frb button:disabled{opacity:1}
 .bgk .frb i{display:block;aspect-ratio:1;border-radius:50%;background:#F3E6CB;box-shadow:inset 0 2px 5px rgb(60 40 15/.4)}.bgk .frb i svg{width:100%;height:100%;display:block}.bgk .frb i.w{box-shadow:0 0 0 4px #FFF6D8}.bgk .frb i.new svg{animation:frd .28s ease-in}
 @keyframes frd{from{transform:translateY(-160%)}}@media (prefers-reduced-motion:reduce){.bgk .frb i.new svg{animation:none}}`);
 const p=ctx.p,MODES=[['cpu',BGK.T.vs],['two',BGK.T.two]],mode=p.frMode==='two'?'two':'cpu',cpu=mode==='cpu',life=BGK.life(ctx),t=(k,o)=>BGK.t(FRT,k,o),A=langAttr();
 let b=new Int8Array(42),turn=1,hist=[],help=0,hint=-1,wait=false,end=null;
 const fresh=()=>{b=new Int8Array(42);turn=1;hist=[];help=0;hint=-1;wait=false;end=null;draw()};
 function play(c){const i=FR.drop(b,c);if(i<0)return;b[i]=turn;hist.push(i);turn=-turn;hint=-1;sfx('tap');const w=FR.won(b);end=w?{w:b[w[0]],l:w}:FR.cols(b).length?null:{w:0,l:[]};draw();
  if(end)life.later(()=>{if(cpu&&end.w>0)ctx.win(t('win'),!help,fresh,'logic');else if(cpu&&end.w<0)ctx.lose(t('lose'),fresh);else{ctx.play('logic');draw(t(end.w>0?'goldW':end.w<0?'greenW':'full'))}},900);
  else if(cpu&&turn<0){wait=true;draw();life.later(()=>{const c=FR.think(b,-1,tier(ctx,5));wait=false;play(c)},600)}}
 function draw(msg=''){const say=end?'':wait?t('cpu'):cpu?t('you'):t(turn>0?'gold':'green');
  BGK.paint(ctx.el,`<div class="bgk">${BGK.modes(ctx,MODES,mode)}<p class="bgt" aria-live="polite"${A}>${esc(say)}</p><div class="frb">${[0,1,2,3,4,5,6].map(c=>`<button data-i="${c}" class="${hint===c?'hnt':''}" aria-label="${esc(t('col',{n:c+1}))}"${end||wait||b[c]?' disabled':''}>${[0,1,2,3,4,5].map(y=>{const i=y*7+c;return `<i class="${end&&end.l.includes(i)?'w':''} ${hist[hist.length-1]===i?'new':''}">${b[i]?FR_SVG(b[i]):''}</i>`}).join('')}</button>`).join('')}</div>
   <div class="fb ok" id="fb" aria-live="polite"${A}>${esc(msg)}</div><div class="bgb"><button class="btn" id="bh"${end||wait?' disabled':''}${A}>${esc(t('hint'))}</button><button class="btn" id="bu"${!hist.length||wait||end?' disabled':''}${A}>${esc(t('undo'))}</button><button class="btn" id="bn"${A}>${esc(t(end?'again':'fresh'))}</button></div></div>`);
  $$('[data-m]',ctx.el).forEach(x=>x.onclick=()=>{p.frMode=x.dataset.m;save();ACT.fourrow.run(ctx)});
  $$('[data-i]',ctx.el).forEach(x=>x.onclick=()=>play(+x.dataset.i));
  $('#bh',ctx.el).onclick=()=>{help++;const Z=FR.score(b,turn,4),near=FR.LINES.some(l=>{const s=l.reduce((a,i)=>a+b[i],0);return Math.abs(s)===3});hint=Z[0][0];draw(t(near?'block':'hintGo'))};
  $('#bu',ctx.el).onclick=()=>{help++;do{b[hist.pop()]=0;turn=-turn}while(cpu&&hist.length&&turn<0);hint=-1;draw()};
  if(end)$('#bn',ctx.el).onclick=fresh;else BGK.bindNew($('#bn',ctx.el),FRT,()=>hist.length>0,fresh)}
 draw();ctx.say(L4(ACT.fourrow.how))}
});
