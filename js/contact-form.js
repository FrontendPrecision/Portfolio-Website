/**
 * Contact form submission feedback module.
 * Handles loading → success → reset animation cycle.
 */

function createFormHandler(formElement, { loadingDelay = 1500, resetDelay = 4000 } = {}) {
  if (!formElement) return null;

  function getSubmitButton() {
    return formElement.querySelector('.submit-btn');
  }

  function setLoadingState(btn) {
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Sending...';
    btn.style.cursor = 'wait';
    btn.style.opacity = '0.7';
    return originalText;
  }

  function setSuccessState(btn) {
    btn.textContent = 'Message Sent! ✨';
    btn.style.background = 'var(--secondary-color)';
    btn.style.color = '#fff';
    btn.style.opacity = '1';
    formElement.reset();
  }

  function resetState(btn, originalText) {
    btn.disabled = false;
    btn.textContent = originalText;
    btn.style.background = '';
    btn.style.color = '';
    btn.style.cursor = 'pointer';
  }

  function handleSubmit(event) {
    event.preventDefault();
    const submitBtn = getSubmitButton();
    if (!submitBtn) return;

    const originalText = setLoadingState(submitBtn);

    setTimeout(() => {
      setSuccessState(submitBtn);
      setTimeout(() => {
        resetState(submitBtn, originalText);
      }, resetDelay);
    }, loadingDelay);
  }

  return { handleSubmit, setLoadingState, setSuccessState, resetState, getSubmitButton };
}

function initContactForm(formElement, options) {
  const handler = createFormHandler(formElement, options);
  if (!handler) return null;

  formElement.addEventListener('submit', handler.handleSubmit);
  return handler;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { createFormHandler, initContactForm };
}
