import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BOSLUKLAR, YAZI_BOYUTLARI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

// Yapılış adımları; dokunulan adım yapıldı diye işaretlenir
export default function AdimListesi({ adimlar }: { adimlar: string[] }) {
  const { renkler } = useTheme();
  const [yapilanlar, setYapilanlar] = useState<number[]>([]);

  function isaretle(sira: number) {
    setYapilanlar((onceki) => (onceki.includes(sira) ? onceki.filter((s) => s !== sira) : [...onceki, sira]));
  }

  return (
    <View>
      {adimlar.map((adim, sira) => {
        const yapildi = yapilanlar.includes(sira);
        return (
          <Pressable key={sira} style={styles.adim} onPress={() => isaretle(sira)}>
            <View style={[styles.no, { backgroundColor: yapildi ? renkler.basari : renkler.ikincil }]}>
              {yapildi ? (
                <Ionicons name="checkmark" size={16} color="#FFFFFF" />
              ) : (
                <Text style={styles.noYazi}>{sira + 1}</Text>
              )}
            </View>
            <Text
              style={[
                styles.yazi,
                { color: yapildi ? renkler.soluk : renkler.yazi, textDecorationLine: yapildi ? 'line-through' : 'none' },
              ]}
            >
              {adim}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  adim: { flexDirection: 'row', gap: BOSLUKLAR.kucuk + 4, marginBottom: BOSLUKLAR.orta },
  no: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  noYazi: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 13 },
  yazi: { flex: 1, fontSize: YAZI_BOYUTLARI.normal, lineHeight: 24 },
});
