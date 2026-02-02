import { View, FlatList, Text, StyleSheet, TextInput, StatusBar } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Post from '../components/Post';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '../constants/Colors';

export default function Home() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
  const [filtered, setFiltered] = useState([]);

  const load = async () => {
    const res = await AsyncStorage.getItem('db');
    const items = res ? JSON.parse(res) : [];
    items.sort((a: any, b: any) => b.id - a.id);
    setData(items);
    setFiltered(items);
  };

  useFocusEffect(useCallback(() => { load(); }, []));

  const handleSearch = (txt: string) => {
    setSearch(txt);
    setFiltered(txt ? data.filter((x: any) => x.t.toLowerCase().includes(txt.toLowerCase())) : data);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header แบบไล่สี */}
      <LinearGradient colors={[Colors.primary, Colors.secondary]} style={styles.headerBackground}>
        <SafeAreaView edges={['top']} style={styles.headerContent}>
          <View style={styles.headerTop}>
            <View>
                <Text style={styles.greeting}>สวัสดี, นักสะสม 👋</Text>
                <Text style={styles.headerTitle}>My Collections</Text>
            </View>
            <View style={styles.profileIcon}>
                <Ionicons name="person" size={20} color={Colors.primary} />
            </View>
          </View>

          {/* Search Bar ลอยเด่น */}
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color={Colors.textLight} />
            <TextInput 
                placeholder="ค้นหา..." 
                style={styles.searchInput} 
                value={search} 
                onChangeText={handleSearch}
                placeholderTextColor={Colors.textLight}
            />
          </View>
        </SafeAreaView>
      </LinearGradient>

      {/* List รายการ */}
      <FlatList 
        data={filtered}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }: any) => <Post title={item.t} image={item.i} date={item.id} />}
        ListEmptyComponent={
            <View style={{ alignItems: 'center', marginTop: 100, opacity: 0.5 }}>
                <Ionicons name="cube-outline" size={80} color={Colors.textLight} />
                <Text style={{ marginTop: 20, color: Colors.textLight }}>ไม่มีรายการ</Text>
            </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  headerBackground: { paddingBottom: 30, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  headerContent: { paddingHorizontal: 20, paddingTop: 10 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  greeting: { color: '#e0e7ff', fontSize: 14, fontWeight: '600' },
  headerTitle: { color: '#fff', fontSize: 28, fontWeight: '800' },
  profileIcon: { width: 40, height: 40, backgroundColor: '#fff', borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  searchBar: { flexDirection: 'row', backgroundColor: '#fff', padding: 12, borderRadius: 16, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 16, color: Colors.text },
  list: { flex: 1 },
  listContent: { padding: 20, paddingTop: 20 },
});