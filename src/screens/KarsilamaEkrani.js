import { useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Pressable, Animated, Easing } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { renkler, yazilar } from '../tema';

export default function KarsilamaEkrani({ navigation }) {
  // Animated.Value: animasyonla 0'dan 1'e giden bir sayı
  // useRef: ekran yeniden çizilse de aynı değer kalsın diye
  const donme = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // 0 → 1 arasını 4 saniyede, sabit hızla, sonsuz döngüde oynat
    Animated.loop(
      Animated.timing(donme, {
        toValue: 1,
        duration: 4000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
  }, []);

  // 0 → 1 sayısını 0° → 360° açıya çevir
  const aci = donme.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.ustYazi}>A YÜZÜ · CAZ</Text>

      {/* Dönen plak: iç içe daireler */}
      <Animated.View style={[styles.plak, { transform: [{ rotate: aci }] }]}>
        <View style={[styles.oluk, { width: 210, height: 210 }]} />
        <View style={[styles.oluk, { width: 170, height: 170 }]} />
        <View style={[styles.oluk, { width: 130, height: 130 }]} />
        <View style={styles.etiket}>
          <Text style={styles.etiketYazi}>G221210040</Text>
          <View style={styles.delik} />
          <Text style={styles.etiketYazi}>33 RPM</Text>
        </View>
      </Animated.View>

      <Text style={styles.baslik}>Caz</Text>
      <Text style={styles.baslikItalik}>Albüm Rafı</Text>
      <Text style={styles.aciklama}>
        Gecenin geç saatleri için seçilmiş caz plakları.{'\n'}Dinle, beğen, rafına kaldır.
      </Text>

      {/* Düğme: arkasındaki siyah blok "gölge" gibi duruyor, basınca düğme üstüne kayıyor */}
      <View style={styles.dugmeKutusu}>
        <View style={styles.dugmeGolge} />
        <Pressable
          // replace: karşılama ekranını kapatıp yerine sekmeleri açar,
          // böylece geri tuşu tekrar bu ekrana dönmez
          onPress={() => navigation.replace('Sekmeler')}
          style={({ pressed }) => [styles.dugme, pressed && styles.dugmeBasili]}
        >
          <Text style={styles.dugmeYazi}>RAFA GÖZ AT →</Text>
        </Pressable>
      </View>

      <Text style={styles.altBilgi}>BSM447 · MOBİL UYGULAMA GELİŞTİRME</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: renkler.bordo,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  ustYazi: {
    fontFamily: yazilar.etiket,
    color: renkler.pirinc,
    letterSpacing: 4,
    fontSize: 12,
    marginBottom: 24,
  },
  plak: {
    width: 250,
    height: 250,
    borderRadius: 125, // genişliğin yarısı → tam daire
    backgroundColor: renkler.murekkep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  oluk: {
    position: 'absolute', // üst üste binsinler
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#3A2F26',
  },
  etiket: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: renkler.pirinc,
    alignItems: 'center',
    justifyContent: 'center',
  },
  etiketYazi: {
    fontFamily: yazilar.etiket,
    fontSize: 9,
    color: renkler.murekkep,
  },
  delik: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: renkler.bordo,
    marginVertical: 8,
  },
  baslik: {
    fontFamily: yazilar.baslik,
    fontSize: 64,
    color: renkler.krem,
    marginTop: 28,
    lineHeight: 68,
  },
  baslikItalik: {
    fontFamily: yazilar.baslikItalik,
    fontSize: 34,
    color: renkler.pirinc,
    marginTop: -6,
  },
  aciklama: {
    fontSize: 15,
    color: renkler.kremKoyu,
    textAlign: 'center',
    marginTop: 14,
    lineHeight: 22,
    opacity: 0.85,
  },
  dugmeKutusu: {
    marginTop: 36,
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
    paddingHorizontal: 28,
  },
  dugmeBasili: {
    transform: [{ translateX: 5 }, { translateY: 5 }], // gölgenin üstüne otur
  },
  dugmeYazi: {
    fontFamily: yazilar.etiketKalin,
    fontSize: 15,
    color: renkler.murekkep,
    letterSpacing: 1,
  },
  altBilgi: {
    position: 'absolute',
    bottom: 32,
    fontFamily: yazilar.etiket,
    fontSize: 10,
    letterSpacing: 2,
    color: renkler.krem,
    opacity: 0.5,
  },
});
