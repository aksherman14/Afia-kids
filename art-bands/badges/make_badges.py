"""Afia Kids badges, one look per age band, drawn in code. No text, no numbers, no faces; crescent horns up.
Usage: python3 bandbadges.py <out-dir>  ->  <out-dir>/<band>/<badge>.svg"""
import math,os,sys
OUT=sys.argv[1]
def P(pts):return 'M'+' L'.join(f'{x:.2f},{y:.2f}' for x,y in pts)+'Z'
def star(n,R,r,rot=0,c=(100,100)):
  return P([(c[0]+(R if i%2==0 else r)*math.cos(math.radians(rot-90+i*180/n)),c[1]+(R if i%2==0 else r)*math.sin(math.radians(rot-90+i*180/n))) for i in range(2*n)])
def star8(R,c=(100,100)):return star(8,R,R*math.cos(math.radians(45))/math.cos(math.radians(22.5)),0,c)
def star12(R):return star(12,R,R*0.86)
def octa(R):return P([(100+R*math.cos(math.radians(22.5+i*45)),100+R*math.sin(math.radians(22.5+i*45))) for i in range(8)])
def seg(r1,r2,a0,a1):
  pt=lambda r,a:(100+r*math.cos(math.radians(a-90)),100+r*math.sin(math.radians(a-90)))
  p0,p1,p2,p3=pt(r2,a0),pt(r2,a1),pt(r1,a1),pt(r1,a0)
  return f'M{p0[0]:.2f},{p0[1]:.2f} A{r2},{r2} 0 0 1 {p1[0]:.2f},{p1[1]:.2f} L{p2[0]:.2f},{p2[1]:.2f} A{r1},{r1} 0 0 0 {p3[0]:.2f},{p3[1]:.2f}Z'
# shapes as paths (the band decides how they are painted)
def sh_lamp():return ['M100 62 L114 76 L114 114 L100 130 L86 114 L86 76Z','M100 72 L107 80 L107 110 L100 119 L93 110 L93 80Z','M100 86 C105 93 105 101 100 108 C95 101 95 93 100 86Z']
def sh_qalam():return ['M100 60 L115 96 L104 130 L100 136 L96 130 L85 96Z','M68 124 a5 5 0 1 0 0.1 0Z','M132 124 a5 5 0 1 0 0.1 0Z','M132 108 a5 5 0 1 0 0.1 0Z']
def sh_rosette(n):  # unique per surah: petal count and turn come from the surah number
  k=6+(n%7);rot=(n*13)%45;r=[]
  for i in range(k):
    a=math.radians(rot+i*360/k-90);b=math.radians(rot+(i+0.5)*360/k-90);c2=math.radians(rot+(i-0.5)*360/k-90)
    r.append(f'M100 100 L{100+20*math.cos(c2):.2f},{100+20*math.sin(c2):.2f} L{100+40*math.cos(a):.2f},{100+40*math.sin(a):.2f} L{100+20*math.cos(b):.2f},{100+20*math.sin(b):.2f}Z')
  return r
