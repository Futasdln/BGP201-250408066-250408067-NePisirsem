import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { BOSLUKLAR, TAM_YUVARLAK, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

type AramaKutusuProps = {
  deger: string;
  onDegistir: (metin: string) => void;
};

export default function AramaKutusu({ deger, onDegistir }: AramaKutusuProps) {
  const { renkler } = useTheme();

  return (
    <View
      style={[
        styles.kapsayici,
        { backgroundColor: renkler.girdiArkaPlan, borderColor: renkler.kenarlik },
      ]}
    >
      <Ionicons name="search" size={20} color={renkler.soluk} />
      <TextInput
        style={[styles.girdi, { color: renkler.yazi }]}
        value={deger}
        onChangeText={onDegistir}
        placeholder="Tarif ara (örn. tavuk, çorba, makarna)"
        placeholderTextColor={renkler.soluk}
        autoCapitalize="none"
        returnKeyType="search"
      />
      {deger ? (
        <Pressable onPress={() => onDegistir('')} hitSlop={10}>
          <Ionicons name="close-circle" size={20} color={renkler.soluk} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: BOSLUKLAR.kucuk,
    borderWidth: 1,
    borderRadius: TAM_YUVARLAK,
    paddingHorizontal: BOSLUKLAR.orta,
  },
  girdi: {
    flex: 1,
    paddingVertical: 12,
    fontSize: YAZI_BOYUTLARI.normal,
  },
});
