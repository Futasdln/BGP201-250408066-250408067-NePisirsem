import { Image, StyleSheet, Text, View } from 'react-native';
import { BOSLUKLAR, KOSE_YARICAPI, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

type LogoProps = {
  kucuk?: boolean; // üst başlıkta yan yana, giriş ekranında alt alta
};

export default function Logo({ kucuk = false }: LogoProps) {
  const { renkler } = useTheme();

  return (
    <View style={kucuk ? styles.yatay : styles.dikey}>
      <Image
        source={require('../../assets/logo.png')}
        style={kucuk ? styles.kucukGorsel : styles.buyukGorsel}
      />
      <Text style={[styles.yazi, { color: renkler.anaRenk }, kucuk ? styles.kucukYazi : null]}>
        Ne<Text style={{ color: renkler.ikincil }}>Pişirsem</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  dikey: {
    alignItems: 'center',
    marginBottom: BOSLUKLAR.buyuk,
  },
  yatay: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: BOSLUKLAR.kucuk,
  },
  buyukGorsel: {
    width: 96,
    height: 96,
    borderRadius: KOSE_YARICAPI,
    marginBottom: BOSLUKLAR.kucuk,
  },
  kucukGorsel: {
    width: 32,
    height: 32,
    borderRadius: BOSLUKLAR.kucuk,
  },
  yazi: {
    fontSize: YAZI_BOYUTLARI.baslik,
    fontWeight: 'bold',
  },
  kucukYazi: {
    fontSize: YAZI_BOYUTLARI.altBaslik,
  },
});
