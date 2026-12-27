import { ScrollView, StyleSheet, Text, View, Pressable, ImageBackground } from 'react-native';
import { router } from 'expo-router';
import { movies } from '../../data/movies';
import MovieCard from '../../components/MovieCard';

const featured = movies.find(m => m.id === 'dune')!.poster;
const hollywoodMovies = movies.filter(m => m.industry === 'Hollywood');
const southAsiaMovies = movies.filter(m => m.industry !== 'Hollywood');

export default function HomeScreen() {
  const openMovie = (id: string) => router.push({ pathname: '/movie/[id]', params: { id } });

  const Section = ({ title, onMore }: { title: string; onMore?: () => void }) => (
    <View style={styles.sectionHead}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {onMore && <Pressable onPress={onMore}><Text style={styles.more}>See all</Text></Pressable>}
    </View>
  );

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ paddingBottom: 36 }} showsVerticalScrollIndicator={false}>
      <View style={styles.top}>
        <View>
          <Text style={styles.brand}>CINE<Text style={{ color: '#E8B65A' }}>VERSE</Text></Text>
          <Text style={styles.tagline}>Every story connects.</Text>
        </View>
      </View>

      <Pressable onPress={() => router.push('/(tabs)/search')} style={styles.search}>
        <Text style={styles.searchIcon}>⌕</Text>
        <Text style={styles.searchText}>Search movies, actors, universes...</Text>
      </Pressable>

      <ImageBackground source={{ uri: featured }} imageStyle={{ borderRadius: 20, opacity: 0.6 }} style={styles.hero}>
        <View style={styles.heroShade}>
          <Text style={styles.eyebrow}>FEATURED UNIVERSE</Text>
          <Text style={styles.heroTitle}>DUNE</Text>
          <Text style={styles.heroSub}>The epic saga of Arrakis</Text>
          <Pressable style={styles.heroButton} onPress={() => openMovie('dune')}>
            <Text style={styles.heroButtonText}>Explore movie  →</Text>
          </Pressable>
        </View>
      </ImageBackground>

      <Section title="All Movies" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {movies.map(m => <MovieCard key={m.id} movie={m} onPress={() => openMovie(m.id)} />)}
      </ScrollView>

      <Section title="Hollywood" onMore={() => router.push({ pathname: '/(tabs)/search', params: { industry: 'Hollywood' } })} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {hollywoodMovies.map(m => <MovieCard key={m.id} movie={m} onPress={() => openMovie(m.id)} />)}
      </ScrollView>

      <Section title="Discover by industry" />
      <View style={styles.chips}>
        {['Hollywood', 'Bangladesh', 'Bollywood', 'Telugu', 'Tamil', 'Malayalam'].map(x => (
          <Pressable key={x} style={styles.chip} onPress={() => router.push({ pathname: '/(tabs)/search', params: { industry: x } })}>
            <Text style={styles.chipText}>{x}</Text>
          </Pressable>
        ))}
      </View>

      <Section title="South Asian Cinema" onMore={() => router.push({ pathname: '/(tabs)/search', params: { industry: 'Bangladesh' } })} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {southAsiaMovies.map(m => <MovieCard key={m.id} movie={m} onPress={() => openMovie(m.id)} />)}
      </ScrollView>

      <Pressable style={styles.universeCta} onPress={() => router.push('/(tabs)/universes')}>
        <Text style={styles.universeCtaTitle}>Explore Cinematic Universes</Text>
        <Text style={styles.universeCtaBody}>Follow connected timelines across MCU, Dune, Baahubali and more →</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#090B12', paddingHorizontal: 18 },
  top: { paddingTop: 22, paddingBottom: 18 },
  brand: { color: '#F5F5F7', fontSize: 24, fontWeight: '900', letterSpacing: 2 },
  tagline: { color: '#9298A9', fontSize: 11, marginTop: 3, letterSpacing: 1 },
  search: { height: 48, backgroundColor: '#151A27', borderRadius: 13, borderWidth: 1, borderColor: '#252B3A', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, marginBottom: 20 },
  searchIcon: { color: '#E8B65A', fontSize: 24, marginRight: 10 },
  searchText: { color: '#81899B', fontSize: 13 },
  hero: { height: 220, borderRadius: 20, overflow: 'hidden', backgroundColor: '#242B3D', marginBottom: 28 },
  heroShade: { flex: 1, justifyContent: 'flex-end', padding: 20, backgroundColor: 'rgba(5,8,15,0.3)' },
  eyebrow: { color: '#E8B65A', fontSize: 10, fontWeight: '800', letterSpacing: 2 },
  heroTitle: { color: 'white', fontSize: 36, fontWeight: '900', letterSpacing: 4, marginTop: 4 },
  heroSub: { color: '#E3E5EA', fontSize: 12, marginTop: 2 },
  heroButton: { alignSelf: 'flex-start', backgroundColor: '#E8B65A', borderRadius: 8, paddingHorizontal: 14, paddingVertical: 9, marginTop: 12 },
  heroButtonText: { color: '#15120C', fontWeight: '800', fontSize: 12 },
  sectionHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, marginTop: 4 },
  sectionTitle: { color: '#F3F4F7', fontSize: 18, fontWeight: '800', flexShrink: 1 },
  more: { color: '#E8B65A', fontSize: 12, fontWeight: '700' },
  row: { paddingBottom: 24 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 24 },
  chip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, backgroundColor: '#171D2A', borderWidth: 1, borderColor: '#2A3142' },
  chipText: { color: '#C7CBD5', fontSize: 11, fontWeight: '600' },
  universeCta: { padding: 18, backgroundColor: '#171D2A', borderRadius: 16, borderWidth: 1, borderColor: '#30374A' },
  universeCtaTitle: { color: '#E8B65A', fontWeight: '800', fontSize: 15 },
  universeCtaBody: { color: '#A2A8B7', fontSize: 12, lineHeight: 18, marginTop: 6 },
});
