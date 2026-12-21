import sys, json, re, time
sys.path.insert(0,'/home/claude/afia-kids/qa')
import run_qa as R
from playwright.sync_api import sync_playwright
import os
PORT=int(os.environ.get('QPORT','8791'))
def boot(pw, vp=(1024,768), touch=False, full=True):
    srv=R.start_server(PORT)
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--autoplay-policy=no-user-gesture-required'])
    return srv,b
def app(b,name='x',vp=(1024,768),full=True):
    a=R.App(b,f'http://127.0.0.1:{PORT}',name,vp=vp,test_full=full)
    return a
