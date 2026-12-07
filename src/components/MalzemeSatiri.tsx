import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BOSLUKLAR, KOSE_YARICAPI, RENKLER, YAZI_BOYUTLARI } from '../constants/theme';
import { Malzeme } from '../types';

type MalzemeSatiriProps = {
  malzeme: Malzeme;
  onSil: () => void;
};

export default function MalzemeSatiri({ malzeme, onSil }: MalzemeSatiriProps) {
  return (
    <View style={styles.satir}>
      <View style={styles.bilgi}>
        <Text style={styles.ad}>{malzeme.ad}</Text>
        <Text style={styles.detay}>
          {malzeme.miktar}
          {malzeme.sonKullanmaTarihi ? ` • SKT: ${malzeme.sonKullanmaTarihi}` : ''}
        </Text>
      </View>
      <Pressable onPress={onSil} hitSlop={10}>
        <Text style={styles.sil}>Sil</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: RENKLER.kart,
    borderWidth: 1,
    borderColor: RENKLER.kenarlik,
    borderRadius: KOSE_YARICAPI,
    padding: BOSLUKLAR.orta,
    marginBottom: BOSLUKLAR.kucuk,
  },
  bilgi: {
    flex: 1,
  },
  ad: {
    color: RENKLER.yazi,
    fontSize: YAZI_BOYUTLARI.normal,
    fontWeight: 'bold',
  },
  detay: {
    color: RENKLER.soluk,
    fontSize: YAZI_BOYUTLARI.kucuk,
    marginTop: 2,
  },
  sil: {
    color: RENKLER.hata,
    fontWeight: 'bold',
  },
});
