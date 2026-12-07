import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useEffect, useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Buton from '../components/Buton';
import HataMesaji from '../components/HataMesaji';
import Yukleniyor from '../components/Yukleniyor';
import { BOSLUKLAR, KOSE_YARICAPI, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { useUygulama } from '../context/UygulamaContext';
import { StackParametreleri } from '../navigation/types';
import { malzemeleriGetir } from '../services/kiler';
import { tarifGetir } from '../services/tarifler';
import { Malzeme, Tarif } from '../types';
import { malzemeEvdeVarMi } from '../utils/eslesme';

type Props = NativeStackScreenProps<StackParametreleri, 'TarifDetay'>;

export default function TarifDetayEkrani({ route }: Props) {
  const { tarifId } = route.params;
  const { renkler } = useTheme();
  const { ozelTarifler, favoriTarifIds, favoriDegistir, eksikleriAlisveriseAktar } = useUygulama();

  const [tarif, setTarif] = useState<Tarif | null>(null);
  const [kiler, setKiler] = useState<Malzeme[]>([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState('');
  const [listeyeEklendi, setListeyeEklendi] = useState(false);

  const tarifiYukle = useCallback(async () => {
    try {
      setYukleniyor(true);
      setHata('');
      const [kilerListesi, ozelBulunan] = await Promise.all([
        malzemeleriGetir().catch(() => [] as Malzeme[]),
        Promise.resolve(ozelTarifler.find((t) => t.id === tarifId) ?? null),
      ]);
      setKiler(kilerListesi);

      if (ozelBulunan) {
        setTarif(ozelBulunan);
        return;
      }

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
  }, [ozelTarifler, tarifId]);

  useEffect(() => {
    tarifiYukle();
  }, [tarifiYukle]);

  if (yukleniyor) {
    return <Yukleniyor />;
  }

  if (hata || !tarif) {
    return <HataMesaji mesaj={hata} tekrarDene={tarifiYukle} />;
  }

  const eksikMalzemeler = tarif.malzemeler.filter((m) => !malzemeEvdeVarMi(m, kiler));
  const favoriMi = favoriTarifIds.includes(tarif.id);

  function eksikleriSepeteEkle() {
    const eklenenSayisi = eksikleriAlisveriseAktar(eksikMalzemeler);
    setListeyeEklendi(true);
    Alert.alert(
      'Alışveriş Listesi 🛒',
      eklenenSayisi > 0
        ? `${eklenenSayisi} adet eksik malzeme alışveriş listene eklendi.`
        : 'Eksik malzemeler zaten alışveriş listende bulunuyor.'
    );
  }

  return (
    <ScrollView
      style={[styles.kapsayici, { backgroundColor: renkler.arkaPlan }]}
      contentContainerStyle={styles.icerik}
    >
      <Image source={{ uri: tarif.gorselUrl }} style={styles.gorsel} />

      <View style={styles.baslikSatiri}>
        <Text style={[styles.baslik, { color: renkler.yazi }]}>{tarif.ad}</Text>
        <Pressable
          onPress={() => favoriDegistir(tarif.id)}
          style={[
            styles.favoriButon,
            {
              borderColor: favoriMi ? renkler.ikincil : renkler.anaRenk,
              backgroundColor: favoriMi ? renkler.ikincil : 'transparent',
            },
          ]}
        >
          <Text
            style={[
              styles.favoriYazi,
              { color: favoriMi ? renkler.beyaz : renkler.anaRenk },
            ]}
          >
            {favoriMi ? '★ Favori' : '☆ Favorile'}
          </Text>
        </Pressable>
      </View>

      <Text style={[styles.kategori, { color: renkler.soluk }]}>{tarif.kategori}</Text>

      <Text style={[styles.altBaslik, { color: renkler.anaRenk }]}>
        Malzemeler ({tarif.malzemeler.length})
      </Text>
      {tarif.malzemeler.map((malzeme, sira) => {
        const evdeVar = malzemeEvdeVarMi(malzeme, kiler);
        return (
          <View
            key={`${malzeme}-${sira}`}
            style={[styles.malzemeSatiri, { borderBottomColor: renkler.kenarlik }]}
          >
            <Text style={[styles.metin, { color: renkler.yazi, flex: 1 }]}>• {malzeme}</Text>
            <View
              style={[
                styles.durumRozeti,
                {
                  backgroundColor: evdeVar ? `${renkler.basari}20` : `${renkler.uyari}20`,
                },
              ]}
            >
              <Text
                style={[
                  styles.durumYazi,
                  { color: evdeVar ? renkler.basari : renkler.uyari },
                ]}
              >
                {evdeVar ? '✓ Evde Var' : '✕ Eksik'}
              </Text>
            </View>
          </View>
        );
      })}

      {eksikMalzemeler.length > 0 ? (
        <View style={styles.sepetButonAlani}>
          <Buton
            baslik={
              listeyeEklendi
                ? '✓ Alışveriş Listesine Eklendi'
                : `Eksikleri Alışveriş Listeme Ekle (${eksikMalzemeler.length}) 🛒`
            }
            onPress={eksikleriSepeteEkle}
          />
        </View>
      ) : null}

      <Text style={[styles.altBaslik, { color: renkler.anaRenk }]}>Yapılışı</Text>
      <Text style={[styles.metin, { color: renkler.yazi }]}>{tarif.yapilis}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
  },
  icerik: {
    padding: BOSLUKLAR.orta,
    paddingBottom: BOSLUKLAR.buyuk * 2,
  },
  gorsel: {
    width: '100%',
    height: 220,
    borderRadius: KOSE_YARICAPI,
  },
  baslikSatiri: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: BOSLUKLAR.orta,
    gap: BOSLUKLAR.kucuk,
  },
  baslik: {
    flex: 1,
    fontSize: YAZI_BOYUTLARI.baslik,
    fontWeight: 'bold',
  },
  favoriButon: {
    borderWidth: 1.5,
    borderRadius: KOSE_YARICAPI,
    paddingHorizontal: BOSLUKLAR.kucuk + 4,
    paddingVertical: 6,
  },
  favoriYazi: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    fontWeight: 'bold',
  },
  kategori: {
    fontSize: YAZI_BOYUTLARI.normal,
    marginTop: 4,
  },
  altBaslik: {
    fontSize: YAZI_BOYUTLARI.normal,
    fontWeight: 'bold',
    marginTop: BOSLUKLAR.buyuk,
    marginBottom: BOSLUKLAR.kucuk,
  },
  malzemeSatiri: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    paddingVertical: BOSLUKLAR.kucuk,
    gap: BOSLUKLAR.kucuk,
  },
  durumRozeti: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  durumYazi: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    fontWeight: 'bold',
  },
  sepetButonAlani: {
    marginTop: BOSLUKLAR.orta,
  },
  metin: {
    fontSize: YAZI_BOYUTLARI.normal,
    lineHeight: 24,
  },
});
