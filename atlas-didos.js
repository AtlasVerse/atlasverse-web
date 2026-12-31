/* DiDoS (DORYDOS koruma katmanı, minyatür): yığılmada siteyi ayakta tutan küçük kalkan.
   AtlasDiDoS.fetch(url, opts, {key, max, window}) -> fetch gibi çalışır; ama
     1) tarayıcıda aşırı istekleri kısar, 2) sunucu hata verirse sigorta açar (kısa süre denemeyi bırakır), 3) yeniden denemede bekleme süresini uzatır.
   AtlasDiDoS.hit(key,max,windowSec) -> Atlas sunucu sayacı {ok, kalan}. Gerçek DDoS koruması Cloudflare katmanıdır; bu bir minyatürdür. */
(function(){
  if(window.AtlasDiDoS) return;
  var RPC='https://wnlskzjsyaxmgiakvwop.supabase.co/rest/v1/rpc/',KEY='sb_publishable_tc_F3JEaRh2fmW4Ybj879g_Xet1thxA';
  var bucket={},breaker={until:0,fails:0};
  function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
  function local(key,max,win){var n=Date.now(),b=bucket[key]||(bucket[key]=[]);while(b.length&&n-b[0]>win*1000)b.shift();if(b.length>=max)return false;b.push(n);return true}
  var D={
    hit:function(key,max,win){return fetch(RPC+'atlas_didos_hit',{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+KEY},body:JSON.stringify({p_key:key,p_max:max||30,p_window:win||60})}).then(function(r){return r.ok?r.json():{ok:true}}).catch(function(){return {ok:true}})},
    fetch:function(url,opts,o){o=o||{};var key=o.key||'genel',max=o.max||20,win=o.window||10;
      if(Date.now()<breaker.until)return Promise.reject(new Error('didos:sigorta-acik'));
      if(!local(key,max,win))return Promise.reject(new Error('didos:cok-sik-istek'));
      var tries=0;
      function go(){return fetch(url,opts).then(function(r){if(r.status>=500||r.status===429)throw new Error('http '+r.status);breaker.fails=0;return r}).catch(function(e){
        breaker.fails++;if(breaker.fails>=5){breaker.until=Date.now()+30000;breaker.fails=0;throw e}
        if(++tries>2)throw e;return sleep(400*Math.pow(2,tries)+Math.random()*300).then(go)})}
      return go()},
    durum:function(){return fetch(RPC+'atlas_didos_durum',{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+KEY},body:'{}'}).then(function(r){return r.ok?r.json():null}).catch(function(){return null})}
  };
  window.AtlasDiDoS=D;
})();
