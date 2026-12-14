import { StyleSheet, Switch, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../tema';

// Başlığın sağındaki anahtar: açık = karanlık tema
export default function TemaAnahtari() {
  const { karanlik, renkler, temayiDegistir } = useTema();

  return (
    <View style={styles.sira}>
      <Ionicons name={karanlik ? 'moon' : 'sunny'} size={20} color={renkler.vurgu} />
      <Switch
        value={karanlik}
        onValueChange={temayiDegistir}
        trackColor={{ false: renkler.cizgi, true: renkler.vurgu }}
        thumbColor="#FFFFFF"
        accessibilityLabel="Karanlık tema"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  sira: { flexDirection: 'row', alignItems: 'center', gap: 6, marginRight: 12 },
});
