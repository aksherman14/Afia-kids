// ================= CHESS (g/chess.js) =================
// Standard chess rules (FIDE Laws of Chess): castling, en passant, promotion, check, checkmate, stalemate, 50-move rule,
// threefold repetition and not enough pieces. Four modes: learn each piece, mate-in-one puzzles, the computer, two players.
// The rules engine below has no page code, so qa/test_board_engines.js can check it move by move.
// Squares 0–63 from the top left (a8) to the bottom right (h1). Pieces: 1 pawn 2 knight 3 bishop 4 rook 5 queen 6 king; dark is negative.
const CH={
 N:[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]],B:[[1,1],[1,-1],[-1,1],[-1,-1]],R:[[1,0],[-1,0],[0,1],[0,-1]],
 V:[0,100,320,330,500,900,0],
 fen(f){const[b,t,c,e,h]=f.split(' '),a=new Int8Array(64);let i=0;for(const x of b){if(x==='/')continue;if(x>='1'&&x<='8'){i+=+x;continue}const k=' pnbrqk'.indexOf(x.toLowerCase());a[i++]=x===x.toLowerCase()?-k:k}
  let cr=0;if(c&&c!=='-')for(const x of c)cr|={K:1,Q:2,k:4,q:8}[x];return{b:a,t:t==='b'?-1:1,c:cr,e:e&&e!=='-'?(8-+e[1])*8+'abcdefgh'.indexOf(e[0]):-1,h:+h||0}},
 toFen(s){let o='';for(let y=0;y<8;y++){let n=0;for(let x=0;x<8;x++){const v=s.b[y*8+x];if(!v){n++;continue}if(n){o+=n;n=0}const c=' pnbrqk'[Math.abs(v)];o+=v>0?c.toUpperCase():c}if(n)o+=n;if(y<7)o+='/'}
  const c=(s.c&1?'K':'')+(s.c&2?'Q':'')+(s.c&4?'k':'')+(s.c&8?'q':'');return o+(s.t>0?' w ':' b ')+(c||'-')+' '+(s.e<0?'-':'abcdefgh'[s.e&7]+(8-(s.e>>3)))+' '+s.h},
 start:()=>CH.fen('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0'),
 // is square q attacked by side t?
 hit(b,q,t){const x=q&7,y=q>>3;const at=(X,Y)=>X>=0&&Y>=0&&X<8&&Y<8?b[Y*8+X]*t:0;
  if(at(x-1,y+t)===1||at(x+1,y+t)===1)return true;
  for(const[a,c]of CH.N)if(at(x+a,y+c)===2)return true;
  for(let k=0;k<8;k++){const d=k<4?CH.B[k]:CH.R[k-4];let X=x+d[0],Y=y+d[1],n=1;while(X>=0&&Y>=0&&X<8&&Y<8){const v=b[Y*8+X]*t;if(v){if(v===5||(n===1&&v===6)||(v===3&&k<4)||(v===4&&k>3))return true;break}X+=d[0];Y+=d[1];n++}}
  return false},
 king(b,t){for(let i=0;i<64;i++)if(b[i]===6*t)return i;return -1},
 check(s,t=s.t){const k=CH.king(s.b,t);return k>=0&&CH.hit(s.b,k,-t)},
 // a move is from | to<<6 | promotion<<12 | (en passant)<<15 | (castling)<<16
 pseudo(s,cap){const b=s.b,t=s.t,M=[];const add=(f,q,z=0)=>M.push(f|q<<6|z);
  for(let i=0;i<64;i++){const v=b[i]*t;if(v<=0)continue;const x=i&7,y=i>>3;
   if(v===1){const f=i-8*t,last=t>0?0:7,pr=q=>{if(q>>3===last){for(const z of[5,4,3,2])add(i,q,z<<12)}else add(i,q)};
    if(f>=0&&f<64&&!b[f]&&(!cap||f>>3===last)){pr(f);if(!cap&&y===(t>0?6:1)&&!b[f-8*t])add(i,f-8*t)}
    for(const d of[-1,1]){if(x+d<0||x+d>7)continue;const q=f+d;if(q<0||q>63)continue;if(b[q]*t<0)pr(q);else if(q===s.e&&!b[q])add(i,q,1<<15)}continue}
   const D=v===2?CH.N:v===3?CH.B:v===4?CH.R:[...CH.B,...CH.R],one=v===2||v===6;
   for(const[a,c]of D){let X=x+a,Y=y+c;while(X>=0&&Y>=0&&X<8&&Y<8){const q=Y*8+X,w=b[q]*t;if(w>0)break;if(w<0||!cap)add(i,q);if(w<0||one)break;X+=a;Y+=c}}
   if(v===6&&!cap){const r=t>0?56:0,K=t>0?1:4,Q=t>0?2:8;if(i===r+4&&!CH.hit(b,i,-t)){
     if(s.c&K&&!b[r+5]&&!b[r+6]&&b[r+7]===4*t&&!CH.hit(b,r+5,-t))add(i,r+6,1<<16);
     if(s.c&Q&&!b[r+3]&&!b[r+2]&&!b[r+1]&&b[r]===4*t&&!CH.hit(b,r+3,-t))add(i,r+2,1<<16)}}}
  return M},
 make(s,m){const b=s.b.slice(),f=m&63,q=m>>6&63,pr=m>>12&7,t=s.t,v=b[f],cap=b[q]||m&1<<15;b[q]=pr?pr*t:v;b[f]=0;
  if(m&1<<15)b[q+8*t]=0;if(m&1<<16){const r=q>f?[q+1,q-1]:[q-2,q+1];b[r[1]]=b[r[0]];b[r[0]]=0}
  let c=s.c;for(const z of[f,q])c&=~({60:3,63:1,56:2,4:12,7:4,0:8}[z]||0);
  const P=Math.abs(v)===1;return{b,t:-t,c,e:P&&Math.abs(q-f)===16?(f+q)/2:-1,h:P||cap?0:s.h+1}},
 moves(s){return CH.pseudo(s).filter(m=>{const n=CH.make(s,m);return !CH.check(n,s.t)})},
 key(s){return CH.toFen(s).split(' ').slice(0,4).join(' ')},
 thin(b){const o=[];for(let i=0;i<64;i++){const v=Math.abs(b[i]);if(!v||v===6)continue;if(v===1||v>3)return false;o.push([b[i]>0,v,(i&7)+(i>>3)&1])}
  return o.length<2||(o.every(x=>x[1]===3)&&o.every(x=>x[2]===o[0][2]))},
 // null while the game goes on, else {w: 1 | -1 | 0, why}
 over(s,seen){if(!CH.moves(s).length)return CH.check(s)?{w:-s.t,why:'mate'}:{w:0,why:'stale'};if(CH.thin(s.b))return{w:0,why:'thin'};if(s.h>=100)return{w:0,why:'fifty'};if(seen&&seen.filter(k=>k===CH.key(s)).length>=3)return{w:0,why:'rep'};return null},
 // position score for the side to move: piece values, centre, pawns moving up, king safety while queens are on
 val(s){const b=s.b;let v=0,big=0;for(let i=0;i<64;i++)if(Math.abs(b[i])>3&&Math.abs(b[i])<6)big++;
  for(let i=0;i<64;i++){const p=b[i];if(!p)continue;const t=p>0?1:-1,k=p*t,x=i&7,y=t>0?7-(i>>3):i>>3,c=3.5-Math.max(Math.abs(x-3.5),Math.abs((i>>3)-3.5));
   let z=CH.V[k];if(k===1)z+=y*y*2+(x>1&&x<6&&y>1?10:0);else if(k===2)z+=c*14-10;else if(k===3)z+=c*8+(y?6:0);else if(k===4)z+=y===6?18:0;else if(k===5)z+=c*3;else z+=big>2?(y===0&&x!==3&&x!==4&&x!==5?28:-y*18):c*12;v+=z*t}
  return v*s.t},
 ord(s,M){const g=m=>{const c=Math.abs(s.b[m>>6&63]);return(c?c*10-Math.abs(s.b[m&63])+100:0)+(m>>12&7)*9};return M.map(m=>[g(m),m]).sort((a,b)=>b[0]-a[0]).map(x=>x[1])},
 quiet(s,a,b,d,cx){const v=CH.val(s);if(v>=b||d<=0)return v;if(v>a)a=v;for(const m of CH.ord(s,CH.pseudo(s,true))){const n=CH.make(s,m);if(CH.check(n,s.t))continue;const w=-CH.quiet(n,-b,-a,d-1,cx);if(w>=b)return w;if(w>a)a=w}return a},
 find(s,d,a,b,cx,ply){if((++cx.n&255)===0&&Date.now()>cx.end){cx.out=true}if(cx.out)return 0;if(s.h>=100||CH.thin(s.b))return 0;if(d<=0)return CH.quiet(s,a,b,cx.q,cx);
  let any=false;for(const m of CH.ord(s,CH.pseudo(s))){const n=CH.make(s,m);if(CH.check(n,s.t))continue;any=true;const v=-CH.find(n,d-1,-b,-a,cx,ply+1);if(cx.out)return 0;if(v>=b)return v;if(v>a)a=v}
  return any?a:CH.check(s)?-20000+ply:0},
 // [[move, score]…] searched to depth d; stops cleanly when the time is up and keeps the last full depth
 score(s,d,q,ms){let L=CH.ord(s,CH.moves(s)).map(m=>[m,0]);const cx={n:0,q,end:Date.now()+ms,out:false};for(let k=1;k<=d;k++){const N=[];let top=-1e9;for(const[m]of L){const v=-CH.find(CH.make(s,m),k-1,-1e9,-(top-150),cx,1);if(cx.out)break;N.push([m,v]);if(v>top)top=v}if(cx.out)break;L=N.sort((a,b)=>b[1]-a[1])}return L},
 LV:[[1,0,220],[1,0,120],[1,3,60],[2,4,28],[3,5,0]],// depth, captures looked at after that, luck
 think(s,lv,seen){const[d,q,n]=CH.LV[lv];const L=CH.score(s,d,q,900).map(([m,v])=>{const z=CH.make(s,m);const r=seen?seen.filter(k=>k===CH.key(z)).length:0;return[m,r&&v>-50?v-60*r:v]});return BGK.noisy(L,n)},
};
// Our own piece drawings: plain shapes, no faces. The king has a round top; the horse has a closed eye.
const CH_SVG=(()=>{const base='<path d="M10 40h25v-3.5c0-1.6-1.2-2.5-3-2.5H13c-1.8 0-3 .9-3 2.5z"/>';
 const S={1:'<circle cx="22.5" cy="14" r="5.5"/><path d="M17 20h11l-2 3c.6 5 2.5 8 5 11H14c2.5-3 4.4-6 5-11z"/>',
  2:'<path d="M14 34c0-7 7-9 7-14-3 1-5 4-8 4-2.5 0-4-2-3-4.5L15 11l1-5 4 3c8 0 13 7 13 16v9z"/><path class="n" d="M17 14.5q1.5 1.5 3 0"/>',
  3:'<circle cx="22.5" cy="7" r="2.5"/><path d="M22.5 10c5 4 7 8 7 12 0 2-1 4-3 5l2 7h-12l2-7c-2-1-3-3-3-5 0-4 2-8 7-12z"/><path class="n" d="M25 15l-5 6"/>',
  4:'<path d="M12 8h5v3h3.5V8h4v3H28V8h5v8l-3 3v12l2 3H13l2-3V19l-3-3z"/><path class="n" d="M15 19h15"/>',
  5:'<circle cx="8.5" cy="13" r="2.2"/><circle cx="17" cy="8.5" r="2.2"/><circle cx="28" cy="8.5" r="2.2"/><circle cx="36.5" cy="13" r="2.2"/><path d="M9 15l5 8 3-12 5.5 11L28 11l3 12 5-8-4 19H13z"/><path class="n" d="M13 29h19"/>',
  6:'<circle cx="22.5" cy="6.5" r="3"/><path d="M20.5 9.5h4V14c5-3 11.5-1 11.5 5 0 5-4 8-5 15H14c-1-7-5-10-5-15 0-6 6.5-8 11.5-5z"/><path class="n" d="M22.5 15v13M14 29h17"/>'};
 const o={};for(const k in S)for(const t of[1,-1])o[k*t]=`<svg viewBox="0 0 45 45" aria-hidden="true"><g fill="${t>0?'#FFFAEE':'#2B3A2C'}" stroke="${t>0?'#4A3720':'#E9DCC0'}" stroke-width="${t>0?1.7:1.3}" stroke-linejoin="round" stroke-linecap="round">${base}${S[k]}</g></svg>`.replace(/class="n"/g,'fill="none"');
 return o})();
