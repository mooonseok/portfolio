import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadContent } from './content-loader.mjs';

const root = resolve(import.meta.dirname, '../..');
test('홈의 세 화면, 열 개의 표지와 연락 아이콘 연결', () => {
  const html = readFileSync(
    resolve(root, '.next/server/app/index.html'),
    'utf8'
  );
  const main = html.match(
    /<main\b[^>]*id="main-content"[^>]*>([\s\S]*?)<\/main>/
  )?.[1];
  assert.ok(main);
  assert.equal([...main.matchAll(/<h1\b/g)].length, 1);
  const ids = [...main.matchAll(/<section\b[^>]*id="([^"]+)"/g)].map(
    (m) => m[1]
  );
  assert.deepEqual(ids, ['home', 'projects', 'contact']);
  for (const id of ids) assert.ok(html.includes('href="#' + id + '"'));
  const gallery = main.split('id="projects"')[1].split('</section>')[0];
  assert.equal([...gallery.matchAll(/aria-haspopup="dialog"/g)].length, 10);
  assert.equal([...gallery.matchAll(/<img\b/g)].length, 10);
  const contact = main.match(
    /<section\b[^>]*id="contact"[^>]*>([\s\S]*?)<\/section>/
  )?.[1];
  assert.ok(contact);
  const { site } = loadContent(resolve(root, 'src/content/site.ts'));
  assert.deepEqual(
    [...contact.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((m) => m[1]),
    ['mailto:' + site.contact.email, site.contact.github]
  );
  assert.equal(contact.replace(/<[^>]*>/g, '').trim(), '');
});

const { homeProjects } = loadContent(
  resolve(root, 'src/content/home-projects.ts')
);
const { getProjects, groupsFor } = loadContent(
  resolve(root, 'src/lib/content.ts')
);
for (const project of getProjects()) {
  test(`${project.slug}: content links and contents groups exist in production HTML`, () => {
    const html = readFileSync(
      resolve(root, `.next/server/app/work/${project.slug}.html`),
      'utf8'
    );
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(ids.length, new Set(ids).size, 'duplicate rendered ids');
    const index = homeProjects.findIndex(
      (p) => p.detail === '/work/' + project.slug
    );
    assert.ok(index >= 0);
    const current = homeProjects[index];
    const next = homeProjects[index + 1];
    const { story } = loadContent(
      resolve(root, 'src/content/stories', current.id + '.ts')
    );
    assert.equal([...html.matchAll(/<main\b/g)].length, 1);
    assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
    const title = html.match(/<h1\b[^>]*id="story-title"[^>]*>([^<]+)<\/h1>/);
    assert.equal(title?.[1], current.title);
    const panorama = html
      .split('id="story-scope"')[1]
      ?.split('id="story-lab"')[0];
    const caption = panorama?.match(/<figcaption\b[^>]*>([^<]+)<\/figcaption>/);
    assert.equal(caption?.[1], story.panoramaCaption);
    assert.match(html, /<details\b[^>]*id="technical"/);
    assert.ok(html.includes('href="' + (next.detail ?? '/#' + next.id) + '"'));
    assert.ok(html.includes('href="/#projects"'));
    const tabs = [
      ...html.matchAll(
        /<button\b[^>]*aria-controls="story-stage"[^>]*>([^<]*)<\/button>/g
      ),
    ];
    assert.deepEqual(
      tabs.map((t) => t[1]),
      story.cases.map((c) => c.tab)
    );
    for (const id of [
      'story-front',
      'story-scope',
      'story-lab',
      'story-stage',
      'story-note',
    ]) {
      assert.ok(ids.includes(id), id);
    }
    const targets = new Set(groupsFor(project).map((g) => g.id));
    const collect = (value) => {
      if (!value || typeof value !== 'object') return;
      if (typeof value.target === 'string') targets.add(value.target);
      Object.values(value).forEach(collect);
    };
    collect(project);
    for (const condition of project.case.controlExperiment?.conditions ?? [])
      targets.add(condition.id);
    for (const target of targets)
      assert.ok(ids.includes(target), `missing target: ${target}`);
    const renderedGroups = [
      ...html.matchAll(
        /href="#(overview|system|work|engineering|interaction|current-state)"/g
      ),
    ].map((m) => m[1]);
    assert.deepEqual(
      [...new Set(renderedGroups)],
      groupsFor(project).map((g) => g.id)
    );
  });
}

test('ai: the workflow overview is the only section in the main landmark', () => {
  const html = readFileSync(resolve(root, '.next/server/app/ai.html'), 'utf8');
  assert.equal([...html.matchAll(/<main\b/g)].length, 1);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(ids.length, new Set(ids).size, 'duplicate rendered ids');
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
  const sections = [...main.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)];
  assert.deepEqual(
    sections.map((match) => match[1]),
    ['work']
  );
  assert.doesNotMatch(main, /aria-label="Contents"|#guidelines|#collaboration/);
  assert.ok(ids.includes('overview'), 'preserve existing overview links');
  assert.ok(ids.includes('engineering'), 'keep links to the review step');
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g))
    assert.ok(ids.includes(id), `missing target: ${id}`);
  for (const match of html.matchAll(/aria-(?:labelledby|controls)="([^"]+)"/g))
    for (const id of match[1].split(/\s+/))
      assert.ok(ids.includes(id), `missing accessible target: ${id}`);
});

test('ai: the two request types lead directly to the overview', () => {
  const html = readFileSync(resolve(root, '.next/server/app/ai.html'), 'utf8');
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
  const buttonNames = (fragment) =>
    [...fragment.matchAll(/<button\b[^>]*>([\s\S]*?)<\/button>/g)].map(
      (match) => match[1].replace(/<[^>]+>/g, '').trim()
    );
  const group = (name) =>
    main.match(
      new RegExp('aria-label="' + name + '"[^>]*>([\\s\\S]*?)</div>')
    )[1];
  assert.deepEqual(buttonNames(group('요청 유형')), [
    '개발 요청',
    '디자인 요청',
  ]);
  assert.doesNotMatch(main, /aria-label="검토 결과"/);
  assert.match(main, /<button[^>]*role="switch"[^>]*>독립 작업 있음<\/button>/);
  assert.deepEqual(buttonNames(main), [
    '개발 요청',
    '디자인 요청',
    '독립 작업 있음',
  ]);
  for (const node of [
    'judge',
    'prepare',
    'primary',
    'support',
    'finish-primary',
    'finish-support',
    'gather',
    'review',
    'inspect',
    'decision',
    'result',
  ])
    assert.ok(main.includes(`data-node="${node}"`), node);
  assert.doesNotMatch(
    main,
    /우편번호|배송지|블로그 초안|광장 이름표|결제 금액|저장값|저장 버튼|버튼 가림/
  );
});

for (const page of ['work/emosave', 'preview/emosave-editor']) {
  test(`${page}: embedded editor preserves landmarks and accessible descriptions`, () => {
    const html = readFileSync(
      resolve(root, `.next/server/app/${page}.html`),
      'utf8'
    );
    assert.equal([...html.matchAll(/<main\b/g)].length, 1);
    assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(ids.length, new Set(ids).size, 'duplicate rendered ids');
    const descriptions = [
      ...html.matchAll(/aria-describedby="([^"]+)"/g),
    ].flatMap((m) => m[1].split(/\s+/));
    for (const id of descriptions)
      assert.ok(ids.includes(id), `missing accessible description: ${id}`);
  });
}
