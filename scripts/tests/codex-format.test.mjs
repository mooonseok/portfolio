import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { test } from 'node:test';

test('Codex는 패치에 포함된 저장소 내부 파일만 정리한다', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'codex-format-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const root = join(dir, '테스트 프로젝트');
  const cwd = join(root, 'src');
  const script = '.codex/hooks/format-file.mjs';
  mkdirSync(join(root, '.codex/hooks'), { recursive: true });
  mkdirSync(cwd);
  copyFileSync(script, join(root, script));
  symlinkSync(resolve('node_modules'), join(root, 'node_modules'), 'dir');
  symlinkSync(dir, join(cwd, 'outside'), 'dir');

  const original = 'const x=1';
  const changed = ['추가 파일.js', 'edit.js', 'moved.js'];
  const untouched = ['other.js', '../../private.js'];
  for (const file of [...changed, ...untouched])
    writeFileSync(join(cwd, file), original);

  const command = [
    '*** Begin Patch',
    '*** Add File: 추가 파일.js',
    '*** Update File: edit.js',
    '*** Update File: old.js',
    '*** Move to: moved.js',
    '*** Delete File: gone.js',
    '*** Update File: ../../private.js',
    '*** Update File: outside/private.js',
    '*** End Patch',
  ].join('\n');
  execFileSync(process.execPath, [join(root, script)], {
    cwd,
    input: JSON.stringify({
      tool_name: 'apply_patch',
      tool_input: { command },
    }),
  });
  const read = (file) => readFileSync(join(cwd, file), 'utf8');
  for (const file of changed) assert.equal(read(file), 'const x = 1;\n');
  for (const file of untouched) assert.equal(read(file), original);
});
