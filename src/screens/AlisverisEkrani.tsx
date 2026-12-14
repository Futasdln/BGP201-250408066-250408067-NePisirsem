import { useState } from 'react';
import {
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Alert } from 'react-native';
import BosDurum from '../components/BosDurum';
import Buton from '../components/Buton';
import FormGirdisi from '../components/FormGirdisi';
import { BOSLUKLAR, KOSE_YARICAPI, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { useUygulama } from '../context/UygulamaContext';
import { malzemeEkle } from '../services/kiler';
import { alisverisFormunuDogrula, hataVarMi } from '../utils/validation';

export default function AlisverisEkrani() {
  const { renkler } = useTheme();
  const {
    alisverisListesi,
    alisverisEkle,
    alisverisDurumDegistir,
    alisverisSil,
    tamamlananlariTemizle,
  } = useUygulama();

  const [yeniUrun, setYeniUrun] = useState('');
  const [hataMesaji, setHataMesaji] = useState<string | undefined>(undefined);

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

  const kalanSayisi = alisverisListesi.filter((oge) => !oge.alindiMi).length;
  const tamamlananSayisi = alisverisListesi.length - kalanSayisi;
  const [aktariliyor, setAktariliyor] = useState(false);

  const alinanlariKilereAktar = async () => {
    const alinanlar = alisverisListesi.filter((oge) => oge.alindiMi);
    if (alinanlar.length === 0 || aktariliyor) {
      return;
    }

    setAktariliyor(true);
    try {
      await Promise.all(
        alinanlar.map((oge) => malzemeEkle({ ad: oge.ad, miktar: '1 Adet' }))
      );
      tamamlananlariTemizle();
      Alert.alert(
        'Kilere Aktarıldı',
        `${alinanlar.length} malzeme kilerinize eklendi. Tarif eşleşmeleriniz güncellendi.`
      );
    } catch {
      Alert.alert('Hata', 'Malzemeler kilere aktarılırken bir sorun oluştu.');
    } finally {
      setAktariliyor(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.kapsayici, { backgroundColor: renkler.arkaPlan }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <FlatList
        data={alisverisListesi}
        keyExtractor={(oge) => oge.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.liste}
        ListHeaderComponent={
          <View style={styles.ustBlok}>
            <View
              style={[
                styles.ekleKarti,
                { backgroundColor: renkler.kart, borderColor: renkler.kenarlik },
              ]}
            >
              <FormGirdisi
                etiket="Alışveriş Listeme Ekle 🛒"
                placeholder="Örn: Süt, Domates, Zeytinyağı"
                value={yeniUrun}
                onChangeText={(metin) => {
                  setYeniUrun(metin);
                  if (hataMesaji) setHataMesaji(undefined);
                }}
                returnKeyType="done"
                onSubmitEditing={urunEkle}
                hata={hataMesaji}
              />
              <Buton baslik="+ Listeye Ekle" onPress={urunEkle} />
            </View>

            <View style={styles.ozetSatiri}>
              <Text style={[styles.ozetYazi, { color: renkler.soluk }]}>
                ALINACAKLAR ({kalanSayisi} / {alisverisListesi.length})
              </Text>
              <Pressable onPress={tamamlananlariTemizle}>
                <Text style={[styles.temizleYazi, { color: renkler.anaRenk }]}>
                  Tamamlananları Sil
                </Text>
              </Pressable>
            </View>
            {tamamlananSayisi > 0 ? (
              <Buton
                baslik={`Alınanları Kilere Aktar (${tamamlananSayisi})`}
                onPress={alinanlariKilereAktar}
                yukleniyor={aktariliyor}
              />
            ) : null}
          </View>
        }
        renderItem={({ item }) => (
          <View
            style={[
              styles.satir,
              { backgroundColor: renkler.kart, borderColor: renkler.kenarlik },
            ]}
          >
            <Pressable
              onPress={() => alisverisDurumDegistir(item.id)}
              style={[
                styles.onayKutusu,
                {
                  borderColor: item.alindiMi ? renkler.basari : renkler.kenarlik,
                  backgroundColor: item.alindiMi ? renkler.basari : 'transparent',
                },
              ]}
            >
              {item.alindiMi ? <Text style={styles.tik}>✓</Text> : null}
            </Pressable>

            <Text
              style={[
                styles.urunAdi,
                { color: item.alindiMi ? renkler.soluk : renkler.yazi },
                item.alindiMi ? styles.ustuCizili : null,
              ]}
            >
              {item.ad}
            </Text>

            <Pressable onPress={() => alisverisSil(item.id)} style={styles.silButonu}>
              <Text style={[styles.silYazi, { color: renkler.hata }]}>Sil</Text>
            </Pressable>
          </View>
        )}
        ListEmptyComponent={
          <BosDurum
            simge="🎉"
            baslik="Alışveriş listen tertemiz"
            aciklama="Tarif detaylarından eksik malzemeleri ekleyebilir veya yukarıdan yeni ürün yazabilirsin."
          />
        }
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
  },
  liste: {
    padding: BOSLUKLAR.orta,
  },
  ustBlok: {
    marginBottom: BOSLUKLAR.orta,
  },
  ekleKarti: {
    borderWidth: 1,
    borderRadius: KOSE_YARICAPI,
    padding: BOSLUKLAR.orta,
  },
  ozetSatiri: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: BOSLUKLAR.orta,
  },
  ozetYazi: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    fontWeight: 'bold',
  },
  temizleYazi: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    fontWeight: 'bold',
  },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: KOSE_YARICAPI,
    padding: BOSLUKLAR.orta,
    marginBottom: BOSLUKLAR.kucuk,
  },
  onayKutusu: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: BOSLUKLAR.orta,
  },
  tik: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },
  urunAdi: {
    flex: 1,
    fontSize: YAZI_BOYUTLARI.normal,
    fontWeight: '600',
  },
  ustuCizili: {
    textDecorationLine: 'line-through',
  },
  silButonu: {
    paddingHorizontal: BOSLUKLAR.kucuk,
    paddingVertical: 4,
  },
  silYazi: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    fontWeight: 'bold',
  },
});
