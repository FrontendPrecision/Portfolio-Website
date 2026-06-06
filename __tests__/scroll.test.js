const { createFadeInObserver, createThrottledScrollHandler } = require('../js/scroll');

let observerCallback;
const mockObserve = jest.fn();

beforeEach(() => {
  observerCallback = null;
  mockObserve.mockClear();

  global.IntersectionObserver = class {
    constructor(callback) {
      observerCallback = callback;
    }
    observe(...args) {
      mockObserve(...args);
    }
    disconnect() {}
  };
});

describe('createFadeInObserver', () => {
  test('returns null for empty targets', () => {
    expect(createFadeInObserver([])).toBeNull();
    expect(createFadeInObserver(null)).toBeNull();
  });

  test('creates observer and observes all targets', () => {
    const t1 = document.createElement('h1');
    const t2 = document.createElement('h1');

    const observer = createFadeInObserver([t1, t2]);
    expect(observer).toBeDefined();
    expect(mockObserve).toHaveBeenCalledTimes(2);
    expect(mockObserve).toHaveBeenCalledWith(t1);
    expect(mockObserve).toHaveBeenCalledWith(t2);
  });

  test('adds visible class when element is intersecting', () => {
    const target = document.createElement('h1');
    createFadeInObserver([target]);

    observerCallback([{ isIntersecting: true, target }]);
    expect(target.classList.contains('visible')).toBe(true);
  });

  test('does not add class when element is not intersecting', () => {
    const target = document.createElement('h1');
    createFadeInObserver([target]);

    observerCallback([{ isIntersecting: false, target }]);
    expect(target.classList.contains('visible')).toBe(false);
  });

  test('uses custom className option', () => {
    const target = document.createElement('h1');
    createFadeInObserver([target], { className: 'fade-in' });

    observerCallback([{ isIntersecting: true, target }]);
    expect(target.classList.contains('fade-in')).toBe(true);
  });
});

describe('createThrottledScrollHandler', () => {
  test('calls callback via requestAnimationFrame', () => {
    const rafCallbacks = [];
    jest.spyOn(window, 'requestAnimationFrame').mockImplementation(cb => {
      rafCallbacks.push(cb);
      return rafCallbacks.length;
    });

    const callback = jest.fn();
    const handler = createThrottledScrollHandler(callback);

    handler();
    expect(callback).not.toHaveBeenCalled();
    expect(rafCallbacks).toHaveLength(1);

    rafCallbacks[0]();
    expect(callback).toHaveBeenCalledTimes(1);

    window.requestAnimationFrame.mockRestore();
  });

  test('throttles multiple calls to one per animation frame', () => {
    const rafCallbacks = [];
    jest.spyOn(window, 'requestAnimationFrame').mockImplementation(cb => {
      rafCallbacks.push(cb);
      return rafCallbacks.length;
    });

    const callback = jest.fn();
    const handler = createThrottledScrollHandler(callback);

    handler();
    handler();
    handler();

    expect(rafCallbacks).toHaveLength(1);

    rafCallbacks[0]();
    expect(callback).toHaveBeenCalledTimes(1);

    handler();
    expect(rafCallbacks).toHaveLength(2);

    window.requestAnimationFrame.mockRestore();
  });
});
