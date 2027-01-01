#!/usr/bin/env python3
"""Tüm platform sayfalarına "Bizi nereden duydun?" anketini (atlas-kaynak.js) bağlar. Tekrar çalıştırılabilir (işaretli).
TheFilmİstan'ın yalnızca açılış sayfası (thefilmistan/index.html) dahildir; jüri/yönetim/kurallar sayfaları ve mühürlü tam site (thefilmistan/tam/) dışarıda kalır."""
import os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from talep_notu import hedef, ROOT
A, B = '<!--av-kaynak-->', '<!--/av-kaynak-->'
BLOCK = A + '<script src="https://atlasverse.co.uk/atlas-kaynak.js" defer></script>' + B
def secili(p):
    r = '/' + os.path.relpath(p, ROOT).replace(os.sep, '/')
    if r == '/thefilmistan/index.html': return True
    return hedef(p)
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
            if not secili(p): continue
            s = open(p, encoding='utf-8').read(); t = inject(s)
            if t != s: open(p, 'w', encoding='utf-8').write(t); n += 1
    print('güncellenen sayfa:', n)
