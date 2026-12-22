"""Build the ChatGPT picture kit: reference sheets from the current art + one prompt per sheet per band."""
import json,os,sys,glob,math
from PIL import Image
R,OUT=sys.argv[1],sys.argv[2];os.makedirs(f'{OUT}/sheets',exist_ok=True)
names=json.load(open(sys.argv[3]))
SECT=[  # section, file prefix, cols, rows, cell w, cell h, target w, target h, bands
 ('tiles','cat',4,3,400,300,360,281,['6-8','8-12','12-14','14-16','16-18']),
 ('covers','cv',3,3,400,400,720,720,['6-8','8-12','12-14','14-16','16-18']),
 ('careers','job',3,3,400,400,256,256,['6-8','8-12','12-14','14-16','16-18']),
 ('stickers','stk',4,4,300,300,256,256,['6-8','8-12','12-14','14-16','16-18']),
 ('game','g',6,3,300,300,256,256,['6-8','8-12']),
 ('worlds','bg',2,3,700,288,1400,575,['6-8','8-12']),
]
GAP=24
def label(prefix,stem):
  if prefix=='job':return names['jobs'].get(stem,stem)
  if prefix=='cv':
    n=names['stories'].get(stem);return n or ('Prophet '+stem.capitalize()+' (peace be upon him)' if stem not in('four-imams',) else stem)
  if prefix=='cat':return {'worldlang':'World languages'}.get(stem,stem.capitalize())+' (subject tile)'
  return stem.replace('-',' ')
man={'sheets':[]}
for sec,pre,C,Rw,cw,ch,tw,th,bands in SECT:
  files=sorted(glob.glob(f'{R}/art/{pre}-*.webp'))
  if pre=='cat':files=[f for f in files if not f.endswith('cat-little.webp')]
  per=C*Rw
  for si in range(math.ceil(len(files)/per)):
    chunk=files[si*per:(si+1)*per];rows=math.ceil(len(chunk)/C) if len(chunk)<per else Rw
    W=C*cw+(C+1)*GAP;H=rows*ch+(rows+1)*GAP
    sheet=Image.new('RGB',(W,H),'#FFFFFF')
    cells=[]
    for i,f in enumerate(chunk):
      r,c=divmod(i,C);im=Image.open(f).convert('RGBA')
      bg=Image.new('RGBA',(cw,ch),'#F6EFE3');im.thumbnail((cw,ch),Image.LANCZOS);bg.alpha_composite(im,((cw-im.width)//2,(ch-im.height)//2))
      sheet.paste(bg.convert('RGB'),(GAP+c*(cw+GAP),GAP+r*(ch+GAP)))
      stem=os.path.basename(f)[len(pre)+1:-5];cells.append({'file':os.path.basename(f),'label':label(pre,stem)})
    sid=f'{sec}-{si+1:02d}';sheet.save(f'{OUT}/sheets/{sid}.png',optimize=True)
    man['sheets'].append({'id':sid,'section':sec,'cols':C,'rows':rows,'cell':[cw,ch],'gap':GAP,'size':[W,H],'target':[tw,th],'bands':bands,'cells':cells})
json.dump(man,open(f'{OUT}/sheets.json','w'),indent=1,ensure_ascii=False)
print({s['id']:len(s['cells']) for s in man['sheets']})
