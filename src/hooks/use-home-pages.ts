import { useEffect, useState, type RefObject } from 'react';
import { homeProjects } from '@/content/home-projects';
import { MEDIA } from '@/constants/breakpoint';
import { homeWheel } from '@/lib/home-wheel';

export function useHomePages(ref: RefObject<HTMLDivElement | null>) {
  const [scene, setScene] = useState('home');
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const sections = Array.from(
      root.querySelectorAll<HTMLElement>('main > section')
    );
    const byHash = (hash: string) => sections.find((s) => '#' + s.id === hash);
    const story = () => homeProjects.some((p) => location.hash === '#' + p.id);
    const destination = () => byHash(story() ? '#projects' : location.hash);
    const top = (s: HTMLElement) =>
      Math.round(s.getBoundingClientRect().top + window.scrollY);
    const current = () =>
      sections.reduce((a, b) =>
        Math.abs(top(a) - scrollY) < Math.abs(top(b) - scrollY) ? a : b
      );
    const reduced = matchMedia(MEDIA.REDUCED_MOTION);
    const step = homeWheel();
    const modal = () => story() || Boolean(root.querySelector('dialog[open]'));
    const control = new AbortController();
    const signal = control.signal;
    let frame = 0;
    let idle = 0;
    let target: HTMLElement | undefined;
    let focusDestination = false;
    const remember = (s: HTMLElement) => {
      const hash = '#' + s.id;
      if (!story() && location.hash !== hash)
        history.replaceState(history.state, '', hash);
    };
    const sync = () => {
      const s = current();
      setScene(s.id);
      window.clearTimeout(idle);
      if (!target)
        idle = window.setTimeout(() => {
          if (!modal()) remember(current());
        }, 150);
    };
    const jump = (y: number) =>
      window.scrollTo({ top: y, behavior: 'instant' });
    const finish = (s: HTMLElement) => {
      cancelAnimationFrame(frame);
      jump(top(s));
      delete root.dataset.paging;
      target = undefined;
      setScene(s.id);
      remember(s);
      if (focusDestination) s.focus({ preventScroll: true });
      focusDestination = false;
    };
    const go = (s?: HTMLElement, keyboard = false) => {
      if (!s || s === target || modal()) return;
      focusDestination = keyboard;
      window.clearTimeout(idle);
      cancelAnimationFrame(frame);
      const from = scrollY;
      const distance = top(s) - from;
      if (Math.abs(distance) < 2) return finish(s);
      const focus = document.activeElement;
      if (focus instanceof HTMLElement && focus.closest('main')) focus.blur();
      if (reduced.matches) return finish(s);
      root.dataset.paging = 'true';
      target = s;
      const duration = Math.abs(distance) > innerHeight * 1.2 ? 880 : 720;
      const begin = performance.now();
      const draw = (time: number) => {
        const t = Math.max(0, Math.min(1, (time - begin) / duration));
        if (t === 1) return finish(s);
        jump(from + distance * t * t * t * (10 + t * (6 * t - 15)));
        frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
    };
    const move = (dir: number, keyboard = false) =>
      go(sections[sections.indexOf(current()) + dir], keyboard);
    const room = (dir: number) => {
      const r = current().getBoundingClientRect();
      return (
        r.height > innerHeight + 1 &&
        (dir > 0 ? r.bottom > innerHeight + 1 : r.top < -1)
      );
    };
    const wheel = (event: WheelEvent) => {
      const { deltaX, deltaY, deltaMode } = event;
      if (
        modal() ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.defaultPrevented ||
        !deltaY ||
        Math.abs(deltaX) > Math.abs(deltaY)
      )
        return;
      if (!target && room(deltaY)) return;
      if (event.cancelable) event.preventDefault();
      const unit = deltaMode === 1 ? 18 : deltaMode === 2 ? innerHeight : 1;
      const dir = step(performance.now(), deltaY * unit, !!target);
      if (dir) move(dir);
    };
    const keys = (e: KeyboardEvent) => {
      if (e.defaultPrevented || modal() || e.metaKey || e.ctrlKey || e.altKey)
        return;
      if (
        e.key === ' ' &&
        e.target instanceof Element &&
        e.target.closest('button,a')
      )
        return;
      const dir: Record<string, number> = {
        ArrowDown: 1,
        ArrowUp: -1,
        PageDown: 1,
        PageUp: -1,
        ' ': e.shiftKey ? -1 : 1,
      };
      const step = dir[e.key];
      if (!step && e.key !== 'Home' && e.key !== 'End') return;
      if (step && room(step)) return;
      e.preventDefault();
      if (target || e.repeat) return;
      if (step) move(step, true);
      else go(e.key === 'Home' ? sections[0] : sections.at(-1), true);
    };
    const link = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button ||
        event.shiftKey ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        !(event.target instanceof Element)
      )
        return;
      const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      const s = anchor && byHash(anchor.hash);
      if (!s) return;
      event.preventDefault();
      go(s, event.detail === 0);
    };
    const settle = () => {
      if (target) finish(target);
    };
    const hash = () => go(destination() ?? sections[0]);
    root.addEventListener('click', link, { signal });
    window.addEventListener('wheel', wheel, { signal, passive: false });
    window.addEventListener('keydown', keys, { signal });
    window.addEventListener('resize', settle, { signal });
    window.addEventListener('touchstart', settle, { signal, passive: true });
    window.addEventListener('scroll', sync, { signal, passive: true });
    window.addEventListener('hashchange', hash, { signal });
    reduced.addEventListener('change', settle, { signal });
    const initial = destination();
    if (initial) jump(top(initial));
    setScene(current().id);
    return () => {
      control.abort();
      window.clearTimeout(idle);
      cancelAnimationFrame(frame);
      delete root.dataset.paging;
    };
  }, [ref]);
  return scene;
}
