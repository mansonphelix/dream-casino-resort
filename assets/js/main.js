/**
 * Dream Casino Resort - Main JavaScript
 * Handles: nav toggle, age gate, cookie consent, dynamic data loading
 */

(function () {
  'use strict';

  // --- Mobile Navigation ---
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');

  if (navToggle && navList) {
    navToggle.addEventListener('click', function () {
      const isOpen = navList.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    // Close on link click (mobile)
    navList.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navList.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  // --- Active Nav Link ---
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-list a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // --- Reveal animation for page sections ---
  const revealElements = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (revealElements.length) {
    if (prefersReducedMotion) {
      revealElements.forEach(function (element) {
        element.classList.add('is-visible');
      });
    } else {
      const revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );

      revealElements.forEach(function (element) {
        revealObserver.observe(element);
      });
    }
  }

  initHomeSlideshow();

  // --- Age Gate (casino-related pages) ---
  const ageGate = document.getElementById('age-gate');
  if (ageGate) {
    const STORAGE_KEY = 'dcr_age_verified';
    const verified = sessionStorage.getItem(STORAGE_KEY);

    if (verified === 'yes') {
      ageGate.hidden = true;
    } else {
      ageGate.hidden = false;
      document.body.style.overflow = 'hidden';
    }

    const yesBtn = document.getElementById('age-yes');
    const noBtn = document.getElementById('age-no');

    if (yesBtn) {
      yesBtn.addEventListener('click', function () {
        sessionStorage.setItem(STORAGE_KEY, 'yes');
        ageGate.hidden = true;
        document.body.style.overflow = '';
      });
    }

    if (noBtn) {
      noBtn.addEventListener('click', function () {
        window.location.href = 'index.html';
      });
    }
  }

  // --- Cookie Consent Banner ---
  const cookieBanner = document.getElementById('cookie-banner');
  if (cookieBanner) {
    const COOKIE_KEY = 'dcr_cookie_consent';
    if (!localStorage.getItem(COOKIE_KEY)) {
      cookieBanner.hidden = false;
    }

    const acceptBtn = document.getElementById('cookie-accept');
    const declineBtn = document.getElementById('cookie-decline');

    if (acceptBtn) {
      acceptBtn.addEventListener('click', function () {
        localStorage.setItem(COOKIE_KEY, 'accepted');
        cookieBanner.hidden = true;
      });
    }

    if (declineBtn) {
      declineBtn.addEventListener('click', function () {
        localStorage.setItem(COOKIE_KEY, 'declined');
        cookieBanner.hidden = true;
      });
    }
  }

  // --- Load Menu Data (restaurant page) ---
  const menuContainer = document.getElementById('menu-data');
  if (menuContainer) {
    fetch('assets/data/menu.json')
      .then(function (res) {
        if (!res.ok) throw new Error('Failed to load menu');
        return res.json();
      })
      .then(function (data) {
        renderMenu(data, menuContainer);
      })
      .catch(function () {
        menuContainer.innerHTML =
          '<p class="text-muted">Menu temporarily unavailable. Please contact us for current offerings.</p>';
      });
  }

  function renderMenu(data, container) {
    let html = '';
    data.categories.forEach(function (cat) {
      html += '<div class="mb-3"><h3 class="text-gold">' + escapeHtml(cat.name) + '</h3>';
      html += '<table class="data-table" role="table"><thead><tr><th scope="col">Item</th><th scope="col">Description</th><th scope="col">Price</th></tr></thead><tbody>';
      cat.items.forEach(function (item) {
        html +=
          '<tr><td><strong>' +
          escapeHtml(item.name) +
          '</strong></td><td>' +
          escapeHtml(item.description) +
          '</td><td class="price">' +
          escapeHtml(item.price) +
          '</td></tr>';
      });
      html += '</tbody></table></div>';
    });
    container.innerHTML = html;
  }

  // --- Load Rooms Data (hotel page) ---
  const roomsContainer = document.getElementById('rooms-data');
  if (roomsContainer) {
    fetch('assets/data/rooms.json')
      .then(function (res) {
        if (!res.ok) throw new Error('Failed to load rooms');
        return res.json();
      })
      .then(function (data) {
        renderRooms(data, roomsContainer);
      })
      .catch(function () {
        roomsContainer.innerHTML =
          '<p class="text-muted">Room information temporarily unavailable. Please contact reservations.</p>';
      });
  }

  function initHomeSlideshow() {
    const slides = document.querySelectorAll('.home-slide');
    const dots = document.querySelectorAll('.slide-dot');
    const prevBtn = document.querySelector('.slide-prev');
    const nextBtn = document.querySelector('.slide-next');
    let currentSlide = 0;
    let intervalId = null;

    if (!slides.length || !dots.length) return;

    function showSlide(index) {
      slides.forEach(function (slide, slideIndex) {
        slide.classList.toggle('active', slideIndex === index);
      });
      dots.forEach(function (dot, dotIndex) {
        dot.classList.toggle('active', dotIndex === index);
      });
      currentSlide = index;
    }

    function startCarousel() {
      intervalId = setInterval(function () {
        const nextSlide = (currentSlide + 1) % slides.length;
        showSlide(nextSlide);
      }, 5500);
    }

    // Pause on hover / focus
    const carouselRoot = document.querySelector('.slideshow');
    if (carouselRoot) {
      carouselRoot.addEventListener('mouseenter', function () { clearInterval(intervalId); });
      carouselRoot.addEventListener('focusin', function () { clearInterval(intervalId); });
      carouselRoot.addEventListener('mouseleave', function () { startCarousel(); });
      carouselRoot.addEventListener('focusout', function () { startCarousel(); });
    }

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        const target = Number(dot.getAttribute('data-slide'));
        showSlide(target);
        clearInterval(intervalId);
        startCarousel();
      });
    });

    // Prev/next controls
    if (prevBtn) prevBtn.addEventListener('click', function () { const prev = (currentSlide - 1 + slides.length) % slides.length; showSlide(prev); clearInterval(intervalId); startCarousel(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { const next = (currentSlide + 1) % slides.length; showSlide(next); clearInterval(intervalId); startCarousel(); });

    // Keyboard navigation
    document.addEventListener('keydown', function (e) {
      if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
      if (e.key === 'ArrowLeft') { const prev = (currentSlide - 1 + slides.length) % slides.length; showSlide(prev); clearInterval(intervalId); startCarousel(); }
      if (e.key === 'ArrowRight') { const next = (currentSlide + 1) % slides.length; showSlide(next); clearInterval(intervalId); startCarousel(); }
    });

    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    if (carouselRoot) {
      carouselRoot.addEventListener('touchstart', function (e) { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
      carouselRoot.addEventListener('touchend', function (e) { touchEndX = e.changedTouches[0].screenX; const diff = touchStartX - touchEndX; if (Math.abs(diff) > 40) { if (diff > 0) { const next = (currentSlide + 1) % slides.length; showSlide(next); } else { const prev = (currentSlide - 1 + slides.length) % slides.length; showSlide(prev); } clearInterval(intervalId); startCarousel(); } }, { passive: true });
    }

    showSlide(0);
    startCarousel();
  }

  function renderRooms(data, container) {
    let html = '<div class="card-grid">';
    data.rooms.forEach(function (room) {
      html +=
        '<article class="card">' +
        '<div class="card-body">' +
        '<h3>' +
        escapeHtml(room.name) +
        '</h3>' +
        '<p>' +
        escapeHtml(room.description) +
        '</p>' +
        '<ul class="mb-2" style="color:var(--text-muted);font-size:0.9rem;">';
      room.amenities.forEach(function (a) {
        html += '<li>• ' + escapeHtml(a) + '</li>';
      });
      html +=
        '</ul>' +
        '<p class="price" style="font-size:1.15rem;">From ' +
        escapeHtml(room.price) +
        ' / night</p>' +
        '<a href="contact.html" class="btn btn-outline btn-sm mt-1">Enquire</a>' +
        '</div></article>';
    });
    html += '</div>';
    container.innerHTML = html;
  }

  // --- Simple Lightbox for Gallery ---
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (galleryItems.length) {
    galleryItems.forEach(function (item) {
      item.addEventListener('click', function () {
        const img = item.querySelector('img');
        if (!img) return;
        openLightbox(img.src, img.alt);
      });
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const img = item.querySelector('img');
          if (img) openLightbox(img.src, img.alt);
        }
      });
    });
  }

  function openLightbox(src, alt) {
    const overlay = document.createElement('div');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Image preview');
    overlay.style.cssText =
      'position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,0.92);display:flex;align-items:center;justify-content:center;padding:1.5rem;cursor:pointer;';
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt || '';
    img.style.cssText = 'max-width:95%;max-height:90vh;object-fit:contain;border-radius:4px;';
    overlay.appendChild(img);
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    function close() {
      overlay.remove();
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    }

    function onKey(e) {
      if (e.key === 'Escape') close();
    }

    overlay.addEventListener('click', close);
    document.addEventListener('keydown', onKey);
  }

  // --- Contact Form (Formspree placeholder) ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const status = document.getElementById('form-status');
      // In production replace action with your Formspree endpoint
      // e.g. https://formspree.io/f/yourid
      if (status) {
        status.textContent = 'Thank you. Your message has been noted. (Demo: form is not connected to a live endpoint yet.)';
        status.style.color = 'var(--success)';
      }
      contactForm.reset();
    });
  }

  // --- Utility ---
  function escapeHtml(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
})();
