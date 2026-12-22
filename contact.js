(() => {
  const c = window.ONG_CONTACT;
  const es = document.documentElement.lang === 'es';
  const text = v => typeof v === 'string' ? v.trim() : '';
  if (c?.verified !== true) return;
  const email = /^[^\s@?&]+@[^\s@?&]+\.[^\s@?&]+$/.test(text(c.email)) ? text(c.email) : '';
  const phone = text(c.phone);
  const whatsapp = /^[0-9]{8,15}$/.test(text(c.whatsapp)) ? text(c.whatsapp) : '';
  if (!email && !phone && !whatsapp) return;

  const list = document.getElementById('channels');
  const add = (label, value, href) => {
    if (!value) return;
    const row = document.createElement('div');
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = label;
    if (href) {
      const a = document.createElement('a');
      a.href = href;
      a.textContent = value;
      dd.append(a);
    } else dd.textContent = value;
    row.append(dt, dd);
    list.append(row);
  };
  add(es ? 'Correo' : 'Email', email, 'mailto:' + email);
  add(es ? 'Teléfono' : 'Phone', phone, 'tel:' + phone.replace(/[^+0-9]/g, ''));
  add('WhatsApp', whatsapp && '+' + whatsapp, 'https://wa.me/' + whatsapp);
  add(es ? 'Dirección' : 'Address', text(c.address));
  add(es ? 'Horario' : 'Hours', text(c.hours?.[es ? 'es' : 'en']));
  list.hidden = false;
  document.getElementById('channels-pending').hidden = true;

  if (!email) return;
  const form = document.getElementById('compose');
  const topic = form.elements.topic;
  const asked = new URLSearchParams(location.search).get('tema');
  if (Array.from(topic.options).some(o => o.value === asked)) topic.value = asked;
  // The message opens in the visitor's own mail app. Nothing is sent to or stored by this site.
  form.addEventListener('submit', e => {
    e.preventDefault();
    const get = n => form.elements[n].value.trim();
    const subject = topic.selectedOptions[0].textContent + ' · ' + get('name');
    const body = get('message') + '\n\n' + get('name') + (get('city') ? '\n' + get('city') : '');
    location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
  form.hidden = false;
})();
