import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View, Image, Pressable, Linking, Platform } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { movies, related } from '../../data/movies';

function hqPoster(url: string) {
  return url.replace('/w500/', '/w780/').replace('/w342/', '/w780/');
}

export default function MovieDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [showTrailer, setShowTrailer] = useState(false);
  const movie = movies.find(m => m.id === id) || movies[0];
  const connections = (related[movie.id] || [])
    .map(x => movies.find(m => m.id === x))
    .filter(Boolean);

  const openTrailerNative = () =>
    Linking.openURL(`https://www.youtube.com/watch?v=${movie.trailerYoutubeId}`);

  return (
    <ScrollView style={s.screen} contentContainerStyle={{ paddingBottom: 48 }} showsVerticalScrollIndicator={false}>

      {/* Hero */}
      <View style={s.heroContainer}>
        <Image source={{ uri: hqPoster(movie.poster) }} style={s.heroPoster} resizeMode="cover" />
        <View style={s.heroScrimTop} />
        <View style={s.heroScrimBottom} />
        <Pressable style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backIcon}>‹</Text>
          <Text style={s.backLabel}>BACK</Text>
        </Pressable>
        <View style={s.heroMeta}>
          <View style={s.industryBadge}>
            <Text style={s.industryText}>{movie.industry.toUpperCase()}</Text>
          </View>
          <Text style={s.heroTitle} numberOfLines={2}>{movie.title}</Text>
          <View style={s.heroRow}>
            <Text style={s.heroYear}>{movie.year}</Text>
            <Text style={s.heroBullet}> · </Text>
            <Text style={s.heroGenre}>{movie.genre}</Text>
            <Text style={s.heroBullet}> · </Text>
            <Text style={s.heroStar}>★ </Text>
            <Text style={s.heroRating}>{movie.rating}</Text>
          </View>
        </View>
      </View>

      {/* Action buttons */}
      <View style={s.actions}>
        {Platform.OS === 'web' && !movie.trailerEmbedDisabled ? (
          <Pressable
            style={[s.trailerBtn, showTrailer && s.trailerBtnClose]}
            onPress={() => setShowTrailer(v => !v)}
          >
            <Text style={[s.trailerIcon, showTrailer && s.trailerIconClose]}>{showTrailer ? '✕' : '▶'}</Text>
            <Text style={[s.trailerText, showTrailer && s.trailerTextClose]}>{showTrailer ? 'Close Trailer' : 'Watch Trailer'}</Text>
          </Pressable>
        ) : (
          <Pressable style={s.trailerBtn} onPress={openTrailerNative}>
            <Text style={s.trailerIcon}>▶</Text>
            <Text style={s.trailerText}>{movie.trailerEmbedDisabled ? 'Watch Trailer on YouTube ↗' : 'Watch Trailer'}</Text>
          </Pressable>
        )}
        {movie.universeOrder > 0 && (
          <Pressable style={s.timelineBtn} onPress={() => router.push('/(tabs)/universes')}>
            <Text style={s.timelineBtnText}>🎬  Timeline</Text>
          </Pressable>
        )}
      </View>

      {/* Trailer embed — web only, explicit height required */}
      {Platform.OS === 'web' && showTrailer && (
        <View style={s.trailerWrapper}>
          {/* @ts-ignore */}
          <iframe
            key={`trailer-${movie.id}`}
            src={`https://www.youtube.com/embed/${movie.trailerYoutubeId}?autoplay=1&rel=0&modestbranding=1`}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
            style={{ width: '100%', height: '100%', border: 'none', display: 'block' } as any}
            title={`${movie.title} trailer`}
          />
        </View>
      )}

      {/* Overview */}
      <View style={s.section}>
        <Text style={s.sectionLabel}>OVERVIEW</Text>
        <Text style={s.body}>{movie.description}</Text>
      </View>

      {/* Cast — professional grid with photo + name + character */}
      <View style={s.section}>
        <Text style={s.sectionLabel}>CAST</Text>
        <View style={s.castGrid}>
          {movie.cast.map(c => (
            <View key={c.name} style={s.castCard}>
              <Image source={{ uri: c.photo }} style={s.castPhoto} resizeMode="cover" defaultSource={{ uri: 'https://image.tmdb.org/t/p/w185/wXyBm8FRBPD6rRFCp3JO6hnA0E9.jpg' }} />
              <Text style={s.castName} numberOfLines={2}>{c.name}</Text>
              <Text style={s.castCharacter} numberOfLines={2}>{c.character}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Universe */}
      <View style={s.section}>
        <Text style={s.sectionLabel}>CINEMATIC UNIVERSE</Text>
        <Pressable style={s.universeCard} onPress={() => router.push('/(tabs)/universes')}>
          <View style={{ flex: 1 }}>
            <Text style={s.universeName}>{movie.universe}</Text>
            <Text style={s.universeRelation}>{movie.relation}</Text>
            {movie.universeOrder > 0 && <Text style={s.universeHint}>Tap to see the full timeline →</Text>}
          </View>
          {movie.universeOrder > 0 && (
            <View style={s.orderBadge}>
              <Text style={s.orderNum}>#{movie.universeOrder}</Text>
              <Text style={s.orderLabel}>ORDER</Text>
            </View>
          )}
        </Pressable>
      </View>

      {/* Connected movies */}
      {connections.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionLabel}>CONNECTED MOVIES</Text>
          {connections.map(m => (
            <Pressable key={m!.id} style={s.connCard}
              onPress={() => router.push({ pathname: '/movie/[id]', params: { id: m!.id } })}>
              <Image source={{ uri: m!.poster }} style={s.connPoster} resizeMode="cover" />
              <View style={s.connInfo}>
                <Text style={s.connIndustry}>{m!.industry.toUpperCase()}</Text>
                <Text style={s.connTitle}>{m!.title}</Text>
                <Text style={s.connMeta}>{m!.year} · {m!.genre}</Text>
                <View style={s.connRow}>
                  <Text style={s.connStar}>★</Text>
                  <Text style={s.connScore}> {m!.rating}</Text>
                  <Text style={s.connDot}> · </Text>
                  <Text style={s.connRelation}>{m!.relation}</Text>
                </View>
              </View>
              <Text style={s.connArrow}>›</Text>
            </Pressable>
          ))}
        </View>
      )}

      <Text style={s.foot}>Sample ratings. Connect a licensed data source for live information.</Text>
    </ScrollView>
  );
}

