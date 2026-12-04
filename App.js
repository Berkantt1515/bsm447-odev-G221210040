import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  useFonts,
  DMSerifDisplay_400Regular,
  DMSerifDisplay_400Regular_Italic,
} from '@expo-google-fonts/dm-serif-display';
import { SpaceMono_400Regular, SpaceMono_700Bold } from '@expo-google-fonts/space-mono';

import KarsilamaEkrani from './src/screens/KarsilamaEkrani';
import ListeEkrani from './src/screens/ListeEkrani';
import DetayEkrani from './src/screens/DetayEkrani';
import KaydedilenlerEkrani from './src/screens/KaydedilenlerEkrani';
import { renkler, yazilar } from './src/tema';

// Stack: ekranlar üst üste açılır (geri tuşuyla bir önceki ekrana dönülür)
const Stack = createNativeStackNavigator();
// Tab: alttaki sekme çubuğu
const Tab = createBottomTabNavigator();

// Alt sekmeler: Liste ve Kaydedilenler
function Sekmeler() {
  return (
    <>
      {/* Krem zeminde saat/pil simgeleri koyu renk olsun */}
      <StatusBar style="dark" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false, // her ekran kendi başlığını çiziyor
          tabBarStyle: { backgroundColor: renkler.murekkep, borderTopWidth: 0 },
          tabBarActiveTintColor: renkler.pirinc,
          tabBarInactiveTintColor: renkler.murekkepSoluk,
          tabBarLabelStyle: { fontFamily: yazilar.etiket, fontSize: 11 },
          tabBarIcon: ({ color, size }) => {
            const ikon = route.name === 'Liste' ? 'disc' : 'bookmark';
            return <Ionicons name={ikon} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Liste" component={ListeEkrani} options={{ tabBarLabel: 'Raf' }} />
        <Tab.Screen name="Kaydedilenler" component={KaydedilenlerEkrani} />
      </Tab.Navigator>
    </>
  );
}

export default function App() {
  // Yazı tiplerini yükle; yüklenene kadar hiçbir şey çizme
  const [fontlarHazir] = useFonts({
    DMSerifDisplay_400Regular,
    DMSerifDisplay_400Regular_Italic,
    SpaceMono_400Regular,
    SpaceMono_700Bold,
  });

  if (!fontlarHazir) {
    return null;
  }

  return (
    // SafeAreaProvider: ekranların çentik/saat bölgesini bilmesini sağlar
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: renkler.krem },
            headerTintColor: renkler.murekkep,
            headerTitleStyle: { fontFamily: yazilar.baslik, fontSize: 20 },
            headerShadowVisible: false,
          }}
        >
          <Stack.Screen name="Karsilama" component={KarsilamaEkrani} options={{ headerShown: false }} />
          <Stack.Screen name="Sekmeler" component={Sekmeler} options={{ headerShown: false }} />
          <Stack.Screen name="Detay" component={DetayEkrani} options={{ title: 'Albüm' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
