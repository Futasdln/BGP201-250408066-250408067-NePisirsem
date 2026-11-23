import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

// Başlangıç ekranı. Sonraki haftalarda navigasyon buraya bağlanacak.
export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.baslik}>NePişirsem</Text>
      <Text style={styles.altBaslik}>Evdeki malzemelerle ne pişirsem?</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  baslik: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  altBaslik: {
    marginTop: 8,
    fontSize: 16,
  },
});
