/**
 * Button interactivity and magnetic link effects module.
 */

function addClickAnimation(btn, duration = 200) {
  if (!btn) return null;

  function handler() {
    btn.classList.add('clicked');
    setTimeout(() => btn.classList.remove('clicked'), duration);
  }

  btn.addEventListener('click', handler);
  return handler;
}

function addMagneticEffect(link, strength = 0.05) {
  if (!link) return null;

  function moveHandler(e) {
    const rect = link.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    link.style.transform = `translate(${dx * strength}px, ${dy * strength}px) scale(1.05)`;
  }

  function leaveHandler() {
    link.style.transform = 'translate(0, 0) scale(1)';
  }

  link.addEventListener('mousemove', moveHandler);
  link.addEventListener('mouseleave', leaveHandler);

  return { moveHandler, leaveHandler };
}

function computeMagneticOffset(clientX, clientY, rect, strength = 0.05) {
  const dx = clientX - (rect.left + rect.width / 2);
  const dy = clientY - (rect.top + rect.height / 2);
  return {
    x: dx * strength,
    y: dy * strength,
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { addClickAnimation, addMagneticEffect, computeMagneticOffset };
}
