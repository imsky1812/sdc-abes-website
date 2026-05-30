/**
 * scroll-reveal.js — IntersectionObserver-based scroll animations
 * SDC ABES Engineering College
 * (Plain script — no ES module syntax, works from file://)
 */

function initScrollReveal() {
  // Respect prefers-reduced-motion
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var revealEls = document.querySelectorAll(
    '.reveal, .reveal--left, .reveal--right, .reveal-group'
  );

  if (!revealEls.length) return;

  // If user prefers reduced motion, just make everything visible
  if (prefersReduced) {
    revealEls.forEach(function (el) {
      el.classList.add('visible');
      if (el.classList.contains('reveal-group')) {
        el.querySelectorAll('.reveal, .reveal--left, .reveal--right').forEach(function (child) {
          child.classList.add('visible');
        });
      }
    });
    return;
  }

  function revealElement(el) {
    el.classList.add('visible');
  }

  function revealGroup(groupEl) {
    groupEl.classList.add('visible');
    var children = groupEl.querySelectorAll('.reveal, .reveal--left, .reveal--right');
    children.forEach(function (child, i) {
      setTimeout(function () {
        child.classList.add('visible');
      }, i * 100);
    });
  }

  if (!('IntersectionObserver' in window)) {
    // Fallback for old browsers — reveal everything
    revealEls.forEach(function (el) {
      if (el.classList.contains('reveal-group')) {
        revealGroup(el);
      } else {
        revealElement(el);
      }
    });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      if (el.classList.contains('reveal-group')) {
        revealGroup(el);
      } else {
        revealElement(el);
      }
      io.unobserve(el);
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(function (el) {
    // If already in viewport on load, reveal immediately
    var rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      if (el.classList.contains('reveal-group')) {
        revealGroup(el);
      } else {
        revealElement(el);
      }
    } else {
      io.observe(el);
    }
  });
}
