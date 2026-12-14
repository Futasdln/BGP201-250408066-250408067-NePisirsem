import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { bolgeAdi } from '../constants/bolgeler';
import { kategoriAdi } from '../constants/kategoriler';
import { BOSLUKLAR, GOLGE, YAZI_BOYUTLARI, YAZI_TIPLERI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { Tarif } from '../types';
import Muhur from './Muhur';
import { gorunenAd } from '../utils/ceviri';

type TarifKartiProps = {
  tarif: Tarif;
  eslesme: number;
  eslesmeGoster: boolean; // kiler boşken yüzde göstermek anlamsız
  onPress: () => void;
};

export default function TarifKarti({ tarif, eslesme, eslesmeGoster, onPress }: TarifKartiProps) {
  const { renkler } = useTheme();

  return (
    <Pressable style={({ pressed }) => [styles.kart, { opacity: pressed ? 0.85 : 1 }]} onPress={onPress}>
      <View style={[styles.gorselKutusu, GOLGE, { backgroundColor: renkler.girdiArkaPlan }]}>
        <Image source={{ uri: tarif.gorselUrl }} style={styles.gorsel} />
        {eslesmeGoster ? (
          <View style={styles.muhur}>
            <Muhur yuzde={eslesme} />
          </View>
        ) : null}
      </View>
      <Text style={[styles.ad, { color: renkler.yazi }]} numberOfLines={2}>
        {gorunenAd(tarif.ad)}
      </Text>
      <Text style={[styles.alt, { color: renkler.anaRenk }]} numberOfLines={1}>
        {kategoriAdi(tarif.kategori)}
      </Text>
      {tarif.bolge !== 'Diğer' ? (
        <Text style={[styles.bolge, { color: renkler.soluk }]} numberOfLines={1}>
          {bolgeAdi(tarif.bolge)}
        </Text>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kart: {
    flex: 1,
    margin: BOSLUKLAR.kucuk - 2,
    marginBottom: BOSLUKLAR.orta,
  },
  gorselKutusu: {
    borderRadius: 22,
    aspectRatio: 0.85,
  },
  gorsel: {
    width: '100%',
    height: '100%',
    borderRadius: 22,
  },
  muhur: {
    position: 'absolute',
    right: -6,
    bottom: -14,
  },
  ad: {
    fontFamily: YAZI_TIPLERI.altBaslik,
    fontSize: YAZI_BOYUTLARI.normal,
    marginTop: BOSLUKLAR.orta - 2,
    lineHeight: 21,
  },
  alt: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    fontWeight: 'bold',
    letterSpacing: 0.5,
    marginTop: 4,
    textTransform: 'uppercase',
  },
  bolge: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    marginTop: 2,
  },
});
