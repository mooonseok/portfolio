import type { ProjectStory } from '@/dto/project-story.dto';

export const story: ProjectStory = {
  id: 'emo',
  period: '2022—2023',
  summary:
    '4인 팀에서 감정을 기록하는 탭과 마을 편집 화면을 담당했습니다. 아이템의 위치와 방향을 바꾸고, 편집 결과를 기기와 서버에 반영했습니다.',
  stack: ['Mobile', 'Cubit'],
  panorama: '/images/projects/emosave/main.jpg',
  panoramaCaption: '서비스 화면을 대신한 개념 이미지',
  cases: [
    {
      tab: '감정 기록',
      name: '감정 선택과 표시',
      summary:
        '감정 탭에서 선택한 감정에 따라 화면 상태를 바꾸고, 캐릭터와 이모티콘 데이터를 마을 화면에 반영했습니다.',
      question: '선택을 바꾸면 어떻게 보일까?',
      context:
        '감정을 고르면 선택 결과를 바로 화면에 표시합니다. 다른 감정을 고르면 이전 표시를 지우고 새로 고른 표정을 강조합니다.',
      note: '감정 탭의 선택 동작과 화면 상태 처리를 담당했습니다. 예시는 선택 결과를 구분하기 위해 표정과 이름을 단순화했습니다.',
      label: '감정 선택',
      frames: [
        {
          art: '/images/stories/emo/0-0.svg',
          message: '세 가지 표정 중 하나를 고릅니다.',
          action: '평온함 선택',
        },
        {
          art: '/images/stories/emo/0-1.svg',
          message: '평온한 표정이 선택됐습니다.',
          action: '기쁨 선택',
        },
        {
          art: '/images/stories/emo/0-2.svg',
          message: '선택 표시가 기쁜 표정으로 옮겨 갔습니다.',
          action: '다시 해보기',
        },
      ],
    },
    {
      tab: '마을 편집',
      name: '아이템 배치와 회전',
      summary:
        '선택한 아이템의 위치와 회전 각도를 따로 관리하고, 이동하거나 회전한 결과를 마을 화면에 반영했습니다.',
      question: '집을 옮긴 뒤 방향까지 바꾼다면?',
      context:
        '집을 옮기면 위치가 바뀌고 회전하면 방향이 바뀝니다. 두 값을 함께 반영해야 편집을 끝내고도 같은 자리에 같은 방향으로 놓입니다.',
      note: '이동량과 회전 각도를 각각 Cubit으로 관리했습니다. 기존 좌표에 이동량을 더하고 현재 회전 각도와 크기를 최종 배치 데이터에 반영했습니다.',
      label: '마을 꾸미기',
      frames: [
        {
          art: '/images/stories/emo/1-0.svg',
          message: '점선으로 표시한 집을 선택했습니다.',
          action: '집 옮기기',
        },
        {
          art: '/images/stories/emo/1-1.svg',
          message: '집을 오른쪽 아래로 옮겼습니다.',
          action: '방향 전환',
        },
        {
          art: '/images/stories/emo/1-2.svg',
          message: '문이 반대쪽을 향하도록 돌렸습니다.',
          action: '배치 완료',
        },
        {
          art: '/images/stories/emo/1-3.svg',
          message: '새 위치와 방향을 마을에 반영했습니다.',
          action: '다시 해보기',
        },
      ],
    },
    {
      tab: '저장',
      name: '편집 결과 저장과 공유',
      summary:
        '마을의 최종 배치를 기기에 저장하고 API로 전송했습니다. 다이어리 상세 화면을 이미지로 공유하는 기능도 개발했습니다.',
      question: '바꾼 배치는 어디에 저장할까?',
      context:
        '편집한 배치 정보를 기기에 저장하고 마을 API에도 전달합니다. 마을을 다시 표시할 때 저장한 위치와 각도를 사용합니다.',
      note: '로컬 저장과 API 요청은 각각 처리했습니다. 그림은 같은 배치 정보가 전달되는 두 곳을 보여주며, 두 작업은 별도 저장 단계입니다.',
      label: '배치 정보 반영',
      frames: [
        {
          art: '/images/stories/emo/2-0.svg',
          message: '저장할 배치 정보가 준비됐습니다.',
          action: '배치 저장',
        },
        {
          art: '/images/stories/emo/2-1.svg',
          message: '기기 저장과 마을 API 요청을 각각 처리했습니다.',
          action: '다시 해보기',
        },
      ],
    },
  ],
};
