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
  View,
} from 'react-native';
import Buton from '../components/Buton';
import FormGirdisi from '../components/FormGirdisi';
import KategoriButonu from '../components/KategoriButonu';
import { BOSLUKLAR, KOSE_YARICAPI, YAZI_BOYUTLARI } from '../constants/theme';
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

  function kaydet() {
    Keyboard.dismiss();
    const bulunanHatalar = tarifFormunuDogrula(ad, malzemelerMetni, yapilis);
    setHatalar(bulunanHatalar);
    if (hataVarMi(bulunanHatalar)) return;

    const yeniTarif = ozelTarifEkle({
      ad,
      kategori,
      malzemelerMetni,
      yapilis,
    });

    Alert.alert('Tarif Kaydedildi 🍲', `"${yeniTarif.ad}" tarif listene eklendi.`, [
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
        <View
          style={[
            styles.kart,
            { backgroundColor: renkler.kart, borderColor: renkler.kenarlik },
          ]}
        >
          <Text style={[styles.baslik, { color: renkler.ikincil }]}>
            Kendi Tarifini Ekle ✍️
          </Text>
          <Text style={[styles.altBilgi, { color: renkler.soluk }]}>
            Eklediğin tarifler ana sayfada ve kiler eşleşmelerinde görünür.
          </Text>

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

          <Text style={[styles.kategoriEtiket, { color: renkler.yazi }]}>Kategori</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.kategoriler}>
            {KATEGORILER.map((kat) => (
              <KategoriButonu
                key={kat}
                baslik={kat}
                secili={kategori === kat}
                onPress={() => setKategori(kat)}
              />
            ))}
          </ScrollView>

          <FormGirdisi
            ref={malzemelerRef}
            etiket="Malzemeler (Virgülle ayır)"
            placeholder="Örn: Chicken Breast, Garlic, Pepper"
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

          <Buton baslik="Tarifi Kaydet 🍲" onPress={kaydet} />
        </View>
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
  },
  kart: {
    borderWidth: 1,
    borderRadius: KOSE_YARICAPI,
    padding: BOSLUKLAR.orta,
  },
  baslik: {
    fontSize: YAZI_BOYUTLARI.baslik,
    fontWeight: 'bold',
  },
  altBilgi: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    marginTop: 4,
    marginBottom: BOSLUKLAR.orta,
  },
  kategoriEtiket: {
    fontSize: YAZI_BOYUTLARI.normal,
    marginBottom: BOSLUKLAR.kucuk,
  },
  kategoriler: {
    marginBottom: BOSLUKLAR.orta,
  },
  cokSatirli: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
});
