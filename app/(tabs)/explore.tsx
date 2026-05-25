import { insertColheita } from '@/src/database/database';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function NovaColheitaScreen() {
  
  const [dataColheita, setDataColheita] = useState('');
  const [fruta, setFruta] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [trabalhador, setTrabalhador] = useState('');

  
  const handleSalvar = async () => {
    if (!dataColheita || !fruta || !quantidade) {
      Alert.alert('Atenção', 'Preencha pelo menos a data, a fruta e a quantidade.');
      return;
    }

    try {
      
      await insertColheita(
        dataColheita, 
        fruta, 
        parseFloat(quantidade), 
        trabalhador
      );
      
      Alert.alert('Sucesso!', 'Colheita registrada com sucesso no modo offline.');
      
      setDataColheita('');
      setFruta('');
      setQuantidade('');
      setTrabalhador('');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar o registro.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Registrar Colheita</Text>

      <Text style={styles.label}>Data (Ex: 15/05/2026)</Text>
      <TextInput style={styles.input} value={dataColheita} onChangeText={setDataColheita} placeholder="DD/MM/AAAA" />

      <Text style={styles.label}>Tipo de Fruta</Text>
      <TextInput style={styles.input} value={fruta} onChangeText={setFruta} placeholder="Ex: Manga, Uva..." />

      <Text style={styles.label}>Quantidade (Kg)</Text>
      <TextInput style={styles.input} value={quantidade} onChangeText={setQuantidade} keyboardType="numeric" placeholder="Ex: 150.5" />

      <Text style={styles.label}>Trabalhador Responsável (Opcional)</Text>
      <TextInput style={styles.input} value={trabalhador} onChangeText={setTrabalhador} placeholder="Nome de quem colheu" />

      <TouchableOpacity style={styles.botao} onPress={handleSalvar}>
        <Text style={styles.textoBotao}>Salvar Registro</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F5F5F5', justifyContent: 'center' },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#2E7D32', marginBottom: 20, textAlign: 'center' },
  label: { fontSize: 16, color: '#333', marginBottom: 5, fontWeight: '500' },
  input: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#CCC', borderRadius: 8, padding: 12, marginBottom: 15, fontSize: 16 },
  botao: { backgroundColor: '#2E7D32', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  textoBotao: { color: '#FFF', fontSize: 18, fontWeight: 'bold' }
});