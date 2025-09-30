import { db } from './firebase';
import { collection, addDoc, onSnapshot, updateDoc, deleteDoc, doc, QuerySnapshot, DocumentData } from 'firebase/firestore';

export interface Contact {
  id?: string;
  nome: string;
  telefone: string;
  email?: string;
}

const contatosCollection = collection(db, 'contatos');


export const addContact = (contato: Omit<Contact, 'id'>) => {
  return addDoc(contatosCollection, contato);
};


export const listenToContacts = (callback: (contacts: Contact[]) => void) => {
  return onSnapshot(contatosCollection, (snapshot: QuerySnapshot<DocumentData>) => {
    const contactsData = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Contact[];
    callback(contactsData);
  });
};


export const updateContact = (id: string, contato: Partial<Contact>) => {
  const contactDoc = doc(db, 'contatos', id);
  return updateDoc(contactDoc, contato);
};


export const deleteContact = (id: string) => {
  const contactDoc = doc(db, 'contatos', id);
  return deleteDoc(contactDoc);
};