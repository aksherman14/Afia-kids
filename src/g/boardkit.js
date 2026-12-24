// ================= BOARDKIT: shared shell for the turn-based board games (chess, checkers, fourrow, silkroad) =================
// Modes, turn line, hint/undo/new buttons, saved games, computer-player strength. The rules engines are pure functions in each game's file.
const BGK={
 T:{
  you:{en:'Your turn',uz:'Sizning navbatingiz',ru:'Твой ход',ar:'دورك'},
  cpu:{en:'The computer is thinking…',uz:'Kompyuter oʻylayapti…',ru:'Компьютер думает…',ar:'الحاسوب يفكّر…'},
  light:{en:'Light side’s turn',uz:'Oqlarning navbati',ru:'Ход светлых',ar:'دور القطع الفاتحة'},
  dark:{en:'Dark side’s turn',uz:'Qoralarning navbati',ru:'Ход тёмных',ar:'دور القطع الداكنة'},
  vs:{en:'Play the computer',uz:'Kompyuterga qarshi',ru:'Против компьютера',ar:'ضد الحاسوب'},
  two:{en:'Two players',uz:'Ikki oʻyinchi',ru:'Два игрока',ar:'لاعبان'},
  learn:{en:'Learn',uz:'Oʻrganish',ru:'Учиться',ar:'تعلّم'},
  puzzle:{en:'Puzzles',uz:'Boshqotirmalar',ru:'Задачи',ar:'ألغاز'},
  hint:{en:'Hint',uz:'Yordam',ru:'Подсказка',ar:'تلميح'},
  undo:{en:'Take back',uz:'Orqaga qaytarish',ru:'Вернуть ход',ar:'تراجع'},
  fresh:{en:'New game',uz:'Yangi oʻyin',ru:'Новая игра',ar:'لعبة جديدة'},
  sure:{en:'Tap again to start over',uz:'Qaytadan boshlash uchun yana bosing',ru:'Нажми ещё раз, чтобы начать заново',ar:'اضغط مرة أخرى للبدء من جديد'},
  again:{en:'Play again',uz:'Yana oʻynash',ru:'Играть ещё',ar:'العب مرة أخرى'},
  win:{en:'You won! Well played.',uz:'Siz yutdingiz! Yaxshi oʻynadingiz.',ru:'Победа! Отличная игра.',ar:'فزت! لعب رائع.'},
  lose:{en:'Good game! The computer won this one. Try again.',uz:'Yaxshi oʻyin! Bu safar kompyuter yutdi. Yana urinib koʻring.',ru:'Хорошая игра! В этот раз выиграл компьютер. Попробуй ещё.',ar:'لعبة جميلة! فاز الحاسوب هذه المرة. حاول مرة أخرى.'},
  draw:{en:'It’s a draw. Well played, both sides!',uz:'Durang. Ikkala tomon ham yaxshi oʻynadi!',ru:'Ничья. Обе стороны молодцы!',ar:'تعادل. أحسن الطرفان!'},
  lightW:{en:'Light side wins. Good game, both of you!',uz:'Oqlar yutdi. Ikkalangiz ham yaxshi oʻynadingiz!',ru:'Светлые выиграли. Вы оба молодцы!',ar:'فازت القطع الفاتحة. أحسنتما كلاكما!'},
  darkW:{en:'Dark side wins. Good game, both of you!',uz:'Qoralar yutdi. Ikkalangiz ham yaxshi oʻynadingiz!',ru:'Тёмные выиграли. Вы оба молодцы!',ar:'فازت القطع الداكنة. أحسنتما كلاكما!'}},
 t(T,k,o={}){let s=L4((T&&T[k])||BGK.T[k]||{en:k});for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s},
 css(){css('bgcss',`.bgk{max-width:560px;margin:0 auto;text-align:center}
 .bgk .bgm{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 10px}.bgk .bgm .chip{max-width:none;font-size:15px}.bgk .bgm .chip.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .bgk .bgt{font-weight:800;font-size:18px;min-height:27px;margin:4px 0 8px}.bgk .fb{min-height:24px;margin:8px 0}
 .bgk .bgb{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0 0}.bgk .bgb .btn{padding:0 13px;font-size:15px}
 .bgk .bgw{border:8px solid #6E4F2C;border-radius:14px;overflow:hidden;margin:0 auto;max-width:480px;box-shadow:var(--sh)}
 .bgk .b8{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));direction:ltr}
 .bgk .b8 button{position:relative;aspect-ratio:1;min-height:0!important;min-width:0;padding:0;border:0;border-radius:0;background:#EFDFC0;display:grid;place-items:center;touch-action:manipulation;overflow:hidden}
 .bgk .b8 button.d{background:#A9825A}.bgk .b8 button svg{width:88%;height:88%;display:block;pointer-events:none}
 .bgk .b8 button.last{box-shadow:inset 0 0 0 4px rgb(216 170 72/.75)}.bgk .b8 button.sel{background:#C9D8A6}.bgk .b8 button.chk{background:#E5A48F}
 .bgk .b8 button.go::after{content:"";position:absolute;width:30%;height:30%;border-radius:50%;background:#2F5D3A;opacity:.8}
 .bgk .b8 button.go.cap::after{width:88%;height:88%;background:none;border:5px solid #2F5D3A;box-sizing:border-box}
 .bgk .b8 button.hnt{box-shadow:inset 0 0 0 5px #2F6F8F}.bgk .b8 button:focus-visible{outline:4px solid #1F2A1D;outline-offset:-4px;z-index:1}
 .bgk .bgend{background:var(--soft);border-radius:18px;padding:12px;margin:10px auto;max-width:480px;font-weight:800;font-size:18px}`)},
 modes(ctx,list,mode){return `<div class="bgm" role="group">${list.map(([id,t])=>`<button class="chip${id===mode?' on':''}" data-m="${id}" aria-pressed="${id===mode}"${langAttr()}>${esc(L4(t))}</button>`).join('')}</div>`},
 // timers that die with the screen or when the game is restarted in the same stage
 life(ctx){const el=ctx.el,tok={};el.__bk=tok;const ok=()=>el.isConnected&&el.__bk===tok;return{ok,later(f,ms){setTimeout(()=>{if(ok())f()},ms)}}},
 // one unfinished game per activity, kept on the child's profile on this device
 load(p,id){try{return p.bkg&&p.bkg[id]||null}catch(e){return null}},
 store(p,id,v){p.bkg=p.bkg||{};if(v)p.bkg[id]=v;else delete p.bkg[id];save()},
 // two taps to throw away a running game
 bindNew(b,T,running,f){if(!b)return;let armed=false;b.onclick=()=>{if(!running()||armed){f();return}armed=true;b.textContent=BGK.t(T,'sure');setTimeout(()=>{armed=false;if(b.isConnected)b.textContent=BGK.t(T,'fresh')},3500)}},
 // keep keyboard focus on the same square after a redraw
 paint(el,html){const a=document.activeElement,i=a&&el.contains(a)&&a.dataset?a.dataset.i:null;el.innerHTML=html;if(i!=null){const b=el.querySelector(`[data-i="${i}"]`);if(b)b.focus({preventScroll:true})}},
 // pick a move: every move gets a score, weaker levels add more luck to it
 noisy(scored,noise,rnd=Math.random){let best=null,bs=-1e9;for(const[m,s]of scored){const v=s+(rnd()-.5)*2*noise;if(v>bs){bs=v;best=m}}return best},
};
