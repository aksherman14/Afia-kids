import sys,json,os,random;sys.path.insert(0,'/home/claude/qawork');os.environ['QPORT']='8814'
from h import *
with sync_playwright() as pw:
    srv,b=boot(pw);a=app(b);a.goto('/?testfamily=1',1500)
    for age in [6,9,12]:
        a.q(f"lockParent();const k=S.profiles.find(p=>p.name==='Age {age}');SES.pid=k.id;SES.parent=false;HIST.length=0;go('play',{{}},false,true);openAct('moonwatch');1");a.page.wait_for_timeout(700)
        rnd=random.Random(age)
        for s in range(60):
            n0=len(a.errs)
            els=a.page.evaluate("()=>[...document.querySelectorAll('#stage button,#stage input,#stage [data-i],#stage [data-d]')].filter(e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2}).map((e,i)=>i)")
            if not els: break
            i=rnd.choice(els)
            desc=a.page.evaluate(f"()=>{{const e=[...document.querySelectorAll('#stage button,#stage input,#stage [data-i],#stage [data-d]')].filter(e=>{{const r=e.getBoundingClientRect();return r.width>2&&r.height>2}})[{i}];if(e.type==='range'){{e.value=Math.floor(Math.random()*(+e.max-+e.min+1))+(+e.min);e.dispatchEvent(new Event('input',{{bubbles:true}}));e.dispatchEvent(new Event('change',{{bubbles:true}}));return 'range='+e.value}}e.click();return (e.innerText||e.outerHTML).slice(0,60)}}")
            a.page.wait_for_timeout(150)
            if len(a.errs)>n0:
                bad=a.page.evaluate("()=>[...document.querySelectorAll('svg path')].map(p=>p.getAttribute('d')).filter(d=>!/[Zz]\\s*$/.test(d)).filter(d=>/e-|\\d{12}/.test(d))")
                print('age',age,'step',s,'after',repr(desc),'err',a.errs[-1][1][:160]);print('  bad d:',[x[-160:] for x in bad[:3]]);break
