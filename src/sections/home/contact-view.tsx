import Image from 'next/image';
import { Anchor } from '@/components/atoms/anchor';
import { Box } from '@/components/atoms/box';
import { GitHubIcon, MailIcon } from '@/components/atoms/home-icons';
import { TAG } from '@/constants/tag';
import type { Contact } from '@/dto/site.dto';
import styles from './contact.module.css';

export function ContactView({ email, github }: Contact) {
  return (
    <Box
      as={TAG.SECTION}
      id='contact'
      tabIndex={-1}
      aria-label='연락'
      className={styles.contact}
    >
      <Image
        alt=''
        draggable={false}
        className={styles.ribbon}
        src='/images/home/silk.webp'
        width={1536}
        height={1024}
        unoptimized
      />
      <Box className={styles.handles}>
        <Anchor
          href={`mailto:${email}`}
          aria-label='메일 보내기'
          draggable={false}
        >
          <MailIcon />
        </Anchor>
        <Anchor
          href={github}
          aria-label='GitHub'
          target='_blank'
          rel='noopener noreferrer'
          draggable={false}
        >
          <GitHubIcon />
        </Anchor>
      </Box>
    </Box>
  );
}
