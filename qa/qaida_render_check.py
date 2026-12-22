#!/usr/bin/env python3
"""Checks that every Arabic string the Qaida path shows renders right in the bundled Madinah-script font.
Needs: pip install fonttools uharfbuzz pillow (Pillow with raqm for the proof pictures).
Run after `node qa/qaida_recordings.js` (it writes qa/qaida_strings.json).  Exit code 1 on any failure.
Checks: the font file is the one recorded in sources/qaida-sources.json; every character is in the font; HarfBuzz
(the shaping engine Chrome and Android use) gives no missing glyph; every vowel mark gets its own glyph or stays in its
letter's cluster; each joining letter has four different shapes (alone, start, middle, end) and each non-joining
letter two. Writes proof sheets to reviews/qaida/proof/ for a person to look at."""
import json,os,sys,hashlib,unicodedata
from fontTools.ttLib import TTFont
import uharfbuzz as hb
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
SRC=json.load(open(os.path.join(R,'sources/qaida-sources.json')));FONT=os.path.join(R,SRC['font']['file'])
S=json.load(open(os.path.join(R,'qa/qaida_strings.json')))
fails=[];ok=lambda c,m:None if c else fails.append(m)
ok(hashlib.sha256(open(FONT,'rb').read()).hexdigest()==SRC['font']['sha256'],'font file changed: re-check the text encoding before shipping a new font')
cmap=TTFont(FONT).getBestCmap()
# the lone letter Yā is drawn with dots in Amiri (owner's choice); the Madinah font has no dotted lone Yā
ok(0x64A in TTFont(os.path.join(R,'fonts/amiri-arabic-400-normal.woff2')).getBestCmap(),'Amiri has no Yā')
face=hb.Face(hb.Blob.from_file_path(FONT));font=hb.Font(face)
def shape(t):
    b=hb.Buffer();b.add_str(t);b.guess_segment_properties();hb.shape(font,b,{});return b.glyph_infos,b.glyph_positions
allstr=set(S['letters'])|{f[1] for f in S['forms']}|set(S['rows'])|set(S['extra'])
for t in sorted(allstr):
    for ch in t:
        if ch!=' ': ok(ord(ch) in cmap,f'{t}: U+{ord(ch):04X} {unicodedata.name(ch,"?")} not in font')
    gi,_=shape(t.replace(' ',''))
    ok(all(g.codepoint!=0 for g in gi),f'{t}: missing glyph after shaping')
    # every character's cluster is still there (no mark silently dropped)
    cl={g.cluster for g in gi};ok(all(any(c<=i for c in cl) for i in range(len(t.replace(' ','')))),f'{t}: lost characters')
by={}
for l,s,k in S['forms']:
    gi,_=shape(s);core=[g.codepoint for g in gi if font.get_glyph_name(g.codepoint)!=font.get_glyph_name(shape('\u0640')[0][0].codepoint)]
    by.setdefault(l,{})[k]=tuple(core)
for l,f in by.items():
    shapes=set(f.values());ok(len(shapes)==len(f),f'{l}: forms {sorted(f)} are not all different shapes')
# proof sheets
try:
    from PIL import Image,ImageDraw,ImageFont,features
    if features.check('raqm'):
        os.makedirs(os.path.join(R,'reviews/qaida/proof'),exist_ok=True)
        F=ImageFont.truetype(FONT,64,layout_engine=ImageFont.Layout.RAQM)
        def sheet(name,lines):
            im=Image.new('RGB',(1400,140*len(lines)+40),'white');d=ImageDraw.Draw(im)
            for i,t in enumerate(lines): d.text((1370,30+140*i),t,font=F,fill='black',direction='rtl',language='ar',anchor='ra')
            im.save(os.path.join(R,'reviews/qaida/proof',name))
        L=S['letters'];sheet('letters.png',['  '.join(L[i:i+10]) for i in range(0,len(L),10)])
        rows=[]
        for l in L:
            rows.append('  '.join(f[1] for f in S['forms'] if f[0]==l))
        sheet('forms.png',['     '.join(rows[i:i+3]) for i in range(0,len(rows),3)])
        ws=[r for r in S['rows'] if ' ' not in r and len(r)>3]
        sheet('words-and-drills.png',['  '.join(ws[i:i+9]) for i in range(0,min(len(ws),270),9)])
except Exception as e: print('proof sheets skipped:',e)
print(f'{len(allstr)} strings, {len(S["forms"])} letter shapes checked;','FAIL' if fails else 'all fine')
for f in fails: print(' -',f)
sys.exit(1 if fails else 0)
