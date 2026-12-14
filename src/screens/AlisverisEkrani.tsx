import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BosDurum from '../components/BosDurum';
import KilereEkleSecimi from '../components/KilereEkleSecimi';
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
import { malzemeEkle } from '../services/kiler';
import { AlisverisOgesi } from '../types';
import { gunSonrasi } from '../utils/tarih';
import { alisverisFormunuDogrula, hataVarMi } from '../utils/validation';

export default function AlisverisEkrani() {
  const { renkler } = useTheme();
  const { kullanici } = useAuth();
  const ustBosluk = useSafeAreaInsets().top;
  const {
    alisverisListesi,
    hata,
    alisverisEkle,
    alisverisDurumDegistir,
    alisverisSil,
    tamamlananlariTemizle,
  } = useUygulama();

  const [yeniUrun, setYeniUrun] = useState('');
  const [hataMesaji, setHataMesaji] = useState<string | undefined>(undefined);
  const [kilereEklenecek, setKilereEklenecek] = useState<string | null>(null);
  const [ekleniyor, setEkleniyor] = useState(false);
  const [bilgi, setBilgi] = useState('');

  function urunEkle() {
    Keyboard.dismiss();
    const hatalar = alisverisFormunuDogrula(yeniUrun);
    if (hataVarMi(hatalar)) {
      setHataMesaji(hatalar.ad);
      return;
    }
    setHataMesaji(undefined);
    alisverisEkle(yeniUrun);
    setYeniUrun('');
  }

  // Ürün "alındı" yapılınca giriş yapmış kullanıcıya kilere eklemek isteyip istemediği sorulur
  function durumuDegistir(oge: AlisverisOgesi) {
    alisverisDurumDegistir(oge.id);
    setBilgi('');
    if (!oge.alindiMi && kullanici) setKilereEklenecek(oge.ad);
  }

  async function kilereEkle(miktar: string, gun: number) {
    if (!kilereEklenecek) return;
    setEkleniyor(true);
    try {
      await malzemeEkle({ ad: kilereEklenecek, miktar, sonKullanmaTarihi: gunSonrasi(gun) });
      setBilgi(`${kilereEklenecek} kilere eklendi, ${gun} gün sonra bitecek.`);
    } catch {
      setBilgi('Kilere eklenemedi, tekrar dene.');
    }
    setEkleniyor(false);
    setKilereEklenecek(null);
  }

  const kalanSayisi = alisverisListesi.filter((oge) => !oge.alindiMi).length;

  return (
    <KeyboardAvoidingView
      style={[styles.kapsayici, { backgroundColor: renkler.arkaPlan }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <FlatList
        data={alisverisListesi}
        keyExtractor={(oge) => oge.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.liste, { paddingTop: ustBosluk + BOSLUKLAR.orta }]}
        ListHeaderComponent={
          <View style={styles.ustBlok}>
            <Text style={[styles.baslik, { color: renkler.yazi }]}>Alışveriş{'\n'}listem</Text>
            <Text style={[styles.altBaslik, { color: renkler.soluk }]}>
              {kalanSayisi > 0 ? `${kalanSayisi} ürün alınacak` : 'Alınacak ürün yok'}
            </Text>

            <View
              style={[
                styles.ekleSatiri,
                { backgroundColor: renkler.kart, borderColor: hataMesaji ? renkler.hata : renkler.kenarlik },
              ]}
            >
              <TextInput
                style={[styles.girdi, { color: renkler.yazi }]}
                placeholder="Süt, domates, zeytinyağı..."
                placeholderTextColor={renkler.soluk}
                value={yeniUrun}
                onChangeText={(metin) => {
                  setYeniUrun(metin);
                  if (hataMesaji) setHataMesaji(undefined);
                }}
                returnKeyType="done"
                onSubmitEditing={urunEkle}
              />
              <Pressable onPress={urunEkle} style={[styles.ekleButonu, { backgroundColor: renkler.anaRenk }]}>
                <Ionicons name="add" size={24} color={renkler.beyaz} />
              </Pressable>
            </View>
            {hataMesaji ? <Text style={[styles.mesaj, { color: renkler.hata }]}>{hataMesaji}</Text> : null}
            {hata ? <Text style={[styles.mesaj, { color: renkler.hata }]}>{hata}</Text> : null}
            {bilgi ? <Text style={[styles.mesaj, { color: renkler.basari }]}>{bilgi}</Text> : null}

            {alisverisListesi.some((oge) => oge.alindiMi) ? (
              <Pressable onPress={tamamlananlariTemizle} style={styles.temizle}>
                <Text style={[styles.temizleYazi, { color: renkler.anaRenk }]}>Alınanları listeden sil</Text>
              </Pressable>
            ) : null}
          </View>
        }
        renderItem={({ item }) => (
          <View
            style={[
              styles.satir,
              GOLGE,
              { backgroundColor: renkler.kart, borderColor: renkler.kenarlik, opacity: item.alindiMi ? 0.6 : 1 },
            ]}
          >
            <Pressable
              onPress={() => durumuDegistir(item)}
              style={[
                styles.onayKutusu,
                {
                  borderColor: item.alindiMi ? renkler.basari : renkler.kenarlik,
                  backgroundColor: item.alindiMi ? renkler.basari : 'transparent',
                },
              ]}
            >
              {item.alindiMi ? <Ionicons name="checkmark" size={16} color={renkler.beyaz} /> : null}
            </Pressable>
            <Text
              style={[
                styles.urunAdi,
                { color: renkler.yazi },
                item.alindiMi ? styles.ustuCizili : null,
              ]}
            >
              {item.ad}
            </Text>
            <Pressable onPress={() => alisverisSil(item.id)} hitSlop={10}>
              <Ionicons name="trash-outline" size={20} color={renkler.soluk} />
            </Pressable>
          </View>
        )}
        ListEmptyComponent={
          <BosDurum
            simge="basket-outline"
            baslik="Sepetin boş"
            aciklama="Tarif detayından eksik malzemeleri ekleyebilir ya da yukarıdan yeni ürün yazabilirsin."
          />
        }
      />

      <KilereEkleSecimi
        key={kilereEklenecek ?? 'kapali'}
        urunAdi={kilereEklenecek}
        yukleniyor={ekleniyor}
        onEkle={kilereEkle}
        onVazgec={() => setKilereEklenecek(null)}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
  },
  liste: {
    padding: BOSLUKLAR.orta + 4,
    paddingBottom: BOSLUKLAR.buyuk * 2,
  },
  ustBlok: {
    marginBottom: BOSLUKLAR.orta,
  },
  baslik: {
    fontFamily: YAZI_TIPLERI.baslik,
    fontSize: YAZI_BOYUTLARI.buyukBaslik + 8,
    lineHeight: 44,
  },
  altBaslik: {
    fontSize: YAZI_BOYUTLARI.normal - 1,
    marginTop: 4,
    marginBottom: BOSLUKLAR.orta,
  },
  ekleSatiri: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: TAM_YUVARLAK,
    paddingLeft: BOSLUKLAR.orta + 2,
    paddingRight: 6,
    paddingVertical: 6,
  },
  girdi: {
    flex: 1,
    fontSize: YAZI_BOYUTLARI.normal,
    paddingVertical: 8,
  },
  ekleButonu: {
    width: 40,
    height: 40,
    borderRadius: TAM_YUVARLAK,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mesaj: {
    fontSize: YAZI_BOYUTLARI.kucuk + 1,
    marginTop: BOSLUKLAR.kucuk,
    marginLeft: BOSLUKLAR.kucuk,
  },
  temizle: {
    alignSelf: 'flex-end',
    marginTop: BOSLUKLAR.orta,
  },
  temizleYazi: {
    fontSize: YAZI_BOYUTLARI.kucuk + 1,
    fontWeight: 'bold',
  },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: KOSE_YARICAPI + 4,
    padding: BOSLUKLAR.orta,
    marginBottom: BOSLUKLAR.kucuk + 2,
  },
  onayKutusu: {
    width: 26,
    height: 26,
    borderRadius: TAM_YUVARLAK,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: BOSLUKLAR.orta,
  },
  urunAdi: {
    flex: 1,
    fontSize: YAZI_BOYUTLARI.normal,
    fontWeight: '600',
  },
  ustuCizili: {
    textDecorationLine: 'line-through',
  },
});
