import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  console.log("--- RENDERIZANDO PANTALLA PRINCIPAL (app/(tabs)/index.tsx) ---");
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome to Vibra</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.text}>Your app is running on web!</Text>
        <Text style={styles.text}>Firebase is configured.</Text>
        <Text style={styles.text}>Now you can start building your features.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    height: 200,
    backgroundColor: '#A1CEDC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  content: {
    padding: 20,
    gap: 16,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
  },
});