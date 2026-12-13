import { StyleSheet, Text, View } from 'react-native';

export default function DetayEkrani({ route }) {
  // Kayıt, navigasyon parametresiyle gelir
  const { oyun } = route.params;

  return (
    <View style={styles.kap}>
      <Text>{oyun.title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
