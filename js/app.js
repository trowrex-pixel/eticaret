// ============================================================
// ETİCARET UYGULAMA MANTIĞI
// ============================================================

const STORAGE_KEY = "bana_guzel_eticaret_cart";

// Sepet durumu (localStorage'dan yüklenir)
let cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// Sepeti kaydet
function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  updateCartCount();
  dispatchCartEvent();
}

// Sepet event'i (diğer sayfalar için)
function dispatchCartEvent() {
  window.dispatchEvent(new CustomEvent("cartChanged", { detail: { cart } }));
}

// Sepete ürün ekle
function addToCart(productId, qty = 1) {
  const product = window.products.find(p => p.id === productId);
  if (!product) return;
  if (!product.inStock) {
    showToast("Ürün stokta yok.", "error");
    return;
  }
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty });
  }
  saveCart();
  showToast(`${product.name} sepete eklendi.`, "success");
}

// Sepetten kaldır
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
}

// Miktar güncelle
function updateQty(productId, qty) {
  if (qty < 1) { removeFromCart(productId); return; }
  const item = cart.find(i => i.id === productId);
  if (item) item.qty = qty;
  saveCart();
}

// Sepet öğesini ürün nesnesiyle birlikte getir
function getCartItems() {
  return cart.map(item => {
    const p = window.products.find(p => p.id === item.id);
    return p ? { ...p, qty: item.qty } : null;
  }).filter(Boolean);
}

// Sepet toplamı
function getCartTotal() {
  return getCartItems().reduce((sum, item) => sum + item.price * item.qty, 0);
}

// Sepet toplam ürün adedi
function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

// Sepet adet göstergesini güncelle
function updateCartCount() {
  const count = getCartCount();
  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? "flex" : "none";
  });
}

// Bildirim (toast)
function showToast(message, type = "success") {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.className = "toast " + (type === "error" ? "error" : "success");
  toast.innerHTML = `<span>${message}</span>`;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// Ürün kartı HTML'i
function renderProductCard(p) {
  const discount = p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : null;
  const stars = "★★★★☆".slice(5 - Math.round(p.rating));
  return `
    <article class="product-card">
      <div class="product-image-wrap">
        ${discount ? `<span class="product-badge badge-danger">-${discount}%</span>` : ""}
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <div class="product-actions">
          <button class="btn-quick" title="Hızlı bakış"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="6" x2="12" y2="12"></line><line x1="12" y1="12" x2="12.01" y2="12"></line></svg></button>
          <button class="btn-add" onclick="appAddToCart(${p.id})">Sepete Ekle</button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-tags">${(p.tags || []).slice(0,2).map(t => `<span class="product-tag">${t}</span>`).join("")}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          <span class="stars">${stars}</span>
          <span class="rating-text">${p.rating} (${p.reviews})</span>
        </div>
        <div class="product-price">
          <span class="current-price">${formatPrice(p.price)}</span>
          ${p.oldPrice ? `<span class="old-price">${formatPrice(p.oldPrice)}</span>` : ""}
          ${discount ? `<span class="discount-pill">%${discount} indirim</span>` : ""}
        </div>
      </div>
    </article>
  `;
}

// Global wrapper'lar (HTML onclick için)
window.appAddToCart = (id) => addToCart(id);
window.appRemoveFromCart = (id) => removeFromCart(id);

// Ürün listesini render et (ana sayfa ürünler + products sayfası)
function renderProducts(containerId, list, emptyMsg = "Ürün bulunamadı.") {
  const container = document.getElementById(containerId);
  if (!container) return;
  if (!list || list.length === 0) {
    container.innerHTML = `<div class="text-center" style="padding:40px; color:var(--gray-500);">${emptyMsg}</div>`;
    return;
  }
  container.innerHTML = list.map(renderProductCard).join("");
}

// Sayfa ortak başlatma (sepet sayacı + mobil menü)
function initCommon() {
  updateCartCount();
  const btn = document.querySelector(".mobile-menu-btn");
  const nav = document.querySelector(".mobile-nav");
  const close = document.querySelector(".mobile-nav .close-btn");
  if (btn && nav) {
    btn.addEventListener("click", () => nav.classList.add("open"));
    if (close) close.addEventListener("click", () => nav.classList.remove("open"));
    nav.addEventListener("click", (e) => { if (e.target === nav) nav.classList.remove("open"); });
  }
}

// Sayfa yüklendiğinde ortak başlatmayı çalıştır
window.renderProductCard = renderProductCard;
document.addEventListener("DOMContentLoaded", initCommon);

window.appUpdateQty = (id, qty) => updateQty(id, qty);
