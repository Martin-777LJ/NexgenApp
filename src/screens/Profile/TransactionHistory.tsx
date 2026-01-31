import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const transactions = [
  { id: '1', type: 'Deposit', amount: 5000, date: 'Jan 29, 2026' },
  { id: '2', type: 'Game Registration', amount: -1500, date: 'Jan 30, 2026' },
  { id: '3', type: 'Winning Received', amount: 2000, date: 'Feb 01, 2026' },
  { id: '4', type: 'Withdrawal', amount: -3000, date: 'Feb 02, 2026' },
];

export default function TransactionHistory() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Transaction History</Text>
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={[styles.type, { color: item.amount < 0 ? '#e50914' : '#0a0' }]}>{item.type}</Text>
            <Text style={styles.amount}>{item.amount > 0 ? '+' : ''}₦{item.amount}</Text>
            <Text style={styles.date}>{item.date}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 20 },
  title: { fontWeight: 'bold', fontSize: 16, color: '#111', marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderColor: '#eee', paddingVertical: 8 },
  type: { fontWeight: '600' },
  amount: { fontWeight: '600' },
  date: { fontSize: 12, color: '#777' },
});