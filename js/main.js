/* ===== NAV SCROLL ===== */
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

/* ===== ANTIGRAVITY BERRIES GENERATOR ===== */
function createBerries(containerId, count) {
  const container = document.getElementById(containerId);
  if (!container) return;
  for (let i = 0; i < count; i++) {
    const b = document.createElement('div');
    b.className = 'berry-float';
    const size = 12 + Math.random() * 18;
    b.style.cssText = `
      width:${size}px;height:${size}px;
      left:${5 + Math.random() * 90}%;
      top:${5 + Math.random() * 90}%;
      opacity:${0.5 + Math.random() * 0.5};
      animation:berryFloat${Math.floor(Math.random()*3)+1} ${5+Math.random()*4}s ease-in-out ${Math.random()*3}s infinite;
    `;
    container.appendChild(b);
  }
}
createBerries('hero-berries', 12);
createBerries('story-berries', 6);

/* Berry float keyframes injected via JS */
const styleEl = document.createElement('style');
styleEl.textContent = `
@keyframes berryFloat1 {
  0%,100%{transform:translateY(0) rotate(0deg) scale(1)}
  33%{transform:translateY(-22px) rotate(15deg) scale(1.05)}
  66%{transform:translateY(-10px) rotate(-8deg) scale(.97)}
}
@keyframes berryFloat2 {
  0%,100%{transform:translateY(0) rotate(0deg)}
  40%{transform:translateY(-28px) rotate(-20deg)}
  80%{transform:translateY(-6px) rotate(10deg)}
}
@keyframes berryFloat3 {
  0%,100%{transform:translateY(0) rotate(0deg) translateX(0)}
  50%{transform:translateY(-18px) rotate(25deg) translateX(8px)}
}
`;
document.head.appendChild(styleEl);

/* ===== PRODUCT CARD BERRIES ===== */
document.querySelectorAll('.product-card__berries').forEach(container => {
  const count = parseInt(container.dataset.count) || 5;
  for (let i = 0; i < count; i++) {
    const b = document.createElement('div');
    b.className = 'berry-float';
    const size = 8 + Math.random() * 12;
    b.style.cssText = `
      width:${size}px;height:${size}px;
      left:${10 + Math.random() * 80}%;
      top:${10 + Math.random() * 80}%;
      opacity:${0.3 + Math.random() * 0.4};
      animation:berryFloat${Math.floor(Math.random()*3)+1} ${6+Math.random()*4}s ease-in-out ${Math.random()*4}s infinite;
    `;
    container.appendChild(b);
  }
});

/* ===== VIDEO MODAL ===== */
const playBtn = document.getElementById('video-play-btn');
const modal = document.getElementById('video-modal');
const backdrop = document.getElementById('video-modal-backdrop');
const closeBtn = document.getElementById('video-modal-close');
const video = document.getElementById('brand-video');

function openModal() {
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  if (video) video.play();
}
function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
  if (video) { video.pause(); video.currentTime = 0; }
}
if (playBtn) playBtn.addEventListener('click', openModal);
if (backdrop) backdrop.addEventListener('click', closeModal);
if (closeBtn) closeBtn.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ===== NEWSLETTER FORM ===== */
const form = document.getElementById('newsletter-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletter-email');
    const btn = form.querySelector('.newsletter__btn');
    const originalText = btn.textContent;
    btn.textContent = 'Subscribing...';
    btn.style.background = '#4a7a5a';
    btn.disabled = true;

    const formData = new FormData();
    formData.append('Email', emailInput.value);
    formData.append('_subject', 'New Newsletter Subscription');
    formData.append('_captcha', 'false');

    fetch('https://formsubmit.co/ajax/aviralkumar9793@gmail.com', {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
    })
    .then(response => response.json())
    .then(async data => {
        // Also save to Firebase
        try {
          const { addSubscriber } = await import('./firebase-config.js');
          await addSubscriber(emailInput.value);
        } catch (fbErr) {
          console.error("Firebase save failed", fbErr);
        }

        btn.textContent = 'Subscribed ✓';
        emailInput.value = '';
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.disabled = false;
        }, 3000);
    })
    .catch(err => {
        btn.textContent = 'Error!';
        btn.style.background = '#d9534f';
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.disabled = false;
        }, 3000);
    });
  });
}

/* ===== CART COUNTER ===== */
let cartCount = 0;
const cartEl = document.querySelector('.nav__cart');
document.querySelectorAll('[id^="add-"]').forEach(btn => {
  btn.addEventListener('click', () => {
    cartCount++;
    if (cartEl) cartEl.textContent = `Cart (${cartCount})`;
    btn.textContent = 'Added ✓';
    btn.style.background = '#4a7a5a';
    setTimeout(() => {
      btn.textContent = 'Add to Cart';
      btn.style.background = '';
    }, 1800);
  });
});

/* ===== SCROLL REVEAL ===== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.review-card, .feature-card, .process__step, .story__pillar, .product-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .6s var(--ease), transform .6s var(--ease)';
  observer.observe(el);
});
