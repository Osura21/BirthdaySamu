// Music is enabled by default. A suspended AudioContext resumes on the first
// interaction on browsers that require user activation for audible playback.
export function initMusic() {
  let context, master, timer, note = 0;
  let enabled = true;
  let unavailable = false;
  const melody = [523.25, 659.25, 783.99, 987.77, 880, 783.99, 659.25, 587.33,
    523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 523.25];

  function sync() {
    const playing = enabled && context?.state === 'running' && !document.hidden;
    document.documentElement.dataset.music = unavailable ? 'unavailable' : !enabled ? 'muted' : playing ? 'playing' : 'ready';
    document.querySelectorAll('[data-music-toggle]').forEach(button => {
      button.setAttribute('aria-pressed', String(enabled));
      button.setAttribute('aria-label', enabled ? 'Mute birthday music' : 'Play birthday music');
      button.querySelector('span').textContent = unavailable ? 'Sound unavailable' : !enabled ? 'Sound off' : playing ? 'Sound on' : 'Sound on · tap anywhere';
    });
    document.querySelectorAll('[data-music-hint]').forEach(el => {
      el.textContent = unavailable ? 'A whole little world of love, just for you.' : !enabled ? 'A quiet little moment, just for you.' : playing ? 'Our little birthday soundtrack ♫' : 'Touch anywhere for a little music ♫';
    });
  }

  function tone(frequency, time, duration, volume) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(volume, time + .025);
    gain.gain.exponentialRampToValueAtTime(.0001, time + duration);
    oscillator.connect(gain);
    gain.connect(master);
    oscillator.start(time);
    oscillator.stop(time + duration + .05);
    oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
  }

  function tick() {
    if (!enabled || document.hidden || context?.state !== 'running') return;
    const t = context.currentTime;
    tone(melody[note % melody.length], t, 2.6, .13);
    if (note % 4 === 0) {
      tone(130.81, t, 4, .1);
      tone(note % 8 === 0 ? 196 : 174.61, t, 4, .06);
    }
    note++;
  }

  function reconcile() {
    clearInterval(timer);
    timer = undefined;
    if (enabled && context?.state === 'running' && !document.hidden) {
      master.gain.setTargetAtTime(.45, context.currentTime, .2);
      tick();
      timer = setInterval(tick, 720);
    } else if (master) {
      master.gain.setTargetAtTime(0, context.currentTime, .1);
    }
    sync();
  }

  function start() {
    if (!enabled || unavailable || document.hidden) return;
    try {
      if (!context) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        context = new AudioContext();
        master = context.createGain();
        master.gain.value = 0;
        master.connect(context.destination);
        context.addEventListener('statechange', reconcile);
      }
      // Do not await resume: an autoplay-blocked promise can remain pending
      // until a later gesture. The statechange handler starts the soundtrack.
      if (context.state !== 'running') context.resume().catch(() => sync());
      else if (!timer) reconcile();
      sync();
    } catch {
      unavailable = true;
      enabled = false;
      sync();
    }
  }

  document.addEventListener('click', event => {
    if (event.target.closest('[data-music-toggle]')) {
      enabled = !enabled;
      if (enabled) start();
      else reconcile();
    } else start();
  });
  document.addEventListener('pointerdown', event => {
    if (!event.target.closest('[data-music-toggle]')) start();
  }, { passive: true });
  document.addEventListener('keydown', event => {
    if (!event.target.closest('[data-music-toggle]') && ['Enter', ' ', 'Tab'].includes(event.key)) start();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearInterval(timer);
      timer = undefined;
      context?.suspend().catch(() => {});
      sync();
    } else if (enabled) start();
  });
  start();
  return { sync };
}