def sh_heart():return 'M100 194 C84 182 76 174 80 166 C84 159 94 160 100 168 C106 160 116 159 120 166 C124 174 116 182 100 194Z'
BANDS={
 '4-6':  dict(name='Ages 4–6',look='Classic medallion',fx='classic',frame='#B08A3E',body='#2E3B2A',face='#FBF7EF',a='#B08A3E',b='#D9B866',off='#4A5A45',line='none',lw=0,bg=None),
 '6-8':  dict(name='Ages 6–8',look='Bright flat',fx='flat',frame='#E8A33D',body='#2F6B4F',face='#FFF6E6',a='#E8734A',b='#F2C14E',off='#4F8A6C',line='#1F2A1D',lw=4,bg=None),
 '8-12': dict(name='Ages 8–12',look='Explorer, shaded',fx='shade',frame=('#F0B54A','#B86E1E'),body=('#1E7A7A','#0F4B4F'),face=('#FDF3DD','#E9D3A6'),a=('#F6C25B','#C47A1F'),b=('#5FC7C0','#1E7A7A'),off='#2E6467',line='#123638',lw=2,bg=None),
 '12-14':dict(name='Ages 12–14',look='Matte 3D',fx='clay',frame=('#D8C9A8','#B7A57F'),body=('#A9BBA4','#879C82'),face=('#F1ECE3','#DCD4C6'),a=('#C9A24A','#A07E31'),b=('#7D8A93','#5F6B73'),off='#C3CCBF',line='none',lw=0,bg=None),
 '14-16':dict(name='Ages 14–16',look='Frosted glass on navy',fx='glass',frame='#FFFFFF',body='#FFFFFF',face='#FFFFFF',a='#5FD4E0',b='#A78BFA',off='#2A3A5A',line=('#5FD4E0','#A78BFA'),lw=2.2,bg='#0E1A2B'),
 '16-18':dict(name='Ages 16–18',look='Single symbol on black',fx='line',frame='none',body='none',face='none',a='#D9B866',b='#5FD4E0',off='#26303A',line='#D9B866',lw=1.6,bg='#0A0A0B'),
}
class Painter:
  def __init__(s,k,uid):s.c=BANDS[k];s.fx=s.c['fx'];s.uid=uid;s.defs=[];s.n=0
  def fill(s,key):
    v=s.c[key]
    if isinstance(v,tuple):
      s.n+=1;gid=f'{s.uid}-g{s.n}'
      if s.fx=='clay':s.defs.append(f'<radialGradient id="{gid}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="{v[0]}"/><stop offset="1" stop-color="{v[1]}"/></radialGradient>')
      else:s.defs.append(f'<linearGradient id="{gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{v[0]}"/><stop offset="1" stop-color="{v[1]}"/></linearGradient>')
      return f'url(#{gid})'
    return v
  def stroke(s):
    v=s.c['line']
    if isinstance(v,tuple):
      s.n+=1;gid=f'{s.uid}-s{s.n}';s.defs.append(f'<linearGradient id="{gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{v[0]}"/><stop offset="1" stop-color="{v[1]}"/></linearGradient>');return f'url(#{gid})'
    return v
  def shape(s,d,role):
    fx=s.fx;st=s.stroke() if s.c['lw'] else 'none';lw=s.c['lw']
    if fx=='line':
      col=s.c['a'] if role in('frame','glyph') else s.c['b']
      if role=='body':return ''
      if role=='glyph2':col=s.c['b']
      return f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{1.6 if role!="frame" else 1.2}" stroke-linejoin="round"/>'
    if fx=='glass':
      if role in('frame','body','face'):
        op={'frame':0.10,'body':0.06,'face':0.12}[role]
        glow=f'<path d="{d}" fill="none" stroke="{st}" stroke-width="6" stroke-opacity="0.18"/>' if role=='frame' else ''
        return glow+f'<path d="{d}" fill="#FFFFFF" fill-opacity="{op}" stroke="{st}" stroke-width="{lw if role=="frame" else 1}" stroke-opacity="{0.9 if role=="frame" else 0.45}"/>'
      col=s.c['a'] if role=='glyph' else s.c['b']
      return f'<path d="{d}" fill="{col}" fill-opacity="0.85"/><path d="{d}" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="0.8"/>'
    key={'frame':'frame','body':'body','face':'face','glyph':'a','glyph2':'b'}[role]
    out=f'<path d="{d}" fill="{s.fill(key)}"'
    if fx=='flat':out+=f' stroke="{st}" stroke-width="{lw if role in ("frame","face") else 3}" stroke-linejoin="round"'
    if fx=='shade' and role in('frame','glyph'):out+=f' stroke="{st}" stroke-width="{lw}" stroke-linejoin="round"'
    out+='/>'
    if fx=='shade' and role in('frame','face'):out+=f'<path d="{d}" fill="#FFFFFF" fill-opacity="0.10" transform="translate(-2 -3)"/>'
    return out
  def ring(s,n,lit,r1,r2):
    o='';sz=360/n;gap=3 if n<12 else 1.5
    for i in range(n):
      d=seg(r1,r2,i*sz+gap/2,(i+1)*sz-gap/2)
      if s.fx=='line':o+=f'<path d="{d}" fill="{"#D9B866" if i<lit else "none"}" fill-opacity="{0.9 if i<lit else 0}" stroke="{s.c["b"] if i>=lit else "#D9B866"}" stroke-width="0.8" stroke-opacity="{0.5 if i>=lit else 1}"/>'
      elif s.fx=='glass':o+=f'<path d="{d}" fill="{s.c["a"] if i<lit else s.c["off"]}" fill-opacity="{0.9 if i<lit else 0.6}"/>'
      else:o+=f'<path d="{d}" fill="{s.fill("glyph" if False else "a") if i<lit else s.c["off"]}"/>'
    return o
  def base(s):
    o=''
    if s.c['bg']:o+=f'<rect x="0" y="0" width="200" height="200" rx="44" fill="{s.c["bg"]}"/>'
    if s.fx=='clay':o+='<ellipse cx="104" cy="188" rx="70" ry="8" fill="#000" fill-opacity="0.12"/>'
    return o
  def svg(s,body):return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200"><defs>{"".join(s.defs)}</defs>{body}</svg>'
