/* ============================================================
   CHAPTER.JS — Shared by all 6 chapter pages
   Lang toggle, accordion, scroll reveal,
   chapter progress dots, prev/next nav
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

    var els = document.querySelectorAll('[data-en]');
    els.forEach(function (el) {
      var text = el.getAttribute('data-' + lang);
      if (text !== null) el.innerHTML = text;
    });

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

    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ── Chapter Progress Dots ──────────────────────────────── */
  function initProgressDots() {
    var body = document.body;
    var current = parseInt(body.getAttribute('data-chapter') || 1, 10);

    var steps = document.querySelectorAll('.progress-step');
    steps.forEach(function (step) {
      var n = parseInt(step.getAttribute('data-chapter'), 10);
      step.classList.remove('active', 'completed');
      if (n === current) {
        step.classList.add('active');
        step.setAttribute('aria-label', 'Chapter ' + n + ' — current');
      } else if (n < current) {
        step.classList.add('completed');
        step.setAttribute('aria-label', 'Chapter ' + n + ' — completed');
      } else {
        step.setAttribute('aria-label', 'Chapter ' + n);
      }
    });
  }

  /* ── Accordion ───────────────────────────────────────────── */
  function openCard(card) {
    var panel = card.querySelector('.accordion-panel');
    var btn   = card.querySelector('.accordion-header');
    if (!panel || !btn) return;

    card.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    panel.style.maxHeight = panel.scrollHeight + 'px';
  }

  function closeCard(card) {
    var panel = card.querySelector('.accordion-panel');
    var btn   = card.querySelector('.accordion-header');
    if (!panel || !btn) return;

    card.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    panel.style.maxHeight = '0';
  }

  function initAccordion() {
    var cards = document.querySelectorAll('.accordion-card');
    if (!cards.length) return;

    // Open first card by default
    openCard(cards[0]);

    cards.forEach(function (card) {
      var btn = card.querySelector('.accordion-header');
      if (!btn) return;

      btn.addEventListener('click', function () {
        var isOpen = card.classList.contains('open');

        // Close all
        cards.forEach(function (c) { closeCard(c); });

        // Toggle clicked
        if (!isOpen) openCard(card);
      });

      // Keyboard support
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          btn.click();
        }
      });
    });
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
    initProgressDots();
    initAccordion();
    initScrollReveal();
  });

})();
