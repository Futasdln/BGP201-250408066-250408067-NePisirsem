import { Pressable, StyleSheet, Text } from 'react-native';
import { BOSLUKLAR, TAM_YUVARLAK, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

type KategoriButonuProps = {
  baslik: string;
  secili: boolean;
  onPress: () => void;
};

export default function KategoriButonu({ baslik, secili, onPress }: KategoriButonuProps) {
  const { renkler } = useTheme();

  return (
    <Pressable
      style={[
        styles.buton,
        {
          backgroundColor: secili ? renkler.anaRenk : renkler.kart,
          borderColor: secili ? renkler.anaRenk : renkler.kenarlik,
        },
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.yazi,
          { color: secili ? renkler.beyaz : renkler.soluk },
          secili ? styles.seciliYazi : null,
        ]}
      >
        {baslik}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  buton: {
    borderWidth: 1,
    borderRadius: TAM_YUVARLAK,
    paddingHorizontal: BOSLUKLAR.orta,
    paddingVertical: BOSLUKLAR.kucuk,
    marginRight: BOSLUKLAR.kucuk,
  },
  yazi: {
    fontSize: YAZI_BOYUTLARI.normal,
  },
  seciliYazi: {
    fontWeight: 'bold',
  },
});
