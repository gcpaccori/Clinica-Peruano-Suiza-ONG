// Menu, photos, motion preference and the details that appear once the clinic confirms its data.
(() => {
  const root = document.documentElement;
  const es = root.lang === 'es';

  // Mobile menu
  const menu = document.querySelector('.menu');
  const nav = document.getElementById('nav');
  const setMenu = open => {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', e => { if (!menu.contains(e.target) && !nav.contains(e.target)) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); }
  });
  matchMedia('(max-width:1050px)').addEventListener('change', () => setMenu(false));

  // A photo that fails tries its spare. Without one, its frame is hidden.
  document.querySelectorAll('img').forEach(img => {
    const fail = () => {
      const spare = img.dataset.fallback;
      if (spare) { delete img.dataset.fallback; img.src = spare; return; }
      const figure = img.closest('figure');
      if (figure) figure.hidden = true;
    };
    img.addEventListener('error', fail);
    if (img.complete && !img.naturalWidth) fail();
  });

  // The pause button is remembered during the visit. html.quiet stops every animation.
  const toggle = document.getElementById('motion-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  try { paused = sessionStorage.getItem('osp-motion') === 'off'; } catch {}
  const sync = () => {
    root.classList.toggle('quiet', paused || reduced.matches);
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? toggle.dataset.resume : toggle.dataset.pause;
  };
  toggle.addEventListener('click', () => {
    paused = !paused;
    try { sessionStorage.setItem('osp-motion', paused ? 'off' : 'on'); } catch {}
    sync();
  });
  reduced.addEventListener('change', sync);
  sync();

  // Opens the policy or question a link points to, also when arriving from another page.
  const reveal = () => {
    let el;
    try { el = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return; }
    if (el?.tagName === 'DETAILS' && !el.open) { el.open = true; el.scrollIntoView(); }
  };
  addEventListener('hashchange', reveal);
  document.addEventListener('click', e => { if (e.target.closest('a[href*="#"]')) setTimeout(reveal); });
  reveal();

  // The proposals notice and the footer WhatsApp link follow the same switch as the contact page.
  const contact = window.ONG_CONTACT;
  if (contact?.verified === true) {
    document.querySelectorAll('[data-channel]').forEach(el => { el.hidden = el.dataset.channel !== 'open'; });
    const column = document.querySelector('footer .foot > div');
    if (/^[0-9]{8,15}$/.test(contact.whatsapp || '') && column) {
      const a = document.createElement('a');
      a.className = 'footer-whatsapp';
      a.href = 'https://wa.me/' + contact.whatsapp;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = es ? 'Escríbenos por WhatsApp' : 'Message us on WhatsApp';
      column.append(a);
    }
  }

  // Registration details appear once verified. Rows without a value are left out.
  const legal = window.ONG_LEGAL;
  if (legal?.verified === true) {
    document.querySelectorAll('[data-legal]').forEach(el => {
      const key = el.dataset.legal;
      const value = typeof legal[key] === 'string' ? legal[key].trim() : '';
      if (!value || (key === 'ruc' && !/^[0-9]{11}$/.test(value))) {
        el.parentElement.remove();
        return;
      }
      el.textContent = value;
      el.closest('dl').hidden = false;
      document.querySelector('[data-legal-title]')?.removeAttribute('hidden');
    });
  }
})();
