/**
 * counter.js — Animated Stat Counters via IntersectionObserver
 * SDC ABES Engineering College
 * (Plain script — no ES module syntax, works from file://)
 */

function initCounters() {
  var counters = document.querySelectorAll('.stat-counter');
  if (!counters.length) return;

  var DURATION = 1600; // ms

  function easeOutQuad(t) {
    return t * (2 - t);
  }

  function animateCounter(el) {
    if (el.dataset.counted) return; // guard: only animate once
    el.dataset.counted = 'true';

    var target = parseInt(el.dataset.target, 10);
    var suffix = el.dataset.suffix || '';
    var start  = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var elapsed  = timestamp - start;
      var progress = Math.min(elapsed / DURATION, 1);
      var eased    = easeOutQuad(progress);
      var current  = Math.floor(eased * target);

      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(function (counter) {
      io.observe(counter);
    });
  } else {
    // Fallback — run immediately if IntersectionObserver not supported
    counters.forEach(animateCounter);
  }
}
