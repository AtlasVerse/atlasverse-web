#!/usr/bin/env python3
"""Tüm platform sayfalarına Kilodash gömme API'sini (atlas-kilodash.js) bağlar. Tekrar çalıştırılabilir (işaretli)."""
import os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from talep_notu import hedef, ROOT
A, B = '<!--av-kilodash-->', '<!--/av-kilodash-->'
BLOCK = A + '<script src="https://atlasverse.co.uk/atlas-kilodash.js" defer></script>' + B
def inject(s):
    s = re.sub(re.escape(A) + r'.*?' + re.escape(B), '', s, flags=re.S)
    m = list(re.finditer(r'</body>', s, flags=re.I))
    if not m: return s
    i = m[-1].start()
    return s[:i] + BLOCK + s[i:]
if __name__ == '__main__':
    n = 0
    for d, ds, fs in os.walk(ROOT):
        ds[:] = [x for x in ds if x != '.git']
        for f in fs:
            if not f.endswith('.html'): continue
            p = os.path.join(d, f)
            if not hedef(p): continue
            s = open(p, encoding='utf-8').read(); t = inject(s)
            if t != s: open(p, 'w', encoding='utf-8').write(t); n += 1
    print('güncellenen sayfa:', n)
