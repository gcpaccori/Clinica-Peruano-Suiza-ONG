(() => {
  const gallery = document.querySelector('.gallery');
  const slides = [...gallery.children];
  const controls = document.querySelector('.switcher');
  const cover = document.querySelector('.cover');
  const currency = document.querySelector('#hero-currency');
  let index = 0, start, frame;
  function change(delta) {
    index = (index + delta + slides.length) % slides.length;
    slides.forEach((slide,i) => slide.setAttribute('aria-hidden', i !== index));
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
  function paint(){
    frame=0;
    const box=cover.getBoundingClientRect();
    const progress = document.documentElement.classList.contains('quiet') ? 0 : Math.max(0,Math.min(1,-box.top/box.height));
    cover.style.setProperty('--grow',1+progress*.055);
    cover.style.setProperty('--drift',progress*8+'%');
    cover.style.setProperty('--turn',progress*90+'deg');
  }
  function queue(){if(!frame) frame=requestAnimationFrame(paint)}
  ['scroll','resize','pageshow'].forEach(name=>addEventListener(name,queue,{passive:true}));
  new MutationObserver(queue).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  queue();
})();
