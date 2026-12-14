import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useState } from 'react';
import { Alert, Pressable, SectionList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BosDurum from '../components/BosDurum';
import Buton from '../components/Buton';
import HataMesaji from '../components/HataMesaji';
import MalzemeSatiri from '../components/MalzemeSatiri';
import Yukleniyor from '../components/Yukleniyor';
import { BOSLUKLAR, TAM_YUVARLAK, YAZI_BOYUTLARI, YAZI_TIPLERI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../hooks/useAuth';
import { StackParametreleri } from '../navigation/types';
import { sktBildirimleriniPlanla } from '../services/bildirim';
import { malzemeleriGetir, malzemeSil } from '../services/kiler';
import { Malzeme } from '../types';
import { kileriGrupla } from '../utils/kilerGruplari';
import { kalanGun } from '../utils/tarih';

export default function KilerEkrani() {
  const navigation = useNavigation<NativeStackNavigationProp<StackParametreleri>>();
  const { renkler } = useTheme();
  const { kullanici } = useAuth();
  const ustBosluk = useSafeAreaInsets().top;
  const [malzemeler, setMalzemeler] = useState<Malzeme[]>([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState('');

  const kileriYukle = useCallback(async () => {
    try {
      const liste = await malzemeleriGetir();
      setMalzemeler(liste);
      setHata('');
      sktBildirimleriniPlanla(liste).catch(() => undefined);
    } catch {
      setHata('Kiler yüklenemedi.');
    } finally {
      setYukleniyor(false);
    }
  }, []);

  // Ekleme ekranından dönünce veya giriş/çıkış yapılınca liste yeniden yüklenir
  useFocusEffect(
    useCallback(() => {
      kileriYukle();
    }, [kileriYukle, kullanici])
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

  if (!kullanici) {
    return (
      <View style={[styles.kapsayici, styles.ortala, { backgroundColor: renkler.arkaPlan }]}>
        <BosDurum
          simge="lock-closed-outline"
          baslik="Kilerin için giriş yap"
          aciklama="Malzemelerini kaydetmek ve tariflerle eşleştirmek için hesabınla giriş yapmalısın."
        />
        <View style={styles.girisButonu}>
          <Buton baslik="Giriş Yap" onPress={() => navigation.navigate('Giris')} />
        </View>
      </View>
    );
  }
  if (yukleniyor) return <Yukleniyor />;
  if (hata) return <HataMesaji mesaj={hata} tekrarDene={kileriYukle} />;

  const yakindaBitenler = malzemeler.filter(
    (m) => m.sonKullanmaTarihi && kalanGun(m.sonKullanmaTarihi) <= 3
  ).length;

  return (
    <View style={[styles.kapsayici, { backgroundColor: renkler.arkaPlan }]}>
      <SectionList
        sections={kileriGrupla(malzemeler)}
        keyExtractor={(malzeme) => malzeme.id}
        contentContainerStyle={[styles.liste, { paddingTop: ustBosluk + BOSLUKLAR.orta }]}
        stickySectionHeadersEnabled={false}
        ListHeaderComponent={
          <View style={styles.ustBlok}>
            <Text style={[styles.baslik, { color: renkler.yazi }]}>Kilerim</Text>
            <Text style={[styles.altBaslik, { color: renkler.soluk }]}>
              {malzemeler.length} malzeme
              {yakindaBitenler > 0 ? ` · ${yakindaBitenler} tanesi yakında bitiyor` : ''}
            </Text>
          </View>
        }
        renderSectionHeader={({ section }) => (
          <Text style={[styles.bolum, { color: renkler.anaRenk }]}>{section.baslik.toLocaleUpperCase('tr-TR')}</Text>
        )}
        renderItem={({ item }) => (
          <MalzemeSatiri
            malzeme={item}
            onDuzenle={() => navigation.navigate('MalzemeEkle', { malzeme: item })}
            onSil={() => silmeyiSor(item)}
          />
        )}
        ListEmptyComponent={
          <BosDurum
            simge="snow-outline"
            baslik="Kilerin boş"
            aciklama="Evdeki malzemeleri ekle, uygulama son kullanma tarihlerini senin yerine takip etsin."
          />
        }
      />
      <Pressable
        onPress={() => navigation.navigate('MalzemeEkle')}
        style={[styles.ekleButonu, { backgroundColor: renkler.anaRenk }]}
      >
        <Ionicons name="add" size={22} color={renkler.beyaz} />
        <Text style={[styles.ekleYazi, { color: renkler.beyaz }]}>Malzeme ekle</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
  },
  ortala: {
    justifyContent: 'center',
  },
  girisButonu: {
    padding: BOSLUKLAR.orta,
  },
  liste: {
    padding: BOSLUKLAR.orta + 4,
    paddingBottom: 100,
  },
  ustBlok: {
    marginBottom: BOSLUKLAR.orta,
  },
  baslik: {
    fontFamily: YAZI_TIPLERI.baslik,
    fontSize: YAZI_BOYUTLARI.buyukBaslik + 8,
  },
  altBaslik: {
    fontSize: YAZI_BOYUTLARI.normal - 1,
    marginTop: 4,
  },
  bolum: {
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginTop: BOSLUKLAR.orta,
    marginBottom: BOSLUKLAR.kucuk + 2,
  },
  ekleButonu: {
    position: 'absolute',
    right: BOSLUKLAR.orta + 4,
    bottom: BOSLUKLAR.orta + 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: TAM_YUVARLAK,
    paddingVertical: 14,
    paddingHorizontal: BOSLUKLAR.orta + 4,
    shadowColor: '#5A3A1A',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },
  ekleYazi: {
    fontSize: YAZI_BOYUTLARI.normal,
    fontWeight: 'bold',
  },
});
