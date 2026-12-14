import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  BOSLUKLAR,
  GOLGE,
  KOSE_YARICAPI,
  TAM_YUVARLAK,
  YAZI_BOYUTLARI,
  YAZI_TIPLERI,
} from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { Malzeme } from '../types';
import { kalanGun, kalanGunYaz } from '../utils/tarih';

type MalzemeSatiriProps = {
  malzeme: Malzeme;
  onDuzenle: () => void;
  onSil: () => void;
};

export default function MalzemeSatiri({ malzeme, onDuzenle, onSil }: MalzemeSatiriProps) {
  const { renkler } = useTheme();
  const gun = malzeme.sonKullanmaTarihi ? kalanGun(malzeme.sonKullanmaTarihi) : null;

  // Süre azaldıkça yeşilden sarıya, kırmızıya döner
  let sureRengi = renkler.basari;
  if (gun !== null && gun <= 7) sureRengi = renkler.uyari;
  if (gun !== null && gun <= 2) sureRengi = renkler.hata;

  return (
    <View style={[styles.satir, GOLGE, { backgroundColor: renkler.kart, borderColor: renkler.kenarlik }]}>
      <View style={styles.bilgi}>
        <Text style={[styles.ad, { color: renkler.yazi }]} numberOfLines={1}>
          {malzeme.ad}
        </Text>
        <Text style={[styles.detay, { color: renkler.soluk }]}>{malzeme.miktar}</Text>
        {gun !== null ? (
          <View style={[styles.sure, { backgroundColor: sureRengi }]}>
            <Ionicons name="time-outline" size={12} color={renkler.beyaz} />
            <Text style={[styles.sureYazi, { color: renkler.beyaz }]}>{kalanGunYaz(gun)}</Text>
          </View>
        ) : null}
      </View>
      <Pressable onPress={onDuzenle} hitSlop={10} style={styles.ikon}>
        <Ionicons name="create-outline" size={21} color={renkler.ikincil} />
      </Pressable>
      <Pressable onPress={onSil} hitSlop={10} style={styles.ikon}>
        <Ionicons name="trash-outline" size={21} color={renkler.soluk} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: KOSE_YARICAPI + 4,
    padding: BOSLUKLAR.orta,
    marginBottom: BOSLUKLAR.kucuk + 2,
  },
  bilgi: {
    flex: 1,
    alignItems: 'flex-start',
  },
  ad: {
    fontFamily: YAZI_TIPLERI.altBaslik,
    fontSize: YAZI_BOYUTLARI.altBaslik,
  },
  detay: {
    fontSize: YAZI_BOYUTLARI.kucuk + 1,
    marginTop: 2,
  },
  sure: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: TAM_YUVARLAK,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginTop: BOSLUKLAR.kucuk,
  },
  sureYazi: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    fontWeight: 'bold',
  },
  ikon: {
    padding: 6,
    marginLeft: 4,
  },
});
