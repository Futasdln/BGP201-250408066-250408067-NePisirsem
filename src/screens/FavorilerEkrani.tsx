import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import BosDurum from '../components/BosDurum';
import TarifKarti from '../components/TarifKarti';
import { BOSLUKLAR, YAZI_BOYUTLARI, YAZI_TIPLERI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { useUygulama } from '../context/UygulamaContext';
import { StackParametreleri } from '../navigation/types';
import { malzemeleriGetir } from '../services/kiler';
import { tarifGetir } from '../services/tarifler';
import { Malzeme, Tarif } from '../types';
import { eslesmeYuzdesi } from '../utils/eslesme';

export default function FavorilerEkrani() {
  const navigation = useNavigation<NativeStackNavigationProp<StackParametreleri>>();
  const { renkler } = useTheme();
  const { favoriTarifIds, ozelTarifler } = useUygulama();
  const [apiTarifleri, setApiTarifleri] = useState<Tarif[]>([]);
  const [kiler, setKiler] = useState<Malzeme[]>([]);

  // Favorilenen API tarifleri numaralarıyla tek tek istenir (kendi tariflerimiz zaten elimizde)
  useEffect(() => {
    const istenecekler = favoriTarifIds.filter(
      (id) => !ozelTarifler.some((tarif) => tarif.id === id)
    );
    Promise.all(istenecekler.map((id) => tarifGetir(id).catch(() => null)))
      .then((sonuc) => setApiTarifleri(sonuc.filter((tarif): tarif is Tarif => tarif !== null)))
      .catch(() => setApiTarifleri([]));
  }, [favoriTarifIds, ozelTarifler]);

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
        numColumns={2}
        keyExtractor={(oge) => oge.tarif.id}
        contentContainerStyle={styles.liste}
        ListHeaderComponent={
          <View style={styles.baslikAlani}>
            <Text style={[styles.baslik, { color: renkler.yazi }]}>Favorilerim</Text>
            <Text style={[styles.aciklama, { color: renkler.soluk }]}>
              {favoriler.length} tarif · en çok kilerine uyanlar üstte
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <TarifKarti
            tarif={item.tarif}
            eslesme={item.eslesme}
            eslesmeGoster={kiler.length > 0}
            onPress={() => navigation.navigate('TarifDetay', { tarifId: item.tarif.id })}
          />
        )}
        ListEmptyComponent={
          <BosDurum
            simge="heart-outline"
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
  baslikAlani: {
    marginBottom: BOSLUKLAR.orta,
  },
  baslik: {
    fontFamily: YAZI_TIPLERI.baslik,
    fontSize: YAZI_BOYUTLARI.buyukBaslik,
  },
  aciklama: {
    fontSize: YAZI_BOYUTLARI.normal,
    marginTop: 2,
  },
});
