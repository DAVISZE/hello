# 🍿 Comida Cinema - Sistema de Pedidos em Tempo Real

Aplicação web completa e responsiva desenvolvida para controle e envio de pedidos de conveniência/cinema, utilizando **HTML5, CSS3 Moderno, JavaScript ES6+** e **Firebase Firestore**.

## 🚀 Funcionalidades

- **Tela de Autenticação Integrada**: Login com verificação por senha universal (`ilovecomidacinema`) e gravação do nome de usuário.
- **Cardápio Inteligente**:
  - Atualização automática de estoque no banco de dados após cada compra.
  - Bloqueio e indicação de produtos "Esgotados".
  - Suporte a itens ilimitados do tipo "Tigela".
  - Inicialização/Povoamento automático do banco de dados na primeira execução.
- **Filtros e Buscas**: Pesquisa instantânea em tempo real e categorias organizadas.
- **Carrinho Lateral (Drawer)**: Gerenciamento rápido de quantidades antes do envio.
- **Painel da Cozinha (`pedidos-para-fazer.html`)**:
  - Atualização instantânea sem recarregar a página (utilizando `onSnapshot` do Firestore).
  - Alteração de status com marcadores visuais coloridos (🟡 Pendente, 🔵 Em preparo, 🟢 Concluído, 🔴 Cancelado).
  - Exclusão e alteração remota de pedidos.
- **Design Moderno**: Interface em *Glassmorphism*, suporte a Tema Claro/Escuro (*Dark/Light Mode*), animações fluidas e notificações Toast.

---

## 🛠️ Tecnologias Utilizadas

- **Frontend**: HTML5, CSS3 (CSS Variables, Flexbox, Grid), JavaScript (Vanilla ES6+).
- **Backend / Database**: Firebase Firestore (v10 Compat).
- **Hospedagem**: GitHub Pages.

---

## ⚙️ Configuração do Firebase

1. Acesse o [Firebase Console](https://console.firebase.google.com/).
2. Crie um novo projeto com o nome desejado.
3. Ative o **Firestore Database** em modo de teste ou configure as regras de segurança para permitir leitura e escrita nas coleções `produtos` e `pedidos`.
4. Copie as credenciais da aplicação Web no Firebase Console e cole no arquivo `firebase.js`.

---

## 📝 Como Alterar as Configurações

### Como alterar a senha de acesso:
No arquivo `app.js`, altere a linha 4:
```javascript
const REQUIRED_PASSWORD = "sua_nova_senha_aqui";
