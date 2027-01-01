import type { ProjectStory } from '@/dto/project-story.dto';

export const story: ProjectStory = {
  id: 'smart',
  period: '2025—2026 중 참여',
  summary:
    '2인 팀에서 사무실 센서의 온습도와 CO₂ 측정값을 대시보드에 연결했습니다. LED 제어는 별도로 실험했으며 실제 농장에 적용하기 전 단계입니다.',
  stack: ['Sensor', 'MQTT', 'Dashboard'],
  panorama: '/images/projects/smart-farm/main.jpg',
  panoramaCaption: '재배 환경 개념 이미지 · 실제 시험은 사무실에서 진행',
  cases: [
    {
      tab: '센서 측정',
      name: '사무실 센서 모니터링',
      summary:
        'ESP32와 Raspberry Pi로 시험 모듈을 구성하고 온습도와 CO₂ 측정값을 대시보드에 연결했습니다.',
      question: '센서 값은 화면까지 어떻게 갈까?',
      context:
        '센서가 측정한 세 가지 값을 MQTT로 보냅니다. 사무실에서 측정값을 전송하고 대시보드에서 확인하는 과정을 시험했습니다.',
      note: '센서 모듈 구성과 데이터 전송, 대시보드 연동을 담당했습니다. 아래 수치는 전달 과정을 설명하는 예시입니다.',
      label: '센서 데이터 전송',
      frames: [
        {
          art: '/images/stories/smart/0-0.svg',
          message: '대시보드에서 측정값을 기다립니다.',
          action: '측정값 전송',
        },
        {
          art: '/images/stories/smart/0-1.svg',
          message: '온도와 습도, CO₂ 예시 값이 표시됩니다.',
          action: '다시 해보기',
        },
      ],
    },
    {
      tab: 'LED 제어',
      name: '별도 LED 제어 실험',
      summary:
        'ESP32-S3와 시험용 LED 한 채널로 명령을 처리하고, 연결이 끊겼을 때 출력을 차단하는 로직을 구현했습니다.',
      question: '연결이 끊기면 LED는 어떻게 될까?',
      context:
        '제어기가 MQTT 명령을 받아 시험용 LED를 켭니다. 브로커와의 연결이 일정 시간 끊기면 제어기가 출력을 차단합니다.',
      note: '명령 만료와 중복 수신, 동작 시간 제한 및 연결 단절 로직은 하드웨어 없이 호스트 시험으로 확인했습니다. 센서 시험과 별개이며 실제 농장 장비는 제어하지 않습니다.',
      label: 'LED 한 채널 제어',
      frames: [
        {
          art: '/images/stories/smart/1-0.svg',
          message: '제어기가 명령을 기다립니다.',
          action: '켜기 명령',
        },
        {
          art: '/images/stories/smart/1-1.svg',
          message: '시험용 LED가 켜진 상태입니다.',
          action: '연결 끊기',
        },
        {
          art: '/images/stories/smart/1-2.svg',
          message: '연결 단절이 일정 시간 이어져 출력을 차단합니다.',
          action: '다시 해보기',
        },
      ],
    },
  ],
};
