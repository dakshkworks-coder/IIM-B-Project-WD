/* =========================================================================
   Advocate Aman Soni — site interactivity (vanilla JS, no dependencies)
   ========================================================================= */
(function () {
  'use strict';

  document.documentElement.classList.add('js');
  document.getElementById('year').textContent = new Date().getFullYear();

  /* Split each hero word into letters so each one reacts on hover. */
  document.querySelectorAll('.letters').forEach(function (word) {
    var text = word.textContent;
    word.textContent = '';
    Array.prototype.forEach.call(text, function (ch) {
      var span = document.createElement('span');
      span.className = 'letters__ch';
      span.textContent = ch === ' ' ? '\u00a0' : ch;
      word.appendChild(span);
    });
  });

  /* ---------------------------------------------------------------------
     Pricing draft preview.
     The pricing section is hidden by CSS for everyone by default. Appending
     ?draft=1 to the URL reveals it locally, with the draft banner, so the
     advocate can review the stored prices before any public launch.
     --------------------------------------------------------------------- */
  try {
    var params = new URLSearchParams(window.location.search);
    if (params.get('draft') === '1') {
      document.body.classList.add('show-draft');
    }
  } catch (e) {
    /* URLSearchParams unsupported: pricing stays hidden, which is safe default */
  }

  /* ---------------------------------------------------------------------
     Disclaimer gate (Bar Council of India, Rule 36)
     --------------------------------------------------------------------- */
  (function disclaimerGate() {
    var KEY = 'aas-disclaimer-accepted';
    var gate = document.getElementById('gate');
    var agreeBtn = document.getElementById('gate-agree');
    var leaveBtn = document.getElementById('gate-leave');
    if (!gate) return;

    var accepted = false;
    try {
      accepted = window.sessionStorage.getItem(KEY) === '1';
    } catch (e) {
      accepted = false;
    }

    if (accepted) {
      gate.hidden = true;
      return;
    }

    document.body.classList.add('no-scroll');
    agreeBtn.focus();

    agreeBtn.addEventListener('click', function () {
      try {
        window.sessionStorage.setItem(KEY, '1');
      } catch (e) {
        /* storage unavailable: acceptance only lasts this page view */
      }
      gate.hidden = true;
      document.body.classList.remove('no-scroll');
    });

    leaveBtn.addEventListener('click', function () {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = 'about:blank';
      }
    });

    gate.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        /* Esc does not dismiss the compliance gate; focus stays inside it. */
        agreeBtn.focus();
      }
    });
  })();

  /* ---------------------------------------------------------------------
     Sticky nav background + mobile drawer
     --------------------------------------------------------------------- */
  (function nav() {
    var navEl = document.getElementById('siteNav');
    var burger = document.getElementById('burgerBtn');
    var drawer = document.getElementById('mobile-menu');

    function onScroll() {
      if (window.scrollY > 24) {
        navEl.classList.add('nav--scrolled');
      } else {
        navEl.classList.remove('nav--scrolled');
      }
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    function setOpen(open) {
      navEl.classList.toggle('nav--open', open);
      drawer.hidden = !open;
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('menu-open', open);
    }

    burger.addEventListener('click', function () {
      setOpen(!navEl.classList.contains('nav--open'));
    });

    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navEl.classList.contains('nav--open')) {
        setOpen(false);
      }
    });
  })();

  /* ---------------------------------------------------------------------
     Active section highlight in the nav
     --------------------------------------------------------------------- */
  (function activeSection() {
    var ids = ['home', 'about', 'practice', 'services', 'contact'];
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav__links a[data-section]'));
    if (!('IntersectionObserver' in window) || !links.length) return;

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (link) {
            var isActive = link.getAttribute('data-section') === entry.target.id;
            link.classList.toggle('is-active', isActive);
            if (isActive) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  })();

  /* ---------------------------------------------------------------------
     Scroll-reveal for [data-reveal] elements
     --------------------------------------------------------------------- */
  (function reveal() {
    var els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) {
        el.classList.add('is-in');
      });
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );

    els.forEach(function (el) {
      io.observe(el);
    });
  })();
})();
