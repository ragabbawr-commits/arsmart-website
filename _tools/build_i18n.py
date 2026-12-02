#!/usr/bin/env python3
"""يبني i18n-en.js من _tools/i18n/*.tsv (عربي<TAB>English) + patterns.js"""
import glob,json,os,re
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H)
d={}
for f in sorted(glob.glob(os.path.join(H,'i18n','*.tsv'))):
    for i,l in enumerate(open(f,encoding='utf-8'),1):
        l=l.rstrip('\n')
        if not l.strip() or l.startswith('#'):continue
        if '\t' not in l: raise SystemExit(f'{f}:{i} no TAB: {l[:60]}')
        a,e=l.split('\t',1)
        a=re.sub(r'\s+',' ',a).strip();e=e.strip()
        if not a or not e: raise SystemExit(f'{f}:{i} empty side')
        if re.search('[\u0600-\u06FF]',e): raise SystemExit(f'{f}:{i} Arabic in English side: {e[:60]}')
        d[a]=e.replace('\\n','\n')
pat=open(os.path.join(H,'i18n','patterns.js'),encoding='utf-8').read().strip()
js='/* مولَّد من _tools/build_i18n.py — متعدّلش هنا، عدّل _tools/i18n/*.tsv */\nwindow.I18N_EN={d:'+json.dumps(d,ensure_ascii=False,separators=(',',':'))+',p:'+pat+'};\n'
open(os.path.join(R,'i18n-en.js'),'w',encoding='utf-8').write(js)
print(len(d),'entries',len(js),'bytes')
