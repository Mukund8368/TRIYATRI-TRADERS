/* ==========================================================================
   TRIYATRI-TRADERS - SHARED CORE ENGINE (main.js)
   API Configuration, Formatting, Toast, Cart/Wishlist Counters, Live Search
   ========================================================================== */

const APP_CONFIG = {
  STORE_NAME: 'TRIYATRI-TRADERS',
  API_BASE_URL: 'http://localhost:5000/api',
  CURRENCY: '₹',
  CART_STORAGE_KEY: 'TRIYATRI-TRADERS_cart_v1',
  WISHLIST_STORAGE_KEY: 'TRIYATRI-TRADERS_wishlist_v1',
  AUTH_TOKEN_KEY: 'TRIYATRI-TRADERS_token_v1',
  USER_KEY: 'TRIYATRI-TRADERS_user_v1',
  FALLBACK_IMAGE: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'
};

function formatCurrency(amount) {
  return `${APP_CONFIG.CURRENCY}${Number(amount || 0).toLocaleString('en-IN')}`;
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(APP_CONFIG.CART_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(APP_CONFIG.CART_STORAGE_KEY, JSON.stringify(cart));
  updateHeaderBadges();
}

function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem(APP_CONFIG.WISHLIST_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveWishlist(wishlist) {
  localStorage.setItem(APP_CONFIG.WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
  updateHeaderBadges();
}

function updateHeaderBadges() {
  const cart = getCart();
  const wishlist = getWishlist();
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.querySelectorAll('.js-cart-count').forEach(el => {
    el.textContent = totalQty;
  });
  document.querySelectorAll('.js-wishlist-count').forEach(el => {
    el.textContent = wishlist.length;
  });
}

function showToast(message, type = 'default') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-circle-check' : type === 'error' ? 'fa-circle-exclamation' : 'fa-bell'}"></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(30px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}

function handleAddToCart(productId, qty = 1) {
  const product = (window.CATALOG_PRODUCTS || []).find(p => String(p.id) === String(productId));
  if (!product) {
    showToast('Product not found.', 'error');
    return;
  }
  if (product.stock <= 0) {
    showToast('This product is currently out of stock.', 'error');
    return;
  }

  const cart = getCart();
  const existing = cart.find(item => String(item.id) === String(productId));
  if (existing) {
    if (existing.quantity + qty > product.stock) {
      showToast(`Only ${product.stock} unit(s) available in stock.`, 'error');
      return;
    }
    existing.quantity += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.fallbackImage || product.image,
      category: product.category,
      quantity: qty,
      stock: product.stock
    });
  }
  saveCart(cart);
  showToast(`Added "${product.name}" to cart.`, 'success');
}

function handleToggleWishlist(productId, btnEl) {
  const wishlist = getWishlist();
  const idx = wishlist.indexOf(Number(productId));
  if (idx > -1) {
    wishlist.splice(idx, 1);
    if (btnEl) btnEl.classList.remove('active');
    showToast('Removed from wishlist.');
  } else {
    wishlist.push(Number(productId));
    if (btnEl) btnEl.classList.add('active');
    showToast('Saved to wishlist.', 'success');
  }
  saveWishlist(wishlist);
}

function initHeaderSearch() {
  const input = document.querySelector('#globalSearchInput');
  const box = document.querySelector('#searchSuggestions');
  const form = document.querySelector('#globalSearchForm');
  if (!input || !box) return;

  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    if (query.length < 2) {
      box.classList.remove('active');
      box.innerHTML = '';
      return;
    }
    const matches = (window.CATALOG_PRODUCTS || [])
      .filter(p => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query) || p.brand.toLowerCase().includes(query))
      .slice(0, 5);

    if (matches.length === 0) {
      box.innerHTML = `<div class="suggestion-item"><span class="suggestion-title">No products found for "${query}"</span></div>`;
      box.classList.add('active');
      return;
    }

    box.innerHTML = matches.map(p => `
      <a href="product-details.html?id=${p.id}" class="suggestion-item">
        <img src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.src='${p.fallbackImage || APP_CONFIG.FALLBACK_IMAGE}';">
        <div class="suggestion-info">
          <div class="suggestion-title">${p.name}</div>
          <div class="suggestion-price">${formatCurrency(p.price)}</div>
        </div>
      </a>
    `).join('');
    box.classList.add('active');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header-search')) {
      box.classList.remove('active');
    }
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (q) window.location.href = `shop.html?search=${encodeURIComponent(q)}`;
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateHeaderBadges();
  initHeaderSearch();

  // Newsletter demo handler
  const newsletterForm = document.querySelector('#newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      if (emailInput && emailInput.value.trim()) {
        showToast('Thank you for subscribing to our updates!', 'success');
        emailInput.value = '';
      }
    });
  }
});
