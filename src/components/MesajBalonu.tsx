import { StyleSheet, Text, View } from 'react-native';
import { BOSLUKLAR, KOSE_YARICAPI, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { Mesaj } from '../types';
import { saatYaz } from '../utils/tarih';

type MesajBalonuProps = {
  mesaj: Mesaj;
  benimMi: boolean;
};

export default function MesajBalonu({ mesaj, benimMi }: MesajBalonuProps) {
  const { renkler } = useTheme();

  return (
    <View style={[styles.satir, benimMi ? styles.sag : styles.sol]}>
      <View
        style={[
          styles.balon,
          benimMi
            ? { backgroundColor: renkler.anaRenk }
            : { backgroundColor: renkler.kart, borderColor: renkler.kenarlik, borderWidth: 1 },
        ]}
      >
        {benimMi ? null : (
          <Text style={[styles.yazar, { color: renkler.ikincil }]}>{mesaj.ad}</Text>
        )}
        <Text style={{ color: benimMi ? renkler.beyaz : renkler.yazi, fontSize: YAZI_BOYUTLARI.normal }}>
          {mesaj.metin}
        </Text>
        <Text style={[styles.saat, { color: benimMi ? renkler.beyaz : renkler.soluk }]}>
          {saatYaz(mesaj.zaman)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  satir: {
    flexDirection: 'row',
    marginBottom: BOSLUKLAR.kucuk,
  },
  sag: {
    justifyContent: 'flex-end',
  },
  sol: {
    justifyContent: 'flex-start',
  },
  balon: {
    maxWidth: '80%',
    borderRadius: KOSE_YARICAPI + 4,
    paddingHorizontal: BOSLUKLAR.orta - 2,
    paddingVertical: BOSLUKLAR.kucuk + 2,
  },
  yazar: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  saat: {
    fontSize: 10,
    alignSelf: 'flex-end',
    marginTop: 4,
    opacity: 0.8,
  },
});
