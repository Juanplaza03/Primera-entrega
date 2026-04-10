document.addEventListener('DOMContentLoaded', () => {
  AOS.init({ duration: 650, once: true, offset: 80, easing: 'ease-out-cubic' });

  lightbox.option({ resizeDuration: 300, wrapAround: true, albumLabel: 'Imagen %1 de %2' });

  initNavbar();
  initCounters();
  initProductFilter();
  initContactForm();
  initBackToTop();
  initNavHighlight();
});

function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  if (!counters.length) return;

  let counted = false;

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !counted) {
      counted = true;
      counters.forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        let current = 0;
        const step = target / (1800 / 16);
        const tick = () => {
          current += step;
          if (current >= target) { el.textContent = target; return; }
          el.textContent = Math.floor(current);
          requestAnimationFrame(tick);
        };
        tick();
      });
      observer.disconnect();
    }
  }, { threshold: 0.5 });

  const statsBlock = document.querySelector('.hero-stats');
  if (statsBlock) observer.observe(statsBlock);
}

function initProductFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const products = document.querySelectorAll('.product-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      products.forEach(card => {
        card.style.display = (filter === 'all' || card.dataset.type === filter) ? 'flex' : 'none';
      });
    });
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  const feedbackEl = document.getElementById('formMsg');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    const message = form.querySelector('#message').value.trim();
    const btn = form.querySelector('button[type="submit"]');

    feedbackEl.className = 'form-feedback';

    if (!name) { showFeedback('Por favor, ingresa tu nombre.', 'error'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showFeedback('Ingresa un correo válido.', 'error'); return; }
    if (message.length < 10) { showFeedback('El mensaje debe tener al menos 10 caracteres.', 'error'); return; }

    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';
    await new Promise(r => setTimeout(r, 1800));
    btn.disabled = false;
    btn.innerHTML = 'Enviar mensaje <i class="fa-solid fa-paper-plane"></i>';
    showFeedback(`¡Gracias, ${name}! Tu mensaje fue enviado correctamente.`, 'success');
    form.reset();
  });

  function showFeedback(msg, type) {
    feedbackEl.textContent = msg;
    feedbackEl.className = `form-feedback ${type}`;
  }
}

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { threshold: 0.35, rootMargin: '-80px 0px -30% 0px' });

  sections.forEach(s => observer.observe(s));
}