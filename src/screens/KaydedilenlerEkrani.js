import { StyleSheet, Text, View } from 'react-native';

export default function KaydedilenlerEkrani() {
  return (
    <View style={styles.container}>
      <Text>Kaydettiğin albümler burada görünecek.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
