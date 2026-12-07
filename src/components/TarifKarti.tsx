import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { kategoriAdi } from '../constants/kategoriler';
import {
  BOSLUKLAR,
  KOSE_YARICAPI,
  TAM_YUVARLAK,
  YAZI_BOYUTLARI,
} from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { Tarif } from '../types';

type TarifKartiProps = {
  tarif: Tarif;
  eslesme: number;
  onPress: () => void;
};

export default function TarifKarti({ tarif, eslesme, onPress }: TarifKartiProps) {
  const { renkler } = useTheme();

  return (
    <Pressable
      style={[styles.kart, { backgroundColor: renkler.kart, borderColor: renkler.kenarlik }]}
      onPress={onPress}
    >
      <Image source={{ uri: tarif.gorselUrl }} style={styles.gorsel} />
      <View
        style={[
          styles.rozet,
          { backgroundColor: eslesme >= 70 ? renkler.basari : renkler.uyari },
        ]}
      >
        <Text style={[styles.rozetYazi, { color: renkler.beyaz }]}>%{eslesme} Uyumlu</Text>
      </View>
      <View style={styles.bilgi}>
        <Text style={[styles.ad, { color: renkler.yazi }]} numberOfLines={1}>
          {tarif.ad}
        </Text>
        <Text style={[styles.kategori, { color: renkler.anaRenk }]}>
          {kategoriAdi(tarif.kategori)}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kart: {
    borderWidth: 1,
    borderRadius: KOSE_YARICAPI,
    marginBottom: BOSLUKLAR.orta,
    overflow: 'hidden',
  },
  gorsel: {
    width: '100%',
    height: 160,
  },
  rozet: {
    position: 'absolute',
    top: BOSLUKLAR.kucuk,
    right: BOSLUKLAR.kucuk,
    borderRadius: TAM_YUVARLAK,
    paddingHorizontal: BOSLUKLAR.kucuk,
    paddingVertical: 4,
  },
  rozetYazi: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    fontWeight: 'bold',
  },
  bilgi: {
    padding: BOSLUKLAR.orta,
  },
  ad: {
    fontSize: YAZI_BOYUTLARI.altBaslik,
    fontWeight: 'bold',
  },
  kategori: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    fontWeight: 'bold',
    marginTop: 4,
  },
});
