// Handle rerendered headers without registering duplicate Drupal listeners.
if (!document.documentElement.hasAttribute('data-header-menu-initialized')) {
  document.documentElement.setAttribute('data-header-menu-initialized', '');

  document.addEventListener('click', (event) => {
    const button = event.target.closest('.header__mobile button.nav-trigger');
    if (button) {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || event.defaultPrevented) return;

    const header = event.target.closest('.header__mobile');
    const button = header?.querySelector('.nav-trigger[aria-expanded="true"]');
    if (button) {
      event.preventDefault();
      button.setAttribute('aria-expanded', 'false');
      button.focus();
    }
  });
}
