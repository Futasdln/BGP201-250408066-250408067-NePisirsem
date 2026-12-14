import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInputInstance } from 'react-native';
import Buton from '../components/Buton';
import FormAlani from '../components/FormAlani';
import FormBasligi from '../components/FormBasligi';
import FormGirdisi from '../components/FormGirdisi';
import KategoriButonu from '../components/KategoriButonu';
import { BOSLUKLAR } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { StackParametreleri } from '../navigation/types';
import { malzemeEkle, malzemeGuncelle } from '../services/kiler';
import { gunSonrasi } from '../utils/tarih';
import { hataVarMi, malzemeFormunuDogrula, MalzemeHatalari } from '../utils/validation';

type Props = NativeStackScreenProps<StackParametreleri, 'MalzemeEkle'>;

const HIZLI_SURELER = [
  { baslik: '3 gün', gun: 3 },
  { baslik: '1 hafta', gun: 7 },
  { baslik: '2 hafta', gun: 14 },
  { baslik: '1 ay', gun: 30 },
  { baslik: '3 ay', gun: 90 },
];

export default function MalzemeEkleEkrani({ navigation, route }: Props) {
  // Kilerden "Düzenle" ile gelindiyse malzeme dolu gelir
  const duzenlenen = route.params?.malzeme;
  const { renkler } = useTheme();
  const [ad, setAd] = useState(duzenlenen?.ad ?? '');
  const [miktar, setMiktar] = useState(duzenlenen?.miktar ?? '');
  const [tarih, setTarih] = useState(duzenlenen?.sonKullanmaTarihi ?? '');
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
      const malzeme = {
        ad: ad.trim(),
        miktar: miktar.trim(),
        sonKullanmaTarihi: tarih.trim() || undefined,
      };

      if (duzenlenen) {
        await malzemeGuncelle(duzenlenen.id, malzeme);
        navigation.goBack();
        return;
      }

      const eklenen = await malzemeEkle(malzeme);
      setBasariMesaji(`${eklenen.ad} kilere eklendi.`);
      setAd('');
      setMiktar('');
      setTarih('');
    } catch (hata) {
      setGenelHata(hata instanceof Error ? hata.message : 'Malzeme kaydedilemedi.');
    } finally {
      setYukleniyor(false);
    }
  }

  return (
    <FormAlani ortala={false}>
      <FormBasligi
        baslik={duzenlenen ? 'Malzemeyi düzenle' : 'Kilere malzeme ekle'}
        altYazi="Son kullanma tarihini girersen bitmeden önce hatırlatırız."
      />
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
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hizli}>
        {HIZLI_SURELER.map((sure) => (
          <KategoriButonu
            key={sure.baslik}
            baslik={sure.baslik}
            secili={tarih === gunSonrasi(sure.gun)}
            onPress={() => setTarih(gunSonrasi(sure.gun))}
          />
        ))}
      </ScrollView>

      {basariMesaji ? <Text style={[styles.basari, { color: renkler.basari }]}>{basariMesaji}</Text> : null}
      {genelHata ? <Text style={[styles.genelHata, { color: renkler.hata }]}>{genelHata}</Text> : null}
      <Buton
        baslik={duzenlenen ? 'Güncelle' : 'Kilere Ekle'}
        onPress={kaydetButonunaBasildi}
        yukleniyor={yukleniyor}
      />
    </FormAlani>
  );
}

const styles = StyleSheet.create({
  hizli: {
    flexGrow: 0,
    marginBottom: BOSLUKLAR.orta,
  },
  basari: {
    textAlign: 'center',
    marginBottom: BOSLUKLAR.orta,
  },
  genelHata: {
    textAlign: 'center',
    marginBottom: BOSLUKLAR.orta,
  },
});
