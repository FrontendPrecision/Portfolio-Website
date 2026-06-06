/**
 * Announcements bar rotation module.
 * Cycles through tagline elements with fade transitions.
 */

function createAnnouncementRotator(taglines, { displayTime = 5000, fadeTime = 1000 } = {}) {
  let currentIndex = 0;
  let intervalId = null;

  function showNext() {
    if (taglines.length <= 1) return;
    taglines[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % taglines.length;
    setTimeout(() => {
      taglines[currentIndex].classList.add('active');
    }, fadeTime);
  }

  function startRotation() {
    if (taglines.length <= 1) return;
    if (intervalId) clearInterval(intervalId);
    intervalId = setInterval(showNext, displayTime + fadeTime);
  }

  function stopRotation() {
    clearInterval(intervalId);
    intervalId = null;
  }

  function getCurrentIndex() {
    return currentIndex;
  }

  function getIntervalId() {
    return intervalId;
  }

  return { showNext, startRotation, stopRotation, getCurrentIndex, getIntervalId };
}

function initAnnouncements(barElement, options) {
  if (!barElement) return null;

  const taglines = barElement.querySelectorAll('.tagline');
  if (taglines.length === 0) return null;

  const rotator = createAnnouncementRotator(Array.from(taglines), options);

  taglines[0].classList.add('active');

  if (taglines.length > 1) {
    rotator.startRotation();
    barElement.addEventListener('mouseenter', rotator.stopRotation);
    barElement.addEventListener('mouseleave', rotator.startRotation);
  }

  return rotator;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { createAnnouncementRotator, initAnnouncements };
}
