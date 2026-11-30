import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { BOSLUKLAR, KOSE_YARICAPI, RENKLER, YAZI_BOYUTLARI } from '../constants/theme';

type ButonProps = {
  baslik: string;
  onPress: () => void;
  yukleniyor?: boolean;
};

export default function Buton({ baslik, onPress, yukleniyor = false }: ButonProps) {
  return (
    <Pressable style={styles.buton} onPress={onPress} disabled={yukleniyor}>
      {yukleniyor ? (
        <ActivityIndicator color={RENKLER.beyaz} />
      ) : (
        <Text style={styles.yazi}>{baslik}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  buton: {
    backgroundColor: RENKLER.anaRenk,
    borderRadius: KOSE_YARICAPI,
    padding: BOSLUKLAR.orta,
    alignItems: 'center',
  },
  yazi: {
    color: RENKLER.beyaz,
    fontSize: YAZI_BOYUTLARI.normal,
    fontWeight: 'bold',
  },
});