def frame_star8(p,R=96):return p.shape(star8(R),'frame')+p.shape(star8(R-7),'body')
def badge_streak(k,days,lit,uid):
  p=Painter(k,uid);b=p.base()
  if p.fx=='line':  # one symbol: a lantern inside a thin ring of day marks
    b+=f'<circle cx="100" cy="100" r="74" fill="none" stroke="#D9B866" stroke-opacity="0.35" stroke-width="0.8"/>'+p.ring(days if days<=30 else 30,lit,78,84)
    for i,d in enumerate(sh_lamp()):b+=p.shape(d,'glyph' if i!=2 else 'glyph2')
    return p.svg(b)
  b+=frame_star8(p)+p.ring(days if days<=30 else 30,lit,58,68)+p.shape('M100 50 A50 50 0 1 0 100.1 50Z','face')
  for i,d in enumerate(sh_lamp()):b+=p.shape(d,['glyph','face','glyph2'][i])
  return p.svg(b)
def badge_surah(k,n,uid):
  p=Painter(k,uid);b=p.base()
  if p.fx=='line':
    b+=f'<path d="{star8(70)}" fill="none" stroke="#D9B866" stroke-width="1" stroke-opacity="0.6"/>'
    for d in sh_rosette(n):b+=p.shape(d,'glyph2')
    return p.svg(b)
  b+=p.shape(star12(96),'frame')+p.shape(star12(89),'body')+p.shape(star8(64),'frame')+p.shape(star8(58),'face')
  for i,d in enumerate(sh_rosette(n)):b+=p.shape(d,'glyph' if i%2==0 else 'glyph2')
  return p.svg(b)
def badge_lesson(k,uid):
  p=Painter(k,uid);b=p.base()
  if p.fx=='line':
    b+=f'<path d="{octa(72)}" fill="none" stroke="#D9B866" stroke-opacity="0.45" stroke-width="1"/>'
    for i,d in enumerate(sh_qalam()):b+=p.shape(d,'glyph' if i==0 else 'glyph2')
    return p.svg(b)
  b+=p.shape(octa(96),'frame')+p.shape(octa(89),'body')+p.shape('M100 46 A54 54 0 1 0 100.1 46Z','face')
  for i,d in enumerate(sh_qalam()):b+=p.shape(d,'glyph' if i==0 else 'glyph2')
  return p.svg(b)
def badge_parent(k,child_svg,uid):
  p=Painter(k,uid);inner=child_svg.split('<defs>',1)[1];defs,body=inner.split('</defs>',1);body=body.rsplit('</svg>',1)[0]
  b=p.base() if p.c['bg'] else ''
  if p.fx=='line':b+=f'<circle cx="100" cy="100" r="92" fill="none" stroke="#5FD4E0" stroke-opacity="0.5" stroke-width="0.8"/>'
  elif p.fx=='glass':b+=f'<circle cx="100" cy="100" r="92" fill="#FFFFFF" fill-opacity="0.05" stroke="#5FD4E0" stroke-opacity="0.6" stroke-width="1.2"/>'
  else:b+=p.shape(star(16,99,91),'frame')+p.shape('M100 12 A88 88 0 1 0 100.1 12Z','face')
  b+=f'<g transform="translate(100 96) scale(0.76) translate(-100 -100)">{body}</g>'
  b+=p.shape(sh_heart(),'glyph') if p.fx!='line' else f'<path d="{sh_heart()}" fill="none" stroke="#D9B866" stroke-width="1.4"/>'
  p.defs.insert(0,defs);return p.svg(b)
BADGES={}
for k in BANDS:  # per-surah badges are drawn for every band (114 differ by their centre star)
  BADGES[(k,'surah-1')]=badge_surah(k,1,f'b{k}q1')
  BADGES[(k,'surah-112')]=badge_surah(k,112,f'b{k}q112')
# ages 4-6 have no owner picture yet, so their streak, lesson and parent badges stay drawn
k='4-6'
for d in (3,7,30):BADGES[(k,f'streak-{d}')]=badge_streak(k,d,d,f'b{k}s{d}')
BADGES[(k,'lesson-qaida')]=badge_lesson(k,f'b{k}lq')
BADGES[(k,'parent-helped')]=badge_parent(k,badge_streak(k,7,7,f'b{k}phc'),f'b{k}ph')
for (k,n),v in BADGES.items():
  os.makedirs(f'{OUT}/{k}',exist_ok=True);open(f'{OUT}/{k}/{n}.svg','w').write(v)
print(len(BADGES))
