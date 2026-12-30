# CasanovaHediye API v1

Bağlantı: `https://atlasverse.co.uk/casanovagift/hediye-karti/?olay=&dil=&alici=&gonderen=&kaynak=`

- `olay`: mezuniyet, yildonumu, aile, gonul, dogum
- `dil`: tr, en, ar, ku, es, ka (boşsa cihaz dili)

Betik: `<script src="/casanovagift/hediye-api.js" data-kaynak="ad" data-dugme="gonul" defer></script>`
JS: `CasanovaHediye.adres({olay:'aile'})`, `CasanovaHediye.ac({olay:'dogum'})`

iframe mesajları (`postMessage`): `{k:'casanova-hediye', v:1, tip:'kart'|'indir'|'puan'|'teslim'|'tavsiye', olay, puan?}`

## Bildirim
Supabase `rpc/cg_hediye_olay(p_tip, p_olay, p_dil, p_puan)` → atlascall_notify → Telegram (saatte en çok 30). İsim ve mesaj gönderilmez.

Henüz yok: e-posta ve otomatik WhatsApp bildirimi, ödeme, NovaBank / TamTeslim / Donedex canlı bağlantısı. Puan yalnızca cihazda saklanır.
