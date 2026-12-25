/* ==========================================================================
   TRIYATRI-TRADERS - CHECKOUT LOGIC (checkout.js)
   Prefills Customer Info & Saved Addresses, Renders Summary, Handles Orders
   (Ready for Node.js / MySQL / Razorpay / WhatsApp / Nodemailer backend API)
   ========================================================================== */

const ORDER_STORAGE_KEY = 'TRIYATRI-TRADERS_customer_orders_v1';
const PROFILE_STORAGE_KEY = 'TRIYATRI-TRADERS_customer_profile_v1';
const ADDRESSES_STORAGE_KEY = 'TRIYATRI-TRADERS_customer_addresses_v1';

function loadSavedCustomerData() {
  try {
    const profile = JSON.parse(localStorage.getItem(PROFILE_STORAGE_KEY));
    if (profile) {
      const fullName = `${profile.firstName || ''} ${profile.lastName || ''}`.trim();
      if (fullName) document.getElementById('custName').value = fullName;
      if (profile.email) document.getElementById('custEmail').value = profile.email;
      if (profile.phone) {
        document.getElementById('custPhone').value = String(profile.phone).replace(/\D/g, '').slice(-10);
      }
    }

    const addresses = JSON.parse(localStorage.getItem(ADDRESSES_STORAGE_KEY)) || [];
    if (addresses.length > 0) {
      const wrap = document.getElementById('savedAddressesWrap');
      const list = document.getElementById('savedAddressesList');
      wrap.classList.remove('hidden');

      list.innerHTML = addresses.map((addr, idx) => `
        <button type="button" class="saved-addr-pill" data-addr-index="${idx}">
          <span><strong>${addr.label}:</strong> ${addr.line}, ${addr.city} - ${addr.pincode}</span>
          <span style="color:var(--color-accent);font-weight:700;">Use</span>
        </button>
      `).join('');

      list.querySelectorAll('.saved-addr-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          const addr = addresses[Number(btn.dataset.addrIndex)];
          if (!addr) return;
          document.getElementById('custName').value = addr.name || document.getElementById('custName').value;
          document.getElementById('custPhone').value = String(addr.phone || '').replace(/\D/g, '').slice(-10);
          document.getElementById('shipAddress').value = addr.line || '';
          document.getElementById('shipCity').value = addr.city || '';
          document.getElementById('shipState').value = addr.state || '';
          document.getElementById('shipPincode').value = addr.pincode || '';
          showToast(`Selected "${addr.label}" address.`, 'success');
        });
      });
    }
  } catch {}
}

function renderCheckoutSummary() {
  const cart = getCart();
  const emptyEl = document.getElementById('checkoutEmptyState');
  const formEl = document.getElementById('checkoutForm');
  const listEl = document.getElementById('checkoutItemsList');

  if (cart.length === 0) {
    emptyEl.classList.remove('hidden');
    formEl.classList.add('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  formEl.classList.remove('hidden');

  listEl.innerHTML = cart.map(item => `
    <div class="co-item">
      <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='${APP_CONFIG.FALLBACK_IMAGE}';">
      <div class="co-item-info">
        <div class="co-item-name">${item.name}</div>
        <div class="co-item-qty">Qty: ${item.quantity} × ${formatCurrency(item.price)}</div>
      </div>
      <div class="co-item-price">${formatCurrency(item.price * item.quantity)}</div>
    </div>
  `).join('');

  const { subtotal, discount, shipping, tax, total, couponCode } = calculateCartTotals(cart);

  document.getElementById('coSubtotal').textContent = formatCurrency(subtotal);
  document.getElementById('coShipping').textContent = shipping === 0 ? 'FREE' : formatCurrency(shipping);
  document.getElementById('coTax').textContent = formatCurrency(tax);
  document.getElementById('coTotal').textContent = formatCurrency(total);

  const discountRow = document.getElementById('coDiscountRow');
  if (discount > 0) {
    discountRow.classList.remove('hidden');
    document.getElementById('coCouponName').textContent = couponCode || 'COUPON';
    document.getElementById('coDiscount').textContent = `-${formatCurrency(discount)}`;
  } else {
    discountRow.classList.add('hidden');
  }
}

function generateOrderId() {
  const num = Math.floor(10000 + Math.random() * 90000);
  return `ORD${num}`;
}

function saveOrderLocally(order) {
  let existing = [];
  try {
    existing = JSON.parse(localStorage.getItem(ORDER_STORAGE_KEY)) || [];
  } catch {}
  existing.unshift(order);
  localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(existing));
}

function showOrderConfirmation(order) {
  document.getElementById('confirmedOrderId').textContent = `#${order.id}`;
  document.getElementById('confirmedOrderMeta').innerHTML = `
    <strong>Total Paid/Payable:</strong> ${formatCurrency(order.total)}<br>
    <strong>Payment Method:</strong> ${order.paymentMethod} (${order.paymentStatus})<br>
    <strong>Delivery To:</strong> ${order.address}
  `;
  document.getElementById('orderSuccessModal').classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
  loadSavedCustomerData();
  renderCheckoutSummary();

  // Payment option card highlighting
  document.querySelectorAll('.payment-option input[name="paymentMethod"]').forEach(radio => {
    radio.addEventListener('change', () => {
      document.querySelectorAll('.payment-option').forEach(label => label.classList.remove('selected'));
      radio.closest('.payment-option')?.classList.add('selected');
    });
  });

  // Handle Place Order submit
  document.getElementById('checkoutForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const cart = getCart();
    if (cart.length === 0) {
      showToast('Your cart is empty.', 'error');
      return;
    }

    const btn = document.getElementById('placeOrderBtn');
    const originalHtml = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Processing Order...`;

    const totals = calculateCartTotals(cart);
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'COD';
    const orderId = generateOrderId();
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

    const customerName = document.getElementById('custName').value.trim();
    const customerPhone = document.getElementById('custPhone').value.trim();
    const customerEmail = document.getElementById('custEmail').value.trim();
    const addressFull = `${document.getElementById('shipAddress').value.trim()}, ${document.getElementById('shipCity').value.trim()}, ${document.getElementById('shipState').value.trim()} - ${document.getElementById('shipPincode').value.trim()}`;

    const orderPayload = {
      id: orderId,
      date: formattedDate,
      status: paymentMethod === 'COD' ? 'Confirmed' : 'Processing',
      paymentMethod: paymentMethod === 'COD' ? 'Cash on Delivery' : `${paymentMethod} (Razorpay)`,
      paymentStatus: paymentMethod === 'COD' ? 'Pending' : 'Awaiting Verification',
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: totals.shipping,
      tax: totals.tax,
      total: totals.total,
      customer: { name: customerName, phone: customerPhone, email: customerEmail },
      address: addressFull,
      notes: document.getElementById('deliveryNotes').value.trim(),
      items: cart.map(i => ({ id: i.id, name: i.name, qty: i.quantity, price: i.price }))
    };

    try {
      // Optional live backend call when Node.js/MySQL server is running
      const res = await fetch(`${APP_CONFIG.API_BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });

      if (res.ok) {
        const data = await res.json();
        orderPayload.id = data.orderId || orderId;
      }
    } catch {
      // Backend offline: gracefully fall back to localStorage so checkout can still be tested
    }

    saveOrderLocally(orderPayload);
    saveCart([]);
    setAppliedCoupon('');

    btn.disabled = false;
    btn.innerHTML = originalHtml;

    showOrderConfirmation(orderPayload);
  });
});
