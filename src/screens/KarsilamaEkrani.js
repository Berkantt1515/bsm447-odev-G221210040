import { StyleSheet, Text, View, Pressable } from 'react-native';

export default function KarsilamaEkrani({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🎷</Text>
      <Text style={styles.title}>Caz Albüm Rafı</Text>
      <Text style={styles.aciklama}>
        iTunes'taki caz albümlerini keşfet, beğendiklerini rafına kaydet.
      </Text>

      <Pressable
        style={styles.dugme}
        // replace: karşılama ekranını kapatıp yerine sekmeleri açar,
        // böylece geri tuşu tekrar bu ekrana dönmez
        onPress={() => navigation.replace('Sekmeler')}
      >
        <Text style={styles.dugmeYazi}>Albümlere göz at</Text>
      </Pressable>

      <Text style={styles.altBilgi}>G221210040 · BSM447</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1B1B2F',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emoji: {
    fontSize: 80,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#E0A526',
    marginTop: 16,
  },
  aciklama: {
    fontSize: 16,
    color: '#ccc',
    textAlign: 'center',
    marginTop: 12,
  },
  dugme: {
    backgroundColor: '#E0A526',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 24,
    marginTop: 40,
  },
  dugmeYazi: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B1B2F',
  },
  altBilgi: {
    position: 'absolute',
    bottom: 32,
    color: 'gray',
  },
});
