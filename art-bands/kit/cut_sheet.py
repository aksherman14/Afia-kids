"""Cut a ChatGPT result sheet back into app pictures.
python3 cut_sheet.py <result-image> <band> <sheet-id> <out-root>
Writes <out-root>/<band>/<file>.webp at the app's size. Finds the white gutters first; falls back to the grid
proportions in sheets.json. Check every picture by eye afterwards (faces, pork, alcohol, crescent horns up, no text)."""
import json,os,sys
from PIL import Image,ImageStat
img,band,sid,root=sys.argv[1:5]
S=next(s for s in json.load(open(os.path.join(os.path.dirname(__file__),'sheets.json')))['sheets'] if s['id']==sid)
im=Image.open(img).convert('RGB');W,H=im.size;g=im.convert('L')
def spans(n,axis,count):
  L=W if axis=='x' else H;white=[]
  for i in range(L):
    box=(i,0,i+1,H) if axis=='x' else (0,i,W,i+1);st=ImageStat.Stat(g.crop(box))
    white.append(st.mean[0]>246 and st.stddev[0]<6)
  runs=[];i=0
  while i<L:
    if not white[i]:
      j=i
      while j<L and not white[j]:j+=1
      if j-i>L*0.05:runs.append((i,j))
      i=j
    else:i+=1
  if len(runs)==count:return runs
  cw,gap=(S['cell'][0] if axis=='x' else S['cell'][1]),S['gap'];tot=S['size'][0] if axis=='x' else S['size'][1];k=L/tot
  return [(round((gap+t*(cw+gap))*k),round((gap+t*(cw+gap)+cw)*k)) for t in range(count)]
xs=spans(S['cols'],'x',S['cols']);ys=spans(S['rows'],'y',S['rows'])
os.makedirs(f'{root}/{band}',exist_ok=True)
for i,c in enumerate(S['cells']):
  r,cc=divmod(i,S['cols']);(x0,x1),(y0,y1)=xs[cc],ys[r];ins=2
  cell=im.crop((x0+ins,y0+ins,x1-ins,y1-ins)).resize(tuple(S['target']),Image.LANCZOS)
  cell.save(f"{root}/{band}/{c['file']}",quality=88);print(c['file'])
