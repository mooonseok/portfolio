# 박문석 포트폴리오

Flutter 앱·관리자 웹·서버 API와 기기 실험에서 맡은 업무를 소개하는 개인
포트폴리오입니다. Emosave, IndianBob, FarmFam+, APC, Smart Farm의 담당 범위와
구현 사례를 담았습니다.

**이 저장소는 포트폴리오 사이트 코드입니다.** 소개한 업무 프로젝트의 원본 구현은
별도 프로젝트에 있습니다. 이미지·도식·체험 기능은 담당 업무를 설명하기 위한
재구성 자료입니다.

## 주요 기능

- **홈(`/`)**은 소개·프로젝트·연락 세 화면으로 구성됩니다. Work와 Personal의
  표지를 열면 각 프로젝트에서 맡은 업무나 주요 기능을 살펴보고 구현 사례를
  조작할 수 있습니다. 프로젝트 10건에 예시 25개가 있습니다. Work의 기술 자료는
  기존 상세 주소에서 펼쳐지고, Personal은 공개 저장소가 있을 때만 GitHub 링크를
  표시합니다. 연락 화면에는 이메일과 GitHub 프로필 링크가 있습니다.
- **프로젝트 이력(`/portfolio`)**: 다섯 프로젝트를 선택해 서비스와 담당 업무를
  확인하고 구현 사례로 이동합니다.
- **프로젝트별 구현 사례**: 담당 기능, 기능 간 연결, 구현 방식과 검증 범위를
  설명합니다.
- **Emosave 배치 편집 예시**: 돔 안의 캐릭터를 선택·이동·회전·크기 조절·삭제하고
  처음 배치로 복원할 수 있습니다. 실제 앱 화면이나 Flutter 구현을 그대로 재현한
  기능은 아니며, 저장이나 API 호출은 하지 않습니다.

