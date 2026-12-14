import { ScrollView, StyleSheet, View } from 'react-native';
import { BOSLUKLAR } from '../constants/theme';
import { Malzeme, Tarif } from '../types';
import { eslesmeYuzdesi } from '../utils/eslesme';
import OneCikanKart from './OneCikanKart';

export type OneCikanOge = {
  etiket: string;
  tarif: Tarif;
};

type OneCikanlarSeridiProps = {
  ogeler: OneCikanOge[];
  kiler: Malzeme[];
  kartGenisligi: number;
  onSec: (tarif: Tarif) => void;
};

// Yana kaydırılan "haftanın tarifi", "ayın tarifi" kapak kartları
export default function OneCikanlarSeridi({
  ogeler,
  kiler,
  kartGenisligi,
  onSec,
}: OneCikanlarSeridiProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      snapToInterval={kartGenisligi + 12}
      decelerationRate="fast"
      style={styles.serit}
    >
      {ogeler.map((oge) => (
        <View key={oge.etiket} style={styles.kutu}>
          <OneCikanKart
            etiket={oge.etiket}
            tarif={oge.tarif}
            eslesme={eslesmeYuzdesi(oge.tarif.malzemeler, kiler)}
            eslesmeGoster={kiler.length > 0}
            genislik={kartGenisligi}
            onPress={() => onSec(oge.tarif)}
          />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  serit: {
    marginTop: BOSLUKLAR.orta,
    marginHorizontal: -BOSLUKLAR.orta + 2,
  },
  kutu: {
    marginLeft: BOSLUKLAR.orta - 2,
    marginRight: -2,
    paddingBottom: BOSLUKLAR.kucuk,
  },
});
