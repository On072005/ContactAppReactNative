import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TwoSections() {
  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <Text style={styles.text}>Section 1</Text>
      </View>

      <View style={styles.bottomSection}>
        <Text style={styles.text}>Section 2</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // chiếm toàn màn hình
    flexDirection: 'row', // chiều ngang
  },
  topSection: {
    flex: 1, // chiếm 1 phần
    backgroundColor: '#ffb6c1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomSection: {
    flex: 1, // chiếm 1 phần (nếu muốn phần này to hơn thì tăng flex lên)
    backgroundColor: '#ff69b4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
