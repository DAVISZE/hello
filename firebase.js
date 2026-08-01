// firebase.js - Configuração e Inicialização do Firebase

// ⚠️ ATENÇÃO: Substitua as credenciais abaixo pelas do seu projeto no Firebase Console!
const firebaseConfig = {
  apiKey: "AIzaSyBab7cIsYmP9jLnHAeM3N58wsG0BGPCeAY",
  authDomain: "comida-cinema-app.firebaseapp.com",
  projectId: "comida-cinema-app",
  storageBucket: "comida-cinema-app.firebasestorage.app",
  messagingSenderId: "224765145668",
  appId: "1:224765145668:web:5795d513b54e47a3604211"
};

// Inicializa o Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

// Instância do Banco de Dados Firestore
const db = firebase.firestore();
