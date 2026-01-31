import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Menu } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

export default function Header({ title }: { title: string }) {
  const [menuVisible, setMenuVisible] = useState(false);
  const navigation = useNavigation();

  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>

      <Menu
        visible={menuVisible}
        onDismiss={() => setMenuVisible(false)}
        anchor={
          <TouchableOpacity onPress={() => setMenuVisible(true)}>
            <Image source={{ uri: 'https://i.pravatar.cc/300' }} style={styles.avatar} />
          </TouchableOpacity>
        }
      >
        <Menu.Item onPress={() => navigation.navigate('Settings')} title="Settings" />
        <Menu.Item onPress={() => console.log('Logout')} title="Logout" />
      </Menu>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  title: { fontSize: 20, fontWeight: '700', color: '#111' },
  avatar: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: '#ddd' },
});