import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const MAX_SATIETY = 10;

export default function FeedScreen() {
  const [satiety, setSatiety] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem('satiety');
      if (saved !== null) setSatiety(Number(saved));
      setLoaded(true);
    })();
  }, []);

  const addSatiety = async () => {
    if (satiety >= MAX_SATIETY) return;
    const next = satiety + 1;
    setSatiety(next);
    await AsyncStorage.setItem('satiety', String(next));
  };

  const resetSatiety = async () => {
    await AsyncStorage.removeItem('satiety');
    setSatiety(0);
  };

  const mood = (() => {
    if (satiety >= MAX_SATIETY) return { emoji: '🙀', text: 'Я наївся! 🙀' };
    if (satiety <= 2)            return { emoji: '😿', text: 'Я голодний...' };
    if (satiety <= 5)            return { emoji: '😺', text: 'Я задоволений!' };
    return                              { emoji: '😻', text: 'Я щасливий!' };
  })();

  const isFull = satiety >= MAX_SATIETY;

  if (!loaded) return null;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Годування 🍖</Text>

      <View style={styles.card}>
        <Text style={styles.bigEmoji}>{mood.emoji}</Text>
        <Text style={styles.satiety}>{satiety}</Text>
        <Text style={styles.moodText}>{mood.text}</Text>
        <Text style={styles.subText}>
          {isFull ? 'Максимум ситості' : `Ситість: ${satiety} / ${MAX_SATIETY}`}
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.primaryBtn, isFull && styles.btnDisabled]}
        onPress={addSatiety}
        disabled={isFull}
        activeOpacity={0.8}
      >
        <Text style={styles.btnText}>
          {isFull ? '🙀 Я наївся!' : '🍖 Погодувати (+1)'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryBtn} onPress={resetSatiety} activeOpacity={0.8}>
        <Text style={styles.btnTextDark}>🔄 Почати з нуля</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 40 },
  title: {
    fontSize: 22, fontWeight: '800', color: '#2b2b2b',
    textAlign: 'center', marginTop: 8, marginBottom: 20,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 20,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  bigEmoji:  { fontSize: 80 },
  satiety:   { fontSize: 64, fontWeight: '900', color: '#FF7043', marginTop: 4 },
  moodText:  { fontSize: 18, fontWeight: '600', color: '#333', marginTop: 4 },
  subText:   { fontSize: 13, color: '#888', marginTop: 8 },
  primaryBtn: {
    backgroundColor: '#66BB6A',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#66BB6A',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  btnDisabled: { backgroundColor: '#B0BEC5', shadowOpacity: 0 },
  secondaryBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.10)',
  },
  btnText:     { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  btnTextDark: { color: '#333',    fontSize: 16, fontWeight: '700' },
});