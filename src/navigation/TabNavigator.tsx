import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AltSekmeBari from '../components/AltSekmeBari';
import { YAZI_TIPLERI } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import AlisverisEkrani from '../screens/AlisverisEkrani';
import KilerEkrani from '../screens/KilerEkrani';
import ProfilEkrani from '../screens/ProfilEkrani';
import SohbetEkrani from '../screens/SohbetEkrani';
import TariflerEkrani from '../screens/TariflerEkrani';
import { SekmeParametreleri } from './types';

const Sekme = createBottomTabNavigator<SekmeParametreleri>();

export default function TabNavigator() {
  const { renkler } = useTheme();

  return (
    <Sekme.Navigator
      tabBar={(props) => <AltSekmeBari {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: renkler.arkaPlan },
        headerShadowVisible: false,
        headerTintColor: renkler.yazi,
        headerTitleStyle: { fontFamily: YAZI_TIPLERI.baslik, fontSize: 22 },
      }}
    >
      <Sekme.Screen
        name="Tarifler"
        component={TariflerEkrani}
        options={{
          title: 'Keşfet',
          headerShown: false,
        }}
      />
      <Sekme.Screen
        name="Kiler"
        component={KilerEkrani}
        options={{ title: 'Kilerim', headerShown: false }}
      />
      <Sekme.Screen
        name="Alisveris"
        component={AlisverisEkrani}
        options={{ title: 'Alışveriş', headerShown: false }}
      />
      <Sekme.Screen
        name="Sohbet"
        component={SohbetEkrani}
        options={{
          title: 'Sohbet',
          headerTitle: 'Mutfak Sohbeti',
        }}
      />
      <Sekme.Screen
        name="Profil"
        component={ProfilEkrani}
        options={{ title: 'Profil', headerShown: false }}
      />
    </Sekme.Navigator>
  );
}
