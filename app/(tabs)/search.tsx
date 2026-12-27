import { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View, Pressable } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { movies } from '../../data/movies';
import MovieCard from '../../components/MovieCard';

export default function SearchScreen() {
  const params = useLocalSearchParams<{ industry?: string }>();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(params.industry || 'All');
  // Tabs stay mounted, so re-running the state initializer is not enough:
  // react to a new industry param whenever navigation sends one.
  useEffect(() => { if (params.industry) setFilter(params.industry); }, [params.industry]);
  const filters = useMemo(() => {
    const base = ['All', 'Hollywood', 'Bangladesh', 'Bollywood', 'Telugu', 'Tamil', 'Malayalam', 'Kannada'];
    return params.industry && !base.includes(params.industry) ? [...base, params.industry] : base;
  }, [params.industry]);
  const results = useMemo(() => movies.filter(m => {
    const matchesText = `${m.title} ${m.industry} ${m.genre} ${m.cast.map(c => c.name).join(' ')}`.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === 'All' || m.industry.toLowerCase().includes(filter.toLowerCase());
    return matchesText && matchesFilter;
  }), [query, filter]);
  return <ScrollView style={s.screen} contentContainerStyle={{ padding: 18 }}>
    <Text style={s.heading}>Find your next story</Text><Text style={s.sub}>Search movies, actors and cinematic universes.</Text>
    <TextInput value={query} onChangeText={setQuery} placeholder="Try Iron Man, Hawa, RRR..." placeholderTextColor="#737B8D" style={s.input} autoCapitalize="none" />
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 16 }}>
      {filters.map(f => <Pressable key={f} onPress={() => setFilter(f)} style={[s.filter, filter === f && s.selected]}><Text style={[s.filterText, filter === f && { color: '#17130B' }]}>{f}</Text></Pressable>)}
    </ScrollView>
    <Text style={s.count}>{results.length} MOVIES FOUND</Text>
    {results.map(m => <MovieCard key={m.id} movie={m} compact onPress={() => router.push({ pathname: '/movie/[id]', params: { id: m.id } })} />)}
    {results.length === 0 && <Text style={s.empty}>No matching sample movies. Try another title or industry.</Text>}
  </ScrollView>;
}
const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#090B12' }, heading: { color: '#F5F5F7', fontSize: 27, fontWeight: '900', marginTop: 12 },
  sub: { color: '#9299AA', fontSize: 13, marginTop: 7, marginBottom: 19 },
  input: { backgroundColor: '#171D2A', borderColor: '#30374A', borderWidth: 1, borderRadius: 13, height: 51, paddingHorizontal: 15, color: 'white', fontSize: 14 },
  filter: { paddingHorizontal: 13, paddingVertical: 9, backgroundColor: '#171D2A', borderRadius: 18, marginRight: 8, borderWidth: 1, borderColor: '#30374A' },
  selected: { backgroundColor: '#E8B65A', borderColor: '#E8B65A' }, filterText: { color: '#C3C8D4', fontSize: 11, fontWeight: '700' },
  count: { color: '#E8B65A', fontSize: 10, letterSpacing: 1.5, fontWeight: '800', marginBottom: 14 },
  empty: { color: '#9299AA', marginTop: 30, textAlign: 'center' }
});