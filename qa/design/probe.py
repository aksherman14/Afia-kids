import sys,json
sys.path.insert(0,'/home/claude/afia-kids/qa')
import run_qa as R
from playwright.sync_api import sync_playwright
srv=R.start_server(8772);base='http://127.0.0.1:8772'
fam=open('design/family.json').read()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    a=R.App(b,base,'x');a.goto('/',800)
    a.q(f"S={fam};save()")
    for e in sys.argv[1:]:
        try: print('>>',e,'\n',a.q(e))
        except Exception as x: print('ERR',e,str(x)[:300])
    b.close()
