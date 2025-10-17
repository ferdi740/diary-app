import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACE, RADIUS, TYPO } from '../styles/tokens';


const moodColors = {
  happy: '#FACC15',
  calm: '#60A5FA', 
  rain: '#38BDF8',
  focus: '#34D399',
  learn: '#A78BFA',
  friends: '#F472B6',
  sea: '#06B6D4',
  alone: '#94A3B8',
  detox: '#FBBF24',
  stars: '#818CF8',
};

export default function DiaryCard({ title, date, preview, moodUri, onPress, variant='list' }) {
  const moodKey = Object.keys(moodColors).find((key) => moodUri.includes(key));
  const borderColor = moodColors[moodKey] || COLORS.border;

  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: '#dbeafe' }}
      style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}
      accessible accessibilityLabel={`Entri ${title} tanggal ${date}`}
    >
      <LinearGradient
        colors={[COLORS.gradientStart, COLORS.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.card, variant === 'grid' && styles.cardGrid]}
      >
        <Image source={{ uri: moodUri }} style={[styles.mood, { borderColor }]} />
        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={1}>{title}</Text>
          <Text style={styles.date}>{date}</Text>
          <Text style={styles.preview} numberOfLines={3} ellipsizeMode="tail">{preview}</Text>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE.m,
    padding: SPACE.m,
    borderRadius: RADIUS.card,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  cardGrid: { flexDirection: 'column', alignItems: 'flex-start' },
  mood: {
    width: 64,
    height: 64,
    borderRadius: RADIUS.avatar,
    borderWidth: 3,
    backgroundColor: '#eef2ff',
  },
  content: { flex: 1 },
  title: { fontSize: TYPO.title, fontWeight: '700', color: COLORS.text },
  date: { fontSize: TYPO.caption, color: COLORS.muted, marginBottom: SPACE.s },
  preview: { fontSize: TYPO.body, color: COLORS.text, lineHeight: 20 },
});
