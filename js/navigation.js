const nav = document.querySelector('#site-nav');
const toggle = document.querySelector('.menu-toggle');
const narrow = window.matchMedia('(max-width: 42rem)');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.hidden = narrow.matches && !open;
}

function syncLayout() {
  toggle.hidden = !narrow.matches;
  setMenu(false);
}

toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (event) => {
  if (!narrow.matches) return;
  const link = event.target.closest('a');
  if (!link) return;
  setMenu(false);
  const section = document.querySelector(link.getAttribute('href'));
  if (section) {
    section.setAttribute('tabindex', '-1');
    section.focus({ preventScroll: true });
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && narrow.matches && !nav.hidden) {
    setMenu(false);
    toggle.focus();
  }
});
narrow.addEventListener('change', syncLayout);
syncLayout();
