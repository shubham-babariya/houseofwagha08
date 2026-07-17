/* ==========================================================================
   HOUSE OF WAGHA â€” Application Script
   --------------------------------------------------------------------------
   Responsibilities:
     â€¢ Theme management (dark/light, persisted in localStorage)
     â€¢ Sticky navbar state + mobile drawer
     â€¢ Scroll progress bar + back-to-top
     â€¢ Reveal-on-scroll animations (IntersectionObserver)
     â€¢ Hero parallax
     â€¢ Product rendering (home + products listing)
     â€¢ Product detail rendering (gallery, thumbs, WhatsApp)
     â€¢ Image lightbox (keyboard, touch swipe, prev/next)
     â€¢ WhatsApp enquiry link generation
     â€¢ Button ripple effect
     â€¢ Animated stat counters
   Depends on: products.js (window.HOW)
   ========================================================================== */

(function () {
  'use strict';

  const HOW = window.HOW || {};
  const WHATSAPP_NUMBER = '9723427152';

  /* ----------------------------------------------------------------------
     Utilities
     ---------------------------------------------------------------------- */
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /** Escape user/content strings before injecting into HTML. */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&')
      .replace(/</g, '<')
      .replace(/>/g, '>')
      .replace(/"/g, '"')
      .replace(/'/g, String.fromCharCode(38) + '#39;');
  }

  /** Build a WhatsApp enquiry URL with a pre-filled message. */
  function buildWhatsAppUrl(productName) {
    const name = productName ? esc(productName) : '';
    const message =
      'Hello House Of Wagha,\n\n' +
      'I would like to enquire about this product.\n\n' +
      'Product:\n' + (name || 'General Enquiry') + '\n\n' +
      'Name:\n_____________ \n\n' +
      'City:\n_____________ \n\n' +
      'Phone Number:\n_____________ \n\n' +
      'Please provide more details.';
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  /* ----------------------------------------------------------------------
     Theme Management
     ---------------------------------------------------------------------- */
  const ThemeManager = (function () {
    const STORAGE_KEY = 'how-theme';
    const root = document.documentElement;

    function apply(theme) {
      root.setAttribute('data-theme', theme);
      const toggle = $('.theme-toggle');
      if (toggle) {
        toggle.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
        toggle.setAttribute('title', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
      }
    }

    function init() {
      let saved = null;
      try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* storage blocked */ }
      if (!saved) {
        saved = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      }
      apply(saved);

      const toggle = $('.theme-toggle');
      if (toggle) {
        toggle.addEventListener('click', function () {
          const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
          apply(next);
          try { localStorage.setItem(STORAGE_KEY, next); } catch (e) { /* ignore */ }
        });
      }
    }
    return { init: init };
  })();

  /* ----------------------------------------------------------------------
     Navbar (scroll state + mobile drawer)
     ---------------------------------------------------------------------- */
  const Navbar = (function () {
    function init() {
      const navbar = $('.navbar');
      const hamburger = $('.hamburger');
      const menu = $('.mobile-menu');

      const onScroll = function () {
        if (!navbar) return;
        navbar.classList.toggle('is-scrolled', window.scrollY > 40);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      if (hamburger && menu) {
        const close = function () {
          hamburger.classList.remove('is-open');
          menu.classList.remove('is-open');
          hamburger.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        };
        hamburger.addEventListener('click', function () {
          const open = !menu.classList.contains('is-open');
          hamburger.classList.toggle('is-open', open);
          menu.classList.toggle('is-open', open);
          hamburger.setAttribute('aria-expanded', String(open));
          document.body.style.overflow = open ? 'hidden' : '';
        });
        $$('a', menu).forEach(function (a) {
          a.addEventListener('click', close);
        });
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape') close();
        });
      }
    }
    return { init: init };
  })();

  /* ----------------------------------------------------------------------
     Scroll Progress + Back to Top
     ---------------------------------------------------------------------- */
  const ScrollUI = (function () {
    function init() {
      const bar = $('.scroll-progress');
      const top = $('.back-to-top');
      const onScroll = function () {
        const h = document.documentElement;
        const scrolled = h.scrollTop;
        const max = h.scrollHeight - h.clientHeight;
        const pct = max > 0 ? (scrolled / max) * 100 : 0;
        if (bar) bar.style.width = pct + '%';
        if (top) top.classList.toggle('is-visible', scrolled > 400);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      if (top) {
        top.addEventListener('click', function () {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
    }
    return { init: init };
  })();

  /* ----------------------------------------------------------------------
     Reveal on scroll
     ---------------------------------------------------------------------- */
  const Reveal = (function () {
    function init() {
      const items = $$('.reveal');
      if (!items.length) return;
      if (!('IntersectionObserver' in window)) {
        items.forEach(function (el) { el.classList.add('is-visible'); });
        return;
      }
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      items.forEach(function (el) { io.observe(el); });
    }
    return { init: init };
  })();

  /* ----------------------------------------------------------------------
     Hero parallax
     ---------------------------------------------------------------------- */
  const Parallax = (function () {
    function init() {
      const bg = $('.hero__bg');
      if (!bg) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      let ticking = false;
      window.addEventListener('scroll', function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          const offset = window.scrollY * 0.35;
          bg.style.transform = 'translate3d(0,' + offset + 'px,0)';
          ticking = false;
        });
      }, { passive: true });
    }
    return { init: init };
  })();

  /* ----------------------------------------------------------------------
     Button ripple
     ---------------------------------------------------------------------- */
  const Ripple = (function () {
    function init() {
      document.addEventListener('click', function (e) {
        const btn = e.target.closest('.btn');
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        btn.appendChild(ripple);
        setTimeout(function () { ripple.remove(); }, 600);
      });
    }
    return { init: init };
  })();

  /* ----------------------------------------------------------------------
     Lightbox (gallery + masonry)
     ---------------------------------------------------------------------- */
  const Lightbox = (function () {
    let images = [];
    let index = 0;
    let el, imgEl, counterEl;

    function render() {
      imgEl.src = images[index];
      if (counterEl) counterEl.textContent = (index + 1) + ' / ' + images.length;
    }
    function open(list, start) {
      images = list; index = start || 0;
      el.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      render();
    }
    function close() {
      el.classList.remove('is-open');
      document.body.style.overflow = '';
    }
    function next() { index = (index + 1) % images.length; render(); }
    function prev() { index = (index - 1 + images.length) % images.length; render(); }

    function init() {
      el = $('#lightbox');
      if (!el) return;
      imgEl = $('.lightbox__img', el);
      counterEl = $('.lightbox__counter', el);

      $('.lightbox__close', el).addEventListener('click', close);
      $('.lightbox__next', el).addEventListener('click', next);
      $('.lightbox__prev', el).addEventListener('click', prev);
      el.addEventListener('click', function (e) { if (e.target === el) close(); });

      document.addEventListener('keydown', function (e) {
        if (!el.classList.contains('is-open')) return;
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowRight') next();
        else if (e.key === 'ArrowLeft') prev();
      });

      // Touch swipe
      let startX = 0;
      el.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
      el.addEventListener('touchend', function (e) {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
      }, { passive: true });
    }

    return {
      init: init,
      open: open,
      // Bind a set of trigger elements that share a common image list
      bind: function (triggers, list) {
        triggers.forEach(function (t, i) {
          t.addEventListener('click', function () { open(list, i); });
        });
      }
    };
  })();

  /* ----------------------------------------------------------------------
     Product Rendering
     ---------------------------------------------------------------------- */
  const Products = (function () {
    function cardHTML(p) {
      const cat = HOW.getCategory(p.category);
      const catName = cat ? cat.name : '';
      return (
        '<article class="product-card reveal">' +
          '<a class="product-card__media" href="product-detail.html?id=' + esc(p.id) + '" aria-label="' + esc(p.name) + '">' +
            '<span class="product-card__cat">' + esc(catName) + '</span>' +
            '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async">' +
          '</a>' +
          '<div class="product-card__body">' +
            '<h3 class="product-card__name">' + esc(p.name) + '</h3>' +
            '<a class="btn btn--ghost btn--block" href="product-detail.html?id=' + esc(p.id) + '">View Details</a>' +
          '</div>' +
        '</article>'
      );
    }

    function renderHomeFeatured() {
      const grid = $('#featured-products');
      if (!grid || !HOW.PRODUCTS) return;
      // Show a curated selection (first 6) on the home page
      grid.innerHTML = HOW.PRODUCTS.slice(0, 6).map(cardHTML).join('');
    }

    function renderListing() {
      const grid = $('#product-grid');
      if (!grid || !HOW.PRODUCTS) return;
      const params = new URLSearchParams(window.location.search);
      const cat = params.get('category');
      const list = cat ? HOW.getProductsByCategory(cat) : HOW.PRODUCTS;

      // Update heading if filtered
      const titleEl = $('#listing-title');
      const leadEl = $('#listing-lead');
      if (cat) {
        const c = HOW.getCategory(cat);
        if (c) {
          if (titleEl) titleEl.textContent = c.name;
          if (leadEl) leadEl.textContent = c.tagline;
        }
      }
      grid.innerHTML = list.map(cardHTML).join('');
      Reveal.init();
    }

    function renderDetail() {
      const root = $('#product-detail');
      if (!root || !HOW.PRODUCTS) return;
      const params = new URLSearchParams(window.location.search);
      const id = params.get('id');
      const p = HOW.getProduct(id);
      if (!p) {
        root.innerHTML = '<div class="container section text-center"><h2 class="section-title">Product not found</h2>' +
          '<p class="section-lead" style="margin:1rem auto 2rem">The item you are looking for is no longer available.</p>' +
          '<a class="btn btn--gold" href="products.html">Back to Collection</a></div>';
        return;
      }
      const cat = HOW.getCategory(p.category);
      const catName = cat ? cat.name : '';
      const gallery = HOW.getGallery(p);

      const thumbs = gallery.map(function (src, i) {
        return '<button class="pd-thumb' + (i === 0 ? ' is-active' : '') + '" data-src="' + esc(src) + '" aria-label="View image ' + (i + 1) + '">' +
          '<img src="' + esc(src) + '" alt="' + esc(p.name) + ' thumbnail" loading="lazy"></button>';
      }).join('');

      root.innerHTML =
        '<div class="container section">' +
          '<nav class="pd-breadcrumb" aria-label="Breadcrumb" style="margin-bottom:var(--space-md);font-size:.8rem;letter-spacing:.1em;text-transform:uppercase;color:var(--text-muted)">' +
            '<a href="products.html">Collection</a> <span style="color:var(--gold)">/</span> ' +
            '<a href="products.html?category=' + esc(p.category) + '">' + esc(catName) + '</a>' +
          '</nav>' +
          '<div class="pd-layout">' +
            '<div class="pd-gallery">' +
              '<div class="pd-gallery__main" id="pd-main" role="button" tabindex="0" aria-label="Zoom image">' +
                '<img id="pd-main-img" src="' + esc(gallery[0]) + '" alt="' + esc(p.name) + '">' +
              '</div>' +
              '<div class="pd-thumbs" id="pd-thumbs">' + thumbs + '</div>' +
            '</div>' +
            '<div class="pd-info">' +
              '<div class="pd-info__cat">' + esc(catName) + '</div>' +
              '<h1 class="pd-info__name">' + esc(p.name) + '</h1>' +
              '<div class="pd-meta">' +
                '<div class="pd-meta__item"><div class="pd-meta__label">Description</div><div class="pd-meta__value">' + esc(p.description) + '</div></div>' +
                '<div class="pd-meta__item"><div class="pd-meta__label">Material</div><div class="pd-meta__value">' + esc(p.material) + '</div></div>' +
                '<div class="pd-meta__item"><div class="pd-meta__label">Care Instructions</div><div class="pd-meta__value">' + esc(p.care) + '</div></div>' +
              '</div>' +
              '<a class="btn btn--gold btn--block" id="pd-enquire" href="' + buildWhatsAppUrl(p.name) + '" target="_blank" rel="noopener">Enquire on WhatsApp</a>' +
            '</div>' +
          '</div>' +
        '</div>';

      // Thumbnail switching
      const mainImg = $('#pd-main-img');
      $$('#pd-thumbs .pd-thumb').forEach(function (thumb) {
        thumb.addEventListener('click', function () {
          mainImg.src = thumb.getAttribute('data-src');
          $$('#pd-thumbs .pd-thumb').forEach(function (t) { t.classList.remove('is-active'); });
          thumb.classList.add('is-active');
        });
      });

      // Lightbox from main image
      const main = $('#pd-main');
      const openLb = function () { Lightbox.open(gallery, gallery.indexOf(mainImg.src) >= 0 ? gallery.indexOf(mainImg.src) : 0); };
      main.addEventListener('click', openLb);
      main.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(); } });

      Reveal.init();
    }

    return {
      renderHomeFeatured: renderHomeFeatured,
      renderListing: renderListing,
      renderDetail: renderDetail
    };
  })();

  /* ----------------------------------------------------------------------
     Category cards (home)
     ---------------------------------------------------------------------- */
  const Categories = (function () {
    function render() {
      const grid = $('#category-grid');
      if (!grid || !HOW.CATEGORIES) return;
      grid.innerHTML = HOW.CATEGORIES.map(function (c) {
        return (
          '<a class="category-card reveal reveal--scale" href="products.html?category=' + esc(c.slug) + '">' +
            '<div class="category-card__img" style="background-image:url(' + esc(c.image) + ')"></div>' +
            '<div class="category-card__body">' +
              '<h3 class="category-card__title">' + esc(c.name) + '</h3>' +
              '<p class="category-card__tag">' + esc(c.tagline) + '</p>' +
              '<span class="btn btn--ghost">Explore</span>' +
            '</div>' +
          '</a>'
        );
      }).join('');
    }
    return { render: render };
  })();

  /* ----------------------------------------------------------------------
     Gallery (masonry) â€” home page showcase
     ---------------------------------------------------------------------- */
  const Gallery = (function () {
    function render() {
      const grid = $('#masonry');
      if (!grid || !HOW.PRODUCTS) return;
      const items = HOW.PRODUCTS.map(function (p) {
        return '<div class="masonry__item" data-src="' + esc(p.image) + '" role="button" tabindex="0" aria-label="View ' + esc(p.name) + '">' +
          '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async"></div>';
      }).join('');
      grid.innerHTML = items;
      const triggers = $$('.masonry__item', grid);
      const list = HOW.PRODUCTS.map(function (p) { return p.image; });
      Lightbox.bind(triggers, list);
      triggers.forEach(function (t) {
        t.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t.click(); }
        });
      });
    }
    return { render: render };
  })();

  /* ----------------------------------------------------------------------
     WhatsApp floating + generic enquiry buttons
     ---------------------------------------------------------------------- */
  const WhatsApp = (function () {
    function init() {
      // Generic enquiry buttons (data-wa-product attribute optional)
      $$('[data-wa]').forEach(function (btn) {
        const name = btn.getAttribute('data-wa-product');
        btn.setAttribute('href', buildWhatsAppUrl(name));
        btn.setAttribute('target', '_blank');
        btn.setAttribute('rel', 'noopener');
      });
    }
    return { init: init };
  })();

  /* ----------------------------------------------------------------------
     Active nav link highlighting
     ---------------------------------------------------------------------- */
  const ActiveNav = (function () {
    function init() {
      const path = location.pathname.split('/').pop() || 'index.html';
      $$('.nav-links a, .mobile-menu a').forEach(function (a) {
        const href = a.getAttribute('href');
        if (href === path || (path === '' && href === 'index.html')) {
          a.classList.add('is-active');
        }
      });
    }
    return { init: init };
  })();

  /* ----------------------------------------------------------------------
     Animated stat counters
     ---------------------------------------------------------------------- */
  const Stats = (function () {
    function animate(el) {
      const target = parseInt(el.getAttribute('data-count'), 10) || 0;
      const duration = 1400;
      const start = performance.now();
      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target);
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      }
      requestAnimationFrame(tick);
    }
    function init() {
      const nums = $$('[data-count]');
      if (!nums.length) return;
      if (!('IntersectionObserver' in window)) { nums.forEach(animate); return; }
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { animate(entry.target); io.unobserve(entry.target); }
        });
      }, { threshold: 0.5 });
      nums.forEach(function (n) { io.observe(n); });
    }
    return { init: init };
  })();

  /* ----------------------------------------------------------------------
     Boot
     ---------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    ThemeManager.init();
    Navbar.init();
    ScrollUI.init();
    Reveal.init();
    Parallax.init();
    Ripple.init();
    Lightbox.init();
    WhatsApp.init();
    ActiveNav.init();
    Stats.init();

    // Page-specific rendering
    if ($('#featured-products')) Products.renderHomeFeatured();
    if ($('#category-grid')) Categories.render();
    if ($('#masonry')) Gallery.render();
    if ($('#product-grid')) Products.renderListing();
    if ($('#product-detail')) Products.renderDetail();

    // Re-run reveal after dynamic content is injected
    Reveal.init();
  });
})();
