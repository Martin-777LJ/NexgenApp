import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, TextInput } from 'react-native';

export default function WithdrawModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Withdraw Funds</Text>
          <TextInput placeholder="Enter amount" style={styles.input} keyboardType="numeric" />

          <TouchableOpacity style={styles.confirm}><Text style={{ color: '#fff' }}>Confirm</Text></TouchableOpacity>
          <TouchableOpacity style={styles.close} onPress={onClose}><Text style={{ color: '#fff' }}>Close</Text></TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center' },
  container: { backgroundColor: '#fff', padding: 20, borderRadius: 10, width: '80%' },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 20, color: '#e50914' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 16 },
  confirm: { backgroundColor: '#222', padding: 12, borderRadius: 8, alignItems: 'center', marginBottom: 10 },
  close: { backgroundColor: '#e50914', padding: 12, borderRadius: 8, alignItems: 'center' },
});