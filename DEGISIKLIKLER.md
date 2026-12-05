# Değişiklikler (v1.1.0)

## Düzeltilen hatalar
- Açılışta kütüphane boş geliyordu: veritabanı açılmadan ekranlar yükleniyordu → açılış kapısı eklendi.
- track-player v4'te olmayan `getState` kullanılıyordu; ses bitişi artık olay + `getPlaybackState` ile izleniyor.
- Atlama/duraklatmada iki okuma döngüsü aynı anda çalışabiliyordu → koşu numarası ile giderildi.
- Eski TTS olayları yeni parçayı erken bitirebiliyordu → utteranceId eşleştirme + zaman aşımı.
- Noktalamasız uzun metinler (PDF) tek dev parça oluyor, 4096'dan sonrası kesiliyordu → kelime sınırından bölme.
- PDF ve EPUB sıkıştırılmış olduğundan metin çıkmıyordu → pako/jszip ile açma.
- Dosya adında boşluk/Türkçe karakter varsa içe aktarma bozuluyordu (URI çözme); desteklenmeyen uzantı denetimi.
- Windows-1254 (eski Türkçe) TXT'ler bozuk görünüyordu → otomatik kodlama algılama.
- Arapça kısa ifadeler Türkçe sese verilip sessiz kalıyordu.
- Google Cloud Arapça dil kodu geçersizdi (ar-SA → ar-XA).
- Kaydedilen sayfa/konum PDF ve metinde sıfırlanıyordu; okurken elle sayfa değiştirince geri atlıyordu.
- Kütüphane okuyucudan dönünce ilerlemeyi yenilemiyordu.
- Debug APK Metro'ya bağlanmaya çalışırdı → release (JS gömülü) derleme.
- Gereksiz medya izinleri, kullanılmayan servis, reanimated bağımlılığı, hatalı ikonlar kaldırıldı/yenilendi; TTS için `queries` eklendi.

## Yeni
- Edge nöral erkek ses, sıradaki parçayı önceden hazırlama, ekran kapalıyken yerel ses desteği, bildirim kontrolleri.
- Kapaklar, karşılama ekranı, düğmeler, grid kütüphane, GitHub Actions ile APK.

# v1.2.0 (derleme düzeltmeleri)
- npm ERESOLVE hatası: `.npmrc` (legacy-peer-deps) eklendi, gereksiz eslint/jest/prettier paketleri çıkarıldı.
- Gradle: RN 0.74'te olmayan `autolinkLibrariesWithApp()` yerine native_modules.gradle; eksik react-native-gradle-plugin classpath eklendi.
- jszip için Node modülü gerektirmeyen paket kullanıldı (Metro uyumu).
- İş akışı: actions v5, önbellek kaldırıldı, hata ayrıntısı için --stacktrace.
