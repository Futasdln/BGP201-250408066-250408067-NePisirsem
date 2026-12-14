import { Ionicons } from '@expo/vector-icons';
import { Ref, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, TextInputInstance, TextInputProps, View } from 'react-native';
import { BOSLUKLAR, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

type FormGirdisiProps = TextInputProps & {
  etiket: string;
  hata?: string;
  ref?: Ref<TextInputInstance>;
};

export default function FormGirdisi({ etiket, hata, onFocus, onBlur, style, ...girdiOzellikleri }: FormGirdisiProps) {
  const { renkler } = useTheme();
  const [odakta, setOdakta] = useState(false);
  const [sifreGorunur, setSifreGorunur] = useState(false);
  const sifreAlani = girdiOzellikleri.secureTextEntry === true;

  const kenarRengi = hata ? renkler.hata : odakta ? renkler.ikincil : renkler.kenarlik;

  return (
    <View style={styles.kapsayici}>
      <Text style={[styles.etiket, { color: renkler.soluk }]}>{etiket.toLocaleUpperCase('tr-TR')}</Text>
      <View style={[styles.kutu, { backgroundColor: renkler.kart, borderColor: kenarRengi, borderWidth: odakta ? 1.5 : 1 }]}>
        <TextInput
          style={[styles.girdi, { color: renkler.yazi }, style]}
          placeholderTextColor={renkler.soluk}
          {...girdiOzellikleri}
          secureTextEntry={sifreAlani && !sifreGorunur}
          onFocus={(olay) => {
            setOdakta(true);
            onFocus?.(olay);
          }}
          onBlur={(olay) => {
            setOdakta(false);
            onBlur?.(olay);
          }}
        />
        {sifreAlani ? (
          <Pressable onPress={() => setSifreGorunur((g) => !g)} hitSlop={10}>
            <Ionicons name={sifreGorunur ? 'eye-off-outline' : 'eye-outline'} size={22} color={renkler.soluk} />
          </Pressable>
        ) : null}
      </View>
      {hata ? <Text style={[styles.hata, { color: renkler.hata }]}>{hata}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    marginBottom: BOSLUKLAR.orta,
  },
  etiket: {
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  kutu: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    paddingHorizontal: BOSLUKLAR.orta,
  },
  girdi: {
    flex: 1,
    paddingVertical: 14,
    fontSize: YAZI_BOYUTLARI.normal,
  },
  hata: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    marginTop: 6,
  },
});
