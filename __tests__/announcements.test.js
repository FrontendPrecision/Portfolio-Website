const { createAnnouncementRotator, initAnnouncements } = require('../js/announcements');

function makeTagline(active = false) {
  const el = document.createElement('span');
  el.classList.add('tagline');
  if (active) el.classList.add('active');
  return el;
}

describe('createAnnouncementRotator', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  test('showNext does nothing when there is only one tagline', () => {
    const tagline = makeTagline(true);
    const rotator = createAnnouncementRotator([tagline]);
    rotator.showNext();
    expect(tagline.classList.contains('active')).toBe(true);
    expect(rotator.getCurrentIndex()).toBe(0);
  });

  test('showNext removes active from current and adds to next after fadeTime', () => {
    const t1 = makeTagline(true);
    const t2 = makeTagline();
    const rotator = createAnnouncementRotator([t1, t2], { fadeTime: 500 });

    rotator.showNext();
    expect(t1.classList.contains('active')).toBe(false);
    expect(t2.classList.contains('active')).toBe(false);

    jest.advanceTimersByTime(500);
    expect(t2.classList.contains('active')).toBe(true);
    expect(rotator.getCurrentIndex()).toBe(1);
  });

  test('showNext wraps around to index 0', () => {
    const t1 = makeTagline(true);
    const t2 = makeTagline();
    const rotator = createAnnouncementRotator([t1, t2], { fadeTime: 100 });

    rotator.showNext();
    jest.advanceTimersByTime(100);
    expect(rotator.getCurrentIndex()).toBe(1);

    rotator.showNext();
    jest.advanceTimersByTime(100);
    expect(rotator.getCurrentIndex()).toBe(0);
  });

  test('startRotation sets an interval that calls showNext', () => {
    const t1 = makeTagline(true);
    const t2 = makeTagline();
    const rotator = createAnnouncementRotator([t1, t2], { displayTime: 1000, fadeTime: 500 });

    rotator.startRotation();
    expect(rotator.getIntervalId()).not.toBeNull();

    jest.advanceTimersByTime(1500);
    expect(rotator.getCurrentIndex()).toBe(1);
  });

  test('startRotation does nothing with only one tagline', () => {
    const t1 = makeTagline(true);
    const rotator = createAnnouncementRotator([t1]);
    rotator.startRotation();
    expect(rotator.getIntervalId()).toBeNull();
  });

  test('stopRotation clears the interval', () => {
    const t1 = makeTagline(true);
    const t2 = makeTagline();
    const rotator = createAnnouncementRotator([t1, t2]);

    rotator.startRotation();
    expect(rotator.getIntervalId()).not.toBeNull();

    rotator.stopRotation();
    expect(rotator.getIntervalId()).toBeNull();
  });

  test('startRotation clears previous interval before setting new one', () => {
    const t1 = makeTagline(true);
    const t2 = makeTagline();
    const rotator = createAnnouncementRotator([t1, t2]);

    rotator.startRotation();
    const firstId = rotator.getIntervalId();

    rotator.startRotation();
    const secondId = rotator.getIntervalId();

    expect(secondId).not.toBeNull();
    expect(secondId).not.toBe(firstId);
  });
});

describe('initAnnouncements', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  test('returns null for null bar element', () => {
    expect(initAnnouncements(null)).toBeNull();
  });

  test('returns null when bar has no taglines', () => {
    const bar = document.createElement('div');
    expect(initAnnouncements(bar)).toBeNull();
  });

  test('activates first tagline and starts rotation for multiple taglines', () => {
    const bar = document.createElement('div');
    bar.innerHTML = '<span class="tagline">A</span><span class="tagline">B</span>';
    const rotator = initAnnouncements(bar);

    expect(rotator).not.toBeNull();
    const taglines = bar.querySelectorAll('.tagline');
    expect(taglines[0].classList.contains('active')).toBe(true);
    expect(rotator.getIntervalId()).not.toBeNull();
  });

  test('does not start rotation for single tagline', () => {
    const bar = document.createElement('div');
    bar.innerHTML = '<span class="tagline">A</span>';
    const rotator = initAnnouncements(bar);

    expect(rotator).not.toBeNull();
    expect(rotator.getIntervalId()).toBeNull();
  });

  test('mouseenter pauses rotation, mouseleave resumes', () => {
    const bar = document.createElement('div');
    bar.innerHTML = '<span class="tagline">A</span><span class="tagline">B</span>';
    const rotator = initAnnouncements(bar);

    expect(rotator.getIntervalId()).not.toBeNull();

    bar.dispatchEvent(new Event('mouseenter'));
    expect(rotator.getIntervalId()).toBeNull();

    bar.dispatchEvent(new Event('mouseleave'));
    expect(rotator.getIntervalId()).not.toBeNull();
  });
});
