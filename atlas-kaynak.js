/* AtlasVerse · "Bizi nereden duydun?" anketi (her platformda kendi adıyla, bir kez sorulur).
   Yalnızca seçilen kaynaklar ve isteğe bağlı kısa bir "diğer" notu kaydedilir; ad, e-posta, IP ya da cihaz bilgisi kaydedilmez.
   Kapatınca ya da atlayınca aynı tarayıcıda bir daha sorulmaz.
   Elle ad vermek için: <script>window.AV_KAYNAK_AD="Platform Adı"</script> (betikten önce).  Denemek için adrese ?kaynak=1 ekle. */
(function(){
  if(window.AtlasKaynak||window.top!==window) return;
  var REG={"N":{"7renkmont":"7RENKMONT","aefre":"AEFRE","allasalla":"AllaSalla","app4sale":"App4Sale","appliked":"Appliked","atlascall":"AtlasCall","auctora":"AUCTORA","balbaari":"Balbaari","balbaraka":"BalBaraka","bellawallet":"Bellawallet","besttellerim":"Besttellerim","bestele":"Bestele","bijuteria":"Bijuteria","carpetabla":"Carpetabla","carpetoyatatlas":"Carpetoyatatlas","casanovagift":"CasanovaGift","danakoyun":"DanaKoyun","digitalia":"DigitaliaGroup","dorydat":"DORYDAT","dorydomain":"Dorydomain","dorytimer":"Dorytimer","drpayer":"DrPayer","duruzihin":"DuruZihin","esharp":"ESHARP.ING","figolive":"FIGOLIVE","geminisay":"Gemini Say","gemininsesi":"GemininSesi","geminiyolla":"Geminiyolla","goldenarius":"Goldenarius","huaway":"Huaway","imamgil":"İmamgil","imecetreni":"İmece Treni","kaynanator":"KAYNANATOR","kuruyemish":"Kuruyemish","letsbefine":"Letsbefine","letsbefit":"Let's Be Fit","letsgoto":"LetsGoTo","likestore":"Likestore","metaatlas":"MetaAtlas","moneybella":"Moneybella","mostorbit":"MostOrbit","notedreams":"Notedreams","notyetz":"NOTYETZ","novakasa":"NovaKasa","orosbook":"OrosBook","orosburcu":"OROS Burcu","oturbetul":"Oturbetul","petsev":"Petsev","pussycat":"Pussycat","silkistania":"Silkistania","ssicore":"SSiCORE","talentology":"Talentology","talentube":"TALENTUBE","tenzilat":"Tenzilat","thefilmislam":"TheFilmİslam","thefilmistan":"TheFilmİstan","topliked":"Topliked","treniyakala":"TreniYakala","turshucu":"Turşucu","vetsev":"Vetsev","volumevid":"Volumevid","yakalatreni":"Yakalatreni","yemekash":"Yemekash","yemekemek":"Yemekemek","yesmusix":"Yesmusix","zahireci":"Zahireci"},"H":{"digitaliagroup.uk":"digitalia","talentology.app":"talentology","treniyakala.com":"treniyakala","7renkmont.com":"7renkmont","figolive.com":"figolive","balbaraka.com":"balbaraka","letsbefine.com":"letsbefine","letsbefit.app":"letsbefit","duruzihin.com":"duruzihin","notedreams.com":"notedreams","dorytimer.com":"dorytimer","dorydomain.com":"dorydomain","danakoyun.com":"danakoyun","bestele.com":"bestele","yesmusix.com":"yesmusix","bijuteria.vip":"bijuteria","notyetz.com":"notyetz","imamgil.com":"imamgil","letsgoto.travel":"letsgoto","dorydat.com":"dorydat","goldenarius.com":"goldenarius","yakalatreni.com":"yakalatreni","besttellerim.com":"besttellerim","bellawallet.app":"bellawallet","moneybella.com":"moneybella","pussycat.ing":"pussycat","tenzilat.ing":"tenzilat","carpetabla.co.uk":"carpetabla","casanovagift.com":"casanovagift","app4sale.app":"app4sale","silkistania.atlasverse.co.uk":"silkistania","kuruyemish.com":"kuruyemish","thefilmistan.com":"thefilmistan","turshucu.com":"turshucu","appliked.com":"appliked","mostorbit.com":"mostorbit","volumevid.com":"volumevid","vetsev.com":"vetsev","petsev.app":"petsev","esharp.ing":"esharp","talentube.app":"talentube","gemininsesi.com":"gemininsesi","geminisay.com":"geminisay","geminiyolla.com":"geminiyolla","drpayer.com":"drpayer","orosbook.com":"orosbook","orosburcu.com":"orosburcu","carpetoyatatlas.com":"carpetoyatatlas","imecetreni.com":"imecetreni","likestore.app":"likestore","zahireci.ing":"zahireci","yemekash.com":"yemekash","topliked.com":"topliked","huaway.com":"huaway","thefilmislam.com":"thefilmislam","talentube.com":"talentube","talentube.tv":"talentube","talentology.com":"talentology","allasalla.app":"allasalla"}};
  var RPC='https://wnlskzjsyaxmgiakvwop.supabase.co/rest/v1/rpc/atlas_kaynak_kaydet',KEY='sb_publishable_tc_F3JEaRh2fmW4Ybj879g_Xet1thxA';
  var loc=location,host=loc.hostname.replace(/^www\./,''),seg=(loc.pathname.split('/')[1]||'').toLowerCase();
  var id=REG.H[host];
  if(!id){var sub=host.split('.atlasverse.co.uk')[0];if(sub!==host&&REG.N[sub])id=sub}
  if(!id&&/(^|\.)atlasverse\.co\.uk$/.test(host)){id=REG.N[seg]?seg:(seg===''||seg==='index.html'?'atlasverse':'')}
  if(!id&&REG.N[seg])id=seg;
  var name=window.AV_KAYNAK_AD||(id==='atlasverse'?'AtlasVerse':REG.N[id]);
  if(!name||!id) return;
  if(/\/(panel|pentadbir|yonetim|tedarikci|aricipaneli|olcu|belediye|tools|api)(\/|$)/i.test(loc.pathname)) return;
  var KEYLS='av-kaynak:'+id,force=/[?&]kaynak=1/.test(loc.search);
  try{if(!force&&localStorage.getItem(KEYLS))return}catch(e){}
  var O=[['ai','✦'],['blog','✎'],['facebook','f'],['linkedin','in'],['tiktok','♪'],['podcast','◉'],['instagram','◎'],['inceleme','★'],['arkadas','☺'],['google','⌕'],['youtube','▶'],['etkinlik','▦'],['whatsapp','✆'],['pl_atlasverse','A'],['pl_thefilmistan','F'],['pl_talentube','T'],['pl_danakoyun','D'],['pl_allasalla','A'],['pl_app4sale','4'],['pl_talentology','T'],['pl_treniyakala','T'],['pl_duruzihin','Z'],['diger','…']];
  var BR={pl_atlasverse:'AtlasVerse',pl_thefilmistan:'TheFilmİstan',pl_talentube:'Talentube.Live',pl_danakoyun:'DanaKoyun',pl_allasalla:'AllaSalla.app',pl_app4sale:'App4Sale',pl_talentology:'Talentology',pl_treniyakala:'TreniYakala',pl_duruzihin:'DuruZihin'};
  var HIDE={};HIDE['pl_'+id]=1;if(id==='thefilmistan')HIDE.pl_talentube=1;
  O=O.filter(function(o){return !HIDE[o[0]]});
  var L={
   tr:{t:function(n){return n+' hakkında nereden duydun?'},s:'Uygun olanların hepsini seç.',skip:'Atla',go:'Devam',ph:'Kısaca yaz…',th:'Teşekkürler!',x:'Kapat',o:{ai:'Yapay zekâ asistanı',blog:'Blog',facebook:'Facebook',linkedin:'LinkedIn',tiktok:'TikTok',podcast:'Podcast',instagram:'Instagram',inceleme:'İnceleme sitesi',arkadas:'Arkadaş veya iş arkadaşı',google:'Google araması',youtube:'YouTube',etkinlik:'Etkinlik',whatsapp:'WhatsApp',diger:'Diğer'}},
   en:{t:function(n){return 'How did you hear about '+n+'?'},s:'Select all that apply.',skip:'Skip',go:'Continue',ph:'Write briefly…',th:'Thank you!',x:'Close',o:{ai:'AI assistant',blog:'Blog',facebook:'Facebook',linkedin:'LinkedIn',tiktok:'TikTok',podcast:'Podcast',instagram:'Instagram',inceleme:'Review site',arkadas:'Friend or colleague',google:'Google Search',youtube:'YouTube',etkinlik:'Event',whatsapp:'WhatsApp',diger:'Other'}},
   ar:{t:function(n){return 'كيف سمعت عن '+n+'؟'},s:'اختر كل ما ينطبق.',skip:'تخطي',go:'متابعة',ph:'اكتب باختصار…',th:'شكرًا لك!',x:'إغلاق',o:{ai:'مساعد ذكاء اصطناعي',blog:'مدونة',facebook:'Facebook',linkedin:'LinkedIn',tiktok:'TikTok',podcast:'بودكاست',instagram:'Instagram',inceleme:'موقع مراجعات',arkadas:'صديق أو زميل',google:'بحث Google',youtube:'YouTube',etkinlik:'فعالية',whatsapp:'WhatsApp',diger:'أخرى'}},
   ku:{t:function(n){return 'Te çawa derbarê '+n+' de bihîst?'},s:'Hemûyên guncaw hilbijêre.',skip:'Derbas bike',go:'Berdewam',ph:'Kurt binivîse…',th:'Spas!',x:'Bigire',o:{ai:'Alîkarê AI',blog:'Blog',facebook:'Facebook',linkedin:'LinkedIn',tiktok:'TikTok',podcast:'Podcast',instagram:'Instagram',inceleme:'Malpera nirxandinê',arkadas:'Heval an hevkar',google:'Lêgerîna Google',youtube:'YouTube',etkinlik:'Bûyer',whatsapp:'WhatsApp',diger:'Yên din'}},
   es:{t:function(n){return '¿Cómo te enteraste de '+n+'?'},s:'Selecciona todo lo que corresponda.',skip:'Omitir',go:'Continuar',ph:'Escribe brevemente…',th:'¡Gracias!',x:'Cerrar',o:{ai:'Asistente de IA',blog:'Blog',facebook:'Facebook',linkedin:'LinkedIn',tiktok:'TikTok',podcast:'Podcast',instagram:'Instagram',inceleme:'Sitio de reseñas',arkadas:'Amigo o colega',google:'Búsqueda en Google',youtube:'YouTube',etkinlik:'Evento',whatsapp:'WhatsApp',diger:'Otro'}},
   ka:{t:function(n){return 'საიდან გაიგე '+n+'-ის შესახებ?'},s:'აირჩიე ყველა შესაბამისი.',skip:'გამოტოვება',go:'გაგრძელება',ph:'დაწერე მოკლედ…',th:'მადლობა!',x:'დახურვა',o:{ai:'AI ასისტენტი',blog:'ბლოგი',facebook:'Facebook',linkedin:'LinkedIn',tiktok:'TikTok',podcast:'პოდკასტი',instagram:'Instagram',inceleme:'მიმოხილვის საიტი',arkadas:'მეგობარი ან კოლეგა',google:'Google ძიება',youtube:'YouTube',etkinlik:'ღონისძიება',whatsapp:'WhatsApp',diger:'სხვა'}}
  };
  function modalAcik(){var n=document.querySelectorAll('[role=dialog][aria-modal=true]');for(var i=0;i<n.length;i++){var e=n[i];if(e.closest&&e.closest('[aria-hidden=true],[hidden]'))continue;var r=e.getBoundingClientRect(),c=getComputedStyle(e);if(c.display==='none'||c.visibility==='hidden'||+c.opacity===0||r.width<2||r.height<2)continue;if(r.bottom<=0||r.top>=innerHeight||r.right<=0||r.left>=innerWidth)continue;return true}return false}
  function lang(){var l=(document.documentElement.lang||'tr').slice(0,2).toLowerCase();return L[l]?l:'tr'}
  var HEX='<svg class="avk-h" viewBox="0 0 32 32" aria-hidden="true"><polygon points="30,16 23,28.12 9,28.12 2,16 9,3.88 23,3.88"/></svg>';
  var ART='<svg viewBox="0 0 260 300" aria-hidden="true"><g fill="none" stroke-width="2.2" stroke-linejoin="round"><polygon points="130,22 190,56 190,124 130,158 70,124 70,56" stroke="#0f7a63" fill="#d7efe7"/><polygon points="190,104 236,130 236,182 190,208 144,182 144,130" stroke="#c9a227" fill="#fbf0c9"/><polygon points="90,150 136,176 136,228 90,254 44,228 44,176" stroke="#12304f" fill="#dfe8f2"/><polygon points="176,196 206,213 206,247 176,264 146,247 146,213" stroke="#0f7a63" fill="#0f7a63"/></g><circle cx="130" cy="90" r="16" fill="#12304f"/><circle cx="64" cy="70" r="5" fill="#c9a227"/><circle cx="222" cy="86" r="4" fill="#0f7a63"/><path d="M40 284h180" stroke="#12304f" stroke-width="2" stroke-linecap="round"/></svg>';
  var css='.avk-bg{position:fixed;inset:0;z-index:2147482900;background:rgba(10,18,38,.55);display:flex;align-items:flex-end;justify-content:center;animation:avkf .2s ease}@keyframes avkf{from{opacity:0}to{opacity:1}}'+
   '.avk{position:relative;width:100%;max-width:760px;max-height:92vh;overflow:auto;background:#fff;color:#12203a;border-radius:24px 24px 0 0;padding:26px 22px 22px;font:16px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;display:flex;gap:18px;box-shadow:0 -10px 40px rgba(0,0,0,.25)}'+
   '.avk-m{flex:1;min-width:0}.avk h2{margin:0 36px 6px 0;font-size:22px;line-height:1.25;font-weight:800;color:#12203a}[dir=rtl] .avk h2{margin:0 0 6px 36px}.avk-sub{color:#56627c;font-size:14px;margin:0 0 16px}'+
   '.avk-c{display:flex;flex-wrap:wrap;gap:9px}.avk-c button{display:inline-flex;align-items:center;gap:8px;border:1.5px solid #cfd6e4;background:#fff;color:#12203a;border-radius:999px;padding:8px 14px 8px 8px;font:600 15px system-ui,sans-serif;cursor:pointer;transition:background .15s,border-color .15s}'+
   '.avk-c button:hover{border-color:#12304f}.avk-c button[aria-pressed=true]{background:#12304f;border-color:#12304f;color:#fff}.avk-c button[aria-pressed=true] .avk-h polygon{fill:#c9a227;stroke:#c9a227}'+
   '.avk-i{position:relative;width:30px;height:30px;display:inline-flex;align-items:center;justify-content:center;font:800 13px system-ui,sans-serif;color:#12304f;flex:none}.avk-i .avk-h{position:absolute;inset:0;width:100%;height:100%}.avk-h polygon{fill:#eef2f8;stroke:#c9a227;stroke-width:2;stroke-linejoin:round}.avk-i span{position:relative}'+
   '.avk-c button[aria-pressed=true] .avk-i{color:#12203a}'+
   '.avk input{width:100%;margin-top:12px;border:1.5px solid #cfd6e4;border-radius:12px;padding:11px 13px;font:16px system-ui,sans-serif;color:#12203a;background:#f7f9fc}.avk input:focus{outline:2px solid #c9a227;border-color:#c9a227}'+
   '.avk-f{display:flex;justify-content:flex-end;align-items:center;gap:14px;margin-top:20px}.avk-f .sk{border:0;background:none;color:#56627c;font:600 15px system-ui,sans-serif;cursor:pointer;padding:10px}'+
   '.avk-f .go{border:0;background:#12203a;color:#fff;border-radius:999px;padding:12px 26px;font:700 16px system-ui,sans-serif;cursor:pointer}.avk-f .go[disabled]{opacity:.35;cursor:default}'+
   '.avk-x{position:absolute;right:12px;top:12px;width:38px;height:38px;border-radius:50%;border:0;background:#eef0f4;color:#12203a;font-size:18px;cursor:pointer}[dir=rtl] .avk-x{right:auto;left:12px}'+
   '.avk-a{display:none;width:230px;flex:none;align-items:center;justify-content:center}.avk-th{font:800 22px system-ui,sans-serif;text-align:center;padding:34px 10px;color:#0f7a63}'+
   '@media(min-width:760px){.avk-bg{align-items:center}.avk{border-radius:24px;padding:30px 28px 24px}.avk-a{display:flex}}';
  function h(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var shown=false,bg=null,picked={};
  function save(flag){try{localStorage.setItem(KEYLS,flag)}catch(e){}}
  function close(flag){if(bg){bg.remove();bg=null}document.removeEventListener('keydown',key);if(flag)save(flag)}
  function key(e){if(e.key==='Escape')close('skip')}
  function open(){
    if(shown||modalAcik())return false;shown=true;
    var lg=lang(),T=L[lg];
    if(!document.getElementById('avk-css')){var st=document.createElement('style');st.id='avk-css';st.textContent=css;document.head.appendChild(st)}
    bg=document.createElement('div');bg.className='avk-bg';bg.dir=lg==='ar'?'rtl':'ltr';
    var chips=O.map(function(o){return '<button type="button" data-k="'+o[0]+'" aria-pressed="false"><span class="avk-i">'+HEX+'<span>'+h(o[1])+'</span></span>'+h(BR[o[0]]||T.o[o[0]])+'</button>'}).join('');
    bg.innerHTML='<div class="avk" role="dialog" aria-modal="true" aria-labelledby="avk-t"><button type="button" class="avk-x" aria-label="'+h(T.x)+'">✕</button>'+
      '<div class="avk-m"><h2 id="avk-t">'+h(T.t(name))+'</h2><p class="avk-sub">'+h(T.s)+'</p><div class="avk-c">'+chips+'</div>'+
      '<input type="text" maxlength="120" placeholder="'+h(T.ph)+'" style="display:none" aria-label="'+h(T.o.diger)+'">'+
      '<div class="avk-f"><button type="button" class="sk">'+h(T.skip)+'</button><button type="button" class="go" disabled>'+h(T.go)+'</button></div></div>'+
      '<div class="avk-a">'+ART+'</div></div>';
    document.body.appendChild(bg);document.addEventListener('keydown',key);
    var box=bg.querySelector('.avk'),go=bg.querySelector('.go'),inp=bg.querySelector('input');picked={};
    function upd(){var n=Object.keys(picked).length;go.disabled=!n;inp.style.display=picked.diger?'block':'none';if(picked.diger)inp.focus()}
    bg.addEventListener('click',function(e){
      if(e.target===bg){close('skip');return}
      var b=e.target.closest('button');if(!b)return;
      if(b.classList.contains('avk-x')||b.classList.contains('sk')){close('skip');return}
      if(b.dataset.k){var k=b.dataset.k;if(picked[k]){delete picked[k];b.setAttribute('aria-pressed','false')}else{picked[k]=1;b.setAttribute('aria-pressed','true')}upd();return}
      if(b.classList.contains('go')&&!b.disabled){
        var body={p_platform:id,p_secimler:Object.keys(picked),p_diger:picked.diger?inp.value:null,p_dil:lg};
        try{fetch(RPC,{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+KEY},body:JSON.stringify(body),keepalive:true}).catch(function(){})}catch(x){}
        save('done');box.querySelector('.avk-m').innerHTML='<div class="avk-th">'+h(T.th)+'</div>';setTimeout(function(){close()},1200)}
    });
    return true}
  var tries=0,fired=false;
  function tick(){if(fired&&shown)return;if(!open()&&!shown&&tries++<3)setTimeout(tick,10000)}
  function arm(){if(fired)return;fired=true;setTimeout(tick,force?300:0)}
  if(force)arm();else{setTimeout(arm,10000);window.addEventListener('scroll',function s(){if((window.scrollY||0)>window.innerHeight*.25){window.removeEventListener('scroll',s);arm()}},{passive:true})}
  window.AtlasKaynak={version:1,platform:id,name:name,open:open};
})();
