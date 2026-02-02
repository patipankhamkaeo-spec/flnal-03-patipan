import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, Platform } from 'react-native';
import Colors from '../constants/Colors';

export default function Layout() {
  return (
    <Tabs screenOptions={{ 
      headerShown: false,
      tabBarActiveTintColor: Colors.primary,
      tabBarInactiveTintColor: Colors.textLight,
      tabBarShowLabel: false,
      tabBarStyle: {
        position: 'absolute',
        bottom: Platform.OS === 'ios' ? 25 : 20, // ปรับตำแหน่งตาม OS
        left: 20,
        right: 20,
        backgroundColor: '#ffffff',
        borderRadius: 24, // โค้งมนขึ้นอีกนิด
        height: 70,
        // Professional Soft Shadow
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 1,
        shadowRadius: 20, // เงาฟุ้งกระจาย
        elevation: 10,
        borderTopWidth: 0, // ลบเส้นขอบบนทิ้ง
      }
    }}>
      <Tabs.Screen 
        name="index" 
        options={{ 
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "grid" : "grid-outline"} size={26} color={color} />
          ) 
        }} 
      />
      
      {/* ปุ่ม ADD ตรงกลางแบบ Premium */}
      <Tabs.Screen 
        name="add" 
        options={{ 
          title: 'Add',
          tabBarIcon: ({ focused }) => (
            <View style={{
              width: 60,
              height: 60,
              borderRadius: 30,
              // ใช้ Gradient กับปุ่ม (ถ้าทำได้จะดีมาก แต่ใช้สีพื้นไปก่อนก็สวย)
              backgroundColor: Colors.primary, 
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: Platform.OS === 'ios' ? 40 : 35, // ดันขึ้นไปให้ลอย
              // เงาของปุ่ม
              shadowColor: Colors.primary,
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.4,
              shadowRadius: 12,
              elevation: 8,
              borderWidth: 4,
              borderColor: Colors.background // ขอบสีเดียวกับพื้นหลัง ทำให้ดูเหมือนเจาะทะลุ Tab Bar
            }}>
              <Ionicons name="add" size={32} color="#fff" />
            </View>
          ) 
        }} 
      />

      <Tabs.Screen 
        name="delete" 
        options={{ 
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "trash" : "trash-outline"} size={26} color={color} />
          ) 
        }} 
      />
    </Tabs>
  );
}