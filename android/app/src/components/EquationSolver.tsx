import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

const EquationSolver = () => {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [focusKey, setFocusKey] = useState(0); // ép render lại input để refocus
  const [focusField, setFocusField] = useState<'a' | 'b' | null>(null);

  const solveEquation = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA) || isNaN(numB)) {
      setResult('Vui lòng nhập số hợp lệ!');
      setTimeout(() => {
        if (isNaN(numA) && isNaN(numB)) {
          setA('');
          setB('');
          setFocusField('a');
        } else if (isNaN(numA)) {
          setA('');
          setFocusField('a');
        } else {
          setB('');
          setFocusField('b');
        }
        // đổi key để input render lại -> tự focus
        setFocusKey(prev => prev + 1);
      }, 200);
      return;
    }

    if (numA === 0) {
      if (numB === 0) setResult('Phương trình có vô số nghiệm');
      else setResult('Phương trình vô nghiệm');
    } else {
      const x = -numB / numA;
      setResult(`Nghiệm x = ${x.toFixed(2)}`);
    }

    setFocusField(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Giải phương trình bậc nhất</Text>

      {/* Input A */}
      <TextInput
        key={focusField === 'a' ? focusKey : 'a'}
        style={styles.input}
        placeholder="Nhập a"
        value={a}
        onChangeText={setA}
        keyboardType="numeric"
        autoFocus={focusField === 'a'}
      />

      {/* Input B */}
      <TextInput
        key={focusField === 'b' ? focusKey : 'b'}
        style={styles.input}
        placeholder="Nhập b"
        value={b}
        onChangeText={setB}
        keyboardType="numeric"
        autoFocus={focusField === 'b'}
      />

      <View style={styles.buttonContainer}>
        <Button title="Giải phương trình" onPress={solveEquation} color="#ff4d6d" />
      </View>

      {result && <Text style={styles.result}>{result}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 20,
    margin: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ff4d6d',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ffb6c1',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    fontSize: 16,
    backgroundColor: '#fff0f5',
  },
  buttonContainer: {
    marginTop: 10,
    borderRadius: 10,
    overflow: 'hidden',
  },
  result: {
    marginTop: 15,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ff4d6d',
    textAlign: 'center',
  },
});

export default EquationSolver;
