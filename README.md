# Staffi Aleria · Staffi13

[Norsia](https://norsia.pages.dev/) · [Biyografi](https://norsia.pages.dev/staffi-aleria/) · [Projeler](https://norsia.pages.dev/projects/) · [English](https://norsia.pages.dev/en/) · [GitHub Pages](https://staffi13.github.io/)

Staffi Aleria’nın Astro, TypeScript ve Tailwind CSS ile hazırlanan statik portföyü. [Norsia.GG sürümleri ve eşleştirme rehberi](https://github.com/Staffi13/Norsia-GG) ayrı bir depoda. Botun ve uygulamanın özel kaynak kodları burada bulunmaz.

## Yerel geliştirme

Node.js 24 ve npm ile çalışır. Bağımlılıkları kilit dosyasından yükle.

~~~sh
npm ci
npm run dev
~~~

Yedi sayfanın Türkçe ve İngilizce sürümleri var. [English portfolio](https://norsia.pages.dev/en/) · [Developer profile](https://norsia.pages.dev/en/staffi-aleria/) · [Projects](https://norsia.pages.dev/en/projects/). Her sayfanın iki dildeki karşılığı src/site.ts içindeki translations işlevinden gelir. Sayfa metinleri src/pages ve src/components içinde. Yeni sayfaları src/site.ts içindeki rota listesine ekle. Sitemap derlemesi tanımlı sayfalara karşılık gelen Astro dosyalarını kontrol eder.

## Cloudflare Pages

Üretim adresi https://norsia.pages.dev/ olarak ayarlı. SITE_URL değişkeni tanımlanacaksa aynı kökü kullan. Yerel deneme adresini üretim ortamına taşıma. PUBLIC_SITE_MIRROR değerini üretimde boş bırak.

~~~sh
npm run check
npm run build
npm run preview
~~~

Önizlemeyi kapattıktan sonra yalnızca dist çıktısını yayımla. Mevcut Pages projesi ve çıktı klasörü wrangler.jsonc içinde tanımlı. Üretim dalı main.

~~~sh
npx wrangler pages deploy dist --project-name norsia --branch main
~~~

## GitHub Pages

main dalı kaynak kodunu, gh-pages dalı statik çıktıyı barındırır. GitHub Pages ayarı gh-pages dalının kök dizinidir. main dalına gönderim tek başına siteyi güncellemez.

GitHub Pages kopyası için PUBLIC_SITE_MIRROR=true ortam değişkeniyle yeniden derle. Canonical, Open Graph ve hreflang adresleri her iki yayında da norsia.pages.dev üzerindeki eşdeğer sayfaya gider. GitHub kopyasına Google doğrulama etiketini veya IndexNow anahtar dosyasını taşıma. gh-pages için ayrı çalışma ağacına yalnızca yeni statik çıktıyı al ve .nojekyll dosyasını koru.

## Yayın denetimi

- Ana sayfayı, mobil menüyü, dil bağlantılarını ve indirme bağlantılarını kontrol et.
- [Site haritasını](https://norsia.pages.dev/sitemap.xml), [sitemap indeksini](https://norsia.pages.dev/sitemap-index.xml) ve [robots.txt](https://norsia.pages.dev/robots.txt) yanıtlarını doğrula.
- Site sahipliğinin devamı için Layout.astro içindeki herkese açık Google doğrulamasını koru. IndexNow doğrulama dosyası da yayınlanabilir. Hesap erişim bilgilerini, özel anahtarları ve .env dosyalarını repoya ekleme.
- Geri dönüşte Cloudflare Pages üzerinde önceki başarılı dağıtımı seç. GitHub Pages için son yayın commitini geri alan yeni bir commit gönder.
