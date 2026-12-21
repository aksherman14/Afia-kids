import sys,json,os;sys.path.insert(0,'/home/claude/qawork');os.environ['QPORT']='8812'
from h import *
TR=r"""async()=>{const c2=document.querySelector('#td'),g=document.querySelector('#tg');if(!c2)return {err:'no canvas'};
await new Promise(r=>setTimeout(r,60));
const S2=300,img=g.getContext('2d').getImageData(0,0,S2,S2).data,guide=[];for(let y=0;y<S2;y+=6)for(let x=0;x<S2;x+=6)if(img[(y*S2+x)*4+3]>40)guide.push([x,y]);
const R=c2.getBoundingClientRect(),cx=x=>R.left+x/S2*R.width,cy=y=>R.top+y/S2*R.height;
const ev=(t,x,y)=>c2.dispatchEvent(new PointerEvent(t,{pointerId:7,clientX:cx(x),clientY:cy(y),bubbles:true,pointerType:'touch'}));
const stroke=pts=>{if(!pts.length)return;ev('pointerdown',...pts[0]);for(const p of pts.slice(1))ev('pointermove',...p);ev('pointerup',...pts[pts.length-1])};
const fb=()=>{const f=document.querySelector('#tf');return [f.className,f.textContent]};
const clr=()=>document.querySelector('#tc').click();const chk=()=>{document.querySelector('#tk').click();return fb()};
const out={guide:guide.length};
clr();out.empty=chk();
// runs per row
const rows={};guide.forEach(([x,y])=>(rows[y]=rows[y]||[]).push(x));const runs=[];for(const [y,xs] of Object.entries(rows)){xs.sort((a,b)=>a-b);let s=xs[0],p=xs[0];for(const x of xs.slice(1).concat([1e9])){if(x!==p+6){runs.push([+y,s,p]);s=x}p=x}}
const runPts=([y,a,b])=>{const P=[];for(let x=a;x<=b;x+=3)P.push([x,y]);if(P.length<2)P.push([a+1,y]);return P};
clr();const half=runs.filter((r,i)=>i%3===0);half.slice(0,Math.ceil(half.length*.5)).forEach(r=>stroke(runPts(r)));out.partial=chk();
clr();runs.forEach(r=>stroke(runPts(r)));out.full=chk();
clr();for(let y=10;y<300;y+=24){const P=[];for(let x=10;x<290;x+=4)P.push([x,y]);stroke(P)}out.scribble=chk();
return out}"""
res=[]
with sync_playwright() as pw:
    srv,b=boot(pw);a=app(b);a.goto('/?testfamily=1',1500)
    langs=a.q("JSON.stringify(Object.keys(ALPHA))");langs=json.loads(langs)
    for age in [3,9]:
        for lg in langs:
            a.q(f"lockParent();const k=S.profiles.find(p=>p.name==='Age {age}');k.letters={{}};k.lang='{lg}';SES.pid=k.id;SES.parent=false;HIST.length=0;SES.ui.letLang='{lg}';SES.ui.letMode='trace';go('play',{{}},false,true);openAct('letters');1")
            a.page.wait_for_timeout(600)
            n=a.q(f"ALPHA['{lg}'].items.length")
            forms=json.loads(a.q(f"JSON.stringify(ALPHA['{lg}'].items.map(it=>{{const up=it.ch;if('{lg}'==='ar')return NONJOIN.includes(up)?['alone','end']:['alone','start','mid','end'];const low=lLow('{lg}',up);return (low!==up&&{age}>=4)?['up','low']:['up']}}))"))
            for i in range(n):
                for f in forms[i]:
                    a.q(f"if('{lg}'==='ar')SES.ui.letForm='{f}';else SES.ui.letCase='{f}';1")
                    a.q("const b=$('#lb');b&&b.click();1")
                    okc=a.page.evaluate(f"()=>{{const b=document.querySelector('.lgrid [data-i=\"{i}\"]');if(!b)return document.querySelector('#stage')?document.querySelector('#stage').innerText.slice(0,160):'nostage';b.click();return true}}")
                    if okc is not True: print('grid missing',lg,age,i,repr(okc)[:200]); break
                    a.page.wait_for_timeout(120 if lg!='ar' else 250)
                    ch=a.q(f"ALPHA['{lg}'].items[{i}].ch")
                    try: r=a.page.evaluate(TR)
                    except Exception as e: r={'err':str(e)[:150]}
                    it=json.loads(a.q(f"JSON.stringify((()=>{{const it=ALPHA['{lg}'].items[{i}];const nm=lName('{lg}',it.ch),sd=lSnd('{lg}',it.ch);return {{name:[nm,AUD.has(clipId('{lg}',nm)),clipId('{lg}',nm)],sound:[sd,AUD.has(clipId('{lg}',sd)),clipId('{lg}',sd)],word:[it.word,AUD.has(clipId('{lg}',it.word)),clipId('{lg}',it.word)],pic:it.pic,art:!!ART[String(it.pic||'').replace(/\\uFE0F/g,'')]}}}})())"))
                    stars=a.q("rec(P()).starBy['letters']||0")
                    r.update(lang=lg,age=age,i=i,ch=ch,form=f,audio=it,stars=stars)
                    res.append(r)
            print(lg,age,n,'items', sum(1 for r in res if r['lang']==lg and r['age']==age),'forms',flush=True)
    json.dump(res,open('/home/claude/qawork/trace.json','w'),ensure_ascii=False)
    print('errs',a.errs[:3])