const GOLD = '#E8B65A';
const DARK = '#090B12';
const CARD = '#141925';
const BORDER = '#252B3A';

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: DARK },
  heroContainer: { height: 480, position: 'relative', backgroundColor: '#202536' },
  heroPoster: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  heroScrimTop: { position: 'absolute', top: 0, left: 0, right: 0, height: 120, backgroundColor: 'rgba(9,11,18,0.5)' },
  heroScrimBottom: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 300, backgroundColor: 'rgba(9,11,18,0.88)' },
  backBtn: { position: 'absolute', top: 54, left: 18, flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 22, paddingHorizontal: 14, paddingVertical: 8 },
  backIcon: { color: GOLD, fontSize: 22, lineHeight: 22 },
  backLabel: { color: GOLD, fontSize: 11, fontWeight: '900', letterSpacing: 1.5 },
  heroMeta: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 22, paddingBottom: 26 },
  industryBadge: { alignSelf: 'flex-start', backgroundColor: GOLD, borderRadius: 5, paddingHorizontal: 8, paddingVertical: 4, marginBottom: 10 },
  industryText: { color: '#17130B', fontSize: 9, fontWeight: '900', letterSpacing: 2 },
  heroTitle: { color: 'white', fontSize: 30, fontWeight: '900', lineHeight: 36, textShadowColor: 'rgba(0,0,0,0.9)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 10 },
  heroRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10, flexWrap: 'wrap' },
  heroYear: { color: '#C5CAD8', fontSize: 13 },
  heroBullet: { color: '#6B7280', fontSize: 13 },
  heroGenre: { color: '#C5CAD8', fontSize: 13 },
  heroStar: { color: GOLD, fontSize: 13, fontWeight: '800' },
  heroRating: { color: GOLD, fontSize: 13, fontWeight: '900' },
  actions: { flexDirection: 'row', gap: 10, paddingHorizontal: 18, paddingTop: 18, paddingBottom: 4 },
  trailerBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: GOLD, borderRadius: 14, paddingVertical: 15, gap: 8 },
  trailerBtnClose: { backgroundColor: '#3A3D50' },
  trailerIcon: { color: '#17130B', fontSize: 16, fontWeight: '900' },
  trailerIconClose: { color: '#E0E3EC' },
  trailerText: { color: '#17130B', fontSize: 14, fontWeight: '900' },
  trailerTextClose: { color: '#E0E3EC' },
  timelineBtn: { backgroundColor: CARD, borderRadius: 14, paddingVertical: 15, paddingHorizontal: 18, borderWidth: 1, borderColor: BORDER, alignItems: 'center', justifyContent: 'center' },
  timelineBtnText: { color: '#D0D4E0', fontSize: 13, fontWeight: '700' },
  trailerWrapper: { marginHorizontal: 18, marginTop: 16, marginBottom: 4, height: 210, borderRadius: 14, overflow: 'hidden', backgroundColor: '#000' },
  section: { paddingHorizontal: 18, marginTop: 28 },
  sectionLabel: { color: GOLD, fontSize: 10, fontWeight: '900', letterSpacing: 2, marginBottom: 14 },
  body: { color: '#B8BDC9', fontSize: 14, lineHeight: 23 },
  castGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  castCard: { width: 90, alignItems: 'center' },
  castPhoto: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#202536', borderWidth: 2, borderColor: BORDER },
  castName: { color: '#E0E3EC', fontSize: 10, fontWeight: '700', marginTop: 7, textAlign: 'center' },
  castCharacter: { color: '#6B7280', fontSize: 9, marginTop: 3, textAlign: 'center' },
  universeCard: { backgroundColor: CARD, borderRadius: 14, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: BORDER },
  universeName: { color: 'white', fontWeight: '800', fontSize: 15 },
  universeRelation: { color: GOLD, fontSize: 12, marginTop: 4 },
  universeHint: { color: '#5A6070', fontSize: 10, marginTop: 7 },
  orderBadge: { alignItems: 'center', marginLeft: 16, minWidth: 48 },
  orderNum: { color: GOLD, fontSize: 28, fontWeight: '900', lineHeight: 30 },
  orderLabel: { color: '#5A6070', fontSize: 8, fontWeight: '700', letterSpacing: 1.2, marginTop: 2 },
  connCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: CARD, borderRadius: 14, marginBottom: 10, overflow: 'hidden', borderWidth: 1, borderColor: BORDER },
  connPoster: { width: 72, height: 108, backgroundColor: '#202536' },
  connInfo: { flex: 1, padding: 14 },
  connIndustry: { color: GOLD, fontSize: 8, fontWeight: '900', letterSpacing: 1.5 },
  connTitle: { color: 'white', fontWeight: '800', fontSize: 14, marginTop: 4 },
  connMeta: { color: '#8D94A8', fontSize: 11, marginTop: 4 },
  connRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  connStar: { color: GOLD, fontSize: 11 },
  connScore: { color: GOLD, fontSize: 11, fontWeight: '800' },
  connDot: { color: '#6B7280', fontSize: 11 },
  connRelation: { color: '#8D94A8', fontSize: 10 },
  connArrow: { color: '#4A5168', fontSize: 28, paddingRight: 14 },
  foot: { color: '#3A4055', fontSize: 10, lineHeight: 16, marginTop: 36, marginBottom: 12, paddingHorizontal: 18, textAlign: 'center' },
});
