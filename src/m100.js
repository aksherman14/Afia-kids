// ================= MUSLIM 100 STORIES (integration thread, Dec 24 2026) =================
// 68 figures with 203 chapters, written fresh from the sources on each chapter (drafts in muslim100/, built into m100.json by
// tools/gen_m100.py). For now only the parents app loads them, as a preview: children don't see them until each story has
// its pictures and recordings for every age band and is declared in sources/content-items.json (the content standard).
const M100_NOTE={en:'Preview for parents: children don’t see this story yet. It still needs its pictures and recordings.'};
async function loadM100(){try{const r=await fetch('m100.json');if(!r.ok)return;const d=await r.json();const have=new Set([...STORIES,...PROPHETS].map(s=>s.id));
 (d.stories||[]).forEach(s=>{if(!have.has(s.id))STORIES.push(s)});Object.keys(d.chapters||{}).forEach(k=>{if(!STORYCH[k])STORYCH[k]=d.chapters[k]});
 window.__m100=(d.stories||[]).length;if(CUR&&['stories','story'].includes(CUR.v)&&!ACTIVE)render()}catch(e){}}
if(APP_MODE==='parents'){loadM100();
 hWrap('story',(app,{id})=>{const s=STORIES.find(x=>x.id===id);if(!s||!s.m100||$('.m100n',app))return;const h=$('h1',app);if(h)h.insertAdjacentHTML('afterend',`<p class="small muted m100n">${esc(M100_NOTE.en)}</p>`)})}
