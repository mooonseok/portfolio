import type { ProjectStory } from '@/dto/project-story.dto';

export const story: ProjectStory = {
  id: 'blog',
  summary:
    '유튜브 영상의 내용을 바탕으로 블로그 글을 작성하는 도구입니다. 본문에 넣을 이미지를 생성할 때 비용이 지정한 한도를 넘지 않도록 제한했습니다.',
  stack: ['영상', '글 작성', '이미지 생성'],
  cases: [
    {
      tab: '글 작성',
      name: '영상에서 블로그 글로',
      summary:
        '유튜브 영상을 바탕으로 본문을 작성하고 글의 내용에 맞는 이미지를 넣는 과정을 구성했습니다.',
      question: '영상 한 편을 글로 옮기려면?',
      context:
        '영상으로 전달한 이야기를 글로 읽을 수 있게 옮깁니다. 본문에 이미지를 넣으면 독자가 주요 장면을 함께 볼 수 있습니다.',
      note: '풍경을 담은 영상을 예로 들었습니다. 본문을 작성하는 단계와 이미지를 넣는 단계를 나눠 결과물이 어떻게 달라지는지 보여줍니다.',
      label: '영상과 원고',
      frames: [
        {
          art: '/images/stories/blog/0-0.svg',
          message: '풍경을 담은 영상을 예시로 골랐습니다.',
          action: '본문 작성',
        },
        {
          art: '/images/stories/blog/0-1.svg',
          message: '영상 내용으로 본문을 채웠습니다.',
          action: '이미지 추가',
        },
        {
          art: '/images/stories/blog/0-2.svg',
          message: '본문에 장면을 설명할 이미지를 넣었습니다.',
          action: '다시 해보기',
        },
      ],
    },
    {
      tab: '비용 제한',
      name: '이미지 생성 비용 관리',
      summary:
        '본문 이미지를 계속 생성하더라도 정해 둔 비용 한도를 넘기지 않도록 생성 범위를 제한했습니다.',
      question: '이미지 생성 비용이 한도에 닿으면?',
      context:
        '이미지를 추가할 때마다 생성 비용이 듭니다. 비용 한도에 도달한 상태에서 한 장을 더 요청하면 어떻게 되는지 살펴보세요.',
      note: '이 예시에서는 이미지 한 장당 비용을 같게 두고 두 장 분량을 한도로 잡았습니다. 실제 요금과 무관한 예시입니다.',
      label: '생성 한도',
      frames: [
        {
          art: '/images/stories/blog/1-0.svg',
          message: '한 장을 생성했고 한 장을 더 만들 수 있습니다.',
          action: '한 장 추가',
        },
        {
          art: '/images/stories/blog/1-1.svg',
          message: '두 장을 만들어 예시 한도에 도달했습니다.',
          action: '추가 요청',
        },
        {
          art: '/images/stories/blog/1-2.svg',
          message: '세 번째 이미지는 생성하지 않았습니다.',
          action: '다시 해보기',
        },
      ],
    },
  ],
};
