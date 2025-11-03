import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Grid3x3() {
  const gridData = [
    [
      { text: 'Hồ', color: 'red' },
      { text: 'Thị', color: 'orange' },
      { text: 'Ơn', color: 'yellow' },
    ],
    [
      { text: 'P', color: 'green' },
      { text: 'N', color: 'blue' },
      { text: 'V', color: '#4d4dff' },
    ],
    [
      { text: '2', color: 'purple' },
      { text: '6', color: 'pink' },
      { text: 'A', color: 'grey' },
    ],
  ];

  return (
    <View style={styles.container}>
      {gridData.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((cell, colIndex) => (
            <View
              key={colIndex}
              style={[styles.box, { backgroundColor: cell.color }]}
            >
              <Text style={styles.text}>{cell.text}</Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,              // full màn hình
  },
  row: {
    flex: 1,              // mỗi hàng cao bằng nhau
    flexDirection: 'row', // 3 ô ngang
  },
  box: {
    flex: 1,              // mỗi ô rộng bằng nhau
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.5,
  },
  text: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
});
