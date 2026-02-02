import { View, FlatList, TouchableOpacity, Text, StyleSheet, Alert, StatusBar } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Post from '../components/Post';
import Colors from '../constants/Colors';

export default function Delete() {
  const [data, setData] = useState([]);

  // โหลดข้อมูล
  useFocusEffect(useCallback(() => {
    loadData();
  }, []));

  const loadData = async () => {
    const res = await AsyncStorage.getItem('db');
    const items = res ? JSON.parse(res) : [];
    items.sort((a: any, b: any) => b.id - a.id); // เรียงจากใหม่ไปเก่า
    setData(items);
  };

  // ฟังก์ชันลบจริง
  const deleteItem = async (id: number) => {
    const newData = data.filter((item: any) => item.id !== id);
    await AsyncStorage.setItem('db', JSON.stringify(newData));
    setData(newData); // อัปเดตหน้าจอ
  };

  // ฟังก์ชันถามก่อนลบ
  const confirmDelete = (id: number) => {
    Alert.alert(
      'ยืนยันการลบ',
      'คุณแน่ใจไหมว่าจะลบรายการนี้? (กู้คืนไม่ได้นะ)',
      [
        { text: 'ยกเลิก', style: 'cancel' },
        { 
          text: 'ลบเลย', 
          style: 'destructive', // สีแดง (เฉพาะ iOS)
          onPress: () => deleteItem(id) 
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>จัดการรายการ 🛠️</Text>
          <Text style={styles.subHeader}>แตะปุ่มถังขยะด้านขวาเพื่อลบ</Text>
        </View>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{data.length}</Text>
        </View>
      </View>

      {/* List */}
      <FlatList 
        data={data}
        contentContainerStyle={styles.listContent}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={({ item }: any) => (
          <View style={styles.row}>
            {/* ส่วนแสดงข้อมูล (ใช้ Component เดิม) */}
            <View style={{ flex: 1 }}>
                <Post title={item.t} image={item.i} date={item.id} />
            </View>

            {/* ปุ่มลบ (แยกออกมาด้านข้าง) */}
            <TouchableOpacity 
              style={styles.deleteBtn} 
              onPress={() => confirmDelete(item.id)}
              activeOpacity={0.7}
            >
              <Ionicons name="trash-bin-outline" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <View style={styles.emptyIconBg}>
                <Ionicons name="checkmark-circle-outline" size={60} color={Colors.success} />
            </View>
            <Text style={styles.emptyText}>ไม่มีรายการให้ลบ</Text>
            <Text style={styles.emptySubText}>คุณเคลียร์ทุกอย่างเรียบร้อยแล้ว!</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#f1f5f9'
  },
  headerTitle: { fontSize: 24, fontWeight: '800', color: Colors.text },
  subHeader: { fontSize: 13, color: Colors.textLight, marginTop: 4 },
  countBadge: { 
    backgroundColor: '#f1f5f9', 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 20 
  },
  countText: { fontWeight: '800', color: Colors.text },
  
  listContent: { padding: 20, paddingBottom: 100 },
  row: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 5 // ระยะห่างระหว่างแถว
  },
  deleteBtn: {
    backgroundColor: Colors.danger, // สีแดง
    width: 60,
    height: 80, // ปรับความสูงให้ใกล้เคียงกับ Card
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    marginBottom: 16, // ดันให้ตรงกับ Card
    shadowColor: Colors.danger,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4
  },
  
  emptyState: { alignItems: 'center', marginTop: 80 },
  emptyIconBg: { 
    width: 100, 
    height: 100, 
    backgroundColor: '#dcfce7', 
    borderRadius: 50, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 20 
  },
  emptyText: { fontSize: 18, fontWeight: '700', color: Colors.text },
  emptySubText: { fontSize: 14, color: Colors.textLight, marginTop: 5 }
});