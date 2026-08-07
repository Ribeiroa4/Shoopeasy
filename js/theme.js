// =======================================
// ShopEasy - Tema e Personalização de Cores
// =======================================

document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme-toggle");
  const colorPicker = document.getElementById("color-picker");
  const root = document.documentElement;

  const savedTheme = localStorage.getItem("theme") || "light";
  const savedColor = localStorage.getItem("primaryColor") || "#007BFF";

  applyTheme(savedTheme);
  applyColor(savedColor);
  colorPicker.value = savedColor;

  themeToggle.addEventListener("click", () => {
    const currentTheme = localStorage.getItem("theme") || "light";
    const newTheme = currentTheme === "light" ? "dark" : "light";
    localStorage.setItem("theme", newTheme);
    applyTheme(newTheme);
  });

  colorPicker.addEventListener("input", (e) => {
    const color = e.target.value;
    localStorage.setItem("primaryColor", color);
    applyColor(color);
  });

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-mode", isDark);
    themeToggle.textContent = isDark ? "☀️" : "🌙";
    themeToggle.setAttribute("aria-label", isDark ? "Ativar tema claro" : "Ativar tema escuro");
  }

  function applyColor(color) {
    const rgb = hexToRgb(color);
    root.style.setProperty("--primary-color", color);
    root.style.setProperty("--primary-rgb", `${rgb.r}, ${rgb.g}, ${rgb.b}`);
    updateColorElements(color);
  }

  function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) }
      : { r: 0, g: 123, b: 255 };
  }

  function updateColorElements(color) {
    let style = document.getElementById("dynamic-colors");
    if (!style) {
      style = document.createElement("style");
      style.id = "dynamic-colors";
      document.head.appendChild(style);
    }

    const darker = darkenColor(color, 20);

    style.textContent = `
      :root { --primary-color: ${color}; }
      .logo { color: ${color}; }
      .nav-link:hover { color: ${color}; }
      .btn-search { background: ${color}; }
      .btn-search:hover { background: ${darker}; }
      .product-card button:not(.fav-btn) { background: ${color}; }
      .product-card button:not(.fav-btn):hover { background: ${darker}; }
      .product-card strong { color: ${color}; }
      .btn-add-cart { background: ${color}; }
      .btn-add-cart:hover { background: ${darker}; }
      .btn-checkout { background: ${color}; }
      .btn-checkout:hover { background: ${darker}; }
      .btn-submit { background: ${color}; }
      .btn-submit:hover { background: ${darker}; }
      .summary-row.total { border-top-color: ${color}; color: ${color}; }
      .cart-item-price { color: ${color}; }
      .product-price { color: ${color}; }
      .tab-btn.active { color: ${color}; border-bottom-color: ${color}; }
      .breadcrumb a { color: ${color}; }
      a.link-btn { color: ${color}; }
      #toast, .toast { background: ${color}; }
    `;
  }

  function darkenColor(color, percent) {
    const rgb = hexToRgb(color);
    const factor = 1 - percent / 100;
    const r = Math.round(rgb.r * factor);
    const g = Math.round(rgb.g * factor);
    const b = Math.round(rgb.b * factor);
    return `rgb(${r}, ${g}, ${b})`;
  }
});
