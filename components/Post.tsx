import { View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/Colors';

export default function Post({ title, image, date }: any) {
  const dateObj = date ? new Date(date) : new Date();
  const day = dateObj.getDate();
  const month = dateObj.toLocaleString('en-US', { month: 'short' }).toUpperCase();

  return (
    <View style={styles.card}>
      {/* Image Section */}
      <View style={styles.imageContainer}>
        {image ? (
          <Image source={{ uri: image }} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={styles.placeholder}>
            <Ionicons name="image-outline" size={24} color={Colors.textLight} />
          </View>
        )}
      </View>

      {/* Content Section */}
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>{title}</Text>
        {/* Tag เล็กๆ แสดงประเภท */}
        <View style={styles.tagContainer}>
            <Text style={styles.tagText}>Collection Item</Text>
        </View>
      </View>

      {/* Date Badge (ดีไซน์ใหม่แบบ Capsule) */}
      <View style={styles.dateBadge}>
        <Text style={styles.dateMonth}>{month}</Text>
        <Text style={styles.dateDay}>{day}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    alignItems: 'center',
    // Shadow ที่นุ่มนวลขึ้น (Professional Look)
    shadowColor: Colors.shadow, // ใช้สีเงาที่กำหนดใหม่
    shadowOffset: { width: 0, height: 4 }, // เงาลงด้านล่าง
    shadowOpacity: 1, // ต้องตั้งเป็น 1 เพราะเราคุมความโปร่งแสงที่ตัวสีแล้ว
    shadowRadius: 12, // รัศมีเงาที่กว้างขึ้นทำให้ดูฟุ้งๆ
    elevation: 3, // สำหรับ Android
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  imageContainer: {
    // เพิ่มเงาให้รูปภาพนิดหน่อยให้ดูลอยออกมา
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },
  image: { width: 64, height: 64, borderRadius: 12, backgroundColor: '#f1f5f9' },
  placeholder: { width: 64, height: 64, borderRadius: 12, backgroundColor: '#f1f5f9', justifyContent: 'center', alignItems: 'center' },
  content: { flex: 1, paddingHorizontal: 16 },
  title: { fontSize: 16, fontWeight: '700', color: Colors.text, marginBottom: 6, lineHeight: 22 },
  tagContainer: { alignSelf: 'flex-start' },
  tagText: { fontSize: 11, color: Colors.textLight, fontWeight: '600', letterSpacing: 0.5 },
  dateBadge: { 
    alignItems: 'center', 
    justifyContent: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#f8fafc', // พื้นหลังสีเทาจางๆ
    borderRadius: 10,
    minWidth: 50
  },
  dateMonth: { fontSize: 10, fontWeight: '700', color: Colors.textLight, letterSpacing: 1 },
  dateDay: { fontSize: 18, fontWeight: '800', color: Colors.text },
});