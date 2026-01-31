import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ConsoleGames() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎮 Console Games</Text>
      <Text>FIFA 24 (PS5)</Text>
      <Text>NBA 2K26 (Xbox)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#e50914' },
});