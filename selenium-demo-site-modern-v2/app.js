// Modernized JS while keeping test semantics stable
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

// Demo data
const DEMO_USER = { email: "test@example.com", password: "123456", name: "Tester" };

const products = [
  { id: 1, name: "Áo thun basic", price: 99000, category: "ao", sale: true, desc: "Áo thun cotton 100%, thoáng mát." },
  { id: 2, name: "Quần jeans xanh", price: 299000, category: "quan", sale: false, desc: "Jeans co giãn nhẹ, form slim." },
  { id: 3, name: "Áo sơ mi trắng", price: 199000, category: "ao", sale: false, desc: "Sơ mi trắng lịch sự, dễ phối." },
  { id: 4, name: "Thắt lưng da", price: 159000, category: "phukien", sale: true, desc: "Phụ kiện da bền bỉ, khoá kim." },
  { id: 5, name: "Áo hoodie nỉ", price: 249000, category: "ao", sale: false, desc: "Hoodie ấm, phù hợp thời tiết mát." },
  { id: 6, name: "Quần short kaki", price: 149000, category: "quan", sale: true, desc: "Short kaki thoải mái, đi chơi." }
];

let cartCount = 0;
let currentProduct = null;
let isLoggedIn = false;

function formatVND(n) {
  return "₫" + n.toLocaleString("vi-VN");
}

function setPage(id) {
  $$(".page").forEach(p => p.classList.remove("active"));
  const el = $(id.includes("#")? id : "#" + id);
  if (el) el.classList.add("active");
  // update nav active state (for visual only, not used by tests)
  $$(".nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === id));
}

function renderHome() {
  const grid = $("#home-products");
  grid.innerHTML = "";
  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="thumb"></div>
      <h3>${p.name}</h3>
      <div class="price">${formatVND(p.price)} ${p.sale? "<small>(sale)</small>": ""}</div>
      <button class="btn btn-ghost" data-test="view-${p.id}" data-id="${p.id}">Xem chi tiết</button>
    `;
    card.querySelector("button").addEventListener("click", () => openProduct(p.id));
    grid.appendChild(card);
  });
  // update hero stat:
  const statEl = $("[data-test='stat-products']");
  if (statEl) statEl.textContent = products.length;
}

function search() {
  const q = $("#q").value.trim().toLowerCase();
  const cat = $("#filter-category").value;
  const maxPrice = parseInt($("#filter-price").value || "0", 10);
  const onlySale = $("#filter-sale").checked;

  let results = products.filter(p => p.name.toLowerCase().includes(q));
  if (cat) results = results.filter(p => p.category === cat);
  if (maxPrice > 0) results = results.filter(p => p.price <= maxPrice);
  if (onlySale) results = results.filter(p => p.sale);

  $("[data-test='results-count']").textContent = results.length;
  const grid = $("#results");
  grid.innerHTML = "";
  results.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="thumb"></div>
      <h3>${p.name}</h3>
      <div class="price">${formatVND(p.price)}</div>
      <button class="btn btn-primary" data-test="result-${p.id}" data-id="${p.id}">Mua / Chi tiết</button>
    `;
    card.querySelector("button").addEventListener("click", () => openProduct(p.id));
    grid.appendChild(card);
  });
}

function openProduct(id) {
  currentProduct = products.find(x => x.id === id);
  if (!currentProduct) return;
  $("[data-test='product-name']").textContent = currentProduct.name;
  $("[data-test='product-price']").textContent = formatVND(currentProduct.price);
  $("[data-test='product-description']").textContent = currentProduct.desc;
  location.hash = "product";
  setPage("#product");
}

function updateCart() {
  $("[data-test='cart-count']").textContent = cartCount;
  $("[data-test='cart-items']").textContent = cartCount;
}

function initLogin() {
  $("#login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#login-email").value.trim();
    const password = $("#login-password").value;
    const err = $("#login-error");
    if (email === DEMO_USER.email && password === DEMO_USER.password) {
      isLoggedIn = true;
      err.hidden = true;
      const banner = $("[data-test='welcome-banner']");
      if (banner) {
        banner.textContent = `Xin chào, ${DEMO_USER.name}!`;
        banner.hidden = false;
      }
      location.hash = "home";
      setPage("#home");
    } else {
      isLoggedIn = false;
      err.hidden = false;
    }
  });
}

