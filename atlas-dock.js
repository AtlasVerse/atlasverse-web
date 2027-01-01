/* AtlasVerse alt şerit: Davet Et, Kaç puanım var?, Görüş ve Uygulamayı yükle düğmelerini tek bir
   parmakla sağa-sola kaydırılabilir şeritte toplar. Düğmelerin kendi işlevine dokunmaz, yalnızca yerini değiştirir. */
(function(){
  if(window.__atlasDock) return; window.__atlasDock=1;
  var q=new URLSearchParams(location.search); if(q.get('embed')==='1') return;
  var SEL=[['#atlasDavetBtn',1],['[data-atlas-puan-fab]',2],['.avk-fab',3],['.pwa-bar',4]];
  var dock=null;
  function css(){
    var s=document.createElement('style');
    s.textContent='#atlasDock{position:fixed;left:0;right:0;bottom:0;z-index:2147482500;display:flex;align-items:center;gap:8px;'+
      'padding:8px 12px calc(10px + env(safe-area-inset-bottom));overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;'+
      'scroll-snap-type:x proximity;overscroll-behavior-x:contain;scrollbar-width:none;pointer-events:none;'+
      '-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 14px,#000 calc(100% - 22px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 14px,#000 calc(100% - 22px),transparent 100%)}'+
      '#atlasDock::-webkit-scrollbar{display:none}'+
      '#atlasDock>*{position:static!important;transform:none!important;animation:none!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;'+
      'margin:0!important;flex:0 0 auto!important;pointer-events:auto;scroll-snap-align:start;white-space:nowrap;max-width:none!important;z-index:auto!important}'+
      '#atlasDock>*:first-child{margin-left:auto!important}#atlasDock>*:last-child{margin-right:auto!important}';
    document.head.appendChild(s);
  }
  function ensure(){
    if(dock&&dock.isConnected) return dock;
    dock=document.createElement('div'); dock.id='atlasDock'; dock.setAttribute('role','toolbar'); dock.setAttribute('aria-label','Atlas');
    document.body.appendChild(dock); return dock;
  }
  function collect(){
    SEL.forEach(function(p){
      document.querySelectorAll(p[0]).forEach(function(el){
        if(el.parentNode&&el.parentNode.id==='atlasDock') return;
        ensure().appendChild(el); el.style.order=p[1];
      });
    });
    if(dock){
      // sıralama: order ile
      dock.style.display=dock.children.length?'flex':'none';
    }
  }
  function go(){
    css(); collect();
    new MutationObserver(function(){collect()}).observe(document.body,{childList:true});
    // Davet/Görüş yüklendiğinde ekranda kalan son düğmeyi de yakalamak için kısa bir süre yoklama
    var n=0,t=setInterval(function(){collect();if(++n>40)clearInterval(t)},500);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else go();
})();
