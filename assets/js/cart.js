/* ==========================================================================
   TRIYATRI-TRADERS - SHOPPING CART LOGIC (cart.js)
   Quantity Updates, Item Removal, Coupons, Tax/Shipping Calc & Persistence
   ========================================================================== */

const CART_COUPON_KEY = 'TRIYATRI-TRADERS_applied_coupon_v1';
const FREE_SHIPPING_THRESHOLD = 999;
const STANDARD_SHIPPING_FEE = 79;
const GST_RATE = 0.18;

const AVAILABLE_COUPONS = {
  WELCOME10: { type: 'percent', value: 10, minOrder: 0, label: 'WELCOME10 (10% Off)' },
  SAVE200: { type: 'flat', value: 200, minOrder: 1999, label: 'SAVE200 (₹200 Off)' },
  FREESHIP: { type: 'shipping', value: 0, minOrder: 0, label: 'FREESHIP (Free Delivery)' }
};

function getAppliedCoupon() {
  try {
    return localStorage.getItem(CART_COUPON_KEY) || '';
  } catch {
    return '';
  }
}

function setAppliedCoupon(code) {
  if (code) {
    localStorage.setItem(CART_COUPON_KEY, code);
  } else {
    localStorage.removeItem(CART_COUPON_KEY);
  }
}

function updateCartItemQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => String(i.id) === String(productId));
  if (!item) return;

  const newQty = item.quantity + delta;
  if (newQty <= 0) {
    removeCartItem(productId);
    return;
  }
  const maxStock = item.stock || 99;
  if (newQty > maxStock) {
    showToast(`Only ${maxStock} unit(s) available in stock.`, 'error');
    return;
  }

  item.quantity = newQty;
  saveCart(cart);
  renderCartPage();
}

function removeCartItem(productId) {
  const updated = getCart().filter(i => String(i.id) !== String(productId));
  saveCart(updated);
  showToast('Item removed from cart.');
  renderCartPage();
}

function clearEntireCart() {
  if (getCart().length === 0) return;
  saveCart([]);
  setAppliedCoupon('');
  showToast('Cart cleared.');
  renderCartPage();
}

function calculateCartTotals(cart) {
  const subtotal = cart.reduce((sum, item) => sum + (Number(item.price) * Number(item.quantity)), 0);
  const couponCode = getAppliedCoupon();
  const coupon = AVAILABLE_COUPONS[couponCode] || null;

  let discount = 0;
  let freeShipCoupon = false;

  if (coupon && subtotal >= coupon.minOrder) {
    if (coupon.type === 'percent') {
      discount = Math.round((subtotal * coupon.value) / 100);
    } else if (coupon.type === 'flat') {
      discount = coupon.value;
    } else if (coupon.type === 'shipping') {
      freeShipCoupon = true;
    }
  } else if (coupon && subtotal < coupon.minOrder) {
    // Auto-remove if order dropped below minimum requirement
    setAppliedCoupon('');
  }

  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = (subtotal === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD || freeShipCoupon)
    ? 0
    : STANDARD_SHIPPING_FEE;
  const tax = Math.round(afterDiscount * GST_RATE);
  const total = afterDiscount + shipping + tax;

  return { subtotal, discount, shipping, tax, total, couponCode: getAppliedCoupon() };
}

