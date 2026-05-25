import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, FlatList, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { deleteColheita, getTodasColheitas, updateColheita } from '@/src/database/database';

export default function HomeScreen() {
  const [colheitas, setColheitas] = useState<any[]>([]);
  
  const [modalVisivel, setModalVisivel] = useState(false);
  const [editId, setEditId] = useState('');
  const [editData, setEditData] = useState('');
  const [editFruta, setEditFruta] = useState('');
  const [editQuantidade, setEditQuantidade] = useState('');
  const [editTrabalhador, setEditTrabalhador] = useState('');

  const carregarColheitas = async () => {
    try {
      const dados = await getTodasColheitas();
      setColheitas(dados);
    } catch (error) {
      console.error("Erro ao carregar lista:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      carregarColheitas();
    }, [])
  );

  const abrirModalEdicao = (item: any) => {
    setEditId(item.id);
    setEditData(item.data_colheita);
    setEditFruta(item.tipo_fruta);
    setEditQuantidade(item.quantidade_kg.toString());
    setEditTrabalhador(item.trabalhador_responsavel || '');
    setModalVisivel(true);
  };

  const salvarEdicao = async () => {
    if (!editData || !editFruta || !editQuantidade) {
      Alert.alert('Atenção', 'Preencha os campos obrigatórios.');
      return;
    }
    try {
      await updateColheita(editId, editData, editFruta, parseFloat(editQuantidade), editTrabalhador);
      setModalVisivel(false);
      carregarColheitas(); 
      Alert.alert('Sucesso', 'Registro atualizado!');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar.');
    }
  };

  const confirmarDelecao = (id: number) => {
    Alert.alert(
      'Atenção',
      'Tem certeza que deseja apagar este registro de colheita?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Excluir', 
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteColheita(id);
              carregarColheitas(); 
              Alert.alert('Sucesso', 'Registro excluído.');
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível excluir.');
            }
          }
        }
      ]
    );
  };

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.frutaText}>{item.tipo_fruta}</Text>
        <Text style={styles.dataText}>{item.data_colheita}</Text>
      </View>
      <Text style={styles.infoText}>Peso: <Text style={{fontWeight: 'bold'}}>{item.quantidade_kg} kg</Text></Text>
      
      {item.trabalhador_responsavel ? (
        <Text style={styles.infoText}>Trabalhador: {item.trabalhador_responsavel}</Text>
      ) : null}

      {/* RODAPÉ COM OS DOIS BOTÕES */}
      <View style={styles.cardFooter}>
        <TouchableOpacity onPress={() => abrirModalEdicao(item)} style={styles.botaoEditar}>
          <Text style={styles.textoBotaoEditar}>✏️ Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => confirmarDelecao(item.id)} style={styles.botaoDeletar}>
          <Text style={styles.textoBotaoDeletar}>🗑️ Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Painel de Colheitas</Text>
      
      {colheitas.length === 0 ? (
        <Text style={styles.vazioText}>Nenhuma colheita registrada ainda.</Text>
      ) : (
        <FlatList
          data={colheitas}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* MODAL MANTIDO EXATAMENTE IGUAL */}
      <Modal visible={modalVisivel} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitulo}>Editar Registro</Text>
            <Text style={styles.label}>Data</Text>
            <TextInput style={styles.input} value={editData} onChangeText={setEditData} />
            <Text style={styles.label}>Fruta</Text>
            <TextInput style={styles.input} value={editFruta} onChangeText={setEditFruta} />
            <Text style={styles.label}>Quantidade (Kg)</Text>
            <TextInput style={styles.input} value={editQuantidade} onChangeText={setEditQuantidade} keyboardType="numeric" />
            <Text style={styles.label}>Trabalhador</Text>
            <TextInput style={styles.input} value={editTrabalhador} onChangeText={setEditTrabalhador} />
            <View style={styles.modalBotoes}>
              <TouchableOpacity style={[styles.botao, styles.botaoCancelar]} onPress={() => setModalVisivel(false)}>
                <Text style={styles.textoBotao}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.botao, styles.botaoSalvar]} onPress={salvarEdicao}>
                <Text style={styles.textoBotao}>Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F5F5F5' },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#2E7D32', marginBottom: 20, textAlign: 'center', marginTop: 40 },
  vazioText: { textAlign: 'center', color: '#666', fontSize: 16, marginTop: 50 },
  card: { backgroundColor: '#FFF', padding: 15, borderRadius: 8, marginBottom: 15, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, borderBottomWidth: 1, borderBottomColor: '#EEE', paddingBottom: 5 },
  frutaText: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  dataText: { fontSize: 14, color: '#888' },
  infoText: { fontSize: 16, color: '#555', marginTop: 5 },
  
  /* ESTILOS NOVOS DOS BOTÕES */
  cardFooter: { marginTop: 15, flexDirection: 'row', justifyContent: 'flex-end', gap: 10 }, // 'gap' separa os botões
  botaoEditar: { backgroundColor: '#E3F2FD', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  textoBotaoEditar: { color: '#1565C0', fontWeight: 'bold' },
  botaoDeletar: { backgroundColor: '#FFEBEE', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  textoBotaoDeletar: { color: '#C62828', fontWeight: 'bold' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: '#FFF', padding: 20, borderRadius: 10, elevation: 5 },
  modalTitulo: { fontSize: 22, fontWeight: 'bold', color: '#2E7D32', marginBottom: 15, textAlign: 'center' },
  label: { fontSize: 14, color: '#333', marginBottom: 5, fontWeight: '500' },
  input: { backgroundColor: '#F9F9F9', borderWidth: 1, borderColor: '#CCC', borderRadius: 8, padding: 10, marginBottom: 15, fontSize: 16 },
  modalBotoes: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  botao: { flex: 1, padding: 12, borderRadius: 8, alignItems: 'center', marginHorizontal: 5 },
  botaoCancelar: { backgroundColor: '#D32F2F' },
  botaoSalvar: { backgroundColor: '#2E7D32' },
  textoBotao: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});