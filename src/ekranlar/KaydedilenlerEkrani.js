import { StyleSheet, Text, View } from 'react-native';

export default function KaydedilenlerEkrani() {
  return (
    <View style={styles.kap}>
      <Text>Kaydedilen oyunlar burada olacak</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
