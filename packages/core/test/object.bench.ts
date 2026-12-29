import { test } from 'vitest';
import { getEntry } from '../src';

// store the reference locally to bypass the getter
const _getEntry = getEntry;

const testObject = {
  simple: 'value',
  nested: {
    level1: {
      level2: {
        level3: 'deep target'
      }
    }
  },
  arrayAccess: [{ name: 'first' }, { name: 'second' }],
  mixed: {
    items: [{ id: 1, tags: ['typescript', 'bench'] }]
  }
};

test('getEntry()', async ({ bench }) => {
  await bench('Simple access (1 level)', () => {
    _getEntry(testObject, 'simple');
  }).run();

  await bench('Deep nested path (4 levels)', () => {
    _getEntry(testObject, 'nested.level1.level2.level3');
  }).run();

  await bench('Array access', () => {
    _getEntry(testObject, 'arrayAccess.1.name');
  }).run();

  await bench('Deep complex mixed path', () => {
    _getEntry(testObject, 'mixed.items.0.tags.1');
  }).run();

  await bench('Early failure (Non-existent path in the middle)', () => {
    _getEntry(testObject, 'nested.nonExistent.level2.level3');
  }).run();

  await bench('Edge case (Empty string key)', () => {
    _getEntry(testObject, '');
  }).run();
});
