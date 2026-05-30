/**
 * main.js — Entry point: initialises all modules
 * SDC ABES Engineering College
 * (Plain script — no ES module syntax, works from file://)
 */

document.addEventListener('DOMContentLoaded', function () {

  // ── 1. Navbar ──────────────────────────────────────────────
  if (typeof initNavbar === 'function') initNavbar();

  // ── 2. Scroll-reveal animations ────────────────────────────
  if (typeof initScrollReveal === 'function') initScrollReveal();

  // ── 3. Stat counters ───────────────────────────────────────
  if (typeof initCounters === 'function') initCounters();

  // ── 4. Smooth scrolling for anchor links ───────────────────
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = anchor.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      var navbarH = document.querySelector('.navbar')
        ? document.querySelector('.navbar').offsetHeight
        : 0;
      var targetTop = target.getBoundingClientRect().top + window.scrollY - navbarH - 16;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });

  // ── 5. Tech-stack marquee: pause on hover ──────────────────
  document.querySelectorAll('.techstack__track').forEach(function (track) {
    track.addEventListener('mouseenter', function () {
      track.style.animationPlayState = 'paused';
    });
    track.addEventListener('mouseleave', function () {
      track.style.animationPlayState = 'running';
    });
  });

  // ── 6. Projects page: filter + search ─────────────────────
  var grid       = document.getElementById('projects-grid');
  var searchInput = document.getElementById('project-search');
  var filterBtns  = document.querySelectorAll('.filter-btn');
  var noResults   = document.getElementById('no-results');

  if (grid && filterBtns.length) {
    var activeFilter = 'all';

    function applyFilters() {
      var query  = searchInput ? searchInput.value.trim().toLowerCase() : '';
      var cards  = grid.querySelectorAll('.project-card');
      var visible = 0;

      cards.forEach(function (card) {
        var tags  = (card.dataset.tags || '').toLowerCase();
        var title = (card.querySelector('.project-card__title') || {}).textContent || '';
        var desc  = (card.querySelector('.project-card__desc')  || {}).textContent || '';
        var searchStr = (tags + ' ' + title + ' ' + desc).toLowerCase();

        var matchesFilter = (activeFilter === 'all') || tags.includes(activeFilter);
        var matchesSearch = !query || searchStr.includes(query);

        var show = matchesFilter && matchesSearch;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });

      if (noResults) noResults.style.display = visible === 0 ? 'block' : 'none';
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        activeFilter = btn.dataset.filter || 'all';
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', applyFilters);
    }
  }

});
