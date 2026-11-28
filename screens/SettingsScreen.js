import React from 'react';
import {
  Text, TouchableOpacity, ScrollView, View, StyleSheet,
} from 'react-native';
import { COLOR_MAP, COLOR_LIST } from '../constants/colors';   // ← виправлено

export default function SettingsScreen({ petColor, savePetColor, onResetAll }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Колір будиночка 🎨</Text>

      <View style={styles.colorRow}>
        {COLOR_LIST.map((c) => {
          const active = petColor === c.key;
          return (
            <TouchableOpacity
              key={c.key}
              onPress={() => savePetColor(c.key)}
              activeOpacity={0.85}
              style={[
                styles.colorBtn,
                { backgroundColor: c.hex },
                active && styles.colorBtnActive,
              ]}
            >
              {active && <Text style={styles.check}>✓</Text>}
              <Text style={styles.colorLabel}>{c.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.hint}>
        Обраний колір стає фоном і зберігається під наклейкою{' '}
        <Text style={styles.mono}>pet_color</Text>
      </Text>

      <TouchableOpacity style={styles.dangerBtn} onPress={onResetAll} activeOpacity={0.8}>
        <Text style={styles.btnText}>🗑️ Скинути все</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 40 },
  title: {
    fontSize: 22, fontWeight: '800', color: '#2b2b2b',
    textAlign: 'center', marginTop: 8, marginBottom: 24,
  },
  colorRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  colorBtn: {
    flex: 1, marginHorizontal: 5, borderRadius: 16,
    paddingVertical: 22, alignItems: 'center', justifyContent: 'center',
    borderWidth: 3, borderColor: 'transparent',
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 }, elevation: 2,
  },
  colorBtnActive: {
    borderColor: '#333',
    transform: [{ scale: 1.03 }],
  },
  check:      { fontSize: 26, color: '#333', marginBottom: 6, fontWeight: '900' },
  colorLabel: { fontSize: 13, fontWeight: '700', color: '#333' },
  hint: {
    fontSize: 13, color: '#555', textAlign: 'center',
    marginTop: 8, marginBottom: 32, paddingHorizontal: 10, lineHeight: 19,
  },
  mono: { fontFamily: 'monospace', fontWeight: '700', color: '#333' },
  dangerBtn: {
    backgroundColor: '#EF5350',
    borderRadius: 14, paddingVertical: 16, alignItems: 'center',
    shadowColor: '#EF5350', shadowOpacity: 0.35, shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 }, elevation: 4,
  },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});