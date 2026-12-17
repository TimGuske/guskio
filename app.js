const menu = document.querySelector('.nav-toggle');
const nav = document.querySelector('#main-nav');
const mobile = window.matchMedia('(max-width: 730px)');

function setMenuOpen(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
}

nav.parentElement.classList.add('nav-enhanced');
menu.addEventListener('click', () => setMenuOpen(!nav.classList.contains('open')));
nav.addEventListener('click', event => {
  if (event.target.closest('a')) setMenuOpen(false);
});
document.addEventListener('click', event => {
  if (!event.target.closest('.nav-enhanced')) setMenuOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenuOpen(false);
    menu.focus();
  }
});
mobile.addEventListener('change', () => setMenuOpen(false));

if (document.body.classList.contains('home')) {
  const sectionRoutes = {
    '#profil': 'profil.html',
    '#leistungen': 'leistungen.html',
    '#projekte': 'projekte.html',
    '#zusammenarbeit': 'kontakt.html#zusammenarbeit',
    '#kontakt': 'kontakt.html',
  };
  if (Object.hasOwn(sectionRoutes, location.hash)) {
    location.replace(sectionRoutes[location.hash]);
  }
}
