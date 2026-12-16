(() => {
  const currency = document.querySelector('#hero-currency');
  function amounts() {
    for (const input of document.querySelectorAll('.hero-amounts input')) {
      input.nextElementSibling.textContent = (currency.value === 'PEN' ? 'S/ ' : '$') + input.value;
    }
  }
  currency.addEventListener('change', amounts);
  window.addEventListener('pageshow', amounts);
  amounts();

  const vista = document.querySelector('.vista');
  const route = vista.querySelector('.thread path');
  const traveler = vista.querySelector('.traveler');
  const length = route.getTotalLength();
  const pulse = document.querySelector('.urgency-pulse');
  const gift = document.querySelector('.giving-pulse');
  const dock = document.querySelector('.dock');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const cards = [...document.querySelectorAll('.care-scene')];
  const clamp = x => Math.max(0, Math.min(1,x));
  let frame, lastPosition;
  function draw() {
    frame = 0;
    const moving = !preference.matches && !document.body.classList.contains('motion-paused');
    const rect = vista.getBoundingClientRect();
    const rows = cards.map(card => card.getBoundingClientRect());
    const top = pulse?.getBoundingClientRect().top;
    const giftTop = gift?.getBoundingClientRect().top;
    const atIntro = dock.getBoundingClientRect().bottom > 80;
    const position = moving ? clamp(-rect.top / (rect.height * .84)) : 0;
    if (position !== lastPosition) {
      const point = route.getPointAtLength(length * position);
      traveler.setAttribute('transform', 'translate('+(point.x-20)+' '+(point.y-318)+')');
      lastPosition = position;
    }
    document.body.classList.toggle('at-intro', atIntro);
    if (gift) gift.style.setProperty('--pulse-offset', moving ? 1000*(1-clamp((innerHeight-giftTop)/(innerHeight*.55))) : 0);
    const distance = moving ? Math.min(rect.height, Math.max(0,-rect.top)) : 0;
    vista.style.setProperty('--zoom', 1+distance/rect.height*.13);
    vista.style.setProperty('--travel', distance+'px');
    rows.forEach((r,i) => {
      const progress = moving ? clamp((innerHeight-r.top)/(r.height*.85)) : 1;
      cards[i].style.setProperty('--rise', (1-progress)*(45+24*i)+'px');
      cards[i].style.setProperty('--trace', 1-progress);
    });
    if (pulse) pulse.style.setProperty('--urgency-offset', moving ? 1000*(1-clamp((innerHeight-top)/(innerHeight*.65))) : 0);
  }
  const queue = () => { if (!frame) frame = requestAnimationFrame(draw); };
  ['resize','scroll','pageshow'].forEach(e => addEventListener(e, queue, {passive:true}));
  preference.addEventListener('change', queue);
  document.querySelector('#motion-toggle').addEventListener('click', queue);
  document.querySelectorAll('.care-illustration path').forEach(path => path.setAttribute('pathLength','1'));
  draw();
})();
