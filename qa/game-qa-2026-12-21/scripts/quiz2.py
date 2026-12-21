import sys,json,os,re;sys.path.insert(0,'/home/claude/qawork');os.environ['QPORT']='8806'
from h import *
out=[]
CAP="window.__qitems=null;const __qr0=quizRun;quizRun=function(c,o){window.__qitems=o.items;window.__qi=0;return __qr0.apply(this,arguments)};1"
def play(a,r,N,leave_at=None,reopen=None):
    C=lambda n,ok,d='': r['checks'].append([n,bool(ok),str(d)[:200]])
    right=0
    for i in range(N):
        it=json.loads(a.q(f"JSON.stringify((({{q,o,r}})=>({{q,o,r}}))(window.__qitems[{i}]))"))
        qtxt=a.q("($('.qcard .q, .q, .prompt')||{innerText:''}).innerText")
        nb=a.q("$$('.qopts .opt').length");C(f'Q{i+1} options rendered = key',nb==len(it['o']),(nb,len(it['o'])))
        wrong=(i==0)
        pk=(it['r']+1)%len(it['o']) if wrong else it['r']
        a.page.click(f".qopts .opt[data-i='{pk}']");a.page.evaluate("()=>{const s=document.querySelector('#qsub');for(let j=0;j<4;j++)s&&s.click()}");a.page.wait_for_timeout(200)
        fb=a.q("($('.fb')||{}).className||''");C(f'Q{i+1} feedback matches key',('ok' in fb.split())==(not wrong),fb)
        right+= 0 if wrong else 1
        if leave_at==i:
            a.q("back();1");a.page.wait_for_timeout(300);reopen();a.page.wait_for_timeout(600)
            st=a.q("document.querySelector('#stage').innerText.slice(0,120)")
            C('leave mid-quiz and reopen keeps progress',bool(re.search(r'\b%d\s*/\s*%d|%d of %d'%(i+1,N,i+1,N),st)) or bool(a.q("!!$('#nx')")),st);return right
        a.page.click('#nx');a.page.wait_for_timeout(150)
    txt=a.q("document.querySelector('#stage').innerText")
    m=re.search(r'(\d+)\s*/\s*(\d+)|(\d+)\s+(?:of|out of)\s+(\d+)',txt);C('results score = correct',bool(m) and int(m.group(1) or m.group(3))==right,txt[:100])
    return right
with sync_playwright() as pw:
    srv,b=boot(pw);a=app(b);a.goto('/?testfamily=1',1500);a.q(CAP)
    for age in [5,9,15]:
        sel=f"lockParent();$$('.timesup,.sheet,.tz,.win').forEach(x=>x.remove());const k=S.profiles.find(p=>p.name==='Age {age}');SES.pid=k.id;SES.parent=false;HIST.length=0;go('play',{{}},false,true);"
        # story check: pick 2nd story button that has data-s
        r=dict(id='storycheck',age=age,checks=[]);e0=a.nerr()
        a.q(sel+"openAct('storycheck');1");a.page.wait_for_timeout(700)
        ns=a.q("$$('[data-s]').length");r['checks'].append(['story list shows stories',ns>0,ns])
        for si in [0, ns-1]:
            a.page.evaluate(f"()=>document.querySelectorAll('[data-s]')[{si}].click()");a.page.wait_for_timeout(500)
            N=a.q("window.__qitems?window.__qitems.length:0");r['checks'].append([f'story {si}: 3 questions',N==3,N])
            play(a,r,N)
            if a.q("!!$('#dn')"): a.page.click('#dn');a.page.wait_for_timeout(400)
            a.q(sel+"openAct('storycheck');1");a.page.wait_for_timeout(500)
        a.page.evaluate("()=>document.querySelectorAll('[data-s]')[1].click()");a.page.wait_for_timeout(500)
        play(a,r,3,leave_at=1,reopen=lambda:(a.q("openAct('storycheck');1"),a.page.wait_for_timeout(400),a.page.evaluate("()=>document.querySelectorAll('[data-s]')[1].click()")))
        r['errs']=[t for k,t in a.errs[e0:]];r['checks'].append(['no JS errors',not r['errs'],r['errs'][:2]]);out.append(r)
        # daily review: seed due items by making them due now
        r=dict(id='review',age=age,checks=[]);e0=a.nerr()
        n=a.q(f"(()=>{{const k=S.profiles.find(p=>p.name==='Age {age}');(k.review||[]).forEach(x=>x.due=dayNo(k));save();return (k.review||[]).length}})()")
        r['checks'].append(['review queue seeded from earlier misses',n>0,n])
        a.q(sel+"openAct('review');1");a.page.wait_for_timeout(500)
        if a.q("!!$('#rvs')"):
            a.page.click('#rvs');a.page.wait_for_timeout(400);N=a.q("window.__qitems.length");play(a,r,N)
            if a.q("!!$('#dn')"):a.page.click('#dn');a.page.wait_for_timeout(300)
            left=a.q(f"reviewDue(S.profiles.find(p=>p.name==='Age {age}')).length")
            r['checks'].append(['after review, items answered right are no longer due today',left<=1,left])
        r['errs']=[t for k,t in a.errs[e0:]];r['checks'].append(['no JS errors',not r['errs'],r['errs'][:2]]);out.append(r)
    for r in out: print(r['id'],r['age'],sum(c[1] for c in r['checks']),'/',len(r['checks']),[c for c in r['checks'] if not c[1]])
    json.dump(out,open('/home/claude/qawork/quiz2_en.json','w'),ensure_ascii=False,indent=0)
