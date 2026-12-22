// ================= DESIGN POLISH (review/design-2026-12-21) — shared fixes that load last =================
// Each rule names the finding it fixes (D-xx in the design review). Theme-aware: text colours use --brasst / --mut,
// which follow light/dark mode and the kid colour themes.
css('polishcss',`
/* D-01 text contrast: muted text reaches 4.5:1 on cards, chips and pills */
:root{--afia-mut:#5E5E52}
/* D-02 brass used as TEXT moves to the brass text token (icons and borders keep brass) */
#app .kid .av,#app .av,#app .mot,#app .qchk .ar,#app .contb .mot,#hhow.starb{color:var(--brasst)}
/* D-03 kid bottom-bar labels and level chips: 12-13px -> 14px */
body:not(.par) .nav button{font-size:14px;font-weight:700}
/* D-14 kid form controls and jump chips reach 56px (search, selects, goal inputs, Games/Practice chips, 4-digit PIN boxes) */
body:not(.par) #app select,body:not(.par) #app input[type=search],body:not(.par) #app input[type=text],body:not(.par) #app input[type=number],body:not(.par) #app input:not([type]){min-height:56px}
body:not(.par) .cjump a{min-height:56px;display:inline-flex;align-items:center}
body:not(.par) .pinbx .pd{width:56px!important}
body:not(.par) .lvl{font-size:14px}
body:not(.par) .tag{font-size:14px}
/* D-15 dark mode: the selected bottom-bar tab and the current breadcrumb stay readable */
#nav button.on{background:light-dark(var(--afia-pill),#3A423B)}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .hero{background:var(--card)}}
#app .crumbs .cr.now{color:var(--mut)}
/* D-04 kid Back/Exit pill reaches the 56px kid target */
body.kidnav .back{min-height:56px}
/* D-05 breadcrumbs: 44px chips with a 56px hit area (the extra 6px above and below is invisible) */
#app .crumbs .cr{position:relative;height:44px!important;padding:0 14px!important}
body:not(.par) .crumbs .cr:not(.now)::after{content:"";position:absolute;inset:-6px 0}
#app .crumbs{gap:6px 4px;margin-bottom:12px;position:relative;z-index:2}
/* D-06 header controls reach 44px; brand shows keyboard focus */
#brandBtn,#whoBtn{min-height:44px}
#brandBtn:focus-visible,#whoBtn:focus-visible{outline:3px solid var(--brasst);outline-offset:2px}
/* D-07 segmented controls: buttons keep their full label and the row scrolls sideways instead of squashing */
.seg>button{flex:0 0 auto}
.seg{scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;scrollbar-width:none}
.seg::-webkit-scrollbar{display:none}
.seg>button{scroll-snap-align:start}
/* D-08 Quran hero card in right-to-left: artwork moves to the left so it never covers the title */
#app[dir=rtl] .hero img{right:auto;left:0}
.hero h2{max-width:62%}
.hero .btn{min-height:48px}
/* D-09 story text-size buttons: kid-size and kept together */
.fsz{display:inline-flex;gap:8px;margin-inline-start:auto}
body:not(.par) #fm,body:not(.par) #fp{min-width:56px;min-height:56px;font-size:20px}
/* D-10 activity-card descriptions: 3 lines before the cut instead of 2, so the instruction survives */
#app .go small{-webkit-line-clamp:3}
`);
// D-11 every form field has a spoken name: fall back to its placeholder, or to the nearest heading text,
// for fields that were rendered without a <label>.
(function(){const nm=e=>{if(e.labels&&e.labels.length)return'';if(e.getAttribute('aria-label')||e.getAttribute('aria-labelledby')||e.title)return'';
 if(e.placeholder)return e.placeholder;const c=e.closest('.tog,.card,details,.row,label,.sec');const t=c&&(c.querySelector('b,summary,h2,h3,legend'));return t?t.textContent.trim().slice(0,60):''};
 const fix=root=>{(root.querySelectorAll?root:document).querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]),select,textarea').forEach(e=>{const n=nm(e);if(n)e.setAttribute('aria-label',n)})};
 let q=false;new MutationObserver(()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;fix(document.body)})}).observe(document.body,{childList:true,subtree:true});fix(document.body)})();

