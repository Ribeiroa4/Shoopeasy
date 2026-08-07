// =======================================
// ShopEasy - Página Inicial (listagem de produtos)
// =======================================

document.addEventListener("DOMContentLoaded", () => {
  const productGrid = document.getElementById("products-grid");
  const searchInput = document.getElementById("search");
  const categoryFilter = document.getElementById("category-filter");

  // ========================
  // RENDERIZAÇÃO
  // ========================
  function renderProducts(list) {
    productGrid.innerHTML = "";

    if (list.length === 0) {
      productGrid.innerHTML = `<p class="loading">Nenhum produto encontrado 😕</p>`;
      return;
    }

    const favorites = getFavorites();

    list.forEach(prod => {
      const isFavorite = favorites.includes(prod.id);
      const card = document.createElement("div");
      card.classList.add("product-card");
      card.innerHTML = `
        <img src="${prod.image}" alt="Capa do livro ${prod.title}" loading="lazy">
        <h3>${prod.title}</h3>
        <p>${prod.category}</p>
        <strong>${formatPrice(prod.price)}</strong>
        <div class="rating" aria-label="Avaliação: ${prod.rating} de 5 estrelas">${renderStars(prod.rating)}</div>
        <div class="actions">
          <button type="button" class="btn-secondary" data-id="${prod.id}">👁️ Ver Detalhes</button>
          <button type="button" class="fav-btn ${isFavorite ? "active" : ""}" data-id="${prod.id}" aria-pressed="${isFavorite}" aria-label="${isFavorite ? "Remover dos" : "Adicionar aos"} favoritos">
            ${isFavorite ? "❤️" : "🤍"}
          </button>
        </div>
      `;
      productGrid.appendChild(card);
    });

    addCardEvents();
  }

  // ========================
  // EVENTOS DOS CARDS
  // ========================
  function addCardEvents() {
    productGrid.querySelectorAll(".btn-secondary").forEach(btn => {
      btn.addEventListener("click", () => {
        window.location.href = `produto.html?id=${btn.dataset.id}`;
      });
    });

    productGrid.querySelectorAll(".fav-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id, 10);
        const nowFavorite = toggleFavorite(id);
        btn.textContent = nowFavorite ? "❤️" : "🤍";
        btn.classList.toggle("active", nowFavorite);
        btn.setAttribute("aria-pressed", nowFavorite);
        btn.setAttribute("aria-label", `${nowFavorite ? "Remover dos" : "Adicionar aos"} favoritos`);
        showToast(nowFavorite ? "❤️ Adicionado aos favoritos!" : "💔 Removido dos favoritos");
      });
    });
  }

  // ========================
  // FILTROS E BUSCA
  // ========================
  function filterProducts() {
    const text = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const filtered = PRODUCTS.filter(p =>
      p.title.toLowerCase().includes(text) &&
      (category === "" || p.category === category)
    );
    renderProducts(filtered);
  }

  searchInput.addEventListener("input", filterProducts);
  categoryFilter.addEventListener("change", filterProducts);

  // ========================
  // INICIALIZAÇÃO
  // ========================
  updateCartBadge();
  updateHeaderAuth();
  renderProducts(PRODUCTS);
});
