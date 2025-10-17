import React from 'react';
import { Modal, View, Text, Image, StyleSheet, Pressable, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACE, RADIUS, TYPO } from '../styles/tokens';

export default function DiaryDetailModal({ visible, onClose, entry }) {
  if (!entry) return null;
  const { title, date, body, heroUri } = entry;

  return (
    <Modal visible={visible} animationType="slide">
      <LinearGradient
        colors={[COLORS.gradientStart, COLORS.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <Image source={{ uri: heroUri || entry.moodUri }} style={styles.hero} />
          <View style={styles.content}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.date}>{date}</Text>
            <Text style={styles.body}>{body}</Text>

            <Pressable onPress={onClose} style={({ pressed }) => [
              styles.button,
              pressed && { opacity: 0.9 }
            ]}>
              <Text style={styles.buttonText}>Tutup</Text>
            </Pressable>
          </View>
        </ScrollView>
      </LinearGradient>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: {
    width: '100%',
    aspectRatio: 21 / 9,
    borderBottomLeftRadius: RADIUS.card,
    borderBottomRightRadius: RADIUS.card,
    backgroundColor: '#ddd',
  },
  content: { padding: SPACE.l, gap: SPACE.s },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACE.s,
  },
  date: {
    fontSize: TYPO.caption,
    color: COLORS.muted,
    textAlign: 'center',
    marginBottom: SPACE.m,
  },
  body: {
    fontSize: TYPO.body,
    color: COLORS.text,
    lineHeight: 22,
    textAlign: 'justify',
  },
  button: {
    marginTop: SPACE.l,
    paddingVertical: SPACE.m,
    borderRadius: RADIUS.card,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    letterSpacing: 0.5,
    fontSize: 16,
  },
});
