import { execFileSync } from 'node:child_process';
import { lstatSync, readFileSync, realpathSync } from 'node:fs';
import { isAbsolute, join, relative, resolve, sep } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const { tool_input: input } = JSON.parse(readFileSync(0, 'utf8') || '{}');
const paths = new Set();
if (input?.file_path) paths.add(input.file_path);
for (const line of (input?.command ?? '').split(/\r?\n/)) {
  const header = /^\*\*\* (?:Add File|Update File|Move to): (.+)$/.exec(line);
  if (header) paths.add(header[1]);
}

const files = [];
for (const path of paths) {
  const file = resolve(path);
  if (!lstatSync(file, { throwIfNoEntry: false })?.isFile()) continue;
  const rel = relative(root, realpathSync(file));
  if (
    isAbsolute(rel) ||
    ['..', '.git', 'node_modules'].includes(rel.split(sep)[0])
  )
    continue;
  files.push(file);
}

if (files.length) {
  try {
    const cli = join(root, 'node_modules/prettier/bin/prettier.cjs');
    execFileSync(
      process.execPath,
      [cli, '--write', '--ignore-unknown', '--log-level', 'warn', ...files],
      { cwd: root, stdio: ['ignore', 'ignore', 'pipe'] }
    );
  } catch (error) {
    process.stderr.write(String(error.stderr ?? error.message));
  }
}
