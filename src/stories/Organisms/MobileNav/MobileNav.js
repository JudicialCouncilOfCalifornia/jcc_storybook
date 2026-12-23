// Delegate once so Drupal reattachments and Storybook rerenders work too.
if (!document.documentElement.hasAttribute('data-mobile-nav-initialized')) {
  document.documentElement.setAttribute('data-mobile-nav-initialized', '');

  document.addEventListener('click', (event) => {
    const button = event.target.closest('.mobile-nav button.mobile-nav__button');
    if (button) {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
    }
  });

  // Handle Escape in an open section before the enclosing menu handles it.
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || event.defaultPrevented) return;

    const group = event.target.closest('.mobile-nav__primary-nav__group');
    const button = group?.querySelector('.mobile-nav__button[aria-expanded="true"]');
    if (button) {
      event.preventDefault();
      button.setAttribute('aria-expanded', 'false');
      button.focus();
    }
  }, true);
}
