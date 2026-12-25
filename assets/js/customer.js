/* ==========================================================================
   TRIYATRI-TRADERS - CUSTOMER ACCOUNT LOGIC (customer.js)
   Tab Navigation, Profile Update, Address Book, Orders History & Wishlist
   (Uses localStorage by default; ready to connect to Node/MySQL REST API)
   ========================================================================== */

const CUSTOMER_STORAGE = {
  PROFILE: 'TRIYATRI-TRADERS_customer_profile_v1',
  ADDRESSES: 'TRIYATRI-TRADERS_customer_addresses_v1',
  ORDERS: 'TRIYATRI-TRADERS_customer_orders_v1'
};

function getCustomerProfile() {
  try {
    return JSON.parse(localStorage.getItem(CUSTOMER_STORAGE.PROFILE)) || {
      firstName: 'Aarav',
      lastName: 'Sharma',
      email: 'aarav.sharma@example.com',
      phone: '+91 9876543210'
    };
  } catch {
    return { firstName: 'Guest', lastName: 'User', email: 'guest@example.com', phone: '' };
  }
}

function saveCustomerProfile(profile) {
  localStorage.setItem(CUSTOMER_STORAGE.PROFILE, JSON.stringify(profile));
}

function getAddresses() {
  try {
    return JSON.parse(localStorage.getItem(CUSTOMER_STORAGE.ADDRESSES)) || [
      {
        id: 'addr-1',
        label: 'Home',
        name: 'Aarav Sharma',
        phone: '9876543210',
        line: 'B-42, Sector 15, Near Metro Station',
        city: 'New Delhi',
        state: 'Delhi',
        pincode: '110085'
      }
    ];
  } catch {
    return [];
  }
}

function saveAddresses(addresses) {
  localStorage.setItem(CUSTOMER_STORAGE.ADDRESSES, JSON.stringify(addresses));
}

function getCustomerOrders() {
  try {
    const saved = JSON.parse(localStorage.getItem(CUSTOMER_STORAGE.ORDERS));
    if (saved && saved.length > 0) return saved;
  } catch {}

  // Sample orders for initial preview before backend API is connected
  return [
    {
      id: 'ORD10482',
      date: '22 Dec 2026',
      status: 'Delivered',
      paymentMethod: 'UPI (Razorpay)',
      paymentStatus: 'Paid',
      total: 24990,
      address: 'B-42, Sector 15, New Delhi - 110085',
      items: [
        { name: 'Sony WH-1000XM5 Noise Canceling Headphones', qty: 1, price: 24990 }
      ]
    },
    {
      id: 'ORD10495',
      date: '24 Dec 2026',
      status: 'Shipped',
      paymentMethod: 'Cash on Delivery',
      paymentStatus: 'Pending',
      total: 11995,
      address: 'B-42, Sector 15, New Delhi - 110085',
      items: [
        { name: 'Nike Air Max Pulse Running Sneakers', qty: 1, price: 11995 }
      ]
    }
  ];
}

function getStatusClass(status) {
  const s = (status || '').toLowerCase();
  if (s === 'delivered') return 'delivered';
  if (s === 'shipped' || s === 'out for delivery') return 'shipped';
  if (s === 'cancelled' || s === 'refunded') return 'cancelled';
  return 'processing';
}

function renderSidebarAndStats() {
  const profile = getCustomerProfile();
  const orders = getCustomerOrders();
  const addresses = getAddresses();
  const wishlist = getWishlist();

  const fullName = `${profile.firstName} ${profile.lastName}`.trim();
  const initials = `${profile.firstName?.[0] || 'V'}${profile.lastName?.[0] || 'S'}`.toUpperCase();

  document.getElementById('sidebarUserName').textContent = fullName || 'Customer';
  document.getElementById('sidebarUserEmail').textContent = profile.email;
  document.getElementById('userAvatarInitials').textContent = initials;

  document.getElementById('statTotalOrders').textContent = orders.length;
  document.getElementById('statDeliveredOrders').textContent = orders.filter(o => o.status.toLowerCase() === 'delivered').length;
  document.getElementById('statWishlistCount').textContent = wishlist.length;
  document.getElementById('statAddressCount').textContent = addresses.length;

  // Populate profile inputs
  document.getElementById('profileFirstName').value = profile.firstName || '';
  document.getElementById('profileLastName').value = profile.lastName || '';
  document.getElementById('profileEmail').value = profile.email || '';
  document.getElementById('profilePhone').value = profile.phone || '';
}

