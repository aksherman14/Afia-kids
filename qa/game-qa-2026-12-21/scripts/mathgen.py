import sys,json,os;sys.path.insert(0,'/home/claude/qawork');os.environ['QPORT']='8804'
from h import *
with sync_playwright() as pw:
    srv,b=boot(pw);a=app(b);a.goto('/?testfamily=1',1500)
    r=json.loads(a.q(open('/home/claude/qawork/mathgen.js').read()));json.dump(r,open('/home/claude/qawork/mathgen.json','w'),indent=1,ensure_ascii=False)
    print(r['n'],r['skills']);import collections;print(collections.Counter(x['issue'] for x in r['bad']))
    for x in r['bad'][:25]: print(x)
    a.close();b.close()
