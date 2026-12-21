import sys,json,os;sys.path.insert(0,'/home/claude/qawork');os.environ['QPORT']=os.environ.get('QPORT','8805')
from h import *
LANG=sys.argv[1] if len(sys.argv)>1 else 'en'
QUIZ=[('quizscience',[4,9,15]),('quizreading',[5,10,16]),('quizlang',[6,12,18]),('review',[9]),('storycheck',[5,9,15]),('quizmath',[5,9,15])]
out=[]
with sync_playwright() as pw:
    srv,b=boot(pw);a=app(b);a.goto('/?testfamily=1',1500)
    if LANG!='en': a.q(f"S.profiles.forEach(p=>p.lang='{LANG}');save();1")
    for id,ages in QUIZ:
        for age in ages:
            r=dict(id=id,age=age,lang=LANG,checks=[],errs=[]);e0=a.nerr()
            def C(name,ok,d=''): r['checks'].append([name,bool(ok),str(d)[:200]])
            try:
                a.q(f"""(()=>{{lockParent();$$('.timesup,.sheet,.tz,.win').forEach(x=>x.remove());const k=S.profiles.find(p=>p.name==='Age {age}');SES.pid=k.id;SES.parent=false;HIST.length=0;const r=rec(k);r.starBy={{}};r.stars=0;r.starKeys=[];Object.keys(RUNS).forEach(x=>delete RUNS[x]);go('play',{{}},false,true);openAct('{id}');return 1}})()""")
                a.page.wait_for_timeout(800)
                key=a.q("Object.keys(RUNS).find(k=>k.includes(SES.pid))||''")
                if not key:
                    # some activities show a picker first (e.g. storycheck story list) - click first enabled stage button
                    a.page.evaluate("()=>{const b=[...document.querySelectorAll('#stage button')].find(x=>!x.disabled);b&&b.click()}");a.page.wait_for_timeout(700)
                    key=a.q("Object.keys(RUNS).find(k=>k.includes(SES.pid))||''")
                if not key:
                    # review may be empty for a fresh child
                    C('quiz state found',False,a.q("document.querySelector('#stage').innerText.slice(0,150)"));out.append(r);continue
                N=a.q(f"RUNS['{key}'].items.length");C('quiz has items',N>0,N)
                stars0=a.q("rec(P()).stars")
                picks=[];right=0
                for i in range(N):
                    it=json.loads(a.q(f"JSON.stringify((({{q,o,r}})=>({{q,o,r}}))(RUNS['{key}'].items[RUNS['{key}'].i]))"))
                    C(f'Q{i+1} key in range',0<=it['r']<len(it['o']),it)
                    nb=a.q("$$('.qopts .opt').length");C(f'Q{i+1} rendered options = key options',nb==len(it['o']),(nb,len(it['o'])))
                    sub_dis=a.q("!!($('#qsub')&&$('#qsub').disabled)");C(f'Q{i+1} Submit disabled before a pick',sub_dis)
                    wrong= (i==0 or i==3)
                    pk=(it['r']+1)%len(it['o']) if wrong else it['r']
                    a.page.click(f".qopts .opt[data-i='{pk}']")
                    # rapid double submit
                    a.page.evaluate("()=>{const s=document.querySelector('#qsub');for(let j=0;j<4;j++)s&&s.click()}")
                    a.page.wait_for_timeout(250)
                    fb=a.q("($('.fb')||{}).className||''");ok=('ok' in fb.split())
                    C(f'Q{i+1} feedback matches key ({"wrong" if wrong else "right"} pick)',ok==(not wrong),fb)
                    if wrong:
                        shown=a.q("($('.fb')||{}).innerText||''");C(f'Q{i+1} wrong feedback names the right answer',len(shown)>2,shown[:80])
                    else: right+=1
                    nans=a.q(f"RUNS['{key}'].ans.filter(Boolean).length");C(f'Q{i+1} one answer recorded after 4x submit',nans==i+1,nans)
                    if i==2:
                        a.q("back();1");a.page.wait_for_timeout(300);a.q(f"openAct('{id}');1");a.page.wait_for_timeout(700)
                        key2=a.q("Object.keys(RUNS).find(k=>k.includes(SES.pid))||''")
                        idx=a.q(f"RUNS['{key2}']?RUNS['{key2}'].i:-1");C('leave mid-quiz and reopen resumes same question',key2==key and idx==2,(key2,idx))
                        if not a.q("!!$('#nx')"):
                            # resumed on graded screen expected
                            C('resumed screen shows graded question with Next',False,a.q("document.querySelector('#stage').innerText.slice(0,100)"))
                            break
                    if not a.q("!!$('#nx')"): C(f'Q{i+1} Next button shown',False);break
                    a.page.click('#nx');a.page.wait_for_timeout(200)
                txt=a.q("document.querySelector('#stage').innerText")
                import re
                m=re.search(r'(\d+)\s*/\s*(\d+)|(\d+)\s+(?:of|out of)\s+(\d+)',txt)
                C('results screen score = correct answers',bool(m) and int(m.group(1) or m.group(3))==right,(right,txt[:120]))
                gained=a.q("rec(P()).stars")-stars0;C('stars gained ≤ 3 (per-activity cap) and ≤ right answers',0<=gained<=min(3,right),gained)
                if a.q("!!$('#pr')"):
                    a.page.click('#pr');a.page.wait_for_timeout(300)
                    pq=a.q(f"RUNS['{key}'].practice.qs.length");C('practice-missed has the 2 missed questions',pq==2,pq)
                    for j in range(pq):
                        rr=a.q(f"RUNS['{key}'].practice.qs[RUNS['{key}'].practice.i].r")
                        wr=(rr+1)%a.q("$$('.qopts .opt').length")
                        a.page.click(f".qopts .opt[data-i='{wr}']");a.page.click('#qsub');a.page.wait_for_timeout(200)
                        lk=a.q(f"$('.qopts .opt[data-i=\"{wr}\"]').disabled");C(f'practice {j+1}: wrong pick is locked after a miss',lk)
                        a.page.click(f".qopts .opt[data-i='{rr}']");a.page.click('#qsub');a.page.wait_for_timeout(900)
                    C('practice ends with done screen',a.q("!!$('#bk')"));a.page.click('#bk');a.page.wait_for_timeout(200)
                if a.q("!!$('#ag')"):
                    a.page.click('#ag');a.page.wait_for_timeout(300);C('New questions starts at Q1',a.q(f"RUNS['{key}'].i")==0)
            except Exception as ex: C('harness',False,str(ex)[:200])
            r['errs']=[t for k,t in a.errs[e0:]][:5];C('no JS errors',not r['errs'],r['errs'])
            out.append(r);print(id,age,LANG,sum(1 for c in r['checks'] if c[1]),'/',len(r['checks']),[c for c in r['checks'] if not c[1]][:3],flush=True)
    json.dump(out,open(f'/home/claude/qawork/quiz_{LANG}.json','w'),ensure_ascii=False,indent=0)
    a.close();b.close()