function renderOrders() {
  const orders = getCustomerOrders();
  const previewEl = document.getElementById('recentOrdersPreview');
  const tbody = document.getElementById('ordersTableBody');

  if (orders.length === 0) {
    previewEl.innerHTML = `<div class="empty-state"><i class="fa-solid fa-box-open"></i><p>You have not placed any orders yet.</p></div>`;
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--color-text-muted);padding:28px;">No orders found.</td></tr>`;
    return;
  }

  previewEl.innerHTML = orders.slice(0, 3).map(o => `
    <div class="order-preview-item">
      <div>
        <strong>#${o.id}</strong>
        <div style="font-size:0.82rem;color:var(--color-text-muted);">${o.date} • ${o.items.length} item(s)</div>
      </div>
      <div style="display:flex;align-items:center;gap:14px;">
        <strong>${formatCurrency(o.total)}</strong>
        <span class="status-badge ${getStatusClass(o.status)}">${o.status}</span>
        <button class="btn btn-outline btn-sm" onclick="openOrderModal('${o.id}')">Details</button>
      </div>
    </div>
  `).join('');

  tbody.innerHTML = orders.map(o => `
    <tr>
      <td><strong>#${o.id}</strong></td>
      <td>${o.date}</td>
      <td>${o.items.length} item(s)</td>
      <td><strong>${formatCurrency(o.total)}</strong></td>
      <td>${o.paymentMethod}</td>
      <td><span class="status-badge ${getStatusClass(o.status)}">${o.status}</span></td>
      <td><button class="btn btn-outline btn-sm" onclick="openOrderModal('${o.id}')">View</button></td>
    </tr>
  `).join('');
}

function openOrderModal(orderId) {
  const order = getCustomerOrders().find(o => o.id === orderId);
  if (!order) return;

  document.getElementById('modalOrderTitle').textContent = `Order #${order.id}`;
  document.getElementById('modalOrderBody').innerHTML = `
    <div style="display:flex;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
      <span><strong>Date:</strong> ${order.date}</span>
      <span class="status-badge ${getStatusClass(order.status)}">${order.status}</span>
    </div>
    <p style="margin-bottom:14px;"><strong>Delivery Address:</strong> ${order.address}</p>
    <p style="margin-bottom:16px;"><strong>Payment:</strong> ${order.paymentMethod} (${order.paymentStatus})</p>
    <div style="border-top:1px solid var(--color-border);padding-top:12px;">
      ${order.items.map(i => `
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
          <span>${i.name} × ${i.qty}</span>
          <strong>${formatCurrency(i.price * i.qty)}</strong>
        </div>
      `).join('')}
      <div style="display:flex;justify-content:space-between;border-top:1px solid var(--color-border);padding-top:10px;margin-top:10px;font-size:1.05rem;">
        <strong>Total Amount</strong>
        <strong>${formatCurrency(order.total)}</strong>
      </div>
    </div>
  `;
  document.getElementById('orderModal').classList.remove('hidden');
}

