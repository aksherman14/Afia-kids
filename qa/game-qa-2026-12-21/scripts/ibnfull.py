import sys,json,os;sys.path.insert(0,'/home/claude/qawork');os.environ['QPORT']='8818'
from h import *
with sync_playwright() as pw:
    srv,b=boot(pw);a=app(b);a.goto('/?testfamily=1',1500)
    a.q("window.__lg=[];const __lt=logTask;logTask=function(p,id,o){window.__lg.push({id,ok:o&&o.ok!==false,first:o&&o.first});return __lt.apply(this,arguments)};1")
    for age in [8,14]:
        a.q(f"lockParent();const k=S.profiles.find(p=>p.name==='Age {age}');k.gm=k.gm||{{}};delete k.gm.ibnb;SES.pid=k.id;SES.parent=false;HIST.length=0;go('play',{{}},false,true);openAct('ibnbattuta');window.__lg=[];1");a.page.wait_for_timeout(700)
        legs=0;miss=0;wins=0;trail=[]
        for it in range(80):
            if a.q("!!$('.win:not(.howto) [data-n]')"):
                wins+=1;trail.append('WIN:'+a.q("$('.win .wt').innerText"));a.page.click('.win [data-n]');a.page.wait_for_timeout(300);continue
            if a.q("!!$('#ibgo')"): a.page.click('#ibgo');a.page.wait_for_timeout(300);continue
            if a.q("!!$('#ibn')"): a.page.click('#ibn');a.page.wait_for_timeout(300);continue
            pins=a.page.evaluate("()=>[...document.querySelectorAll('.ibn-pin')].map(g=>g.dataset.p)")
            if pins:
                for p in pins:
                    a.page.evaluate(f"()=>{{const g=document.querySelector('.ibn-pin[data-p=\"{p}\"]');g&&g.dispatchEvent(new MouseEvent('click',{{bubbles:true}}))}}");a.page.wait_for_timeout(120)
                    if a.q("!!$('#ibn')"): legs+=1;trail.append(p);break
                    miss+=1
                continue
            trail.append('??'+a.q("$('#stage').innerText.slice(0,80)"));break
        print('age',age,'legs',legs,'misses',miss,'wins',wins,'logs',a.q("JSON.stringify(window.__lg.map(z=>[z.ok,z.first]))"),'state',a.q("JSON.stringify(P().gm.ibnb)"),'trail',trail[:30])
    print('errs',a.errs[:3])
