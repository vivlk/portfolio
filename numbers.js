/* One entrance per metric and a controllable weekly timeline. */
(() => {
  const section = document.getElementById('numbers');
  if (!section) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const timeline = section.querySelector('.nc--weeks');
  const weeks = [...timeline.querySelectorAll('.tl__steps button')];
  const play = timeline.querySelector('.nc__play');
  const fill = timeline.querySelector('#tl-fill');
  const caption = timeline.querySelector('#tl-cap');
  let current = 0;
  let playing = !reduced.matches;
  let visible = false;
  let timer;

  function count(el) {
    if (reduced.matches) return;
    const target = Number(el.dataset.count);
    const start = performance.now();
    // Reserve the final width, so the unit and the plus sign don't move.
    el.style.minWidth = el.getBoundingClientRect().width + 'px';
    function draw(now) {
      const t = reduced.matches ? 1 : Math.min(1, Math.max(0, (now - start) / 1100));
      el.textContent = Math.round(target * (1 - (1 - t) ** 3));
      if (t < 1) requestAnimationFrame(draw);
      else el.style.minWidth = '';
    }
    draw(start);
  }

  function show(index) {
    current = index;
    weeks.forEach((week, i) => {
      week.setAttribute('aria-pressed', String(i === index));
      week.parentElement.classList.toggle('is-on', i === index);
      week.parentElement.classList.toggle('is-done', i < index);
    });
    fill.style.transform = 'scaleX(' + index / (weeks.length - 1) + ')';
    caption.textContent = weeks[index].dataset.caption;
    if (!reduced.matches && caption.animate) {
      caption.animate([{ opacity:.42, transform:'translateY(3px)' }, { opacity:1, transform:'none' }],
        { duration:260, easing:'cubic-bezier(.22,1,.36,1)' });
    }
  }

  function schedule() {
    clearInterval(timer);
    if (visible && playing && !document.hidden) {
      timer = setInterval(() => show((current + 1) % weeks.length), 4300);
    }
  }

  function setPlaying(next) {
    playing = next;
    play.classList.toggle('paused', !playing);
    play.setAttribute('aria-label', playing ? play.dataset.pause : play.dataset.play);
    caption.setAttribute('aria-live', playing ? 'off' : 'polite');
    schedule();
  }

  play.hidden = false;
  setPlaying(playing);
  play.addEventListener('click', () => setPlaying(!playing));
  weeks.forEach((week, index) => {
    week.addEventListener('focus', () => setPlaying(false));
    week.addEventListener('click', () => {
      setPlaying(false);
      if (index !== current) show(index);
    });
  });
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', () => { if (reduced.matches) setPlaying(false); });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        count(target);
      }
    }, { rootMargin:'0px 0px -6% 0px' });
    section.querySelectorAll('[data-count]').forEach(el => observer.observe(el));
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .4;
      schedule();
    }, { threshold:[0, .4] }).observe(timeline);
  } else {
    visible = true;
    schedule();
  }

  // Earlier pinned sections can change height after the first fragment jump.
  // Align to the static wrapper, leaving manual scroll and history restoration alone.
  if (location.hash === '#numbers' && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
    const cancel = new AbortController();
    const skip = () => cancel.abort();
    for (const type of ['wheel','touchstart','keydown','pointerdown']) {
      window.addEventListener(type, skip, { once:true, passive:true, signal:cancel.signal });
    }
    window.addEventListener('load', () => requestAnimationFrame(() => {
      if (cancel.signal.aborted || location.hash !== '#numbers') return;
      skip();
      const y = section.parentElement.getBoundingClientRect().top + scrollY;
      if (typeof AV !== 'undefined' && AV.lenis) AV.lenis.scrollTo(y, { immediate:true, force:true });
      else window.scrollTo({ top:y, behavior:'instant' });
    }), { once:true });
  }
})();
