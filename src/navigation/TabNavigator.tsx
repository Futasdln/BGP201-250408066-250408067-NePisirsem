import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import Logo from '../components/Logo';
import { RENKLER } from '../constants/theme';
import KilerEkrani from '../screens/KilerEkrani';
import ProfilEkrani from '../screens/ProfilEkrani';
import TariflerEkrani from '../screens/TariflerEkrani';
import { SekmeParametreleri } from './types';

const Sekme = createBottomTabNavigator<SekmeParametreleri>();

export default function TabNavigator() {
  return (
    <Sekme.Navigator
      screenOptions={{
        tabBarActiveTintColor: RENKLER.anaRenk,
        tabBarInactiveTintColor: RENKLER.soluk,
        headerTintColor: RENKLER.yazi,
      }}
    >
      <Sekme.Screen
        name="Tarifler"
        component={TariflerEkrani}
        options={{
          title: 'Ana Sayfa',
          headerTitle: () => <Logo kucuk />,
          tabBarIcon: () => <Text>🍳</Text>,
        }}
      />
      <Sekme.Screen
        name="Kiler"
        component={KilerEkrani}
        options={{ title: 'Kilerim', tabBarIcon: () => <Text>🥫</Text> }}
      />
      <Sekme.Screen
        name="Profil"
        component={ProfilEkrani}
        options={{ title: 'Profil', tabBarIcon: () => <Text>👤</Text> }}
      />
    </Sekme.Navigator>
  );
}
