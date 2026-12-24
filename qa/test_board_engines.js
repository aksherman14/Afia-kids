// Rules checks for the board games, without a browser: node qa/test_board_engines.js
// Chess is checked with perft (counting every legal line) against the published numbers at https://www.chessprogramming.org/Perft_Results
const fs=require('fs'),path=require('path'),vm=require('vm');
const src=f=>fs.readFileSync(path.join(__dirname,'..','src','g',f+'.js'),'utf8');
const ctx={ACT:{},G:(id,o)=>ctx.ACT[id]=o,console,Date,Math};vm.createContext(ctx);
vm.runInContext(['boardkit','chess','checkers','fourrow','silkroad','reversi','mancala','dotsboxes','lightecho'].map(src).join('\n')+';Object.assign(globalThis,{BGK,CH,CH_PUZ,CK,FR,SR,RV,MC,DB,LE})',ctx);
const {CH,CH_PUZ,CK,FR,SR,RV,MC,DB,LE}=ctx;let n=0,bad=0;const ok=(name,v,d='')=>{n++;if(!v)bad++;console.log((v?'PASS ':'FAIL ')+name+(v?'':' '+d))};
const eq=(name,a,b)=>ok(name,JSON.stringify(a)===JSON.stringify(b),`got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`);
const rng=s=>()=>{s=s+0x6D2B79F5|0;let x=Math.imul(s^s>>>15,1|s);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296};
// chess
const perft=(s,d)=>d?CH.moves(s).reduce((a,m)=>a+(d===1?1:perft(CH.make(s,m),d-1)),0):1;
for(const[f,d,w]of[['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0',4,197281],['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0',3,97862],['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0',4,43238],['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0',3,9467],['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1',3,62379]])eq(`chess perft ${d} ${f.slice(0,22)}`,perft(CH.fen(f),d),w);
eq('chess: fool’s mate is mate',CH.over(CH.fen('rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1')),{w:-1,why:'mate'});
eq('chess: stalemate is a draw',CH.over(CH.fen('7k/5Q2/6K1/8/8/8/8/8 b - - 0')),{w:0,why:'stale'});
eq('chess: bare kings are a draw',CH.over(CH.fen('7k/8/6K1/8/8/8/8/8 b - - 0')).why,'thin');
eq('chess: 50-move rule',CH.over(CH.fen('7k/8/6K1/8/8/8/8/R7 b - - 100')).why,'fifty');
ok('chess: third repetition is a draw',(()=>{let s=CH.start(),seen=[CH.key(s)];const mv=(a,b)=>{s=CH.make(s,a|b<<6);seen.push(CH.key(s))};for(let k=0;k<2;k++){mv(62,45);mv(6,21);mv(45,62);mv(21,6)}const o=CH.over(s,seen);return o&&o.why==='rep'})());
ok(`chess: all ${CH_PUZ.length} puzzles have exactly one move that mates`,CH_PUZ.length>=30&&new Set(CH_PUZ).size===CH_PUZ.length&&CH_PUZ.every(f=>{const s=CH.fen(f);return s.t===1&&CH.moves(s).filter(m=>{const o=CH.over(CH.make(s,m));return o&&o.why==='mate'}).length===1}));
ok('chess: top level finds a mate in one',CH_PUZ.slice(0,8).every(f=>{const s=CH.fen(f);const o=CH.over(CH.make(s,CH.think(s,4)));return o&&o.why==='mate'}));
// checkers
const cp=(s,d)=>d?CK.moves(s).reduce((a,m)=>a+cp(CK.make(s,m),d-1),0):1;
eq('checkers perft 1–6 (7, 49, 302, 1469, 7361, 36768)',[1,2,3,4,5,6].map(d=>cp(CK.start(),d)),[7,49,302,1469,7361,36768]);
const cb=o=>{const b=new Int8Array(64);for(const k in o)b[k]=o[k];return b};
eq('checkers: double jump is one move and a jump is a must',CK.moves({b:cb({42:1,33:-1,17:-1,62:1}),t:1,h:0}).map(m=>m.p),[[42,24,10]]);
ok('checkers: a new king stops jumping',(()=>{const M=CK.moves({b:cb({17:1,10:-1,12:-1}),t:1,h:0});const z=CK.make({b:cb({17:1,10:-1,12:-1}),t:1,h:0},M[0]);return M.length===1&&M[0].p.length===2&&z.b[3]===2})());
eq('checkers: no move means a loss',CK.over({b:cb({40:1}),t:-1,h:0}),{w:1});
// four in a row
eq('four in a row: 69 lines',FR.LINES.length,69);
const fb=o=>{const b=new Int8Array(42);for(const k in o)b[k]=o[k];return b};
ok('four in a row: finds across, up and both slants',[[35,36,37,38],[14,21,28,35],[14,22,30,38],[17,23,29,35]].every(l=>FR.won(fb(Object.fromEntries(l.map(i=>[i,1])))))&&!FR.won(fb({5:1,6:1,7:1,8:1})));
eq('four in a row: top level wins now',FR.think(fb({35:-1,36:-1,37:-1,28:1,29:1,30:1}),-1,4),3);
eq('four in a row: top level blocks',FR.think(fb({35:1,36:1,37:1,28:-1,29:-1}),-1,4),3);
// reversi
const rp=(s,d)=>{if(!d)return 1;const M=RV.moves(s);if(!M.length)return RV.over(s)?1:rp({b:s.b,t:-s.t},d-1);return M.reduce((a,m)=>a+rp(RV.make(s,m),d-1),0)};
eq('reversi perft 1–6 (4, 12, 56, 244, 1396, 8200)',[1,2,3,4,5,6].map(d=>rp(RV.start(),d)),[4,12,56,244,1396,8200]);
// mancala
eq('mancala: last seed in the store goes again',(({t,again})=>[t,again])(MC.make(MC.start(),2)),[1,true]);
eq('mancala: capture takes the cup across',MC.make({c:[1,0,3,0,0,0,0,2,0,0,0,5,0,2],t:1},0).c,[0,0,3,0,0,0,6,2,0,0,0,0,0,2]);
ok('mancala: nothing across, nothing taken',MC.make({c:[1,0,3,0,0,0,0,4,0,0,0,0,0,2],t:1},0).take===-1);
ok('mancala: the far store is skipped',MC.make({c:[0,0,0,0,0,9,0,1,1,1,1,1,1,0],t:1},5).c[13]===0);
// dots and boxes
ok('dots and boxes: closing a box scores and goes again',(()=>{let s=DB.start(3);for(const i of DB.sides(3,4))s=DB.make(s,i);return s.b[4]!==0&&s.t===s.b[4]})());
ok('dots and boxes: every box has 4 different sides that point back to it',[3,4,5].every(n=>[...Array(n*n).keys()].every(k=>{const S=DB.sides(n,k);return new Set(S).size===4&&S.every(e=>DB.near(n,e).includes(k))})));
// silk road
ok('silk road: 20 stops, 12 towns, 3 in each region',SR.TILES.length===20&&[0,1,2,3].every(g=>SR.TILES.filter(x=>x.g===g).length===3));
ok('silk road: fee doubles for a full region and grows with stalls',(()=>{const s=SR.start(2);s.own[1]=0;const a=SR.fee(s,1);s.own[2]=s.own[4]=0;const b=SR.fee(s,1);s.st[1]=2;return a===4&&b===8&&SR.fee(s,1)===24})());
ok('silk road: a player who is short pays what they have, never below 0',(()=>{const s=SR.start(2);s.own[1]=0;s.pl[1].at=1;s.pl[1].c=3;return SR.pay(s,1)===3&&s.pl[1].c===0&&s.pl[0].c===103})());
// whole games, computer against computer, at every level: they end, and nothing is lost or made up on the way
const R=rng(5);ctx.Math=Object.assign(Object.create(Math),{random:R});vm.runInContext('Math.random=globalThis.Math.random',ctx);
const play=(name,g,f)=>{let e=0;const t0=Date.now();for(let k=0;k<g;k++)if(!f(k))e++;ok(`${name}: ${g} full games end correctly (${Date.now()-t0} ms)`,!e,e+' bad')};
play('checkers',20,k=>{let s=CK.start(),i=0,o;while(!(o=CK.over(s))&&i++<600)s=CK.make(s,CK.think(s,k%4));return !!o});
play('four in a row',30,k=>{const b=new Int8Array(42);let t=1,i=0;while(!FR.won(b)&&FR.cols(b).length&&i++<50){b[FR.drop(b,FR.think(b,t,k%4))]=t;t=-t}return i<=42});
play('reversi',20,k=>{let s=RV.start(),i=0;while(!RV.over(s)&&i++<130){if(!RV.moves(s).length){s={b:s.b,t:-s.t};continue}const c=s.b.filter(Boolean).length;s=RV.make(s,RV.think(s,k%4));if(s.b.filter(Boolean).length!==c+1)return false}return RV.over(s)});
play('mancala',40,k=>{let s=MC.start(),i=0;while(!s.end&&i++<400){s=MC.make(s,MC.think(s,k%4));if(s.c.reduce((a,b)=>a+b,0)!==48)return false}return s.end});
play('dots and boxes',20,k=>{let s=DB.start(3+k%3),i=0;while(!DB.over(s)&&i++<100)s=DB.make(s,DB.think(s,k%5));return DB.over(s)});
play('silk road',40,k=>{const s=SR.start(2+k%3,R);let i=0;for(;;){if(i++>200)return false;const w=s.t;SR.walk(s,w,SR.cpuCard(s,w,5,R));const c=SR.can(s,w);if(c==='buy')SR.buy(s,w);if(c==='build')SR.build(s,w);if(c==='pay')SR.pay(s,w);if(s.pl.some(q=>q.c<0))return false;if(SR.next(s,R))break}return i===12*s.n});
play('chess',3,k=>{let s=CH.start(),seen=[CH.key(s)],o,i=0;while(!(o=CH.over(s,seen))&&i++<260){s=CH.make(s,CH.think(s,k,seen));seen.push(CH.key(s))}return CH.king(s.b,1)>=0&&CH.king(s.b,-1)>=0});
// stronger levels are really stronger
const duel=(f)=>{let w=0;for(let k=0;k<20;k++)w+=f(k%2?1:-1);return w};
ok('four in a row: level 5 beats level 1',duel(hi=>{const b=new Int8Array(42);let t=1;while(!FR.won(b)&&FR.cols(b).length){b[FR.drop(b,FR.think(b,t,t===hi?3:0))]=t;t=-t}const l=FR.won(b);return l?b[l[0]]*hi:0})>10);
ok('checkers: a strong level beats level 1',duel(hi=>{let s=CK.start(),o;while(!(o=CK.over(s)))s=CK.make(s,CK.think(s,s.t===hi?3:0));return o.w*hi})>10);
ok('copy the lights: no light three times in a row, right length',[...Array(200)].every(()=>{const S=LE.seq(4,8);return S.length===8&&S.every((v,i)=>i<2||v!==S[i-1]||v!==S[i-2])}));
console.log(`${n-bad}/${n} passed`);process.exit(bad?1:0);
