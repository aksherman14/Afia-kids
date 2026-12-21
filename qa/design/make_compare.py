from PIL import Image, ImageDraw, ImageFont
import os
P=[('who','who-phone'),('cat-Math','cat-Math-phone'),('act-lesson','act-lesson-phone'),('p-quran','P-p-quran-phone'),('hub-ar','P-hub-ar-phone'),
   ('hub','P-hub-phone'),('story','story-prophet-phone'),('kpin','kpin-phone'),('little-ones','cat-Littleones-phone'),('psurahs','P-psurahs-phone'),('quran-kid','quran-kid-phone'),('rooms','rooms-phone')]
try: F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22)
except Exception: F=None
def pair(name,b,a,out):
    A=Image.open(b).convert('RGB');B=Image.open(a).convert('RGB');W=A.width+B.width+30;H=max(A.height,B.height)+44
    S=Image.new('RGB',(W,H),(255,255,255));d=ImageDraw.Draw(S)
    d.text((10,10),'BEFORE (main 20261219)',fill=(160,40,40),font=F);d.text((A.width+40,10),'AFTER (review/design)',fill=(30,110,50),font=F)
    S.paste(A,(0,44));S.paste(B,(A.width+30,44));S.save(out)
for n,f in P: pair(n,f'before/shots/{f}.png',f'after/shots/{f}.png',f'compare/{n}.png')
pair('dark-play','/tmp/dark-before-fix.png','after-dark/shots/play-age9-phone.png','compare/dark-play.png')
print(len(os.listdir('compare')))
