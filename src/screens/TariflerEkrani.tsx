import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useEffect, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import AramaKutusu from '../components/AramaKutusu';
import BosDurum from '../components/BosDurum';
import HataMesaji from '../components/HataMesaji';
import KategoriButonu from '../components/KategoriButonu';
import TarifKarti from '../components/TarifKarti';
import Yukleniyor from '../components/Yukleniyor';
import { kategoriAdi } from '../constants/kategoriler';
import { BOSLUKLAR, KOSE_YARICAPI, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { useUygulama } from '../context/UygulamaContext';
import { StackParametreleri } from '../navigation/types';
import { malzemeleriGetir } from '../services/kiler';
import { tarifAra } from '../services/tarifler';
import { Malzeme, Tarif } from '../types';
import { eslesmeYuzdesi } from '../utils/eslesme';

const TUMU = 'Tümü';

export default function TariflerEkrani() {
  const navigation = useNavigation<NativeStackNavigationProp<StackParametreleri>>();
  const { renkler } = useTheme();
  const { ozelTarifler } = useUygulama();

  const [tarifler, setTarifler] = useState<Tarif[]>([]);
  const [kiler, setKiler] = useState<Malzeme[]>([]);
  const [aramaMetni, setAramaMetni] = useState('');
  const [seciliKategori, setSeciliKategori] = useState(TUMU);
  const [istekNo, setIstekNo] = useState(0);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [yenileniyor, setYenileniyor] = useState(false);
  const [hata, setHata] = useState('');

  useEffect(() => {
    let gecerli = true;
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

    return () => {
      gecerli = false;
      clearTimeout(zamanlayici);
    };
  }, [aramaMetni, istekNo]);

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

  const eslesenOzelTarifler = ozelTarifler.filter((tarif) =>
    tarif.ad.toLowerCase().includes(aramaMetni.trim().toLowerCase())
  );
  const tumTarifler = [...eslesenOzelTarifler, ...tarifler];
  const kategoriler = [TUMU, ...new Set(tumTarifler.map((tarif) => tarif.kategori))];

  const liste = tumTarifler
    .filter((tarif) => seciliKategori === TUMU || tarif.kategori === seciliKategori)
    .map((tarif) => ({ tarif, eslesme: eslesmeYuzdesi(tarif.malzemeler, kiler) }))
    .sort((a, b) => b.eslesme - a.eslesme);

  function icerik() {
    if (yukleniyor) return <Yukleniyor />;
    if (hata && tumTarifler.length === 0) {
      return <HataMesaji mesaj={hata} tekrarDene={tekrarDene} />;
    }
    return (
      <FlatList
        data={liste}
        keyExtractor={(oge) => oge.tarif.id}
        contentContainerStyle={styles.liste}
        refreshing={yenileniyor}
        onRefresh={yenile}
        ListHeaderComponent={
          hata ? <Text style={[styles.hata, { color: renkler.hata }]}>{hata}</Text> : undefined
        }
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
    <View style={[styles.kapsayici, { backgroundColor: renkler.arkaPlan }]}>
      <View style={styles.ust}>
        <View style={styles.hizliButonlar}>
          <Pressable
            onPress={() => navigation.navigate('TarifEkle')}
            style={[styles.hizliButon, { backgroundColor: renkler.anaRenk }]}
          >
            <Text style={[styles.hizliButonYazi, { color: renkler.beyaz }]}>+ Tarif Ekle</Text>
          </Pressable>
          <Pressable
            onPress={() => navigation.navigate('Favoriler')}
            style={[styles.hizliButon, { backgroundColor: renkler.ikincil }]}
          >
            <Text style={[styles.hizliButonYazi, { color: renkler.beyaz }]}>★ Favorilerim</Text>
          </Pressable>
        </View>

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
  },
  ust: {
    padding: BOSLUKLAR.orta,
    paddingBottom: 0,
  },
  hizliButonlar: {
    flexDirection: 'row',
    gap: BOSLUKLAR.kucuk,
    marginBottom: BOSLUKLAR.kucuk,
  },
  hizliButon: {
    flex: 1,
    borderRadius: KOSE_YARICAPI,
    paddingVertical: BOSLUKLAR.kucuk + 2,
    alignItems: 'center',
  },
  hizliButonYazi: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    fontWeight: 'bold',
  },
  kategoriler: {
    marginTop: BOSLUKLAR.kucuk,
  },
  liste: {
    padding: BOSLUKLAR.orta,
  },
  hata: {
    textAlign: 'center',
    marginBottom: BOSLUKLAR.orta,
  },
});
