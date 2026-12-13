import { Button, StyleSheet, Text, View } from 'react-native';

export default function ListeEkrani({ navigation }) {
  return (
    <View style={styles.kap}>
      <Text>Oyun listesi burada olacak</Text>
      <Button title="Detayı dene" onPress={() => navigation.navigate('Detay', { oyun: { title: 'Deneme' } })} />
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
});
