/* The document scrolls normally. A sticky wrapper holds the heading,
   illustration and full list together for three equal intervals. */
(() => {
  const section = document.getElementById('process');
  if (!section) return;
  const wrap = section.querySelector('.wrap');
  const stage = section.querySelector('.proc__stage');
  const list = section.querySelector('.steps');
  const wide = matchMedia('(min-width:960px) and (min-height:580px) and (prefers-reduced-motion:no-preference)');
  const steps = Array.from(list.children, row => {
    const title = row.querySelector('h3');
    const button = document.createElement('button');
    button.type = 'button';
    const art = row.querySelector('.step__art');
    return { row, title, button, art };
  });
  let active = -1;
  let paired = false;
  let visible = false;
  let frame = 0;
  let lastScroll = 0;

  function select(index) {
    if (!paired || active === index) return;
    active = index;
    steps.forEach(({ row, button, art }, i) => {
      button.setAttribute('aria-pressed', String(index === i));
      art.classList.toggle('is-current', index === i);
      row.classList.toggle('is-current', index === i);
    });
  }

  function sync() {
    frame = 0;
    if (!paired) return;
    const rect = section.getBoundingClientRect();
    const length = rect.height - wrap.offsetHeight;
    const progress = length > 0 ? -rect.top / length : 0;
    select(Math.min(steps.length - 1, Math.max(0, Math.floor(progress * steps.length))));
  }
  function onScroll() {
    if (!paired || !visible) return;
    lastScroll = performance.now();
    if (!frame) frame = requestAnimationFrame(sync);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) onScroll();
    }).observe(section);
  } else visible = true;
  window.addEventListener('scroll', onScroll, { passive:true });

  steps.forEach(({ row, button }, i) => {
    row.addEventListener('pointermove', event => {
      if (event.pointerType === 'mouse' && !event.buttons && performance.now() - lastScroll > 120) select(i);
    });
    button.addEventListener('focus', () => select(i));
    button.addEventListener('click', () => {
      select(i);
      // A click can seek within the pinned interval without moving the
      // visible page. Hover and keyboard focus never change the scroll.
      const { top, height } = section.getBoundingClientRect();
      const travel = height - wrap.offsetHeight;
      if (top > 0 || top < -travel) return;
      const target = scrollY + top + travel * (i + .5) / steps.length;
      if (typeof AV !== 'undefined' && AV.lenis) AV.lenis.scrollTo(target, { immediate:true });
      else window.scrollTo({ top:target, behavior:'instant' });
    });
  });

  function pair(enable) {
    if (enable === paired) return;
    paired = enable;
    active = -1;
    steps.forEach(({ row, title, button, art }) => {
      if (enable) {
        stage.append(art);
        button.append(...title.childNodes);
        title.append(button);
      } else {
        row.prepend(art);
        button.replaceWith(...button.childNodes);
        row.classList.remove('is-current');
        art.classList.remove('is-current');
      }
    });
    section.classList.toggle('proc--paired', enable);
  }

  function layout() {
    cancelAnimationFrame(frame);
    frame = 0;
    const previous = paired;
    section.classList.remove('proc--compact');
    pair(wide.matches);
    if (paired && wrap.offsetHeight > innerHeight + 1) section.classList.add('proc--compact');
    // Stacked drawings are also the fallback for large text and short
    // screens. Never pin a panel that would hide the last line under the dock.
    if (paired && wrap.offsetHeight > innerHeight + 1) {
      section.classList.remove('proc--compact');
      pair(false);
    }
    if (paired) sync();
    if (previous !== paired && typeof AV !== 'undefined') AV.geoReq();
  }
  layout();
  window.addEventListener('resize', layout);
  wide.addEventListener('change', layout);
  document.fonts?.ready.then(layout);
})();
