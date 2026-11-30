import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { RENKLER } from '../constants/theme';
import MalzemeEkleEkrani from '../screens/MalzemeEkleEkrani';
import TariflerEkrani from '../screens/TariflerEkrani';
import { SekmeParametreleri } from './types';

const Sekme = createBottomTabNavigator<SekmeParametreleri>();

export default function TabNavigator() {
  return (
    <Sekme.Navigator screenOptions={{ tabBarActiveTintColor: RENKLER.anaRenk }}>
      <Sekme.Screen
        name="Tarifler"
        component={TariflerEkrani}
        options={{ title: 'Tarifler', tabBarIcon: () => <Text>🍳</Text> }}
      />
      <Sekme.Screen
        name="MalzemeEkle"
        component={MalzemeEkleEkrani}
        options={{ title: 'Malzeme Ekle', tabBarIcon: () => <Text>➕</Text> }}
      />
    </Sekme.Navigator>
  );
}
