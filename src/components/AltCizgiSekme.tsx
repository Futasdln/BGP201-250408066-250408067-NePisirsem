import { Pressable, StyleSheet, Text } from 'react-native';
import { BOSLUKLAR, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

type AltCizgiSekmeProps = {
  baslik: string;
  secili: boolean;
  onPress: () => void;
};

export default function AltCizgiSekme({ baslik, secili, onPress }: AltCizgiSekmeProps) {
  const { renkler } = useTheme();

  return (
    <Pressable
      style={[styles.sekme, { borderBottomColor: secili ? renkler.anaRenk : 'transparent' }]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.yazi,
          { color: secili ? renkler.yazi : renkler.soluk, fontWeight: secili ? 'bold' : 'normal' },
        ]}
      >
        {baslik}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  sekme: {
    paddingVertical: BOSLUKLAR.kucuk,
    marginRight: BOSLUKLAR.orta + 4,
    borderBottomWidth: 2.5,
  },
  yazi: {
    fontSize: YAZI_BOYUTLARI.normal - 1,
  },
});
