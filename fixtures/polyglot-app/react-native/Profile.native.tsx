import React from 'react';
import { TouchableOpacity, Image, AsyncStorage, StyleSheet } from 'react-native';

export function Profile() {
  return (
    <TouchableOpacity style={styles.btn}>
      <Image source={{ uri: 'https://example.com/avatar.png' }} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: { backgroundColor: '#3b82f6' },
});