const CH_STAR='<svg viewBox="0 0 45 45" aria-hidden="true"><path d="M22.5 6l5 10.5 11.5 1.5-8.5 8 2.2 11.5-10.2-5.7-10.2 5.7L14.5 26 6 18l11.5-1.5z" fill="#E2B23F" stroke="#7E612A" stroke-width="1.5" stroke-linejoin="round"/></svg>';
const CHT={
 pc:{1:{en:'pawn',uz:'piyoda',ru:'пешка',ar:'بيدق'},2:{en:'knight',uz:'ot',ru:'конь',ar:'حصان'},3:{en:'bishop',uz:'fil',ru:'слон',ar:'فيل'},4:{en:'rook',uz:'rux',ru:'ладья',ar:'قلعة'},5:{en:'queen',uz:'farzin',ru:'ферзь',ar:'وزير'},6:{en:'king',uz:'shoh',ru:'король',ar:'ملك'}},
 how:{4:{en:'The rook goes straight: up, down or sideways, as far as it likes. Collect every star.',uz:'Rux toʻgʻri yuradi: oldinga, orqaga yoki yonga, istagancha uzoqqa. Barcha yulduzlarni yigʻing.',ru:'Ладья ходит прямо: вперёд, назад или вбок, на любое расстояние. Собери все звёзды.',ar:'تتحرك القلعة في خط مستقيم: للأمام أو للخلف أو للجانب، لأي مسافة. اجمع كل النجوم.'},
  3:{en:'The bishop goes slantwise and stays on its own colour. Collect every star.',uz:'Fil qiyalab yuradi va doim oʻz rangidagi katakda qoladi. Barcha yulduzlarni yigʻing.',ru:'Слон ходит наискосок и всегда остаётся на клетках своего цвета. Собери все звёзды.',ar:'يتحرك الفيل بشكل مائل ويبقى على لونه. اجمع كل النجوم.'},
  5:{en:'The queen goes straight or slantwise, as far as she likes. Collect every star.',uz:'Farzin toʻgʻri ham, qiyalab ham, istagancha uzoqqa yuradi. Barcha yulduzlarni yigʻing.',ru:'Ферзь ходит прямо и наискосок, на любое расстояние. Собери все звёзды.',ar:'يتحرك الوزير مستقيمًا أو مائلًا لأي مسافة. اجمع كل النجوم.'},
  6:{en:'The king goes one step, in any direction. Collect every star.',uz:'Shoh istalgan tomonga bir katak yuradi. Barcha yulduzlarni yigʻing.',ru:'Король ходит на одну клетку в любую сторону. Собери все звёзды.',ar:'يتحرك الملك خطوة واحدة في أي اتجاه. اجمع كل النجوم.'},
  2:{en:'The knight jumps in an L: two steps straight, then one to the side. Collect every star.',uz:'Ot «G» harfi shaklida sakraydi: ikki katak toʻgʻriga, keyin bir katak yonga. Barcha yulduzlarni yigʻing.',ru:'Конь прыгает буквой «Г»: две клетки прямо и одна вбок. Собери все звёзды.',ar:'يقفز الحصان على شكل حرف L: خطوتان للأمام ثم خطوة للجانب. اجمع كل النجوم.'},
  1:{en:'The pawn walks forward one step, but takes slantwise. Collect every star.',uz:'Piyoda bir katak oldinga yuradi, lekin qiyalab oladi. Barcha yulduzlarni yigʻing.',ru:'Пешка идёт на одну клетку вперёд, но берёт наискосок. Собери все звёзды.',ar:'يمشي البيدق خطوة للأمام لكنه يأخذ بشكل مائل. اجمع كل النجوم.'}},
 learnWin:{en:'All the stars! Now you know how the {p} moves.',uz:'Barcha yulduzlar yigʻildi! Endi bu dona qanday yurishini bilasiz: {p}.',ru:'Все звёзды собраны! Теперь ты знаешь, как ходит {p}.',ar:'جمعت كل النجوم! الآن تعرف كيف تتحرك هذه القطعة: {p}.'},
 pawnMiss:{en:'The pawn can’t go back. Let’s start this one again.',uz:'Piyoda orqaga yurmaydi. Qaytadan boshlaymiz.',ru:'Пешка не ходит назад. Начнём эту доску снова.',ar:'البيدق لا يرجع إلى الخلف. لنبدأ من جديد.'},
 left:{en:'Stars left: {n}',uz:'Qolgan yulduzlar: {n}',ru:'Осталось звёзд: {n}',ar:'النجوم الباقية: {n}'},
 pz:{en:'You play the light pieces. Find the one move that ends the game: checkmate!',uz:'Siz oq donalar bilan oʻynaysiz. Oʻyinni tugatadigan bitta yurishni toping: mot!',ru:'Ты играешь светлыми. Найди один ход, который заканчивает игру, — мат!',ar:'أنت تلعب بالقطع الفاتحة. جد النقلة الوحيدة التي تنهي اللعبة: كش ملك مات!'},
 pzNo:{en:'Good try. The king can still get away. Look again.',uz:'Yaxshi urinish. Shoh hali qutula oladi. Yana qarang.',ru:'Хорошая попытка. Король ещё может спастись. Посмотри ещё раз.',ar:'محاولة جيدة. ما زال الملك يستطيع النجاة. انظر مرة أخرى.'},
 pzHint:{en:'This is the piece to move.',uz:'Mana shu donani yuring.',ru:'Ходить нужно этой фигурой.',ar:'هذه هي القطعة التي يجب تحريكها.'},
 pzWin:{en:'Checkmate! You found it.',uz:'Mot! Topdingiz.',ru:'Мат! Ты нашёл решение.',ar:'كش ملك مات! وجدتها.'},
 check:{en:'Check! Keep the king safe.',uz:'Shoh! Shohni himoya qiling.',ru:'Шах! Защити короля.',ar:'كش ملك! احمِ الملك.'},
 stale:{en:'Stalemate: no moves left, but the king is not in check. It’s a draw.',uz:'Pat: yurish qolmadi, lekin shohga hujum yoʻq. Durang.',ru:'Пат: ходов нет, но королю не шах. Ничья.',ar:'لا توجد نقلات والملك ليس في خطر. تعادل.'},
 promo:{en:'Your pawn reached the end! Pick its new piece.',uz:'Piyodangiz oxiriga yetdi! Yangi donani tanlang.',ru:'Пешка дошла до конца! Выбери новую фигуру.',ar:'وصل البيدق إلى النهاية! اختر قطعته الجديدة.'},
 hintGo:{en:'Try this move.',uz:'Shu yurishni sinab koʻring.',ru:'Попробуй этот ход.',ar:'جرّب هذه النقلة.'},
 empty:{en:'empty',uz:'boʻsh',ru:'пусто',ar:'فارغ'},star:{en:'star',uz:'yulduz',ru:'звезда',ar:'نجمة'},
 lt:{en:'light',uz:'oq',ru:'светлые',ar:'فاتح'},dk:{en:'dark',uz:'qora',ru:'тёмные',ar:'داكن'}};
