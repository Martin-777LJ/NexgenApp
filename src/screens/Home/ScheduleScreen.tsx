import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ScheduleScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📅 Upcoming Matches</Text>
      <Text>FIFA 24 Finals - Feb 12, 2026</Text>
      <Text>COD Mobile Semi - Feb 18, 2026</Text>
      <Text>Arena Clash - Feb 25, 2026</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#e50914' },
});