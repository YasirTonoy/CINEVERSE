import { ScrollView, StyleSheet, Text, View, TextInput, Pressable, Alert } from 'react-native';
import { useState } from 'react';
import { comments } from '../../data/movies';

export default function CommunityScreen() {
  const [draft, setDraft] = useState('');
  const [posts, setPosts] = useState(comments);
  const add = () => { if (!draft.trim()) return; setPosts([{ name: 'You', time: 'Just now', movie: 'General discussion', text: draft.trim(), likes: 0 }, ...posts]); setDraft(''); Alert.alert('Posted', 'Your sample comment has been added.'); };
  return <ScrollView style={s.screen} contentContainerStyle={{ padding: 18 }}>
    <Text style={s.title}>The conversation</Text><Text style={s.sub}>Talk movies with people who love them as much as you do.</Text>
    <View style={s.compose}><Text style={s.composeTitle}>Start a discussion</Text><TextInput value={draft} onChangeText={setDraft} multiline placeholder="What did you watch recently?" placeholderTextColor="#747C8E" style={s.input} /><Pressable onPress={add} style={s.post}><Text style={s.postText}>Post comment</Text></Pressable></View>
    <Text style={s.section}>COMMUNITY DISCUSSIONS</Text>
    {posts.map((p, i) => <View key={i} style={s.comment}><View style={s.row}><View style={s.avatar}><Text style={s.avatarText}>{p.name[0]}</Text></View><View style={{ flex: 1 }}><Text style={s.name}>{p.name}</Text><Text style={s.time}>{p.time} · {p.movie}</Text></View><Text style={s.dots}>•••</Text></View><Text style={s.body}>{p.text}</Text><Text style={s.likes}>♡  {p.likes} likes       ↩  Reply</Text></View>)}
    <Text style={s.disclaimer}>Community posts are currently stored locally for this prototype. Supabase will be connected for real accounts and shared comments.</Text>
  </ScrollView>;
}
const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#090B12' }, title: { color: '#F5F5F7', fontSize: 27, fontWeight: '900', marginTop: 12 },
  sub: { color: '#969CAD', fontSize: 13, lineHeight: 19, marginTop: 7, marginBottom: 20 },
  compose: { backgroundColor: '#171D2A', borderRadius: 15, padding: 15, borderWidth: 1, borderColor: '#30374A', marginBottom: 24 },
  composeTitle: { color: 'white', fontWeight: '800', fontSize: 14, marginBottom: 10 },
  input: { minHeight: 75, color: 'white', textAlignVertical: 'top', fontSize: 13, padding: 11, backgroundColor: '#0E121C', borderRadius: 10 },
  post: { alignSelf: 'flex-end', backgroundColor: '#E8B65A', paddingHorizontal: 15, paddingVertical: 9, borderRadius: 9, marginTop: 10 },
  postText: { color: '#17130B', fontWeight: '800', fontSize: 12 },
  section: { color: '#E8B65A', fontWeight: '900', fontSize: 10, letterSpacing: 1.5, marginBottom: 12 },
  comment: { backgroundColor: '#141925', padding: 15, borderRadius: 14, marginBottom: 11, borderWidth: 1, borderColor: '#272E3D' },
  row: { flexDirection: 'row', alignItems: 'center' }, avatar: { width: 35, height: 35, borderRadius: 18, backgroundColor: '#3C3545', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  avatarText: { color: '#E8B65A', fontWeight: '900' }, name: { color: 'white', fontWeight: '800', fontSize: 12 }, time: { color: '#858D9F', fontSize: 10, marginTop: 3 }, dots: { color: '#8C93A3' },
  body: { color: '#D5D8E0', fontSize: 13, lineHeight: 19, marginTop: 13 }, likes: { color: '#A3A9B7', fontSize: 11, marginTop: 13 },
  disclaimer: { color: '#747C8E', fontSize: 11, lineHeight: 17, marginTop: 8, marginBottom: 25 }
});