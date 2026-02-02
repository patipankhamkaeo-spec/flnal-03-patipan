import { View, TextInput, Text, TouchableOpacity, Alert, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '../constants/Colors';

export default function Add() {
  const [t, setT] = useState('');
  const [i, setI] = useState('');
  const router = useRouter();

  const save = async () => {
    if (!t.trim()) {
        // ใช้ Alert แบบมาตรฐาน OS ที่ดูโปร
        Alert.alert('Missing Information', 'Please enter the item name.');
        return;
    }
    const old = JSON.parse(await AsyncStorage.getItem('db') || '[]');
    await AsyncStorage.setItem('db', JSON.stringify([...old, { id: Date.now(), t, i }]));
    setT(''); setI('');
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        
        {/* Header */}
        <View style={styles.header}>
            <Text style={styles.headerTitle}>Create New Item</Text>
            <Text style={styles.headerSubtitle}>Add details to your collection collection.</Text>
        </View>

        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
            
            {/* Input Group 1 */}
            <View style={styles.inputGroup}>
                <Text style={styles.label}>ITEM NAME <Text style={{color: Colors.danger}}>*</Text></Text>
                <TextInput 
                    style={styles.input} 
                    placeholder="e.g. Vintage Camera" 
                    value={t} 
                    onChangeText={setT} 
                    placeholderTextColor={Colors.textLight} 
                />
            </View>

            {/* Input Group 2 */}
            <View style={styles.inputGroup}>
                <Text style={styles.label}>IMAGE URL (OPTIONAL)</Text>
                <TextInput 
                    style={styles.input} 
                    placeholder="https://example.com/image.jpg" 
                    value={i} 
                    onChangeText={setI} 
                    placeholderTextColor={Colors.textLight}
                    keyboardType="url"
                    autoCapitalize="none"
                />
            </View>

            {/* Save Button */}
            <TouchableOpacity activeOpacity={0.8} onPress={save}>
                <LinearGradient colors={[Colors.primary, Colors.secondary]} style={styles.btn} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                    <Text style={styles.btnText}>Save Item</Text>
                    <Ionicons name="checkmark-circle" size={22} color="#fff" style={{ marginLeft: 8 }} />
                </LinearGradient>
            </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: 24, paddingBottom: 10 },
  headerTitle: { fontSize: 28, fontWeight: '800', color: Colors.text, letterSpacing: -0.5 },
  headerSubtitle: { fontSize: 15, color: Colors.textLight, marginTop: 5 },
  content: { padding: 24, paddingTop: 10 },
  inputGroup: { marginBottom: 24 },
  label: { fontSize: 12, fontWeight: '700', color: Colors.textLight, marginBottom: 8, letterSpacing: 1 },
  
  // Modern Input Style
  input: { 
    backgroundColor: '#fff', // พื้นหลังขาว
    padding: 18, 
    borderRadius: 16, 
    fontSize: 16, 
    color: Colors.text, 
    // เงาบางๆ แทนเส้นขอบ
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: 'transparent' // ซ่อนเส้นขอบไว้ก่อน (อาจใช้ตอน focus ได้)
  },
  btn: { 
    flexDirection: 'row', 
    padding: 18, 
    borderRadius: 16, 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginTop: 20, 
    shadowColor: Colors.primary, 
    shadowOpacity: 0.3, 
    shadowRadius: 10, 
    shadowOffset: { width: 0, height: 4 },
    elevation: 5 
  },
  btnText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});