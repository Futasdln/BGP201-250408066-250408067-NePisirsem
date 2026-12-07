import { StyleSheet, Text, View } from 'react-native';
import { BOSLUKLAR, RENKLER, YAZI_BOYUTLARI } from '../constants/theme';

type BosDurumProps = {
  simge: string;
  baslik: string;
  aciklama: string;
};

export default function BosDurum({ simge, baslik, aciklama }: BosDurumProps) {
  return (
    <View style={styles.kapsayici}>
      <Text style={styles.simge}>{simge}</Text>
      <Text style={styles.baslik}>{baslik}</Text>
      <Text style={styles.aciklama}>{aciklama}</Text>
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
    color: RENKLER.yazi,
    fontSize: YAZI_BOYUTLARI.altBaslik,
    fontWeight: 'bold',
    marginTop: BOSLUKLAR.orta,
  },
  aciklama: {
    color: RENKLER.soluk,
    fontSize: YAZI_BOYUTLARI.normal,
    textAlign: 'center',
    marginTop: BOSLUKLAR.kucuk,
  },
});
