import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

export default function WalletShortcut({ onPress }: { onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View>
        <Text style={styles.label}>Wallet Balance</Text>
        <Text style={styles.amount}>₦12,450.75</Text>
      </View>
      <Text style={styles.link}>View ➜</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 12,
    padding: 16,
    marginVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  label: { color: '#777', fontSize: 13 },
  amount: { color: '#e50914', fontSize: 20, fontWeight: '700' },
  link: { color: '#222', fontWeight: '500' },
});