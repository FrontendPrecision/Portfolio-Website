const { createMenuToggle, initMenu } = require('../js/menu');

function createMenuDOM() {
  const toggle = document.createElement('button');
  toggle.classList.add('menu-toggle');
  toggle.setAttribute('aria-expanded', 'false');

  const nav = document.createElement('ul');
  nav.innerHTML = '<li><a href="#home">Home</a></li><li><a href="#about">About</a></li>';

  return { toggle, nav };
}

describe('createMenuToggle', () => {
  test('returns null when toggle element is missing', () => {
    expect(createMenuToggle(null, document.createElement('ul'))).toBeNull();
  });

  test('returns null when nav element is missing', () => {
    expect(createMenuToggle(document.createElement('button'), null)).toBeNull();
  });

  test('toggle opens menu and returns true when closed', () => {
    const { toggle, nav } = createMenuDOM();
    const menu = createMenuToggle(toggle, nav);

    const result = menu.toggle();
    expect(result).toBe(true);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(toggle.classList.contains('active')).toBe(true);
    expect(nav.classList.contains('active')).toBe(true);
  });

  test('toggle closes menu and returns false when open', () => {
    const { toggle, nav } = createMenuDOM();
    const menu = createMenuToggle(toggle, nav);

    menu.toggle(); // open
    const result = menu.toggle(); // close
    expect(result).toBe(false);
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(toggle.classList.contains('active')).toBe(false);
    expect(nav.classList.contains('active')).toBe(false);
  });

  test('close resets all active states and aria-expanded', () => {
    const { toggle, nav } = createMenuDOM();
    const menu = createMenuToggle(toggle, nav);

    menu.toggle(); // open
    expect(menu.isOpen()).toBe(true);

    menu.close();
    expect(menu.isOpen()).toBe(false);
    expect(toggle.classList.contains('active')).toBe(false);
    expect(nav.classList.contains('active')).toBe(false);
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });

  test('isOpen reflects current state', () => {
    const { toggle, nav } = createMenuDOM();
    const menu = createMenuToggle(toggle, nav);

    expect(menu.isOpen()).toBe(false);
    menu.toggle();
    expect(menu.isOpen()).toBe(true);
    menu.toggle();
    expect(menu.isOpen()).toBe(false);
  });
});

describe('initMenu', () => {
  test('clicking toggle button opens/closes menu', () => {
    const { toggle, nav } = createMenuDOM();
    initMenu(toggle, nav);

    toggle.click();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');

    toggle.click();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });

  test('clicking a nav link closes the menu', () => {
    const { toggle, nav } = createMenuDOM();
    initMenu(toggle, nav);

    toggle.click(); // open
    expect(toggle.classList.contains('active')).toBe(true);

    const link = nav.querySelector('a');
    link.click();
    expect(toggle.classList.contains('active')).toBe(false);
    expect(nav.classList.contains('active')).toBe(false);
  });

  test('returns null for missing elements', () => {
    expect(initMenu(null, null)).toBeNull();
  });
});