공개 앱 정보는
[인디언밥](https://play.google.com/store/apps/details?id=com.connecto.indianbob&hl=ko)과
[분저장(Emosave)](https://play.google.com/store/apps/details?id=com.lab254.emosave&hl=ko)의
Google Play 등록 페이지에서 확인할 수 있습니다.

## 기술 구성

Next.js 15(App Router), React 19, TypeScript, Tailwind CSS v4, Three.js, GSAP를
사용합니다. 별도 CMS 없이 `src/content`의 데이터로 페이지를 정적으로 생성합니다.
홈의 프로젝트 문구와 링크는 `src/content/home-projects.ts`에서 관리합니다.
상세는 `/#apc`, `/#tripdesk`처럼 프로젝트 ID로 공유합니다. 회사 프로젝트는
`/work/[slug]`에서도 같은 개요와 사례를 읽을 수 있습니다. `#technical`이나 기존
업무별 앵커를 붙이면 해당 기술 자료를 펼칩니다. 웹폰트는
[public/fonts](public/fonts/README.md)에서 직접 제공합니다.

## 로컬 실행

Node.js 22.18 이상과 pnpm 10.27.0이 필요합니다. Node.js 24에서 검증했으며,
패키지 관리자 버전은 `package.json`의 `packageManager`에 고정되어 있습니다.

```bash
corepack enable
pnpm install
git config core.hooksPath .githooks
pnpm dev --port 3100
```

Git 훅은 커밋 제목에 한글이 포함됐는지, 본문에 `- `로 시작하는 항목이 3~5개인지
검사합니다. Codex에서 편집한 파일을 Prettier로 자동 정리하려면 새로 추가되거나
변경된 [훅](.codex/hooks.json)을 Codex CLI의
[`/hooks`](https://learn.chatgpt.com/docs/hooks)에서 검토하고 신뢰하도록
설정하세요.

[http://localhost:3100](http://localhost:3100)에서 확인합니다. 홈은 GitHub
활동을 조회하지 않으므로 별도 설정이 필요 없습니다. 아래 값은 기존 활동 수집
코드와 웹훅에서 사용하는 `.env.local` 설정입니다.

| 환경 변수               | 용도                                                                                           |
| ----------------------- | ---------------------------------------------------------------------------------------------- |
| `GITHUB_TOKEN`          | 레포 목록과 최근 커밋 조회. 비공개 레포를 보여 주려면 그 레포 읽기 권한(Contents: read)이 필요 |
| `GITHUB_WEBHOOK_SECRET` | `/api/github-webhook` 서명 검증. GitHub webhook에 같은 값을 넣고 push 이벤트를 보냄            |

두 값은 서버에서만 읽으며 레포에 올리지 않습니다. 3000번 포트는 다른
프로젝트에서 사용하므로 개발·검증 서버 모두 3100번을 사용합니다.

| 화면                  | 경로                                                                                       |
| --------------------- | ------------------------------------------------------------------------------------------ |
| 홈                    | `/`, `/#home`, `/#projects`, `/#contact`                                                   |
| 이력(프로젝트 작업실) | `/portfolio`                                                                               |
| 프로젝트 상세         | `/work/emosave`, `/work/indian-bob`, `/work/farmfam-plus`, `/work/apc`, `/work/smart-farm` |
| AI 활용 방식          | `/ai`                                                                                      |
| Emosave 편집기만 보기 | `/preview/emosave-editor`                                                                  |
| 3D 작업실만 보기      | `/preview/diorama`                                                                         |
| 이전 홈 구성 비교     | `/preview/classic`                                                                         |

`/preview/*`는 검색 색인과 사이트맵에서 제외합니다. 빌드 결과를 실행할 때는 개발
서버를 종료한 뒤 다음 명령을 사용합니다.

```bash
pnpm build
pnpm start --port 3100
```

## 검증

변경 후 아래 검사를 실행합니다. `pnpm build`는 `.next`를 덮어쓰므로 실행 전에
개발 서버를 종료해야 합니다.

```bash
pnpm lint               # 코드 규칙 검사
pnpm typecheck          # 타입 검사
pnpm test               # 상태·입력·복원 등의 회귀 테스트
pnpm check:boundaries   # 컴포넌트 역할과 의존성 방향 검사
pnpm format:check       # 코드·문서 서식 검사
pnpm build              # 배포용 빌드
pnpm check:anchors      # 빌드된 페이지의 링크 대상·접근성 참조 검사
pnpm check:metadata     # 검색·공유 정보와 사이트맵 검사
pnpm check:perf         # 경로별 첫 로딩 JS 크기 예산 검사
```

서식은 `pnpm format`으로 정리합니다. 화면 변경 시에는 390 / 744 / 1024 /
1440px에서 직접 확인합니다. 현재 저장소에는 GitHub Actions 검증 워크플로가
없으므로 검증은 로컬에서 실행합니다.

## 코드와 콘텐츠 위치

| 위치                                                             | 용도                                       |
| ---------------------------------------------------------------- | ------------------------------------------ |
| [src/app](src/app/)                                              | 페이지 경로와 홈 구성                      |
| [src/sections](src/sections/)                                    | 페이지별 섹션                              |
| [src/components](src/components/)                                | 공통 UI 컴포넌트                           |
| [src/hooks](src/hooks/), [src/lib](src/lib/)                     | 브라우저 상태·입력 처리와 공통 로직        |
| [src/content/site.ts](src/content/site.ts)                       | 소개·연락처·대표 사례·기술 스택            |
| [src/content/home-projects.ts](src/content/home-projects.ts)     | 홈 프로젝트 설명·표지·링크                 |
| [src/content/stories](src/content/stories/)                      | 상세 소개·구현 사례·체험별 안내            |
| [public/images/stories](public/images/stories/)                  | 구현 사례의 단계별 예시 이미지             |
| [src/content/activity-topics.ts](src/content/activity-topics.ts) | 레포를 프로젝트 주제로 묶는 규칙·제외 목록 |
| [src/content/projects](src/content/projects/)                    | 프로젝트 정보와 상세 본문                  |
| [src/styles](src/styles/)                                        | 공통 스타일과 디자인 토큰                  |
| [public/images](public/images/)                                  | 홈 표지(`home/`)·개념 이미지·편집기 그림   |
| [scripts](scripts/)                                              | 테스트와 검증 도구                         |
| [.claude](.claude/)                                              | 에이전트 설정·진행표·검토 에이전트         |
| [.codex](.codex/)                                                | Codex 에이전트 설정과 자동 서식 훅         |
| [.githooks](.githooks/)                                          | 커밋 메시지 검사 훅                        |

프로젝트의 기본 정보는 `<slug>.ts`, 상세 본문은 `<slug>-case.ts`에서 수정합니다.
컨테이너는 콘텐츠와 상태를 준비하고, `*-view.tsx`는 전달받은 값으로 화면을
그립니다. 자세한 구조와 규칙은 [HANDOFF.md](HANDOFF.md)를 참고하세요.

빈 문자열이나 배열로 둔 콘텐츠는 화면에서 숨깁니다. 작성 전인 항목에는 임시
문구를 넣지 않습니다.

콘텐츠를 수정할 때는 실제 담당 범위와 실험 상태를 유지합니다. `PRODUCT WORK`는
출시를 의미하지 않습니다. Smart Farm의 모니터링은 사무실 센서 시험이며, 제어는
별도의 LED 실험으로 실제 농장 적용을 주장하지 않습니다. APC OCR 실험은 현재
화면에 표시하지 않습니다.

## 관련 문서

디자인·개발의 공통 절차는 `~/.agents/skills/engineering-workflow/SKILL.md`에서
읽습니다. 전역 스킬이 없으면
[저장소 사본](.claude/skills/engineering-workflow/SKILL.md)과 같은 폴더의
`references/`를 사용합니다. 프로젝트별 기술·검증 기준은 [AGENTS.md](AGENTS.md)와
`pf-*` 진행표를 우선합니다.

Codex의 `.agents/skills/` 아래 `engineering-workflow`와 `pf-*`는
`.claude/skills/`의 해당 폴더를 가리키는 상대 경로 심볼릭 링크입니다. 담당
설정은 `.codex/agents/*.toml`과 `.claude/agents/*.md`에 있습니다. 실행 상태·검사
근거는 레포 밖에 기록합니다.

Unslop은 프로토타입의 G2 뒤 화면을 보완하고, 영향받은 G2와 독립 G3 검토로
이어집니다. 승인된 제품·모션 사양을 우선하며 같은 산출물의 수정 횟수를
공유합니다. QA가 빌드·3100 서버를 관리하고, 검토자의 사용 완료 후 직접 띄운
자원을 정리합니다.

- [HANDOFF.md](HANDOFF.md): 아키텍처, 콘텐츠 기준, 상호작용과 검증 범위
- [DESIGN.md](DESIGN.md): 디자인 토큰과 컴포넌트 기준
- [AGENTS.md](AGENTS.md): 브랜치·커밋·검증·프로세스 관리 규칙
