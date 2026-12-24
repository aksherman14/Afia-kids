// ================= COPY THE LIGHTS (g/lightecho.js) =================
// Watch the lanterns light up, then tap them in the same order. Silent (owner rule: no sound by itself). Each lantern has its own
// colour AND shape, so it works for colour-blind children. Three rounds that get one light longer make a win.
const LE={
 // lanterns, first length, milliseconds each light stays on
 plan(lvl,age){const n=lvl<8?4:lvl<18?6:9,len=Math.min(9,(age<=5?2:3)+Math.floor((lvl-1)/5)),ms=Math.max(330,(age<=5?850:700)-lvl*13);return{n,len,ms}},
 seq(n,len,r=Math.random){const S=[];while(S.length<len){const v=Math.floor(r()*n);if(S.length>1&&S[S.length-1]===v&&S[S.length-2]===v)continue;S.push(v)}return S},
};
const LET={watch:{en:'Watch the lights…',uz:'Chiroqlarga qarang…',ru:'Смотри на огоньки…',ar:'راقب الأضواء…'},go:{en:'Your turn! Tap them in the same order.',uz:'Sizning navbatingiz! Xuddi shu tartibda bosing.',ru:'Твоя очередь! Нажимай в том же порядке.',ar:'دورك! اضغط بالترتيب نفسه.'},
 miss:{en:'Almost! Watch once more.',uz:'Deyarli! Yana bir marta qarang.',ru:'Почти! Посмотри ещё раз.',ar:'قريب! راقب مرة أخرى.'},start:{en:'Start',uz:'Boshlash',ru:'Начать',ar:'ابدأ'},see:{en:'Show again',uz:'Yana koʻrsatish',ru:'Показать ещё раз',ar:'اعرض مرة أخرى'},
 win:{en:'You remembered {n} lights!',uz:'{n} ta chiroqni eslab qoldingiz!',ru:'Ты запомнил огоньков: {n}!',ar:'تذكّرت {n} أضواء!'},lan:{en:'Lantern {n}',uz:'{n}-fonus',ru:'Фонарь {n}',ar:'الفانوس {n}'}};
