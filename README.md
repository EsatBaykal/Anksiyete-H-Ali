# Anksiyete H Ali

Türkiye'de bir liselinin kaygıyla dolu bir gününü anlatan, tarayıcıda oynanan bir piksel art oyunu.

**Oyna:** https://esatbaykal.github.io/Anksiyete-H-Ali/

![Sokak](ekran-sokak.png)

Ali sabah alarmla uyanır. Giyinir, yüzünü yıkar, annesinin hazırladığı sucuklu yumurtayı yer ve bozuk kaldırımlarla, sokak köpekleriyle, uyuyan kedilerle boğuşarak otobüse yetişmeye çalışır. Durakta Zeynep'i görür. Okulda müdür kontrolü, marş ve uykuyla savaş vardır. Gün, Ali'nin kendi zihninde Kaygı Canavarı'yla yaptığı bir dövüşle sonlanır.

## Bölümler

1. **Otobüse yetiş:** Ev, kahvaltı, bozuk kaldırımlar.
2. **Serviste ödev:** Yazarken arka koltuktan gelenlere dikkat et.
3. **Okul:** Müdür kontrolü, marş, derste uyanık kalmaya çalış.
4. **Okul çıkışı:** Zeynep'le Kültür Parkı'ndan yürü (kestane, kedi sevme, ördeklere simit) ya da tek başına doktora git ve zihnindeki Kaygı Canavarı'yla yüzleş.

Anksiyete barı bölümler boyunca seninle gelir. Dolarsa A ve D ile nefes al, nefes ver.

## Diller

Oyun 10 dilde oynanabilir: Türkçe, English, Español, Português (BR), Русский, Deutsch, Français, 简体中文, 日本語, 한국어. Ana menüdeki **🌐 Dil · Language** ile seçilir; ilk açılışta tarayıcının dili otomatik seçilir. Çeviriler `lang/` klasöründe.

*Available in 10 languages: Turkish, English, Spanish, Brazilian Portuguese, Russian, German, French, Simplified Chinese, Japanese and Korean. Pick one from **🌐 Dil · Language** on the main menu; your browser language is chosen automatically the first time.*

## Kontroller

**Telefonda:** Ana menünün üstündeki **📱 Mobil** sekmesini seç (dokunmatik cihazlarda kendiliğinden seçilir). Ekranda sanal gamepad çıkar: sol altta yön tuşları (parmağını kaydırarak çapraz da basabilirsin), sağda A / E / X tuşları, üstte Menü. Tuş etiketleri sahneye göre değişir: dövüşte Yumruk / Tekme / Süper / Zıpla, Kaygı Canavarı'nda ⇄ Kay. Telefonu yan çevirince oyun tam ekran olur.

| Tuş | Ne yapar |
|---|---|
| ← → ↑ ↓ veya WASD | Yürü |
| Boşluk / Z / ↑ | Zıpla (dışarıda) |
| E / Enter | Etkileşim, konuşmayı geç |
| X | Köpeğe simit at |

**Ördeklere Simit (Kültür Parkı):** Boşluğu basılı tut, güç barı dolsun; ↑ ↓ ile hedefi kaydır, bırakınca simit parçası suya uçar. Ördekler ve yavrular kapışır, hırsız kaz çalar, utangaç kuğu ise sadece en yavaş atışa yaklaşır. X ile bitir.

**Kaygı Canavarı dövüşü:** A/D yürü, W zıpla (havada bir daha W: çift zıplama), S eğil, J yumruk, K tekme. Sağa ya da sola iki kez hızlıca basınca o yöne kayarsın. Bar dolunca **L: Anksiyete Bükücü**. Saçın altın olur, ok tuşlarıyla arenada uçarsın.

![Kaygı Canavarı](ekran-kaygi-canavari.png)

![Anksiyete Bükücü](ekran-anksiyete-bukucu.png)

## Çalıştırma

Kurulum gerekmez. `index.html` dosyasını bir tarayıcıda açman yeterli. Oyun bir HTML dosyası ve JavaScript dosyalarından oluşur: `school_ext.js` (okul, yürüyüş), `boss_ext.js` (Kaygı Canavarı), `kedi_sprite.js` ve `ordek_sprite.js` (Aseprite sprite sheet'leri). Görsellerin çoğu kodla çizilir; kedi ve ördek mini oyunları Aseprite ile çizilmiş sprite'ları kullanır. Ördek oyununun katmanlı `.aseprite` kaynakları `kaynak/OrdekMiniOyunu/` klasöründe. Dışarıdan yalnızca Pixelify Sans yazı tipi (Google Fonts) yüklenir.

## Ayarlar

Ana menüden: ana ses, müzik, efektler, konuşma sesleri (karakterlere özgü piksel mırıltı), metin hızı, sohbet kutusu boyu, renk körü modu (protan/deutan/tritan), ekran sarsıntısı.

---

*A pixel-art browser game about a Turkish high-school student's anxious day: wake up, eat breakfast, survive the broken sidewalks and stray dogs, catch the bus, get through school, and finally face the Anxiety Monster inside your own head. No install needed — open `index.html` or play at the link above.*
