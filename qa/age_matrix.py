"""Log in as each test-family child (ages 2-18) and record what they can see.
Usage: python3 qa/age_matrix.py [path-to-index.html]  -> qa/age-matrix.json + qa/age-matrix.html"""
import asyncio,json,sys,html,os
from playwright.async_api import async_playwright
SRC=sys.argv[1] if len(sys.argv)>1 else '/home/claude/llc/index.html'
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)))
async def main():
  res={};errs=[]
  async with async_playwright() as p:
    b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':820,'height':1180})
    pg=await ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file://'+SRC+'?testfamily=1');await pg.wait_for_timeout(2500)
    for age in range(2,19):
      name=f'Age {age}'
      await pg.goto('file://'+SRC+'?testfamily=1');await pg.wait_for_timeout(1500)
      await pg.evaluate("()=>{try{SES.parent=false}catch(e){};try{go('who',{},false,true)}catch(e){}}");await pg.wait_for_timeout(600)
      await pg.wait_for_function('()=>[...document.querySelectorAll("button")].some(b=>/Age \\d/.test(b.textContent))',timeout=25000)
      ok=await pg.evaluate('n=>{const b=[...document.querySelectorAll("button")].find(b=>new RegExp(n+"(?![0-9])").test(b.textContent));if(b){b.click();return true}return false}',name)
      if not ok:res[age]={'error':'could not open profile'};continue
      await pg.wait_for_timeout(900)
      cats=await pg.eval_on_selector_all('.catt[data-cat]','els=>els.map(e=>e.dataset.cat)')
      acts={}
      for c in cats:
        await pg.click(f'.catt[data-cat="{c}"]');await pg.wait_for_timeout(500)
        acts[c]=await pg.eval_on_selector_all('.act','els=>els.map(e=>{const g=e.querySelector(".go[data-id]");const t=e.querySelector("h3,.t,b,strong");return (t?t.textContent.trim():"")+" ["+(g?g.dataset.id:"?")+"]"})')
        await pg.click('#backBtn');await pg.wait_for_timeout(400)
      info=await pg.evaluate("""()=>{const t=[...document.querySelectorAll('nav button')].map(b=>b.textContent.trim()).filter(Boolean);return {tabs:t}}""")
      st={}
      for tab,key in [('Read','stories'),('Quran','quran')]:
        try:
          await pg.click(f'nav button:has-text("{tab}")',timeout=3000);await pg.wait_for_timeout(700)
          txt=await pg.inner_text('#app');st[key]=txt[:600]
        except Exception:st[key]='(tab not available)'
      res[age]={'categories':cats,'activities':acts,'tabs':info['tabs'],'n':sum(len(v) for v in acts.values()),**st}
      await pg.screenshot(path=f'{OUT}/shots/age-{age:02d}-quran.png')
    await b.close()
  json.dump({'ages':res,'errors':errs},open(f'{OUT}/age-matrix.json','w'),ensure_ascii=False,indent=1)
  # HTML matrix
  allacts=[];seen=set()
  for a in res.values():
    for c,l in (a.get('activities') or {}).items():
      for x in l:
        if (c,x) not in seen:seen.add((c,x));allacts.append((c,x))
  allacts.sort()
  rows=''.join(f"<tr><td class=c>{html.escape(c)}</td><td>{html.escape(x)}</td>"+''.join(f"<td class={'y' if x in (res[a].get('activities') or {}).get(c,[]) else 'n'}>{'●' if x in (res[a].get('activities') or {}).get(c,[]) else ''}</td>" for a in range(2,19))+"</tr>" for c,x in allacts)
  head=''.join(f'<th>{a}</th>' for a in range(2,19))
  tot=''.join(f"<td><b>{res[a].get('n',0)}</b></td>" for a in range(2,19))
  open(f'{OUT}/age-matrix.html','w').write(f"""<!doctype html><html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>AFIA Kids — what each age sees</title>
<style>body{{font:14px system-ui;background:#F6EFE3;color:#1f2a1c;margin:16px}}h1{{font-family:Georgia,serif}}table{{border-collapse:collapse;background:#fff}}th,td{{border:1px solid #e6dccb;padding:3px 6px;text-align:center}}td:nth-child(2){{text-align:left}}td.c{{text-align:left;color:#8a6d2f;font-weight:600}}td.y{{background:#2E3B2A;color:#F6EFE3}}th{{position:sticky;top:0;background:#2E3B2A;color:#fff}}.wrap{{overflow:auto;max-height:80vh}}</style></head><body>
<h1>What each age sees</h1><p>Automated run on the test family (one child per age, full content). ● = activity shown in Play for that age. JS errors during run: {len(errs)}.</p>
<div class=wrap><table><tr><th>Category</th><th>Activity</th>{head}</tr><tr><td></td><td><b>Total activities</b></td>{tot}</tr>{rows}</table></div></body></html>""")
  print('done',{a:res[a].get('n') for a in res},'errors',len(errs))
asyncio.run(main())
