![Yusuf Okuyucu](assets/banner.png)

# Yusuf Okuyucu

PDF, EPUB ve TXT kitaplarınızı **erkek sesiyle** sesli okuyan Android uygulaması (React Native). Türkçe ve Arapça metni otomatik algılar, doğru sese geçer.

## Özellikler
- Erkek nöral ses (ücretsiz): Türkçe **Ahmet**, Arapça **Hamed** (Microsoft Edge sesleri). İnternet yoksa/erişilemezse otomatik yerel Android sesine düşer.
- Ek motorlar: yerel Android TTS, OpenAI (onyx/echo), Google Cloud (erkek Wavenet), Hugging Face MMS (deneysel)
- Kapak resimleri: EPUB'un kendi kapağı, diğerlerine hazır kapaklar; basılı tutup kendi resminizi seçebilirsiniz
- Karşılama ekranı, "devam et" kartı, hızlı ekleme düğmeleri, filtreler
- Okunan cümle vurgulama, hız/ton, uyku zamanlayıcı, bildirimden kontrol

## APK'yı GitHub'da derleme (önerilen)
1. Bu klasörün içeriğini yeni bir GitHub deposuna yükleyin (`main` dalı).
2. **Actions → "APK derle"** otomatik çalışır (ya da *Run workflow*).
3. Bitince çalıştırmanın altındaki **KitapOkuyucu-apk** dosyasını indirip telefona kurun.

Yerelde: Node 20, JDK 17, Android SDK ile `npm install && npm run build:apk`.
(Termux'ta derleme güvenilir değildir; GitHub Actions kullanın.)

## Bilinen sınırlar
- PDF'de metin çıkarma en iyi çabadır: taranmış veya özel yazı tipli PDF'lerde ses için TXT/EPUB daha güvenilirdir.
- Edge sesi resmi/belgelenmiş bir API değildir; Microsoft değiştirirse yerel sese geçilir.
- Kod bu ortamda derlenip cihazda denenmedi; ilk derlemede çıkan hataları bildirin.

Lisans: MIT
