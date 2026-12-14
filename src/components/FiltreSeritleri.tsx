import { ScrollView, StyleSheet, Text } from 'react-native';
import { BOLGELER } from '../constants/bolgeler';
import { kategoriAdi } from '../constants/kategoriler';
import { BOSLUKLAR, YAZI_BOYUTLARI, YAZI_TIPLERI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import AltCizgiSekme from './AltCizgiSekme';
import KategoriButonu from './KategoriButonu';

export const TUMU = 'Tümü';

type FiltreSeritleriProps = {
  seciliBolge: string;
  onBolgeSec: (bolge: string) => void;
  kategoriler: string[];
  seciliKategori: string;
  onKategoriSec: (kategori: string) => void;
};

// Yöre çipleri ve kategori sekmeleri
export default function FiltreSeritleri({
  seciliBolge,
  onBolgeSec,
  kategoriler,
  seciliKategori,
  onKategoriSec,
}: FiltreSeritleriProps) {
  const { renkler } = useTheme();

  return (
    <>
      <Text style={[styles.baslik, { color: renkler.yazi }]}>Yörelere göre</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <KategoriButonu baslik={TUMU} secili={seciliBolge === TUMU} onPress={() => onBolgeSec(TUMU)} />
        {BOLGELER.map((bolge) => (
          <KategoriButonu
            key={bolge.api}
            baslik={`${bolge.bayrak} ${bolge.ad}`}
            secili={seciliBolge === bolge.api}
            onPress={() => onBolgeSec(bolge.api)}
          />
        ))}
      </ScrollView>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.kategoriler}>
        {kategoriler.map((kategori) => (
          <AltCizgiSekme
            key={kategori}
            baslik={kategoriAdi(kategori)}
            secili={kategori === seciliKategori}
            onPress={() => onKategoriSec(kategori)}
          />
        ))}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  baslik: {
    fontFamily: YAZI_TIPLERI.altBaslik,
    fontSize: YAZI_BOYUTLARI.altBaslik + 2,
    marginTop: BOSLUKLAR.buyuk,
    marginBottom: BOSLUKLAR.kucuk + 2,
    marginLeft: 2,
  },
  kategoriler: {
    marginTop: BOSLUKLAR.orta,
    marginBottom: BOSLUKLAR.orta,
    marginLeft: 2,
  },
});
