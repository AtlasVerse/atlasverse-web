/* AtlasVerse · Kilodash Ölçü Simülasyonu — gömme API'si (v1)
   Kullanım:  <div data-atlas-kilodash></div>   (düğme açar)   |  <div data-atlas-kilodash="inline"></div> (sayfaya gömer)
   JS:        AtlasKilodash.open({lang:'tr'}); AtlasKilodash.on(function(ev,data){…}); AtlasKilodash.get();
              AtlasKilodash.set({gender:'f',measures:{h:168,w:75,wa:80,hi:104},focus:['belly','hip']});
   Veri yalnızca kullanıcının cihazında işlenir; bu betik hiçbir yere veri göndermez.
   Simülasyon temsilîdir; doktor, diyetisyen veya sağlık uzmanı tavsiyesi değildir. */
(function(){
  if(window.AtlasKilodash)return;
  var BASE='https://atlasverse.co.uk/letsbefit/olcu/',ORIGIN='https://atlasverse.co.uk';
  var last=null,subs=[],frame=null,sheet=null,inl=null;
  function url(o){o=o||{};return BASE+'?embed=1&lang='+(o.lang==='en'?'en':'tr')}
  function lang(){return (document.documentElement.lang||'tr').slice(0,2)==='en'?'en':'tr'}
  window.addEventListener('message',function(e){
    if(e.origin!==ORIGIN)return;var d=e.data;if(d&&d.type==='atlas-kilodash-h'&&inl&&e.source===inl.contentWindow&&d.h>0){inl.style.height=Math.max(620,Math.min(d.h,9000))+'px';return}if(!d||d.type!=='atlas-kilodash')return;
    last=d.data;subs.forEach(function(f){try{f(d.event,d.data)}catch(x){}})});
  function mk(o){var f=document.createElement('iframe');f.src=url(o);f.title='Kilodash';f.setAttribute('loading','lazy');
    f.style.cssText='border:0;width:100%;height:100%;display:block;background:#0b1426';frame=f;return f}
  function hex(){return '<svg width="18" height="18" viewBox="0 0 32 32" aria-hidden="true"><polygon points="30,16 23,28.12 9,28.12 2,16 9,3.88 23,3.88" fill="none" stroke="currentColor" stroke-width="3"/></svg>'}
  function close(){if(sheet){sheet.remove();sheet=null;frame=null}}
  function open(o){o=o||{lang:lang()};close();
    sheet=document.createElement('div');sheet.style.cssText='position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center';
    var box=document.createElement('div');box.style.cssText='position:relative;width:100%;max-width:560px;height:92vh;background:#0b1426;border-radius:20px 20px 0 0;overflow:hidden;border:1px solid #2b3a5c';
    var x=document.createElement('button');x.type='button';x.setAttribute('aria-label','Kapat');x.innerHTML='\u2715';
    x.style.cssText='position:absolute;right:10px;top:10px;z-index:2;width:36px;height:36px;border-radius:50%;border:1px solid #2b3a5c;background:#101c36;color:#f0c75e;font-size:16px;cursor:pointer';
    x.onclick=close;sheet.onclick=function(e){if(e.target===sheet)close()};
    box.appendChild(mk(o));box.appendChild(x);sheet.appendChild(box);document.body.appendChild(sheet)}
  function embed(el,o){el.innerHTML='';el.style.minHeight='620px';var f=mk(o||{lang:lang()});f.style.height='620px';inl=f;el.appendChild(f)}
  function button(el){var tr=lang()==='tr';el.innerHTML='<button type="button" style="display:inline-flex;align-items:center;gap:8px;border:1px solid #f0c75e;background:#0b1426;color:#f0c75e;border-radius:999px;padding:10px 18px;font:700 14px system-ui,sans-serif;cursor:pointer">'+hex()+'<span>'+(tr?'Ölçü simülasyonu':'Body-measure simulation')+'</span></button>';
    el.firstChild.onclick=function(){open({lang:lang()})}}
  function init(){var n=document.querySelectorAll('[data-atlas-kilodash]');for(var i=0;i<n.length;i++){var el=n[i];if(el.__kd)continue;el.__kd=1;
    if(el.getAttribute('data-atlas-kilodash')==='inline')embed(el);else button(el)}}
  window.AtlasKilodash={version:1,url:BASE,open:open,close:close,embed:embed,
    on:function(f){if(typeof f==='function')subs.push(f)},get:function(){return last},
    set:function(v){if(frame&&frame.contentWindow)frame.contentWindow.postMessage(Object.assign({type:'atlas-kilodash:set'},v||{}),ORIGIN)}};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
