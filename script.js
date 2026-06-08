/**
 * ═══════════════════════════════════════════════════════════
 * MUNHOZ FILHO — SOCIEDADE DE ADVOGADOS
 * Premium Law Firm Landing Page · JavaScript
 * ═══════════════════════════════════════════════════════════
 * Features:
 *  1. Lucide icons initialization
 *  2. Fixed header scroll behavior
 *  3. Mobile menu toggle
 *  4. Smooth scroll for anchor links
 *  5. Intersection Observer reveal animations
 *  6. Testimonial slider (auto-play, dots, prev/next)
 *  7. Contact form validation & submission
 *  8. Back-to-top button
 *  9. Footer year auto-update
 * ═══════════════════════════════════════════════════════════
 */

'use strict';

/* ─────────────────────────────────────────────────────────
   UTILITY HELPERS
───────────────────────────────────────────────────────── */

/**
 * Safely query a single DOM element, returns null if not found.
 * @param {string} selector
 * @param {Element} [ctx=document]
 * @returns {Element|null}
 */
const qs = (selector, ctx = document) => ctx.querySelector(selector);

/**
 * Safely query all matching DOM elements.
 * @param {string} selector
 * @param {Element} [ctx=document]
 * @returns {NodeList}
 */
const qsa = (selector, ctx = document) => ctx.querySelectorAll(selector);

/**
 * Debounce: delays function execution until after `wait` ms
 * since the last invocation.
 * @param {Function} fn
 * @param {number} wait
 * @returns {Function}
 */
const debounce = (fn, wait = 150) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
};


/* ─────────────────────────────────────────────────────────
   1. LUCIDE ICONS INITIALIZATION
───────────────────────────────────────────────────────── */

/**
 * Wait for Lucide to load (it's loaded via defer) and initialize.
 */
function initLucideIcons() {
  if (typeof lucide !== 'undefined' && lucide.createIcons) {
    lucide.createIcons();
  } else {
    // Retry after a short delay if not yet loaded
    setTimeout(initLucideIcons, 100);
  }
}


/* ─────────────────────────────────────────────────────────
   2. HEADER SCROLL BEHAVIOR
───────────────────────────────────────────────────────── */

/**
 * Adds `.scrolled` class to header when page is scrolled
 * past a threshold, triggering the border + shadow styles.
 */
function initHeader() {
  const header = qs('#site-header');
  if (!header) return;

  const SCROLL_THRESHOLD = 20;

  const updateHeader = () => {
    if (window.scrollY > SCROLL_THRESHOLD) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader(); // run once on load
}


/* ─────────────────────────────────────────────────────────
   3. MOBILE MENU TOGGLE
───────────────────────────────────────────────────────── */

/**
 * Toggles the mobile navigation menu open/closed.
 * Manages aria attributes for accessibility.
 */
function initMobileMenu() {
  const hamburger = qs('#hamburger');
  const mobileMenu = qs('#mobile-menu');
  if (!hamburger || !mobileMenu) return;

  const mobileLinks = qsa('.mobile-nav-link, .mobile-cta', mobileMenu);

  const openMenu = () => {
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  // Close menu when any link is clicked
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMenu();
      hamburger.focus();
    }
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (
      mobileMenu.classList.contains('open') &&
      !hamburger.contains(e.target) &&
      !mobileMenu.contains(e.target)
    ) {
      closeMenu();
    }
  });
}


/* ─────────────────────────────────────────────────────────
   4. SMOOTH SCROLL FOR ANCHOR LINKS
───────────────────────────────────────────────────────── */

/**
 * Handles smooth scrolling for all internal anchor links.
 * Accounts for the fixed header height offset.
 */
function initSmoothScroll() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const targetId = link.getAttribute('href');
    if (targetId === '#') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetEl = qs(targetId);
    if (!targetEl) return;

    e.preventDefault();

    const headerHeight = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--header-h') || '80'
    );

    const top = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  });
}


/* ─────────────────────────────────────────────────────────
   5. REVEAL ANIMATIONS (Intersection Observer)
───────────────────────────────────────────────────────── */

