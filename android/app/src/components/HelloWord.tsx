import React, { useState } from 'react';
import { View, Text, StyleSheet, Button, Alert, TextInput } from 'react-native';

const HelloWord = () => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  const handlePress = () => {
    if (!name || !age) {
      Alert.alert("Lỗi", "Vui lòng nhập đầy đủ tên và tuổi!");
    } else {
      Alert.alert("Xin chào 👋 bạn", `${name}, bạn năm nay ${age} tuổi rồi đó`);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Nhập thông tin của bạn</Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập tên..."
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Nhập tuổi..."
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
        />

        <View style={styles.buttonContainer}>
          <Button title="Nhấn vào" color="#ff4d6d" onPress={handlePress} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,//chiếm toàn bộ màn hình
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffe6f0',
  },
  card: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 8,
    elevation: 10,
    alignItems: 'center',
    width: '85%',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#ff4d6d',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  buttonContainer: {
    width: '100%',
    borderRadius: 10,
    overflow: 'hidden',
  },
});

export default HelloWord;
