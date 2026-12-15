# AtlasVerse AI Universe

ALBIOS'un koordine ettiği, çok dilli ve çok karakterli yapay zekâ evreni.

Bu klasör, depo kökündeki statik `atlasverse.co.uk` sitesinden tamamen bağımsız bir uygulamadır: kendi bağımlılıkları, kendi kilit dosyası ve kendi CI iş akışı vardır. Sitenin dosyalarına dokunmaz.

> ⚠️ Bu klasörü `main` dalına birleştirmeden önce `docs/KARARLAR.md` içindeki 2 numaralı karara bakın. Aksi halde GitHub Pages kaynak dosyalarını sitede yayınlar.

## Durum

**Aşama 1 tamamlandı: temel altyapı.**

- Türkçe (varsayılan) ve İngilizce arayüz, `/tr` ve `/en` adresleri, otomatik dil algılama ve dil değiştirici
- ALBIOS karşılama ekranı ve karakter galerisi (ekibe davet seçimi)
- Karakter kayıt sistemi: kimlik, uzmanlık, kişilik, araç izinleri, hafıza ve otonomi politikası
- Dilden bağımsız mesaj zarfı, mesaj yönlendirme (`@karakter`), otonom iş birliği politika motoru
- 16 tabloluk veritabanı şeması, migration'lar, tüm tablolarda satır güvenliği (RLS)
- Güvenlik başlıkları, sırların depoya girmesini önleyen `.gitignore`, CI

**Aşama 2 kodu hazır: giriş ve ALBIOS ile canlı yazılı sohbet.** Supabase projesi ve Anthropic API anahtarı bağlandığında çalışır.

- Şifresiz e-posta bağlantısıyla giriş (16+ yaş onayı), çıkış
- Galeriden oturum başlatma, "Oturumlarım" listesi, sohbet ekranı
- ALBIOS yanıtları kelime kelime akar (streaming), seçili dilde yanıt verir
- Kullanıcı yalnızca kendi verisini görür (RLS politikaları, migration 0003)
- Karakter yanıtları ve kullanım/maliyet kayıtları yalnızca sunucu tarafından yazılır; kullanıcı taklit edemez
- Dakikada 8, günde 200 mesaj sınırı
- Sunucu taraflı model yedeği (fallback) açık: birincil model bir isteği reddederse API aynı çağrı içinde uygun bir yedek modelle yeniden dener

## Komutlar

```bash
npm install          # bağımlılıkları kurar
npm run dev          # geliştirme sunucusu: http://localhost:3000
npm run check        # lint + tip denetimi + testler
npm run build        # üretim derlemesi
npm run db:generate  # şema değişikliğinden migration üretir
npm run db:migrate   # migration'ları DATABASE_URL veritabanına uygular
npm run db:characters > characters.sql  # karakter kaydını veritabanına aktaran SQL'i üretir
```

Ortam değişkenleri için `.env.example` dosyasını `.env.local` olarak kopyalayın. Gerçek anahtarlar asla depoya eklenmez.

## Klasör yapısı

```
messages/              Arayüz metinleri (tr.json, en.json)
drizzle/               Veritabanı migration'ları
src/app/[locale]/      Sayfalar (her dil için)
src/components/        Arayüz bileşenleri (sabit metin içermez)
src/core/              Framework'ten bağımsız çekirdek
  characters/          Karakter şeması, kayıt, prompt üretici, ilk karakterler
  messaging/           Dilden bağımsız mesaj zarfı
  orchestrator/        ALBIOS yönlendirme ve otonomi politikaları
  llm/                 Yapay zekâ sağlayıcı arayüzü
src/db/schema.ts       Veritabanı şeması
src/i18n/              Dil yapılandırması
tests/                 Birim testleri
```

## Yeni dil eklemek

1. `src/i18n/locales.ts` içindeki `LOCALES` listesine ve `LOCALE_META` tablosuna dili ekleyin.
2. `messages/tr.json` dosyasını kopyalayıp `messages/<kod>.json` olarak çevirin.
3. `src/core/characters/seed/` altındaki her karaktere o dilin `i18n` ve `voices` kaydını ekleyin.

Eksik bir çeviri varsa testler başarısız olur. Çekirdek kodda değişiklik gerekmez.

## Yeni karakter eklemek

`src/core/characters/seed/` altına yeni bir tanım ekleyip `registry.ts` içindeki listeye kaydedin. Şema; tüm dillerin çevrilmiş olmasını, geçerli bir kimliği ve izin listelerini zorunlu tutar. Aşama 2'den itibaren karakterler veritabanından yüklenecek.

## Yol haritası

| Aşama | Kapsam |
|---|---|
| 1 ✅ | Altyapı, yerelleştirme, karakter kaydı, veritabanı şeması |
| 2 🔧 | Supabase bağlantısı, kayıt/giriş, ALBIOS ile canlı yazılı sohbet (streaming) |
| 3 | Davet edilen karakterlerle çoklu sohbet, karakterler arası mesajlaşma |
| 4 | Kontrollü hafıza ve kullanıcı hafıza paneli |
| 5 | Sesli görüşme (bas-konuş, karakter sesleri) |
| 6 | Yetkili otonom iş birliği (izin, bütçe, onay, iptal) |
| 7 | Güvenlik incelemesi, uçtan uca testler, yayın |

## Dağıtım (Vercel)

Vercel'de **yeni bir proje** oluşturun, bu depoyu seçin ve **Root Directory** olarak `ai-universe` girin. GitHub Pages'teki site etkilenmez.

### Aşama 2 kurulum adımları

1. Supabase projesi (AB bölgesi) oluşturun, `drizzle/` altındaki migration'ları sırayla uygulayın, ardından `npm run db:characters` çıktısını çalıştırın.
2. Supabase → Authentication → URL Configuration: Site URL'yi ve `https://<alan-adı>/api/auth/callback` adresini izinli yönlendirmelere ekleyin.
3. Vercel ortam değişkenleri: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`, `ANTHROPIC_API_KEY`, `NEXT_PUBLIC_SITE_URL`.
