import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Box } from '@/components/atoms/box';
import { Button } from '@/components/atoms/button';
import { Heading } from '@/components/atoms/heading';
import { Text } from '@/components/atoms/text';
import { StoryFrames } from '@/components/organisms/story-frames/story-frames';
import { HEADING, TAG } from '@/constants/tag';
import type { StoryCase } from '@/dto/project-story.dto';
import { ApcDemo } from './apc-demo';

function Example({ item, index }: { item: StoryCase; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <Box
      id='story-stage'
      role='tabpanel'
      tabIndex={0}
      aria-labelledby={'example-' + index}
    >
      <Box className='lab-text'>
        <Heading level={HEADING.H3}>{item.question}</Heading>
        <Text>{item.context}</Text>
        <Button
          className='story-more'
          aria-expanded={open}
          aria-controls='story-note'
          onClick={() => setOpen(!open)}
        >
          구현 방식
          <svg
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='1.55'
            aria-hidden='true'
          >
            <path d='M4 12h16M12 4v16' />
          </svg>
        </Button>
        <Box id='story-note' inert={!open}>
          <Box>
            <Text>{item.note}</Text>
          </Box>
        </Box>
      </Box>
      <Box className='reader-demo'>
        <Box className='device-head'>
          <Text as={TAG.SPAN}>{item.label}</Text>
          <Text as={TAG.SPAN}>
            {item.frames.length ? '동작 예시' : '모의 실행'}
          </Text>
        </Box>
        {item.frames.length ? (
          <StoryFrames frames={item.frames} />
        ) : (
          <ApcDemo index={index} />
        )}
      </Box>
    </Box>
  );
}

interface Props {
  cases: StoryCase[];
  index: number;
  select: (index: number) => void;
}

export function StoryLab({ cases, index, select }: Props) {
  const tabs = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const list = tabs.current;
    if (!list) return;
    const buttons = list.querySelectorAll('button');
    const active = buttons[index];
    const update = () => {
      if (marker.current)
        marker.current.style.transform =
          'translateX(' +
          active.offsetLeft +
          'px) scaleX(' +
          active.offsetWidth +
          ')';
    };
    update();
    const resize = new ResizeObserver(update);
    buttons.forEach((b) => resize.observe(b));
    resize.observe(list);
    return () => resize.disconnect();
  }, [index]);
  const move = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    )
      return;
    const count = cases.length;
    const keys: Record<string, number> = {
      Home: 0,
      End: count - 1,
      ArrowLeft: (index + count - 1) % count,
      ArrowRight: (index + 1) % count,
    };
    const dest = keys[event.key];
    if (dest === undefined) return;
    event.preventDefault();
    select(dest);
    tabs.current
      ?.querySelectorAll('button')
      [dest].focus({ preventScroll: true });
  };
  return (
    <Box id='story-lab'>
      <Box className='lab-head'>
        <Heading level={HEADING.H2}>구현 사례</Heading>
        <Box
          className='lab-tabs'
          role='tablist'
          aria-label='구현 사례'
          ref={tabs}
        >
          {cases.map((c, i) => (
            <Button
              key={c.tab}
              id={'example-' + i}
              role='tab'
              aria-selected={index === i}
              aria-controls='story-stage'
              tabIndex={i === index ? 0 : -1}
              onKeyDown={move}
              onClick={() => select(i)}
            >
              {c.tab}
            </Button>
          ))}
          <Box as={TAG.SPAN} ref={marker} className='indicator' />
        </Box>
      </Box>
      <Example item={cases[index]} key={index} index={index} />
    </Box>
  );
}
