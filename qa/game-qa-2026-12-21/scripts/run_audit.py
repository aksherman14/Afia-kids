import sys,json;sys.path.insert(0,'/home/claude/qawork')
from h import *
with sync_playwright() as pw:
    srv,b=boot(pw);a=app(b)
    a.goto('/?testfamily=1',1500)
    r=json.loads(a.q(open('/home/claude/qawork/audit.js').read()))
    json.dump(r,open('/home/claude/qawork/audit.json','w'),indent=1,ensure_ascii=False)
    print(r['nItems']);import collections
    print(collections.Counter((x['bank'],x['issue']) for x in r['out']))
    a.close();b.close()
