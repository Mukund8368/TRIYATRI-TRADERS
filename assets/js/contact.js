/* ==========================================================================
   TRIYATRI-TRADERS - CONTACT PAGE LOGIC (contact.js)
   Contact Form Validation, API Submit (+ Fallback), and FAQ Accordion
   ========================================================================== */

const CONTACT_MESSAGES_KEY = 'TRIYATRI-TRADERS_contact_messages_v1';

function initFaqAccordion() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

function saveMessageLocally(payload) {
  try {
    const existing = JSON.parse(localStorage.getItem(CONTACT_MESSAGES_KEY)) || [];
    existing.unshift({ ...payload, submittedAt: new Date().toISOString() });
    localStorage.setItem(CONTACT_MESSAGES_KEY, JSON.stringify(existing));
  } catch {}
}

document.addEventListener('DOMContentLoaded', () => {
  initFaqAccordion();

  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('contactFormStatus');
  const submitBtn = document.getElementById('contactSubmitBtn');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const payload = {
      name: document.getElementById('contactName').value.trim(),
      email: document.getElementById('contactEmail').value.trim(),
      phone: document.getElementById('contactPhone').value.trim(),
      subject: document.getElementById('contactSubject').value,
      orderId: document.getElementById('contactOrderId').value.trim(),
      message: document.getElementById('contactMessage').value.trim()
    };

    if (!payload.name || !payload.email || !payload.subject || !payload.message) {
      statusEl.className = 'contact-form-status error';
      statusEl.textContent = 'Please fill in all required fields.';
      statusEl.classList.remove('hidden');
      return;
    }

    const originalHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Sending...`;

    try {
      // Connects to Node.js backend once Phase 2 is running
      const res = await fetch(`${APP_CONFIG.API_BASE_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error('Backend unavailable');
    } catch {
      // Graceful local fallback while testing frontend standalone
      saveMessageLocally(payload);
    }

    submitBtn.disabled = false;
    submitBtn.innerHTML = originalHtml;
    form.reset();

    statusEl.className = 'contact-form-status success';
    statusEl.textContent = 'Thank you! Your message has been received. Our team will reply shortly.';
    statusEl.classList.remove('hidden');
    showToast('Message sent successfully!', 'success');
  });
});
