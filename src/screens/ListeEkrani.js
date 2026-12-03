import { StyleSheet, Text, View, Pressable } from 'react-native';

export default function ListeEkrani({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>Caz albümleri burada listelenecek.</Text>

      {/* GEÇİCİ: Detay ekranının çalıştığını görmek için. Liste gelince silinecek. */}
      <Pressable
        style={styles.dugme}
        onPress={() =>
          navigation.navigate('Detay', {
            album: { collectionName: 'Deneme Albümü', artistName: 'Deneme Sanatçı' },
          })
        }
      >
        <Text style={styles.dugmeYazi}>Örnek detayı aç</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dugme: {
    backgroundColor: '#E0A526',
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  dugmeYazi: {
    fontWeight: 'bold',
  },
});