function initRegister() {
  $("#register-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const fullname = fd.get("fullname")?.toString().trim() ?? "";
    const email = fd.get("email")?.toString().trim() ?? "";
    const phone = fd.get("phone")?.toString().trim() ?? "";
    const password = fd.get("password")?.toString() ?? "";
    const gender = fd.get("gender")?.toString() ?? "";
    const tos = fd.get("tos") ? true : false;

    const err = $("#reg-error");
    const ok = $("#reg-success");
    err.hidden = true; ok.hidden = true;

    if (!fullname || !email || !phone || !password) {
      err.textContent = "Vui lòng điền đầy đủ thông tin.";
      err.hidden = false;
      return;
    }
    if (!tos) {
      err.textContent = "Bạn phải đồng ý điều khoản.";
      err.hidden = false;
      return;
    }
    if (email.toLowerCase() === DEMO_USER.email.toLowerCase()) {
      err.textContent = "Email đã tồn tại.";
      err.hidden = false;
      return;
    }
    ok.hidden = false;
  });
}

function initSearch() {
  $("#btn-search").addEventListener("click", search);
  $("#q").addEventListener("keydown", (e) => {
    if (e.key === "Enter") search();
  });
  $("#filter-category").addEventListener("change", search);
  $("#filter-price").addEventListener("input", search);
  $("#filter-sale").addEventListener("change", search);
}

function initLinks() {
  $$(".plink").forEach(a => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href").replace("#","");
      const title = a.textContent.trim();
      $("[data-test='link-dest-title']").textContent = title;
      $("[data-test='link-dest']").textContent = `Bạn vừa mở liên kết tới ${title} (mã: ${id}).`;
    });
  });
}

function initCheckout() {
  $("#btn-add-cart").addEventListener("click", () => {
    cartCount += 1;
    updateCart();
  });
  $("#btn-pay").addEventListener("click", () => {
    $("#pay-result").hidden = false;
  });
}

function handleHashChange() {
  const h = (location.hash || "#home").toLowerCase();
  setPage(h);
}

function initNav() {
  window.addEventListener("hashchange", handleHashChange);
  handleHashChange();
}

function initTheme() {
  const root = document.documentElement;
  const key = "selenium_demo_theme";
  const saved = localStorage.getItem(key);
  if (saved) root.setAttribute("data-theme", saved);
  const btn = $("#theme-toggle");
  const setIcon = () => {
    btn.textContent = root.getAttribute("data-theme")==="light" ? "🌙" : "☀️";
  };
  setIcon();
  btn.addEventListener("click", () => {
    const cur = root.getAttribute("data-theme");
    const next = cur === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem(key, next);
    setIcon();
  });
}

function bootstrap() {
  renderHome();
  initLogin();
  initRegister();
  initSearch();
  initLinks();
  initCheckout();
  initNav();
  initTheme();
  updateCart();
  search(); // initial populate
}

document.addEventListener("DOMContentLoaded", bootstrap);
// ========== Theme toggle ==========
(() => {
  const ROOT = document.documentElement;
  const KEY = 'theme';
  const btn = document.getElementById('theme-toggle');

  const apply = (mode) => ROOT.setAttribute('data-theme', mode);
  const saved = localStorage.getItem(KEY);
  if (saved) apply(saved);

  if (btn) {
    btn.addEventListener('click', () => {
      const cur = ROOT.getAttribute('data-theme') || 'light';
      const next = cur === 'light' ? 'dark' : 'light';
      apply(next);
      localStorage.setItem(KEY, next);
      btn.textContent = next === 'light' ? '🌙' : '☀️';
    });
    // init icon
    btn.textContent = (ROOT.getAttribute('data-theme') || 'light') === 'light' ? '🌙' : '☀️';
  }
})();

// ========== Simple router by hash ==========
(() => {
  const pages = [...document.querySelectorAll('.page')];
  const activate = (id) => {
    pages.forEach(p => p.classList.toggle('active', '#' + p.id === id));
    // highlight nav
    document.querySelectorAll('.nav a[href^="#"]').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === id);
    });
    // focus first heading for a11y
    const active = document.querySelector(id);
    const h2 = active && active.querySelector('h2, h1');
    if (h2) h2.setAttribute('tabindex', '-1'), h2.focus({ preventScroll: true });
  };
  window.addEventListener('hashchange', () => activate(location.hash || '#home'));
  activate(location.hash || '#home');
})();
