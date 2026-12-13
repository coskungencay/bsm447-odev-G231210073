import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import OyunSatiri from '../bilesenler/OyunSatiri';
import { API_ADRESI } from '../api';
import { renkler } from '../tema';

export default function ListeEkrani({ navigation }) {
  const [oyunlar, setOyunlar] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

  // Ekran ilk açıldığında veriyi bir kez çek
  useEffect(() => {
    veriyiGetir();
  }, []);

  async function veriyiGetir() {
    setYukleniyor(true);
    setHata(null);
    try {
      const yanit = await fetch(API_ADRESI);
      if (!yanit.ok) throw new Error('Sunucu hatası: ' + yanit.status);
      const veri = await yanit.json();
      // Konuya özel beklenti: çıkış tarihine göre yeniden eskiye
      veri.sort((a, b) => b.release_date.localeCompare(a.release_date));
      setOyunlar(veri);
    } catch (e) {
      setHata('Oyunlar yüklenemedi. İnternet bağlantınızı kontrol edin.');
    } finally {
      setYukleniyor(false);
    }
  }

  if (yukleniyor) {
    return (
      <View style={[styles.orta, { backgroundColor: renkler.arkaPlan }]}>
        <ActivityIndicator size="large" color={renkler.vurgu} />
        <Text style={{ color: renkler.soluk }}>Yükleniyor…</Text>
      </View>
    );
  }

  if (hata) {
    return (
      <View style={[styles.orta, { backgroundColor: renkler.arkaPlan }]}>
        <Text style={[styles.hata, { color: renkler.metin }]}>{hata}</Text>
        <Pressable style={[styles.dugme, { backgroundColor: renkler.vurgu }]} onPress={veriyiGetir}>
          <Text style={[styles.dugmeYazi, { color: renkler.vurguMetin }]}>Tekrar dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[styles.kap, { backgroundColor: renkler.arkaPlan }]}>
      <FlatList
        data={oyunlar}
        keyExtractor={(oyun) => String(oyun.id)}
        renderItem={({ item }) => (
          <OyunSatiri oyun={item} onPress={() => navigation.navigate('Detay', { oyun: item })} />
        )}
        ListFooterComponent={<Text style={[styles.atif, { color: renkler.soluk }]}>Veri: FreeToGame.com</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1 },
  orta: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  hata: { fontSize: 16, textAlign: 'center' },
  dugme: { paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 },
  dugmeYazi: { fontSize: 16, fontWeight: '700' },
  atif: { textAlign: 'center', fontSize: 12, paddingVertical: 16 },
});
