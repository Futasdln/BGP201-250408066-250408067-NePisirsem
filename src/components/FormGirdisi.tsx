import { Ref } from 'react';
import { StyleSheet, Text, TextInput, TextInputInstance, TextInputProps, View } from 'react-native';
import { BOSLUKLAR, KOSE_YARICAPI, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

type FormGirdisiProps = TextInputProps & {
  etiket: string;
  hata?: string;
  ref?: Ref<TextInputInstance>;
};

export default function FormGirdisi({ etiket, hata, style, ...girdiOzellikleri }: FormGirdisiProps) {
  const { renkler } = useTheme();

  return (
    <View style={styles.kapsayici}>
      <Text style={[styles.etiket, { color: renkler.yazi }]}>{etiket}</Text>
      <TextInput
        style={[
          styles.girdi,
          {
            backgroundColor: renkler.girdiArkaPlan,
            borderColor: hata ? renkler.hata : renkler.kenarlik,
            color: renkler.yazi,
          },
          style,
        ]}
        placeholderTextColor={renkler.soluk}
        {...girdiOzellikleri}
      />
      {hata ? <Text style={[styles.hata, { color: renkler.hata }]}>{hata}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    marginBottom: BOSLUKLAR.orta,
  },
  etiket: {
    fontSize: YAZI_BOYUTLARI.normal,
    marginBottom: BOSLUKLAR.kucuk,
  },
  girdi: {
    borderWidth: 1,
    borderRadius: KOSE_YARICAPI,
    padding: BOSLUKLAR.orta,
    fontSize: YAZI_BOYUTLARI.normal,
  },
  hata: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    marginTop: BOSLUKLAR.kucuk,
  },
});
