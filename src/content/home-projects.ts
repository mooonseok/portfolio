import { PROJECT_SLUG } from '@/constants/project';
import { site } from '@/content/site';
import type { HomeProject } from '@/dto/home-project.dto';

export const homeProjects: readonly HomeProject[] = [
  {
    id: 'apc',
    title: 'APC',
    owner: '아그리코어',
    cover: '/images/home/apc.webp',
    service: '산지유통센터 업무 시스템',
    description:
      '현장 앱을 업데이트한 뒤 키오스크가 다시 작동하도록 복구 처리를 구현했습니다. 관리자 웹에서는 근태와 전자결재 화면을 개발했습니다.',
    focus: '50% 56%',
    crop: '50% 61%',
    detail: `/work/${PROJECT_SLUG.APC}`,
  },
  {
    id: 'farmfam',
    title: 'FarmFam+',
    owner: '아그리코어',
    cover: '/images/home/farmfam.webp',
    service: '농산물 공동구매 서비스',
    description:
      '공동구매 조건을 설정하는 관리자 화면을 만들었습니다. 주문이 생성되는 시점에 판매 가격과 주문 수량을 다시 검증하도록 구현했습니다.',
    focus: '51% 57%',
    crop: '50% 64%',
    detail: `/work/${PROJECT_SLUG.FARMFAM_PLUS}`,
  },
  {
    id: 'smart',
    title: 'Smart Farm',
    owner: '아그리코어',
    cover: '/images/home/smart.webp',
    service: '센서 모니터링과 제어',
    description:
      '사무실 센서의 측정값을 대시보드에 연결하고 LED 제어 방식을 검토했습니다.',
    focus: '50% 52%',
    crop: '50% 51%',
    detail: `/work/${PROJECT_SLUG.SMART_FARM}`,
  },
  {
    id: 'indian',
    title: '인디언밥',
    owner: '랩이오사',
    cover: '/images/home/indian.webp',
    service: '함께 습관을 만드는 서비스',
    description:
      '앱의 단계별 입력 검증과 관리자 웹의 해빗 관리 화면을 만들었습니다. 팀 생성과 가입 요청을 처리하는 API도 개발했습니다.',
    focus: '50% 52%',
    crop: '50% 53%',
    detail: `/work/${PROJECT_SLUG.INDIAN_BOB}`,
  },
  {
    id: 'emo',
    title: '분저장',
    owner: '랩이오사',
    cover: '/images/home/emo.webp',
    service: '감정 기록 앱',
    description:
      '감정을 선택하고 마을의 아이템을 이동하거나 회전하는 기능을 구현했습니다. 편집 결과는 기기에 저장하고 서버에도 반영했습니다.',
    focus: '50% 55%',
    crop: '50% 56%',
    detail: `/work/${PROJECT_SLUG.EMOSAVE}`,
  },
  {
    id: 'tripdesk',
    title: '트립데스크',
    owner: '개인 프로젝트',
    cover: '/images/home/tripdesk.webp',
    service: '여행지별 경비 비교',
    description:
      '항공편과 숙소를 조합해 여행 경비를 비교합니다. 늦게 도착하는 항공편을 고르면 입실 가능한 숙소를 찾아 다시 계산합니다. 공개 버전에는 가상 여행지 여섯 곳을 담았습니다.',
    focus: '50% 43%',
    crop: '50% 47%',
    repo: `${site.contact.github}/tripdesk`,
  },
  {
    id: 'album',
    title: '우리 앨범',
    owner: '개인 프로젝트',
    cover: '/images/home/album.webp',
    service: '모임 사진 공유 앱',
    description:
      '함께 찍은 사진을 한곳에 모아 보는 서비스입니다. 휴대폰에서도 사용하기 쉽도록 로그인 화면과 관리자 화면을 조정했습니다.',
    focus: '56% 56%',
    crop: '50% 48%',
    repo: `${site.contact.github}/woori_client`,
  },
  {
    id: 'trading',
    title: '자동매매 연구',
    owner: '개인 프로젝트',
    cover: '/images/home/trading.webp',
    service: '매매 전략 모의 운용',
    description:
      '주식과 코인 매매 전략을 모의 환경에서 점검하는 개인 연구입니다.',
    focus: '60% 50%',
    crop: '50% 55%',
  },
  {
    id: 'blog',
    title: '블로그 자동화',
    owner: '개인 프로젝트',
    cover: '/images/home/blog.webp',
    service: '영상 기반 글 작성 도구',
    description:
      '유튜브 영상을 바탕으로 글을 작성합니다. 본문에 들어갈 이미지를 생성할 때 비용이 정한 한도를 넘지 않도록 제한했습니다.',
    focus: '51% 65%',
    crop: '50% 72%',
    repo: `${site.contact.github}/blog-automation`,
  },
  {
    id: 'silk',
    title: '포트폴리오',
    owner: '개인 프로젝트',
    cover: '/images/home/silk.webp',
    service: '개인 포트폴리오',
    description:
      '회사에서 맡은 업무와 개인 프로젝트를 함께 살펴볼 수 있도록 작업을 정리하고, 한 화면에서 작품을 탐색할 수 있는 인터랙션을 설계했습니다.',
    focus: '81% 50%',
    crop: '50% 66%',
    repo: `${site.contact.github}/portfolio`,
  },
];
