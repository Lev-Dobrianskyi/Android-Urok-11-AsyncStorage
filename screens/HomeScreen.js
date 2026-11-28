import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen({ visits }) {
  const [text, setText] = useState('');
  const [petName, setPetName] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem('petName');
      if (saved !== null) setPetName(saved);
      setLoaded(true);
    })();
  }, []);

  const savePetName = async () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    await AsyncStorage.setItem('petName', trimmed);
    setPetName(trimmed);
    setText('');
  };

  const erasePetName = async () => {
    await AsyncStorage.removeItem('petName');
    setPetName(null);
  };

  if (!loaded) return null;

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Табличка на будиночку 🏠</Text>

      <View style={styles.card}>
        <Text style={styles.catEmoji}>{petName ? '🐱' : '😿'}</Text>
        <Text style={styles.nameText}>
          {petName
            ? `Мого улюбленця звати ${petName}`
            : 'У мене ще немає імені 😿'}
        </Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Як звати твого котика?"
        placeholderTextColor="#999"
        value={text}
        onChangeText={setText}
        maxLength={20}
      />

      <TouchableOpacity style={styles.primaryBtn} onPress={savePetName} activeOpacity={0.8}>
        <Text style={styles.btnText}>✏️ Дати ім'я</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryBtn} onPress={erasePetName} activeOpacity={0.8}>
        <Text style={styles.btnTextDark}>🩹 Витерти гумкою</Text>
      </TouchableOpacity>

      {visits > 0 && (
        <Text style={styles.visits}>
          Ти навідуєш котика вже {visits}-й раз 🐾
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 40, alignItems: 'stretch' },
  title: {
    fontSize: 22, fontWeight: '800', color: '#2b2b2b',
    textAlign: 'center', marginTop: 8, marginBottom: 20,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 20,
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  catEmoji: { fontSize: 64, marginBottom: 8 },
  nameText: { fontSize: 18, fontWeight: '600', color: '#333', textAlign: 'center' },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
    marginBottom: 14,
  },
  primaryBtn: {
    backgroundColor: '#FFA726',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#FFA726',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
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
  visits: {
    marginTop: 24, fontSize: 15, textAlign: 'center',
    color: '#555', fontStyle: 'italic',
  },
});