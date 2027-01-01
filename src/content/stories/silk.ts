import type { ProjectStory } from '@/dto/project-story.dto';

export const story: ProjectStory = {
  id: 'silk',
  summary:
    '회사에서 맡은 프로젝트와 개인 작업을 한 화면에 담았습니다. 작품을 고르고 상세 내용을 읽은 뒤 보던 목록으로 돌아오는 흐름을 설계했습니다.',
  stack: ['Web', 'UI', 'Motion'],
  cases: [
    {
      tab: '아코디언',
      name: '한 화면에서 두 그룹 탐색',
      summary:
        '선택한 프로젝트의 표지를 넓게 펼치고 다른 그룹은 각 표지의 기본 너비를 유지하도록 했습니다.',
      question: '한 작품에 집중하면서 목록도 보려면?',
      context:
        '넓은 화면에서는 회사 프로젝트와 개인 작업을 좌우로 나눠 보여 줍니다. 한쪽에서 표지를 펼쳐도 다른 쪽의 작품은 같은 자리에 남습니다.',
      note: '한 번에 한 작품만 펼쳐집니다. 마우스를 올리거나 키보드로 초점을 옮기면 해당 표지가 커집니다. 터치 화면에서는 첫 탭으로 펼치고 다시 눌러 상세를 엽니다.',
      label: '표지 펼치기',
      frames: [
        {
          art: '/images/stories/silk/0-0.svg',
          message: '처음에는 모든 표지 너비가 같습니다.',
          action: 'APC 선택',
        },
        {
          art: '/images/stories/silk/0-1.svg',
          message: '회사 프로젝트 중 APC만 펼쳐졌습니다.',
          action: '트립데스크 선택',
        },
        {
          art: '/images/stories/silk/0-2.svg',
          message: '트립데스크만 펼치고 회사 쪽은 접었습니다.',
          action: '다시 해보기',
        },
      ],
    },
    {
      tab: '화면 이동',
      name: '스크롤 한 번에 한 화면씩',
      summary:
        '소개와 프로젝트, 연락 화면 사이를 이동할 때 휠을 한 번 굴리면 다음 화면 하나만 열리도록 했습니다.',
      question: '스크롤 한 번에 두 화면을 건너뛴다면?',
      context:
        '휠을 한 번 굴려도 짧은 간격으로 여러 입력이 들어올 수 있습니다. 한 동작에서 발생한 입력을 묶어 다음 화면에서 멈추도록 했습니다.',
      note: '입력 간격과 이동량을 함께 확인합니다. 화면이 넘어가는 중에 이어진 휠 입력은 다음 이동에 쓰지 않습니다. 모션 감소 설정에서는 큰 전환을 생략합니다.',
      label: '홈 화면 이동',
      frames: [
        {
          art: '/images/stories/silk/1-0.svg',
          message: '소개 화면에서 시작합니다.',
          action: '아래로 이동',
        },
        {
          art: '/images/stories/silk/1-1.svg',
          message: '프로젝트 화면에서 한 번 멈춥니다.',
          action: '아래로 이동',
        },
        {
          art: '/images/stories/silk/1-2.svg',
          message: '마지막 화면에서 연락처를 볼 수 있습니다.',
          action: '다시 해보기',
        },
      ],
    },
  ],
};
