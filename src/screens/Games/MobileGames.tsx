import React from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';

export default function MobileGames() {
  const games = [
    { id: '1', name: 'Call of Duty Mobile', image: 'https://placehold.co/120x120' },
    { id: '2', name: 'PUBG Mobile', image: 'https://placehold.co/120x120' },
  ];

  return (
    <FlatList
      data={games}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Image source={{ uri: item.image }} style={styles.image} />
          <Text style={styles.name}>{item.name}</Text>
        </View>
      )}
      numColumns={2}
      columnWrapperStyle={{ justifyContent: 'space-between' }}
      contentContainerStyle={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: 12 },
  card: { width: '48%', backgroundColor: '#fff', borderRadius: 10, padding: 10, marginBottom: 12, alignItems: 'center' },
  image: { width: 100, height: 100, borderRadius: 10 },
  name: { marginTop: 8, fontWeight: '500' },
});