// checkmate in one: positions from our own computer-against-computer games, each with exactly one mating move (checked by qa/test_board_engines.js), fewest pieces first
const CH_PUZ=["8/4Q3/8/8/8/5K1k/8/8 w - - 0",
 "8/8/8/8/2Q5/2K5/8/3k4 w - - 0",
 "Q4Q2/2k5/8/8/8/4K3/8/8 w - - 0",
 "8/8/8/8/3NK3/k7/2Q5/8 w - - 0",
 "8/6Q1/3k4/P6R/3K4/8/8/8 w - - 0",
 "8/8/8/3B4/7P/k1K5/4R3/8 w - - 0",
 "1Q6/8/8/R7/P6k/3B4/5K2/8 w - - 0",
 "6Q1/8/8/Pk6/4K2P/2Q5/8/8 w - - 0",
 "1Q6/8/5k2/3PNp2/5P2/3K4/8/8 w - - 0",
 "3k4/6R1/8/3B3P/2P2K2/8/8/1R6 w - - 0",
 "2Q5/k7/P7/5p2/3K2p1/6P1/8/R7 w - - 0",
 "6k1/Q7/5p2/8/8/7r/P5b1/3RK3 w - - 0",
 "1Q6/8/4k3/2p1B3/P1P1B3/6R1/5K2/8 w - - 0",
 "k7/8/1P1B4/P5P1/8/3P4/4BK2/R7 w - - 0",
 "8/5p2/Ppk5/4B3/2P5/1R3N1Q/4K3/8 w - - 0",
 "8/8/p1B1k3/P2N4/1P2K3/6p1/2P5/5R2 w - - 0",
 "r2Q4/k5p1/1p4P1/p3p3/r7/8/8/2K2B2 w - - 0",
 "5Q2/7k/6p1/P3R3/3P3p/8/7P/2B1K2R w - - 0",
 "8/5p1r/2P2p1p/4k3/3NN3/4PK1P/8/R7 w - - 0",
 "8/7k/8/p4N2/2P1B1Q1/2N4P/PP6/R5K1 w - - 0",
 "5k2/8/2p2PP1/1pP5/8/p3PR2/P1P5/2KR4 w - b6 0",
 "5rk1/p4p2/2p2p2/7R/P1P5/3B1P2/R7/2K5 w - - 0",
 "4k2r/6Rp/5p2/2p5/p4P2/3P4/PR3P2/4KB2 w k - 0",
 "2k5/rpp5/2p2P2/p1B2P2/2P4R/P7/8/3R2K1 w - - 0",
 "5r1k/5p2/r1p2p2/8/1p5P/1P1PB3/7P/3QK1R1 w - - 0",
 "4kb2/2p4Q/2P1p3/8/2p1P3/8/2r2PPP/4KN1R w K - 0",
 "R1b3kr/1p1p1ppp/8/3p4/5P2/8/1P1KP3/5Bq1 w - - 0",
 "1n2k2r/4b3/1p5p/3N4/1p1P4/7N/2P1Q2P/2B1K2R w Kk - 0",
 "1n2kbr1/1R5p/5pp1/8/4p2P/3p1P2/3P1P2/2Q2RK1 w - - 0",
 "r1b1k3/3p1p2/p5p1/2BN4/P5p1/1P6/5P1R/R3K1N1 w Qq - 0",
 "1k1b2R1/p1p5/1pP2p2/7p/4p2P/P2P4/1P2KP2/R1B5 w - - 0",
 "7r/1Np2ppp/2n5/3n1bB1/4k3/5N2/PP2P1P1/R3KB2 w Q - 0",
 "2rk4/p1p5/2Bp2p1/4p2p/4N2P/PP6/R4PP1/2B1K1NR w K - 0",
 "2kr3r/3bn1pp/1p2p3/8/4P3/6B1/P1P2PPP/R3KB1R w KQ - 0",
 "2bqkb1r/2ppp1pp/5p2/4NP2/2B5/7P/P5P1/Rr1QK1R1 w Q - 0",
 "r3k1nr/p4ppp/1p1Q4/2p1P3/8/6PR/PPP5/RNB1KB2 w Qkq - 0",
 "r1bk1bnr/4pppp/8/pB6/1p1B4/8/PPP3PP/RN2K1R1 w Q a6 0",
 "r1b4Q/pppk3p/4p3/3P1pp1/6P1/B4N2/P3PP1P/R3KB1R w KQ - 0",
 "rn3bkr/p1p1p1pp/4b3/3B4/P4P1P/4P3/1PPN4/R1B1K1NR w KQ - 0",
 "r1bqk2r/ppppp2p/7b/6p1/2P1P3/2N5/PP1PB1PP/R1B2RK1 w - - 0",
 "r1bqkb2/ppppp3/2n5/5Bp1/6Q1/2P1P3/PP1P3r/RNB1K1NR w KQq - 0",
 "rnbqkb1r/ppppnp1p/8/4p3/P3N3/3P1P2/1PPQP2P/R1B2K2 w kq - 0"];
