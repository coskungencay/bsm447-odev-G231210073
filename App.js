import { Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import ListeEkrani from './src/ekranlar/ListeEkrani';
import DetayEkrani from './src/ekranlar/DetayEkrani';
import KaydedilenlerEkrani from './src/ekranlar/KaydedilenlerEkrani';
import TemaAnahtari from './src/bilesenler/TemaAnahtari';
import { KayitSaglayici } from './src/kayitlar';
import { TemaSaglayici, useTema } from './src/tema';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Alt sekmeler: Liste ve Kaydedilenler; solda Dolunay amblemi, sağda tema anahtarı
function Sekmeler() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerLeft: () => (
          <Image source={require('./assets/gorseller/amblem.png')} style={{ width: 28, height: 28, marginLeft: 16 }} />
        ),
        headerRight: () => <TemaAnahtari />,
      }}
    >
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
function Gezinti() {
  const { karanlik, renkler } = useTema();

  // React Navigation'ın kendi temasını (başlık, sekme çubuğu) bizim renklerle doldur
  const temelTema = karanlik ? DarkTheme : DefaultTheme;
  const gezintiTemasi = {
    ...temelTema,
    colors: {
      ...temelTema.colors,
      primary: renkler.vurgu,
      background: renkler.arkaPlan,
      card: renkler.kart,
      text: renkler.metin,
      border: renkler.cizgi,
    },
  };

  return (
    <NavigationContainer theme={gezintiTemasi}>
      <StatusBar style={karanlik ? 'light' : 'dark'} />
      <Stack.Navigator>
        <Stack.Screen name="Sekmeler" component={Sekmeler} options={{ headerShown: false }} />
        <Stack.Screen
          name="Detay"
          component={DetayEkrani}
          options={{ title: 'Oyun detayı', headerBackTitle: 'Geri' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <TemaSaglayici>
      <KayitSaglayici>
        <Gezinti />
      </KayitSaglayici>
    </TemaSaglayici>
  );
}
