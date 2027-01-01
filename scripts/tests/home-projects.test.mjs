import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadContent } from '../verification/content-loader.mjs';

const root = resolve(import.meta.dirname, '../..');
const { homeProjects } = loadContent(
  resolve(root, 'src/content/home-projects.ts')
);
const { projects } = loadContent(resolve(root, 'src/content/projects'));

test('홈의 업무 프로젝트 다섯 건은 기존 사례와 하나씩 연결', () => {
  const work = homeProjects.slice(0, 5);
  assert.deepEqual(
    work.map((p) => p.title),
    ['APC', 'FarmFam+', 'Smart Farm', '인디언밥', '분저장']
  );
  assert.deepEqual(
    work.map((p) => p.detail).sort(),
    projects.map((p) => '/work/' + p.slug).sort()
  );
});

test('개인 프로젝트는 공개 저장소만 연결', () => {
  const personal = homeProjects.slice(5);
  assert.deepEqual(
    personal.map((p) => p.repo?.split('/').at(-1)),
    ['tripdesk', 'woori_client', undefined, 'blog-automation', 'portfolio']
  );
  assert.ok(
    personal.every(
      (p) =>
        !p.detail &&
        (!p.repo || p.repo.startsWith('https://github.com/mooonseok/'))
    )
  );
});

test('열 개의 독립된 홈 표지와 가로·세로 초점 확인', () => {
  assert.equal(new Set(homeProjects.map((p) => p.id)).size, 10);
  assert.equal(new Set(homeProjects.map((p) => p.cover)).size, 10);
  for (const p of homeProjects) {
    const file = readFileSync(resolve(root, 'public', p.cover.slice(1)));
    assert.equal(file.toString('ascii', 8, 12), 'WEBP');
    for (const pos of [p.focus, p.crop]) assert.match(pos, /^\d+% \d+%$/);
  }
});
