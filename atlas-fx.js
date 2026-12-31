/* AtlasVerse ortak kur kütüphanesi (bilgi amaçlı günlük referans kurlar; ödeme/işlem kuru değildir).
   Kullanım:
     AtlasFX.latest('TRY').then(r => r.rates.USD)       // 1 TRY = ? USD
     AtlasFX.convert(100, 'GBP', 'USD')                  // en son kurla çevir
     AtlasFX.series('GBP','USD', '2026-01-01','2026-12-31') // günlük seri [{day, rate}]
   HTML: <span data-fx="USD>TRY"></span>  -> "1 USD = 51.84 TRY" (data-fx-amount="100" ile tutar da verilebilir)
   Yalnızca herkese açık (publishable) anahtar kullanılır. */
(function () {
  if (window.AtlasFX) return;
  var URL_ = 'https://wnlskzjsyaxmgiakvwop.supabase.co/rest/v1/rpc/';
  var KEY = 'sb_publishable_tc_F3JEaRh2fmW4Ybj879g_Xet1thxA';
  var cache = {};
  function rpc(fn, body) {
    var k = fn + JSON.stringify(body);
    if (cache[k]) return cache[k];
    // Kurlar günde bir güncellenir: tarayıcıda 6 saat saklanır (milyonlarca ziyaretçide sunucuya binen yükü keser); sunucu yanıt vermezse eski kayıt kullanılır.
    var sk = 'atlas_fx_' + k, TTL = 6 * 3600 * 1000, old = null;
    try { old = JSON.parse(localStorage.getItem(sk) || 'null'); } catch (e) {}
    if (old && Date.now() - old.t < TTL) { cache[k] = Promise.resolve(old.d); return cache[k]; }
    cache[k] = fetch(URL_ + fn, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: KEY, Authorization: 'Bearer ' + KEY }, body: JSON.stringify(body) })
      .then(function (r) { if (!r.ok) throw new Error('fx ' + r.status); return r.json(); })
      .then(function (d) { try { localStorage.setItem(sk, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {} return d; })
      .catch(function (e) { if (old) return old.d; delete cache[k]; throw e; });
    return cache[k];
  }
  function up(x) { return String(x || '').toUpperCase(); }
  var FX = {
    latest: function (base) {
      base = up(base || 'TRY');
      return rpc('atlas_fx_latest', { p_base: base }).then(function (rows) {
        var o = { base: base, day: rows.length ? rows[0].day : null, rates: {} };
        rows.forEach(function (r) { o.rates[r.quote] = Number(r.rate); });
        return o;
      });
    },
    series: function (base, quote, from, to) {
      return rpc('atlas_fx_get', { p_base: up(base), p_quote: up(quote), p_from: from || null, p_to: to || null })
        .then(function (rows) { return rows.map(function (r) { return { day: r.day, rate: Number(r.rate) }; }); });
    },
    rate: function (from, to) {
      from = up(from); to = up(to);
      if (from === to) return Promise.resolve(1);
      return FX.latest(from).then(function (o) { return o.rates[to]; });
    },
    convert: function (amount, from, to) {
      return FX.rate(from, to).then(function (r) { return r == null ? null : amount * r; });
    },
    fill: function (root) {
      var els = (root || document).querySelectorAll('[data-fx]');
      Array.prototype.forEach.call(els, function (el) {
        var p = (el.getAttribute('data-fx') || '').split('>');
        if (p.length !== 2) return;
        var amt = parseFloat(el.getAttribute('data-fx-amount') || '1') || 1;
        FX.convert(amt, p[0], p[1]).then(function (v) {
          if (v == null) return;
          var d = v >= 100 ? 2 : v >= 1 ? 3 : 5;
          el.textContent = amt + ' ' + up(p[0]) + ' = ' + v.toLocaleString('en-GB', { maximumFractionDigits: d }) + ' ' + up(p[1]);
        }).catch(function () {});
      });
    }
  };
  window.AtlasFX = FX;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { FX.fill(); });
  else FX.fill();
})();
