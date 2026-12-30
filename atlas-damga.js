/* Atlas Damga: ortak zaman damgası istemcisi (OpenTimestamps / Bitcoin).
   Sadece SHA-256 parmak izi gönderilir; dosya ya da metin cihazdan çıkmaz.
   window.atlasDamga.request(sha256, kind, label?, platform?) -> {ok, code, status}
   window.atlasDamga.sha256(textOrArrayBuffer) -> hex
   window.atlasDamga.mountStatus(el, code) · mountLookup(el)   (durum kartı ve kod/parmak izi sorgusu)
   Damga önce "bekliyor" olur; Bitcoin onayı gelince (genelde birkaç saat) "onaylandı" olur. Onaydan önce "damgalandı" denmez. */
(function(){
  if(window.atlasDamga) return;
  var BASE='https://wnlskzjsyaxmgiakvwop.supabase.co/',KEY='sb_publishable_tc_F3JEaRh2fmW4Ybj879g_Xet1thxA';
  var L=function(){return (document.documentElement.lang||'tr').slice(0,2)!=='en'};
  var T=function(a,b){return L()?a:b};
  function rpc(fn,b){return fetch(BASE+'rest/v1/rpc/'+fn,{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+KEY},body:JSON.stringify(b)}).then(function(r){return r.ok?r.json():null}).catch(function(){return null})}
  function kick(code){try{return fetch(BASE+'functions/v1/atlas-stamp',{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY},body:JSON.stringify({code:code})}).catch(function(){})}catch(e){}}
  function b2b(s){var x=atob(s),u=new Uint8Array(x.length);for(var i=0;i<x.length;i++)u[i]=x.charCodeAt(i);return u}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  async function sha256(x){var buf=typeof x==='string'?new TextEncoder().encode(x):x;var h=await crypto.subtle.digest('SHA-256',buf);return Array.from(new Uint8Array(h)).map(function(b){return b.toString(16).padStart(2,'0')}).join('')}
  async function request(hash,kind,label,platform){
    var r=await rpc('atlas_stamp_request',{p_platform:platform||'atlasverse',p_kind:kind||'genel',p_sha256:hash,p_label:label||null});
    if(r&&r.ok&&r.code&&!r.existing||r&&r.ok&&r.status==='requested')kick(r.code);
    return r;
  }
  function css(){if(document.getElementById('avd-css'))return;var s=document.createElement('style');s.id='avd-css';
    s.textContent='.avd{border:1px solid var(--border,#2b3a5c);background:var(--surface-alt,#0f1a30);color:var(--text,#e8edf7);border-radius:14px;padding:14px;margin-top:12px;font:14px/1.5 system-ui,sans-serif}.avd b{display:block;margin-bottom:4px}.avd code{word-break:break-all;font-size:12px}.avd .st{display:inline-block;padding:2px 10px;border-radius:999px;font-weight:700;font-size:12px;margin-bottom:6px}.avd .st.p{background:#f0c75e33;color:#b8860b}.avd .st.c{background:#16a34a33;color:#15803d}.avd .st.r{background:#64748b33}.avd button{border:0;border-radius:999px;padding:9px 16px;margin:6px 6px 0 0;font:700 13px system-ui,sans-serif;cursor:pointer;background:var(--primary,#0f7a55);color:#fff}.avd input{width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--border,#2b3a5c);background:transparent;color:inherit;font:inherit;font-size:16px;margin-top:6px}.avd small{display:block;opacity:.75;margin-top:6px}';
    document.head.appendChild(s)}
  function mountStatus(el,code,hashInfo){
    css();var timer=null;
    function draw(r){
      if(!r||!r.ok){el.innerHTML='<div class="avd"><b>'+T('Kayıt bulunamadı','Record not found')+'</b></div>';return}
      var cls=r.status==='confirmed'?'c':r.status==='pending'?'p':'r';
      var txt=r.status==='confirmed'?T('Bitcoin onayı alındı ✓','Confirmed on Bitcoin ✓'):r.status==='pending'?T('Onay bekleniyor','Awaiting confirmation'):r.status==='failed'?T('Başarısız','Failed'):T('Sıraya alındı','Queued');
      var note=r.status==='confirmed'?T('Blok #'+r.block_height+' içinde. Makbuz (.ots) tamamlandı; orijinal dosyayla birlikte saklayın.','In block #'+r.block_height+'. The receipt (.ots) is complete; keep it with the original file.'):T('Makbuz hazır, Bitcoin onayı genelde birkaç saat sürer. Bu sayfayı sonra tekrar açıp kodunuzu girin.','The receipt is ready; Bitcoin confirmation usually takes a few hours. Come back later and enter your code.');
      el.innerHTML='<div class="avd"><span class="st '+cls+'">'+txt+'</span><b>'+T('Damga kodu','Stamp code')+': '+esc(r.code)+'</b><div>'+note+'</div><div style="margin-top:6px">SHA-256: <code>'+esc(r.sha256)+'</code></div><div class="dl"></div><small>'+T('Dosyanın kendisi bize gönderilmez, yalnızca parmak izi. Hukuki tescil değildir; zaman kanıtıdır.','Only the fingerprint is sent, never the file. This is evidence of time, not a legal registration.')+'</small></div>';
      if(r.ots_b64){var b=document.createElement('button');b.type='button';b.textContent=T('.ots makbuzunu indir','Download .ots receipt');b.onclick=function(){var bl=new Blob([b2b(r.ots_b64)],{type:'application/octet-stream'});var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='damga-'+r.code+'.ots';document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},500)};el.querySelector('.dl').appendChild(b)}
      if(r.status!=='confirmed'&&!timer)timer=setInterval(load,60000);
      if(r.status==='confirmed'&&timer){clearInterval(timer);timer=null}
    }
    function load(){rpc('atlas_stamp_public',{p_code:code}).then(draw)}
    el.innerHTML='<div class="avd">…</div>';load();
    if(hashInfo)kick(code);
  }
  function mountLookup(el){
    css();el.innerHTML='<div class="avd"><b>'+T('Damga sorgula','Look up a stamp')+'</b><input type="text" placeholder="'+T('Damga kodu (10 karakter) ya da SHA-256','Stamp code (10 chars) or SHA-256')+'" autocomplete="off"><button type="button">'+T('Sorgula','Look up')+'</button><div class="out"></div></div>';
    var inp=el.querySelector('input'),out=el.querySelector('.out');
    el.querySelector('button').onclick=async function(){
      var v=inp.value.trim();out.innerHTML='';
      if(/^[A-Za-z0-9]{10}$/.test(v)){mountStatus(out,v.toUpperCase());return}
      if(/^[0-9a-fA-F]{64}$/.test(v)){var r=await rpc('atlas_stamp_lookup',{p_sha256:v});
        if(!r||!r.length){out.innerHTML='<small>'+T('Bu parmak izi için kayıt yok.','No stamps for this fingerprint.')+'</small>';return}
        r.forEach(function(x){var d=document.createElement('div');out.appendChild(d);mountStatus(d,x.code)});return}
      out.innerHTML='<small>'+T('10 karakterlik kodu ya da 64 haneli SHA-256 değerini yazın.','Enter the 10-character code or the 64-hex SHA-256.')+'</small>';
    };
  }
  window.atlasDamga={request:request,sha256:sha256,mountStatus:mountStatus,mountLookup:mountLookup};
  /* Dorytimer sertifika kartı için kısayol */
  window.atlasDamgaCert=async function(hash,box){
    if(!box)return;css();box.innerHTML='<div class="avd">…</div>';
    var r=await request(hash,'dosya',null,'dorytimer');
    if(r&&r.ok){mountStatus(box,r.code,true)}else box.innerHTML='<div class="avd"><b>'+T('Damga isteği şu an gönderilemedi.','Stamp request could not be sent right now.')+'</b><small>'+T('Sertifikanız yine de oluştu; daha sonra tekrar deneyebilirsiniz.','Your certificate was still created; you can retry later.')+'</small></div>';
  };
  function auto(){var l=document.getElementById('avDamgaLookup');if(l)mountLookup(l)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',auto);else auto();
})();
