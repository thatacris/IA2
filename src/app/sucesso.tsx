import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function SucessoScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Círculo do Check Verde */}
        <View style={styles.circleCheck}>
          <Ionicons name="checkmark" size={54} color="#FFF" />
        </View>
        <Text style={styles.title}>Cartão criado{"\n"}com sucesso!</Text>
        <Text style={styles.subtitle}>Seu cartão de visita digital está pronto.{"\n"}Compartilhe com a galera!</Text>
      </View>
      
      <View style={styles.footerButtons}>
        <Pressable style={styles.button} onPress={() => router.push({ pathname: '/preview', params })}>
          <Text style={styles.buttonText}>Criar outro cartão</Text>
        </Pressable>
        <Pressable style={styles.linkButton} onPress={() => router.dismissAll()}>
          <Text style={styles.linkText}>Voltar ao início</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', justifyContent: 'space-between', padding: 24, paddingVertical: 40 },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  circleCheck: { backgroundColor: '#2ECC71', width: 100, height: 100, borderRadius: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 24, shadowColor: '#2ECC71', shadowOpacity: 0.3, shadowRadius: 10, elevation: 5 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#2C3E50', textAlign: 'center', lineHeight: 32 },
  subtitle: { fontSize: 14, color: '#7F8C8D', textAlign: 'center', marginTop: 12, lineHeight: 20 },
  footerButtons: { width: '100%', alignItems: 'center' },
  button: { backgroundColor: '#6C5CE7', paddingVertical: 16, borderRadius: 16, width: '100%', alignItems: 'center', marginBottom: 12 },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  linkButton: { padding: 12 },
  linkText: { color: '#6C5CE7', fontSize: 15, fontWeight: '600' }
});