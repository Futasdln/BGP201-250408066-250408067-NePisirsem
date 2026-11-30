import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { BOSLUKLAR, KOSE_YARICAPI, RENKLER, YAZI_BOYUTLARI } from '../constants/theme';
import { Tarif } from '../types';

type TarifKartiProps = {
  tarif: Tarif;
  onPress: () => void;
};

export default function TarifKarti({ tarif, onPress }: TarifKartiProps) {
  return (
    <Pressable style={styles.kart} onPress={onPress}>
      <Image source={{ uri: tarif.gorselUrl }} style={styles.gorsel} />
      <View style={styles.bilgi}>
        <Text style={styles.ad}>{tarif.ad}</Text>
        <Text style={styles.kategori}>{tarif.kategori}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kart: {
    flexDirection: 'row',
    backgroundColor: RENKLER.kart,
    borderRadius: KOSE_YARICAPI,
    marginBottom: BOSLUKLAR.orta,
    overflow: 'hidden',
  },
  gorsel: {
    width: 90,
    height: 90,
  },
  bilgi: {
    flex: 1,
    justifyContent: 'center',
    padding: BOSLUKLAR.orta,
  },
  ad: {
    color: RENKLER.yazi,
    fontSize: YAZI_BOYUTLARI.normal,
    fontWeight: 'bold',
  },
  kategori: {
    color: RENKLER.soluk,
    fontSize: YAZI_BOYUTLARI.kucuk,
    marginTop: BOSLUKLAR.kucuk,
  },
});
