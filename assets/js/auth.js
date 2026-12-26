/* ==========================================================================
   VELASTORE - AUTHENTICATION LOGIC (auth.js)
   Handles Login, Registration, Password Toggle & Session Sync
   (Ready for Node.js + MySQL JWT backend API; falls back to localStorage)
   ========================================================================== */

const USERS_DB_KEY = 'velastore_registered_users_v1';
const PROFILE_KEY = 'velastore_customer_profile_v1';

function showAuthAlert(el, message, type = 'error') {
  if (!el) return;
  el.className = `auth-alert ${type}`;
  el.textContent = message;
  el.classList.remove('hidden');
}

function getLocalUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_DB_KEY)) || [];
  } catch {
    return [];
  }
}

function saveLocalUsers(users) {
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
}

function syncCustomerSession(user, token = 'local-dev-token') {
  localStorage.setItem(APP_CONFIG.AUTH_TOKEN_KEY, token);
  localStorage.setItem(APP_CONFIG.USER_KEY, JSON.stringify(user));
  localStorage.setItem(PROFILE_KEY, JSON.stringify({
    firstName: user.firstName || 'Customer',
    lastName: user.lastName || '',
    email: user.email || '',
    phone: user.phone || ''
  }));
}

function initPasswordToggles() {
  document.querySelectorAll('.toggle-password').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetInput = document.getElementById(btn.dataset.target);
      if (!targetInput) return;
      const isPassword = targetInput.type === 'password';
      targetInput.type = isPassword ? 'text' : 'password';
      btn.innerHTML = `<i class="fa-regular ${isPassword ? 'fa-eye-slash' : 'fa-eye'}"></i>`;
    });
  });
}

function initLoginForm() {
  const form = document.getElementById('loginForm');
  const alertEl = document.getElementById('loginAlert');
  const submitBtn = document.getElementById('loginSubmitBtn');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;

    const originalHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Signing in...`;

    try {
      // Backend API call (when Node.js server is running)
      const res = await fetch(`${APP_CONFIG.API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (res.ok) {
        const data = await res.json();
        syncCustomerSession(data.user, data.token);
        showAuthAlert(alertEl, 'Login successful! Redirecting...', 'success');
        setTimeout(() => { window.location.href = 'account.html'; }, 700);
        return;
      }

      const errData = await res.json().catch(() => ({}));
      showAuthAlert(alertEl, errData.message || 'Invalid email or password.');
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHtml;
      return;
    } catch {
      // LocalStorage fallback for frontend-only testing
      const users = getLocalUsers();
      const matched = users.find(u => u.email === email && u.password === password);

      if (!matched) {
        showAuthAlert(alertEl, 'Invalid email or password. Please register first if you are new.');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;
        return;
      }

      syncCustomerSession(matched);
      showAuthAlert(alertEl, 'Login successful! Redirecting to your account...', 'success');
      setTimeout(() => { window.location.href = 'account.html'; }, 700);
    }
  });

  document.getElementById('forgotPasswordLink')?.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('Password reset will be enabled once SMTP email backend is connected.');
  });
}

function initRegisterForm() {
  const form = document.getElementById('registerForm');
  const alertEl = document.getElementById('registerAlert');
  const submitBtn = document.getElementById('registerSubmitBtn');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const firstName = document.getElementById('regFirstName').value.trim();
    const lastName = document.getElementById('regLastName').value.trim();
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const phone = document.getElementById('regPhone').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;

    if (password !== confirmPassword) {
      showAuthAlert(alertEl, 'Password and confirm password do not match.');
      return;
    }

    const payload = { firstName, lastName, email, phone, password };
    const originalHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Creating account...`;

    try {
      const res = await fetch(`${APP_CONFIG.API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const data = await res.json();
        syncCustomerSession(data.user || payload, data.token);
        showAuthAlert(alertEl, 'Account created successfully! Redirecting...', 'success');
        setTimeout(() => { window.location.href = 'account.html'; }, 800);
        return;
      }

      const errData = await res.json().catch(() => ({}));
      showAuthAlert(alertEl, errData.message || 'Could not create account. Try a different email.');
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHtml;
      return;
    } catch {
      // LocalStorage fallback for frontend-only testing
      const users = getLocalUsers();
      if (users.some(u => u.email === email)) {
        showAuthAlert(alertEl, 'An account with this email already exists. Please login.');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;
        return;
      }

      const newUser = { id: Date.now(), ...payload };
      users.push(newUser);
      saveLocalUsers(users);
      syncCustomerSession(newUser);
      showAuthAlert(alertEl, 'Account created! Redirecting to your dashboard...', 'success');
      setTimeout(() => { window.location.href = 'account.html'; }, 800);
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initPasswordToggles();
  initLoginForm();
  initRegisterForm();
});
