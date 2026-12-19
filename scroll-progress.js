(() => {
  const meter = document.querySelector('.scroll-meter');
  const label = meter.querySelector('span');
  const root = document.documentElement;
  const steps = 24;
  meter.style.setProperty('--steps', steps);

  function update() {
    const distance = root.scrollHeight - root.clientHeight;
    meter.hidden = distance <= 0;
    if (meter.hidden) return;

    const offset = Math.max(0, window.scrollY);
    const ratio = offset === 0 ? 0 : offset >= distance - 1 ? 1 : offset / distance;
    // Show the first scroll immediately and reserve full completion for the bottom.
    const level = total => ratio === 0 || ratio === 1
      ? ratio * total
      : Math.max(1, Math.min(total - 1, Math.round(ratio * total)));
    const percent = level(100);
    const filled = level(steps);
    if (meter.getAttribute('aria-valuenow') !== String(percent)) {
      meter.setAttribute('aria-valuenow', percent);
      label.textContent = percent + '%';
    }
    if (meter.style.getPropertyValue('--filled') !== String(filled)) {
      meter.style.setProperty('--filled', filled);
    }
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('pageshow', update);
  new ResizeObserver(update).observe(document.body);
  update();
})();
