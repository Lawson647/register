/* ===== Factory Eats - Main Application JS ===== */

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initHeader();
  initMobileMenu();
  initDarkMode();
  initCounters();
  initMap();
  initPartnersMap();
  initMenuFilters();
  initContactForm();
  initFAQ();
  initActiveNav();
});

/* ===== SCROLL ANIMATIONS ===== */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in, .fade-in-delay').forEach(el => observer.observe(el));
}

/* ===== HEADER ===== */
function initHeader() {
  const header = document.getElementById('main-header');
  if (!header) return;
  
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  }, { passive: true });
}

/* ===== MOBILE MENU ===== */
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
    const icon = btn.querySelector('i');
    if (menu.classList.contains('hidden')) {
      icon.className = 'fas fa-bars text-xl';
    } else {
      icon.className = 'fas fa-times text-xl';
    }
  });

  // Close on link click
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
      btn.querySelector('i').className = 'fas fa-bars text-xl';
    });
  });
}

/* ===== DARK MODE ===== */
function initDarkMode() {
  const toggle = document.getElementById('dark-mode-toggle');
  if (!toggle) return;

  const saved = localStorage.getItem('darkMode');
  if (saved === 'true') {
    document.body.classList.add('dark-mode');
    toggle.querySelector('i').className = 'fas fa-sun text-lg';
  }

  toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
    toggle.querySelector('i').className = isDark ? 'fas fa-sun text-lg' : 'fas fa-moon text-lg';
  });
}

/* ===== COUNTER ANIMATION ===== */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.getAttribute('data-target'));
        animateCounter(counter, target);
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function animateCounter(el, target) {
  let current = 0;
  const increment = target / 60;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, 25);
}

/* ===== PARTNERS DATA ===== */
const partnersData = [
  { id: 1, name: "Smash & Co - Aureilhan", city: "Aureilhan", region: "occitanie", lat: 43.2333, lng: 0.0667, capacity: "25 cmd/jour", type: "food-truck", status: "active", phone: "+33600000001" },
  { id: 2, name: "Le Comptoir Parisien", city: "Paris 1er", region: "ile-de-france", lat: 48.8566, lng: 2.3522, capacity: "40 cmd/jour", type: "dark-kitchen", status: "active", phone: "+33600000002" },
  { id: 3, name: "Lyon Street Food", city: "Lyon 3e", region: "auvergne-rhone-alpes", lat: 45.7640, lng: 4.8357, capacity: "35 cmd/jour", type: "restaurant", status: "active", phone: "+33600000003" },
  { id: 4, name: "Marseille Grill House", city: "Marseille 1er", region: "provence", lat: 43.2965, lng: 5.3698, capacity: "30 cmd/jour", type: "food-truck", status: "active", phone: "+33600000004" },
  { id: 5, name: "Toulouse Burger Lab", city: "Toulouse", region: "occitanie", lat: 43.6047, lng: 1.4442, capacity: "20 cmd/jour", type: "restaurant", status: "active", phone: "+33600000005" },
  { id: 6, name: "Bordeaux Kitchen", city: "Bordeaux", region: "nouvelle-aquitaine", lat: 44.8378, lng: -0.5792, capacity: "28 cmd/jour", type: "dark-kitchen", status: "active", phone: "+33600000006" },
  { id: 7, name: "Lille Food Factory", city: "Lille", region: "hauts-de-france", lat: 50.6292, lng: 3.0573, capacity: "22 cmd/jour", type: "food-truck", status: "active", phone: "+33600000007" },
  { id: 8, name: "Nice Riviera Eats", city: "Nice", region: "provence", lat: 43.7102, lng: 7.2620, capacity: "18 cmd/jour", type: "restaurant", status: "active", phone: "+33600000008" },
  { id: 9, name: "Nantes Urban Kitchen", city: "Nantes", region: "pays-de-la-loire", lat: 47.2184, lng: -1.5536, capacity: "24 cmd/jour", type: "dark-kitchen", status: "active", phone: "+33600000009" },
  { id: 10, name: "Strasbourg Gourmet", city: "Strasbourg", region: "grand-est", lat: 48.5734, lng: 7.7521, capacity: "15 cmd/jour", type: "restaurant", status: "active", phone: "+33600000010" },
  { id: 11, name: "Montpellier Fresh", city: "Montpellier", region: "occitanie", lat: 43.6108, lng: 3.8767, capacity: "20 cmd/jour", type: "food-truck", status: "active", phone: "+33600000011" },
  { id: 12, name: "Rennes Food Hub", city: "Rennes", region: "bretagne", lat: 48.1173, lng: -1.6778, capacity: "16 cmd/jour", type: "dark-kitchen", status: "active", phone: "+33600000012" },
];

