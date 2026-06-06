/**
 * Hamburger menu toggle module.
 * Manages open/close state and aria-expanded attribute.
 */

function createMenuToggle(toggleElement, navLinksElement) {
  if (!toggleElement || !navLinksElement) return null;

  function toggle() {
    const isExpanded = toggleElement.getAttribute('aria-expanded') === 'true';
    toggleElement.setAttribute('aria-expanded', String(!isExpanded));
    toggleElement.classList.toggle('active');
    navLinksElement.classList.toggle('active');
    return !isExpanded;
  }

  function close() {
    toggleElement.classList.remove('active');
    navLinksElement.classList.remove('active');
    toggleElement.setAttribute('aria-expanded', 'false');
  }

  function isOpen() {
    return toggleElement.getAttribute('aria-expanded') === 'true';
  }

  return { toggle, close, isOpen };
}

function initMenu(menuToggleEl, navLinksEl) {
  const menu = createMenuToggle(menuToggleEl, navLinksEl);
  if (!menu) return null;

  menuToggleEl.addEventListener('click', menu.toggle);

  navLinksEl.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', menu.close);
  });

  return menu;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { createMenuToggle, initMenu };
}
