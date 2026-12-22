# Panel Sport 0.3.0

BMW iDrive 7 orta ekranı için 60 saniyelik görsel prototip. Park freni çekili ve vites P konumunda, yalnızca park hâlinde deneyin. Sürüş sırasında kullanmayın. Direksiyon arkasındaki göstergeye yazmaz. Aracın fabrika göstergeleri ve TPMS uyarıları esas alınmalıdır. Araç üzerinde bu sürüm doğrulanmadı.

## Mevcut fd0707/Panel-Signal-Test deposuna güncelleme

0.2.0 üzerine doğrudan uygulanır. ZIP'i açıp içindeki apps, mgu-repo.json, README.md ve test.cjs öğelerini mevcut main dalının köküne birlikte sürükleyin. Mevcut kit klasörünü koruyun. ZIP ya da kapsayıcı klasör yüklemeyin. Commit changes sonrasında MGU Store'da aynı kaynağı yenileyin. Uygulama kimliği fdprobe değişmedi. Panel Sport veya eski adı Panel Signal Test altında sürümün 0.3.0 olduğunu kontrol edin. Bu arşiv kaynak güncellemesidir. MGU Store derleme ortamına ve mevcut kit dosyalarına ihtiyaç duyar.

## Çalıştırma

Baslat 60 s seçilince veri abonelikleri açılır. BC kısa basış veya Sayfa düğmesi Sürüş → Lastikler → Yol bilgisi sırasını izler. BC fabrika işlevi devam eder. PSI / bar düğmesi birimi değiştirip lastik sayfasını açar. Durdur, süre sonu veya sayfadan çıkış veri okumayı sonlandırır. Hız verisi iki saniyede bir tekrar istenir. Yeni hız ve devir dört saniye, GPS ve vites beş saniye içinde gelmezse değer gizlenir. Diğer değerler test sırasında son alınan örnektir. Saat, kitin saat dilimi yoksa UTC+3 kabul eder.

## Sınırlamalar

- Deneysel rakım GPSData.statusHeightGPSCAN eksi 32768 olarak hesaplanır.
- Basınç birimi ham değerin aralığından tahmin edilir. PSI mesajında sıcaklık alanının doğrudan Fahrenheit olabileceği varsayımı yaklaşık değer (~) olarak gösterilir. Birim doğrulanmadı. Diğer durumlarda yalnızca ham sayı gösterilir. Alt satır sırası ön sol, ön sağ, arka sol, arka sağ. Basınç hedefi sabitlenmez ve güvenlik uyarısı üretilmez.
- Araçtan gerçek navigasyon görüntüsü alınmaz. Bu sürümde gösterge paneline aktarma veya video yoktur. Yerel önizlemeler tamamen örnek mesajlarla üretilir. Özellikle sıcaklık örnekleri sentetiktir.
- kit ve yazı tipi lisanslarını koruyun. Görsel ve yazılımın ticari dağıtım hakları ayrıca değerlendirilmelidir.

## Yerel kontrol

Depo kökünde Python 3 ve Node ile çalıştırın.

```sh
python3 kit/tools/build.py fdprobe --preview-only
PREVIEW=panel- node test.cjs
```

Test, kitin çizim kaydını yazılım ortamında oynatır. BMW SDK derlemesi ve gerçek araç testi ayrıca gerekir.
