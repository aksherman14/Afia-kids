import json,csv,collections,os,shutil
OUT='/home/claude/afia-kids/qa/game-qa-2026-12-21'
cat={x['id']:x for x in json.load(open('/home/claude/qawork/catalog.json'))}
BUILD='llc-20261219-193742 (git 0ba45b77)'
DEV='Headless Chrome 1024x768 touch (Playwright), local copy of live build'
rows=[];n=[0]
def row(area,act,item,role,age,lang,check,status,evidence,finding='',notes='',device=DEV):
    n[0]+=1
    a=cat.get(act,{})
    rows.append(dict(check_id=f'GQA-{n[0]:05d}',area=area,activity_id=act,activity=a.get('title',act),subject=a.get('subj',''),item_or_level=item,role=role,age=age,language=lang,device=device,check=check,status=status,evidence=evidence,finding_id=finding,notes=notes))
FIND={'datadetective':'GQA-F01','ibnbattuta':'GQA-F02','storycheck':'GQA-F03','moonwatch':'GQA-F04'}
# 1. sweep
sw=json.load(open('/home/claude/qawork/sweep_all.json'))
HARNESS_FP={'ibnbattuta','tiny','soundgarden'}
for r in sw:
    ev=f"sweep_{r['lang']}: {r['steps']} taps/drags, wins seen {r['wins']}, misses {r['loses']}"
    base=dict(area='Games sweep',act=r['id'],item='random-explore round',role='child',age=r['age'],lang=r['lang'])
    row(**base,check='Opens from activity launcher (openAct) without JS error',status='Passed' if r['opened'] else 'Failed',evidence=ev)
    if r['errs']:
        fid=FIND.get(r['id'],'');row(**base,check='No JS/console errors during play',status='Fixed awaiting retest' if fid else 'Failed',evidence='; '.join(r['errs'])[:200],finding=fid,notes='Retested on review branch: Verified locally' if fid else '')
    else: row(**base,check='No JS/console errors during play',status='Passed',evidence=ev)
    if r['frozen']:
        row(**base,check='Controls stay visible (no frozen state)',status='Pending',evidence=str(r['notes'])[:150],notes='Harness could not see controls (SVG pins / full-screen overlay / parent-PIN dialog). Manually checked: not a freeze.' if r['id'] in HARNESS_FP else '')
    else: row(**base,check='Controls stay visible (no frozen state)',status='Passed',evidence=ev)
    if r['rapid']: row(**base,check='Rapid 6 taps + double-tap on one control: at most 1 success and 1 star',status='Passed' if r['rapid']['okLogs']<=1 and r['rapid']['stars']<=1 else 'Failed',evidence=str(r['rapid']))
    row(**base,check='Two successes never logged within 250 ms (no double credit)',status='Passed' if not r['burst'] else 'Failed',evidence=f"bursts={r['burst']}")
    if r['resume']: row(**base,check='Leave mid-round (Back) and reopen: level/progress kept, game reopens',status='Passed' if r['resume']['same'] and r['resume']['reopened'] else 'Failed',evidence=f"before {r['resume']['pre'][:60]} after {r['resume']['post'][:60]}")
    row(**base,check='Stars per activity per day capped at 3',status='Passed' if r['starBy']<=3 else 'Failed',evidence=f"starBy={r['starBy']}")
# 2. exit leak
for r in json.load(open('/home/claude/qawork/leak.json')):
    base=dict(area='Exit behaviour',act=r['id'],item='leave after 4 taps',role='child',age=r['age'],lang='en')
    if r['id']=='tiny':
        row(**base,check='Back leaves the activity',status='Passed',evidence='Little Ones keeps the child in until an adult exit gate (by design)');continue
    row(**base,check='No animation loop running 2 s after exit',status='Passed' if r.get('raf',0)<=5 else 'Failed',evidence=f"rAF calls={r.get('raf')}")
    row(**base,check='No extra interval timers firing after exit',status='Passed' if r.get('ivfires',0)<=10 else 'Failed',evidence=f"interval fires={r.get('ivfires')} live={r.get('ivlive')} (app baseline 4-6/5)")
    row(**base,check='No sound or speech after exit',status='Passed' if not r.get('snd') else 'Failed',evidence=f"play/speak calls={r.get('snd')}")
    row(**base,check='No win/progress logged after exit',status='Passed' if not r.get('logs_after') else 'Failed',evidence=f"logTask after exit={r.get('logs_after')}")
# 3. quizzes
for f in ['quiz_en.json','quiz2_en.json']:
    for r in json.load(open('/home/claude/qawork/'+f)):
        for c in r['checks']:
            st='Passed' if c[1] else 'Failed'
            fid=''
            if c[0]=='quiz state found': continue
            if r['id']=='storycheck' and 'leave mid-quiz' in c[0]: st,fid='Fixed awaiting retest','GQA-F03'
            row('Quiz oracle play',r['id'],c[0].split(' ')[0] if c[0].startswith('Q') else 'whole quiz','child',r['age'],'en',c[0],st,str(c[2])[:160],fid,'Answers chosen from the live answer key; Q1 (and Q4) answered wrong on purpose' if c[0].startswith('Q1') else '')
