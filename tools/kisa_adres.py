#!/usr/bin/env python3
"""Kısa adres üreticisi: index.html'deki flagshipsAll kartlarından atlasverse.co.uk/<ad>/ sayfaları üretir.
Her sayfa sosyal medya önizlemesi (Open Graph) taşır; yayındaki platformlarda ziyaretçiyi asıl siteye yönlendirir.
Gerçek (elle yapılmış) klasörlere dokunmaz: yalnızca bulunmayan ya da 'atlas-placeholder' / 'av-kisa-adres' işaretli sayfaların üzerine yazar.
Ek platformlar için tools/ek-platformlar.json dosyasına kart biçiminde kayıt eklenebilir."""
import json, re, html, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://atlasverse.co.uk'
src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
kartlar = json.loads(re.search(r'const flagshipsAll = (\[.*?\]);\s*\n', src, re.S).group(1))
ek = os.path.join(ROOT, 'tools', 'ek-platformlar.json')
if os.path.exists(ek): kartlar += json.load(open(ek, encoding='utf-8'))
E = lambda t: html.escape(str(t or ''), quote=True)

import sys as _s; _s.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import talep_notu as _talep; import fx_baglan as _fx; import kilodash_baglan as _kd; import puan_baglan as _pn; import kaynak_baglan as _kn

def slug(k):
    if k.get('sub'): return k['sub'].split('.')[0]
    return re.sub(r'[^a-z0-9-]', '', k['domain'].lower().split('.')[0].split('/')[0])

# Alan adı listesi: tools/alan-adlari.txt (satır başına bir alan adı; # sonrası not). Dynadot/Natro dışa aktarımı olduğu gibi konabilir.
# Aynı adın farklı uzantıları (ör. x.com, x.app) tek klasöre bağlanır. 'gemini' içerenler şimdilik üretilmez.
alan = {}
for k in kartlar: alan.setdefault(slug(k), [k['domain']])
lst = os.path.join(ROOT, 'tools', 'alan-adlari.txt')
if os.path.exists(lst):
    for ln in open(lst, encoding='utf-8'):
        ln = re.sub(r'^https?://', '', ln.split('#')[0].strip().lower()).strip('/')
        if not ln or '.' not in ln: continue
        st = re.sub(r'[^a-z0-9-]', '', ln.split('.')[0])
        if not st: continue
        if st in alan:
            if ln not in alan[st]: alan[st].append(ln)
            continue
        alan[st] = [ln]
        kartlar.append({'id': 'x-' + st, 'name': st[:1].upper() + st[1:], 'domain': ln, 'status': 'planned', 'cat': '',
                        'desc': {'tr': 'Çok yakında hizmetinizde.', 'en': 'Coming very soon.'}, 'details': {}})
kartlar = [k for k in kartlar if k.get('izinli') or ('gemini' not in k['domain'].lower() and 'gemini' not in slug(k))]

SABLON = '''<!doctype html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<!--av-kisa-adres: bu sayfa tools/kisa_adres.py ile otomatik üretilir; elle değiştirme-->
<title>%(ad)s · AtlasVerse</title>
<meta name="description" content="%(aciklama)s">
<meta name="robots" content="%(robots)s">
<link rel="canonical" href="%(url)s">
<meta property="og:type" content="website"><meta property="og:site_name" content="AtlasVerse">
<meta property="og:title" content="%(ad)s · AtlasVerse"><meta property="og:description" content="%(aciklama)s">
<meta property="og:url" content="%(url)s"><meta property="og:image" content="%(base)s/og.png">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="%(ad)s · AtlasVerse"><meta name="twitter:description" content="%(aciklama)s"><meta name="twitter:image" content="%(base)s/og.png">
<meta name="theme-color" content="#0b1426"><link rel="icon" href="/icons/icon-192.png">
<style>
*{box-sizing:border-box}html,body{margin:0}body{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0b1426;color:#e8edf7;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:18px}
.c{width:100%%;max-width:460px;border:1px solid #2b3a5c;background:#101c36;border-radius:20px;padding:28px 22px;text-align:center}
.t{font-size:11px;letter-spacing:.18em;font-weight:800;color:#f0c75e;text-transform:uppercase}
h1{margin:12px 0 6px;font-size:26px;overflow-wrap:anywhere}.d{font-family:ui-monospace,Menlo,monospace;font-size:12px;color:#93a0ba}
p{line-height:1.6;color:#cfd7e8;margin:14px 0 0}.s{margin-top:16px;font-weight:700;color:#f0c75e}
.b{display:block;margin-top:14px;padding:12px 22px;border-radius:999px;background:#f0c75e;color:#0b1426;text-decoration:none;font-weight:800}
.b2{background:transparent;color:#f0c75e;border:1px solid #f0c75e}
html[lang=tr] .en,html[lang=en] .tr{display:none}small{display:block;margin-top:16px;color:#93a0ba}
</style></head><body>
<div class="c"><div class="t">AtlasVerse</div><h1>%(adE)s</h1><div class="d">%(domain)s</div>
<p><span class="tr">%(detay_tr)s</span><span class="en">%(detay_en)s</span></p>
<div class="s" id="durum"><span class="tr">%(durum_tr)s</span><span class="en">%(durum_en)s</span></div>
%(dugmeler)s
<small id="gec"></small></div>
%(erken)s
<script>
(function(){
 var l=((navigator.language||'tr').slice(0,2)==='tr')?'tr':'en';document.documentElement.lang=l;
 var q=new URLSearchParams(location.search);var kaynak=q.get('kaynak')||q.get('k')||q.get('utm_source')||'sosyal';
 var site=%(site_js)s;
 function hedef(u){try{var x=new URL(u);['ref','utm_source','utm_medium','utm_campaign'].forEach(function(a){x.searchParams.delete(a)});x.searchParams.set('utm_source',kaynak);x.searchParams.set('utm_medium','kisa-adres');x.searchParams.set('utm_campaign','%(slug)s');return x.toString()}catch(e){return u}}
 var a=document.getElementById('git');if(a&&site)a.href=hedef(site);
 if(site&&%(canli_js)s){document.getElementById('gec').textContent=(l==='tr'?'Yönlendiriliyorsun…':'Redirecting…');setTimeout(function(){location.replace(hedef(site))},0);}
})();
</script>%(davet_js)s</body></html>
'''

