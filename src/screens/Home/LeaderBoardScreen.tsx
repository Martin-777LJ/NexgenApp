import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function LeaderboardScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏆 Top Players</Text>
      <Text>1. GamerX - 1240 pts</Text>
      <Text>2. Shadow - 1175 pts</Text>
      <Text>3. Ace - 1100 pts</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#e50914' },
});