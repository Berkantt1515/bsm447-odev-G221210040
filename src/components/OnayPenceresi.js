// Ek kural 4 için uygulamanın tasarımına uygun "Emin misiniz?" penceresi.
// Alert.alert yerine kullanılır: telefonun gri hazır penceresi yerine krem kart, bordo düğme, sert gölge.
import { Modal, Pressable, StyleSheet, Text, View, Image } from 'react-native';
import { renkler, yazilar } from '../tema';

// Props (dışarıdan gelen değerler):
//   album     → çıkarılacak albüm (null ise pencere kapalı)
//   onVazgec  → "Vazgeç"e, arka plana ya da telefonun geri tuşuna basılınca çağrılır
//   onCikar   → "Çıkar"a basılınca çağrılır
export default function OnayPenceresi({ album, onVazgec, onCikar }) {
  return (
    <Modal
      visible={album !== null} // albüm verilmişse pencere görünür
      transparent // arkadaki ekran karartılmış hâlde görünsün
      animationType="fade" // yumuşakça belirip kaybolsun
      statusBarTranslucent // karartma saat çubuğunun altına da yayılsın
      onRequestClose={onVazgec} // Android geri tuşu = Vazgeç
    >
      {/* Karartılmış arka plan: boşluğa dokunmak da Vazgeç sayılır */}
      <Pressable style={styles.karartma} onPress={onVazgec}>
        {/* Kartın içine dokununca pencere kapanmasın diye boş onPress */}
        <Pressable style={styles.kartKutusu} onPress={() => {}}>
          <View style={styles.kartGolge} />
          <View style={styles.kart}>
            <Text style={styles.ustEtiket}>RAFTAN ÇIKAR</Text>
            <Text style={styles.baslik}>Emin misiniz?</Text>

            {/* Hangi albümün çıkarılacağı kapağıyla birlikte görünsün */}
            {album ? (
              <View style={styles.albumSatiri}>
                <Image source={{ uri: album.artworkUrl100 }} style={styles.kapak} />
                <View style={styles.albumYazilar}>
                  <Text style={styles.albumAdi} numberOfLines={2}>
                    {album.collectionName}
                  </Text>
                  <Text style={styles.sanatci} numberOfLines={1}>
                    {album.artistName.toUpperCase()}
                  </Text>
                </View>
              </View>
            ) : null}

            <Text style={styles.aciklama}>Bu plak rafından kaldırılacak.</Text>

            <View style={styles.dugmeler}>
              <Dugme yazi="VAZGEÇ" onPress={onVazgec} />
              <Dugme yazi="ÇIKAR  ✕" onPress={onCikar} tehlikeli />
            </View>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

// Arkasında siyah blok gölgesi olan düğme (Detay'daki "Rafa kaldır" ile aynı yöntem)
function Dugme({ yazi, onPress, tehlikeli }) {
  return (
    <View style={styles.dugmeKutusu}>
      <View style={styles.dugmeGolge} />
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.dugme,
          tehlikeli && styles.dugmeTehlikeli,
          pressed && styles.dugmeBasili,
        ]}
      >
        <Text style={[styles.dugmeYazi, tehlikeli && styles.dugmeYaziTehlikeli]}>{yazi}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  karartma: {
    flex: 1,
    backgroundColor: 'rgba(28, 23, 18, 0.7)', // mürekkep renginin yarı saydamı
    justifyContent: 'center',
    padding: 28,
  },
  kartKutusu: {
    marginRight: 6, // gölge sağdan taşmasın
  },
  kartGolge: {
    position: 'absolute',
    top: 6,
    left: 6,
    right: -6,
    bottom: -6,
    backgroundColor: renkler.bordo,
  },
  kart: {
    backgroundColor: renkler.krem,
    borderWidth: 2,
    borderColor: renkler.murekkep,
    padding: 22,
  },
  ustEtiket: {
    fontFamily: yazilar.etiket,
    fontSize: 11,
    letterSpacing: 3,
    color: renkler.bordo,
  },
  baslik: {
    fontFamily: yazilar.baslik,
    fontSize: 34,
    color: renkler.murekkep,
    marginTop: 2,
  },
  albumSatiri: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: renkler.cizgi,
  },
  kapak: {
    width: 56,
    height: 56,
    borderWidth: 1,
    borderColor: renkler.murekkep,
  },
  albumYazilar: {
    flex: 1,
    marginLeft: 12,
  },
  albumAdi: {
    fontFamily: yazilar.baslikItalik,
    fontSize: 17,
    color: renkler.murekkep,
  },
  sanatci: {
    fontFamily: yazilar.etiket,
    fontSize: 10,
    letterSpacing: 1,
    color: renkler.murekkepSoluk,
    marginTop: 3,
  },
  aciklama: {
    fontFamily: yazilar.etiket,
    fontSize: 12,
    color: renkler.murekkepSoluk,
    marginTop: 12,
  },
  dugmeler: {
    flexDirection: 'row', // iki düğme yan yana
    gap: 14,
    marginTop: 22,
  },
  dugmeKutusu: {
    flex: 1, // iki düğme eşit genişlikte
    marginRight: 4,
  },
  dugmeGolge: {
    position: 'absolute',
    top: 4,
    left: 4,
    right: -4,
    bottom: -4,
    backgroundColor: renkler.murekkep,
  },
  dugme: {
    backgroundColor: renkler.krem,
    borderWidth: 2,
    borderColor: renkler.murekkep,
    paddingVertical: 12,
    alignItems: 'center',
  },
  dugmeTehlikeli: {
    backgroundColor: renkler.bordo,
  },
  dugmeBasili: {
    transform: [{ translateX: 4 }, { translateY: 4 }], // basınca gölgenin üstüne iner
  },
  dugmeYazi: {
    fontFamily: yazilar.etiketKalin,
    fontSize: 13,
    letterSpacing: 1,
    color: renkler.murekkep,
  },
  dugmeYaziTehlikeli: {
    color: renkler.krem,
  },
});
