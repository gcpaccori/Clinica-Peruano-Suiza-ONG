(() => {
  const $ = s => document.querySelector(s);
  const all = s => Array.from(document.querySelectorAll(s));
  const toggle = $('#motion-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  const cover = $('.panorama,.sdg-journal-cover');
  const portrait = $('#portrait path');
  const contents = all('.journal-index a');
  const chapters = contents.map(a => document.getElementById(a.hash.slice(1)));
  const photos = all('.sky-chapter,.journal-media,.cps-team,.portal-band');
  const cta = $('.panorama .hero-actions .btn');
  const active = new Set();
  let frame = 0;
  const clamp = n => Math.min(1, Math.max(0, n));
  function render() {
    frame = 0;
    const quiet = root.classList.contains('quiet');
    const box = cover?.getBoundingClientRect();
    const action = cta?.getBoundingClientRect();
    const positions = chapters.map(el => el?.getBoundingClientRect().top);
    const progress = Array.from(active, el => {
      const rect = el.getBoundingClientRect();
      return [el, quiet ? 1 : clamp((innerHeight-rect.top)/Math.min(rect.height*.85,innerHeight*.75))];
    });
    if (cover) {
      const pass = quiet ? 0 : clamp(-box.top/box.height);
      cover.style.setProperty('--pass', pass);
      if (portrait) {
        const radius = (.44 - .38 * clamp(pass * 1.75)).toFixed(3);
        portrait.setAttribute('d', 'M0 '+radius+' Q0 0 '+radius+' 0 H.92 Q1 0 1 .08 V.92 Q1 1 .92 1 H.08 Q0 1 0 .92 Z');
      }
    }
    if (action) document.body.classList.toggle('hide-gift', action.bottom>78 && action.top<innerHeight);
    progress.forEach(([el,n]) => el.style.setProperty('--open', n.toFixed(3)));
    let index = -1;
    positions.forEach((top,i) => { if (top < innerHeight*.45) index = i; });
    contents.forEach((link,i) => {
      link.classList.toggle('current', i === index);
      if (i === index) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  function queue() { if (!frame) frame = requestAnimationFrame(render); }
  function sync() {
    const paused = document.body.classList.contains('motion-paused');
    root.classList.toggle('quiet', reduced.matches || paused);
    if (root.classList.contains('quiet')) photos.forEach(el => el.style.removeProperty('--open'));
    queue();
  }
  try { if (sessionStorage.getItem('osp-motion') === 'off' && toggle?.getAttribute('aria-pressed') === 'false') toggle.click(); } catch {}
  toggle?.addEventListener('click', () => {
    try {sessionStorage.setItem('osp-motion', document.body.classList.contains('motion-paused') ? 'off' : 'on');} catch {}
    sync();
  });
  reduced.addEventListener('change',sync);
  sync();
  if ('IntersectionObserver' in window) {
    const watch = new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting ? active.add(e.target) : active.delete(e.target));
      queue();
    }, {rootMargin:'100px'});
    photos.forEach(el => watch.observe(el));
    const arrival = new IntersectionObserver(entries => {
      entries.filter(e => e.isIntersecting).forEach(({target}) => {
        arrival.unobserve(target);
        if (!root.classList.contains('quiet')) target.classList.add('arrival');
      });
    }, {threshold:.07});
    all('.portal-card,.culture-value,.journal-home-card,.journal-story,.journal-measure,.giving-list a,.process-item,.fund-menu button,.participate-links a,.collaborator-card,.program-sdg,.bank-card,.faq details').forEach(el => {
      el.style.setProperty('--lag', (Array.from(el.parentNode.children).indexOf(el)%4)*65+'ms');
      arrival.observe(el);
    });
  }
  ['scroll','resize','pageshow'].forEach(type => addEventListener(type,queue,{passive:true}));
})();
