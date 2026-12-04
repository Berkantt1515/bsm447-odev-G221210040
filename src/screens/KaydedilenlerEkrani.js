import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { renkler, yazilar } from '../tema';

export default function KaydedilenlerEkrani() {
  return (
    <SafeAreaView style={styles.ekran} edges={['top']}>
      <View style={styles.ust}>
        <Text style={styles.ustEtiket}>SENİN SEÇTİKLERİN</Text>
        <Text style={styles.ustBaslik}>Rafım</Text>
      </View>
      <View style={styles.orta}>
        <Text style={styles.ortaYazi}>Kaydettiğin plaklar burada duracak.</Text>
      </View>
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
  orta: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ortaYazi: {
    fontFamily: yazilar.etiket,
    color: renkler.murekkepSoluk,
  },
});
