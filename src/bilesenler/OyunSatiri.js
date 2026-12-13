import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import PlatformRozetleri from './PlatformRozetleri';
import { yil } from '../api';
import { useTema } from '../tema';

// Listede bir oyun: görsel, ad, tür ve yıl, platform rozeti
export default function OyunSatiri({ oyun, onPress }) {
  const { renkler } = useTema();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.satir, { backgroundColor: renkler.kart, opacity: pressed ? 0.7 : 1 }]}
    >
      <Image source={{ uri: oyun.thumbnail }} style={styles.gorsel} />
      <View style={styles.bilgi}>
        <Text style={[styles.baslik, { color: renkler.metin }]} numberOfLines={2}>
          {oyun.title}
        </Text>
        <Text style={[styles.alt, { color: renkler.soluk }]}>
          {oyun.genre.trim()} · {yil(oyun.release_date)}
        </Text>
        <PlatformRozetleri platform={oyun.platform} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    marginHorizontal: 12,
    marginVertical: 5,
    borderRadius: 12,
  },
  gorsel: { width: 112, height: 63, borderRadius: 8 },
  bilgi: { flex: 1, gap: 4 },
  baslik: { fontSize: 16, fontWeight: '700' },
  alt: { fontSize: 13 },
});
