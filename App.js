import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

import HomeScreen from './screens/HomeScreen';
import FeedScreen from './screens/FeedScreen';
import SettingsScreen from './screens/SettingsScreen';
import { COLOR_MAP } from './constants/colors';

function TabButton({ label, active, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.tabBtn, active && styles.tabBtnActive]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.tabText, active && styles.tabTextActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function App() {
  const [tab, setTab] = useState('home');
  const [petColor, setPetColor] = useState('yellow');
  const [visits, setVisits] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const savedColor = await AsyncStorage.getItem('pet_color');
      if (savedColor !== null) setPetColor(savedColor);

      const savedVisits = await AsyncStorage.getItem('visits');
      const current = savedVisits !== null ? Number(savedVisits) : 0;
      const next = current + 1;
      setVisits(next);
      await AsyncStorage.setItem('visits', String(next));
      setReady(true);
    })();
  }, []);

  const savePetColor = async (key) => {
    setPetColor(key);
    await AsyncStorage.setItem('pet_color', key)
  }

  const handleResetAll = async () => {
    await AsyncStorage.multiRemove(['petName', 'satiety', 'pet_color', 'visits']);
    setPetColor('yellow');
    setVisits(0);
  };

  const bg = COLOR_MAP[petColor] || COLOR_MAP.yellow;

  return (
    <SafeAreaProvider>
      <View style={[styles.root, { backgroundColor: bg }]}>
        <StatusBar style="dark" />
        <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
          <View style={styles.content}>
            {!ready ? null : (
              <>
                {tab === 'home' && <HomeScreen visits={visits} />}
                {tab === 'feed' && <FeedScreen />}
                {tab === 'settings' && (
                  <SettingsScreen
                    petColor={petColor}
                    savePetColor={savePetColor}
                    onResetAll={handleResetAll}
                  />
                )}
              </>
            )}
          </View>

          <View style={styles.tabBar}>
            <TabButton label="🏠 Дім"      active={tab === 'home'}     onPress={() => setTab('home')} />
            <TabButton label="🍖 Годувати" active={tab === 'feed'}     onPress={() => setTab('feed')} />
            <TabButton label="⚙️ Колір"    active={tab === 'settings'} onPress={() => setTab('settings')} />
          </View>
        </SafeAreaView>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1 },
  content: { flex: 1 },
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingTop: 8,
    paddingBottom: 8,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.08)',
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    marginHorizontal: 4,
    borderRadius: 14,
    alignItems: 'center',
  },
  tabBtnActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  tabText: { fontSize: 13, color: '#888', fontWeight: '600' },
  tabTextActive: { color: '#222', fontWeight: '800' },
});