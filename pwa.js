(()=>{
const CS=document.currentScript,D=(CS&&CS.dataset)||{},NAME=D.name||"DOSHPAY",BG=D.bg||"#0b1b4d",AC=D.accent||"#e8c46a",AC2=D.accentText||"#0b1b4d";
if(D.sw&&"serviceWorker" in navigator) addEventListener("load",()=>navigator.serviceWorker.register(D.sw).catch(()=>{}));
if(matchMedia("(display-mode: standalone)").matches||navigator.standalone) return;
try{ if(localStorage.getItem("av_pwa_no")) return }catch{}
const tr=()=>document.documentElement.lang==="tr";
const T=(en,t)=>tr()?t:en;
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
let dp=null;
const css=document.createElement("style");
css.textContent=".pwa-bar{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:60;display:flex;gap:8px;align-items:center;background:"+BG+";color:#fff;border-radius:999px;padding:8px 8px 8px 16px;box-shadow:0 6px 24px #0006;font:600 14px system-ui,sans-serif;max-width:calc(100vw - 24px);white-space:nowrap}.pwa-bar button{border:0;border-radius:999px;padding:9px 16px;font:700 14px system-ui,sans-serif;cursor:pointer}.pwa-go{background:"+AC+";color:"+AC2+"}.pwa-x{background:transparent;color:#fff;padding:9px 11px!important}.pwa-sh{position:fixed;inset:0;z-index:2147483647;background:#0008;display:flex;align-items:flex-end;justify-content:center}.pwa-sh div{background:#fff;color:#111;width:100%;max-width:520px;border-radius:20px 20px 0 0;padding:22px 20px 26px;font:15px/1.6 system-ui,sans-serif}.pwa-sh b{display:block;font-size:17px;margin-bottom:8px}.pwa-sh button{margin-top:14px;border:0;border-radius:999px;padding:11px 22px;background:"+BG+";color:#fff;font:700 14px system-ui,sans-serif}";
document.head.append(css);
let bar=null;
function sheet(){
  const s=document.createElement("div");s.className="pwa-sh";
  s.innerHTML="<div><b></b><p></p><button></button></div>";
  s.querySelector("b").textContent=T("Install "+NAME,NAME+"'i yükle");
  s.querySelector("p").textContent=ios?T("Tap the Share button in Safari, then choose “Add to Home Screen”.","Safari'de Paylaş düğmesine dokun, sonra “Ana Ekrana Ekle”yi seç."):T("Open your browser menu (⋮) and choose “Install app” or “Add to Home screen”.","Tarayıcı menüsünü (⋮) aç ve “Uygulamayı yükle” ya da “Ana ekrana ekle”yi seç.");
  s.querySelector("button").textContent=T("OK","Tamam");
  const H=document.documentElement;H.classList.add("davet-acik");
  s.onclick=e=>{if(e.target===s||e.target.tagName==="BUTTON"){s.remove();H.classList.remove("davet-acik")}};
  document.body.append(s);
}
function show(){
  if(bar||!document.body)return;
  bar=document.createElement("div");bar.className="pwa-bar";
  const t=document.createElement("span"),g=document.createElement("button"),x=document.createElement("button");
  g.className="pwa-go";x.className="pwa-x";x.textContent="✕";x.setAttribute("aria-label","Close");
  const label=()=>{t.textContent=T("Install the app","Uygulamayı yükle");g.textContent=T("Install","Yükle")};label();
  new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  g.onclick=async()=>{ if(dp){dp.prompt();try{await dp.userChoice}catch{}dp=null;bar.remove();bar=null}else sheet() };
  x.onclick=()=>{try{localStorage.setItem("av_pwa_no","1")}catch{}bar.remove();bar=null};
  bar.append(t,g,x);document.body.append(bar);
}
addEventListener("beforeinstallprompt",e=>{e.preventDefault();dp=e;show()});
addEventListener("appinstalled",()=>{if(bar){bar.remove();bar=null}});
addEventListener("load",()=>setTimeout(()=>{if(!bar)show()},1500));
})();
