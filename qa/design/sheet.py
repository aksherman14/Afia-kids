import sys
from PIL import Image, ImageDraw
# usage: sheet.py out.png width_per_tile file1 file2 ...
out=sys.argv[1]; tw=int(sys.argv[2]); fs=sys.argv[3:]
ims=[]
for f in fs:
    im=Image.open(f).convert('RGB'); r=tw/im.width; im=im.resize((tw,int(im.height*r)))
    d=ImageDraw.Draw(im); d.rectangle([0,0,tw,16],fill=(0,0,0)); d.text((3,2),f.split('/')[-1][:60],fill=(255,255,0)); ims.append(im)
cols=min(len(ims),int(sys.argv[0] and 4)); 
cols=len(ims) if len(ims)<=4 else 4
rows=(len(ims)+cols-1)//cols; H=[max(i.height for i in ims[r*cols:(r+1)*cols]) for r in range(rows)]
S=Image.new('RGB',(cols*(tw+6),sum(H)+6*rows),'white');y=0
for r in range(rows):
    for c,im in enumerate(ims[r*cols:(r+1)*cols]): S.paste(im,(c*(tw+6),y))
    y+=H[r]+6
S.save(out)
