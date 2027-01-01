import type { ProjectStory } from '@/dto/project-story.dto';

export const story: ProjectStory = {
  id: 'tripdesk',
  summary:
    '항공편과 숙소를 조합해 여행지별 경비를 비교하는 웹 앱입니다. 가상 여행지 여섯 곳에서 도착 시각에 맞는 숙소를 찾아 경비를 다시 계산합니다.',
  stack: ['Web', 'JavaScript', 'Offline'],
  cases: [
    {
      tab: '입실 시간',
      name: '도착 시각에 맞는 숙소 선택',
      summary:
        '밤에 도착하면 입실이 끝난 숙소를 제외하고, 남은 숙소 중 가장 저렴한 곳을 선택합니다.',
      question: '밤 비행기로 바꾸면 숙소는?',
      context:
        '해온에 밤 11시 20분에 도착하면 마을 여관에 들어갈 수 없습니다. 파크 호텔로 숙소를 바꾸고 항공료와 식비, 교통비까지 다시 계산합니다.',
      note: '항공편마다 입실 가능한 숙소를 가격순으로 정리했습니다. 원래 고른 숙소를 따로 기억해 오전 편으로 돌아오면 다시 선택할 수 있습니다.',
      label: '해온 도착 시각',
      frames: [
        {
          art: '/images/stories/tripdesk/0-0.svg',
          message: '오전 도착 시 마을 여관을 선택해 총 714,000원입니다.',
          action: '밤 도착',
        },
        {
          art: '/images/stories/tripdesk/0-1.svg',
          message: '밤 도착 시 파크 호텔을 선택해 총 688,000원입니다.',
          action: '오전 도착',
        },
        {
          art: '/images/stories/tripdesk/0-2.svg',
          message: '오전 편으로 돌아오면 다시 총 714,000원입니다.',
          action: '다시 해보기',
        },
      ],
    },
    {
      tab: '일정 비교',
      name: '여행지별 경비 비교',
      summary:
        '같은 인원과 일정으로 여행지마다 경비를 계산해 날짜에 따라 가장 저렴한 곳이 어떻게 달라지는지 보여 줍니다.',
      question: '일정이 바뀌면 어디가 더 저렴할까?',
      context:
        '두 사람이 오전에 도착하는 2박 3일 일정으로 세 곳을 비교합니다. 날짜를 바꾸면 항공료와 숙박비가 달라져 가장 저렴한 여행지도 바뀝니다.',
      note: '공개 버전은 가상 여행지 여섯 곳과 세 가지 일정을 제공합니다. 항공료, 숙박비, 식비, 현지 교통비, 관광비를 합산하고 1인 평균도 확인할 수 있습니다.',
      label: '날짜별 여행 경비',
      frames: [
        {
          art: '/images/stories/tripdesk/1-0.svg',
          message: '첫 일정은 솔담이 684,000원으로 가장 저렴합니다.',
          action: '5월 11일',
        },
        {
          art: '/images/stories/tripdesk/1-1.svg',
          message: '두 번째 일정은 달포가 728,000원으로 가장 저렴합니다.',
          action: '5월 20일',
        },
        {
          art: '/images/stories/tripdesk/1-2.svg',
          message: '마지막 일정은 솔담이 654,000원으로 가장 저렴합니다.',
          action: '다시 해보기',
        },
      ],
    },
    {
      tab: '임시 견적',
      name: '숙박비만 바꿔 보는 견적',
      summary:
        '숙박비를 임시로 바꿔 전체 경비의 차이를 확인하고, 비교가 끝나면 저장한 가격으로 돌아갑니다.',
      question: '기존 가격을 두고 새 견적만 보려면?',
      context:
        '같은 숙소의 더 저렴한 가격을 발견했을 때를 가정했습니다. 새 숙박비를 입력하면 원래 견적과 비교해 얼마나 아끼는지 확인할 수 있습니다.',
      note: '입력한 금액을 검증한 뒤 새 값이 있는 항목만 바꿔 계산합니다. 금액을 지우면 기존 값으로 돌아가며 저장한 숙소 가격은 유지합니다.',
      label: '숙박비 변경',
      frames: [
        {
          art: '/images/stories/tripdesk/2-0.svg',
          message: '두 사람이 2박에 지불할 숙박비는 216,000원입니다.',
          action: '19만 원 적용',
        },
        {
          art: '/images/stories/tripdesk/2-1.svg',
          message: '숙박비를 19만 원으로 바꾸면 총 688,000원입니다.',
          action: '입력 지우기',
        },
        {
          art: '/images/stories/tripdesk/2-2.svg',
          message: '기존 경비 714,000원으로 돌아왔습니다.',
          action: '다시 해보기',
        },
      ],
    },
  ],
};