/* ===== MAP (HOME TEASER) ===== */
function initMap() {
  const mapEl = document.getElementById('map-teaser');
  if (!mapEl) return;

  // Load Leaflet
  loadLeaflet(() => {
    const map = L.map('map-teaser', {
      scrollWheelZoom: false,
      dragging: !L.Browser.mobile,
      zoomControl: true
    }).setView([46.6034, 2.3488], 6);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
      maxZoom: 19
    }).addTo(map);

    // Add markers
    partnersData.forEach(p => {
      const icon = L.divIcon({
        className: '',
        html: `<div class="custom-marker"><i class="fas fa-utensils"></i></div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -36]
      });

      L.marker([p.lat, p.lng], { icon })
        .addTo(map)
        .bindPopup(`
          <div class="custom-popup">
            <h3>${p.name}</h3>
            <p><i class="fas fa-map-pin" style="color:#FF6B35;margin-right:6px;"></i>${p.city}</p>
            <p><i class="fas fa-box" style="color:#28A745;margin-right:6px;"></i>${p.capacity}</p>
          </div>
        `);
    });

    setTimeout(() => map.invalidateSize(), 100);
  });
}

/* ===== PARTNERS MAP (Full Page) ===== */
let partnersMap = null;
let markers = [];

function initPartnersMap() {
  const mapEl = document.getElementById('partners-map');
  if (!mapEl) return;

  loadLeaflet(() => {
    partnersMap = L.map('partners-map', {
      scrollWheelZoom: true,
      zoomControl: true
    }).setView([46.6034, 2.3488], 6);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
      maxZoom: 19
    }).addTo(partnersMap);

    addPartnersMarkers(partnersData);
    renderPartnersGrid(partnersData);
    initPartnerFilters();

    setTimeout(() => partnersMap.invalidateSize(), 100);
  });
}

function addPartnersMarkers(data) {
  // Clear
  markers.forEach(m => partnersMap.removeLayer(m));
  markers = [];

  const typeColors = {
    'food-truck': '#FF6B35',
    'restaurant': '#28A745',
    'dark-kitchen': '#6366F1'
  };

  const typeIcons = {
    'food-truck': 'fa-truck',
    'restaurant': 'fa-store',
    'dark-kitchen': 'fa-warehouse'
  };

  data.forEach(p => {
    const color = typeColors[p.type] || '#FF6B35';
    const iconClass = typeIcons[p.type] || 'fa-utensils';

    const icon = L.divIcon({
      className: '',
      html: `<div class="custom-marker" style="background:${color}"><i class="fas ${iconClass}"></i></div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 36],
      popupAnchor: [0, -36]
    });

    const typeLabel = p.type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());

    const marker = L.marker([p.lat, p.lng], { icon })
      .addTo(partnersMap)
      .bindPopup(`
        <div class="custom-popup">
          <h3>${p.name}</h3>
          <p><i class="fas fa-map-pin" style="color:${color};margin-right:6px;"></i>${p.city}</p>
          <p><i class="fas fa-box" style="color:#28A745;margin-right:6px;"></i>${p.capacity}</p>
          <span class="badge" style="background:${color}20;color:${color}">${typeLabel}</span>
          <div style="margin-top:10px;">
            <a href="https://wa.me/${p.phone.replace('+','')}" target="_blank" style="display:inline-flex;align-items:center;gap:6px;background:#25D366;color:white;padding:6px 14px;border-radius:20px;font-size:12px;font-weight:600;text-decoration:none;">
              <i class="fab fa-whatsapp"></i> Contacter
            </a>
          </div>
        </div>
      `);

    markers.push(marker);
  });
}

