// ================= LESSONS & QUIZZES =================
// Math generator: Kindergarten–Grade 8 tracks plus a high-school/adult challenge track. lvl 1–30 scales difficulty.
function fracStr(n,d){const g=gcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d}return d===1?String(n):n+'/'+d}
function mathQ(g,lvl){const s=1+lvl/10;// scale 1.1–4
 const R=(a,b)=>rnd(a,Math.round(b));
 switch(Math.min(g,9)){
 case 0:{const n=R(2,Math.min(10,4+lvl/3));const e=pick(['🍎','⭐','🐟','🌸','🐫']);const m=n+R(1,3);return Math.random()<.7?{q:`How many? ${e.repeat(n)}`,ans:n,skill:'counting'}:{q:`Which number is bigger: ${n} or ${m}?`,ans:m,skill:'comparing'}}
 case 1:{const a=R(1,10*s/2+4),b=R(1,Math.min(a,9));return Math.random()<.5?{q:`${a} + ${b} = ?`,ans:a+b,skill:'addition'}:{q:`${a+b} − ${b} = ?`,ans:a,skill:'subtraction'}}
 case 2:{const a=R(10,30*s),b=R(5,20*s);const t=rnd(0,2);return t===0?{q:`${a} + ${b} = ?`,ans:a+b,skill:'addition'}:t===1?{q:`${a+b} − ${a} = ?`,ans:b,skill:'subtraction'}:{q:`Count by 5s: 5, 10, 15, … what is the ${R(4,10)}th number?`,ans:0,fix(){const k=+this.q.match(/the (\d+)th/)[1];this.ans=5*k},skill:'skip counting'}}
 case 3:{const a=R(2,Math.min(10,4+lvl/3)),b=R(2,10);const t=rnd(0,2);return t===0?{q:`${a} × ${b} = ?`,ans:a*b,skill:'multiplication'}:t===1?{q:`${a*b} ÷ ${a} = ?`,ans:b,skill:'division'}:{q:`Round ${R(101,999)} to the nearest ten.`,ans:0,fix(){const n=+this.q.match(/\d+/)[0];this.ans=Math.round(n/10)*10},skill:'rounding'}}
 case 4:{const t=rnd(0,3);if(t===0){const a=R(12,40*s),b=R(3,9);return{q:`${a} × ${b} = ?`,ans:a*b,skill:'multi-digit multiplication'}}if(t===1){const b=R(3,9),a=R(11,30*s);return{q:`${a*b} ÷ ${b} = ?`,ans:a,skill:'division'}}if(t===2){const d=pick([2,3,4,5]),n=R(1,d-1),k=R(2,4);return{q:`${n}/${d} = ?/${d*k}`,ans:n*k,skill:'equivalent fractions'}}const a=R(100,900*s),b=R(100,900);return{q:`${a} + ${b} = ?`,ans:a+b,skill:'addition'}}
 case 5:{const t=rnd(0,4);
  if(t===0){const[a,b]=pick([[2,3],[3,4],[2,5],[4,6],[3,5],[6,8],[4,10],[3,8]]);const n1=R(1,a-1),n2=R(1,b-1);return{q:`${n1}/${a} + ${n2}/${b} = ?`,ans:fracStr(n1*b+n2*a,a*b),frac:true,skill:'fractions with unlike denominators',hint:'Find a common denominator first.'}}
  if(t===1){const a=(R(11,60)/10),b=R(2,9);return{q:`${a} × ${b} = ?`,ans:+(a*b).toFixed(2),skill:'decimal multiplication'}}
  if(t===2){const b=R(2,8),q2=R(11,90)/10;return{q:`${+(q2*b).toFixed(2)} ÷ ${b} = ?`,ans:q2,skill:'decimal division'}}
  if(t===3){const a=R(2,9),b=R(2,9),c=R(2,9);const o=pick([{q:`${a} + ${b} × ${c} = ?`,ans:a+b*c},{q:`(${a} + ${b}) × ${c} = ?`,ans:(a+b)*c},{q:`${a*c} ÷ ${c} + ${b} = ?`,ans:a+b}]);return Object.assign(o,{skill:'order of operations',hint:'Brackets first, then × and ÷, then + and −.'})}
  const l=R(2,9),w=R(2,8),h=R(2,6);return{q:`A box is ${l} cm long, ${w} cm wide and ${h} cm high. What is its volume in cm³?`,ans:l*w*h,skill:'volume',hint:'Volume = length × width × height.'}}
 case 6:{const t=rnd(0,3);if(t===0){const k=R(2,6),a=R(1,5),b=R(1,5);return{q:`Simplify the ratio ${a*k}:${b*k}. Type it as a:b`,ans:`${a/gcd(a,b)}:${b/gcd(a,b)}`,text:true,skill:'ratios'}}
  if(t===1){const p=pick([10,20,25,50,75]),n=R(2,20)*20;return{q:`What is ${p}% of ${n}?`,ans:p*n/100,skill:'percents'}}
  if(t===2){const a=R(-15,15),b=R(-15,15);return{q:`(${a}) + (${b}) = ?`,ans:a+b,skill:'negative numbers'}}
  const x=R(2,20),a=R(2,9);return{q:`${a}x = ${a*x}. What is x?`,ans:x,skill:'one-step equations'}}
 case 7:{const t=rnd(0,3);if(t===0){const x=R(2,15),a=R(2,9),b=R(1,20);return{q:`${a}x + ${b} = ${a*x+b}. What is x?`,ans:x,skill:'two-step equations'}}
  if(t===1){const a=R(2,9),b=R(2,9),k=R(2,6);return{q:`${a}/${b} = x/${b*k}. What is x?`,ans:a*k,skill:'proportions'}}
  if(t===2){const a=R(-12,12),b=R(-9,9);return{q:`(${a}) × (${b}) = ?`,ans:a*b,skill:'integer multiplication'}}
  const p=pick([10,20,25,50]),n=R(2,30)*4;return{q:`A price of $${n} goes up by ${p}%. What is the new price?`,ans:+(n*(1+p/100)).toFixed(2),skill:'percent change'}}
 case 8:{const t=rnd(0,3);if(t===0){const x=R(-6,12),a=R(3,9),c=R(1,a-1),b=R(-10,10),d=(a-c)*x+b;return{q:`${a}x + ${b} = ${c}x + ${d}. What is x?`,ans:x,skill:'linear equations'}}
  if(t===1){const b=R(2,5),e=R(2,4);return{q:`${b}^${e} = ?`,ans:b**e,skill:'exponents'}}
  if(t===2){const[a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15]]);return{q:`A right triangle has legs ${a} and ${b}. How long is the hypotenuse?`,ans:c,skill:'Pythagorean theorem'}}
  const m=R(-4,5)||1,b=R(-5,5),x1=R(-3,3),x2=x1+R(1,4);return{q:`What is the slope of the line through (${x1}, ${m*x1+b}) and (${x2}, ${m*x2+b})?`,ans:m,skill:'slope'}}
 default:{const t=rnd(0,3);if(t===0){const r1=R(1,9),r2=R(-9,-1);return{q:`x² ${-(r1+r2)>=0?'+':'−'} ${Math.abs(r1+r2)}x ${r1*r2>=0?'+':'−'} ${Math.abs(r1*r2)} = 0. What is the positive solution?`,ans:r1,skill:'quadratics'}}
  if(t===1){const x=R(1,8),y=R(1,8);return{q:`x + y = ${x+y} and x − y = ${x-y}. What is x?`,ans:x,skill:'systems of equations'}}
  if(t===2){const e=R(3,10);return{q:`log₂(${2**e}) = ?`,ans:e,skill:'logarithms'}}
  const a=R(2,5),m=R(2,4),n=R(2,4);return{q:`Simplify: (${a}^${m})^${n} = ${a}^?`,ans:m*n,skill:'exponent rules'}}
 }}
