(() => {
  // The shared anchor handler scrolls the page but leaves keyboard focus behind.
  document.querySelectorAll('#contact a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.detail !== 0) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      if (!target.hasAttribute('tabindex')) {
        target.tabIndex = -1;
        target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once:true });
      }
      target.focus({ preventScroll:true });
    });
  });

  // Email always works as a link. Offer copying when the browser supports it.
  const copy = document.querySelector('#contact .ft-copy');
  if (!copy || !navigator.clipboard?.writeText) return;
  const link = copy.previousElementSibling;
  const status = copy.nextElementSibling;
  let reset;

  copy.hidden = false;
  copy.addEventListener('click', async () => {
    let success = false;
    try {
      await navigator.clipboard.writeText(link.textContent.trim());
      success = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(link);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    clearTimeout(reset);
    copy.classList.toggle('is-copied', success);
    status.textContent = success ? copy.dataset.success : copy.dataset.fail;
    reset = setTimeout(() => {
      status.textContent = '';
      copy.classList.remove('is-copied');
    }, success ? 1800 : 4000);
  });
})();
