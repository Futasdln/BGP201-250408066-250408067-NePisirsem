import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { GUNLER } from '../constants/gunler';
import { BOSLUKLAR, GOLGE, TAM_YUVARLAK, YAZI_BOYUTLARI, YAZI_TIPLERI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { PlanOgesi } from '../types';

type GunSecimiProps = {
  gorunur: boolean;
  plan: PlanOgesi[];
  onSec: (gun: number) => void;
  onVazgec: () => void;
};

export default function GunSecimi({ gorunur, plan, onSec, onVazgec }: GunSecimiProps) {
  const { renkler } = useTheme();

  return (
    <Modal visible={gorunur} transparent animationType="slide" onRequestClose={onVazgec}>
      <Pressable style={styles.arkaPerde} onPress={onVazgec} />
      <View style={[styles.sayfa, GOLGE, { backgroundColor: renkler.kart }]}>
        <Text style={[styles.baslik, { color: renkler.yazi }]}>Hangi güne ekleyelim?</Text>
        <View style={styles.gunler}>
          {GUNLER.map((gun, sira) => {
            const dolu = plan.some((oge) => oge.gun === sira);
            return (
              <Pressable
                key={gun}
                onPress={() => onSec(sira)}
                style={[
                  styles.gun,
                  { borderColor: dolu ? renkler.uyari : renkler.kenarlik, backgroundColor: renkler.arkaPlan },
                ]}
              >
                <Text style={[styles.gunYazi, { color: renkler.yazi }]}>{gun}</Text>
                {dolu ? <Text style={[styles.dolu, { color: renkler.uyari }]}>dolu</Text> : null}
              </Pressable>
            );
          })}
        </View>
        <Pressable onPress={onVazgec} style={styles.vazgec}>
          <Text style={{ color: renkler.soluk, fontSize: YAZI_BOYUTLARI.normal }}>Vazgeç</Text>
        </Pressable>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  arkaPerde: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  sayfa: {
    padding: BOSLUKLAR.orta + 4,
    paddingBottom: BOSLUKLAR.buyuk,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  baslik: { fontFamily: YAZI_TIPLERI.altBaslik, fontSize: YAZI_BOYUTLARI.baslik - 2, marginBottom: BOSLUKLAR.orta },
  gunler: { flexDirection: 'row', flexWrap: 'wrap', gap: BOSLUKLAR.kucuk },
  gun: {
    borderWidth: 1,
    borderRadius: TAM_YUVARLAK,
    paddingHorizontal: BOSLUKLAR.orta,
    paddingVertical: 10,
    alignItems: 'center',
  },
  gunYazi: { fontSize: YAZI_BOYUTLARI.normal, fontWeight: '600' },
  dolu: { fontSize: 10, fontWeight: 'bold' },
  vazgec: { alignItems: 'center', marginTop: BOSLUKLAR.orta, padding: BOSLUKLAR.kucuk },
});
