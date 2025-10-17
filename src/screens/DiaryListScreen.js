import React, { useMemo, useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Image, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import DiaryCard from '../components/DiaryCard';
import DiaryDetailModal from '../components/DiaryDetailModal';
import { COLORS, SPACE, TYPO, BREAKPOINTS, RADIUS } from '../styles/tokens';

const DATA = [
  { id: 1, title: 'Pagi yang Tenang', date: '2025-10-06', preview: 'Bangun lebih pagi…', body: 'Catatan lengkap…', moodUri: 'https://picsum.photos/seed/happy/200', heroUri: 'https://picsum.photos/seed/happyhero/800/450' },
  { id: 2, title: 'Produktif di Kampus', date: '2025-10-05', preview: 'Menyelesaikan modul…', body: 'Kemajuan proyek…', moodUri: 'https://picsum.photos/seed/focus/200', heroUri: 'https://picsum.photos/seed/focushero/800/450' },
  { id: 3, title: 'Senja di Taman', date: '2025-10-04', preview: 'Membaca buku…', body: 'Refleksi singkat…', moodUri: 'https://picsum.photos/seed/calm/200', heroUri: 'https://picsum.photos/seed/calmhero/800/450' },
  { id: 4, title: 'Hujan dan Kopi', date: '2025-10-03', preview: 'Menikmati aroma hujan…', body: 'Hari ini hujan deras, tapi suasana hangat ditemani secangkir kopi.', moodUri: 'https://picsum.photos/seed/rain/200', heroUri: 'https://picsum.photos/seed/rainhero/800/450' },
  { id: 5, title: 'Belajar Konsisten', date: '2025-10-02', preview: 'Mencoba tetap fokus…', body: 'Sedikit demi sedikit, hasil mulai terlihat dari kebiasaan belajar rutin.', moodUri: 'https://picsum.photos/seed/learn/200', heroUri: 'https://picsum.photos/seed/learnhero/800/450' },
  { id: 6, title: 'Hari Bersama Teman', date: '2025-10-01', preview: 'Tertawa bersama…', body: 'Makan siang bersama teman lama membuat hari terasa menyenangkan.', moodUri: 'https://picsum.photos/seed/friends/200', heroUri: 'https://picsum.photos/seed/friendshero/800/450' },
  { id: 7, title: 'Jalan Pagi di Tepi Laut', date: '2025-09-30', preview: 'Udara segar…', body: 'Berjalan di tepi pantai saat matahari terbit benar-benar menenangkan pikiran.', moodUri: 'https://picsum.photos/seed/sea/200', heroUri: 'https://picsum.photos/seed/seahero/800/450' },
  { id: 8, title: 'Menikmati Kesendirian', date: '2025-09-29', preview: 'Waktu refleksi diri…', body: 'Belajar menikmati waktu sendiri tanpa gangguan, rasanya damai.', moodUri: 'https://picsum.photos/seed/alone/200', heroUri: 'https://picsum.photos/seed/alonehero/800/450' },
  { id: 9, title: 'Hari Tanpa Gadget', date: '2025-09-28', preview: 'Detoks digital…', body: 'Seharian tanpa ponsel terasa aneh, tapi sangat menyegarkan bagi pikiran.', moodUri: 'https://picsum.photos/seed/detox/200', heroUri: 'https://picsum.photos/seed/detoxhero/800/450' },
  { id: 10, title: 'Malam Penuh Bintang', date: '2025-09-27', preview: 'Langit malam cerah…', body: 'Melihat bintang di langit malam membuatku merasa kecil tapi bersyukur.', moodUri: 'https://picsum.photos/seed/stars/200', heroUri: 'https://picsum.photos/seed/starshero/800/450' },
];

export default function DiaryListScreen() {
  const { width } = useWindowDimensions();
  const twoCols = width >= BREAKPOINTS.tablet;
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const renderItem = ({ item }) => (
    <View style={[styles.itemWrap, twoCols && styles.itemWrap2]}>
      <DiaryCard
        title={item.title}
        date={item.date}
        preview={item.preview}
        moodUri={item.moodUri}
        variant={twoCols ? 'grid' : 'list'}
        onPress={() => setSelected(item)}
      />
    </View>
  );

  const keyForCols = useMemo(() => (twoCols ? 'grid2' : 'list1'), [twoCols]);

  return (
    <LinearGradient
      colors={[COLORS.gradientStart, COLORS.gradientEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Text style={styles.header}>Buku Harian</Text>

      {loading ? (
        <View style={styles.skeletonWrap}>
          {[...Array(6)].map((_, i) => (
            <View key={i} style={styles.skeletonCard} />
          ))}
        </View>
      ) : (
        <FlatList
          key={keyForCols}
          data={DATA}
          numColumns={twoCols ? 2 : 1}
          keyExtractor={(it) => String(it.id)}
          renderItem={renderItem}
          columnWrapperStyle={twoCols ? { gap: SPACE.m } : undefined}
          contentContainerStyle={{ padding: SPACE.l, gap: SPACE.m, paddingTop: SPACE.m }}
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Image
                source={{ uri: 'https://cdn-icons-png.flaticon.com/512/4076/4076509.png' }}
                style={styles.emptyIcon}
              />
              <Text style={styles.emptyText}>Belum ada catatan hari ini 🌿</Text>
              <Text style={styles.emptySubText}>Tulislah sesuatu untuk mengawali harimu dengan refleksi positif.</Text>
            </View>
          }
        />
      )}

      <DiaryDetailModal visible={!!selected} entry={selected} onClose={() => setSelected(null)} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    fontSize: TYPO.h1,
    fontWeight: '700',
    paddingHorizontal: SPACE.l,
    paddingTop: SPACE.l,
    color: COLORS.text,
  },
  itemWrap: { flex: 1 },
  itemWrap2: { flex: 1 / 2 },
  emptyWrap: { alignItems: 'center', marginTop: 80, paddingHorizontal: 20 },
  emptyIcon: { width: 100, height: 100, opacity: 0.8, marginBottom: SPACE.m },
  emptyText: { fontSize: 16, fontWeight: '700', color: COLORS.text, marginBottom: 4 },
  emptySubText: { fontSize: 13, color: COLORS.muted, textAlign: 'center' },
  skeletonWrap: { padding: SPACE.l },
  skeletonCard: {
    height: 90,
    borderRadius: RADIUS.card,
    backgroundColor: '#e5e7eb',
    marginBottom: SPACE.m,
    opacity: 0.7,
  },
});
