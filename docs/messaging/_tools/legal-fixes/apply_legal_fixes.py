"""Apply legal_fix_list.R to the files named on the command line (W-0149). Usage: python apply_legal_fixes.py FILE..."""
import sys,glob
import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from legal_fix_list import R
def variants(o,n):
    yield o,n
    for e in ("&#39;","&#x27;","&rsquo;"):
        if "'" in o: yield o.replace("'",e), n.replace("'",e)
tot={}
for f in sys.argv[1:]:
    t=open(f,encoding='utf-8').read(); t0=t
    for o,n in R:
        for a,b in variants(o,n):
            if a in b and b in t: continue
            c=t.count(a)
            if c: t=t.replace(a,b); tot[o]=tot.get(o,0)+c
    if t!=t0: open(f,'w',encoding='utf-8').write(t); print('changed',f)
for o,_ in R: print(tot.get(o,0), o[:60])
