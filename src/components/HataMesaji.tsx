import { StyleSheet, Text, View } from 'react-native';
import { BOSLUKLAR, RENKLER, YAZI_BOYUTLARI } from '../constants/theme';
import Buton from './Buton';

type HataMesajiProps = {
  mesaj: string;
  tekrarDene: () => void;
};

export default function HataMesaji({ mesaj, tekrarDene }: HataMesajiProps) {
  return (
    <View style={styles.kapsayici}>
      <Text style={styles.mesaj}>{mesaj}</Text>
      <Buton baslik="Tekrar Dene" onPress={tekrarDene} />
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    justifyContent: 'center',
    padding: BOSLUKLAR.buyuk,
    backgroundColor: RENKLER.arkaPlan,
  },
  mesaj: {
    color: RENKLER.hata,
    fontSize: YAZI_BOYUTLARI.normal,
    textAlign: 'center',
    marginBottom: BOSLUKLAR.orta,
  },
});
