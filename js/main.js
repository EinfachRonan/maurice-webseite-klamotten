const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const nav = document.querySelector('[data-nav]');

const syncHeaderState = () => {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 12);
};

const closeMenu = () => {
  if (!menuToggle || !nav) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  nav.classList.remove('is-open');
};

const toggleMenu = () => {
  if (!menuToggle || !nav) return;
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('is-open', !isOpen);
};

syncHeaderState();
window.addEventListener('scroll', syncHeaderState, { passive: true });

menuToggle?.addEventListener('click', toggleMenu);

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('click', (event) => {
  if (!nav || !menuToggle) return;
  if (event.target instanceof Node && !nav.contains(event.target) && !menuToggle.contains(event.target)) {
    closeMenu();
  }
});
