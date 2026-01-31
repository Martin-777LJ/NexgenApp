import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import WalletShortcut from '../../components/common/WalletShortcut';
import { useNavigation } from '@react-navigation/native';

export default function ProfileScreen() {
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.username}>John Doe</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
          <Text style={styles.settings}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <WalletShortcut onPress={() => navigation.navigate('WalletScreen')} />

      <View style={styles.section}>
        <Text style={styles.label}>Achievements</Text>
        <Text style={styles.placeholder}>No achievements yet</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Account Info</Text>
        <Text style={styles.placeholder}>Email: johndoe@nexgen.com</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  username: { fontSize: 20, fontWeight: 'bold', color: '#111' },
  settings: { fontSize: 18 },
  section: { marginTop: 24 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 8, color: '#e50914' },
  placeholder: { color: '#777' },
});