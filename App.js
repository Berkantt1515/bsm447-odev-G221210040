import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import KarsilamaEkrani from './src/screens/KarsilamaEkrani';
import ListeEkrani from './src/screens/ListeEkrani';
import DetayEkrani from './src/screens/DetayEkrani';
import KaydedilenlerEkrani from './src/screens/KaydedilenlerEkrani';

// Stack: ekranlar üst üste açılır (geri tuşuyla bir önceki ekrana dönülür)
const Stack = createNativeStackNavigator();
// Tab: alttaki sekme çubuğu
const Tab = createBottomTabNavigator();

// Alt sekmeler: Liste ve Kaydedilenler
function Sekmeler() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#E0A526',
        tabBarIcon: ({ color, size }) => {
          const ikon = route.name === 'Liste' ? 'musical-notes' : 'bookmark';
          return <Ionicons name={ikon} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Liste" component={ListeEkrani} options={{ title: 'Caz Albümleri' }} />
      <Tab.Screen name="Kaydedilenler" component={KaydedilenlerEkrani} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Karsilama" component={KarsilamaEkrani} options={{ headerShown: false }} />
        <Stack.Screen name="Sekmeler" component={Sekmeler} options={{ headerShown: false }} />
        <Stack.Screen name="Detay" component={DetayEkrani} options={{ title: 'Albüm Detayı' }} />
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
