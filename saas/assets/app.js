(() => {
const A = window.AV, root = document.documentElement, el = document.getElementById("app");
const T = {
 en:{title:"Your workspace",dash:"Overview",inv:"Invoices",cus:"Customers",out:"Outstanding",over:"Overdue",soon:"Due in 7 days",paid:"Paid",none:"Nothing here yet.",add:"Add",newInv:"New invoice record",newCus:"New customer",name:"Name",email:"Email",cur:"Currency",num:"Number",amt:"Amount",cust:"Customer",issue:"Issue date",due:"Due date",status:"Status",notes:"Notes",save:"Save",cancel:"Cancel",del:"Delete",pick:"Choose",
  draft:"draft",sent:"sent",paidS:"paid",overdueS:"overdue",share:"Share view",copied:"Link copied",shareDemo:"Sharing needs a real account.",signin:"Sign in",sendLink:"Email me a sign-in link",sent2:"Check your inbox for the sign-in link.",out2:"Sign out",
  demo:"Demo mode: your data stays only in this browser. It is not saved to a server.",need:"Add a customer first.",limit:"Customer limit reached for your plan.",err:"Something went wrong. Try again.",
  note:"Records are for your own administration. DOSHPAY does not hold or move money, and drafts are not statutory invoices.",delAcc:"Delete my account and data",confirm:"Delete? This cannot be undone.",due7:"Upcoming and overdue",dueIn:"due",help:"Help centre",set:"Settings",helpSub:"Short guides. For anything else, email us.",biz:"Business name",defCur:"Default currency",supp:"Support email",saved:"Saved",plan:"Your plan",planV:"Early access · up to 50 customers",used:"Customers used",g1:"Add your first customer",g1t:"Open Customers, enter a name and a default currency, then save.",g2:"Record an invoice",g2t:"Open Invoices, choose the customer, enter number, amount and due date. Mark it sent when you send it.",g3:"What the statuses mean",g3t:"Draft: not sent yet. Sent: waiting for payment. Overdue: sent and past its due date. Paid: you received the money, outside DOSHPAY.",g4:"Share a record",g4t:"Use Share view on an invoice to copy a read-only link. It cannot take payments. Needs a signed-in account.",g5:"Your data",g5t:"Delete your account and all data any time under Settings. Contact:",mail:"Email support"},
 tr:{title:"Çalışma alanınız",dash:"Özet",inv:"Faturalar",cus:"Müşteriler",out:"Bekleyen",over:"Gecikmiş",soon:"7 gün içinde",paid:"Ödenen",none:"Henüz bir şey yok.",add:"Ekle",newInv:"Yeni fatura kaydı",newCus:"Yeni müşteri",name:"Ad",email:"E-posta",cur:"Para birimi",num:"Numara",amt:"Tutar",cust:"Müşteri",issue:"Düzenleme tarihi",due:"Vade tarihi",status:"Durum",notes:"Notlar",save:"Kaydet",cancel:"Vazgeç",del:"Sil",pick:"Seçin",
  draft:"taslak",sent:"gönderildi",paidS:"ödendi",overdueS:"gecikmiş",share:"Paylaşım görünümü",copied:"Bağlantı kopyalandı",shareDemo:"Paylaşım için gerçek hesap gerekir.",signin:"Giriş yap",sendLink:"Giriş bağlantısı gönder",sent2:"Gelen kutunuza giriş bağlantısı gönderildi.",out2:"Çıkış",
  demo:"Demo modu: verileriniz yalnızca bu tarayıcıda durur, sunucuya kaydedilmez.",need:"Önce bir müşteri ekleyin.",limit:"Paketinizin müşteri sınırına ulaşıldı.",err:"Bir sorun oldu. Tekrar deneyin.",
  note:"Kayıtlar kendi idari işleriniz içindir. DOSHPAY para tutmaz veya aktarmaz; taslaklar resmî fatura değildir.",delAcc:"Hesabımı ve verilerimi sil",confirm:"Silinsin mi? Geri alınamaz.",due7:"Yaklaşan ve geciken",dueIn:"vade",help:"Yardım merkezi",set:"Ayarlar",helpSub:"Kısa rehberler. Gerisi için bize yazın.",biz:"İşletme adı",defCur:"Varsayılan para birimi",supp:"Destek e-postası",saved:"Kaydedildi",plan:"Paketiniz",planV:"Erken erişim · 50 müşteriye kadar",used:"Kullanılan müşteri",g1:"İlk müşterinizi ekleyin",g1t:"Müşteriler bölümünü açın, ad ve varsayılan para birimini yazıp kaydedin.",g2:"Fatura kaydı oluşturun",g2t:"Faturalar bölümünde müşteriyi seçin; numara, tutar ve vade tarihini girin. Gönderince durumu \"gönderildi\" yapın.",g3:"Durumlar ne demek",g3t:"Taslak: henüz gönderilmedi. Gönderildi: ödeme bekliyor. Gecikmiş: gönderilmiş ve vadesi geçmiş. Ödendi: parayı DOSHPAY dışında aldınız.",g4:"Kayıt paylaşın",g4t:"Faturada Paylaşım görünümü ile salt okunur bağlantı kopyalayın. Ödeme alınamaz. Giriş yapılmış hesap gerekir.",g5:"Verileriniz",g5t:"Hesabınızı ve tüm verilerinizi istediğiniz zaman Ayarlar bölümünden silebilirsiniz. İletişim:",mail:"Destek e-postası"}
};
const L = k => (T[root.lang] || T.en)[k];
const CURS = ["GBP","USD","EUR","TRY","AED","SAR"], STATUS = ["draft","sent","paid"];
const h = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const [k,v] of Object.entries(attrs)) k === "class" ? e.className = v : k.startsWith("on") ? e.addEventListener(k.slice(2), v) : e.setAttribute(k, v); kids.flat().forEach(x => e.append(x instanceof Node ? x : document.createTextNode(x ?? ""))); return e };
const money = (n, c) => { try { return new Intl.NumberFormat(root.lang === "tr" ? "tr-TR" : "en-GB", { style: "currency", currency: c }).format(n) } catch { return n + " " + c } };
const today = () => new Date().toISOString().slice(0,10);
const eff = i => i.status === "sent" && i.due_date && i.due_date < today() ? "overdue" : i.status;
const stLabel = s => ({ draft: L("draft"), sent: L("sent"), paid: L("paidS"), overdue: L("overdueS") })[s];
const SET = { get(){ try { return { business: "", currency: "GBP", support: "", ...JSON.parse(localStorage.getItem("av_settings") || "{}") } } catch { return { business: "", currency: "GBP", support: "" } } }, put(v){ try { localStorage.setItem("av_settings", JSON.stringify(v)) } catch {} } };
let tab = "dash", data = { customers: [], invoices: [] };

