// Each illustration has its own gradients, filters and <use> IDs.
// An isolated SVG keeps those references local and leaves the static image as fallback.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function illustrate(svg, type) {
  function animate(selector, frames, duration, delay = 0, stagger = 0) {
    svg.querySelectorAll(selector).forEach((part, index) => {
      part.animate(frames, {
        duration,
        delay: delay + index * stagger,
        easing: 'ease-in-out',
        fill: 'backwards',
      });
    });
  }
  function draw(selector, duration, delay = 0) {
    const length = svg.querySelector(selector).getTotalLength();
    animate(
      selector,
      [
        { strokeDasharray: length, strokeDashoffset: length },
        { strokeDasharray: length, strokeDashoffset: 0 },
      ],
      duration,
      delay,
    );
  }
  const reveal = [
    { opacity: 0.14, transform: 'translateY(5px)' },
    { opacity: 1, transform: 'none' },
  ];
  const brighten = [
    { filter: 'brightness(1)' },
    { filter: 'brightness(1.55)' },
    { filter: 'brightness(1)' },
  ];
  switch (type) {
    case 'prozess':
      draw('.route', 1550, 330);
      animate('.step', reveal, 430, 50, 775);
      animate('.receipt', reveal, 660, 2070);
      break;
    case 'works':
      animate('.request', brighten, 650);
      draw('.arrow', 620, 340);
      animate('.badge', brighten, 900, 920, 420);
      animate('.state', reveal, 500, 930, 420);
      break;
    case 'ai':
      animate('.chart', [{ clipPath: 'inset(0 90% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }], 1650);
      animate('.last', [{ opacity: 0 }, { opacity: 1 }], 250, 1300);
      animate(
        '.budget',
        [{ strokeDasharray: '0 390' }, { strokeDasharray: '245.3 390' }],
        1490,
        550,
      );
      break;
    case 'labs':
      draw('.leader', 600);
      animate('.axis', [{ strokeDashoffset: 0 }, { strokeDashoffset: -104 }], 2600);
      animate(
        '.pivot',
        [
          { transform: 'rotate(0deg)' },
          { transform: 'rotate(112deg)' },
          { transform: 'rotate(0deg)' },
        ],
        2600,
        350,
      );
      break;
    case 'rezepte':
      animate('.ingredient', reveal, 400, 180, 400);
      animate('.transfer', brighten, 800, 1450);
      break;
    case 'hotel':
      animate(
        '.scan',
        [
          { opacity: 0, transform: 'translateY(0)' },
          { opacity: 0.85, offset: 0.12 },
          { opacity: 0.85, offset: 0.85 },
          { opacity: 0, transform: 'translateY(190px)' },
        ],
        1150,
      );
      animate('.booking', [{ opacity: 0 }, { opacity: 0.3 }, { opacity: 0 }], 1300, 1020);
      animate('.entry', reveal, 480, 1050);
      animate('.total', brighten, 880, 1500);
  }
}

async function prepare(art) {
  const img = art.querySelector('img');
  const response = await fetch(img.src, { mode: 'same-origin' });
  if (!response.ok) return;
  const xml = new DOMParser().parseFromString(await response.text(), 'image/svg+xml');
  if (xml.documentElement.localName !== 'svg') return;
  const svg = document.importNode(xml.documentElement, true);
  svg.style.cssText = 'display:block;width:100%;height:auto';
  const frame = document.createElement('div');
  frame.setAttribute('role', 'img');
  frame.setAttribute('aria-label', img.alt);
  frame.attachShadow({ mode: 'open' }).append(svg);
  art.replaceChildren(frame);
  const type = Array.from(art.classList)
    .find((name) => name.startsWith('art-'))
    .slice(4);
  function play() {
    if (reducedMotion.matches || svg.getAnimations({ subtree: true }).length) return;
    illustrate(svg, type);
  }
  const link = art.closest('a') || art;
  link.addEventListener('pointerenter', play);
  link.addEventListener('focus', play);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) svg.getAnimations({ subtree: true }).forEach((a) => a.cancel());
  });
  play();
}

if (
  'IntersectionObserver' in window &&
  Element.prototype.animate &&
  Element.prototype.getAnimations
) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.32) continue;
        observer.unobserve(entry.target);
        if (!reducedMotion.matches)
          prepare(entry.target).catch(() => {
            /* The image also works on its own. */
          });
      }
    },
    { threshold: 0.32 },
  );
  document.querySelectorAll('.art').forEach((art) => observer.observe(art));
}
