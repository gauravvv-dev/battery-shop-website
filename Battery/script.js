/* ============================================
   POWERZONE PRAYAGRAJ — script.js
   ============================================ */

/* ---- CONFIG (easy to edit) ---- */
const CONFIG = {
  phone: '+919876543210',
  whatsapp: '919876543210',
  shopName: 'PowerZone Prayagraj'
};

/* ============================================
   NAVBAR — scroll effect & hamburger
============================================ */
const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  updateActiveNavLink();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ---- Active nav link on scroll ---- */
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
}

/* ============================================
   HERO PARTICLES
============================================ */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = window.innerWidth < 768 ? 15 : 30;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.width = p.style.height = (Math.random() * 4 + 2) + 'px';
    p.style.animationDuration = (Math.random() * 10 + 8) + 's';
    p.style.animationDelay = (Math.random() * 8) + 's';
    container.appendChild(p);
  }
}
createParticles();

/* ============================================
   SCROLL REVEAL ANIMATION
============================================ */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, entry.target.dataset.delay || 0);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el, index) => {
    // stagger delay for grid children
    const parent = el.parentElement;
    const siblings = Array.from(parent.children).filter(c => c.classList.contains('reveal'));
    const idx = siblings.indexOf(el);
    el.dataset.delay = idx * 80;
    observer.observe(el);
  });
}
initReveal();

/* ============================================
   BATTERY FINDER TOOL
============================================ */
const batteryData = {
  car: {
    models: ['Maruti Suzuki Alto', 'Maruti Suzuki Swift', 'Hyundai i20', 'Hyundai Creta', 'Honda City', 'Toyota Innova', 'Mahindra Scorpio', 'Tata Nexon', 'Kia Seltos', 'Renault Kwid'],
    results: {
      default: [
        { name: 'Exide FFS0-FBINGO55', brand: 'Exide', ah: '55Ah', price: '₹4,200 – ₹4,800' },
        { name: 'Amaron Pro BL550LL', brand: 'Amaron', ah: '55Ah', price: '₹4,500 – ₹5,200' },
        { name: 'Livguard LS55B24LS', brand: 'Livguard', ah: '55Ah', price: '₹3,800 – ₹4,200' }
      ],
      suv: [
        { name: 'Exide Matrix 75Ah', brand: 'Exide', ah: '75Ah', price: '₹5,500 – ₹6,500' },
        { name: 'Amaron AAM-BL-0BH75D26R', brand: 'Amaron', ah: '75Ah', price: '₹5,800 – ₹6,800' },
        { name: 'Livguard LS75D26R', brand: 'Livguard', ah: '75Ah', price: '₹5,000 – ₹5,800' }
      ]
    }
  },
  bike: {
    models: ['Honda Activa 6G', 'Hero Splendor Plus', 'Bajaj Pulsar 150', 'Royal Enfield Bullet 350', 'TVS Apache 160', 'Yamaha FZ-S', 'Honda CB Shine', 'Hero HF Deluxe'],
    results: {
      default: [
        { name: 'Exide Bike Pro 2.5Ah', brand: 'Exide', ah: '2.5Ah', price: '₹450 – ₹600' },
        { name: 'Amaron Go Bike AGO-BH5', brand: 'Amaron', ah: '5Ah', price: '₹700 – ₹900' },
        { name: 'Okaya Power Series 9Ah', brand: 'Okaya', ah: '9Ah', price: '₹950 – ₹1,200' }
      ]
    }
  },
  inverter: {
    models: ['500VA (Home Small)', '750VA (Home Medium)', '1000VA (Home Large)', '1500VA (Office)', '2000VA (Heavy Load)'],
    results: {
      default: [
        { name: 'Luminous Red Charge 100Ah', brand: 'Luminous', ah: '100Ah Tall Tubular', price: '₹8,500 – ₹10,000' },
        { name: 'Exide Inva Master 150Ah', brand: 'Exide', ah: '150Ah Flat Plate', price: '₹9,000 – ₹11,000' },
        { name: 'Eastman Torpedo 120Ah', brand: 'Eastman', ah: '120Ah Tall Tubular', price: '₹7,500 – ₹9,000' }
      ]
    }
  },
  solar: {
    models: ['1kW System (Small Home)', '2kW System (Medium Home)', '3kW System (Large Home)', '5kW System (Villa/Office)', '10kW+ System (Commercial)'],
    results: {
      default: [
        { name: 'Luminous Mono PERC 335W', brand: 'Luminous', ah: '335W Panel × 3', price: '₹22,000 – ₹28,000' },
        { name: 'Microtek MTK 370M', brand: 'Microtek', ah: '370W Panel × 3', price: '₹24,000 – ₹30,000' },
        { name: 'Adani Solar 400W Mono', brand: 'Adani Solar', ah: '400W Panel × 3', price: '₹26,000 – ₹32,000' }
      ]
    }
  }
};

let currentCat = 'car';

// populate category buttons
document.querySelectorAll('.fopt').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.fopt').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCat = btn.dataset.cat;
    populateModels(currentCat);
    document.getElementById('finderResult').innerHTML = getPlaceholder();
    document.getElementById('extraStep').style.display = 'none';
  });
});

function populateModels(cat) {
  const sel = document.getElementById('modelSelect');
  const label = document.getElementById('modelLabel');
  const data = batteryData[cat];
  sel.innerHTML = '<option value="">-- Select --</option>';
  data.models.forEach(m => {
    const opt = document.createElement('option');
    opt.value = m; opt.textContent = m;
    sel.appendChild(opt);
  });
  label.textContent = cat === 'car' ? 'Car Model' :
                      cat === 'bike' ? 'Bike Model' :
                      cat === 'inverter' ? 'Inverter Capacity' : 'Solar System Size';
}

