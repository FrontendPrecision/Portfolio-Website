const { addClickAnimation, addMagneticEffect, computeMagneticOffset } = require('../js/interactions');

describe('addClickAnimation', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  test('returns null for null element', () => {
    expect(addClickAnimation(null)).toBeNull();
  });

  test('adds clicked class on click, removes after duration', () => {
    const btn = document.createElement('button');
    addClickAnimation(btn, 100);

    btn.click();
    expect(btn.classList.contains('clicked')).toBe(true);

    jest.advanceTimersByTime(100);
    expect(btn.classList.contains('clicked')).toBe(false);
  });

  test('uses default duration of 200ms', () => {
    const btn = document.createElement('button');
    addClickAnimation(btn);

    btn.click();
    expect(btn.classList.contains('clicked')).toBe(true);

    jest.advanceTimersByTime(199);
    expect(btn.classList.contains('clicked')).toBe(true);

    jest.advanceTimersByTime(1);
    expect(btn.classList.contains('clicked')).toBe(false);
  });
});

describe('addMagneticEffect', () => {
  test('returns null for null element', () => {
    expect(addMagneticEffect(null)).toBeNull();
  });

  test('sets transform on mousemove', () => {
    const link = document.createElement('a');
    link.getBoundingClientRect = () => ({
      left: 0, top: 0, width: 100, height: 50, right: 100, bottom: 50,
    });

    addMagneticEffect(link, 0.1);

    const event = new MouseEvent('mousemove', { clientX: 80, clientY: 40 });
    link.dispatchEvent(event);

    expect(link.style.transform).toContain('translate(');
    expect(link.style.transform).toContain('scale(1.05)');
  });

  test('resets transform on mouseleave', () => {
    const link = document.createElement('a');
    addMagneticEffect(link);

    link.style.transform = 'translate(5px, 3px) scale(1.05)';
    link.dispatchEvent(new Event('mouseleave'));
    expect(link.style.transform).toBe('translate(0, 0) scale(1)');
  });
});

describe('computeMagneticOffset', () => {
  test('computes offset from center of rect', () => {
    const rect = { left: 0, top: 0, width: 200, height: 100 };
    const result = computeMagneticOffset(150, 75, rect, 0.1);

    expect(result.x).toBeCloseTo(5);
    expect(result.y).toBeCloseTo(2.5);
  });

  test('returns zero offset when cursor is at center', () => {
    const rect = { left: 10, top: 20, width: 100, height: 50 };
    const result = computeMagneticOffset(60, 45, rect);

    expect(result.x).toBeCloseTo(0);
    expect(result.y).toBeCloseTo(0);
  });

  test('returns negative offset when cursor is left/above center', () => {
    const rect = { left: 0, top: 0, width: 100, height: 100 };
    const result = computeMagneticOffset(10, 10, rect, 0.1);

    expect(result.x).toBeLessThan(0);
    expect(result.y).toBeLessThan(0);
  });
});
