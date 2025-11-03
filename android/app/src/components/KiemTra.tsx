import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from "react-native";

export default function App() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [searchText, setSearchText] = useState("");

  const [contacts, setContacts] = useState([
    { id: 1, name: "An", phone: "0123456789" },
    { id: 2, name: "Bình", phone: "0987654321" },
    { id: 3, name: "Cường", phone: "0334455667" },
  ]);

  const [editingId, setEditingId] = useState(null);

  // ✅ Thêm hoặc Sửa liên hệ
  const handleAdd = () => {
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

  // ✅ Chọn item để sửa
  const handleEdit = (item) => {
    setEditingId(item.id);
    setName(item.name);
    setPhone(item.phone);
  };

  // ✅ Xóa liên hệ
  const handleDelete = (id) => {
    setContacts(prev => prev.filter(item => item.id !== id));
  };

  // ✅ Lọc theo tên
  const filteredContacts = contacts.filter(item =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  // ✅ Component con hiển thị mỗi item
  const ContactItem = ({ item, index }) => (
    <View style={styles.itemBox}>
      <Text style={styles.index}>{index + 1}.</Text>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text>SĐT: {item.phone}</Text>
      </View>

      <TouchableOpacity onPress={() => handleEdit(item)}>
        <Text style={styles.edit}>Sửa</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => handleDelete(item.id)}>
        <Text style={styles.delete}>X</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📱 Danh Bạ</Text>

      {/* Input */}
      <TextInput style={styles.input} placeholder="Nhập tên" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Nhập số điện thoại" value={phone} onChangeText={setPhone} keyboardType="number-pad" />

      <TouchableOpacity style={styles.button} onPress={handleAdd}>
        <Text style={styles.buttonText}>{editingId ? "Lưu" : "Thêm"}</Text>
      </TouchableOpacity>

      {/* Search */}
      <TextInput style={styles.search} placeholder="Tìm kiếm theo tên..." value={searchText} onChangeText={setSearchText} />

      {/* List */}
      <FlatList
        data={filteredContacts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => <ContactItem item={item} index={index} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15, backgroundColor: "#fff", flex: 1 },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 10 },

  input: { borderWidth: 1, padding: 8, marginBottom: 8, borderRadius: 6, borderColor: "#bbb" },
  button: { backgroundColor: "#007AFF", padding: 10, borderRadius: 6, marginBottom: 10 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },

  search: { borderWidth: 1, padding: 8, marginBottom: 10, borderRadius: 6, borderColor: "#bbb" },

  itemBox: {
    flexDirection: "row",
    backgroundColor: "#f8f8f8",
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
    marginBottom: 8
  },
  index: { width: 20, fontWeight: "bold" },
  name: { fontWeight: "bold", fontSize: 15 },

  edit: { color: "blue", marginRight: 10 },
  delete: { color: "red", fontWeight: "bold" }
});