/**
 * Observes `.reveal` elements and adds `.visible` class
 * when they enter the viewport, triggering CSS animations.
 * Respects `prefers-reduced-motion`.
 */
function initRevealAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const revealEls = qsa('.reveal');
  if (!revealEls.length) return;

  // If reduced motion is preferred, make everything visible immediately
  if (prefersReducedMotion) {
    revealEls.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // once visible, stop observing
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealEls.forEach(el => observer.observe(el));
}


/* ─────────────────────────────────────────────────────────
   6. TESTIMONIAL SLIDER
───────────────────────────────────────────────────────── */

/**
 * Initializes an auto-playing testimonial slider.
 * Features:
 *  - Touch/swipe support
 *  - Keyboard arrow navigation
 *  - Dot indicators
 *  - Auto-play with pause on hover/focus
 *  - Fully accessible (aria-live, aria-label)
 */
function initSlider() {
  const track = qs('#sliderTrack');
  const prevBtn = qs('#sliderPrev');
  const nextBtn = qs('#sliderNext');
  const dotsContainer = qs('#sliderDots');

  if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

  const slides = qsa('.testimonial-slide', track);
  const totalSlides = slides.length;
  let currentIndex = 0;
  let autoPlayTimer = null;
  const AUTO_PLAY_INTERVAL = 5500;

  // Create dot indicators
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Ir para depoimento ${i + 1}`);
    dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    dot.dataset.index = i;

    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  const dots = qsa('.slider-dot', dotsContainer);

  /**
   * Moves the slider to the specified index.
   * @param {number} index
   */
  function goToSlide(index) {
    currentIndex = (index + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Update slides aria
    slides.forEach((slide, i) => {
      slide.setAttribute('aria-hidden', i !== currentIndex ? 'true' : 'false');
    });

    // Update dots
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
      dot.setAttribute('aria-selected', i === currentIndex ? 'true' : 'false');
    });
  }

  function goNext() { goToSlide(currentIndex + 1); }
  function goPrev() { goToSlide(currentIndex - 1); }

  // Auto-play
  function startAutoPlay() {
    stopAutoPlay();
    autoPlayTimer = setInterval(goNext, AUTO_PLAY_INTERVAL);
  }

  function stopAutoPlay() {
    clearInterval(autoPlayTimer);
    autoPlayTimer = null;
  }

  // Button events
  nextBtn.addEventListener('click', () => { goNext(); startAutoPlay(); });
  prevBtn.addEventListener('click', () => { goPrev(); startAutoPlay(); });

  // Keyboard navigation on the slider wrapper
  const sliderWrapper = track.closest('.slider-wrapper');
  if (sliderWrapper) {
    sliderWrapper.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { goNext(); startAutoPlay(); }
      if (e.key === 'ArrowLeft') { goPrev(); startAutoPlay(); }
    });

    // Pause on hover / focus
    sliderWrapper.addEventListener('mouseenter', stopAutoPlay);
    sliderWrapper.addEventListener('mouseleave', startAutoPlay);
    sliderWrapper.addEventListener('focusin', stopAutoPlay);
    sliderWrapper.addEventListener('focusout', startAutoPlay);
  }

  // Touch / swipe support
  let touchStartX = 0;
  let touchEndX = 0;
  const SWIPE_THRESHOLD = 50;

  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const delta = touchStartX - touchEndX;

    if (Math.abs(delta) > SWIPE_THRESHOLD) {
      delta > 0 ? goNext() : goPrev();
      startAutoPlay();
    }
  }, { passive: true });

  // Initialize
  goToSlide(0);
  startAutoPlay();
}


/* ─────────────────────────────────────────────────────────
   7. CONTACT FORM VALIDATION & SUBMISSION
───────────────────────────────────────────────────────── */

/**
 * Handles contact form validation with inline error messages
 * and a simulated async submission with loading state.
 */
function initContactForm() {
  const form = qs('#contactForm');
  if (!form) return;

  const submitBtn = qs('#submitBtn', form);
  const successMsg = qs('#formSuccess', form);

  /**
   * Validates a single form field.
   * @param {HTMLElement} field
   * @returns {boolean} isValid
   */
  function validateField(field) {
    const errorEl = qs(`#${field.id}-error`);
    let errorMsg = '';

    field.classList.remove('error');

    if (field.required && !field.value.trim()) {
      errorMsg = 'Este campo é obrigatório.';
    } else if (field.type === 'email' && field.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(field.value)) {
        errorMsg = 'Por favor, insira um e-mail válido.';
      }
    } else if (field.tagName === 'SELECT' && field.required && !field.value) {
      errorMsg = 'Por favor, selecione uma opção.';
    } else if (field.id === 'message' && field.value.trim().length < 10) {
      errorMsg = 'Mensagem muito curta. Descreva melhor sua situação.';
    }

    if (errorMsg) {
      field.classList.add('error');
      if (errorEl) errorEl.textContent = errorMsg;
      return false;
    }

    if (errorEl) errorEl.textContent = '';
    return true;
  }

  /**
   * Validates all required fields in the form.
   * @returns {boolean} allValid
   */
  function validateForm() {
    const fields = qsa('input[required], select[required], textarea[required]', form);
    let isValid = true;
    let firstInvalid = null;

    fields.forEach(field => {
      const fieldValid = validateField(field);
      if (!fieldValid && !firstInvalid) {
        firstInvalid = field;
        isValid = false;
      }
    });

    // Focus first invalid field for accessibility
    if (firstInvalid) {
      firstInvalid.focus();
    }

    return isValid;
  }

  // Inline validation on blur (not on keypress — better UX)
  qsa('input, select, textarea', form).forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      // Clear error as soon as user starts fixing it
      if (field.classList.contains('error')) {
        validateField(field);
      }
    });
  });

  /**
   * Simulates form submission.
   * In production: replace the setTimeout with a real fetch() call.
   */
  async function simulateSubmit() {
    return new Promise((resolve) => setTimeout(resolve, 1800));
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    try {
      await simulateSubmit();

      // Success state
      form.style.display = 'none';
      successMsg.removeAttribute('aria-hidden');
      successMsg.focus();

    } catch (error) {
      // Error state (for real implementation)
      console.error('Form submission error:', error);
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
    }
  });
}


