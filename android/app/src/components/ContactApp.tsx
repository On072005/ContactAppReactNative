import React, { useState } from "react";
import { View, Text, TextInput, Alert, TouchableOpacity, FlatList, StyleSheet } from "react-native";

export default function ContactApp() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [search, setSearch] = useState("");

  const [contacts, setContacts] = useState([
      { id: 1, name: "An", phone: "0123456789" },
      { id: 2, name: "Ơn", phone: "0987654321" },
      { id: 3, name: "Liên", phone: "0334455667" },
  ]);

  const [editingId, setEditingId] = useState(null);

  //Thêm & Sửa liên hệ
  const onAdd = () => {
    if (!name || !phone) return alert("Vui lòng nhập đủ thông tin!");
      if (editingId === null) {
        // Thêm
        const newContact = {
          id: Date.now(),
          name,
          phone,
        };
        setContacts(prev => [...prev, newContact]);
      } else {
        // Sửa
        setContacts(prev =>
          prev.map(item =>
            item.id === editingId ? { ...item, name, phone } : item
          )
        );
        setEditingId(null);
      }
      setName("");
      setPhone("");
    };

  // Chọn item để sửa
  const onEdit = (item) => {
    setEditingId(item.id);
    setName(item.name);
    setPhone(item.phone);
  };

  // Xóa theo id
  const onDelete = (id) => {
    Alert.alert('Xóa liên hệ', 'Bạn có chắc muốn xóa?', [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => setContacts(prev => prev.filter(item => item.id !== id)),
        },
    ]);
  };

  // Search theo tên
  const filteredContacts = contacts.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const ContactItem = ({ item, index }) => (
    <View style={styles.item}>
      <Text style={styles.index}>💬</Text>
      <View style={styles.box}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.phone}>{item.phone}</Text>
      </View>
      <TouchableOpacity onPress={() => onEdit(item)}>
        <Text style={styles.edit}>🖋️</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => onDelete(item.id)}>
        <Text style={styles.delete}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>DANH BẠ</Text>

      <TextInput
        style={styles.input}
        placeholder="Tên"
        value={name}
        onChangeText={(text) => setName(text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Số điện thoại"
        keyboardType="numeric"
        value={phone}
        onChangeText={setPhone}
      />

     <TouchableOpacity style={styles.button} onPress={onAdd}>
         <Text style={styles.buttonText}>
         {editingId ? "Lưu" : "THÊM"}</Text>
     </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="🔍Tìm kiếm..."
        value={search}
        onChangeText={(text) => setSearch(text)}
      />

      <FlatList
        data={filteredContacts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => <ContactItem item={item} index={index} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    marginTop: 40,
    backgroundColor: "#fff",
    flex: 1 },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
    color: "#FF0099"},
  input: {
    borderWidth: 0.5,
    borderColor: "#FF0099",
    padding: 10,
    borderRadius: 10,
    marginBottom: 8,
    backgroundColor: "#FFCCCC",
  },
  button: {
    backgroundColor: "#FF0099",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold" },
  item: {
    flexDirection: "row",
    padding: 10,
    borderWidth: 0.5,
    borderColor: "#FFCCFF",
    borderRadius: 10,
    marginBottom: 8,
    alignItems: "center",
    backgroundColor: "#FFCCFF"
  },
  index: { width: 25, fontWeight: "bold"},
  name: { fontSize: 15, fontWeight: "bold",color: "#FF0099" },
  phone: { fontSize: 13, color: "#555" },
  edit: { marginRight: 10, color: "green", fontWeight: "600" },
  delete: { color: "red", fontWeight: "700" },
  box: { flex: 1 },

});
