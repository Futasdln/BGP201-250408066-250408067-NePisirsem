import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { BOSLUKLAR, KOSE_YARICAPI, RENKLER, YAZI_BOYUTLARI } from '../constants/theme';

type AramaKutusuProps = {
  deger: string;
  onDegistir: (metin: string) => void;
};

export default function AramaKutusu({ deger, onDegistir }: AramaKutusuProps) {
  return (
    <View style={styles.kapsayici}>
      <Text>🔍</Text>
      <TextInput
        style={styles.girdi}
        value={deger}
        onChangeText={onDegistir}
        placeholder="Tarif ara (İngilizce, örn. chicken)"
        placeholderTextColor={RENKLER.soluk}
        autoCapitalize="none"
        returnKeyType="search"
      />
      {deger ? (
        <Pressable onPress={() => onDegistir('')} hitSlop={10}>
          <Text style={styles.temizle}>✕</Text>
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
    backgroundColor: RENKLER.girdiArkaPlan,
    borderWidth: 1,
    borderColor: RENKLER.kenarlik,
    borderRadius: KOSE_YARICAPI,
    paddingHorizontal: BOSLUKLAR.orta,
  },
  girdi: {
    flex: 1,
    paddingVertical: BOSLUKLAR.orta,
    color: RENKLER.yazi,
    fontSize: YAZI_BOYUTLARI.normal,
  },
  temizle: {
    color: RENKLER.soluk,
    fontSize: YAZI_BOYUTLARI.normal,
  },
});
