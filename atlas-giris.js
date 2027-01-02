/* Atlas giriş seçenekleri: giriş formlarının altına "Google ile giriş" ve "AtlasMail ile giriş" (yakında) ekler.
   Düğmeler şimdilik pasiftir; etkinleştirilince yalnızca bu dosya değişir. */
(function(){
  if(window.__atlasGiris)return;window.__atlasGiris=1;
  var q=new URLSearchParams(location.search);if(q.get('embed')==='1')return;
  if(/\/(panel|pentadbir|admin|yonetim|tedarikci|aricipaneli|tools|api)(\/|$)/i.test(location.pathname))return;
  var L={tr:{g:'Google ile giriş',a:'AtlasMail ile giriş',s:'Yakında',o:'veya'},en:{g:'Sign in with Google',a:'Sign in with AtlasMail',s:'Coming soon',o:'or'},ar:{g:'الدخول عبر Google',a:'الدخول عبر AtlasMail',s:'قريبًا',o:'أو'},ku:{g:'Bi Google têkeve',a:'Bi AtlasMail têkeve',s:'Nêzîk',o:'an'},es:{g:'Entrar con Google',a:'Entrar con AtlasMail',s:'Próximamente',o:'o'},ka:{g:'Google-ით შესვლა',a:'AtlasMail-ით შესვლა',s:'მალე',o:'ან'}};
  function lang(){var l=(document.documentElement.lang||'').slice(0,2).toLowerCase();try{var s=(localStorage.getItem('lang')||localStorage.getItem('av-lang')||localStorage.getItem('lng')||'').slice(0,2).toLowerCase();if(L[s])return s}catch(e){}return L[l]?l:'tr'}
  var HEX='polygon(25% 5%,75% 5%,100% 50%,75% 95%,25% 95%,0 50%)';
  function css(){if(document.getElementById('avGirisCss'))return;var s=document.createElement('style');s.id='avGirisCss';s.textContent='.av-giris{margin:14px 0 4px;display:grid;gap:8px}.av-giris .o{text-align:center;font-size:12px;opacity:.65}.av-giris button{display:flex;align-items:center;gap:10px;width:100%;padding:10px 14px;border-radius:12px;border:1px solid rgba(128,128,128,.4);background:transparent;color:inherit;font:inherit;font-size:14px;cursor:not-allowed;opacity:.7;text-align:start}.av-giris .hx{width:26px;height:26px;display:grid;place-items:center;background:#d4a83a;color:#1b1400;font-weight:700;font-size:13px;clip-path:'+HEX+';flex:none}.av-giris em{margin-inline-start:auto;font-style:normal;font-size:11px;padding:2px 8px;border-radius:999px;background:rgba(212,168,58,.2);color:#d4a83a}';document.head.appendChild(s)}
  function add(f){
    if(f.querySelector('.av-giris')||f.dataset.avGiris)return;
    var pw=f.querySelector('input[type=password]'),em=f.querySelector('input[type=email],input[name*=mail i],input[id*=mail i]');
    if(!pw||!em)return; f.dataset.avGiris=1;
    var t=L[lang()],d=document.createElement('div');d.className='av-giris';d.setAttribute('data-av-giris','1');
    d.innerHTML='<div class="o">'+t.o+'</div><button type="button" disabled aria-disabled="true"><span class="hx">G</span><span>'+t.g+'</span><em>'+t.s+'</em></button><button type="button" disabled aria-disabled="true"><span class="hx">A</span><span>'+t.a+'</span><em>'+t.s+'</em></button>';
    var sub=f.querySelector('button[type=submit],input[type=submit]');
    if(sub&&sub.parentNode===f)sub.insertAdjacentElement('afterend',d);else f.appendChild(d);
  }
  function scan(){css();document.querySelectorAll('form').forEach(add)}
  function go(){scan();new MutationObserver(function(){setTimeout(scan,0)}).observe(document.body,{childList:true,subtree:true})}
  if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
})();
