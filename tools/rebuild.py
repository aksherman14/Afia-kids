# Rebuild index.html (and optionally sw.js) from src, using build.sh + build_pwa.py's html transforms, without copying media.
import re,sys,subprocess,os,json,glob
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); V=sys.argv[1]; mode=sys.argv[2] if len(sys.argv)>2 else 'html'
b=open(R+'/src/build.sh').read().replace('cd /home/claude/llc','cd '+R+'/src').replace('> index.html','> /tmp/raw.html')
open('/tmp/b.sh','w').write(b); subprocess.run(['bash','/tmp/b.sh'],check=True)
py=open(R+'/src/build_pwa.py').read()
start=py.index('h=src'); end=py.index("os.makedirs(D,exist_ok=True)")
ns={'re':re,'src':open('/tmp/raw.html').read(),'V':V}
exec(py[start:end],ns)
open(R+'/index.html','w').write(ns['h'])
# parents app (Stage 1): the same page with its own manifest, so it installs as a second app on this device
open(R+'/parents.html','w').write(ns['h'].replace('href="manifest.webmanifest"','href="parents.webmanifest"'))
_m=json.load(open(R+'/manifest.webmanifest')); _m.update({'name':'AFIA Kids Parents','short_name':'AFIA Parents','start_url':'./parents.html','id':'./parents.html','description':'Parent tools for AFIA Kids: screen time, activities, goals and reports. Stays on this device.'})
open(R+'/parents.webmanifest','w').write(json.dumps(_m,indent=1))
if mode=='sw':
    # regenerate sw.js from build_pwa.py's template using the media already in the repo
    D=R; s2=py.index("media=["); e2=py.index("open(f'{D}/sw.js','w').write(sw)")
    seg=py[s2:e2]
    seg=re.sub(r"open\(f'\{D\}/manifest.webmanifest','w'\).write\(json.dumps\(man,indent=1\)\)\n","",seg)
    ns2={'os':os,'json':json,'glob':glob,'D':D,'V':V}
    exec(seg,ns2); open(R+'/sw.js','w').write(ns2['sw'])
# content standard: refresh src/content/zpending.js from this build; if it changed, build once more so the app hides the right items
if os.environ.get('AFIA_REBUILT')!='1':
    F=R+'/src/content/zpending.js'; old=open(F).read() if os.path.exists(F) else ''
    subprocess.run(['node',R+'/qa/check_content.js','--write'],check=True,stdout=subprocess.DEVNULL)
    if open(F).read()!=old:
        subprocess.run([sys.executable,os.path.abspath(__file__)]+sys.argv[1:],check=True,env={**os.environ,'AFIA_REBUILT':'1'}); sys.exit(0)
print('ok',os.path.getsize(R+'/index.html'))
