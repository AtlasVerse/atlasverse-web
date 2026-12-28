(async () => {
const el = document.getElementById("view"), A = window.AV, lang = () => document.documentElement.lang;
const t = new URLSearchParams(location.search).get("t");
const S = { en:{h:"Shared record",none:"This link is not available.",n:"Number",c:"Customer",a:"Amount",i:"Issued",d:"Due",s:"Status",note:"Read-only record shared from DOSHPAY. It is not a statutory invoice and no payment can be made here."}, tr:{h:"Paylaşılan kayıt",none:"Bu bağlantı kullanılamıyor.",n:"Numara",c:"Müşteri",a:"Tutar",i:"Düzenleme",d:"Vade",s:"Durum",note:"DOSHPAY'den paylaşılan salt okunur kayıt. Resmî fatura değildir ve burada ödeme yapılamaz."} };
const row = (k, v) => { const p = document.createElement("p"); const b = document.createElement("b"); b.textContent = k + ": "; p.append(b, document.createTextNode(v ?? "—")); return p };
async function show() {
  const s = S[lang()] || S.en; el.replaceChildren();
  const box = document.createElement("div"); box.className = "form"; const h2 = document.createElement("h2"); h2.textContent = s.h; box.append(h2);
  let r = null; try { if (t && /^[0-9a-f-]{36}$/i.test(t) && !A.demo) r = await A.shared(t) } catch {}
  if (!r) { box.append(row("", s.none)) } else {
    let amt = r.amount + " " + r.currency; try { amt = new Intl.NumberFormat(lang() === "tr" ? "tr-TR" : "en-GB", { style: "currency", currency: r.currency }).format(r.amount) } catch {}
    box.append(row(s.n, r.number), row(s.c, r.customer), row(s.a, amt), row(s.i, r.issue_date), row(s.d, r.due_date), row(s.s, r.status));
  }
  const n = document.createElement("p"); n.className = "note"; n.textContent = s.note; box.append(n); el.append(box);
}
document.getElementById("langBtn").addEventListener("click", show); show();
})();
