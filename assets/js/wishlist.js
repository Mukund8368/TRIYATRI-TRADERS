/* ==========================================================================
   TRIYATRI-TRADERS - WISHLIST PAGE LOGIC (wishlist.js)
   Renders Saved Items, Move to Cart, Move All, Remove & Clear Wishlist
   ========================================================================== */

function getWishlistedProducts() {
  const ids = getWishlist().map(Number);
  return (window.CATALOG_PRODUCTS || []).filter(p => ids.includes(Number(p.id)));
}

function removeFromWishlistPage(productId) {
  const updated = getWishlist().filter(id => Number(id) !== Number(productId));
  saveWishlist(updated);
  showToast('Item removed from wishlist.');
  renderWishlistPage();
}

function moveWishlistItemToCart(productId) {
  handleAddToCart(productId, 1);
  const updated = getWishlist().filter(id => Number(id) !== Number(productId));
  saveWishlist(updated);
  renderWishlistPage();
}

function moveAllWishlistToCart() {
  const items = getWishlistedProducts();
  if (items.length === 0) return;

  let addedCount = 0;
  items.forEach(p => {
    if (p.stock > 0) {
      handleAddToCart(p.id, 1);
      addedCount++;
    }
  });

  if (addedCount > 0) {
    saveWishlist([]);
    showToast(`Moved ${addedCount} item(s) to your cart!`, 'success');
    renderWishlistPage();
  }
}

function clearAllWishlist() {
  if (getWishlist().length === 0) return;
  saveWishlist([]);
  showToast('Wishlist cleared.');
  renderWishlistPage();
}

function renderWishlistCard(product) {
  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;
  const inStock = product.stock > 0;

  return `
    <article class="wishlist-card">
      <div class="wishlist-card-media">
        ${discount > 0 ? `<span class="product-badge">-${discount}%</span>` : ''}
        <button type="button" class="wishlist-remove-icon" onclick="removeFromWishlistPage(${product.id})" aria-label="Remove from wishlist">
          <i class="fa-solid fa-xmark"></i>
        </button>
        <a href="product-details.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" loading="lazy"
               onerror="this.onerror=null;this.src='${product.fallbackImage || APP_CONFIG.FALLBACK_IMAGE}';">
        </a>
      </div>
      <div class="wishlist-card-body">
        <div class="product-category">${product.category}</div>
        <a href="product-details.html?id=${product.id}" class="product-title">${product.name}</a>
        <div class="product-rating">
          <i class="fa-solid fa-star"></i>
          <strong>${product.rating.toFixed(1)}</strong>
          <span>(${product.reviews})</span>
        </div>
        <div class="wishlist-stock-badge ${inStock ? '' : 'out'}">
          <i class="fa-solid ${inStock ? 'fa-circle-check' : 'fa-circle-xmark'}"></i>
          ${inStock ? 'In Stock' : 'Out of Stock'}
        </div>
        <div class="product-price-row">
          <span class="price-current">${formatCurrency(product.price)}</span>
          ${product.originalPrice > product.price ? `<span class="price-original">${formatCurrency(product.originalPrice)}</span>` : ''}
        </div>
        <div class="wishlist-card-actions">
          <button type="button" class="btn btn-primary btn-sm" onclick="moveWishlistItemToCart(${product.id})" ${inStock ? '' : 'disabled'}>
            <i class="fa-solid fa-cart-plus"></i> Move to Cart
          </button>
          <a href="product-details.html?id=${product.id}" class="btn btn-outline btn-sm" aria-label="View Details">
            <i class="fa-regular fa-eye"></i>
          </a>
        </div>
      </div>
    </article>
  `;
}

function renderWishlistPage() {
  const products = getWishlistedProducts();
  const grid = document.getElementById('wishlistGrid');
  const emptyState = document.getElementById('wishlistEmptyState');
  const headerActions = document.getElementById('wishlistHeaderActions');
  const countText = document.getElementById('wishlistCountText');

  countText.textContent = `${products.length} saved item${products.length === 1 ? '' : 's'}`;

  if (products.length === 0) {
    grid.innerHTML = '';
    grid.classList.add('hidden');
    emptyState.classList.remove('hidden');
    headerActions.classList.add('hidden');
  } else {
    grid.classList.remove('hidden');
    emptyState.classList.add('hidden');
    headerActions.classList.remove('hidden');
    grid.innerHTML = products.map(renderWishlistCard).join('');
  }
}

function renderRecommendedProducts() {
  const recGrid = document.getElementById('recommendedGrid');
  if (!recGrid) return;
  const wishIds = getWishlist().map(Number);
  const picks = (window.CATALOG_PRODUCTS || [])
    .filter(p => !wishIds.includes(Number(p.id)))
    .slice(0, 4);

  recGrid.innerHTML = picks.map(renderProductCard).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderWishlistPage();
  renderRecommendedProducts();

  document.getElementById('moveAllToCartBtn')?.addEventListener('click', moveAllWishlistToCart);
  document.getElementById('clearWishlistBtn')?.addEventListener('click', clearAllWishlist);
});
