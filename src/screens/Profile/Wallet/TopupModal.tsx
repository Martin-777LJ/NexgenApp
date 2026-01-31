import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';

export default function TopUpModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Top Up Wallet</Text>

          <TouchableOpacity style={styles.option}><Text>💳 Card</Text></TouchableOpacity>
          <TouchableOpacity style={styles.option}><Text>🏦 Paystack</Text></TouchableOpacity>
          <TouchableOpacity style={styles.option}><Text>⚡ Nippy</Text></TouchableOpacity>

          <TouchableOpacity style={styles.close} onPress={onClose}>
            <Text style={{ color: '#fff' }}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center' },
  container: { backgroundColor: '#fff', padding: 20, borderRadius: 10, width: '80%' },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 20, color: '#e50914' },
  option: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  close: { backgroundColor: '#e50914', padding: 12, borderRadius: 8, marginTop: 16, alignItems: 'center' },
});