import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

const SCRIPT = path.join(import.meta.dirname, 'check-links.mjs');

/** Check one page, beside an other.md holding the heading "Here". */
function run(page) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'check-links-'));
  try {
    fs.writeFileSync(path.join(dir, 'page.md'), page);
    fs.writeFileSync(path.join(dir, 'other.md'), '# Here\n');
    const { status, stderr } = spawnSync(process.execPath, [SCRIPT], { cwd: dir, encoding: 'utf8' });
    return {
      status,
      broken: stderr
        .trim()
        .split('\n')
        .filter(Boolean)
        .map((line) => line.split('page.md:')[1]),
    };
  } finally {
    fs.rmSync(dir, { recursive: true });
  }
}

test('accepts links that resolve', () => {
  const page = [
    '[a](other.md#here), [b][One], [`one`][], [c][two',
    'words]',
    '',
    '[one]: other.md#here',
    '[`one`]: <other.md>',
    '[two words]:',
    '  https://example.com/a',
  ];
  assert.deepEqual(run(page.join('\n')), { status: 0, broken: [] });
});

test('reports each broken link with its line', () => {
  const page = ['[a](gone.md)', '[b][one] [c][none] [d][]', '', '[one]: gone.md', '[two]:', '  other.md#gone'];
  assert.deepEqual(run(page.join('\n')), {
    status: 1,
    broken: [
      '1 gone.md names nothing',
      '4 gone.md names nothing',
      '5 other.md#gone has no such heading',
      '2 [none] is not defined',
      '2 [d] is not defined',
    ],
  });
});

test('reports a lone label that nothing defines', () => {
  const page = ['---', 'list: [a, b]', '---', '[one], [none] and [two]: text', '', '[one]: other.md'];
  assert.deepEqual(run(page.join('\n')), {
    status: 1,
    broken: ['4 [none] is not defined', '4 [two] is not defined'],
  });
});

test('ignores code, footnotes and task boxes', () => {
  const page = [
    '```text',
    '[a][none]',
    '[x]: gone.md',
    '```',
    '`[a][none]` and `m[0][1]`',
    '````markdown',
    '```text',
    '[none]',
    '```',
    '[none]',
    '````',
    '- [ ] todo[^1]',
    '- [x] done',
    '> [!NOTE]',
    '',
    '\\[none] and [![alt](other.md)](other.md)',
    '',
    '[^1]: note',
  ];
  assert.deepEqual(run(page.join('\n')), { status: 0, broken: [] });
});
