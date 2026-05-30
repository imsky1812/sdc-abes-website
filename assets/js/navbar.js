/**
 * navbar.js — Sticky Navbar, Hide/Show on Scroll, Hamburger Toggle,
 *             Active Link Highlighting
 * SDC ABES Engineering College
 * (Plain script — no ES module syntax, works from file://)
 */

function initNavbar() {
  var navbar    = document.querySelector('.navbar');
  var hamburger = document.querySelector('.navbar__hamburger');
  var navMenu   = document.querySelector('.navbar__nav');
  var navLinks  = document.querySelectorAll('.navbar__link[data-section]');
  var sections  = document.querySelectorAll('section[id]');

  if (!navbar) return;

  var SCROLL_THRESHOLD = 50;
  var lastScrollY      = window.scrollY;
  var ticking          = false;

  function onScroll() {
    var scrollY = window.scrollY;

    // ① Add .scrolled class (blur + border)
    if (scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // ② Hide on scroll-down, show on scroll-up
    if (scrollY > lastScrollY && scrollY > 150) {
      navbar.classList.add('nav-hidden');
    } else {
      navbar.classList.remove('nav-hidden');
    }

    lastScrollY = scrollY <= 0 ? 0 : scrollY;
    highlightActiveLink();
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  onScroll();

  // ── Hamburger Toggle ─────────────────────────────────────────
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function () {
      var isOpen = hamburger.classList.toggle('open');
      navMenu.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', function (e) {
      if (!navbar.contains(e.target)) closeMenu();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  function closeMenu() {
    if (hamburger) hamburger.classList.remove('open');
    if (navMenu)   navMenu.classList.remove('open');
    if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  // ── Active Link Highlighting ─────────────────────────────────
  function highlightActiveLink() {
    if (!sections.length || !navLinks.length) return;
    var currentSection = '';
    var scrollMid = window.scrollY + window.innerHeight / 2;

    sections.forEach(function (section) {
      var sectionTop    = section.offsetTop - 100;
      var sectionBottom = sectionTop + section.offsetHeight;
      if (scrollMid >= sectionTop && scrollMid < sectionBottom) {
        currentSection = section.id;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.toggle('active', link.dataset.section === currentSection);
    });
  }
}
