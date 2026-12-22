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
