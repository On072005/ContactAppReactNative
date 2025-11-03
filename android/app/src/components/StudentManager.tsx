import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Alert,
  Keyboard,
} from 'react-native';

// Helper: tạo id tăng dần
let nextId = 6;

export default function StudentManager() {
  // 1) Mảng học sinh mẫu
  const [students, setStudents] = useState([
    { id: 1, name: 'An', age: 17, grade: 7.5 },
    { id: 2, name: 'Bình', age: 18, grade: 8.2 },
    { id: 3, name: 'Chi', age: 19, grade: 9.0 },
    { id: 4, name: 'Dương', age: 18, grade: 6.8 },
    { id: 5, name: 'Hà', age: 20, grade: 7.9 },
  ]);


  // Inputs
  const [q, setQ] = useState('');
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [grade, setGrade] = useState('');

  // Edit mode
//   const [editingId, setEditingId] = useState(null);
  const [editingId, setEditingId] = useState('');

  // Filter / sort states
  const [onlyAgeAbove18, setOnlyAgeAbove18] = useState(false);
  const [onlyGradeAbove8, setOnlyGradeAbove8] = useState(false);
  const [sortDesc, setSortDesc] = useState(true); // true: high->low

  // ---------- ACTIONS ----------

  // Thêm hoặc Cập nhật
  const onAddOrUpdate = () => {
    const trimmedName = name.trim();
    const a = parseInt(age, 10);
    const g = parseFloat(grade);

    if (!trimmedName || Number.isNaN(a) || Number.isNaN(g)) {
      Alert.alert('Lỗi', 'Vui lòng nhập tên, tuổi (số) và điểm (số).');
      return;
    }

    if (editingId !== null) {
      // cập nhật
      setStudents(prev =>
        prev.map(s => (s.id === editingId ? { ...s, name: trimmedName, age: a, grade: g } : s))
      );
      setEditingId(null);
    } else {
      // thêm mới
      const newStudent = { id: nextId++, name: trimmedName, age: a, grade: g };
      setStudents(prev => [...prev, newStudent]);
    }

    // clear inputs
    setName('');
    setAge('');
    setGrade('');
    Keyboard.dismiss();
  };

  // Chuyển sang chế độ sửa: điền dữ liệu vào input
  const onEdit =(student)=>{
      setEditingId(student.id);
      setName(student.name);
      setAge(String(student.age));
      setGrade(String(student.grade));
  };

  // Xóa theo id
  const onDelete = (id) => {
    Alert.alert('Xóa học sinh', 'Bạn có chắc muốn xóa?', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: () => setStudents(prev => prev.filter(s => s.id !== id)),
      },
    ]);
  };

  // Reset filter / search
  const onResetFilters = () => {
    setQ('');
    setOnlyAgeAbove18(false);
    setOnlyGradeAbove8(false);
    setSortDesc(true);
  };

  // Toggle sort direction
  const toggleSort = () => setSortDesc(prev => !prev);

  // ---------- DERIVED DATA (filter + sort + search) ----------
  // useMemo để chỉ tính lại khi thay đổi phụ thuộc
  const displayed = useMemo(() => {
    let arr = [...students];

    // search q: nếu q là số, tìm theo tuổi hoặc điểm; nếu chuỗi, tìm theo tên
    const qTrim = q.trim();
    if (qTrim.length > 0) {
      const qNum = Number(qTrim);
      if (!Number.isNaN(qNum)) {
        // tìm theo tuổi hoặc điểm (exact or greater? làm contains logic: age===qNum or grade===qNum)
        arr = arr.filter(s => s.age === qNum || s.grade === qNum || String(s.age).includes(qTrim) || String(s.grade).includes(qTrim));
      } else {
        const qLower = qTrim.toLowerCase();
        arr = arr.filter(s => s.name.toLowerCase().includes(qLower));
      }
    }

    if (onlyAgeAbove18) {
      arr = arr.filter(s => s.age > 18);
    }
    if (onlyGradeAbove8) {
      arr = arr.filter(s => s.grade > 8);
    }

    // sort by grade
    arr.sort((a, b) => (sortDesc ? b.grade - a.grade : a.grade - b.grade));

    return arr;
  }, [students, q, onlyAgeAbove18, onlyGradeAbove8, sortDesc]);

  // count > 8 (from full students array)
  const countAbove8 = useMemo(() => students.filter(s => s.grade > 8).length, [students]);

  // ---------- RENDER ----------
  const StudentComponent = ({ item, index }) => (
    <View style={styles.studentBox}>

      {/* Số thứ tự */}
      <Text style={styles.indexNumber}>{index + 1}.</Text>

      <View style={{ flex: 1 }}>
        <Text style={styles.studentName}>{item.name}</Text>
        <Text>Tuổi: {item.age}</Text>
        <Text>Điểm: {item.grade}</Text>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity onPress={()=> onEdit(item)}>
          <Text style={styles.editText}>🖋️</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteBtn} onPress={()=>onDelete(item.id)}>
          <Text style={styles.deleteText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quản lý Danh Sách Học Sinh</Text>

      <TextInput
        placeholder="Tìm kiếm theo tên / tuổi / điểm"
        style={styles.input}
        value={q}
        onChangeText={setQ}
      />

      <TextInput
        placeholder="Nhập tên học sinh"
        style={styles.input}
        value={name}
        onChangeText={(text) => setName(text)}
      />

      <TextInput
        placeholder="Nhập tuổi"
        style={styles.input}
        value={age}
        onChangeText={(t) => setAge(t.replace(/[^0-9]/g, ''))} // chỉ số
        keyboardType="numeric"
      />

      <TextInput
        placeholder="Nhập điểm"
        style={styles.input}
        value={grade}
        onChangeText={(t) => t === '' ? setGrade('') : setGrade(t.replace(/[^0-9.]/g, ''))}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.btnAdd} onPress={onAddOrUpdate}>
        <Text style={styles.btnText}>{editingId ? 'CẬP NHẬT HỌC SINH' : 'THÊM HỌC SINH'}</Text>
      </TouchableOpacity>

      <View style={styles.controlsRow}>
        <Text style={styles.countText}>Số học sinh có điểm > 8: {countAbove8}</Text>
      </View>

      <FlatList
        data={students}
        keyExtractor={(item) => item.id.toString()}
        renderItem={StudentComponent}
      />
    </View>
  );
}

