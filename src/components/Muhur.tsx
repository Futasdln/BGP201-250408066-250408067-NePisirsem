import { StyleSheet, Text, View } from 'react-native';
import { YAZI_TIPLERI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

type MuhurProps = {
  yuzde: number;
  boyut?: number;
};

// Kilerle uyumu gösteren mühür: kesik çizgili dış halka ve içinde yüzde
export default function Muhur({ yuzde, boyut = 58 }: MuhurProps) {
  const { renkler } = useTheme();
  const renk = yuzde >= 70 ? renkler.basari : yuzde >= 40 ? renkler.uyari : renkler.anaRenk;
  const icBoyut = boyut - 10;

  return (
    <View
      style={[
        styles.dis,
        { width: boyut, height: boyut, borderRadius: boyut / 2, borderColor: renk, backgroundColor: renkler.kart },
      ]}
    >
      <View
        style={[
          styles.ic,
          { width: icBoyut, height: icBoyut, borderRadius: icBoyut / 2, borderColor: renk },
        ]}
      >
        <Text style={[styles.yuzde, { color: renk, fontSize: boyut * 0.3 }]}>%{yuzde}</Text>
        <Text style={[styles.etiket, { color: renk }]}>UYUM</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  dis: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-8deg' }],
  },
  ic: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  yuzde: {
    fontFamily: YAZI_TIPLERI.baslik,
    lineHeight: 20,
  },
  etiket: {
    fontSize: 8,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
