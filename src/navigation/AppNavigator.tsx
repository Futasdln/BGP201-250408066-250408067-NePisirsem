import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RENKLER } from '../constants/theme';
import GirisEkrani from '../screens/GirisEkrani';
import KayitEkrani from '../screens/KayitEkrani';
import MalzemeEkleEkrani from '../screens/MalzemeEkleEkrani';
import TarifDetayEkrani from '../screens/TarifDetayEkrani';
import TabNavigator from './TabNavigator';
import { StackParametreleri } from './types';

const Stack = createNativeStackNavigator<StackParametreleri>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="AnaSekmeler"
        screenOptions={{ headerTintColor: RENKLER.anaRenk }}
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
          name="TarifDetay"
          component={TarifDetayEkrani}
          options={{ title: 'Tarif Detayı', headerBackTitle: 'Geri' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
