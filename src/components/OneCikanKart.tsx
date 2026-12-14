import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { bolgeAdi } from '../constants/bolgeler';
import { BOSLUKLAR, GOLGE, YAZI_BOYUTLARI, YAZI_TIPLERI } from '../constants/theme';
import { Tarif } from '../types';
import Muhur from './Muhur';
import { gorunenAd } from '../utils/ceviri';

type OneCikanKartProps = {
  etiket: string; // "Haftanın tarifi" gibi
  tarif: Tarif;
  eslesme: number;
  eslesmeGoster: boolean;
  genislik: number;
  onPress: () => void;
};

export default function OneCikanKart({
  etiket,
  tarif,
  eslesme,
  eslesmeGoster,
  genislik,
  onPress,
}: OneCikanKartProps) {
  return (
    <Pressable style={[styles.kart, GOLGE, { width: genislik }]} onPress={onPress}>
      <Image source={{ uri: tarif.gorselUrl }} style={styles.gorsel} />
      <View style={styles.karartma} />
      <View style={styles.metin}>
        <Text style={styles.etiket}>{etiket.toLocaleUpperCase('tr-TR')}</Text>
        <Text style={styles.baslik} numberOfLines={2}>
          {gorunenAd(tarif.ad)}
        </Text>
        <Text style={styles.alt}>{bolgeAdi(tarif.bolge)}</Text>
      </View>
      {eslesmeGoster ? (
        <View style={styles.muhur}>
          <Muhur yuzde={eslesme} boyut={64} />
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kart: {
    height: 230,
    borderRadius: 26,
    overflow: 'hidden',
    backgroundColor: '#3A2A1C',
  },
  gorsel: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  karartma: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(28, 14, 6, 0.42)',
  },
  metin: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: BOSLUKLAR.orta + 2,
  },
  etiket: {
    color: '#F2C14E',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  baslik: {
    color: '#FFFFFF',
    fontFamily: YAZI_TIPLERI.baslik,
    fontSize: YAZI_BOYUTLARI.baslik + 2,
    lineHeight: 32,
    marginTop: 4,
    maxWidth: '78%',
  },
  alt: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: YAZI_BOYUTLARI.kucuk + 1,
    marginTop: 6,
  },
  muhur: {
    position: 'absolute',
    top: BOSLUKLAR.orta,
    right: BOSLUKLAR.orta,
  },
});
