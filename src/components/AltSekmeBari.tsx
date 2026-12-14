import { Ionicons } from '@expo/vector-icons';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GOLGE, YAZI_TIPLERI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

type IkonAdi = keyof typeof Ionicons.glyphMap;

const IKONLAR: Record<string, { dolu: IkonAdi; cizgili: IkonAdi }> = {
  Tarifler: { dolu: 'restaurant', cizgili: 'restaurant-outline' },
  Kiler: { dolu: 'basket', cizgili: 'basket-outline' },
  Alisveris: { dolu: 'cart', cizgili: 'cart-outline' },
  Sohbet: { dolu: 'chatbubbles', cizgili: 'chatbubbles-outline' },
  Profil: { dolu: 'person', cizgili: 'person-outline' },
};

const DAIRE = 52;
const YUKSELME = 16;

type SekmeOgesiProps = {
  ad: string;
  baslik: string;
  secili: boolean;
  onPress: () => void;
};

function SekmeOgesi({ ad, baslik, secili, onPress }: SekmeOgesiProps) {
  const { renkler } = useTheme();
  const deger = useRef(new Animated.Value(secili ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(deger, { toValue: secili ? 1 : 0, useNativeDriver: true, friction: 6, tension: 90 }).start();
  }, [secili, deger]);

  const yukari = deger.interpolate({ inputRange: [0, 1], outputRange: [0, -YUKSELME] });
  const buyume = deger.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] });
  const yaziOpakligi = deger;
  const ikon = IKONLAR[ad];

  return (
    <Pressable style={styles.oge} onPress={onPress} accessibilityRole="button" accessibilityLabel={baslik}>
      <Animated.View style={[styles.ikonAlani, { transform: [{ translateY: yukari }] }]}>
        <Animated.View
          style={[
            styles.daire,
            { backgroundColor: renkler.anaRenk, borderColor: renkler.kart, opacity: deger, transform: [{ scale: buyume }] },
          ]}
        />
        <Ionicons
          name={secili ? ikon.dolu : ikon.cizgili}
          size={24}
          color={secili ? '#FFFFFF' : renkler.soluk}
        />
      </Animated.View>
      <Animated.Text
        style={[
          styles.yazi,
          { color: renkler.anaRenk, opacity: yaziOpakligi },
        ]}
      >
        {baslik}
      </Animated.Text>
    </Pressable>
  );
}

export default function AltSekmeBari({ state, descriptors, navigation }: BottomTabBarProps) {
  const { renkler } = useTheme();
  const alan = useSafeAreaInsets();

  return (
    <View style={[styles.kap, { paddingBottom: Math.max(alan.bottom, 10), backgroundColor: renkler.arkaPlan }]}>
      <View style={[styles.bar, { backgroundColor: renkler.kart, borderColor: renkler.kenarlik }, GOLGE]}>
        {state.routes.map((rota, index) => {
          const secili = state.index === index;
          const baslik = descriptors[rota.key].options.title ?? rota.name;

          const basinca = () => {
            const olay = navigation.emit({ type: 'tabPress', target: rota.key, canPreventDefault: true });
            if (!secili && !olay.defaultPrevented) {
              navigation.navigate(rota.name);
            }
          };

          return <SekmeOgesi key={rota.key} ad={rota.name} baslik={baslik} secili={secili} onPress={basinca} />;
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kap: {
    paddingHorizontal: 16,
    paddingTop: YUKSELME,
  },
  bar: {
    flexDirection: 'row',
    height: 64,
    borderRadius: 32,
    borderWidth: 1,
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  oge: {
    flex: 1,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ikonAlani: {
    width: DAIRE,
    height: DAIRE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  daire: {
    position: 'absolute',
    width: DAIRE,
    height: DAIRE,
    borderRadius: DAIRE / 2,
    borderWidth: 4,
  },
  yazi: {
    position: 'absolute',
    bottom: 6,
    fontSize: 11,
    fontFamily: YAZI_TIPLERI.altBaslik,
  },
});
