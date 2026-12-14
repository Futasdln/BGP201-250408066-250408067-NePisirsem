import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { GUNLER, bugunNo } from '../constants/gunler';
import { BOSLUKLAR, GOLGE, KOSE_YARICAPI, YAZI_BOYUTLARI, YAZI_TIPLERI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { useUygulama } from '../context/UygulamaContext';
import { StackParametreleri } from '../navigation/types';
import { malzemeleriGetir } from '../services/kiler';
import { bolgeyeGoreGetir, tarifGetir } from '../services/tarifler';
import { gorunenAd, malzemeTr } from '../utils/ceviri';
import { Tarif } from '../types';
import { malzemeEvdeVarMi } from '../utils/eslesme';

export default function PlanEkrani() {
  const navigation = useNavigation<NativeStackNavigationProp<StackParametreleri>>();
  const { renkler } = useTheme();
  const { haftalikPlan, planaEkle, plandanCikar, eksikleriAlisveriseAktar } = useUygulama();
  const [calisiyor, setCalisiyor] = useState(false);
  const bugun = bugunNo();

  // Boş günlere Türk mutfağından, planda olmayan tarifler karışık sırayla yerleştirilir
  async function bosGunleriDoldur() {
    const bosGunler = GUNLER.map((_, sira) => sira).filter((g) => !haftalikPlan.some((o) => o.gun === g));
    if (bosGunler.length === 0) {
      Alert.alert('Haftanın tüm günleri dolu.');
      return;
    }
    try {
      setCalisiyor(true);
      const adaylar = (await bolgeyeGoreGetir('Turkish'))
        .filter((t) => !haftalikPlan.some((o) => o.tarifId === t.id))
        .sort(() => Math.random() - 0.5);
      bosGunler.forEach((gun, sira) => {
        if (adaylar[sira]) planaEkle(gun, adaylar[sira]);
      });
    } catch {
      Alert.alert('Tarifler getirilemedi, internet bağlantını kontrol et.');
    } finally {
      setCalisiyor(false);
    }
  }

  async function eksikleriListeyeAktar() {
    if (haftalikPlan.length === 0) return;
    try {
      setCalisiyor(true);
      const [kiler, tarifler] = await Promise.all([
        malzemeleriGetir().catch(() => []),
        Promise.all(haftalikPlan.map((oge) => tarifGetir(oge.tarifId))),
      ]);
      const eksikler = new Set<string>();
      tarifler
        .filter((t): t is Tarif => t !== null)
        .forEach((t) => t.malzemeler.filter((m) => !malzemeEvdeVarMi(m, kiler)).forEach((m) => eksikler.add(m)));
      const eklenen = eksikleriAlisveriseAktar([...eksikler].map((m) => malzemeTr(m) ?? m));
      Alert.alert('Alışveriş listesi', `${eklenen} malzeme listene eklendi.`);
    } catch {
      Alert.alert('Malzemeler getirilemedi, tekrar dene.');
    } finally {
      setCalisiyor(false);
    }
  }

  return (
    <ScrollView style={{ backgroundColor: renkler.arkaPlan }} contentContainerStyle={styles.icerik}>
      <Text style={[styles.baslik, { color: renkler.yazi }]}>Haftalık plan</Text>
      <Text style={[styles.altYazi, { color: renkler.soluk }]}>
        {haftalikPlan.length} / 7 gün planlandı
      </Text>

      <View style={styles.eylemler}>
        <Pressable
          style={[styles.eylem, { backgroundColor: renkler.anaRenk, opacity: calisiyor ? 0.6 : 1 }]}
          onPress={bosGunleriDoldur}
          disabled={calisiyor}
        >
          <Ionicons name="shuffle" size={18} color="#FFFFFF" />
          <Text style={styles.eylemYazi}>Boş günleri doldur</Text>
        </Pressable>
        <Pressable
          style={[styles.eylem, { backgroundColor: renkler.ikincil, opacity: calisiyor || haftalikPlan.length === 0 ? 0.6 : 1 }]}
          onPress={eksikleriListeyeAktar}
          disabled={calisiyor || haftalikPlan.length === 0}
        >
          <Ionicons name="cart" size={18} color="#FFFFFF" />
          <Text style={styles.eylemYazi}>Eksikleri listeye</Text>
        </Pressable>
      </View>

      {GUNLER.map((gun, sira) => {
        const oge = haftalikPlan.find((o) => o.gun === sira);
        const bugunMu = sira === bugun;
        return (
          <Pressable
            key={gun}
            style={[
              styles.satir,
              GOLGE,
              { backgroundColor: renkler.kart, borderColor: bugunMu ? renkler.anaRenk : renkler.kenarlik },
            ]}
            onPress={() => (oge ? navigation.navigate('TarifDetay', { tarifId: oge.tarifId }) : navigation.navigate('AnaSekmeler'))}
          >
            {oge ? (
              <Image source={{ uri: oge.gorselUrl }} style={[styles.resim, { backgroundColor: renkler.kenarlik }]} />
            ) : (
              <View style={[styles.resim, styles.bosResim, { borderColor: renkler.kenarlik }]}>
                <Ionicons name="add" size={22} color={renkler.soluk} />
              </View>
            )}
            <View style={styles.metinler}>
              <Text style={[styles.gun, { color: bugunMu ? renkler.anaRenk : renkler.soluk }]}>
                {gun.toLocaleUpperCase('tr-TR')}
                {bugunMu ? ' · BUGÜN' : ''}
              </Text>
              <Text style={[styles.tarifAdi, { color: oge ? renkler.yazi : renkler.soluk }]} numberOfLines={2}>
                {oge ? gorunenAd(oge.tarifAd) : 'Tarif seçmek için dokun'}
              </Text>
            </View>
            {oge ? (
              <Pressable onPress={() => plandanCikar(sira)} hitSlop={10}>
                <Ionicons name="close-circle-outline" size={24} color={renkler.soluk} />
              </Pressable>
            ) : null}
          </Pressable>
        );
      })}

      <Text style={[styles.ipucu, { color: renkler.soluk }]}>
        İstediğin tarifin sayfasındaki "Plana ekle" butonuyla güne yerleştirebilirsin.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  icerik: { padding: BOSLUKLAR.orta, paddingBottom: BOSLUKLAR.buyuk * 2 },
  baslik: { fontFamily: YAZI_TIPLERI.baslik, fontSize: YAZI_BOYUTLARI.buyukBaslik },
  altYazi: { fontSize: YAZI_BOYUTLARI.normal, marginTop: 2 },
  eylemler: { flexDirection: 'row', gap: BOSLUKLAR.kucuk, marginVertical: BOSLUKLAR.orta },
  eylem: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 999,
  },
  eylemYazi: { color: '#FFFFFF', fontWeight: 'bold', fontSize: YAZI_BOYUTLARI.kucuk + 1 },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: BOSLUKLAR.kucuk + 4,
    borderWidth: 1.5,
    borderRadius: KOSE_YARICAPI + 4,
    padding: 10,
    marginBottom: BOSLUKLAR.kucuk + 2,
  },
  resim: { width: 56, height: 56, borderRadius: KOSE_YARICAPI - 2 },
  bosResim: { borderWidth: 1.5, borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center' },
  metinler: { flex: 1 },
  gun: { fontSize: 11, fontWeight: 'bold', letterSpacing: 1 },
  tarifAdi: { fontFamily: YAZI_TIPLERI.altBaslik, fontSize: YAZI_BOYUTLARI.normal + 1, marginTop: 2 },
  ipucu: { fontSize: YAZI_BOYUTLARI.kucuk + 1, textAlign: 'center', marginTop: BOSLUKLAR.orta },
});
