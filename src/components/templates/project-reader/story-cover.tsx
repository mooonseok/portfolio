import Image from 'next/image';
import { Fragment, type CSSProperties } from 'react';
import { Anchor } from '@/components/atoms/anchor';
import { Box } from '@/components/atoms/box';
import { Button } from '@/components/atoms/button';
import { Heading } from '@/components/atoms/heading';
import { DownIcon } from '@/components/atoms/home-icons';
import { OpenArrow } from '@/components/atoms/open-arrow';
import { Text } from '@/components/atoms/text';
import { GALLERY } from '@/constants/gallery';
import { HEADING, TAG } from '@/constants/tag';
import type { HomeProject } from '@/dto/home-project.dto';
import type { ProjectStory } from '@/dto/project-story.dto';

const typeSize: Record<string, number> = {
  farmfam: 7.7,
  smart: 7,
  indian: 10.4,
  emo: 10.6,
  tripdesk: 8.6,
  album: 10,
  trading: 7,
  blog: 7,
  silk: 8.6,
};
const landscape: Record<string, string> = {
  silk: '72% 55%',
  album: '52% 51%',
  tripdesk: '50% 46%',
  trading: '52% 57%',
  blog: '55% 56%',
};

interface Props {
  project: HomeProject;
  story: ProjectStory;
  scope: string;
  onPick: (index?: number) => void;
}

export function StoryCover({ project: p, story, scope, onPick }: Props) {
  const size = typeSize[p.id];
  const style = {
    '--type-size': size + 'vw',
    '--mobile-size': size * 2.18 + 'vw',
    '--portrait': p.focus,
    '--crop-focus': p.crop,
  } as CSSProperties;
  return (
    <>
      <Box id='story-front' style={style}>
        <Box className='reader-print'>
          <Image
            src={p.cover}
            data-story-cover=''
            priority
            unoptimized
            fill
            sizes={GALLERY.IMAGE_SIZES}
            alt=''
            draggable={false}
          />
        </Box>
        <Box className='reader-title'>
          <Box className='reader-name' data-story-intro=''>
            <Box className='byline'>
              {p.owner}
              {story.period && (
                <>
                  <Box as={TAG.SPAN} className='separator' />
                  {story.period}
                </>
              )}
              {p.repo && (
                <Anchor
                  className='story-source'
                  href={p.repo}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  GitHub <OpenArrow />
                </Anchor>
              )}
            </Box>
            <Heading
              level={HEADING.H1}
              id='story-title'
              data-other={size ? p.id : undefined}
            >
              {p.title}
            </Heading>
            <Heading level={HEADING.H2}>{p.service}</Heading>
            <Text>{story.summary}</Text>
          </Box>
          <Box className='reader-baseline' data-story-baseline=''>
            <Text as={TAG.SPAN}>
              {story.stack.map((label, i) => (
                <Fragment key={label}>
                  {i > 0 && <Box as={TAG.SPAN} className='separator' />}
                  {label}
                </Fragment>
              ))}
            </Text>
            <Button
              className='reader-ring'
              data-jump='scope'
              aria-label={scope + ' 보기'}
              onClick={() => onPick()}
            >
              <DownIcon />
            </Button>
          </Box>
        </Box>
      </Box>
      <Box id='story-scope'>
        <Box className='scope-layout'>
          <Box className='scope-title'>
            <Heading level={HEADING.H2}>{scope}</Heading>
          </Box>
          <Box className='scope-rows'>
            {story.cases.map((item, i) => (
              <Button key={item.tab} onClick={() => onPick(i)}>
                <Box as={TAG.SPAN}>
                  <Text as={TAG.SPAN} className='row-name'>
                    {item.name}
                  </Text>
                  <Text as={TAG.SPAN} className='row-copy'>
                    {item.summary}
                  </Text>
                </Box>
                <OpenArrow />
              </Button>
            ))}
          </Box>
        </Box>
        <Box as={TAG.FIGURE}>
          <Box
            className={'reader-panorama' + (p.detail ? '' : ' accent')}
            style={{ '--landscape': landscape[p.id] } as CSSProperties}
          >
            <Image
              src={story.panorama ?? p.cover}
              alt=''
              unoptimized
              fill
              draggable={false}
            />
          </Box>
          {story.panoramaCaption && (
            <Text as={TAG.FIGCAPTION} className='panorama-caption'>
              {story.panoramaCaption}
            </Text>
          )}
        </Box>
      </Box>
    </>
  );
}
