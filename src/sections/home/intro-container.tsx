'use client';
import { useEffect, useRef } from 'react';
import { mountIntro } from '@/lib/intro/motion';
import { IntroView } from './intro-view';

export function IntroContainer() {
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = frame.current;
    const home = element?.closest<HTMLElement>('#home');
    if (element && home) return mountIntro(home, element);
  }, []);
  return <IntroView frame={frame} />;
}
