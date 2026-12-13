import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import OyunSatiri from '../bilesenler/OyunSatiri';
import { API_ADRESI } from '../api';
import { useTema } from '../tema';

export default function ListeEkrani({ navigation }) {
  const { renkler } = useTema();
  const [oyunlar, setOyunlar] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);
  const [arama, setArama] = useState('');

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

  // Arama büyük/küçük harfe duyarsız: iki taraf da küçük harfe çevrilir
  const aranan = arama.trim().toLowerCase();
  const gosterilenler = oyunlar.filter((oyun) => oyun.title.toLowerCase().includes(aranan));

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
        <Image source={require('../../assets/gorseller/baglanti-yok.png')} style={styles.hataGorseli} />
        <Text style={[styles.hataBaslik, { color: renkler.metin }]}>Bağlantı yok</Text>
        <Text style={[styles.hata, { color: renkler.soluk }]}>{hata}</Text>
        <Pressable style={[styles.dugme, { backgroundColor: renkler.vurgu }]} onPress={veriyiGetir}>
          <Text style={[styles.dugmeYazi, { color: renkler.vurguMetin }]}>Tekrar dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[styles.kap, { backgroundColor: renkler.arkaPlan }]}>
      <TextInput
        style={[styles.arama, { backgroundColor: renkler.kart, color: renkler.metin, borderColor: renkler.cizgi }]}
        placeholder="Oyun ara…"
        placeholderTextColor={renkler.soluk}
        value={arama}
        onChangeText={setArama}
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="while-editing"
      />
      <FlatList
        data={gosterilenler}
        keyExtractor={(oyun) => String(oyun.id)}
        renderItem={({ item }) => (
          <OyunSatiri oyun={item} onPress={() => navigation.navigate('Detay', { oyun: item })} />
        )}
        keyboardShouldPersistTaps="handled"
        // Aşağı çekince veri yeniden çekilir (yüklenirken ortadaki gösterge döner)
        refreshing={false}
        onRefresh={veriyiGetir}
        ListEmptyComponent={<Text style={[styles.bos, { color: renkler.soluk }]}>Sonuç bulunamadı</Text>}
        ListFooterComponent={<Text style={[styles.atif, { color: renkler.soluk }]}>Veri: FreeToGame.com</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1 },
  arama: {
    margin: 12,
    marginBottom: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    fontSize: 16,
  },
  bos: { textAlign: 'center', fontSize: 16, paddingTop: 40 },
  orta: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  hataGorseli: { width: 180, height: 180 },
  hataBaslik: { fontSize: 20, fontWeight: '700' },
  hata: { fontSize: 16, textAlign: 'center' },
  dugme: { paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 },
  dugmeYazi: { fontSize: 16, fontWeight: '700' },
  atif: { textAlign: 'center', fontSize: 12, paddingVertical: 16 },
});
