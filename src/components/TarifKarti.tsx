import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { kategoriAdi } from '../constants/kategoriler';
import {
  BOSLUKLAR,
  KOSE_YARICAPI,
  RENKLER,
  TAM_YUVARLAK,
  YAZI_BOYUTLARI,
} from '../constants/theme';
import { Tarif } from '../types';

type TarifKartiProps = {
  tarif: Tarif;
  eslesme: number;
  onPress: () => void;
};

export default function TarifKarti({ tarif, eslesme, onPress }: TarifKartiProps) {
  return (
    <Pressable style={styles.kart} onPress={onPress}>
      <Image source={{ uri: tarif.gorselUrl }} style={styles.gorsel} />
      <View style={[styles.rozet, eslesme >= 70 ? styles.yuksekRozet : null]}>
        <Text style={styles.rozetYazi}>%{eslesme} Uyumlu</Text>
      </View>
      <View style={styles.bilgi}>
        <Text style={styles.ad} numberOfLines={1}>
          {tarif.ad}
        </Text>
        <Text style={styles.kategori}>{kategoriAdi(tarif.kategori)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kart: {
    backgroundColor: RENKLER.kart,
    borderWidth: 1,
    borderColor: RENKLER.kenarlik,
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
    backgroundColor: RENKLER.uyari,
    borderRadius: TAM_YUVARLAK,
    paddingHorizontal: BOSLUKLAR.kucuk,
    paddingVertical: 4,
  },
  yuksekRozet: {
    backgroundColor: RENKLER.basari,
  },
  rozetYazi: {
    color: RENKLER.beyaz,
    fontSize: YAZI_BOYUTLARI.kucuk,
    fontWeight: 'bold',
  },
  bilgi: {
    padding: BOSLUKLAR.orta,
  },
  ad: {
    color: RENKLER.yazi,
    fontSize: YAZI_BOYUTLARI.altBaslik,
    fontWeight: 'bold',
  },
  kategori: {
    color: RENKLER.anaRenk,
    fontSize: YAZI_BOYUTLARI.kucuk,
    fontWeight: 'bold',
    marginTop: 4,
  },
});
