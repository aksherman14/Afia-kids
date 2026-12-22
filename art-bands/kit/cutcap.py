"""Cut a full-sheet capture (generated grid shown on white) into app files.
python3 cutcap.py <capture.png> <sheet-id> <band> <out-root> [moonfix-index,...]"""
import sys,json
import numpy as np
from PIL import Image
cap,sid,band,root=sys.argv[1:5];fix=[int(x) for x in sys.argv[5].split(',')] if len(sys.argv)>5 and sys.argv[5] else []
S=next(s for s in json.load(open('/home/claude/afia-kids/art-bands/kit/sheets.json'))['sheets'] if s['id']==sid)
a=np.array(Image.open(cap).convert('RGB')).astype(int);H,W,_=a.shape
nonwhite=a.sum(2)<726
def runs(prof,L,count):
  r=[];i=0
  while i<L:
    if prof[i]:
      j=i
      while j<L and prof[j]:j+=1
      if j-i>L*0.04:r.append((i,j))
      i=j
    else:i+=1
  return r
xs=runs(nonwhite.mean(0)>0.25,W,S['cols']);ys=runs(nonwhite.mean(1)>0.25,H,S['rows'])
assert len(xs)==S['cols'] and len(ys)==S['rows'],(xs,ys)
tw,th=S['target'];out=[]
for i,c in enumerate(S['cells']):
  r,cc=divmod(i,S['cols']);(x0,x1),(y0,y1)=xs[cc],ys[r];cell=a[y0+3:y1-3,x0+3:x1-3].astype(np.uint8)
  if i in fix:
    import cv2
    h,w=cell.shape[:2];hsv=cv2.cvtColor(cell,cv2.COLOR_RGB2HSV);m=np.zeros((h,w),np.uint8)
    q=(hsv[:,:,2]>150)&(hsv[:,:,0]>15)&(hsv[:,:,0]<40)&(hsv[:,:,1]>60);q[int(h*0.4):,:]=False
    m[q]=255;m=cv2.dilate(m,np.ones((7,7),np.uint8));cell=cv2.inpaint(cell,m,7,cv2.INPAINT_TELEA)
  im=Image.fromarray(cell);w,h=im.size;ar=tw/th
  if w/h>ar:nw=int(h*ar);im=im.crop(((w-nw)//2,0,(w-nw)//2+nw,h))
  else:nh=int(w/ar);im=im.crop((0,(h-nh)//2,w,(h-nh)//2+nh))
  import os;os.makedirs(f'{root}/{band}',exist_ok=True)
  im.resize((tw,th),Image.LANCZOS).save(f"{root}/{band}/{c['file']}",quality=88);out.append(c['file'])
print(len(out),'cells',xs,ys)