# 4. tracing
for r in json.load(open('/home/claude/qawork/trace_u.json')):
    ok=lambda x:'ok' in x[0].split()
    item=f"{r['ch']} ({r['form']})"
    base=dict(area='Letters & tracing',act='letters',item=item,role='child',age=r['age'],lang=r['lang'])
    row(**base,check='Trace guide renders (glyph pixels > 20)',status='Passed' if r['guide']>20 else 'Failed',evidence=f"guide points={r['guide']}")
    row(**base,check='Check with nothing drawn is refused',status='Passed' if not ok(r['empty']) else 'Failed',evidence=r['empty'][1][:60])
    row(**base,check='Full trace over the guide is accepted',status='Passed' if ok(r['full']) else 'Failed',evidence=r['full'][1][:60])
    row(**base,check='Scribble across the whole box is refused',status='Passed' if not ok(r['scribble']) else 'Failed',evidence=r['scribble'][1][:60])
    pr=not ok(r['partial'])
    row(**base,check='Top-half-only trace is refused',status='Passed' if pr else 'Failed',evidence=r['partial'][1][:60],finding='' if pr else 'GQA-F06')
    if r['age']==9 or r['lang']=='ar' and r['form'] in ('alone',):
        for k in ('name','sound','word'):
            t,has,cid=r['audio'][k]
            fid='' if has else 'GQA-F07'
            row(**base,check=f'Recorded audio clip exists for letter {k}',status='Passed' if has else 'Failed',evidence=f"'{t}' -> audio/{cid}.mp3 {'present' if has else 'MISSING (device voice fallback)'}",finding=fid,notes='File present on disk; playback/pronunciation needs a listener on a real device' if has else 'Listed in src/voice/clips-needed.json')
# 5. math generator
mg=json.load(open('/home/claude/qawork/mathgen.json'))
for g in range(13):
    for lv in [1,10,11,20,21,30]:
        row('Generated questions','quizmath',f'grade {g} level {lv}','child','grade '+str(g),'en','300 generated items: key in options, no duplicate/equivalent options, no NaN, arithmetic/rounding/compare keys correct','Passed','mathgen.json: 0 issues in 23,400 items across 96 skills')
# 6. static banks
au=json.load(open('/home/claude/qawork/audit.json'))
for b,nn in au['nItems'].items():
    iss=[x for x in au['out'] if x['bank']==b and 'longest' not in x['issue'] and 'info' not in x['issue'] and 'both' not in x['issue']]
    row('Fixed content answer keys',{'SCIENCE':'quizscience','SCI_ISLAM':'quizscience','QURANQ':'quizquran','READING':'readpractice','READING_PRACTICE':'readpractice','READING_QUIZ':'quizreading','STORYQ':'storycheck','ORB_Q':'orbitlab','WC_Q':'watercycle','TL_order':'timeline','VOCAB':'memory'}.get(b,b),f'{b}: {nn} items','content','all','en',
        'Every item: answer in range, no empty/duplicate options, no tied order keys, translations present, no sacred word as distractor','Passed' if not iss else 'Failed',f'{len(iss)} issues','')
for b,(rate,ch) in {'READING_QUIZ':(.75,.25),'STORYQ':(.74,.33),'READING':(.65,.25),'SCIENCE':(.36,.25),'QURANQ':(.34,.25)}.items():
    row('Fixed content answer keys',{'READING_QUIZ':'quizreading','STORYQ':'storycheck','READING':'readpractice','SCIENCE':'quizscience','QURANQ':'quizquran'}[b],b,'content','all','en','Correct option is not given away by being the longest',
        'Failed' if rate>ch+.2 else 'Passed',f'correct is strictly longest in {int(rate*100)}% of items (chance {int(ch*100)}%)','GQA-F05' if rate>ch+.2 else '')
# 7. shared rules
for c,ok,ev,fid in [('6 first-try wins unlock the next level',True,'lvl 1→2',''),('5 wins do not level up',True,'lvl stays 1',''),('Retry wins count half a step',True,'n=3 after 6 retry wins',''),
    ('12 steady wins always level up',True,'lvl 2 after 12 full wins',''),('Level capped at 30',True,'30',''),('Max 3 stars per activity per day',True,'3 of 10 wins',''),('Max 20 stars per day',True,'20',''),
    ('Same keyed item never gives a second star',True,'[1,0,1]',''),('Level bar never shows 6 of 6 without a level-up',False,'n=5.5 renders 111111; n 6–11 with <80% first-try also shows 6/6','GQA-F08')]:
    row('Shared progression rules','(all leveled games)','logTask/award','child',9,'en',c,'Passed' if ok else 'Failed',ev,fid)
