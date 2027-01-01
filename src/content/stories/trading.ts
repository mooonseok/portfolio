import type { ProjectStory } from '@/dto/project-story.dto';

export const story: ProjectStory = {
  id: 'trading',
  summary:
    '주식과 코인 매매 전략을 모의 환경에서 점검하는 개인 연구입니다. 가상의 시세가 시간에 따라 달라지는 예시로 모의 운용 과정을 소개합니다.',
  stack: ['주식', '코인', '모의 운용'],
  cases: [
    {
      tab: '모의 운용',
      name: '가상 시세로 보는 모의 운용',
      summary:
        '가상의 시세가 바뀔 때마다 어느 구간까지 전략을 점검했는지 시간 순서대로 표시합니다.',
      question: '실제 주문 없이 어떻게 점검할까?',
      context:
        '모의 환경에서는 실제 주문을 보내지 않고 매매 전략을 살펴볼 수 있습니다. 여기서는 가상 시세를 두 구간으로 나눠 시간의 흐름만 보여줍니다.',
      note: '그래프는 가상의 시세로 그렸습니다. 세로 점선이 현재 시점을 가리키고 지나온 구간에만 색이 채워집니다.',
      label: '모의 운용 구간',
      frames: [
        {
          art: '/images/stories/trading/0-0.svg',
          message: '가상 시세의 시작점입니다.',
          action: '운용 시작',
        },
        {
          art: '/images/stories/trading/0-1.svg',
          message: '시세가 변하며 현재 시점이 이동합니다.',
          action: '끝까지 보기',
        },
        {
          art: '/images/stories/trading/0-2.svg',
          message: '가상의 시세 구간을 모두 살펴봤습니다.',
          action: '다시 해보기',
        },
      ],
    },
  ],
};
