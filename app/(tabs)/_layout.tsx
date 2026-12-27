import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const active = '#E8B65A';
const inactive = '#7E8495';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarStyle: { backgroundColor: '#10131D', borderTopColor: '#242938', height: 76, paddingTop: 9, paddingBottom: 12 },
      tabBarActiveTintColor: active,
      tabBarInactiveTintColor: inactive,
      tabBarLabelStyle: { fontSize: 10, fontWeight: '600' }
    }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, size }) => <Ionicons name="home" color={color} size={size} /> }} />
      <Tabs.Screen name="search" options={{ title: 'Search', tabBarIcon: ({ color, size }) => <Ionicons name="search" color={color} size={size} /> }} />
      <Tabs.Screen name="universes" options={{ title: 'Universes', tabBarIcon: ({ color, size }) => <Ionicons name="git-network" color={color} size={size} /> }} />
      <Tabs.Screen name="community" options={{ title: 'Community', tabBarIcon: ({ color, size }) => <Ionicons name="chatbubbles" color={color} size={size} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color, size }) => <Ionicons name="person" color={color} size={size} /> }} />
    </Tabs>
  );
}