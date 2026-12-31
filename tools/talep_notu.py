#!/usr/bin/env python3
"""Tüm platform sayfalarının alt bilgisine 'talep toplama aşamasındadır' notunu ekler.
Tekrar çalıştırılabilir: işaretli blok varsa yenisiyle değiştirir. Kullanım: python3 tools/talep_notu.py"""
import os, re, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
A, B = '<!--av-talep-notu-->', '<!--/av-talep-notu-->'
TXT = {
 'tr': '(Uygulamalarımız talep toplama aşamasındadır. Tam işler hâle geldiğinde, mail yoluyla haber verilerek, bilgilendirilecektir)',
 'en': '(Our apps are in the demand-collection stage. When they are fully operational, you will be notified by e-mail.)',
 'es': '(Nuestras aplicaciones están en fase de recopilación de demanda. Cuando estén plenamente operativas, se te informará por correo electrónico.)',
 'ar': '(تطبيقاتنا حاليًا في مرحلة جمع الطلب. عندما تعمل بالكامل، سيتم إبلاغك عبر البريد الإلكتروني.)',
 'ku': '(Sepanên me di qonaxa berhevkirina daxwazê de ne. Gava bi tevahî dest bi xebatê bikin, hûn ê bi e-nameyê agahdar bibin.)',
 'ka': '(ჩვენი აპლიკაციები მოთხოვნის შეგროვების ეტაპზეა. სრულად ამოქმედების შემდეგ ელფოსტით შეგატყობინებთ.)',
}
import json
BLOCK = (A + '<p class="av-talep" id="avTalep" style="display:block;max-width:720px;margin:14px auto 0;padding:0 16px 14px;'
  'text-align:center;font:inherit;font-size:12.5px;line-height:1.5;opacity:.78;color:inherit">' + TXT['tr'] + '</p>'
  '<script>(function(){var T=' + json.dumps(TXT, ensure_ascii=False, separators=(',', ':')) + ',e=document.getElementById("avTalep");'
  'function u(){var l=(document.documentElement.lang||"tr").slice(0,2).toLowerCase();e.textContent=T[l]||T.tr;'
  'e.dir=l==="ar"?"rtl":"auto"}u();new MutationObserver(u).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]})})();</script>' + B)
ATLA = ('/tools/', '/pentadbir/', '/yonetim/', '/aricipaneli/', '/tedarikci/', '/gizlilik/', '/privacy/', '/terms/', '/refund/', '/pricing/',
        '/yasal/', '/legal/', '/thefilmistan/', '/notedreams/app/', '/saas/404', '/404.html', 'legal.html', '/demo/gemininsesi/')
def hedef(yol):
    r = '/' + os.path.relpath(yol, ROOT).replace(os.sep, '/')
    return not any(x in r for x in ATLA)
def inject(s):
    s = re.sub(re.escape(A) + r'.*?' + re.escape(B), '', s, flags=re.S)
    i = -1
    for etiket in (r'</footer>', r'</body>'):
        m = list(re.finditer(etiket, s, flags=re.I))
        if m: i = m[-1].start(); break
    if i < 0: return s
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
