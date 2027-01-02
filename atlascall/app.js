const L={tr:['🇹🇷','Türkçe'],en:['🇬🇧','English'],ar:['🇸🇦','العربية'],ku:['<span class="ku">KU</span>','Kurdî'],es:['🇪🇸','Español'],ka:['🇬🇪','ქართული']};
const K='h1|slogan|lead|try|join|demoT|sample|who|ready|ringing|live|ended|panel|s1|s2|s3|modT|howT|ctaT|ctaP|foot|langT|name|mail|send|notsent|close|in|out|miss'.split('|');
const T={
tr:['Bağımsız global iletişim plâtformu',"Biz AtlasCall'uz. Atlas o kadar.",'Uygulama indirmeden, tarayıcıdan sesli arama ve dijitâl karşılama masası için tasarlandı.','Aramayı dene','Erken erişime katıl','Nasıl görünecek?','Temsili örnek','Karşılama Masası','Aramaya hazır','Çalıyor…','Görüşmede','Görüşme bitti','İşletme paneli','bugünkü arama','bu haftaki arama','temsilci','Tek merkez, altı modül','Üç adımda','AtlasCall yolda','İlk deneyenler arasında yerini al.','Bu sayfa bir tanıtım sürümüdür; gerçek arama yapılmaz.','Dil seç','Adın','E-posta adresin','Kaydol','Bu örnek formdur; bilgilerin henüz gönderilmiyor ve saklanmıyor.','Kapat','Gelen','Giden','Cevapsız'],
en:['The independent global communication platform',"We are AtlasCall. Atlas, that's it.",'Designed for voice calls and a digital reception desk in your browser, with no app to download.','Try a call','Join early access','How it will look','Illustrative sample','Reception Desk','Ready to call','Ringing…','On the call','Call ended','Business panel','calls today','calls this week','agents','One hub, six modules','In three steps','AtlasCall is on the way','Be among the first to try it.','This is a preview page; no real calls are made.','Choose language','Your name','Your e-mail','Sign up','This is a sample form; your details are not sent or stored yet.','Close','Incoming','Outgoing','Missed'],
ar:['منصة اتصال عالمية مستقلة','نحن AtlasCall. أطلس وكفى.','مصممة للمكالمات الصوتية ومكتب استقبال رقمي من المتصفح دون تنزيل تطبيق.','جرّب مكالمة','انضم للوصول المبكر','كيف ستبدو؟','مثال توضيحي','مكتب الاستقبال','جاهز للاتصال','يرن…','المكالمة جارية','انتهت المكالمة','لوحة الأعمال','مكالمات اليوم','مكالمات الأسبوع','موظفون','مركز واحد، ست وحدات','في ثلاث خطوات','AtlasCall في الطريق','كن من أوائل المجربين.','هذه صفحة تعريفية؛ لا تُجرى مكالمات حقيقية.','اختر اللغة','اسمك','بريدك الإلكتروني','سجّل','هذا نموذج توضيحي؛ لا تُرسل بياناتك ولا تُحفظ بعد.','إغلاق','واردة','صادرة','فائتة'],
ku:['Platforma ragihandinê ya cîhanî û serbixwe','Em AtlasCall in. Atlas, ew qas.','Ji bo bangên dengî û maseya pêşwaziyê ya dîjîtal di gerokê de, bêyî daxistina sepanê, hatiye sêwirandin.','Bangekê biceribîne','Tevlî gihîştina zû bibe','Wê çawa xuya bike?','Mînaka nimûneyî','Maseya Pêşwaziyê','Ji bo bangê amade ye','Lê dide…','Di bangê de','Bang qediya','Panela karsaziyê','bangên îro','bangên vê hefteyê','nûner','Navendek, şeş modul','Di sê gavan de','AtlasCall di rê de ye','Di nav yên pêşîn de cihê xwe bigire.','Ev rûpela danasînê ye; bangên rastîn nayên kirin.','Zimên hilbijêre','Navê te','E-peyama te','Tomar bibe','Ev forma nimûne ye; agahiyên te hîn nayên şandin û tomarkirin.','Bigire','Hatî','Çûyî','Bêbersiv'],
es:['Plataforma global e independiente de comunicación','Somos AtlasCall. Atlas, sin más.','Pensada para llamadas de voz y una recepción digital desde el navegador, sin descargar ninguna app.','Probar una llamada','Unirme al acceso anticipado','Así se verá','Ejemplo ilustrativo','Recepción','Listo para llamar','Sonando…','En llamada','Llamada finalizada','Panel de empresa','llamadas hoy','llamadas esta semana','agentes','Un centro, seis módulos','En tres pasos','AtlasCall está en camino','Sé de los primeros en probarlo.','Esta es una página de presentación; no se hacen llamadas reales.','Elegir idioma','Tu nombre','Tu correo','Registrarme','Formulario de ejemplo; tus datos aún no se envían ni se guardan.','Cerrar','Entrante','Saliente','Perdida'],
ka:['დამოუკიდებელი გლობალური საკომუნიკაციო პლატფორმა','ჩვენ ვართ AtlasCall. ატლასი, სულ ეს არის.','შექმნილია ხმოვანი ზარებისა და ციფრული მისაღებისთვის ბრაუზერში, აპის ჩამოტვირთვის გარეშე.','სცადეთ ზარი','ადრეული წვდომა','როგორ გამოიყურება','საილუსტრაციო ნიმუში','მისაღები','მზადაა დასარეკად','რეკავს…','საუბარი მიმდინარეობს','ზარი დასრულდა','ბიზნეს პანელი','ზარი დღეს','ზარი ამ კვირაში','ოპერატორი','ერთი ცენტრი, ექვსი მოდული','სამ ნაბიჯში','AtlasCall მალე იქნება','იყავით პირველთა შორის.','ეს საცნობარო გვერდია; რეალური ზარები არ ხორციელდება.','აირჩიეთ ენა','თქვენი სახელი','თქვენი ელფოსტა','რეგისტრაცია','ეს სანიმუშო ფორმაა; მონაცემები ჯერ არ იგზავნება და არ ინახება.','დახურვა','შემომავალი','გამავალი','გამოტოვებული']};
/* [başlık, açıklama] çiftleri: 4 özellik, 6 modül, 3 adım */
const C={
tr:'Tarayıcıdan arama|İndirme gerekmez~Karşılama masası|Arayanı doğru kişiye ulaştırır~Her siteye eklenir|Tek parça kod~Altı dil|Sağdan sola yazım dahil~Sesli Arama|Tek dokunuşla~Yazışma|Anlık mesaj~Görüntülü Görüşme|Yüz yüze~Rehber|Kişiler ve ekipler~Randevu|Arama saati ayırt~Raporlar|Arama özeti~Bağlantını al|İşletmene özel arama adresi~Sitene ekle|Düğmeyi sayfana yerleştir~Aramaları karşıla|Tarayıcıdan yanıtla',
en:'Call from the browser|Nothing to download~Reception desk|Gets callers to the right person~Fits any website|One piece of code~Six languages|Right-to-left included~Voice Calls|One tap~Chat|Instant messages~Video Calls|Face to face~Directory|People and teams~Bookings|Reserve a call time~Reports|Call summaries~Get your link|A call address for your business~Add it to your site|Place the button on your page~Answer calls|Reply from the browser',
ar:'اتصال من المتصفح|دون تنزيل~مكتب استقبال|يوصل المتصل إلى الشخص المناسب~يُضاف لأي موقع|بقطعة كود واحدة~ست لغات|مع الكتابة من اليمين~مكالمات صوتية|بلمسة واحدة~محادثة|رسائل فورية~مكالمات مرئية|وجهاً لوجه~الدليل|الأشخاص والفرق~المواعيد|احجز وقت المكالمة~التقارير|ملخص المكالمات~احصل على رابطك|عنوان اتصال خاص بعملك~أضفه إلى موقعك|ضع الزر في صفحتك~استقبل المكالمات|أجب من المتصفح',
ku:'Banga ji gerokê|Daxistin ne pêwîst e~Maseya pêşwaziyê|Bangker digihîne kesê rast~Li her malperê zêde dibe|Bi yek perçe kodê~Şeş ziman|Tevî nivîsa ji rastê ber bi çepê~Banga Dengî|Bi yek destdanê~Nivîsandin|Peyamên tavilê~Banga Vîdyoyî|Rû bi rû~Rêber|Kes û tîm~Randevû|Demjimêra bangê veqetîne~Rapor|Kurteya bangan~Girêdana xwe bistîne|Navnîşana bangê ya karsaziya te~Li malpera xwe zêde bike|Bişkokê deyne ser rûpelê~Bangan bersivîne|Ji gerokê bersiv bide',
es:'Llama desde el navegador|Sin descargas~Recepción|Pasa la llamada a quien corresponde~Para cualquier web|Un solo fragmento de código~Seis idiomas|Incluye escritura de derecha a izquierda~Llamadas de voz|Con un toque~Chat|Mensajes al instante~Videollamadas|Cara a cara~Directorio|Personas y equipos~Citas|Reserva la hora de la llamada~Informes|Resumen de llamadas~Obtén tu enlace|Una dirección de llamada para tu negocio~Añádelo a tu web|Coloca el botón en tu página~Atiende llamadas|Responde desde el navegador',
ka:'ზარი ბრაუზერიდან|ჩამოტვირთვა არ სჭირდება~მისაღები|აკავშირებს სწორ ადამიანთან~ნებისმიერ საიტზე|კოდის ერთი ფრაგმენტით~ექვსი ენა|მარჯვნიდან მარცხნივ დამწერლობაც~ხმოვანი ზარი|ერთი შეხებით~ჩატი|მყისიერი შეტყობინებები~ვიდეო ზარი|პირისპირ~ცნობარი|ადამიანები და გუნდები~ჯავშანი|დაჯავშნეთ ზარის დრო~ანგარიშები|ზარების შეჯამება~მიიღეთ ბმული|ზარის მისამართი თქვენი ბიზნესისთვის~დაამატეთ საიტზე|განათავსეთ ღილაკი გვერდზე~უპასუხეთ ზარებს|პასუხი ბრაუზერიდან'};
const P={phone:'M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',desk:'M4 18h16M6 18a6 6 0 0 1 12 0M12 12V9M10 9h4',code:'M8 7l-5 5 5 5M16 7l5 5-5 5',globe:'M12 3a9 9 0 1 0 .1 0M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',chat:'M4 5h16v11H9l-5 4z',video:'M3 7h12v10H3zM15 11l6-4v10l-6-4',book:'M5 4h13v16H5zM9 9h5M9 13h5',cal:'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',chart:'M4 20V4M4 20h16M9 16v-4M13 16V8M17 16v-6',mic:'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M6 11a6 6 0 0 0 12 0M12 17v4',spk:'M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 0 1 0 6'};
const X={"tr": ["Canlı arama", "Hattımı aç", "Hattını aç, bağlantını paylaş. Bağlantıya dokunan seni uygulama indirmeden arar.", "Hattın açık", "Arama alabilmek için bu sayfa açık ve ekran yanık kalmalı.", "Bağlantımı paylaş", "Bağlantıyı kopyala", "Kopyalandı", "Hattımı kapat", "Arayacağın hat hazır", "Sesli ara", "Görüntülü ara", "Kendi hattımı aç", "Yanıtla", "Reddet", "Aranıyor…", "Seni arıyor", "Görüşmede", "Görüşme bitti", "Yanıt yok. Karşı tarafın hattı açık olmayabilir.", "Hat meşgul", "Mikrofon veya kamera izni verilmedi.", "Bu ağda bağlantı kurulamadı. Wi-Fi ile tekrar dene.", "Bağlantı sunucusuna ulaşılamadı.", "Görüntülü arama", "Sesli arama", "Yakında", "Bağlanıyor…"], "en": ["Live call", "Open my line", "Open your line and share your link. Whoever taps it can call you, with no app.", "Your line is open", "Keep this page open and the screen on to receive calls.", "Share my link", "Copy link", "Copied", "Close my line", "The line is ready to call", "Voice call", "Video call", "Open my own line", "Answer", "Decline", "Calling…", "is calling you", "On the call", "Call ended", "No answer. The line may not be open.", "Line busy", "Microphone or camera permission was not given.", "Could not connect on this network. Try again on Wi-Fi.", "Could not reach the connection server.", "Video call", "Voice call", "Coming soon", "Connecting…"], "ar": ["مكالمة مباشرة", "افتح خطي", "افتح خطك وشارك رابطك. من يضغط عليه يتصل بك دون تطبيق.", "خطك مفتوح", "أبقِ هذه الصفحة مفتوحة والشاشة مضاءة لاستقبال المكالمات.", "شارك رابطي", "انسخ الرابط", "تم النسخ", "أغلق خطي", "الخط جاهز للاتصال", "مكالمة صوتية", "مكالمة مرئية", "افتح خطي الخاص", "رد", "رفض", "جارٍ الاتصال…", "يتصل بك", "المكالمة جارية", "انتهت المكالمة", "لا رد. قد لا يكون الخط مفتوحاً.", "الخط مشغول", "لم يُمنح إذن الميكروفون أو الكاميرا.", "تعذر الاتصال على هذه الشبكة. جرّب عبر Wi-Fi.", "تعذر الوصول إلى خادم الاتصال.", "مكالمة مرئية", "مكالمة صوتية", "قريباً", "جارٍ الربط…"], "ku": ["Banga zindî", "Xeta min veke", "Xeta xwe veke û girêdana xwe parve bike. Kesê bitikîne bêyî sepanê dikare li te bigere.", "Xeta te vekirî ye", "Ji bo wergirtina bangan vê rûpelê vekirî û ekranê pêxistî bihêle.", "Girêdana min parve bike", "Girêdanê kopî bike", "Hat kopîkirin", "Xeta min bigire", "Xet ji bo bangê amade ye", "Banga dengî", "Banga vîdyoyî", "Xeta xwe veke", "Bersiv bide", "Red bike", "Tê gerîn…", "li te digere", "Di bangê de", "Bang qediya", "Bersiv tune. Dibe ku xet ne vekirî be.", "Xet mijûl e", "Destûra mîkrofon an kamerayê nehat dayîn.", "Li ser vê torê girêdan çênebû. Bi Wi-Fi dîsa biceribîne.", "Negihîşt pêşkêşkara girêdanê.", "Banga vîdyoyî", "Banga dengî", "Nêzîk de", "Tê girêdan…"], "es": ["Llamada en vivo", "Abrir mi línea", "Abre tu línea y comparte tu enlace. Quien lo toque puede llamarte sin app.", "Tu línea está abierta", "Deja esta página abierta y la pantalla encendida para recibir llamadas.", "Compartir mi enlace", "Copiar enlace", "Copiado", "Cerrar mi línea", "La línea está lista para llamar", "Llamada de voz", "Videollamada", "Abrir mi propia línea", "Contestar", "Rechazar", "Llamando…", "te está llamando", "En llamada", "Llamada finalizada", "Sin respuesta. Puede que la línea no esté abierta.", "Línea ocupada", "No se dio permiso de micrófono o cámara.", "No se pudo conectar en esta red. Prueba con Wi-Fi.", "No se pudo contactar con el servidor.", "Videollamada", "Llamada de voz", "Próximamente", "Conectando…"], "ka": ["პირდაპირი ზარი", "ჩემი ხაზის გახსნა", "გახსენით ხაზი და გააზიარეთ ბმული. ვინც დააჭერს, აპის გარეშე დაგირეკავთ.", "თქვენი ხაზი ღიაა", "ზარის მისაღებად გვერდი ღია და ეკრანი ჩართული დატოვეთ.", "ბმულის გაზიარება", "ბმულის კოპირება", "დაკოპირდა", "ხაზის დახურვა", "ხაზი მზადაა დასარეკად", "ხმოვანი ზარი", "ვიდეო ზარი", "საკუთარი ხაზის გახსნა", "პასუხი", "უარყოფა", "ირეკება…", "გირეკავთ", "საუბარი მიმდინარეობს", "ზარი დასრულდა", "პასუხი არ არის. შესაძლოა ხაზი არ არის ღია.", "ხაზი დაკავებულია", "მიკროფონის ან კამერის ნებართვა არ გაცემულა.", "ამ ქსელში კავშირი ვერ დამყარდა. სცადეთ Wi-Fi.", "სერვერთან დაკავშირება ვერ მოხერხდა.", "ვიდეო ზარი", "ხმოვანი ზარი", "მალე", "უკავშირდება…"]},XK=["demoT", "openL", "homeP", "lineOn", "keep", "share", "copy", "copied", "closeL", "dialT", "voice", "video", "own", "accept", "reject", "calling", "ringing", "live", "ended", "noans", "busy", "micErr", "netErr", "srvErr", "inV", "inA", "soon", "connecting"],FT={"tr": "Ses ve görüntü iki cihaz arasında şifreli gider; kaydedilmez. Acil aramalar için kullanılamaz.", "en": "Audio and video travel encrypted between the two devices and are not recorded. Not for emergency calls.", "ar": "ينتقل الصوت والصورة مشفّرين بين الجهازين ولا يُسجَّلان. لا يصلح لمكالمات الطوارئ.", "ku": "Deng û dîmen di navbera du amûran de şîfrekirî diçin û nayên tomarkirin. Ji bo bangên acîl nayê bikaranîn.", "es": "El audio y el vídeo viajan cifrados entre los dos dispositivos y no se graban. No sirve para emergencias.", "ka": "ხმა და გამოსახულება ორ მოწყობილობას შორის დაშიფრულად გადაიცემა და არ იწერება. გადაუდებელი ზარებისთვის არ გამოდგება."};
const $=s=>document.querySelector(s),svg=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
let lang=store.get('ac-lang')||({tr:1,en:1,ar:1,ku:1,es:1,ka:1}[navigator.language.slice(0,2)]?navigator.language.slice(0,2):'tr'),stateKey='';
if(!T[lang])lang='tr';
const t=k=>XK.includes(k)?X[lang][XK.indexOf(k)]:k==='foot'?FT[lang]:k==='try'?X[lang][1]:k==='ctaP'?X[lang][2]:T[lang][K.indexOf(k)];
function status(k){if(k!==undefined)stateKey=k;$('#state').textContent=stateKey?t(stateKey):''}
function render(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$('#nm').placeholder=$('#nm').ariaLabel=T[lang][K.indexOf('name')];
$('#langBtn').innerHTML=L[lang][0]+' '+lang.toUpperCase();
const c=C[lang].split('~').map(x=>x.split('|'));
const card=(x,i,more='')=>`<div class="card"><div class="hx">${svg(i)}</div><b>${x[0]}</b><small>${x[1]}</small>${more}</div>`;
$('#feats').innerHTML=c.slice(0,4).map((x,i)=>card(x,['phone','desk','code','globe'][i])).join('');
$('#mods').innerHTML=c.slice(4,10).map((x,i)=>card(x,['phone','chat','video','book','cal','chart'][i],i===0||i===2?'':`<div class="soon"><span class="tag">${t('soon')}</span></div>`)).join('');
$('#steps').innerHTML=c.slice(10).map((x,i)=>`<div class="card"><div class="hx"><strong>${i+1}</strong></div><b>${x[0]}</b><small>${x[1]}</small></div>`).join('');status()}
function shut(){$('#back').classList.remove('open')}
$('#back').onclick=e=>{if(e.target.id==='back')shut()};addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
$('#langBtn').onclick=()=>{$('#sheet').innerHTML=`<h3>${t('langT')}</h3><div class="chips">${Object.entries(L).map(([k,v])=>`<button data-l="${k}" class="${k===lang?'on':''}">${v[0]} ${v[1]}</button>`).join('')}</div>`;$('#back').classList.add('open');
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{lang=b.dataset.l;store.set('ac-lang',lang);render();shut()})};
const theme=v=>{document.documentElement.dataset.theme=v};theme(store.get('ac-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
$('#theme').onclick=()=>{const v=document.documentElement.dataset.theme==='dark'?'light':'dark';theme(v);store.set('ac-theme',v)};
$('#yr').textContent=new Date().getFullYear();
/* Canlı arama: WebRTC (ses/görüntü doğrudan) + Supabase Realtime broadcast (yalnızca bağlantı kurma, tablo yok) */
const SB_URL='https://wnlskzjsyaxmgiakvwop.supabase.co',SB_KEY='sb_publishable_tc_F3JEaRh2fmW4Ybj879g_Xet1thxA';
let ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}];
const loadIce=()=>fetch('api/ice',{signal:AbortSignal.timeout(5000)}).then(r=>r.json()).then(d=>{if(d.iceServers)ICE=d.iceServers}).catch(()=>{});
let iceReady=loadIce();
const rid=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');
const me=rid();let sb,ch,role,peer=null,pc,local,queue=[],video=false,phase='idle',ringT,limitT,clock,sec=0,lock,ac,beepT,drop;
const target=(new URLSearchParams(location.search).get('ara')||'').match(/^[a-f0-9]{32}$/)?.[0];
let myLine=store.get('ac-line');if(!/^[a-f0-9]{32}$/.test(myLine||'')){myLine=rid();store.set('ac-line',myLine)}
const link=()=>location.origin+location.pathname+'?ara='+myLine;
const view=v=>['home','wait','dial','in','call'].forEach(n=>$('#v-'+n).hidden=n!==v);
const send=(m,to=peer)=>ch&&ch.send({type:'broadcast',event:'s',payload:{...m,from:me,to}});
function join(line){return new Promise((ok,no)=>{try{sb=sb||supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:false}})}catch(e){return no(e)}
ch=sb.channel('atlascall:'+line,{config:{broadcast:{self:false}}});ch.on('broadcast',{event:'s'},({payload})=>onMsg(payload));
const to=setTimeout(no,10000);ch.subscribe(s=>{if(s==='SUBSCRIBED'){clearTimeout(to);ok()}})})}
function leave(){if(ch){sb.removeChannel(ch);ch=null}}
function beep(on){clearInterval(beepT);if(!on)return;const one=()=>{try{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=role==='owner'?880:440;g.gain.value=.12;o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.5)}catch(e){}navigator.vibrate&&role==='owner'&&navigator.vibrate(500)};one();beepT=setInterval(one,1800)}
const audio=()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}};
async function wake(){try{lock=await navigator.wakeLock.request('screen')}catch(e){}}
async function media(v){local=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:v?{facingMode:'user'}:false});$('#lv').srcObject=local;$('#lv').hidden=!v}
function showCall(name){view('call');$('#peer').textContent=name;$('#rv').hidden=!video;$('#cav').hidden=video;$('#cam').style.visibility=video?'visible':'hidden'}
function makePc(){pc=new RTCPeerConnection({iceServers:ICE});
local.getTracks().forEach(x=>pc.addTrack(x,local));
pc.onicecandidate=e=>e.candidate&&send({t:'ice',c:e.candidate});
pc.ontrack=e=>{$('#rv').srcObject=e.streams[0];$('#rv').play().catch(()=>{})};
pc.onconnectionstatechange=()=>{const s=pc.connectionState;clearTimeout(drop);
if(s==='connected'&&phase!=='live'){phase='live';clearTimeout(limitT);sec=0;status('live');clock=setInterval(()=>{sec++;$('#state').textContent=t('live')+' · '+String(sec/60|0).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')},1000)}
else if(s==='failed')end('netErr');else if(s==='disconnected')drop=setTimeout(()=>end('ended'),8000)}}
async function setRemote(d){await pc.setRemoteDescription(d);for(const c of queue)await pc.addIceCandidate(c).catch(()=>{});queue=[]}
async function onMsg(m){if(!m||typeof m!=='object'||(m.to&&m.to!==me))return;
try{
if(m.t==='ring'){if(role!=='owner')return;
 if(phase==='idle'){queue=[];iceReady=loadIce();peer=m.from;phase='incoming';video=!!m.video;$('#who').textContent=String(m.name||'AtlasCall').slice(0,30);$('#inK').dataset.t=video?'inV':'inA';$('#inK').textContent=t(video?'inV':'inA');view('in');status('ringing');beep(true);
  clearTimeout(limitT);limitT=setTimeout(()=>end('ended'),45000)}
 else if(m.from!==peer)send({t:'busy'},m.from);return}
if(m.from!==peer&&!(role==='caller'&&phase==='calling'&&(m.t==='accept'||m.t==='busy'||m.t==='reject')))return;
if(m.t==='accept'&&phase==='calling'){peer=m.from;phase='connecting';clearInterval(ringT);beep(false);status('connecting');await iceReady;if(phase!=='connecting')return;makePc();const o=await pc.createOffer();await pc.setLocalDescription(o);send({t:'offer',sdp:pc.localDescription})
 ;clearTimeout(limitT);limitT=setTimeout(()=>end('netErr'),25000)}
else if(m.t==='offer'&&pc){await setRemote(m.sdp);const a=await pc.createAnswer();await pc.setLocalDescription(a);send({t:'answer',sdp:pc.localDescription})}
else if(m.t==='answer'&&pc)await setRemote(m.sdp);
else if(m.t==='ice'){if(pc&&pc.remoteDescription)await pc.addIceCandidate(m.c).catch(()=>{});else queue.push(m.c)}
else if(m.t==='busy'||m.t==='reject')end('busy',true);
else if(m.t==='bye')end('ended',true);
}catch(e){console.warn(e);end('netErr')}}
function end(why,remote){if(phase==='idle')return;if(!remote&&peer)send({t:'bye'});else if(!remote&&role==='caller')send({t:'bye'},null);
phase='idle';peer=null;clearInterval(ringT);clearInterval(clock);clearTimeout(limitT);clearTimeout(drop);beep(false);
if(pc){pc.onconnectionstatechange=null;pc.close();pc=null}local&&local.getTracks().forEach(x=>x.stop());local=null;queue=[];$('#rv').srcObject=$('#lv').srcObject=null;
['mute','cam'].forEach(i=>{$('#'+i).classList.remove('on')});
if(role==='caller'){leave();view('dial')}else view('wait');status(why)}
async function openLine(){audio();status('connecting');try{await join(myLine)}catch(e){leave();return status('srvErr')}role='owner';view('wait');status('');wake()}
async function dial(v){if(phase!=='idle')return;audio();video=v;status('connecting');phase='calling';role='caller';queue=[];iceReady=loadIce();
try{await media(v)}catch(e){phase='idle';return status('micErr')}
try{await join(target)}catch(e){leave();local.getTracks().forEach(x=>x.stop());phase='idle';return status('srvErr')}
peer=null;showCall('AtlasCall');status('calling');beep(true);const name=$('#nm').value.trim();
const ring=()=>send({t:'ring',name,video},null);ring();ringT=setInterval(ring,2000);limitT=setTimeout(()=>end('noans'),40000)}
$('#openLine').onclick=openLine;
$('#closeLine').onclick=()=>{leave();role=null;lock&&lock.release();view('home');status('')};
$('#own').onclick=()=>{history.replaceState(null,'',location.pathname);openLine()};
$('#callA').onclick=()=>dial(false);$('#callV').onclick=()=>dial(true);
$('#acc').onclick=async()=>{if(phase!=='incoming')return;audio();beep(false);const who=$('#who').textContent,p=peer;status('connecting');
try{await media(video)}catch(e){send({t:'reject'});return end('micErr',true)}
if(phase!=='incoming'||peer!==p){local.getTracks().forEach(x=>x.stop());return}
phase='connecting';showCall(who);queue=[];await iceReady;if(phase!=='connecting')return;makePc();send({t:'accept'});clearTimeout(limitT);limitT=setTimeout(()=>end('netErr'),25000)};
$('#rej').onclick=()=>{send({t:'reject'});end('ended',true)};
$('#hang').onclick=()=>end('ended');
const tog=(id,kind)=>$('#'+id).onclick=e=>{const b=e.currentTarget,off=b.classList.toggle('on');b.setAttribute('aria-pressed',off);local&&local.getTracks().filter(x=>x.kind===kind).forEach(x=>x.enabled=!off)};
tog('mute','audio');tog('cam','video');
$('#mute').innerHTML=svg('mic');$('#cam').innerHTML=svg('video');$('#hang').innerHTML=svg('phone');
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(link());status('copied')}catch(e){$('#state').textContent=link()}};
$('#share').onclick=()=>navigator.share?navigator.share({title:'AtlasCall',url:link()}).catch(()=>{}):$('#copy').onclick();
addEventListener('pagehide',()=>{if(phase!=='idle')send({t:'bye'})});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&role==='owner')wake()});
document.querySelectorAll('.av').forEach(a=>a.innerHTML=svg('phone'));
if(target){view('dial');setTimeout(()=>$('#dene').scrollIntoView(),50)}

