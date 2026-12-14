import { StyleSheet, Text, View } from 'react-native';
import { BOSLUKLAR, YAZI_BOYUTLARI, YAZI_TIPLERI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

type FormBasligiProps = {
  baslik: string;
  altYazi?: string;
};

export default function FormBasligi({ baslik, altYazi }: FormBasligiProps) {
  const { renkler } = useTheme();

  return (
    <View style={styles.kapsayici}>
      <Text style={[styles.baslik, { color: renkler.yazi }]}>{baslik}</Text>
      {altYazi ? <Text style={[styles.altYazi, { color: renkler.soluk }]}>{altYazi}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    marginBottom: BOSLUKLAR.buyuk,
  },
  baslik: {
    fontFamily: YAZI_TIPLERI.baslik,
    fontSize: YAZI_BOYUTLARI.buyukBaslik,
  },
  altYazi: {
    fontSize: YAZI_BOYUTLARI.normal,
    marginTop: 4,
    lineHeight: 22,
  },
});
