import Image from 'next/image';
import type { CSSProperties, PointerEventHandler } from 'react';
import { Box, type BoxProps } from '@/components/atoms/box';
import { Button, type ButtonProps } from '@/components/atoms/button';
import { Heading } from '@/components/atoms/heading';
import { OpenArrow } from '@/components/atoms/open-arrow';
import { Text } from '@/components/atoms/text';
import { GALLERY } from '@/constants/gallery';
import { HEADING, TAG } from '@/constants/tag';
import type { HomeProject } from '@/dto/home-project.dto';
import styles from './gallery.module.css';
import label from './gallery-label.module.css';

type Props = {
  gallery: BoxProps;
  leave: PointerEventHandler<HTMLDivElement>;
  projects: { project: HomeProject; props: ButtonProps }[];
};

export function GalleryView({ gallery, leave, projects }: Props) {
  return (
    <Box className={styles.gallery} {...gallery}>
      {GALLERY.GROUPS.map((group, index) => {
        const heading = 'projects-' + group;
        const start = index * GALLERY.COUNT;
        return (
          <Box
            key={group}
            className={styles.collection}
            role='group'
            aria-labelledby={heading}
          >
            <Heading
              level={HEADING.H2}
              id={heading}
              lang='en'
              className={styles.heading}
            >
              {group}
            </Heading>
            <Box className={styles.leaves} onPointerLeave={leave}>
              {projects
                .slice(start, start + GALLERY.COUNT)
                .map(({ project: p, props }) => (
                  <Button
                    key={p.id}
                    {...props}
                    className={styles.leaf}
                    aria-label={`${p.title} · ${p.owner} · ${props['aria-expanded'] ? '상세 보기' : '펼치기'}`}
                    aria-haspopup='dialog'
                    style={
                      { '--focus': p.focus, '--crop': p.crop } as CSSProperties
                    }
                  >
                    <Image
                      alt=''
                      fill
                      draggable={false}
                      src={p.cover}
                      sizes={GALLERY.IMAGE_SIZES}
                      unoptimized
                    />
                    <Text
                      as={TAG.SPAN}
                      lang={/^[A-Z]/.test(p.title) ? 'en' : undefined}
                      className={label.edge}
                    >
                      {p.title}
                    </Text>
                    <Text as={TAG.SPAN} className={label.caption}>
                      <Text as={TAG.SPAN} className={label.title}>
                        {p.title}
                      </Text>
                      <Text as={TAG.SPAN} className={label.note}>
                        {index === 0 ? p.owner : p.service}
                      </Text>
                    </Text>
                    <OpenArrow className={label.out} />
                  </Button>
                ))}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}
