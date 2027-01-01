import Image from 'next/image';
import type { ComponentPropsWithRef } from 'react';
import { Anchor } from '@/components/atoms/anchor';
import { Box } from '@/components/atoms/box';
import { Button } from '@/components/atoms/button';
import { CloseIcon } from '@/components/atoms/close-icon';
import { Dialog } from '@/components/atoms/dialog';
import { Heading } from '@/components/atoms/heading';
import { NavLink } from '@/components/atoms/nav-link';
import { OpenArrow } from '@/components/atoms/open-arrow';
import { Text } from '@/components/atoms/text';
import { GALLERY } from '@/constants/gallery';
import { HEADING } from '@/constants/tag';
import type { HomeProject } from '@/dto/home-project.dto';
import styles from './project-dialog.module.css';

type Props = {
  project: HomeProject;
  dialog: ComponentPropsWithRef<'dialog'>;
};

export function ProjectDialogView({ project: p, dialog }: Props) {
  return (
    <Dialog
      {...dialog}
      className={styles.dialog}
      aria-labelledby='story-title'
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <Box className={styles.story}>
        <Button
          className={styles.close}
          aria-label='닫기'
          onClick={(e) => e.currentTarget.closest('dialog')?.close()}
        >
          <CloseIcon />
        </Button>
        <Box className={styles.artwork}>
          <Image
            alt=''
            src={p.cover}
            draggable={false}
            style={{ objectPosition: p.focus }}
            fill
            sizes={GALLERY.IMAGE_SIZES}
            unoptimized
          />
        </Box>
        <Box className={styles.article}>
          <Text className={styles.owner}>{p.owner}</Text>
          <Heading level={HEADING.H2} id='story-title'>
            {p.title}
          </Heading>
          <Text className={styles.service}>{p.service}</Text>
          <Text className={styles.copy}>{p.description}</Text>
          {p.detail && (
            <NavLink className={styles.source} href={p.detail}>
              상세 보기 <OpenArrow />
            </NavLink>
          )}
          {p.repo && (
            <Anchor
              className={styles.source}
              href={p.repo}
              target='_blank'
              rel='noopener noreferrer'
            >
              GitHub <OpenArrow />
            </Anchor>
          )}
        </Box>
      </Box>
    </Dialog>
  );
}
