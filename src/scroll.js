// A single, on-demand loop for wheel gestures and section navigation.
export function initSmoothScroll() {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const options = { signal: events.signal };
  let frame = 0, targetY = scrollY, position = scrollY, lastWritten = scrollY;
  let previousTime = 0, mode = '', destination = null, direction = 0;
  let anchorStart = 0, anchorFrom = 0, anchorDuration = 0;
  const wheelDamping = 180;
  const anchorBaseDuration = 720;
  const clamp = (value) => Math.max(0, Math.min(Math.max(0, document.documentElement.scrollHeight - innerHeight), value));
  const blocked = () => document.hidden || document.body.classList.contains('modal-open');

  function cancel() {
    cancelAnimationFrame(frame);
    frame = 0;
    mode = '';
    destination = null;
    direction = 0;
  }
  function focusDestination() {
    if (!destination) return;
    const node = destination;
    const temporary = !node.hasAttribute('tabindex');
    if (temporary) node.setAttribute('tabindex', '-1');
    node.focus({ preventScroll: true });
    if (temporary) node.addEventListener('blur', () => node.removeAttribute('tabindex'), { once: true });
  }
  function tick(now) {
    if (blocked() || motion.matches) { cancel(); return; }
    targetY = clamp(targetY);
    let finished;
    if (mode === 'anchor') {
      const progress = Math.min(1, (now - anchorStart) / anchorDuration);
      position = anchorFrom + (targetY - anchorFrom) * (1 - (1 - progress) ** 3);
      finished = progress === 1;
    } else {
      const elapsed = Math.min(64, Math.max(1, now - previousTime));
      position += (targetY - position) * (1 - Math.exp(-elapsed / wheelDamping));
      finished = Math.abs(targetY - position) < 0.5;
    }
    previousTime = now;
    if (finished) position = targetY;
    // The numeric form is synchronous. Using a behavior object here can make
    // Chromium queue a native animation for every frame, which feels laggy.
    window.scrollTo(0, position);
    lastWritten = scrollY;
    if (finished) { focusDestination(); cancel(); }
    else frame = requestAnimationFrame(tick);
  }
  function nestedScroller(element) {
    for (let node = element; node && node !== document.body; node = node.parentElement) {
      if (node.matches('dialog, input, textarea, select, [contenteditable]:not([contenteditable="false"]), [data-native-scroll]')) return true;
      if (node.scrollHeight > node.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(node).overflowY)) return true;
    }
    return false;
  }
  window.addEventListener('wheel', (event) => {
    if (motion.matches || blocked() || !event.cancelable || event.defaultPrevented ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY ||
        nestedScroller(event.target instanceof Element ? event.target : null)) {
      cancel(); return;
    }
    const nextDirection = Math.sign(event.deltaY);
    if (mode !== 'wheel' || nextDirection !== direction) {
      cancel(); position = scrollY; targetY = position; lastWritten = position;
    }
    const multiplier = event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? innerHeight : 1;
    const next = clamp(targetY + event.deltaY * multiplier);
    if (next === scrollY && !frame) return;
    event.preventDefault();
    targetY = next;
    direction = nextDirection;
    mode = 'wheel';
    if (!frame) {
      previousTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }, { ...options, passive: false });
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || blocked()) return;
    const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const section = document.getElementById(link.hash.slice(1));
    if (!section) return;
    event.preventDefault(); cancel();
    anchorFrom = scrollY;
    lastWritten = anchorFrom;
    targetY = clamp(anchorFrom + section.getBoundingClientRect().top - 24);
    destination = section;
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    if (motion.matches) {
      window.scrollTo(0, targetY);
      focusDestination(); cancel(); return;
    }
    mode = 'anchor';
    anchorStart = performance.now();
    anchorDuration = Math.min(1500, anchorBaseDuration + Math.abs(targetY - anchorFrom) * 0.12);
    frame = requestAnimationFrame(tick);
  }, options);
  for (const type of ['touchstart', 'pointerdown', 'resize', 'pagehide', 'popstate']) {
    window.addEventListener(type, cancel, { ...options, passive: true });
  }
  window.addEventListener('keydown', (event) => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', 'Escape', ' ', 'Tab'].includes(event.key)) cancel();
  }, options);
  // Wheel, touch and keyboard handlers already cancel an in-progress motion.
  // Do not listen to every scroll event: browsers dispatch one for our own
  // frame writes too, which can repeatedly interrupt the easing loop.
  document.addEventListener('visibilitychange', cancel, options);
  motion.addEventListener('change', cancel, options);
  return () => { cancel(); events.abort(); };
}