const BAR={tr:['Ara','Hattım','Paylaş'],en:['Call','My line','Share'],ar:['اتصل','خطي','مشاركة'],ku:['Lêgerîn','Xeta min','Parve bike'],es:['Llamar','Mi línea','Compartir'],ka:['დარეკვა','ჩემი ხაზი','გაზიარება']};
P.share=P.share||'M12 3v12M7 8l5-5 5 5M5 13v7h14v-7';
function bar(){const l=BAR[lang];[['globe','AppAtlas'],['phone',l[0]],['desk',l[1]],['share',l[2]]].forEach(([i,x],n)=>$('#b'+(n+1)).innerHTML=(n===0?`<img src="${document.querySelector('header img').getAttribute('src')}" alt="">`:`<span class="hx">${svg(i)}</span>`)+x)}
const down=()=>$('#dene').scrollIntoView({behavior:'smooth'});
$('#b2').onclick=()=>{down();if(phase==='idle'&&target&&role!=='owner')view('dial');else if(phase==='idle'&&!target)status('homeP')};
$('#b3').onclick=()=>{down();if(phase!=='idle'||role==='owner')return;$('#own').onclick()};
$('#b4').onclick=()=>{const url=location.origin+location.pathname;navigator.share?navigator.share({title:'AtlasCall',url}).catch(()=>{}):navigator.clipboard.writeText(url).then(()=>{down();status('copied')},()=>{down();$('#state').textContent=url})};
const r0=render;render=()=>{r0();bar()};
render();bar();
/* Telefona indirme (PWA) */
const PW={tr:['Telefona indir','Android: Chrome’da ⋮ menüsü → “Uygulamayı yükle” veya “Ana ekrana ekle”.','iPhone: Safari’de Paylaş düğmesi → “Ana Ekrana Ekle”.'],
en:['Install on phone','Android: Chrome ⋮ menu → “Install app” or “Add to Home screen”.','iPhone: in Safari tap Share → “Add to Home Screen”.'],
ar:['ثبّت على الهاتف','أندرويد: قائمة ⋮ في Chrome ← «تثبيت التطبيق» أو «الإضافة إلى الشاشة الرئيسية».','آيفون: في Safari اضغط مشاركة ← «إضافة إلى الشاشة الرئيسية».'],
ku:['Li telefonê saz bike','Android: di Chrome de menuya ⋮ → “Sepanê saz bike” an “Li ekrana sereke zêde bike”.','iPhone: di Safari de Parve bike → “Li ekrana sereke zêde bike”.'],
es:['Instalar en el móvil','Android: menú ⋮ de Chrome → “Instalar aplicación” o “Añadir a pantalla de inicio”.','iPhone: en Safari, Compartir → “Añadir a pantalla de inicio”.'],
ka:['ტელეფონში დაყენება','Android: Chrome-ის ⋮ მენიუ → „აპის დაყენება“ ან „მთავარ ეკრანზე დამატება“.','iPhone: Safari-ში გაზიარება → „მთავარ ეკრანზე დამატება“.']};
let ask=null;const installed=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function inst(){const b=$('#inst');b.textContent='⬇ '+PW[lang][0];b.hidden=installed()}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});
addEventListener('appinstalled',()=>{ask=null;$('#inst').hidden=true});
$('#inst').onclick=async()=>{if(ask){ask.prompt();await ask.userChoice;ask=null;return}
const p=PW[lang],ios=/iphone|ipad|ipod/i.test(navigator.userAgent);$('#sheet').innerHTML=`<h3>${p[0]}</h3><p>${p[ios?2:1]}</p><p>${p[ios?1:2]}</p>`;$('#back').classList.add('open')};
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
const r1=render;render=()=>{r1();inst()};inst();
const BIZ={tr:'Kurumsal başvuru',en:'Business application',ar:'طلب للمؤسسات',ku:'Serlêdana saziyan',es:'Solicitud para empresas',ka:'ბიზნეს განაცხადი'};
const r2=render;render=()=>{r2();$('#biz').textContent=BIZ[lang]};$('#biz').textContent=BIZ[lang];
/* Slogan + bağlantı yenileme */
const PR={tr:['Numaran özel kalsın.','Bağlantımı yenile','Emin misin? Eski bağlantı çalışmayacak','Yeni bağlantın hazır'],
en:['Keep your number private.','Renew my link','Sure? The old link will stop working','Your new link is ready'],
ar:['أبقِ رقمك خاصاً.','جدّد رابطي','متأكد؟ لن يعمل الرابط القديم','رابطك الجديد جاهز'],
ku:['Bila hejmara te taybet bimîne.','Girêdana min nû bike','Tu bawer î? Girêdana kevn dê nexebite','Girêdana te ya nû amade ye'],
es:['Tu número, en privado.','Renovar mi enlace','¿Seguro? El enlace anterior dejará de funcionar','Tu nuevo enlace está listo'],
ka:['შენი ნომერი პირადი რჩება.','ბმულის განახლება','დარწმუნებული ხართ? ძველი ბმული გაუქმდება','ახალი ბმული მზადაა']};
let sure=0,renewed=false;
function pr(){$('#priv').textContent=PR[lang][0];$('#renew').textContent=PR[lang][sure?2:1]}
$('#renew').onclick=async()=>{if(phase!=='idle'||role!=='owner')return;
if(!sure){sure=setTimeout(()=>{sure=0;pr()},5000);return pr()}
clearTimeout(sure);sure=0;pr();leave();myLine=rid();store.set('ac-line',myLine);await openLine();if(role==='owner'&&ch)$('#state').textContent=PR[lang][3]};
const r3=render;render=()=>{r3();pr()};pr();

