import { useRef, useState } from 'react';
import { StyleSheet, Text, TextInputInstance } from 'react-native';
import Buton from '../components/Buton';
import FormAlani from '../components/FormAlani';
import FormGirdisi from '../components/FormGirdisi';
import { BOSLUKLAR } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { malzemeEkle } from '../services/kiler';
import { hataVarMi, malzemeFormunuDogrula, MalzemeHatalari } from '../utils/validation';

export default function MalzemeEkleEkrani() {
  const { renkler } = useTheme();
  const [ad, setAd] = useState('');
  const [miktar, setMiktar] = useState('');
  const [tarih, setTarih] = useState('');
  const [hatalar, setHatalar] = useState<MalzemeHatalari>({});
  const [basariMesaji, setBasariMesaji] = useState('');
  const [genelHata, setGenelHata] = useState('');
  const [yukleniyor, setYukleniyor] = useState(false);

  const miktarKutusu = useRef<TextInputInstance>(null);
  const tarihKutusu = useRef<TextInputInstance>(null);

  async function kaydetButonunaBasildi() {
    const yeniHatalar = malzemeFormunuDogrula(ad, miktar, tarih.trim());
    setHatalar(yeniHatalar);
    setBasariMesaji('');
    setGenelHata('');
    if (hataVarMi(yeniHatalar)) return;

    try {
      setYukleniyor(true);
      const eklenen = await malzemeEkle({
        ad: ad.trim(),
        miktar: miktar.trim(),
        sonKullanmaTarihi: tarih.trim() || undefined,
      });
      setBasariMesaji(`${eklenen.ad} kilere eklendi.`);
      setAd('');
      setMiktar('');
      setTarih('');
    } catch {
      setGenelHata('Malzeme eklenemedi. Lütfen tekrar deneyin.');
    } finally {
      setYukleniyor(false);
    }
  }

  return (
    <FormAlani>
      <FormGirdisi
        etiket="Malzeme Adı"
        placeholder="Domates"
        value={ad}
        onChangeText={setAd}
        hata={hatalar.ad}
        returnKeyType="next"
        onSubmitEditing={() => miktarKutusu.current?.focus()}
      />
      <FormGirdisi
        ref={miktarKutusu}
        etiket="Miktar"
        placeholder="3 adet"
        value={miktar}
        onChangeText={setMiktar}
        hata={hatalar.miktar}
        returnKeyType="next"
        onSubmitEditing={() => tarihKutusu.current?.focus()}
      />
      <FormGirdisi
        ref={tarihKutusu}
        etiket="Son Kullanma Tarihi (isteğe bağlı)"
        placeholder="YYYY-AA-GG"
        value={tarih}
        onChangeText={setTarih}
        hata={hatalar.sonKullanmaTarihi}
        keyboardType="numbers-and-punctuation"
        returnKeyType="done"
        onSubmitEditing={kaydetButonunaBasildi}
      />

      {basariMesaji ? <Text style={[styles.basari, { color: renkler.basari }]}>{basariMesaji}</Text> : null}
      {genelHata ? <Text style={[styles.genelHata, { color: renkler.hata }]}>{genelHata}</Text> : null}
      <Buton baslik="Kilere Ekle" onPress={kaydetButonunaBasildi} yukleniyor={yukleniyor} />
    </FormAlani>
  );
}

const styles = StyleSheet.create({
  basari: {
    textAlign: 'center',
    marginBottom: BOSLUKLAR.orta,
  },
  genelHata: {
    textAlign: 'center',
    marginBottom: BOSLUKLAR.orta,
  },
});
