// ================= AGE-BAND PICTURES (integration thread, Dec 23 2026) =================
// The art thread drew a picture set for each age band (art-bands/out/<band>/, same file names as art/). A child sees the set
// for their age; under 6, and in the parents' screens, the original drawn pictures in art/ stay. BAND_ART is written by
// tools/rebuild.py from the files that exist, so a missing picture falls back to art/.
const artBand=()=>{try{const p=P();if(!p||SES.parent||p.role!=='child')return '';const a=+p.age||0;return a<6?'':a<8?'6-8':a<12?'8-12':a<14?'12-14':a<16?'14-16':'16-18'}catch(e){return ''}};
function bandUrl(u){if(typeof u!=='string'||typeof BAND_ART==='undefined')return u;const m=/^(\.\/)?art\/([^/?#]+)$/.exec(u);if(!m)return u;const b=artBand();return b&&BAND_ART[b]&&BAND_ART[b].has(m[2])?'art-bands/out/'+b+'/'+m[2]:u}
{const d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');if(d&&d.set)Object.defineProperty(HTMLImageElement.prototype,'src',{configurable:true,enumerable:d.enumerable,get(){return d.get.call(this)},set(v){d.set.call(this,bandUrl(v))}})}
const fixBandImgs=root=>{if(!root||!root.querySelectorAll)return;(root.tagName==='IMG'?[root]:[...root.querySelectorAll('img[src^="art/"],img[src^="./art/"]')]).forEach(i=>{const s=i.getAttribute('src'),n=bandUrl(s);if(n!==s)i.setAttribute('src',n)})};
try{new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(fixBandImgs))).observe(document.body,{childList:true,subtree:true})}catch(e){}
