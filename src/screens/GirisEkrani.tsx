import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInputInstance } from 'react-native';
import Buton from '../components/Buton';
import FormAlani from '../components/FormAlani';
import FormBasligi from '../components/FormBasligi';
import FormGirdisi from '../components/FormGirdisi';
import Logo from '../components/Logo';
import { BOSLUKLAR, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../hooks/useAuth';
import { StackParametreleri } from '../navigation/types';
import { girisFormunuDogrula, GirisHatalari, hataVarMi } from '../utils/validation';

type Props = NativeStackScreenProps<StackParametreleri, 'Giris'>;

export default function GirisEkrani({ navigation }: Props) {
  const { girisYap } = useAuth();
  const { renkler } = useTheme();
  const [email, setEmail] = useState('');
  const [sifre, setSifre] = useState('');
  const [hatalar, setHatalar] = useState<GirisHatalari>({});
  const [genelHata, setGenelHata] = useState('');
  const [yukleniyor, setYukleniyor] = useState(false);
  const sifreKutusu = useRef<TextInputInstance>(null);

  async function girisButonunaBasildi() {
    const yeniHatalar = girisFormunuDogrula(email, sifre);
    setHatalar(yeniHatalar);
    setGenelHata('');
    if (hataVarMi(yeniHatalar)) return;

    try {
      setYukleniyor(true);
      await girisYap(email.trim(), sifre);
      navigation.popTo('AnaSekmeler');
    } catch (hata) {
      setGenelHata(hata instanceof Error ? hata.message : 'Giriş yapılamadı.');
    } finally {
      setYukleniyor(false);
    }
  }

  return (
    <FormAlani>
      <Logo />
      <FormBasligi baslik="Tekrar hoş geldin" altYazi="Kilerin ve tariflerin seni bekliyor." />

      <FormGirdisi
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
        returnKeyType="done"
        onSubmitEditing={girisButonunaBasildi}
      />

      {genelHata ? <Text style={[styles.genelHata, { color: renkler.hata }]}>{genelHata}</Text> : null}
      <Buton baslik="Giriş Yap" onPress={girisButonunaBasildi} yukleniyor={yukleniyor} />

      <Pressable onPress={() => navigation.navigate('Kayit')}>
        <Text style={[styles.baglanti, { color: renkler.anaRenk }]}>Hesabın yok mu? Kayıt ol</Text>
      </Pressable>
      <Pressable onPress={() => navigation.popTo('AnaSekmeler')}>
        <Text style={[styles.misafir, { color: renkler.soluk }]}>Misafir olarak devam et</Text>
      </Pressable>
    </FormAlani>
  );
}

const styles = StyleSheet.create({
  genelHata: {
    textAlign: 'center',
    marginBottom: BOSLUKLAR.orta,
  },
  misafir: {
    fontSize: YAZI_BOYUTLARI.normal,
    textAlign: 'center',
    marginTop: BOSLUKLAR.orta,
  },
  baglanti: {
    fontSize: YAZI_BOYUTLARI.normal,
    textAlign: 'center',
    marginTop: BOSLUKLAR.buyuk,
    fontWeight: '600',
  },
});
