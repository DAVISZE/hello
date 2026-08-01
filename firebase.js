// firebase.js - Configuração e Inicialização do Firebase

// ⚠️ ATENÇÃO: Substitua as credenciais abaixo pelas do seu projeto no Firebase Console!
const firebaseConfig = {
  apiKey: "SUA_API_KEY_AQUI",
  authDomain: "SEU_PROJETO.firebaseapp.com",
  projectId: "SEU_PROJETO_ID",
  storageBucket: "SEU_PROJETO.appspot.com",
  messagingSenderId: "SEU_MESSAGING_SENDER_ID",
  appId: "SEU_APP_ID"
};

// Inicializa o Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

// Instância do Banco de Dados Firestore
const db = firebase.firestore();