function getPlaceholder() {
  return `<div class="result-placeholder">
    <i class="fas fa-car-battery"></i>
    <p>Select your vehicle or device to see recommended batteries</p>
  </div>`;
}

function findBattery() {
  const model = document.getElementById('modelSelect').value;
  if (!model) {
    alert('Please select a model first.');
    return;
  }
  const data = batteryData[currentCat];
  const isSUV = ['Toyota Innova', 'Mahindra Scorpio', 'Tata Nexon', 'Kia Seltos', 'Hyundai Creta'].includes(model);
  const results = (isSUV && data.results.suv) ? data.results.suv : data.results.default;
  renderResults(model, results);
}

function renderResults(model, results) {
  const container = document.getElementById('finderResult');
  let html = `<div class="result-card">
    <h4><i class="fas fa-check-circle"></i> Recommended for: ${model}</h4>`;
  results.forEach(r => {
    html += `<div class="result-item">
      <div>
        <div>${r.name}</div>
        <div class="result-brand">${r.brand} · ${r.ah}</div>
      </div>
      <div class="result-price">${r.price}</div>
    </div>`;
  });
  html += `<button class="btn-enquire" style="margin-top:1rem;width:100%;justify-content:center"
    onclick="openEnquiry('${model} Battery')">
    <i class="fas fa-paper-plane"></i> Enquire About These
  </button></div>`;
  container.innerHTML = html;
}

// initialize
populateModels('car');
document.getElementById('finderResult').innerHTML = getPlaceholder();

/* ============================================
   ENQUIRY MODAL
============================================ */
function openEnquiry(product) {
  document.getElementById('modalProduct').textContent = product;
  const msg = encodeURIComponent(`Hello, I'm interested in: *${product}*. Please share details and pricing.`);
  document.getElementById('modalWA').href = `https://wa.me/${CONFIG.whatsapp}?text=${msg}`;
  document.getElementById('modalOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

// close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ============================================
   SMOOTH SCROLL for anchor links
============================================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    }
  });
});

/* ============================================
   COUNTER ANIMATION for hero stats
============================================ */
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.textContent.replace(/\D/g, ''));
    const suffix = el.textContent.replace(/[0-9]/g, '');
    let count = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      count = Math.min(count + step, target);
      el.textContent = count + suffix;
      if (count >= target) clearInterval(timer);
    }, 20);
  });
}

// trigger once hero is visible
const heroObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) { animateCounters(); heroObserver.disconnect(); }
}, { threshold: 0.5 });
const heroSection = document.getElementById('home');
if (heroSection) heroObserver.observe(heroSection);

/* ============================================
   BRANDS STRIP — pause on hover
============================================ */
const brandsInner = document.querySelector('.brands-inner');
if (brandsInner) {
  brandsInner.addEventListener('mouseenter', () => {
    brandsInner.style.animationPlayState = 'paused';
  });
  brandsInner.addEventListener('mouseleave', () => {
    brandsInner.style.animationPlayState = 'running';
  });
}

/* ============================================
   SOLAR SUN — speed up on hover
============================================ */
const solarSun = document.querySelector('.solar-sun');
if (solarSun) {
  solarSun.addEventListener('mouseenter', () => {
    solarSun.style.animationDuration = '1s';
  });
  solarSun.addEventListener('mouseleave', () => {
    solarSun.style.animationDuration = '8s';
  });
}

/* ============================================
   STICKY CTA BAR (mobile, shows after scroll)
============================================ */
function injectStickyBar() {
  if (window.innerWidth > 768) return;
  const bar = document.createElement('div');
  bar.id = 'stickyBar';
  bar.style.cssText = `
    position:fixed; bottom:0; left:0; right:0; z-index:990;
    display:flex; gap:0;
    transform:translateY(100%); transition:transform 0.35s ease;
  `;
  bar.innerHTML = `
    <a href="tel:${CONFIG.phone}" style="
      flex:1; background:#f59e0b; color:#0a0a0a;
      display:flex; align-items:center; justify-content:center; gap:0.5rem;
      font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:0.95rem;
      padding:0.9rem; letter-spacing:0.04em;">
      <i class="fas fa-phone"></i> CALL NOW
    </a>
    <a href="https://wa.me/${CONFIG.whatsapp}?text=Hello%2C%20I%20need%20help" target="_blank" style="
      flex:1; background:#25D366; color:#fff;
      display:flex; align-items:center; justify-content:center; gap:0.5rem;
      font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:0.95rem;
      padding:0.9rem; letter-spacing:0.04em;">
      <i class="fab fa-whatsapp"></i> WHATSAPP
    </a>`;
  document.body.appendChild(bar);
  window.addEventListener('scroll', () => {
    bar.style.transform = window.scrollY > 300 ? 'translateY(0)' : 'translateY(100%)';
  });
}
injectStickyBar();

/* ============================================
   PRODUCT CARD — subtle tilt on mouse move
============================================ */
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rx = ((y - cy) / cy) * 4;
    const ry = ((x - cx) / cx) * -4;
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ============================================
   INIT
============================================ */
updateActiveNavLink();
console.log('%c⚡ PowerZone Prayagraj — Loaded Successfully', 'color:#f59e0b;font-size:1rem;font-weight:bold;');