function renderAddresses() {
  const addresses = getAddresses();
  const listEl = document.getElementById('addressesList');

  if (addresses.length === 0) {
    listEl.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><i class="fa-solid fa-location-dot"></i><p>No saved addresses yet.</p></div>`;
    return;
  }

  listEl.innerHTML = addresses.map(addr => `
    <div class="address-card">
      <div class="address-card-header">
        <strong>${addr.name}</strong>
        <span class="address-label-tag">${addr.label}</span>
      </div>
      <p>${addr.line}</p>
      <p>${addr.city}, ${addr.state} - <strong>${addr.pincode}</strong></p>
      <p>Mobile: ${addr.phone}</p>
      <div class="address-card-actions">
        <button class="section-link" style="color:var(--color-danger);font-size:0.84rem;" onclick="deleteAddress('${addr.id}')">
          <i class="fa-regular fa-trash-can"></i> Remove
        </button>
      </div>
    </div>
  `).join('');
}

function deleteAddress(id) {
  const updated = getAddresses().filter(a => a.id !== id);
  saveAddresses(updated);
  renderAddresses();
  renderSidebarAndStats();
  showToast('Address removed.');
}

function renderWishlistTab() {
  const grid = document.getElementById('accountWishlistGrid');
  const wishlistIds = getWishlist();
  const products = (window.CATALOG_PRODUCTS || []).filter(p => wishlistIds.includes(Number(p.id)));

  if (products.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><i class="fa-regular fa-heart"></i><p>Your wishlist is currently empty.</p><a href="shop.html" class="btn btn-primary btn-sm" style="margin-top:12px;">Explore Products</a></div>`;
    return;
  }

  grid.innerHTML = products.map(renderProductCard).join('');
}

function switchTab(tabName) {
  document.querySelectorAll('.account-nav-btn[data-tab]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.account-panel').forEach(panel => {
    panel.classList.toggle('active', panel.id === `tab-${tabName}`);
  });
  if (tabName === 'wishlist') renderWishlistTab();
}

document.addEventListener('DOMContentLoaded', () => {
  renderSidebarAndStats();
  renderOrders();
  renderAddresses();
  renderWishlistTab();

  // Tab buttons
  document.querySelectorAll('.account-nav-btn[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  document.querySelectorAll('[data-switch-tab]').forEach(el => {
    el.addEventListener('click', () => switchTab(el.dataset.switchTab));
  });

  // Profile save
  document.getElementById('profileForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    saveCustomerProfile({
      firstName: document.getElementById('profileFirstName').value.trim(),
      lastName: document.getElementById('profileLastName').value.trim(),
      email: document.getElementById('profileEmail').value.trim(),
      phone: document.getElementById('profilePhone').value.trim()
    });
    renderSidebarAndStats();
    showToast('Profile details updated successfully.', 'success');
  });

  // Address form toggle & save
  const addCard = document.getElementById('addAddressCard');
  document.getElementById('toggleAddressFormBtn')?.addEventListener('click', () => {
    addCard.classList.toggle('hidden');
  });
  document.getElementById('cancelAddressBtn')?.addEventListener('click', () => {
    addCard.classList.add('hidden');
  });
  document.getElementById('addressForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const addresses = getAddresses();
    addresses.push({
      id: `addr-${Date.now()}`,
      label: document.getElementById('addrLabel').value.trim(),
      name: document.getElementById('addrName').value.trim(),
      phone: document.getElementById('addrPhone').value.trim(),
      pincode: document.getElementById('addrPincode').value.trim(),
      line: document.getElementById('addrLine').value.trim(),
      city: document.getElementById('addrCity').value.trim(),
      state: document.getElementById('addrState').value.trim()
    });
    saveAddresses(addresses);
    e.target.reset();
    addCard.classList.add('hidden');
    renderAddresses();
    renderSidebarAndStats();
    showToast('New address saved.', 'success');
  });

  // Password change validation
  document.getElementById('passwordForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const newPass = document.getElementById('newPassword').value;
    const confirmPass = document.getElementById('confirmPassword').value;
    if (newPass !== confirmPass) {
      showToast('New password and confirm password do not match.', 'error');
      return;
    }
    e.target.reset();
    showToast('Password updated successfully.', 'success');
  });

  // Modal close
  document.getElementById('closeOrderModal')?.addEventListener('click', () => {
    document.getElementById('orderModal').classList.add('hidden');
  });
  document.getElementById('orderModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'orderModal') e.target.classList.add('hidden');
  });

  // Logout
  document.getElementById('logoutBtn')?.addEventListener('click', () => {
    localStorage.removeItem(APP_CONFIG.AUTH_TOKEN_KEY);
    localStorage.removeItem(APP_CONFIG.USER_KEY);
    showToast('Logged out successfully.');
    setTimeout(() => { window.location.href = 'index.html'; }, 800);
  });
});
