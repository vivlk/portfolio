/* Fill each sphere once. The existing payment controller chooses the current step. */
(() => {
  const board = document.querySelector('#pp-cols');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!board || reduced.matches || !('IntersectionObserver' in window) ||
      !CSS.supports('mask-image', 'linear-gradient(black, black)')) return;

  const pending = new Set(board.querySelectorAll('.pp__art'));
  const visible = new Set();
  const view = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= .82) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    update();
  }, { rootMargin: '0px 0px -74px', threshold: .82 });
  const steps = new MutationObserver(update);

  function update() {
    for (const art of pending) {
      const state = art.closest('.pp__col').dataset.st;
      // Skipping forward shouldn't start a row of animations off screen.
      if (state !== 'done' && (state !== 'cur' || !visible.has(art))) continue;
      if (state === 'cur') art.dataset.fill = 'rising';
      else delete art.dataset.fill;
      pending.delete(art);
      visible.delete(art);
      view.unobserve(art);
    }
    if (!pending.size) {
      view.disconnect();
      steps.disconnect();
    }
  }

  for (const art of pending) {
    art.dataset.fill = 'empty';
    view.observe(art);
  }
  steps.observe(board, { subtree: true, attributeFilter: ['data-st'] });
  update();
  board.addEventListener('animationend', e => {
    if (e.animationName === 'ppRise') delete e.target.dataset.fill;
  });
  reduced.addEventListener('change', () => {
    steps.disconnect();
    view.disconnect();
    board.querySelectorAll('[data-fill]').forEach(art => delete art.dataset.fill);
  }, { once: true });
})();

/* Payment handoff. The static markup is also the reduced-motion end frame. */
(() => {
  const scene = document.querySelector('#postpay .pp__out');
  if (!scene || typeof AV === 'undefined') return;

  // A fragment jump can precede the layout of the sticky payment stages.
  if (location.hash === '#handoff' && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
    addEventListener('load', () => {
      if (location.hash !== '#handoff') return;
      const margin = parseFloat(getComputedStyle(scene).scrollMarginTop) || 0;
      const target = AV.docTop(scene) - margin;
      if (AV.lenis) AV.lenis.scrollTo(target, { immediate: true, force: true });
      else window.scrollTo({ top: target, behavior: 'instant' });
    }, { once: true });
  }

  const find = selector => scene.querySelector(selector);
  const folder = find('.pp__folder');
  const cover = find('.pp__front');
  const seal = find('.pp__seal');
  const icon = find('.pp__seal svg');
  const note = find('.pp__end > span:first-child');
  const detail = find('.pp__reply > span');
  const promise = find('.pp__reply > b');
  const file = find('.pp__file');
  const code = find('.pp__code');
  const orb = find('.pp__orb');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const { clamp, lerp, sstep, eOutQuart } = AV;

  // Match the Bézier points of the key to those of the final lock.
  // The key ring opens into the shackle. The teeth flatten into the body.
  function pathTween(path, key) {
    const lock = path.getAttribute('d');
    const number = /-?\d+(?:\.\d+)?/g;
    const start = key.match(number).map(Number);
    const end = lock.match(number).map(Number);
    const parts = lock.split(number);
    let previous;
    return t => {
      if (t === previous) return;
      previous = t;
      let d = parts[0];
      for (let i = 0; i < end.length; i++) {
        d += lerp(start[i], end[i], t).toFixed(2) + parts[i + 1];
      }
      path.setAttribute('d', d);
    };
  }
  const bow = pathTween(find('.pp__bow'),
    'M24 2 C31 2 36 7 36 14 L36 14 Q36 25 24 26 L24 26 Q12 25 12 14 L12 14 C12 7 17 2 24 2 Z ' +
    'M24 7 C21.5 7 19.8 8.7 19.8 11.2 Q19.8 15.4 24 15.4 Q24 15.4 24 15.4 Q28.2 15.4 28.2 11.2 L28.2 11.2 C28.2 8.7 26.5 7 24 7 Z');
  const body = pathTween(find('.pp__body'),
    'M21 22 H26 Q27 22 27 23 V28 H32 V33 H27 V36 H32 V41 H27 V44 Q27 46 25 46 H22 Q20 46 20 44 V23 Q20 22 21 22 Z ' +
    'M24 32 C24 32 24 32 24 32 L24 32 Q24 32 24 32 Q24 32 24 32 L24 32 C24 32 24 32 24 32 Z');

  const phase = (time, start, duration) => clamp((time - start) / duration);
  function arrive(el, time, start, duration, dx, dy, angle) {
    const u = phase(time, start, duration);
    const left = 1 - sstep(u);
    el.style.opacity = clamp(u * 3);
    el.style.transform = 'translate(' + dx * left + '%, ' + dy * left + '%) ' +
      'rotate(' + angle * left + 'deg) scale(' + (1 - .16 * left) + ')';
  }
  function showText(el, time, start) {
    const p = eOutQuart(phase(time, start, 420));
    el.style.opacity = p;
    el.style.transform = 'translateY(' + 12 * (1 - p) + 'px)';
  }
  const duration = 2000;
  let previousTime;
  function paint(time) {
    if (time === previousTime) return;
    previousTime = time;
    const open = eOutQuart(phase(time, 0, 420));
    folder.style.opacity = clamp(open * 1.5);
    folder.style.transform = 'translateY(' + (1 - open) * 22 + 'px) scale(' + (.93 + .07 * open) + ')';
    arrive(file, time, 90, 660, 32, -69, 17);
    arrive(code, time, 210, 660, -43, -78, -18);
    arrive(orb, time, 330, 760, -5, -49, -30);
    const close = sstep(phase(time, 960, 370));
    cover.style.transform = 'perspective(860px) rotateX(' + (-24 + 14 * close) + 'deg)';
    const turn = sstep(phase(time, 1270, 350));
    const lock = sstep(phase(time, 1450, 490));
    icon.style.transform = 'rotate(' + (1 - turn) * 45 + 'deg)';
    seal.style.transform = 'scale(' + (1 - .08 * Math.sin(Math.PI * lock)) + ')';
    bow(lock);
    body(lock);
    showText(note, time, 760);
    showText(detail, time, 1110);
    showText(promise, time, 1570);
  }

  // Start only when the folder is visible. Finish even if scrolling stops.
  // Rearm outside the viewport so a slight reversal won't repeat the entry.
  let top, height, elapsed = 0, playing = false;
  AV.geo(() => {
    top = AV.docTop(scene) + folder.offsetTop;
    height = folder.offsetHeight;
  });
  const reset = () => {
    elapsed = 0;
    playing = false;
    paint(reduced.matches ? duration : 0);
  };
  if (reduced.addEventListener) reduced.addEventListener('change', reset);
  reset();
  AV.tick((ms, dt) => {
    if (reduced.matches) return;
    const y = top - AV.SY();
    const vh = AV.vh;
    if (y > vh + 16) {
      if (playing || previousTime) reset();
      return;
    }
    if (y + height < 0) {
      playing = true;
      elapsed = duration;
      paint(elapsed);
      return;
    }
    if (!playing) {
      // Reveal the folder on entry. Start the sequence above the bottom dock.
      if (y + height * .81 > vh - 78) {
        paint(90 * clamp((vh - y) / (height * .7)));
        return;
      }
      playing = true;
      elapsed = previousTime || 0;
    }
    if (elapsed >= duration) return;
    const speed = 1 + 3 * clamp((height * .2 - y) / height);
    elapsed = Math.min(duration, elapsed + dt * 1000 * speed);
    paint(elapsed);
  });
})();