// ================= AGE BANDS (owner review, Dec 22 2026) =================
// Bands: up to 6, 6–8, 8–12, 12–14, 14–16, 16–18. Each activity shows only for the ages below (hidden, not deleted).
// Older bands keep very few games (Orbit Lab and Sudoku for 16–18) so time goes to reading, language and math.
const AGE_FIT={
 archery:[6,12],familypaddle:[5,10],gaterunner:[6,10],girihbreaker:[8,12],lettercatch:[3,7],merge:[6,10],orbitlab:[10,18],redlantern:[4,8],snake:[5,9],stack:[4,8],umar:[5,10],
 algorithmbazaar:[9,16],binarylanterns:[7,13],camel:[6,10],cipherlab:[10,18],makerstudio:[8,13],pathbuilder:[5,8],patternturtle:[9,16],
 countrypuzzle:[6,12],ibnbattuta:[8,13],packtrip:[6,9],treasuremap:[6,12],worldmap:[6,18],
 hijri:[6,18],historydetective:[12,18],thennow:[4,7],timeline:[7,18],whoami:[8,14],
 dailyword:[9,18],letters:[3,8],memory:[3,8],minicrossword:[7,18],sentencebuilder:[6,12],soundblender:[4,7],spelling:[5,12],syllablesteps:[3,6],talkletters:[5,8],teachfriend:[4,7],wordhunt:[5,12],wordroots:[9,18],wordsorter:[7,12],
 beepaths:[2,4],bigpuzzles:[2,5],datepalmpath:[4,6],feedcamel:[3,5],firstletter:[4,6],guidedtoybox:[2,5],huntogether:[2,6],shadowmatch:[2,5],soundgarden:[2,5],tidybaskets:[2,5],tiny:[2,5],whatnext:[3,6],
 cluedetective:[8,16],codebreaker:[6,14],garage:[6,12],hanoi:[7,14],islandbridges:[9,16],lanternswitch:[7,14],patterns:[4,8],picturegrid:[7,14],rollmazes:[5,9],shapebuilder:[4,10],sortit:[2,6],sudoku:[7,18],
 bakery:[6,10],balance:[6,11],balancepuzzles:[8,13],beadsnakes:[5,8],cagesums:[7,18],clock:[5,10],datadetective:[8,14],estimationjar:[5,10],factstudio:[8,12],gardenplots:[7,12],linerider:[11,18],makenumber:[8,18],mathpractice:[5,18],peekcount:[2,5],quizmath:[5,18],rocket:[5,10],tables:[7,14],tenframe:[2,7],trails:[4,8],
 coinjars:[3,6],market:[6,12],
 careers:[4,18],evidencehunter:[11,18],gapreader:[8,14],quizreading:[6,18],readexped:[8,12],readmatch:[5,7],readpractice:[6,18],review:[6,18],speedladder:[8,18],storycheck:[6,18],
 balanceequation:[13,18],bodybuilder:[6,12],buildatom:[11,18],circuit:[7,13],foodchain:[6,11],littlelab:[5,9],mirrors:[8,14],moonwatch:[6,12],pendulumlab:[10,18],plantlab:[6,11],quizscience:[5,18],sinkfloat:[2,6],watercycle:[5,10],
 conversationcorner:[10,18],languages:[4,18],listentap:[2,6],loanword:[10,18],phrasebuilder:[8,15],quizlang:[6,18],quranicwords:[8,18],signs:[4,18],surahdetective:[7,18],wordgarden:[6,14]};
Object.entries(AGE_FIT).forEach(([id,r])=>{if(ACT[id])ACT[id].ages=r});
