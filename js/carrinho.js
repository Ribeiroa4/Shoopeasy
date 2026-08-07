// =======================================
// ShopEasy - Página do Carrinho
// =======================================

document.addEventListener("DOMContentLoaded", () => {
  const cartItemsContainer = document.getElementById("cart-items");
  const subtotalElement = document.getElementById("subtotal");
  const shippingElement = document.getElementById("shipping");
  const discountElement = document.getElementById("discount");
  const discountRow = document.getElementById("discount-row");
  const totalElement = document.getElementById("total");
  const applyCouponBtn = document.getElementById("apply-coupon");
  const couponInput = document.getElementById("coupon-input");
  const checkoutBtn = document.querySelector(".btn-checkout");

  let cart = getCart();
  let appliedDiscount = 0;
  const SHIPPING_COST = 10.0;
  const COUPON_CODES = {
    DESCONTO10: 0.1,
    DESCONTO20: 0.2,
    FRETE: "free"
  };

  // ========================
  // RENDERIZAR CARRINHO
  // ========================
  function renderCart() {
    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="empty-cart">
          <h2>Carrinho Vazio 😢</h2>
          <p>Você ainda não adicionou nenhum produto ao carrinho.</p>
          <a href="index.html" class="btn-continue">Voltar às Compras</a>
        </div>
      `;
      updateCartBadge();
      updateTotals();
      return;
    }

    cart.forEach((item, index) => {
      const product = getProductById(item.id);
      if (!product) return;

      const itemTotal = product.price * item.qty;
      const cartItem = document.createElement("div");
      cartItem.classList.add("cart-item");
      cartItem.innerHTML = `
        <img src="${product.image}" alt="Capa do livro ${product.title}" class="cart-item-image">
        <div class="cart-item-details">
          <h3>${product.title}</h3>
          <p>${product.category}</p>
          <div class="cart-item-price">${formatPrice(product.price)}</div>
        </div>
        <div class="cart-item-quantity">
          <button type="button" class="qty-decrease" data-index="${index}" aria-label="Diminuir quantidade">−</button>
          <input type="number" value="${item.qty}" min="1" data-index="${index}" class="qty-input" aria-label="Quantidade de ${product.title}">
          <button type="button" class="qty-increase" data-index="${index}" aria-label="Aumentar quantidade">+</button>
        </div>
        <div style="text-align: right;">
          <div style="font-weight: 600; margin-bottom: 10px;">${formatPrice(itemTotal)}</div>
          <button type="button" class="cart-item-remove" data-index="${index}">Remover</button>
        </div>
      `;
      cartItemsContainer.appendChild(cartItem);
    });

    addCartItemEvents();
    updateCartBadge();
    updateTotals();
  }

  // ========================
  // EVENTOS DOS ITENS
  // ========================
  function addCartItemEvents() {
    cartItemsContainer.querySelectorAll(".qty-increase").forEach(btn => {
      btn.addEventListener("click", () => changeQty(parseInt(btn.dataset.index, 10), 1));
    });
    cartItemsContainer.querySelectorAll(".qty-decrease").forEach(btn => {
      btn.addEventListener("click", () => changeQty(parseInt(btn.dataset.index, 10), -1));
    });
    cartItemsContainer.querySelectorAll(".qty-input").forEach(input => {
      input.addEventListener("change", () => {
        const index = parseInt(input.dataset.index, 10);
        const qty = parseInt(input.value, 10) || 1;
        if (qty < 1) {
          removeItem(index);
          return;
        }
        cart[index].qty = qty;
        saveCart(cart);
        renderCart();
      });
    });
    cartItemsContainer.querySelectorAll(".cart-item-remove").forEach(btn => {
      btn.addEventListener("click", () => removeItem(parseInt(btn.dataset.index, 10)));
    });
  }

  function changeQty(index, delta) {
    const newQty = cart[index].qty + delta;
    if (newQty < 1) {
      removeItem(index);
      return;
    }
    cart[index].qty = newQty;
    saveCart(cart);
    renderCart();
  }

  function removeItem(index) {
    const product = getProductById(cart[index].id);
    cart.splice(index, 1);
    saveCart(cart);
    if (product) showToast(`${product.title} removido do carrinho`);
    renderCart();
  }

  // ========================
  // CÁLCULO DE TOTAIS
  // ========================
  function updateTotals() {
    let subtotal = 0;
    cart.forEach(item => {
      const product = getProductById(item.id);
      if (product) subtotal += product.price * item.qty;
    });

    let shipping = cart.length === 0 ? 0 : SHIPPING_COST;
    let discount = 0;

    if (appliedDiscount === "free") {
      shipping = 0;
    } else if (appliedDiscount > 0) {
      discount = subtotal * appliedDiscount;
    }

    const total = subtotal + shipping - discount;

    subtotalElement.textContent = formatPrice(subtotal);
    shippingElement.textContent = shipping === 0 ? "Grátis" : formatPrice(shipping);
    totalElement.textContent = formatPrice(total);

    if (discount > 0) {
      discountRow.style.display = "flex";
      discountElement.textContent = `-${formatPrice(discount)}`;
    } else {
      discountRow.style.display = "none";
    }
  }

  // ========================
  // CUPONS DE DESCONTO
  // ========================
  applyCouponBtn.addEventListener("click", () => {
    const code = couponInput.value.toUpperCase().trim();

    if (!code) {
      showToast("Por favor, insira um código de cupom");
      return;
    }

    if (COUPON_CODES[code] !== undefined) {
      appliedDiscount = COUPON_CODES[code];
      couponInput.value = "";
      couponInput.disabled = true;
      applyCouponBtn.disabled = true;
      applyCouponBtn.textContent = "✓ Cupom Aplicado";

      showToast(
        appliedDiscount === "free"
          ? "🎉 Frete grátis aplicado!"
          : `🎉 Desconto de ${(appliedDiscount * 100).toFixed(0)}% aplicado!`
      );

      updateTotals();
    } else {
      showToast("❌ Cupom inválido");
    }
  });

  // ========================
  // CHECKOUT
  // ========================
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Seu carrinho está vazio");
      return;
    }
    showToast("🎉 Redirecionando para checkout...");
    setTimeout(() => {
      alert("Funcionalidade de checkout ainda em desenvolvimento.\n\nCupons de teste: DESCONTO10, DESCONTO20, FRETE");
    }, 1000);
  });

  // ========================
  // INICIALIZAÇÃO
  // ========================
  updateHeaderAuth();
  renderCart();
});