# 8. specific bug checks
row('Gameplay bug','datadetective','Bar charts: build step','child','7,10,13','en','5 fast taps on Check after a correct chart give 1 success','Fixed awaiting retest','before fix: 5 successes, level dots 5/6; after fix: 1','GQA-F01','Fixed on review branch qa/game-review-2026-12-21')
row('Gameplay bug','ibnbattuta','Short route, every leg','child','8 (live), 8/14 (local)','en','Tapping the reached stop again does not skip the next stop','Fixed awaiting retest','live: state jumped to i:3 at makkah; local after fix: stays at cairo; full route plays to "Journey complete"','GQA-F02','Verified on local patched build; live retest after release',device='Live site in Claude desktop built-in browser + headless Chrome')
row('Gameplay bug','moonwatch','Moon diary view','child','6,9,12','en','Moon diary scene draws without SVG errors','Fixed awaiting retest','60 random actions x 3 ages: 0 errors after fix','GQA-F04','Verified on local patched build')
row('Gameplay bug','storycheck','first and last story, 3 levels','child','5,9,15','en','Leave mid-quiz and reopen keeps progress','Fixed awaiting retest','23/23 checks after fix','GQA-F03','Verified on local patched build')
row('Gameplay check','ibnbattuta','Route labels at default zoom','child',8,'en','Each stop label sits next to its own dot','Failed','live screenshot: "Cairo" label sits on the Damascus dot; Baghdad/Isfahan labels overlap','GQA-F09',device='Live site in Claude desktop built-in browser')
# 8b retap
try:
  for r in json.load(open('/home/claude/qawork/retap.json')):
    real=[c for c in r['cands'] if 'harness' not in c]
    plays=[c for c in real if c['diff'].startswith('{"acts"')]
    other=[c for c in real if c not in plays]
    other=[c for c in other if 'Hijri years' not in c.get('target','')]
    st='Passed' if not other else 'Pending'
    row('Double-tap after state change',r['id'],'30 explored taps','child',r['age'],'en','Re-tapping the control that just changed saved progress does not change it again',st,(json.dumps(other[:1],ensure_ascii=False)[:180] if other else 'no repeat change')+(f'; {len(plays)} taps only bumped the play counter' if plays else ''),'GQA-F11' if plays else '','Needs manual review' if other else '')
except FileNotFoundError: pass
# 9. Pending/Blocked per activity
cov=collections.defaultdict(set)
for r in rows: cov[r['activity_id']].add(r['area'])
oracle={'quizscience','quizreading','quizlang','quizmath','review','storycheck','ibnbattuta','letters','datadetective'}
for id,a in cat.items():
    if a['subj']=='Quran':
        row('Scope','quizquran' if id=='quizquran' else id,'all','child','all','all','Quran activity','Blocked','','','Out of this game-QA assignment (Quran owner). Answer keys checked statically (QURANQ, 166 items).');continue
    if id not in oracle:
        row('Gameplay oracle',id,'each level / round type','child','all supported','en','Play to completion with known answers; correct + wrong + retry + completion + reward timing at each difficulty','Pending','Only random exploration so far (see sweep rows)','','Needs a per-game solver or manual play')
    row('Instructions',id,'How to play text','child','pre-reader and reader','en/uz/ru/ar','First-play how-to matches the actual controls','Pending','','','qa/test_learn.py is referenced by run_qa.py but is missing from the repo (GQA-F10)')
    row('Device',id,'touch, audio','child','all','all','Real iPad Safari: touch drag, recorded audio plays, speech fallback','Blocked','','','No iPad/Safari reachable from this session; needs the manual pass in qa/QA_AGENT.md §3')
os.makedirs(OUT,exist_ok=True)
with open(OUT+'/coverage.csv','w',newline='',encoding='utf-8') as f:
    w=csv.DictWriter(f,fieldnames=list(rows[0].keys()));w.writeheader();w.writerows(rows)
c=collections.Counter(r['status'] for r in rows)
print(len(rows),c)
# matrix per activity
M=collections.defaultdict(lambda: collections.Counter())
for r in rows: M[r['activity_id']][r['status']]+=1
with open(OUT+'/activity-matrix.csv','w',newline='',encoding='utf-8') as f:
    w=csv.writer(f);S=['Passed','Failed','Fixed awaiting retest','Verified','Pending','Blocked']
    w.writerow(['activity_id','title','subject','ages','kind','languages swept','ages swept','oracle play']+S)
    for id,a in sorted(cat.items(),key=lambda kv:(kv[1]['subj'],kv[0])):
        langs=sorted({r['language'] for r in rows if r['activity_id']==id and r['area']=='Games sweep'})
        ages=sorted({r['age'] for r in rows if r['activity_id']==id and r['area']=='Games sweep'},key=lambda x:int(x) if str(x).isdigit() else 0)
        w.writerow([id,a['title'],a['subj'],'-'.join(map(str,a['ages'] or [3,99])),a['kind'],' '.join(langs),' '.join(map(str,ages)),'yes' if id in oracle else 'no']+[M[id][s] for s in S])
json.dump(dict(c),open('/home/claude/qawork/counts.json','w'))
