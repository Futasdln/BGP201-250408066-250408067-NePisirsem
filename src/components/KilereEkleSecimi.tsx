import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import {
  BOSLUKLAR,
  GOLGE,
  KOSE_YARICAPI,
  YAZI_BOYUTLARI,
  YAZI_TIPLERI,
} from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import Buton from './Buton';
import KategoriButonu from './KategoriButonu';

const SURELER = [
  { ad: '3 gün', gun: 3 },
  { ad: '1 hafta', gun: 7 },
  { ad: '2 hafta', gun: 14 },
  { ad: '1 ay', gun: 30 },
  { ad: '3 ay', gun: 90 },
];

type KilereEkleSecimiProps = {
  urunAdi: string | null; // null ise pencere kapalıdır
  yukleniyor: boolean;
  onEkle: (miktar: string, gun: number) => void;
  onVazgec: () => void;
};

// Alışverişte "aldım" denen ürünün kilere eklenmesini ve ne kadar dayanacağını sorar
export default function KilereEkleSecimi({
  urunAdi,
  yukleniyor,
  onEkle,
  onVazgec,
}: KilereEkleSecimiProps) {
  const { renkler } = useTheme();
  const [miktar, setMiktar] = useState('1 adet');
  const [seciliGun, setSeciliGun] = useState(7);

  return (
    <Modal visible={urunAdi !== null} transparent animationType="slide" onRequestClose={onVazgec}>
      <Pressable style={styles.arkaPerde} onPress={onVazgec} />
      <View style={[styles.sayfa, GOLGE, { backgroundColor: renkler.kart }]}>
        <Text style={[styles.etiket, { color: renkler.anaRenk }]}>ALDIN, KİLERE EKLEYELİM</Text>
        <Text style={[styles.baslik, { color: renkler.yazi }]}>{urunAdi}</Text>

        <Text style={[styles.soru, { color: renkler.soluk }]}>Ne kadar aldın?</Text>
        <TextInput
          style={[
            styles.girdi,
            { backgroundColor: renkler.girdiArkaPlan, borderColor: renkler.kenarlik, color: renkler.yazi },
          ]}
          value={miktar}
          onChangeText={setMiktar}
          placeholder="1 adet"
          placeholderTextColor={renkler.soluk}
        />

        <Text style={[styles.soru, { color: renkler.soluk }]}>Ne kadar dayanır?</Text>
        <View style={styles.sureler}>
          {SURELER.map((sure) => (
            <KategoriButonu
              key={sure.ad}
              baslik={sure.ad}
              secili={seciliGun === sure.gun}
              onPress={() => setSeciliGun(sure.gun)}
            />
          ))}
        </View>

        <View style={styles.butonlar}>
          <Buton
            baslik="Kilere Ekle"
            yukleniyor={yukleniyor}
            onPress={() => onEkle(miktar.trim() || '1 adet', seciliGun)}
          />
          <Pressable onPress={onVazgec} hitSlop={8}>
            <Text style={[styles.vazgec, { color: renkler.soluk }]}>Şimdi değil</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  arkaPerde: {
    flex: 1,
    backgroundColor: 'rgba(28, 14, 6, 0.5)',
  },
  sayfa: {
    borderTopLeftRadius: KOSE_YARICAPI + 14,
    borderTopRightRadius: KOSE_YARICAPI + 14,
    padding: BOSLUKLAR.buyuk,
    paddingBottom: BOSLUKLAR.buyuk + 12,
  },
  etiket: {
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  baslik: {
    fontFamily: YAZI_TIPLERI.baslik,
    fontSize: YAZI_BOYUTLARI.baslik + 4,
    marginTop: 4,
    marginBottom: BOSLUKLAR.orta,
  },
  soru: {
    fontSize: YAZI_BOYUTLARI.normal - 1,
    fontWeight: '600',
    marginBottom: BOSLUKLAR.kucuk,
    marginTop: BOSLUKLAR.kucuk,
  },
  girdi: {
    borderWidth: 1,
    borderRadius: KOSE_YARICAPI,
    padding: BOSLUKLAR.orta - 2,
    fontSize: YAZI_BOYUTLARI.normal,
  },
  sureler: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: BOSLUKLAR.kucuk,
  },
  butonlar: {
    marginTop: BOSLUKLAR.buyuk,
    gap: BOSLUKLAR.orta,
  },
  vazgec: {
    textAlign: 'center',
    fontSize: YAZI_BOYUTLARI.normal - 1,
    fontWeight: '600',
  },
});
