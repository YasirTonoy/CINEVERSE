import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { router } from 'expo-router';
export default function ProfileScreen() {
  return <ScrollView style={s.screen} contentContainerStyle={{ padding: 18 }}>
    <Text style={s.title}>Your CineVerse</Text><View style={s.profile}><View style={s.avatar}><Text style={s.avatarText}>C</Text></View><Text style={s.name}>Guest Viewer</Text><Text style={s.sub}>Your movie journey starts here.</Text></View>
    <View style={s.stats}><View><Text style={s.number}>0</Text><Text style={s.label}>WATCHED</Text></View><View><Text style={s.number}>0</Text><Text style={s.label}>REVIEWS</Text></View><View><Text style={s.number}>0</Text><Text style={s.label}>SAVED</Text></View></View>
    {['My watchlist', 'My reviews', 'Watched movies', 'App settings'].map((x, i) => <Pressable key={x} style={s.item} onPress={() => i === 0 ? router.push('/(tabs)/search') : undefined}><Text style={s.itemText}>{x}</Text><Text style={s.arrow}>›</Text></Pressable>)}
    <Text style={s.note}>Sign-in, cloud sync and personal watch history will be enabled when we connect Supabase.</Text>
  </ScrollView>;
}
const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#090B12' }, title: { color: '#F5F5F7', fontSize: 27, fontWeight: '900', marginTop: 12, marginBottom: 20 },
  profile: { alignItems: 'center', backgroundColor: '#151A27', padding: 22, borderRadius: 17, borderWidth: 1, borderColor: '#2B3242' },
  avatar: { width: 68, height: 68, borderRadius: 34, backgroundColor: '#403727', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#E8B65A' },
  avatarText: { color: '#E8B65A', fontSize: 28, fontWeight: '900' }, name: { color: 'white', fontSize: 18, fontWeight: '800', marginTop: 12 },
  sub: { color: '#939AAA', fontSize: 12, marginTop: 5 }, stats: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 20, marginBottom: 8 },
  number: { color: '#E8B65A', fontSize: 21, fontWeight: '900', textAlign: 'center' }, label: { color: '#858D9F', fontSize: 9, letterSpacing: 1, marginTop: 4 },
  item: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 17, borderBottomWidth: 1, borderBottomColor: '#252B39' },
  itemText: { color: '#E1E3E9', fontSize: 14, fontWeight: '600' }, arrow: { color: '#E8B65A', fontSize: 22 },
  note: { color: '#747C8E', fontSize: 11, lineHeight: 17, marginTop: 22 }
});