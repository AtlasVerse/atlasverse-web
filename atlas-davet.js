/* Atlas Davet + Erken erişim — ortak dosya. Kullanım: <script src="/atlas-davet.js" data-platform="ad" defer></script>
   Sayfada <div id="avErken"></div> varsa erken erişim (bekleme listesi) formu oraya konur. */
(function(){
  var sc = document.currentScript || document.querySelector('script[data-platform][src*="atlas-davet"]');
  var P = (sc && sc.getAttribute('data-platform') || '').toLowerCase();
  if(!/^[a-z0-9-]{2,40}$/.test(P)) return;
  var EN = (document.documentElement.lang || 'tr').slice(0,2) !== 'tr';
  var T = EN ? {
    btn:'🎁 Invite', title:'Who are you inviting?', rel:[["es","Partner"],["dost","Friend"],["aile","Family / relative"],["komsu","Neighbour / acquaintance"]],
    msg:{es:"I'm inviting you so we can enjoy this together:",dost:"I think you'll like this, so I'm inviting you:",aile:"I thought you'd like this, so I'm inviting you:",komsu:"I'm inviting you too:"},
    prep:'Preparing…', where:'Where do you want to send it?', wa:'WhatsApp', tg:'Telegram', em:'E-mail', cp:'Copy link', cpd:'Copied ✓', sub:'Invitation',
    sum:function(r){return '<b>Sent:</b> '+(r.sent||0)+' &nbsp;•&nbsp; <b>Joined:</b> '+(r.joined||0)+' &nbsp;•&nbsp; <b>Earned:</b> '+(r.points||0)+' '+(r.unit||'points');},
    blurb:'When the person you invite joins, you both earn <b>50 Atlas Points</b>.<br><b>7 invites within 30 days</b> (350 points) = 1 month, <b>20 invites within 90 days</b> (1000 points) = 3 months of free Pro membership. Points become usable once accounts open.',
    small:'Points have no cash value, cannot be transferred and are valid for 12 months from the date earned.', terms:'Points terms', chg:'Terms may change.',
    fTitle:'Early access', fText:'Leave your e-mail and be among the first when we open.', fPh:'name@email.com', fBtn:'Join early access',
    fOk:'You are on the list ✓', fOkPts:function(n,u){return 'You are on the list ✓ Thanks to the invitation you earned '+n+' '+u+'.';}, fBad:'Please enter a valid e-mail address.', fErr:'Could not save right now, please try again.',
    fSmall:'Your e-mail is only used to tell you when we open.', priv:'Privacy'
  } : {
    btn:'🎁 Davet Et', title:'Kimi davet ediyorsun?', rel:[["es","Eş / Partner"],["dost","Dost / Arkadaş"],["aile","Aile / Akraba"],["komsu","Komşu / Tanıdık"]],
    msg:{es:"Birlikte keyifle kullanalım diye seni davet ediyorum:",dost:"Dostum, bence bu hoşuna gidecek, seni davet ediyorum:",aile:"Ailece/akraba olarak beğeneceğinizi düşündüm, sizi de davet ediyorum:",komsu:"Komşum, seni de davet ediyorum:"},
    prep:'Hazırlanıyor…', where:'Nereden göndermek istersin?', wa:'WhatsApp', tg:'Telegram', em:'E-posta', cp:'Bağlantıyı Kopyala', cpd:'Kopyalandı ✓', sub:'Davet',
    sum:function(r){return '<b>Gönderdiğin:</b> '+(r.sent||0)+' &nbsp;•&nbsp; <b>Katılan:</b> '+(r.joined||0)+' &nbsp;•&nbsp; <b>Kazandığın:</b> '+(r.points||0)+' '+(r.unit||'puan');},
    blurb:'Davet ettiğin kişi katılınca ikiniz de <b>50 Atlas Puan</b> kazanırsınız.<br><b>30 gün içinde 7 davet</b> (350 puan) = 1 ay, <b>90 gün içinde 20 davet</b> (1000 puan) = 3 ay ücretsiz Pro üyelik. Puanlar hesaplar açılınca kullanıma geçer.',
    small:'Puanın nakit değeri yoktur, devredilemez, kazanıldığı tarihten itibaren 12 ay geçerlidir.', terms:'Puan şartları', chg:'Şartlar değişebilir.',
    fTitle:'Erken erişim', fText:'E-postanı bırak, açıldığında ilk haberi alanlardan ol.', fPh:'ornek@eposta.com', fBtn:'Erken erişime katıl',
    fOk:'Listeye eklendin ✓', fOkPts:function(n,u){return 'Listeye eklendin ✓ Davet sayesinde '+n+' '+u+' kazandın.';}, fBad:'Lütfen geçerli bir e-posta yaz.', fErr:'Şu an kaydedilemedi, biraz sonra tekrar dene.',
    fSmall:'E-postan yalnızca açılış haberi için kullanılır.', priv:'Gizlilik'
  };
  var SITE_BASE = (sc && sc.getAttribute('data-site')) || ('https://atlasverse.co.uk/' + P + '/');
  if(!/^https:\/\/[a-z0-9.\/-]+\/$/.test(SITE_BASE)) SITE_BASE = 'https://atlasverse.co.uk/' + P + '/';
  var SITE_URL = SITE_BASE + '?davet=';
  var ATLAS_URL = 'https://wnlskzjsyaxmgiakvwop.supabase.co/rest/v1/rpc/';
  var ATLAS_KEY = 'sb_publishable_tc_F3JEaRh2fmW4Ybj879g_Xet1thxA';
  function getRef(){
    var k='atlas_ref_'+P, r; try{ r=localStorage.getItem(k); }catch(e){}
    if(!r){ var ch='ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s=''; for(var i=0;i<8;i++) s+=ch[Math.floor(Math.random()*ch.length)]; r=s; try{ localStorage.setItem(k,r); }catch(e){} }
    return r;
  }
  async function rpc(fn,payload){
    try{
      var r = await fetch(ATLAS_URL+fn,{method:'POST',headers:{'Content-Type':'application/json',apikey:ATLAS_KEY,Authorization:'Bearer '+ATLAS_KEY},body:JSON.stringify(payload)});
      if(!r.ok) return null; return await r.json();
    }catch(e){ return null; }
  }
  async function emailRef(email){
    try{
      if(!(window.crypto && crypto.subtle)) return null;
      var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('atlas-davet|'+P+'|'+email));
      return 'e_'+Array.prototype.map.call(new Uint8Array(buf),function(x){return ('0'+x.toString(16)).slice(-2);}).join('').slice(0,24);
    }catch(e){ return null; }
  }
  window.atlasDavetConfirm = async function(email){
    var code=null; try{ code=localStorage.getItem('atlas_invite_code_'+P); }catch(e){}
    if(!code) return null;
    var ref = await emailRef(String(email||'').trim().toLowerCase()); if(!ref) return null;
    var res = await rpc('atlas_confirm_invite_signup',{p_invite_code:code,p_joined_platform:P,p_joined_ref:ref});
    if(res && res.ok){ try{ localStorage.removeItem('atlas_invite_code_'+P); }catch(e){} }
    return res;
  };

  /* ---- görünüm ---- */
  var css = document.createElement('style');
  css.textContent =
   '#atlasDavetBtn{position:fixed;left:8px;bottom:12px;z-index:999999;animation:atlasGez 24s ease-in-out infinite alternate;background:#1b1b1b;color:#fff;border:1px solid #444;border-radius:999px;padding:10px 16px;font:14px/1.2 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35)}'+
   '#atlasDavetSheet{position:fixed;inset:0;background:rgba(0,0,0,.45);display:none;align-items:flex-end;justify-content:center;z-index:2147483644}'+
   '#atlasDavetSheet.open{display:flex}'+
   '#atlasDavetCard{background:#fff;color:#111;width:100%;max-width:460px;border-radius:18px 18px 0 0;padding:18px;box-sizing:border-box;max-height:88vh;overflow:auto;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}'+
   '#atlasDavetCard h3{margin:0 0 12px;font-size:16px}'+
   '#atlasDavetCard .row{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:6px}'+
   '#atlasDavetCard button.opt{border:1px solid #ddd;background:#f7f7f7;border-radius:12px;padding:12px;font-size:14px;cursor:pointer;color:#111}'+
   '#atlasDavetCard button.chan{display:block;width:100%;text-align:left;border:none;background:#f1f1f1;border-radius:10px;padding:12px;margin-bottom:8px;font-size:14px;cursor:pointer;color:#111}'+
   '#atlasDavetClose{float:right;border:none;background:none;font-size:18px;cursor:pointer;color:#888}'+
   '@keyframes atlasGez{from{left:8px;transform:translateX(0)}to{left:calc(100% - 8px);transform:translateX(-100%)}}@media (prefers-reduced-motion:reduce){#atlasDavetBtn{animation:none!important}}#atlasDavetBtn:active{animation-play-state:paused}'+
   'html.davet-acik #atlasDavetBtn,html.davet-acik #av-wwu-btn{display:none!important}'+
   '#avErken{max-width:460px;margin:18px auto 0;text-align:left}'+
   '#avErken .bx{border:1px solid #2b3a5c;background:rgba(255,255,255,.04);border-radius:16px;padding:16px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:inherit}'+
   '#avErken h4{margin:0 0 4px;font-size:15px}#avErken p{margin:0 0 10px;font-size:13px;opacity:.85;line-height:1.5}'+
   '#avErken input{width:100%;box-sizing:border-box;padding:12px 14px;border-radius:12px;border:1px solid #888;background:#fff;color:#111;font-size:15px;margin-bottom:8px}'+
   '#avErken button{width:100%;padding:12px;border:none;border-radius:999px;background:#f0c75e;color:#0b1426;font-weight:800;font-size:15px;cursor:pointer}'+
   '#avErken button[disabled]{opacity:.6}#avErken .mini{font-size:11px;opacity:.7;margin-top:8px;line-height:1.5}#avErken .mini a{color:inherit}#avErkenMsg{font-size:13px;margin-top:8px;font-weight:700}';
  document.head.appendChild(css);

  var btn = document.createElement('button'); btn.id='atlasDavetBtn'; btn.type='button'; btn.textContent=T.btn;
  var sheet = document.createElement('div'); sheet.id='atlasDavetSheet';
  sheet.innerHTML = '<div id="atlasDavetCard"><button id="atlasDavetClose" type="button">✕</button><div id="atlasDavetBody"></div></div>';
  document.body.appendChild(btn); document.body.appendChild(sheet);
  var body = document.getElementById('atlasDavetBody');
  function openSheet(html){ body.innerHTML=html; sheet.classList.add('open'); document.documentElement.classList.add('davet-acik'); }
  function closeSheet(){ sheet.classList.remove('open'); document.documentElement.classList.remove('davet-acik'); }
  document.getElementById('atlasDavetClose').addEventListener('click',closeSheet);
  sheet.addEventListener('click',function(e){ if(e.target===sheet) closeSheet(); });

  async function loadSummary(){
    var r = await rpc('atlas_my_invite_summary',{p_platform:P,p_ref:getRef()});
    var el = document.getElementById('aSum'); if(!el||!r) return;
    var s = document.getElementById('aSumLine'); if(s) s.innerHTML = T.sum(r);
  }
  btn.addEventListener('click',function(){
    openSheet('<h3>'+T.title+'</h3>'+
      '<div id="aSum" style="font-size:13px;background:#f4f4f4;border:1px solid #ddd;border-radius:10px;padding:8px 10px;margin-bottom:10px;color:#333"><div id="aSumLine" style="margin-bottom:6px"></div>'+T.blurb+
      '<div style="font-size:11px;color:#777;margin-top:4px">'+T.small+' <a href="https://atlasverse.co.uk/puan-sartlari/" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">'+T.terms+'</a>. '+T.chg+'</div></div>'+
      '<div class="row">'+T.rel.map(function(r){return '<button class="opt" data-rt="'+r[0]+'">'+r[1]+'</button>';}).join('')+'</div>');
    Array.prototype.forEach.call(body.querySelectorAll('.opt'),function(b){ b.addEventListener('click',function(){ pick(b.dataset.rt); }); });
    loadSummary();
  });
  async function pick(rt){
    var ref=getRef(); openSheet('<h3>'+T.prep+'</h3>');
    var code = await rpc('atlas_create_invite',{p_source_platform:P,p_inviter_ref:ref,p_relation_type:rt});
    if(typeof code!=='string') code=ref;
    var url=SITE_URL+code, text=T.msg[rt]+' '+url;
    openSheet('<h3>'+T.where+'</h3><button class="chan" id="aWa">'+T.wa+'</button><button class="chan" id="aTg">'+T.tg+'</button><button class="chan" id="aEm">'+T.em+'</button><button class="chan" id="aCp">'+T.cp+'</button><textarea id="aTx" readonly style="display:none;width:100%;box-sizing:border-box;margin-top:6px;border:1px solid #ddd;border-radius:10px;padding:8px;font-size:13px" rows="3"></textarea>');
    document.getElementById('aWa').addEventListener('click',function(){ window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank','noopener'); closeSheet(); });
    document.getElementById('aTg').addEventListener('click',function(){ window.open('https://t.me/share/url?url='+encodeURIComponent(url)+'&text='+encodeURIComponent(T.msg[rt]),'_blank','noopener'); closeSheet(); });
    document.getElementById('aEm').addEventListener('click',function(){ closeSheet(); window.location.href='mailto:?subject='+encodeURIComponent(T.sub)+'&body='+encodeURIComponent(text); });
    document.getElementById('aCp').addEventListener('click',function(){
      var tx=document.getElementById('aTx');
      function manuel(){ tx.style.display='block'; tx.value=text; tx.focus(); tx.select(); }
      if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(function(){ closeSheet(); },manuel); } else manuel();
    });
  }
  (function(){
    var d=new URLSearchParams(location.search).get('davet');
    if(/^[A-Z2-9]{8}$/.test(d||'')){
      try{ localStorage.setItem('atlas_invite_code_'+P,d); }catch(e){}
      var k='atlas_invite_join_sent_'+P;
      try{ if(!localStorage.getItem(k)){ localStorage.setItem(k,'1'); rpc('atlas_record_invite_join',{p_invite_code:d,p_joined_platform:P,p_joined_ref:getRef()}); } }catch(e){}
    }
  })();

  /* ---- erken erişim formu ---- */
  var host = document.getElementById('avErken');
  if(host){
    host.innerHTML = '<div class="bx"><h4>'+T.fTitle+'</h4><p>'+T.fText+'</p>'+
      '<input id="avMail" type="email" inputmode="email" autocomplete="email" placeholder="'+T.fPh+'" maxlength="254">'+
      '<button id="avGo" type="button">'+T.fBtn+'</button><div id="avErkenMsg"></div>'+
      '<div class="mini">'+T.fSmall+' <a href="https://atlasverse.co.uk/gizlilik/" target="_blank" rel="noopener">'+T.priv+'</a></div></div>';
    var go=document.getElementById('avGo'), mail=document.getElementById('avMail'), msg=document.getElementById('avErkenMsg');
    go.addEventListener('click',async function(){
      var m=String(mail.value||'').trim().toLowerCase();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)||m.length>254){ msg.textContent=T.fBad; return; }
      go.disabled=true; msg.textContent='…';
      var ok = await rpc('join_waitlist',{p_platform:P,p_email:m,p_source:'sayfa',p_lang:EN?'en':'tr'});
      if(ok!==true){ go.disabled=false; msg.textContent=T.fErr; return; }
      var res=null; try{ res=await window.atlasDavetConfirm(m); }catch(e){}
      msg.textContent = (res&&res.ok&&res.points) ? T.fOkPts(res.points,res.unit||'Atlas Puan') : T.fOk;
      mail.value=''; mail.disabled=true; go.style.display='none';
    });
  }
})();

/* Alt düğmeleri tek sürüklenebilir şeritte toplayan ortak dosya (atlas-puan.js olmayan platformlar için) */
(function(){try{var cs=document.currentScript;var u=(cs&&cs.src)?cs.src.replace(/atlas-davet\.js(\?.*)?$/,"atlas-dock.js"):"https://atlasverse.co.uk/atlas-dock.js";
var q=new URLSearchParams(location.search);if(q.get("embed")==="1"||window.__atlasDock)return;var d=document.createElement("script");d.src=u;d.defer=true;document.head.appendChild(d)}catch(e){}})();
