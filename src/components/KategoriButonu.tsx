import { Pressable, StyleSheet, Text } from 'react-native';
import { BOSLUKLAR, RENKLER, TAM_YUVARLAK, YAZI_BOYUTLARI } from '../constants/theme';

type KategoriButonuProps = {
  baslik: string;
  secili: boolean;
  onPress: () => void;
};

export default function KategoriButonu({ baslik, secili, onPress }: KategoriButonuProps) {
  return (
    <Pressable style={[styles.buton, secili ? styles.seciliButon : null]} onPress={onPress}>
      <Text style={[styles.yazi, secili ? styles.seciliYazi : null]}>{baslik}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  buton: {
    backgroundColor: RENKLER.kart,
    borderWidth: 1,
    borderColor: RENKLER.kenarlik,
    borderRadius: TAM_YUVARLAK,
    paddingHorizontal: BOSLUKLAR.orta,
    paddingVertical: BOSLUKLAR.kucuk,
    marginRight: BOSLUKLAR.kucuk,
  },
  seciliButon: {
    backgroundColor: RENKLER.anaRenk,
    borderColor: RENKLER.anaRenk,
  },
  yazi: {
    color: RENKLER.soluk,
    fontSize: YAZI_BOYUTLARI.normal,
  },
  seciliYazi: {
    color: RENKLER.beyaz,
    fontWeight: 'bold',
  },
});
