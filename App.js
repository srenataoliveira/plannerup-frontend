import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native';

// Troque 10.0.0.117 pelo IPv4 atual do seu PC (veja com "ipconfig" no PowerShell)
const API_URL = 'http://10.0.0.117:3000/itens';

export default function App() {
  const [itens, setItens] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [editandoId, setEditandoId] = useState(null);

  async function listarItens() {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setItens(data);
    } catch (error) {
      Alert.alert('Erro ao carregar', error.message || 'Falha na conexão.');
    }
  }

  useEffect(() => {
    listarItens();
  }, []);

  async function salvarItem() {
    if (!titulo.trim()) {
      Alert.alert('Atenção', 'Informe um título.');
      return;
    }

    try {
      const metodo = editandoId ? 'PUT' : 'POST';
      const url = editandoId ? `${API_URL}/${editandoId}` : API_URL;

      const res = await fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo: titulo.trim(), descricao: descricao.trim() }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      setTitulo('');
      setDescricao('');
      setEditandoId(null);
      listarItens();
    } catch (error) {
      Alert.alert('Erro ao salvar', error.message || 'Falha na conexão.');
    }
  }

  function prepararEdicao(item) {
    setEditandoId(item._id);
    setTitulo(item.titulo);
    setDescricao(item.descricao || '');
  }

  function cancelarEdicao() {
    setEditandoId(null);
    setTitulo('');
    setDescricao('');
  }

  async function excluirItem(id) {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      if (editandoId === id) cancelarEdicao();
      listarItens();
    } catch (error) {
      Alert.alert('Erro ao excluir', error.message || 'Falha na conexão.');
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>PlannerUp EPFV</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Título"
          value={titulo}
          onChangeText={setTitulo}
        />
        <TextInput
          style={styles.input}
          placeholder="Descrição"
          value={descricao}
          onChangeText={setDescricao}
        />

        <View style={styles.row}>
          <TouchableOpacity style={styles.btnSave} onPress={salvarItem}>
            <Text style={styles.btnText}>
              {editandoId ? 'Salvar edição' : 'Cadastrar'}
            </Text>
          </TouchableOpacity>

          {editandoId && (
            <TouchableOpacity style={styles.btnCancel} onPress={cancelarEdicao}>
              <Text style={styles.btnText}>Cancelar</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <FlatList
        data={itens}
        keyExtractor={(item) => item._id}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum item cadastrado.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.itemCard}>
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>{item.titulo}</Text>
              {!!item.descricao && (
                <Text style={styles.itemDesc}>{item.descricao}</Text>
              )}
            </View>

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.btnEdit}
                onPress={() => prepararEdicao(item)}
              >
                <Text style={styles.btnText}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.btnDelete}
                onPress={() => excluirItem(item._id)}
              >
                <Text style={styles.btnText}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f4f5', padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  form: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d4d4d8',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fafafa',
  },
  row: { flexDirection: 'row', gap: 8 },
  btnSave: {
    flex: 1,
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  btnCancel: {
    backgroundColor: '#71717a',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: 'bold' },
  empty: { textAlign: 'center', color: '#71717a', marginTop: 20 },
  itemCard: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemText: { flex: 1, paddingRight: 8 },
  itemTitle: { fontSize: 16, fontWeight: 'bold' },
  itemDesc: { color: '#52525b', marginTop: 4 },
  actions: { flexDirection: 'row', gap: 6 },
  btnEdit: { backgroundColor: '#d97706', padding: 8, borderRadius: 6 },
  btnDelete: { backgroundColor: '#dc2626', padding: 8, borderRadius: 6 },
});