/* CasanovaHediye API v1 — her plâtforma "Hediye kartı" düğmesi.
   Kullanım: <script src="/casanovagift/hediye-api.js" data-kaynak="ad" defer></script>
   <a data-hediye="mezuniyet">…</a>  veya script'e data-dugme="gonul" (yüzen düğme). Ayrıntı: hediye-karti/API.md */
(function(){
  var sc=document.currentScript, kaynak=(sc&&sc.getAttribute('data-kaynak'))||'';
  var kok=new URL('hediye-karti/',(sc&&sc.src)||'https://atlasverse.co.uk/casanovagift/hediye-api.js').href;
  function adres(o){o=o||{};var u=new URL(kok);['olay','dil','alici','gonderen'].forEach(function(k){if(o[k])u.searchParams.set(k,o[k])});if(o.kaynak||kaynak)u.searchParams.set('kaynak',o.kaynak||kaynak);return u.href}
  window.CasanovaHediye={surum:1,adres:adres,ac:function(o){location.href=adres(o)}};
  function bagla(){
    document.querySelectorAll('a[data-hediye]').forEach(function(a){a.href=adres({olay:a.getAttribute('data-hediye')})});
    var ET={tr:'Hediye kartı',en:'Gift card',ar:'بطاقة هدية',ku:'Karta diyariyê',es:'Tarjeta regalo',ka:'სასაჩუქრე ბარათი'};
    function etiket(){var l=(document.documentElement.lang||'tr').slice(0,2);document.querySelectorAll('a[data-cg-etiket]').forEach(function(a){a.textContent='💐 '+(ET[l]||ET.en);a.href=adres({olay:a.getAttribute('data-hediye'),dil:ET[l]?l:'en'})})}
    etiket();new MutationObserver(etiket).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    var d=sc&&sc.getAttribute('data-dugme'); if(!d||document.getElementById('cgHediye'))return;
    var a=document.createElement('a'),tr=(document.documentElement.lang||'tr').slice(0,2)==='tr';
    a.id='cgHediye';a.textContent=tr?'💐 Hediye kartı':'💐 Gift card';
    a.style.cssText='position:fixed;left:12px;bottom:calc(74px + env(safe-area-inset-bottom));z-index:900;background:#D4AF37;color:#201a08;font:700 13px system-ui,sans-serif;padding:11px 14px;border-radius:999px;text-decoration:none;box-shadow:0 4px 14px #0004';
    a.onclick=function(){a.href=adres({olay:d,dil:(document.documentElement.lang||'').slice(0,2)})};a.href=adres({olay:d});
    document.body.appendChild(a);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bagla);else bagla();
})();
