// Opens the policy or question a link points to, also when arriving from another page.
(() => {
  const open = () => {
    let el;
    try { el = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return; }
    if (el?.tagName === 'DETAILS' && !el.open) { el.open = true; el.scrollIntoView(); }
  };
  addEventListener('hashchange', open);
  open();
})();
// The proposals notice follows the same switch as the contact page.
if (window.ONG_CONTACT?.verified === true) {
  document.querySelectorAll('[data-channel]').forEach(el => { el.hidden = el.dataset.channel !== 'open'; });
}
// WhatsApp link in the footer of every page, once the number is confirmed.
(() => {
  const c = window.ONG_CONTACT;
  const column = document.querySelector('footer .foot > div');
  if (c?.verified !== true || !/^[0-9]{8,15}$/.test(c.whatsapp || '') || !column) return;
  const a = document.createElement('a');
  a.className = 'footer-whatsapp';
  a.href = 'https://wa.me/' + c.whatsapp;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.textContent = document.documentElement.lang === 'es' ? 'Escríbenos por WhatsApp' : 'Message us on WhatsApp';
  column.append(a);
})();
// Registration details appear once verified. Rows without a value are left out.
(() => {
  const legal = window.ONG_LEGAL;
  if (legal?.verified !== true) return;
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
})();
