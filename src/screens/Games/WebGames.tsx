import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function WebGames() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>💻 Web Games</Text>
      <Text>Valorant</Text>
      <Text>Fortnite</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#e50914' },
});