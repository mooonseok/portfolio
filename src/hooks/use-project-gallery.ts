import { useEffect, useRef, useState } from 'react';
import type { ComponentPropsWithRef, PointerEvent } from 'react';
import { GALLERY } from '@/constants/gallery';

import { useStoryNavigation } from './use-story-navigation';

const paging = '[data-paging="true"]';

export function useProjectGallery() {
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const input = useRef('mouse');
  const [active, setActive] = useState<number | null>(null);
  const navigation = useStoryNavigation(root, setActive);
  const { modal } = navigation;

  useEffect(() => {
    const gallery = root.current;
    const compact = window.matchMedia(GALLERY.COMPACT);
    const reset = () => {
      window.clearTimeout(timer.current);
      if (!modal.current?.open) setActive(null);
    };
    const key = (e: KeyboardEvent) => {
      if (modal.current?.open) return;
      input.current = 'keys';
      window.clearTimeout(timer.current);
      if (e.key === 'Escape') reset();
    };
    const outside = (e: globalThis.PointerEvent) => {
      if (
        e.target instanceof Element &&
        !gallery?.contains(e.target.closest('button'))
      )
        reset();
    };
    const observer = new MutationObserver(() => {
      input.current = 'paging';
      reset();
    });
    for (let el: HTMLElement | null = gallery; el; el = el.parentElement) {
      observer.observe(el, { attributeFilter: ['data-paging'] });
    }
    document.addEventListener('keydown', key, true);
    document.addEventListener('pointerdown', outside, true);
    compact.addEventListener('change', reset);
    return () => {
      window.clearTimeout(timer.current);
      observer.disconnect();
      compact.removeEventListener('change', reset);
      document.removeEventListener('keydown', key, true);
      document.removeEventListener('pointerdown', outside, true);
    };
  }, [modal]);

  function leave(e: PointerEvent<HTMLDivElement>) {
    if (
      input.current === 'mouse' &&
      e.pointerType === 'mouse' &&
      !modal.current?.open
    ) {
      window.clearTimeout(timer.current);
      setActive(null);
    }
  }

  function trigger(index: number): ComponentPropsWithRef<'button'> {
    function hover(e: PointerEvent<HTMLButtonElement>) {
      const button = e.currentTarget;
      if (
        e.pointerType !== 'mouse' ||
        button.closest(paging) ||
        modal.current?.open
      )
        return;
      input.current = 'mouse';
      window.clearTimeout(timer.current);
      if (active === index) return;
      timer.current = window.setTimeout(() => {
        if (
          button.matches(':hover') &&
          !button.closest(paging) &&
          !modal.current?.open
        )
          setActive(index);
      }, GALLERY.PREVIEW_DELAY);
    }
    return {
      'aria-expanded': active === index,
      onPointerEnter: (e) => {
        if (input.current !== 'paging') hover(e);
      },
      onPointerMove: (e) => {
        if (input.current !== 'mouse') hover(e);
      },
      onPointerDown: (e) => {
        input.current = e.pointerType;
        window.clearTimeout(timer.current);
      },
      onPointerLeave: () => window.clearTimeout(timer.current),
      onFocus: () => {
        if (input.current === 'keys') setActive(index);
      },
      onClick: (e) => {
        if (e.currentTarget.closest(paging)) return;
        window.clearTimeout(timer.current);
        setActive(index);
        if (active === index || input.current === 'mouse' || e.detail === 0) {
          navigation.open(index, e.detail === 0);
        }
      },
      onKeyDown: (e) => {
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        const buttons = root.current?.querySelectorAll('button');
        if (!buttons?.length) return;
        const last = buttons.length - 1;
        const next = index === last ? 0 : index + 1;
        const prev = index === 0 ? last : index - 1;
        const dest: Record<string, number> = {
          Home: 0,
          End: last,
          ArrowDown: next,
          ArrowRight: next,
          ArrowUp: prev,
          ArrowLeft: prev,
        };
        const target = buttons[dest[e.key]];
        if (!target) return;
        e.preventDefault();
        e.stopPropagation();
        target.focus({ preventScroll: true });
        const rect = target.getBoundingClientRect();
        const header =
          document.querySelector('header')?.getBoundingClientRect().bottom ?? 0;
        if (rect.top < header - 1 || rect.bottom > innerHeight + 1)
          target.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      },
    };
  }

  const gallery: ComponentPropsWithRef<'div'> = {
    ref: root,
    onBlur: (e) => {
      if (
        input.current === 'keys' &&
        !modal.current?.open &&
        !e.currentTarget.contains(e.relatedTarget)
      )
        setActive(null);
    },
  };
  return { gallery, leave, trigger, navigation };
}
