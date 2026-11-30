import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useRef, useState } from 'react';
import { StyleSheet, Text, TextInputInstance } from 'react-native';
import Buton from '../components/Buton';
import FormAlani from '../components/FormAlani';
import FormGirdisi from '../components/FormGirdisi';
import { BOSLUKLAR, RENKLER } from '../constants/theme';
import { StackParametreleri } from '../navigation/types';
import { kayitOl } from '../services/auth';
import { hataVarMi, kayitFormunuDogrula, KayitHatalari } from '../utils/validation';

type Props = NativeStackScreenProps<StackParametreleri, 'Kayit'>;

export default function KayitEkrani({ navigation }: Props) {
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
      navigation.reset({ index: 0, routes: [{ name: 'AnaSekmeler' }] });
    } catch {
      setGenelHata('Kayıt yapılamadı. Lütfen tekrar deneyin.');
    } finally {
      setYukleniyor(false);
    }
  }

  return (
    <FormAlani>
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

      {genelHata ? <Text style={styles.genelHata}>{genelHata}</Text> : null}
      <Buton baslik="Kayıt Ol" onPress={kayitButonunaBasildi} yukleniyor={yukleniyor} />
    </FormAlani>
  );
}

const styles = StyleSheet.create({
  genelHata: {
    color: RENKLER.hata,
    textAlign: 'center',
    marginBottom: BOSLUKLAR.orta,
  },
});
