# Teknik Kararlar

Proje sahibi teknik kararları geliştiriciye bıraktı. Bu belge alınan kararları ve gerekçelerini kayıt altına alır. Her karar sonradan değiştirilebilir.

| # | Konu | Karar | Gerekçe |
|---|---|---|---|
| 1 | Depo yapısı | `atlasverse-web` deposunda bağımsız `ai-universe/` klasörü, yalnızca çalışma dalında | Ayrı depo oluşturma yetkisi bu çalışma ortamında yok. Klasörün kendi `package.json`, kilit dosyası, `.gitignore` ve CI'ı var; `git subtree split` ile tek komutla ayrı depoya taşınabilir. |
| 2 | Mevcut site ile ilişki | Kök dizindeki hiçbir dosyaya dokunulmadı | Depo kökü GitHub Pages ile `atlasverse.co.uk` adresinde yayınlanan statik site. ⚠️ Bu klasör `main` dalına birleştirilirse GitHub Pages kaynak dosyalarını da yayınlar. Birleştirmeden önce ya ayrı depoya taşınmalı ya da kök dizine `ai-universe` klasörünü hariç tutan bir `_config.yml` eklenmeli. |
| 3 | Framework | Next.js 16.4, React 19.3, TypeScript 5.9 (`strict`) | Güncel ve güvenlik yamalı sürümler. TypeScript 7 Next.js ile henüz yeterince denenmediği için 5.9 seçildi. |
| 4 | Yerelleştirme | next-intl 4, `/tr` ve `/en` adresleri, varsayılan dil Türkçe | App Router ile doğal uyum, ICU çoğul kuralları. Dil listesi tek dosyada: `src/i18n/locales.ts`. |
| 5 | Sabit metin yasağı | ESLint `i18next/no-literal-string` ve erişilebilirlik öznitelikleri için ek kural | Arayüze yazılan sabit metin CI'da derlemeyi durdurur. |
| 6 | Barındırma | Vercel (ayrı proje, Root Directory: `ai-universe`) | Uygulama sunucu tarafında çalıştığı için GitHub Pages'te çalışamaz. Vercel, Next.js için en sorunsuz platform ve statik siteyi etkilemez. |
| 7 | Veritabanı | Supabase (PostgreSQL + pgvector), AB bölgesi | Veritabanı, kimlik doğrulama, gerçek zamanlı kanal ve dosya depolama tek panelde. Sitenin `av-config.js` dosyası da Supabase'e hazırlanmış durumda. Kod düz PostgreSQL kullandığı için sağlayıcı değiştirilebilir. |
| 8 | ORM | Drizzle ORM ve sürümlü SQL migration'ları | Tip güvenli, SQL'e yakın, migration'lar okunabilir. |
| 9 | Kimlik doğrulama | Supabase Auth (Aşama 2) | Veritabanı satır güvenliği (RLS) ile doğrudan entegre. |
| 10 | Yapay zekâ | Anthropic Claude, `claude-opus-5-5` (Aşama 2) | Çok dilli kalite, tool use, streaming, prompt caching. Sağlayıcı arayüzün (`src/core/llm/provider.ts`) arkasında; model adı ortam değişkeniyle değişir. |
| 11 | Ses | Aşama 5'te Türkçe kalitesi karşılaştırılarak seçilecek (ElevenLabs / Azure Speech adayları) | Ses, metin hattının giriş/çıkış katmanı olarak tasarlandı; sağlayıcı sonradan takılır. |
| 12 | Hafıza vektörü | 1024 boyutlu embedding | Planlanan embedding modelinin boyutu. Değişirse tek bir migration ile güncellenir. |
| 13 | İlk karakterler | ALBIOS (koordinatör), NOVA (araştırma), LYRA (yaratıcı yazım), ORION (strateji), KODA (teknoloji) | İlk taslak. İsimler, unvanlar ve kişilikler `src/core/characters/seed/` altında serbestçe değiştirilebilir. |
| 14 | Yaş sınırı | 16+ (diğer AtlasVerse projeleriyle uyumlu) | `users.age_confirmed_at` alanı hazır; kayıt akışı Aşama 2'de. |
| 15 | Otonomi | Yalnızca kullanıcının verdiği süre, adım ve bütçe sınırlı izinle; dış dünyaya etki eden her eylem onaya tabi | Sınırlar modelde değil, kodda (`src/core/orchestrator/policies.ts`) zorlanır. |
| 16 | Hukuki çerçeve | KVKK ve UK GDPR: hafıza görüntüleme/silme, ses kaydı varsayılan kapalı, hafıza varsayılan kapalı | Gizlilik metinleri yayından önce bir hukuk danışmanına onaylatılmalı. |
