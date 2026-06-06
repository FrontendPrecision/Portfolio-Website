const { createFormHandler, initContactForm } = require('../js/contact-form');

function createFormDOM() {
  const form = document.createElement('form');
  form.classList.add('contact-form');
  form.innerHTML = `
    <input type="text" name="name" value="Test" />
    <button type="submit" class="submit-btn">Send Message</button>
  `;
  return form;
}

describe('createFormHandler', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  test('returns null for null form element', () => {
    expect(createFormHandler(null)).toBeNull();
  });

  test('getSubmitButton finds .submit-btn', () => {
    const form = createFormDOM();
    const handler = createFormHandler(form);
    expect(handler.getSubmitButton().textContent).toBe('Send Message');
  });

  test('setLoadingState disables button and sets loading text', () => {
    const form = createFormDOM();
    const handler = createFormHandler(form);
    const btn = handler.getSubmitButton();

    const originalText = handler.setLoadingState(btn);
    expect(originalText).toBe('Send Message');
    expect(btn.disabled).toBe(true);
    expect(btn.textContent).toBe('Sending...');
    expect(btn.style.cursor).toBe('wait');
    expect(btn.style.opacity).toBe('0.7');
  });

  test('setSuccessState shows success text and calls form.reset()', () => {
    const form = createFormDOM();
    const resetSpy = jest.spyOn(form, 'reset');
    const handler = createFormHandler(form);
    const btn = handler.getSubmitButton();

    handler.setSuccessState(btn);
    expect(btn.textContent).toBe('Message Sent! ✨');
    expect(btn.style.color).toBe('rgb(255, 255, 255)');
    expect(btn.style.opacity).toBe('1');
    expect(resetSpy).toHaveBeenCalledTimes(1);

    resetSpy.mockRestore();
  });

  test('resetState restores original button state', () => {
    const form = createFormDOM();
    const handler = createFormHandler(form);
    const btn = handler.getSubmitButton();

    handler.setLoadingState(btn);
    handler.resetState(btn, 'Send Message');

    expect(btn.disabled).toBe(false);
    expect(btn.textContent).toBe('Send Message');
    expect(btn.style.background).toBe('');
    expect(btn.style.color).toBe('');
    expect(btn.style.cursor).toBe('pointer');
  });

  test('handleSubmit goes through loading → success → reset cycle', () => {
    const form = createFormDOM();
    const handler = createFormHandler(form, { loadingDelay: 100, resetDelay: 200 });
    const btn = handler.getSubmitButton();
    const event = new Event('submit', { cancelable: true });

    handler.handleSubmit(event);
    expect(event.defaultPrevented).toBe(true);
    expect(btn.textContent).toBe('Sending...');
    expect(btn.disabled).toBe(true);

    jest.advanceTimersByTime(100);
    expect(btn.textContent).toBe('Message Sent! ✨');

    jest.advanceTimersByTime(200);
    expect(btn.textContent).toBe('Send Message');
    expect(btn.disabled).toBe(false);
  });
});

describe('initContactForm', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  test('returns null for null form', () => {
    expect(initContactForm(null)).toBeNull();
  });

  test('attaches submit listener that triggers form flow', () => {
    const form = createFormDOM();
    document.body.appendChild(form);
    initContactForm(form, { loadingDelay: 50, resetDelay: 50 });

    form.dispatchEvent(new Event('submit', { cancelable: true }));
    const btn = form.querySelector('.submit-btn');
    expect(btn.textContent).toBe('Sending...');

    jest.advanceTimersByTime(50);
    expect(btn.textContent).toBe('Message Sent! ✨');

    jest.advanceTimersByTime(50);
    expect(btn.textContent).toBe('Send Message');

    document.body.removeChild(form);
  });
});
