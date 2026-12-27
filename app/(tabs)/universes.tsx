import { useEffect, useRef, useState } from 'react';
import {
  Animated, Easing, ScrollView, StyleSheet, Text,
  View, Pressable, Image,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { movies, universes } from '../../data/movies';

// ── Animated timeline card ────────────────────────────────────────────────
function TimelineItem({
  movie, index, isLast,
}: { movie: (typeof movies)[0]; index: number; isLast: boolean }) {
  const slideAnim = useRef(new Animated.Value(60)).current;
  const fadeAnim  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1, duration: 400,
        delay: index * 80,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0, duration: 400,
        delay: index * 80,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [movie.id]);

  return (
    <Animated.View
      style={[s.timelineRow, { opacity: fadeAnim, transform: [{ translateX: slideAnim }] }]}
    >
      {/* Year column */}
      <View style={s.yearCol}>
        <Text style={s.yearText}>{movie.year}</Text>
        {!isLast && <View style={s.yearLine} />}
      </View>

      {/* Dot + connector */}
      <View style={s.dotCol}>
        <View style={[s.dot, index === 0 && s.dotFirst]} />
        {!isLast && <View style={s.dotConnector} />}
      </View>

      {/* Card */}
      <Pressable
        style={({ pressed }) => [s.card, pressed && s.cardPressed]}
        onPress={() => router.push({ pathname: '/movie/[id]', params: { id: movie.id } })}
      >
        <Image source={{ uri: movie.poster }} style={s.cardPoster} resizeMode="cover" />
        <View style={s.cardOverlay} />
        <View style={s.cardContent}>
          <Text style={s.cardRelation}>{movie.relation.toUpperCase()}</Text>
          <Text style={s.cardTitle} numberOfLines={2}>{movie.title}</Text>
          <Text style={s.cardGenre} numberOfLines={1}>{movie.genre}</Text>
          <View style={s.cardRatingRow}>
            <Text style={s.cardStar}>★</Text>
            <Text style={s.cardRating}> {movie.rating}</Text>
          </View>
        </View>
        <Text style={s.cardArrow}>›</Text>
      </Pressable>
    </Animated.View>
  );
}

// ── Universe selector card ────────────────────────────────────────────────
function UniverseChip({
  universe: u, active, onPress,
}: { universe: (typeof universes)[0]; active: boolean; onPress: () => void }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.93, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1,    duration: 120, useNativeDriver: true }),
    ]).start();
    onPress();
  };

  const filmCount = u.movieIds.length;

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }], marginRight: 10 }}>
      <Pressable
        onPress={handlePress}
        style={[s.chip, active && s.chipActive, { borderColor: active ? u.color : '#2B3242' }]}
      >
        <View style={[s.chipDot, { backgroundColor: u.color }]} />
        <View>
          <Text style={[s.chipText, active && s.chipTextActive]} numberOfLines={1}>{u.title}</Text>
          <Text style={s.chipCount}>{filmCount} film{filmCount !== 1 ? 's' : ''}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

// ── Other universe preview card ────────────────────────────────────────────
function OtherUniverseCard({
  universe: u, onPress,
}: { universe: (typeof universes)[0]; onPress: () => void }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const films = u.movieIds.map(id => movies.find(m => m.id === id)).filter(Boolean) as typeof movies;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.97, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1,    duration: 100, useNativeDriver: true }),
    ]).start();
    onPress();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Pressable onPress={handlePress} style={[s.otherCard, { borderLeftColor: u.color, borderLeftWidth: 3 }]}>
        <View style={s.otherCardHeader}>
          <View>
            <Text style={s.otherTitle}>{u.title}</Text>
            <Text style={s.otherSub}>{u.subtitle}</Text>
          </View>
          <Text style={s.otherArrow}>›</Text>
        </View>
        <View style={s.otherPosters}>
          {films.slice(0, 5).map(m => (
            <Image key={m.id} source={{ uri: m.poster }} style={s.otherPoster} resizeMode="cover" />
          ))}
          {films.length > 5 && (
            <View style={s.otherMore}>
              <Text style={s.otherMoreText}>+{films.length - 5}</Text>
            </View>
          )}
        </View>
      </Pressable>
    </Animated.View>
  );
}