/* ─────────────────────────────────────────────────────────
   8. BACK-TO-TOP BUTTON
───────────────────────────────────────────────────────── */

/**
 * Shows/hides the back-to-top button based on scroll position.
 * Scrolls smoothly to top on click.
 */
function initBackToTop() {
  const btn = qs('#backToTop');
  if (!btn) return;

  const SHOW_THRESHOLD = 400;

  const updateVisibility = () => {
    if (window.scrollY > SHOW_THRESHOLD) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', updateVisibility, { passive: true });
  updateVisibility();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // After scroll, move focus to top for keyboard users
    setTimeout(() => {
      const firstFocusable = qs('#site-header .logo');
      if (firstFocusable) firstFocusable.focus();
    }, 600);
  });
}


/* ─────────────────────────────────────────────────────────
   9. FOOTER — CURRENT YEAR
───────────────────────────────────────────────────────── */

/**
 * Automatically sets the current year in the footer copyright.
 */
function initFooterYear() {
  const yearEl = qs('#currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}


/* ─────────────────────────────────────────────────────────
   10. ACTIVE NAV LINK HIGHLIGHT (Scroll Spy)
───────────────────────────────────────────────────────── */

/**
 * Highlights the navigation link that corresponds to the
 * currently visible section as the user scrolls.
 */
function initScrollSpy() {
  const sections = qsa('section[id]');
  const navLinks = qsa('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            link.classList.toggle('active', href === `#${id}`);
            link.setAttribute('aria-current', href === `#${id}` ? 'page' : 'false');
          });
        }
      });
    },
    {
      threshold: 0.4,
      rootMargin: `-${80}px 0px -40% 0px`,
    }
  );

  sections.forEach(section => observer.observe(section));
}


/* ─────────────────────────────────────────────────────────
   11. HERO ENTRY ANIMATIONS
───────────────────────────────────────────────────────── */

