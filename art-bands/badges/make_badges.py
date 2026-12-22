import math,os,sys
OUT=sys.argv[1]; os.makedirs(OUT,exist_ok=True)
GREEN='#2E3B2A';GOLD='#B08A3E';GOLDL='#D9B866';CREAM='#F6EFE3';CARD='#FBF7EF';INK='#1F2A1D'
GREY='#B9B5AA';GREYD='#8E8A80';GREYL='#E4E1D9'
NAVY='#0E1A2B';CYAN='#5FD4E0'
def P(pts):return 'M'+' L'.join(f'{x:.2f},{y:.2f}' for x,y in pts)+'Z'
def star(n,R,r,rot=0,c=(100,100)):
  pts=[]
  for i in range(2*n):
    a=math.radians(rot-90+i*180/n);rr=R if i%2==0 else r
    pts.append((c[0]+rr*math.cos(a),c[1]+rr*math.sin(a)))
  return P(pts)
def star8(R,c=(100,100)):return star(8,R,R*math.cos(math.radians(45))/math.cos(math.radians(22.5)),0,c)
def star12(R,c=(100,100)):return star(12,R,R*0.86,0,c)
def arcseg(r1,r2,a0,a1,c=(100,100)):
  def pt(r,a):a=math.radians(a-90);return (c[0]+r*math.cos(a),c[1]+r*math.sin(a))
  l=1 if a1-a0>180 else 0
  p0,p1,p2,p3=pt(r2,a0),pt(r2,a1),pt(r1,a1),pt(r1,a0)
  return f'M{p0[0]:.2f},{p0[1]:.2f} A{r2},{r2} 0 {l} 1 {p1[0]:.2f},{p1[1]:.2f} L{p2[0]:.2f},{p2[1]:.2f} A{r1},{r1} 0 {l} 0 {p3[0]:.2f},{p3[1]:.2f}Z'
def ring(n,lit,r1,r2,on,off,gap=None):
  gap=gap if gap is not None else (3 if n<12 else 1.6);s=360/n;o=''
  for i in range(n):o+=f'<path d="{arcseg(r1,r2,i*s+gap/2,(i+1)*s-gap/2)}" fill="{on if i<lit else off}"/>'
  return o
def lattice(c,col,op):  # fine girih lattice inside the centre
  o=''
  for k in range(8):
    a=math.radians(k*22.5);x=40*math.cos(a);y=40*math.sin(a)
    o+=f'<line x1="{100-x:.1f}" y1="{100-y:.1f}" x2="{100+x:.1f}" y2="{100+y:.1f}" stroke="{col}" stroke-opacity="{op}" stroke-width="0.8"/>'
  return o
def num(t,col,size=44,y=116):return f'<text x="100" y="{y}" text-anchor="middle" font-family="Cormorant Garamond, DejaVu Serif, serif" font-weight="700" font-size="{size}" fill="{col}">{t}</text>'
def theme(locked,night=False):
  if locked:return dict(frame=GREYD,body=GREY,face=GREYL,acc=GREYD,accl=GREYD,ink=GREYD,off='#CFCBC2',bg=None)
  if night:return dict(frame=GOLD,body=NAVY,face='#13243A',acc=GOLDL,accl=CYAN,ink=GOLDL,off='#24364F',bg=None)
  return dict(frame=GOLD,body=GREEN,face=CARD,acc=GOLD,accl=GOLDL,ink=INK,off='#4A5A45',bg=None)
def wrap(inner,size=200):return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" width="{size}" height="{size}">{inner}</svg>'
# --- glyphs (no faces, no figures)
def g_lamp(c):  # lantern (fanous)
  return (f'<path d="M100 66 L112 78 L112 112 L100 126 L88 112 L88 78Z" fill="{c["acc"]}"/>'
          f'<path d="M100 74 L106 81 L106 109 L100 117 L94 109 L94 81Z" fill="{c["face"]}"/>'
          f'<path d="M100 88 C104 94 104 100 100 106 C96 100 96 94 100 88Z" fill="{c["accl"]}"/>'
          f'<rect x="97" y="58" width="6" height="8" rx="2" fill="{c["acc"]}"/><rect x="92" y="126" width="16" height="5" rx="2" fill="{c["acc"]}"/>')
def g_book(c):
  return (f'<path d="M100 84 C88 76 74 76 64 80 L64 120 C74 116 88 116 100 124Z" fill="{c["acc"]}"/>'
          f'<path d="M100 84 C112 76 126 76 136 80 L136 120 C126 116 112 116 100 124Z" fill="{c["accl"]}"/>'
          f'<path d="M100 84 L100 124" stroke="{c["face"]}" stroke-width="2"/>'
          + ''.join(f'<path d="M{70+0} {90+i*8} C78 {87+i*8} 88 {87+i*8} 95 {91+i*8}" stroke="{c["face"]}" stroke-width="1.6" fill="none"/>' for i in range(3)))
def g_qalam(c):  # pen nib + three dots for letters
  return (f'<path d="M100 62 L114 96 L104 128 L100 134 L96 128 L86 96Z" fill="{c["acc"]}"/>'
          f'<path d="M100 98 L100 132" stroke="{c["face"]}" stroke-width="2.2"/><circle cx="100" cy="96" r="4" fill="{c["face"]}"/>'
          f'<circle cx="70" cy="122" r="4" fill="{c["accl"]}"/><circle cx="130" cy="122" r="4" fill="{c["accl"]}"/><circle cx="130" cy="108" r="4" fill="{c["accl"]}"/>')
