'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Box } from '@/components/atoms/box';
import { Button } from '@/components/atoms/button';
import { Text } from '@/components/atoms/text';
import { TAG } from '@/constants/tag';
import type { StoryFrame } from '@/dto/project-story.dto';
import styles from './story-frames.module.css';

export function StoryFrames({ frames }: { frames: StoryFrame[] }) {
  const [index, setIndex] = useState(0);
  const active = frames[index];
  if (!active) return null;

  const last = index === frames.length - 1;

  return (
    <>
      <Box className={styles.machine} aria-hidden='true'>
        {frames.map((frame, i) => (
          <Image
            key={frame.art}
            src={frame.art}
            alt=''
            fill
            unoptimized
            draggable={false}
            className={styles.frame}
            data-active={i === index}
          />
        ))}
      </Box>
      <Box className={styles.runbar}>
        <Text className={styles.live} aria-live='polite' aria-atomic='true'>
          <Text as={TAG.SPAN} className='sr-only'>
            {frames.length}단계 중 {index + 1}단계.{' '}
          </Text>
          <Text as={TAG.SPAN} key={active.art} className={styles.message}>
            {active.message}
          </Text>
        </Text>
        <Button
          className={styles.action}
          onClick={() => setIndex((i) => (i + 1) % frames.length)}
        >
          {active.action}
          <svg
            viewBox='0 0 24 24'
            aria-hidden='true'
            fill='none'
            stroke='currentColor'
            strokeWidth='1.55'
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <path
              d={last ? 'M3 10a9 9 0 1 1 1 7M3 3v7h7' : 'M3 12h17m-7-7 7 7-7 7'}
            />
          </svg>
        </Button>
      </Box>
    </>
  );
}
