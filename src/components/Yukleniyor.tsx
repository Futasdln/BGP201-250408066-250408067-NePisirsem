import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { BOSLUKLAR, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

export default function Yukleniyor() {
  const { renkler } = useTheme();

  return (
    <View style={[styles.kapsayici, { backgroundColor: renkler.arkaPlan }]}>
      <ActivityIndicator size="large" color={renkler.anaRenk} />
      <Text style={[styles.yazi, { color: renkler.soluk }]}>Yükleniyor...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  yazi: {
    marginTop: BOSLUKLAR.orta,
    fontSize: YAZI_BOYUTLARI.normal,
  },
});
