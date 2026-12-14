import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { BOSLUKLAR, KOSE_YARICAPI, YAZI_BOYUTLARI } from '../constants/theme';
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
      <Text>🔍</Text>
      <TextInput
        style={[styles.girdi, { color: renkler.yazi }]}
        value={deger}
        onChangeText={onDegistir}
        placeholder="Tarif ara (İngilizce, örn. chicken)"
        placeholderTextColor={renkler.soluk}
        autoCapitalize="none"
        returnKeyType="search"
      />
      {deger ? (
        <Pressable onPress={() => onDegistir('')} hitSlop={10}>
          <Text style={[styles.temizle, { color: renkler.soluk }]}>✕</Text>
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
    borderRadius: KOSE_YARICAPI,
    paddingHorizontal: BOSLUKLAR.orta,
  },
  girdi: {
    flex: 1,
    paddingVertical: BOSLUKLAR.orta,
    fontSize: YAZI_BOYUTLARI.normal,
  },
  temizle: {
    fontSize: YAZI_BOYUTLARI.normal,
  },
});
