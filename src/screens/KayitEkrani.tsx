import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useRef, useState } from 'react';
import { StyleSheet, Text, TextInputInstance } from 'react-native';
import Buton from '../components/Buton';
import FormAlani from '../components/FormAlani';
import FormBasligi from '../components/FormBasligi';
import FormGirdisi from '../components/FormGirdisi';
import { BOSLUKLAR } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../hooks/useAuth';
import { StackParametreleri } from '../navigation/types';
import { hataVarMi, kayitFormunuDogrula, KayitHatalari } from '../utils/validation';

type Props = NativeStackScreenProps<StackParametreleri, 'Kayit'>;

export default function KayitEkrani({ navigation }: Props) {
  const { kayitOl } = useAuth();
  const { renkler } = useTheme();
  const [ad, setAd] = useState('');
  const [email, setEmail] = useState('');
  const [sifre, setSifre] = useState('');
  const [sifreTekrar, setSifreTekrar] = useState('');
  const [hatalar, setHatalar] = useState<KayitHatalari>({});
  const [genelHata, setGenelHata] = useState('');
  const [yukleniyor, setYukleniyor] = useState(false);

  const emailKutusu = useRef<TextInputInstance>(null);
  const sifreKutusu = useRef<TextInputInstance>(null);
  const sifreTekrarKutusu = useRef<TextInputInstance>(null);

  async function kayitButonunaBasildi() {
    const yeniHatalar = kayitFormunuDogrula(ad, email, sifre, sifreTekrar);
    setHatalar(yeniHatalar);
    setGenelHata('');
    if (hataVarMi(yeniHatalar)) return;

    try {
      setYukleniyor(true);
      await kayitOl(email.trim(), sifre, ad.trim());
      navigation.popTo('AnaSekmeler');
    } catch (hata) {
      setGenelHata(hata instanceof Error ? hata.message : 'Kayıt yapılamadı.');
    } finally {
      setYukleniyor(false);
    }
  }

  return (
    <FormAlani>
      <FormBasligi baslik="Mutfağa katıl" altYazi="Hesap açınca kilerin, alışveriş listen ve favorilerin her cihazda seninle olur." />
      <FormGirdisi
        etiket="Ad Soyad"
        value={ad}
        onChangeText={setAd}
        hata={hatalar.ad}
        returnKeyType="next"
        onSubmitEditing={() => emailKutusu.current?.focus()}
      />
      <FormGirdisi
        ref={emailKutusu}
        etiket="E-posta"
        placeholder="ornek@mail.com"
        value={email}
        onChangeText={setEmail}
        hata={hatalar.email}
        keyboardType="email-address"
        autoCapitalize="none"
        returnKeyType="next"
        onSubmitEditing={() => sifreKutusu.current?.focus()}
      />
      <FormGirdisi
        ref={sifreKutusu}
        etiket="Şifre"
        value={sifre}
        onChangeText={setSifre}
        hata={hatalar.sifre}
        secureTextEntry
        returnKeyType="next"
        onSubmitEditing={() => sifreTekrarKutusu.current?.focus()}
      />
      <FormGirdisi
        ref={sifreTekrarKutusu}
        etiket="Şifre Tekrar"
        value={sifreTekrar}
        onChangeText={setSifreTekrar}
        hata={hatalar.sifreTekrar}
        secureTextEntry
        returnKeyType="done"
        onSubmitEditing={kayitButonunaBasildi}
      />

      {genelHata ? <Text style={[styles.genelHata, { color: renkler.hata }]}>{genelHata}</Text> : null}
      <Buton baslik="Kayıt Ol" onPress={kayitButonunaBasildi} yukleniyor={yukleniyor} />
    </FormAlani>
  );
}

const styles = StyleSheet.create({
  genelHata: {
    textAlign: 'center',
    marginBottom: BOSLUKLAR.orta,
  },
});
