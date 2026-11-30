import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { BOSLUKLAR, RENKLER, YAZI_BOYUTLARI } from '../constants/theme';

export default function Yukleniyor() {
  return (
    <View style={styles.kapsayici}>
      <ActivityIndicator size="large" color={RENKLER.anaRenk} />
      <Text style={styles.yazi}>Yükleniyor...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: RENKLER.arkaPlan,
  },
  yazi: {
    marginTop: BOSLUKLAR.orta,
    color: RENKLER.soluk,
    fontSize: YAZI_BOYUTLARI.normal,
  },
});
