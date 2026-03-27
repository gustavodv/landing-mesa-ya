// Mesa Ya — main.js
// Funcionalidad del menú hamburguesa (móvil)

const hamburger = document.querySelector('.hamburger');
const navMobile = document.getElementById('nav-mobile');

if (hamburger && navMobile) {
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!isOpen));
    navMobile.hidden = isOpen;
  });

  // Cierra el menú al hacer clic en un enlace
  navMobile.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.setAttribute('aria-expanded', 'false');
      navMobile.hidden = true;
    });
  });
}

// Cierra el menú al redimensionar a desktop
window.addEventListener('resize', () => {
  if (window.innerWidth >= 600) {
    hamburger.setAttribute('aria-expanded', 'false');
    navMobile.hidden = true;
  }
});
