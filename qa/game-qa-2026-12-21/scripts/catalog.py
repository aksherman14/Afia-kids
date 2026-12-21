import sys,json;sys.path.insert(0,'/home/claude/qawork')
from h import *
with sync_playwright() as pw:
    srv,b=boot(pw);a=app(b)
    a.goto('/?testfamily=1',1500)
    cat=a.q("""JSON.stringify(Object.entries(ACT).map(([id,x])=>({id,title:x.title,kind:x.kind,subj:x.subj,ages:x.ages||null,langs:x.langs||null,hidden:!!x.hidden,noLevel:!!x.noLevel,noGrade:!!x.noGrade,lv:x.levels||x.maxLvl||null,room:x.room||null,keys:Object.keys(x).filter(k=>typeof x[k]!=='function').join(',')})))""")
    json.dump(json.loads(cat),open('/home/claude/qawork/catalog.json','w'),indent=0,ensure_ascii=False)
    print(len(json.loads(cat)), a.errs[:5])
    a.close();b.close()
