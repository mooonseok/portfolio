import { MEDIA } from '@/constants/breakpoint';
import { coverFlight } from './cover-flight';

const interrupted = new WeakMap<HTMLDialogElement, number>();
const ease = 'cubic-bezier(.24,.72,.22,1)';

export function animateStory(
  dialog: HTMLDialogElement,
  origin: HTMLButtonElement,
  opening: boolean
) {
  const reduced = matchMedia(MEDIA.REDUCED_MOTION);
  const paper = dialog.querySelector<HTMLElement>('[data-story-paper]');
  const cover = dialog.querySelector<HTMLImageElement>('[data-story-cover]');
  const intro = dialog.querySelector('[data-story-intro]');
  const bar = dialog.querySelector('[data-story-bar]');
  const baseline = dialog.querySelector('[data-story-baseline]');
  const from = opening ? undefined : interrupted.get(dialog);
  const entering = opening || from !== undefined;
  const tracks: Animation[] = [];
  let held: Animation[] = [];
  let flight: ReturnType<typeof coverFlight>;
  let done = false;

  function clear() {
    if (done) return;
    done = true;
    window.removeEventListener('resize', clear);
    reduced.removeEventListener?.('change', clear);
    paper?.removeEventListener('scroll', scroll);
    tracks.forEach((a) => a.cancel());
    flight?.remove();
    held.forEach((a) => {
      if (a.playState === 'paused') a.play();
    });
  }
  function scroll() {
    if (opening && paper?.scrollTop) clear();
  }
  function cancel() {
    if (!done && opening && flight) {
      interrupted.set(dialog, Number(tracks[0]?.currentTime) || 0);
      queueMicrotask(() => interrupted.delete(dialog));
    }
    clear();
  }
  function play(
    el: Element,
    frames: PropertyIndexedKeyframes,
    duration: number,
    delay = 0,
    easing = ease
  ) {
    const endDelay = entering
      ? 780 - duration - delay
      : el === flight?.label
        ? 540
        : 0;
    const a = el.animate(frames, {
      duration,
      delay,
      endDelay,
      easing,
      fill: 'both',
    });
    tracks.push(a);
    if (!opening) {
      a.currentTime = from ?? duration + delay + endDelay;
      a.playbackRate = entering ? -1.18 : -1.24;
      a.play();
    }
  }
  function fade(el: Element | null, ms: number, delay = 0, y = 0) {
    if (el)
      play(
        el,
        {
          opacity: [0, 1],
          transform: [`translateY(${y}px)`, 'translateY(0px)'],
        },
        ms,
        delay
      );
  }
  function begin() {
    if (!paper || !cover || !dialog.animate || reduced.matches || from === 0)
      return;
    if (paper.scrollTop < 12) {
      held =
        origin.parentElement
          ?.getAnimations?.({ subtree: true })
          .filter((a) => a.playState === 'running') ?? [];
      held.forEach((a) => a.pause());
      flight = coverFlight(dialog, origin, cover);
    }
    if (!flight) {
      if (!opening)
        tracks.push(
          dialog.animate(
            {
              opacity: [1, 0],
              transform: ['translateY(0px)', 'translateY(14px)'],
            },
            { duration: 320, easing: 'ease-out', fill: 'both' }
          )
        );
      return;
    }
    const curve = entering ? ease : 'ease-in-out';
    play(flight.frame, { clipPath: flight.clipPath }, 720, 0, curve);
    play(flight.photo, { transform: flight.transform }, 720, 0, curve);
    play(flight.label, { opacity: [1, 0] }, 180);
    if (entering) {
      fade(paper, 440);
      fade(bar, 360, 235);
      if (intro)
        Array.from(intro.children).forEach((el, i) =>
          fade(el, 480, [180, 230, 270, 300][i] ?? 300, 14)
        );
      fade(baseline, 410, 320, 8);
    } else {
      fade(paper, 390, 30);
      fade(intro, 290, 220, 10);
      fade(baseline, 250, 220, 8);
      fade(bar, 290, 220);
    }
  }
  let failed = false;
  try {
    begin();
    window.addEventListener('resize', clear);
    reduced.addEventListener?.('change', clear);
    paper?.addEventListener('scroll', scroll, { passive: true });
  } catch {
    failed = true;
  }
  const finished = Promise.all(tracks.map((a) => a.finished)).then(
    clear,
    clear
  );
  if (failed) clear();
  return { cancel, finished };
}
