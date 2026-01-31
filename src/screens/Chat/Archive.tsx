import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Archived() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📦 Archived Chats</Text>
      <Text>No archived conversations yet.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#e50914' },
});