// ---------- styles ----------
const styles = StyleSheet.create({
  container: { padding: 12, backgroundColor: '#fff', flex: 1 },
  title: { fontSize: 18, fontWeight: '700', textAlign: 'center', marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 6,
    marginBottom: 8,
  },
  btnAdd: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 10,
  },

  indexNumber: {
    width: 25,
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
    marginRight: 5
  },

  btnText: { color: '#fff', fontWeight: '700' },

  controlsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  countText: { fontWeight: '600' },
  smallBtn: {
    backgroundColor: '#eee',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 6,
    marginLeft: 6,
  },
  smallBtnActive: {
    backgroundColor: '#cfe9ff',
  },
  smallBtnText: { fontSize: 12 },

  studentBox: {
    flexDirection: 'row',
    backgroundColor: '#fafafa',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
  },
  studentName: { fontSize: 15, fontWeight: '700' },
  actionRow: { flexDirection: 'row', alignItems: 'center' },
  editText: { color: 'green', fontWeight: '700', marginRight: 10 },
  deleteBtn: {
    backgroundColor: '#000',
    width: 30,
    height: 30,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteText: { color: '#fff', fontWeight: '700' },
});




import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from "react-native";

export default function App() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [search, setSearch] = useState("");
  const [contacts, setContacts] = useState([]);
  const [editId, setEditId] = useState(null);

  // Thêm hoặc Sửa
  const handleSave = () => {
    if (!name.trim() || !phone.trim()) return alert("Nhập đầy đủ thông tin!");

    if (editId !== null) {
      // Sửa liên hệ
      setContacts(prev =>
        prev.map(item =>
          item.id === editId ? { ...item, name, phone } : item
        )
      );
      setEditId(null);
    } else {
      // Thêm liên hệ
      const newContact = { id: Date.now(), name, phone };
      setContacts(prev => [...prev, newContact]);
    }

    setName("");
    setPhone("");
  };

  // Xóa
  const handleDelete = (id) => {
    setContacts(prev => prev.filter(item => item.id !== id));
  };

  // Chọn để sửa
  const handleEdit = (item) => {
    setName(item.name);
    setPhone(item.phone);
    setEditId(item.id);
  };

  // Lọc theo tên
  const filteredContacts = contacts.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const ContactItem = ({ item, index }) => (
    <View style={styles.item}>
      <Text style={{ width: 25 }}>{index + 1}.</Text>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.phone}>{item.phone}</Text>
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

      <TextInput
        style={styles.input}
        placeholder="Nhập tên"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Nhập số điện thoại"
        value={phone}
        onChangeText={setPhone}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.btn} onPress={handleSave}>
        <Text style={styles.btnText}>{editId ? "Cập nhật" : "Thêm"}</Text>
      </TouchableOpacity>

      <TextInput
        style={styles.search}
        placeholder="🔍 Tìm kiếm theo tên..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredContacts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <ContactItem item={item} index={index} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15, marginTop: 40 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10, textAlign: "center" },
  input: {
    borderWidth: 1, borderColor: "#999", padding: 10, marginBottom: 8, borderRadius: 5
  },
  search: {
    borderWidth: 1, borderColor: "#aaa", padding: 9, marginVertical: 10, borderRadius: 5
  },
  btn: {
    backgroundColor: "#0d6efd", padding: 12, marginTop: 5, borderRadius: 5, alignItems: "center"
  },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  item: {
    flexDirection: "row", alignItems: "center",
    padding: 10, backgroundColor: "#f4f4f4",
    borderRadius: 5, marginBottom: 8
  },
  name: { fontSize: 16, fontWeight: "bold" },
  phone: { fontSize: 14, color: "#555" },
  edit: { marginRight: 10, color: "green", fontWeight: "bold" },
  delete: { color: "red", fontWeight: "bold", paddingLeft: 8 }
});
