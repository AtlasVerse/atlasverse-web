/* AtlasVerse "Kaç puanım var?" — e-posta koduyla doğrulanmış üye girişi + puan defteri görünümü.
   Puanlar yalnızca doğrulanmış üyeye gösterilir. Henüz bağlanmamış kaynaklar "bağlantı hazırlanıyor" yazar (puan uydurulmaz). */
(function(){
  if(window.AtlasPuan) return;
  var RPC='https://wnlskzjsyaxmgiakvwop.supabase.co/rest/v1/rpc/',KEY='sb_publishable_tc_F3JEaRh2fmW4Ybj879g_Xet1thxA';
  var SK='atlas_uye_token';
  function L(){return (document.documentElement.lang||'tr').slice(0,2)==='en'?'en':'tr'}
  var T={tr:{btn:'Kaç puanım var?',title:'Puanların',mail:'E-posta adresin',send:'Kod gönder',code:'6 haneli kod',ok:'Giriş yap',
      sent:'Kod e-postana gönderildi (10 dakika geçerli).',bad:'Kod yanlış ya da süresi dolmuş.',mailBad:'Geçerli bir e-posta yaz.',many:'Çok sık denedin, biraz bekle.',day:'Bugünlük kod sınırı doldu, yarın tekrar dene.',
      note:'Puanlar yalnızca e-postana gelen kodla giriş yapınca görünür. Başkası senin puanlarını göremez.',
      tot:'Toplam puan',soon:'bağlantı hazırlanıyor',out:'Çıkış yap',close:'Kapat',
      src:{'atlasverse-begeni':'AtlasVerse beğenileri',novabank:'Nova Bank',novakasa:'NovaKasa',donedex:'Donedex',sosyal:'Sosyal medya hesapları'},
      foot:'Puanlar bilgi amaçlıdır; para değildir.'},
    en:{btn:'My points',title:'Your points',mail:'Your email address',send:'Send code',code:'6-digit code',ok:'Sign in',
      sent:'We sent a code to your email (valid for 10 minutes).',bad:'The code is wrong or has expired.',mailBad:'Enter a valid email address.',many:'Too many attempts, please wait a little.',day:'Today\u2019s code limit is reached, try again tomorrow.',
      note:'Points are shown only after you sign in with the code sent to your email. Nobody else can see your points.',
      tot:'Total points',soon:'connection being prepared',out:'Sign out',close:'Close',
      src:{'atlasverse-begeni':'AtlasVerse likes',novabank:'Nova Bank',novakasa:'NovaKasa',donedex:'Donedex',sosyal:'Social media accounts'},
      foot:'Points are for information only; they are not money.'}};
  function rpc(fn,b){return fetch(RPC+fn,{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+KEY},body:JSON.stringify(b)}).then(function(r){return r.ok?r.json():null}).catch(function(){return null})}
  function tok(){try{return localStorage.getItem(SK)||''}catch(e){return ''}}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  var HEX='<svg width="18" height="18" viewBox="0 0 32 32" aria-hidden="true"><polygon points="30,16 23,28.12 9,28.12 2,16 9,3.88 23,3.88" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="16" cy="16" r="3.2" fill="currentColor"/></svg>';
  var host,sheet,shade,mail='';
  function ensure(){
    if(sheet)return;
    shade=document.createElement('div');shade.style.cssText='display:none;position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.55)';
    sheet=document.createElement('div');sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');
    sheet.style.cssText='display:none;position:fixed;left:0;right:0;bottom:0;z-index:2147483001;max-height:80vh;overflow:auto;background:#101c36;color:#e8edf7;border-top:1px solid #2b3a5c;border-radius:20px 20px 0 0;padding:18px 16px calc(20px + env(safe-area-inset-bottom));font:15px/1.5 system-ui,sans-serif';
    shade.addEventListener('click',close);document.body.appendChild(shade);document.body.appendChild(sheet);
  }
  function open(){ensure();shade.style.display='block';sheet.style.display='block';draw()}
  function close(){if(!sheet)return;shade.style.display='none';sheet.style.display='none'}
  var CS='border:1px solid #f0c75e;background:transparent;color:#f0c75e;border-radius:999px;padding:11px 20px;font:700 15px system-ui,sans-serif;cursor:pointer;margin:6px 6px 0 0';
  var IS='width:100%;box-sizing:border-box;padding:12px 14px;border-radius:12px;border:1px solid #2b3a5c;background:#0b1426;color:#e8edf7;font:16px system-ui,sans-serif;margin:6px 0';
  function head(t){return '<div style="display:flex;justify-content:space-between;align-items:center"><b style="color:#f0c75e;font-size:16px">'+t.title+'</b><button type="button" id="apX" style="'+CS+';margin:0">'+t.close+'</button></div>'}
  function draw(msg){
    var t=T[L()],h=head(t);
    if(!tok()){
      h+='<p style="color:#93a0ba;font-size:13px">'+t.note+'</p>'+
        '<input id="apM" type="email" inputmode="email" autocomplete="email" maxlength="200" placeholder="'+t.mail+'" value="'+esc(mail)+'" style="'+IS+'">'+
        '<button type="button" id="apS" style="'+CS+'">'+t.send+'</button>'+
        '<input id="apC" inputmode="numeric" maxlength="6" placeholder="'+t.code+'" style="'+IS+'"><button type="button" id="apO" style="'+CS+'">'+t.ok+'</button>';
      if(msg)h+='<p id="apMsg" style="color:#5eead4;font-size:13px">'+msg+'</p>';
      sheet.innerHTML=h;wire();return;
    }
    sheet.innerHTML=h+'<p style="color:#93a0ba">…</p>';wire();
    rpc('atlas_puanlarim',{p_token:tok()}).then(function(r){
      if(!r||!r.ok){try{localStorage.removeItem(SK)}catch(e){}draw();return}
      var rows=(r.items||[]).map(function(it){var v=it.puan;return '<div style="display:flex;justify-content:space-between;gap:10px;padding:11px 0;border-bottom:1px solid #1d2b4a"><span>'+esc(t.src[it.kaynak]||it.kaynak)+'</span>'+(v==null?'<span style="color:#93a0ba;font-size:13px">'+t.soon+'</span>':'<b style="color:#5eead4">'+Number(v).toLocaleString(L()==='en'?'en-GB':'tr-TR')+'</b>')+'</div>'}).join('');
      sheet.innerHTML=head(t)+'<div style="margin-top:8px">'+rows+'</div><div style="display:flex;justify-content:space-between;padding:14px 0 4px;font-size:17px"><b>'+t.tot+'</b><b style="color:#f0c75e">'+Number(r.toplam||0).toLocaleString(L()==='en'?'en-GB':'tr-TR')+'</b></div><button type="button" id="apOut" style="'+CS+'">'+t.out+'</button><p style="color:#93a0ba;font-size:12px">'+t.foot+'</p>';wire();
    });
  }
  function wire(){
    var x=sheet.querySelector('#apX');if(x)x.onclick=close;
    var t=T[L()],s=sheet.querySelector('#apS'),o=sheet.querySelector('#apO'),out=sheet.querySelector('#apOut');
    if(s)s.onclick=function(){mail=(sheet.querySelector('#apM').value||'').trim();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)){draw(t.mailBad);return}
      rpc('atlas_uye_kod_iste',{p_email:mail,p_lang:L()}).then(function(r){draw(r&&r.ok?t.sent:(r&&r.hata==='cok_sik'?t.many:(r&&r.hata==='gunluk_sinir'?t.day:t.mailBad)))})};
    if(o)o.onclick=function(){mail=(sheet.querySelector('#apM').value||mail).trim();var c=(sheet.querySelector('#apC').value||'').trim();
      rpc('atlas_uye_dogrula',{p_email:mail,p_kod:c}).then(function(r){if(r&&r.ok){try{localStorage.setItem(SK,r.token)}catch(e){}draw()}else draw(t.bad)})};
    if(out)out.onclick=function(){var k=tok();try{localStorage.removeItem(SK)}catch(e){}rpc('atlas_uye_cikis',{p_token:k});draw()};
  }
  function fab(){
    if(document.querySelector('[data-atlas-puan-fab]'))return;
    var b=document.createElement('button');b.type='button';b.setAttribute('data-atlas-puan-fab','1');b.setAttribute('aria-label',T[L()].btn);
    b.style.cssText='position:fixed;right:12px;bottom:12px;z-index:2147482000;display:inline-flex;align-items:center;gap:7px;border:1px solid #f0c75e;background:#0b1426;color:#f0c75e;border-radius:999px;padding:9px 14px;font:700 13px system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35)';
    function lab(){b.innerHTML=HEX+'<span>'+T[L()].btn+'</span>'}lab();
    b.onclick=open;document.body.appendChild(b);
    new MutationObserver(lab).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }
  window.AtlasPuan={open:open,close:close,token:tok};
  var q=new URLSearchParams(location.search);
  function go(){if(q.get('embed')==='1')return;fab()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
