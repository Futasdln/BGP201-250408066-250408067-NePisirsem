import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from '../context/ThemeContext';
import FavorilerEkrani from '../screens/FavorilerEkrani';
import GirisEkrani from '../screens/GirisEkrani';
import KayitEkrani from '../screens/KayitEkrani';
import MalzemeEkleEkrani from '../screens/MalzemeEkleEkrani';
import TarifDetayEkrani from '../screens/TarifDetayEkrani';
import TarifEkleEkrani from '../screens/TarifEkleEkrani';
import TabNavigator from './TabNavigator';
import { StackParametreleri } from './types';

const Stack = createNativeStackNavigator<StackParametreleri>();

export default function AppNavigator() {
  const { koyuMod, renkler } = useTheme();

  const navigasyonTemasi = {
    ...(koyuMod ? DarkTheme : DefaultTheme),
    colors: {
      ...(koyuMod ? DarkTheme.colors : DefaultTheme.colors),
      background: renkler.arkaPlan,
      card: renkler.kart,
      text: renkler.yazi,
      border: renkler.kenarlik,
      primary: renkler.anaRenk,
    },
  };

  return (
    <NavigationContainer theme={navigasyonTemasi}>
      <Stack.Navigator
        initialRouteName="AnaSekmeler"
        screenOptions={{
          headerStyle: { backgroundColor: renkler.kart },
          headerTintColor: renkler.anaRenk,
          headerTitleStyle: { color: renkler.yazi },
        }}
      >
        <Stack.Screen name="AnaSekmeler" component={TabNavigator} options={{ headerShown: false }} />
        <Stack.Screen name="Giris" component={GirisEkrani} options={{ title: 'Giriş Yap' }} />
        <Stack.Screen name="Kayit" component={KayitEkrani} options={{ title: 'Kayıt Ol' }} />
        <Stack.Screen
          name="MalzemeEkle"
          component={MalzemeEkleEkrani}
          options={{ title: 'Malzeme Ekle' }}
        />
        <Stack.Screen
          name="Favoriler"
          component={FavorilerEkrani}
          options={{ title: 'Favori Tariflerim', headerBackTitle: 'Geri' }}
        />
        <Stack.Screen
          name="TarifEkle"
          component={TarifEkleEkrani}
          options={{ title: 'Yeni Tarif Ekle', headerBackTitle: 'Geri' }}
        />
        <Stack.Screen
          name="TarifDetay"
          component={TarifDetayEkrani}
          options={{ title: 'Tarif Detayı', headerBackTitle: 'Geri' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
