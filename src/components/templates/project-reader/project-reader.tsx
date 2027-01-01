'use client';

import Image from 'next/image';
import { useState, type ReactNode } from 'react';
import { Anchor } from '@/components/atoms/anchor';
import { Box } from '@/components/atoms/box';
import { Button } from '@/components/atoms/button';
import { CrescentIcon, DownIcon } from '@/components/atoms/home-icons';
import { OpenArrow } from '@/components/atoms/open-arrow';
import { TAG } from '@/constants/tag';
import { homeProjects } from '@/content/home-projects';
import type { HomeProject } from '@/dto/home-project.dto';
import type { ProjectStory } from '@/dto/project-story.dto';
import { StoryCover } from './story-cover';
import { StoryLab } from './story-lab';
import { useReaderScroll } from './use-reader-scroll';
import './reader.css';
import './navigation.css';
import './cover.css';
import './scope.css';
import './examples.css';
import './compact.css';
import './phone.css';

interface Props {
  project: HomeProject;
  story: ProjectStory;
  children?: ReactNode;
  onExit?: () => void;
  onNext?: (index: number, fromKeys: boolean) => void;
}

export function ProjectReader({
  project,
  story,
  children,
  onExit,
  onNext,
}: Props) {
  const [example, select] = useState(0);
  const { paper, bar, progress, active, jump } = useReaderScroll(!!onExit);
  const scope = project.detail ? '담당 업무' : '주요 기능';
  const group = project.detail ? 'Work' : 'Personal';
  const nextIndex =
    (homeProjects.findIndex((p) => p.id === project.id) + 1) %
    homeProjects.length;
  const next = homeProjects[nextIndex];
  const forward = {
    className: 'case-next',
    'aria-label': '다음 프로젝트 ' + next.title,
    children: (
      <>
        <Image
          alt=''
          src={next.cover}
          width={76}
          height={56}
          unoptimized
          draggable={false}
        />
        {next.title}
        <DownIcon />
      </>
    ),
  };
  const exit = (text: string) => {
    const props = {
      'data-exit': '',
      'aria-label': text === group ? text + ' 목록으로 돌아가기' : text,
      children: (
        <>
          <DownIcon />
          {text}
        </>
      ),
    };
    return onExit ? (
      <Button {...props} onClick={onExit} />
    ) : (
      <Anchor {...props} href='/#projects' />
    );
  };
  const content = (
    <>
      <Box
        data-story-paper=''
        ref={paper}
        tabIndex={onExit ? 0 : undefined}
        aria-label={project.title + ' 상세 내용'}
        role='region'
      >
        <StoryCover
          project={project}
          story={story}
          scope={scope}
          onPick={(i) => {
            if (i !== undefined) select(i);
            jump(i === undefined ? 1 : 2, true, i);
          }}
        />
        <StoryLab cases={story.cases} index={example} select={select} />
        {children ??
          (project.detail && (
            <Anchor
              className='story-archive'
              href={project.detail + '#technical'}
            >
              기술 자료
              <OpenArrow />
            </Anchor>
          ))}
        <Box className='reader-foot'>
          {exit('프로젝트 목록')}
          {onNext ? (
            <Button
              {...forward}
              onClick={(event) => onNext(nextIndex, event.detail === 0)}
            />
          ) : (
            <Anchor {...forward} href={next.detail ?? '/#' + next.id} />
          )}
          <Button
            className='reader-ring'
            aria-label={project.title + ' 맨 위로'}
            onClick={() => jump(0, true)}
          >
            <DownIcon />
          </Button>
        </Box>
      </Box>
      <Box data-story-bar='' ref={bar}>
        {exit(group)}
        <Box role='navigation' aria-label={project.title + ' 목차'}>
          {['개요', scope, '구현 사례'].map((title, i) => (
            <Button
              key={title}
              aria-current={active === i ? 'location' : undefined}
              onClick={(e) => jump(i, e.detail === 0, i === 2 ? example : 0)}
            >
              {title}
            </Button>
          ))}
        </Box>
        <Button
          className='case-moon'
          aria-label='개요로 돌아가기'
          onClick={() => jump(0)}
        >
          <CrescentIcon />
        </Button>
        <Box ref={progress} className='paper-progress' />
      </Box>
    </>
  );
  return onExit ? (
    content
  ) : (
    <Box as={TAG.MAIN} id='main-content' data-story-root=''>
      {content}
    </Box>
  );
}
