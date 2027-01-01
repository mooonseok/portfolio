'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { Box } from '@/components/atoms/box';
import { TAG } from '@/constants/tag';
import styles from './case-technical.module.css';

function hashTarget(panel: HTMLDetailsElement) {
  if (!location.hash) return null;
  try {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = document.getElementById(id);
    return panel.contains(target) ? target : null;
  } catch {
    return null;
  }
}

export function CaseTechnical({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const panel = ref.current;
    if (!panel) return;
    let frame = 0;
    const reveal = () => {
      cancelAnimationFrame(frame);
      const target = hashTarget(panel);
      if (!target) return;
      panel.open = true;
      frame = requestAnimationFrame(() => {
        if (panel.open) target.scrollIntoView({ behavior: 'instant' });
      });
    };
    const clear = () => {
      if (!panel.open && hashTarget(panel)) {
        history.replaceState(
          history.state,
          '',
          location.pathname + location.search
        );
      }
    };
    reveal();
    panel.addEventListener('toggle', clear);
    window.addEventListener('hashchange', reveal);
    return () => {
      cancelAnimationFrame(frame);
      panel.removeEventListener('toggle', clear);
      window.removeEventListener('hashchange', reveal);
    };
  }, []);

  return (
    <Box as={TAG.DETAILS} ref={ref} className={styles.panel} id='technical'>
      <Box as={TAG.SUMMARY} className={styles.heading}>
        기술 자료
      </Box>
      <Box className={styles.body}>{children}</Box>
    </Box>
  );
}
