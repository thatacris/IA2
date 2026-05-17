import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function CadastroScreen() {
  const router = useRouter();
  
  const [nome, setNome] = useState('');
  const [cargo, setCargo] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [experiencia, setExperiencia] = useState('');
  const [tecnologia, setTecnologia] = useState('');
  const [cor, setCor] = useState('azul'); // 'azul' | 'verde' | 'roxo'

  const handleGerarCartao = () => {
    router.push({
      pathname: '/sucesso',
      params: { nome, cargo, empresa, experiencia, tecnologia, cor }
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Cadastro</Text>
      <Text style={styles.subtitle}>Preencha seus dados de dev</Text>

      {/* Inputs estruturados conforme o formulário */}
      <Text style={styles.label}>Nome completo</Text>
      <TextInput style={styles.input} placeholder="João Silva" value={nome} onChangeText={setNome} />

      <Text style={styles.label}>Cargo</Text>
      <TextInput style={styles.input} placeholder="Desenvolvedor Mobile" value={cargo} onChangeText={setCargo} />

      <Text style={styles.label}>Empresa (opcional)</Text>
      <TextInput style={styles.input} placeholder="Tech Solutions" value={empresa} onChangeText={setEmpresa} />

      {/* Input focado/destacado do protótipo possui uma borda roxa sutil */}
      <Text style={styles.label}>Anos de experiência</Text>
      <TextInput style={[styles.input, styles.inputActive]} placeholder="4" keyboardType="numeric" value={experiencia} onChangeText={setExperiencia} />

      <Text style={styles.label}>Tecnologia favorita</Text>
      <TextInput style={styles.input} placeholder="React Native" value={tecnologia} onChangeText={setTecnologia} />

      {/* Seletor de Cores Lado a Lado */}
      <Text style={styles.label}>Cor do cartão</Text>
      <View style={styles.colorSelectorContainer}>
        <Pressable style={[styles.colorButton, cor === 'azul' && styles.colorButtonSelected]} onPress={() => setCor('azul')}>
          <View style={[styles.colorDot, { backgroundColor: '#3498db' }]} />
          <Text style={styles.colorButtonText}>Azul</Text>
        </Pressable>

        <Pressable style={[styles.colorButton, cor === 'verde' && styles.colorButtonSelected]} onPress={() => setCor('verde')}>
          <View style={[styles.colorDot, { backgroundColor: '#2ecc71' }]} />
          <Text style={styles.colorButtonText}>Verde</Text>
        </Pressable>

        <Pressable style={[styles.colorButton, cor === 'roxo' && styles.colorButtonSelected]} onPress={() => setCor('roxo')}>
          <View style={[styles.colorDot, { backgroundColor: '#9b5de5' }]} />
          <Text style={styles.colorButtonText}>Roxo</Text>
        </Pressable>
      </View>
      
      <Pressable style={styles.button} onPress={handleGerarCartao}>
        <Text style={styles.buttonText}>Gerar Cartão</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#F8F9FA', flexGrow: 1, justifyContent: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#2C3E50' },
  subtitle: { fontSize: 14, color: '#7F8C8D', marginBottom: 24 },
  label: { fontSize: 14, fontWeight: '600', color: '#34495E', marginBottom: 6, marginTop: 12 },
  input: { backgroundColor: '#FFF', padding: 14, borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0', fontSize: 15, color: '#2C3E50' },
  inputActive: { borderColor: '#6C5CE7', borderWidth: 1.5 },
  colorSelectorContainer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8, marginBottom: 24 },
  colorButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0', width: '31%', justifyContent: 'center' },
  colorButtonSelected: { borderColor: '#6C5CE7', borderWidth: 1.5 },
  colorDot: { width: 12, height: 12, borderRadius: 6, marginRight: 8 },
  colorButtonText: { fontSize: 14, fontWeight: '500', color: '#4A5568' },
  button: { backgroundColor: '#6C5CE7', paddingVertical: 16, borderRadius: 16, alignItems: 'center', marginTop: 16 },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});