function pick(title, options, labels = {}) {
  return new Promise(res => {
    const d = h("dialog", { class: "sheet" }, h("h3", {}, title), h("div", { class: "opts" }, options.map(o => h("button", { type: "button", class: "pill", onclick: () => { d.close(); res(o) } }, labels[o] || o))));
    d.addEventListener("close", () => { d.remove(); res(null) }); document.body.append(d); d.showModal();
  });
}
function chipField(label, get, set, options, labels) {
  const b = h("button", { type: "button", class: "btn chipbtn" });
  const paint = () => { b.replaceChildren(h("span", {}, (labels && labels[get()]) || get() || L("pick")), h("span", {}, "▾")) }; paint();
  b.onclick = async () => { const v = await pick(label, options, labels); if (v) { set(v); paint() } };
  return h("label", {}, label, b);
}
const input = (label, name, type = "text", val = "", extra = {}) => h("label", {}, label, h("input", { name, type, value: val, ...extra }));
async function load() { [data.customers, data.invoices] = await Promise.all([A.list("customers"), A.list("invoices")]) }
const cname = id => (data.customers.find(c => c.id === id) || {}).name || "?";

function dashboard() {
  const open = data.invoices.filter(i => ["sent"].includes(i.status)), by = {};
  open.forEach(i => by[i.currency] = (by[i.currency] || 0) + Number(i.amount));
  const overdue = data.invoices.filter(i => eff(i) === "overdue"), in7 = new Date(Date.now() + 7*864e5).toISOString().slice(0,10);
  const soon = open.filter(i => i.due_date && i.due_date >= today() && i.due_date <= in7), paid = data.invoices.filter(i => i.status === "paid").length;
  const list = [...overdue, ...soon];
  return [h("div", { class: "stats" },
    h("div", { class: "stat" }, h("b", {}, Object.keys(by).length ? Object.entries(by).map(([c,v]) => money(v,c)).join(" · ") : "—"), h("span", {}, L("out"))),
    h("div", { class: "stat" }, h("b", {}, overdue.length), h("span", {}, L("over"))),
    h("div", { class: "stat" }, h("b", {}, soon.length), h("span", {}, L("soon"))),
    h("div", { class: "stat" }, h("b", {}, paid), h("span", {}, L("paid")))),
   h("h3", {}, L("due7")), list.length ? list.map(invRow) : h("p", { class: "empty" }, L("none"))];
}
function invRow(i) {
  const s = eff(i);
  return h("div", { class: "row" }, h("div", {}, h("b", {}, i.number + " · " + cname(i.customer_id)), h("small", {}, L("dueIn") + ": " + (i.due_date || "—"))),
    h("div", { class: "actions" }, h("span", { class: "badge b-" + s }, stLabel(s)), h("b", {}, money(i.amount, i.currency)),
      s !== "paid" ? h("button", { class: "pill mini", onclick: async () => { await A.update("invoices", i.id, { status: "paid" }); await refreshView() } }, "✓ " + L("paidS")) : "",
      h("button", { class: "pill mini", onclick: () => share(i) }, L("share")),
      h("button", { class: "pill mini", onclick: async () => { if (confirm(L("confirm"))) { await A.remove("invoices", i.id); await refreshView() } } }, L("del"))));
}
async function share(i) {
  if (A.demo) return alert(L("shareDemo"));
  let t = i.share_token; if (!t) { t = A.uid(); await A.update("invoices", i.id, { share_token: t }) }
  const url = location.origin + "/app/view/?t=" + t;
  try { await navigator.clipboard.writeText(url); alert(L("copied") + "\n" + url) } catch { prompt(L("share"), url) }
}
function invoiceForm() {
  if (!data.customers.length) return h("p", { class: "empty" }, L("need"));
  const st = { customer_id: data.customers[0].id, currency: data.customers[0].currency || "GBP", status: "draft" }, names = Object.fromEntries(data.customers.map(c => [c.id, c.name]));
  const next = "INV-" + String(data.invoices.length + 1).padStart(4, "0");
  const f = h("form", { class: "form" }, h("h3", {}, L("newInv")),
    chipField(L("cust"), () => st.customer_id, v => st.customer_id = v, data.customers.map(c => c.id), names),
    h("div", { class: "two" }, input(L("num"), "number", "text", next, { required: "", maxlength: 40 }), input(L("amt"), "amount", "number", "", { required: "", min: 0, step: "0.01", inputmode: "decimal" })),
    chipField(L("cur"), () => st.currency, v => st.currency = v, CURS),
    h("div", { class: "two" }, input(L("issue"), "issue_date", "date", today()), input(L("due"), "due_date", "date", "")),
    chipField(L("status"), () => st.status, v => st.status = v, STATUS, { draft: L("draft"), sent: L("sent"), paid: L("paidS") }),
    h("label", {}, L("notes"), h("textarea", { name: "notes", maxlength: 2000, rows: 2 })),
    h("div", { class: "actions" }, h("button", { class: "btn primary" }, L("save"))));
  f.onsubmit = async e => { e.preventDefault(); const v = f.elements;
    try { await A.insert("invoices", { customer_id: st.customer_id, number: v.number.value.trim(), amount: Number(v.amount.value), currency: st.currency, issue_date: v.issue_date.value || today(), due_date: v.due_date.value || null, status: st.status, notes: v.notes.value.trim() || null }); await refreshView() } catch { alert(L("err")) } };
  return f;
}
function customerForm() {
  const st = { currency: SET.get().currency };
  const f = h("form", { class: "form" }, h("h3", {}, L("newCus")), input(L("name"), "name", "text", "", { required: "", maxlength: 200 }), input(L("email"), "email", "email", "", { maxlength: 254 }),
    chipField(L("cur"), () => st.currency, v => st.currency = v, CURS), h("div", { class: "actions" }, h("button", { class: "btn primary" }, L("save"))));
  f.onsubmit = async e => { e.preventDefault(); const v = f.elements;
    try { await A.insert("customers", { name: v.name.value.trim(), email: v.email.value.trim() || null, currency: st.currency }); await refreshView() } catch (x) { alert(/limit/i.test(x.message) ? L("limit") : L("err")) } };
  return f;
}
function helpView() {
  const g = [["g1","g1t"],["g2","g2t"],["g3","g3t"],["g4","g4t"],["g5","g5t"]];
  return [h("p", { class: "muted" }, L("helpSub")), g.map(([a,b], n) => h("details", { class: "row guide" }, h("summary", {}, (n+1) + ". " + L(a)), h("p", {}, L(b) + (a === "g5" ? " " : ""), a === "g5" ? h("a", { href: "mailto:atlas@atlasverse.co.uk" }, "atlas@atlasverse.co.uk") : ""))),
    h("p", {}, h("a", { class: "btn primary", href: "mailto:atlas@atlasverse.co.uk" }, L("mail")))];
}
function settingsView() {
  const v = SET.get(), st = { currency: v.currency };
  const f = h("form", { class: "form" }, input(L("biz"), "business", "text", v.business, { maxlength: 120 }), chipField(L("defCur"), () => st.currency, x => st.currency = x, CURS), input(L("supp"), "support", "email", v.support, { maxlength: 254 }), h("div", { class: "actions" }, h("button", { class: "btn primary" }, L("save"))), h("p", { role: "status" }));
  f.onsubmit = e => { e.preventDefault(); SET.put({ business: f.elements.business.value.trim(), currency: st.currency, support: f.elements.support.value.trim() }); f.querySelector("[role=status]").textContent = L("saved") };
  return [f, h("div", { class: "stats" }, h("div", { class: "stat" }, h("b", {}, L("planV")), h("span", {}, L("plan"))), h("div", { class: "stat" }, h("b", {}, data.customers.length + " / 50"), h("span", {}, L("used")))),
    h("p", {}, h("button", { class: "pill mini", onclick: async () => { if (confirm(L("confirm"))) { await A.deleteAccount(); location.reload() } } }, L("delAcc")))];
}
function body() {
  if (tab === "help") return helpView();
  if (tab === "set") return settingsView();
  if (tab === "dash") return dashboard();
  if (tab === "inv") return [invoiceForm(), data.invoices.length ? data.invoices.map(invRow) : h("p", { class: "empty" }, L("none"))];
  return [customerForm(), data.customers.length ? data.customers.map(c => h("div", { class: "row" }, h("div", {}, h("b", {}, c.name), h("small", {}, (c.email || "—") + " · " + c.currency)),
    h("button", { class: "pill mini", onclick: async () => { if (confirm(L("confirm"))) { await A.remove("customers", c.id); await refreshView() } } }, L("del")))) : h("p", { class: "empty" }, L("none"))];
}
async function refreshView() { await load(); paint() }
function paint() {
  const tabs = [["dash","▦","dash"],["inv","▤","inv"],["cus","♙","cus"],["help","?","help"],["set","⚙","set"]];
  el.replaceChildren(h("div", { class: "shell" },
    h("nav", { class: "tabs side" }, tabs.map(([k,i,l]) => h("button", { class: "pill", "aria-pressed": String(tab === k), onclick: () => { tab = k; paint() } }, h("span", { class: "ico" }, i), L(l)))),
    h("div", { class: "main" },
      h("div", { class: "bar2" }, h("h2", {}, SET.get().business || L("title")), h("div", { class: "actions" }, A.demo ? "" : h("button", { class: "pill", onclick: () => { A.signOut(); boot() } }, L("out2")))),
      A.demo ? h("div", { class: "banner" }, L("demo")) : "",
      ...[body()].flat(Infinity), h("p", { class: "note" }, L("note")))));
}
function login() {
  const f = h("form", { class: "form" }, h("h2", {}, L("signin")), input(L("email"), "email", "email", "", { required: "", autocomplete: "email" }), h("button", { class: "btn primary" }, L("sendLink")), h("p", { role: "status" }));
  f.onsubmit = async e => { e.preventDefault(); try { await A.magicLink(f.elements.email.value.trim()); f.querySelector("[role=status]").textContent = L("sent2") } catch { f.querySelector("[role=status]").textContent = L("err") } };
  el.replaceChildren(f);
}
async function boot() {
  A.fromHash();
  if (!A.demo && !(await A.refresh())) return login();
  try { await load() } catch { if (!A.demo) { A.signOut(); return login() } }
  paint();
}
document.getElementById("langBtn").addEventListener("click", () => { A.signedIn() ? paint() : login() });
boot();
})();
