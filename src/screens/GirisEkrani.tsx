import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInputInstance } from 'react-native';
import Buton from '../components/Buton';
import FormAlani from '../components/FormAlani';
import FormGirdisi from '../components/FormGirdisi';
import { BOSLUKLAR, RENKLER, YAZI_BOYUTLARI } from '../constants/theme';
import { StackParametreleri } from '../navigation/types';
import { girisYap } from '../services/auth';
import { girisFormunuDogrula, GirisHatalari, hataVarMi } from '../utils/validation';

type Props = NativeStackScreenProps<StackParametreleri, 'Giris'>;

export default function GirisEkrani({ navigation }: Props) {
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
      navigation.replace('AnaSekmeler');
    } catch {
      setGenelHata('Giriş yapılamadı. Lütfen tekrar deneyin.');
    } finally {
      setYukleniyor(false);
    }
  }

  return (
    <FormAlani>
      <Text style={styles.baslik}>NePişirsem</Text>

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

      {genelHata ? <Text style={styles.genelHata}>{genelHata}</Text> : null}
      <Buton baslik="Giriş Yap" onPress={girisButonunaBasildi} yukleniyor={yukleniyor} />

      <Pressable onPress={() => navigation.navigate('Kayit')}>
        <Text style={styles.baglanti}>Hesabın yok mu? Kayıt ol</Text>
      </Pressable>
    </FormAlani>
  );
}

const styles = StyleSheet.create({
  baslik: {
    color: RENKLER.anaRenk,
    fontSize: YAZI_BOYUTLARI.baslik,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: BOSLUKLAR.buyuk,
  },
  genelHata: {
    color: RENKLER.hata,
    textAlign: 'center',
    marginBottom: BOSLUKLAR.orta,
  },
  baglanti: {
    color: RENKLER.anaRenk,
    fontSize: YAZI_BOYUTLARI.normal,
    textAlign: 'center',
    marginTop: BOSLUKLAR.buyuk,
  },
});
