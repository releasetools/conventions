import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { resolve, urls } from './check-external-links.mjs';

/** Resolve a URL against canned answers, recording what was requested. */
async function ask(url, answers) {
  const requested = [];
  const result = await resolve(url, async (next, { method }) => {
    requested.push(`${method} ${next}`);
    const answer = answers[next];
    if (typeof answer === 'string') {
      throw Object.assign(new TypeError('fetch failed'), { cause: { code: answer } });
    }
    const [status, location] = answer;
    return new Response(null, { status, headers: location ? { location } : {} });
  });
  return { state: result.state, requested };
}

const A = 'https://a.example.com/';
const B = 'https://b.example.com/';

test('only a missing page or host is broken', async () => {
  const states = { 200: 'ok', 404: 'broken', 410: 'broken', 403: 'unverified', 405: 'unverified', 503: 'unverified' };
  for (const [status, state] of Object.entries(states)) {
    assert.deepEqual(await ask(A, { [A]: [Number(status)] }), { state, requested: [`HEAD ${A}`] });
  }
  assert.equal((await ask(A, { [A]: 'ENOTFOUND' })).state, 'broken');
  assert.equal((await ask(A, { [A]: 'ECONNRESET' })).state, 'unverified');
});

test('follows a redirect to its end, and stops in a loop', async () => {
  assert.equal((await ask(A, { [A]: [301, B], [B]: [404] })).state, 'broken');
  assert.equal((await ask(A, { [A]: [302, A] })).state, 'unverified');
});

test('never contacts a host that is not public', async () => {
  const refused = [
    'http://a.example.com/',
    'https://localhost/',
    'https://127.0.0.1/',
    'https://2130706433/',
    'https://[::1]/',
    'https://metadata.google.internal/',
    'https://user:secret@a.example.com/',
    'https://a.example.com:8443/',
  ];
  for (const url of refused) {
    assert.deepEqual(await ask(url, {}), { state: 'unverified', requested: [] }, url);
  }
  const redirected = await ask(A, { [A]: [302, 'http://169.254.169.254/'] });
  assert.deepEqual(redirected, { state: 'unverified', requested: [`HEAD ${A}`] });
});

test('reads front matter and prose, and leaves out code', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'check-external-'));
  try {
    const page = ['---', `checked_by: ${A}`, '---', `See [b](${B}) and ${B}.`, '`https://code.example.com`'];
    fs.writeFileSync(path.join(dir, 'page.md'), page.join('\n'));
    const file = path.join(dir, 'page.md');
    assert.deepEqual(
      [...urls(dir)],
      [
        [A, `${file}:2`],
        [B, `${file}:4`],
      ],
    );
  } finally {
    fs.rmSync(dir, { recursive: true });
  }
});