function genMath(g,lvl){let q;for(let i=0;i<5&&!q;i++)q=mathQ(g,lvl);if(q.fix)q.fix();return q}
function checkAns(q,v){v=String(v).trim().replace(/\s+/g,'').replace('−','-');if(!v)return false;
 if(q.text)return v===String(q.ans);
 const num=s=>{if(/^-?\d+\/-?\d+$/.test(s)){const[a,b]=s.split('/').map(Number);return b?a/b:NaN}return Number(s)};
 const want=typeof q.ans==='string'?num(q.ans):q.ans;return Math.abs(num(v)-want)<1e-6}

// ---- Leveled practice (retry allowed, 1 star on completion) ----
function practice(ctx,make,{inputType='num'}={}){
 let q,tries;
 let wrong=[];const ansText=()=>q.opts?plain(q.opts[q.right]):String(q.ans);
 const done=()=>logQ(ctx.p,{act:ctx.id,q:(q.about?q.about+' — ':'')+plain(q.q),given:wrong.length?wrong.join(' · ')+' → '+ansText():ansText(),correct:ansText(),ok:true,first:tries===0,tries:tries+1});
 function next(){tries=0;wrong=[];q=make();draw()}
 function draw(){ctx.el.innerHTML=`<p class="prompt">${esc(q.q)}</p>${q.say?'':qSay(q.q)}${q.html||''}
  ${q.opts?`<div class="opts">${q.opts.map((o,i)=>`<button class="opt ${q.optCls||''}" data-i="${i}">${o}</button>`).join('')}</div>`:`<form id="af" class="row"><input class="ansin" id="ai" ${q.frac||q.text?'type="text"':'type="text" inputmode="decimal"'} autocomplete="off" aria-label="Your answer" placeholder="${q.frac?'e.g. 7/12':'?'}"><button class="btn pri">Check</button></form>`}
  ${q.say?`<div style="margin-top:10px">${sayBtn(q.say,q.sayLang||'en')}</div>`:''}<div class="fb" id="fb"></div>`;
  const fail=()=>{tries++;const fb=$('#fb');fb.className='fb bad';fb.textContent=tries>=2&&q.hint?'Try again. Hint: '+q.hint:'Not yet — try again.'};
  if(q.opts)$$('.opt',ctx.el).forEach(b=>b.onclick=()=>{if(+b.dataset.i===q.right){b.classList.add('ok');done();ctx.win('Correct!',tries===0,next,q.skill)}else{wrong.push(plain(q.opts[b.dataset.i]));b.classList.add('bad');b.disabled=true;fail()}});
  else{const f=$('#af');setTimeout(()=>$('#ai')&&$('#ai').focus(),50);f.onsubmit=e=>{e.preventDefault();const v=$('#ai').value;if(checkAns(q,v)){done();ctx.win('Correct!',tries===0,next,q.skill)}else{if(v.trim())wrong.push(v.trim());fail();$('#ai').select()}}}}
 next();
}
ACT.mathpractice={kind:'lesson',title:'Math Practice',subj:'Math',langs:'EN · UZ · RU · AR numbers',desc:'Grade-based math that grows with you. Six right answers unlock the next level.',run(ctx){practice(ctx,()=>genMath(ctx.grade,ctx.lvl))}};
ACT.wordhunt={kind:'lesson',title:'Word Hunt',subj:'Language',langs:'EN · UZ · RU · AR',desc:'Match words, pictures and meanings.',run(ctx){
 practice(ctx,()=>{const L=ctx.L,lg=ctx.lang;
  if(L===0){const opts=shuffle(VOCAB).slice(0,3);const t=pick(opts);return{q:'Which word matches the picture?',about:'Picture '+t.p,html:`<div style="font-size:84px;text-align:center">${pic(t.p)}</div>`,opts:opts.map(o=>`<span class="${lg==='ar'?'ar':''}" style="font-size:22px">${esc(o[lg])}</span>`),right:opts.indexOf(t),say:t[lg],sayLang:lg,skill:'vocabulary'}}
  if(L===1){const opts=shuffle(VOCAB).slice(0,4);const t=pick(opts);return{q:`Find the picture for: ${t[lg]}`,opts:opts.map(o=>`<span style="font-size:44px">${pic(o.p)}</span>`),right:opts.indexOf(t),say:t[lg],sayLang:lg,skill:'vocabulary'}}
  const opts=shuffle(DEFS).slice(0,4);const t=pick(opts);return{q:`Which word means: “${t[1]}”?`,opts:opts.map(o=>esc(o[0])),right:opts.indexOf(t),say:t[1],skill:'vocabulary'}})}};
