# Staffi Aleria

Staffi13 kişisel portföyü. Astro, TypeScript, Tailwind CSS ve Lucide ile oluşturulmuş statik site. Uygulamalar ve Discord botunun kaynak kodu bu depoda yer almıyor.

## Yerelde çalıştırma

Node.js 24 ve npm kullan. İlk kurulumda proje klasöründe aşağıdaki komutları çalıştır.

```sh
npm ci
npm run dev
```

[Yerel siteyi aç](http://localhost:4321/). Üretim önizlemesi için geliştirme sunucusunu durdurup şu komutları çalıştır.

```sh
npm run check
npm run build
npm run preview
```

## Yayın

GitHub Pages tercih edildi. Kullanıcı deposu siteyi kök adreste sunar, ayrı bir hosting hesabı gerektirmez. [Astro dağıtım rehberi](https://docs.astro.build/en/guides/deploy/github/).

1. GitHub'da Settings → Pages → Source üzerinden GitHub Actions seç.
2. Actions → Portfolio üzerinden çalıştır veya main dalına gönder. Derleme başarılı olursa yalnızca dist klasörü yayımlanır.
3. HTTPS açık olmalı. Ana adres, robots.txt ve sitemap.xml bağlantılarını kontrol et.

[Cloudflare Pages alternatifi](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/) için aynı depoyu bağla. Build command olarak `npm run build`, çıktı klasörü olarak `dist`, Node sürümü olarak 24 seç. `SITE_URL` değerini doğrulanmış üretim adresine ayarla. İki alan adı üzerinden aynı içeriği indekslemeye açma.

## Ortam değişkenleri

Yerelde .env.example dosyasını .env olarak kopyalayabilirsin. GitHub’da Settings → Secrets and variables → Actions → Variables kullan. Değişikliklerden sonra yeniden derle.

- `SITE_URL` HTTPS ile başlayan site kökü olmalı. Alt dizin kullanılmaz. Yerel varsayılan http://localhost:4321 adresidir.
- `PUBLIC_GOOGLE_SITE_VERIFICATION` yalnızca Google’ın verdiği herkese açık HTML doğrulama değeridir. Parola, erişim jetonu veya özel anahtar ekleme.

## Google Search Console

1. [Search Console](https://search.google.com/search-console/) üzerinde Google hesabınla oturum aç. URL ön eki türünde mülk olarak sitenin tam HTTPS adresini sonundaki eğik çizgiyle ekle.
2. [HTML etiketi yöntemini](https://support.google.com/webmasters/answer/9008080?hl=tr) seç. Sadece content alanını yukarıdaki doğrulama değişkenine ekle. Actions üzerinden yeniden dağıt. Ana sayfa kaynağında google-site-verification etiketini doğrula.
3. Search Console’a dönüp doğrula. Doğrulamadan sonra etiketi koru.
4. [Site haritaları](https://support.google.com/webmasters/answer/7451001?hl=tr) ekranında sitemap.xml gönder. URL Denetleme ile ana sayfa, biyografi ve Norsia.GG sayfalarını kontrol et. Gerektiğinde dizine ekleme iste. Dizin ve sıralama Google’a bağlıdır.
5. Alan adını değiştirirsen önce kontrolünü doğrula. HTTPS ve kalıcı yönlendirmeleri yapılandır, SITE_URL, profil ve depo bağlantılarını değiştir. Yeni mülkü ayrıca doğrula ve site haritasını tekrar gönder.

## İçerik

Sayfa bilgileri ve JSON-LD ilişkileri src/site.ts içinde, sayfa metinleri src/pages ve src/components altında. Norsia.GG indirme bağlantıları GitHub’daki son sürüme gider. Site ana dili Türkçedir. İngilizce ana sayfa /en/ altında bulunur.

