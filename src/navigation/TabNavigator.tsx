import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import Logo from '../components/Logo';
import { useTheme } from '../context/ThemeContext';
import AlisverisEkrani from '../screens/AlisverisEkrani';
import KilerEkrani from '../screens/KilerEkrani';
import ProfilEkrani from '../screens/ProfilEkrani';
import TariflerEkrani from '../screens/TariflerEkrani';
import { SekmeParametreleri } from './types';

const Sekme = createBottomTabNavigator<SekmeParametreleri>();

const renderAnaSayfaBaslik = () => <Logo kucuk />;
const renderTariflerIkon = () => <Text>🍳</Text>;
const renderKilerIkon = () => <Text>🥫</Text>;
const renderAlisverisIkon = () => <Text>🛒</Text>;
const renderProfilIkon = () => <Text>👤</Text>;

export default function TabNavigator() {
  const { renkler } = useTheme();

  return (
    <Sekme.Navigator
      screenOptions={{
        tabBarActiveTintColor: renkler.anaRenk,
        tabBarInactiveTintColor: renkler.soluk,
        tabBarStyle: {
          backgroundColor: renkler.kart,
          borderTopColor: renkler.kenarlik,
        },
        headerStyle: {
          backgroundColor: renkler.kart,
        },
        headerTintColor: renkler.yazi,
      }}
    >
      <Sekme.Screen
        name="Tarifler"
        component={TariflerEkrani}
        options={{
          title: 'Ana Sayfa',
          headerTitle: renderAnaSayfaBaslik,
          tabBarIcon: renderTariflerIkon,
        }}
      />
      <Sekme.Screen
        name="Kiler"
        component={KilerEkrani}
        options={{ title: 'Kilerim', tabBarIcon: renderKilerIkon }}
      />
      <Sekme.Screen
        name="Alisveris"
        component={AlisverisEkrani}
        options={{ title: 'Alışveriş', tabBarIcon: renderAlisverisIkon }}
      />
      <Sekme.Screen
        name="Profil"
        component={ProfilEkrani}
        options={{ title: 'Profil', tabBarIcon: renderProfilIkon }}
      />
    </Sekme.Navigator>
  );
}
