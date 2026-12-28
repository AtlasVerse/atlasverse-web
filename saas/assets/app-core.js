window.AV = (() => {
const C = window.AV_CONFIG || {}, demo = !C.supabaseUrl;
const ls = { get(k){ try { return localStorage.getItem(k) } catch { return null } }, set(k,v){ try { localStorage.setItem(k,v) } catch {} }, del(k){ try { localStorage.removeItem(k) } catch {} } };
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random());
let session = null;
try { session = JSON.parse(ls.get("av_session") || "null") } catch {}
async function raw(path, opt = {}) {
  const r = await fetch(C.supabaseUrl + path, { ...opt, headers: { apikey: C.supabaseKey, "Content-Type": "application/json", ...(session ? { Authorization: "Bearer " + session.access_token } : {}), ...(opt.headers || {}) } });
  if (!r.ok) throw new Error((await r.text()).slice(0, 300));
  return r.status === 204 ? null : r.json();
}
function save(s){ session = s; s ? ls.set("av_session", JSON.stringify(s)) : ls.del("av_session") }
function fromHash(){
  const h = new URLSearchParams(location.hash.slice(1));
  if (!h.get("access_token")) return false;
  save({ access_token: h.get("access_token"), refresh_token: h.get("refresh_token"), expires_at: Date.now() + (Number(h.get("expires_in")) || 3600) * 1000 });
  history.replaceState(null, "", location.pathname); return true;
}
async function refresh(){
  if (!session) return false;
  if (session.expires_at - Date.now() > 60000) return true;
  try { const r = await raw("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: JSON.stringify({ refresh_token: session.refresh_token }) });
    save({ access_token: r.access_token, refresh_token: r.refresh_token, expires_at: Date.now() + r.expires_in * 1000 }); return true } catch { save(null); return false }
}
const demoKey = t => "av_demo_" + t, demoRead = t => { try { return JSON.parse(ls.get(demoKey(t)) || "[]") } catch { return [] } };
const api = {
  demo,
  signedIn: () => demo || !!session,
  fromHash,
  refresh,
  async magicLink(email){ await raw("/auth/v1/otp", { method: "POST", body: JSON.stringify({ email, create_user: true, email_redirect_to: location.origin + "/app/" }) }) },
  async me(){ if (demo) return { email: "demo" }; return raw("/auth/v1/user") },
  signOut(){ save(null) },
  async list(t){
    if (demo) return demoRead(t).sort((a,b) => b.created_at.localeCompare(a.created_at));
    return raw(`/rest/v1/${t}?select=*&order=created_at.desc&limit=1000`);
  },
  async insert(t, row){
    if (demo) { if (t === "customers" && demoRead(t).length >= 50) throw new Error("limit"); const r = { id: uid(), created_at: new Date().toISOString(), share_token: null, ...row }; ls.set(demoKey(t), JSON.stringify([...demoRead(t), r])); return r }
    return (await raw(`/rest/v1/${t}`, { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify(row) }))[0];
  },
  async update(t, id, patch){
    if (demo) { ls.set(demoKey(t), JSON.stringify(demoRead(t).map(r => r.id === id ? { ...r, ...patch } : r))); return }
    await raw(`/rest/v1/${t}?id=eq.${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(patch) });
  },
  async remove(t, id){
    if (demo) { ls.set(demoKey(t), JSON.stringify(demoRead(t).filter(r => r.id !== id && !(t === "customers" && r.customer_id === id)))); if (t === "customers") ls.set(demoKey("invoices"), JSON.stringify(demoRead("invoices").filter(r => r.customer_id !== id))); return }
    await raw(`/rest/v1/${t}?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" });
  },
  async deleteAccount(){ if (demo) { ["customers","invoices"].forEach(t => ls.del(demoKey(t))); return } await raw("/rest/v1/rpc/delete_my_account", { method: "POST", body: "{}" }); save(null) },
  async shared(token){ return raw("/rest/v1/rpc/get_shared_invoice", { method: "POST", body: JSON.stringify({ t: token }) }) },
  uid
};
return api;
})();