// ── Main screen ────────────────────────────────────────────────────────────
export default function UniversesScreen() {
  const params = useLocalSearchParams<{ universe?: string }>();
  const [selected, setSelected] = useState(params.universe || universes[0].id);
  const scrollRef = useRef<ScrollView>(null);

  // Header fade in
  const headerAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(headerAnim, {
      toValue: 1, duration: 600,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    if (params.universe) setSelected(params.universe);
  }, [params.universe]);

  const universe = universes.find(u => u.id === selected) ?? universes[0];
  const timelineMovies = universe.movieIds
    .map(id => movies.find(m => m.id === id))
    .filter(Boolean) as typeof movies;

  const handleSelect = (id: string) => {
    setSelected(id);
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  return (
    <ScrollView
      ref={scrollRef}
      style={s.screen}
      contentContainerStyle={{ paddingBottom: 48 }}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Header ── */}
      <Animated.View style={[s.header, { opacity: headerAnim, transform: [{ translateY: Animated.multiply(Animated.add(headerAnim, -1), -20) }] }]}>
        <Text style={s.heading}>Cinematic Universes</Text>
        <Text style={s.sub}>Choose a universe. Follow every connection.</Text>
      </Animated.View>

      {/* ── Universe selector chips ── */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.chipsScroll} contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 4 }}>
        {universes.map(u => (
          <UniverseChip
            key={u.id}
            universe={u}
            active={selected === u.id}
            onPress={() => handleSelect(u.id)}
          />
        ))}
      </ScrollView>

      {/* ── Active universe hero banner ── */}
      <View style={[s.universeBanner, { backgroundColor: universe.color }]}>
        {/* Poster strip in background */}
        <View style={s.bannerPostersRow}>
          {timelineMovies.slice(0, 5).map((m, i) => (
            <Image
              key={m.id}
              source={{ uri: m.poster }}
              style={[s.bannerBgPoster, { opacity: 0.18 - i * 0.02, right: i * 44 }]}
              resizeMode="cover"
            />
          ))}
        </View>
        <View style={s.bannerContent}>
          <Text style={s.bannerLabel}>CINEMATIC UNIVERSE</Text>
          <Text style={s.bannerTitle}>{universe.title}</Text>
          <Text style={s.bannerSub}>{universe.subtitle}</Text>
          <View style={s.bannerStats}>
            <View style={s.bannerStat}>
              <Text style={s.bannerStatNum}>{timelineMovies.length}</Text>
              <Text style={s.bannerStatLabel}>FILMS</Text>
            </View>
            <View style={s.bannerStatDivider} />
            <View style={s.bannerStat}>
              <Text style={s.bannerStatNum}>
                {timelineMovies[0]?.year}–{timelineMovies[timelineMovies.length - 1]?.year}
              </Text>
              <Text style={s.bannerStatLabel}>TIMELINE</Text>
            </View>
          </View>
        </View>
      </View>

      {/* ── Watch order timeline ── */}
      <View style={s.sectionHeader}>
        <View style={s.sectionLine} />
        <Text style={s.sectionLabel}>WATCH ORDER</Text>
        <View style={s.sectionLine} />
      </View>

      <View style={s.timeline}>
        {timelineMovies.map((m, idx) => (
          <TimelineItem
            key={`${selected}-${m.id}`}
            movie={m}
            index={idx}
            isLast={idx === timelineMovies.length - 1}
          />
        ))}
      </View>

      {/* ── Other universes ── */}
      {universes.filter(u => u.id !== selected).length > 0 && (
        <>
          <View style={s.sectionHeader}>
            <View style={s.sectionLine} />
            <Text style={s.sectionLabel}>MORE UNIVERSES</Text>
            <View style={s.sectionLine} />
          </View>
          <View style={{ paddingHorizontal: 18 }}>
            {universes.filter(u => u.id !== selected).map(u => (
              <OtherUniverseCard
                key={u.id}
                universe={u}
                onPress={() => handleSelect(u.id)}
              />
            ))}
          </View>
        </>
      )}

      <Text style={s.disclaimer}>
        Timeline based on release order. More universes added as the catalogue grows.
      </Text>
    </ScrollView>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────────
