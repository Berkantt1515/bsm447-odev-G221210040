import { StyleSheet, Text, View } from 'react-native';
import { renkler, yazilar } from '../tema';

export default function DetayEkrani({ route }) {
  // Liste ekranından navigate('Detay', { album }) ile gönderilen kayıt
  const { album } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{album.collectionName}</Text>
      <Text style={styles.sanatci}>{album.artistName.toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: renkler.krem,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontFamily: yazilar.baslik,
    fontSize: 28,
    color: renkler.murekkep,
    textAlign: 'center',
  },
  sanatci: {
    fontFamily: yazilar.etiket,
    fontSize: 12,
    letterSpacing: 1,
    color: renkler.murekkepSoluk,
    marginTop: 8,
  },
});
