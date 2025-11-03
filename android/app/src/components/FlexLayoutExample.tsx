import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function FlexLayoutExample() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.text}>Header</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.text}>Content</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.text}>Footer</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Màn hình chiếm toàn bộ không gian
  },
  header: {
    flex: 1,
    backgroundColor: '#ff9ecd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 5,
    backgroundColor: 'gray',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    flex: 1,
    backgroundColor: '#ffb6c1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
});
