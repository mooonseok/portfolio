import type { ProjectStory } from '@/dto/project-story.dto';

export const story: ProjectStory = {
  id: 'indian',
  period: '2024—2025',
  summary:
    '4인 팀에서 습관에 참여하는 앱 화면과 관리자 웹, 서버 API를 개발했습니다. 팀 생성과 가입 승인, 설정 변경 권한도 서버에서 처리했습니다.',
  stack: ['Mobile', 'Web', 'API'],
  panorama: '/images/projects/indian-bob/main.jpg',
  panoramaCaption: '앱과 관리자 웹의 연결을 표현한 개념 이미지',
  cases: [
    {
      tab: '해빗 참여',
      name: '앱 입력 검증',
      summary:
        '앱에서 해빗에 참여할 때 필요한 입력을 단계별로 검증하고, 서버 응답에 따라 화면 상태를 갱신했습니다.',
      question: '입력을 빠뜨리면 어떻게 될까?',
      context:
        '해빗에 참여하는 과정을 여러 단계로 나누고 각 단계에서 입력값을 확인했습니다. 예시에서는 빈 항목을 채우면 다음 단계로 넘어갑니다.',
      note: '앱 화면과 서버 API를 함께 개발했습니다. 참여 화면에 필요한 데이터와 API 응답 형식을 팀원들과 맞췄습니다.',
      label: '단계별 입력 확인',
      frames: [
        {
          art: '/images/stories/indian/0-0.svg',
          message: '필수 입력이 비어 있습니다.',
          action: '다음 단계',
        },
        {
          art: '/images/stories/indian/0-1.svg',
          message: '현재 단계에서 입력을 확인합니다.',
          action: '입력 후 진행',
        },
        {
          art: '/images/stories/indian/0-2.svg',
          message: '입력을 확인하고 다음 단계로 이동했습니다.',
          action: '다시 해보기',
        },
      ],
    },
    {
      tab: '해빗 복제',
      name: '관리자 웹의 해빗 관리',
      summary:
        '기존 해빗을 복제할 때 이미지를 유지하거나 교체할 수 있게 하고, 기간과 필수 입력값을 검사했습니다.',
      question: '복제한 해빗의 날짜가 뒤집혔다면?',
      context:
        '기존 해빗의 이미지는 그대로 두고 새 기간을 입력할 수 있습니다. 종료일이 시작일보다 늦은지 제출 전에 확인합니다.',
      note: '기존 이미지는 URL을 재사용하고 새 파일만 업로드했습니다. 카테고리와 숫자 입력도 확인한 뒤 생성 API에 맞는 형식으로 변환했습니다.',
      label: '기간 검증',
      frames: [
        {
          art: '/images/stories/indian/1-0.svg',
          message: '기존 이미지를 유지한 복제본입니다.',
          action: '날짜 확인',
        },
        {
          art: '/images/stories/indian/1-1.svg',
          message: '종료일이 시작일보다 이릅니다.',
          action: '종료일 수정',
        },
        {
          art: '/images/stories/indian/1-2.svg',
          message: '종료일을 5월 8일로 바꿔 기간 검사를 통과했습니다.',
          action: '다시 해보기',
        },
      ],
    },
    {
      tab: '팀 가입',
      name: '가입 정책과 설정 권한',
      summary:
        '자동 승인 여부에 따라 회원 등록과 가입 요청을 나누고, 팀 설정을 바꿀 때 리더 권한을 확인했습니다.',
      question: '같은 가입 요청도 결과가 다를까?',
      context:
        '자동 승인 팀은 자리가 있으면 요청자를 회원으로 등록합니다. 수동 승인 팀에서는 가입 요청을 저장하고 승인을 기다립니다.',
      note: '팀 공개 여부와 가입 승인 방식을 별도로 처리했습니다. 서버에서 기존 회원과 중복 요청을 확인하고, 자동 승인인 경우 정원도 검사했습니다.',
      label: '두 팀의 승인 방식',
      frames: [
        {
          art: '/images/stories/indian/2-0.svg',
          message: '두 팀 모두 한 자리가 남아 있습니다.',
          action: '가입 요청',
        },
        {
          art: '/images/stories/indian/2-1.svg',
          message: '자동 승인 팀에만 즉시 등록됐습니다.',
          action: '다시 해보기',
        },
      ],
    },
  ],
};
