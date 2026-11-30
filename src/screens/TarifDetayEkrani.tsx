import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text } from 'react-native';
import HataMesaji from '../components/HataMesaji';
import Yukleniyor from '../components/Yukleniyor';
import { BOSLUKLAR, KOSE_YARICAPI, RENKLER, YAZI_BOYUTLARI } from '../constants/theme';
import { StackParametreleri } from '../navigation/types';
import { tarifGetir } from '../services/tarifler';
import { Tarif } from '../types';

type Props = NativeStackScreenProps<StackParametreleri, 'TarifDetay'>;

export default function TarifDetayEkrani({ route }: Props) {
  const { tarifId } = route.params;
  const [tarif, setTarif] = useState<Tarif | null>(null);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState('');

  async function tarifiYukle() {
    try {
      setYukleniyor(true);
      setHata('');
      const sonuc = await tarifGetir(tarifId);
      if (sonuc === null) {
        setHata('Tarif bulunamadı.');
      }
      setTarif(sonuc);
    } catch {
      setHata('Tarif yüklenemedi. İnternet bağlantınızı kontrol edin.');
    } finally {
      setYukleniyor(false);
    }
  }

  useEffect(() => {
    tarifiYukle();
  }, [tarifId]);

  if (yukleniyor) {
    return <Yukleniyor />;
  }

  if (hata || !tarif) {
    return <HataMesaji mesaj={hata} tekrarDene={tarifiYukle} />;
  }

  return (
    <ScrollView style={styles.kapsayici} contentContainerStyle={styles.icerik}>
      <Image source={{ uri: tarif.gorselUrl }} style={styles.gorsel} />
      <Text style={styles.baslik}>{tarif.ad}</Text>
      <Text style={styles.kategori}>{tarif.kategori}</Text>

      <Text style={styles.altBaslik}>Malzemeler</Text>
      {tarif.malzemeler.map((malzeme, sira) => (
        <Text key={`${malzeme}-${sira}`} style={styles.metin}>
          • {malzeme}
        </Text>
      ))}

      <Text style={styles.altBaslik}>Yapılışı</Text>
      <Text style={styles.metin}>{tarif.yapilis}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    backgroundColor: RENKLER.arkaPlan,
  },
  icerik: {
    padding: BOSLUKLAR.orta,
  },
  gorsel: {
    width: '100%',
    height: 220,
    borderRadius: KOSE_YARICAPI,
  },
  baslik: {
    color: RENKLER.yazi,
    fontSize: YAZI_BOYUTLARI.baslik,
    fontWeight: 'bold',
    marginTop: BOSLUKLAR.orta,
  },
  kategori: {
    color: RENKLER.soluk,
    fontSize: YAZI_BOYUTLARI.normal,
  },
  altBaslik: {
    color: RENKLER.anaRenk,
    fontSize: YAZI_BOYUTLARI.normal,
    fontWeight: 'bold',
    marginTop: BOSLUKLAR.buyuk,
    marginBottom: BOSLUKLAR.kucuk,
  },
  metin: {
    color: RENKLER.yazi,
    fontSize: YAZI_BOYUTLARI.normal,
    lineHeight: 24,
  },
});
