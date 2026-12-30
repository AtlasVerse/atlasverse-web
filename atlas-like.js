/* Atlas Canlı Beğeni: izleyici başına günde 2 beğeni hakkı. Gün, İstanbul saatiyle iki dilime bölünür:
   00:00–12:00 ve 12:00–24:00. Her dilimde 1 beğeni (oy kullandıktan sonra 24 saat beklenmez; dilim bitince hak yenilenir).
   Kullanım: <div id="av-like"></div><script src="https://atlasverse.co.uk/atlas-like.js" data-platform="talentube" data-stream="kanal" data-label="Yayını beğen" data-accent="#f0c75e" defer></script>
   Sunucu tarafı: atlas_live_like / atlas_live_like_status (yalnızca herkese açık anahtar). */
(function(){
  var CS=document.currentScript,D=(CS&&CS.dataset)||{};
  var P=/^[a-z0-9-]{2,40}$/.test(D.platform||'')?D.platform:null, S=/^[a-z0-9-]{1,60}$/.test(D.stream||'')?D.stream:'genel'; if(!P) return;
  var AC=/^#[0-9a-f]{3,8}$/i.test(D.accent||'')?D.accent:'#f0c75e', LABEL=D.label||null;
  var RPC='https://wnlskzjsyaxmgiakvwop.supabase.co/rest/v1/rpc/',KEY='sb_publishable_tc_F3JEaRh2fmW4Ybj879g_Xet1thxA';
  var tr=(document.documentElement.lang||'tr').slice(0,2)!=='en',T=function(a,b){return tr?a:b};
  function rpc(fn,b){return fetch(RPC+fn,{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+KEY},body:JSON.stringify(b)}).then(function(r){return r.ok?r.json():null}).catch(function(){return null})}
  function myRef(){var k='atlas_ref_'+P,r=null;try{r=localStorage.getItem(k)}catch(e){}if(!r){var ch='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';r='';for(var i=0;i<8;i++)r+=ch[Math.floor(Math.random()*ch.length)];try{localStorage.setItem(k,r)}catch(e){}}return r}
  var css=document.createElement('style');
  css.textContent='.avl{--a:'+AC+';display:flex;flex-direction:column;align-items:center;gap:6px;margin:14px auto;font:14px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#cfd7e8;text-align:center}.avl button{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--a);background:transparent;color:var(--a);border-radius:999px;padding:11px 22px;font:800 15px system-ui,sans-serif;cursor:pointer;transition:transform .12s,background .15s}.avl button:active{transform:scale(.96)}.avl button.on{background:var(--a);color:#101828}.avl button:disabled{opacity:.65;cursor:default}.avl .n{font-variant-numeric:tabular-nums}.avl .m{min-height:18px;font-size:12.5px;opacity:.85}.avl .e{color:#fca5a5}@keyframes avlp{50%{transform:scale(1.25)}}.avl .pop{animation:avlp .35s}';
  document.head.appendChild(css);
  function init(){
    var h=document.getElementById('av-like');if(!h){h=document.createElement('div');h.id='av-like';document.body.appendChild(h)}
    h.className='avl';
    h.innerHTML='<button type="button"><span class="ic">♡</span><span class="lb"></span><span class="n"></span></button><div class="m" role="status"></div>';
    var b=h.querySelector('button'),ic=h.querySelector('.ic'),lb=h.querySelector('.lb'),n=h.querySelector('.n'),m=h.querySelector('.m'),st=null;
    lb.textContent=LABEL||T('Beğen','Like');
    function hhmm(iso){try{return new Date(iso).toLocaleTimeString(tr?'tr-TR':'en-GB',{hour:'2-digit',minute:'2-digit'})}catch(e){return ''}}
    function paint(r,msg){
      if(!r||r.ok===false&&!r.total&&r.total!==0){ if(!st){m.className='m e';m.textContent=T('Şu an bağlanamadık.','Could not connect right now.');} return }
      if(typeof r.total!=='undefined'){st=r;n.textContent=r.total>0?String(r.total):''}
      var can=r.can_like!==false&&!(r.reason);
      b.disabled=!can;b.classList.toggle('on',!can);ic.textContent=can?'♡':'♥';
      if(msg){m.className='m';m.textContent=msg;return}
      var used=(st&&st.used_today)||0;
      m.className='m';
      m.textContent=can?T('Bugün '+used+'/2 beğeni hakkını kullandın.','You have used '+used+'/2 likes today.'):T('Bu dilimdeki beğenin kayıtlı ✓ Hak '+hhmm(st&&st.next_at||r.next_at)+' civarı yenilenir.','Your like for this period is saved ✓ Renews around '+hhmm(st&&st.next_at||r.next_at)+'.');
    }
    function load(){rpc('atlas_live_like_status',{p_platform:P,p_stream:S,p_ref:myRef()}).then(function(r){if(r&&r.ok)paint(r)})}
    b.onclick=function(){
      b.disabled=true;
      rpc('atlas_live_like',{p_platform:P,p_stream:S,p_ref:myRef()}).then(function(r){
        if(r&&r.ok){ic.classList.remove('pop');void ic.offsetWidth;ic.classList.add('pop');paint(r);return}
        if(r&&r.reason==='already_in_slot'){paint({total:st?st.total:0,can_like:false,used_today:st?st.used_today:1,next_at:r.next_at});return}
        if(r&&r.reason==='ip_cap'){m.className='m e';m.textContent=T('Bu ağdan bu dilim için sınıra ulaşıldı.','Limit reached for this network in this period.');b.disabled=false;return}
        m.className='m e';m.textContent=T('Şu an kaydedemedik, tekrar dene.','Could not save, try again.');b.disabled=false;
      });
    };
    h.insertAdjacentHTML('beforeend','<div class="m" style="opacity:.6">'+T('Günde 2 hak: 00:00–12:00 ve 12:00–24:00 (İstanbul saati). Her dilimde 1 beğeni.','2 likes a day: 00:00–12:00 and 12:00–24:00 (Istanbul time), one per period.')+'</div>');
    load();setInterval(load,25000);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
