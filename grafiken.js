// Each illustration has its own gradients, filters and <use> IDs.
// An isolated SVG keeps those references local and leaves the static image as fallback.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const examples = [
  [
    'Erstelle mir eine App für die',
    'Ausleihe unserer Geräte.',
    'Geräteausleihe',
    'Gerät',
    'Ausgeliehen an',
    'Akkuschrauber',
    'Lea',
    'Ausleihe speichern',
  ],
  [
    'Erstelle mir eine App für die',
    'Aufgaben in unserem Team.',
    'Teamaufgaben',
    'Aufgabe',
    'Zuständig',
    'Angebot prüfen',
    'Ben',
    'Aufgabe anlegen',
  ],
];

function illustrate(svg, type, cycle) {
  const animations = [];
  function run(part, frames, duration, delay = 0, easing = 'ease-in-out') {
    animations.push(part.animate(frames, { duration, delay, easing, fill: 'backwards' }));
  }
  function animate(selector, frames, duration, delay = 0, stagger = 0) {
    svg.querySelectorAll(selector).forEach((part, index) => {
      run(part, frames, duration, delay + index * stagger);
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
    case 'prozess': {
      const steps = [
        ['Termin und Gästezahl festlegen'],
        ['Angebot prüfen und annehmen'],
        ['Blumen anfragen …', 'Blütenwerk bestätigt den Auftrag'],
        ['Blumen geliefert · Saal vorbereitet'],
        ['Gäste treffen ein · Die Feier beginnt'],
        ['Raum übergeben · Rechnung prüfen'],
      ];
      const routes = svg.querySelectorAll('.route');
      const rings = svg.querySelectorAll('.active');
      const checks = svg.querySelectorAll('.complete');
      const final = svg.querySelector('.message');
      svg.querySelectorAll('.update').forEach((el) => el.remove());
      let time = 0;
      steps.forEach((messages, i) => {
        const duration = 1450 * messages.length;
        run(
          rings[i],
          [
            { opacity: 0 },
            { opacity: 1, offset: 0.12 },
            { opacity: 1, offset: 0.86 },
            { opacity: 0 },
          ],
          duration,
          time,
          'linear',
        );
        for (const text of messages) {
          const status = final.cloneNode(false);
          status.textContent = text;
          status.setAttribute('class', 'update');
          status.setAttribute('opacity', '0');
          final.before(status);
          run(
            status,
            [
              { opacity: 0 },
              { opacity: 1, offset: 0.1 },
              { opacity: 1, offset: 0.93 },
              { opacity: 0 },
            ],
            1450,
            time,
            'linear',
          );
          time += 1450;
        }
        run(checks[i], [{ opacity: 0 }, { opacity: 1 }], 220, time - 190);
        if (routes[i]) {
          const length = routes[i].getTotalLength();
          run(
            routes[i],
            [
              { strokeDasharray: length, strokeDashoffset: length },
              { strokeDasharray: length, strokeDashoffset: 0 },
            ],
            360,
            time - 100,
          );
          time += 260;
        }
      });
      run(final, [{ opacity: 0 }, { opacity: 1 }], 350, time);
      break;
    }
    case 'works': {
      const words = examples[cycle % examples.length];
      let i = 0;
      for (const selector of ['.prompt', '.appName', '.label', '.value', '.submit']) {
        svg.querySelectorAll(selector).forEach((el) => {
          el.textContent = words[i++];
        });
      }
      svg.querySelectorAll('.prompt').forEach((el, index) => {
        run(
          el,
          [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }],
          790,
          index * 790,
          'steps(' + el.textContent.length + ')',
        );
        el.style.transformBox = 'fill-box';
      });
      animate(
        '.wireframe',
        [{ opacity: 0.65 }, { opacity: 0.65, offset: 0.87 }, { opacity: 0 }],
        1900,
      );
      draw('.arrow', 510, 1520);
      animate(
        '.building',
        [
          { opacity: 0 },
          { opacity: 1, offset: 0.15 },
          { opacity: 1, offset: 0.83 },
          { opacity: 0 },
        ],
        1440,
        1760,
      );
      animate('.app', [{ opacity: 0 }, { opacity: 1 }], 400, 3200);
      animate(
        '.field',
        [
          { opacity: 0, transform: 'translateY(12px)' },
          { opacity: 1, transform: 'none' },
        ],
        440,
        3500,
        350,
      );
      animate('.ready', [{ opacity: 0 }, { opacity: 1 }], 350, 4690);
      break;
    }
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
  return animations;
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

  let cycle = 0;
  let active = false;
  let timer;
  let animations = [];
  function play() {
    animations = illustrate(svg, type, cycle++);
    Promise.all(animations.map((a) => a.finished))
      .then(() => {
        if (active) timer = setTimeout(play, 2100);
      })
      .catch(() => {}); // Cancellation when leaving the viewport.
  }
  return (enabled) => {
    if (enabled === active) return;
    active = enabled;
    if (active) play();
    else {
      clearTimeout(timer);
      animations.forEach((a) => a.cancel());
    }
  };
}

if ('IntersectionObserver' in window && Element.prototype.animate) {
  const visible = new Set();
  const prepared = new Map();
  let stopped = false;
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'motion-toggle';
  const caption = document.querySelector(
    '.selection .caption, .catalogue + .caption, .detail figcaption',
  );
  caption?.append(toggle);

  function sync() {
    toggle.hidden = reducedMotion.matches;
    toggle.textContent = stopped ? 'Animation starten' : 'Animation pausieren';
    for (const art of document.querySelectorAll('.art')) {
      const enabled = visible.has(art) && !document.hidden && !stopped && !reducedMotion.matches;
      if (enabled && !prepared.has(art)) prepared.set(art, prepare(art));
      prepared
        .get(art)
        ?.then((control) => control?.(enabled))
        .catch(() => {
          /* Static fallback. */
        });
    }
  }
  toggle.addEventListener('click', () => {
    stopped = !stopped;
    sync();
  });
  reducedMotion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.32) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      sync();
    },
    { threshold: 0.32 },
  );
  document.querySelectorAll('.art').forEach((art) => observer.observe(art));
  sync();
}