function renderCartPage() {
  const cart = getCart();
  const emptyEl = document.getElementById('cartEmptyState');
  const mainLayout = document.getElementById('cartMainLayout');
  const clearBtn = document.getElementById('clearCartBtn');
  const countText = document.getElementById('cartItemCountText');
  const itemsContainer = document.getElementById('cartItemsContainer');
  const freeShipNote = document.getElementById('freeShippingNotice');

  const totalUnits = cart.reduce((sum, item) => sum + item.quantity, 0);
  countText.textContent = `${totalUnits} item${totalUnits === 1 ? '' : 's'} in your cart`;

  if (cart.length === 0) {
    emptyEl.classList.remove('hidden');
    mainLayout.classList.add('hidden');
    clearBtn.classList.add('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  mainLayout.classList.remove('hidden');
  clearBtn.classList.remove('hidden');

  itemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item-row">
      <div class="cart-product-cell">
        <a href="product-details.html?id=${item.id}">
          <img src="${item.image}" alt="${item.name}" class="cart-product-thumb"
               onerror="this.onerror=null;this.src='${APP_CONFIG.FALLBACK_IMAGE}';">
        </a>
        <div class="cart-product-info">
          <div class="cart-product-category">${item.category || 'Product'}</div>
          <a href="product-details.html?id=${item.id}" class="cart-product-name">${item.name}</a>
          <span class="cart-stock-tag"><i class="fa-solid fa-circle-check"></i> In Stock</span>
        </div>
      </div>

      <div class="cart-unit-price">${formatCurrency(item.price)}</div>

      <div>
        <div class="qty-control">
          <button type="button" class="qty-btn" onclick="updateCartItemQty('${item.id}', -1)" aria-label="Decrease quantity">
            <i class="fa-solid fa-minus"></i>
          </button>
          <span class="qty-value">${item.quantity}</span>
          <button type="button" class="qty-btn" onclick="updateCartItemQty('${item.id}', 1)" aria-label="Increase quantity">
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>

      <div class="cart-line-total">${formatCurrency(item.price * item.quantity)}</div>

      <button type="button" class="cart-remove-btn" onclick="removeCartItem('${item.id}')" aria-label="Remove item">
        <i class="fa-regular fa-trash-can"></i>
      </button>
    </div>
  `).join('');

  // Totals
  const { subtotal, discount, shipping, tax, total, couponCode } = calculateCartTotals(cart);

  document.getElementById('summarySubtotal').textContent = formatCurrency(subtotal);
  document.getElementById('summaryShipping').textContent = shipping === 0 ? 'FREE' : formatCurrency(shipping);
  document.getElementById('summaryTax').textContent = formatCurrency(tax);
  document.getElementById('summaryTotal').textContent = formatCurrency(total);

  const discountRow = document.getElementById('summaryDiscountRow');
  if (discount > 0) {
    discountRow.classList.remove('hidden');
    document.getElementById('summaryDiscount').textContent = `-${formatCurrency(discount)}`;
  } else {
    discountRow.classList.add('hidden');
  }

  // Applied coupon badge
  const chip = document.getElementById('appliedCouponChip');
  const chipText = document.getElementById('appliedCouponText');
  if (couponCode && AVAILABLE_COUPONS[couponCode]) {
    chip.classList.remove('hidden');
    chipText.innerHTML = `<i class="fa-solid fa-tag"></i> ${AVAILABLE_COUPONS[couponCode].label}`;
  } else {
    chip.classList.add('hidden');
  }

  // Free shipping progress message
  if (subtotal >= FREE_SHIPPING_THRESHOLD || shipping === 0) {
    freeShipNote.innerHTML = `<i class="fa-solid fa-truck-fast"></i> You unlocked FREE shipping!`;
  } else {
    const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
    freeShipNote.innerHTML = `<i class="fa-solid fa-truck"></i> Add ${formatCurrency(remaining)} more for free shipping`;
    freeShipNote.style.color = 'var(--color-text-muted)';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderCartPage();

  document.getElementById('clearCartBtn')?.addEventListener('click', clearEntireCart);

  const couponInput = document.getElementById('couponInput');
  const couponFeedback = document.getElementById('couponFeedback');

  document.getElementById('applyCouponBtn')?.addEventListener('click', () => {
    const code = (couponInput.value || '').trim().toUpperCase();
    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (!code) {
      couponFeedback.className = 'coupon-feedback error';
      couponFeedback.textContent = 'Please enter a coupon code.';
      return;
    }

    const coupon = AVAILABLE_COUPONS[code];
    if (!coupon) {
      couponFeedback.className = 'coupon-feedback error';
      couponFeedback.textContent = 'Invalid coupon code. Try WELCOME10 or SAVE200.';
      return;
    }

    if (subtotal < coupon.minOrder) {
      couponFeedback.className = 'coupon-feedback error';
      couponFeedback.textContent = `Minimum order of ${formatCurrency(coupon.minOrder)} required for ${code}.`;
      return;
    }

    setAppliedCoupon(code);
    couponInput.value = '';
    couponFeedback.className = 'coupon-feedback success';
    couponFeedback.textContent = `Coupon "${code}" applied!`;
    renderCartPage();
  });

  document.getElementById('removeCouponBtn')?.addEventListener('click', () => {
    setAppliedCoupon('');
    couponFeedback.textContent = '';
    renderCartPage();
    showToast('Coupon removed.');
  });
});