ACT.readpractice={kind:'lesson',title:'Reading Practice',subj:'Reading',desc:'Read a short passage and answer questions about it.',run(ctx){
 const bank=READING[ctx.L];let pi=rnd(0,bank.length-1),qi=0;
 practice(ctx,()=>{const P=bank[pi];if(qi>=P.qs.length){qi=0;pi=(pi+1)%bank.length}const Pp=bank[pi],Q=Pp.qs[qi++];const opts=shuffle(Q.a);
  return{q:Q.q,about:Pp.t,html:`<div class="card" style="margin-bottom:14px;box-shadow:none"><h3>${esc(Pp.t)}</h3><p style="font-size:18px;line-height:1.7;margin:0">${esc(Pp.p)}</p></div>`,opts:opts.map(esc),right:opts.indexOf(Q.a[0]),skill:qi===3?'inference':'comprehension'}})}};

// ---- School quizzes: first answer scored, review and practice afterwards ----
const qSay=t=>/^[\x20-\x7E’‘“”—–…×÷]+$/.test(t)?`<div style="margin:-4px 0 10px">${sayBtn(t,'en','Read the question')}</div>`:'';
function quiz(ctx,build,title){
 const key=ctx.runKey;let st=RUNS[key];
 if(!st){st=RUNS[key]={qs:build(),i:0,ans:[],done:false,practice:null}}
 function draw(){
  if(st.practice)return drawPractice();
  if(st.i>=st.qs.length)return results();
  const q=st.qs[st.i],a=st.ans[st.i];
  ctx.el.innerHTML=`<div class="row" style="justify-content:space-between"><span class="pill">Question ${st.i+1} of ${st.qs.length}</span><span class="small muted">${st.ans.filter(x=>x&&x.ok).length} correct so far</span></div>
  ${q.pre||''}<p class="prompt">${esc(q.q)}</p>${qSay(q.q)}<div class="opts">${q.o.map((o,i)=>`<button class="opt ${a?i===q.r?'ok':i===a.pick?'bad':'':''}" data-i="${i}" ${a?'disabled':''}>${esc(o)}</button>`).join('')}</div>
  ${a?`<div class="fb ${a.ok?'ok':'bad'}">${a.ok?'Correct! +1 star':'The answer is: '+esc(q.o[q.r])}</div>${q.ex?`<p class="hint">${esc(q.ex)}</p>`:''}<button class="btn pri" id="nx">${st.i+1<st.qs.length?'Next question':'See results'}</button>`:''}`;
  if(!a)$$('.opt',ctx.el).forEach(b=>b.onclick=()=>{const pk=+b.dataset.i,ok=pk===q.r;st.ans[st.i]={pick:pk,ok};logQ(ctx.p,{act:ctx.id,q:q.q,given:q.o[pk],correct:q.o[q.r],ok,first:true,quiz:true});logTask(ctx.p,ctx.id,{first:ok,graded:true,star:ok,skill:q.skill});draw()});
  else $('#nx').onclick=()=>{st.i++;draw()};
 }
 function results(){if(!st.done){st.done=true}const right=st.ans.filter(x=>x.ok).length,miss=st.qs.map((q,i)=>({q,a:st.ans[i]})).filter(x=>!x.a.ok);
  ctx.el.innerHTML=`<div style="text-align:center">${STAR}<h2>${right} of ${st.qs.length} correct</h2><p class="muted">You earned ${right} star${right===1?'':'s'}.</p></div>
  ${miss.length?`<h3>Review what you missed</h3>${miss.map(m=>`<div class="card" style="box-shadow:none;margin-bottom:8px"><b>${esc(m.q.q)}</b><p class="small" style="margin:4px 0">Your answer: <span style="color:var(--bad)">${esc(m.q.o[m.a.pick])}</span> · Correct: <span style="color:var(--ok);font-weight:800">${esc(m.q.o[m.q.r])}</span></p>${m.q.ex?`<p class="hint" style="margin:0">${esc(m.q.ex)}</p>`:''}</div>`).join('')}`:'<p style="text-align:center">Perfect score — Masha’Allah!</p>'}
  <div class="row" style="justify-content:center;margin-top:12px">${miss.length?'<button class="btn" id="pr">Practice the missed ones</button>':''}<button class="btn pri" id="ag">New quiz</button></div><p class="hint" style="text-align:center">Practice rounds don’t change your score or add stars.</p>`;
  if($('#pr'))$('#pr').onclick=()=>{st.practice={qs:miss.map(m=>m.q),i:0,wrong:0};draw()};
  $('#ag').onclick=()=>{st=RUNS[key]={qs:build(),i:0,ans:[],done:false,practice:null};draw()}}
 function drawPractice(){const pr=st.practice;if(pr.i>=pr.qs.length){st.practice=null;ctx.el.innerHTML=`<div style="text-align:center">${STAR}<h2>Practice done</h2><p class="muted">Your quiz score stays the same.</p><button class="btn pri" id="bk">Back to results</button></div>`;$('#bk').onclick=draw;return}
  const q=pr.qs[pr.i];ctx.el.innerHTML=`<span class="pill">Practice ${pr.i+1} of ${pr.qs.length}</span>${q.pre||''}<p class="prompt">${esc(q.q)}</p><div class="opts">${q.o.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div><div class="fb" id="fb"></div>`;
  $$('.opt',ctx.el).forEach(b=>b.onclick=()=>{if(+b.dataset.i===q.r){b.classList.add('ok');setTimeout(()=>{pr.i++;draw()},600)}else{b.classList.add('bad');$('#fb').className='fb bad';$('#fb').textContent='Try again.'}})}
 draw();
}
const fromBank=(bank,skill)=>shuffle(bank).map(x=>{const o=shuffle(x.a);return{q:x.q,o,r:o.indexOf(x.a[0]),ex:x.ex,skill}});
function mathChoices(q){const a=q.ans;const n=typeof a==='number'?a:null;let o;
 if(n==null)o=[a,...shuffle(['1:2','2:3','3:4','1:3','2:5','3:5','5:12','7/12','5/6','1/2']).filter(x=>x!==a).slice(0,3)];
 else{const set=new Set([n]);const d=Number.isInteger(n)?[1,-1,2,10,-10,n||3]:[.1,-.1,1,-1];for(const k of shuffle(d)){if(set.size>=4)break;set.add(+(n+k).toFixed(2))}o=[...set]}
 o=shuffle(o.map(String));return{q:q.q,o,r:o.indexOf(String(a)),ex:q.hint||'',skill:q.skill}}
