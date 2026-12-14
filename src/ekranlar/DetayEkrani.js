import { Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PlatformRozetleri from '../bilesenler/PlatformRozetleri';
import { tarihYaz } from '../api';
import { useKayitlar } from '../kayitlar';
import { useTema } from '../tema';

// "Etiket   değer" biçiminde tek bilgi satırı; kartın son satırında alt çizgi yok
function BilgiSatiri({ etiket, deger, son }) {
  const { renkler } = useTema();
  return (
    <View style={[styles.bilgiSatiri, { borderColor: renkler.cizgi }, son && { borderBottomWidth: 0 }]}>
      <Text style={[styles.etiket, { color: renkler.soluk }]}>{etiket}</Text>
      <Text style={[styles.deger, { color: renkler.metin }]}>{deger}</Text>
    </View>
  );
}

export default function DetayEkrani({ route }) {
  const { renkler } = useTema();
  // Kayıt, navigasyon parametresiyle gelir
  const { oyun } = route.params;
  const { kayitliMi, kaydet, cikar } = useKayitlar();
  const kayitli = kayitliMi(oyun.id);

  function kayitDugmesineBasildi() {
    if (kayitli) {
      cikar(oyun.id);
    } else {
      kaydet(oyun);
    }
  }

  return (
    <ScrollView style={{ backgroundColor: renkler.arkaPlan }} contentContainerStyle={styles.icerik}>
      <Image source={{ uri: oyun.thumbnail }} style={styles.gorsel} />

      <Text style={[styles.baslik, { color: renkler.metin }]}>{oyun.title}</Text>
      <PlatformRozetleri platform={oyun.platform} />
      <Text style={[styles.aciklama, { color: renkler.metin }]}>{oyun.short_description}</Text>

      <View style={[styles.kart, { backgroundColor: renkler.kart }]}>
        <BilgiSatiri etiket="Tür" deger={oyun.genre.trim()} />
        <BilgiSatiri etiket="Platform" deger={oyun.platform} />
        <BilgiSatiri etiket="Yayıncı" deger={oyun.publisher} />
        <BilgiSatiri etiket="Çıkış tarihi" deger={tarihYaz(oyun.release_date)} son />
      </View>

      <Pressable
        style={[styles.dugme, kayitli ? { borderColor: renkler.tehlike } : { borderColor: renkler.vurgu, backgroundColor: renkler.vurgu }]}
        onPress={kayitDugmesineBasildi}
      >
        <Ionicons
          name={kayitli ? 'bookmark' : 'bookmark-outline'}
          size={20}
          color={kayitli ? renkler.tehlike : renkler.vurguMetin}
        />
        <Text style={[styles.dugmeYazi, { color: kayitli ? renkler.tehlike : renkler.vurguMetin }]}>
          {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>

      {/* Konuya özel beklenti: oyunun sayfasını tarayıcıda aç */}
      <Pressable
        style={[styles.dugme, { borderColor: renkler.vurgu }]}
        onPress={() => Linking.openURL(oyun.game_url)}
      >
        <Ionicons name="open-outline" size={20} color={renkler.vurgu} />
        <Text style={[styles.dugmeYazi, { color: renkler.vurgu }]}>Oyun sayfasını aç</Text>
      </Pressable>

      <Text style={[styles.atif, { color: renkler.soluk }]}>Veri: FreeToGame.com</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  icerik: { padding: 16, gap: 12 },
  gorsel: { width: '100%', aspectRatio: 365 / 206, borderRadius: 12 },
  baslik: { fontSize: 24, fontWeight: '800' },
  aciklama: { fontSize: 16, lineHeight: 23 },
  kart: { borderRadius: 12, paddingHorizontal: 14 },
  bilgiSatiri: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
    paddingVertical: 11,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  etiket: { fontSize: 14 },
  deger: { flex: 1, fontSize: 14, fontWeight: '600', textAlign: 'right' },
  dugme: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 2, // dolu düğmede de var: Kaydet ↔ Çıkar geçişinde boy değişmez
  },
  dugmeYazi: { fontSize: 16, fontWeight: '700' },
  atif: { textAlign: 'center', fontSize: 12 },
});
