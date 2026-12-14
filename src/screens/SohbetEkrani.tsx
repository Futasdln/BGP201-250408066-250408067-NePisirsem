import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import BosDurum from '../components/BosDurum';
import Buton from '../components/Buton';
import MesajBalonu from '../components/MesajBalonu';
import Yukleniyor from '../components/Yukleniyor';
import { BOSLUKLAR, TAM_YUVARLAK, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../hooks/useAuth';
import { StackParametreleri } from '../navigation/types';
import { mesajGonder, mesajlariDinle } from '../services/sohbet';
import { Mesaj } from '../types';
import { MESAJ_EN_FAZLA, mesajiDogrula } from '../utils/validation';

export default function SohbetEkrani() {
  const navigation = useNavigation<NativeStackNavigationProp<StackParametreleri>>();
  const { renkler } = useTheme();
  const { kullanici } = useAuth();
  const [mesajlar, setMesajlar] = useState<Mesaj[]>([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [yeniMesaj, setYeniMesaj] = useState('');
  const [hata, setHata] = useState('');

  // Giriş yapılınca canlı dinleme başlar, çıkış yapılınca durur
  useEffect(() => {
    if (!kullanici) return;
    setYukleniyor(true);
    return mesajlariDinle(
      (liste) => {
        setMesajlar(liste);
        setYukleniyor(false);
        setHata('');
      },
      () => {
        setHata('Sohbete bağlanılamadı.');
        setYukleniyor(false);
      }
    );
  }, [kullanici]);

  async function gonder() {
    const hataMetni = mesajiDogrula(yeniMesaj);
    if (hataMetni) {
      setHata(hataMetni);
      return;
    }
    const gonderilecek = yeniMesaj;
    setYeniMesaj('');
    setHata('');
    try {
      await mesajGonder(gonderilecek);
    } catch (sorun) {
      setYeniMesaj(gonderilecek);
      setHata(sorun instanceof Error ? sorun.message : 'Mesaj gönderilemedi.');
    }
  }

  if (!kullanici) {
    return (
      <View style={[styles.kapsayici, styles.ortala, { backgroundColor: renkler.arkaPlan }]}>
        <BosDurum
          simge="chatbubbles-outline"
          baslik="Mutfak sohbetine katıl"
          aciklama="Diğer yemek severlerle tarif paylaşmak ve sohbet etmek için giriş yapmalısın."
        />
        <View style={styles.girisButonu}>
          <Buton baslik="Giriş Yap" onPress={() => navigation.navigate('Giris')} />
        </View>
      </View>
    );
  }

  if (yukleniyor) return <Yukleniyor />;

  return (
    <KeyboardAvoidingView
      style={[styles.kapsayici, { backgroundColor: renkler.arkaPlan }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <FlatList
        data={mesajlar}
        inverted
        keyExtractor={(mesaj) => mesaj.id}
        contentContainerStyle={styles.liste}
        renderItem={({ item }) => <MesajBalonu mesaj={item} benimMi={item.uid === kullanici.uid} />}
        ListEmptyComponent={
          <View style={styles.bosKutu}>
            <BosDurum simge="chatbubble-ellipses-outline" baslik="İlk mesajı sen yaz" aciklama="Bugün ne pişirdin?" />
          </View>
        }
      />

      {hata ? <Text style={[styles.hata, { color: renkler.hata }]}>{hata}</Text> : null}
      <View style={[styles.yazmaAlani, { backgroundColor: renkler.kart, borderTopColor: renkler.kenarlik }]}>
        <TextInput
          style={[
            styles.girdi,
            { backgroundColor: renkler.girdiArkaPlan, color: renkler.yazi, borderColor: renkler.kenarlik },
          ]}
          value={yeniMesaj}
          onChangeText={setYeniMesaj}
          placeholder="Mesaj yaz..."
          placeholderTextColor={renkler.soluk}
          maxLength={MESAJ_EN_FAZLA}
          multiline
        />
        <Pressable
          onPress={gonder}
          style={[styles.gonder, { backgroundColor: renkler.anaRenk }]}
          hitSlop={6}
        >
          <Ionicons name="send" size={18} color={renkler.beyaz} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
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
    padding: BOSLUKLAR.orta,
    flexGrow: 1,
  },
  bosKutu: {
    // Liste ters çevrildiği için boş durum da ters görünür, tekrar çeviriyoruz
    transform: [{ scaleY: -1 }],
  },
  hata: {
    textAlign: 'center',
    fontSize: YAZI_BOYUTLARI.kucuk,
    paddingBottom: BOSLUKLAR.kucuk,
  },
  yazmaAlani: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: BOSLUKLAR.kucuk,
    padding: BOSLUKLAR.kucuk + 2,
    borderTopWidth: 1,
  },
  girdi: {
    flex: 1,
    maxHeight: 100,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: BOSLUKLAR.orta,
    paddingVertical: BOSLUKLAR.kucuk + 2,
    fontSize: YAZI_BOYUTLARI.normal,
  },
  gonder: {
    width: 42,
    height: 42,
    borderRadius: TAM_YUVARLAK,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
