import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Movie } from '../data/movies';

export default function MovieCard({ movie, onPress, compact = false }: {
  movie: Movie; onPress: () => void; compact?: boolean;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.card, compact && styles.compact]}>
      <View style={[styles.posterWrap, compact && styles.compactPosterWrap]}>
        <Image source={{ uri: movie.poster }} style={styles.poster} resizeMode="cover" />
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>★ {movie.rating}</Text>
        </View>
      </View>
      <View style={[styles.info, compact && styles.compactInfo]}>
        <Text style={styles.title} numberOfLines={2}>{movie.title}</Text>
        <Text style={styles.year}>{movie.year}</Text>
        <View style={styles.industryRow}>
          <View style={styles.industryBadge}>
            <Text style={styles.industryText}>{movie.industry}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: 148, marginRight: 14 },
  compact: { width: '100%', flexDirection: 'row', marginRight: 0, marginBottom: 12, alignItems: 'center' },

  posterWrap: { position: 'relative', width: '100%', height: 220, borderRadius: 14, overflow: 'hidden', backgroundColor: '#1A2030' },
  compactPosterWrap: { width: 72, height: 108, flexShrink: 0 },

  poster: { width: '100%', height: '100%' },

  ratingBadge: {
    position: 'absolute', top: 8, right: 8,
    backgroundColor: 'rgba(9,11,18,0.82)',
    borderRadius: 8, paddingHorizontal: 7, paddingVertical: 3,
    borderWidth: 1, borderColor: 'rgba(232,182,90,0.4)',
  },
  ratingText: { color: '#E8B65A', fontSize: 10, fontWeight: '800' },

  info: { paddingTop: 9 },
  compactInfo: { flex: 1, paddingTop: 0, paddingLeft: 12 },

  title: { color: '#F0F2F7', fontSize: 13, fontWeight: '700', lineHeight: 17 },
  year: { color: '#6B7280', fontSize: 11, marginTop: 3 },
  industryRow: { marginTop: 6 },
  industryBadge: {
    alignSelf: 'flex-start', backgroundColor: '#1E2535',
    borderRadius: 6, paddingHorizontal: 7, paddingVertical: 3,
    borderWidth: 1, borderColor: '#2B3448',
  },
  industryText: { color: '#9BA3B8', fontSize: 9, fontWeight: '700', letterSpacing: 0.5 },
});
