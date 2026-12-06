import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';
import { renkler, yazilar } from '../tema';

export default function DetayEkrani({ route }) {
  // Liste ekranından navigate('Detay', { album }) ile gönderilen kayıt
  const { album } = route.params;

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
  tablo: {
    marginTop: 24,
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