def gerçek_mi(yol):
    if not os.path.exists(yol): return False
    t = open(yol, encoding='utf-8', errors='ignore').read(4000)
    return not ('atlas-placeholder' in t or 'av-kisa-adres' in t)

ICERIDEN = {'mostorbit'}  # iç yönetim paneli: erken erişim/davet konmaz
uretilen, atlanan = [], []
for k in kartlar:
    ad = slug(k)
    if not ad or ad in ('atlasverse',): atlanan.append((ad, 'ana site')); continue
    klasor = os.path.join(ROOT, ad); yol = os.path.join(klasor, 'index.html')
    if gerçek_mi(yol): atlanan.append((ad, 'gerçek sayfa var')); continue
    canli = k.get('status') == 'live' and bool(k.get('site'))
    desc = k.get('desc', {}); det = k.get('details', {})
    tr = desc.get('tr', ''); en = desc.get('en', tr)
    aciklama = (det.get('tr') or tr)[:200]
    dugme = ''
    if canli: dugme += '<a class="b" id="git" href="%s"><span class="tr">%s</span><span class="en">%s</span></a>' % (E(k['site']), 'Siteyi aç', 'Open the site')
    if k.get('demo'): dugme += '<a class="b b2" href="%s/%s"><span class="tr">Demoyu gör</span><span class="en">See the demo</span></a>' % (BASE, k['demo'].strip('/') + '/')
    dugme += '<a class="b b2" href="%s/"><span class="tr">AtlasVerse ana sayfa</span><span class="en">AtlasVerse home</span></a>' % BASE
    os.makedirs(klasor, exist_ok=True)
    open(yol, 'w', encoding='utf-8').write(_kn.inject(_pn.inject(_kd.inject(_fx.inject(_talep.inject(SABLON % dict(
        ad=E(k['name']), adE=E(k['name']), aciklama=E(aciklama), robots='index,follow' if canli else 'noindex,follow',
        url='%s/%s/' % (BASE, ad), base=BASE, domain=E(k['domain']), slug=ad,
        detay_tr=E(det.get('tr') or tr), detay_en=E(det.get('en') or en),
        durum_tr='Yayında' if canli else 'Çok yakında hizmetinizde', durum_en='Live' if canli else 'Coming very soon',
        dugmeler=dugme, site_js=json.dumps((k.get('site') or '') if canli else ''), canli_js='true' if canli else 'false',
        erken='' if (canli or ad in ICERIDEN) else '<div id="avErken"></div>',
        davet_js='' if (canli or ad in ICERIDEN) else '<script src="/atlas-davet.js" data-platform="%s" defer></script>' % ad)))))))
    uretilen.append(ad)
print('üretilen (%d): %s' % (len(uretilen), ', '.join(uretilen)))
print('atlanan: %s' % ', '.join('%s (%s)' % a for a in atlanan))

# Yönlendirme tablosu: her platform için klasör, alt alan adı ve bağlı alan adları (yönlendirme ayarı için kaynak).
tablo = [{'ad': slug(k), 'klasor': '%s/%s/' % (BASE, slug(k)), 'alt_alan': '%s.atlasverse.co.uk' % slug(k),
          'alan_adlari': alan.get(slug(k), [k['domain']])} for k in kartlar if slug(k) and slug(k) != 'atlasverse']
json.dump(tablo, open(os.path.join(ROOT, 'tools', 'yonlendirme.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('yönlendirme tablosu: %d platform' % len(tablo))
