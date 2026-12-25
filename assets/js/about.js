/* ==========================================================================
   TRIYATRI-TRADERS - ABOUT PAGE & FOUNDERS DATA (about.js)
   Easily update founder names, roles, bios, social links, and images here.
   ========================================================================== */

const FOUNDERS_DATA = [
  {
    name: 'Founder Name 1',
    role: 'Co-Founder & Managing Director',
    bio: 'Leads overall business strategy, supplier partnerships, and product curation to keep quality consistently high.',
    image: 'assets/images/founders/founder-1.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
    linkedin: '#',
    instagram: '#',
    email: 'founder1@yourdomain.com'
  },
  {
    name: 'Founder Name 2',
    role: 'Co-Founder & Operations Head',
    bio: 'Oversees inventory management, packaging standards, order fulfillment, and customer satisfaction across every order.',
    image: 'assets/images/founders/founder-2.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80',
    linkedin: '#',
    instagram: '#',
    email: 'founder2@yourdomain.com'
  },
  {
    name: 'Founder Name 3',
    role: 'Co-Founder & Technology Lead',
    bio: 'Builds and maintains the storefront, checkout security, and digital experience for smooth browsing on any device.',
    image: 'assets/images/founders/founder-3.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
    linkedin: '#',
    instagram: '#',
    email: 'founder3@yourdomain.com'
  }
];

function renderFounders() {
  const grid = document.getElementById('foundersGrid');
  if (!grid) return;

  grid.innerHTML = FOUNDERS_DATA.map(founder => `
    <article class="founder-card">
      <div class="founder-photo-wrap">
        <img
          src="${founder.image}"
          alt="${founder.name} — ${founder.role}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${founder.fallbackImage}';"
        >
      </div>
      <div class="founder-body">
        <div class="founder-role">${founder.role}</div>
        <h3>${founder.name}</h3>
        <p class="founder-bio">${founder.bio}</p>
        <div class="founder-socials">
          <a href="${founder.linkedin}" class="founder-social-link" aria-label="${founder.name} LinkedIn" target="_blank" rel="noopener">
            <i class="fa-brands fa-linkedin-in"></i>
          </a>
          <a href="${founder.instagram}" class="founder-social-link" aria-label="${founder.name} Instagram" target="_blank" rel="noopener">
            <i class="fa-brands fa-instagram"></i>
          </a>
          <a href="mailto:${founder.email}" class="founder-social-link" aria-label="Email ${founder.name}">
            <i class="fa-regular fa-envelope"></i>
          </a>
        </div>
      </div>
    </article>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderFounders();
});