/**
 * Staggered entry animations for hero elements.
 * Adds `is-visible` class with CSS transition-delay per element.
 * Uses a tiny rAF delay so browser paints first (avoids FOUC).
 */
function initHeroAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroAnims = qsa('.hero-anim');
  if (!heroAnims.length) return;

  if (prefersReducedMotion) {
    heroAnims.forEach(el => el.classList.add('is-visible'));
    return;
  }

  // Tiny delay to ensure CSS is applied before transition starts
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      heroAnims.forEach(el => el.classList.add('is-visible'));
    });
  });
}


/* ─────────────────────────────────────────────────────────
   12. HERO PARTICLES (Canvas)
───────────────────────────────────────────────────────── */

/**
 * Subtle floating particle system drawn on canvas.
 * Particles are tiny crimson dots that drift slowly upward.
 * Pauses when the hero section leaves viewport for performance.
 */
function initHeroParticles() {
  const canvas = qs('#heroParticles');
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const ctx = canvas.getContext('2d');
  let animId = null;
  let isRunning = false;

  const PARTICLE_COUNT = 38;
  const COLOR_RED   = 'rgba(178, 34, 34,';
  const COLOR_GOLD  = 'rgba(190, 120, 60,';
  let particles = [];

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function createParticle() {
    const useGold = Math.random() < 0.2;
    return {
      x:    Math.random() * canvas.width,
      y:    Math.random() * canvas.height,
      r:    Math.random() * 1.8 + 0.4,
      vx:   (Math.random() - 0.5) * 0.25,
      vy:   -(Math.random() * 0.35 + 0.1),
      alpha: Math.random() * 0.4 + 0.1,
      color: useGold ? COLOR_GOLD : COLOR_RED,
      life: 0,
      maxLife: Math.random() * 300 + 200,
    };
  }

  function initParticles() {
    particles = Array.from({ length: PARTICLE_COUNT }, createParticle);
    // Spread particles across full canvas height initially
    particles.forEach(p => { p.y = Math.random() * canvas.height; });
  }

  function drawFrame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      p.life++;

      // Fade in/out based on life
      const progress = p.life / p.maxLife;
      const fadeFactor = progress < 0.1
        ? progress / 0.1
        : progress > 0.8
          ? 1 - (progress - 0.8) / 0.2
          : 1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `${p.color}${(p.alpha * fadeFactor).toFixed(2)})`;
      ctx.fill();

      // Recycle when off-screen or fully lived
      if (p.life >= p.maxLife || p.y < -10 || p.x < -10 || p.x > canvas.width + 10) {
        particles[i] = createParticle();
        particles[i].y = canvas.height + 5; // start from bottom
      }
    });

    animId = requestAnimationFrame(drawFrame);
  }

  function start() {
    if (isRunning) return;
    isRunning = true;
    drawFrame();
  }

  function stop() {
    isRunning = false;
    if (animId) { cancelAnimationFrame(animId); animId = null; }
  }

  // Init
  resize();
  initParticles();
  start();

  // Resize observer to keep canvas in sync
  const ro = new ResizeObserver(debounce(() => {
    resize();
    initParticles();
  }, 200));
  ro.observe(canvas);

  // Pause when hero section is not visible (performance)
  const heroSection = qs('#hero');
  if (heroSection) {
    const visObs = new IntersectionObserver(
      ([entry]) => { entry.isIntersecting ? start() : stop(); },
      { threshold: 0 }
    );
    visObs.observe(heroSection);
  }
}


/* ─────────────────────────────────────────────────────────
   INIT — Entry point
───────────────────────────────────────────────────────── */

/**
 * Bootstraps all modules after DOM is fully parsed.
 */
function init() {
  initLucideIcons();
  initHeader();
  initMobileMenu();
  initSmoothScroll();
  initRevealAnimations();
  initHeroAnimations();
  initHeroParticles();
  initSlider();
  initContactForm();
  initBackToTop();
  initFooterYear();
  initScrollSpy();
}

// Run after DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
