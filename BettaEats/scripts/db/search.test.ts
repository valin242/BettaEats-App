/**
 * Tests for the app's search, run against the bundled database.
 *
 *   npm test
 */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { search } from '../../src/db';

const ids = (query: string) => {
  const { groups, systems } = search(query);
  return { groups: groups.map((g) => g.id), systems: systems.map((s) => s.id) };
};

describe('search', () => {
  test('an empty query lists every group', () => {
    assert.ok(ids('  ').groups.length > 0);
  });

  test('a phrase that matches is not widened to its separate words', () => {
    assert.deepEqual(ids('blood pressure'), { groups: ['leafy'], systems: ['heart'] });
  });

  test('a food and a condition together find the records covering both', () => {
    assert.ok(ids('garlic blood pressure').systems.includes('heart'));
    assert.deepEqual(ids('blood pressure and garlic'), ids('garlic blood pressure'));
  });

  test('every word has to match', () => {
    assert.deepEqual(ids('garlic zzzz'), { groups: [], systems: [] });
  });

  test('a very short word must match exactly, so "vitamin c" does not find vitamin K', () => {
    assert.deepEqual(ids('vitamin c'), { groups: [], systems: [] });
  });

  test('a query of only filler words or punctuation finds nothing', () => {
    assert.deepEqual(ids('for the with'), { groups: [], systems: [] });
    assert.deepEqual(ids('&&&'), { groups: [], systems: [] });
  });
});
