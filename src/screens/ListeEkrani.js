import { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  Pressable,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { renkler, yazilar } from '../tema';

const API_ADRESI = 'https://itunes.apple.com/search?limit=25&term=jazz&entity=album';

export default function ListeEkrani({ navigation }) {
  // state: değişince ekranın yeniden çizildiği değişkenler
  const [albumler, setAlbumler] = useState([]); // API'den gelen albümler
  const [yukleniyor, setYukleniyor] = useState(true); // veri bekleniyor mu?
  const [hata, setHata] = useState(null); // hata mesajı (yoksa null)
  const [arama, setArama] = useState(''); // arama kutusuna yazılan metin

  // Aramaya uyan albümler. Asıl dizi (albumler) hiç değişmez, sadece süzülmüş kopyası gösterilir.
  // toLowerCase: iki tarafı da küçük harfe çevirip karşılaştırır → büyük/küçük harf fark etmez
  const aranan = arama.trim().toLowerCase();
  const gorunenler = albumler.filter(
    (album) =>
      album.collectionName.toLowerCase().includes(aranan) || album.artistName.toLowerCase().includes(aranan),
  );

  // useEffect + boş dizi [] → ekran ilk açıldığında bir kez çalışır
  useEffect(() => {
    veriyiGetir();
  }, []);

  async function veriyiGetir() {
    setHata(null); // "Tekrar dene"ye basıldıysa eski hatayı temizle
    setYukleniyor(true); // gösterge yeniden dönsün
    try {
      const cevap = await fetch(API_ADRESI); // isteği gönder, cevabı bekle
      const veri = await cevap.json(); // cevabı JSON'dan nesneye çevir
      setAlbumler(veri.results); // albümler "results" dizisinin içinde
    } catch (e) {
      setHata('Bağlantı yok. Plaklar getirilemedi, internetini kontrol edip tekrar dene.');
    } finally {
      setYukleniyor(false); // başarılı da olsa hatalı da olsa yükleme bitti
    }
  }

  // Listedeki her satırın nasıl görüneceği
  // index: satırın sırası (0, 1, 2 …)
  function satiriCiz({ item, index }) {
    const sira = String(index + 1).padStart(2, '0'); // 1 → "01"
    const yil = item.releaseDate.slice(0, 4); // "2026-09-25T07:00:00Z" → "2026"

    return (
      <Pressable
        onPress={() => navigation.navigate('Detay', { album: item })}
        style={({ pressed }) => [styles.satir, pressed && styles.satirBasili]}
      >
        <Text style={styles.sira}>{sira}</Text>

        {/* Kılıfından yarı çıkmış plak: önce siyah daire, üstüne kapak */}
        <View style={styles.kapakAlani}>
          <View style={styles.plak}>
            <View style={styles.plakGobek} />
          </View>
          <Image source={{ uri: item.artworkUrl100 }} style={styles.kapak} />
        </View>

        <View style={styles.yazilar}>
          <Text style={styles.albumAdi} numberOfLines={2}>
            {item.collectionName}
          </Text>
          <Text style={styles.sanatci} numberOfLines={1}>
            {item.artistName.toUpperCase()}
          </Text>
          <Text style={styles.bilgi}>
            {yil} · {item.primaryGenreName}
          </Text>
        </View>
      </Pressable>
    );
  }

  if (yukleniyor) {
    return (
      <View style={styles.orta}>
        <ActivityIndicator size="large" color={renkler.pirinc} />
        <Text style={styles.ortaYazi}>PLAKLAR GETİRİLİYOR…</Text>
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.orta}>
        <Ionicons name="cloud-offline-outline" size={48} color={renkler.bordo} />
        <Text style={styles.ortaYazi}>{hata}</Text>
        {/* Uygulamayı kapatıp açmaya gerek kalmadan isteği yeniden gönderir */}
        <View style={styles.tekrarKutusu}>
          <View style={styles.tekrarGolge} />
          <Pressable
            onPress={veriyiGetir}
            style={({ pressed }) => [styles.tekrarDugme, pressed && styles.tekrarDugmeBasili]}
          >
            <Text style={styles.tekrarYazi}>TEKRAR DENE ↻</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    // SafeAreaView: içeriği telefonun saat/çentik bölgesinin altından başlatır
    <SafeAreaView style={styles.ekran} edges={['top']}>
      {/* Başlık ve arama kutusu sabit durur, altındaki liste kayar */}
      <View style={styles.ust}>
        <Text style={styles.ustEtiket}>CAZ ALBÜMLERİ · iTUNES</Text>
        <Text style={styles.ustBaslik}>Raf</Text>

        <View style={styles.aramaKutusu}>
          <Ionicons name="search" size={18} color={renkler.murekkep} />
          <TextInput
            style={styles.aramaYazi}
            value={arama} // kutuda görünen metin state'ten gelir
            onChangeText={setArama} // her harf yazıldığında state güncellenir
            placeholder="Albüm ya da sanatçı ara…"
            placeholderTextColor={renkler.murekkepSoluk}
            autoCorrect={false}
          />
          {/* Kutuda yazı varsa ✕ düğmesi görünür, basınca kutu boşalır */}
          {arama.length > 0 && (
            <Pressable onPress={() => setArama('')} hitSlop={10}>
              <Ionicons name="close" size={18} color={renkler.murekkep} />
            </Pressable>
          )}
        </View>
      </View>

      <FlatList
        data={gorunenler}
        // keyExtractor: her satıra benzersiz bir anahtar verir (metin olmalı)
        keyExtractor={(item) => item.collectionId.toString()}
        renderItem={satiriCiz}
        // klavye açıkken de satıra tek dokunuşla basılabilsin
        keyboardShouldPersistTaps="handled"
        // liste boşsa (aramaya uyan yoksa) bu gösterilir
        ListEmptyComponent={<Text style={styles.bosYazi}>Bu aramaya uyan plak yok.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  ekran: {
    flex: 1,
    backgroundColor: renkler.krem,
  },
  orta: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: renkler.krem,
    padding: 24,
  },
  ortaYazi: {
    fontFamily: yazilar.etiket,
    color: renkler.murekkepSoluk,
    marginTop: 12,
    textAlign: 'center',
  },
  tekrarKutusu: {
    marginTop: 24,
  },
  tekrarGolge: {
    position: 'absolute', // düğmenin arkasında, 4 piksel sağ altta duran siyah blok
    top: 4,
    left: 4,
    right: -4,
    bottom: -4,
    backgroundColor: renkler.murekkep,
  },
  tekrarDugme: {
    backgroundColor: renkler.pirinc,
    borderWidth: 2,
    borderColor: renkler.murekkep,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  tekrarDugmeBasili: {
    transform: [{ translateX: 4 }, { translateY: 4 }], // basınca gölgenin üstüne iner
  },
  tekrarYazi: {
    fontFamily: yazilar.etiketKalin,
    fontSize: 14,
    letterSpacing: 2,
    color: renkler.murekkep,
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
  aramaKutusu: {
    flexDirection: 'row', // büyüteç, yazı alanı ve ✕ yan yana
    alignItems: 'center',
    backgroundColor: renkler.kremKoyu,
    borderWidth: 2,
    borderColor: renkler.murekkep,
    paddingHorizontal: 12,
    marginTop: 8,
  },
  aramaYazi: {
    flex: 1,
    fontFamily: yazilar.etiket,
    fontSize: 14,
    color: renkler.murekkep,
    paddingVertical: 10,
    marginLeft: 8,
  },
  bosYazi: {
    fontFamily: yazilar.etiket,
    color: renkler.murekkepSoluk,
    textAlign: 'center',
    marginTop: 40,
  },
  satir: {
    flexDirection: 'row', // numara, kapak ve yazılar yan yana
    alignItems: 'center',
    paddingVertical: 14,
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
  kapakAlani: {
    width: 92, // kapak (68) + dışarı taşan plak payı
    height: 68,
  },
  plak: {
    position: 'absolute',
    left: 26,
    top: 2,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: renkler.murekkep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plakGobek: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: renkler.bordo,
  },
  kapak: {
    width: 68,
    height: 68,
  },
  yazilar: {
    flex: 1, // kalan genişliği kapla
    marginLeft: 10,
  },
  albumAdi: {
    fontFamily: yazilar.baslik,
    fontSize: 18,
    color: renkler.murekkep,
    lineHeight: 22,
  },
  sanatci: {
    fontFamily: yazilar.etiket,
    fontSize: 11,
    letterSpacing: 1,
    color: renkler.murekkepSoluk,
    marginTop: 4,
  },
  bilgi: {
    fontFamily: yazilar.etiket,
    fontSize: 11,
    color: renkler.bordo,
    marginTop: 2,
  },
});
