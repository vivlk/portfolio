/* Keep the measurements readable before JS, and animate once on first view. */
(() => {
  const section = document.getElementById('results');
  if (!section) return;
  const speed = section.querySelector('#speed');
  const gauge = speed.querySelector('.gauge');
  const number = gauge.querySelector('[data-score]');
  const choices = speed.querySelector('.seg');
  const buttons = choices.querySelectorAll('button');
  const metrics = speed.querySelectorAll('.metrics > div');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const english = document.documentElement.lang.startsWith('en');
  let frame = 0;
  let started = false;

  // Drive the arc and the label from the same value, including rapid switches.
  function render(value) {
    gauge.style.setProperty('--score', value);
    number.textContent = Math.round(value);
  }

  function count(from, to, duration) {
    cancelAnimationFrame(frame);
    if (reduced.matches || from === to) {
      render(to);
      return;
    }
    const start = performance.now();
    function draw(now) {
      const t = reduced.matches ? 1 : Math.max(0, Math.min(1, (now - start) / duration));
      render(to + (from - to) * (1 - t) ** 3);
      if (t < 1) frame = requestAnimationFrame(draw);
    }
    draw(start);
  }

  function show(device, initial) {
    const score = Number(number.dataset[device]);
    const desktop = device === 'd';
    started = true;
    speed.classList.toggle('has-choice', !initial);
    speed.classList.toggle('is-desktop', desktop);
    buttons.forEach(button => button.setAttribute('aria-pressed', String(device === button.dataset.dev)));
    gauge.setAttribute('aria-label', english
      ? 'PageSpeed score on ' + (desktop ? 'desktop' : 'mobile') + ': ' + score + ' out of 100'
      : 'Оценка PageSpeed на ' + (desktop ? 'десктопе' : 'телефоне') + ': ' + score + ' из 100');
    count(initial ? 0 : Number(number.textContent), score, initial ? 940 : 360);
    metrics.forEach(row => {
      const value = row.querySelector('b');
      const bar = row.querySelector('em');
      value.textContent = value.dataset[device];
      bar.style.setProperty('--ratio', Number(bar.dataset[device]) / 100);
    });
  }

  choices.hidden = false;
  buttons.forEach(button => button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') !== 'true') show(button.dataset.dev, false);
  }));

  const onView = typeof AV !== 'undefined' ? AV.onView : (_, fn) => fn();
  speed.classList.add('is-ready');
  if (!reduced.matches) render(0);
  onView(gauge, () => { if (!started) show('m', true); }, '0px 0px -8% 0px');
  const graph = section.querySelector('.plot');
  graph.classList.add('is-ready');
  onView(graph, () => graph.classList.add('is-on'), '0px 0px -6% 0px');
})();
