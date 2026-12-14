import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useEffect, useState } from 'react';
import { Alert, Image, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import AdimListesi from '../components/AdimListesi';
import Buton from '../components/Buton';
import HataMesaji from '../components/HataMesaji';
import GunSecimi from '../components/GunSecimi';
import Muhur from '../components/Muhur';
import Yukleniyor from '../components/Yukleniyor';
import { BOSLUKLAR, GOLGE, KOSE_YARICAPI, TAM_YUVARLAK, YAZI_BOYUTLARI, YAZI_TIPLERI } from '../constants/theme';
import { bolgeAdi } from '../constants/bolgeler';
import { useTarifCevirisi } from '../hooks/useTarifCevirisi';
import { useTheme } from '../context/ThemeContext';
import { useUygulama } from '../context/UygulamaContext';
import { StackParametreleri } from '../navigation/types';
import { malzemeleriGetir, malzemeSil } from '../services/kiler';
import { tarifGetir } from '../services/tarifler';
import { Malzeme, Tarif } from '../types';
import { eslesmeYuzdesi, kullanilanKilerOgeleri, malzemeEvdeVarMi } from '../utils/eslesme';
import { malzemeTr } from '../utils/ceviri';
import { adimlaraBol } from '../utils/metin';

type Props = NativeStackScreenProps<StackParametreleri, 'TarifDetay'>;

export default function TarifDetayEkrani({ route }: Props) {
  const { tarifId } = route.params;
  const { renkler } = useTheme();
  const { ozelTarifler, favoriTarifIds, favoriDegistir, eksikleriAlisveriseAktar, haftalikPlan, planaEkle } = useUygulama();

  const [tarif, setTarif] = useState<Tarif | null>(null);
  const [kiler, setKiler] = useState<Malzeme[]>([]);
  const ozelMi = ozelTarifler.some((t) => t.id === tarifId);
  const turkce = useTarifCevirisi(tarif, ozelMi);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState('');
  const [listeyeEklendi, setListeyeEklendi] = useState(false);
  const [cevriliGoster, setCevriliGoster] = useState(true);
  const [gunSecimiAcik, setGunSecimiAcik] = useState(false);

  const tarifiYukle = useCallback(async () => {
    try {
      setYukleniyor(true);
      setHata('');
      setKiler(await malzemeleriGetir().catch(() => [] as Malzeme[]));

      const ozel = ozelTarifler.find((t) => t.id === tarifId);
      if (ozel) {
        setTarif(ozel);
        return;
      }

      const sonuc = await tarifGetir(tarifId);
      if (sonuc === null) setHata('Tarif bulunamadı.');
      setTarif(sonuc);
    } catch {
      setHata('Tarif yüklenemedi. İnternet bağlantını kontrol et.');
    } finally {
      setYukleniyor(false);
    }
  }, [ozelTarifler, tarifId]);

  useEffect(() => {
    tarifiYukle();
  }, [tarifiYukle]);

  if (yukleniyor) return <Yukleniyor />;
  if (hata || !tarif) return <HataMesaji mesaj={hata} tekrarDene={tarifiYukle} />;

  const eksikMalzemeler = tarif.malzemeler.filter((m) => !malzemeEvdeVarMi(m, kiler));
  const favoriMi = favoriTarifIds.includes(tarif.id);
  const cevirili = cevriliGoster && turkce !== null;
  const gorunenAd = cevirili ? turkce.ad : tarif.ad;
  const gorunenMalzemeler = cevirili ? turkce.malzemeler : tarif.malzemeler;
  const adimlar = cevirili ? turkce.adimlar : adimlaraBol(tarif.yapilis);
  const yuzde = eslesmeYuzdesi(tarif.malzemeler, kiler);

  function eksikleriSepeteEkle() {
    const eklenen = eksikleriAlisveriseAktar(eksikMalzemeler.map((m) => malzemeTr(m) ?? m));
    setListeyeEklendi(true);
    Alert.alert(
      'Alışveriş listesi',
      eklenen > 0
        ? `${eklenen} eksik malzeme listene eklendi.`
        : 'Eksik malzemeler zaten listende duruyor.'
    );
  }

  async function tarifiPaylas() {
    if (!tarif) return;
    const mesaj = `${gorunenAd}\n\nMalzemeler:\n${gorunenMalzemeler.map((m) => `- ${m}`).join('\n')}\n\nNePişirsem ile paylaşıldı`;
    await Share.share({ message: mesaj });
  }

  function pisirdim() {
    if (!tarif) return;
    const kullanilanlar = kullanilanKilerOgeleri(tarif.malzemeler, kiler);
    if (kullanilanlar.length === 0) {
      Alert.alert('Kilerinde bu tarifle eşleşen malzeme yok.');
      return;
    }
    Alert.alert(
      'Afiyet olsun!',
      `Bu malzemeler kilerinden düşülsün mü?\n\n${kullanilanlar.map((m) => `• ${m.ad}`).join('\n')}`,
      [
        { text: 'Hayır', style: 'cancel' },
        {
          text: 'Düş',
          onPress: async () => {
            try {
              await Promise.all(kullanilanlar.map((m) => malzemeSil(m.id)));
              setKiler((onceki) => onceki.filter((m) => !kullanilanlar.some((k) => k.id === m.id)));
            } catch {
              Alert.alert('Kilerin güncellenemedi, tekrar dene.');
            }
          },
        },
      ]
    );
  }

  return (
    <ScrollView style={{ backgroundColor: renkler.arkaPlan }} contentContainerStyle={styles.icerik}>
      <View>
        <Image source={{ uri: tarif.gorselUrl }} style={[styles.gorsel, { backgroundColor: renkler.kenarlik }]} />
        <View style={styles.muhurKonumu}>
          <Muhur yuzde={yuzde} boyut={68} />
        </View>
      </View>

      <Text style={[styles.baslik, { color: renkler.yazi }]}>{gorunenAd}</Text>
      <Text style={[styles.altYazi, { color: renkler.soluk }]}>
        {tarif.kategori}
        {tarif.bolge !== 'Diğer' ? ` · ${bolgeAdi(tarif.bolge)}` : ''}
      </Text>
      {!ozelMi ? (
        <Pressable onPress={() => setCevriliGoster((g) => !g)} disabled={turkce === null}>
          <Text style={[styles.cevirNotu, { color: renkler.ikincil }]}>
            {turkce === null
              ? 'Türkçeye çevriliyor...'
              : cevriliGoster
                ? 'Türkçe çeviri · Orijinali göster'
                : 'Orijinal metin · Türkçeyi göster'}
          </Text>
        </Pressable>
      ) : null}

      <View style={styles.eylemler}>
        <Pressable
          onPress={() => favoriDegistir(tarif.id)}
          style={[styles.eylem, { borderColor: renkler.kenarlik, backgroundColor: renkler.kart }]}
        >
          <Ionicons name={favoriMi ? 'heart' : 'heart-outline'} size={20} color={renkler.anaRenk} />
          <Text style={[styles.eylemYazi, { color: renkler.yazi }]}>{favoriMi ? 'Favoride' : 'Favorile'}</Text>
        </Pressable>
        <Pressable
          onPress={tarifiPaylas}
          style={[styles.eylem, { borderColor: renkler.kenarlik, backgroundColor: renkler.kart }]}
        >
          <Ionicons name="share-outline" size={20} color={renkler.ikincil} />
          <Text style={[styles.eylemYazi, { color: renkler.yazi }]}>Paylaş</Text>
        </Pressable>
        <Pressable
          onPress={() => setGunSecimiAcik(true)}
          style={[styles.eylem, { borderColor: renkler.kenarlik, backgroundColor: renkler.kart }]}
        >
          <Ionicons name="calendar-outline" size={20} color={renkler.uyari} />
          <Text style={[styles.eylemYazi, { color: renkler.yazi }]}>Plana ekle</Text>
        </Pressable>
      </View>

      <Text style={[styles.bolumBasligi, { color: renkler.yazi }]}>Malzemeler</Text>
      <View style={[styles.kutu, { backgroundColor: renkler.kart, borderColor: renkler.kenarlik }, GOLGE]}>
        {tarif.malzemeler.map((ozgunMalzeme, sira) => {
          const malzeme = gorunenMalzemeler[sira] ?? ozgunMalzeme;
          const evdeVar = malzemeEvdeVarMi(ozgunMalzeme, kiler);
          return (
            <View
              key={`${malzeme}-${sira}`}
              style={[styles.malzeme, sira > 0 && { borderTopColor: renkler.kenarlik, borderTopWidth: 1 }]}
            >
              <Ionicons
                name={evdeVar ? 'checkmark-circle' : 'ellipse-outline'}
                size={22}
                color={evdeVar ? renkler.basari : renkler.soluk}
              />
              <Text style={[styles.malzemeYazi, { color: evdeVar ? renkler.yazi : renkler.soluk }]}>{malzeme}</Text>
            </View>
          );
        })}
      </View>

      {eksikMalzemeler.length > 0 ? (
        <View style={styles.butonAlani}>
          <Buton
            baslik={listeyeEklendi ? 'Listeye eklendi' : `Eksik ${eksikMalzemeler.length} malzemeyi listeme ekle`}
            onPress={eksikleriSepeteEkle}
          />
        </View>
      ) : null}

      <Text style={[styles.bolumBasligi, { color: renkler.yazi }]}>Yapılışı</Text>
      <AdimListesi adimlar={adimlar} />

      <View style={styles.butonAlani}>
        <Buton baslik="Pişirdim, kilerden düş" onPress={pisirdim} />
      </View>
      <GunSecimi
        gorunur={gunSecimiAcik}
        plan={haftalikPlan}
        onSec={(gun) => {
          planaEkle(gun, tarif);
          setGunSecimiAcik(false);
        }}
        onVazgec={() => setGunSecimiAcik(false)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  icerik: {
    padding: BOSLUKLAR.orta,
    paddingBottom: BOSLUKLAR.buyuk * 2,
  },
  gorsel: {
    width: '100%',
    height: 240,
    borderRadius: KOSE_YARICAPI + 6,
  },
  muhurKonumu: {
    position: 'absolute',
    right: 12,
    bottom: -20,
  },
  baslik: {
    fontFamily: YAZI_TIPLERI.baslik,
    fontSize: YAZI_BOYUTLARI.buyukBaslik - 4,
    marginTop: BOSLUKLAR.buyuk,
    paddingRight: 70,
  },
  altYazi: {
    fontSize: YAZI_BOYUTLARI.normal,
    marginTop: 4,
  },
  cevirNotu: {
    fontSize: YAZI_BOYUTLARI.kucuk + 1,
    fontWeight: '600',
    marginTop: BOSLUKLAR.kucuk,
  },
  eylemler: {
    flexDirection: 'row',
    gap: BOSLUKLAR.kucuk,
    marginTop: BOSLUKLAR.orta,
  },
  eylem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderRadius: TAM_YUVARLAK,
    paddingHorizontal: BOSLUKLAR.orta,
    paddingVertical: 10,
  },
  eylemYazi: {
    fontSize: YAZI_BOYUTLARI.kucuk + 1,
    fontWeight: '600',
  },
  bolumBasligi: {
    fontFamily: YAZI_TIPLERI.altBaslik,
    fontSize: YAZI_BOYUTLARI.baslik - 2,
    marginTop: BOSLUKLAR.buyuk,
    marginBottom: BOSLUKLAR.kucuk + 2,
  },
  kutu: {
    borderWidth: 1,
    borderRadius: KOSE_YARICAPI + 4,
    paddingHorizontal: BOSLUKLAR.orta,
  },
  malzeme: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: BOSLUKLAR.kucuk + 2,
    paddingVertical: 12,
  },
  malzemeYazi: {
    flex: 1,
    fontSize: YAZI_BOYUTLARI.normal,
  },
  butonAlani: {
    marginTop: BOSLUKLAR.orta,
  },
});
