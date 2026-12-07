import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import BosDurum from '../components/BosDurum';
import TarifKarti from '../components/TarifKarti';
import { BOSLUKLAR, KOSE_YARICAPI, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { useUygulama } from '../context/UygulamaContext';
import { StackParametreleri } from '../navigation/types';
import { malzemeleriGetir } from '../services/kiler';
import { tarifAra } from '../services/tarifler';
import { Malzeme, Tarif } from '../types';
import { eslesmeYuzdesi } from '../utils/eslesme';

export default function FavorilerEkrani() {
  const navigation = useNavigation<NativeStackNavigationProp<StackParametreleri>>();
  const { renkler } = useTheme();
  const { favoriTarifIds, ozelTarifler } = useUygulama();
  const [apiTarifleri, setApiTarifleri] = useState<Tarif[]>([]);
  const [kiler, setKiler] = useState<Malzeme[]>([]);

  useEffect(() => {
    tarifAra('')
      .then(setApiTarifleri)
      .catch(() => setApiTarifleri([]));
  }, []);

  useFocusEffect(
    useCallback(() => {
      malzemeleriGetir()
        .then(setKiler)
        .catch(() => setKiler([]));
    }, [])
  );

  const tumTarifler = [...ozelTarifler, ...apiTarifleri];
  const favoriler = tumTarifler
    .filter((tarif) => favoriTarifIds.includes(tarif.id))
    .map((tarif) => ({ tarif, eslesme: eslesmeYuzdesi(tarif.malzemeler, kiler) }))
    .sort((a, b) => b.eslesme - a.eslesme);

  return (
    <View style={[styles.kapsayici, { backgroundColor: renkler.arkaPlan }]}>
      <FlatList
        data={favoriler}
        keyExtractor={(oge) => oge.tarif.id}
        contentContainerStyle={styles.liste}
        ListHeaderComponent={
          <View style={[styles.baslikKarti, { backgroundColor: renkler.ikincilAcik }]}>
            <Text style={[styles.baslik, { color: renkler.ikincil }]}>
              Favori Tariflerim ★ ({favoriler.length})
            </Text>
            <Text style={[styles.aciklama, { color: renkler.soluk }]}>
              Tarif detayından favorilere eklediğin yemekler burada listelenir.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <TarifKarti
            tarif={item.tarif}
            eslesme={item.eslesme}
            onPress={() => navigation.navigate('TarifDetay', { tarifId: item.tarif.id })}
          />
        )}
        ListEmptyComponent={
          <BosDurum
            simge="⭐"
            baslik="Henüz favori tarifin yok"
            aciklama="Tarif detay ekranından favorile butonuna dokunarak tarifleri kaydedebilirsin."
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
  },
  liste: {
    padding: BOSLUKLAR.orta,
  },
  baslikKarti: {
    borderRadius: KOSE_YARICAPI,
    padding: BOSLUKLAR.orta,
    marginBottom: BOSLUKLAR.orta,
  },
  baslik: {
    fontSize: YAZI_BOYUTLARI.altBaslik,
    fontWeight: 'bold',
  },
  aciklama: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    marginTop: 4,
  },
});
