import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Groups() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏁 Active Groups</Text>
      <Text>FIFA League Chat</Text>
      <Text>COD Mobile Squad</Text>
      <Text>Esports Updates</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#e50914' },
});