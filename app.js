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