function renderPartnersGrid(data) {
  const grid = document.getElementById('partners-grid');
  if (!grid) return;

  const typeColors = {
    'food-truck': { bg: 'bg-orange-50', text: 'text-primary', icon: 'fa-truck' },
    'restaurant': { bg: 'bg-green-50', text: 'text-accent', icon: 'fa-store' },
    'dark-kitchen': { bg: 'bg-indigo-50', text: 'text-indigo-600', icon: 'fa-warehouse' }
  };

  grid.innerHTML = data.map(p => {
    const style = typeColors[p.type] || typeColors['food-truck'];
    const typeLabel = p.type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
    return `
      <div class="partner-card bg-white rounded-2xl p-6 shadow-sm cursor-pointer border border-gray-100 hover:border-primary/20" data-lat="${p.lat}" data-lng="${p.lng}" data-id="${p.id}">
        <div class="flex items-start justify-between mb-3">
          <div class="w-10 h-10 ${style.bg} rounded-xl flex items-center justify-center">
            <i class="fas ${style.icon} ${style.text}"></i>
          </div>
          <span class="flex items-center gap-1 text-xs font-medium ${style.text} ${style.bg} px-2.5 py-1 rounded-full">
            ${typeLabel}
          </span>
        </div>
        <h3 class="font-poppins font-bold text-lg text-secondary mb-1">${p.name}</h3>
        <p class="text-gray-500 text-sm mb-3"><i class="fas fa-map-pin text-primary mr-1"></i>${p.city}</p>
        <div class="flex items-center justify-between">
          <span class="text-xs text-gray-400"><i class="fas fa-box mr-1"></i>${p.capacity}</span>
          <span class="w-2.5 h-2.5 bg-accent rounded-full"></span>
        </div>
      </div>
    `;
  }).join('');

  // Click to fly
  grid.querySelectorAll('.partner-card').forEach(card => {
    card.addEventListener('click', () => {
      const lat = parseFloat(card.dataset.lat);
      const lng = parseFloat(card.dataset.lng);
      if (partnersMap) {
        partnersMap.flyTo([lat, lng], 13, { duration: 1 });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
}

function initPartnerFilters() {
  const regionFilter = document.getElementById('filter-region');
  const typeFilter = document.getElementById('filter-type');
  if (!regionFilter || !typeFilter) return;

  const applyFilters = () => {
    const region = regionFilter.value;
    const type = typeFilter.value;
    
    let filtered = partnersData;
    if (region !== 'all') filtered = filtered.filter(p => p.region === region);
    if (type !== 'all') filtered = filtered.filter(p => p.type === type);
    
    addPartnersMarkers(filtered);
    renderPartnersGrid(filtered);

    if (filtered.length > 0) {
      const bounds = L.latLngBounds(filtered.map(p => [p.lat, p.lng]));
      partnersMap.fitBounds(bounds, { padding: [50, 50], maxZoom: 10 });
    }
  };

  regionFilter.addEventListener('change', applyFilters);
  typeFilter.addEventListener('change', applyFilters);
}

/* ===== MENU FILTERS ===== */
function initMenuFilters() {
  const filters = document.querySelectorAll('.menu-filter');
  const items = document.querySelectorAll('.menu-item');
  if (!filters.length) return;

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(f => f.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.filter;
      items.forEach(item => {
        if (cat === 'all' || item.dataset.category === cat) {
          item.classList.remove('hidden-filter');
        } else {
          item.classList.add('hidden-filter');
        }
      });
    });
  });
}

/* ===== CONTACT FORM ===== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Reset errors
    form.querySelectorAll('.error-msg').forEach(el => el.classList.add('hidden'));
    form.querySelectorAll('input, textarea, select').forEach(el => el.classList.remove('border-red-500'));

    // Validate
    let valid = true;
    const fields = ['nom', 'prenom', 'restaurant', 'ville', 'telephone', 'email'];
    
    fields.forEach(field => {
      const input = document.getElementById(field);
      if (!input.value.trim()) {
        showFieldError(field);
        valid = false;
      }
    });

    // Email validation
    const emailInput = document.getElementById('email');
    if (emailInput.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
      showFieldError('email', 'Email invalide');
      valid = false;
    }

    // Phone validation
    const phoneInput = document.getElementById('telephone');
    if (phoneInput.value.trim() && !/^[\+]?[(]?[0-9]{1,4}[)]?[-\s\./0-9]*$/.test(phoneInput.value)) {
      showFieldError('telephone', 'Numéro invalide');
      valid = false;
    }

    // RGPD
    const rgpd = document.getElementById('rgpd');
    if (!rgpd.checked) {
      const rgpdError = document.querySelector('[data-field="rgpd"]');
      if (rgpdError) rgpdError.classList.remove('hidden');
      valid = false;
    }

    if (!valid) return;

    // Submit
    const submitBtn = document.getElementById('submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<div class="spinner"></div> Envoi en cours...';
    submitBtn.disabled = true;

    try {
      const data = {
        nom: document.getElementById('nom').value.trim(),
        prenom: document.getElementById('prenom').value.trim(),
        restaurant: document.getElementById('restaurant').value.trim(),
        ville: document.getElementById('ville').value.trim(),
        telephone: document.getElementById('telephone').value.trim(),
        email: document.getElementById('email').value.trim(),
        message: document.getElementById('message').value.trim(),
      };

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const result = await res.json();
      
      if (result.success) {
        showModal('success-modal');
        form.reset();
      } else {
        showErrorModal(result.error || 'Erreur lors de l\'envoi.');
      }
    } catch (err) {
      showErrorModal('Erreur réseau. Vérifiez votre connexion.');
    } finally {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }
  });
}

function showFieldError(field, msg) {
  const input = document.getElementById(field);
  const error = document.querySelector(`.error-msg[data-field="${field}"]`);
  if (input) input.classList.add('border-red-500');
  if (error) {
    if (msg) error.textContent = msg;
    error.classList.remove('hidden');
  }
}

function showModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('hidden');
  setTimeout(() => {
    const content = modal.querySelector('#modal-content');
    if (content) {
      content.classList.remove('scale-95', 'opacity-0');
      content.classList.add('scale-100', 'opacity-100');
    }
  }, 10);
}

function hideModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('hidden');
}

function showErrorModal(msg) {
  const errMsg = document.getElementById('error-modal-msg');
  if (errMsg) errMsg.textContent = msg;
  const modal = document.getElementById('error-modal');
  if (modal) modal.classList.remove('hidden');
}

// Modal close handlers
document.addEventListener('click', (e) => {
  if (e.target.id === 'modal-overlay' || e.target.id === 'close-modal' || e.target.id === 'modal-ok-btn') {
    hideModal('success-modal');
  }
  if (e.target.id === 'error-modal-overlay' || e.target.id === 'close-error-modal' || e.target.id === 'error-ok-btn') {
    hideModal('error-modal');
  }
});

/* ===== FAQ ===== */
function initFAQ() {
  document.querySelectorAll('.faq-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-answer').classList.add('hidden');
      });

      if (!isOpen) {
        item.classList.add('open');
        answer.classList.remove('hidden');
      }
    });
  });
}

/* ===== ACTIVE NAV ===== */
function initActiveNav() {
  const path = window.location.pathname;
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '/' && href === '/')) {
      link.classList.add('active');
    }
  });
}

/* ===== LEAFLET LOADER ===== */
function loadLeaflet(callback) {
  if (typeof L !== 'undefined') {
    callback();
    return;
  }

  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
  document.head.appendChild(css);

  const script = document.createElement('script');
  script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
  script.onload = callback;
  document.head.appendChild(script);
}
