// ==========================================================================
// CONFIGURAÇÕES, DADOS INICIAIS E ESTADO DA APLICAÇÃO
// ==========================================================================
const REQUIRED_PASSWORD = "ilovecomidacinema";

const INITIAL_PRODUCTS = [
  { id: "melao", nome: "Melão", categoria: "Frutas", quantidade: 8, tipo: "normal", imagem: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=80" },
  { id: "laranja", nome: "Laranja", categoria: "Frutas", quantidade: 3, tipo: "normal", imagem: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=400&q=80" },
  { id: "manga", nome: "Manga", categoria: "Frutas", quantidade: 2, tipo: "normal", imagem: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=400&q=80" },
  { id: "banana", nome: "Banana", categoria: "Frutas", quantidade: 9, tipo: "normal", imagem: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=80" },
  { id: "bandeja-biscoitos", nome: "Bandeja de biscoitos", categoria: "Especial", quantidade: 1, tipo: "normal", imagem: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=400&q=80" },
  { id: "fatica-bolo", nome: "Fatia de bolo (Chocolate)", categoria: "Sobremesas", quantidade: 10, tipo: "normal", imagem: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&q=80" },
  { id: "molho-barbecue", nome: "Molho Barbecue", categoria: "Molhos", quantidade: 1, tipo: "normal", imagem: "https://images.unsplash.com/photo-1528751004877-522230575a7f?auto=format&fit=crop&w=400&q=80" },
  { id: "polvilho-tigela", nome: "Polvilho", categoria: "Biscoitos", quantidade: "Tigela", tipo: "ilimitado", imagem: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=400&q=80" },
  { id: "oreo-tigela", nome: "Oreo", categoria: "Biscoitos", quantidade: "Tigela", tipo: "ilimitado", imagem: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=400&q=80" },
  { id: "bauducco-tigela", nome: "Bauducco", categoria: "Biscoitos", quantidade: "Tigela", tipo: "ilimitado", imagem: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=400&q=80" }
];

let state = {
  currentUser: localStorage.getItem("cinema_user") || null,
  cart: {}, // { idProduto: quantidade }
  products: [],
  selectedCategory: "Todos",
  searchTerm: "",
  selectedOrderStatus: "Todos"
};

// ==========================================================================
// INICIALIZAÇÃO DA APLICAÇÃO
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initClock();
  setupAuth();
  
  // Verifica em qual página o usuário se encontra
  if (document.getElementById("products-container")) {
    initCatalogPage();
  } else if (document.getElementById("orders-container")) {
    initOrdersPage();
  }
});

// Helper para Toast Notifications
function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  
  const toast = document.createElement("div");
  toast.className = `toast glass`;
  
  const bgColors = {
    success: "var(--success)",
    error: "var(--danger)",
    warning: "var(--warning)",
    info: "var(--accent)"
  };
  
  toast.style.backgroundColor = bgColors[type] || bgColors.info;
  toast.innerHTML = `<i class="fa-solid fa-circle-info"></i> ${message}`;
  
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

// Tema Claro / Escuro
function initTheme() {
  const savedTheme = localStorage.getItem("cinema_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  const btn = document.getElementById("theme-toggle");
  if (btn) {
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("cinema_theme", next);
      updateThemeIcon(next);
    });
  }
}

function updateThemeIcon(theme) {
  const btn = document.getElementById("theme-toggle");
  if (btn) btn.innerHTML = theme === "dark" ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}

// Data e Hora em Tempo Real
function initClock() {
  const clockEl = document.getElementById("current-time");
  if (!clockEl) return;
  const update = () => {
    const now = new Date();
    clockEl.textContent = now.toLocaleDateString("pt-BR") + " " + now.toLocaleTimeString("pt-BR");
  };
  update();
  setInterval(update, 1000);
}

// Autenticação Personalizada
function setupAuth() {
  const modal = document.getElementById("login-modal");
  const form = document.getElementById("login-form");
  const userDisplay = document.getElementById("user-display-name");
  const logoutBtn = document.getElementById("logout-btn");

  if (state.currentUser) {
    if (modal) modal.classList.remove("active");
    if (userDisplay) userDisplay.textContent = `Olá, ${state.currentUser}`;
  } else {
    if (modal) modal.classList.add("active");
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("login-name").value.trim();
      const pass = document.getElementById("login-pass").value;

      if (pass !== REQUIRED_PASSWORD) {
        showToast("Senha incorreta!", "error");
        return;
      }

      state.currentUser = name;
      localStorage.setItem("cinema_user", name);
      if (modal) modal.classList.remove("active");
      if (userDisplay) userDisplay.textContent = `Olá, ${name}`;
      showToast(`Bem-vindo, ${name}!`, "success");
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("cinema_user");
      state.currentUser = null;
      window.location.reload();
    });
  }
}

// ==========================================================================
// PÁGINA DO CARDÁPIO (INDEX.HTML)
// ==========================================================================
function initCatalogPage() {
  renderSkeletons();
  setupFirebaseProductsListener();
  setupCartEvents();
  setupFilterEvents();
}

// Renderiza carregadores visuais enquanto busca no Firebase
function renderSkeletons() {
  const container = document.getElementById("products-container");
  container.innerHTML = Array(6).fill(0).map(() => `
    <div class="glass-card product-card">
      <div class="skeleton" style="height: 160px; margin-bottom: 12px;"></div>
      <div class="skeleton" style="height: 20px; width: 70%; margin-bottom: 8px;"></div>
      <div class="skeleton" style="height: 15px; width: 40%; margin-bottom: 12px;"></div>
      <div class="skeleton" style="height: 36px;"></div>
    </div>
  `).join('');
}

// Escuta atualizações no estoque do Firestore em tempo real
function setupFirebaseProductsListener() {
  db.collection("produtos").onSnapshot(async (snapshot) => {
    if (snapshot.empty) {
      // Povoamento automático inicial se a coleção estiver vazia
      await seedInitialProducts();
      return;
    }

    state.products = [];
    snapshot.forEach((doc) => {
      state.products.push({ id: doc.id, ...doc.data() });
    });

    renderProducts();
  }, (error) => {
    console.error("Erro no Firestore:", error);
    showToast("Erro ao sincronizar estoque.", "error");
  });
}

// Popula o banco na primeira execução
async function seedInitialProducts() {
  const batch = db.batch();
  INITIAL_PRODUCTS.forEach((prod) => {
    const docRef = db.collection("produtos").doc(prod.id);
    batch.set(docRef, prod);
  });
  await batch.commit();
  showToast("Banco de dados inicializado com sucesso!", "success");
}

// Renderiza a lista de produtos com filtros e buscas
function renderProducts() {
  const container = document.getElementById("products-container");
  const filtered = state.products.filter(p => {
    const matchCategory = state.selectedCategory === "Todos" || p.categoria === state.selectedCategory;
    const matchSearch = p.nome.toLowerCase().includes(state.searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">Nenhum produto encontrado.</p>`;
    return;
  }

  container.innerHTML = filtered.map(p => {
    const isUnlimited = p.tipo === "ilimitado";
    const isOut = !isUnlimited && p.quantidade <= 0;
    
    let stockLabel = isUnlimited 
      ? `<span class="stock-badge unlimited"><i class="fa-solid fa-infinity"></i> Tigela</span>`
      : (isOut 
          ? `<span class="stock-badge out"><i class="fa-solid fa-circle-xmark"></i> Esgotado</span>`
          : `<span class="stock-badge available"><i class="fa-solid fa-boxes-stacked"></i> Estoque: ${p.quantidade}</span>`);

    return `
      <div class="glass-card product-card">
        <img src="${p.imagem}" alt="${p.nome}" class="product-img">
        <div class="product-info">
          <span class="product-category">${p.categoria}</span>
          <h3>${p.nome}</h3>
          ${stockLabel}
        </div>
        <div class="card-actions">
          <div class="qty-control">
            <button class="qty-btn" onclick="updateCardQty('${p.id}', -1)" ${isOut ? 'disabled' : ''}>-</button>
            <input type="text" id="qty-${p.id}" class="qty-input" value="1" readonly>
            <button class="qty-btn" onclick="updateCardQty('${p.id}', 1)" ${isOut ? 'disabled' : ''}>+</button>
          </div>
          <button class="btn btn-primary" onclick="addToCart('${p.id}')" ${isOut ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>
            ${isOut ? 'Esgotado' : '<i class="fa-solid fa-plus"></i> Adicionar'}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// Controles de quantidade na interface
window.updateCardQty = function(id, delta) {
  const input = document.getElementById(`qty-${id}`);
  if (!input) return;
  let val = parseInt(input.value) + delta;
  if (val < 1) val = 1;
  input.value = val;
};

// Gerenciamento do Carrinho
window.addToCart = function(id) {
  const prod = state.products.find(p => p.id === id);
  if (!prod) return;

  const qtyInput = document.getElementById(`qty-${id}`);
  const qtyToAdd = parseInt(qtyInput.value) || 1;
  const currentInCart = state.cart[id] || 0;

  if (prod.tipo !== "ilimitado" && (currentInCart + qtyToAdd) > prod.quantidade) {
    showToast(`Estoque insuficiente! Disponível: ${prod.quantidade}`, "warning");
    return;
  }

  state.cart[id] = currentInCart + qtyToAdd;
  updateCartUI();
  showToast(`${prod.nome} adicionado ao carrinho!`, "success");
};

function setupCartEvents() {
  const drawer = document.getElementById("cart-drawer");
  document.getElementById("cart-toggle").addEventListener("click", () => drawer.classList.add("open"));
  document.getElementById("close-cart").addEventListener("click", () => drawer.classList.remove("open"));
  document.getElementById("submit-order-btn").addEventListener("click", submitOrder);
}

function updateCartUI() {
  const cartItemsContainer = document.getElementById("cart-items");
  const cartCountEl = document.getElementById("cart-count");
  const cartTotalQtyEl = document.getElementById("cart-total-qty");

  let totalQty = 0;
  cartItemsContainer.innerHTML = "";

  Object.entries(state.cart).forEach(([id, qty]) => {
    const prod = state.products.find(p => p.id === id);
    if (!prod) return;

    totalQty += qty;
    const itemEl = document.createElement("div");
    itemEl.className = "cart-item";
    itemEl.innerHTML = `
      <div>
        <strong>${prod.nome}</strong>
        <div style="font-size:0.8rem; color:var(--text-muted);">Qtd: ${qty}</div>
      </div>
      <button class="btn btn-danger" style="padding:4px 8px;" onclick="removeFromCart('${id}')">
        <i class="fa-solid fa-trash"></i>
      </button>
    `;
    cartItemsContainer.appendChild(itemEl);
  });

  cartCountEl.textContent = totalQty;
  cartTotalQtyEl.textContent = totalQty;
}

window.removeFromCart = function(id) {
  delete state.cart[id];
  updateCartUI();
  showToast("Item removido do carrinho", "info");
};

// Finalizar e Enviar Pedido para o Firestore com Atualização de Estoque
async function submitOrder() {
  if (!state.currentUser) {
    showToast("Por favor, faça login para pedir.", "warning");
    return;
  }

  const itemKeys = Object.keys(state.cart);
  if (itemKeys.length === 0) {
    showToast("Seu carrinho está vazio!", "warning");
    return;
  }

  if (!confirm("Deseja confirmar e enviar o pedido?")) return;

  try {
    const now = new Date();
    const orderItems = itemKeys.map(id => {
      const prod = state.products.find(p => p.id === id);
      return {
        id: prod.id,
        nome: prod.nome,
        quantidade: state.cart[id],
        tipo: prod.tipo
      };
    });

    // 1. Gravar Pedido no Firestore
    await db.collection("pedidos").add({
      usuario: state.currentUser,
      data: now.toLocaleDateString("pt-BR"),
      hora: now.toLocaleTimeString("pt-BR"),
      timestamp: firebase.firestore.FieldValue.serverTimestamp(),
      produtos: orderItems,
      status: "Pendente"
    });

    // 2. Decrementar Estoque dos Produtos Limitados no Firestore
    const batch = db.batch();
    orderItems.forEach(item => {
      if (item.tipo !== "ilimitado") {
        const prodRef = db.collection("produtos").doc(item.id);
        batch.update(prodRef, {
          quantidade: firebase.firestore.FieldValue.increment(-item.quantidade)
        });
      }
    });
    await batch.commit();

    // Limpa estado do carrinho
    state.cart = {};
    updateCartUI();
    document.getElementById("cart-drawer").classList.remove("open");
    showToast("Pedido enviado com sucesso!", "success");

  } catch (error) {
    console.error("Erro ao enviar pedido:", error);
    showToast("Erro ao processar o pedido.", "error");
  }
}

// Filtros e Pesquisa
function setupFilterEvents() {
  document.getElementById("search-input").addEventListener("input", (e) => {
    state.searchTerm = e.target.value;
    renderProducts();
  });

  const categoryPills = document.querySelectorAll("#category-filters .pill");
  categoryPills.forEach(pill => {
    pill.addEventListener("click", () => {
      categoryPills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      state.selectedCategory = pill.getAttribute("data-cat");
      renderProducts();
    });
  });
}

// ==========================================================================
// PÁGINA DE PEDIDOS / COZINHA (PEDIDOS-PARA-FAZER.HTML)
// ==========================================================================
function initOrdersPage() {
  setupOrderStatusFilters();
  
  // Escuta instantânea de todos os pedidos no banco
  db.collection("pedidos").orderBy("timestamp", "desc").onSnapshot((snapshot) => {
    const container = document.getElementById("orders-container");
    if (snapshot.empty) {
      container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">Nenhum pedido realizado até o momento.</p>`;
      return;
    }

    const orders = [];
    snapshot.forEach(doc => orders.push({ id: doc.id, ...doc.data() }));

    renderOrders(orders);
  }, (error) => {
    console.error("Erro ao carregar pedidos:", error);
    showToast("Erro na sincronização de pedidos.", "error");
  });
}

function setupOrderStatusFilters() {
  const pills = document.querySelectorAll("#order-status-filters .pill");
  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      pills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      state.selectedOrderStatus = pill.getAttribute("data-status");
      
      // Recarrega lista re-filtrando dados locais
      initOrdersPage();
    });
  });
}

function renderOrders(orders) {
  const container = document.getElementById("orders-container");
  
  const filtered = orders.filter(o => {
    return state.selectedOrderStatus === "Todos" || o.status === state.selectedOrderStatus;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">Nenhum pedido com status "${state.selectedOrderStatus}".</p>`;
    return;
  }

  container.innerHTML = filtered.map(order => `
    <div class="glass-card" style="padding: 20px; display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
          <div>
            <h3 style="font-size: 1.2rem;"><i class="fa-solid fa-user"></i> ${order.usuario}</h3>
            <span style="font-size: 0.8rem; color: var(--text-muted);">${order.data} às ${order.hora}</span>
          </div>
          <span class="status-badge status-${order.status.replace(" ", "")}">${order.status}</span>
        </div>

        <div style="margin: 15px 0; border-top: 1px solid var(--glass-border); padding-top: 10px;">
          <h4 style="font-size: 0.9rem; margin-bottom: 8px; color: var(--text-muted);">Itens Solicitados:</h4>
          <ul style="list-style: none; padding-left: 0;">
            ${order.produtos.map(p => `
              <li style="display: flex; justify-content: space-between; margin-bottom: 4px; font-size: 0.95rem;">
                <span>${p.nome}</span>
                <strong>x${p.quantidade}</strong>
              </li>
            `).join('')}
          </ul>
        </div>
      </div>

      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 15px; border-top: 1px solid var(--glass-border); padding-top: 12px;">
        <button class="btn btn-outline" style="font-size: 0.8rem;" onclick="updateOrderStatus('${order.id}', 'Em preparo')">🔵 Preparar</button>
        <button class="btn btn-outline" style="font-size: 0.8rem; color: var(--success); border-color: var(--success);" onclick="updateOrderStatus('${order.id}', 'Concluído')">🟢 Concluir</button>
        <button class="btn btn-outline" style="font-size: 0.8rem; color: var(--danger); border-color: var(--danger);" onclick="updateOrderStatus('${order.id}', 'Cancelado')">🔴 Cancelar</button>
        <button class="btn btn-danger" style="font-size: 0.8rem; margin-left: auto;" onclick="deleteOrder('${order.id}')"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>
  `).join('');
}

// Alterar Status do Pedido
window.updateOrderStatus = async function(orderId, newStatus) {
  try {
    await db.collection("pedidos").doc(orderId).update({ status: newStatus });
    showToast(`Status atualizado para: ${newStatus}`, "info");
  } catch (error) {
    console.error("Erro ao atualizar status:", error);
    showToast("Erro ao alterar status.", "error");
  }
};

// Excluir Pedido com Confirmação
window.deleteOrder = async function(orderId) {
  if (!confirm("Tem certeza de que deseja excluir este pedido definitivamente?")) return;
  try {
    await db.collection("pedidos").doc(orderId).delete();
    showToast("Pedido excluído!", "success");
  } catch (error) {
    console.error("Erro ao excluir pedido:", error);
    showToast("Erro ao excluir o pedido.", "error");
  }
};
