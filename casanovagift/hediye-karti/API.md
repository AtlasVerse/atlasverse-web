# CasanovaHediye API v1

Bağlantı: `https://atlasverse.co.uk/casanovagift/hediye-karti/?olay=&dil=&alici=&gonderen=&kaynak=`

- `olay`: mezuniyet, yildonumu, aile, gonul, dogum
- `dil`: tr, en, ar, ku, es, ka (boşsa cihaz dili)

Betik: `<script src="/casanovagift/hediye-api.js" data-kaynak="ad" data-dugme="gonul" defer></script>`
JS: `CasanovaHediye.adres({olay:'aile'})`, `CasanovaHediye.ac({olay:'dogum'})`

iframe mesajları (`postMessage`): `{k:'casanova-hediye', v:1, tip:'kart'|'indir'|'puan'|'teslim'|'tavsiye', olay, puan?}`

Henüz yok: sunucu kaydı, ödeme, NovaBank / TamTeslim / Donedex canlı bağlantısı. Puan yalnızca cihazda saklanır.
