import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Image, ScrollView, Pressable } from 'react-native';
import { renkler, yazilar } from '../tema';
import { kayitliMi, kaydet, kayittanCikar } from '../depo';
import OnayPenceresi from '../components/OnayPenceresi';

export default function DetayEkrani({ route }) {
  // Liste ekranından navigate('Detay', { album }) ile gönderilen kayıt
  const { album } = route.params;

  // Bu albüm rafta (kayıtlı) mı? Düğmenin yazısı buna göre değişir.
  const [kayitli, setKayitli] = useState(false);
  const [onayAcik, setOnayAcik] = useState(false); // "Emin misiniz?" penceresi açık mı?

  // Ekran açılınca albümün kayıtlı olup olmadığını depodan öğren
  useEffect(() => {
    kayitliMi(album.collectionId).then(setKayitli);
  }, []);

  // Düğmeye basınca: kayıtlıysa önce sor, sonra çıkar; değilse kaydet
  async function dugmeyeBasildi() {
    if (kayitli) {
      // Ek kural 4: çıkarmadan önce onay iste. "Vazgeç"e basılırsa hiçbir şey yapılmaz.
      setOnayAcik(true);
    } else {
      await kaydet(album);
      setKayitli(true);
    }
  }

  // Onay penceresinde "Çıkar"a basılınca
  async function cikarmayiOnayla() {
    await kayittanCikar(album.collectionId);
    setKayitli(false);
    setOnayAcik(false);
  }

  // Büyük kapak: adresteki "100x100bb" kısmını "600x600bb" yapınca iTunes büyük görseli verir
  const buyukKapak = album.artworkUrl100.replace('100x100bb', '600x600bb');

  // Çıkış yılı: "2026-09-25T07:00:00Z" → ilk 4 karakter → "2026"
  const yil = album.releaseDate.slice(0, 4);

  // Fiyat: bazı albümlerde fiyat bilgisi gelmiyor, o zaman "Satışta değil" yazalım
  // toLocaleString: 10.99 + "USD" → "$10,99" (Türkçe biçimde, para birimi simgesiyle)
  const fiyat =
    album.collectionPrice !== undefined
      ? album.collectionPrice.toLocaleString('tr-TR', { style: 'currency', currency: album.currency })
      : 'Satışta değil';

  // Plak kılıfının arkasındaki bilgi tablosu gibi: etiket solda, değer sağda
  const bilgiler = [
    { etiket: 'TÜR', deger: album.primaryGenreName },
    { etiket: 'ÇIKIŞ YILI', deger: yil },
    { etiket: 'PARÇA', deger: `${album.trackCount} şarkı` },
    { etiket: 'FİYAT', deger: fiyat },
  ];

  return (
    <ScrollView style={styles.ekran} contentContainerStyle={styles.icerik}>
      {/* Kılıfından yarı çıkmış büyük plak */}
      <View style={styles.kapakAlani}>
        <View style={styles.plak}>
          <View style={[styles.oluk, { width: 200, height: 200 }]} />
          <View style={[styles.oluk, { width: 150, height: 150 }]} />
          <View style={styles.plakEtiket} />
        </View>
        <Image source={{ uri: buyukKapak }} style={styles.kapak} />
      </View>

      <Text style={styles.baslik}>{album.collectionName}</Text>
      <Text style={styles.sanatci}>{album.artistName.toUpperCase()}</Text>

      {/* Kaydet / Kaydedilenlerden çıkar düğmesi (arkasındaki siyah blok gölge) */}
      <View style={styles.dugmeKutusu}>
        <View style={styles.dugmeGolge} />
        <Pressable
          onPress={dugmeyeBasildi}
          style={({ pressed }) => [
            styles.dugme,
            kayitli && styles.dugmeKayitli, // kayıtlıysa koyu renk
            pressed && styles.dugmeBasili,
          ]}
        >
          <Text style={[styles.dugmeYazi, kayitli && styles.dugmeYaziKayitli]}>
            {kayitli ? 'RAFTAN ÇIKAR  ✕' : 'RAFA KALDIR  +'}
          </Text>
        </Pressable>
      </View>

      <View style={styles.tablo}>
        {bilgiler.map((satir) => (
          <View key={satir.etiket} style={styles.tabloSatir}>
            <Text style={styles.etiket}>{satir.etiket}</Text>
            <Text style={styles.deger}>{satir.deger}</Text>
          </View>
        ))}
      </View>

      {/* Telif yazısı varsa göster, yoksa hiçbir şey çizme */}
      {album.copyright ? <Text style={styles.telif}>{album.copyright}</Text> : null}

      {/* Pencere açıkken albümü, kapalıyken null veriyoruz */}
      <OnayPenceresi
        album={onayAcik ? album : null}
        onVazgec={() => setOnayAcik(false)}
        onCikar={cikarmayiOnayla}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  ekran: {
    flex: 1,
    backgroundColor: renkler.krem,
  },
  icerik: {
    padding: 20,
    paddingBottom: 40,
  },
  kapakAlani: {
    height: 260,
    marginTop: 8,
    marginBottom: 24,
  },
  plak: {
    position: 'absolute',
    left: 90, // kapağın arkasından sağa doğru taşsın
    top: 5,
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: renkler.murekkep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  oluk: {
    position: 'absolute',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#3A2F26',
  },
  plakEtiket: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: renkler.bordo,
    borderWidth: 30,
    borderColor: renkler.pirinc,
  },
  kapak: {
    width: 260,
    height: 260,
    borderWidth: 2,
    borderColor: renkler.murekkep,
  },
  baslik: {
    fontFamily: yazilar.baslik,
    fontSize: 32,
    lineHeight: 38,
    color: renkler.murekkep,
  },
  sanatci: {
    fontFamily: yazilar.etiket,
    fontSize: 13,
    letterSpacing: 2,
    color: renkler.bordo,
    marginTop: 6,
  },
  dugmeKutusu: {
    marginTop: 20,
    marginRight: 5, // gölge sağdan taşmasın
  },
  dugmeGolge: {
    position: 'absolute',
    top: 5,
    left: 5,
    right: -5,
    bottom: -5,
    backgroundColor: renkler.murekkep,
  },
  dugme: {
    backgroundColor: renkler.pirinc,
    borderWidth: 2,
    borderColor: renkler.murekkep,
    paddingVertical: 14,
    alignItems: 'center',
  },
  dugmeKayitli: {
    backgroundColor: renkler.bordo,
  },
  dugmeBasili: {
    transform: [{ translateX: 5 }, { translateY: 5 }],
  },
  dugmeYazi: {
    fontFamily: yazilar.etiketKalin,
    fontSize: 15,
    letterSpacing: 1,
    color: renkler.murekkep,
  },
  dugmeYaziKayitli: {
    color: renkler.krem,
  },
  tablo: {
    marginTop: 28,
    borderTopWidth: 2,
    borderTopColor: renkler.murekkep,
  },
  tabloSatir: {
    flexDirection: 'row',
    justifyContent: 'space-between', // etiket en solda, değer en sağda
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: renkler.cizgi,
  },
  etiket: {
    fontFamily: yazilar.etiket,
    fontSize: 12,
    letterSpacing: 2,
    color: renkler.murekkepSoluk,
  },
  deger: {
    fontFamily: yazilar.etiketKalin,
    fontSize: 14,
    color: renkler.murekkep,
    flexShrink: 1, // uzun değer satırı taşırmasın
    textAlign: 'right',
    marginLeft: 16,
  },
  telif: {
    fontSize: 11,
    color: renkler.murekkepSoluk,
    marginTop: 20,
    lineHeight: 16,
  },
});
