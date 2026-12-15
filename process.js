/* Small screens and the no-script version keep each drawing with its text.
   On wide screens the same three drawings share a single work surface. */
(() => {
  const section = document.getElementById('process');
  if (!section) return;
  const stage = section.querySelector('.proc__stage');
  const list = section.querySelector('.steps');
  const wide = matchMedia('(min-width: 960px)');
  const steps = Array.from(list.children, row => {
    const title = row.querySelector('h3');
    const button = document.createElement('button');
    button.type = 'button';
    const art = row.querySelector('.step__art');
    return { row, title, button, art };
  });
  let active = -1;
  let visible = false;
  let frame = 0;
  let lastY = 0;

  function select(index) {
    if (active === index || !wide.matches) return;
    active = index;
    lastY = window.scrollY;
    steps.forEach(({ row, button, art }, i) => {
      button.setAttribute('aria-pressed', String(index === i));
      art.classList.toggle('is-current', index === i);
      row.classList.toggle('is-current', index === i);
    });
  }

  // Let an explicit choice stand until a deliberate scroll. Never take
  // over page scrolling or move focus when the illustration changes.
  function sync() {
    frame = 0;
    if (Math.abs(scrollY - lastY) < 12 || list.querySelector(':focus-visible')) return;
    // The top of the anchored section always shows the wireframe,
    // including on a tall display where the whole list fits at once.
    const top = section.getBoundingClientRect().top;
    const guide = Math.min(innerHeight * .52, list.getBoundingClientRect().height * .67);
    let next = 0;
    if (top < -42) {
      steps.forEach(({ row }, i) => {
        if (row.getBoundingClientRect().top <= guide) next = i;
      });
    }
    select(next);
  }
  function onScroll() {
    if (!frame && visible && wide.matches) frame = requestAnimationFrame(sync);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; onScroll() }).observe(list);
  } else visible = true;
  window.addEventListener('scroll', onScroll, { passive:true });

  steps.forEach(({ row, button }, i) => {
    row.addEventListener('pointermove', e => {
      if (e.pointerType === 'mouse' && !e.buttons) select(i);
    });
    button.addEventListener('click', () => select(i));
    button.addEventListener('focus', () => select(i));
  });
  function layout() {
    cancelAnimationFrame(frame);
    frame = 0;
    active = -1;
    steps.forEach(({ row, title, button, art }) => {
      if (wide.matches) {
        stage.append(art);
        button.append(...title.childNodes);
        title.append(button);
      } else if (button.isConnected) {
        row.prepend(art);
        button.replaceWith(...button.childNodes);
        row.classList.remove('is-current');
        art.classList.remove('is-current');
      }
    });
    section.classList.toggle('proc--paired', wide.matches);
    select(0);
  }
  layout();
  wide.addEventListener('change', layout);
})();
