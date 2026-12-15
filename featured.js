/* Match the native scroll snap positions, including the shorter last step. */
(() => {
  const grid = document.getElementById('fgrid');
  const controls = document.querySelector('#featured .fc-nav');
  if (!grid || !controls || grid.children.length < 2) return;

  const cards = Array.from(grid.children);
  const [prev, next] = controls.querySelectorAll('button');
  let edge = 0, viewport = 0, stops = [];

  function update() {
    if (!edge) return;
    const left = Math.min(edge, Math.max(grid.scrollLeft, 0));
    controls.style.setProperty('--shift', (left / viewport) * 100 + '%');
    prev.setAttribute('aria-disabled', String(left <= 1));
    next.setAttribute('aria-disabled', String(left >= edge - 1));
  }

  function measure() {
    viewport = grid.clientWidth;
    edge = grid.scrollWidth - viewport;
    controls.hidden = edge <= 1;
    if (controls.hidden) return;
    const start = cards[0].offsetLeft;
    stops = cards.map(card => Math.min(edge, card.offsetLeft - start));
    controls.style.setProperty('--width', (viewport / grid.scrollWidth) * 100 + '%');
    update();
  }

  function move(direction) {
    const x = grid.scrollLeft;
    const targets = direction > 0 ? stops : stops.slice().reverse();
    const left = targets.find(stop => direction * (stop - x) > 1);
    if (left !== undefined) grid.scrollTo({ left });
  }

  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  grid.addEventListener('scroll', update, { passive:true });
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(grid);
  else window.addEventListener('resize', measure);

  // The neighbouring photo hints at a swipe without showing fragments of text.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle('is-peek', entry.intersectionRatio < .32);
      });
    }, { root:grid, threshold:.32 });
    cards.forEach(card => observer.observe(card));
  }
  measure();
})();
