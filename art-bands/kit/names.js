// prints JSON {jobs:{id:title}, stories:{id:name}} by evaluating the content files in a sandbox
const fs=require('fs'),vm=require('vm'),R=process.argv[2];
const ctx={console};vm.createContext(ctx);
for(const f of ['content/jobs0.js','content/jobs1.js','content/jobs2.js','content/jobs3.js']){try{vm.runInContext(fs.readFileSync(`${R}/src/${f}`,'utf8').replace(/^const JOBS=\[\];/m,'var JOBS=[];').replace(/^const JB=/m,'var JB='),ctx)}catch(e){console.error(f,e.message)}}
const jobs={};(ctx.JOBS||[]).forEach(j=>jobs[j.id]=j.t[0]);
let st={};try{const s=fs.readFileSync(`${R}/src/stories.js`,'utf8');for(const m of s.matchAll(/\{id:'([a-z0-9-]+)',name:'([^']+)'/g))st[m[1]]=m[2]}catch(e){}
console.log(JSON.stringify({jobs,stories:st}));
