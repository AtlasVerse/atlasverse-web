(() => {
const C = window.AV_CONFIG, root = document.documentElement, $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const MAIL = "atlas@atlasverse.co.uk";
const store = { get(k){ try { return localStorage.getItem(k) } catch { return null } }, set(k,v){ try { localStorage.setItem(k,v) } catch {} } };
const COLOURS = ["boy","cagla","lady"], NAMES = { boy:"Boy", cagla:"Çağla", lady:"Lady" };
let ready = false, cycle = "m";
const L = (en,tr) => root.lang === "tr" ? tr : en;
const priceId = p => C.prices[p] && C.prices[p][cycle];
const canBuy = p => C.salesEnabled && ready && !!priceId(p);

function labels(){
  $$("[data-plan]").forEach(b => b.textContent = canBuy(b.dataset.plan) ? L("Subscribe","Abone ol") : L("Join early access","Erken erişime katıl"));
  const all = ["starter","pro","team"].every(canBuy);
  $$(".presale").forEach(e => e.hidden = all);
}
function colour(n){ if (!COLOURS.includes(n)) n = "boy"; root.dataset.colour = n; const b = $("#colourBtn"); b.textContent = NAMES[n][0]; b.title = NAMES[n]; b.setAttribute("aria-label","Colour theme: " + NAMES[n]) }
function mode(m){ root.dataset.mode = m; $("#modeBtn").textContent = m === "dark" ? "☾" : "☀" }
function lang(l){ root.lang = l; $("#langBtn").textContent = l === "en" ? "TR" : "EN"; labels() }
function setCycle(c){ cycle = c; root.dataset.cycle = c; $$("[data-cycle]").forEach(b => b !== root && b.setAttribute("aria-pressed", b.dataset.cycle === c)); labels() }

function waitlist(plan){
  const d = document.createElement("dialog");
  d.innerHTML = `<h3>${L("Early access","Erken erişim")}: DOSHPAY ${plan[0].toUpperCase()+plan.slice(1)}</h3>
  <form><input type="email" name="email" required placeholder="${L("Your email","E-posta adresiniz")}">
  <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
  <label><input type="checkbox" required><span>${L("Email me about this plan, as described in the","Bu paketle ilgili bana yazılsın:")} <a href="/privacy/">${L("Privacy Policy","Gizlilik Politikası")}</a>.</span></label>
  <div class="actions"><button class="btn primary">${L("Send","Gönder")}</button><button class="btn" type="button" data-close>${L("Close","Kapat")}</button></div><p role="status"></p></form>`;
  document.body.append(d); d.showModal();
  d.addEventListener("close", () => d.remove());
  d.querySelector("[data-close]").onclick = () => d.close();
  d.querySelector("form").onsubmit = async e => {
    e.preventDefault();
    const f = e.target, s = f.querySelector("[role=status]"), email = f.elements.email.value;
    if (!C.waitlistUrl) {
      s.textContent = L("Your email app will open. Press send to finish.","E-posta uygulamanız açılacak. Tamamlamak için gönderin.");
      location.href = `mailto:${MAIL}?subject=${encodeURIComponent("DOSHPAY early access: " + plan)}&body=${encodeURIComponent(email)}`; return;
    }
    try {
      const r = await fetch(C.waitlistUrl, { method:"POST", body:new URLSearchParams({ email, plan, lang:root.lang, website:f.elements.website.value }) });
      if (!r.ok) throw 0;
      s.textContent = L("Thank you. You are on the list.","Teşekkürler. Listeye eklendiniz."); f.querySelector(".primary").disabled = true;
    } catch { s.textContent = L("It could not be sent. Please email ","Gönderilemedi. Lütfen yazın: ") + MAIL }
  };
}

function consent(id){
  const d = document.createElement("dialog");
  d.innerHTML = `<h3>${L("Before checkout","Ödemeden önce")}</h3><form><label><input type="checkbox" required><span>${L("I agree to the","Kabul ediyorum:")} <a href="/terms/" target="_blank">${L("Terms & Conditions","Kullanım Koşulları")}</a> ${L("and the","ve")} <a href="/refunds/" target="_blank">${L("Refund Policy","İade Politikası")}</a>.</span></label>
  <div class="actions"><button class="btn primary">${L("Continue to payment","Ödemeye geç")}</button><button class="btn" type="button" data-close>${L("Close","Kapat")}</button></div></form>`;
  document.body.append(d); d.showModal();
  d.addEventListener("close", () => d.remove());
  d.querySelector("[data-close]").onclick = () => d.close();
  d.querySelector("form").onsubmit = e => { e.preventDefault(); d.close(); Paddle.Checkout.open({ items:[{ priceId:id, quantity:1 }], settings:{ displayMode:"overlay", locale:root.lang, theme:root.dataset.mode } }) };
}

$("#colourBtn").onclick = () => { const n = COLOURS[(COLOURS.indexOf(root.dataset.colour)+1) % 3]; colour(n); store.set("colour", n) };
$("#modeBtn").onclick = () => { const m = root.dataset.mode === "dark" ? "light" : "dark"; mode(m); store.set("mode", m) };
$("#langBtn").onclick = () => { const l = root.lang === "en" ? "tr" : "en"; lang(l); store.set("lang", l) };
$$("button[data-cycle]").forEach(b => b.onclick = () => setCycle(b.dataset.cycle));
$$("[data-plan]").forEach(b => b.onclick = () => {
  const p = b.dataset.plan;
  if (!canBuy(p)) return waitlist(p);
  consent(priceId(p));
});
colour(store.get("colour") || "boy");
mode(store.get("mode") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
lang(store.get("lang") || ((navigator.language||"").startsWith("tr") ? "tr" : "en"));
setCycle("m");

/* Paddle.js is loaded on every page once a token exists (also serves Paddle payment links) */
if (C.paddleToken) {
  const s = document.createElement("script"); s.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
  s.onload = () => { try { if (C.paddleToken.startsWith("test_")) Paddle.Environment.set("sandbox"); Paddle.Initialize({ token:C.paddleToken }); ready = true; labels() } catch (e) { console.error(e) } };
  document.head.append(s);
}
})();
