/**
 * Scroll utilities: IntersectionObserver fade-in and throttled scroll handler.
 */

function createFadeInObserver(targets, { threshold = 0.1, className = 'visible' } = {}) {
  if (!targets || targets.length === 0) return null;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add(className);
      }
    });
  }, { threshold });

  targets.forEach(t => observer.observe(t));
  return observer;
}

function createThrottledScrollHandler(callback) {
  let ticking = false;

  function handler() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        callback();
        ticking = false;
      });
      ticking = true;
    }
  }

  return handler;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { createFadeInObserver, createThrottledScrollHandler };
}
