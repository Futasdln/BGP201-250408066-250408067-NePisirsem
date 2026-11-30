import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text } from 'react-native';
import HataMesaji from '../components/HataMesaji';
import TarifKarti from '../components/TarifKarti';
import Yukleniyor from '../components/Yukleniyor';
import { BOSLUKLAR, RENKLER, YAZI_BOYUTLARI } from '../constants/theme';
import { StackParametreleri } from '../navigation/types';
import { tarifAra } from '../services/tarifler';
import { Tarif } from '../types';

export default function TariflerEkrani() {
  const navigation = useNavigation<NativeStackNavigationProp<StackParametreleri>>();
  const [tarifler, setTarifler] = useState<Tarif[]>([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [yenileniyor, setYenileniyor] = useState(false);
  const [hata, setHata] = useState('');

  async function tarifleriYukle() {
    try {
      setHata('');
      const sonuc = await tarifAra('');
      setTarifler(sonuc);
    } catch {
      setHata('Tarifler yüklenemedi. İnternet bağlantınızı kontrol edin.');
    } finally {
      setYukleniyor(false);
      setYenileniyor(false);
    }
  }

  useEffect(() => {
    tarifleriYukle();
  }, []);

  function tekrarDene() {
    setYukleniyor(true);
    tarifleriYukle();
  }

  function yenile() {
    setYenileniyor(true);
    tarifleriYukle();
  }

  if (yukleniyor) {
    return <Yukleniyor />;
  }

  if (hata && tarifler.length === 0) {
    return <HataMesaji mesaj={hata} tekrarDene={tekrarDene} />;
  }

  return (
    <ScrollView
      style={styles.kapsayici}
      contentContainerStyle={styles.icerik}
      refreshControl={
        <RefreshControl
          refreshing={yenileniyor}
          onRefresh={yenile}
          colors={[RENKLER.anaRenk]}
          tintColor={RENKLER.anaRenk}
        />
      }
    >
      {hata ? <Text style={styles.hata}>{hata}</Text> : null}
      {tarifler.length === 0 ? <Text style={styles.bos}>Gösterilecek tarif yok.</Text> : null}
      {tarifler.map((tarif) => (
        <TarifKarti
          key={tarif.id}
          tarif={tarif}
          onPress={() => navigation.navigate('TarifDetay', { tarifId: tarif.id })}
        />
      ))}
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
  hata: {
    color: RENKLER.hata,
    textAlign: 'center',
    marginBottom: BOSLUKLAR.orta,
  },
  bos: {
    color: RENKLER.soluk,
    fontSize: YAZI_BOYUTLARI.normal,
    textAlign: 'center',
  },
});
