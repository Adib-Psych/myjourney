/* ============================================================
   HOME.JS — Language toggle, stat counters, scroll reveal
   Landing page only
   ============================================================ */
(function () {
  'use strict';

  /* ── Language Toggle ─────────────────────────────────────── */
  var LANG_KEY = 'app-lang';
  // Priority: URL param (?lang=en|id) > localStorage > default 'en'
  // Allows external links (e.g. from wakaf-produktif site) to deep-link in target language
  var urlLang = new URLSearchParams(window.location.search).get('lang');
  var currentLang = (urlLang === 'id' || urlLang === 'en') ? urlLang : (localStorage.getItem(LANG_KEY) || 'en');

  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang === 'id' ? 'id' : 'en';

    // Swap all data-en / data-id elements
    var els = document.querySelectorAll('[data-en]');
    els.forEach(function (el) {
      var text = el.getAttribute('data-' + lang);
      if (text !== null) el.innerHTML = text;
    });

    // Update toggle UI
    var toggle = document.getElementById('lang-toggle');
    if (toggle) {
      toggle.setAttribute('data-lang', lang);
      toggle.setAttribute('aria-checked', lang === 'id' ? 'true' : 'false');
      var lblEn = toggle.querySelector('.lang-en');
      var lblId = toggle.querySelector('.lang-id');
      if (lblEn) lblEn.classList.toggle('active', lang === 'en');
      if (lblId) lblId.classList.toggle('active', lang === 'id');
    }
  }

  function initLangToggle() {
    var toggle = document.getElementById('lang-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', function () {
      applyLang(currentLang === 'en' ? 'id' : 'en');
    });
    toggle.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        applyLang(currentLang === 'en' ? 'id' : 'en');
      }
    });
    applyLang(currentLang);
  }

  /* ── Mobile Nav / Hamburger ─────────────────────────────── */
  function initMobileNav() {
    var hamburger = document.getElementById('hamburger');
    var mobileNav = document.getElementById('mobile-nav');
    if (!hamburger || !mobileNav) return;

    hamburger.addEventListener('click', function () {
      var isOpen = hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ── Stat Counters ──────────────────────────────────────── */
  function animateCounter(el) {
    var target = parseFloat(el.getAttribute('data-target') || 0);
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1800;
    var startTime = null;

    function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var elapsed = timestamp - startTime;
      var progress = Math.min(elapsed / duration, 1);
      var value = Math.round(easeOut(progress) * target);

      // Format with dots for large numbers (Indonesian locale: 9.300, 8.000)
      var display = target >= 1000 ? value.toLocaleString('id-ID') : String(value);
      el.querySelector('.count-num').textContent = display;

      if (progress < 1) requestAnimationFrame(step);
      else el.querySelector('.count-num').textContent =
           target >= 1000 ? target.toLocaleString('id-ID') : String(target);
    }

    requestAnimationFrame(step);
  }

  function initStatCounters() {
    var counters = document.querySelectorAll('.stat-item[data-target]');
    if (!counters.length) return;

    var observed = false;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !observed) {
          observed = true;
          counters.forEach(function (c) { animateCounter(c); });
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });

    var strip = document.querySelector('.stat-strip');
    if (strip) observer.observe(strip);
  }

  /* ── Scroll Reveal ──────────────────────────────────────── */
  function initScrollReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var delay = el.getAttribute('data-delay') || 0;
          setTimeout(function () {
            el.classList.add('visible');
          }, parseInt(delay, 10));
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.08 });

    items.forEach(function (el) { observer.observe(el); });
  }

  /* ── Init ────────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    initLangToggle();
    initMobileNav();
    initStatCounters();
    initScrollReveal();
  });

})();
