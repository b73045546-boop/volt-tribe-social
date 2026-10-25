## Amaç

"Araç Karşılaştır" ve "Şarj Noktaları" bölümlerini kaldırmak, yeni bir logo tasarlamak ve sitenin genel görünümünü yapay zekâ şablonu gibi durmayacak, kendine özgü bir hale getirmek.

## 1. Kaldırılacaklar

- Üst menüden "Araç Karşılaştır" ve "Şarj Noktaları" linkleri
- Ana görseldeki "Araçları Karşılaştır" butonu ve "12.400+ Şarj noktası" istatistiği (yerine gerçekçi bir bilgi: ör. "Güncel EPDK tarifeleri")
- Alt bilgideki "Araç Karşılaştır" ve "Şarj Haritası" linkleri
- Özellikler bölümünde bu iki işleve değinen kartlar

## 2. Yeni logo

- İki farklı logo seçeneği üretilecek (ör. şimşek + yol çizgisi birleşimi; "EV Hesapla" yazısı özgün harf karakteriyle), siz seçtikten sonra üst menü, alt bilgi ve sekme simgesine (favicon) yerleştirilecek.

## 3. "AI slop" görünümünden çıkış

Şu anki tipik şablon izlerini temizleyeceğiz:
- Her yerde aynı lacivert + neon yeşil, parlayan rozetler ve degrade arka planlar → daha sade, editoryal bir dil: sıcak kırık beyaz zemin, koyu antrasit yazı, tek vurgu rengi (elektrik sarısı/turuncusu gibi karakterli bir ton).
- Geist yazı tipi yerine karakterli bir başlık fontu (ör. Space Grotesk / Instrument Serif) + okunaklı gövde fontu.
- Uydurma, şişirilmiş istatistikler ("₺38.500 ortalama tasarruf", "85+ model") kaldırılacak veya hesaplayıcıdan gelen gerçek örnekle değiştirilecek.
- Abartılı pazarlama cümleleri daha samimi, sade Türkçe ile yeniden yazılacak.
- "İkonlu 3'lü kart" düzeni yerine daha düzenli, numaralı/asimetrik bir bilgi bölümü.
- Hesaplayıcılar sayfanın merkezine alınacak; sonuçlar büyük, net rakamlarla gösterilecek.

## Teknik notlar

- Sabit `oklch(...)` renk sınıfları bileşenlerden temizlenip `src/styles.css` tasarım tokenlarına taşınacak.
- Etkilenen dosyalar: site-header, hero, features, site-footer, blog, iki hesaplayıcı, styles.css, __root (font linki, `lang="tr"`, favicon).
- Hesaplama mantığına dokunulmayacak.
- Sonunda ekran görüntüsüyle mobil ve masaüstü kontrol edilecek.
