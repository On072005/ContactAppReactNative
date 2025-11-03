import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

// ------------------- Child Component -------------------
const Child = ({ name, age, onUpdate }) => {
  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState("");

  return (
    <View style={styles.childContainer}>
      <Text style={styles.childTitle}>👶 Đây là component Con</Text>
      <Text>Cha gửi xuống: {name}, {age} tuổi</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập tên mới"
        value={newName}
        onChangeText={setNewName}
      />
      <TextInput
        style={styles.input}
        placeholder="Nhập tuổi mới"
        keyboardType="numeric"
        value={newAge}
        onChangeText={setNewAge}
      />

      <Button
        title="Gửi lên cho Cha"
        onPress={() => {
          if (newName && newAge) {
            onUpdate(newName, parseInt(newAge));
            setNewName("");
            setNewAge("");
          }
        }}
      />
    </View>
  );
};

// ------------------- Parent Component -------------------
const Parent = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const handleUpdate = (newName, newAge) => {
    setName(newName);
    setAge(newAge.toString());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.parentTitle}>👩 Đây là component Cha</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập tên cha"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Nhập tuổi cha"
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />

      <Text style={styles.info}>
        Cha: {name ? name : " "}, {age ? age : " "} tuổi
      </Text>

      {/* Gọi con */}
      <Child name={name} age={age} onUpdate={handleUpdate} />
    </View>
  );
};

export default Parent;

// ------------------- Styles -------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    padding: 20,
  },
  parentTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#1D4ED8",
  },
  info: {
    fontSize: 18,
    marginBottom: 20,
  },
  childContainer: {
    marginTop: 20,
    padding: 15,
    borderRadius: 10,
    backgroundColor: "#E0F2FE",
    width: "100%",
  },
  childTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#0369A1",
  },
  input: {
    borderWidth: 1,
    borderColor: "#9CA3AF",
    borderRadius: 8,
    padding: 8,
    marginBottom: 10,
    backgroundColor: "#fff",
    width: "100%",
  },
});
