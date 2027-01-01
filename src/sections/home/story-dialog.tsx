import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from 'react';
import { Dialog } from '@/components/atoms/dialog';
import { Box } from '@/components/atoms/box';
import { Button } from '@/components/atoms/button';
import { Text } from '@/components/atoms/text';
import type { HomeProject } from '@/dto/home-project.dto';
import type { ProjectStory } from '@/dto/project-story.dto';
import { MEDIA } from '@/constants/breakpoint';
import styles from './project-dialog.module.css';

const loaders: Record<string, () => Promise<{ story: ProjectStory }>> = {
  apc: () => import('@/content/stories/apc'),
  farmfam: () => import('@/content/stories/farmfam'),
  smart: () => import('@/content/stories/smart'),
  indian: () => import('@/content/stories/indian'),
  emo: () => import('@/content/stories/emo'),
  tripdesk: () => import('@/content/stories/tripdesk'),
  album: () => import('@/content/stories/album'),
  trading: () => import('@/content/stories/trading'),
  blog: () => import('@/content/stories/blog'),
  silk: () => import('@/content/stories/silk'),
};
async function load(project: HomeProject) {
  const [{ story }, { ProjectReader }, { animateStory }] = await Promise.all([
    loaders[project.id](),
    import('@/components/templates/project-reader/project-reader'),
    import('@/lib/story-motion/animate-story'),
  ]);
  return { project, story, ProjectReader, animateStory };
}

interface Props {
  project: HomeProject;
  modal: RefObject<HTMLDialogElement | null>;
  origin: RefObject<HTMLButtonElement | null>;
  open: (index: number, fromKeys: boolean) => void;
  exit: () => void;
  leaving: boolean;
  keyboard: boolean;
  finish: () => void;
}
type Loaded = Awaited<ReturnType<typeof load>>;

export function StoryDialog({
  project,
  modal,
  origin,
  open,
  exit,
  leaving,
  keyboard,
  finish,
}: Props) {
  const [content, setContent] = useState<Loaded>();
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useState(0);
  const motion = useRef<ReturnType<Loaded['animateStory']> | null>(null);
  const first = useRef(true);
  useLayoutEffect(() => {
    const dialog = modal.current;
    dialog?.showModal();
    return () => {
      motion.current?.cancel();
      dialog?.close();
    };
  }, [modal]);
  useEffect(() => {
    if (leaving) return;
    let live = true;
    load(project).then(
      (data) => {
        if (live) setContent(data);
      },
      () => {
        if (live) setFailed(true);
      }
    );
    return () => {
      live = false;
    };
  }, [project, attempt, leaving]);
  useLayoutEffect(() => {
    const dialog = modal.current;
    if (
      !content ||
      content.project !== project ||
      !dialog ||
      !origin.current ||
      failed ||
      leaving
    )
      return;
    motion.current?.cancel();
    const paper = dialog.querySelector<HTMLElement>('[data-story-paper]');
    paper?.focus({ preventScroll: true });
    if (keyboard) {
      first.current = false;
      return;
    }
    if (first.current) {
      motion.current = content.animateStory(dialog, origin.current, true);
      first.current = false;
    } else if (!matchMedia(MEDIA.REDUCED_MOTION).matches) {
      paper?.animate?.(
        { opacity: [0, 1], transform: ['translateY(12px)', 'none'] },
        { duration: 440, easing: 'cubic-bezier(.23,1,.32,1)' }
      );
    }
  }, [content, modal, origin, failed, keyboard, leaving, project]);
  useLayoutEffect(() => {
    if (!leaving) return;
    const dialog = modal.current;
    motion.current?.cancel();
    if (
      !dialog ||
      !origin.current ||
      !content ||
      failed ||
      content.project !== project ||
      keyboard
    )
      return finish();
    const animation = content.animateStory(dialog, origin.current, false);
    motion.current = animation;
    void animation.finished.then(() => {
      if (dialog.open && motion.current === animation) finish();
    });
    return () => {
      motion.current = null;
      animation.cancel();
    };
  }, [leaving, modal, origin, content, failed, project, keyboard, finish]);
  const close = () => {
    if (!leaving) exit();
  };
  return (
    <Dialog
      ref={modal}
      data-story-root=''
      aria-label={project.title + ' 상세'}
      className={content && !failed ? undefined : styles.pending}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
    >
      {failed ? (
        <Box className={styles.error}>
          <Text role='alert'>상세 내용을 불러오지 못했습니다.</Text>
          <Button
            onClick={() => {
              setFailed(false);
              retry(attempt + 1);
            }}
          >
            다시 시도
          </Button>
          <Button onClick={close}>목록으로</Button>
        </Box>
      ) : content ? (
        <content.ProjectReader
          key={content.project.id}
          project={content.project}
          story={content.story}
          onExit={close}
          onNext={(index, fromKeys) => {
            if (!leaving && content.project === project) open(index, fromKeys);
          }}
        />
      ) : (
        <Button
          className={styles.wait}
          onClick={close}
          aria-label='불러오기 취소'
        />
      )}
    </Dialog>
  );
}
