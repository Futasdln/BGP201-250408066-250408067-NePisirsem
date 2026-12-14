import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BOSLUKLAR, KOSE_YARICAPI, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { Malzeme } from '../types';

type MalzemeSatiriProps = {
  malzeme: Malzeme;
  onSil: () => void;
};

export default function MalzemeSatiri({ malzeme, onSil }: MalzemeSatiriProps) {
  const { renkler } = useTheme();

  return (
    <View style={[styles.satir, { backgroundColor: renkler.kart, borderColor: renkler.kenarlik }]}>
      <View style={styles.bilgi}>
        <Text style={[styles.ad, { color: renkler.yazi }]}>{malzeme.ad}</Text>
        <Text style={[styles.detay, { color: renkler.soluk }]}>
          {malzeme.miktar}
          {malzeme.sonKullanmaTarihi ? ` • SKT: ${malzeme.sonKullanmaTarihi}` : ''}
        </Text>
      </View>
      <Pressable onPress={onSil} hitSlop={10}>
        <Text style={[styles.sil, { color: renkler.hata }]}>Sil</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: KOSE_YARICAPI,
    padding: BOSLUKLAR.orta,
    marginBottom: BOSLUKLAR.kucuk,
  },
  bilgi: {
    flex: 1,
  },
  ad: {
    fontSize: YAZI_BOYUTLARI.normal,
    fontWeight: 'bold',
  },
  detay: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    marginTop: 2,
  },
  sil: {
    fontWeight: 'bold',
  },
});
