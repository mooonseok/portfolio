import type { ProjectStory } from '@/dto/project-story.dto';

export const story: ProjectStory = {
  id: 'farmfam',
  period: '2025—2026 중 참여',
  summary:
    '4인 팀에서 공동구매와 시크릿딜의 서버 처리, 관리자 판매 설정 화면을 개발했습니다. 주문 취소 시 참여 수량과 재고를 정정하는 기능도 보완했습니다.',
  stack: ['Web', 'API', 'DB'],
  panorama: '/images/projects/farmfam/main.jpg',
  panoramaCaption: '농산물 커머스를 표현한 개념 이미지',
  cases: [
    {
      tab: '공동구매',
      name: '판매 설정과 공동구매',
      summary:
        '관리자 화면에서 상품 가격과 판매 기간, 목표 수량을 설정하고 참여 수량에 따라 진행 상태를 갱신했습니다.',
      question: '마감 후에 주문이 들어오면?',
      context:
        '상품별로 목표 수량과 판매 기간을 설정합니다. 마감된 공동구매에서 수량 반영을 거부하면 참여 기록도 남기지 않습니다.',
      note: '관리자가 상품 이미지와 가격, 기간, 목표 수량을 수정할 수 있게 했습니다. 서버에서는 마감 처리와 참여 기록 생성을 연결했습니다.',
      label: '목표 수량과 마감',
      frames: [
        {
          art: '/images/stories/farmfam/0-0.svg',
          message: '목표 10상자 중 6상자가 모였습니다.',
          action: '2상자 주문',
        },
        {
          art: '/images/stories/farmfam/0-1.svg',
          message: '진행 수량이 8상자로 늘었습니다.',
          action: '마감 후 주문',
        },
        {
          art: '/images/stories/farmfam/0-2.svg',
          message: '추가 주문은 수량과 참여 기록에 반영되지 않습니다.',
          action: '다시 해보기',
        },
      ],
    },
    {
      tab: '시크릿딜',
      name: '주문 시점의 가격 검증',
      summary:
        '접속 후 경과 시간으로 할인 가격을 계산하고 주문을 생성할 때 현재 가격과 판매 조건, 수량을 다시 확인했습니다.',
      question: '주문 직전 가격이 바뀐다면?',
      context:
        '첫 접속부터 흐른 시간에 따라 시크릿딜 가격이 달라집니다. 주문을 생성할 때 서버가 해당 시점의 가격을 다시 계산합니다.',
      note: '접속 기준 시각을 Redis에 기록했습니다. 고정한 시각과 모의 Redis로 재접속 및 가격 구간 전환을 확인했습니다. 예시 금액은 가상 값입니다.',
      label: '시간대별 가격',
      frames: [
        {
          art: '/images/stories/farmfam/1-0.svg',
          message: '처음 확인한 가격은 8,900원입니다.',
          action: '시간 경과',
        },
        {
          art: '/images/stories/farmfam/1-1.svg',
          message: '화면을 열어 둔 사이 가격 구간이 바뀌었습니다.',
          action: '주문 생성',
        },
        {
          art: '/images/stories/farmfam/1-2.svg',
          message: '주문 시점의 서버 가격인 9,900원을 적용합니다.',
          action: '다시 해보기',
        },
      ],
    },
    {
      tab: '주문 취소',
      name: '주문 취소와 수량 정정',
      summary:
        '팀과 취소 정책을 조율하고, 취소한 수량만큼 공동구매 진행 수량을 정정하고 재고를 복원하도록 보완했습니다.',
      question: '주문을 취소하면 무엇이 바뀔까?',
      context:
        '두 상자를 취소하면 공동구매 참여 수량이 두 상자 줄어듭니다. 다시 판매할 수 있는 재고는 두 상자 늘어납니다.',
      note: '활성 공동구매와 진행 수량 정정은 한 DB 트랜잭션에서 처리했습니다. 재고 복원과 외부 환불은 이 트랜잭션 밖에서 처리합니다.',
      label: '취소 전후 수량',
      frames: [
        {
          art: '/images/stories/farmfam/2-0.svg',
          message: '진행 수량에 이번 주문 2상자가 포함돼 있습니다.',
          action: '주문 취소',
        },
        {
          art: '/images/stories/farmfam/2-1.svg',
          message: '참여 수량은 줄고 재고는 늘었습니다.',
          action: '다시 해보기',
        },
      ],
    },
  ],
};
