/* Atlas Kit: ortak "bekleme listesi" + "görüş/yorum" parçası. Kullanım:
   <div id="av-kit"></div><script src="https://atlasverse.co.uk/atlas-kit.js" data-platform="slug" data-name="Ad" data-parts="waitlist,feedback" data-mode="inline|sheet" data-accent="#hex" defer></script>
   Yalnızca herkese açık (publishable) anahtar kullanır; e-posta join_waitlist ile, görüş atlas_send_feedback ile gider. */
(function(){
  var CS=document.currentScript,D=(CS&&CS.dataset)||{};
  var P=/^[a-z0-9-]{2,40}$/.test(D.platform||'')?D.platform:null; if(!P) return;
  var NAME=D.name||P,PARTS=(D.parts||'waitlist,feedback').split(','),MODE=D.mode||'inline',AC=/^#[0-9a-f]{3,8}$/i.test(D.accent||'')?D.accent:'#f0c75e';
  var RPC='https://wnlskzjsyaxmgiakvwop.supabase.co/rest/v1/rpc/',KEY='sb_publishable_tc_F3JEaRh2fmW4Ybj879g_Xet1thxA';
  var tr=(document.documentElement.lang||'tr').slice(0,2)!=='en';
  var T=function(t,e){return tr?t:e};
  function rpc(fn,b){return fetch(RPC+fn,{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+KEY},body:JSON.stringify(b)}).then(function(r){return r.ok?r.json():null}).catch(function(){return null})}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function myRef(){var k='atlas_ref_'+P,r=null;try{r=localStorage.getItem(k)}catch(e){}if(!r){var ch='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';r='';for(var i=0;i<8;i++)r+=ch[Math.floor(Math.random()*ch.length)];try{localStorage.setItem(k,r)}catch(e){}}return r}
  var css=document.createElement('style');
  css.textContent='.avk{--a:'+AC+';width:100%;max-width:460px;margin:16px auto;border:1px solid #ffffff33;background:#0f1a30;color:#e8edf7;border-radius:20px;padding:20px 18px;font:15px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;text-align:left;box-sizing:border-box}.avk *{box-sizing:border-box}.avk h3{margin:0 0 4px;font-size:17px}.avk p{margin:0 0 10px;color:#cfd7e8;font-size:14px}.avk input,.avk textarea{width:100%;padding:12px 14px;border-radius:12px;border:1px solid #ffffff44;background:#ffffff12;color:#fff;font:inherit;font-size:16px}.avk textarea{min-height:64px;resize:vertical;margin-top:8px}.avk button{border:0;border-radius:999px;padding:11px 18px;font:700 14px system-ui,sans-serif;cursor:pointer;background:var(--a);color:#101828}.avk button:disabled{opacity:.6}.avk .row{display:flex;gap:8px;margin-top:8px;align-items:center;justify-content:space-between}.avk .msg{min-height:20px;margin-top:8px;font-size:13px}.avk .ok{color:#6ee7b7}.avk .err{color:#fca5a5}.avk .sm{font-size:12px;opacity:.75}.avk .vote{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:6px}.avk .vote button{background:#ffffff14;color:#fff;border:1px solid #ffffff44}.avk .vote button.on{background:var(--a);color:#101828}.avk .it{margin-top:8px;padding:8px 10px;border-radius:12px;background:#ffffff10;font-size:13px}.avk .it i{display:block;font-style:normal;opacity:.7;font-size:11px}.avk-fab{position:fixed;right:16px;bottom:16px;z-index:2147483000;border:0;border-radius:999px;padding:10px 16px;background:#1b1b1b;color:#fff;border:1px solid #444;font:600 14px system-ui,sans-serif;box-shadow:0 6px 18px #0006;cursor:pointer}.avk-ov{position:fixed;inset:0;z-index:2147483646;background:#0008;display:none;align-items:flex-end;justify-content:center}.avk-ov.show{display:flex}.avk-ov .avk{margin:0;border-radius:20px 20px 0 0;max-height:85vh;overflow:auto}';
  document.head.appendChild(css);
  function box(){var d=document.createElement('div');d.className='avk';return d}
  function waitlist(){
    var d=box();
    d.innerHTML='<h3>'+T('Haber ver, ilk sen duy','Get notified first')+'</h3><p>'+T(NAME+' hazır olunca sana e-posta ile haber verelim.',"We'll email you when "+esc(NAME)+' is ready.')+'</p><input type="email" autocomplete="email" inputmode="email" placeholder="'+T('E-posta adresin','Your email')+'"><div class="row"><span class="sm">'+T('Yalnızca bu bekleme listesi için kullanılır. İstediğin an çıkabilirsin.','Used only for this waiting list. Leave any time.')+'</span><button type="button">'+T('Haber ver','Notify me')+'</button></div><div class="msg" role="status"></div>';
    var inp=d.querySelector('input'),btn=d.querySelector('button'),msg=d.querySelector('.msg');
    btn.onclick=function(){
      var m=inp.value.trim().toLowerCase();
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(m)){msg.className='msg err';msg.textContent=T('Geçerli bir e-posta yaz.','Enter a valid email.');return}
      btn.disabled=true;msg.className='msg';msg.textContent='…';
      rpc('join_waitlist',{p_platform:P,p_email:m,p_source:'sayfa',p_lang:tr?'tr':'en'}).then(function(r){
        btn.disabled=false;
        if(r===null){msg.className='msg err';msg.textContent=T('Şu an kaydedemedik, biraz sonra tekrar dene.','Could not save right now, try again soon.');return}
        msg.className='msg ok';msg.textContent=T('Kaydedildi ✓ Teşekkürler.','Saved ✓ Thank you.');inp.value='';
        if(window.atlasDavetConfirm){try{window.atlasDavetConfirm(m)}catch(e){}}
      });
    };
    return d;
  }
  function feedback(){
    var d=box(),vk='avk-fb-'+P,kind=null;try{kind=localStorage.getItem(vk)}catch(e){}
    d.innerHTML='<h3>'+T('Fikir nasıl?','What do you think?')+'</h3><div class="vote"><button type="button" data-k="super">👍 '+T('Süper','Great')+' <small data-c="super"></small></button><button type="button" data-k="iyi">🙂 '+T('İyi','Good')+' <small data-c="iyi"></small></button><button type="button" data-k="orta">😐 '+T('Orta','Okay')+' <small data-c="orta"></small></button><button type="button" data-k="gelisme">🛠️ '+T('Gelişmeye ihtiyacı var','Needs work')+' <small data-c="gelisme"></small></button></div><textarea maxlength="280" placeholder="'+T('Kısa yorum (isteğe bağlı). Bağlantı, e-posta, telefon yazma.','Short comment (optional). No links, emails or phones.')+'"></textarea><div class="row"><span class="sm cnt">0 / 280</span><button type="button" class="send">'+T('Gönder','Send')+'</button></div><div class="msg" role="status"></div><div class="list"></div><p class="sm" style="margin-top:8px">'+T('Yorumlar anonimdir; silinmesini isteyebilirsin.','Comments are anonymous; you can ask for removal.')+'</p>';
    var ta=d.querySelector('textarea'),cnt=d.querySelector('.cnt'),msg=d.querySelector('.msg'),send=d.querySelector('.send'),list=d.querySelector('.list');
    function mark(){d.querySelectorAll('.vote button').forEach(function(b){b.classList.toggle('on',b.dataset.k===kind)})}mark();
    ta.oninput=function(){cnt.textContent=ta.value.length+' / 280'};
    function load(){rpc('atlas_feedback_public',{p_platform:P,p_subject:'site'}).then(function(r){if(!r)return;d.querySelector('[data-c=super]').textContent=r['super']?'· '+r['super']:'';['iyi','orta','gelisme'].forEach(function(k){d.querySelector('[data-c='+k+']').textContent=r[k]?'· '+r[k]:''});list.innerHTML=(r.comments||[]).map(function(c){return'<div class="it"><i>'+({super:'👍',iyi:'🙂',orta:'😐',gelisme:'🛠️'}[c.kind]||'🙂')+' · '+new Date(c.at).toLocaleDateString(tr?'tr-TR':'en-GB')+'</i>'+esc(c.text)+'</div>'}).join('')})}
    function submit(){
      if(!kind){msg.className='msg err';msg.textContent=T('Önce bir değerlendirme seç.','Pick a rating first.');return}
      send.disabled=true;msg.className='msg';msg.textContent='…';
      rpc('atlas_send_feedback',{p_platform:P,p_subject:'site',p_ref:myRef(),p_kind:kind,p_comment:ta.value.trim()||null}).then(function(r){
        send.disabled=false;
        if(r&&r.ok){try{localStorage.setItem(vk,kind)}catch(e){}msg.className='msg ok';msg.textContent=T('Teşekkürler, görüşün kaydedildi ✓','Thanks, your feedback is saved ✓');ta.value='';cnt.textContent='0 / 280';load()}
        else{var w=r&&r.reason;msg.className='msg err';msg.textContent=w==='no_links_or_contacts'?T('Yorumda bağlantı, e-posta ya da telefon olmasın.','No links, emails or phones in the comment.'):w==='comment_length'?T('Yorum en az 3 karakter olsun.','Comment needs 3+ characters.'):w==='cap_reached'?T('Bugünlük sınıra ulaştın.','Daily limit reached.'):T('Şu an gönderemedik, tekrar dene.','Could not send, try again.')}
      });
    }
    d.querySelectorAll('.vote button').forEach(function(b){b.onclick=function(){kind=b.dataset.k;mark();if(!ta.value.trim())submit()}});
    send.onclick=submit;load();return d;
  }
  function build(host){PARTS.forEach(function(p){p=p.trim();if(p==='waitlist')host.appendChild(waitlist());else if(p==='feedback')host.appendChild(feedback())})}
  function init(){
    if(MODE==='sheet'){
      var fab=document.createElement('button');fab.className='avk-fab';fab.type='button';fab.textContent='💬 '+T('Görüş','Feedback');
      var ov=document.createElement('div');ov.className='avk-ov';build(ov);
      ov.onclick=function(e){if(e.target===ov){ov.classList.remove('show');document.documentElement.classList.remove('davet-acik')}};
      fab.onclick=function(){ov.classList.add('show');document.documentElement.classList.add('davet-acik')};
      document.body.appendChild(ov);document.body.appendChild(fab);
    }else{
      var h=document.getElementById('av-kit');if(!h){h=document.createElement('div');h.id='av-kit';document.body.appendChild(h)}
      build(h);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
