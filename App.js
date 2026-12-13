import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import ListeEkrani from './src/ekranlar/ListeEkrani';
import DetayEkrani from './src/ekranlar/DetayEkrani';
import KaydedilenlerEkrani from './src/ekranlar/KaydedilenlerEkrani';
import { KayitSaglayici } from './src/kayitlar';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Alt sekmeler: Liste ve Kaydedilenler
function Sekmeler() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Liste"
        component={ListeEkrani}
        options={{
          title: 'MMORPG Oyunları',
          tabBarLabel: 'Liste',
          tabBarIcon: ({ color, size }) => <Ionicons name="game-controller" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={KaydedilenlerEkrani}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="bookmark" size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

// Detay, Stack ile sekmelerin üstünde açılır
export default function App() {
  return (
    <KayitSaglayici>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Stack.Navigator>
          <Stack.Screen name="Sekmeler" component={Sekmeler} options={{ headerShown: false }} />
          <Stack.Screen
            name="Detay"
            component={DetayEkrani}
            options={{ title: 'Oyun detayı', headerBackTitle: 'Geri' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </KayitSaglayici>
  );
}
