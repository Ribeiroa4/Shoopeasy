// =======================================
// ShopEasy - Utilitários compartilhados
// (carrinho, favoritos, notificações, formatação)
// =======================================

// ---------- Carrinho ----------
function getCart() {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function getCartCount() {
  return getCart().reduce((total, item) => total + item.qty, 0);
}

function updateCartBadge() {
  const el = document.getElementById("cart-count");
  if (el) el.textContent = getCartCount();
}

function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty });
  }
  saveCart(cart);
  updateCartBadge();
}

// ---------- Favoritos ----------
function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  } catch {
    return [];
  }
}

function saveFavorites(favorites) {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

function toggleFavorite(productId) {
  let favorites = getFavorites();
  const isFav = favorites.includes(productId);
  favorites = isFav
    ? favorites.filter(id => id !== productId)
    : [...favorites, productId];
  saveFavorites(favorites);
  return !isFav; // retorna o novo estado
}

// ---------- Formatação ----------
function formatPrice(value) {
  return `R$ ${value.toFixed(2).replace(".", ",")}`;
}

function renderStars(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    stars += i <= rating ? "⭐" : "☆";
  }
  return stars;
}

// ---------- Toast de notificação ----------
function showToast(msg) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  toast.textContent = msg;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add("visible"));
  setTimeout(() => {
    toast.classList.remove("visible");
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// ---------- Cabeçalho: login / logout ----------
function updateHeaderAuth() {
  const loginLink = document.getElementById("login-link");
  if (!loginLink) return;

  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");

  if (currentUser) {
    loginLink.textContent = `Olá, ${currentUser.nome.split(" ")[0]}`;
    loginLink.href = "javascript:void(0)";
    loginLink.onclick = (e) => {
      e.preventDefault();
      localStorage.removeItem("currentUser");
      showToast("👋 Sessão encerrada.");
      setTimeout(() => (window.location.href = "index.html"), 1200);
    };
  } else {
    loginLink.textContent = "Login";
    loginLink.href = "login.html";
    loginLink.onclick = null;
  }
}
