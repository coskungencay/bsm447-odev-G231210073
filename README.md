# Dolunay

Ücretsiz MMORPG oyunlarını listeleyen, ayrıntısını gösteren ve beğenilenleri telefonda saklayan React Native (Expo) uygulaması. BSM447 Mobil Uygulama Geliştirme dönem ödevi.

| | |
|---|---|
| Öğrenci no | G231210073 |
| Konu ve varyant | K17 Ücretsiz Oyunlar · b) MMORPG |
| Ek kural | 7 · Karanlık / aydınlık tema |
| Kalıcı veri yöntemi | AsyncStorage (`@react-native-async-storage/async-storage`) |
| API | https://www.freetogame.com/api/games?category=mmorpg |

## Ekran görüntüleri

| Liste (karanlık) | Detay (aydınlık) | Kaydedilenler (karanlık) |
|---|---|---|
| <img src="docs/ekranlar/1-liste.png" width="240" alt="Liste ekranı"> | <img src="docs/ekranlar/2-detay.png" width="240" alt="Detay ekranı"> | <img src="docs/ekranlar/3-kaydedilenler.png" width="240" alt="Kaydedilenler ekranı"> |

Görüntüler iPhone'da Expo Go ile çekilen ekran kaydından alındı.

## APK ve ekran kaydı

- **APK (Android):** [Dolunay.apk](https://github.com/coskungencay/bsm447-odev-G231210073/releases/download/v1.0.0/Dolunay.apk) · [GitHub Release v1.0.0](https://github.com/coskungencay/bsm447-odev-G231210073/releases/tag/v1.0.0). `eas build -p android --profile preview` ile üretildi.
- **Ekran kaydı (53 sn):** [docs/ekran-kaydi.mp4](docs/ekran-kaydi.mp4). iPhone'da Expo Go ile: Liste, arama ve "Sonuç bulunamadı", Detay ve Kaydet, Kaydedilenler, karanlık / aydınlık tema, "Oyun sayfasını aç".

## Ne yapıyor

**Liste**
- Veri uygulama çalışırken `fetch` ile `useEffect` içinde çekilir; JSON projeye kopyalanmaz.
- `FlatList`, her satırın anahtarı oyunun `id`'si (`keyExtractor`).
- Satırda `title`, `thumbnail`, `genre` ve çıkış yılı; platform rozeti (PC / Tarayıcı).
- Liste çıkış tarihine göre yeniden eskiye sıralı.
- Arama büyük/küçük harfe duyarsız; sonuç yoksa "Sonuç bulunamadı".
- Veri gelirken "Yükleniyor…", internet yokken "Bağlantı yok" ve "Tekrar dene"; aşağı çekince yenilenir.

**Detay**
- Kayıt navigasyon parametresiyle gelir (`route.params`), global değişken yok.
- `short_description`, `platform`, `publisher`, `release_date` iki sütunlu bilgi satırlarında.
- "Oyun sayfasını aç": `Linking.openURL(game_url)`.
- Kaydet / Kaydedilenlerden çıkar.

**Kaydedilenler**
- Kaydedilen oyunlar AsyncStorage'da `kaydedilen-oyunlar` anahtarıyla JSON olarak durur; uygulama kapatılıp açılınca yerindedir.
- Dokununca aynı Detay ekranı açılır; boşken "Henüz kayıt yok".

**Ek kural 7: karanlık / aydınlık tema**
- Başlığın sağındaki anahtar temayı değiştirir.
- Seçim AsyncStorage'da `tema` anahtarıyla saklanır; uygulama açılırken okunur ve aynı temayla açılır.

Atıf: uygulamada liste sonunda ve detayda "Veri: FreeToGame.com" yazar.

## Navigasyon

React Navigation: Bottom Tab (Liste, Kaydedilenler) ve Native Stack. Stack'in ilk ekranı sekmeler, ikinci ekranı Detay; Detay sekmelerin üstünde açılır.

## Çalıştırma

```bash
npm install
npx expo start
```

Telefonda Expo Go (SDK 58) ile QR kodu okutun. Telefon ve bilgisayar farklı ağdaysa `npx expo start --tunnel`.

APK:

```bash
eas build -p android --profile preview
```

## Proje yapısı

```
App.js                          Sekmeler, Stack, tema ve kayıt sağlayıcıları
src/api.js                      API adresi, platform / tarih yardımcıları
src/tema.js                     Ek kural 7: iki renk paleti, seçimin saklanması
src/kayitlar.js                 Kaydedilenler: Context + AsyncStorage
src/ekranlar/ListeEkrani.js
src/ekranlar/DetayEkrani.js
src/ekranlar/KaydedilenlerEkrani.js
src/bilesenler/OyunSatiri.js    Listede bir oyun
src/bilesenler/PlatformRozetleri.js
src/bilesenler/TemaAnahtari.js
assets/simge/                   Uygulama simgesi, Android simge katmanları, açılış ekranı, favicon
assets/gorseller/               Başlıktaki amblem, boş Kaydedilenler ve "Bağlantı yok" illüstrasyonları
docs/ekranlar/                  README'deki ekran görüntüleri
docs/ekran-kaydi.mp4            Üç ekranı gösteren ekran kaydı
```

## Kullanılanlar

Expo SDK 58 · React Native 0.88 · React 19.3 · React Navigation 7 · AsyncStorage 2.2 · @expo/vector-icons

Simge ve illüstrasyonlar bu uygulama için ChatGPT ile üretildi; amblem, Android simge katmanları ve açılış görseli simgeden kesilip boyutlandırıldı.

Veri: [FreeToGame.com](https://www.freetogame.com)
