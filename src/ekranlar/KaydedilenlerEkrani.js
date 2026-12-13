import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import OyunSatiri from '../bilesenler/OyunSatiri';
import { useKayitlar } from '../kayitlar';
import { useTema } from '../tema';

export default function KaydedilenlerEkrani({ navigation }) {
  const { renkler } = useTema();
  const { kayitlar } = useKayitlar();

  return (
    <View style={[styles.kap, { backgroundColor: renkler.arkaPlan }]}>
      <FlatList
        data={kayitlar}
        keyExtractor={(oyun) => String(oyun.id)}
        renderItem={({ item }) => (
          <OyunSatiri oyun={item} onPress={() => navigation.navigate('Detay', { oyun: item })} />
        )}
        contentContainerStyle={styles.liste}
        ListEmptyComponent={
          <View style={styles.bos}>
            <Image source={require('../../assets/gorseller/bos-kayit.png')} style={styles.bosGorsel} />
            <Text style={[styles.bosBaslik, { color: renkler.metin }]}>Henüz kayıt yok</Text>
            <Text style={[styles.bosYazi, { color: renkler.soluk }]}>
              Bir oyunun detayındaki “Kaydet” düğmesiyle buraya ekleyebilirsin.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1 },
  liste: { flexGrow: 1, paddingVertical: 7 },
  bos: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8, padding: 32 },
  bosGorsel: { width: 180, height: 180 },
  bosBaslik: { fontSize: 18, fontWeight: '700' },
  bosYazi: { fontSize: 15, textAlign: 'center' },
});
