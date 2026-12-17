const menu=document.querySelector('.nav-toggle'),nav=document.querySelector('#main-nav');
const close=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Menü öffnen')};
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))close();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Menü schließen')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});

if(document.body.classList.contains('home')){const old={'#profil':'profil.html','#leistungen':'leistungen.html','#projekte':'projekte.html','#zusammenarbeit':'kontakt.html#zusammenarbeit','#kontakt':'kontakt.html'};if(old[location.hash])location.replace(old[location.hash]);}
