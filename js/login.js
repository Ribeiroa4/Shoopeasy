// =======================================
// ShopEasy - Sistema de Login e Registro
// =======================================

document.addEventListener("DOMContentLoaded", () => {
  const forgotPasswordForm = document.getElementById("forgot-password-form");

  let users = JSON.parse(localStorage.getItem("users")) || [];

  // ========================
  // VALIDAÇÕES
  // ========================
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPassword(password) {
    // Mínimo 8 caracteres, pelo menos uma maiúscula, uma minúscula e um número
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);
  }

  function isValidName(name) {
    return name.trim().length >= 3;
  }

  function clearErrors(formId) {
    document.querySelectorAll(`#${formId} .error-message`).forEach(el => (el.textContent = ""));
  }

  function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (!errorElement) return;
    errorElement.textContent = message;
    const input = document.getElementById(elementId.replace("-error", ""));
    if (input) input.classList.add("error");
  }

  function removeError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (!errorElement) return;
    errorElement.textContent = "";
    const input = document.getElementById(elementId.replace("-error", ""));
    if (input) input.classList.remove("error");
  }

  // ========================
  // TOGGLE DE VISIBILIDADE DE SENHA
  // ========================
  document.querySelectorAll(".toggle-password").forEach(btn => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.target);
      input.type = input.type === "password" ? "text" : "password";
      btn.textContent = input.type === "password" ? "👁️" : "🙈";
    });
  });

  // ========================
  // ABAS (login / registro)
  // ========================
  document.querySelectorAll(".tab-btn[data-tab]").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab, btn));
  });

  function switchTab(tabName, btnEl) {
    document.querySelectorAll(".login-form").forEach(form => form.classList.remove("active"));
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));

    const form = document.getElementById(tabName + "-form");
    if (form) {
      form.classList.add("active");
      clearErrors(tabName + "-form");
    }
    if (btnEl) btnEl.classList.add("active");
  }

  document.getElementById("show-forgot-password")?.addEventListener("click", () => {
    document.querySelectorAll(".login-form").forEach(form => form.classList.remove("active"));
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    forgotPasswordForm.classList.add("active");
  });

  document.getElementById("back-to-login")?.addEventListener("click", () => {
    switchTab("login", document.querySelector('.tab-btn[data-tab="login"]'));
  });

  // ========================
  // LOGIN
  // ========================
  document.getElementById("login-form").addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors("login-form");

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    const rememberMe = document.getElementById("remember-me").checked;

    let hasError = false;

    if (!email) {
      showError("login-email-error", "Email é obrigatório");
      hasError = true;
    } else if (!isValidEmail(email)) {
      showError("login-email-error", "Email inválido");
      hasError = true;
    }

    if (!password) {
      showError("login-password-error", "Senha é obrigatória");
      hasError = true;
    }

    if (hasError) return;

    const user = users.find(u => u.email === email);
    if (!user) {
      showError("login-email-error", "Email não encontrado");
      return;
    }
    if (user.password !== password) {
      showError("login-password-error", "Senha incorreta");
      return;
    }

    const currentUser = { id: user.id, nome: user.nome, email: user.email };
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    if (rememberMe) localStorage.setItem("rememberMe", JSON.stringify(currentUser));

    showToast(`✅ Bem-vindo, ${user.nome}!`);
    setTimeout(() => (window.location.href = "index.html"), 1200);
  });

  // ========================
  // REGISTRO
  // ========================
  document.getElementById("registro-form").addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors("registro-form");

    const nome = document.getElementById("registro-nome").value.trim();
    const email = document.getElementById("registro-email").value.trim();
    const password = document.getElementById("registro-password").value;
    const confirmPassword = document.getElementById("registro-confirm-password").value;
    const telefone = document.getElementById("registro-telefone").value.trim();
    const termsAgree = document.getElementById("terms-agree").checked;

    let hasError = false;

    if (!nome) {
      showError("registro-nome-error", "Nome é obrigatório");
      hasError = true;
    } else if (!isValidName(nome)) {
      showError("registro-nome-error", "Nome deve ter pelo menos 3 caracteres");
      hasError = true;
    }

    if (!email) {
      showError("registro-email-error", "Email é obrigatório");
      hasError = true;
    } else if (!isValidEmail(email)) {
      showError("registro-email-error", "Email inválido");
      hasError = true;
    } else if (users.find(u => u.email === email)) {
      showError("registro-email-error", "Email já registado");
      hasError = true;
    }

    if (!password) {
      showError("registro-password-error", "Senha é obrigatória");
      hasError = true;
    } else if (!isValidPassword(password)) {
      showError("registro-password-error", "Senha fraca. Use maiúsculas, minúsculas e números");
      hasError = true;
    }

    if (!confirmPassword) {
      showError("registro-confirm-password-error", "Confirmação é obrigatória");
      hasError = true;
    } else if (password !== confirmPassword) {
      showError("registro-confirm-password-error", "Senhas não coincidem");
      hasError = true;
    }

    if (!termsAgree) {
      showToast("❌ Você deve concordar com os termos de serviço");
      hasError = true;
    }

    if (hasError) return;

    const newUser = {
      id: Date.now(),
      nome,
      email,
      password, // Nota: apenas para fins de demonstração. Em produção, nunca armazene senhas em texto puro.
      telefone,
      newsletter: document.getElementById("newsletter").checked,
      dataCriacao: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    const currentUser = { id: newUser.id, nome: newUser.nome, email: newUser.email };
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    showToast(`✅ Conta criada com sucesso! Bem-vindo, ${nome}!`);
    setTimeout(() => (window.location.href = "index.html"), 1200);
  });

  // ========================
  // RECUPERAÇÃO DE SENHA
  // ========================
  forgotPasswordForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors("forgot-password-form");

    const email = document.getElementById("forgot-email").value.trim();

    if (!email) {
      showError("forgot-email-error", "Email é obrigatório");
      return;
    }
    if (!isValidEmail(email)) {
      showError("forgot-email-error", "Email inválido");
      return;
    }

    // Não revelar se o email existe ou não (segurança)
    showToast("✅ Se o email existir, você receberá um link de recuperação");
    setTimeout(() => switchTab("login", document.querySelector('.tab-btn[data-tab="login"]')), 1200);
  });

  // ========================
  // MODAIS
  // ========================
  document.getElementById("show-terms")?.addEventListener("click", () => {
    document.getElementById("terms-modal").classList.add("active");
  });
  document.getElementById("show-privacy")?.addEventListener("click", () => {
    document.getElementById("privacy-modal").classList.add("active");
  });
  document.querySelectorAll(".modal-close").forEach(btn => {
    btn.addEventListener("click", () => btn.closest(".modal").classList.remove("active"));
  });
  window.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal")) e.target.classList.remove("active");
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal.active").forEach(m => m.classList.remove("active"));
    }
  });

  // ========================
  // VALIDAÇÃO EM TEMPO REAL
  // ========================
  document.getElementById("login-email")?.addEventListener("blur", function () {
    if (this.value && !isValidEmail(this.value)) {
      showError("login-email-error", "Email inválido");
    } else {
      removeError("login-email-error");
    }
  });

  document.getElementById("registro-email")?.addEventListener("blur", function () {
    if (this.value && !isValidEmail(this.value)) {
      showError("registro-email-error", "Email inválido");
    } else if (users.find(u => u.email === this.value)) {
      showError("registro-email-error", "Email já registado");
    } else {
      removeError("registro-email-error");
    }
  });

  document.getElementById("registro-password")?.addEventListener("blur", function () {
    if (this.value && !isValidPassword(this.value)) {
      showError("registro-password-error", "Senha fraca");
    } else {
      removeError("registro-password-error");
    }
  });

  document.getElementById("registro-confirm-password")?.addEventListener("blur", function () {
    const password = document.getElementById("registro-password").value;
    if (this.value && password !== this.value) {
      showError("registro-confirm-password-error", "Senhas não coincidem");
    } else {
      removeError("registro-confirm-password-error");
    }
  });

  // ========================
  // INICIALIZAÇÃO
  // ========================
  updateCartBadge();

  const rememberMe = JSON.parse(localStorage.getItem("rememberMe"));
  if (rememberMe && !localStorage.getItem("currentUser")) {
    localStorage.setItem("currentUser", JSON.stringify(rememberMe));
  }

  // Utilizador de teste (apenas para demonstração)
  if (users.length === 0) {
    users.push({
      id: 1,
      nome: "João Silva",
      email: "joao@example.com",
      password: "Teste123",
      telefone: "+351 91 234 5678",
      newsletter: true,
      dataCriacao: new Date().toISOString()
    });
    localStorage.setItem("users", JSON.stringify(users));
  }
});
