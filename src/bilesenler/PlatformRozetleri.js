import { StyleSheet, Text, View } from 'react-native';
import { platformlar } from '../api';
import { useTema } from '../tema';

// Konuya özel beklenti: platform rozeti (PC / Tarayıcı)
export default function PlatformRozetleri({ platform }) {
  const { renkler } = useTema();
  return (
    <View style={styles.sira}>
      {platformlar(platform).map((ad) => (
        <View key={ad} style={[styles.rozet, { backgroundColor: ad === 'PC' ? renkler.pc : renkler.tarayici }]}>
          <Text style={styles.yazi}>{ad}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  sira: { flexDirection: 'row', gap: 6 },
  rozet: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  yazi: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
});
