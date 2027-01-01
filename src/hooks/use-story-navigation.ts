import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from 'react';
import { homeProjects } from '@/content/home-projects';

export function useStoryNavigation(
  gallery: RefObject<HTMLDivElement | null>,
  setActive: (i: number | null) => void
) {
  const modal = useRef<HTMLDialogElement>(null);
  const origin = useRef<HTMLButtonElement | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const [opened, setOpened] = useState<number | null>(null);
  useEffect(() => {
    const sync = () => {
      const index = homeProjects.findIndex(
        (p) => p.id === location.hash.slice(1)
      );
      if (index < 0) {
        if (origin.current) setLeaving(true);
        return;
      }
      setLeaving(false);
      origin.current =
        gallery.current?.querySelectorAll('button')[index] ?? null;
      setActive(index);
      setOpened(index);
    };
    sync();
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, [gallery, setActive]);
  function open(index: number, fromKeys = false) {
    setKeyboard(fromKeys);
    setLeaving(false);
    const hash = '#' + homeProjects[index].id;
    if (opened === null) {
      history.replaceState(history.state, '', '#projects');
      history.pushState({ galleryEntry: true }, '', hash);
    } else history.replaceState(history.state, '', hash);
    origin.current = gallery.current?.querySelectorAll('button')[index] ?? null;
    setActive(index);
    setOpened(index);
  }
  function exit() {
    if (history.state?.galleryEntry) {
      history.back();
      return;
    }
    history.replaceState(history.state, '', '#projects');
    setLeaving(true);
  }
  const finish = useCallback(() => {
    modal.current?.close();
    setOpened(null);
    setLeaving(false);
    const button = origin.current;
    origin.current = null;
    button?.focus({ preventScroll: true });
  }, []);
  return { modal, origin, opened, open, exit, finish, leaving, keyboard };
}
