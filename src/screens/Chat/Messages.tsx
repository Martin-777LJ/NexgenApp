import React from 'react';
import { FlatList, Text, View, StyleSheet } from 'react-native';

export default function Messages() {
  const chats = [
    { id: '1', user: 'GamerX', last: 'Ready for the tournament?' },
    { id: '2', user: 'Shadow', last: 'See you on the field!' },
  ];

  return (
    <FlatList
      data={chats}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <Text style={styles.name}>{item.user}</Text>
          <Text style={styles.msg}>{item.last}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: { padding: 15, borderBottomWidth: 1, borderColor: '#eee' },
  name: { fontWeight: '600', color: '#111' },
  msg: { color: '#777' },
});