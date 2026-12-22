# Panel Signal Test 0.2.0

G23 iDrive 7 orta ekranı için deneysel veri okuma testi. Yalnızca araç güvenli şekilde park edilmişken, vites P konumunda ve park freni çekiliyken kullanın. Test için aracı hareket ettirmeyin. Sürüş veya bakım kararı için aracın orijinal göstergelerini kullanın. Araç üzerinde 0.2.0 doğrulanmadı.

## Kullanım

MGU Store içinde mevcut kaynağı yenileyin ve Panel Signal Test uygulamasını güncelleyin. 0.2.0 yazısını kontrol edin. Test 60 s ile başlayın. BC üst düğmesine kısa basmak yalnızca testteki sayacı ve sayfa adını ilerletir. Fabrika işlevi devam eder. Stop, sayfadan çıkış veya sürenin dolması okumayı durdurur. Uygulama kadrana yazmaz, otomatik başlamaz ve verileri dosyaya kaydetmez.

## Değerler

- -- işareti, alanın okunamadığını veya değerin kabul edilmediğini gösterir. Hız ve devir dört, vites ve GPS beş saniye sonra silinir. Diğer alanlar test süresince son alınan değeri gösterir. Araç bazı değerleri yalnızca değişince gönderebilir.
- GPSData.statusHeightGPSCAN eksi 32768 deneysel rakımdır. 32827 ve 59 m bir noktada eşleşti. 32833 ile 65 m hesaplanır. Kalibrasyon farklı konumlarda doğrulanmalı.
- Yağ sıcaklığı motor yağıdır. Depo litre cinsindendir. Kapasite bilinmediğinden yüzde hesaplanmaz. Ortalama tüketim yalnızca BC1 birimi L/100 km olarak tanınırsa görünür.
- Lastiklerde basınç birimi ham değerden tahmin edilir. PSI algılandığında sıcaklığın Fahrenheit olduğu varsayılır. Basınç okunamazsa sıcaklık da gizlenir. Bu tahminler hatalı olabilir. Orijinal TPMS ile karşılaştırın.
- D1–D8, sürüş modu ve birim dönüşümleri örnek mesajlar üzerinden geliştirilmiştir. Araçtan gelen adlar ve birimler farklı olabilir. Vites numarası okunamazsa D görülebilir.

## Yerel test

Depo kökünde Python 3 ve Node ile çalıştırın.

```sh
python3 kit/tools/build.py fdprobe --preview-only
PREVIEW=preview.png node test.cjs
```

Önizleme yapay veriler kullanır. Kurulum için mevcut kit ve MGU Store derleme ortamı gerekir. kit/LICENSE korunmalıdır.
