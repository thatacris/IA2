import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; // Certifique-se de ter o expo/vector-icons instalado

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        {/* Ícone centralizado imitando o do protótipo */}
        <View style={styles.iconBackground}>
          <Ionicons name="card" size={48} color="#FFF" />
        </View>
        <Text style={styles.title}>DevCard</Text>
        <Text style={styles.subtitle}>Seu cartão de visita digital{"\n"}de dev mobile</Text>
      </View>
      
      <Pressable style={styles.button} onPress={() => router.push('/cadastro')}>
        <Text style={styles.buttonText}>Criar meu cartão</Text>
      </Pressable>

      <Text style={styles.footerText}>Aplicações Móveis | Aula 7</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 40 },
  logoContainer: { alignItems: 'center', marginTop: '40%' },
  iconBackground: { backgroundColor: '#6C5CE7', padding: 16, borderRadius: 16, marginBottom: 16 },
  title: { fontSize: 42, fontWeight: 'bold', color: '#6C5CE7' },
  subtitle: { fontSize: 16, color: '#7F8C8D', textAlign: 'center', marginTop: 8, lineHeight: 22 },
  button: { backgroundColor: '#6C5CE7', paddingVertical: 16, borderRadius: 16, width: '90%', alignItems: 'center' },
  buttonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  footerText: { fontSize: 12, color: '#BDC3C7' }
});