const GOLD   = '#E8B65A';
const DARK   = '#090B12';
const CARD   = '#131A25';
const BORDER = '#1E2838';

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: DARK },

  // Header
  header: { paddingHorizontal: 18, paddingTop: 20, paddingBottom: 16 },
  heading: { color: '#F0F2F7', fontSize: 28, fontWeight: '900', letterSpacing: -0.5 },
  sub: { color: '#6B7280', fontSize: 13, marginTop: 5 },

  // Chips
  chipsScroll: { marginBottom: 18 },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    paddingHorizontal: 14, paddingVertical: 10,
    backgroundColor: CARD, borderRadius: 14,
    borderWidth: 1, borderColor: BORDER,
  },
  chipActive: { backgroundColor: '#1A2535' },
  chipDot: { width: 8, height: 8, borderRadius: 4 },
  chipText: { color: '#8A93A8', fontSize: 12, fontWeight: '700' },
  chipTextActive: { color: '#F0F2F7' },
  chipCount: { color: '#4A5168', fontSize: 9, marginTop: 2 },

  // Universe banner
  universeBanner: {
    marginHorizontal: 18, borderRadius: 20, overflow: 'hidden',
    marginBottom: 24, minHeight: 160,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)',
  },
  bannerPostersRow: { position: 'absolute', top: 0, right: 0, bottom: 0, flexDirection: 'row' },
  bannerBgPoster: { position: 'absolute', top: 0, bottom: 0, width: 120 },
  bannerContent: { padding: 22, zIndex: 1 },
  bannerLabel: { color: GOLD, fontSize: 9, fontWeight: '900', letterSpacing: 2 },
  bannerTitle: { color: 'white', fontSize: 22, fontWeight: '900', marginTop: 8, lineHeight: 26 },
  bannerSub: { color: 'rgba(255,255,255,0.65)', fontSize: 12, marginTop: 6, lineHeight: 17 },
  bannerStats: { flexDirection: 'row', alignItems: 'center', marginTop: 16, gap: 16 },
  bannerStat: { alignItems: 'center' },
  bannerStatNum: { color: GOLD, fontSize: 18, fontWeight: '900' },
  bannerStatLabel: { color: 'rgba(255,255,255,0.4)', fontSize: 8, fontWeight: '700', letterSpacing: 1.2, marginTop: 2 },
  bannerStatDivider: { width: 1, height: 28, backgroundColor: 'rgba(255,255,255,0.15)' },

  // Section header
  sectionHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, marginBottom: 16, gap: 10 },
  sectionLine: { flex: 1, height: 1, backgroundColor: BORDER },
  sectionLabel: { color: '#3A4055', fontSize: 10, fontWeight: '900', letterSpacing: 2 },

  // Timeline
  timeline: { paddingHorizontal: 18, marginBottom: 28 },
  timelineRow: { flexDirection: 'row', marginBottom: 2 },

  yearCol: { width: 46, alignItems: 'flex-end', paddingRight: 10, paddingTop: 18 },
  yearText: { color: '#3A4868', fontSize: 11, fontWeight: '800' },
  yearLine: { flex: 1, width: 1, backgroundColor: '#1E2838', marginTop: 6 },

  dotCol: { width: 20, alignItems: 'center', paddingTop: 20 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#252D40', borderWidth: 2, borderColor: '#3A4868' },
  dotFirst: { backgroundColor: GOLD, borderColor: GOLD, width: 12, height: 12, borderRadius: 6 },
  dotConnector: { flex: 1, width: 2, backgroundColor: '#1E2838', marginTop: 4 },

  card: {
    flex: 1, flexDirection: 'row', marginLeft: 10, marginBottom: 12,
    backgroundColor: CARD, borderRadius: 16, overflow: 'hidden',
    borderWidth: 1, borderColor: BORDER,
  },
  cardPressed: { opacity: 0.85, transform: [{ scale: 0.985 }] },
  cardPoster: { width: 72, height: 108 },
  cardOverlay: { position: 'absolute', left: 0, top: 0, width: 72, bottom: 0, backgroundColor: 'rgba(9,11,18,0.1)' },
  cardContent: { flex: 1, padding: 12, justifyContent: 'center' },
  cardRelation: { color: GOLD, fontSize: 8, fontWeight: '900', letterSpacing: 1.5 },
  cardTitle: { color: 'white', fontSize: 14, fontWeight: '800', marginTop: 4, lineHeight: 18 },
  cardGenre: { color: '#6B7280', fontSize: 10, marginTop: 4 },
  cardRatingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  cardStar: { color: GOLD, fontSize: 11 },
  cardRating: { color: GOLD, fontSize: 11, fontWeight: '700' },
  cardArrow: { color: '#2A3448', fontSize: 26, alignSelf: 'center', paddingRight: 12 },

  // Other universe cards
  otherCard: {
    backgroundColor: CARD, borderRadius: 16, padding: 16,
    marginBottom: 12, borderWidth: 1, borderColor: BORDER,
  },
  otherCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  otherTitle: { color: 'white', fontWeight: '800', fontSize: 14 },
  otherSub: { color: '#6B7280', fontSize: 11, marginTop: 3, maxWidth: 240 },
  otherArrow: { color: '#3A4868', fontSize: 24 },
  otherPosters: { flexDirection: 'row', gap: 6 },
  otherPoster: { width: 48, height: 72, borderRadius: 8, backgroundColor: '#1A2030' },
  otherMore: { width: 48, height: 72, borderRadius: 8, backgroundColor: '#1E2838', alignItems: 'center', justifyContent: 'center' },
  otherMoreText: { color: GOLD, fontWeight: '900', fontSize: 13 },

  disclaimer: { color: '#2A3448', fontSize: 10, lineHeight: 16, marginTop: 8, marginBottom: 16, paddingHorizontal: 18, textAlign: 'center' },
});
