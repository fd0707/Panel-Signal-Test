# Panel Sport Map 0.4.0

22 Aralık 2026 • Park halinde denenmek üzere hazırlanmış deneysel gösterge yazılımı. Gerçek araçta veya BMW SDK ile doğrulanmadı.

## Mevcut Panel-Signal-Test deposuna ekleme

ZIP içinden apps, PanelMap ve mgu-repo.json öğelerini birlikte depo köküne yükle. apps/fdprobe ve kit yerinde kalmalı. Kaynak listesinde yeni fdmap ile mevcut fdprobe ayrı görünür. Yeni uygulama MGU Store'da derlenir. Kaynak paketi SDK içermez. Alternatif olarak mevcut idv7lol 0.2.36 için iki idv7pkg dosyası idv7lol/themes/ USB dizininden denenebilir. Aynı anda iki uygulamayla kadranı yönetme.

## Park testi

1. Vites P, park freni çekili. Önce normal göstergenin çalıştığını kontrol et. Mevcut kadran uygulamasında kendi temasını kapat. Harita kaynağı olarak Haritalar göstergede açık kalsın. Haritanın sürücü ekranında zaten çalıştığını doğrula.
2. Store'da cluster-render en az 0.8.15 ve mgu-deploy en az 0.8.27 gerekir. Panel Sport Map uygulamasını aç. Renderer bağlantısı yoksa testi durdur. Renderer ve Status ekranlarını kontrol et. İkinci bir kadran uygulamasını açmak bağlantı sorununu çözmez.
3. Show kapalı, Demo data kapalı, Map in the theme açık, Bottom strip aracın kendi şeridi, Check Control açık kalsın. Birimler metrik olmalı. Themes altında Panel Panorama seç ve Try 10 s kullan. Uyarıları ve hızı fabrika göstergesiyle karşılaştır. Süre sonunda orijinal ekranın geri geldiğini kontrol et. Ekran geri gelmezse veya bilgiler eksikse aracı hareket ettirme.
4. Panel Panorama 1920 × 646 alanı kaplar. 1088 × 480 girişte merkezden 1088 × 366 kullanılır. Konum oku kaybolursa Panel Full View ile tekrar dene. Tam görüntü 1464 × 646 alana ortalanır. Çözünürlük ve gerçek içerik mevcut harita kaynağına bağlıdır. Uygulama CarPlay haritasını kendisi üretmez.
5. Kodda taban uygulamanın otomatik başlama özelliği vardır. Kadranı sürekli gösterme varsayılan olarak kapalıdır. Deneme sırasında sürekli Show seçme. Geri almak için Show kapalıyken fabrika görüntüsünü doğrula, Store'dan sadece Panel Sport Map'i kaldır.

## Kapsam

Orta ekran uygulamasının ayrı BC, lastik ve rakım sayfaları bu temada yoktur. Yakıt yüzdesi ve D4 biçimi aracın sunduğu verilere bağlıdır. Bu pakette iki tema, kaynakları ve derlenmiş tema dosyaları vardır. Alt şeridin üzerinden çizim yapılmaz. Check Control işlevinin araçta doğru çalışması ayrıca kontrol edilmeli.

## Kaynaklar ve test

ALMSTRA/idv7lol 0.2.36 tabanından uyarlanmış GPL-3.0-or-later uygulamasıdır. 22 Aralık 2026 değişiklikleri fdmap uygulama kimliği, tema seçenekleri, metrik gösterge yerleşimi, programla birlikte vites numarası ve harita pencereleridir. Temalarda james10424/idrive7-custom Sport bileşenleri kullanılmıştır. LICENSE, LICENSES, THIRD_PARTY_NOTICES.md ve apps/fdmap/NOTICE korunmalıdır. Bu belgeler fdmap uyarlamasına aittir. Kaynak https://github.com/ALMSTRA/idv7lol

Depo kökünden yerel kontrol için node PanelMap/map-test.cjs ve python3 kit/tools/build.py fdmap --preview-only komutlarını çalıştır.
