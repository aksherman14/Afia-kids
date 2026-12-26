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
// The table lives in content/agebands.js (ACT_AGE, AGE_BANDS). Each activity shows only for its ages (hidden, not
// deleted). From 12 up only two play games stay (Orbit Lab, Sudoku) so time goes to reading, language and math.
Object.entries(ACT_AGE).forEach(([id,[t,lo,hi]])=>{if(ACT[id]){ACT[id].ages=[lo,hi];ACT[id].ageType=t}});
// An activity added later without a row in ACT_AGE is hidden from children until it gets one (parents still see it).
Object.entries(ACT).forEach(([id,a])=>{if(!ACT_AGE[id]&&a.subj!=='Quran'){a.ages=[99,99];a.ageMissing=true}});

// ================= LEARNING ORDER (owner request, Dec 25 2026) =================
// Every activity is registered by now: put them in the order of content/steps.js (approvals, missions, catalog, next activity).
applyLearningOrder(ACT);
// the lists inside sections: life stories by time, duas by the day, little ones' cards, sports, jobs children meet youngest first
sortBySeq(STORIES,[...ERAS.flatMap(e=>{const xs=STORIES.filter(s=>s.era===e).map(s=>s.id);return[...STORY_SEQ.filter(id=>xs.includes(id)),...xs.filter(id=>!STORY_SEQ.includes(id))]})]);
sortBySeq(DUAS,DUA_SEQ);sortBySeq(TCARDS,TCARD_SEQ);sortBySeq(SPORTS,SPORT_SEQ);
if(typeof JOBS!=='undefined'){const at=new Map(JOBS.map((j,i)=>[j,i]));JOBS.sort((a,b)=>jxMin(a.id)-jxMin(b.id)||at.get(a)-at.get(b))}
css('stepcss',`.stph{display:flex;align-items:center;gap:12px;margin:22px 0 10px;scroll-margin-top:12px}.stph .no{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--pri);color:var(--onpri);font-weight:900;font-size:17px}.stph h2{margin:0;flex:1}.stph .cnt{font-size:14px;color:var(--mut);font-weight:700}
.road{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:14px;margin:10px 0 6px}.roadl{display:flex;gap:6px;flex-wrap:wrap}.roadl button{flex:1 1 130px;min-height:56px;border-radius:14px;border:2px solid var(--line);background:var(--bg);color:var(--ink);font-weight:800;font-size:15px;padding:6px 10px;display:flex;align-items:center;gap:8px;text-align:start;cursor:pointer}
.roadl .no{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;border:2px solid var(--brass);font-size:14px;font-weight:900}.roadl .full .no{background:var(--pri);border-color:var(--pri);color:var(--onpri)}.roadl .here{border-color:var(--brass);box-shadow:0 0 0 2px var(--brass)}
.roadn{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-top:12px}.roadn .btn{min-height:56px}`);
