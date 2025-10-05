import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function ExploreScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Explorar</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.text}>Descubre nuevos contenidos...</Text>
        <Text style={styles.text}>Próximamente podrás explorar streams, usuarios y más.</Text>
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
    color: '#000',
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