/* Merak kartı */
const TS={tr:['Peki sırada ne var?','Sesini duydun, yüzünü gördün…','Şimdilik sır. Dilimizin ucunda.'],
en:['So what comes next?','You’ve heard them. You’ve seen them…','Still a secret. It’s on the tip of our tongue.'],
ar:['وما التالي؟','سمعت صوته ورأيت وجهه…','ما زال سراً. إنه على طرف لساننا.'],
ku:['Ya li dorê çi ye?','Te dengê wî bihîst, rûyê wî dît…','Hîn sir e. Li ser serê zimanê me ye.'],
es:['¿Y ahora qué viene?','Ya has oído su voz y visto su cara…','Aún es secreto. Lo tenemos en la punta de la lengua.'],
ka:['და შემდეგ რა იქნება?','ხმა გაიგონე, სახე ნახე…','ჯერ საიდუმლოა. ენის წვერზე გვადგას.']};
let told=false;function tz(){$('#tz1').textContent=TS[lang][0];$('#tz2').textContent=TS[lang][told?2:1]}
$('#tzb').onclick=()=>{told=!told;tz()};const r4=render;render=()=>{r4();tz()};tz();

const LT={tr:'İleri tarihe bırak',en:'Leave it for later',ar:'اتركها لوقت لاحق',ku:'Ji bo paşê bihêle',es:'Dejar para más tarde',ka:'დატოვე მომავლისთვის'};
const r9=render;render=()=>{r9();$('#later').textContent='🕰️ '+LT[lang]};$('#later').textContent='🕰️ '+LT[lang];
