import { useLayoutEffect, useRef, useState } from 'react';
import { MEDIA } from '@/constants/breakpoint';

export function useReaderScroll(dialog: boolean) {
  const paper = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useLayoutEffect(() => {
    const page = paper.current,
      header = bar.current;
    if (!page || !header) return;
    const el = dialog ? page : window;
    const parts = page.querySelectorAll<HTMLElement>('#story-scope,#story-lab');
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = dialog ? page.scrollTop : window.scrollY;
      const max =
        page.scrollHeight - (dialog ? page.clientHeight : window.innerHeight);
      const ratio = Math.max(0, Math.min(1, top / Math.max(max, 1)));
      header.classList.toggle('solid', top > 12);
      if (progress.current)
        progress.current.style.transform = 'scaleX(' + ratio + ')';
      const current = Array.from(parts).filter(
        (s) => s.getBoundingClientRect().top < innerHeight * 0.4
      ).length;
      setActive(ratio >= 0.99 ? 2 : current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    const resize = new ResizeObserver(schedule);
    for (const block of page.children) resize.observe(block);
    el.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [dialog]);

  function jump(index: number, focus = false, tabIndex = 0) {
    const page = paper.current;
    if (!page) return;
    const part = page.querySelectorAll<HTMLElement>(
      '#story-front,#story-scope,#story-lab'
    )[index];
    const top =
      part.getBoundingClientRect().top -
      page.getBoundingClientRect().top +
      (dialog ? page.scrollTop : 0);
    const offset = index === 0 ? 0 : (bar.current?.offsetHeight ?? 0);
    const dest = dialog ? page : window;
    dest.scrollTo({
      top: top - offset,
      behavior: matchMedia(MEDIA.REDUCED_MOTION).matches ? 'instant' : 'smooth',
    });
    if (focus)
      part
        .querySelectorAll<HTMLElement>('button, a')
        [tabIndex]?.focus({ preventScroll: true });
  }
  return { paper, bar, progress, active, jump };
}
