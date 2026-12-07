import { Ref } from 'react';
import { StyleSheet, Text, TextInput, TextInputInstance, TextInputProps, View } from 'react-native';
import { BOSLUKLAR, KOSE_YARICAPI, RENKLER, YAZI_BOYUTLARI } from '../constants/theme';

type FormGirdisiProps = TextInputProps & {
  etiket: string;
  hata?: string;
  ref?: Ref<TextInputInstance>;
};

export default function FormGirdisi({ etiket, hata, ...girdiOzellikleri }: FormGirdisiProps) {
  return (
    <View style={styles.kapsayici}>
      <Text style={styles.etiket}>{etiket}</Text>
      <TextInput
        style={[styles.girdi, hata ? styles.hataliGirdi : null]}
        placeholderTextColor={RENKLER.soluk}
        {...girdiOzellikleri}
      />
      {hata ? <Text style={styles.hata}>{hata}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    marginBottom: BOSLUKLAR.orta,
  },
  etiket: {
    color: RENKLER.yazi,
    fontSize: YAZI_BOYUTLARI.normal,
    marginBottom: BOSLUKLAR.kucuk,
  },
  girdi: {
    backgroundColor: RENKLER.girdiArkaPlan,
    borderWidth: 1,
    borderColor: RENKLER.kenarlik,
    borderRadius: KOSE_YARICAPI,
    padding: BOSLUKLAR.orta,
    fontSize: YAZI_BOYUTLARI.normal,
    color: RENKLER.yazi,
  },
  hataliGirdi: {
    borderColor: RENKLER.hata,
  },
  hata: {
    color: RENKLER.hata,
    fontSize: YAZI_BOYUTLARI.kucuk,
    marginTop: BOSLUKLAR.kucuk,
  },
});
