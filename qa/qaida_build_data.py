#!/usr/bin/env python3
"""Builds src/content/qaida_words.js and sources/qaida-sources.json for the Noorani Qaida path.

Two independent Quran texts are compared word by word for Juz 'Amma (78-114):
  --tanzil   SQLite file 'qurandb' from the npm package quran@0.0.9 (Tanzil Uthmani text, standard Unicode marks)
  --quranenc folder 'dist/chapters' from the npm package quran-json@3.1.2 (Uthmani text from The Noble Qur'an
             Encyclopedia, King Fahd Complex encoding)
Fetch them with `npm pack quran@0.0.9 quran-json@3.1.2` into an empty folder and unpack; they are not committed.
The King Fahd encoding is mapped to standard marks before comparing (sukun U+06E1 -> U+0652, open tanween
U+065E/U+0656/U+0657 -> U+064C/U+064D/U+064B, U+0652 (silent-letter circle) -> U+06DF, tatweel and pause marks dropped,
final yaa written as U+0649 or U+064A treated alike). A word is used only when both texts agree exactly after that mapping.
The app shows the Tanzil spelling, which matches the font in fonts/ (see qa/qaida_render_check.py).
"""
import argparse,json,sqlite3,unicodedata,collections,os
SEL={  # lesson: [(word as typed, surah:ayah)] - the exact bytes shown come from the Tanzil text, not from here
 4:[('رَفَعَ','79:28'),('خَلَقَ','87:2'),('خُلِقَ','86:5'),('وَلَدَ','90:3'),('جَمَعَ','104:2'),('حَسَدَ','113:5'),('أَمَرَ','96:12'),('خَلَقَكَ','82:7')],
 5:[('سَفَرَةٍ','80:15'),('بَرَرَةٍ','80:16'),('عَلَقٍ','96:2'),('كَبَدٍ','90:4'),('سُرُرٌ','88:13'),('كُتُبٌ','98:3'),('أَحَدٌ','112:1'),('طَبَقًا','84:19'),('أَبَدًا','98:8'),('صُحُفًا','98:2')],
 6:[('فَعَدَلَكَ','82:7'),('وَوَجَدَكَ','93:7'),('كَسَبَ','111:2'),('وَقَبَ','113:3'),('قَسَمٌ','89:5'),('رَقَبَةٍ','90:13'),('عَمَدٍ','104:9'),('طَبَقٍ','84:19'),('وَعِنَبًا','80:28'),('فَعَلَ','89:6')],
 7:[('ذَٰلِكَ','78:39'),('كِتَٰبَ','83:7'),('كِتَٰبَهُۥ','84:7'),('خِتَٰمُهُۥ','83:26'),('لَهُۥ','80:6'),('خَلَقَهُۥ','80:18'),('بِهِۦ','78:15'),('يَرَىٰ','79:36'),('سَعَىٰ','79:35'),('عَلَىٰ','83:14')],
 8:[('قَالَ','83:13'),('كَانَ','78:17'),('خَافَ','79:40'),('يَقُومُ','78:38'),('حَدِيثُ','79:15'),('يُرِيدُ','85:16'),('فِيهَا','78:24'),('يَوْمَ','78:17'),('كَيْفَ','88:17'),('سَوْفَ','102:3'),('لَيْلَةِ','97:1'),('خَيْرُ','98:7')],
 9:[('يَقُولُونَ','79:10'),('مَالَهُۥ','92:18'),('نَادِيَهُۥ','96:17'),('أَمَاتَهُۥ','80:21'),('كِرَامًا','82:11'),('نَارًا','88:4'),('يَتِيمًا','90:15'),('بَصِيرًا','84:15'),('قَرِيبًا','78:40'),('عَيْنَ','102:7')],
 10:[('هَلْ','79:15'),('بَلْ','82:9'),('لَمْ','79:46'),('مِنْ','80:18'),('تِلْكَ','79:12'),('بَعْدَ','79:30'),('أَخْرَجَ','79:31'),('يَشْرَبُ','83:28'),('تَعْرِفُ','83:24'),('عَسْعَسَ','81:17')],
 11:[('نَضْرَةَ','83:24'),('أَدْبَرَ','79:22'),('عَلِمَتْ','81:14'),('نُشِرَتْ','81:10'),('أُقْسِمُ','81:15'),('يَشْهَدُهُ','83:21'),('عَلَيْكُمْ','82:10'),('رِزْقَهُۥ','89:16'),('أَخْلَدَهُۥ','104:3'),('تَمْلِكُ','82:19')],
 12:[('ثُمَّ','78:5'),('إِنَّ','78:17'),('عَلَّمَ','96:4'),('قَدَّرَ','87:3'),('وَصَدَّقَ','92:6'),('كُلُّ','83:12'),('تَنَفَّسَ','81:18'),('يَتَذَكَّرُ','79:35')],
 13:[('رَكَّبَكَ','82:8'),('فَقَدَّرَهُۥ','80:19'),('يَسَّرَهُۥ','80:20'),('وَنَعَّمَهُۥ','89:15'),('يَظُنُّ','83:4'),('غَرَّكَ','82:6'),('ظَنَّ','84:14'),('يَفِرُّ','80:34')],
 14:[('فَذَكِّرْ','87:9'),('فَحَدِّثْ','93:11'),('فَسَبِّحْ','110:3'),('كُوِّرَتْ','81:1'),('مُدَّتْ','84:3'),('قَدَّمَتْ','78:40'),('إِنَّهُمْ','78:27'),('فُجِّرَتْ','82:3')],
 15:[('يَذَّكَّرُ','80:4'),('يَزَّكَّىٰ','80:7'),('عِلِّيِّينَ','83:18'),('عِلِّيُّونَ','83:19'),('سَيَذَّكَّرُ','87:10')],
 16:[('لِلْمُتَّقِينَ','78:31'),('كَلَّا','78:4'),('وَهَّاجًا','78:13'),('ثَجَّاجًا','78:14'),('يَتَكَلَّمُونَ','78:38'),('تُكَذِّبُونَ','82:9'),('وَتُحِبُّونَ','89:20'),('فَعَّالٌ','85:16'),('جَنَّتِى','89:30'),('مُنفَكِّينَ','98:1')],
 17:[('لِبَاسًا','78:10'),('مَعَاشًا','78:11'),('سِرَاجًا','78:13'),('وَنَبَاتًا','78:15'),('مَفَازًا','78:31'),('صَوَابًا','78:38'),('رَاضِيَةً','89:28'),('وَلِسَانًا','90:9'),('أَلْفَافًا','78:16'),('مِهَٰدًا','78:6'),('وَشَفَتَيْنِ','90:9'),('أَزْوَٰجًا','78:8')]}
