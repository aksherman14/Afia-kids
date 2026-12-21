import sys,json,os;sys.path.insert(0,'/home/claude/qawork');os.environ['QPORT']='8813'
from h import *
with sync_playwright() as pw:
    srv,b=boot(pw);a=app(b);a.goto('/?testfamily=1',1500)
    for mode in ['single','double']:
        a.q("lockParent();const k=S.profiles.find(p=>p.name==='Age 8');k.gm=k.gm||{};delete k.gm.ibnb;SES.pid=k.id;SES.parent=false;HIST.length=0;go('play',{},false,true);openAct('ibnbattuta');1");a.page.wait_for_timeout(800)
        a.page.click('#ibgo');a.page.wait_for_timeout(400)
        stop0=a.q("($('#stage').innerText.match(/Stop (\\d+) of (\\d+)/)||[]).slice(1).join('/')")
        pins=a.page.evaluate("()=>[...document.querySelectorAll('.ibn-pin')].map(g=>g.dataset.p)")
        hit=None
        for p in pins:
            if mode=='double' and hit is None:
                pass
            a.page.evaluate(f"()=>document.querySelector('.ibn-pin[data-p=\"{p}\"]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))");a.page.wait_for_timeout(150)
            if a.q("!!$('#ibn')"):
                hit=p
                if mode=='double':
                    a.page.evaluate(f"()=>document.querySelector('.ibn-pin[data-p=\"{p}\"]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))");a.page.wait_for_timeout(150)
                break
        a.page.click('#ibn');a.page.wait_for_timeout(400)
        stop1=a.q("($('#stage').innerText.match(/Stop (\\d+) of (\\d+)/)||[]).slice(1).join('/')")
        q=a.q("($('#stage').innerText.match(/From ([^,]+), where next/)||[])[1]||''")
        print(mode,a.q("JSON.stringify(P().gm.ibnb)"),'start',stop0,'correct pin',hit,'-> after Continue:',stop1,'| now asked from:',q)
        R.shot(a.page,f'ibn-{mode}')
