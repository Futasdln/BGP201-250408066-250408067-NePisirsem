import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import Buton from '../components/Buton';
import Logo from '../components/Logo';
import { BOSLUKLAR, KOSE_YARICAPI, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { useUygulama } from '../context/UygulamaContext';
import { useAuth } from '../hooks/useAuth';
import { StackParametreleri } from '../navigation/types';

export default function ProfilEkrani() {
  const navigation = useNavigation<NativeStackNavigationProp<StackParametreleri>>();
  const { kullanici, cikisYap } = useAuth();
  const { koyuMod, renkler, temayiDegistir } = useTheme();
  const { favoriTarifIds, alisverisListesi, ozelTarifler } = useUygulama();

  return (
    <ScrollView
      style={[styles.kapsayici, { backgroundColor: renkler.arkaPlan }]}
      contentContainerStyle={styles.icerik}
    >
      <View style={[styles.kart, { backgroundColor: renkler.kart, borderColor: renkler.kenarlik }]}>
        <Logo />
        <Text style={[styles.baslik, { color: renkler.yazi }]}>
          {kullanici ? kullanici.ad : 'NePişirsem Mutfak Asistanı'}
        </Text>
        <Text style={[styles.aciklama, { color: renkler.soluk }]}>
          {kullanici
            ? kullanici.email
            : 'Tariflere hesap açmadan erişebilir, favori ve alışveriş listeni yönetebilirsin.'}
        </Text>

        <View style={[styles.istatistikSatiri, { borderTopColor: renkler.kenarlik }]}>
          <View style={styles.istatistikKutu}>
            <Text style={[styles.istatistikSayi, { color: renkler.anaRenk }]}>
              {favoriTarifIds.length}
            </Text>
            <Text style={[styles.istatistikEtiket, { color: renkler.soluk }]}>Favori</Text>
          </View>
          <View style={styles.istatistikKutu}>
            <Text style={[styles.istatistikSayi, { color: renkler.ikincil }]}>
              {alisverisListesi.filter((i) => !i.alindiMi).length}
            </Text>
            <Text style={[styles.istatistikEtiket, { color: renkler.soluk }]}>Alınacak</Text>
          </View>
          <View style={styles.istatistikKutu}>
            <Text style={[styles.istatistikSayi, { color: renkler.basari }]}>
              {ozelTarifler.length}
            </Text>
            <Text style={[styles.istatistikEtiket, { color: renkler.soluk }]}>Tarifim</Text>
          </View>
        </View>
      </View>

      <View style={styles.hizliAlan}>
        <Buton baslik="★ Favori Tariflerimi Gör" onPress={() => navigation.navigate('Favoriler')} />
        <Pressable
          onPress={() => navigation.navigate('TarifEkle')}
          style={[styles.ikincilButon, { borderColor: renkler.anaRenk }]}
        >
          <Text style={[styles.ikincilButonYazi, { color: renkler.anaRenk }]}>
            + Kendi Tarifimi Ekle
          </Text>
        </Pressable>
      </View>

      <View style={[styles.kart, { backgroundColor: renkler.kart, borderColor: renkler.kenarlik }]}>
        <View style={styles.temaSatiri}>
          <View style={styles.temaMetin}>
            <Text style={[styles.temaBaslik, { color: renkler.yazi }]}>
              Karanlık Mod (Dark Mode) 🌙
            </Text>
            <Text style={[styles.temaAlt, { color: renkler.soluk }]}>
              Grup projesi yönergesi ek özelliği
            </Text>
          </View>
          <Switch
            value={koyuMod}
            onValueChange={temayiDegistir}
            trackColor={{ false: renkler.kenarlik, true: renkler.anaRenk }}
            thumbColor={renkler.beyaz}
          />
        </View>
      </View>

      <View style={styles.hesapAlani}>
        {kullanici ? (
          <Buton baslik="Çıkış Yap" onPress={cikisYap} />
        ) : (
          <View style={styles.butonlar}>
            <Buton baslik="Giriş Yap (İsteğe Bağlı)" onPress={() => navigation.navigate('Giris')} />
            <Buton baslik="Kayıt Ol" onPress={() => navigation.navigate('Kayit')} />
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
  },
  icerik: {
    padding: BOSLUKLAR.orta,
    gap: BOSLUKLAR.orta,
  },
  kart: {
    borderWidth: 1,
    borderRadius: KOSE_YARICAPI,
    padding: BOSLUKLAR.orta,
    alignItems: 'center',
  },
  baslik: {
    fontSize: YAZI_BOYUTLARI.altBaslik,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: BOSLUKLAR.kucuk,
  },
  aciklama: {
    fontSize: YAZI_BOYUTLARI.kucuk,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: BOSLUKLAR.orta,
  },
  istatistikSatiri: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    paddingTop: BOSLUKLAR.orta,
  },
  istatistikKutu: {
    alignItems: 'center',
  },
  istatistikSayi: {
    fontSize: YAZI_BOYUTLARI.baslik,
    fontWeight: 'bold',
  },
  istatistikEtiket: {
    fontSize: YAZI_BOYUTLARI.kucuk,
  },
  hizliAlan: {
    gap: BOSLUKLAR.kucuk,
  },
  ikincilButon: {
    borderWidth: 1.5,
    borderRadius: KOSE_YARICAPI,
    padding: BOSLUKLAR.orta,
    alignItems: 'center',
  },
  ikincilButonYazi: {
    fontSize: YAZI_BOYUTLARI.normal,
    fontWeight: 'bold',
  },
  temaSatiri: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  temaMetin: {
    flex: 1,
  },
  temaBaslik: {
    fontSize: YAZI_BOYUTLARI.normal,
    fontWeight: 'bold',
  },
  temaAlt: {
    fontSize: YAZI_BOYUTLARI.kucuk,
  },
  hesapAlani: {
    marginBottom: BOSLUKLAR.buyuk,
  },
  butonlar: {
    gap: BOSLUKLAR.kucuk,
  },
});
