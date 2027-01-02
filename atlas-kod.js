/* AtlasVerse · "Kodu gir" düğmesi (her platformda, alt şeritte). Oyundan ya da etkinlikten kazanılan kodu doğrular.
   Kod şifre yerine giriş yaptırmaz; yalnızca bu cihaza süreli üyelik hakkı tanımlar. Doğrulama sunucudadır (atlas_kod_kullan),
   kod tek kullanımlıktır, deneme sayısı sınırlıdır. Kayıt altına yalnızca rastgele cihaz numarası alınır; ad, e-posta, IP tutulmaz.
   Platform tarafı için: window.AtlasKod.aktif() -> {gun,bitis,tur} ya da null. */
(function(){
  if(window.__atlasKod) return; window.__atlasKod=1;
  var q=new URLSearchParams(location.search); if(q.get('embed')==='1') return;
  if(/\/(panel|pentadbir|admin|yonetim|tedarikci|aricipaneli|tools|api)(\/|$)/i.test(location.pathname)) return;
  var RPC='https://wnlskzjsyaxmgiakvwop.supabase.co/rest/v1/rpc/atlas_kod_kullan',KEY='sb_publishable_tc_F3JEaRh2fmW4Ybj879g_Xet1thxA';
  var sc=document.querySelector('script[data-platform]');
  var PL=String(window.AV_PLATFORM||(sc&&sc.getAttribute('data-platform'))||location.hostname.replace(/^www\./,'')).toLowerCase().replace(/[^a-z0-9._-]/g,'-').slice(0,39);
  if(!/^[a-z0-9][a-z0-9._-]{1,39}$/.test(PL)) PL='atlas';
  var LS='av-kod',LSC='av-kod-cihaz';
  var L={
   tr:{b:'Kod gir',t:'Kazandığın kodu gir',s:'Oyundan ya da etkinlikten aldığın kodu yapıştır.',ph:'Kodunu yapıştır',go:'Onayla',x:'Kapat',ok:function(n){return 'Kodun kabul edildi! '+n+' gün süreli üyelik hakkın tanımlandı.'},bad:'Kod geçersiz ya da daha önce kullanılmış.',many:'Çok fazla deneme. Biraz sonra tekrar dene.',err:'Bağlantı kurulamadı. Tekrar dene.',act:function(n){return 'Kod aktif · '+n+' gün kaldı'}},
   en:{b:'Enter code',t:'Enter the code you won',s:'Paste the code you got from the game or an event.',ph:'Paste your code',go:'Confirm',x:'Close',ok:function(n){return 'Code accepted! '+n+' days of timed membership added.'},bad:'The code is invalid or already used.',many:'Too many attempts. Try again later.',err:'Could not connect. Try again.',act:function(n){return 'Code active · '+n+' days left'}},
   ar:{b:'أدخل الرمز',t:'أدخل الرمز الذي ربحته',s:'الصق الرمز الذي حصلت عليه من اللعبة أو الفعالية.',ph:'الصق الرمز',go:'تأكيد',x:'إغلاق',ok:function(n){return 'تم قبول الرمز! تمت إضافة '+n+' يومًا من العضوية المؤقتة.'},bad:'الرمز غير صالح أو مستخدم من قبل.',many:'محاولات كثيرة. حاول لاحقًا.',err:'تعذّر الاتصال. حاول مرة أخرى.',act:function(n){return 'الرمز مفعّل · متبقّي '+n+' يومًا'}},
   ku:{b:'Kodê têkeve',t:'Koda ku te bi dest xist têkeve',s:'Koda ku ji lîstikê an bûyerê stendî pêve bike.',ph:'Kodê bixe',go:'Bipejirîne',x:'Bigire',ok:function(n){return 'Kod hat pejirandin! '+n+' rojên endametiya demkî hat zêdekirin.'},bad:'Kod nederbasdar e an berê hatiye bikaranîn.',many:'Hewldanên pir zêde. Piştî demekê dîsa biceribîne.',err:'Girêdan nehat çêkirin. Dîsa biceribîne.',act:function(n){return 'Kod çalak · '+n+' roj maye'}},
   es:{b:'Introducir código',t:'Introduce el código que ganaste',s:'Pega el código que obtuviste del juego o de un evento.',ph:'Pega tu código',go:'Confirmar',x:'Cerrar',ok:function(n){return '¡Código aceptado! Se añadieron '+n+' días de membresía temporal.'},bad:'El código no es válido o ya se usó.',many:'Demasiados intentos. Inténtalo más tarde.',err:'No se pudo conectar. Inténtalo de nuevo.',act:function(n){return 'Código activo · quedan '+n+' días'}},
   ka:{b:'კოდის შეყვანა',t:'შეიყვანე მოგებული კოდი',s:'ჩასვი კოდი, რომელიც თამაშიდან ან ღონისძიებიდან მიიღე.',ph:'ჩასვი კოდი',go:'დადასტურება',x:'დახურვა',ok:function(n){return 'კოდი მიღებულია! დაემატა '+n+' დღის დროებითი წევრობა.'},bad:'კოდი არასწორია ან უკვე გამოყენებულია.',many:'ძალიან ბევრი მცდელობა. სცადე მოგვიანებით.',err:'კავშირი ვერ დამყარდა. სცადე ხელახლა.',act:function(n){return 'კოდი აქტიურია · დარჩა '+n+' დღე'}}
  };
  function lang(){var l=(document.documentElement.lang||'tr').slice(0,2).toLowerCase();return L[l]?l:'tr'}
  function h(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function aktif(){try{var o=JSON.parse(localStorage.getItem(LS)||'null');if(o&&o.bitis>Date.now())return o}catch(e){}return null}
  function kalan(o){return Math.max(1,Math.ceil((o.bitis-Date.now())/86400000))}
  function cihaz(){var v=null;try{v=localStorage.getItem(LSC)}catch(e){}
    if(!v||!/^[A-Za-z0-9]{16,64}$/.test(v)){var a=new Uint8Array(16);(window.crypto||window.msCrypto).getRandomValues(a);v=Array.prototype.map.call(a,function(x){return('0'+x.toString(16)).slice(-2)}).join('');try{localStorage.setItem(LSC,v)}catch(e){}}
    return v}
  var HEXP='30,16 23,28.12 9,28.12 2,16 9,3.88 23,3.88';
  var HEX='<svg width="20" height="20" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true"><polygon points="'+HEXP+'"/></svg>';
  var btn=null,bg=null;
  function label(){var T=L[lang()],o=aktif();return o?T.act(kalan(o)):T.b}
  function makeBtn(){
    if(document.getElementById('atlasKodBtn')) return;
    btn=document.createElement('button');btn.type='button';btn.id='atlasKodBtn';
    btn.style.cssText='position:fixed;left:12px;bottom:64px;z-index:2147482000;display:inline-flex;align-items:center;gap:7px;border:1px solid #f0c75e;background:#0b1426;color:#f0c75e;border-radius:999px;padding:9px 14px;font:700 13px system-ui,-apple-system,Segoe UI,Roboto,sans-serif;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35)';
    btn.innerHTML=HEX+'<span></span>';btn.querySelector('span').textContent=label();
    btn.addEventListener('click',open);
    document.body.appendChild(btn);
  }
  function close(){if(bg){bg.remove();bg=null}document.removeEventListener('keydown',key)}
  function key(e){if(e.key==='Escape')close()}
  function open(){
    if(bg) return;
    var lg=lang(),T=L[lg];
    bg=document.createElement('div');bg.dir=lg==='ar'?'rtl':'ltr';
    bg.style.cssText='position:fixed;inset:0;z-index:2147483200;background:rgba(10,18,38,.55);display:flex;align-items:flex-end;justify-content:center';
    bg.innerHTML='<div role="dialog" aria-modal="true" aria-labelledby="avkod-t" style="position:relative;width:100%;max-width:520px;background:#fff;color:#12203a;border-radius:24px 24px 0 0;padding:26px 22px calc(24px + env(safe-area-inset-bottom));font:16px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;box-shadow:0 -10px 40px rgba(0,0,0,.25)">'+
      '<button type="button" data-x aria-label="'+h(T.x)+'" style="position:absolute;top:12px;'+(lg==='ar'?'left':'right')+':12px;width:38px;height:38px;border-radius:50%;border:0;background:#eef0f4;color:#12203a;font-size:18px;cursor:pointer">✕</button>'+
      '<div style="display:flex;align-items:center;gap:14px;margin:0 40px 14px 0"><svg width="54" height="54" viewBox="0 0 32 32" aria-hidden="true"><polygon points="'+HEXP+'" fill="#12304f" stroke="#c9a227" stroke-width="2" stroke-linejoin="round"/><text x="16" y="21" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="800" fill="#f0c75e">#</text></svg>'+
      '<div><h2 id="avkod-t" style="margin:0;font-size:21px;line-height:1.25;font-weight:800">'+h(T.t)+'</h2><p style="margin:4px 0 0;color:#56627c;font-size:14px">'+h(T.s)+'</p></div></div>'+
      '<input type="text" dir="ltr" maxlength="80" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="'+h(T.ph)+'" aria-label="'+h(T.ph)+'" style="width:100%;box-sizing:border-box;border:1.5px solid #cfd6e4;border-radius:12px;padding:13px 14px;font:600 16px ui-monospace,Menlo,Consolas,monospace;letter-spacing:.04em;text-transform:uppercase;color:#12203a;background:#f7f9fc">'+
      '<p data-m role="status" style="min-height:22px;margin:10px 2px 0;font-size:14px"></p>'+
      '<div style="display:flex;justify-content:flex-end;margin-top:8px"><button type="button" data-go disabled style="border:0;background:#12203a;color:#fff;border-radius:999px;padding:12px 28px;font:700 16px system-ui,sans-serif;cursor:pointer;opacity:.4">'+h(T.go)+'</button></div></div>';
    document.body.appendChild(bg);document.addEventListener('keydown',key);
    var inp=bg.querySelector('input'),go=bg.querySelector('[data-go]'),m=bg.querySelector('[data-m]');
    function norm(){return inp.value.toUpperCase().replace(/\s+/g,'')}
    function valid(){return /^[A-Z0-9][A-Z0-9-]{5,79}$/.test(norm())}
    function say(t,ok){m.textContent=t;m.style.color=ok?'#0f7a63':'#b3261e'}
    inp.addEventListener('input',function(){var v=valid();go.disabled=!v;go.style.opacity=v?1:.4;say('',true)});
    inp.addEventListener('keydown',function(e){if(e.key==='Enter'&&valid())go.click()});
    bg.addEventListener('click',function(e){if(e.target===bg||e.target.hasAttribute('data-x'))close()});
    go.addEventListener('click',function(){
      if(go.disabled)return;go.disabled=true;go.style.opacity=.4;say('…',true);
      var body={p_kod:norm(),p_platform:PL,p_cihaz:cihaz()};
      fetch(RPC,{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+KEY},body:JSON.stringify(body)})
       .then(function(r){return r.json()}).then(function(j){
         if(j&&j.ok){
           var bt=Date.parse(j.bitis)||(Date.now()+(j.gun||1)*86400000);
           try{localStorage.setItem(LS,JSON.stringify({bitis:bt,gun:j.gun,tur:j.tur}))}catch(e){}
           say(T.ok(j.gun),true);if(btn)btn.querySelector('span').textContent=label();
           try{window.dispatchEvent(new CustomEvent('atlaskod',{detail:aktif()}))}catch(e){}
           setTimeout(close,2600);
         }else{say(j&&j.hata==='cok_fazla'?T.many:T.bad,false);go.disabled=!valid();go.style.opacity=go.disabled?.4:1}
       }).catch(function(){say(T.err,false);go.disabled=!valid();go.style.opacity=go.disabled?.4:1});
    });
    setTimeout(function(){inp.focus()},50);
  }
  window.AtlasKod={version:1,platform:PL,aktif:aktif,ac:open};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',makeBtn);else makeBtn();
})();
