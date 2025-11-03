import React, { useState } from 'react';
import { View, Text, TextInput, Button, TouchableOpacity, StyleSheet } from 'react-native';

export default function Calculator() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [op, setOp] = useState('+');
  const [result, setResult] = useState(null);


  const calculate = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA) || isNaN(numB)) {
      setResult('Vui lòng nhập số hợp lệ');
      return;
    }

    if (op === 'compare') {
      if (numA > numB) setResult('Kết quả: a > b');
      else if (numA < numB) setResult('Kết quả: a < b');
      else setResult('Kết quả: a = b');
      return;
    }

    let res = 0;
    if (op === '+') res = numA + numB;
    if (op === '-') res = numA - numB;
    if (op === '*') res = numA * numB;
    if (op === '/') {
      if (numB === 0) {
        setResult('Không thể chia cho 0');
        return;
      }
      res = numA / numB;
    }

    setResult('Kết quả: ' + res.toFixed(2));
  };

  const ops = [
    { key: '+', label: 'Cộng (+)' },
    { key: '-', label: 'Trừ (-)' },
    { key: '*', label: 'Nhân (×)' },
    { key: '/', label: 'Chia (÷)' },
    { key: 'compare', label: 'So sánh (a ? b)' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Phép tính đơn giản</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập số a"
        value={a}
        onChangeText={setA}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Nhập số b"
        value={b}
        onChangeText={setB}
        keyboardType="numeric"
      />

      <Text style={styles.subtitle}>Chọn toán tử nè:</Text>
      <View style={styles.radioColumn}>
        {ops.map(item => (
          <TouchableOpacity key={item.key} style={styles.radioRow} onPress={() => setOp(item.key)}>
            <View style={[styles.radioCircle, op === item.key && styles.radioChecked]} />
            <Text style={styles.radioLabel}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.buttonBox}>
        <Button title="Tính" onPress={calculate} color="#ff4d6d" />
      </View>

      {<Text style={styles.result}>{result}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#fff', padding: 18, margin: 16, borderRadius: 14, elevation: 4 },
  title: { fontSize: 20, fontWeight: '700', color: '#ff4d6d', textAlign: 'center', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ffb6c1', borderRadius: 8, padding: 10, marginBottom: 10, backgroundColor: '#fff0f5' },
  subtitle: { color: '#ff4d6d', fontWeight: '600', marginBottom: 6 },
  radioColumn: { flexDirection: 'column', marginBottom: 10 },
  radioRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  radioCircle: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, borderColor: '#ff4d6d', marginRight: 10 },
  radioChecked: { backgroundColor: '#ff4d6d' },
  radioLabel: { fontSize: 16 },
  buttonBox: { marginTop: 8, borderRadius: 8, overflow: 'hidden' },
  result: { marginTop: 12, fontSize: 18, fontWeight: '700', color: '#ff4d6d', textAlign: 'center' },
});
