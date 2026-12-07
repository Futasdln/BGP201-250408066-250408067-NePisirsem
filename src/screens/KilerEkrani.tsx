import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useState } from 'react';
import { Alert, SectionList, StyleSheet, Text, View } from 'react-native';
import BosDurum from '../components/BosDurum';
import Buton from '../components/Buton';
import HataMesaji from '../components/HataMesaji';
import MalzemeSatiri from '../components/MalzemeSatiri';
import Yukleniyor from '../components/Yukleniyor';
import { BOSLUKLAR, RENKLER, YAZI_BOYUTLARI } from '../constants/theme';
import { StackParametreleri } from '../navigation/types';
import { malzemeleriGetir, malzemeSil } from '../services/kiler';
import { Malzeme } from '../types';
import { kileriGrupla } from '../utils/kilerGruplari';

export default function KilerEkrani() {
  const navigation = useNavigation<NativeStackNavigationProp<StackParametreleri>>();
  const [malzemeler, setMalzemeler] = useState<Malzeme[]>([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState('');

  const kileriYukle = useCallback(async () => {
    try {
      setMalzemeler(await malzemeleriGetir());
      setHata('');
    } catch {
      setHata('Kiler yüklenemedi.');
    } finally {
      setYukleniyor(false);
    }
  }, []);

  // Malzeme ekleme ekranından dönünce liste güncellenir
  useFocusEffect(
    useCallback(() => {
      kileriYukle();
    }, [kileriYukle])
  );

  function silmeyiSor(malzeme: Malzeme) {
    Alert.alert('Malzemeyi sil', `${malzeme.ad} kilerden silinsin mi?`, [
      { text: 'Vazgeç', style: 'cancel' },
      {
        text: 'Sil',
        style: 'destructive',
        onPress: async () => {
          try {
            await malzemeSil(malzeme.id);
            await kileriYukle();
          } catch {
            Alert.alert('Hata', 'Malzeme silinemedi.');
          }
        },
      },
    ]);
  }

  if (yukleniyor) return <Yukleniyor />;
  if (hata) return <HataMesaji mesaj={hata} tekrarDene={kileriYukle} />;

  return (
    <View style={styles.kapsayici}>
      <SectionList
        sections={kileriGrupla(malzemeler)}
        keyExtractor={(malzeme) => malzeme.id}
        contentContainerStyle={styles.liste}
        renderSectionHeader={({ section }) => <Text style={styles.baslik}>{section.baslik}</Text>}
        renderItem={({ item }) => <MalzemeSatiri malzeme={item} onSil={() => silmeyiSor(item)} />}
        ListEmptyComponent={
          <BosDurum simge="🧊" baslik="Kilerin boş" aciklama="Evdeki malzemeleri ekleyerek başla." />
        }
      />
      <View style={styles.alt}>
        <Buton baslik="+ Malzeme Ekle" onPress={() => navigation.navigate('MalzemeEkle')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    backgroundColor: RENKLER.arkaPlan,
  },
  liste: {
    padding: BOSLUKLAR.orta,
  },
  baslik: {
    color: RENKLER.ikincil,
    backgroundColor: RENKLER.arkaPlan,
    fontSize: YAZI_BOYUTLARI.altBaslik,
    fontWeight: 'bold',
    paddingVertical: BOSLUKLAR.kucuk,
  },
  alt: {
    padding: BOSLUKLAR.orta,
  },
});
