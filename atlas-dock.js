/* AtlasVerse alt şerit: Davet Et, Kaç puanım var?, Görüş ve Uygulamayı yükle düğmelerini tek bir şeritte toplar.
   Şerit parmakla sağa-sola sürüklenir: arkasındaki yazıyı okumak için kenara kaydırılır, kenarda küçük bir uç görünür kalır ve
   oradan geri çekilir. Düğmelerin kendi işlevine dokunmaz, yalnızca yerini değiştirir. Dikey sayfa kaydırması serbest kalır. */
(function(){
  if(window.__atlasDock) return; window.__atlasDock=1;
  var q=new URLSearchParams(location.search); if(q.get('embed')==='1') return;
  var SEL=[['#atlasDavetBtn',1],['[data-atlas-puan-fab]',2],['#atlasKodBtn',3],['.avk-fab',4],['.pwa-bar',5]];
  var HANDLE=52, dock=null, x=0, moved=false, drag=null, lastDrag=0;
  function css(){
    var s=document.createElement('style');
    s.textContent='#atlasDock{position:fixed;left:0;bottom:0;width:max-content;max-width:none;z-index:2147482500;display:flex;align-items:center;gap:8px;'+
      'padding:8px 12px calc(10px + env(safe-area-inset-bottom));pointer-events:none;touch-action:pan-y;will-change:transform;direction:ltr}'+
      '#atlasDock>*{position:static!important;transform:none!important;animation:none!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;'+
      'margin:0!important;flex:0 0 auto!important;pointer-events:auto;touch-action:pan-y;white-space:nowrap;max-width:none!important;z-index:auto!important;-webkit-user-select:none;user-select:none}'+
      '#atlasDock.sur{transition:none}#atlasDock:not(.sur){transition:transform .18s ease-out}';
    document.head.appendChild(s);
  }
  function ensure(){
    if(dock&&dock.isConnected) return dock;
    dock=document.createElement('div'); dock.id='atlasDock'; dock.setAttribute('role','toolbar'); dock.setAttribute('aria-label','Atlas');
    document.body.appendChild(dock); bind(dock); return dock;
  }
  function clamp(v){
    var vw=document.documentElement.clientWidth||window.innerWidth, w=dock.offsetWidth;
    return Math.min(vw-HANDLE, Math.max(-(w-HANDLE), v));
  }
  function place(v){ x=clamp(v); dock.style.transform='translateX('+x+'px)'; }
  function layout(){
    if(!dock) return;
    var vw=document.documentElement.clientWidth||window.innerWidth, w=dock.offsetWidth;
    if(!moved) place(w<=vw?(vw-w)/2:0); else place(x);
  }
  function bind(d){
    d.addEventListener('pointerdown',function(e){
      if(e.pointerType==='mouse'&&e.button!==0) return;
      drag={id:e.pointerId,sx:e.clientX,x0:x,on:false};
    });
    window.addEventListener('pointermove',function(e){
      if(!drag||e.pointerId!==drag.id) return;
      var dx=e.clientX-drag.sx;
      if(!drag.on){ if(Math.abs(dx)<7) return; drag.on=true; d.classList.add('sur'); }
      moved=true; place(drag.x0+dx);
    });
    function end(e){
      if(!drag||(e&&e.pointerId!==drag.id)) return;
      if(drag.on){ lastDrag=Date.now(); d.classList.remove('sur'); }
      drag=null;
    }
    window.addEventListener('pointerup',end); window.addEventListener('pointercancel',end);
    d.addEventListener('click',function(e){
      if(Date.now()-lastDrag<350){ e.stopPropagation(); e.preventDefault(); }
    },true);
    d.addEventListener('dragstart',function(e){e.preventDefault()});
  }
  function collect(){
    SEL.forEach(function(p){
      document.querySelectorAll(p[0]).forEach(function(el){
        if(el.parentNode&&el.parentNode.id==='atlasDock') return;
        ensure().appendChild(el); el.style.order=p[1];
      });
    });
    if(dock){ dock.style.display=dock.children.length?'flex':'none'; layout(); }
  }
  function kodYukle(){try{if(window.__atlasKod)return;var cs=DS;var u=(cs&&cs.src)?cs.src.replace(/atlas-dock\.js(\?.*)?$/,'atlas-kod.js'):'https://atlasverse.co.uk/atlas-kod.js';var d=document.createElement('script');d.src=u;d.defer=true;document.head.appendChild(d)}catch(e){}}
  function girisYukle(){try{if(window.__atlasGiris)return;var cs=DS;var u=(cs&&cs.src)?cs.src.replace(/atlas-dock\.js(\?.*)?$/,'atlas-giris.js'):'https://atlasverse.co.uk/atlas-giris.js';var d=document.createElement('script');d.src=u;d.defer=true;document.head.appendChild(d)}catch(e){}}
  var DS=document.currentScript;
  function go(){
    css(); collect(); kodYukle(); girisYukle();
    new MutationObserver(function(){collect()}).observe(document.body,{childList:true});
    window.addEventListener('resize',layout);
    // Davet/Görüş yüklendiğinde ekranda kalan son düğmeyi de yakalamak için kısa bir süre yoklama
    var n=0,t=setInterval(function(){collect();if(++n>40)clearInterval(t)},500);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else go();
})();
