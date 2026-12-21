import sys,json,os;sys.path.insert(0,'/home/claude/qawork');os.environ['QPORT']='8808'
from h import *
with sync_playwright() as pw:
    srv,b=boot(pw);a=app(b);a.goto('/?testfamily=1',1500)
    a.q("window.__lg=[];const __lt=logTask;logTask=function(p,id,o){window.__lg.push({id,ok:o&&o.ok!==false,first:o&&o.first});return __lt.apply(this,arguments)};1")
    for age in [7,10,13]:
        a.q(f"lockParent();const k=S.profiles.find(p=>p.name==='Age {age}');k.gm=k.gm||{{}};k.gm.datadetective='bar';const g=prog(k,'datadetective');g.n=0;g.lvl=1;g.r=[];SES.pid=k.id;SES.parent=false;HIST.length=0;go('play',{{}},false,true);openAct('datadetective');window.__lg=[];1")
        a.page.wait_for_timeout(700)
        vals=a.page.evaluate("()=>[...document.querySelectorAll('.ddtb td')].map(td=>{const t=td.innerText.trim();if(/^[|\\s]+$/.test(t)||td.querySelector('s')){return (td.querySelectorAll('s').length*5)+((t.replace(/\\s/g,'').match(/\\|/g)||[]).length - td.querySelectorAll('s').length*4)}return Number(t.replace('−','-'))})")
        # read axis max from svg text
        def setcol(i,v):
            return a.page.evaluate("""([i,v])=>{const svg=document.querySelector('#ddb svg');const nums=[...svg.querySelectorAll('text')].map(t=>Number(t.textContent)).filter(x=>isFinite(x));const max=Math.max(...nums);
              const vb=svg.viewBox.baseVal;const W=vb.width,H=vb.height,L=38,B=56,top=14,n=document.querySelectorAll('.ddtb td').length,cw=(W-L-8)/n;
              const x=L+cw*(i+.5),y=H-B-(v/max)*(H-B-top);const m=svg.getScreenCTM();const p=svg.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(m);return [q.x,q.y,max]}""",[i,v])
        a.page.evaluate("()=>document.querySelector('#ddb').scrollIntoView({block:'center'})")
        for i,v in enumerate(vals):
            x,y,mx=setcol(i,v+0.3);a.page.mouse.click(x,y);a.page.wait_for_timeout(120);print(i,v,round(x),round(y),a.page.evaluate("()=>[...document.querySelectorAll('#ddb svg rect')].filter(r=>+r.getAttribute('height')<186).map(r=>[Math.round(+r.getAttribute('x')),+r.getAttribute('height')])"))
        print('max',mx,'rects',a.page.evaluate("()=>[...document.querySelectorAll('#ddb svg rect')].map(r=>[+r.getAttribute('y'),+r.getAttribute('height')])"),'labels',a.page.evaluate("()=>[...document.querySelectorAll('#ddb svg text')].map(t=>t.textContent)"))
        n0=len(json.loads(a.q("JSON.stringify(window.__lg)")));g0=a.q("JSON.stringify(prog(P(),'datadetective'))")
        a.page.evaluate("()=>{const b=document.querySelector('#ddck');for(let j=0;j<5;j++)b.click()}")
        a.page.wait_for_timeout(300)
        lg=json.loads(a.q("JSON.stringify(window.__lg)"))
        print('age',age,'vals',vals,'fb',a.q("($('#ddfb')||{}).innerText"),'logs after 5 taps on Check:',len(lg)-n0,[ (z['ok'],z['first']) for z in lg[n0:]],'prog before',g0,'after',a.q("JSON.stringify(prog(P(),'datadetective'))"))
    R.shot(a.page,'dd-rapid-check')
