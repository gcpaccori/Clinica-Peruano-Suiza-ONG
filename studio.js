(() => {
  const gallery = document.querySelector('.gallery');
  const slides = [...gallery.children];
  const controls = document.querySelector('.switcher');
  const cover = document.querySelector('.cover');
  const currency = document.querySelector('#hero-currency');
  let index = 0, start, frame;
  const title = cover.querySelector('h1');
  const message = cover.querySelector('.manifest p');
  const stories = [
    [title.firstChild.data, title.querySelector('span').textContent, message.textContent],
    ...(document.documentElement.lang === 'en' ? [
      ['Care starts','at home.', 'Help families learn how to prevent illness and when to seek medical care.'],
      ['Care closer','to home.', 'Help families in remote communities reach a checkup or get urgent care.']
    ] : [
      ['Cuidar se','aprende.', 'Ayuda a que más familias sepan cómo prevenir enfermedades y cuándo buscar atención.'],
      ['Llegar más','lejos.', 'Apoya a familias de comunidades alejadas para que accedan a controles y atención urgente.']
    ])
  ];
  function change(delta) {
    index = (index + delta + slides.length) % slides.length;
    slides.forEach((slide,i) => slide.setAttribute('aria-hidden', i !== index));
    const [first, last, copy] = stories[index];
    title.firstChild.data = first;
    title.querySelector('span').textContent = last;
    message.textContent = copy;
    if (!root.classList.contains('quiet') && !reduced.matches && title.animate) {
      for (const element of [title, message]) element.animate(
        [{opacity:.5,transform:'translateY(7px)'},{opacity:1,transform:'none'}],
        {duration:320,easing:'ease-out'});
    }
    queue();
    controls.querySelector('span').textContent = '0'+(index+1);
    controls.style.setProperty('--step',index*100+'%');
  }
  controls.querySelectorAll('button').forEach((btn,i) => btn.onclick = () => change(i ? 1 : -1));
  gallery.addEventListener('touchstart', e => start=e.touches[0],{passive:true});
  gallery.addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX-start.clientX;
    if (Math.abs(dx)>50 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-start.clientY)*1.5) change(dx<0?1:-1);
    start=null;
  },{passive:true});
  function labelAmounts() {
    document.querySelectorAll('.hero-amounts input').forEach(input => input.nextElementSibling.textContent=(currency.value==='PEN'?'S/ ':'$')+input.value);
  }
  currency.addEventListener('change',labelAmounts);
  addEventListener('pageshow',labelAmounts);
  labelAmounts();
  // Measure the natural center of the header slot independently of its translated child.
  const slot = document.querySelector('.give-position');
  const origin = document.querySelector('.give-start');
  const header = document.querySelector('header');
  const menu = header.querySelector('.menu');
  const row = slot.parentElement;
  const banner = document.querySelector("#cookie-banner");
  const root = document.documentElement;
  const body = document.body;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let atStart, flight;
  body.classList.add('has-gift');
  function placeGift() {
    const home = origin.getBoundingClientRect();
    const fixed = header.getBoundingClientRect();
    const quiet = reduced.matches || root.classList.contains('quiet');
    const menuOpen = menu.getAttribute('aria-expanded') === 'true';
    const clearance = home.top - fixed.bottom;
    const bottom = banner && !banner.hidden ? banner.getBoundingClientRect().top : innerHeight;
    const next = !menuOpen && home.bottom < bottom - 4 && clearance > (atStart === false ? 94 : 62);
    if (quiet || menuOpen) flight?.cancel();
    if (!next && atStart === false) return;
    const moved = next !== atStart;
    const before = moved ? slot.getBoundingClientRect() : null;
    const animate = moved && atStart !== undefined && !quiet && !menuOpen &&
      before.bottom > 0 && before.top < innerHeight && slot.animate;
    if (moved) flight?.cancel();
    if (next) {
      const anchor = row.getBoundingClientRect();
      const dx = home.left + home.width/2 - (anchor.left + slot.offsetWidth/2);
      const dy = home.top + home.height/2 - (anchor.top + anchor.height/2);
      if (slot.style.getPropertyValue('--dx') !== dx+'px') slot.style.setProperty('--dx', dx+'px');
      slot.style.setProperty('--dy', dy+'px');
    }
    if (!moved) return;
    body.classList.toggle('gift-at-start', next);
    atStart = next;
    if (animate) {
      const after = slot.getBoundingClientRect();
      const x = before.x-after.x, y = before.y-after.y;
      flight = slot.animate([
        {transform:'translate('+x+'px,'+y+'px)'},
        {transform:'translate(0,0)'}
      ], {duration:420,easing:'cubic-bezier(.22,.76,.22,1)'});
    }
  }
  new MutationObserver(queue).observe(menu,{attributes:true,attributeFilter:['aria-expanded']});
  const sizeObserver = new ResizeObserver(queue);
  sizeObserver.observe(cover);
  sizeObserver.observe(slot);
  if (banner) sizeObserver.observe(banner);
  document.fonts.ready.then(queue);
  reduced.addEventListener('change',queue);
  placeGift();
  function paint(){
    frame=0;
    const box=cover.getBoundingClientRect();
    if (box.bottom >= 0 || atStart) placeGift();
    if (box.bottom < 0) return;
    const progress = reduced.matches || root.classList.contains('quiet') ? 0 : Math.max(0,Math.min(1,-box.top/box.height));
    cover.style.setProperty('--grow',1+progress*.06);
    cover.style.setProperty('--drift',progress*14+'%');
  }
  function queue(){if(!frame) frame=requestAnimationFrame(paint)}
  ['scroll','resize','pageshow'].forEach(name=>addEventListener(name,queue,{passive:true}));
  new MutationObserver(queue).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  queue();
})();
