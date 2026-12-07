import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useEffect, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import AramaKutusu from '../components/AramaKutusu';
import BosDurum from '../components/BosDurum';
import HataMesaji from '../components/HataMesaji';
import KategoriButonu from '../components/KategoriButonu';
import TarifKarti from '../components/TarifKarti';
import Yukleniyor from '../components/Yukleniyor';
import { kategoriAdi } from '../constants/kategoriler';
import { BOSLUKLAR, RENKLER } from '../constants/theme';
import { StackParametreleri } from '../navigation/types';
import { malzemeleriGetir } from '../services/kiler';
import { tarifAra } from '../services/tarifler';
import { Malzeme, Tarif } from '../types';
import { eslesmeYuzdesi } from '../utils/eslesme';

const TUMU = 'Tümü';

export default function TariflerEkrani() {
  const navigation = useNavigation<NativeStackNavigationProp<StackParametreleri>>();
  const [tarifler, setTarifler] = useState<Tarif[]>([]);
  const [kiler, setKiler] = useState<Malzeme[]>([]);
  const [aramaMetni, setAramaMetni] = useState('');
  const [seciliKategori, setSeciliKategori] = useState(TUMU);
  const [istekNo, setIstekNo] = useState(0); // artınca aynı arama tekrar yapılır
  const [yukleniyor, setYukleniyor] = useState(true);
  const [yenileniyor, setYenileniyor] = useState(false);
  const [hata, setHata] = useState('');

  useEffect(() => {
    let gecerli = true;
    // Her harfte istek atmamak için yazma bitene kadar biraz bekliyoruz
    const zamanlayici = setTimeout(
      async () => {
        try {
          const sonuc = await tarifAra(aramaMetni.trim());
          if (!gecerli) return;
          setTarifler(sonuc);
          setHata('');
        } catch {
          if (gecerli) setHata('Tarifler yüklenemedi. İnternet bağlantınızı kontrol edin.');
        }
        if (gecerli) {
          setYukleniyor(false);
          setYenileniyor(false);
        }
      },
      aramaMetni ? 500 : 0
    );

    // Yeni harf yazılırsa eski aramanın sonucu kullanılmaz
    return () => {
      gecerli = false;
      clearTimeout(zamanlayici);
    };
  }, [aramaMetni, istekNo]);

  // Kiler başka sekmede değişebildiği için ekrana her dönüşte yeniden okunur
  useFocusEffect(
    useCallback(() => {
      malzemeleriGetir()
        .then(setKiler)
        .catch(() => setKiler([]));
    }, [])
  );

  function aramayiDegistir(metin: string) {
    setAramaMetni(metin);
    setSeciliKategori(TUMU);
    setYukleniyor(true);
  }

  function tekrarDene() {
    setYukleniyor(true);
    setIstekNo(istekNo + 1);
  }

  function yenile() {
    setYenileniyor(true);
    setIstekNo(istekNo + 1);
  }

  const kategoriler = [TUMU, ...new Set(tarifler.map((tarif) => tarif.kategori))];

  // Kilerle en çok uyan tarifler üstte görünür
  const liste = tarifler
    .filter((tarif) => seciliKategori === TUMU || tarif.kategori === seciliKategori)
    .map((tarif) => ({ tarif, eslesme: eslesmeYuzdesi(tarif.malzemeler, kiler) }))
    .sort((a, b) => b.eslesme - a.eslesme);

  function icerik() {
    if (yukleniyor) return <Yukleniyor />;
    if (hata && tarifler.length === 0) {
      return <HataMesaji mesaj={hata} tekrarDene={tekrarDene} />;
    }
    return (
      <FlatList
        data={liste}
        keyExtractor={(oge) => oge.tarif.id}
        contentContainerStyle={styles.liste}
        refreshing={yenileniyor}
        onRefresh={yenile}
        ListHeaderComponent={hata ? <Text style={styles.hata}>{hata}</Text> : undefined}
        ListEmptyComponent={
          <BosDurum simge="🥣" baslik="Tarif bulunamadı" aciklama="Başka bir kelimeyle aramayı dene." />
        }
        renderItem={({ item }) => (
          <TarifKarti
            tarif={item.tarif}
            eslesme={item.eslesme}
            onPress={() => navigation.navigate('TarifDetay', { tarifId: item.tarif.id })}
          />
        )}
      />
    );
  }

  return (
    <View style={styles.kapsayici}>
      <View style={styles.ust}>
        <AramaKutusu deger={aramaMetni} onDegistir={aramayiDegistir} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.kategoriler}>
          {kategoriler.map((kategori) => (
            <KategoriButonu
              key={kategori}
              baslik={kategoriAdi(kategori)}
              secili={kategori === seciliKategori}
              onPress={() => setSeciliKategori(kategori)}
            />
          ))}
        </ScrollView>
      </View>
      {icerik()}
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    backgroundColor: RENKLER.arkaPlan,
  },
  ust: {
    padding: BOSLUKLAR.orta,
    paddingBottom: 0,
  },
  kategoriler: {
    marginTop: BOSLUKLAR.kucuk,
  },
  liste: {
    padding: BOSLUKLAR.orta,
  },
  hata: {
    color: RENKLER.hata,
    textAlign: 'center',
    marginBottom: BOSLUKLAR.orta,
  },
});
