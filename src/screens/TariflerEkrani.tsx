import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AramaKutusu from '../components/AramaKutusu';
import BosDurum from '../components/BosDurum';
import HataMesaji from '../components/HataMesaji';
import FiltreSeritleri, { TUMU } from '../components/FiltreSeritleri';
import Logo from '../components/Logo';
import OneCikanlarSeridi, { OneCikanOge } from '../components/OneCikanlarSeridi';
import TarifKarti from '../components/TarifKarti';
import { BOSLUKLAR, YAZI_BOYUTLARI, YAZI_TIPLERI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { useUygulama } from '../context/UygulamaContext';
import { useAcilTarifler } from '../hooks/useAcilTarifler';
import { StackParametreleri } from '../navigation/types';
import { malzemeleriGetir } from '../services/kiler';
import { gorunenAd } from '../utils/ceviri';
import { bolgeyeGoreGetir, secilenTarifleriGetir, tarifAra } from '../services/tarifler';
import { Malzeme, Tarif } from '../types';
import { eslesmeYuzdesi } from '../utils/eslesme';
import { bugunYaz, kalanGun, kalanGunYaz } from '../utils/tarih';

export default function TariflerEkrani() {
  const navigation = useNavigation<NativeStackNavigationProp<StackParametreleri>>();
  const { renkler } = useTheme();
  const { ozelTarifler } = useUygulama();
  const { width: ekranGenisligi } = useWindowDimensions();
  const ustBosluk = useSafeAreaInsets().top;

  const [tarifler, setTarifler] = useState<Tarif[]>([]);
  const [kiler, setKiler] = useState<Malzeme[]>([]);
  const [haftanin, setHaftanin] = useState<Tarif | null>(null);
  const [ayin, setAyin] = useState<Tarif | null>(null);
  const [aramaMetni, setAramaMetni] = useState('');
  const [seciliBolge, setSeciliBolge] = useState(TUMU);
  const [seciliKategori, setSeciliKategori] = useState(TUMU);
  const [istekNo, setIstekNo] = useState(0);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [yenileniyor, setYenileniyor] = useState(false);
  const [hata, setHata] = useState('');

  const bolgeSecili = seciliBolge !== TUMU;

  useEffect(() => {
    let gecerli = true;
    // Her harfte istek atmamak için yazma bitene kadar biraz bekliyoruz
    const zamanlayici = setTimeout(
      async () => {
        try {
          const sonuc = bolgeSecili
            ? await bolgeyeGoreGetir(seciliBolge)
            : await tarifAra(aramaMetni.trim());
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
      aramaMetni && !bolgeSecili ? 500 : 0
    );

    return () => {
      gecerli = false;
      clearTimeout(zamanlayici);
    };
  }, [aramaMetni, seciliBolge, bolgeSecili, istekNo]);

  // Haftanın ve ayın tarifi açılışta bir kez yüklenir, hata olursa bölüm gizlenir
  useEffect(() => {
    secilenTarifleriGetir()
      .then((sonuc) => {
        setHaftanin(sonuc.haftanin);
        setAyin(sonuc.ayin);
      })
      .catch(() => undefined);
  }, []);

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
    if (!bolgeSecili) setYukleniyor(true);
  }

  function bolgeyiDegistir(bolge: string) {
    setSeciliBolge(bolge);
    setSeciliKategori(TUMU);
    setYukleniyor(true);
  }

  function yenile() {
    setYenileniyor(true);
    setIstekNo(istekNo + 1);
  }

  function tarifiAc(tarif: Tarif) {
    navigation.navigate('TarifDetay', { tarifId: tarif.id });
  }

  const aranan = aramaMetni.trim().toLocaleLowerCase('tr-TR');
  const adEslesiyor = (tarif: Tarif) =>
    [tarif.ad, gorunenAd(tarif.ad)].some((ad) => ad.toLocaleLowerCase('tr-TR').includes(aranan));
  const eslesenOzelTarifler = bolgeSecili
    ? []
    : ozelTarifler.filter(adEslesiyor);
  // Yöre seçiliyken arama kutusu o yöredeki tarifleri adına göre süzer
  const yoreTarifleri = bolgeSecili
    ? tarifler.filter(adEslesiyor)
    : tarifler;
  const tumTarifler = [...eslesenOzelTarifler, ...yoreTarifleri];
  const kategoriler = [TUMU, ...new Set(tumTarifler.map((tarif) => tarif.kategori))];
  const eslesmeGoster = kiler.length > 0;
  const acil = useAcilTarifler(kiler);
  const acilOgeler: OneCikanOge[] = acil.malzeme
    ? acil.tarifler.map((tarif) => ({
        etiket: `${acil.malzeme?.ad} · ${kalanGunYaz(kalanGun(String(acil.malzeme?.sonKullanmaTarihi)))}`,
        tarif,
      }))
    : [];

  // Kilerle en çok uyan tarifler üstte görünür
  const liste = yukleniyor
    ? []
    : tumTarifler
        .filter((tarif) => seciliKategori === TUMU || tarif.kategori === seciliKategori)
        .map((tarif) => ({ tarif, eslesme: eslesmeYuzdesi(tarif.malzemeler, kiler) }))
        .sort((a, b) => b.eslesme - a.eslesme);

  const kartGenisligi = ekranGenisligi - BOSLUKLAR.orta * 2 - 28;
  const onecikanlar: OneCikanOge[] = [];
  if (!aramaMetni && haftanin) onecikanlar.push({ etiket: 'Haftanın tarifi', tarif: haftanin });
  if (!aramaMetni && ayin) onecikanlar.push({ etiket: 'Ayın tarifi', tarif: ayin });

  const ustKisim = (
    <View>
      <View style={[styles.ustSatir, { paddingTop: ustBosluk + BOSLUKLAR.kucuk }]}>
        <Logo kucuk />
        <View style={styles.ikonlar}>
          <Pressable onPress={() => navigation.navigate('Plan')} hitSlop={8}>
            <Ionicons name="calendar-outline" size={25} color={renkler.yazi} />
          </Pressable>
          <Pressable onPress={() => navigation.navigate('Favoriler')} hitSlop={8}>
            <Ionicons name="heart-outline" size={26} color={renkler.yazi} />
          </Pressable>
          <Pressable onPress={() => navigation.navigate('TarifEkle')} hitSlop={8}>
            <Ionicons name="add-circle-outline" size={28} color={renkler.yazi} />
          </Pressable>
        </View>
      </View>

      <Text style={[styles.tarih, { color: renkler.anaRenk }]}>
        {bugunYaz(new Date()).toLocaleUpperCase('tr-TR')}
      </Text>
      <Text style={[styles.baslik, { color: renkler.yazi }]}>Bugün ne{'\n'}pişirsem?</Text>

      <AramaKutusu deger={aramaMetni} onDegistir={aramayiDegistir} />

      {acilOgeler.length > 0 && !aramaMetni ? (
        <>
          <Text style={[styles.acilBaslik, { color: renkler.hata }]}>Önce bunları tüket</Text>
          <OneCikanlarSeridi
            ogeler={acilOgeler}
            kiler={kiler}
            kartGenisligi={kartGenisligi}
            onSec={tarifiAc}
          />
        </>
      ) : null}

      {onecikanlar.length > 0 ? (
        <OneCikanlarSeridi
          ogeler={onecikanlar}
          kiler={kiler}
          kartGenisligi={kartGenisligi}
          onSec={tarifiAc}
        />
      ) : null}

      <FiltreSeritleri
        seciliBolge={seciliBolge}
        onBolgeSec={bolgeyiDegistir}
        kategoriler={kategoriler}
        seciliKategori={seciliKategori}
        onKategoriSec={setSeciliKategori}
      />
    </View>
  );

  function bosGorunum() {
    if (yukleniyor) return <ActivityIndicator size="large" color={renkler.anaRenk} style={styles.yukleniyor} />;
    if (hata && tumTarifler.length === 0) {
      return <HataMesaji mesaj={hata} tekrarDene={yenile} />;
    }
    return (
      <BosDurum simge="search-outline" baslik="Tarif bulunamadı" aciklama="Başka bir kelimeyle aramayı dene." />
    );
  }

  return (
    <FlatList
      style={{ backgroundColor: renkler.arkaPlan }}
      data={liste}
      numColumns={2}
      keyExtractor={(oge) => oge.tarif.id}
      contentContainerStyle={styles.liste}
      refreshing={yenileniyor}
      onRefresh={yenile}
      ListHeaderComponent={ustKisim}
      ListEmptyComponent={bosGorunum()}
      renderItem={({ item }) => (
        <TarifKarti
          tarif={item.tarif}
          eslesme={item.eslesme}
          eslesmeGoster={eslesmeGoster}
          onPress={() => tarifiAc(item.tarif)}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  liste: {
    paddingHorizontal: BOSLUKLAR.orta - 2,
    paddingBottom: BOSLUKLAR.buyuk,
  },
  ustSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
  },
  ikonlar: {
    flexDirection: 'row',
    gap: BOSLUKLAR.orta,
  },
  tarih: {
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginTop: BOSLUKLAR.orta + 4,
    marginLeft: 2,
  },
  baslik: {
    fontFamily: YAZI_TIPLERI.baslik,
    fontSize: YAZI_BOYUTLARI.buyukBaslik + 8,
    lineHeight: 46,
    marginTop: 4,
    marginBottom: BOSLUKLAR.orta,
    marginLeft: 2,
  },
  acilBaslik: {
    fontFamily: YAZI_TIPLERI.altBaslik,
    fontSize: YAZI_BOYUTLARI.altBaslik + 2,
    marginTop: BOSLUKLAR.buyuk,
    marginLeft: 2,
  },
  yukleniyor: {
    marginTop: BOSLUKLAR.buyuk * 2,
  },
});
