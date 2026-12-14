# Caz Albüm Rafı · BSM447 Dönem Ödevi

iTunes'taki caz albümlerini listeleyen, arayan ve beğenilenleri telefonda saklayan React Native + Expo uygulaması.

| | |
|---|---|
| **Öğrenci no** | G221210040 |
| **Konu ve varyant** | K26 Albüm Rafı · a) Caz |
| **API** | https://itunes.apple.com/search?limit=25&term=jazz&entity=album |
| **Ek kural** | 4 · Silerken onay |
| **Kalıcı veri yöntemi** | AsyncStorage (`@react-native-async-storage/async-storage`): kaydedilen albümler JSON metni olarak `kaydedilenler` anahtarında saklanır |

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| <img src="docs/liste.jpg" alt="Liste ekranı" width="240"> | <img src="docs/detay.jpg" alt="Detay ekranı" width="240"> | <img src="docs/kaydedilenler.jpg" alt="Kaydedilenler ekranı" width="240"> |

## Bağlantılar

- APK: [Caz Albüm Rafı 1.1.0 · Android APK](https://expo.dev/artifacts/eas/npjYkXn_Sb5yXAgfyIk5NiJluOEWnaxvz1C0jei9b7M.apk) (EAS Build, `preview` profili · [derleme sayfası](https://expo.dev/accounts/salihberkant/projects/bsm447-odev-g221210040/builds/77ab6463-183a-4215-b480-b4cf0160afb5))
- Ekran kaydı (34 sn): [docs/ekran-kaydi.mp4](docs/ekran-kaydi.mp4): karşılama → liste → arama → detay → rafa kaldırma → Rafım → silerken onay (Vazgeç / Çıkar)

## Ekranlar ve özellikler

- **Liste (Raf):** Albümler uygulama açılınca `fetch` + `useEffect` ile API'den çekilir ve `FlatList` ile gösterilir (`keyExtractor`: `collectionId`). Üstteki arama kutusu albüm ve sanatçı adına göre büyük/küçük harf duyarsız süzer. İnternet yoksa "Bağlantı yok" mesajı ve "Tekrar dene" düğmesi çıkar.
- **Detay:** Seçilen albüm `route.params` ile gelir. Kapak 600x600 boyutunda gösterilir (`100x100bb` → `600x600bb`), çıkış yılı `releaseDate` alanından ayıklanır, fiyat para birimiyle yazılır. "Rafa kaldır / Raftan çıkar" düğmesi buradadır.
- **Kaydedilenler (Rafım):** Kaydedilen albümler AsyncStorage'dan okunur; uygulama kapatılıp açılınca yerinde durur. En son kaydedilen en üstte durur ve altında kayıt tarihi ("12.12.2026 14:05") yazar. Bir kayda dokununca aynı Detay ekranı açılır.
- **Ek kural 4:** Kaydedilenlerden çıkarırken (Detay'daki düğme ya da Rafım'daki ✕) "Emin misiniz?" diye sorulur; "Vazgeç" seçilirse kayıt kalır. Soru telefonun hazır penceresiyle değil, uygulamanın tasarımına uygun kendi `Modal` penceremizle (`OnayPenceresi`) sorulur.
- **Navigasyon:** React Navigation · Liste ve Kaydedilenler alt sekmelerde (Bottom Tab), Detay bunların üstünde Stack ile açılır.

## Çalıştırma

```bash
npm install
npx expo start
```

Telefondaki Expo Go ile QR kod okutulur. APK üretimi:

```bash
npx eas-cli@latest build -p android --profile preview
```

## Dosya yapısı

```
App.js                         navigasyon (Stack + Bottom Tab), yazı tiplerinin yüklenmesi
src/tema.js                    renkler ve yazı tipleri
src/depo.js                    AsyncStorage ile kaydet / çıkar / listele
src/screens/KarsilamaEkrani.js açılış ekranı (dönen plak)
src/screens/ListeEkrani.js     API'den liste + arama
src/screens/DetayEkrani.js     albüm ayrıntısı + kaydet düğmesi
src/screens/KaydedilenlerEkrani.js kaydedilen albümler + silerken onay
src/components/OnayPenceresi.js   tasarıma uygun "Emin misiniz?" penceresi (Modal)
```
