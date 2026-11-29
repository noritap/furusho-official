const mobileMenu = document.querySelector('.site-mobile-menu');
const menuButton = mobileMenu.querySelector('summary');

mobileMenu.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !mobileMenu.open) return;

  event.preventDefault();
  mobileMenu.open = false;
  menuButton.focus();
});
