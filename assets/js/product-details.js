/* ==========================================================================
   VELASTORE - PRODUCT DETAILS LOGIC (product-details.js)
   Loads Product by ?id=, Gallery Switcher, Variants, Cart/Buy Now, Reviews
   ========================================================================== */

let activeProduct = null;
let selectedQty = 1;
let selectedColor = 'Default';
let selectedSize = 'Standard';

function getProductIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return Number(params.get('id')) || 1;
}

function getVariantOptionsForCategory(category) {
  const cat = (category || '').toLowerCase();
  if (cat === 'fashion') {
    return { colors: ['Black', 'Navy Blue', 'Beige'], sizes: ['S', 'M', 'L', 'XL'] };
  }
  if (cat === 'footwear') {
    return { colors: ['Black', 'White', 'Grey'], sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'] };
  }
  if (cat === 'electronics') {
    return { colors: ['Matte Black', 'Silver', 'Midnight Blue'], sizes: ['Standard'] };
  }
  return { colors: ['Classic'], sizes: ['Standard'] };
}

function renderStarsHtml(rating) {
  let html = '';
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.4;
  for (let i = 0; i < full; i++) html += '<i class="fa-solid fa-star"></i>';
  if (hasHalf) html += '<i class="fa-solid fa-star-half-stroke"></i>';
  return html;
}

function renderProductDetails() {
  const id = getProductIdFromUrl();
  const catalog = window.CATALOG_PRODUCTS || [];
  activeProduct = catalog.find(p => Number(p.id) === id) || catalog[0];

  if (!activeProduct) return;

  document.title = `${activeProduct.name} — VelaStore`;
  document.getElementById('pdBreadcrumbCategory').textContent = activeProduct.category;
  document.getElementById('pdBreadcrumbName').textContent = activeProduct.name;

  document.getElementById('pdBrand').textContent = activeProduct.brand;
  document.getElementById('pdTitle').textContent = activeProduct.name;
  document.getElementById('pdDescription').textContent = activeProduct.description;
  document.getElementById('pdFullDescription').textContent = activeProduct.description;

  document.getElementById('pdStars').innerHTML = renderStarsHtml(activeProduct.rating);
  document.getElementById('pdRatingValue').textContent = activeProduct.rating.toFixed(1);
  document.getElementById('pdReviewsCount').textContent = `(${activeProduct.reviews} reviews)`;

  // Pricing
  document.getElementById('pdPriceCurrent').textContent = formatCurrency(activeProduct.price);
  if (activeProduct.originalPrice > activeProduct.price) {
    const diff = activeProduct.originalPrice - activeProduct.price;
    const pct = Math.round((diff / activeProduct.originalPrice) * 100);
    document.getElementById('pdPriceOriginal').textContent = formatCurrency(activeProduct.originalPrice);
    document.getElementById('pdPriceOriginal').classList.remove('hidden');
    document.getElementById('pdSaveTag').textContent = `Save ${formatCurrency(diff)}`;
    document.getElementById('pdSaveTag').classList.remove('hidden');
    document.getElementById('pdDiscountBadge').textContent = `-${pct}%`;
    document.getElementById('pdDiscountBadge').classList.remove('hidden');
  }

  // Stock
  const stockBadge = document.getElementById('pdStockBadge');
  if (activeProduct.stock > 0) {
    stockBadge.innerHTML = `<i class="fa-solid fa-circle-check"></i> In Stock (${activeProduct.stock} left)`;
    stockBadge.classList.remove('out');
  } else {
    stockBadge.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> Out of Stock`;
    stockBadge.classList.add('out');
    document.getElementById('pdAddToCartBtn').disabled = true;
    document.getElementById('pdBuyNowBtn').disabled = true;
  }

  // Gallery
  const mainImg = document.getElementById('pdMainImage');
  const primarySrc = activeProduct.image;
  const fallbackSrc = activeProduct.fallbackImage || APP_CONFIG.FALLBACK_IMAGE;
  mainImg.src = primarySrc;
  mainImg.alt = activeProduct.name;
  mainImg.onerror = () => { mainImg.onerror = null; mainImg.src = fallbackSrc; };

  const galleryImages = [primarySrc, fallbackSrc];
  const thumbsEl = document.getElementById('pdThumbnails');
  thumbsEl.innerHTML = galleryImages.map((src, idx) => `
    <button type="button" class="pd-thumb-btn ${idx === 0 ? 'active' : ''}" data-src="${src}">
      <img src="${src}" alt="${activeProduct.name} view ${idx + 1}"
           onerror="this.onerror=null;this.src='${fallbackSrc}';">
    </button>
  `).join('');

  thumbsEl.querySelectorAll('.pd-thumb-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      thumbsEl.querySelectorAll('.pd-thumb-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      mainImg.src = btn.dataset.src;
    });
  });

  // Variants
  const variants = getVariantOptionsForCategory(activeProduct.category);
  selectedColor = variants.colors[0];
  selectedSize = variants.sizes[0];
  document.getElementById('selectedColorLabel').textContent = selectedColor;
  document.getElementById('selectedSizeLabel').textContent = selectedSize;

  const colorContainer = document.getElementById('pdColorOptions');
  colorContainer.innerHTML = variants.colors.map((c, idx) =>
    `<button type="button" class="pd-option-btn ${idx === 0 ? 'active' : ''}" data-color="${c}">${c}</button>`
  ).join('');
  colorContainer.querySelectorAll('.pd-option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      colorContainer.querySelectorAll('.pd-option-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedColor = btn.dataset.color;
      document.getElementById('selectedColorLabel').textContent = selectedColor;
    });
  });

  const sizeContainer = document.getElementById('pdSizeOptions');
  sizeContainer.innerHTML = variants.sizes.map((s, idx) =>
    `<button type="button" class="pd-option-btn ${idx === 0 ? 'active' : ''}" data-size="${s}">${s}</button>`
  ).join('');
  sizeContainer.querySelectorAll('.pd-option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      sizeContainer.querySelectorAll('.pd-option-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSize = btn.dataset.size;
      document.getElementById('selectedSizeLabel').textContent = selectedSize;
    });
  });

  // Wishlist state
  const wishBtn = document.getElementById('pdWishlistBtn');
  if (getWishlist().includes(Number(activeProduct.id))) {
    wishBtn.classList.add('active');
    wishBtn.innerHTML = `<i class="fa-solid fa-heart"></i>`;
  }

  // Specs table
  document.getElementById('pdSpecsBody').innerHTML = `
    <tr><th>Brand</th><td>${activeProduct.brand}</td></tr>
    <tr><th>Category</th><td>${activeProduct.category}</td></tr>
    <tr><th>Availability</th><td>${activeProduct.stock > 0 ? 'In Stock' : 'Out of Stock'}</td></tr>
    <tr><th>SKU</th><td>VS-${String(activeProduct.id).padStart(4, '0')}</td></tr>
    <tr><th>Return Policy</th><td>7 Days Easy Replacement</td></tr>
  `;

  // Related Products
  const related = catalog
    .filter(p => p.category === activeProduct.category && p.id !== activeProduct.id)
    .slice(0, 4);
  const relatedFill = related.length < 4
    ? [...related, ...catalog.filter(p => p.id !== activeProduct.id && !related.includes(p)).slice(0, 4 - related.length)]
    : related;
  document.getElementById('pdRelatedGrid').innerHTML = relatedFill.map(renderProductCard).join('');
}

function getReviewsKey(productId) {
  return `velastore_reviews_${productId}`;
}

function renderReviews() {
  if (!activeProduct) return;
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(getReviewsKey(activeProduct.id))) || [];
  } catch {}

  const list = saved.length > 0 ? saved : [
    { name: 'Rohan M.', rating: 5, date: 'Verified Buyer', comment: 'Excellent quality and fast delivery. Packaging was very neat.' }
  ];

  document.getElementById('pdReviewsList').innerHTML = list.map(r => `
    <div class="pd-review-item">
      <div class="pd-review-head">
        <strong>${r.name}</strong>
        <span style="color:var(--color-warning);">${renderStarsHtml(r.rating)}</span>
      </div>
      <p style="font-size:0.9rem;color:var(--color-text-muted);">${r.comment}</p>
    </div>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderProductDetails();
  renderReviews();

  // Qty stepper
  const qtyVal = document.getElementById('pdQtyValue');
  document.getElementById('pdQtyMinus')?.addEventListener('click', () => {
    if (selectedQty > 1) {
      selectedQty--;
      qtyVal.textContent = selectedQty;
    }
  });
  document.getElementById('pdQtyPlus')?.addEventListener('click', () => {
    if (activeProduct && selectedQty < activeProduct.stock) {
      selectedQty++;
      qtyVal.textContent = selectedQty;
    } else {
      showToast('Maximum available stock reached.', 'error');
    }
  });

  // Add to cart
  document.getElementById('pdAddToCartBtn')?.addEventListener('click', () => {
    if (activeProduct) handleAddToCart(activeProduct.id, selectedQty);
  });

  // Buy Now -> Add & redirect to checkout
  document.getElementById('pdBuyNowBtn')?.addEventListener('click', () => {
    if (!activeProduct) return;
    handleAddToCart(activeProduct.id, selectedQty);
    window.location.href = 'checkout.html';
  });

  // Wishlist toggle
  document.getElementById('pdWishlistBtn')?.addEventListener('click', (e) => {
    if (!activeProduct) return;
    const btn = e.currentTarget;
    handleToggleWishlist(activeProduct.id, btn);
    const active = btn.classList.contains('active');
    btn.innerHTML = `<i class="${active ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
  });

  // Tabs
  document.querySelectorAll('.pd-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pd-tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.pd-tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`)?.classList.add('active');
    });
  });

  // Review submit
  document.getElementById('pdReviewForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!activeProduct) return;
    const review = {
      name: document.getElementById('revName').value.trim(),
      rating: Number(document.getElementById('revRating').value),
      comment: document.getElementById('revComment').value.trim()
    };
    let saved = [];
    try {
      saved = JSON.parse(localStorage.getItem(getReviewsKey(activeProduct.id))) || [];
    } catch {}
    saved.unshift(review);
    localStorage.setItem(getReviewsKey(activeProduct.id), JSON.stringify(saved));
    e.target.reset();
    renderReviews();
    showToast('Thank you for your review!', 'success');
  });
});
