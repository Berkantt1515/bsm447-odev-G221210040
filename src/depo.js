// Kaydedilen albümleri telefonun hafızasında tutan yardımcı fonksiyonlar.
// AsyncStorage: uygulama kapatılıp açılsa da silinmeyen basit bir anahtar → metin deposu.
import AsyncStorage from '@react-native-async-storage/async-storage';

const ANAHTAR = 'kaydedilenler'; // verinin depodaki adı

// Kayıtlı albüm listesini getirir (hiç kayıt yoksa boş dizi)
export async function kayitlariGetir() {
  const metin = await AsyncStorage.getItem(ANAHTAR); // depo sadece metin tutar
  return metin ? JSON.parse(metin) : []; // metni tekrar diziye çevir
}

// Albüm listesini depoya yazar
async function kayitlariYaz(liste) {
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(liste)); // diziyi metne çevirip sakla
}

// Bu albüm kayıtlı mı?
export async function kayitliMi(collectionId) {
  const liste = await kayitlariGetir();
  return liste.some((album) => album.collectionId === collectionId);
}

// Albümü kayıt tarihiyle birlikte listenin en başına ekler (en yeni en üstte)
export async function kaydet(album) {
  const liste = await kayitlariGetir();
  const yeniKayit = { ...album, kayitTarihi: new Date().toISOString() }; // albümün kopyası + tarih
  await kayitlariYaz([yeniKayit, ...liste]); // yeni albüm + eski liste
}

// Albümü listeden çıkarır
export async function kayittanCikar(collectionId) {
  const liste = await kayitlariGetir();
  await kayitlariYaz(liste.filter((album) => album.collectionId !== collectionId));
}
