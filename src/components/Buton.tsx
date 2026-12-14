import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { BOSLUKLAR, KOSE_YARICAPI, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

type ButonProps = {
  baslik: string;
  onPress: () => void;
  yukleniyor?: boolean;
};

export default function Buton({ baslik, onPress, yukleniyor = false }: ButonProps) {
  const { renkler } = useTheme();

  return (
    <Pressable
      style={({ pressed }) => [
        styles.buton,
        { backgroundColor: renkler.anaRenk, opacity: pressed || yukleniyor ? 0.8 : 1 },
      ]}
      onPress={onPress}
      disabled={yukleniyor}
    >
      {yukleniyor ? (
        <ActivityIndicator color={renkler.beyaz} />
      ) : (
        <Text style={[styles.yazi, { color: renkler.beyaz }]}>{baslik}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  buton: {
    borderRadius: KOSE_YARICAPI,
    padding: BOSLUKLAR.orta,
    alignItems: 'center',
  },
  yazi: {
    fontSize: YAZI_BOYUTLARI.normal,
    fontWeight: 'bold',
  },
});
