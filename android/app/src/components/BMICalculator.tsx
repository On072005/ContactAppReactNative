import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function BMICalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState('');
  const [bgColor, setBgColor] = useState('#fff');

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (isNaN(w) || isNaN(h) || h <= 0) {
      setResult('⚠️ Vui lòng nhập số hợp lệ!');
      setBgColor('#fff');
      return;
    }

    const bmi = w / (h * h);
    let status = '';
    let color = '';

    if (bmi < 18.5) {
      status = 'Thiếu cân😁😁';
      color = '#aee1f9';
    } else if (bmi < 25) {
      status = 'Bình thường😊😊';
      color = '#a8e6a3';
    } else if (bmi < 30) {
      status = 'Thừa cân🤦‍♂️🤦‍♂️';
      color = '#ffd580';
    } else {
      status = 'Béo phì😢😢';
      color = '#ff9999';
    }

    setBgColor(color);
    setResult(`💪 Chỉ số BMI: ${bmi.toFixed(2)}\nTình trạng: ${status}`);
  };

  const resetFields = () => {
    setWeight('');
    setHeight('');
    setResult('');
    setBgColor('#fff');
  };

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Text style={styles.title}>💅 BMI Calculator</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập cân nặng (kg)"
        value={weight}
        onChangeText={setWeight}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Nhập chiều cao (m)"
        value={height}
        onChangeText={setHeight}
        keyboardType="numeric"
      />

      <View style={styles.buttonRow}>
        <View style={styles.buttonBox}>
          <Button title="Calculate" onPress={calculateBMI} color="#ff4d6d" />
        </View>
        <View style={styles.buttonBox}>
          <Button title="Reset" onPress={resetFields} color="#888" />
        </View>
      </View>

      {result !== '' && <Text style={styles.result}>{result}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ff4d6d',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ffb6c1',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    fontSize: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttonBox: {
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 8,
    overflow: 'hidden',
  },
  result: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    lineHeight: 28,
  },
});
