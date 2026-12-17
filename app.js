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

function setupWave(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 800px)');
  const { sin, cos, exp, PI } = Math;
  const samples = 320;
  const envelope = Array.from({ length: samples + 1 }, (_, i) =>
    .39 * exp(-(((i / samples - .52) * 3.2) ** 2))
  );
  let width, height, visible = false;
  let frame, lastTime, elapsed = 0, pointer = 0, target = 0;

  function draw() {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    const count = mobile.matches ? 47 : 85;
    // Offset the two motions so the wave keeps flowing at the turning points.
    const cycle = 2 * PI * elapsed / (mobile.matches ? 9000 : 12000);
    const amplitude = mobile.matches ? .48 : .26;
    const phase = reduced.matches ? 0 : amplitude * sin(cycle) + pointer;
    const ripple = reduced.matches ? 0 : amplitude * .65 * cos(cycle);
    for (let j = 0; j <= count; j++) {
      const k = j / count;
      const bend = cos(k * 3.4 - .2);
      ctx.globalAlpha = .15 + .36 * (.5 + .5 * cos(k * 8.5 + .2)) ** 2 + (j % 13 === 0 ? .18 : 0);
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        const t = u * 7.7 + k * 1.52 + phase;
        const x = u + .045 * sin(t * 1.9 + k * 2.7);
        const y = .52 + envelope[i] * (sin(t - 2.8) * bend + .62 * cos(t * 1.46 + k * 1.75 - .6 + ripple))
          + .09 * sin(u * 6 + k * 2.7 + .35);
        ctx.lineTo(x * width, (.48 + (y - .53) * .76) * height);
      }
      ctx.stroke();
    }
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const scale = Math.min(devicePixelRatio || 1, 2.5);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineWidth = mobile.matches ? .75 : .88;
    const gradient = ctx.createLinearGradient(0, 0, width, height * .48);
    gradient.addColorStop(0, '#0060a0');
    gradient.addColorStop(.28, '#159bce');
    gradient.addColorStop(.5, '#58e9cb');
    gradient.addColorStop(.76, '#3274da');
    gradient.addColorStop(1, '#397ec4');
    ctx.strokeStyle = gradient;
    draw();
  }

  function tick(now) {
    const delta = now - lastTime;
    if (delta >= 1000 / 30 - 1) {
      lastTime = now;
      elapsed += Math.min(delta, 80);
      pointer += (target - pointer) * .08;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }

  function syncMotion() {
    cancelAnimationFrame(frame);
    if (reduced.matches) {
      draw();
    } else if (visible && !document.hidden) {
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  const hero = canvas.closest('.hero');
  hero.addEventListener('pointermove', event => {
    if (reduced.matches || event.pointerType !== 'mouse') return;
    target = .09 * (event.clientX / innerWidth - .5 + .6 * (event.clientY / innerHeight - .5));
  });
  hero.addEventListener('pointerleave', () => { target = 0; });
  reduced.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMotion();
  }).observe(canvas);
}

const wave = document.querySelector('.hero-wave');
if (wave) setupWave(wave);
