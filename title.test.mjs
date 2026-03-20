import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const dir = dirname(fileURLToPath(import.meta.url));

test('online.html h1 elements display "SOLITAIRE BATTLE"', () => {
  const html = readFileSync(join(dir, 'online.html'), 'utf8');
  const matches = [...html.matchAll(/<h1[^>]*>SOLITAIRE BATTLE<\/h1>/g)];
  assert.equal(matches.length, 2, `Expected 2 h1 elements with "SOLITAIRE BATTLE", found ${matches.length}`);
});

test('online.html browser tab title contains "SOLITAIRE BATTLE"', () => {
  const html = readFileSync(join(dir, 'online.html'), 'utf8');
  assert.match(html, /<title>[^<]*SOLITAIRE BATTLE[^<]*<\/title>/);
});
