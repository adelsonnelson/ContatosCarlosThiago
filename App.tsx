import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  StatusBar,
} from 'react-native';

import { listenToContacts, addContact, updateContact, deleteContact, Contact } from './firestoreService';

export default function App() {
  const [nome, setNome] = useState<string>('');
  const [telefone, setTelefone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [contatos, setContatos] = useState<Contact[]>([]);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [currentId, setCurrentId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = listenToContacts(setContatos);
    
    return () => unsubscribe();
  }, []);

  const resetInputFields = () => {
    setNome('');
    setTelefone('');
    setEmail('');
    setIsUpdating(false);
    setCurrentId(null);
  };

  const handleAddContact = async () => {
    if (!nome || !telefone) {
      return Alert.alert('Erro', 'Nome e Telefone são campos obrigatórios.');
    }
    try {
      await addContact({ nome, telefone, email });
      Alert.alert('Sucesso', 'Contato adicionado!');
      resetInputFields();
    } catch (error) {
      console.error('Erro ao adicionar contato:', error);
      Alert.alert('Erro', 'Não foi possível adicionar o contato.');
    }
  };

  const handleUpdateContact = async () => {
    if (!nome || !telefone || !currentId) return;
    try {
      await updateContact(currentId, { nome, telefone, email });
      Alert.alert('Sucesso', 'Contato atualizado!');
      resetInputFields();
    } catch (error) {
      console.error('Erro ao atualizar contato:', error);
      Alert.alert('Erro', 'Não foi possível atualizar o contato.');
    }
  };

  const startUpdate = (item: Contact) => {
    if (!item.id) return;
    setNome(item.nome);
    setTelefone(item.telefone);
    setEmail(item.email || '');
    setCurrentId(item.id);
    setIsUpdating(true);
  };

  const handleDeleteContact = (id: string) => {
    Alert.alert(
      'Confirmar exclusão',
      'Você tem certeza que deseja deletar este contato?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Deletar',
          onPress: async () => {
            try {
              await deleteContact(id);
              Alert.alert('Sucesso', 'Contato deletado!');
              resetInputFields();
            } catch (error) {
              console.error('Erro ao deletar contato:', error);
              Alert.alert('Erro', 'Não foi possível deletar o contato.');
            }
          },
        },
      ]
    );
  };

  const renderItem = ({ item }: { item: Contact }) => (
    <View style={styles.contactItem}>
      <View style={styles.contactInfo}>
        <Text style={styles.contactName}>{item.nome}</Text>
        <Text>{item.telefone}</Text>
        {!!item.email && <Text>{item.email}</Text>}
      </View>
      <View style={styles.contactActions}>
        <TouchableOpacity onPress={() => startUpdate(item)}>
          <Text style={styles.actionTextEdit}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => item.id && handleDeleteContact(item.id)}>
          <Text style={styles.actionTextDelete}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.formContainer}>
        <Text style={styles.title}>{isUpdating ? 'Editar Contato' : 'Adicionar Novo Contato'}</Text>
        <TextInput style={styles.input} placeholder="Nome *" value={nome} onChangeText={setNome} />
        <TextInput style={styles.input} placeholder="Telefone *" value={telefone} onChangeText={setTelefone} keyboardType="phone-pad" />
        <TextInput style={styles.input} placeholder="Email (opcional)" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
        
        <View style={styles.buttonContainer}>
          {isUpdating ? (
            <>
              <Button title="Atualizar Contato" onPress={handleUpdateContact} />
              <View style={{ width: 10 }} />
              <Button title="Cancelar" onPress={resetInputFields} color="#ff4d4d" />
            </>
          ) : (
            <Button title="Salvar Contato" onPress={handleAddContact} />
          )}
        </View>
      </View>
      
      <FlatList
        data={contatos}
        renderItem={renderItem}from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#ava
        keyExtractor={(item) => item.id || Math.random().toString()}
        style={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  formContainer: {
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  list: {
    flex: 1,
  },
  contactItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 5,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  contactActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionTextEdit: {
    color: '#007bff',
    marginRight: 15,
    fontWeight: 'bold',
  },
  actionTextDelete: {
    color: '#ff4d4d',
    fontWeight: 'bold',
  },
});