MUQ=[(2,1),(7,1),(10,1),(13,1),(19,1),(20,1),(26,1),(27,1),(36,1),(38,1),(40,1),(42,2),(50,1),(68,1)]
PAUSE=set(range(0x6d6,0x6dd))|{0x6de,0x6e9}
def from_kfgqpc(w):
    m={0x6e1:'\u0652',0x652:'\u06df',0x65e:'\u064c',0x656:'\u064d',0x657:'\u064b',0x640:''}
    return ''.join(m.get(ord(c),c) for c in w if ord(c) not in PAUSE)
def canon(w):
    w=w.replace('\u0640','').replace('\u0649','\u064a');out=[];cur=''
    for c in w:
        if unicodedata.combining(c) or ord(c)==0x670: cur+=c
        else:
            if cur: out.append(cur[0]+''.join(sorted(cur[1:])))
            cur=c
    if cur: out.append(cur[0]+''.join(sorted(cur[1:])))
    return ''.join(out)
def main():
    ap=argparse.ArgumentParser();ap.add_argument('--tanzil',required=True);ap.add_argument('--quranenc',required=True);ap.add_argument('--repo',default=os.path.join(os.path.dirname(__file__),'..'))
    a=ap.parse_args();db=sqlite3.connect(f'file:{a.tanzil}?mode=ro',uri=True)
    def tz(s,v):
        t=db.execute('select ar from ar where chapter=? and verse=?',(s,v)).fetchone()[0].split(' ')
        qe=[x for x in qe_verse(s,v).split(' ') if from_kfgqpc(x)]
        if v==1 and len(t)==len(qe)+4: t=t[4:]   # Tanzil puts the basmalah in verse 1
        assert len(t)==len(qe),(s,v);return t,qe
    def qe_verse(s,v): return json.load(open(os.path.join(a.quranenc,f'{s}.json')))['verses'][v-1]['text']
    names={};words=[];js={}
    for L,ws in SEL.items():
        js[L]=[]
        for w,loc in ws:
            s,v=map(int,loc.split(':'));t,qe=tz(s,v)
            hit=[i for i,x in enumerate(t) if canon(x)==canon(w)];assert hit,(L,w,loc);i=hit[0]
            both=canon(t[i])==canon(from_kfgqpc(qe[i]));assert both,(L,w,loc)
            js[L].append([t[i],s,v,i+1]);names[s]=1
            words.append(dict(lesson=L,w=t[i],s=s,a=v,i=i+1,quranenc_text=qe[i],tanzil=True,quranenc=True,status='pending scholar sign-off'))
    muq=[]
    for s,v in MUQ:
        t,qe=tz(s,v);ok=canon(t[0])==canon(from_kfgqpc(qe[0]));assert ok,(s,v)
        muq.append(dict(text=t[0],s=s,a=v,tanzil=True,quranenc=True,status='pending scholar sign-off'));names[s]=1
    sn={s:json.load(open(os.path.join(a.quranenc,f'{s}.json')))['transliteration'] for s in sorted(names)}
    out=['// GENERATED by qa/qaida_build_data.py from two Quran texts — do not edit by hand. See reviews/qaida/README.md.',
     '// Words: Tanzil Uthmani text, each one checked letter by letter against the King Fahd Complex (QuranEnc) Uthmani text.',
     '// [word, surah, ayah, word number in the ayah]','const QD_WORDS={']
    out+=[f' {L}:['+','.join(json.dumps(x,ensure_ascii=False) for x in v)+'],' for L,v in js.items()]
    out+=['};','// opening letters of surahs (al-Muqattaʿat): [text, surah, ayah]; shown only, never used in a quiz',
     'const QD_MUQ='+json.dumps([[m['text'],m['s'],m['a']] for m in muq],ensure_ascii=False)+';','const QD_SURAH='+json.dumps(sn,ensure_ascii=False)+';']
    open(os.path.join(a.repo,'src/content/qaida_words.js'),'w').write('\n'.join(out)+'\n')
    src=json.load(open(os.path.join(a.repo,'sources/qaida-sources.json'))) if os.path.exists(os.path.join(a.repo,'sources/qaida-sources.json')) else {}
    src.update(words=words,muqattaat=muq)
    json.dump(src,open(os.path.join(a.repo,'sources/qaida-sources.json'),'w'),ensure_ascii=False,indent=1)
    print('words',len(words),'opening letters',len(muq))
if __name__=='__main__': main()
