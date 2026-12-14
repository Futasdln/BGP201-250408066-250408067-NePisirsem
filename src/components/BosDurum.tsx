import { StyleSheet, Text, View } from 'react-native';
import { BOSLUKLAR, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

type BosDurumProps = {
  simge: string;
  baslik: string;
  aciklama: string;
};

export default function BosDurum({ simge, baslik, aciklama }: BosDurumProps) {
  const { renkler } = useTheme();

  return (
    <View style={styles.kapsayici}>
      <Text style={styles.simge}>{simge}</Text>
      <Text style={[styles.baslik, { color: renkler.yazi }]}>{baslik}</Text>
      <Text style={[styles.aciklama, { color: renkler.soluk }]}>{aciklama}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    alignItems: 'center',
    padding: BOSLUKLAR.buyuk,
  },
  simge: {
    fontSize: 44,
  },
  baslik: {
    fontSize: YAZI_BOYUTLARI.altBaslik,
    fontWeight: 'bold',
    marginTop: BOSLUKLAR.orta,
  },
  aciklama: {
    fontSize: YAZI_BOYUTLARI.normal,
    textAlign: 'center',
    marginTop: BOSLUKLAR.kucuk,
  },
});
