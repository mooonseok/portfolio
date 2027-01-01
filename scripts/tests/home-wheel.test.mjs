import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { loadContent } from '../verification/content-loader.mjs';

const { homeWheel } = loadContent(
  resolve(import.meta.dirname, '../../src/lib/home-wheel.ts')
);

test('같은 휠 입력의 관성으로 두 화면을 건너뛰지 않음', () => {
  const step = homeWheel();
  assert.equal(step(0, 4, false), 0);
  assert.equal(step(20, 8, false), 1);
  for (let t = 40; t <= 900; t += 20) assert.equal(step(t, 13, t < 740), 0);
  assert.equal(step(1200, -100, false), -1);
});

test('전환 중 새 입력과 방향 전환을 구분', () => {
  const step = homeWheel();
  assert.equal(step(0, 23, true), 0);
  assert.equal(step(50, 42, false), 0);
  assert.equal(step(500, 8, false), 0);
  assert.equal(step(530, -9, false), 0);
  assert.equal(step(540, -3, false), -1);
});
