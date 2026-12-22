"""Cut a 4x4 icon sheet (light grey cells on white) into transparent stickers 256px tall."""
import sys,json,os
import numpy as np
from PIL import Image
cap,sid,band,root=sys.argv[1:5]
S=next(s for s in json.load(open('/home/claude/afia-kids/art-bands/kit/sheets.json'))['sheets'] if s['id']==sid)
a=np.array(Image.open(cap).convert('RGB')).astype(int);H,W,_=a.shape
nw=a.sum(2)<744
def runs(p,L):
  r=[];i=0
  while i<L:
    if p[i]:
      j=i
      while j<L and p[j]:j+=1
      if j-i>L*0.08:r.append((i,j))
      i=j
    else:i+=1
  return r
xs=runs(nw.mean(0)>0.5,W);ys=runs(nw.mean(1)>0.5,H)
assert len(xs)==S['cols'] and len(ys)>=S['rows'],(xs,ys)
os.makedirs(f'{root}/{band}',exist_ok=True)
for i,c in enumerate(S['cells']):
  r,cc=divmod(i,S['cols']);(x0,x1),(y0,y1)=xs[cc],ys[r];cell=a[y0+4:y1-4,x0+4:x1-4].astype(float)
  bg=np.median(np.concatenate([cell[:3].reshape(-1,3),cell[-3:].reshape(-1,3)]),0)
  d=np.sqrt(((cell-bg)**2).sum(2));alpha=np.clip((d-10)/30,0,1)
  # unpremultiply against bg so edges don't carry grey
  rgb=np.where(alpha[...,None]>0.01,(cell-bg*(1-alpha[...,None]))/np.maximum(alpha[...,None],0.01),cell)
  rgba=np.dstack([np.clip(rgb,0,255),alpha*255]).astype(np.uint8)
  im=Image.fromarray(rgba,'RGBA');bb=im.getbbox()
  if bb:im=im.crop(bb)
  w,h=im.size;s=240/max(w,h);im=im.resize((max(1,round(w*s)),max(1,round(h*s))),Image.LANCZOS)
  out=Image.new('RGBA',(256 if w>=h else max(im.width+16,160),256),(0,0,0,0))
  out=Image.new('RGBA',(max(im.width+16,200),256),(0,0,0,0));out.alpha_composite(im,((out.width-im.width)//2,(256-im.height)//2))
  out.save(f"{root}/{band}/{c['file']}",lossless=False,quality=90)
print(S['cols']*S['rows'],'cells',xs,ys)
