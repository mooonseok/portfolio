import type { ProjectStory } from '@/dto/project-story.dto';

export const story: ProjectStory = {
  id: 'album',
  summary:
    '모임에서 함께 찍은 사진을 한곳에 모아 보는 앱입니다. 휴대폰에서도 편하게 사용할 수 있도록 로그인과 관리자 화면을 다듬었습니다.',
  stack: ['Mobile', 'Web', 'UI'],
  cases: [
    {
      tab: '사진 모음',
      name: '모임 사진을 한곳에',
      summary:
        '같은 모임에서 찍은 사진을 하나의 앨범에 모아 여러 장을 한눈에 살펴볼 수 있습니다.',
      question: '각자 찍은 사진을 함께 보려면?',
      context:
        '모임이 끝나면 같은 날 찍은 사진이 여러 사람에게 흩어져 있습니다. 함께 찍은 사진을 한곳에서 볼 수 있도록 앨범에 모아 보여 줍니다.',
      note: '다른 사람이 남긴 장면과 내가 찍은 장면을 함께 볼 수 있는 모임 앨범입니다. 예시에는 풍경 그림 네 장을 사용했습니다.',
      label: '모임 앨범',
      frames: [
        {
          art: '/images/stories/album/0-0.svg',
          message: '같은 날 찍은 사진이 흩어져 있습니다.',
          action: '앨범에 모으기',
        },
        {
          art: '/images/stories/album/0-1.svg',
          message: '네 장의 풍경을 한 앨범에서 볼 수 있습니다.',
          action: '다시 해보기',
        },
      ],
    },
    {
      tab: '로그인',
      name: '모바일 로그인 화면',
      summary:
        '휴대폰에서 로그인 화면을 다듬고, 인증 단계에도 같은 배치를 적용한 예시를 만들었습니다.',
      question: '인증 화면에서도 익숙한 배치를 유지하려면?',
      context:
        '작은 화면에서는 단계가 바뀌어도 다음 동작을 쉽게 찾을 수 있어야 합니다. 로그인과 인증 화면에서 제목과 버튼의 위치를 비교해 보세요.',
      note: '예시 화면은 로그인과 인증의 배치만 보여 줍니다. 실제 계정 정보를 입력하거나 전송하지 않습니다.',
      label: '관리자 화면 구성',
      frames: [
        {
          art: '/images/stories/album/1-0.svg',
          message: '로그인 화면의 제목과 버튼 위치를 살펴보세요.',
          action: '인증 화면',
        },
        {
          art: '/images/stories/album/1-1.svg',
          message: '같은 자리에서 다음 동작을 찾을 수 있습니다.',
          action: '다시 해보기',
        },
      ],
    },
    {
      tab: '대시보드',
      name: '화면 폭에 맞춘 관리자 대시보드',
      summary:
        '휴대폰에서도 관리자가 내용을 읽기 쉽도록 화면 폭에 맞춰 정보 배치를 다듬었습니다.',
      question: '화면이 좁아지면 정보는 어떻게 놓을까?',
      context:
        '관리자 화면에서 같은 정보도 폭에 따라 다르게 배치할 수 있습니다. 예시에서 데스크톱과 휴대폰 화면을 비교해 보세요.',
      note: '화면 폭에 따라 정보의 순서를 유지하면서 가로로 놓인 항목을 한 열로 바꾸는 구성 예시입니다.',
      label: '화면 너비 비교',
      frames: [
        {
          art: '/images/stories/album/2-0.svg',
          message: '넓은 화면에는 세 항목이 나란히 보입니다.',
          action: '모바일 보기',
        },
        {
          art: '/images/stories/album/2-1.svg',
          message: '세 항목을 위에서 아래로 배치했습니다.',
          action: '다시 해보기',
        },
      ],
    },
  ],
};