ACT.quizmath={kind:'quiz',title:'Math Quiz',subj:'Math',desc:'Eight questions from your grade. First answers count.',run(ctx){quiz(ctx,()=>Array.from({length:8},()=>mathChoices(genMath(ctx.grade,Math.max(ctx.lvl,ctx.p.prog.mathpractice?.lvl||1)))))}};
ACT.quizscience={kind:'quiz',title:'Science Quiz',subj:'Science',desc:'Questions matched to your grade band.',run(ctx){quiz(ctx,()=>fromBank(SCIENCE[ctx.L],'science'))}};
ACT.quizreading={kind:'quiz',title:'Reading Quiz',subj:'Reading',desc:'Read the passage, then answer — no going back!',run(ctx){quiz(ctx,()=>{const P=pick(READING[ctx.L]);const pre=`<details class="card" style="box-shadow:none;margin:10px 0" open><summary style="font-weight:800;cursor:pointer">${esc(P.t)}</summary><p style="font-size:18px;line-height:1.7">${esc(P.p)}</p></details>`;return P.qs.map((x,i)=>{const o=shuffle(x.a);return{q:x.q,o,r:o.indexOf(x.a[0]),pre,skill:i===2?'inference':'comprehension'}})})}};
ACT.quizlang={kind:'quiz',title:'World Languages Quiz',subj:'World languages',langs:'EN · UZ · RU · AR',desc:'How do you say it in Uzbek, Russian, Arabic or English?',run(ctx){
 const others=Object.keys(LANGS).filter(l=>l!==ctx.lang);
 quiz(ctx,()=>shuffle(VOCAB).slice(0,8).map(v=>{const tl=pick(others);const o=shuffle(shuffle(VOCAB).filter(x=>x!==v).slice(0,3).concat([v]));return{q:`How do you say “${v[ctx.lang]}” ${v.p} in ${LANGS[tl]}?`,o:o.map(x=>x[tl]),r:o.indexOf(v),ex:`${v.en} = ${v.uz} (Oʻzbekcha) = ${v.ru} (Русский) = ${v.ar} (العربية)`,skill:'translation'}}))}};
ACT.quizquran={kind:'quiz',title:'Quran Questions',subj:'Quran',desc:'Questions about the Quran — its surahs, history and words.',run(ctx){quiz(ctx,()=>fromBank(QURANQ[ctx.L],'Quran knowledge'))}};
