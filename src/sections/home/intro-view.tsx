import Image from 'next/image';
import type { Ref } from 'react';
import { Box } from '@/components/atoms/box';
import { Heading } from '@/components/atoms/heading';
import { LineBreak } from '@/components/atoms/line-break';
import { SilkCanvas } from '@/components/atoms/silk-canvas';
import { Text } from '@/components/atoms/text';
import { HEADING, TAG } from '@/constants/tag';
import styles from './intro.module.css';

function Word({ children }: { children: string }) {
  return (
    <Text as={TAG.SPAN} className={styles.word} data-intro-word=''>
      <Text as={TAG.SPAN}>{children}</Text>
      {Array.from(children, (ch, i) => (
        <Text
          as={TAG.SPAN}
          key={i}
          className={styles.face}
          aria-hidden='true'
          data-ch={ch}
        />
      ))}
    </Text>
  );
}

export function IntroView({ frame }: { frame: Ref<HTMLDivElement> }) {
  return (
    <>
      <Box className={styles.frame} ref={frame} aria-hidden='true'>
        <Box className={styles.surface}>
          <Image
            src='/images/home/silk.webp'
            alt=''
            draggable={false}
            width={1536}
            height={1024}
            priority
            unoptimized
          />
          <SilkCanvas className={styles.light} />
        </Box>
      </Box>
      <Box className={styles.signature}>
        <Heading
          level={HEADING.H1}
          lang='en'
          className={styles.title}
          aria-label='Moonseok Park'
        >
          <Word>Moonseok</Word>
          <LineBreak />
          <Text as={TAG.SPAN} className={styles.surname}>
            <Word>Park</Word>
          </Text>
        </Heading>
        <Text className={styles.job}>
          <Word>풀스택</Word> <Word>개발자</Word>{' '}
          <Text as={TAG.SPAN} className={styles.name}>
            <Word>박문석</Word>
          </Text>
        </Text>
      </Box>
      <Box className={styles.skills} lang='en'>
        <Word>Mobile</Word>
        <Box as={TAG.SPAN} className={styles.dot} aria-hidden='true' />
        <Word>Web</Word>
        <Box as={TAG.SPAN} className={styles.dot} aria-hidden='true' />
        <Word>Backend</Word>
      </Box>
    </>
  );
}
