import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useRef, useState } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInputInstance,
} from 'react-native';
import Buton from '../components/Buton';
import FormGirdisi from '../components/FormGirdisi';
import FormBasligi from '../components/FormBasligi';
import KategoriButonu from '../components/KategoriButonu';
import { kategoriAdi } from '../constants/kategoriler';
import { BOSLUKLAR } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { useUygulama } from '../context/UygulamaContext';
import { StackParametreleri } from '../navigation/types';
import { hataVarMi, TarifHatalari, tarifFormunuDogrula } from '../utils/validation';

type Props = NativeStackScreenProps<StackParametreleri, 'TarifEkle'>;

const KATEGORILER = ['Chicken', 'Beef', 'Pasta', 'Seafood', 'Vegetarian', 'Dessert'];

export default function TarifEkleEkrani({ navigation }: Props) {
  const { renkler } = useTheme();
  const { ozelTarifEkle } = useUygulama();

  const malzemelerRef = useRef<TextInputInstance>(null);
  const yapilisRef = useRef<TextInputInstance>(null);

  const [ad, setAd] = useState('');
  const [kategori, setKategori] = useState('Chicken');
  const [malzemelerMetni, setMalzemelerMetni] = useState('');
  const [yapilis, setYapilis] = useState('');
  const [hatalar, setHatalar] = useState<TarifHatalari>({});

  async function kaydet() {
    Keyboard.dismiss();
    const bulunanHatalar = tarifFormunuDogrula(ad, malzemelerMetni, yapilis);
    setHatalar(bulunanHatalar);
    if (hataVarMi(bulunanHatalar)) return;

    let yeniTarif;
    try {
      yeniTarif = await ozelTarifEkle({ ad, kategori, malzemelerMetni, yapilis });
    } catch {
      Alert.alert('Hata', 'Tarif kaydedilemedi. İnternet bağlantını kontrol et.');
      return;
    }

    Alert.alert('Tarif kaydedildi', `"${yeniTarif.ad}" tarif listene eklendi.`, [
      {
        text: 'Tarifi Gör',
        onPress: () => navigation.replace('TarifDetay', { tarifId: yeniTarif.id }),
      },
    ]);
  }

  return (
    <KeyboardAvoidingView
      style={[styles.kapsayici, { backgroundColor: renkler.arkaPlan }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.icerik} keyboardShouldPersistTaps="handled">
        <FormBasligi
          baslik="Kendi tarifini ekle"
          altYazi="Eklediğin tarifler ana sayfada ve kiler eşleşmelerinde görünür."
        />

          <FormGirdisi
            etiket="Tarif Adı"
            placeholder="Örn: Fırında Sebzeli Tavuk"
            value={ad}
            onChangeText={(metin) => {
              setAd(metin);
              if (hatalar.ad) setHatalar((onceki) => ({ ...onceki, ad: undefined }));
            }}
            returnKeyType="next"
            onSubmitEditing={() => malzemelerRef.current?.focus()}
            hata={hatalar.ad}
          />

          <Text style={[styles.kategoriEtiket, { color: renkler.soluk }]}>KATEGORİ</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.kategoriler}>
            {KATEGORILER.map((kat) => (
              <KategoriButonu
                key={kat}
                baslik={kategoriAdi(kat)}
                secili={kategori === kat}
                onPress={() => setKategori(kat)}
              />
            ))}
          </ScrollView>

          <FormGirdisi
            ref={malzemelerRef}
            etiket="Malzemeler (Virgülle ayır)"
            placeholder="Örn: tavuk göğsü, sarımsak, zeytinyağı"
            value={malzemelerMetni}
            onChangeText={(metin) => {
              setMalzemelerMetni(metin);
              if (hatalar.malzemeler) {
                setHatalar((onceki) => ({ ...onceki, malzemeler: undefined }));
              }
            }}
            returnKeyType="next"
            onSubmitEditing={() => yapilisRef.current?.focus()}
            hata={hatalar.malzemeler}
          />

          <FormGirdisi
            ref={yapilisRef}
            etiket="Yapılış Adımları"
            placeholder="Malzemeleri doğrayıp fırında 30 dakika pişirin..."
            value={yapilis}
            onChangeText={(metin) => {
              setYapilis(metin);
              if (hatalar.yapilis) {
                setHatalar((onceki) => ({ ...onceki, yapilis: undefined }));
              }
            }}
            multiline
            numberOfLines={4}
            style={styles.cokSatirli}
            hata={hatalar.yapilis}
          />

          <Buton baslik="Tarifi kaydet" onPress={kaydet} />
      </ScrollView>
    </KeyboardAvoidingView>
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
  kategoriEtiket: {
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.2,
    marginBottom: BOSLUKLAR.kucuk,
  },
  kategoriler: {
    flexGrow: 0,
    marginBottom: BOSLUKLAR.orta,
  },
  cokSatirli: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
});
