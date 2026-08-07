// =======================================
// ShopEasy - Página de Detalhes do Produto
// =======================================

document.addEventListener("DOMContentLoaded", () => {
  const productDetailContainer = document.getElementById("product-detail");
  const relatedProductsContainer = document.getElementById("related-products");
  const breadcrumbTitle = document.getElementById("breadcrumb-title");

  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get("id"), 10) || 1;
  const product = getProductById(productId);

  // ========================
  // RENDERIZAR DETALHES
  // ========================
  function renderProductDetail() {
    if (!product) {
      productDetailContainer.innerHTML = `
        <p>Produto não encontrado. <a href="index.html">Voltar à loja</a></p>
      `;
      return;
    }

    const isFavorite = getFavorites().includes(product.id);

    productDetailContainer.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="Capa do livro ${product.title}">
      </div>
      <div class="product-info">
        <h1>${product.title}</h1>
        <p class="product-category">${product.category}</p>
        <div class="product-rating">
          <span class="stars" aria-label="Avaliação: ${product.rating} de 5 estrelas">${renderStars(product.rating)}</span>
          <span class="reviews">(${product.reviews} avaliações)</span>
        </div>
        <div class="product-price">${formatPrice(product.price)}</div>
        <p class="product-description">${product.description}</p>

        <div class="product-specs">
          <h3>Informações do Livro</h3>
          <div class="spec-item"><span class="spec-label">Autor:</span><span class="spec-value">${product.author}</span></div>
          <div class="spec-item"><span class="spec-label">Páginas:</span><span class="spec-value">${product.pages}</span></div>
          <div class="spec-item"><span class="spec-label">Categoria:</span><span class="spec-value">${product.category}</span></div>
          <div class="spec-item"><span class="spec-label">Disponibilidade:</span><span class="spec-value">Em Estoque</span></div>
        </div>

        <div class="product-controls">
          <div class="quantity-control">
            <button type="button" id="qty-decrease" aria-label="Diminuir quantidade">−</button>
            <input type="number" id="quantity" value="1" min="1" aria-label="Quantidade">
            <button type="button" id="qty-increase" aria-label="Aumentar quantidade">+</button>
          </div>
          <button type="button" class="btn-add-cart" id="btn-add-cart">🛒 Adicionar ao Carrinho</button>
          <button type="button" class="btn-favorite ${isFavorite ? "active" : ""}" id="btn-favorite" aria-pressed="${isFavorite}" title="Adicionar aos favoritos">
            ${isFavorite ? "❤️" : "🤍"}
          </button>
        </div>

        <div class="product-tabs">
          <div class="tabs-header" role="tablist">
            <button type="button" class="tab-btn active" data-tab="descricao" role="tab">Descrição</button>
            <button type="button" class="tab-btn" data-tab="avaliacoes" role="tab">Avaliações</button>
            <button type="button" class="tab-btn" data-tab="envio" role="tab">Envio</button>
          </div>
          <div id="descricao" class="tab-content active">
            <p>${product.description}</p>
            <p>Este é um livro de qualidade superior que oferece uma leitura enriquecedora e inspiradora. Ideal para quem busca conhecimento e entretenimento.</p>
          </div>
          <div id="avaliacoes" class="tab-content">
            <p>⭐⭐⭐⭐⭐ - "Excelente livro! Recomendo muito." - João Silva</p>
            <p>⭐⭐⭐⭐ - "Muito bom, vale a pena ler." - Maria Santos</p>
            <p>⭐⭐⭐⭐⭐ - "Transformou minha vida!" - Pedro Costa</p>
          </div>
          <div id="envio" class="tab-content">
            <p><strong>Frete Grátis</strong> para compras acima de R$ 100</p>
            <p><strong>Entrega:</strong> 5-7 dias úteis</p>
            <p><strong>Devolução:</strong> 30 dias após recebimento</p>
          </div>
        </div>
      </div>
    `;

    breadcrumbTitle.textContent = product.title;
    addDetailEvents();
  }

  // ========================
  // EVENTOS DA PÁGINA DE DETALHES
  // ========================
  function addDetailEvents() {
    const qtyInput = document.getElementById("quantity");

    document.getElementById("qty-increase").addEventListener("click", () => {
      qtyInput.value = parseInt(qtyInput.value, 10) + 1;
    });

    document.getElementById("qty-decrease").addEventListener("click", () => {
      if (parseInt(qtyInput.value, 10) > 1) {
        qtyInput.value = parseInt(qtyInput.value, 10) - 1;
      }
    });

    document.getElementById("btn-add-cart").addEventListener("click", () => {
      const qty = parseInt(qtyInput.value, 10) || 1;
      addToCart(product.id, qty);
      showToast(`✅ ${product.title} adicionado ao carrinho!`);
      qtyInput.value = 1;
    });

    document.getElementById("btn-favorite").addEventListener("click", (e) => {
      const nowFavorite = toggleFavorite(product.id);
      e.currentTarget.textContent = nowFavorite ? "❤️" : "🤍";
      e.currentTarget.classList.toggle("active", nowFavorite);
      e.currentTarget.setAttribute("aria-pressed", nowFavorite);
      showToast(nowFavorite ? "❤️ Adicionado aos favoritos!" : "💔 Removido dos favoritos");
    });

    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab, btn));
    });
  }

  function switchTab(tabName, btnEl) {
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(content => content.classList.remove("active"));
    btnEl.classList.add("active");
    document.getElementById(tabName).classList.add("active");
  }

  // ========================
  // PRODUTOS RELACIONADOS
  // ========================
  function renderRelatedProducts() {
    if (!product) return;

    const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);
    const favorites = getFavorites();

    relatedProductsContainer.innerHTML = "";
    related.forEach(prod => {
      const isFav = favorites.includes(prod.id);
      const card = document.createElement("div");
      card.classList.add("product-card");
      card.innerHTML = `
        <img src="${prod.image}" alt="Capa do livro ${prod.title}" loading="lazy">
        <h3>${prod.title}</h3>
        <p>${prod.category}</p>
        <strong>${formatPrice(prod.price)}</strong>
        <div class="rating" aria-label="Avaliação: ${prod.rating} de 5 estrelas">${renderStars(prod.rating)}</div>
        <div class="actions">
          <button type="button" class="btn-secondary related-add" data-id="${prod.id}">🛒 Adicionar</button>
          <button type="button" class="fav-btn related-fav ${isFav ? "active" : ""}" data-id="${prod.id}" aria-pressed="${isFav}">
            ${isFav ? "❤️" : "🤍"}
          </button>
        </div>
      `;
      relatedProductsContainer.appendChild(card);
    });

    relatedProductsContainer.querySelectorAll(".related-add").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id, 10);
        const prod = getProductById(id);
        addToCart(id, 1);
        showToast(`✅ ${prod.title} adicionado ao carrinho!`);
      });
    });

    relatedProductsContainer.querySelectorAll(".related-fav").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id, 10);
        const nowFavorite = toggleFavorite(id);
        showToast(nowFavorite ? "❤️ Adicionado aos favoritos!" : "💔 Removido dos favoritos");
        renderRelatedProducts();
      });
    });
  }

  // ========================
  // INICIALIZAÇÃO
  // ========================
  updateCartBadge();
  updateHeaderAuth();
  renderProductDetail();
  renderRelatedProducts();
});
