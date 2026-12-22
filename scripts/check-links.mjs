#!/usr/bin/env node
/*
 * Check that every relative link in this repository's markdown resolves.
 *
 * Inline links, written [text](target), and reference-style links, written
 * [text][label] with a [label]: target line. A label that nothing defines is
 * broken. A target carrying a fragment has that fragment checked against the
 * headings of the file it names. External URLs are not fetched, a lone [label]
 * is read as plain text, and a link inside code is an example rather than a
 * link.
 *
 *   node scripts/check-links.mjs
 */

import fs from 'node:fs';
import path from 'node:path';

const SKIP = new Set(['node_modules', '.git']);
const LINK = /\[[^\]]*\]\(([^)\s]+)\)/g;
const DEFINITION = /^[ \t>]*\[([^\]^][^\]]*)\]:[ \t]*\n?[ \t]*<?([^\s>]+)/gm;
const REFERENCE = /\[([^\]]*)\]\[([^\]]*)\]/g;
const CODE_SPAN = /`(?:[^`\n]|\n(?!\s*\n))+`/g;
const FENCE = /^\s*(```|~~~)/;

function main(root) {
  const broken = [];
  for (const file of markdown(root)) {
    broken.push(...check(file));
  }
  for (const line of broken) {
    console.error(line);
  }
  console.log(`${broken.length} broken links`);
  return broken.length === 0 ? 0 : 1;
}

function* markdown(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      yield* markdown(full);
    } else if (entry.name.endsWith('.md')) {
      yield full;
    }
  }
}

function check(file) {
  const text = prose(fs.readFileSync(file, 'utf8'));
  const definitions = [...text.matchAll(DEFINITION)];
  const labels = new Set(definitions.map(([, label]) => normal(label)));
  const broken = [];
  const report = (match, target, reason) => {
    if (reason) {
      const number = text.slice(0, match.index).split('\n').length;
      broken.push(`${file}:${number} ${target} ${reason}`);
    }
  };
  for (const match of text.matchAll(LINK)) {
    report(match, match[1], why(file, match[1]));
  }
  for (const match of definitions) {
    report(match, match[2], why(file, match[2]));
  }
  for (const match of text.matchAll(REFERENCE)) {
    const label = match[2] || match[1];
    report(match, `[${label}]`, labels.has(normal(label)) ? null : 'is not defined');
  }
  return broken;
}

/** The text with its code emptied of links, on the same lines. */
function prose(text) {
  let fenced = false;
  return text
    .split('\n')
    .map((line) => {
      if (FENCE.test(line)) {
        fenced = !fenced;
        return '';
      }
      return fenced ? '' : line;
    })
    .join('\n')
    .replace(CODE_SPAN, (span) => span.replace(/[[\]]/g, ' '));
}

/** A label as markdown compares it: any case, any run of spaces. */
function normal(label) {
  return label.trim().toLowerCase().replace(/\s+/g, ' ');
}

/** Why a target does not resolve, or null when it does. */
function why(file, target) {
  if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('//')) {
    return null;
  }
  const [route, fragment] = target.split('#');
  const named = route ? path.resolve(path.dirname(file), route) : file;
  if (!fs.existsSync(named)) {
    return 'names nothing';
  }
  if (!fragment || !fs.statSync(named).isFile()) {
    return null;
  }
  return anchors(named).includes(fragment) ? null : 'has no such heading';
}

/** The headings of a markdown file, slugged the way GitHub links to them. */
function anchors(file) {
  return fs
    .readFileSync(file, 'utf8')
    .split('\n')
    .filter((line) => line.startsWith('#'))
    .map((line) =>
      line
        .replace(/^#+\s*/, '')
        .toLowerCase()
        .replace(/[^a-z0-9 -]/g, '')
        .trim()
        .replace(/ +/g, '-'),
    );
}

process.exit(main(process.cwd()));
