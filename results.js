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

  // The marker follows the drawn curve and stops under the existing August label.
  const graph = section.querySelector('.plot');
  const line = graph.querySelector('.plot__line');
  const marker = graph.querySelector('.plot__dot');
  if (!reduced.matches) {
    graph.classList.add('is-ready');
    onView(graph, () => {
      const length = line.getTotalLength();
      const bounds = line.ownerSVGElement.viewBox.baseVal;
      const start = performance.now();
      function trace(now) {
        const t = reduced.matches ? 1 : Math.max(0, Math.min(1, (now - start) / 1350));
        const point = line.getPointAtLength(length * (1 - (1 - t) ** 2));
        const x = point.x / bounds.width;
        graph.style.setProperty('--reveal', (x * 106 + 1) + '%');
        if (point.x < 643) {
          marker.style.left = x * 100 + '%';
          marker.style.top = point.y / bounds.height * 100 + '%';
        } else if (!graph.classList.contains('is-on')) {
          marker.style.removeProperty('left');
          marker.style.removeProperty('top');
          graph.classList.add('is-on');
        }
        if (t < 1) requestAnimationFrame(trace);
        else graph.classList.remove('is-tracing');
      }
      graph.classList.add('is-tracing');
      requestAnimationFrame(trace);
    }, '0px 0px -6% 0px');
  }

  // A pair always changes together. Wait for both images on slower connections.
  const card = section.querySelector('.bc--screens');
  const nav = card.querySelector('.devs__nav');
  const preview = card.querySelector('.devs__pair');
  const link = nav.querySelector('a');
  const desktop = Array.from(preview.querySelectorAll('.dev--lap img'));
  const mobile = preview.querySelectorAll('.dev--ph img');
  const controls = nav.querySelectorAll('button');
  let selected = 0;
  let request = 0;

  async function step(direction, remaining = desktop.length) {
    const id = ++request;
    selected = (selected + direction + desktop.length) % desktop.length;
    const pair = [desktop[selected], mobile[selected]];
    try {
      await Promise.all(pair.map(image => {
        image.loading = 'eager';
        return image.decode?.();
      }));
    } catch {
      if (id === request && remaining > 1) return step(direction, remaining - 1);
      return;
    }
    if (id !== request) return;
    const { project, name } = pair[0].dataset;
    card.dataset.example = project;
    preview.querySelectorAll('img').forEach(image => image.classList.toggle('is-shown', pair.includes(image)));
    link.setAttribute('href', 'case-' + project + '.html');
    link.querySelector('b').textContent = name;
  }

  controls.forEach((button, i) => {
    button.hidden = false;
    button.addEventListener('click', () => step(i ? 1 : -1));
  });
  nav.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  });

  // Preserve native vertical scrolling and pinch zoom on touch screens.
  let drag = null;
  preview.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { x:event.clientX, y:event.clientY, id:event.pointerId };
    preview.setPointerCapture(event.pointerId);
  });
  preview.addEventListener('pointerup', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    drag = null;
    if (Math.abs(dx) > Math.max(32, Math.abs(dy) * 1.4)) step(dx < 0 ? 1 : -1);
  });
  preview.addEventListener('lostpointercapture', () => { drag = null; });
})();
