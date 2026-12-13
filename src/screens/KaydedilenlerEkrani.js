import { useCallback, useState } from 'react';
import { StyleSheet, Text, View, FlatList, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { renkler, yazilar } from '../tema';
import { kayitlariGetir, kayittanCikar } from '../depo';
import OnayPenceresi from '../components/OnayPenceresi';

// "2026-12-12T11:05:00.000Z" → "12.12.2026 14:05" (telefonun saat dilimine göre)
function tarihiYaz(isoMetin) {
  const t = new Date(isoMetin);
  const iki = (sayi) => String(sayi).padStart(2, '0'); // 5 → "05"
  return `${iki(t.getDate())}.${iki(t.getMonth() + 1)}.${t.getFullYear()} ${iki(t.getHours())}:${iki(t.getMinutes())}`;
}

export default function KaydedilenlerEkrani({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);
  const [silinecek, setSilinecek] = useState(null); // onay penceresinde sorulan albüm (yoksa null)

  // useFocusEffect: sekmeye her gelindiğinde çalışır (useEffect sadece ilk açılışta çalışırdı).
  // Böylece Detay'da kaydedip geri dönünce liste hemen güncellenir.
  useFocusEffect(
    useCallback(() => {
      kayitlariGetir().then(setKayitlar);
    }, []),
  );

  // Ek kural 4: Kaydedilenlerden çıkarırken "Emin misiniz?" diye sor.
  // ✕'e basınca albüm state'e yazılır → onay penceresi açılır.
  function cikarmayiSor(album) {
    setSilinecek(album);
  }

  // "Çıkar" → depodan sil, listeyi yenile, pencereyi kapat
  async function cikarmayiOnayla() {
    await kayittanCikar(silinecek.collectionId);
    setKayitlar(await kayitlariGetir());
    setSilinecek(null);
  }

  function satiriCiz({ item, index }) {
    return (
      <Pressable
        onPress={() => navigation.navigate('Detay', { album: item })}
        style={({ pressed }) => [styles.satir, pressed && styles.satirBasili]}
      >
        <Text style={styles.sira}>{String(index + 1).padStart(2, '0')}</Text>
        <Image source={{ uri: item.artworkUrl100 }} style={styles.kapak} />
        <View style={styles.yazilar}>
          <Text style={styles.albumAdi} numberOfLines={1}>
            {item.collectionName}
          </Text>
          <Text style={styles.sanatci} numberOfLines={1}>
            {item.artistName.toUpperCase()}
          </Text>
          {/* Tarih eklenmeden önce kaydedilmiş albümlerde kayitTarihi yok, o zaman gösterme */}
          {item.kayitTarihi ? <Text style={styles.tarih}>{tarihiYaz(item.kayitTarihi)}</Text> : null}
        </View>
        {/* Raftan çıkar düğmesi: satıra değil sadece bu simgeye basınca onay sorulur */}
        <Pressable onPress={() => cikarmayiSor(item)} hitSlop={12} style={styles.silDugme}>
          <Ionicons name="close" size={20} color={renkler.bordo} />
        </Pressable>
      </Pressable>
    );
  }

  return (
    <SafeAreaView style={styles.ekran} edges={['top']}>
      <View style={styles.ust}>
        <Text style={styles.ustEtiket}>SENİN SEÇTİKLERİN · {kayitlar.length} PLAK</Text>
        <Text style={styles.ustBaslik}>Rafım</Text>
      </View>

      <FlatList
        data={kayitlar}
        keyExtractor={(item) => item.collectionId.toString()}
        renderItem={satiriCiz}
        ListEmptyComponent={
          <View style={styles.bos}>
            <Ionicons name="disc-outline" size={56} color={renkler.cizgi} />
            <Text style={styles.bosYazi}>Rafın henüz boş.</Text>
            <Text style={styles.bosAlt}>Beğendiğin plağın sayfasında "Rafa kaldır"a bas.</Text>
          </View>
        }
      />

      {/* "Vazgeç" → sadece pencere kapanır, kayıt yerinde kalır */}
      <OnayPenceresi album={silinecek} onVazgec={() => setSilinecek(null)} onCikar={cikarmayiOnayla} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  ekran: {
    flex: 1,
    backgroundColor: renkler.krem,
  },
  ust: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: renkler.murekkep,
  },
  ustEtiket: {
    fontFamily: yazilar.etiket,
    fontSize: 11,
    letterSpacing: 3,
    color: renkler.bordo,
  },
  ustBaslik: {
    fontFamily: yazilar.baslik,
    fontSize: 56,
    color: renkler.murekkep,
    lineHeight: 62,
  },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: renkler.cizgi,
  },
  satirBasili: {
    backgroundColor: renkler.kremKoyu,
  },
  sira: {
    fontFamily: yazilar.etiketKalin,
    fontSize: 13,
    color: renkler.pirinc,
    width: 28,
  },
  kapak: {
    width: 52,
    height: 52,
    borderWidth: 1,
    borderColor: renkler.murekkep,
  },
  yazilar: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  albumAdi: {
    fontFamily: yazilar.baslik,
    fontSize: 17,
    color: renkler.murekkep,
  },
  sanatci: {
    fontFamily: yazilar.etiket,
    fontSize: 11,
    letterSpacing: 1,
    color: renkler.murekkepSoluk,
    marginTop: 2,
  },
  tarih: {
    fontFamily: yazilar.etiket,
    fontSize: 10,
    color: renkler.bordo,
    marginTop: 3,
  },
  silDugme: {
    width: 34,
    height: 34,
    borderWidth: 2,
    borderColor: renkler.bordo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bos: {
    alignItems: 'center',
    marginTop: 80,
    paddingHorizontal: 40,
  },
  bosYazi: {
    fontFamily: yazilar.baslik,
    fontSize: 24,
    color: renkler.murekkep,
    marginTop: 12,
  },
  bosAlt: {
    fontFamily: yazilar.etiket,
    fontSize: 12,
    color: renkler.murekkepSoluk,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
});
