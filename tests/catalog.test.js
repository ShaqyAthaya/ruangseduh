import test from 'node:test';
import assert from 'node:assert/strict';
import { filterMenu, initialMenu, readStoredMenu } from '../src/lib/catalog.ts';

test('filters menu by category and ingredient type', () => {
  assert.deepEqual(filterMenu(initialMenu, 'milk', 'espresso').map(({ id }) => id), ['gula-aren']);
  assert.equal(filterMenu(initialMenu, 'all', 'tea').length, 1);
});

test('uses safe defaults for malformed browser data', () => {
  assert.equal(readStoredMenu('{bad').length, initialMenu.length);
  assert.equal(readStoredMenu('[{}]').length, initialMenu.length);
  assert.equal(readStoredMenu(JSON.stringify([{ ...initialMenu[0], price: -5 }])).length, initialMenu.length);
  assert.equal(readStoredMenu(JSON.stringify([{ ...initialMenu[0], category: 'unknown' }])).length, initialMenu.length);
});
