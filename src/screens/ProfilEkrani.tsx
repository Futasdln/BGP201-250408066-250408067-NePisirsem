import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Buton from '../components/Buton';
import {
  BOSLUKLAR,
  GOLGE,
  KOSE_YARICAPI,
  TAM_YUVARLAK,
  YAZI_BOYUTLARI,
  YAZI_TIPLERI,
} from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { useUygulama } from '../context/UygulamaContext';
import { useAuth } from '../hooks/useAuth';
import { StackParametreleri } from '../navigation/types';

type Kisayol = {
  simge: keyof typeof Ionicons.glyphMap;
  baslik: string;
  aciklama: string;
  onPress: () => void;
};

export default function ProfilEkrani() {
  const navigation = useNavigation<NativeStackNavigationProp<StackParametreleri>>();
  const { kullanici, cikisYap } = useAuth();
  const { koyuMod, renkler, temayiDegistir } = useTheme();
  const { favoriTarifIds, alisverisListesi, ozelTarifler } = useUygulama();
  const ustBosluk = useSafeAreaInsets().top;

  const gorunenAd = kullanici ? kullanici.ad || kullanici.email : 'Misafir Aşçı';
  const baslangicHarfi = gorunenAd.charAt(0).toUpperCase();

  const istatistikler = [
    { sayi: favoriTarifIds.length, etiket: 'Favori' },
    { sayi: alisverisListesi.filter((oge) => !oge.alindiMi).length, etiket: 'Alınacak' },
    { sayi: ozelTarifler.length, etiket: 'Tarifim' },
  ];

  const kisayollar: Kisayol[] = [
    {
      simge: 'calendar-outline',
      baslik: 'Haftalık planım',
      aciklama: 'Hafta boyunca ne pişireceğini planla',
      onPress: () => navigation.navigate('Plan'),
    },
    {
      simge: 'heart-outline',
      baslik: 'Favori tariflerim',
      aciklama: 'Kaydettiğin lezzetler',
      onPress: () => navigation.navigate('Favoriler'),
    },
    {
      simge: 'create-outline',
      baslik: 'Kendi tarifimi ekle',
      aciklama: 'Aile tariflerini deftere yaz',
      onPress: () => navigation.navigate('TarifEkle'),
    },
  ];

  return (
    <ScrollView
      style={{ backgroundColor: renkler.arkaPlan }}
      contentContainerStyle={[styles.icerik, { paddingTop: ustBosluk + BOSLUKLAR.orta }]}
    >
      <View style={styles.ustKisim}>
        <View
          style={[styles.avatar, { borderColor: renkler.anaRenk, backgroundColor: renkler.anaRenkAcik }]}
        >
          {kullanici ? (
            <Text style={[styles.harf, { color: renkler.anaRenk }]}>{baslangicHarfi}</Text>
          ) : (
            <Ionicons name="restaurant-outline" size={34} color={renkler.anaRenk} />
          )}
        </View>
        <Text style={[styles.ad, { color: renkler.yazi }]}>{gorunenAd}</Text>
        <Text style={[styles.altYazi, { color: renkler.soluk }]}>
          {kullanici ? kullanici.email : 'Giriş yaparak kilerini ve sohbeti aç'}
        </Text>
      </View>

      <View style={[styles.istatistikKarti, GOLGE, { backgroundColor: renkler.kart }]}>
        {istatistikler.map((oge, sira) => (
          <View
            key={oge.etiket}
            style={[
              styles.istatistik,
              sira > 0 ? { borderLeftWidth: 1, borderLeftColor: renkler.kenarlik } : null,
            ]}
          >
            <Text style={[styles.sayi, { color: renkler.anaRenk }]}>{oge.sayi}</Text>
            <Text style={[styles.etiket, { color: renkler.soluk }]}>{oge.etiket}</Text>
          </View>
        ))}
      </View>

      <View style={[styles.liste, { backgroundColor: renkler.kart, borderColor: renkler.kenarlik }]}>
        {kisayollar.map((kisayol, sira) => (
          <Pressable
            key={kisayol.baslik}
            onPress={kisayol.onPress}
            style={[
              styles.satir,
              sira > 0 ? { borderTopWidth: 1, borderTopColor: renkler.kenarlik } : null,
            ]}
          >
            <View style={[styles.simgeKutusu, { backgroundColor: renkler.ikincilAcik }]}>
              <Ionicons name={kisayol.simge} size={22} color={renkler.ikincil} />
            </View>
            <View style={styles.satirMetni}>
              <Text style={[styles.satirBaslik, { color: renkler.yazi }]}>{kisayol.baslik}</Text>
              <Text style={[styles.satirAciklama, { color: renkler.soluk }]}>{kisayol.aciklama}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={renkler.soluk} />
          </Pressable>
        ))}
      </View>

      <Text style={[styles.bolumBasligi, { color: renkler.yazi }]}>Görünüm</Text>
      <View style={[styles.secici, { backgroundColor: renkler.girdiArkaPlan }]}>
        {[
          { ad: 'Gündüz', simge: 'sunny' as const, koyu: false },
          { ad: 'Gece', simge: 'moon' as const, koyu: true },
        ].map((secenek) => {
          const secili = koyuMod === secenek.koyu;
          return (
            <Pressable
              key={secenek.ad}
              onPress={() => {
                if (!secili) temayiDegistir();
              }}
              style={[styles.secenek, secili ? { backgroundColor: renkler.anaRenk } : null]}
            >
              <Ionicons
                name={secenek.simge}
                size={16}
                color={secili ? renkler.beyaz : renkler.soluk}
              />
              <Text style={[styles.secenekYazi, { color: secili ? renkler.beyaz : renkler.soluk }]}>
                {secenek.ad}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.hesapAlani}>
        {kullanici ? (
          <Pressable
            onPress={cikisYap}
            style={[styles.cikisButonu, { borderColor: renkler.hata }]}
          >
            <Text style={[styles.cikisYazi, { color: renkler.hata }]}>Çıkış Yap</Text>
          </Pressable>
        ) : (
          <>
            <Buton baslik="Giriş Yap" onPress={() => navigation.navigate('Giris')} />
            <Pressable onPress={() => navigation.navigate('Kayit')} hitSlop={8}>
              <Text style={[styles.kayitBaglantisi, { color: renkler.anaRenk }]}>
                Hesabın yok mu? Kayıt ol
              </Text>
            </Pressable>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  icerik: {
    padding: BOSLUKLAR.orta + 4,
    paddingBottom: BOSLUKLAR.buyuk * 2,
  },
  ustKisim: {
    alignItems: 'center',
    marginBottom: BOSLUKLAR.buyuk,
  },
  avatar: {
    width: 92,
    height: 92,
    borderRadius: TAM_YUVARLAK,
    borderWidth: 2,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  harf: {
    fontFamily: YAZI_TIPLERI.baslik,
    fontSize: 40,
  },
  ad: {
    fontFamily: YAZI_TIPLERI.baslik,
    fontSize: YAZI_BOYUTLARI.baslik + 2,
    marginTop: BOSLUKLAR.orta,
  },
  altYazi: {
    fontSize: YAZI_BOYUTLARI.normal - 1,
    marginTop: 4,
  },
  istatistikKarti: {
    flexDirection: 'row',
    borderRadius: 22,
    paddingVertical: BOSLUKLAR.orta + 2,
    marginBottom: BOSLUKLAR.orta + 4,
  },
  istatistik: {
    flex: 1,
    alignItems: 'center',
  },
  sayi: {
    fontFamily: YAZI_TIPLERI.baslik,
    fontSize: YAZI_BOYUTLARI.buyukBaslik,
  },
  etiket: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  liste: {
    borderWidth: 1,
    borderRadius: KOSE_YARICAPI + 6,
    overflow: 'hidden',
  },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: BOSLUKLAR.orta - 2,
    padding: BOSLUKLAR.orta,
  },
  simgeKutusu: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  satirMetni: {
    flex: 1,
  },
  satirBaslik: {
    fontSize: YAZI_BOYUTLARI.normal,
    fontWeight: '600',
  },
  satirAciklama: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    marginTop: 2,
  },
  bolumBasligi: {
    fontFamily: YAZI_TIPLERI.altBaslik,
    fontSize: YAZI_BOYUTLARI.altBaslik + 2,
    marginTop: BOSLUKLAR.buyuk,
    marginBottom: BOSLUKLAR.kucuk + 2,
  },
  secici: {
    flexDirection: 'row',
    borderRadius: TAM_YUVARLAK,
    padding: 4,
  },
  secenek: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: TAM_YUVARLAK,
    paddingVertical: 10,
  },
  secenekYazi: {
    fontSize: YAZI_BOYUTLARI.normal - 1,
    fontWeight: 'bold',
  },
  hesapAlani: {
    marginTop: BOSLUKLAR.buyuk,
    gap: BOSLUKLAR.orta,
  },
  kayitBaglantisi: {
    textAlign: 'center',
    fontSize: YAZI_BOYUTLARI.normal - 1,
    fontWeight: '600',
  },
  cikisButonu: {
    borderWidth: 1.5,
    borderRadius: KOSE_YARICAPI,
    padding: BOSLUKLAR.orta,
    alignItems: 'center',
  },
  cikisYazi: {
    fontSize: YAZI_BOYUTLARI.normal,
    fontWeight: 'bold',
  },
});
