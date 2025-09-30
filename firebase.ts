// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCP6kAxnMDLRY-AzuIoAkMKR9K-app",
  authDomain: "projetocarlosthiago.firebaseapp.com",
  projectId: "projetocarlosthiago",
  storageBucket: "projetocarlosthiago.appspot.com",
  messagingSenderId: "598855153523",
  appId: "1:598855153523:web:5deec4a5dfee884ce7ef8f",
  measurementId: "G-F3QPZJLJ7Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);