G('chess',{title:'Chess',subj:'Logic',ages:[7,11],desc:'Learn how each piece moves, solve checkmate puzzles, then play the computer or your family.',
 t4:{en:'Chess',uz:'Shaxmat',ru:'Шахматы',ar:'الشطرنج'},
 d4:{en:'Learn how each piece moves, solve checkmate puzzles, then play the computer or your family.',uz:'Har bir dona qanday yurishini oʻrganing, mot topish boshqotirmalarini yeching, keyin kompyuter yoki oilangiz bilan oʻynang.',ru:'Узнай, как ходит каждая фигура, решай задачи на мат, а потом играй с компьютером или с семьёй.',ar:'تعلّم كيف تتحرك كل قطعة، وحلّ ألغاز كش ملك مات، ثم العب مع الحاسوب أو عائلتك.'},
 how:{en:'Start with Learn. Tap a piece, then tap a square with a green dot. In a full game, keep your king safe and trap the other king to win.',uz:'«Oʻrganish»dan boshlang. Donani bosing, keyin yashil nuqtali katakni bosing. Toʻliq oʻyinda shohingizni asrang; yutish uchun raqib shohini qochib qutula olmaydigan qiling.',ru:'Начни с режима «Учиться». Нажми на фигуру, потом на клетку с зелёной точкой. В полной игре береги своего короля и поймай чужого, чтобы победить.',ar:'ابدأ بوضع «تعلّم». اضغط قطعة ثم مربعًا عليه نقطة خضراء. في اللعبة الكاملة احمِ ملكك وحاصر ملك الخصم لتفوز.'},
 run(ctx){BGK.css();
 const p=ctx.p,MODES=[['learn',BGK.T.learn],['puzzle',BGK.T.puzzle],['cpu',BGK.T.vs],['two',BGK.T.two]];
 let mode=MODES.some(m=>m[0]===p.chMode)?p.chMode:'learn';const life=BGK.life(ctx),t=(k,o)=>BGK.t(CHT,k,o),A=langAttr();
 const nm=i=>'abcdefgh'[i&7]+(8-(i>>3));
 const board=(b,f)=>`<div class="bgw"><div class="b8">${[...b].map((v,i)=>{const x=f(i)||{};return `<button data-i="${i}" class="${(i+(i>>3))&1?'d':''} ${x.c||''}" aria-label="${nm(i)}: ${esc(x.star?t('star'):v?L4(CHT.pc[Math.abs(v)])+', '+t(v>0?'lt':'dk'):t('empty'))}">${x.star?CH_STAR:v?CH_SVG[v]:''}</button>`}).join('')}</div></div>`;
 const wrap=(turn,b,btns,msg='',bad)=>{BGK.paint(ctx.el,`<div class="bgk">${BGK.modes(ctx,MODES,mode)}<p class="bgt" aria-live="polite"${A}>${esc(turn)}</p>${b}<div class="fb ${bad?'bad':'ok'}" id="fb" aria-live="polite"${A}>${esc(msg)}</div><div class="bgb">${btns}</div></div>`);
  $$('[data-m]',ctx.el).forEach(x=>x.onclick=()=>{p.chMode=x.dataset.m;save();ACT.chess.run(ctx)})};
 const btn=(id,k,dis)=>`<button class="btn" id="${id}"${dis?' disabled':''}${A}>${esc(t(k))}</button>`;
 if(mode==='learn')learn();else if(mode==='puzzle')puzzle();else game();
 // ---- learn: one piece, a few stars ----
 function learn(){const ORD=[4,3,5,6,2,1],k=ORD[(p.chL||0)%6],want=Math.min(6,3+Math.floor(ctx.lvl/8));
  const st=(b,e)=>({b,t:1,c:0,e:-1,h:0});let from,stars0;
  for(let a=0;a<200;a++){let q=k===1?48+K14.R(1,6):K14.R(0,63);from=q;const S=new Set();
   for(let n=0;n<40&&S.size<(k===1?Math.min(3,want):want);n++){const b=new Int8Array(64);b[q]=k;let M;
    if(k===1){if(q<16)break;const o=[q-8];if(q&7)o.push(q-9);if((q&7)<7)o.push(q-7);const z=o[K14.R(0,o.length-1)];if(z!==q-8)S.add(z);q=z;continue}
    M=CH.pseudo(st(b)).map(m=>m>>6&63).filter(z=>z!==from);q=K14.pick(M);if(!S.has(q))S.add(q)}
   stars0=[...S];if(stars0.length>=(k===1?2:want))break}
  let at=from,stars=new Set(stars0),slip=0,done=false;
  const legal=()=>{const b=new Int8Array(64);b[at]=k;stars.forEach(z=>b[z]=-1);return CH.pseudo(st(b)).map(m=>m>>6&63).filter((z,i,a)=>a.indexOf(z)===i&&(k!==1||Math.abs(z-at)<16))};
  const draw=(m='',bad)=>{const L=done?[]:legal(),b=new Int8Array(64);b[at]=k;wrap(L4(CHT.how[k]),board(b,i=>({star:stars.has(i),c:i===at?'sel':L.includes(i)?'go'+(stars.has(i)?' cap':''):''})),'',m||t('left',{n:stars.size}),bad);
   $$('[data-i]',ctx.el).forEach(x=>x.onclick=()=>{const i=+x.dataset.i;if(done||!L.includes(i))return;at=i;stars.delete(i);sfx('tap');
    if(!stars.size){done=true;draw();life.later(()=>ctx.win(t('learnWin',{p:L4(CHT.pc[k])}),!slip,()=>{p.chL=((p.chL||0)+1)%6;save();learn()},'logic'),350);return}
    if(k===1&&[...stars].some(z=>z>>3>=at>>3)){slip++;at=from;stars=new Set(stars0);draw(t('pawnMiss'),true);return}draw()})};
  draw();ctx.say(L4(CHT.how[k]))}
 // ---- puzzles: checkmate in one ----
 function puzzle(){const n=CH_PUZ.length,ix=((ctx.lvl-1)+(p.chP||0))%n,s=CH.fen(CH_PUZ[ix]),L=CH.moves(s);let sel=-1,miss=0,hint=-1,done=false,shown=s;
  const sol=L.find(m=>{const o=CH.over(CH.make(s,m));return o&&o.why==='mate'});
  const draw=(m='',bad)=>{const T=sel<0?[]:L.filter(z=>(z&63)===sel).map(z=>z>>6&63);wrap(t('pz'),board(shown.b,i=>({c:[i===sel?'sel':'',T.includes(i)?'go'+(s.b[i]?' cap':''):'',i===hint?'hnt':''].join(' ')})),btn('bh','hint',done),m,bad);
   $('#bh',ctx.el).onclick=()=>{miss++;hint=sol&63;sel=hint;draw(t('pzHint'))};
   $$('[data-i]',ctx.el).forEach(x=>x.onclick=()=>{const i=+x.dataset.i;if(done)return;if(T.includes(i)){const C=L.filter(z=>(z&63)===sel&&(z>>6&63)===i),z=C.includes(sol)?sol:C[0];
     if(z===sol){done=true;shown=CH.make(s,z);sel=-1;hint=-1;draw(t('pzWin'));life.later(()=>ctx.win(t('pzWin'),!miss,()=>{p.chP=(p.chP||0)+1;save();puzzle()},'logic'),700)}else{miss++;sel=-1;draw(t('pzNo'),true)}return}
    sel=s.b[i]>0&&sel!==i?i:-1;draw()})};
  draw()}
 // ---- a full game ----
 function game(){const id='chess-'+mode,cpu=mode==='cpu';let H=[CH.start()],seen,mv=[],sel=-1,hint=null,help=0,wait=false,promo=null,end=null;
  const sv=BGK.load(p,id);if(sv&&Array.isArray(sv.m)){try{for(const m of sv.m){const s=H[H.length-1];if(!CH.moves(s).includes(m))throw 0;H.push(CH.make(s,m));mv.push(m)}help=sv.h||0}catch(e){H=[CH.start()];mv=[]}}
  const cur=()=>H[H.length-1],re=()=>{seen=H.map(CH.key)};re();
  const keep=()=>BGK.store(p,id,mv.length&&!end?{m:mv,h:help}:null);
  function play(m){H.push(CH.make(cur(),m));mv.push(m);re();sel=-1;hint=null;promo=null;end=CH.over(cur(),seen);sfx('tap');keep();draw();if(end)finish();else if(cpu&&cur().t<0)reply()}
  function reply(){wait=true;draw();life.later(()=>{const m=CH.think(cur(),tier(ctx,5),seen);wait=false;play(m)},450)}
  function finish(){life.later(()=>{const m=end.why==='stale'?t('stale'):end.w===0?t('draw'):'';
    if(cpu&&end.w>0)ctx.win(t('win'),!help,fresh,'logic');else if(cpu&&end.w<0)ctx.lose(t('lose'),fresh);else{ctx.play('logic');draw(m||t(end.w>0?'lightW':'darkW'))}},900)}
  function fresh(){H=[CH.start()];mv=[];end=null;sel=-1;hint=null;help=0;wait=false;promo=null;re();keep();draw()}
  function draw(msg=''){const s=cur(),L=end||wait?[]:CH.moves(s),T=sel<0?[]:L.filter(m=>(m&63)===sel),last=mv[mv.length-1],ck=CH.check(s)?CH.king(s.b,s.t):-1;
   const turn=end?'':wait?t('cpu'):cpu?t('you'):t(s.t>0?'light':'dark');if(!msg&&ck>=0&&!end&&!wait)msg=t('check');if(hint!=null&&!msg)msg=t('hintGo');
   wrap(turn,board(s.b,i=>({c:[i===sel?'sel':'',i===ck?'chk':'',T.some(m=>(m>>6&63)===i)?'go'+(s.b[i]?' cap':''):'',last!=null&&((last&63)===i||(last>>6&63)===i)?'last':'',hint!=null&&((hint&63)===i||(hint>>6&63)===i)?'hnt':''].join(' ')}))
    +(promo?`<div class="bgend"${A}>${esc(t('promo'))}<div class="bgb">${[5,4,3,2].map(k=>`<button class="btn" data-pr="${k}" aria-label="${esc(L4(CHT.pc[k]))}"><span style="width:40px;height:40px;display:block">${CH_SVG[k*s.t]}</span></button>`).join('')}</div></div>`:''),
    btn('bh','hint',!!end||wait)+btn('bu','undo',!mv.length||wait||!!end)+btn('bn',end?'again':'fresh'),msg);
   $('#bh',ctx.el).onclick=()=>{help++;const Z=CH.score(s,2,3,700);hint=Z[0][0];sel=hint&63;keep();draw()};
   $('#bu',ctx.el).onclick=()=>{help++;do{H.pop();mv.pop()}while(cpu&&mv.length&&cur().t<0);re();sel=-1;hint=null;promo=null;keep();draw()};
   if(end)$('#bn',ctx.el).onclick=fresh;else BGK.bindNew($('#bn',ctx.el),CHT,()=>mv.length>0,fresh);
   $$('[data-pr]',ctx.el).forEach(x=>x.onclick=()=>play(promo.find(m=>(m>>12&7)===+x.dataset.pr)));
   $$('[data-i]',ctx.el).forEach(x=>x.onclick=()=>{if(end||wait)return;const i=+x.dataset.i,C=T.filter(m=>(m>>6&63)===i);if(C.length>1){promo=C;draw();return}if(C.length){play(C[0]);return}promo=null;hint=null;sel=s.b[i]*s.t>0&&sel!==i?i:-1;draw()})}
  end=CH.over(cur(),seen);draw();if(!end&&cpu&&cur().t<0)reply()}
}});
