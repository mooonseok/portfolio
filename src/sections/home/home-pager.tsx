'use client';

import { useRef, type ReactNode } from 'react';
import { Anchor } from '@/components/atoms/anchor';
import { Box } from '@/components/atoms/box';
import { CrescentIcon, GitHubIcon } from '@/components/atoms/home-icons';
import { TAG } from '@/constants/tag';
import { homeSections } from '@/content/home';
import { useHomePages } from '@/hooks/use-home-pages';
import styles from './home.module.css';
import header from './home-header.module.css';

export function HomePager({
  github,
  children,
}: {
  github: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const active = useHomePages(root);
  return (
    <Box className={styles.page} ref={root} data-scene={active}>
      <Box as={TAG.HEADER} className={header.bar}>
        <Anchor className={header.mark} href='#home' aria-label='박문석 홈'>
          <CrescentIcon />
        </Anchor>
        <Box as={TAG.NAV} aria-label='메뉴'>
          {homeSections.map(({ id, label }) => (
            <Anchor
              key={id}
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
            >
              {label}
            </Anchor>
          ))}
        </Box>
        {active !== 'contact' && (
          <Anchor
            href={github}
            className={header.github}
            target='_blank'
            rel='noopener noreferrer'
            aria-label='GitHub'
          >
            <GitHubIcon />
          </Anchor>
        )}
      </Box>
      <Box as={TAG.MAIN} id='main-content' tabIndex={-1}>
        {children}
      </Box>
    </Box>
  );
}