const LE_SH=['<circle cx="30" cy="42" r="9"/>','<rect x="22" y="34" width="16" height="16"/>','<path d="M30 32l10 17H20z"/>','<path d="M30 31l3.5 7.5 8 1-6 5.5 1.6 8L30 49l-7.1 4 1.6-8-6-5.5 8-1z"/>','<path d="M30 31l10 11-10 11-10-11z"/>','<path d="M26 32h8v6h6v8h-6v6h-8v-6h-6v-8h6z"/>','<path d="M21 34h18M21 42h18M21 50h18" stroke-width="4" stroke="#fff" />','<path d="M30 32c6 6 9 9 9 13a9 9 0 0 1-18 0c0-4 3-7 9-13z"/>','<path d="M22 33l16 18M38 33L22 51" stroke-width="5" stroke="#fff"/>'];
const LE_CO=['#C0563A','#2F6F8F','#4F7F45','#C08A1E','#7A5A9A','#2F8579','#A34B73','#5B6B8C','#8A5A33'];
G('lightecho',{title:'Copy the Lights',subj:'Logic',ages:[4,10],desc:'Watch the lanterns light up, then tap them in the same order.',
 t4:{en:'Copy the Lights',uz:'Chiroqlarni takrorla',ru:'Повтори огоньки',ar:'كرّر الأضواء'},
 d4:{en:'Watch the lanterns light up, then tap them in the same order.',uz:'Fonuslar qanday yonishini kuzating, keyin xuddi shu tartibda bosing.',ru:'Смотри, как загораются фонари, а потом нажимай их в том же порядке.',ar:'راقب الفوانيس وهي تضيء، ثم اضغطها بالترتيب نفسه.'},
 how:{en:'Tap Start and watch the lanterns. Then tap them in the same order. Each round is one light longer.',uz:'«Boshlash»ni bosing va fonuslarga qarang. Keyin ularni xuddi shu tartibda bosing. Har raundda bitta chiroq qoʻshiladi.',ru:'Нажми «Начать» и смотри на фонари. Потом нажимай их в том же порядке. В каждом раунде на один огонёк больше.',ar:'اضغط «ابدأ» وراقب الفوانيس. ثم اضغطها بالترتيب نفسه. في كل جولة يزيد ضوء واحد.'},
 run(ctx){BGK.css();
 css('lecss',`.leb{display:grid;gap:10px;max-width:440px;margin:8px auto;direction:ltr}.leb button{border:3px solid var(--line);border-radius:22px;background:var(--soft);padding:6px;min-height:96px!important;touch-action:manipulation;min-width:0;transition:transform .1s}.leb svg{width:100%;height:clamp(84px,24vw,120px);display:block;pointer-events:none}.leb button .gl{opacity:0}.leb button.on{background:#FFF1B8;border-color:#E2A91F;transform:scale(1.04)}.leb button.on .gl{opacity:1}.leb button:disabled{opacity:1}`);
 const age=K14.age(ctx.p),life=BGK.life(ctx),t=(k,o)=>BGK.t(LET,k,o),A=langAttr(),P=LE.plan(ctx.lvl,age);let round=0,miss=0,S=LE.seq(P.n,P.len),at=0,st='idle';
 ctx.el.innerHTML=`<div class="bgk"><p class="bgt" id="lem" aria-live="polite"${A}></p><div id="led"></div><div class="leb" style="grid-template-columns:repeat(${P.n===4?2:3},minmax(0,1fr))">${[...Array(P.n)].map((_,i)=>`<button data-i="${i}" aria-label="${esc(t('lan',{n:i+1}))}"><svg viewBox="0 0 60 70" aria-hidden="true"><circle class="gl" cx="30" cy="40" r="29" fill="#FFD95A"/><path d="M30 3v7" stroke="#6E4F2C" stroke-width="3"/><path d="M19 14h22l-3-5H22z" fill="#6E4F2C"/><path d="M17 14h26c6 9 6 40 0 48H17c-6-8-6-39 0-48z" fill="${LE_CO[i]}" stroke="#4A3720" stroke-width="1.5"/><path d="M20 62h20l-2 5H22z" fill="#6E4F2C"/><g fill="#fff" stroke-linecap="round">${LE_SH[i]}</g></svg></button>`).join('')}</div><div class="bgb"><button class="btn pri" id="les"${A}></button></div></div>`;
 const B=$$('[data-i]',ctx.el),b=$('#les',ctx.el),say=(k,v)=>{const m=t(k);$('#lem',ctx.el).textContent=m;if(v)ctx.say(m)};
 const ui=()=>{B.forEach(x=>x.disabled=st!=='go');b.disabled=st==='show'||st==='end';b.textContent=t(st==='idle'?'start':'see');$('#led',ctx.el).innerHTML=K14.dots(3,round)};
 const flash=(i,ms)=>{B[i].classList.add('on');life.later(()=>B[i].classList.remove('on'),ms)};
 function show(){st='show';at=0;ui();say('watch');let k=0;const step=()=>{if(k>=S.length){st='go';ui();say('go');return}flash(S[k++],P.ms*.7);life.later(step,P.ms)};life.later(step,600)}
 b.onclick=()=>{if(st==='go')miss++;show()};
 B.forEach(x=>x.onclick=()=>{if(st!=='go')return;const i=+x.dataset.i;flash(i,220);sfx('tap');if(i!==S[at]){miss++;st='show';ui();say('miss');life.later(show,1300);return}
  if(++at<S.length)return;round++;if(round>=3){st='end';ui();life.later(()=>ctx.win(t('win',{n:S.length}),!miss,()=>ACT.lightecho.run(ctx),'memory'),450);return}S=LE.seq(P.n,P.len+round);st='show';ui();life.later(show,700)});
 ui();$('#lem',ctx.el).textContent=''}
});
