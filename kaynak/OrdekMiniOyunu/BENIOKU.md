# Ördeklere Simit: mini oyun asset'leri

Zeynep'le Kültür Parkı yürüyüşündeki ördek sahnesi için. Ölçek oyunla aynı: ekran 320×180, Ali ve Zeynep 12×23 piksel. Renkler oyundaki gün batımı parkından alındı.

Her asset için üç dosya var:
- `.aseprite`: katmanlı ve tag'li kaynak dosyası, Aseprite'ta düzenlemek için
- `.png`: tüm kareler yan yana dizilmiş sprite sheet
- `.json`: kare konumları, süreleri ve tag'ler (Aseprite'ın "Export Sprite Sheet" JSON biçiminde)

| Dosya | Kare boyutu | Katmanlar | Tag'ler (animasyonlar) |
|---|---|---|---|
| park_gol_arkaplan | 320×180 | Gökyüzü, Uzak, Ağaçlar, Göl, Kıyı, Bank, Ön plan | dalga (4 kare: su parıltısı, sazlar) |
| ordek_erkek | 20×18 | Su, Kuş, Efekt | yuz, fark_et, yem_kap, dal, cik, vak |
| ordek_disi | 20×18 | Su, Kuş, Efekt | erkek ile aynı |
| yavru_ordek | 10×13 | Su, Kuş, Efekt | yuz, yem_kap, mutlu |
| hirsiz_kaz | 24×20 | Su, Kuş, Efekt | yuz, tisla, kap (simiti kapıyor) |
| yalniz_kugu | 24×22 | Su, Kuş, Efekt | yuz, egil (utangaç selam + kalp) |
| simit | 14×14 | Simit | butun, don, kir, parca_don, yuzen_parca, bat, kirinti |
| su_efektleri | 24×14 | Efekt | sicrama, halka, kabarcik |
| ali_atis | 20×28 | Ali, Efekt | bekle, nisan, at, sevinc, utan (hepsi bankta oturarak) |
| zeynep_tepki | 20×28 | Zeynep, Efekt | izle, gul, alkis, kizar, sasir (hepsi bankta oturarak) |
| arayuz | 46×12 | Arayüz | guc_bari (6 doluluk), simit_ikon, kalp_dolu, kalp_bos, hedef, ordek_ikon, nisan_noktasi |

Ali ile Zeynep göl kenarındaki bankta oturuyor. Bank arka planda ayrı katman (x 28–98, zemin y 162). Karakter karelerini bankın üstüne koyarken Zeynep'i yaklaşık x 38, Ali'yi x 62 noktasına, karenin üst kenarı y 136–137 olacak şekilde yerleştir. Kuşların hepsi sağa bakıyor, sola yüzenleri oyunda yatay çevirerek çiz. Su halkaları ayrı katmanda, istersen gizleyebilirsin.

## Önerilen oynanış

1. **Nişan al:** Boşluğu basılı tut, güç barı dolsun. Ali `nisan` animasyonunda, ekranda nişan noktaları görünür.
2. **At:** Bırakınca Ali `at` oynar. Simit havada döner (`parca_don`), suya düşünce `sicrama` ve `yuzen_parca` gelir. Kimse yemezse `bat`.
3. **Ördekler:** En yakın ördek `fark_et` yapar, yüzerek parçaya gider ve `yem_kap` oynar. Yavrular annelerinin arkasından gelir ve küçük kırıntıları yer.
4. **Hırsız Kaz:** Parça ona yakın düşerse önce `tisla`, sonra `kap` ile simiti çalar. Zeynep `sasir`, Ali'nin anksiyetesi biraz artar.
5. **Yalnız Kuğu:** Kenarda tek başına yüzer. Parçayı ona çok yavaş atarsan (güç barı en düşük seviyede) `egil` oynar. Zeynep `kizar`, bağ +2. Oyundaki "Belki sadece sessizdir" diyaloğuna bağlanan gizli an.
6. **Zeynep:** Her başarılı beslemede `gul`, üst üste üç beslemede `alkis`. Sağ üstteki kalpler Zeynep bağını gösterir.

Simit sayısı sol üstte (`simit_ikon`). Elindeki simitler bitince sahne biter.
