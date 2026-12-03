import { StyleSheet, Text, View } from 'react-native';

export default function DetayEkrani({ route }) {
  // Liste ekranından navigate('Detay', { album }) ile gönderilen kayıt
  const { album } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{album.collectionName}</Text>
      <Text style={styles.sanatci}>{album.artistName}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  sanatci: {
    fontSize: 16,
    color: 'gray',
    marginTop: 4,
  },
});
