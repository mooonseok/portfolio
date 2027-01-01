import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadContent } from '../verification/content-loader.mjs';

const root = resolve(import.meta.dirname, '../..');
const { getProjects } = loadContent(resolve(root, 'src/lib/content.ts'));
const { homeProjects } = loadContent(
  resolve(root, 'src/content/home-projects.ts')
);
const counts = {
  apc: [0, 0, 0],
  farmfam: [3, 3, 2],
  smart: [2, 3],
  indian: [3, 3, 2],
  emo: [3, 4, 2],
  tripdesk: [3, 3, 3],
  album: [2, 2, 2],
  trading: [3],
  blog: [3, 3],
  silk: [3, 3],
};
const stories = Object.fromEntries(
  Object.keys(counts).map((id) => [
    id,
    loadContent(resolve(root, 'src/content/stories', id + '.ts')).story,
  ])
);

test('홈의 프로젝트 10건과 상세 25개 사례를 빠짐없이 연결', () => {
  assert.deepEqual(
    homeProjects.map((p) => p.id).sort(),
    Object.keys(counts).sort()
  );
  const cases = Object.values(stories).flatMap((s) => s.cases);
  assert.equal(cases.length, 25);
  for (const [id, story] of Object.entries(stories)) {
    assert.equal(story.id, id);
    assert.ok(story.summary.trim() && story.stack.length, id);
    assert.equal(
      new Set(story.cases.map((c) => c.tab)).size,
      story.cases.length,
      id
    );
    assert.deepEqual(
      story.cases.map((c) => c.frames.length),
      counts[id],
      id
    );
    for (const c of story.cases) {
      for (const key of [
        'tab',
        'name',
        'summary',
        'question',
        'context',
        'note',
        'label',
      ]) {
        assert.ok(c[key].trim(), id + ' ' + key);
      }
    }
  }
});

test('업무 사례는 해당 상세 경로와 파노라마, 개인 작업은 공개 저장소만 연결', () => {
  const work = {
    apc: 'apc',
    farmfam: 'farmfam-plus',
    smart: 'smart-farm',
    indian: 'indian-bob',
    emo: 'emosave',
  };
  const repos = {
    tripdesk: 'tripdesk',
    album: 'woori_client',
    blog: 'blog-automation',
    silk: 'portfolio',
  };
  for (const { id, detail, repo } of homeProjects) {
    const { period, panorama } = stories[id];
    if (work[id]) {
      assert.equal(detail, '/work/' + work[id], id);
      assert.equal(repo, undefined, id);
      assert.ok(period.trim(), id);
      const folder = id === 'farmfam' ? 'farmfam' : work[id];
      assert.equal(panorama, '/images/projects/' + folder + '/main.jpg');
      const jpg = readFileSync(resolve(root, 'public', panorama.slice(1)));
      assert.equal(jpg.readUInt16BE(0), 0xffd8, id);
    } else {
      assert.equal(detail, undefined, id);
      assert.equal(panorama, undefined, id);
      const expected = repos[id] && 'https://github.com/mooonseok/' + repos[id];
      assert.equal(repo, expected, id);
    }
  }
});

test('회사 프로젝트 5건의 상세 파노라마에 기존 개념 이미지 설명을 유지', () => {
  const work = homeProjects.filter((project) => project.detail);
  const projects = getProjects();
  assert.equal(work.length, 5);
  for (const { id, detail } of work) {
    const project = projects.find((p) => detail === '/work/' + p.slug);
    assert.ok(project, detail);
    const caption = project.visuals.home.caption;
    assert.ok(caption?.trim(), id);
    assert.equal(stories[id].panoramaCaption, caption, id);
  }
});

test('APC 전용 시연 외의 60개 장면은 프로젝트별 독립 SVG와 안내를 제공', () => {
  const assets = new Set();
  for (const { id, cases } of Object.values(stories)) {
    if (id === 'apc') continue;
    for (const [i, { frames }] of cases.entries()) {
      for (const [j, frame] of frames.entries()) {
        const { art, message, action } = frame;
        assert.equal(art, `/images/stories/${id}/${i}-${j}.svg`);
        assert.ok(message.trim() && action.trim(), art);
        assert.equal(action === '다시 해보기', j === frames.length - 1, art);
        const svg = readFileSync(resolve(root, 'public', art.slice(1)), 'utf8');
        assert.match(svg, /^<svg\b[^>]*\bviewBox="0 0 380 210"[^>]*>/, art);
        assert.match(svg, /<\/svg>\s*$/, art);
        assert.doesNotMatch(
          svg,
          /<(?:script|foreignObject|image|style|iframe)\b|\b(?:href|on\w+)\s*=|url\s*\(/i,
          art
        );
        assets.add(art);
      }
    }
  }
  assert.equal(assets.size, 60);
});

test('연구와 시연은 공개 가능한 예시 범위로 구분', () => {
  const { trading, tripdesk, album, blog, smart, apc } = stories;
  assert.match(trading.summary, /모의/);
  assert.match(trading.cases[0].context, /가상/);
  assert.doesNotMatch(JSON.stringify(trading), /[0-9]\s*%|수익률|계좌번호/);
  assert.match(tripdesk.summary, /가상 여행지/);
  assert.match(album.cases[1].note, /예시/);
  assert.match(blog.cases[1].note, /예시/);
  assert.match(smart.summary, /실험/);
  assert.match(apc.cases[0].note, /모의 응답/);
  for (const story of Object.values(stories)) {
    assert.doesNotMatch(
      JSON.stringify(story),
      /https?:\/\/|[\w.+-]+@[\w.-]+\.[a-z]{2,}|010-\d{4}-\d{4}/i,
      story.id
    );
  }
});
