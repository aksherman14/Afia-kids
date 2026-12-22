import json,sys
K=sys.argv[1];P=json.load(open(sys.argv[2]))['band_style'];OUT=sys.argv[3]
m=json.load(open(f'{K}/sheets.json'))
ORDER=['16-18','14-16','12-14','8-12','6-8']
SEC_ORDER=['tiles','covers','careers','stickers','game','worlds']
RULES=("Strict rules: no people, no human figures, no faces, no hands, no characters; draw any animal as a simple shape "
       "with no eyes or mouth; no text, letters or numbers anywhere; no logos; no pork; no alcohol. Any moon must be a "
       "crescent with both horns pointing up, or leave the moon out.")
def prompt(s,band):
  pre={'covers':'scene for the story of ','careers':'workplace of a ','tiles':'','stickers':'','game':'','worlds':'background scene: '}[s['section']]
  cells='; '.join(f"{i+1}. {pre}{c['label']}" for i,c in enumerate(s['cells']))
  shape='square' if s['cell'][0]==s['cell'][1] else f"{s['cell'][0]}:{s['cell'][1]} wide"
  extra=("Do not copy the cartoon shapes or colours of the reference: reinterpret each subject for the age, with realistic premium materials such as brushed metal, smoked glass and matte ceramic, and no toy blocks, beads or bright primary colours. " if band in ("12-14","14-16","16-18") else "")
  return (f"Create an image. Redraw every picture in the attached reference sheet in a new style. Keep exactly the same grid: "
          f"{s['cols']} columns and {s['rows']} rows, the same order, the same subject in each cell, each cell {shape}, "
          f"with pure white gaps between cells and around the edge. {extra}{P[band].replace('for a children','for a children')} "
          f"Each cell shows only places and objects, like the reference; nobody appears in any cell. {RULES} Cells, left to right, top to bottom: {cells}.")
out={'order':[],'prompts':{}}
for b in ORDER:
  for sec in SEC_ORDER:
    for s in m['sheets']:
      if s['section']==sec and b in s['bands']:
        key=f"{b}/{s['id']}";out['order'].append(key);out['prompts'][key]=prompt(s,b)
json.dump(out,open(OUT,'w'),indent=1,ensure_ascii=False)
print(len(out['order']))
