import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import TournamentCard from '../../components/common/TournamentCard';

export default function MatchesScreen() {
  const tournaments = [
    { id: '1', title: 'FIFA 24 Cup', status: 'Ongoing', players: 32 },
    { id: '2', title: 'COD Mobile Clash', status: 'Upcoming', players: 64 },
  ];

  return (
    <FlatList
      data={tournaments}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <TournamentCard tournament={item} />}
      contentContainerStyle={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: 12 },
});