def g_mushaf(c):  # closed mushaf on a stand (rahle), geometric
  return (f'<path d="M70 118 L100 102 L130 118 L124 122 L100 110 L76 122Z" fill="{c["acc"]}"/>'
          f'<path d="M78 80 L100 92 L122 80 L122 106 L100 118 L78 106Z" fill="{c["accl"]}"/>'
          f'<path d="M100 92 L100 118" stroke="{c["face"]}" stroke-width="2"/>'
          f'<path d="{star(8,7,4.2,0,(89,98))}" fill="{c["face"]}"/>')
def g_crescent(c,cx=100,cy=100,R=26):  # horns UP: big circle minus circle shifted upward
  return (f'<path d="M{cx-R} {cy} A{R} {R} 0 0 0 {cx+R} {cy} A{R*0.86:.2f} {R*0.86:.2f} 0 0 1 {cx-R} {cy}Z" fill="{c["acc"]}"/>'
          f'<path d="{star(8,6,3.4,0,(cx,cy-14))}" fill="{c["accl"]}"/>')
# --- badge shapes
def streak(n,lit,locked=False,night=False,glyph=True):
  c=theme(locked,night);segs=n if n<=30 else 30
  b=(f'<path d="{star8(97)}" fill="{c["frame"]}"/><path d="{star8(91)}" fill="{c["body"]}"/>'
     f'<circle cx="100" cy="100" r="70" fill="{c["frame"]}"/><circle cx="100" cy="100" r="67" fill="{c["body"]}"/>'
     + ring(segs,lit,56,64,c["acc"],c["off"]) +
     f'<circle cx="100" cy="100" r="50" fill="{c["face"]}"/>' + lattice(100,c["acc"],0.18) +
     num(str(n),c["ink"],46,112) + f'<path d="{star(8,5,3,0,(100,128))}" fill="{c["acc"]}"/>')
  return b
def surah(no,locked=False,night=False):
  c=theme(locked,night)
  b=(f'<path d="{star12(97)}" fill="{c["frame"]}"/><path d="{star12(91)}" fill="{c["body"]}"/>'
     f'<circle cx="100" cy="100" r="68" fill="none" stroke="{c["acc"]}" stroke-width="1.5"/>'
     f'<path d="{star8(64)}" fill="{c["frame"]}"/><path d="{star8(60)}" fill="{c["face"]}"/>'
     + lattice(100,c["acc"],0.15) + num(str(no),c["ink"],38 if no<100 else 32,103) +
     f'<path d="M84 116 L116 116" stroke="{c["acc"]}" stroke-width="2"/>'
     + f'<path d="{star(8,4,2.4,0,(100,124))}" fill="{c["acc"]}"/>')
  return b
def lesson(glyph,locked=False,night=False):
  c=theme(locked,night)
  octa=P([(100+97*math.cos(math.radians(22.5+i*45)),100+97*math.sin(math.radians(22.5+i*45))) for i in range(8)])
  octb=P([(100+90*math.cos(math.radians(22.5+i*45)),100+90*math.sin(math.radians(22.5+i*45))) for i in range(8)])
  return (f'<path d="{octa}" fill="{c["frame"]}"/><path d="{octb}" fill="{c["body"]}"/>'
          f'<path d="{star8(80)}" fill="none" stroke="{c["acc"]}" stroke-width="1.4" stroke-opacity="0.7"/>'
          f'<circle cx="100" cy="100" r="54" fill="{c["face"]}"/>' + glyph(c))
def parent(child_svg_inner,locked=False):
  c=theme(locked)
  bumps=f'<path d="{star(16,99,90)}" fill="{c["frame"]}"/>'
  heart=f'<path d="M100 196 C84 184 76 176 80 168 C84 161 94 162 100 170 C106 162 116 161 120 168 C124 176 116 184 100 196Z" fill="{c["acc"] if not locked else GREYD}" stroke="{CARD}" stroke-width="3"/>'
  return (bumps+f'<circle cx="100" cy="100" r="92" fill="{c["frame"]}"/><circle cx="100" cy="100" r="86" fill="{CARD if not locked else GREYL}"/>'
          f'<g transform="translate(100 100) scale(0.8) translate(-100 -100)">{child_svg_inner}</g>'+heart)
S={
 'streak-5':streak(5,5),'streak-7':streak(7,7),'streak-30':streak(30,30),'streak-7-locked':streak(7,3,locked=True),
 'surah-1':surah(1),'surah-112':surah(112),'surah-114-locked':surah(114,locked=True),
 'lesson-qaida':lesson(g_qalam),'lesson-reading':lesson(g_book),'lesson-first-surah':lesson(g_mushaf),'lesson-ramadan':lesson(g_lamp),
 'parent-streak-7':parent(streak(7,7)),'parent-surah-112':parent(surah(112)),
 'night-streak-7':streak(7,7,night=True),'night-surah-112':surah(112,night=True),'night-lesson-qaida':lesson(g_qalam,night=True),
}
for k,v in S.items():open(f'{OUT}/{k}.svg','w').write(wrap(v))
print(len(S))
