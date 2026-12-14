import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { BOSLUKLAR, YAZI_BOYUTLARI, YAZI_TIPLERI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

type BosDurumProps = {
  simge: keyof typeof Ionicons.glyphMap;
  baslik: string;
  aciklama: string;
};

export default function BosDurum({ simge, baslik, aciklama }: BosDurumProps) {
  const { renkler } = useTheme();

  return (
    <View style={styles.kapsayici}>
      <View style={[styles.daire, { borderColor: renkler.kenarlik, backgroundColor: renkler.kart }]}>
        <Ionicons name={simge} size={34} color={renkler.ikincil} />
      </View>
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
  daire: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  baslik: {
    fontFamily: YAZI_TIPLERI.altBaslik,
    fontSize: YAZI_BOYUTLARI.altBaslik + 2,
    marginTop: BOSLUKLAR.orta,
    textAlign: 'center',
  },
  aciklama: {
    fontSize: YAZI_BOYUTLARI.normal,
    textAlign: 'center',
    marginTop: BOSLUKLAR.kucuk,
    lineHeight: 22,
  },
});
