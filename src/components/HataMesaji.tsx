import { StyleSheet, Text, View } from 'react-native';
import { BOSLUKLAR, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import Buton from './Buton';

type HataMesajiProps = {
  mesaj: string;
  tekrarDene: () => void;
};

export default function HataMesaji({ mesaj, tekrarDene }: HataMesajiProps) {
  const { renkler } = useTheme();

  return (
    <View style={[styles.kapsayici, { backgroundColor: renkler.arkaPlan }]}>
      <Text style={[styles.mesaj, { color: renkler.hata }]}>{mesaj}</Text>
      <Buton baslik="Tekrar Dene" onPress={tekrarDene} />
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    justifyContent: 'center',
    padding: BOSLUKLAR.buyuk,
  },
  mesaj: {
    fontSize: YAZI_BOYUTLARI.normal,
    textAlign: 'center',
    marginBottom: BOSLUKLAR.orta,
  },
});
