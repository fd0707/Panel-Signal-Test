# Panel Signal Test 0.1.1

G23 iDrive 7 için deneysel, orta ekranda çalışan bir sinyal testi. Kadrana görüntü çizmez, araç ayarı değiştirmez. BC tuşunu yeniden atamaz ve fabrika işlevini engellemez. Araçta ve BMW SDK ile denenmedi. Doğrudan yüklenebilir bir araç paketi değildir.

## Deneysel rakım
Sadece GPSData içindeki statusHeightGPSCAN alanından 32768 çıkarılır. Tek bir karşılaştırmada 32827 ham değerine karşılık 59 m görüldü. Birim ve sıfır noktası üretici tarafından doğrulanmadı. Farklı yüksekliklerde karşılaştırma gerekir. Beş saniye içinde güncellenmeyen, tam sayı olmayan veya −500 ile 9000 m görüntüleme sınırlarının dışında kalan değerler gizlenir. Diğer satırlar ham veridir. BC kısa basışları yalnızca test sayacı ile sayfa adını değiştirir.

## Kurulum
1. GitHub'da boş ve ayrı bir depo oluştur. Önerilen isim Panel-Signal-Test. Eski Bmw-G23 deposunu değiştirme. Özel depo kullanıyorsan MGU Store hesabının okuma izni gerekir.
2. Arşivi bilgisayarda aç. Depo ana dizininde mgu-repo.json, apps ve kit olmalı. Kaynakları tek ZIP halinde yüklemek yeterli olmaz. Klasör yapısını koru.
3. Kaynağı MGU Store > Settings > Sources bölümüne kullanıcı_adı/Panel-Signal-Test şeklinde ekle. Store listesini yenile. Panel Signal Test görünürse kaynağını kontrol et. Kurulum Store'un uyumlu SDK ve derleme araçlarına bağlı. Hata olursa mevcut kadranı silme.
4. Aracı güvenli bir yerde durdur. P ve park freni devredeyken orta ekrandaki Panel Signal Test uygulamasını aç. Test 60 s seç. 5 saniye bekle. BC tuşuna birer saniye arayla iki kez kısaca bas. Uzun basış araçtaki yol bilgisayarını sıfırlayabilir. Alttaki otomatik far düğmesine dokunma.
5. Gecis sayacını ve üç kaynak satırını süre dolmadan fotoğraflayıp Stop seç. Durum 60 saniye sonunda veya ekran gizlendiğinde temizlenir. Testten sonra uygulama tek başına kaldırılabilir.

## Okuma
Gecis 2 ve Medya görülürse iki geçiş algılanmıştır. Önce serbest durum görülmesi gerekir. İlk basış yalnızca başlangıç durumunu kurabilir. Mesaj var / yukseklik yok, tanınan bir alan adı bulunamadığı anlamına gelir. Erişim yok abonelik hatasıdır. --- henüz mesaj alınmadığını belirtir. Değer adı ve ham sayı adaydır. Birim, ölçek, yükseklik referansı ve geçerlilik doğrulanmadan canlı kadrana bağlanmaz. Beş saniye yenilenmeyen örnek gizlenir. Bu test başka bir uygulamanın hangi kaynağı kullandığını kesinleştirmez.

GPS paketleri konum içerebilir. Test sadece yükseklik adayı isim ve sayısını geçici olarak tutar. Koordinat kaydı veya ağ aktarımı yapmaz. İzinler ve sinyal adları araç sürümüne göre değişebilir. Güvenlik ya da sürüş kararı için kullanma.

## Yerel kontrol
    python3 kit/tools/build.py fdprobe --preview-only
    node test.cjs

İkinci komut örnek sinyallerle çalışır. Gerçek araç doğrulaması yapmaz. Uygulama kodu apps/fdprobe altında. Ortak kit MIT lisanslıdır, bkz. kit/LICENSE ve kit/runtime/fonts. Arayüz adları için incelenen kaynaklar https://github.com/TheoneLT83/Cluster-apps ve https://github.com/james10424/idrive7-custom .
