// Aktarma (TURN) bilgisi: anahtar Vercel ortam değişkeninde durur, depoya/sayfaya yazılmaz.
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const app = process.env.METERED_APP, key = process.env.METERED_KEY;
  const stun = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
  if (!app || !key || !/^[a-z0-9-]+$/i.test(app)) return res.status(200).json({ relay: false, iceServers: stun });
  try {
    const r = await fetch(`https://${app}.metered.live/api/v1/turn/credentials?apiKey=${encodeURIComponent(key)}`);
    const list = await r.json();
    if (!r.ok || !Array.isArray(list)) throw new Error('turn');
    return res.status(200).json({ relay: true, iceServers: [...stun, ...list] });
  } catch (e) {
    return res.status(200).json({ relay: false, iceServers: stun });
  }
}
