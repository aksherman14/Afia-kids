"""Ages 4-6 badges: soft, chunky, bright; no text, no faces. Usage: python3 little.py <out-dir>"""
import math,os,sys
OUT=sys.argv[1];os.makedirs(OUT,exist_ok=True)
def wavy(R,a,n,cx=100,cy=100,steps=240):
  pts=[]
  for i in range(steps):
    t=2*math.pi*i/steps;r=R+a*math.cos(n*t)
    pts.append(f'{cx+r*math.sin(t):.2f},{cy-r*math.cos(t):.2f}')
  return 'M'+' L'.join(pts)+'Z'
def rr(x,y,w,h,r):return f'M{x+r},{y} H{x+w-r} Q{x+w},{y} {x+w},{y+r} V{y+h-r} Q{x+w},{y+h} {x+w-r},{y+h} H{x+r} Q{x},{y+h} {x},{y+h-r} V{y+r} Q{x},{y} {x+r},{y}Z'
INK='#3B2F2A'
def badge(uid,c1,c2,icon):
  d=(f'<defs><radialGradient id="{uid}b" cx="40%" cy="32%" r="75%"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></radialGradient>'
     f'<radialGradient id="{uid}w" cx="45%" cy="35%" r="70%"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#FFF4DE"/></radialGradient></defs>')
  b=(f'<ellipse cx="100" cy="186" rx="62" ry="7" fill="#000" fill-opacity="0.10"/>'
     f'<path d="{wavy(86,6,10,100,96)}" fill="#FFFFFF"/>'
     f'<path d="{wavy(80,6,10,100,96)}" fill="url(#{uid}b)"/>'
     f'<path d="{wavy(80,6,10,100,96)}" fill="none" stroke="{c2}" stroke-width="3" stroke-opacity="0.5"/>'
     f'<circle cx="100" cy="96" r="54" fill="url(#{uid}w)"/>'
     f'<ellipse cx="72" cy="50" rx="22" ry="10" fill="#FFFFFF" fill-opacity="0.35" transform="rotate(-25 72 50)"/>'
     + f'<g transform="translate(100 96) scale(1.15) translate(-100 -96)">{icon}</g>' +
     ''.join(f'<circle cx="{100+92*math.sin(math.radians(a)):.1f}" cy="{96-92*math.cos(math.radians(a)):.1f}" r="0" />' for a in ()))
  return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">{d}{b}</svg>'
def calendar(top,dots):  # chunky calendar; dots = list of (x,y,col)
  o=(f'<path d="{rr(62,64,76,64,14)}" fill="#FFFFFF" stroke="{INK}" stroke-width="5"/>'
     f'<path d="M62 84 V78 Q62 64 76 64 H124 Q138 64 138 78 V84Z" fill="{top}" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
     f'<rect x="78" y="54" width="9" height="20" rx="4.5" fill="{INK}"/><rect x="113" y="54" width="9" height="20" rx="4.5" fill="{INK}"/>')
  return o+''.join(dots)
def check(x,y,s=1):return f'<path d="M{x-7*s} {y} L{x-2*s} {y+5*s} L{x+8*s} {y-6*s}" fill="none" stroke="#3FA34D" stroke-width="{5*s}" stroke-linecap="round" stroke-linejoin="round"/>'
def dot(x,y,r,c):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>'
B={}
B['streak-3']=badge('l3','#FFD966','#F5A623',calendar('#F2685C',[check(78,106,1.1),check(100,106,1.1),check(122,106,1.1)]))
B['streak-7']=badge('l7','#8EE3E0','#2FB6B0',calendar('#F5A623',[dot(76+i*16,98,5.5,'#3FA34D') for i in range(4)]+[dot(84+i*16,115,5.5,'#3FA34D') for i in range(3)]))
B['streak-30']=badge('l30','#C9A7F5','#8B5CD6',calendar('#F2685C',[dot(74+i*13,95+j*11,4.2,'#3FA34D') for j in range(3) for i in range(5)]))
# surah learned: open book on a stand
B['surah-learned']=badge('lq','#9BE3A8','#36A55B',
  f'<path d="M66 126 L134 96 M66 96 L134 126" stroke="#B5743A" stroke-width="9" stroke-linecap="round"/>'
  f'<path d="M100 78 C90 70 74 70 62 74 L62 110 C74 106 90 106 100 114Z" fill="#FFFFFF" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
  f'<path d="M100 78 C110 70 126 70 138 74 L138 110 C126 106 110 106 100 114Z" fill="#FFFFFF" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
  f'<path d="M100 60 L103 67 L110 68 L105 73 L106 80 L100 76 L94 80 L95 73 L90 68 L97 67Z" fill="#F5C242" transform="translate(0 -6)"/>')
# qaida lesson: two chunky stacked books
B['lesson-qaida']=badge('lb','#9CC8FF','#3D86E0',
  f'<path d="{rr(62,100,76,22,7)}" fill="#3D86E0" stroke="{INK}" stroke-width="5"/><path d="M70 111 H130" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>'
  f'<path d="{rr(68,76,68,22,7)}" fill="#2FB6B0" stroke="{INK}" stroke-width="5"/><path d="M76 87 H128" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>'
  f'<path d="M126 70 L132 60 L138 70Z" fill="#F5C242"/>')
# parent helped: house with a heart
B['parent-helped']=badge('lp','#FFB3CF','#E9578F',
  f'<path d="M64 94 L100 64 L136 94" fill="none" stroke="{INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
  f'<path d="M72 90 L100 68 L128 90 V126 H72Z" fill="#FFFFFF" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
  f'<path d="M100 120 C88 112 82 106 84 99 C86 93 94 93 100 100 C106 93 114 93 116 99 C118 106 112 112 100 120Z" fill="#F2685C"/>')
def rosette(n):  # same rule as the other bands: petal count and turn come from the surah number
  k=6+(n%7);rot=(n*13)%45;o=''
  for i in range(k):
    a=math.radians(rot+i*360/k-90);b=math.radians(rot+(i+0.5)*360/k-90);c=math.radians(rot+(i-0.5)*360/k-90)
    col='#F5C242' if i%2==0 else '#F2685C'
    o+=f'<path d="M100 96 L{100+16*math.cos(c):.2f},{96+16*math.sin(c):.2f} L{100+36*math.cos(a):.2f},{96+36*math.sin(a):.2f} L{100+16*math.cos(b):.2f},{96+16*math.sin(b):.2f}Z" fill="{col}" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>'
  return o+f'<circle cx="100" cy="96" r="7" fill="#FFFFFF" stroke="{INK}" stroke-width="3"/>'
for n in (1,112):B[f'surah-{n}']=badge(f'ls{n}','#9BE3A8','#36A55B',rosette(n))
for k,v in B.items():open(f'{OUT}/{k}.svg','w').write(v)
print(len(B))
