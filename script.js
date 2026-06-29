// =================================================================
// CLUB BRITANIA MORELIA · JS Premium
// =================================================================

(function() {
  'use strict';

  /* FOOTER YEAR */
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* NAVBAR SCROLL */
  const navbar = document.getElementById('navbar');
  function handleScroll() {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    // Back to top
    const btp = document.getElementById('backTop');
    if (btp) {
      if (window.scrollY > 600) btp.classList.add('show');
      else btp.classList.remove('show');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* MOBILE MENU */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      navToggle.textContent = navMenu.classList.contains('open') ? '✕' : '☰';
    });
    navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.textContent = '☰';
    }));
  }

  /* BACK TO TOP */
  const backTop = document.getElementById('backTop');
  if (backTop) {
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ===========================================================
     PARALLAX (multiple elements)
     =========================================================== */
  const parallaxEls = document.querySelectorAll('.hero-bg, .page-hero-bg, .parallax-bg');
  let ticking = false;
  function updateParallax() {
    parallaxEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      // Solo animar si está cerca del viewport
      if (rect.bottom > -200 && rect.top < window.innerHeight + 200) {
        const speed = el.dataset.speed || 0.3;
        const offset = (rect.top * speed);
        el.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
    });
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });

  /* ===========================================================
     SCROLL REVEAL
     =========================================================== */
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const ioObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        ioObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  reveals.forEach(el => ioObs.observe(el));

  /* ===========================================================
     COUNTERS
     =========================================================== */
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const duration = 1800;
    const startTime = performance.now();
    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      const value = target * eased;
      el.textContent = Number.isInteger(target)
        ? Math.floor(value).toLocaleString('es-MX')
        : value.toFixed(1);
      if (progress < 1) requestAnimationFrame(update);
      else {
        el.textContent = Number.isInteger(target)
          ? target.toLocaleString('es-MX')
          : target.toFixed(1);
      }
    }
    requestAnimationFrame(update);
  }
  const counterEls = document.querySelectorAll('[data-target]');
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  counterEls.forEach(el => counterObs.observe(el));

  /* ===========================================================
     MAGNETIC BUTTONS
     =========================================================== */
  document.querySelectorAll('.btn-primary, .nav-cta').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });

  /* ===========================================================
     SMOOTH SCROLL
     =========================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ===========================================================
     LIGHTBOX GALLERY
     =========================================================== */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let currentIdx = 0;
  const galleryImages = [];

  if (galleryItems.length && lightbox) {
    galleryItems.forEach((item, idx) => {
      const img = item.querySelector('img');
      if (img) galleryImages.push(img.src);
      item.addEventListener('click', () => openLightbox(idx));
    });
  }

  function openLightbox(idx) {
    currentIdx = idx;
    lightboxImg.src = galleryImages[currentIdx];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
  function navLightbox(dir) {
    currentIdx = (currentIdx + dir + galleryImages.length) % galleryImages.length;
    lightboxImg.style.opacity = 0;
    setTimeout(() => {
      lightboxImg.src = galleryImages[currentIdx];
      lightboxImg.style.opacity = 1;
    }, 150);
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => navLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => navLightbox(1));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navLightbox(-1);
    if (e.key === 'ArrowRight') navLightbox(1);
  });

  /* ===========================================================
     VIDEO BLOCK (play on click)
     =========================================================== */
  const videoPoster = document.querySelector('.video-poster');
  if (videoPoster) {
    videoPoster.addEventListener('click', () => {
      const wrapper = videoPoster.parentElement;
      const videoSrc = videoPoster.dataset.video;
      if (videoSrc) {
        const iframe = document.createElement('iframe');
        iframe.src = `${videoSrc}?autoplay=1`;
        iframe.setAttribute('allow', 'autoplay; encrypted-media');
        iframe.setAttribute('allowfullscreen', '');
        iframe.style.width = '100%';
        iframe.style.height = '100%';
        iframe.style.border = '0';
        wrapper.appendChild(iframe);
      }
      videoPoster.classList.add('hidden');
    });
  }

  /* ===========================================================
     TOAST
     =========================================================== */
  const toast = document.getElementById('toast');
  function showToast(msg, type = '') {
    if (!toast) return;
    toast.textContent = (type === 'success' ? '✓ ' : '') + msg;
    toast.className = 'toast show';
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('show'), 3200);
  }
  window.showToast = showToast;

  /* ===========================================================
     ACTIVE NAV LINK
     =========================================================== */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* ===========================================================
     LOG
     =========================================================== */
  console.log(
    '%c🏛️ Club Britania Morelia %c· 1985 → presente',
    'color:#003b8e;font-weight:900;font-size:18px',
    'color:#4a5b7a;font-size:14px'
  );
})();
