import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function PreviewScreen() {
  const router = useRouter();
  const { nome, cargo, empresa, experiencia, tecnologia, cor } = useLocalSearchParams();

  const anos = Number(experiencia) || 0;
  let nivel = 'Júnior';
  if (anos >= 2 && anos < 5) nivel = 'Pleno'; 
  if (anos >= 5) nivel = 'Sênior';

  const obterCorCartao = () => {
    if (cor === 'verde') return '#2ecc71';
    if (cor === 'roxo') return '#9b5de5';
    return '#3498db'; // Padrão 'azul'
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Seu Cartão</Text>

      {/* Cartão de Visita Estilizado Exatamente como a imagem */}
      <View style={[styles.card, { backgroundColor: obterCorCartao() }]}>
        {/* Círculo com Inicial */}
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{nome ? String(nome).charAt(0).toUpperCase() : 'J'}</Text>
        </View>
        
        <Text style={styles.cardName}>{nome || 'João Silva'}</Text>
        <Text style={styles.cardRole}>{cargo || 'Desenvolvedor Mobile'}</Text>
        <Text style={styles.cardCompany}>{empresa || 'Tech Solutions'}</Text>
        
        {/* Linha Divisória */}
        <View style={styles.divider} />
        
        <Text style={styles.cardTechHeader}>Especialista em</Text>
        <Text style={styles.cardTech}>{tecnologia || 'React Native'}</Text>
        
        {/* Badge Amarela Centralizada */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{nivel}</Text>
        </View>
        
        <Text style={styles.cardExperience}>{anos} anos de experiência</Text>
      </View>

      {/* Botões Inferiores */}
      <View style={styles.actionContainer}>
        <Pressable style={styles.secondaryButton} onPress={() => router.back()}>
          <Text style={styles.secondaryButtonText}>Editar dados</Text>
        </Pressable>

        <Pressable style={styles.primaryButton} onPress={() => router.dismissAll()}>
          <Text style={styles.primaryButtonText}>Finalizar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', padding: 24, justifyContent: 'space-between', paddingVertical: 40 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#2C3E50', marginTop: 20 },
  card: { padding: 32, borderRadius: 24, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 8, marginVertical: 'auto' },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  avatarText: { fontSize: 26, fontWeight: 'bold', color: '#3498db' },
  cardName: { fontSize: 24, fontWeight: 'bold', color: '#FFF', marginBottom: 4 },
  cardRole: { fontSize: 14, color: 'rgba(255,255,255,0.85)' },
  cardCompany: { fontSize: 14, color: 'rgba(255,255,255,0.85)', marginBottom: 12 },
  divider: { width: '90%', height: 1, backgroundColor: 'rgba(255,255,255,0.25)', marginVertical: 16 },
  cardTechHeader: { fontSize: 13, color: 'rgba(255,255,255,0.7)', uppercase: true },
  cardTech: { fontSize: 18, fontWeight: 'bold', color: '#FFF', marginTop: 2 },
  badge: { backgroundColor: '#F1C40F', paddingVertical: 6, paddingHorizontal: 24, borderRadius: 20, marginVertical: 16 },
  badgeText: { color: '#2C3E50', fontWeight: 'bold', fontSize: 14 },
  cardExperience: { fontSize: 12, color: 'rgba(255,255,255,0.8)' },
  actionContainer: { width: '100%' },
  primaryButton: { backgroundColor: '#6C5CE7', paddingVertical: 16, borderRadius: 16, alignItems: 'center', marginTop: 12 },
  primaryButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  secondaryButton: { backgroundColor: '#FFF', borderWidth: 1.5, borderColor: '#6C5CE7', paddingVertical: 16, borderRadius: 16, alignItems: 'center' },
  secondaryButtonText: { color: '#6C5CE7', fontSize: 16, fontWeight: 'bold' }
});