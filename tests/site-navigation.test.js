import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('every internal link resolves to an element on the page', () => {
  const targets = [...html.matchAll(/href="#([^"]+)"/g)].map(([, id]) => id);
  assert.ok(targets.length > 0);
  for (const id of targets) assert.match(html, new RegExp(`id=["']${id}["']`), `Missing #${id}`);
});

test('mobile navigation exposes the same primary destinations', () => {
  assert.match(html, /class="mobile-toggle"[^>]+aria-controls="site-nav"/);
  assert.match(html, /id="site-nav"/);
  for (const [label, target] of [['Cerita', 'cerita'], ['Menu', 'menu'], ['Lokasi', 'lokasi'], ['Jurnal', 'jurnal']]) {
    assert.match(html, new RegExp(`<a href="#${target}"[^>]*>${label}</a>`));
  }
});

test('location section offers directions for all three cities', () => {
  for (const city of ['Jakarta', 'Bandung', 'Yogyakarta']) {
    assert.match(html, new RegExp(`data-city="${city}"[\\s\\S]*?maps\\.google\\.com`, 'i'));
  }
});

test('journal destination contains journal entries', () => {
  const journal = html.match(/<section[^>]+id="jurnal"[\s\S]*?<\/section>/)?.[0] ?? '';
  assert.match(journal, /class="journal-card"/);
  assert.match(journal, /<article/);
});
