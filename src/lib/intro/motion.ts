import { MEDIA } from '@/constants/breakpoint';
import { FORCED_COLORS } from '@/constants/intro';
import { createLetters } from './letters';
import { createSilk } from './silk';
import { clamp } from './spring';

export function mountIntro(home: HTMLElement, frame: HTMLElement) {
  const image = frame.querySelector('img');
  const light = frame.querySelector('canvas');
  const surface = light?.parentElement;
  if (!image || !light || !surface) return;
  const letters = createLetters(home);
  const silk = createSilk(frame, image, light, surface);
  const reduce = matchMedia(MEDIA.REDUCED_MOTION);
  const contrast = matchMedia(FORCED_COLORS);
  const controller = new AbortController();
  const { signal } = controller;
  const options = { signal, passive: true };
  let raf = 0,
    previous = 0,
    touchTimer = 0,
    active = false,
    visible = true;
  function movable() {
    return (
      !signal.aborted &&
      visible &&
      !document.hidden &&
      !reduce.matches &&
      !contrast.matches &&
      !home.closest('[data-paging="true"]')
    );
  }
  function request() {
    if (!raf) raf = requestAnimationFrame(update);
  }
  function update(t: number) {
    raf = 0;
    if (!movable()) {
      reset();
      return;
    }
    const dt = previous ? clamp((t - previous) * 0.001, 0.001, 0.036) : 1 / 60;
    previous = t;
    const moving = letters.update(t, dt);
    if (silk.update(t, dt) || moving) request();
    else previous = 0;
  }
  function track(e: PointerEvent) {
    if (!movable()) return;
    active = true;
    silk.track(e, letters.track(e));
    request();
  }
  function leave() {
    window.clearTimeout(touchTimer);
    if (!active) return;
    active = false;
    letters.leave();
    silk.leave();
    request();
  }
  function reset() {
    window.clearTimeout(touchTimer);
    cancelAnimationFrame(raf);
    active = false;
    previous = raf = 0;
    letters.reset();
    silk.reset();
  }
  function check() {
    if ((active || raf) && !movable()) reset();
  }
  function refresh() {
    if (signal.aborted) return;
    reset();
    letters.measure();
    silk.size();
  }
  home.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'touch') track(e);
    },
    options
  );
  home.addEventListener(
    'pointerdown',
    (e) => {
      window.clearTimeout(touchTimer);
      if (e.pointerType === 'touch') {
        track(e);
        if (active) touchTimer = window.setTimeout(leave, 760);
      }
    },
    options
  );
  home.addEventListener(
    'pointerleave',
    (e) => {
      if (e.pointerType !== 'touch') leave();
    },
    options
  );
  home.addEventListener('pointercancel', leave, options);
  window.addEventListener('blur', reset, options);
  document.addEventListener('visibilitychange', reset, options);
  reduce.addEventListener('change', reset, options);
  contrast.addEventListener('change', reset, options);
  window.addEventListener('scroll', check, { ...options, capture: true });
  image.addEventListener(
    'load',
    () => {
      if (active) request();
    },
    options
  );
  const paging = new MutationObserver(check);
  for (let el: HTMLElement | null = home; el; el = el.parentElement) {
    paging.observe(el, { attributes: true, attributeFilter: ['data-paging'] });
  }
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry) return;
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.5;
      check();
    },
    { threshold: [0, 0.5] }
  );
  observer.observe(home);
  const resize = new ResizeObserver(refresh);
  resize.observe(home);
  resize.observe(frame);
  refresh();
  document.fonts.ready.then(refresh);
  return () => {
    controller.abort();
    observer.disconnect();
    resize.disconnect();
    paging.disconnect();
    reset();
  };
}
