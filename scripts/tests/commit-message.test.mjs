import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  TITLE_MAX,
  commitMessageProblems,
} from '../harness/commit-message.mjs';

const ok = (text) => assert.deepEqual(commitMessageProblems(text), []);
const message = (title) =>
  `${title}\n\n- 항목 재배치\n- 아이콘 변경\n- 키보드 이동 확인`;
const fails = (text, pattern) =>
  assert.ok(
    commitMessageProblems(text).some((p) => pattern.test(p)),
    `expected ${pattern} for: ${text}`
  );

test('a Korean noun-ending title with bullet body passes', () => {
  ok(message('마인드맵 노드 호버 확대 추가'));
  ok(message('홈 3D 로딩 판단 함수 추가'));
});
test('제목에 한글이 있어야 하며 기술명은 함께 쓸 수 있다', () => {
  ok(message('APC UI 보완'));
  ok(message('메뉴 정리'.normalize('NFD')));
  fails(message('Update APC UI'), /한글/);
  fails(message('1234 🚀'), /한글/);
});
test('본문의 최상위 항목은 3~5개만 허용한다', () => {
  const title = '메뉴 정리';
  const three = message(title);
  const five = `${three}\n- 접근성 보완\n- 여백 조정`;
  fails(title, /3~5개/);
  fails(`${title}\n\n- 첫 항목`, /3~5개/);
  fails(`${title}\n\n- 첫 항목\n  이어지는 줄\n- 둘째 항목`, /3~5개/);
  ok(three);
  ok(`${three}\n- 접근성 보완`);
  ok(`${five}\n  이어지는 줄`);
  fails(`${five}\n- 위치 조정`, /3~5개/);
});
test('내용이 없는 항목과 첫 항목 앞의 들여쓰기 줄은 거부한다', () => {
  fails('메뉴 정리\n\n- 첫 항목\n- 둘째 항목\n-   ', /3~5개/);
  fails(`${message('메뉴 정리')}\n-  `, /"- "/);
  fails(message('메뉴 정리').replace('\n\n', '\n\n  잘못된 줄\n'), /"- "/);
});
test('git comments and scissors are ignored', () => {
  const text = message('메뉴 순서 정리');
  ok(`${text}\n# Please enter the commit message\n`.replaceAll('\n', '\r\n'));
  ok(`${text}\n# ------------------------ >8 ------------------------\nx`);
  fails(
    '메뉴 정리\n\n- 첫 항목\n- 둘째 항목\n# - 주석\n# --- >8 ---\n- 무시',
    /3~5개/
  );
});
test('merge, revert and fixup messages are skipped', () => {
  ok('Merge pull request #36 from mooonseok/diorama-load');
  ok('Revert "메뉴 순서 정리"');
  ok('fixup! 메뉴 순서 정리');
  ok('squash! 메뉴 순서 정리');
  ok('amend! 메뉴 순서 정리');
});
test(`titles longer than ${TITLE_MAX} characters fail by character count`, () => {
  ok(message('가'.repeat(TITLE_MAX)));
  fails(message('가'.repeat(TITLE_MAX + 1)), /36자 이내/);
});
test('type prefixes, sentence endings and hype fail', () => {
  fails('feat: 스플래시 추가', /접두어/);
  fails('fix(home): 메뉴 수정', /접두어/);
  fails('스플래시를 추가했습니다', /명사형/);
  fails('메뉴 정리.', /명사형/);
  fails('마인드맵 대폭 개선', /대폭/);
});
test('body needs a blank line and noun-ending bullets', () => {
  fails('메뉴 정리\n- 항목', /빈 줄/);
  fails('메뉴 정리\n\n항목 재배치', /"- "/);
  fails('메뉴 정리\n\n- 항목을 재배치했습니다', /명사형/);
  ok(
    '메뉴 정리\n\n- 긴 항목\n  이어지는 줄\n- 아이콘 수정\n- 키보드 이동 확인'
  );
});
test('agent signatures and co-author trailers fail', () => {
  fails('메뉴 정리\n\n- 항목\n\nCo-Authored-By: Bot <a@b.c>', /서명/);
  fails('메뉴 정리\n\n- 항목\n\n🤖 Generated with tool', /서명/);
});
test('an empty message fails', () => {
  fails('# only comments\n', /비어/);
});
