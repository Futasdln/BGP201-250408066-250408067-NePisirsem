import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import Buton from '../components/Buton';
import { BOSLUKLAR, RENKLER, YAZI_BOYUTLARI } from '../constants/theme';
import { useAuth } from '../hooks/useAuth';
import { StackParametreleri } from '../navigation/types';

export default function ProfilEkrani() {
  const navigation = useNavigation<NativeStackNavigationProp<StackParametreleri>>();
  const { kullanici, cikisYap } = useAuth();

  if (!kullanici) {
    return (
      <View style={styles.kapsayici}>
        <Text style={styles.baslik}>Misafir olarak geziyorsun</Text>
        <Text style={styles.aciklama}>
          Tariflere hesap açmadan bakabilirsin. Kaydetmek için giriş yap.
        </Text>
        <View style={styles.butonlar}>
          <Buton baslik="Giriş Yap" onPress={() => navigation.navigate('Giris')} />
          <Buton baslik="Kayıt Ol" onPress={() => navigation.navigate('Kayit')} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.kapsayici}>
      <Text style={styles.baslik}>{kullanici.ad}</Text>
      <Text style={styles.aciklama}>{kullanici.email}</Text>
      <Buton baslik="Çıkış Yap" onPress={cikisYap} />
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    justifyContent: 'center',
    padding: BOSLUKLAR.buyuk,
    backgroundColor: RENKLER.arkaPlan,
  },
  baslik: {
    color: RENKLER.yazi,
    fontSize: YAZI_BOYUTLARI.baslik,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  aciklama: {
    color: RENKLER.soluk,
    fontSize: YAZI_BOYUTLARI.normal,
    textAlign: 'center',
    marginTop: BOSLUKLAR.kucuk,
    marginBottom: BOSLUKLAR.buyuk,
  },
  butonlar: {
    gap: BOSLUKLAR.orta,
  },
});
