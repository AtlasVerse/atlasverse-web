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
      foot:'Puanlar bilgi amaçlıdır; para değildir.',
      lnk:'Puan bağlantısı ekle',lnkNote:'Puan bilgini görebilmemiz için profil bağlantını kendi rızanla ekle. İstediğin zaman kaldırabilirsin. Parola ya da giriş bilgisi istenmez.',url:'Profil bağlantın (https://…)',
      riza:'Bu bağlantıdaki herkese açık puan bilgisinin AtlasVerse tarafından okunmasını kabul ediyorum.',add:'Bağlantıyı ekle',del:'Kaldır',
      st:{dogrulama_bekliyor:'doğrulama bekliyor',dogrulandi:'doğrulandı'},codeHint:'Profil açıklamana şu kodu yaz:',autoSoon:'Otomatik doğrulama hazırlanıyor; kod saklı kalır.',
      e:{riza:'Devam etmek için rıza kutusunu işaretle.',url:'Geçerli bir https:// bağlantısı yaz.',alan_adi:'Bu bağlantı seçtiğin kaynağa ait görünmüyor.',cok:'En fazla 10 bağlantı ekleyebilirsin.',oturum:'Oturum süresi dolmuş, yeniden giriş yap.',kaynak:'Kaynak seç.'},ok2:'Bağlantı eklendi.'},
    en:{btn:'My points',title:'Your points',mail:'Your email address',send:'Send code',code:'6-digit code',ok:'Sign in',
      sent:'We sent a code to your email (valid for 10 minutes).',bad:'The code is wrong or has expired.',mailBad:'Enter a valid email address.',many:'Too many attempts, please wait a little.',day:'Today\u2019s code limit is reached, try again tomorrow.',
      note:'Points are shown only after you sign in with the code sent to your email. Nobody else can see your points.',
      tot:'Total points',soon:'connection being prepared',out:'Sign out',close:'Close',
      src:{'atlasverse-begeni':'AtlasVerse likes',novabank:'Nova Bank',novakasa:'NovaKasa',donedex:'Donedex',sosyal:'Social media accounts'},
      foot:'Points are for information only; they are not money.',
      lnk:'Add a points link',lnkNote:'To let us see your points, add your profile link with your own consent. You can remove it at any time. No password or login details are asked.',url:'Your profile link (https://…)',
      riza:'I agree that the public points information at this link may be read by AtlasVerse.',add:'Add link',del:'Remove',
      st:{dogrulama_bekliyor:'awaiting verification',dogrulandi:'verified'},codeHint:'Write this code in your profile description:',autoSoon:'Automatic verification is being prepared; the code stays valid.',
      e:{riza:'Tick the consent box to continue.',url:'Enter a valid https:// link.',alan_adi:'This link does not look like it belongs to the chosen source.',cok:'You can add at most 10 links.',oturum:'Your session expired, please sign in again.',kaynak:'Choose a source.'},ok2:'Link added.'}};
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
  var SRC=['novabank','novakasa','donedex','sosyal'],pick='sosyal';
  function linkUI(t,bg,msg){
    var h='<div style="margin-top:14px;border-top:1px solid #1d2b4a;padding-top:12px"><b style="color:#f0c75e">'+t.lnk+'</b><p style="color:#93a0ba;font-size:13px;margin:6px 0">'+t.lnkNote+'</p><div>';
    SRC.forEach(function(k){h+='<button type="button" data-src="'+k+'" aria-pressed="'+(pick===k)+'" style="'+CS+';padding:7px 14px;font-size:13px;'+(pick===k?'background:#f0c75e;color:#0b1426':'')+'">'+esc(t.src[k])+'</button>'});
    h+='</div><input id="apU" inputmode="url" maxlength="300" placeholder="'+t.url+'" style="'+IS+'">'+
       '<label style="display:flex;gap:8px;align-items:flex-start;font-size:13px;color:#cfd7e8;margin:6px 0"><input type="checkbox" id="apR" style="margin-top:3px"><span>'+t.riza+'</span></label>'+
       '<button type="button" id="apA" style="'+CS+'">'+t.add+'</button>';
    if(msg)h+='<p style="color:#5eead4;font-size:13px">'+msg+'</p>';
    bg.forEach(function(b){h+='<div style="margin-top:10px;padding:10px;border:1px solid #1d2b4a;border-radius:12px;font-size:13px"><b>'+esc(t.src[b.kaynak]||b.kaynak)+'</b> · <span style="color:#93a0ba">'+esc(t.st[b.durum]||b.durum)+'</span><br><span style="word-break:break-all;color:#93a0ba">'+esc(b.url)+'</span><br>'+t.codeHint+' <b style="color:#f0c75e">'+esc(b.kod)+'</b><br><span style="color:#93a0ba">'+t.autoSoon+'</span><br><button type="button" data-del="'+esc(b.id)+'" style="'+CS+';padding:6px 12px;font-size:12px">'+t.del+'</button></div>'});
    return h+'</div>';
  }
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
      sheet.innerHTML=head(t)+'<div style="margin-top:8px">'+rows+'</div><div style="display:flex;justify-content:space-between;padding:14px 0 4px;font-size:17px"><b>'+t.tot+'</b><b style="color:#f0c75e">'+Number(r.toplam||0).toLocaleString(L()==='en'?'en-GB':'tr-TR')+'</b></div>'+linkUI(t,r.baglantilar||[],msg)+'<button type="button" id="apOut" style="'+CS+'">'+t.out+'</button><p style="color:#93a0ba;font-size:12px">'+t.foot+'</p>';wire();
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
    sheet.querySelectorAll('[data-src]').forEach(function(b){b.onclick=function(){pick=b.getAttribute('data-src');var u=(sheet.querySelector('#apU')||{}).value;draw();var el=sheet.querySelector('#apU');if(el&&u)el.value=u}});
    var ad=sheet.querySelector('#apA');if(ad)ad.onclick=function(){
      var u=(sheet.querySelector('#apU').value||'').trim(),rz=sheet.querySelector('#apR').checked;
      rpc('atlas_baglanti_ekle',{p_token:tok(),p_kaynak:pick,p_url:u,p_riza:rz}).then(function(r){draw(r&&r.ok?t.ok2:(t.e[(r&&r.hata)||'url']||t.e.url))})};
    sheet.querySelectorAll('[data-del]').forEach(function(b){b.onclick=function(){rpc('atlas_baglanti_sil',{p_token:tok(),p_id:b.getAttribute('data-del')}).then(function(){draw()})}});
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

/* Alt düğmeleri tek kaydırılabilir şeritte toplayan ortak dosya */
(function(){try{var cs=document.currentScript;var u=(cs&&cs.src)?cs.src.replace(/atlas-puan\.js(\?.*)?$/,'atlas-dock.js'):'https://atlasverse.co.uk/atlas-dock.js';
var q=new URLSearchParams(location.search);if(q.get('embed')==='1'||window.__atlasDock)return;var d=document.createElement('script');d.src=u;d.defer=true;document.head.appendChild(d)}catch(e){}})();
