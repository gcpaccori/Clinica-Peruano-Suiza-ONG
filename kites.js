// Kites that fly in every .kites box. data-flight picks the scene below.
// Positions are fractions of the box. On the home page the strings start at the children's hands,
// so those anchors are fractions of the photo.
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const C = { sun: '#ffcb1f', pink: '#e0115f', leaf: '#12a052', orange: '#ff8a1e', sky: '#0f6fd6', white: '#ffffff', ink: '#14245c' };
  const root = document.documentElement;
  const polar = (r, a) => [r * Math.sin(a), -r * Math.cos(a)];
  const wheel = (n, outer, inner = outer) => Array.from({ length: n }, (_, i) => polar(i % 2 ? inner : outer, i * 2 * Math.PI / n));
  const SHAPES = {
    diamond: { center: [0, -.25], rim: [[0, -1], [.74, -.25], [0, 1], [-.74, -.25]], foot: 1 },
    hexagon: { center: [0, 0], rim: wheel(6, .92), foot: .92 },
    star: { center: [0, 0], rim: wheel(12, 1, .58), foot: 1 }
  };
  const SCENES = {
    home: [
      { shape: 'diamond', at: [.91, .19], small: [.85, .46], size: .08, colors: ['pink', 'sun', 'pink', 'orange'], hand: [.655, .55] },
      { shape: 'hexagon', at: [.675, .15], small: [.46, .625], size: .055, colors: ['sun', 'leaf', 'white'], hand: [.512, .6] }
    ],
    page: [
      { shape: 'star', at: [.8, .36], small: [.76, .74], size: .078, colors: ['sun', 'pink'], from: [.56, 1.15] },
      { shape: 'diamond', at: [.63, .34], small: [.3, .74], size: .05, colors: ['white', 'orange', 'white', 'sun'], from: [.5, 1.2] },
      { shape: 'hexagon', at: [.94, .56], small: [.95, .62], size: .04, colors: ['orange', 'white', 'pink'], from: [.8, 1.2] }
    ],
    lost: [{ shape: 'diamond', at: [.8, .3], small: [.8, .74], size: .08, colors: ['pink', 'sun', 'pink', 'orange'], loose: true }],
    gift: [
      { shape: 'diamond', at: [.68, .24], size: .15, colors: ['pink', 'sun', 'pink', 'orange'], from: [.98, 1.1] },
      { shape: 'hexagon', at: [.3, .2], size: .11, colors: ['sun', 'leaf', 'white'], from: [.92, 1.1] },
      { shape: 'star', at: [.88, .5], size: .1, colors: ['orange', 'white'], from: [.99, 1.1] },
      { shape: 'diamond', at: [.49, .1], size: .075, colors: ['leaf', 'white', 'leaf', 'sun'], from: [.95, 1.1] },
      { shape: 'star', at: [.12, .4], size: .07, colors: ['pink', 'sun'], from: [.9, 1.1] }
    ]
  };
  const make = (name, attrs, parent) => {
    const el = document.createElementNS(NS, name);
    for (const key in attrs) el.setAttribute(key, attrs[key]);
    parent.append(el);
    return el;
  };
  const n = v => v.toFixed(1);

  function build(spec, svg, i) {
    const { center, rim, foot } = SHAPES[spec.shape];
    const g = make('g', {}, svg);
    const string = spec.loose ? null : make('path', { fill: 'none', stroke: '#fff', 'stroke-width': 1.6, opacity: .85 }, g);
    const tail = make('path', { fill: 'none', stroke: C.white, 'stroke-width': 2 }, g);
    const bows = Array.from({ length: 6 }, (_, k) => make('path', { d: 'M0 0-1-.62V.62ZM0 0 1-.62V.62Z', fill: C[spec.colors[k % spec.colors.length]] }, g));
    const body = make('g', {}, g);
    rim.forEach((p, k) => {
      const q = rim[(k + 1) % rim.length];
      make('path', { d: `M${center}L${p}L${q}Z`, fill: C[spec.colors[k % spec.colors.length]] }, body);
    });
    make('path', { d: rim.map(p => `M${center}L${p}`).join(''), stroke: C.ink, 'stroke-width': .025, opacity: .5 }, body);
    return { spec, foot, g, string, tail, bows, body, seed: i * 2.1 + .6, up: 0, on: true };
  }

  document.querySelectorAll('.kites').forEach(box => {
    const scene = box.dataset.flight;
    const svg = make('svg', { 'aria-hidden': 'true' }, box);
    const kites = SCENES[scene].map((spec, i) => build(spec, svg, i));
    const photo = box.parentElement.querySelector('.viva-photo');
    let W = 0, H = 0, P = null, frame = 0, last = 0, clock = 0, visible = true, lean = 0, aim = 0;

    const measure = () => {
      const b = box.getBoundingClientRect();
      W = b.width; H = b.height;
      if (photo) {
        const r = photo.getBoundingClientRect();
        P = { x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height };
      }
      draw();
    };

    function draw() {
      const narrow = W < 821 && scene !== 'gift';
      for (const k of kites) {
        const { spec, seed } = k;
        k.g.style.display = k.up > .01 ? '' : 'none';
        if (k.up <= .01) continue;
        const rise = 1 - (1 - k.up) ** 3;
        const at = narrow && spec.small ? spec.small : spec.at;
        const size = spec.size * (narrow ? Math.max(W, 380) * 1.75 : scene === 'gift' ? Math.min(W, H) * 1.05 : Math.min(W, 1700));
        const from = spec.hand && P ? [P.x + spec.hand[0] * P.w, P.y + spec.hand[1] * P.h] : (spec.from || [at[0], 1.3]).map((v, i) => v * (i ? H : W));
        const drift = size * (.2 * Math.sin(clock * .7 + seed) + .5 * lean);
        const tx = at[0] * W + drift;
        const ty = at[1] * H + size * .14 * Math.sin(clock * 1.1 + seed * 2);
        const x = from[0] + (tx - from[0]) * rise;
        const y = from[1] + (ty - from[1]) * rise;
        const s = size * (.25 + .75 * rise);
        const tilt = 13 * Math.sin(seed * 3) + 5 * Math.sin(clock * .9 + seed) + lean * 9;
        k.body.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(${n(tilt)}) scale(${n(s)})`);
        if (k.string) k.string.setAttribute('d', `M${n(from[0])} ${n(from[1])}Q${n(from[0] + (x - from[0]) * .22)} ${n((from[1] + y) / 2)} ${n(x)} ${n(y)}`);
        const a = tilt * Math.PI / 180;
        const fx = x - Math.sin(a) * s * k.foot, fy = y + Math.cos(a) * s * k.foot;
        const length = s * 2.3;
        const point = u => [
          fx + u * length * (.34 + lean * .25) + Math.sin(u * 7 - clock * 2.4 + seed) * s * .3 * u,
          fy + u * length * .86
        ];
        let d = `M${n(fx)} ${n(fy)}`;
        for (let i = 1; i <= 16; i++) d += 'L' + point(i / 16).map(n).join(' ');
        k.tail.setAttribute('d', d);
        k.bows.forEach((bow, i) => {
          const u = (i + 1) / 6;
          const [bx, by] = point(u), [cx, cy] = point(u - .03);
          const angle = Math.atan2(by - cy, bx - cx) * 180 / Math.PI - 90;
          bow.setAttribute('transform', `translate(${n(bx)} ${n(by)}) rotate(${n(angle)}) scale(${n(s * .15)})`);
        });
      }
    }

    function tick(now) {
      frame = 0;
      const dt = Math.min(.05, last ? (now - last) / 1000 : .016);
      last = now;
      clock += dt;
      lean += (aim - lean) * dt * 2;
      kites.forEach((k, i) => {
        const goal = k.on ? 1 : 0;
        if (clock > i * .22) k.up += Math.max(-dt * 1.6, Math.min(dt / 1.5, goal - k.up));
      });
      draw();
      run();
    }
    function run() {
      if (root.classList.contains('quiet')) {
        kites.forEach(k => { k.up = k.on ? 1 : 0; });
        draw();
        last = 0;
        return;
      }
      if (visible && !frame) frame = requestAnimationFrame(tick);
    }

    // On the donation page a larger gift puts more kites in the sky.
    if (scene === 'gift') {
      const form = document.getElementById('gift');
      const fly = () => {
        const chosen = form.elements.amount.value;
        const value = Number(chosen === 'other' ? form.elements.custom.value : chosen);
        const total = value >= 50 ? 5 : value >= 35 ? 4 : value >= 20 ? 3 : value >= 10 ? 2 : 1;
        kites.forEach((k, i) => { k.on = i < total; });
        run();
      };
      form.addEventListener('input', fly);
      fly();
    }
    if (matchMedia('(pointer:fine)').matches) {
      box.parentElement.addEventListener('pointermove', e => { aim = e.clientX / innerWidth * 2 - 1; }, { passive: true });
      box.parentElement.addEventListener('pointerleave', () => { aim = 0; });
    }
    new ResizeObserver(measure).observe(box);
    new IntersectionObserver(entries => { visible = entries.at(-1).isIntersecting; last = 0; run(); }).observe(box);
    new MutationObserver(run).observe(root, { attributes: true, attributeFilter: ['class'] });
    measure();
    run();
  });
})();
