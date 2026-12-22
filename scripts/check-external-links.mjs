#!/usr/bin/env node
/*
 * Check that every external URL in this repository's markdown resolves.
 *
 * Sends HEAD requests, one at a time, so no page body is requested. A URL is
 * broken when its host does not exist or answers 404 or 410. Any other failure,
 * such as a timeout, a 403 or a 503, says nothing about the link: it is printed
 * and does not fail the check. Only https URLs on a named public host are
 * contacted, and each redirect is held to the same rule.
 *
 * Lint does not run this, so a pull request cannot choose which hosts are
 * contacted and an outage elsewhere cannot block a merge.
 *
 *   node scripts/check-external-links.mjs
 */

import fs from 'node:fs';
import { CODE_SPAN, blank, markdown, prose } from './check-links.mjs';

const URLS = /https?:\/\/[^\s<>()[\]"'`]+/g;
const TIMEOUT_MS = 10_000;
const MAX_REDIRECTS = 5;

async function main(root) {
  let broken = 0;
  for (const [url, place] of urls(root)) {
    const result = await resolve(url);
    if (result.state !== 'ok') {
      console.error(`${place} ${url} ${result.state}: ${result.reason}`);
    }
    broken += result.state === 'broken' ? 1 : 0;
  }
  console.log(`${broken} broken external links`);
  return broken === 0 ? 0 : 1;
}

/** Each external URL outside code, with the first place that holds it. */
export function urls(root) {
  const found = new Map();
  for (const file of markdown(root)) {
    const text = prose(fs.readFileSync(file, 'utf8')).replace(CODE_SPAN, blank);
    for (const match of text.matchAll(URLS)) {
      const url = match[0].replace(/[.,;:!?]+$/, '');
      if (!found.has(url)) {
        found.set(url, `${file}:${text.slice(0, match.index).split('\n').length}`);
      }
    }
  }
  return found;
}

/** Whether a URL resolves: ok, broken or unverified, with the reason. */
export async function resolve(url, request = fetch) {
  let next = url;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
    if (!isPublic(next)) {
      return { state: 'unverified', reason: `${next} is not https on a public host` };
    }
    let response;
    try {
      response = await request(next, {
        method: 'HEAD',
        redirect: 'manual',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch (error) {
      const reason = error.cause?.code ?? error.name;
      return { state: reason === 'ENOTFOUND' ? 'broken' : 'unverified', reason };
    }
    const { status } = response;
    const location = response.headers.get('location');
    if (status >= 300 && status < 400 && location && URL.canParse(location, next)) {
      next = new URL(location, next).href;
      continue;
    }
    if (status === 404 || status === 410) {
      return { state: 'broken', reason: `HTTP ${status}` };
    }
    return response.ok ? { state: 'ok' } : { state: 'unverified', reason: `HTTP ${status}` };
  }
  return { state: 'unverified', reason: `more than ${MAX_REDIRECTS} redirects` };
}

/** An https URL on the default port of a named host, with no credentials. */
function isPublic(url) {
  if (!URL.canParse(url)) {
    return false;
  }
  const { protocol, hostname, port, username, password } = new URL(url);
  const named = /\.[a-z][a-z0-9-]*$/.test(hostname) && !/\.(local|localhost|internal)$/.test(hostname);
  return protocol === 'https:' && named && !port && !username && !password;
}

if (import.meta.main) {
  process.exit(await main(process.cwd()));
}
